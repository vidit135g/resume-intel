/* ═══════════════════════════════════════════════════════════════
   Scoring Engine
   Computes weighted scores from all analysis components.
   ═══════════════════════════════════════════════════════════════ */

import { SCORING_WEIGHTS, getVerdict } from '../utils/constants';

/**
 * Compute the overall weighted score from all analysis results.
 */
export function computeScores(atsResults, matchResults, recruiterResults, enhancementResults) {
  const componentScores = {
    ats: atsResults?.atsScore || 0,
    skills: matchResults?.skillMatch?.score || 0,
    experience: matchResults?.experienceMatch?.score || 0,
    responsibility: matchResults?.responsibilityMatch?.score || 0,
    certifications: matchResults?.certificationMatch?.score || 0,
    education: matchResults?.educationMatch?.score || 0,
    recruiter: recruiterResults?.recruiterScore || 0,
  };

  // Weighted overall score
  const overallScore = Object.entries(SCORING_WEIGHTS).reduce((total, [key, weight]) => {
    return total + (componentScores[key] || 0) * weight;
  }, 0);

  // Resume match score (excludes ATS and recruiter)
  const resumeMatchScore =
    componentScores.skills * 0.40 +
    componentScores.experience * 0.25 +
    componentScores.responsibility * 0.20 +
    componentScores.certifications * 0.08 +
    componentScores.education * 0.07;

  // Section scores from enhancement
  const sectionScores = enhancementResults?.sectionScores || {};

  return {
    overallScore: Math.round(overallScore),
    resumeMatchScore: Math.round(resumeMatchScore),
    atsScore: componentScores.ats,
    recruiterScore: componentScores.recruiter,
    verdict: recruiterResults?.verdict || getVerdict(overallScore),
    componentScores: {
      ats: { score: componentScores.ats, weight: SCORING_WEIGHTS.ats, reason: atsResults?.reason || '' },
      skills: { score: componentScores.skills, weight: SCORING_WEIGHTS.skills, reason: matchResults?.skillMatch?.reason || '' },
      experience: { score: componentScores.experience, weight: SCORING_WEIGHTS.experience, reason: matchResults?.experienceMatch?.reason || '' },
      responsibility: { score: componentScores.responsibility, weight: SCORING_WEIGHTS.responsibility, reason: matchResults?.responsibilityMatch?.reason || '' },
      certifications: { score: componentScores.certifications, weight: SCORING_WEIGHTS.certifications, reason: matchResults?.certificationMatch?.reason || '' },
      education: { score: componentScores.education, weight: SCORING_WEIGHTS.education, reason: matchResults?.educationMatch?.reason || '' },
      recruiter: { score: componentScores.recruiter, weight: SCORING_WEIGHTS.recruiter, reason: recruiterResults?.reason || '' },
    },
    sectionScores: {
      summary: sectionScores.summary?.score || 0,
      skills: sectionScores.skills?.score || 0,
      experience: sectionScores.experience?.score || 0,
      education: sectionScores.education?.score || 0,
      certifications: sectionScores.certifications?.score || 0,
      projects: sectionScores.projects?.score || 0,
    },
  };
}
