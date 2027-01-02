import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, RotateCcw, Plus, Minus } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'parser' | 'tea-nix';

interface ParseStep {
  pos: number;
  combinator: string;
  consumed: boolean;
  status: 'ok' | 'backtrack' | 'commit-fail';
  ast: string;
  note: string;
}

const PRESETS: Record<string, { label: string; input: string; commitMode: ParseStep[]; backtrackMode: ParseStep[] }> = {
  pair: {
    label: '(12,34)',
    input: '(12,34)',
    commitMode: [
      { pos: 0, combinator: 'char("(")', consumed: true, status: 'ok', ast: 'open="("', note: 'Consumed "("; committed to pair branch.' },
      { pos: 1, combinator: 'digits()', consumed: true, status: 'ok', ast: 'lhs=12', note: 'Parsed 12 as first integer.' },
      { pos: 3, combinator: 'char(",")', consumed: true, status: 'ok', ast: 'sep=","', note: 'Consumed comma separator.' },
      { pos: 4, combinator: 'digits()', consumed: true, status: 'ok', ast: 'rhs=34', note: 'Parsed 34 as second integer.' },
      { pos: 6, combinator: 'char(")")', consumed: true, status: 'ok', ast: 'Pair(12, 34)', note: 'EOF reached cleanly — full AST built!' },
    ],
    backtrackMode: [
      { pos: 0, combinator: 'char("(")', consumed: true, status: 'ok', ast: 'open="("', note: 'Consumed "(".' },
      { pos: 1, combinator: 'digits()', consumed: true, status: 'ok', ast: 'lhs=12', note: 'Parsed 12.' },
      { pos: 3, combinator: 'char(",")', consumed: true, status: 'ok', ast: 'sep=","', note: 'Parsed ",".' },
      { pos: 4, combinator: 'digits()', consumed: true, status: 'ok', ast: 'rhs=34', note: 'Parsed 34.' },
      { pos: 6, combinator: 'char(")")', consumed: true, status: 'ok', ast: 'Pair(12, 34)', note: 'Same success, zero extra work needed.' },
    ],
  },
  badPair: {
    label: '(12,x)',
    input: '(12,x)',
    commitMode: [
      { pos: 0, combinator: 'char("(")', consumed: true, status: 'ok', ast: 'open="("', note: 'Consumed "("; LL(1) parser commits to pair.' },
      { pos: 1, combinator: 'digits()', consumed: true, status: 'ok', ast: 'lhs=12', note: 'Parsed 12.' },
      { pos: 3, combinator: 'char(",")', consumed: true, status: 'ok', ast: 'sep=","', note: 'Parsed ",".' },
      { pos: 4, combinator: 'digits()', consumed: true, status: 'commit-fail', ast: 'ERR at col 5: expected digit, got "x"', note: 'Precise local error! Does NOT rewind to col 1.' },
    ],
    backtrackMode: [
      { pos: 0, combinator: 'try(pair)', consumed: true, status: 'ok', ast: 'mark(pos=0)', note: 'try() snapshots cursor 0 to allow full rewind.' },
      { pos: 4, combinator: 'digits()', consumed: true, status: 'backtrack', ast: 'rewind -> pos=0', note: 'Fails on "x" but silently rewinds to col 1!' },
      { pos: 0, combinator: 'alt(ident)', consumed: false, status: 'commit-fail', ast: 'ERR at col 1: expected "(" or ident', note: 'Generic error hides the real problem at col 5.' },
    ],
  },
};

