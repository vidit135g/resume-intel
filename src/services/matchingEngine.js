/* ═══════════════════════════════════════════════════════════════
   Semantic Matching Engine
   Deep semantic matching between JD and resume using Gemini.
   ═══════════════════════════════════════════════════════════════ */

import { generateJSON } from './gemini';
import { MATCHING_PROMPT } from '../utils/prompts';

/**
 * Perform semantic matching between JD and resume.
 * Uses Gemini Pro for deeper reasoning on complex matching tasks.
 */
export async function performMatching(jdText, jdDetails, resumeText, resumeDetails) {
  const prompt = MATCHING_PROMPT
    .replace('{JD_TEXT}', jdText)
    .replace('{JD_DETAILS}', JSON.stringify(jdDetails, null, 2))
    .replace('{RESUME_TEXT}', resumeText)
    .replace('{RESUME_DETAILS}', JSON.stringify(resumeDetails, null, 2));

  const result = await generateJSON(prompt, 'gemini-2.5-flash');

  return {
    skillMatch: {
      score: Math.min(100, Math.max(0, result.skillMatch?.score || 0)),
      matched: (result.skillMatch?.matched || []).map((m) => ({
        required: m.required || '',
        found: m.found || '',
        confidence: m.confidence || 0,
        context: m.context || '',
      })),
      partialMatches: (result.skillMatch?.partialMatches || []).map((m) => ({
        required: m.required || '',
        found: m.found || '',
        confidence: m.confidence || 0,
        explanation: m.explanation || '',
      })),
      missing: (result.skillMatch?.missing || []).map((m) => ({
        skill: m.skill || '',
        importance: m.importance || 'optional',
        suggestion: m.suggestion || '',
      })),
      reason: result.skillMatch?.reason || '',
    },
    experienceMatch: {
      score: Math.min(100, Math.max(0, result.experienceMatch?.score || 0)),
      required: result.experienceMatch?.required || 'Not specified',
      demonstrated: result.experienceMatch?.demonstrated || 'Not determined',
      relevantExperience: result.experienceMatch?.relevantExperience || '',
      gapAnalysis: result.experienceMatch?.gapAnalysis || '',
      reason: result.experienceMatch?.reason || '',
    },
    responsibilityMatch: {
      score: Math.min(100, Math.max(0, result.responsibilityMatch?.score || 0)),
      matches: (result.responsibilityMatch?.matches || []).map((m) => ({
        jdResponsibility: m.jdResponsibility || '',
        resumeEvidence: m.resumeEvidence || '',
        similarity: m.similarity || 0,
        explanation: m.explanation || '',
      })),
      unmatched: (result.responsibilityMatch?.unmatched || []).map((m) => ({
        responsibility: m.responsibility || '',
        importance: m.importance || 'optional',
      })),
      reason: result.responsibilityMatch?.reason || '',
    },
    certificationMatch: {
      score: Math.min(100, Math.max(0, result.certificationMatch?.score || 0)),
      matched: result.certificationMatch?.matched || [],
      missing: result.certificationMatch?.missing || [],
      equivalent: result.certificationMatch?.equivalent || [],
      reason: result.certificationMatch?.reason || '',
    },
    educationMatch: {
      score: Math.min(100, Math.max(0, result.educationMatch?.score || 0)),
      required: result.educationMatch?.required || '',
      found: result.educationMatch?.found || '',
      meetsRequirement: result.educationMatch?.meetsRequirement ?? true,
      reason: result.educationMatch?.reason || '',
    },
  };
}
