import { FileText, User, ArrowRight, CheckCircle, Info } from 'lucide-react';
import { useAnalysisContext } from '../context/AnalysisContext';
import { useAnalysis } from '../hooks/useAnalysis';
import FileUpload from '../components/FileUpload';
import './UploadPage.css';

export default function UploadPage() {
  const { state, dispatch } = useAnalysisContext();
  const { runAnalysis } = useAnalysis();

  const hasJD = !!(state.jdText?.trim() || state.jdFile);
  const hasResume = !!(state.resumeFile);
  const isReady = hasJD && hasResume;

  const handleAnalyze = () => {
    if (!state.apiKey) {
      document.querySelector('[aria-label="Configure API key"]')?.click();
      return;
    }
    if (!isReady) return;
    runAnalysis();
  };

  return (
    <div className="upload-page">
      <div className="page-hero">
        <div className="page-hero-content">
          <h1 className="upload-header-title animate-fade-in-up">
            Upload Your Documents
          </h1>
          <p className="upload-header-subtitle animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Provide a job description and your resume to start the AI-powered analysis
          </p>
        </div>
      </div>

      <div className="container" style={{ position: 'relative', marginTop: '40px', zIndex: 10 }}>
        <div className="neon-grid-bg" />
        <div className="upload-grid">
          {/* JD Section */}
          <div className="upload-section glass-card-static animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="upload-section-header">
              <div className="upload-section-icon">
                <FileText size={20} />
              </div>
              <div>
                <div className="upload-section-step">Step 1</div>
                <div className="upload-section-title">Job Description</div>
              </div>
            </div>

            <textarea
              className="input upload-textarea"
              placeholder="Paste the job description here..."
              value={state.jdText}
              onChange={(e) => dispatch({ type: 'SET_JD_TEXT', payload: e.target.value })}
              id="jd-textarea"
            />

            <div className="upload-divider">or upload a file</div>

            <FileUpload
              label="Upload job description"
              file={state.jdFile}
              onFileSelect={(f) => dispatch({ type: 'SET_JD_FILE', payload: f })}
              id="jd-upload"
            />
          </div>

          {/* Resume Section */}
          <div className="upload-section glass-card-static animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="upload-section-header">
              <div className="upload-section-icon">
                <User size={20} />
              </div>
              <div>
                <div className="upload-section-step">Step 2</div>
                <div className="upload-section-title">Resume</div>
              </div>
            </div>

            <FileUpload
              label="Upload your resume"
              file={state.resumeFile}
              onFileSelect={(f) => dispatch({ type: 'SET_RESUME_FILE', payload: f })}
              id="resume-upload"
            />

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', background: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
              <Info size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0, marginTop: '2px' }} />
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', lineHeight: 'var(--leading-relaxed)' }}>
                Supported formats: PDF, DOCX, TXT (max 20MB). For best results, use a standard single-column resume format.
              </p>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="upload-actions glass-card-static animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <div className="upload-actions-info">
            <div className={`upload-ready-indicator ${hasJD ? 'ready' : 'not-ready'}`}>
              <span className="upload-ready-dot" />
              JD {hasJD ? 'provided' : 'needed'}
            </div>
            <div className={`upload-ready-indicator ${hasResume ? 'ready' : 'not-ready'}`}>
              <span className="upload-ready-dot" />
              Resume {hasResume ? 'uploaded' : 'needed'}
            </div>
          </div>

          <button
            className="btn btn-primary btn-lg"
            onClick={handleAnalyze}
            disabled={!isReady}
            id="analyze-button"
            style={{ opacity: isReady ? 1 : 0.5, cursor: isReady ? 'pointer' : 'not-allowed' }}
          >
            {!state.apiKey ? 'Set API Key First' : 'Analyze Resume'}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