function pseudoHash(seed: string): string {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function ParserCombinatorTraceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('parser');
  const [presetKey, setPresetKey] = useState<string>('badPair');
  const [useTryBacktrack, setUseTryBacktrack] = useState<boolean>(false);
  const [stepIdx, setStepIdx] = useState<number>(0);

  // Mini TEA + Nix state
  const [modelCount, setModelCount] = useState<number>(1);
  const [nixFlag, setNixFlag] = useState<string>('-O2');
  const cardRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetKey];
  const steps = useTryBacktrack ? preset.backtrackMode : preset.commitMode;
  const clampedIdx = Math.min(stepIdx, steps.length - 1);
  const current = steps[clampedIdx];

  useEffect(() => {
    if (reducedMotion || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.4, y: 4 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out', clearProps: 'transform' }
    );
  }, [mode, presetKey, useTryBacktrack, clampedIdx, modelCount, nixFlag, reducedMotion]);

  const drvHash = pseudoHash(`hello-app:${nixFlag}`);
  const appHash = pseudoHash(`bundle:${drvHash}`);

  return (
    <CustomLab
      title="Parser Combinator Trace, TEA & Nix Hash Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`step-btn ${mode === 'parser' ? 'active' : ''}`}
            onClick={() => setMode('parser')}
          >
            Parser Trace
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'tea-nix' ? 'active' : ''}`}
            onClick={() => setMode('tea-nix')}
          >
            TEA &amp; Nix Store Hash
          </button>
        </div>
      }
    >
      <div style={{ padding: 14, display: 'grid', gap: 12 }}>
        {mode === 'parser' && (
          <>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className={`step-btn ${presetKey === 'pair' ? 'active' : ''}`}
                onClick={() => { setPresetKey('pair'); setStepIdx(0); }}
              >
                Input: (12,34)
              </button>
              <button
                type="button"
                className={`step-btn ${presetKey === 'badPair' ? 'active' : ''}`}
                onClick={() => { setPresetKey('badPair'); setStepIdx(0); }}
              >
                Input: (12,x)
              </button>
              <button
                type="button"
                className={`step-btn ${useTryBacktrack ? 'active' : ''}`}
                onClick={() => { setUseTryBacktrack((v) => !v); setStepIdx(0); }}
              >
                {useTryBacktrack ? 'Mode: try() Backtracking' : 'Mode: Committed LL(1)'}
              </button>
            </div>

            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
              {preset.input.split('').map((ch, idx) => {
                const isCursor = idx === current.pos;
                const isConsumed = idx < current.pos;
                return (
                  <span
                    key={`${ch}-${idx}`}
                    style={{
                      width: 28,
                      height: 30,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 6,
                      fontFamily: 'var(--font-mono)',
                      fontSize: 13.5,
                      fontWeight: isCursor ? 800 : 500,
                      border: `1.5px solid ${isCursor ? 'var(--accent)' : 'var(--border)'}`,
                      background: isCursor ? 'var(--accent-soft)' : isConsumed ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                      color: isCursor ? 'var(--accent)' : isConsumed ? 'var(--ok)' : 'var(--text-muted)',
                    }}
                  >
                    {ch}
                  </span>
                );
              })}
              <span style={{ fontSize: 11.5, color: 'var(--text-faint)', marginLeft: 8, fontFamily: 'var(--font-mono)' }}>
                pos = {current.pos}
              </span>
            </div>

            <div
              ref={cardRef}
              style={{
                border: `1px solid ${current.status === 'ok' ? 'var(--ok-border)' : current.status === 'backtrack' ? 'var(--warn-border)' : 'var(--danger-border)'}`,
                background: current.status === 'ok' ? 'var(--ok-soft)' : current.status === 'backtrack' ? 'var(--warn-soft)' : 'var(--danger-soft)',
                borderRadius: 8,
                padding: '10px 12px',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 700, color: 'var(--text)' }}>
                {current.combinator} &rarr; {current.ast}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{current.note}</div>
            </div>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button
                type="button"
                className="step-btn"
                disabled={clampedIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={13} /> Prev
              </button>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                {clampedIdx + 1} / {steps.length}
              </span>
              <button
                type="button"
                className="step-btn"
                disabled={clampedIdx >= steps.length - 1}
                onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
              >
                Next <ChevronRight size={13} />
              </button>
              <button type="button" className="step-btn" onClick={() => setStepIdx(0)}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </>
        )}

        {mode === 'tea-nix' && (
          <div ref={cardRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            <div style={{ border: '1px solid var(--accent-border)', background: 'var(--accent-soft)', borderRadius: 8, padding: 12, minWidth: 0 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent)' }}>Mini Elm / TEA Pure Loop</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, marginTop: 6 }}>
                Model = &#123; count: {modelCount} &#125;
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                <button type="button" className="step-btn" onClick={() => setModelCount((c) => c + 1)}>
                  <Plus size={12} /> Msg.Inc
                </button>
                <button type="button" className="step-btn" onClick={() => setModelCount((c) => c - 1)}>
                  <Minus size={12} /> Msg.Dec
                </button>
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 8 }}>
                update(msg, model) returns a new value without mutating DOM state directly.
              </div>
            </div>

            <div style={{ border: '1px solid var(--purple-border)', background: 'var(--purple-soft)', borderRadius: 8, padding: 12, minWidth: 0 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--purple)' }}>Nix Store Path Hash</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                {['-O2', '-O3', '-Os'].map((flag) => (
                  <button
                    key={flag}
                    type="button"
                    className={`step-btn ${nixFlag === flag ? 'active' : ''}`}
                    onClick={() => setNixFlag(flag)}
                  >
                    {flag}
                  </button>
                ))}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, marginTop: 8, color: 'var(--text)' }}>
                /nix/store/{drvHash}-hello-app
                <br />
                /nix/store/{appHash}-bundle
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 6 }}>
                Changing any input flag produces a brand-new immutable store path; old builds stay intact for instant rollback.
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
