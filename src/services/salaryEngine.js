import { generateJSON } from './gemini';

export async function generateSalaryStrategy(jdContent, jdDetails, matchResults) {
  const prompt = `You are an expert salary negotiation coach. Based on the job description and the candidate's match score, generate a tailored salary negotiation strategy.

JOB DESCRIPTION:
${jdContent}

JD DETAILS:
Seniority Level: ${jdDetails?.seniorityLevel || 'Unknown'}
Title: ${jdDetails?.title || 'Unknown'}

ATS MATCH SCORE: ${matchResults?.skillMatch?.score || 0}/100

Return your response as a JSON object with this exact schema:
{
  "leverageScore": "number — 1 to 100, representing candidate's negotiation leverage based on match score",
  "leverageAssessment": "string — 1 sentence summary of their leverage (e.g. 'Strong leverage due to 95% skill match')",
  "marketRateEstimate": "string — e.g. '$110k - $140k' or 'Depends heavily on location' based on the role and seniority",
  "talkingPoints": [
    "string — actionable negotiation script or talking point focusing on their specific matching skills"
  ]
}`;

  return generateJSON(prompt);
}
