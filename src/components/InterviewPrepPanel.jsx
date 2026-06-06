import { useState } from 'react';
import { MessageSquare, Target, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';

export default function InterviewPrepPanel({ interviewResults }) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!interviewResults || !interviewResults.questions) return null;

  return (
    <div className="glass-card-static" style={{ marginTop: 'var(--space-6)' }}>
      <div className="dashboard-section-header">
        <MessageSquare size={24} style={{ color: 'var(--accent-indigo)' }} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--text-primary)' }}>AI Interview Prep</h2>
      </div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
        Based on your resume gaps and the job description, prepare for these highly probable questions:
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {interviewResults.questions.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              style={{ 
                background: 'var(--bg-elevated)', 
                border: '1px solid var(--border-default)',
                borderRadius: '12px',
                overflow: 'hidden'
              }}
            >
              <button 
                onClick={() => setOpenIndex(isOpen ? null : index)}
                style={{ 
                  width: '100%', 
                  padding: 'var(--space-4)', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'flex-start',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                    <Target size={14} style={{ color: 'var(--accent-indigo)' }} />
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', fontWeight: 600 }}>{item.focus}</span>
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 500, lineHeight: 1.4 }}>{item.question}</div>
                </div>
                <div style={{ marginLeft: 'var(--space-4)', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>
              
              {isOpen && (
                <div style={{ padding: '0 var(--space-4) var(--space-4)', borderTop: '1px solid var(--border-subtle)', background: 'rgba(0,0,0,0.02)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
                    <Lightbulb size={20} style={{ color: 'var(--warning)', flexShrink: 0 }} />
                    <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: 'var(--space-1)' }}>Answering Strategy:</strong>
                      {item.strategy}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
