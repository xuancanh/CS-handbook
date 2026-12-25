import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, GitCommitHorizontal } from 'lucide-react';

export interface SequenceActor {
  id: string;
  label: string;
  sublabel?: string;
}

export interface SequenceStep {
  from: string;
  to: string;
  label: string;
  detail: string;
  cost?: string;
  kind?: 'normal' | 'fault' | 'return';
}

export function SequenceDiagram({
  title,
  actors,
  steps,
}: {
  title: string;
  actors: SequenceActor[];
  steps: SequenceStep[];
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const actorIndex = new Map(actors.map((a, idx) => [a.id, idx]));
  const current = steps[stepIdx] ?? steps[0];

  return (
    <div className="prim-shell">
      <div className="prim-header">
        <div className="prim-title">
          <GitCommitHorizontal size={15} />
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

      <div className="seq-grid">
        <div
          className="seq-actors"
          style={{ gridTemplateColumns: `repeat(${actors.length}, minmax(120px, 1fr))` }}
        >
          {actors.map((actor) => (
            <div key={actor.id} className="seq-actor-box">
              <div>{actor.label}</div>
              {actor.sublabel && <div className="seq-actor-sub">{actor.sublabel}</div>}
            </div>
          ))}
        </div>

        <div className="seq-steps">
          {steps.map((step, idx) => {
            const fromIdx = actorIndex.get(step.from) ?? 0;
            const toIdx = actorIndex.get(step.to) ?? 0;
            const left = Math.min(fromIdx, toIdx);
            const right = Math.max(fromIdx, toIdx);
            const isSelf = fromIdx === toIdx;
            const isRightward = toIdx >= fromIdx;
            const isActive = idx === stepIdx;
            const isFuture = idx > stepIdx;

            return (
              <div
                key={`${step.label}-${idx}`}
                className={`seq-row ${isActive ? 'active' : ''} ${
                  isFuture ? 'future' : ''
                } ${step.kind === 'fault' ? 'fault' : ''}`}
                style={{
                  gridTemplateColumns: `repeat(${actors.length}, minmax(120px, 1fr))`,
                  gap: '0.75rem',
                }}
                onClick={() => setStepIdx(idx)}
              >
                <div
                  style={{
                    gridColumn: `${left + 1} / ${right + 2}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    justifyContent: isSelf ? 'center' : 'space-between',
                  }}
                >
                  {!isSelf && !isRightward && (
                    <ArrowLeft
                      size={15}
                      style={{
                        color: step.kind === 'fault' ? 'var(--danger)' : 'var(--accent)',
                        flexShrink: 0,
                      }}
                    />
                  )}
                  <div
                    style={{
                      flex: isSelf ? '0 1 auto' : 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.45rem',
                      borderBottom: isSelf
                        ? 'none'
                        : `2px ${step.kind === 'return' ? 'dashed' : 'solid'} ${
                            step.kind === 'fault' ? 'var(--danger)' : 'var(--accent)'
                          }`,
                      padding: isSelf ? '0.25rem 0.6rem' : '0.15rem 0.4rem',
                      borderRadius: isSelf ? 'var(--radius-xs)' : 0,
                      background: isSelf ? 'var(--bg-subtle)' : 'transparent',
                      border: isSelf ? '1px solid var(--border-strong)' : undefined,
                      fontSize: '0.81rem',
                      fontWeight: isActive ? 650 : 500,
                      color: 'var(--text)',
                    }}
                  >
                    <span className="mono" style={{ opacity: 0.6, fontSize: '0.72rem' }}>
                      {idx + 1}.
                    </span>
                    <span>{step.label}</span>
                    {step.cost && (
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.72rem',
                          color: 'var(--text-muted)',
                          padding: '0.05rem 0.35rem',
                          borderRadius: 4,
                          background: 'var(--bg-subtle)',
                        }}
                      >
                        {step.cost}
                      </span>
                    )}
                  </div>
                  {!isSelf && isRightward && (
                    <ArrowRight
                      size={15}
                      style={{
                        color: step.kind === 'fault' ? 'var(--danger)' : 'var(--accent)',
                        flexShrink: 0,
                      }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {current && (
        <div
          className={`state-step-summary ${
            current.kind === 'fault' ? 'lab-banner--danger' : ''
          }`}
        >
          <strong>
            Step {stepIdx + 1} — {current.label}:
          </strong>{' '}
          {current.detail}
        </div>
      )}
    </div>
  );
}
