import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'blelloch-scan' | 'stream-compact' | 'parallel-merge' | 'work-stealing';
type CoarsenMode = 'fine' | 'balanced' | 'coarse';

interface PredictOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  questionStem: string;
  options: PredictOption[];
  correctId: string;
  stepLabels: [string, string, string, string];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'blelloch-scan': {
    id: 'blelloch-scan',
    shortLabel: '1. Blelloch Scan',
    title: 'Blelloch Work-Efficient Exclusive Prefix Scan (N = 8)',
    subtitle: 'Up-Sweep Reduce (d = 1, 2, 4) → Zero Root → Down-Sweep Swap+Add (d = 4, 2, 1)',
    questionStem:
      'For input [3, 1, 7, 0, 4, 1, 6, 3], Up-Sweep places total sum 25 at index 7, and Down-Sweep zeroes index 7 to 0. What exclusive prefix sum lands at index 5?',
    options: [
      { id: '11', label: '11' },
      { id: '15', label: '15' },
      { id: '16', label: '16' },
      { id: '17', label: '17' },
    ],
    correctId: '15',
    stepLabels: [
      '1. Inspect Input',
      '2. Up-Sweep Reduce',
      '3. Down-Sweep Swap+Add',
      '4. Final Exclusive Scan',
    ],
    stepSummaries: [
      'Inspect the 8-element input array [3, 1, 7, 0, 4, 1, 6, 3]. Predict the exclusive prefix sum at index 5 before running Up-Sweep and Down-Sweep.',
      'Up-Sweep (3 parallel levels: stride d = 1, 2, 4) reduces pairs bottom-up in place, storing subtree totals at indices 1, 3, 5, 7 and total sum 25 at root index 7.',
      'Set root a[7] = 0 (additive identity), then sweep top-down (d = 4, 2, 1): each parent passes its value to its left child and sends (parent + old_left) to its right child.',
      'Complete! Exclusive scan output is [0, 3, 4, 11, 11, 15, 16, 22]. Index 5 holds 15 (= 3+1+7+0+4). Work = 14 additions O(n); Span = 6 levels = 2 log₂ 8.',
    ],
    verdictDetail: 'Work = 2(N − 1) = 14 ops · Span = 2 log₂(8) = 6 parallel steps · out[5] = 15',
  },
  'stream-compact': {
    id: 'stream-compact',
    shortLabel: '2. Stream Compaction',
    title: 'Parallel Filter / Stream Compaction (Predicate: x > 10)',
    subtitle: 'Map Predicate → Exclusive Scan → Lock-Free Parallel Scatter',
    questionStem:
      'Filtering [17, 4, 22, 9, 31, 6, 14, 2] with predicate x > 10, which destination slot out[k] does input element 14 (at index 6) write to without any atomic counter?',
    options: [
      { id: 'out2', label: 'out[2]' },
      { id: 'out3', label: 'out[3]' },
      { id: 'out4', label: 'out[4]' },
      { id: 'out6', label: 'out[6]' },
    ],
    correctId: 'out3',
    stepLabels: [
      '1. Inspect & Map Flags',
      '2. Exclusive Scan Offsets',
      '3. Masked Scatter',
      '4. Compacted Output',
    ],
    stepSummaries: [
      'Step 1 maps predicate (x > 10) across all 8 lanes in O(1) span, yielding bitmask flags [1, 0, 1, 0, 1, 0, 1, 0]. Predict where element 14 (index 6) scatters.',
      'Step 2 runs an exclusive Blelloch scan over the 0/1 flags, producing exact write addresses [0, 1, 1, 2, 2, 3, 3, 4] and total count = 4.',
      'Step 3 executes in parallel across all lanes: if (flag[i] == 1) out[addr[i]] = in[i]. Element 14 has flag[6] = 1 and addr[6] = 3, writing directly to out[3] with zero CAS/atomics.',
      'Compacted array [17, 22, 31, 14] preserves original relative order in O(n) total work and O(log n) span—zero atomic contention!',
    ],
    verdictDetail: 'addr[6] = exclusive_sum([1,0,1,0,1,0]) = 3 → out[3] = 14 · Total Work O(n), Span O(log n)',
  },
  'parallel-merge': {
    id: 'parallel-merge',
    shortLabel: '3. Parallel Merge',
    title: 'Parallel Binary-Search Merge: Breaking the Θ(n) Merge Bottleneck',
    subtitle: 'Co-Ranking Split on A = [2, 8, 14, 21] and B = [5, 9, 17, 25]',
    questionStem:
      'Splitting sorted array A at median 14 (index 2), binary search finds where 14 belongs in B = [5, 9, 17, 25]. Where does 14 split B so left and right halves merge in parallel?',
    options: [
      { id: 'b1', label: 'Between 5 & 9 (idx 1)' },
      { id: 'b2', label: 'Between 9 & 17 (idx 2)' },
      { id: 'b3', label: 'Between 17 & 25 (idx 3)' },
      { id: 'b4', label: 'End of B (idx 4)' },
    ],
    correctId: 'b2',
    stepLabels: [
      '1. Pick Median Pivot',
      '2. Binary Search Split',
      '3. Concurrent Sub-Merges',
      '4. Merged Output & Span',
    ],
    stepSummaries: [
      'Two sorted subarrays A=[2, 8, 14, 21] and B=[5, 9, 17, 25] must merge without a sequential two-pointer loop. Select median A[2] = 14 and predict its split index in B.',
      'Binary search locates 14 in B at index 2 (after 5, 9 and before 17, 25). Pivot 14 jumps straight to out[2 + 2] = out[4]!',
      'Left subproblem merge([2, 8], [5, 9]) → out[0..3] and right subproblem merge([21], [17, 25]) → out[5..7] now execute simultaneously on separate cores.',
      'Combined result [2, 5, 8, 9, 14, 17, 21, 25]. Parallel merge drops sort span from Θ(n) (sequential merge) to O(log² n) with parallel rank-merge (or O(log³ n) with recursive median split).',
    ],
    verdictDetail: 'Split index j = 2 (B[0..1] < 14 ≤ B[2..3]) · out[2 + 2] = 14 · Unlocks O(log² n) MergeSort span',
  },
  'work-stealing': {
    id: 'work-stealing',
    shortLabel: '4. Chase–Lev & Coarsen',
    title: 'Chase–Lev Work-Stealing Deque & Task Coarsening Threshold',
    subtitle: 'Owner LIFO (bottom) vs. Thief FIFO (top) + Granularity Cutoff K',
    questionStem:
      'Worker W0 holds [T1 (top=1), T2, T3 (bottom=4)]. W0 calls pop() at the exact moment idle thief W1 calls steal(). Which task does W1 take, and does W0 execute a CAS?',
    options: [
      { id: 't1-nocas', label: 'W1 steals T1 (FIFO); W0 uses NO CAS' },
      { id: 't3-cas', label: 'W1 steals T3 (LIFO); W0 uses 1 CAS' },
      { id: 't1-cas', label: 'W1 steals T1 (FIFO); W0 uses 1 CAS' },
      { id: 'race-t3', label: 'Both race on T3 via CAS' },
    ],
    correctId: 't1-nocas',
    stepLabels: [
      '1. Inspect Deque State',
      '2. Pointer Updates',
      '3. Fast-Path vs. CAS',
      '4. Result & Coarsening K',
    ],
    stepSummaries: [
      'W0 deque holds 3 tasks: top=1 (T1, oldest/largest subtree) to bottom=4 (T3 at slot 3, newest/warmest in L1 cache). Predict what happens when W0 pops and W1 steals concurrently.',
      'Owner W0 decrements bottom (4 → 3) to target slot 3 (T3) and executes a seq_cst fence. Thief W1 reads top=1, bottom=4 (t < b) and targets slot 1 (T1).',
      'Because t (1) < b − 1 (3), at least 2 items existed—NO last-item race! W0 pops T3 wait-free with zero CAS; W1 acquires T1 via one CAS(&top, 1, 2).',
      'Deque now holds [T2] (top=2, bottom=3). Use the Coarsening Cutoff K toggle below to see how leaf size K trades spawn overhead against available parallelism.',
    ],
    verdictDetail: 't=1 < b−1=3 ⇒ W0 pops T3 (LIFO, 0 CAS) while W1 steals T1 (FIFO, 1 CAS on top)',
  },
};

