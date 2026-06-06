import { useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  Shield,
  Target,
  Brain,
  FileSearch,
  BarChart3,
  FileEdit,
  Download,
  Briefcase,
  FileText,
  X,
} from 'lucide-react';
import { useAnalysisContext } from '../context/AnalysisContext';
import './LandingPage.css';

const FEATURES = [
  {
    icon: FileSearch,
    title: 'JD Quality Assessment',
    description:
      'AI-powered job description analysis evaluating clarity, completeness, bias, and skill definition quality.',
  },
  {
    icon: Shield,
    title: 'ATS Simulation',
    description:
      'Full ATS compliance check analyzing formatting, structure, readability, and keyword optimization.',
  },
  {
    icon: Brain,
    title: 'Semantic Matching',
    description:
      'Deep LLM-powered matching that understands context — "Azure Security Reviews" matches "Cloud Security Assessments".',
  },
  {
    icon: BarChart3,
    title: 'Weighted Scoring',
    description:
      'Enterprise-grade scoring across skills, experience, responsibilities, certifications, and education.',
  },
  {
    icon: Briefcase,
    title: 'Recruiter Intelligence',
    description:
      'Simulated senior recruiter review with strengths, weaknesses, concerns, and interview recommendations.',
  },
  {
    icon: FileEdit,
    title: 'Resume Enhancement',
    description:
      'AI-generated bullet rewrites, keyword optimization, and full ATS-optimized resume rewrite.',
  },
  {
    icon: Target,
    title: 'Gap Analysis',
    description:
      'Identifies critical, important, and optional missing skills with actionable closure recommendations.',
  },
  {
    icon: Download,
    title: 'Professional Reports',
    description:
      'Download comprehensive PDF and DOCX reports with scores, analysis, and improvement suggestions.',
  },
  {
    icon: Sparkles,
    title: 'Full Explainability',
    description:
      'Every score includes reasoning, evidence found, and evidence missing — no black boxes.',
  },
];

