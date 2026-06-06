/* ═══════════════════════════════════════════════════════════════
   Gemini API Prompt Templates
   All prompts enforce JSON output with explainability fields.
   ═══════════════════════════════════════════════════════════════ */

export const JD_EXTRACTION_PROMPT = `You are an expert HR analyst. Extract structured information from the following job description.

Return a JSON object with these exact fields:
{
  "title": "Job title",
  "seniorityLevel": "Entry/Mid/Senior/Lead/Principal/Executive",
  "experienceRequired": "e.g. 5-8 years",
  "industry": "Industry name",
  "employmentType": "Full-time/Part-time/Contract/Freelance",
  "requiredSkills": ["skill1", "skill2"],
  "preferredSkills": ["skill1", "skill2"],
  "certifications": ["cert1", "cert2"],
  "education": "Education requirement",
  "softSkills": ["skill1", "skill2"],
  "tools": ["tool1", "tool2"],
  "technologies": ["tech1", "tech2"],
  "responsibilities": ["resp1", "resp2"],
  "preferredQualifications": ["qual1", "qual2"]
}

Be thorough. Extract every skill, tool, technology, and requirement mentioned. If a field has no data, use an empty array or empty string.

JOB DESCRIPTION:
`;

export const JD_QUALITY_PROMPT = `You are an expert HR consultant evaluating job description quality. Analyze this job description and provide a quality assessment.

Return a JSON object:
{
  "jdScore": <number 0-100>,
  "breakdown": {
    "clarity": <number 0-100>,
    "completeness": <number 0-100>,
    "skillDefinition": <number 0-100>,
    "seniorityConsistency": <number 0-100>,
    "diversityInclusion": <number 0-100>,
    "ambiguity": <number 0-100>
  },
  "issues": [
    {
      "category": "clarity|completeness|bias|ambiguity|skills|seniority",
      "severity": "critical|important|minor",
      "description": "What the issue is",
      "recommendation": "How to fix it"
    }
  ],
  "recommendations": ["recommendation1", "recommendation2"],
  "reason": "Overall explanation of the score"
}

Score guidelines:
- 90-100: Excellent JD, clear and comprehensive
- 70-89: Good JD with minor improvements needed
- 50-69: Moderate JD, several issues to address
- Below 50: Poor JD, significant rewriting needed

JOB DESCRIPTION:
`;

export const RESUME_EXTRACTION_PROMPT = `You are an expert resume parser. Extract all structured information from this resume text.

Return a JSON object:
{
  "personal": {
    "name": "Full name",
    "email": "email@example.com",
    "phone": "phone number",
    "linkedin": "LinkedIn URL or empty string",
    "github": "GitHub URL or empty string",
    "portfolio": "Portfolio URL or empty string",
    "location": "Location or empty string"
  },
  "summary": "Professional summary text",
  "experience": [
    {
      "company": "Company name",
      "title": "Job title",
      "startDate": "Start date",
      "endDate": "End date or Present",
      "duration": "e.g. 2 years 3 months",
      "bullets": ["achievement/responsibility 1", "achievement/responsibility 2"],
      "location": "Location"
    }
  ],
  "totalYearsExperience": <number>,
  "skills": {
    "technical": ["skill1", "skill2"],
    "security": ["skill1"],
    "cloud": ["skill1"],
    "programming": ["language1", "language2"],
    "softSkills": ["skill1"],
    "frameworks": ["framework1"],
    "tools": ["tool1"],
    "databases": ["db1"],
    "other": ["skill1"]
  },
  "certifications": [
    {
      "name": "Certification name",
      "issuer": "Issuing organization",
      "date": "Date or empty string"
    }
  ],
  "education": [
    {
      "institution": "University name",
      "degree": "Degree type",
      "field": "Field of study",
      "year": "Graduation year",
      "gpa": "GPA if mentioned"
    }
  ],
  "projects": [
    {
      "name": "Project name",
      "description": "Brief description",
      "technologies": ["tech1", "tech2"],
      "impact": "Measurable impact if stated"
    }
  ],
  "publications": ["publication1"],
  "achievements": ["achievement1"],
  "languages": ["language1"]
}

Be thorough. Extract everything. If a section doesn't exist, use empty arrays/strings. Calculate totalYearsExperience from the experience entries.

RESUME TEXT:
`;

