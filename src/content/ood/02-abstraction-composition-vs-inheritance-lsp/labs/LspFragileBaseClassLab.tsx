import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, CheckCircle2, GitBranch, Layers, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Scenario = 'fragile-base' | 'lsp-rect-square';
type ImplChoice = 'inheritance' | 'composition';

interface TraceLine {
  step: number;
  call: string;
  effect: string;
  tone: 'normal' | 'fault' | 'ok';
}

export function LspFragileBaseClassLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenario, setScenario] = useState<Scenario>('fragile-base');
  const [impl, setImpl] = useState<ImplChoice>('inheritance');
  const [targetWidth, setTargetWidth] = useState(5);
  const [targetHeight, setTargetHeight] = useState(4);
  const [trace, setTrace] = useState<TraceLine[]>([]);
  const [countResult, setCountResult] = useState<number | null>(null);
  const traceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!traceRef.current || reducedMotion || trace.length === 0) return;
    gsap.fromTo(
      traceRef.current,
      { opacity: 0.4, y: 6 },
      { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
    );
  }, [trace, reducedMotion]);

  const runFragileBase = (choice: ImplChoice) => {
    setImpl(choice);
    if (choice === 'inheritance') {
      setCountResult(6);
      setTrace([
        {
          step: 1,
          call: 'subSet.addAll(["a", "b", "c"])',
          effect: 'Subclass increments addCount: 0 -> 3, then calls super.addAll(items)',
          tone: 'normal',
        },
        {
          step: 2,
          call: 'BaseHashSet.addAll() loops over 3 items',
          effect: 'Base class internally calls this.add(item) for each element!',
          tone: 'fault',
        },
        {
          step: 3,
          call: 'Dynamic dispatch hits subSet.add("a", "b", "c")',
          effect: 'Subclass increments addCount AGAIN: 3 -> 4 -> 5 -> 6!',
          tone: 'fault',
        },
        {
          step: 4,
          call: 'Final state: size() == 3, getAddCount() == 6',
          effect: 'DOUBLE-COUNT BUG caused by unstated self-use in the superclass.',
          tone: 'fault',
        },
      ]);
    } else {
      setCountResult(3);
      setTrace([
        {
          step: 1,
          call: 'countingSet.addAll(["a", "b", "c"])',
          effect: 'Wrapper increments addCount: 0 -> 3, then forwards inner.addAll(items)',
          tone: 'normal',
        },
        {
          step: 2,
          call: 'inner.addAll() calls inner.add() on ITSELF',
          effect: 'Because wrapper is NOT a subclass, dynamic dispatch stays inside inner.',
          tone: 'ok',
        },
        {
          step: 3,
          call: 'No re-entrant callback hits countingSet.add()',
          effect: 'Wrapper stays completely insulated from BaseHashSet internal refactors.',
          tone: 'ok',
        },
        {
          step: 4,
          call: 'Final state: size() == 3, getAddCount() == 3',
          effect: 'CORRECT: exact count preserved across every future base-class version.',
          tone: 'ok',
        },
      ]);
    }
  };

  const handleReset = () => {
    setCountResult(null);
    setTrace([]);
    setTargetWidth(5);
    setTargetHeight(4);
  };

  const rectArea = targetWidth * targetHeight;
  const squareWidthAfterSet = targetHeight;
  const squareHeightAfterSet = targetHeight;
  const squareArea = squareWidthAfterSet * squareHeightAfterSet;
  const lspBroken = scenario === 'lsp-rect-square' && impl === 'inheritance' && targetWidth !== targetHeight;

  return (
    <CustomLab
      title="Fragile Base Class & LSP Substitution Checker"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={handleReset}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
        <button
          type="button"
          className={`step-btn ${scenario === 'fragile-base' ? 'active' : ''}`}
          onClick={() => {
            setScenario('fragile-base');
            setTrace([]);
            setCountResult(null);
          }}
        >
          <GitBranch size={13} /> 1. Fragile Base Class (addAll)
        </button>
        <button
          type="button"
          className={`step-btn ${scenario === 'lsp-rect-square' ? 'active' : ''}`}
          onClick={() => {
            setScenario('lsp-rect-square');
            setTrace([]);
            setCountResult(null);
          }}
        >
          <Layers size={13} /> 2. LSP Test (Rectangle vs. Square)
        </button>
      </div>

      {scenario === 'fragile-base' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <button
              type="button"
              className={`step-btn ${impl === 'inheritance' ? 'danger-active' : 'primary'}`}
              onClick={() => runFragileBase('inheritance')}
            >
              Run Subclass Inheritance (extends HashSet)
            </button>
            <button
              type="button"
              className={`step-btn ${impl === 'composition' ? 'active' : 'primary'}`}
              onClick={() => runFragileBase('composition')}
            >
              Run Composition Wrapper (has-a Set)
            </button>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Observed Metrics After addAll([a, b, c])</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Actual elements in set</span>
                  <span className="mono" style={{ fontWeight: 700 }}>
                    {countResult === null ? '—' : '3'}
                  </span>
                </div>
                <div className="kv-row">
                  <span>Reported getAddCount()</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color:
                        countResult === null
                          ? 'var(--text)'
                          : countResult === 3
                          ? 'var(--ok)'
                          : 'var(--danger)',
                    }}
                  >
                    {countResult === null ? '—' : countResult}
                  </span>
                </div>
                <div className="kv-row">
                  <span>Dispatch boundary</span>
                  <span className="mono" style={{ fontSize: '0.78rem' }}>
                    {impl === 'inheritance' ? 'Shared `this` (leaky)' : 'Isolated inner ref'}
                  </span>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }} ref={traceRef}>
              <div className="panel-box-title">Execution Call Trace</div>
              {trace.length === 0 ? (
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Click one of the two runs above to trace how dynamic dispatch routes <code>addAll</code>.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {trace.map((t) => (
                    <div
                      key={t.step}
                      style={{
                        padding: '0.42rem 0.6rem',
                        borderRadius: 'var(--radius-xs)',
                        border: `1px solid ${
                          t.tone === 'fault'
                            ? 'var(--danger-border)'
                            : t.tone === 'ok'
                            ? 'var(--ok-border)'
                            : 'var(--border)'
                        }`,
                        background:
                          t.tone === 'fault'
                            ? 'var(--danger-soft)'
                            : t.tone === 'ok'
                            ? 'var(--ok-soft)'
                            : 'var(--bg-subtle)',
                        fontSize: '0.78rem',
                      }}
                    >
                      <div className="mono" style={{ fontWeight: 700 }}>
                        {t.step}. {t.call}
                      </div>
                      <div style={{ color: 'var(--text-secondary)', marginTop: '0.12rem' }}>
                        {t.effect}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <button
              type="button"
              className={`step-btn ${impl === 'inheritance' ? 'danger-active' : ''}`}
              onClick={() => setImpl('inheritance')}
            >
              Mutable Square extends Rectangle
            </button>
            <button
              type="button"
              className={`step-btn ${impl === 'composition' ? 'active' : ''}`}
              onClick={() => setImpl('composition')}
            >
              Immutable Shape Value Types
            </button>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Caller Contract Test Inputs</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <label className="slider-control">
                  <span>
                    r.setWidth(<strong className="mono">{targetWidth}</strong>)
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={targetWidth}
                    onChange={(e) => setTargetWidth(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control">
                  <span>
                    r.setHeight(<strong className="mono">{targetHeight}</strong>)
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={targetHeight}
                    onChange={(e) => setTargetHeight(Number(e.target.value))}
                  />
                </label>
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Postcondition: width == {targetWidth} AND height == {targetHeight} AND area == {rectArea}
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Observed Outcome</div>
              {impl === 'inheritance' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Expected (Rectangle spec)</span>
                      <span className="mono">
                        {targetWidth} x {targetHeight} = {rectArea}
                      </span>
                    </div>
                    <div className="kv-row">
                      <span>Actual (Square subtype)</span>
                      <span
                        className="mono"
                        style={{
                          fontWeight: 700,
                          color: lspBroken ? 'var(--danger)' : 'var(--ok)',
                        }}
                      >
                        {squareWidthAfterSet} x {squareHeightAfterSet} = {squareArea}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`lab-banner ${lspBroken ? 'lab-banner--danger' : 'lab-banner--ok'}`}
                    style={{ fontSize: '0.8rem' }}
                  >
                    <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                      {lspBroken ? (
                        <AlertTriangle size={15} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                      ) : (
                        <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                      )}
                      <span>
                        {lspBroken
                          ? `LSP VIOLATION: setHeight(${targetHeight}) silently overwrote width from ${targetWidth} to ${squareWidthAfterSet}, breaking the caller postcondition.`
                          : 'Equal sides hide the bug! Slide width != height to expose the broken subtype contract.'}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Rect.withWidth/Height</span>
                      <span className="mono">
                        {targetWidth} x {targetHeight} = {rectArea}
                      </span>
                    </div>
                    <div className="kv-row">
                      <span>Square(side={targetHeight})</span>
                      <span className="mono">
                        {targetHeight} x {targetHeight} = {squareArea} (distinct value type)
                      </span>
                    </div>
                  </div>
                  <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem' }}>
                    <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                      <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                      <span>
                        LSP SATISFIED: Both implement read-only <code>Shape.area()</code> without conflicting mutators. Neither subtype can silently corrupt the other&apos;s invariant.
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