const COARSEN_METRICS: Record<
  CoarsenMode,
  { label: string; cutoff: string; tasks: string; overheadPct: number; idlePct: number; noteLine1: string; noteLine2: string; tone: string }
> = {
  fine: {
    label: 'K = 1 (Too Fine)',
    cutoff: 'K = 1 elem',
    tasks: '1,048,576 tasks',
    overheadPct: 86,
    idlePct: 4,
    noteLine1: 'Spawn + deque traffic (~40 ns/task) overwhelms ~2 ns add:',
    noteLine2: '20x slower than sequential execution!',
    tone: 'var(--danger)',
  },
  balanced: {
    label: 'K = 2,048 (Sweet Spot)',
    cutoff: 'K = 2,048 elems',
    tasks: '512 tasks',
    overheadPct: 3,
    idlePct: 5,
    noteLine1: 'Leaf takes ~15 us (>> 40 ns spawn) and 512 tasks >> 16 cores:',
    noteLine2: 'achieves 15.1x speedup on 16 CPU cores.',
    tone: 'var(--ok)',
  },
  coarse: {
    label: 'K = 262,144 (Too Coarse)',
    cutoff: 'K = 262,144 elems',
    tasks: '4 tasks',
    overheadPct: 1,
    idlePct: 75,
    noteLine1: 'Only 4 tasks for 16 cores: 12 cores sit completely idle',
    noteLine2: '(critical-path span explodes to N / 4)!',
    tone: 'var(--warn)',
  },
};

