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

type LabMode = 'rank' | 'hll';
type RankPresetId = 'rank-sb0' | 'rank-sb1' | 'select-1';
type HllPresetId = 'sparse-tiny' | 'dense-moderate' | 'outlier-spike';

// 32-bit example bitvector B[0..31], grouped as 2 Superblocks (16 bits) x 4 Subblocks (4 bits)
const BITVECTOR: number[] = [
  1, 0, 1, 1, // Sub 0 (bits 0..3): pop=3
  0, 1, 0, 0, // Sub 1 (bits 4..7): pop=1
  1, 1, 0, 1, // Sub 2 (bits 8..11): pop=3
  0, 0, 1, 0, // Sub 3 (bits 12..15): pop=1  => SB0 total = 8
  1, 0, 0, 1, // Sub 4 (bits 16..19): pop=2
  1, 1, 1, 0, // Sub 5 (bits 20..23): pop=3
  0, 1, 0, 1, // Sub 6 (bits 24..27): pop=2
  1, 0, 1, 0, // Sub 7 (bits 28..31): pop=2  => SB1 total = 9
];

const R1_SUPER = [0, 8];
const R2_SUB = [
  [0, 3, 4, 7], // SB0 relative subblock prefixes
  [0, 2, 5, 7], // SB1 relative subblock prefixes
];

interface RankPreset {
  id: RankPresetId;
  shortLabel: string;
  opKind: 'rank' | 'select';
  queryLabel: string;
  targetIdx: number; // bit index (for rank) or target answer index (for select)
  targetSb: number;
  targetSub: number; // 0..3 inside targetSb
  r1Val: number;
  r2Val: number;
  localPopcnt: number;
  answer: number;
  options: { id: string; label: string }[];
  truthId: string;
  stepSummaries: [string, string, string];
  formulaBreakdown: string;
}

const RANK_PRESETS: Record<RankPresetId, RankPreset> = {
  'rank-sb0': {
    id: 'rank-sb0',
    shortLabel: '1. rank_1(10)',
    opKind: 'rank',
    queryLabel: 'rank_1(10): count 1-bits in B[0..10] inclusive',
    targetIdx: 10,
    targetSb: 0,
    targetSub: 2,
    r1Val: 0,
    r2Val: 4,
    localPopcnt: 2,
    answer: 6,
    options: [
      { id: '5', label: '5 ones' },
      { id: '6', label: '6 ones' },
      { id: '7', label: '7 ones' },
    ],
    truthId: '6',
    stepSummaries: [
      'Predict: Index 10 lies in Superblock 0, Subblock 2 (bits 8..11 = 1101). Given R1[0]=0 and R2[0][2]=4, what is rank_1(10)?',
      'Observe Trace: R1[0]=0 + R2[0][2]=4 + popcnt(B[8..10] = 110) = 0 + 4 + 2 = 6.',
      'Explain: Two table reads plus one masked hardware POPCNT answer rank_1(i) in O(1) time using o(n) auxiliary bits.',
    ],
    formulaBreakdown: 'rank_1(10) = R1[0] (0) + R2[0][2] (4) + popcnt(110₂) (2) = 6',
  },
  'rank-sb1': {
    id: 'rank-sb1',
    shortLabel: '2. rank_1(25)',
    opKind: 'rank',
    queryLabel: 'rank_1(25): count 1-bits in B[0..25] inclusive',
    targetIdx: 25,
    targetSb: 1,
    targetSub: 2,
    r1Val: 8,
    r2Val: 5,
    localPopcnt: 1,
    answer: 14,
    options: [
      { id: '13', label: '13 ones' },
      { id: '14', label: '14 ones' },
      { id: '15', label: '15 ones' },
    ],
    truthId: '14',
    stepSummaries: [
      'Predict: Index 25 lies in Superblock 1 (R1[1]=8), Subblock 2 (bits 24..27 = 0101, R2[1][2]=5). What is rank_1(25)?',
      'Observe Trace: R1[1]=8 + R2[1][2]=5 + popcnt(B[24..25] = 01) = 8 + 5 + 1 = 14.',
      'Explain: R2 stores small relative counts inside each superblock (only O(log log n) bits per entry), keeping auxiliary space sublinear o(n).',
    ],
    formulaBreakdown: 'rank_1(25) = R1[1] (8) + R2[1][2] (5) + popcnt(01₂) (1) = 14',
  },
  'select-1': {
    id: 'select-1',
    shortLabel: '3. select_1(12)',
    opKind: 'select',
    queryLabel: 'select_1(12): 0-based bit index of the 12th 1-bit',
    targetIdx: 21,
    targetSb: 1,
    targetSub: 1,
    r1Val: 8,
    r2Val: 2,
    localPopcnt: 2,
    answer: 21,
    options: [
      { id: '20', label: 'Index 20' },
      { id: '21', label: 'Index 21' },
      { id: '22', label: 'Index 22' },
    ],
    truthId: '21',
    stepSummaries: [
      'Predict: Find the 12th 1-bit. R1=[0,8] puts it in SB1 (rem = 12 - 8 = 4); R2[1]=[0,2,5,7] puts it in Sub 1 (bits 20..23 = 1110, rem = 2). Which bit index is it?',
      'Observe Trace: SB1 base=16, Sub 1 offset=+4 (index 20). Inside 1110, the 2nd set bit is at offset +1 -> 20 + 1 = 21.',
      'Explain: Select narrows down via R1 -> R2 -> intra-word bit selection (PDEP + TZCNT or broadword scan) without scanning O(n) bits.',
    ],
    formulaBreakdown: 'select_1(12) -> SB1 (12-8=4) -> Sub1 (4-2=2nd bit of 1110) -> idx 21',
  },
};

