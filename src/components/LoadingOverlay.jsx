import { AlertTriangle, RotateCcw, CheckCircle, Circle, Server, RefreshCw } from 'lucide-react';
import { useAnalysisContext } from '../context/AnalysisContext';
import { useAnalysis } from '../hooks/useAnalysis';
import './LoadingOverlay.css';

function NodeNetwork({ progress, currentStep }) {
  // Maps active state to node IDs
  const nodes = [
    { id: 'parse-jd', label: 'JD', x: 60, y: 50 },
    { id: 'parse-resume', label: 'Resume', x: 240, y: 50 },
    { id: 'ats-check', label: 'ATS', x: 50, y: 150 },
    { id: 'matching', label: 'Semantic', x: 250, y: 150 },
    { id: 'recruiter', label: 'Review', x: 150, y: 200 },
  ];

  return (
    <div className="node-network-container">
      <svg width="300" height="240" viewBox="0 0 300 240" className="node-network-svg">
        <defs>
          <filter id="neon-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connection lines */}
        {nodes.map((node, i) => {
          const isActive = currentStep && currentStep.toLowerCase().includes(node.label.toLowerCase());
          return (
            <line
              key={`line-${i}`}
              x1="150"
              y1="100"
              x2={node.x}
              y2={node.y}
              style={{
                stroke: isActive ? 'var(--accent-pink)' : 'var(--border-strong)',
                strokeWidth: isActive ? 3 : 1.5,
                strokeDasharray: isActive ? '5 5' : 'none',
                animation: isActive ? 'line-pulse 1.5s linear infinite' : 'none',
                transition: 'all 0.5s ease',
              }}
            />
          );
        })}

        {/* Center Node (AI Core) */}
        <g transform="translate(150, 100)">
          <circle
            cx="0"
            cy="0"
            r="32"
            style={{
              fill: 'var(--bg-secondary)',
              stroke: 'var(--accent-blue)',
              strokeWidth: 3,
              filter: 'url(#neon-glow-cyan)',
            }}
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            style={{
              fontSize: '14px',
              fontWeight: 'bold',
              fill: 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {Math.round(progress)}%
          </text>
        </g>

        {/* Orbiting Nodes */}
        {nodes.map((node, i) => {
          const isActive = currentStep && currentStep.toLowerCase().includes(node.label.toLowerCase());
          return (
            <g key={`node-${i}`} className={`network-node ${isActive ? 'active' : ''}`}>
              <circle
                cx={node.x}
                cy={node.y}
                r="20"
                style={{
                  fill: isActive ? 'var(--accent-pink)' : 'var(--bg-secondary)',
                  stroke: isActive ? 'var(--accent-deep)' : 'var(--border-default)',
                  strokeWidth: 2,
                  filter: isActive ? 'drop-shadow(0 0 10px var(--accent-pink))' : 'none',
                  transition: 'all 0.5s ease',
                }}
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                style={{
                  fontSize: '9px',
                  fontWeight: 650,
                  fill: isActive ? 'var(--text-inverse)' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-sans)',
                  transition: 'all 0.5s ease',
                }}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function LoadingOverlay({ progress = 0, step = '', error = null }) {
  const { state, dispatch } = useAnalysisContext();
  const { runAnalysis } = useAnalysis();

  if (error) {
    const errStr = String(error);
    const is503 = errStr.includes('503') ||
      errStr.toLowerCase().includes('high demand') ||
      errStr.toLowerCase().includes('unavailable') ||
      errStr.toLowerCase().includes('temporary') ||
      errStr.toLowerCase().includes('busy');

    // Determine completion status of pipeline phases
    const phase1 = state.jdText && state.resumeText;
    const phase2 = state.atsResults && state.matchResults && state.recruiterResults;
    const phase3 = state.enhancementResults;
    const phase4 = state.refinementResults;

    return (
      <div className="loading-overlay-page">
        <div className="page-hero">
          <div className="page-hero-content">
            <h1 style={{ fontSize: '3rem', fontWeight: 350, letterSpacing: '-0.03em', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
              {is503 ? (
                <>Gemini <span className="gradient-text">Overload (503)</span></>
              ) : (
                <>Analysis <span className="gradient-text">Failed</span></>
              )}
            </h1>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--text-secondary)' }}>
              {is503 
                ? 'The AI model is experiencing high demand. Don\'t worry, your progress is saved!'
                : 'Something went wrong during document processing'}
            </p>
          </div>
        </div>

        <div className="container" style={{ position: 'relative', marginTop: '-45px', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-5)', paddingBottom: 'var(--space-16)' }}>
          <div className="neon-grid-bg" />
          
          <div className="loading-error-icon" style={{ 
            marginTop: 'var(--space-8)',
            background: is503 ? 'rgba(245, 158, 11, 0.1)' : 'var(--error-bg)',
            color: is503 ? 'var(--warning, #f59e0b)' : 'var(--error)'
          }}>
            {is503 ? <Server size={28} /> : <AlertTriangle size={28} />}
          </div>

          <p className="loading-error-message" style={{ maxWidth: '500px', textAlign: 'center', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
            {is503 
              ? 'Google Gemini servers are currently experiencing extremely high traffic. You can resume processing immediately from the point of interruption without losing parsed document contents.'
              : errStr}
          </p>

          {/* Status Tracker */}
          <div className="pipeline-status-card glass-card-static" style={{ width: '100%', maxWidth: '500px', padding: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', background: 'var(--bg-glass)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 650, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text-tertiary)', borderBottom: '1px solid var(--border-default)', paddingBottom: 'var(--space-2)' }}>
              Analysis Pipeline Progress
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {/* Phase 1 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>1. Document Extraction & Parsing</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--success)' }}>
                  <CheckCircle size={14} /> Completed
                </span>
              </div>

              {/* Phase 2 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>2. ATS Simulation & Semantic Match</span>
                {phase2 ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--success)' }}>
                    <CheckCircle size={14} /> Completed
                  </span>
                ) : !phase1 ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-xs)', fontWeight: 650, color: 'var(--text-tertiary)' }}>
                    <Circle size={14} /> Pending
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-xs)', fontWeight: 650, color: 'var(--error)' }}>
                    <AlertTriangle size={14} /> Failed here
                  </span>
                )}
              </div>

              {/* Phase 3 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>3. Enhancement Suggestions</span>
                {phase3 ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--success)' }}>
                    <CheckCircle size={14} /> Completed
                  </span>
                ) : !phase2 ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-xs)', fontWeight: 650, color: 'var(--text-tertiary)' }}>
                    <Circle size={14} /> Pending
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-xs)', fontWeight: 650, color: 'var(--error)' }}>
                    <AlertTriangle size={14} /> Failed here
                  </span>
                )}
              </div>

              {/* Phase 4 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>4. AI Resume Refinement</span>
                {phase4 ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--success)' }}>
                    <CheckCircle size={14} /> Completed
                  </span>
                ) : !phase3 ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-xs)', fontWeight: 650, color: 'var(--text-tertiary)' }}>
                    <Circle size={14} /> Pending
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--text-xs)', fontWeight: 650, color: 'var(--error)' }}>
                    <AlertTriangle size={14} /> Failed here
                  </span>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', justifyContent: 'center', marginTop: 'var(--space-4)' }}>
            <button
              className="btn btn-primary"
              onClick={() => runAnalysis()}
            >
              <RefreshCw size={16} />
              Resume Analysis
            </button>
            
            <button
              className="btn"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', color: 'var(--text-secondary)' }}
              onClick={() => {
                dispatch({ type: 'RESET_ANALYSIS' });
                dispatch({ type: 'SET_PAGE', payload: 'upload' });
              }}
            >
              <RotateCcw size={16} />
              Reset & Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="loading-overlay-page">
      <div className="page-hero">
        <div className="page-hero-content">
          <h1 style={{ fontSize: '3rem', fontWeight: 350, letterSpacing: '-0.03em', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
            Processing <span className="gradient-text">Documents</span>
          </h1>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--text-secondary)', maxWidth: '600px' }}>
            Our AI engine is scanning, checking ATS, and assessing recruiter match
          </p>
        </div>
      </div>

      <div className="container" style={{ position: 'relative', marginTop: '-45px', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 'var(--space-16)' }}>
        <div className="neon-grid-bg" />
        {/* Node Network Simulation Visualizer */}
        <NodeNetwork progress={progress} currentStep={step} />

        <div className="loading-step" style={{ marginTop: 'var(--space-6)' }}>{step || 'Initializing analysis...'}</div>
        <div className="loading-substep">{progress < 95 ? 'This may take 30–60 seconds depending on document complexity' : 'Finalizing analysis details...'}</div>

        <div className="loading-bar-container">
          <div className="loading-bar">
            <div className="loading-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
