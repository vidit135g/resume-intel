/* ═══════════════════════════════════════════════════════════════
   Resume Enhancement Engine
   Generates improvement suggestions, bullet rewrites, and ATS-optimized rewrites.
   ═══════════════════════════════════════════════════════════════ */

import { generateJSON } from './gemini';
import { ENHANCEMENT_PROMPT } from '../utils/prompts';

/**
 * Generate resume enhancement suggestions.
 */
export async function generateEnhancements(jdText, jdDetails, resumeText, resumeDetails) {
  const prompt = ENHANCEMENT_PROMPT
    .replace('{JD_TEXT}', jdText)
    .replace('{JD_DETAILS}', JSON.stringify(jdDetails, null, 2))
    .replace('{RESUME_TEXT}', resumeText)
    .replace('{RESUME_DETAILS}', JSON.stringify(resumeDetails, null, 2));

  const result = await generateJSON(prompt);

  return {
    bulletRewrites: (result.bulletRewrites || []).map((b) => ({
      original: b.original || '',
      improved: b.improved || '',
      section: b.section || '',
      explanation: b.explanation || '',
    })),
    achievementEnhancements: (result.achievementEnhancements || []).map((a) => ({
      original: a.original || '',
      enhanced: a.enhanced || '',
      explanation: a.explanation || '',
    })),
    keywordOptimization: {
      missingKeywords: (result.keywordOptimization?.missingKeywords || []).map((k) => ({
        keyword: k.keyword || '',
        importance: k.importance || 'optional',
        suggestion: k.suggestion || '',
        exampleUsage: k.exampleUsage || '',
      })),
      wellOptimized: result.keywordOptimization?.wellOptimized || [],
    },
    sectionScores: {
      summary: result.sectionScores?.summary || { score: 0, feedback: '', suggestions: [] },
      skills: result.sectionScores?.skills || { score: 0, feedback: '', suggestions: [] },
      experience: result.sectionScores?.experience || { score: 0, feedback: '', suggestions: [] },
      education: result.sectionScores?.education || { score: 0, feedback: '', suggestions: [] },
      certifications: result.sectionScores?.certifications || { score: 0, feedback: '', suggestions: [] },
      projects: result.sectionScores?.projects || { score: 0, feedback: '', suggestions: [] },
    },
    gapClosure: (result.gapClosure || []).map((g) => ({
      gap: g.gap || '',
      priority: g.priority || 'optional',
      shortTermAction: g.shortTermAction || '',
      longTermAction: g.longTermAction || '',
    })),
    atsRewrite: result.atsRewrite || '',
  };
}