interface HllPreset {
  id: HllPresetId;
  shortLabel: string;
  title: string;
  trueN: number;
  registers: number[];
  zeroCount: number;
  rawHarmonic: number;
  linearCounting: number | null;
  arithmeticEst: number;
  hllPlusVerdict: string;
  options: { id: string; label: string }[];
  truthId: string;
  stepSummaries: [string, string, string];
}

const ALPHA_16 = 0.673;

function computeHarmonic(regs: number[]): number {
  const sum = regs.reduce((acc, r) => acc + Math.pow(2, -r), 0);
  return (ALPHA_16 * 16 * 16) / sum;
}

function computeArithmetic(regs: number[]): number {
  const avgPow = regs.reduce((acc, r) => acc + Math.pow(2, r), 0) / regs.length;
  return regs.length * avgPow;
}

const HLL_PRESETS: Record<HllPresetId, HllPreset> = {
  'sparse-tiny': {
    id: 'sparse-tiny',
    shortLabel: '1. Sparse (n = 5, V = 12 zeros)',
    title: 'Small Stream (n = 5, m = 16 registers, 12 empty registers)',
    trueN: 5,
    registers: [2, 0, 0, 1, 0, 0, 3, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    zeroCount: 12,
    rawHarmonic: computeHarmonic([2, 0, 0, 1, 0, 0, 3, 0, 0, 0, 1, 0, 0, 0, 0, 0]),
    linearCounting: 16 * Math.log(16 / 12),
    arithmeticEst: computeArithmetic([2, 0, 0, 1, 0, 0, 3, 0, 0, 0, 1, 0, 0, 0, 0, 0]),
    hllPlusVerdict: 'HLL++ Sparse List / LinearCounting -> 4.6–5 (+158% raw HLL bias avoided)',
    options: [
      { id: 'raw-hll', label: 'Raw Harmonic Mean (~12.9)' },
      { id: 'sparse-lc', label: 'Sparse List / LinearCounting (~4.6–5)' },
      { id: 'max-reg', label: 'Max-Register 2^Rmax (8)' },
    ],
    truthId: 'sparse-lc',
    stepSummaries: [
      'Predict: Only 4 of 16 registers are non-zero (V = 12 zeros) for true cardinality n = 5. Which HLL++ estimator stays accurate here?',
      'Observe Trace: Raw harmonic mean yields 12.9 (+158% overestimate!). LinearCounting 16·ln(16/12) = 4.60, and HLL++ Sparse mode encodes exact hash prefixes in a compact sorted list.',
      'Explain: When n << m, dense registers are mostly zeros; HLL++ stays in compressed sparse representation until memory hits the dense threshold, then switches to LinearCounting + bias correction.',
    ],
  },
  'dense-moderate': {
    id: 'dense-moderate',
    shortLabel: '2. Dense (n = 48, V = 0 zeros)',
    title: 'Moderate Dense Stream (n = 48, m = 16 registers, V = 0 zeros)',
    trueN: 48,
    registers: [3, 3, 2, 2, 4, 2, 2, 1, 3, 2, 2, 3, 2, 2, 3, 3],
    zeroCount: 0,
    rawHarmonic: computeHarmonic([3, 3, 2, 2, 4, 2, 2, 1, 3, 2, 2, 3, 2, 2, 3, 3]),
    linearCounting: null,
    arithmeticEst: computeArithmetic([3, 3, 2, 2, 4, 2, 2, 1, 3, 2, 2, 3, 2, 2, 3, 3]),
    hllPlusVerdict: 'Harmonic Mean 50.1 (bias-corrected ~48) vs. Arithmetic Mean 94.0',
    options: [
      { id: 'harmonic', label: 'Harmonic Mean (~50.1 -> ~48)' },
      { id: 'arith', label: 'Arithmetic Mean (94.0)' },
      { id: 'lc', label: 'LinearCounting (V = 0 invalid)' },
    ],
    truthId: 'harmonic',
    stepSummaries: [
      'Predict: All 16 registers are populated (V = 0) with leading-zero maxima 1..4 for n = 48. Which estimator tracks n accurately?',
      'Observe Trace: Harmonic mean gives 0.673·256 / 3.4375 = 50.1 (HLL++ empirical bias correction nudges this to ~48). Arithmetic mean blows up to 94.0, and LinearCounting divides by V = 0.',
      'Explain: HLL++ uses harmonic mean across m = 2^p registers to bound relative standard error at 1.04 / sqrt(m), plus an empirical bias table for E <= 5m.',
    ],
  },
  'outlier-spike': {
    id: 'outlier-spike',
    shortLabel: '3. Lucky Outlier (M[4] = 12)',
    title: 'Heavy Outlier Hash Spike (One register hits 12 leading zeros)',
    trueN: 55,
    registers: [2, 2, 3, 2, 12, 2, 3, 2, 2, 3, 2, 2, 3, 2, 2, 3],
    zeroCount: 0,
    rawHarmonic: computeHarmonic([2, 2, 3, 2, 12, 2, 3, 2, 2, 3, 2, 2, 3, 2, 2, 3]),
    linearCounting: null,
    arithmeticEst: computeArithmetic([2, 2, 3, 2, 12, 2, 3, 2, 2, 3, 2, 2, 3, 2, 2, 3]),
    hllPlusVerdict: 'Harmonic Mean = 55.1 (barely moves!) vs. Arithmetic Mean = 4,176 (75x blowup)',
    options: [
      { id: 'harmonic-safe', label: 'Harmonic Mean (~55.1, outlier-safe)' },
      { id: 'arith-blow', label: 'Arithmetic Mean (4,176)' },
      { id: 'max-spike', label: 'Max-Register 2^12 (4,096)' },
    ],
    truthId: 'harmonic-safe',
    stepSummaries: [
      'Predict: One item happens to hash to 11 leading zeros (M[4] = 12), while the other 15 registers sit at 2 or 3. How does Harmonic Mean react?',
      'Observe Trace: 2^-12 = 0.000244 barely nudges the reciprocal sum (3.1252 -> 55.1), whereas Arithmetic Mean explodes to 4,176!',
      'Explain: Because each register contributes 2^-M[j] in the denominator, huge lucky outliers shrink toward zero weight instead of dominating the average.',
    ],
  },
};

const STEP_LABELS = ['1. Predict', '2. Observe Trace', '3. Explain'] as const;

export function SuccinctRankSelectLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('rank');
  const [rankPresetId, setRankPresetId] = useState<RankPresetId>('rank-sb0');
  const [hllPresetId, setHllPresetId] = useState<HllPresetId>('sparse-tiny');
  const [step, setStep] = useState<number>(0);
  const [rankPred, setRankPred] = useState<string | null>(null);
  const [hllPred, setHllPred] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const rankPreset = RANK_PRESETS[rankPresetId];
  const hllPreset = HLL_PRESETS[hllPresetId];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setRankPred(null);
    setHllPred(null);
  };

  const selectRankPreset = (id: RankPresetId) => {
    setRankPresetId(id);
    setStep(0);
    setRankPred(null);
  };

  const selectHllPreset = (id: HllPresetId) => {
    setHllPresetId(id);
    setStep(0);
    setHllPred(null);
  };

  const resetAll = () => {
    setStep(0);
    setRankPred(null);
    setHllPred(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ds6-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, rankPresetId, hllPresetId, step, reducedMotion] }
  );

  const showTrace = step >= 1;
  const showExplain = step >= 2;
  const hasPrediction = mode === 'rank' ? rankPred !== null : hllPred !== null;
  const isPredictionMatched =
    mode === 'rank'
      ? rankPred !== null && rankPred === rankPreset.truthId
      : hllPred !== null && hllPred === hllPreset.truthId;

  const bannerClass = !showExplain
    ? ''
    : mode === 'hll' && hllPresetId === 'outlier-spike'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="Jacobson Rank / Select & HyperLogLog++ Simulator"
      badge="Succinct & Streaming · POE"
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
          <button type="button" className="step-btn" onClick={resetAll} title="Reset to Step 0">
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Mode & Step Controls */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${mode === 'rank' ? 'active' : ''}`}
              onClick={() => switchMode('rank')}
            >
              Mode A: Jacobson Rank / Select (o(n))
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'hll' ? 'active' : ''}`}
              onClick={() => switchMode('hll')}
            >
              Mode B: HyperLogLog++ (HLL++) Registers
            </button>
          </div>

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
        </div>

        {/* Presets */}
        <div className="step-pills">
          {mode === 'rank'
            ? (Object.keys(RANK_PRESETS) as RankPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${rankPresetId === id ? 'active' : ''}`}
                  onClick={() => selectRankPreset(id)}
                >
                  {RANK_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(HLL_PRESETS) as HllPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${hllPresetId === id ? 'active' : ''}`}
                  onClick={() => selectHllPreset(id)}
                >
                  {HLL_PRESETS[id].shortLabel}
                </button>
              ))}
        </div>

        {/* Step-0 POE Question Stem directly ABOVE Predict Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.7rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', lineHeight: 1.4 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>
              {mode === 'rank' ? rankPreset.stepSummaries[0] : hllPreset.stepSummaries[0]}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'rank'
              ? rankPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${rankPred === opt.id ? 'active' : ''}`}
                    onClick={() => setRankPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : hllPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${hllPred === opt.id ? 'active' : ''}`}
                    onClick={() => setHllPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        {/* Interactive Visualization */}
        {mode === 'rank' ? (
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.4rem',
                marginBottom: '0.35rem',
                fontSize: '0.78rem',
              }}
            >
              <strong className="mono" style={{ color: 'var(--text)' }}>
                {rankPreset.queryLabel}
              </strong>
              <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                n = 32 bits · Superblock s1 = 16 · Subblock s2 = 4
              </span>
            </div>

            <svg
              viewBox="0 0 840 226"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`2-level Jacobson rank and select trace for ${rankPreset.queryLabel}`}
            >
              {/* Superblock Row R1 */}
              <text x="18" y="22" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                Level 1 · Superblock Directory R1 (absolute 1-counts)
              </text>
              {[0, 1].map((sb) => {
                const x = 18 + sb * 408;
                const active = showTrace && sb === rankPreset.targetSb;
                return (
                  <g key={sb} className="ds6-lab-anim">
                    <rect
                      x={x}
                      y="30"
                      width="396"
                      height="32"
                      rx="6"
                      fill={active ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                      stroke={active ? 'var(--accent)' : 'var(--border)'}
                      strokeWidth={active ? '1.8' : '1'}
                    />
                    <text
                      x={x + 198}
                      y="50"
                      textAnchor="middle"
                      fontSize="10.8"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={active ? 'var(--accent)' : 'var(--text)'}
                    >
                      SB {sb} (bits {sb * 16}..{sb * 16 + 15}) · R1[{sb}] = {R1_SUPER[sb]}
                    </text>
                  </g>
                );
              })}

              {/* Subblock Row R2 */}
              <text x="18" y="84" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                Level 2 · Relative Subblock Offsets R2 (within each Superblock)
              </text>
              {[0, 1].map((sb) =>
                [0, 1, 2, 3].map((sub) => {
                  const globalSub = sb * 4 + sub;
                  const x = 18 + globalSub * 101 + (sb === 1 ? 8 : 0);
                  const active = showTrace && sb === rankPreset.targetSb && sub === rankPreset.targetSub;
                  return (
                    <g key={globalSub} className="ds6-lab-anim">
                      <rect
                        x={x}
                        y="92"
                        width="94"
                        height="32"
                        rx="5"
                        fill={active ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
                        stroke={active ? 'var(--purple)' : 'var(--border)'}
                        strokeWidth={active ? '1.8' : '1'}
                      />
                      <text
                        x={x + 47}
                        y="112"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={active ? 'var(--purple)' : 'var(--text-secondary)'}
                      >
                        R2[{sb}][{sub}]={R2_SUB[sb][sub]}
                      </text>
                    </g>
                  );
                })
              )}

              {/* Raw Bitvector B[0..31] */}
              <text x="18" y="146" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                Raw Bitvector B[0..31] + Hardware POPCNT inside target 4-bit subblock
              </text>
              {BITVECTOR.map((bit, idx) => {
                const sb = Math.floor(idx / 16);
                const sub = Math.floor((idx % 16) / 4);
                const intra = idx % 4;
                const subStartX = 18 + (sb * 4 + sub) * 101 + (sb === 1 ? 8 : 0);
                const bx = subStartX + intra * 23 + 2;
                const inTargetSub = sb === rankPreset.targetSb && sub === rankPreset.targetSub;
                const isTargetBit = idx === rankPreset.targetIdx;
                const inLocalMask =
                  showTrace &&
                  inTargetSub &&
                  idx <= rankPreset.targetIdx;
                const boxFill =
                  showTrace && isTargetBit
                    ? 'var(--ok)'
                    : inLocalMask
                    ? 'var(--ok-soft)'
                    : 'var(--bg-elevated)';
                const boxStroke =
                  showTrace && isTargetBit
                    ? 'var(--ok)'
                    : inLocalMask
                    ? 'var(--ok)'
                    : 'var(--border)';
                return (
                  <g key={idx}>
                    <rect
                      x={bx}
                      y="154"
                      width="20"
                      height="24"
                      rx="3"
                      fill={boxFill}
                      stroke={boxStroke}
                      strokeWidth={isTargetBit && showTrace ? '1.6' : '1'}
                    />
                    <text
                      x={bx + 10}
                      y="170"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={showTrace && isTargetBit ? '#ffffff' : 'var(--text)'}
                    >
                      {bit}
                    </text>
                    {intra === 0 && (
                      <text
                        x={bx + 10}
                        y="190"
                        textAnchor="middle"
                        fontSize="8.5"
                        fontFamily="var(--font-mono)"
                        fill="var(--text-muted)"
                      >
                        {idx}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Summary Strip */}
              <rect
                x="18"
                y="198"
                width="804"
                height="24"
                rx="5"
                fill={showTrace ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={showTrace ? 'var(--ok-border)' : 'var(--border)'}
              />
              <text
                x="420"
                y="214"
                textAnchor="middle"
                fontSize="10.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={showTrace ? 'var(--ok)' : 'var(--text-muted)'}
              >
                {showTrace
                  ? rankPreset.formulaBreakdown
                  : 'Select a prediction above, then click Next to reveal the 2-level lookup + POPCNT trace'}
              </text>
            </svg>
          </div>
        ) : (
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.4rem',
                marginBottom: '0.35rem',
                fontSize: '0.78rem',
              }}
            >
              <strong className="mono" style={{ color: 'var(--text)' }}>
                {hllPreset.title}
              </strong>
              <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                p = 4 bits · m = 16 registers · α₁₆ = 0.673
              </span>
            </div>

            <svg
              viewBox="0 0 840 218"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`HyperLogLog++ 16-register leading-zero state for ${hllPreset.title}`}
            >
              <text x="18" y="20" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                16 HLL++ Registers M[0..15] (Max Leading Zeros + 1 per bucket)
              </text>

              {hllPreset.registers.map((val, idx) => {
                const x = 18 + idx * 50.5;
                const isSpike = val >= 10;
                const isZero = val === 0;
                const barH = Math.min(68, val * 6);
                const fill = isSpike
                  ? 'var(--danger-soft)'
                  : isZero
                  ? 'var(--bg-subtle)'
                  : 'var(--accent-soft)';
                const stroke = isSpike
                  ? 'var(--danger)'
                  : isZero
                  ? 'var(--border)'
                  : 'var(--accent)';
                return (
                  <g key={idx} className="ds6-lab-anim">
                    <rect
                      x={x}
                      y="30"
                      width="45"
                      height="96"
                      rx="5"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSpike ? '1.6' : '1'}
                    />
                    {barH > 0 && (
                      <rect
                        x={x + 6}
                        y={104 - barH}
                        width="33"
                        height={barH}
                        rx="3"
                        fill={isSpike ? 'var(--danger)' : 'var(--accent)'}
                        opacity="0.75"
                      />
                    )}
                    <text
                      x={x + 22.5}
                      y="50"
                      textAnchor="middle"
                      fontSize="11.2"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={isSpike ? 'var(--danger)' : isZero ? 'var(--text-muted)' : 'var(--text)'}
                    >
                      {val}
                    </text>
                    <text
                      x={x + 22.5}
                      y="120"
                      textAnchor="middle"
                      fontSize="8.8"
                      fontFamily="var(--font-mono)"
                      fill="var(--text-muted)"
                    >
                      M[{idx}]
                    </text>
                  </g>
                );
              })}

              {/* Estimator comparison cards */}
              <rect x="18" y="138" width="258" height="68" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="147" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Naive Arithmetic Mean (2^M[j])
              </text>
              <text x="147" y="185" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                {showTrace ? `${hllPreset.arithmeticEst.toFixed(1)}` : '—'}
              </text>

              <rect
                x="291"
                y="138"
                width="258"
                height="68"
                rx="7"
                fill={showTrace && hllPresetId !== 'sparse-tiny' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={showTrace && hllPresetId !== 'sparse-tiny' ? 'var(--ok)' : 'var(--border)'}
              />
              <text x="420" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                Raw HLL Harmonic Mean
              </text>
              <text x="420" y="185" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showTrace ? `${hllPreset.rawHarmonic.toFixed(1)}` : '—'}
              </text>

              <rect
                x="564"
                y="138"
                width="258"
                height="68"
                rx="7"
                fill={showTrace && hllPresetId === 'sparse-tiny' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={showTrace && hllPresetId === 'sparse-tiny' ? 'var(--ok)' : 'var(--border)'}
              />
              <text x="693" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {hllPreset.linearCounting !== null ? 'LinearCounting / Sparse' : 'HLL++ Bias-Adjusted'}
              </text>
              <text x="693" y="185" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {showTrace
                  ? hllPreset.linearCounting !== null
                    ? `${hllPreset.linearCounting.toFixed(1)} (Sparse: ${hllPreset.trueN})`
                    : `~${hllPreset.trueN} (true n)`
                  : '—'}
              </text>
            </svg>
          </div>
        )}

        {/* POE Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showExplain && !(mode === 'hll' && hllPresetId === 'outlier-spike') && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showExplain && mode === 'hll' && hllPresetId === 'outlier-spike' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong>{' '}
                {step === 0
                  ? 'Commit a prediction above, then press Next to observe the trace.'
                  : mode === 'rank'
                  ? rankPreset.stepSummaries[step]
                  : hllPreset.stepSummaries[step]}
              </div>
            </div>

            {showExplain && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Result:</strong>{' '}
                  {mode === 'rank' ? rankPreset.formulaBreakdown : hllPreset.hllPlusVerdict}
                </span>
                {hasPrediction && (
                  <span style={{ color: isPredictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {isPredictionMatched ? 'Prediction matched ✓' : 'Prediction differed — inspect Step 2 & 3'}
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