export const ATS_ANALYSIS_PROMPT = `You are an ATS (Applicant Tracking System) expert. Analyze this resume text for ATS compatibility.

Consider:
1. Formatting issues (tables, columns, headers/footers, text boxes, images, unusual characters)
2. Section structure (clear headings, proper hierarchy)
3. Readability (bullet quality, consistency, white space)
4. Keyword density and placement
5. File parseability

Return a JSON object:
{
  "atsScore": <number 0-100>,
  "breakdown": {
    "formatting": <number 0-100>,
    "structure": <number 0-100>,
    "readability": <number 0-100>,
    "atsCompatibility": <number 0-100>,
    "parsingConfidence": <number 0-100>
  },
  "issues": [
    {
      "category": "formatting|structure|readability|compatibility|parsing",
      "severity": "critical|warning|info",
      "description": "What the issue is",
      "recommendation": "How to fix it",
      "impact": "How this affects ATS scanning"
    }
  ],
  "positives": ["positive aspect 1", "positive aspect 2"],
  "reason": "Overall explanation of the ATS score"
}

Be realistic. Most resumes score between 60-90. Only give 90+ for perfectly formatted resumes.

RESUME TEXT:
`;

export const MATCHING_PROMPT = `You are an expert talent acquisition specialist. Perform deep semantic matching between this job description and resume.

CRITICAL: Do NOT just match keywords. Use semantic understanding. For example:
- "Conducted Azure Security Reviews" matches "Cloud Security Assessments" 
- "Built CI/CD pipelines" matches "DevOps automation experience"
- "Led team of 5 engineers" matches "team leadership"

Return a JSON object:
{
  "skillMatch": {
    "score": <number 0-100>,
    "matched": [
      {
        "required": "JD skill",
        "found": "Resume evidence",
        "confidence": <number 0-1>,
        "context": "Where in resume this was found"
      }
    ],
    "partialMatches": [
      {
        "required": "JD skill",
        "found": "Related resume skill",
        "confidence": <number 0-1>,
        "explanation": "Why this is a partial match"
      }
    ],
    "missing": [
      {
        "skill": "Missing skill name",
        "importance": "critical|important|optional",
        "suggestion": "How candidate could address this gap"
      }
    ],
    "reason": "Explanation of skill match score"
  },
  "experienceMatch": {
    "score": <number 0-100>,
    "required": "Years required by JD",
    "demonstrated": "Years shown in resume",
    "relevantExperience": "Years of directly relevant experience",
    "gapAnalysis": "Explanation of experience gap or surplus",
    "reason": "Explanation of experience match score"
  },
  "responsibilityMatch": {
    "score": <number 0-100>,
    "matches": [
      {
        "jdResponsibility": "JD responsibility",
        "resumeEvidence": "Resume bullet/achievement that matches",
        "similarity": <number 0-1>,
        "explanation": "Why this is a match"
      }
    ],
    "unmatched": [
      {
        "responsibility": "Unmatched JD responsibility",
        "importance": "critical|important|optional"
      }
    ],
    "reason": "Explanation of responsibility match score"
  },
  "certificationMatch": {
    "score": <number 0-100>,
    "matched": ["matched cert 1"],
    "missing": ["missing cert 1"],
    "equivalent": [{"required": "cert", "found": "equivalent cert", "explanation": "why equivalent"}],
    "reason": "Explanation"
  },
  "educationMatch": {
    "score": <number 0-100>,
    "required": "JD education requirement",
    "found": "Resume education",
    "meetsRequirement": true,
    "reason": "Explanation"
  }
}

JOB DESCRIPTION:
{JD_TEXT}

JOB DETAILS (extracted):
{JD_DETAILS}

RESUME TEXT:
{RESUME_TEXT}

RESUME DETAILS (extracted):
{RESUME_DETAILS}
`;

