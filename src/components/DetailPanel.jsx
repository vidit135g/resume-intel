import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getScoreColor } from '../utils/constants';
import './DetailPanel.css';

export default function DetailPanel({ title, icon: Icon, score, children, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const scoreStyle = score != null ? getScoreColor(score) : null;

  return (
    <div className="detail-panel glass-card-static">
      <div
        className="detail-panel-header"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
      >
        <div className="detail-panel-header-left">
          {Icon && <Icon size={20} className="detail-panel-header-icon" />}
          <span className="detail-panel-header-title">{title}</span>
          {score != null && (
            <span
              className="detail-panel-header-badge"
              style={{ background: scoreStyle.bg, color: scoreStyle.color }}
            >
              {score}/100
            </span>
          )}
        </div>
        <ChevronDown size={18} className={`detail-panel-chevron ${isOpen ? 'open' : ''}`} />
      </div>
      <div className={`detail-panel-body ${isOpen ? 'open' : ''}`}>
        <div className="detail-panel-content">{children}</div>
      </div>
    </div>
  );
}
