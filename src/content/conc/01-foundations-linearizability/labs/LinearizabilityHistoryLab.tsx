import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'valid-overlap' | 'sc-stale-read' | 'fifo-inversion' | 'sc-non-local';
type PredictionChoice = 'linearizable' | 'sc-only' | 'invalid';

interface OpInterval {
  id: string;
  thread: string;
  obj: string;
  label: string;
  start: number; // timeline units [0..13]
  end: number;
  linPoint?: number; // valid linearization point inside [start, end], if linearizable
  linOrder?: number; // 1-indexed sequential witness order
  fault?: boolean;
}

interface ConstraintEdge {
  from: string;
  to: string;
  kind: 'rt' | 'po' | 'spec';
  label: string;
}

interface HistoryPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  objectSpec: string;
  truth: PredictionChoice;
  threads: string[];
  ops: OpInterval[];
  edges: ConstraintEdge[];
  stepSummaries: [string, string, string, string];
  witnessOrCycle: string;
}

const PRESETS: Record<PresetId, HistoryPreset> = {
  'valid-overlap': {
    id: 'valid-overlap',
    title: 'Overlapping Register Writes',
    shortLabel: '1. Overlapping Writes (Valid)',
    objectSpec: 'Atomic Register R (initial value = 0)',
    truth: 'linearizable',
    threads: ['T1', 'T2', 'T3', 'T4'],
    ops: [
      { id: 'op0', thread: 'T1', obj: 'R', label: 'W(R, 5)', start: 1, end: 5, linPoint: 3.6, linOrder: 2 },
      { id: 'op1', thread: 'T2', obj: 'R', label: 'W(R, 9)', start: 2, end: 7, linPoint: 2.5, linOrder: 1 },
      { id: 'op2', thread: 'T3', obj: 'R', label: 'R(R) → 5', start: 4, end: 8, linPoint: 5.5, linOrder: 3 },
      { id: 'op3', thread: 'T4', obj: 'R', label: 'R(R) → 5', start: 9, end: 11, linPoint: 10.0, linOrder: 4 },
    ],
    edges: [
      { from: 'op0', to: 'op3', kind: 'rt', label: 'res(W5)=5 < inv(R5)=9' },
      { from: 'op1', to: 'op3', kind: 'rt', label: 'res(W9)=7 < inv(R5)=9' },
      { from: 'op2', to: 'op3', kind: 'rt', label: 'res(op2)=8 < inv(op3)=9' },
    ],
    stepSummaries: [
      'Inspect the 4 operation intervals [inv, res] on Register R (init 0). Notice T1: W(5) and T2: W(9) overlap in time. Predict whether this history is Linearizable, SC-only, or Neither.',
      'Real-time precedence (≺_H) fixes op0, op1, and op2 before op3 (starts at t=9). Because op0 [1,5] and op1 [2,7] overlap, real-time order does NOT constrain which write takes effect second.',
      'Place linearization points inside each interval: T2: W(9) fires first at t=2.5, then T1: W(5) overwrites at t=3.6, then T3 reads 5 at t=5.5, and T4 reads 5 at t=10.0.',
      'Linearizable! The sequential witness [T2: W(9) → T1: W(5) → T3: R()=5 → T4: R()=5] obeys Register semantics, per-thread program order, and every real-time precedence edge.',
    ],
    witnessOrCycle: 'Witness: T2:W(9) [t=2.5] → T1:W(5) [t=3.6] → T3:R()→5 [t=5.5] → T4:R()→5 [t=10.0]',
  },
  'sc-stale-read': {
    id: 'sc-stale-read',
    title: 'Stale Read After Return',
    shortLabel: '2. Stale Read (SC Only)',
    objectSpec: 'Atomic Register R (initial value = 0)',
    truth: 'sc-only',
    threads: ['T1', 'T2', 'T3'],
    ops: [
      { id: 'op0', thread: 'T1', obj: 'R', label: 'W(R, 7)', start: 1, end: 4 },
      { id: 'op1', thread: 'T2', obj: 'R', label: 'R(R) → 0', start: 6, end: 9, fault: true },
      { id: 'op2', thread: 'T3', obj: 'R', label: 'R(R) → 7', start: 10, end: 12 },
    ],
    edges: [
      { from: 'op0', to: 'op1', kind: 'rt', label: 'res(W7)=4 < inv(R0)=6' },
      { from: 'op1', to: 'op2', kind: 'rt', label: 'res(R0)=9 < inv(R7)=10' },
    ],
    stepSummaries: [
      'T1 finishes W(R, 7) at t=4. Two time units later (t=6), T2 starts R(R) and observes the stale initial value 0! Predict whether this satisfies Linearizability, SC only, or Neither.',
      'Real-time precedence forces op0 (ends t=4) strictly before op1 (starts t=6): any valid linearization point t₀ ∈ [1,4] must precede t₁ ∈ [6,9].',
      'Conflict! Register semantics require any read after W(R,7) to see 7, so R(R)→0 would have to linearize BEFORE t=1—outside its own [6,9] interval!',
      'SC-only (NOT Linearizable): Sequential Consistency ignores wall-clock time across distinct threads, accepting [T2: R()=0 → T1: W(7) → T3: R()=7]. Linearizability rejects this stale read.',
    ],
    witnessOrCycle: 'Linearizability Cycle: t₀ ∈ [1,4] < t₁ ∈ [6,9], but spec requires R(0) before W(7). (SC Witness: op1 → op0 → op2)',
  },
  'fifo-inversion': {
    id: 'fifo-inversion',
    title: 'FIFO Queue Order Inversion',
    shortLabel: '3. FIFO Inversion (Invalid)',
    objectSpec: 'FIFO Queue Q (initial state = [])',
    truth: 'invalid',
    threads: ['T1', 'T2'],
    ops: [
      { id: 'op0', thread: 'T1', obj: 'Q', label: 'enq(A)', start: 1, end: 3 },
      { id: 'op1', thread: 'T1', obj: 'Q', label: 'enq(B)', start: 4, end: 6 },
      { id: 'op2', thread: 'T2', obj: 'Q', label: 'deq() → B', start: 7, end: 9, fault: true },
      { id: 'op3', thread: 'T2', obj: 'Q', label: 'deq() → A', start: 10, end: 12, fault: true },
    ],
    edges: [
      { from: 'op0', to: 'op1', kind: 'po', label: 'T1 program order: enq(A) before enq(B)' },
      { from: 'op2', to: 'op3', kind: 'po', label: 'T2 program order: deq()→B before deq()→A' },
      { from: 'op1', to: 'op2', kind: 'rt', label: 'res(enq B)=6 < inv(deq B)=7' },
    ],
    stepSummaries: [
      'Thread T1 enqueues A then B sequentially; Thread T2 later dequeues B then A. Predict whether this FIFO Queue history is Linearizable, SC-only, or Neither.',
      'Both T1 and T2 impose strict per-thread program order (≺_po): enq(A) must precede enq(B), and deq()→B must precede deq()→A.',
      'Conflict! Under FIFO Queue semantics, enq(A) before enq(B) forces the first dequeue to return A. No reordering that respects T1 and T2 program orders can yield B first.',
      'Neither SC nor Linearizable! Both models preserve per-thread program order, so FIFO inversion is invalid under every standard consistency condition.',
    ],
    witnessOrCycle: 'Contradiction: T1 program order (enq A → enq B) + FIFO spec forces deq()→A before deq()→B, contradicting T2 program order.',
  },
  'sc-non-local': {
    id: 'sc-non-local',
    title: '2-Object SC Non-Compositionality',
    shortLabel: '4. Non-Local SC (2 Objects)',
    objectSpec: 'Two Registers: X = 0, Y = 0 (Herlihy & Wing 1990)',
    truth: 'invalid',
    threads: ['T1', 'T2'],
    ops: [
      { id: 'op0', thread: 'T1', obj: 'X', label: 'W(X, 1)', start: 1, end: 3 },
      { id: 'op1', thread: 'T1', obj: 'Y', label: 'R(Y) → 0', start: 5, end: 8, fault: true },
      { id: 'op2', thread: 'T2', obj: 'Y', label: 'W(Y, 1)', start: 1, end: 3 },
      { id: 'op3', thread: 'T2', obj: 'X', label: 'R(X) → 0', start: 5, end: 8, fault: true },
    ],
    edges: [
      { from: 'op0', to: 'op1', kind: 'po', label: 'T1 program order: W(X,1) → R(Y)=0' },
      { from: 'op2', to: 'op3', kind: 'po', label: 'T2 program order: W(Y,1) → R(X)=0' },
      { from: 'op0', to: 'op3', kind: 'rt', label: 'real-time: W(X,1) ends t=3 < R(X)=0 at t=5' },
      { from: 'op2', to: 'op1', kind: 'rt', label: 'real-time: W(Y,1) ends t=3 < R(Y)=0 at t=5' },
    ],
    stepSummaries: [
      'T1 writes X=1 then reads Y→0; concurrently T2 writes Y=1 then reads X→0. Predict whether the combined history H is Linearizable, SC-only, or Neither.',
      'Look at single-object projections: H|X alone is SC-valid (put R(X)→0 before W(X,1)), and H|Y alone is SC-valid (put R(Y)→0 before W(Y,1))!',
      'Composing them creates a cycle: W(X,1) →_po R(Y)=0 →_spec W(Y,1) →_po R(X)=0 →_spec W(X,1). Meanwhile Linearizability already flagged H|X and H|Y individually!',
      'Proves SC is NOT local (H|X and H|Y pass SC, H fails!), whereas Linearizability IS local: H is linearizable iff every individual object subhistory H|x is linearizable.',
    ],
    witnessOrCycle: 'Cycle: op0 →_po op1 →_spec op2 →_po op3 →_spec op0. (H|X and H|Y individually pass SC, failing compositionality.)',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Precedence Edges',
  '3. Linearization Check',
  '4. Witness & Verdict',
] as const;

export function LinearizabilityHistoryLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('valid-overlap');
  const [step, setStep] = useState<number>(0); // Initialize at Step 0 for POE learning
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [filterObj, setFilterObj] = useState<'all' | 'X' | 'Y'>('all');
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const visibleOps =
    presetId === 'sc-non-local' && filterObj !== 'all'
      ? preset.ops.filter((op) => op.obj === filterObj)
      : preset.ops;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setFilterObj('all');
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.lin-anim-target',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.26, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, filterObj, reducedMotion] }
  );

  // SVG layout coordinates
  const svgW = 820;
  const labelW = 68;
  const trackRight = 796;
  const maxTime = 13;
  const timeToX = (t: number) => labelW + ((t / maxTime) * (trackRight - labelW));
  const rowH = 44;
  const topPad = 30;
  const svgH = topPad + preset.threads.length * rowH + 28;

  const threadY = (thread: string) => {
    const idx = preset.threads.indexOf(thread);
    return topPad + idx * rowH + 8;
  };

  const showEdges = step >= 1;
  const showLinPoints = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'linearizable'
    ? 'lab-banner--ok'
    : preset.truth === 'sc-only'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const truthLabel: Record<PredictionChoice, string> = {
    linearizable: 'Linearizable (and SC)',
    'sc-only': 'SC-Only (Not Linearizable)',
    invalid: 'Neither SC nor Linearizable',
  };

  const predictionMatched = prediction !== null && prediction === preset.truth;

  return (
    <CustomLab
      title="Interactive History Checker: Sequential Consistency vs. Linearizability"
      badge="Trace Checker · POE"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
              setFilterObj('all');
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Optional Subhistory Projection */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {PRESETS[id].shortLabel}
              </button>
            ))}
          </div>

          {presetId === 'sc-non-local' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Project:
              </span>
              {(['all', 'X', 'Y'] as const).map((proj) => (
                <button
                  key={proj}
                  type="button"
                  className={`step-btn ${filterObj === proj ? 'active' : ''}`}
                  onClick={() => setFilterObj(proj)}
                >
                  {proj === 'all' ? 'H (X + Y)' : `H | ${proj}`}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Step Pills & POE Prediction Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {STEP_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <HelpCircle size={13} /> Predict:
            </span>
            {(['linearizable', 'sc-only', 'invalid'] as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {choice === 'linearizable' ? 'Linearizable' : choice === 'sc-only' ? 'SC-Only' : 'Neither'}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', fontSize: '0.78rem' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title} — <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{preset.objectSpec}</span>
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              Interval = [invocation, response]
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Concurrent history timeline for ${preset.title}`}
          >
            <defs>
              <marker id="lin-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lin-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            {/* Time grid lines */}
            {Array.from({ length: maxTime + 1 }, (_, t) => (
              <g key={`tick-${t}`}>
                <line
                  x1={timeToX(t)}
                  y1={18}
                  x2={timeToX(t)}
                  y2={svgH - 22}
                  stroke="var(--border)"
                  strokeDasharray={t % 2 === 0 ? undefined : '2 3'}
                />
                <text
                  x={timeToX(t)}
                  y={svgH - 7}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-faint)"
                >
                  t={t}
                </text>
              </g>
            ))}

            {/* Thread lanes */}
            {preset.threads.map((th, idx) => {
              const yCenter = topPad + idx * rowH + 22;
              return (
                <g key={th}>
                  <line x1={labelW} y1={yCenter} x2={trackRight} y2={yCenter} stroke="var(--border-strong)" strokeWidth="1" />
                  <rect x="8" y={yCenter - 12} width="50" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text
                    x="33"
                    y={yCenter + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {th}
                  </text>
                </g>
              );
            })}

            {/* Precedence Edges (Step >= 1) */}
            {showEdges &&
              preset.edges.map((edge, idx) => {
                const src = visibleOps.find((o) => o.id === edge.from);
                const dst = visibleOps.find((o) => o.id === edge.to);
                if (!src || !dst) return null;
                const x1 = timeToX(src.end);
                const y1 = threadY(src.thread) + 14;
                const x2 = timeToX(dst.start);
                const y2 = threadY(dst.thread) + 14;
                const isPo = edge.kind === 'po';
                return (
                  <g key={`edge-${idx}`} className="lin-anim-target">
                    <path
                      d={`M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`}
                      fill="none"
                      stroke={isPo ? 'var(--purple)' : 'var(--accent)'}
                      strokeWidth="1.8"
                      strokeDasharray={isPo ? '4 2' : undefined}
                      markerEnd={isPo ? 'url(#lin-arr-purple)' : 'url(#lin-arr-accent)'}
                    />
                  </g>
                );
              })}

            {/* Operation Interval Bars */}
            {visibleOps.map((op) => {
              const x = timeToX(op.start);
              const w = Math.max(24, timeToX(op.end) - x);
              const y = threadY(op.thread);
              const isFault = showLinPoints && op.fault;
              const isValidLin = showLinPoints && preset.truth === 'linearizable';
              const fill = isFault
                ? 'var(--danger-soft)'
                : isValidLin
                ? 'var(--ok-soft)'
                : 'var(--accent-soft)';
              const stroke = isFault
                ? 'var(--danger)'
                : isValidLin
                ? 'var(--ok)'
                : 'var(--accent)';

              return (
                <g key={op.id} className="lin-anim-target">
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height={28}
                    rx={6}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isFault ? 2 : 1.7}
                  />
                  <text
                    x={x + w / 2}
                    y={y + 18}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {op.label}
                  </text>

                  {/* Linearization Point Marker (Step >= 2) */}
                  {showLinPoints && op.linPoint !== undefined && (
                    <g>
                      <line
                        x1={timeToX(op.linPoint)}
                        y1={y - 4}
                        x2={timeToX(op.linPoint)}
                        y2={y + 32}
                        stroke="var(--ok)"
                        strokeWidth="2.4"
                      />
                      <circle
                        cx={timeToX(op.linPoint)}
                        cy={y - 5}
                        r="8"
                        fill="var(--ok)"
                      />
                      <text
                        x={timeToX(op.linPoint)}
                        y={y - 2}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="#ffffff"
                      >
                        {op.linOrder}
                      </text>
                    </g>
                  )}

                  {showLinPoints && op.fault && (
                    <text
                      x={x + w / 2}
                      y={y - 4}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--danger)"
                    >
                      ✗ NO VALID t*
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Explanation & Witness/Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth === 'linearizable' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth !== 'linearizable' && (
                <AlertTriangle
                  size={17}
                  style={{ color: preset.truth === 'sc-only' ? 'var(--warn)' : 'var(--danger)', flexShrink: 0, marginTop: 2 }}
                />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div className="mono" style={{ fontSize: '0.78rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span>
                  <strong>Verdict:</strong> {truthLabel[preset.truth]} — {preset.witnessOrCycle}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${truthLabel[prediction]}) differed`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
