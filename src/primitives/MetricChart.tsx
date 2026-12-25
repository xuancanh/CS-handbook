import { useState } from 'react';
import { BarChart3 } from 'lucide-react';

export interface MetricBarItem {
  label: string;
  sublabel?: string;
  value: number;
  displayValue: string;
  tone?: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'teal';
}

const TONE_COLOR: Record<NonNullable<MetricBarItem['tone']>, string> = {
  accent: 'var(--accent)',
  ok: 'var(--ok)',
  warn: 'var(--warn)',
  danger: 'var(--danger)',
  purple: 'var(--purple)',
  teal: 'var(--teal)',
};

export function MetricChart({
  title,
  items,
  defaultScale = 'log',
  allowScaleToggle = true,
  footnote,
}: {
  title: string;
  items: MetricBarItem[];
  defaultScale?: 'log' | 'linear';
  allowScaleToggle?: boolean;
  footnote?: string;
}) {
  const [scale, setScale] = useState<'log' | 'linear'>(defaultScale);

  const maxVal = Math.max(...items.map((i) => i.value), 1);
  const minPositive = Math.min(...items.map((i) => Math.max(i.value, 0.1)), 1);
  const logMin = Math.log10(minPositive * 0.5);
  const logMax = Math.log10(maxVal * 1.15);

  const getPct = (v: number) => {
    if (scale === 'linear') {
      return Math.max(2, Math.min(100, (v / maxVal) * 100));
    }
    const lv = Math.log10(Math.max(v, 0.1));
    return Math.max(4, Math.min(100, ((lv - logMin) / Math.max(logMax - logMin, 0.01)) * 100));
  };

  return (
    <div className="prim-shell">
      <div className="prim-header">
        <div className="prim-title">
          <BarChart3 size={15} />
          <span>{title}</span>
        </div>
        {allowScaleToggle && (
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${scale === 'log' ? 'active' : ''}`}
              onClick={() => setScale('log')}
            >
              Log₁₀ scale
            </button>
            <button
              type="button"
              className={`step-btn ${scale === 'linear' ? 'active' : ''}`}
              onClick={() => setScale('linear')}
            >
              Linear scale
            </button>
          </div>
        )}
      </div>

      <div className="metric-bars">
        {items.map((item) => (
          <div key={item.label} className="metric-row">
            <div>
              <div className="metric-label">{item.label}</div>
              {item.sublabel && <div className="metric-sub">{item.sublabel}</div>}
            </div>
            <div className="metric-track" title={`${item.label}: ${item.displayValue}`}>
              <div
                className="metric-fill"
                style={{
                  width: `${getPct(item.value)}%`,
                  background: TONE_COLOR[item.tone ?? 'accent'],
                }}
              />
            </div>
            <div className="metric-value">{item.displayValue}</div>
          </div>
        ))}
      </div>

      {footnote && (
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{footnote}</div>
      )}
    </div>
  );
}