export const RECRUITER_PROMPT = `You are a senior technical recruiter with 15+ years experience. Review this candidate for this role and provide your professional assessment.

Think like a real recruiter:
- Would you phone screen this candidate?
- What excites you about their background?
- What concerns do you have?
- How would they compare to a typical applicant pool?

Return a JSON object:
{
  "recruiterScore": <number 0-100>,
  "verdict": "Strong Match|Good Match|Moderate Match|Weak Match",
  "strengths": [
    {
      "category": "Category name",
      "description": "Detailed strength description",
      "evidence": "Specific resume evidence"
    }
  ],
  "weaknesses": [
    {
      "category": "Category name", 
      "description": "Detailed weakness description",
      "severity": "critical|important|minor",
      "suggestion": "How to address this"
    }
  ],
  "concerns": ["concern 1", "concern 2"],
  "standoutFactors": ["What makes this candidate stand out"],
  "interviewRecommendation": "Detailed recommendation on next steps",
  "interviewQuestions": ["Suggested interview question 1", "Question 2", "Question 3"],
  "reason": "Overall explanation of recruiter assessment"
}

Verdicts:
- Strong Match (85+): Highly recommend, top candidate
- Good Match (70-84): Recommend with some reservations  
- Moderate Match (50-69): Possible fit, significant gaps
- Weak Match (<50): Not recommended for this role

JOB DESCRIPTION:
{JD_TEXT}

JOB DETAILS:
{JD_DETAILS}

RESUME DETAILS:
{RESUME_DETAILS}
`;

export const ENHANCEMENT_PROMPT = `You are an expert resume writer and career coach. Analyze this resume against the job description and provide specific improvement suggestions.

CRITICAL RULES:
1. Never fabricate experience or lie
2. Quantify achievements where possible
3. Use action verbs
4. Optimize for both ATS and human readers
5. Keep suggestions natural - no keyword stuffing

Return a JSON object:
{
  "bulletRewrites": [
    {
      "original": "Original bullet text",
      "improved": "Improved bullet text with quantified impact",
      "section": "Which experience section this belongs to",
      "explanation": "Why this improvement helps"
    }
  ],
  "achievementEnhancements": [
    {
      "original": "Weak achievement statement",
      "enhanced": "Strong quantified achievement statement",
      "explanation": "What was improved"
    }
  ],
  "keywordOptimization": {
    "missingKeywords": [
      {
        "keyword": "keyword to add",
        "importance": "critical|important|optional",
        "suggestion": "How to naturally incorporate this keyword",
        "exampleUsage": "Example sentence using this keyword"
      }
    ],
    "wellOptimized": ["Keywords already well-represented"]
  },
  "sectionScores": {
    "summary": { "score": <0-100>, "feedback": "assessment", "suggestions": ["suggestion1"] },
    "skills": { "score": <0-100>, "feedback": "assessment", "suggestions": ["suggestion1"] },
    "experience": { "score": <0-100>, "feedback": "assessment", "suggestions": ["suggestion1"] },
    "education": { "score": <0-100>, "feedback": "assessment", "suggestions": ["suggestion1"] },
    "certifications": { "score": <0-100>, "feedback": "assessment", "suggestions": ["suggestion1"] },
    "projects": { "score": <0-100>, "feedback": "assessment", "suggestions": ["suggestion1"] }
  },
  "gapClosure": [
    {
      "gap": "What's missing",
      "priority": "critical|important|optional",
      "shortTermAction": "What to do now",
      "longTermAction": "What to do over time"
    }
  ],
  "atsRewrite": "Complete ATS-optimized resume rewrite in plain text format. Preserve all truthful content but optimize formatting, wording, and keyword placement for maximum ATS compatibility and recruiter appeal."
}

JOB DESCRIPTION:
{JD_TEXT}

JOB DETAILS:
{JD_DETAILS}

RESUME TEXT:
{RESUME_TEXT}

RESUME DETAILS:
{RESUME_DETAILS}
`;

