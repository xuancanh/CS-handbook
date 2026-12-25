import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

export interface CheckOption {
  id: string;
  label: string;
  detail?: string;
}

export function CheckQuestion({
  prompt,
  scenario,
  options,
  correctId,
  explanation,
}: {
  prompt: string;
  scenario?: string;
  options: CheckOption[];
  correctId: string;
  explanation: string;
}) {
  const { mode, reducedMotion } = useSlidePlayback();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const answered = selectedId !== null;
  const isCorrect = selectedId === correctId;

  useGSAP(
    () => {
      if (!answered || !feedbackRef.current || reducedMotion) return;
      gsap.fromTo(
        feedbackRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }
      );
    },
    { dependencies: [answered, selectedId] }
  );

  return (
    <div className="prim-shell check-card">
      <div className="prim-header">
        <div className="prim-title">
          <HelpCircle size={15} style={{ color: 'var(--accent)' }} />
          <span>Predict → Observe → Explain</span>
          <span className="status-pill status-pill--pilot">Retrieval Check</span>
        </div>
        {answered && (
          <button
            type="button"
            className="step-btn"
            onClick={() => setSelectedId(null)}
          >
            <RotateCcw size={13} /> Reset
          </button>
        )}
      </div>

      {scenario && <div className="check-scenario mono">{scenario}</div>}

      <div className="check-prompt">{prompt}</div>

      <div className="check-options">
        {options.map((opt) => {
          const isChosen = selectedId === opt.id;
          const isRight = opt.id === correctId;
          let stateClass = '';
          if (answered || mode === 'reference') {
            if (isRight) stateClass = 'correct';
            else if (isChosen) stateClass = 'wrong';
          }
          return (
            <button
              key={opt.id}
              type="button"
              className={`check-option ${stateClass}`}
              onClick={() => setSelectedId(opt.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="check-opt-badge mono">{opt.id.toUpperCase()}</span>
                <span style={{ fontWeight: 600 }}>{opt.label}</span>
              </div>
              {opt.detail && (
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem', paddingLeft: '1.85rem' }}>
                  {opt.detail}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {(answered || mode === 'reference') && (
        <div
          ref={feedbackRef}
          className={`lab-banner ${
            mode === 'reference' || isCorrect ? 'lab-banner--ok' : 'lab-banner--danger'
          }`}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {mode === 'reference' || isCorrect ? (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <XCircle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.86rem' }}>
              <strong>
                {mode === 'reference'
                  ? `Answer (${correctId.toUpperCase()}): `
                  : isCorrect
                  ? 'Correct — '
                  : `Not quite (Answer: ${correctId.toUpperCase()}) — `}
              </strong>
              {explanation}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
