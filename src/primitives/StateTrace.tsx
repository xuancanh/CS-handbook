import { useState } from 'react';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';

export interface StateTraceStep {
  label: string;
  summary: string;
  status?: 'normal' | 'fault' | 'ok';
  state: Record<string, string>;
}

export function StateTrace({
  title,
  columns = ['Field / Register', 'Value', 'Transition'],
  steps,
}: {
  title: string;
  columns?: [string, string, string];
  steps: StateTraceStep[];
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const current = steps[stepIdx] ?? steps[0];
  const prev = stepIdx > 0 ? steps[stepIdx - 1] : null;
  const keys = Object.keys(current?.state ?? {});

  return (
    <div className="prim-shell">
      <div className="prim-header">
        <div className="prim-title">
          <Layers size={15} />
          <span>{title}</span>
        </div>
        <div className="prim-controls">
          <button
            type="button"
            className="step-btn"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {stepIdx + 1} / {steps.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx === steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="step-pills">
        {steps.map((s, idx) => (
          <button
            key={`${s.label}-${idx}`}
            type="button"
            className={`step-pill ${idx === stepIdx ? 'active' : ''}`}
            onClick={() => setStepIdx(idx)}
          >
            {idx + 1}. {s.label}
          </button>
        ))}
      </div>

      <div
        className={`state-step-summary ${
          current.status === 'fault'
            ? 'lab-banner--danger'
            : current.status === 'ok'
            ? 'lab-banner--ok'
            : ''
        }`}
      >
        <strong>{current.label}:</strong> {current.summary}
      </div>

      <table className="state-trace-table">
        <thead>
          <tr>
            <th>{columns[0]}</th>
            <th>{columns[1]}</th>
            <th>{columns[2]}</th>
          </tr>
        </thead>
        <tbody>
          {keys.map((key) => {
            const val = current.state[key];
            const prevVal = prev ? prev.state[key] : undefined;
            const changed = prev !== null && prevVal !== val;
            const isFaultRow = current.status === 'fault' && changed;
            return (
              <tr
                key={key}
                className={`state-trace-row ${
                  isFaultRow ? 'fault' : changed ? 'changed' : ''
                }`}
              >
                <td className="mono" style={{ fontWeight: 600 }}>
                  {key}
                </td>
                <td className="mono">{val}</td>
                <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {changed ? (
                    <span>
                      <span className="mono" style={{ textDecoration: 'line-through', opacity: 0.7 }}>
                        {prevVal}
                      </span>
                      <span className="state-diff-tag">MODIFIED</span>
                    </span>
                  ) : prev === null ? (
                    'initial'
                  ) : (
                    'unchanged'
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
