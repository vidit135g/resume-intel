import { useEffect, useState } from 'react';
import { getScoreColor } from '../utils/constants';
import './ScoreGauge.css';

export default function ScoreGauge({ score = 0, size = 120, label, subtitle, className = '' }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const scoreColor = getScoreColor(score);
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    // Animate the score counting up
    const duration = 1500;
    const start = performance.now();

    function animate(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setAnimatedScore(Math.round(score * eased));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [score]);

  const fontSize = size >= 120 ? 'var(--text-3xl)' : size >= 80 ? 'var(--text-xl)' : 'var(--text-lg)';

  return (
    <div className={`score-card glass-card-static ${className}`}>
      <div className="score-gauge" style={{ width: size, height: size }}>
        <svg width={size} height={size}>
          <circle className="score-gauge-bg" cx={size / 2} cy={size / 2} r={radius} />
          <circle
            className="score-gauge-fill"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={scoreColor.color}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ filter: `drop-shadow(0 0 8px ${scoreColor.color}40)` }}
          />
        </svg>
        <div className="score-gauge-center">
          <span
            className="score-gauge-value"
            style={{ fontSize, color: scoreColor.color }}
          >
            {animatedScore}
          </span>
        </div>
      </div>
      {label && <div className="score-card-title">{label}</div>}
      {subtitle && <div className="score-card-subtitle">{subtitle}</div>}
    </div>
  );
}
