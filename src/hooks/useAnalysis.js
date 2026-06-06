/* ═══════════════════════════════════════════════════════════════
   useAnalysis Hook
   Orchestrates the full analysis pipeline with progress tracking.
   ═══════════════════════════════════════════════════════════════ */

import { useCallback } from 'react';
import { useAnalysisContext } from '../context/AnalysisContext';
import { initializeClient } from '../services/gemini';
import { parseFile } from '../services/fileParser';
import { extractJDDetails, assessJDQuality } from '../services/jdAnalyzer';
import { extractResumeDetails } from '../services/resumeParser';
import { analyzeATS } from '../services/atsEngine';
import { performMatching } from '../services/matchingEngine';
import { performRecruiterReview } from '../services/recruiterEngine';
import { generateEnhancements } from '../services/enhancementEngine';
import { computeScores } from '../services/scoringEngine';
import { refineResume } from '../services/refinementEngine';
import { generateCoverLetter } from '../services/coverLetterEngine';
import { generateInterviewPrep } from '../services/interviewEngine';
import { generateSalaryStrategy } from '../services/salaryEngine';

export function useAnalysis() {
  const { state, dispatch } = useAnalysisContext();

  const runAnalysis = useCallback(async () => {
    const {
      apiKey,
      jdText,
      resumeText,
      jdFile,
      resumeFile,
      jdDetails: storedJdDetails,
      jdQuality: storedJdQuality,
      resumeData: storedResumeData,
      atsResults: storedAtsResults,
      matchResults: storedMatchResults,
      recruiterResults: storedRecruiterResults,
      enhancementResults: storedEnhancementResults,
      scores: storedScores,
      refinementResults: storedRefinementResults,
      coverLetterResults: storedCoverLetterResults,
      interviewResults: storedInterviewResults,
      salaryResults: storedSalaryResults,
    } = state;

    if (!apiKey) {
      dispatch({ type: 'SET_ERROR', payload: 'Please set your Gemini API key first.' });
      return;
    }

    try {
      // Initialize Gemini
      initializeClient(apiKey);
      dispatch({ type: 'CLEAR_ERROR' });
      dispatch({ type: 'SET_STATUS', payload: 'analyzing' });
      dispatch({ type: 'SET_PAGE', payload: 'analysis' });

      // ─── Step 1: Get JD text ───
      let jdContent = jdText;
      if (!jdContent && jdFile) {
        dispatch({ type: 'SET_STEP', payload: 'Parsing job description file...' });
        dispatch({ type: 'SET_PROGRESS', payload: 5 });
        const parsed = await parseFile(jdFile);
        jdContent = parsed.text;
        dispatch({ type: 'SET_JD_TEXT', payload: jdContent });
      }

      if (!jdContent) {
        throw new Error('No job description provided. Please paste or upload a JD.');
      }

      // ─── Step 2: Get resume text ───
      let resumeContent = resumeText;
      if (!resumeContent && resumeFile) {
        dispatch({ type: 'SET_STEP', payload: 'Parsing resume file...' });
        dispatch({ type: 'SET_PROGRESS', payload: 10 });
        const parsed = await parseFile(resumeFile);
        resumeContent = parsed.text;
        dispatch({ type: 'SET_RESUME_TEXT', payload: resumeContent });
        dispatch({ type: 'SET_RESUME_METADATA', payload: parsed.metadata });
      }

      if (!resumeContent) {
        throw new Error('No resume provided. Please upload a resume file.');
      }

      // ─── Step 3: Extract JD details + Quality (parallel) ───
      let jdDetails = storedJdDetails;
      let jdQuality = storedJdQuality;
      if (!jdDetails || !jdQuality) {
        dispatch({ type: 'SET_STEP', payload: 'Analyzing job description...' });
        dispatch({ type: 'SET_PROGRESS', payload: 15 });

        const [details, quality] = await Promise.all([
          jdDetails ? Promise.resolve(jdDetails) : extractJDDetails(jdContent),
          jdQuality ? Promise.resolve(jdQuality) : assessJDQuality(jdContent),
        ]);
        jdDetails = details;
        jdQuality = quality;
        dispatch({ type: 'SET_JD_DETAILS', payload: jdDetails });
        dispatch({ type: 'SET_JD_QUALITY', payload: jdQuality });
      }
      dispatch({ type: 'SET_PROGRESS', payload: 30 });

      // ─── Step 4: Parse resume ───
      let resumeData = storedResumeData;
      if (!resumeData) {
        dispatch({ type: 'SET_STEP', payload: 'Extracting resume details...' });
        dispatch({ type: 'SET_PROGRESS', payload: 35 });

        resumeData = await extractResumeDetails(resumeContent);
        dispatch({ type: 'SET_RESUME_DATA', payload: resumeData });
      }
      dispatch({ type: 'SET_PROGRESS', payload: 45 });

      // ─── Step 5: ATS + Matching + Recruiter (parallel) ───
      let atsResults = storedAtsResults;
      let matchResults = storedMatchResults;
      let recruiterResults = storedRecruiterResults;

      if (!atsResults || !matchResults || !recruiterResults) {
        dispatch({ type: 'SET_STEP', payload: 'Running ATS simulation & semantic matching...' });
        dispatch({ type: 'SET_PROGRESS', payload: 50 });

        const [ats, match, recruiter] = await Promise.all([
          atsResults ? Promise.resolve(atsResults) : analyzeATS(resumeContent),
          matchResults ? Promise.resolve(matchResults) : performMatching(jdContent, jdDetails, resumeContent, resumeData),
          recruiterResults ? Promise.resolve(recruiterResults) : performRecruiterReview(jdContent, jdDetails, resumeData),
        ]);
        atsResults = ats;
        matchResults = match;
        recruiterResults = recruiter;

        dispatch({ type: 'SET_ATS_RESULTS', payload: atsResults });
        dispatch({ type: 'SET_MATCH_RESULTS', payload: matchResults });
        dispatch({ type: 'SET_RECRUITER_RESULTS', payload: recruiterResults });
      }
      dispatch({ type: 'SET_PROGRESS', payload: 75 });

      // ─── Step 6: Enhancement suggestions ───
      let enhancementResults = storedEnhancementResults;
      if (!enhancementResults) {
        dispatch({ type: 'SET_STEP', payload: 'Generating improvement suggestions...' });
        dispatch({ type: 'SET_PROGRESS', payload: 80 });

        enhancementResults = await generateEnhancements(jdContent, jdDetails, resumeContent, resumeData);
        dispatch({ type: 'SET_ENHANCEMENT_RESULTS', payload: enhancementResults });
      }
      dispatch({ type: 'SET_PROGRESS', payload: 90 });

      // ─── Step 7: Compute final scores ───
      let scores = storedScores;
      if (!scores) {
        dispatch({ type: 'SET_STEP', payload: 'Computing final scores...' });
        scores = computeScores(atsResults, matchResults, recruiterResults, enhancementResults);
        dispatch({ type: 'SET_SCORES', payload: scores });
      }

      // ─── Step 8: Refine resume with AI ───
      let refinementResults = storedRefinementResults;
      if (!refinementResults) {
        dispatch({ type: 'SET_STEP', payload: 'Refining resume for target role...' });
        dispatch({ type: 'SET_PROGRESS', payload: 95 });

        refinementResults = await refineResume(jdContent, resumeContent, {
          scores,
          atsResults,
          matchResults,
          recruiterResults,
          enhancementResults
        });
        dispatch({ type: 'SET_REFINEMENT_RESULTS', payload: refinementResults });
      }
      // ─── Step 9: Generate cover letter ───
      let coverLetterResults = storedCoverLetterResults;
      if (!coverLetterResults) {
        dispatch({ type: 'SET_STEP', payload: 'Crafting personalized cover letter...' });
        dispatch({ type: 'SET_PROGRESS', payload: 98 });

        coverLetterResults = await generateCoverLetter(jdContent, resumeContent, {
          scores,
          matchResults,
          jdDetails,
          resumeData,
          recruiterResults,
        });
        dispatch({ type: 'SET_COVER_LETTER_RESULTS', payload: coverLetterResults });
      }
      dispatch({ type: 'SET_PROGRESS', payload: 96 });

      // ─── Step 10: Generate Interview Strategy ───
      let interviewResults = storedInterviewResults;
      if (!interviewResults) {
        dispatch({ type: 'SET_STEP', payload: 'Predicting interview questions...' });
        dispatch({ type: 'SET_PROGRESS', payload: 97 });
        
        interviewResults = await generateInterviewPrep(jdContent, resumeData, matchResults);
        dispatch({ type: 'SET_INTERVIEW_RESULTS', payload: interviewResults });
      }
      dispatch({ type: 'SET_PROGRESS', payload: 98 });

      // ─── Step 11: Compute Salary Intelligence ───
      let salaryResults = storedSalaryResults;
      if (!salaryResults) {
        dispatch({ type: 'SET_STEP', payload: 'Formulating salary negotiation strategy...' });
        dispatch({ type: 'SET_PROGRESS', payload: 99 });

        salaryResults = await generateSalaryStrategy(jdContent, jdDetails, matchResults);
        dispatch({ type: 'SET_SALARY_RESULTS', payload: salaryResults });
      }
      dispatch({ type: 'SET_PROGRESS', payload: 100 });

      // ─── Done ───
      dispatch({ type: 'SET_STEP', payload: 'Analysis complete!' });
      dispatch({ type: 'SET_STATUS', payload: 'complete' });

      // Navigate to dashboard after brief delay
      setTimeout(() => {
        dispatch({ type: 'SET_PAGE', payload: 'dashboard' });
      }, 1500);

    } catch (error) {
      console.error('Analysis error:', error);
      dispatch({ type: 'SET_ERROR', payload: error.message || 'An unexpected error occurred.' });
    }
  }, [state, dispatch]);

  return {
    runAnalysis,
    status: state.status,
    progress: state.progress,
    currentStep: state.currentStep,
    error: state.error,
  };
}
