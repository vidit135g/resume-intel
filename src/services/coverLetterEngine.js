/* ═══════════════════════════════════════════════════════════════
   Cover Letter Engine
   Generates a personalized, ATS-optimized cover letter using
   the resume data, job description, and analysis feedback.
   ═══════════════════════════════════════════════════════════════ */

import { generateJSON } from './gemini';

export async function generateCoverLetter(jdContent, resumeContent, analysisContext) {
  const { scores, matchResults, jdDetails, resumeData } = analysisContext;

  const prompt = `You are an expert cover letter writer and career coach. Generate a compelling, personalized, ATS-optimized cover letter based on the inputs below.

JOB DESCRIPTION:
${jdContent}

CANDIDATE RESUME:
${resumeContent}

ANALYSIS CONTEXT:
- Overall match score: ${scores?.overallScore || 0}/100
- Key matched skills: ${matchResults?.skillMatch?.matched?.slice(0, 5).map(m => m.required).join(', ') || 'N/A'}
- Missing skills to address: ${matchResults?.skillMatch?.missing?.filter(m => m.importance === 'critical').slice(0, 3).map(m => m.skill).join(', ') || 'None'}
- Candidate strengths: ${Array.isArray(analysisContext.recruiterResults?.strengths) ? analysisContext.recruiterResults.strengths.slice(0, 3).map(s => typeof s === 'string' ? s : s.description).join('; ') : 'N/A'}

REQUIREMENTS:
1. Write a full 3-paragraph cover letter (opening, body, closing)
2. Tailor it precisely to the JD — use exact role title and company if available
3. Highlight 2–3 specific accomplishments from the resume that match JD requirements
4. Naturally weave in 4–5 critical keywords from the JD for ATS optimization
5. Keep a professional yet personable tone — not robotic
6. Address any skill gaps positively (eagerness to learn, adjacent experience)
7. Do NOT fabricate experience or skills not in the resume
8. Include a subject line and sign-off

Return your response as a JSON object with this exact schema:
{
  "subjectLine": "string — email subject line for the application",
  "salutation": "string — greeting (e.g. Dear Hiring Manager,)",
  "paragraphs": [
    {
      "type": "opening",
      "content": "string — 2–3 sentences opening hook, role enthusiasm, brief intro"
    },
    {
      "type": "body",
      "content": "string — 4–6 sentences highlighting 2–3 matching accomplishments with metrics"
    },
    {
      "type": "closing",
      "content": "string — 2–3 sentences closing with call to action and gratitude"
    }
  ],
  "signOff": "string — e.g. Sincerely, or Best regards,",
  "candidateName": "string — candidate full name from resume",
  "keywordsUsed": ["string — list of JD keywords naturally embedded"],
  "toneNotes": "string — brief note on tone and personalization strategy used",
  "wordCount": number
}`;

  return generateJSON(prompt);
}
