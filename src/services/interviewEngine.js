import { generateJSON } from './gemini';

export async function generateInterviewPrep(jdContent, resumeData, matchResults) {
  const prompt = `You are an expert technical recruiter and career coach. Based on the candidate's resume and the job description, generate 5 highly probable and challenging interview questions that the hiring manager might ask. Focus heavily on bridging the gaps between the resume and the JD (e.g. asking about missing skills or probing superficial experience). Provide suggested strategies for answering each.

JOB DESCRIPTION:
${jdContent}

CANDIDATE RESUME JSON:
${JSON.stringify(resumeData)}

ATS MATCH RESULTS JSON:
${JSON.stringify(matchResults)}

Return your response as a JSON object with this exact schema:
{
  "questions": [
    {
      "question": "string — The interview question",
      "focus": "string — e.g., 'Skill Gap', 'Behavioral', 'Deep Dive'",
      "strategy": "string — A 2-3 sentence strategy on how the candidate should answer this, given their resume"
    }
  ]
}`;

  return generateJSON(prompt);
}
