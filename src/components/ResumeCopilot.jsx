import { useState } from 'react';
import { useAnalysisContext } from '../context/AnalysisContext';
import { Download, FileText, Sparkles, Edit2, Check, X } from 'lucide-react';
import { generateRefinedResumeDOCX, generateRefinedResumePDF } from '../services/reportGenerator';
import DetailPanel from './DetailPanel';

export default function ResumeCopilot() {
  const { state, dispatch } = useAnalysisContext();
  const { refinementResults } = state;

  const [editingPath, setEditingPath] = useState(null);
  const [editValue, setEditValue] = useState('');

  if (!refinementResults) return null;

  const handleEditClick = (path, value) => {
    setEditingPath(path);
    setEditValue(value);
  };

  const handleSave = () => {
    if (!editingPath) return;
    
    // Deep clone the results
    const updated = JSON.parse(JSON.stringify(refinementResults));
    
    // Simple path resolver (e.g., "summary" or "experience.0.bullets.1")
    const parts = editingPath.split('.');
    let current = updated;
    for (let i = 0; i < parts.length - 1; i++) {
      current = current[parts[i]];
    }
    current[parts[parts.length - 1]] = editValue;

    dispatch({ type: 'SET_REFINEMENT_RESULTS', payload: updated });
    setEditingPath(null);
  };

  const handleCancel = () => {
    setEditingPath(null);
  };

  const EditableText = ({ path, value, as = 'p', style = {} }) => {
    const isEditing = editingPath === path;

    if (isEditing) {
      return (
        <div style={{ position: 'relative', marginBottom: 'var(--space-2)' }}>
          <textarea
            autoFocus
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            style={{ 
              width: '100%', 
              minHeight: '80px', 
              padding: '8px', 
              fontSize: '12px', 
              fontFamily: 'Arial', 
              border: '2px solid var(--primary)', 
              borderRadius: '4px',
              outline: 'none',
              resize: 'vertical'
            }}
          />
          <div style={{ display: 'flex', gap: '4px', marginTop: '4px', justifyContent: 'flex-end' }}>
            <button onClick={handleSave} style={{ background: 'var(--success)', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}><Check size={12}/> Save</button>
            <button onClick={handleCancel} style={{ background: 'var(--surface-light)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}><X size={12}/> Cancel</button>
          </div>
        </div>
      );
    }

    const Tag = as;
    return (
      <div 
        className="copilot-editable-hover"
        style={{ position: 'relative', cursor: 'pointer', ...style }}
        onClick={() => handleEditClick(path, value)}
        title="Click to edit"
      >
        <Tag style={{ margin: 0, padding: '2px 4px', borderRadius: '4px', transition: 'background 0.2s' }}>{value}</Tag>
        <div className="copilot-edit-icon" style={{ position: 'absolute', top: '0', right: '-20px', color: 'var(--primary)', opacity: 0, transition: 'opacity 0.2s' }}>
          <Edit2 size={14} />
        </div>
      </div>
    );
  };

  return (
    <>
      <style>{`
        .copilot-editable-hover:hover .copilot-edit-icon { opacity: 1 !important; }
        .copilot-editable-hover:hover > * { background: rgba(74, 96, 209, 0.1); }
      `}</style>

      <DetailPanel title="Interactive Resume Copilot" icon={Sparkles} defaultOpen={true}>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 'var(--leading-relaxed)' }}>
          Click on any text block to manually refine the AI's suggestions. Your edits will be saved and included in the final PDF/DOCX downloads.
        </p>

        {/* Refinement Downloads */}
        <div className="refinement-downloads" style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => generateRefinedResumeDOCX(refinementResults)}
          >
            <Download size={14} /> Download Refined DOCX
          </button>
          <button 
            className="btn btn-secondary btn-sm"
            onClick={() => generateRefinedResumePDF(refinementResults)}
          >
            <FileText size={14} /> Download Refined PDF
          </button>
        </div>

        <div className="refinement-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 'var(--space-6)' }}>
          
          {/* Resume Sheet Preview */}
          <div className="resume-preview-sheet" style={{ background: '#ffffff', color: '#1e293b', padding: 'var(--space-8)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-strong)', fontFamily: 'Arial, sans-serif', fontSize: '12px', lineHeight: '1.5', minHeight: '600px', textAlign: 'left' }}>
            
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-5)' }}>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#0f172a', marginBottom: '4px' }}>
                {refinementResults.personal?.name}
              </div>
              <div style={{ fontSize: '9px', color: '#64748b' }}>
                {[
                  refinementResults.personal?.email,
                  refinementResults.personal?.phone,
                  refinementResults.personal?.location,
                  ...(refinementResults.personal?.links || [])
                ].filter(Boolean).join('  |  ')}
              </div>
            </div>

            {/* Summary */}
            {refinementResults.summary && (
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <div style={{ fontSize: '11px', fontWeight: 'bold', borderBottom: '1px solid #cbd5e1', paddingBottom: '2px', marginBottom: '6px', textTransform: 'uppercase', color: '#334155' }}>
                  Professional Summary
                </div>
                <EditableText path="summary" value={refinementResults.summary} style={{ textAlign: 'justify' }} />
              </div>
            )}

            {/* Experience */}
            {refinementResults.experience?.length > 0 && (
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <div style={{ fontSize: '11px', fontWeight: 'bold', borderBottom: '1px solid #cbd5e1', paddingBottom: '2px', marginBottom: '6px', textTransform: 'uppercase', color: '#334155' }}>
                  Professional Experience
                </div>
                {refinementResults.experience.map((exp, i) => (
                  <div key={i} style={{ marginBottom: 'var(--space-3)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2px' }}>
                      <div style={{ fontWeight: 'bold', fontSize: '11.5px', color: '#0f172a' }}>{exp.title}</div>
                      <div style={{ fontSize: '10px', color: '#64748b' }}>{exp.dates}</div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                      <div style={{ fontStyle: 'italic', fontSize: '11px', color: '#475569' }}>{exp.company} {exp.location ? `— ${exp.location}` : ''}</div>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '16px', color: '#334155' }}>
                      {exp.bullets.map((bullet, j) => (
                        <li key={j} style={{ marginBottom: '3px' }}>
                          <EditableText path={`experience.${i}.bullets.${j}`} value={bullet} as="span" />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            
            {/* Skills */}
            {refinementResults.skills?.length > 0 && (
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <div style={{ fontSize: '11px', fontWeight: 'bold', borderBottom: '1px solid #cbd5e1', paddingBottom: '2px', marginBottom: '6px', textTransform: 'uppercase', color: '#334155' }}>
                  Core Competencies & Skills
                </div>
                <div style={{ color: '#334155' }}>
                  <EditableText path="skills" value={refinementResults.skills.join(', ')} as="span" />
                </div>
              </div>
            )}

          </div>

          {/* Keywords / Copilot Insights Panel */}
          <div className="refinement-insight-panel">
            <div className="insight-card" style={{ background: 'var(--surface)', padding: 'var(--space-5)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                <Sparkles size={18} style={{ color: 'var(--primary)' }} />
                <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>Copilot AI Modifications</h3>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 'var(--leading-relaxed)' }}>
                The AI has strategically embedded the following high-priority ATS keywords naturally into your experience bullets:
              </p>
              <div className="keyword-chips" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                {(refinementResults.keywordsIntegrated || []).slice(0, 15).map((kw, i) => (
                  <span key={i} className="chip badge-primary" style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: '4px', background: 'rgba(74, 96, 209, 0.15)', color: 'var(--primary-light)', border: '1px solid rgba(74, 96, 209, 0.3)' }}>
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </DetailPanel>
    </>
  );
}
