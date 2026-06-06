/* ═══════════════════════════════════════════════════════════════
   Recruiter Intelligence Engine
   Simulates senior recruiter evaluation of candidate fit.
   ═══════════════════════════════════════════════════════════════ */

import { generateJSON } from './gemini';
import { RECRUITER_PROMPT } from '../utils/prompts';

/**
 * Perform recruiter-style evaluation.
 */
export async function performRecruiterReview(jdText, jdDetails, resumeDetails) {
  const prompt = RECRUITER_PROMPT
    .replace('{JD_TEXT}', jdText)
    .replace('{JD_DETAILS}', JSON.stringify(jdDetails, null, 2))
    .replace('{RESUME_DETAILS}', JSON.stringify(resumeDetails, null, 2));

  const result = await generateJSON(prompt);

  return {
    recruiterScore: Math.min(100, Math.max(0, result.recruiterScore || 0)),
    verdict: result.verdict || 'Moderate Match',
    strengths: (result.strengths || []).map((s) => {
      if (typeof s === 'string') return { category: 'General', description: s, evidence: '' };
      return {
        category: s.category || 'General',
        description: s.description || '',
        evidence: s.evidence || '',
      };
    }),
    weaknesses: (result.weaknesses || []).map((w) => {
      if (typeof w === 'string') return { category: 'General', description: w, severity: 'minor', suggestion: '' };
      return {
        category: w.category || 'General',
        description: w.description || '',
        severity: w.severity || 'minor',
        suggestion: w.suggestion || '',
      };
    }),
    concerns: result.concerns || [],
    standoutFactors: result.standoutFactors || [],
    interviewRecommendation: result.interviewRecommendation || '',
    interviewQuestions: result.interviewQuestions || [],
    reason: result.reason || '',
  };
}
