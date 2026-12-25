import { useState } from 'react';
import { ChevronLeft, ChevronRight, Sigma } from 'lucide-react';
import { MathFormula } from './MathFormula';

export interface DerivationStep {
  label: string;
  tex: string;
  note: string;
}

export function Derivation({
  title,
  steps,
  revealAllByDefault = false,
}: {
  title: string;
  steps: DerivationStep[];
  revealAllByDefault?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(
    revealAllByDefault ? steps.length - 1 : 0
  );
  const [showAll, setShowAll] = useState(revealAllByDefault);

  return (
    <div className="prim-shell">
      <div className="prim-header">
        <div className="prim-title">
          <Sigma size={15} />
          <span>{title}</span>
        </div>
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${showAll ? 'active' : ''}`}
            onClick={() => setShowAll((v) => !v)}
          >
            {showAll ? 'Step-by-step' : 'Show all'}
          </button>
          {!showAll && (
            <>
              <button
                type="button"
                className="step-btn"
                disabled={activeIdx === 0}
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={14} />
              </button>
              <span className="slide-counter">
                {activeIdx + 1} / {steps.length}
              </span>
              <button
                type="button"
                className="step-btn primary"
                disabled={activeIdx === steps.length - 1}
                onClick={() => setActiveIdx((i) => Math.min(steps.length - 1, i + 1))}
              >
                Next <ChevronRight size={14} />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="derivation-list">
        {steps.map((step, idx) => {
          const isActive = showAll ? false : idx === activeIdx;
          const isDimmed = !showAll && idx > activeIdx;
          return (
            <div
              key={`${step.label}-${idx}`}
              className={`derivation-step ${isActive ? 'active' : ''} ${
                isDimmed ? 'dimmed' : ''
              }`}
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setShowAll(false);
                setActiveIdx(idx);
              }}
            >
              <div className="derivation-step-head">
                <span className="derivation-step-label">
                  {idx + 1}. {step.label}
                </span>
              </div>
              <MathFormula tex={step.tex} display />
              <div className="derivation-note">{step.note}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
