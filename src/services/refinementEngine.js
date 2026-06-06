/* ═══════════════════════════════════════════════════════════════
   Resume Refinement Engine Service
   Evaluates target JD, current resume, and feedback to generate
   an ATS-optimized version along with an audit changelog.
   ═══════════════════════════════════════════════════════════════ */

import { generateJSON } from './gemini';
import { REFINEMENT_PROMPT } from '../utils/prompts';

/**
 * Executes the Resume Refinement Engine.
 * @param {string} jdText - Full text of the Job Description
 * @param {string} resumeText - Full text of the Current Resume
 * @param {object} feedbackData - Object containing validator outputs (scores, match results, etc.)
 */
export async function refineResume(jdText, resumeText, feedbackData) {
  // Build a readable text representation of validator feedback
  const serializedFeedback = `
MATCH SCORES:
- Overall Score: ${feedbackData.scores?.overallScore || 0}/100
- ATS Score: ${feedbackData.scores?.atsScore || 0}/100
- Resume Match Score: ${feedbackData.scores?.resumeMatchScore || 0}/100
- Recruiter Score: ${feedbackData.scores?.recruiterScore || 0}/100

ATS ISSUES:
${(feedbackData.atsResults?.issues || []).map(i => `- [${i.severity?.toUpperCase()}] ${i.description} (Recommendation: ${i.recommendation || 'N/A'})`).join('\n')}

SEMANTIC MATCHING ISSUES:
- Matched Skills: ${(feedbackData.matchResults?.skillMatch?.matched || []).map(m => m.required).join(', ')}
- Missing Skills: ${(feedbackData.matchResults?.skillMatch?.missing || []).map(m => `${m.skill} (${m.importance})`).join(', ')}
- Experience Gap Analysis: ${feedbackData.matchResults?.experienceMatch?.gapAnalysis || 'N/A'}
- Unmatched Responsibilities: ${(feedbackData.matchResults?.responsibilityMatch?.unmatched || []).map(r => r.responsibility).join(', ')}

RECRUITER REVIEW:
- Verdict: ${feedbackData.recruiterResults?.verdict || 'N/A'}
- Strengths: ${(feedbackData.recruiterResults?.strengths || []).map(s => typeof s === 'string' ? s : s.description).join('; ')}
- Weaknesses: ${(feedbackData.recruiterResults?.weaknesses || []).map(w => typeof w === 'string' ? w : w.description).join('; ')}

SUGGESTED ENHANCEMENTS:
- Missing Keywords: ${(feedbackData.enhancementResults?.keywordOptimization?.missingKeywords || []).map(k => `${k.keyword} (${k.importance})`).join(', ')}
- Bullet Rewrites (Examples):
${(feedbackData.enhancementResults?.bulletRewrites || []).slice(0, 5).map(b => `  * Original: ${b.original}\n  * Improved: ${b.improved}`).join('\n')}
`;

  const prompt = REFINEMENT_PROMPT
    .replace('{JOB_DESCRIPTION}', jdText)
    .replace('{CURRENT_RESUME}', resumeText)
    .replace('{VALIDATOR_FEEDBACK}', serializedFeedback);

  // Call the Gemini API
  const result = await generateJSON(prompt);

  // Format and clean results
  return {
    refinedResumeText: result.refinedResumeText || '',
    personal: result.personal || { name: '', tagline: '', email: '', phone: '', location: '', links: [] },
    summary: result.summary || '',
    skills: (result.skills || []).map(s => ({
      category: s.category || '',
      items: s.items || []
    })),
    experience: (result.experience || []).map(e => ({
      company: e.company || '',
      title: e.title || '',
      location: e.location || '',
      dates: e.dates || '',
      bullets: e.bullets || []
    })),
    education: (result.education || []).map(ed => ({
      institution: ed.institution || '',
      degree: ed.degree || '',
      location: ed.location || '',
      dates: ed.dates || ''
    })),
    certifications: (result.certifications || []).map(c => ({
      name: c.name || '',
      issuer: c.issuer || '',
      date: c.date || ''
    })),
    changelog: (result.changelog || []).map(ch => ({
      type: ch.type || 'OTHER',
      change: ch.change || '',
      reason: ch.reason || ''
    }))
  };
}
