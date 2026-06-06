/* ═══════════════════════════════════════════════════════════════
   Resume Parser Service
   Extracts structured data from resume text using Gemini.
   ═══════════════════════════════════════════════════════════════ */

import { generateJSON } from './gemini';
import { RESUME_EXTRACTION_PROMPT } from '../utils/prompts';

/**
 * Extract structured resume data from raw text.
 * @param {string} resumeText - Raw resume text
 * @returns {object} Structured resume data
 */
export async function extractResumeDetails(resumeText) {
  const prompt = RESUME_EXTRACTION_PROMPT + resumeText;
  const result = await generateJSON(prompt);

  return {
    personal: {
      name: result.personal?.name || 'Unknown',
      email: result.personal?.email || '',
      phone: result.personal?.phone || '',
      linkedin: result.personal?.linkedin || '',
      github: result.personal?.github || '',
      portfolio: result.personal?.portfolio || '',
      location: result.personal?.location || '',
    },
    summary: result.summary || '',
    experience: (result.experience || []).map((exp) => ({
      company: exp.company || '',
      title: exp.title || '',
      startDate: exp.startDate || '',
      endDate: exp.endDate || '',
      duration: exp.duration || '',
      bullets: exp.bullets || [],
      location: exp.location || '',
    })),
    totalYearsExperience: result.totalYearsExperience || 0,
    skills: {
      technical: result.skills?.technical || [],
      security: result.skills?.security || [],
      cloud: result.skills?.cloud || [],
      programming: result.skills?.programming || [],
      softSkills: result.skills?.softSkills || [],
      frameworks: result.skills?.frameworks || [],
      tools: result.skills?.tools || [],
      databases: result.skills?.databases || [],
      other: result.skills?.other || [],
    },
    certifications: (result.certifications || []).map((cert) => ({
      name: cert.name || cert || '',
      issuer: cert.issuer || '',
      date: cert.date || '',
    })),
    education: (result.education || []).map((edu) => ({
      institution: edu.institution || '',
      degree: edu.degree || '',
      field: edu.field || '',
      year: edu.year || '',
      gpa: edu.gpa || '',
    })),
    projects: (result.projects || []).map((proj) => ({
      name: proj.name || '',
      description: proj.description || '',
      technologies: proj.technologies || [],
      impact: proj.impact || '',
    })),
    publications: result.publications || [],
    achievements: result.achievements || [],
    languages: result.languages || [],
  };
}

/**
 * Get a flat list of all skills from the resume.
 */
export function getAllSkills(resumeData) {
  if (!resumeData?.skills) return [];
  const allSkills = Object.values(resumeData.skills).flat();
  return [...new Set(allSkills.map((s) => (typeof s === 'string' ? s : s.name || '')).filter(Boolean))];
}
