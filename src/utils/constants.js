/* Scoring weights and configuration constants */

export const SCORING_WEIGHTS = {
  ats: 0.20,
  skills: 0.30,
  experience: 0.20,
  responsibility: 0.15,
  certifications: 0.05,
  education: 0.05,
  recruiter: 0.05,
};

export const VERDICT_THRESHOLDS = {
  strong: 85,
  good: 70,
  moderate: 50,
};

export const FILE_CONFIG = {
  maxSizeMB: 20,
  acceptedTypes: {
    'application/pdf': '.pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
    'text/plain': '.txt',
  },
  acceptString: '.pdf,.docx,.txt',
};

export const ANALYSIS_STEPS = [
  { id: 'parse-jd', label: 'Parsing job description', icon: 'FileText' },
  { id: 'quality-jd', label: 'Assessing JD quality', icon: 'CheckCircle' },
  { id: 'parse-resume', label: 'Parsing resume', icon: 'User' },
  { id: 'ats-check', label: 'Running ATS simulation', icon: 'Shield' },
  { id: 'matching', label: 'Performing semantic matching', icon: 'Brain' },
  { id: 'recruiter', label: 'Generating recruiter insights', icon: 'Briefcase' },
  { id: 'enhance', label: 'Creating improvement suggestions', icon: 'Sparkles' },
  { id: 'scoring', label: 'Computing final scores', icon: 'BarChart3' },
];

export const SCORE_COLORS = {
  excellent: { color: '#34A853', bg: 'rgba(52, 168, 83, 0.08)', label: 'Excellent' },
  good: { color: '#4A60D1', bg: 'rgba(74, 96, 209, 0.08)', label: 'Good' },
  moderate: { color: '#FBBC05', bg: 'rgba(251, 188, 5, 0.08)', label: 'Moderate' },
  weak: { color: '#EA4335', bg: 'rgba(234, 67, 53, 0.08)', label: 'Needs Work' },
};

export function getScoreLevel(score) {
  if (score >= 90) return 'excellent';
  if (score >= 70) return 'good';
  if (score >= 50) return 'moderate';
  return 'weak';
}

export function getScoreColor(score) {
  return SCORE_COLORS[getScoreLevel(score)];
}

export function getVerdict(score) {
  if (score >= VERDICT_THRESHOLDS.strong) return 'Strong Match';
  if (score >= VERDICT_THRESHOLDS.good) return 'Good Match';
  if (score >= VERDICT_THRESHOLDS.moderate) return 'Moderate Match';
  return 'Weak Match';
}
