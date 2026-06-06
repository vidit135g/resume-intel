import { DollarSign, TrendingUp, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function SalaryStrategyPanel({ salaryResults }) {
  if (!salaryResults) return null;

  const score = parseInt(salaryResults.leverageScore, 10) || 50;
  const isHigh = score >= 80;
  const isMed = score >= 50 && score < 80;
  
  const color = isHigh ? 'var(--success)' : isMed ? 'var(--warning)' : 'var(--danger)';
  const Icon = isHigh ? CheckCircle2 : isMed ? TrendingUp : ShieldAlert;

  return (
    <div className="glass-card-static" style={{ marginTop: 'var(--space-6)' }}>
      <div className="dashboard-section-header">
        <DollarSign size={24} style={{ color: 'var(--success)' }} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--text-primary)' }}>Salary Negotiation Intelligence</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-5)' }}>
        
        {/* Leverage Score Card */}
        <div style={{ background: 'var(--bg-elevated)', padding: 'var(--space-4)', borderRadius: '12px', border: '1px solid var(--border-default)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>Negotiation Leverage</div>
          
          <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: `conic-gradient(${color} ${score}%, var(--border-strong) 0)` }}>
            <div style={{ position: 'absolute', inset: '8px', background: 'var(--bg-secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 300, color: 'var(--text-primary)' }}>{score}</span>
            </div>
          </div>
          
          <div style={{ marginTop: 'var(--space-4)', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>
            <Icon size={16} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '6px', color }} />
            {salaryResults.leverageAssessment}
          </div>
        </div>

        {/* Strategy Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div style={{ background: 'var(--bg-elevated)', padding: 'var(--space-4)', borderRadius: '12px', border: '1px solid var(--border-default)' }}>
            <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: 'var(--space-2)' }}>Estimated Market Rate</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 500, color: 'var(--text-primary)' }}>{salaryResults.marketRateEstimate}</div>
          </div>

          <div style={{ background: 'var(--bg-elevated)', padding: 'var(--space-4)', borderRadius: '12px', border: '1px solid var(--border-default)', flex: 1 }}>
            <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>Custom Talking Points</div>
            <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              {salaryResults.talkingPoints?.map((pt, i) => (
                <li key={i} style={{ marginBottom: 'var(--space-2)' }}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
