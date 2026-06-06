/* ═══════════════════════════════════════════════════════════════
   ATS Compliance Engine
   Analyzes resume for ATS compatibility and formatting issues.
   ═══════════════════════════════════════════════════════════════ */

import { generateJSON } from './gemini';
import { ATS_ANALYSIS_PROMPT } from '../utils/prompts';

/**
 * Analyze resume text for ATS compliance.
 * @param {string} resumeText - Raw resume text
 * @returns {object} ATS analysis results
 */
export async function analyzeATS(resumeText) {
  const prompt = ATS_ANALYSIS_PROMPT + resumeText;
  const result = await generateJSON(prompt);

  return {
    atsScore: Math.min(100, Math.max(0, result.atsScore || 0)),
    breakdown: {
      formatting: result.breakdown?.formatting || 0,
      structure: result.breakdown?.structure || 0,
      readability: result.breakdown?.readability || 0,
      atsCompatibility: result.breakdown?.atsCompatibility || 0,
      parsingConfidence: result.breakdown?.parsingConfidence || 0,
    },
    issues: (result.issues || []).map((issue) => ({
      category: issue.category || 'general',
      severity: issue.severity || 'info',
      description: issue.description || '',
      recommendation: issue.recommendation || '',
      impact: issue.impact || '',
    })),
    positives: result.positives || [],
    reason: result.reason || '',
  };
}