export function ParallelPrefixSortLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('blelloch-scan');
  const [step, setStep] = useState<number>(0); // Step-0 POE initialization
  const [prediction, setPrediction] = useState<string | null>(null);
  const [coarsenMode, setCoarsenMode] = useState<CoarsenMode>('balanced');
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === preset.correctId;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.par-lab-anim',
        { opacity: 0.5, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, coarsenMode, reducedMotion] }
  );

  const bannerClass = !showVerdict
    ? ''
    : prediction === null || predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Interactive Lab: Parallel Scan, Compaction, Merge & Chase–Lev Work-Stealing"
      badge="Trace Explorer · POE"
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
            {step + 1} / 4
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Preset Selector */}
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

          {presetId === 'work-stealing' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Granularity:
              </span>
              {(['fine', 'balanced', 'coarse'] as CoarsenMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${coarsenMode === m ? 'active' : ''}`}
                  onClick={() => setCoarsenMode(m)}
                >
                  {COARSEN_METRICS[m].cutoff}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Step-0 POE Question Stem directly ABOVE Predict: buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', lineHeight: 1.4 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{preset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Predict:
              </span>
              {preset.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                  onClick={() => setPrediction(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="step-pills">
              {preset.stepLabels.map((lbl, idx) => (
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
          </div>
        </div>

        {/* SVG Visualization Stage */}
        <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.35rem', fontSize: '0.77rem' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.71rem' }}>
              {preset.subtitle}
            </span>
          </div>

          {presetId === 'blelloch-scan' && <BlellochScanSvg step={step} />}
          {presetId === 'stream-compact' && <StreamCompactionSvg step={step} />}
          {presetId === 'parallel-merge' && <ParallelMergeSvg step={step} />}
          {presetId === 'work-stealing' && <WorkStealingSvg step={step} coarsenMode={coarsenMode} />}
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (
                <CheckCircle2
                  size={17}
                  style={{
                    color: prediction === null || predictionMatched ? 'var(--ok)' : 'var(--warn)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
              )}
              <div>
                <strong>{preset.stepLabels[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.76rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verified:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Predicted "${preset.options.find((o) => o.id === prediction)?.label}" — expected "${
                          preset.options.find((o) => o.id === preset.correctId)?.label
                        }"`}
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

function BlellochScanSvg({ step }: { step: number }) {
  const input = [3, 1, 7, 0, 4, 1, 6, 3];
  const upSweepFinal = [3, 4, 7, 11, 4, 5, 6, 25];
  const downSweepFinal = [0, 3, 4, 11, 11, 15, 16, 22];

  const rows: { label: string; vals: number[]; highlightIdx?: number[]; tone: string }[] = [
    { label: 'Input A[0..7]', vals: input, tone: 'var(--accent)' },
  ];
  if (step >= 1) {
    rows.push({
      label: 'After Up-Sweep (d=1,2,4)',
      vals: upSweepFinal,
      highlightIdx: [1, 3, 5, 7],
      tone: 'var(--purple)',
    });
  }
  if (step >= 2) {
    rows.push({
      label: 'Root=0 + Down-Sweep',
      vals: [0, 3, 4, 11, 11, 15, 16, 22],
      highlightIdx: [5, 7],
      tone: 'var(--teal)',
    });
  }
  if (step >= 3) {
    rows.push({
      label: 'Exclusive Output',
      vals: downSweepFinal,
      highlightIdx: [5],
      tone: 'var(--ok)',
    });
  }

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Blelloch 8-element up-sweep and down-sweep exclusive prefix scan progression"
    >
      {/* Index header */}
      {input.map((_, i) => {
        const x = 198 + i * 74;
        return (
          <text
            key={`idx-${i}`}
            x={x + 28}
            y={18}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={i === 5 ? 'var(--ok)' : 'var(--text-muted)'}
          >
            idx {i}
          </text>
        );
      })}

      {rows.map((row, rIdx) => {
        const y = 30 + rIdx * 48;
        return (
          <g key={row.label} className="par-lab-anim">
            <rect x="12" y={y} width="174" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="22" y={y + 21} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={row.tone}>
              {row.label}
            </text>
            {row.vals.map((v, i) => {
              const x = 198 + i * 74;
              const isHi = row.highlightIdx?.includes(i);
              const isTarget5 = step >= 3 && rIdx === rows.length - 1 && i === 5;
              return (
                <g key={`${row.label}-${i}`}>
                  <rect
                    x={x}
                    y={y}
                    width="58"
                    height="34"
                    rx="6"
                    fill={
                      isTarget5
                        ? 'var(--ok-soft)'
                        : isHi
                        ? 'var(--purple-soft)'
                        : 'var(--bg-elevated)'
                    }
                    stroke={isTarget5 ? 'var(--ok)' : isHi ? row.tone : 'var(--border-strong)'}
                    strokeWidth={isTarget5 || isHi ? 1.8 : 1.2}
                  />
                  <text
                    x={x + 29}
                    y={y + 21}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {v}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {step === 0 && (
        <text x="410" y="130" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          Click "Next" to trace Up-Sweep tree totals (d = 1 → 2 → 4), then Down-Sweep distribution (d = 4 → 2 → 1)
        </text>
      )}
    </svg>
  );
}

function StreamCompactionSvg({ step }: { step: number }) {
  const input = [17, 4, 22, 9, 31, 6, 14, 2];
  const flags = [1, 0, 1, 0, 1, 0, 1, 0];
  const offsets = [0, 1, 1, 2, 2, 3, 3, 4];
  const compacted = [17, 22, 31, 14];

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Parallel stream compaction pipeline: map predicate, exclusive scan offsets, masked scatter"
    >
      <defs>
        <marker id="sc-lab-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Row 0: Input & Flags */}
      <text x="16" y="34" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Input (x &gt; 10)
      </text>
      <text x="16" y="76" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Flag Bitmask
      </text>
      {input.map((v, i) => {
        const x = 166 + i * 79;
        const keep = flags[i] === 1;
        return (
          <g key={`in-${i}`}>
            <rect
              x={x}
              y="14"
              width="64"
              height="30"
              rx="6"
              fill={keep ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={keep ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={keep ? 1.6 : 1.1}
            />
            <text x={x + 32} y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {v}
            </text>
            <rect
              x={x}
              y="56"
              width="64"
              height="28"
              rx="5"
              fill={keep ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={keep ? 'var(--ok)' : 'var(--border)'}
            />
            <text
              x={x + 32}
              y="74"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={keep ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {flags[i]}
            </text>
          </g>
        );
      })}

      {/* Row 2: Exclusive Scan Offsets */}
      {step >= 1 && (
        <g className="par-lab-anim">
          <text x="16" y="120" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            2. Excl. Scan
          </text>
          {offsets.map((off, i) => {
            const x = 166 + i * 79;
            const keep = flags[i] === 1;
            const isSix = i === 6;
            return (
              <g key={`off-${i}`}>
                <rect
                  x={x}
                  y="100"
                  width="64"
                  height="28"
                  rx="5"
                  fill={isSix ? 'var(--purple-soft)' : keep ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
                  stroke={isSix ? 'var(--purple)' : keep ? 'var(--purple-border)' : 'var(--border)'}
                  strokeWidth={isSix ? 1.8 : 1.1}
                />
                <text
                  x={x + 32}
                  y="118"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={keep ? 'var(--purple)' : 'var(--text-faint)'}
                >
                  addr={off}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* Row 3: Scatter arrows + Output */}
      {step >= 2 && (
        <g className="par-lab-anim">
          <text x="16" y="196" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            3. out[0..3]
          </text>
          {compacted.map((val, outIdx) => {
            const dstX = 166 + outIdx * 130;
            const srcInputIdx = [0, 2, 4, 6][outIdx];
            const srcX = 166 + srcInputIdx * 79 + 32;
            return (
              <g key={`out-${outIdx}`}>
                <path
                  d={`M ${srcX} 128 C ${srcX} 154, ${dstX + 42} 150, ${dstX + 42} 172`}
                  fill="none"
                  stroke="var(--ok)"
                  strokeWidth="1.8"
                  markerEnd="url(#sc-lab-arr)"
                />
                {step >= 3 || outIdx === 3 ? (
                  <g>
                    <rect
                      x={dstX}
                      y="176"
                      width="84"
                      height="34"
                      rx="6"
                      fill="var(--ok-soft)"
                      stroke="var(--ok)"
                      strokeWidth="1.8"
                    />
                    <text
                      x={dstX + 42}
                      y="197"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      [{outIdx}]: {val}
                    </text>
                  </g>
                ) : (
                  <g>
                    <rect
                      x={dstX}
                      y="176"
                      width="84"
                      height="34"
                      rx="6"
                      fill="var(--bg-elevated)"
                      stroke="var(--ok-border)"
                    />
                    <text
                      x={dstX + 42}
                      y="197"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      [{outIdx}]: {val}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}

function ParallelMergeSvg({ step }: { step: number }) {
  const arrA = [2, 8, 14, 21];
  const arrB = [5, 9, 17, 25];
  const merged = [2, 5, 8, 9, 14, 17, 21, 25];

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Parallel binary-search merge splitting two sorted arrays A and B concurrently"
    >
      {/* Array A */}
      <text x="16" y="34" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Sorted A
      </text>
      {arrA.map((v, i) => {
        const x = 110 + i * 74;
        const isPivot = i === 2;
        return (
          <g key={`a-${i}`}>
            <rect
              x={x}
              y="14"
              width="62"
              height="32"
              rx="6"
              fill={isPivot ? 'var(--purple-soft)' : 'var(--accent-soft)'}
              stroke={isPivot ? 'var(--purple)' : 'var(--accent)'}
              strokeWidth={isPivot ? 2 : 1.3}
            />
            <text x={x + 31} y="34" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {v}
            </text>
            <text x={x + 31} y="58" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              A[{i}]
            </text>
          </g>
        );
      })}

      {/* Array B */}
      <text x="436" y="34" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Sorted B
      </text>
      {arrB.map((v, i) => {
        const x = 510 + i * 74;
        return (
          <g key={`b-${i}`}>
            <rect
              x={x}
              y="14"
              width="62"
              height="32"
              rx="6"
              fill="var(--teal-soft)"
              stroke="var(--teal)"
              strokeWidth="1.3"
            />
            <text x={x + 31} y="34" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {v}
            </text>
            <text x={x + 31} y="58" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              B[{i}]
            </text>
          </g>
        );
      })}

      {/* Step 1: Split bar in B */}
      {step >= 1 && (
        <g className="par-lab-anim">
          <line x1="651" y1="8" x2="651" y2="62" stroke="var(--purple)" strokeWidth="2.4" strokeDasharray="4 2" />
          <rect x="576" y="68" width="150" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x="651" y="83" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            B_split = idx 2 (9 &lt; 14 &lt; 17)
          </text>
        </g>
      )}

      {/* Step 2: Two Independent Concurrent Sub-Merges */}
      {step >= 2 && (
        <g className="par-lab-anim">
          <rect x="28" y="102" width="356" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x="206" y="121" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            Worker 0 (Parallel): merge([2, 8], [5, 9]) → out[0..3]
          </text>
          <text x="206" y="138" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            Result: [2, 5, 8, 9]
          </text>

          <rect x="436" y="102" width="356" height="46" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x="614" y="121" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
            Worker 1 (Parallel): merge([21], [17, 25]) → out[5..7]
          </text>
          <text x="614" y="138" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            Result: [17, 21, 25] · Pivot 14 fixed at out[4]
          </text>
        </g>
      )}

      {/* Step 3: Final Merged Output */}
      {step >= 3 && (
        <g className="par-lab-anim">
          <text x="16" y="192" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            Merged Out
          </text>
          {merged.map((v, i) => {
            const x = 114 + i * 86;
            const isPivot = i === 4;
            return (
              <g key={`m-${i}`}>
                <rect
                  x={x}
                  y="170"
                  width="72"
                  height="34"
                  rx="6"
                  fill={isPivot ? 'var(--purple-soft)' : 'var(--ok-soft)'}
                  stroke={isPivot ? 'var(--purple)' : 'var(--ok)'}
                  strokeWidth="1.6"
                />
                <text x={x + 36} y="191" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {v}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}

function WorkStealingSvg({ step, coarsenMode }: { step: number; coarsenMode: CoarsenMode }) {
  const slots = [
    { idx: 0, label: '—' },
    { idx: 1, label: 'T1' },
    { idx: 2, label: 'T2' },
    { idx: 3, label: 'T3' },
    { idx: 4, label: '—' },
    { idx: 5, label: '—' },
  ];

  const topIdx = step >= 2 ? 2 : 1;
  const botIdx = step >= 1 ? 3 : 4;
  const coarsen = COARSEN_METRICS[coarsenMode];

  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Chase-Lev work-stealing circular deque with thief FIFO top pointer, owner LIFO bottom pointer, and coarsening overhead gauge"
    >
      {/* Deque Array Boxes */}
      <text x="20" y="24" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        W0 Chase–Lev Deque Ring (mask = 7)
      </text>

      {slots.map((s) => {
        const x = 110 + s.idx * 102;
        const stolen = step >= 2 && s.idx === 1;
        const popped = step >= 1 && s.idx === 3;
        const live = s.idx === 2 || (!stolen && s.idx === 1) || (!popped && s.idx === 3);
        return (
          <g key={`slot-${s.idx}`}>
            <rect
              x={x}
              y="52"
              width="86"
              height="44"
              rx="7"
              fill={
                stolen
                  ? 'var(--purple-soft)'
                  : popped
                  ? 'var(--ok-soft)'
                  : live
                  ? 'var(--accent-soft)'
                  : 'var(--bg-subtle)'
              }
              stroke={
                stolen
                  ? 'var(--purple)'
                  : popped
                  ? 'var(--ok)'
                  : live
                  ? 'var(--accent)'
                  : 'var(--border-strong)'
              }
              strokeWidth={live || stolen || popped ? 1.8 : 1.1}
            />
            <text x={x + 43} y="78" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {stolen ? 'T1 → W1' : popped ? 'T3 → W0' : s.label}
            </text>
            <text x={x + 43} y="110" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              slot {s.idx}
            </text>
          </g>
        );
      })}

      {/* top pointer (Thief FIFO) */}
      <g className="par-lab-anim">
        <rect x={110 + topIdx * 102 + 8} y="26" width="70" height="20" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
        <text
          x={110 + topIdx * 102 + 43}
          y="40"
          textAnchor="middle"
          fontSize="9.8"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--purple)"
        >
          top = {topIdx}
        </text>
      </g>

      {/* bottom pointer (Owner LIFO) */}
      <g className="par-lab-anim">
        <rect x={110 + botIdx * 102 + 8} y="118" width="70" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text
          x={110 + botIdx * 102 + 43}
          y="132"
          textAnchor="middle"
          fontSize="9.8"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--ok)"
        >
          bot = {botIdx}
        </text>
      </g>

      {/* Synchronization Summary + Granularity Gauge */}
      <rect x="20" y="150" width="380" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="34" y="170" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Concurrent Synchronization Path
      </text>
      <text x="34" y="189" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Owner W0 pop(): {step >= 2 ? 't(1) < b−1(3) ⇒ 0 CAS (Wait-Free!)' : 'LIFO end (bottom)'}
      </text>
      <text x="34" y="207" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        Thief W1 steal(): {step >= 2 ? 'CAS(&top, 1 → 2) wins T1' : 'FIFO end (top)'}
      </text>

      <rect x="416" y="150" width="384" height="78" rx="8" fill="var(--bg-elevated)" stroke={coarsen.tone} strokeWidth="1.5" />
      <text x="430" y="169" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={coarsen.tone}>
        Coarsening: {coarsen.label} ({coarsen.tasks})
      </text>
      <text x="430" y="186" fontSize="9.5" fill="var(--text-secondary)">
        Spawn Overhead: {coarsen.overheadPct}% · Core Idle Waste: {coarsen.idlePct}%
      </text>
      <text x="430" y="203" fontSize="9.2" fill="var(--text-muted)">
        {coarsen.noteLine1}
      </text>
      <text x="430" y="217" fontSize="9.2" fill="var(--text-muted)">
        {coarsen.noteLine2}
      </text>
    </svg>
  );
}
