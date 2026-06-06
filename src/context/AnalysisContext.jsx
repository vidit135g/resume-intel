/* ═══════════════════════════════════════════════════════════════
   Analysis Context
   Global state for the entire analysis pipeline.
   ═══════════════════════════════════════════════════════════════ */

import { createContext, useContext, useReducer, useCallback } from 'react';

const AnalysisContext = createContext(null);

const getInitialTheme = () => {
  const saved = localStorage.getItem('app_theme');
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const initialState = {
  // Theme
  theme: getInitialTheme(),

  // API
  apiKey: localStorage.getItem('gemini_api_key') || '',

  // Inputs
  jdText: '',
  jdFile: null,
  resumeText: '',
  resumeFile: null,

  // Analysis results
  jdDetails: null,
  jdQuality: null,
  resumeData: null,
  resumeMetadata: null,
  atsResults: null,
  matchResults: null,
  recruiterResults: null,
  enhancementResults: null,
  refinementResults: null,
  coverLetterResults: null,
  interviewResults: null,
  salaryResults: null,
  scores: null,

  // Pipeline state
  status: 'idle', // idle | analyzing | complete | error
  currentStep: '',
  progress: 0,
  error: null,

  // Page
  currentPage: 'landing', // landing | upload | analysis | dashboard
};

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_THEME':
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('app_theme', nextTheme);
      return { ...state, theme: nextTheme };

    case 'SET_API_KEY':
      localStorage.setItem('gemini_api_key', action.payload);
      return { ...state, apiKey: action.payload };

    case 'SET_JD_TEXT':
      return { ...state, jdText: action.payload };

    case 'SET_JD_FILE':
      return { ...state, jdFile: action.payload };

    case 'SET_RESUME_TEXT':
      return { ...state, resumeText: action.payload };

    case 'SET_RESUME_FILE':
      return { ...state, resumeFile: action.payload };

    case 'SET_JD_DETAILS':
      return { ...state, jdDetails: action.payload };

    case 'SET_JD_QUALITY':
      return { ...state, jdQuality: action.payload };

    case 'SET_RESUME_DATA':
      return { ...state, resumeData: action.payload };

    case 'SET_RESUME_METADATA':
      return { ...state, resumeMetadata: action.payload };

    case 'SET_ATS_RESULTS':
      return { ...state, atsResults: action.payload };

    case 'SET_MATCH_RESULTS':
      return { ...state, matchResults: action.payload };

    case 'SET_RECRUITER_RESULTS':
      return { ...state, recruiterResults: action.payload };

    case 'SET_ENHANCEMENT_RESULTS':
      return { ...state, enhancementResults: action.payload };

    case 'SET_REFINEMENT_RESULTS':
      return { ...state, refinementResults: action.payload };

    case 'SET_COVER_LETTER_RESULTS':
      return { ...state, coverLetterResults: action.payload };

    case 'SET_INTERVIEW_RESULTS':
      return { ...state, interviewResults: action.payload };

    case 'SET_SALARY_RESULTS':
      return { ...state, salaryResults: action.payload };

    case 'SET_SCORES':
      return { ...state, scores: action.payload };

    case 'SET_STATUS':
      return { ...state, status: action.payload };

    case 'SET_STEP':
      return { ...state, currentStep: action.payload };

    case 'SET_PROGRESS':
      return { ...state, progress: action.payload };

    case 'SET_ERROR':
      return { ...state, error: action.payload, status: 'error' };

    case 'CLEAR_ERROR':
      return { ...state, error: null };

    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };

    case 'RESET_ANALYSIS':
      return {
        ...state,
        jdDetails: null,
        jdQuality: null,
        resumeData: null,
        resumeMetadata: null,
        atsResults: null,
        matchResults: null,
        recruiterResults: null,
        enhancementResults: null,
        refinementResults: null,
        coverLetterResults: null,
        interviewResults: null,
        salaryResults: null,
        scores: null,
        status: 'idle',
        currentStep: '',
        progress: 0,
        error: null,
      };

    case 'RESET_ALL':
      return { ...initialState, apiKey: state.apiKey };

    default:
      return state;
  }
}

export function AnalysisProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AnalysisContext.Provider value={{ state, dispatch }}>
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysisContext() {
  const context = useContext(AnalysisContext);
  if (!context) {
    throw new Error('useAnalysisContext must be used within an AnalysisProvider');
  }
  return context;
}

export default AnalysisContext;