export default function LandingPage() {
  const { state, dispatch } = useAnalysisContext();
  const [activeModal, setActiveModal] = useState(null);

  const handleGetStarted = () => {
    if (!state.apiKey) {
      document.querySelector('[aria-label="Configure API key"]')?.click();
      return;
    }
    dispatch({ type: 'SET_PAGE', payload: 'upload' });
  };

  return (
    <div className="landing">
      <div className="neon-grid-bg" />
      
      <section className="landing-hero">
        {/* Hero content wrapper */}
        <div className="hero-interactive-container">
          
          {/* Top Pill Nav Bar */}
          <div className="landing-pill animate-fade-in">
            <span className="landing-pill-logo">
              <Brain size={12} />
            </span>
            <span onClick={() => setActiveModal('whats-new')}>What's New</span>
            <span className="landing-pill-sep" />
            <span onClick={() => setActiveModal('security')}>Security</span>
            <span className="landing-pill-sep" />
            <span onClick={() => setActiveModal('reports')}>Reports</span>
          </div>

          {/* Floating Card 1 (Top Left) */}
          <div className="floating-card card-top-left animate-fade-in" style={{ animationDelay: '300ms' }}>
            <div className="floating-card-icon calendar-style">
              <span className="calendar-num">92%</span>
              <span className="calendar-lbl">ATS</span>
            </div>
            <div className="floating-card-details">
              <div className="floating-card-title">ATS Checked</div>
              <div className="floating-card-sub">Perfect formatting</div>
            </div>
          </div>

          {/* Floating Card 2 (Top Right) */}
          <div className="floating-card card-top-right animate-fade-in" style={{ animationDelay: '450ms' }}>
            <div className="floating-card-details">
              <div className="floating-card-title">
                Technical Screen <span className="chevron">▼</span>
              </div>
              <div className="floating-card-sub">Strong Match, High Alignment</div>
            </div>
          </div>

          {/* Floating Card 3 (Middle Left) */}
          <div className="floating-card card-middle-left animate-fade-in" style={{ animationDelay: '600ms' }}>
            <div className="floating-card-badge-icon">
              <FileText size={13} />
            </div>
            <span className="floating-card-text">ATS Audit Passed</span>
          </div>

          {/* Floating Card 4 (Bottom Right) */}
          <div className="floating-card card-bottom-right animate-fade-in" style={{ animationDelay: '750ms' }}>
            <div className="floating-card-title">
              Resume Improvements <span className="chevron">▼</span>
            </div>
            <ul className="floating-card-list">
              <li><span className="list-check">✓</span> Quantify achievements (+25%)</li>
              <li><span className="list-check">✓</span> Include Kubernetes skills</li>
              <li><span className="list-check">✓</span> Clear section hierarchy</li>
            </ul>
          </div>

          {/* Central Typography Heading */}
          <h1 className="landing-title animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            AI intelligence for
            <br />
            <span className="landing-title-serif">your</span>
            <br />
            best career
          </h1>

          <p className="landing-subtitle animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            Resume Intel surfaces what's missing, what's compatible, and
            <br />
            what to improve, so you can stand out.
          </p>

          <div className="landing-cta-group animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <button className="btn btn-primary btn-lg landing-cta-btn" onClick={handleGetStarted} id="cta-get-started">
              {state.apiKey ? 'Start Analysis' : 'Get Started'}
            </button>
          </div>
        </div>
      </section>

      {/* Feature Details Grid */}
      <section className="landing-features container">
        <h2 className="landing-features-title">
          Everything You Need for <span className="gradient-text">Resume Analysis</span>
        </h2>
        <p className="landing-features-subtitle">
          A comprehensive AI platform that combines ATS scanning, semantic matching, and recruiter-grade evaluation.
        </p>

        <div className="landing-features-grid stagger-children">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="feature-card glass-card">
              <div className="feature-icon">
                <feature.icon size={22} />
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-powered">
        <div className="landing-powered-label">Built with</div>
        <div className="landing-powered-logos">
          <span className="landing-powered-item">Gemini 2.5</span>
          <span className="landing-powered-item">React</span>
          <span className="landing-powered-item">Chart.js</span>
          <span className="landing-powered-item">PDF.js</span>
        </div>
      </section>

      {activeModal && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" role="dialog" aria-modal="true" style={{ maxWidth: '560px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon">
                {activeModal === 'whats-new' && <Brain size={22} />}
                {activeModal === 'security' && <Shield size={22} />}
                {activeModal === 'reports' && <FileText size={22} />}
              </div>
              <div style={{ flex: 1 }}>
                <div className="modal-title">
                  {activeModal === 'whats-new' && "What's New"}
                  {activeModal === 'security' && "Security & Privacy"}
                  {activeModal === 'reports' && "Introducing Reports"}
                </div>
                <div className="modal-subtitle" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {activeModal === 'whats-new' && "Latest updates & features"}
                  {activeModal === 'security' && "How we protect your data"}
                  {activeModal === 'reports' && "AI-powered analysis modules"}
                </div>
              </div>
              <button 
                onClick={() => setActiveModal(null)} 
                className="btn btn-ghost btn-icon" 
                aria-label="Close modal"
                style={{ alignSelf: 'flex-start', padding: 'var(--space-1)', marginTop: '-8px', marginRight: '-8px' }}
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: 'var(--space-1)' }}>
              {activeModal === 'whats-new' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--bg-fill-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      Resume Refinement Engine (v2.0)
                    </h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      Automatically rewrite, align, and refine your resume bullet points to match target job description keywords without fabricating experience.
                    </p>
                  </div>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--bg-fill-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      Standardized PDF & DOCX Exporters
                    </h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      Download refined resumes in a strict single-column layout using standard Arial font, ensuring full compatibility with ATS parsing systems.
                    </p>
                  </div>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--bg-fill-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      Graceful Pipeline Resumption
                    </h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      If Gemini API experiences temporary high demand (503), the analysis state is fully preserved. Simply resume in one click without re-uploading documents.
                    </p>
                  </div>
                </div>
              )}

              {activeModal === 'security' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--bg-fill-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      Local API Key Storage
                    </h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      Your Gemini API key is stored locally in your browser's <code>localStorage</code>. It is only ever transmitted directly to Google's official endpoints for completion.
                    </p>
                  </div>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--bg-fill-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      Zero Document Retention
                    </h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      Parsed resumes and job descriptions are held purely in active component state. Once the browser session is closed, the document data is cleared.
                    </p>
                  </div>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--bg-fill-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      No Tracking Cookies
                    </h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      We operate a strict no-tracking policy. No behavioral trackers or tracking scripts are deployed, guaranteeing total isolation of your professional data.
                    </p>
                  </div>
                </div>
              )}

              {activeModal === 'reports' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--bg-fill-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      ATS Scoring Simulation
                    </h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      Simulate a standard Applicant Tracking System parsing run to flag format warnings, structure leaks, and critical keyword density.
                    </p>
                  </div>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--bg-fill-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      Semantic Match Alignment
                    </h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      Assess alignment using contextual meaning and sentence embeddings rather than simple keyword counts, ensuring a realistic fit assessment.
                    </p>
                  </div>
                  <div style={{ padding: 'var(--space-3)', background: 'var(--bg-fill-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      Human Recruiter Assessment
                    </h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      Get a detailed strengths and weaknesses review matching the criteria of technical hiring managers and talent partners.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-actions" style={{ marginTop: 'var(--space-6)' }}>
              <button className="btn btn-secondary" onClick={() => setActiveModal(null)} style={{ flex: 'none', margin: '0 auto', minWidth: '100px' }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