export const REFINEMENT_PROMPT = `You are a Resume Refinement Engine. You take three inputs and produce one output.
Inputs:
1. JOB_DESCRIPTION:
{JOB_DESCRIPTION}

2. CURRENT_RESUME:
{CURRENT_RESUME}

3. VALIDATOR_FEEDBACK (our validator results: scores, matching, recruiter review, and suggestions):
{VALIDATOR_FEEDBACK}

OUTPUT SPECIFICATION:
You MUST produce a JSON object containing the refined, ATS-optimized, single-page resume and a changelog of changes made.
Return a JSON object conforming exactly to this structure:
{
  "refinedResumeText": "The complete refined, ATS-optimized, single-page resume as a clean formatted plain text document, ready for top-to-bottom reading order. Must follow Phase 4 layout rules.",
  "personal": {
    "name": "Candidate's full name",
    "tagline": "A single line of 4-6 role-relevant descriptors drawn from the JD's most-valued traits + candidate's strongest credentials, e.g. 'Security Engineer · AI Security · Cloud Security · CISSP'",
    "email": "Candidate's email",
    "phone": "Candidate's phone number",
    "location": "Candidate's location",
    "links": ["LinkedIn URL", "GitHub URL", "Portfolio URL"]
  },
  "summary": "Professional Summary (3-5 sentences matching Phase 3.3 rule: who they are + years + domain, the single most-valued trait with concrete proof, differentiator unique to this candidate, top credential, availability)",
  "skills": [
    {
      "category": "e.g. Programming Languages",
      "items": ["Python", "JavaScript", "Go"]
    }
  ],
  "experience": [
    {
      "company": "Company Name",
      "title": "Exact job title (keep candidate's real job title exactly, no title inflation)",
      "location": "Location",
      "dates": "e.g. June 2022 to Present (consistent parseable format)",
      "bullets": [
        "Bullet 1 (Relevance-ordered. Start with strong past-tense verb. Cut filler. If real outcome exists, apply X-by-Y-by-Z formula: Accomplished [X result] as measured by [Y metric] by doing [Z action]. Otherwise, use scope/scale language. Mirror JD keywords naturally where underlying work is real.)"
      ]
    }
  ],
  "education": [
    {
      "institution": "University Name",
      "degree": "Degree and field of study",
      "location": "Location",
      "dates": "Dates"
    }
  ],
  "certifications": [
    {
      "name": "Certification name",
      "issuer": "Issuing organization",
      "date": "Date"
    }
  ],
  "changelog": [
    {
      "type": "KEYWORD|QUANTIFY|SUMMARY|GAP|ATS|OTHER",
      "change": "Description of what was changed (e.g. Added 'threat modeling (STRIDE)' to EY bullet)",
      "reason": "Why the change was made (e.g. matched missing JD keyword; candidate HAS this)"
    }
  ]
}

Follow the five phases:
Phase 1: Deconstruct Job Description (Required/Preferred, keywords, seniority signals, single most-valued trait).
Phase 2: Honest Fit Map (surface HAVEs, reframe ADJACENTs description of real work using JD vocabulary without inventing new work, flag GAPs in changelog but never fabricate. Anti-fabrication guardrail: do NOT assert fabricated numbers; use scope language instead or flag in changelog to supply a real figure).
Phase 3: Rewrite Logic (Title integrity, Header Tagline, Summary 3-5 sentences, Skills block, relevance-ordered bullets with X-by-Y-by-Z formula, prune irrelevant experience to protect single-page limit).
Phase 4: ATS-Safe Formatting (Single column, no tables/graphics/columns/text-boxes for layout. Standard headers. Native bullets. Standard fonts).
Phase 5: Score-driven iteration (weave matched/missing keywords, address flagged weaknesses, re-estimate match).

Never fabricate credentials, employers, dates, tools, metrics, or outcomes. Truth over score!
`;

