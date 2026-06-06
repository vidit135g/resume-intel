/* ═══════════════════════════════════════════════════════════════
   JD Analyzer Service
   Extracts structured details + quality score from job descriptions.
   ═══════════════════════════════════════════════════════════════ */

import { generateJSON } from './gemini';
import { JD_EXTRACTION_PROMPT, JD_QUALITY_PROMPT } from '../utils/prompts';

/**
 * Extract structured details from a job description.
 * @param {string} jdText - Raw job description text
 * @returns {object} Structured JD details
 */
export async function extractJDDetails(jdText) {
  const prompt = JD_EXTRACTION_PROMPT + jdText;
  const result = await generateJSON(prompt);

  // Ensure all required fields exist with defaults
  return {
    title: result.title || 'Unknown Title',
    seniorityLevel: result.seniorityLevel || 'Not Specified',
    experienceRequired: result.experienceRequired || 'Not Specified',
    industry: result.industry || 'Not Specified',
    employmentType: result.employmentType || 'Full-time',
    requiredSkills: result.requiredSkills || [],
    preferredSkills: result.preferredSkills || [],
    certifications: result.certifications || [],
    education: result.education || 'Not Specified',
    softSkills: result.softSkills || [],
    tools: result.tools || [],
    technologies: result.technologies || [],
    responsibilities: result.responsibilities || [],
    preferredQualifications: result.preferredQualifications || [],
  };
}

/**
 * Assess job description quality.
 * @param {string} jdText - Raw job description text
 * @returns {object} Quality assessment with score, breakdown, and recommendations
 */
export async function assessJDQuality(jdText) {
  const prompt = JD_QUALITY_PROMPT + jdText;
  const result = await generateJSON(prompt);

  return {
    jdScore: Math.min(100, Math.max(0, result.jdScore || 0)),
    breakdown: {
      clarity: result.breakdown?.clarity || 0,
      completeness: result.breakdown?.completeness || 0,
      skillDefinition: result.breakdown?.skillDefinition || 0,
      seniorityConsistency: result.breakdown?.seniorityConsistency || 0,
      diversityInclusion: result.breakdown?.diversityInclusion || 0,
      ambiguity: result.breakdown?.ambiguity || 0,
    },
    issues: (result.issues || []).map((issue) => ({
      category: issue.category || 'general',
      severity: issue.severity || 'minor',
      description: issue.description || '',
      recommendation: issue.recommendation || '',
    })),
    recommendations: result.recommendations || [],
    reason: result.reason || '',
  };
}
