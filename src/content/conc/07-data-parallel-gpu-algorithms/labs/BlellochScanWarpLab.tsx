import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'scan' | 'banks' | 'its';
type ScanAlgo = 'blelloch' | 'hillis';
type PresetKey = 'classic' | 'powers';
type StrideOption = 1 | 2 | 4 | 8 | 16 | 32;

const PRESETS: Record<PresetKey, { label: string; values: number[] }> = {
  classic: { label: '[3, 1, 7, 0, 4, 1, 6, 3]', values: [3, 1, 7, 0, 4, 1, 6, 3] },
  powers: { label: '[2, 5, 1, 4, 0, 3, 2, 1]', values: [2, 5, 1, 4, 0, 3, 2, 1] },
};

interface ScanStep {
  phase: string;
  title: string;
  arr: number[];
  activePairs: [number, number][]; // [srcOrLeft, dstOrRight]
  clearedIdx?: number;
  opsThisStep: number;
  cumOps: number;
  tone: '' | 'lab-banner--ok' | 'lab-banner--warn';
  summary: string;
}

function buildBlellochSteps(input: number[]): ScanStep[] {
  const a0 = [...input];
  const a1 = [...a0];
  a1[1] += a1[0];
  a1[3] += a1[2];
  a1[5] += a1[4];
  a1[7] += a1[6];

  const a2 = [...a1];
  a2[3] += a2[1];
  a2[7] += a2[5];

  const a3 = [...a2];
  a3[7] += a3[3];

  const a4 = [...a3];
  const total = a4[7];
  a4[7] = 0;

  const a5 = [...a4];
  {
    const t = a5[3];
    a5[3] = a5[7];
    a5[7] = t + a5[7];
  }

  const a6 = [...a5];
  for (const [l, r] of [
    [1, 3],
    [5, 7],
  ] as const) {
    const t = a6[l];
    a6[l] = a6[r];
    a6[r] = t + a6[r];
  }

  const a7 = [...a6];
  for (const [l, r] of [
    [0, 1],
    [2, 3],
    [4, 5],
    [6, 7],
  ] as const) {
    const t = a7[l];
    a7[l] = a7[r];
    a7[r] = t + a7[r];
  }

  return [
    {
      phase: 'Initial',
      title: 'Step 0: Initial Input Array (POE Predict)',
      arr: a0,
      activePairs: [],
      opsThisStep: 0,
      cumOps: 0,
      tone: '',
      summary:
        'Step 0: Predict what happens during Up-Sweep (d=1,2,4) and Down-Sweep before stepping. Blelloch stores partial tree sums in-place inside 8 shared-memory slots.',
    },
    {
      phase: 'Up-Sweep',
      title: 'Up-Sweep d = 1 (4 parallel adds)',
      arr: a1,
      activePairs: [
        [0, 1],
        [2, 3],
        [4, 5],
        [6, 7],
      ],
      opsThisStep: 4,
      cumOps: 4,
      tone: '',
      summary:
        'Stride d=1: odd indices accumulate pairs: A[1]+=A[0], A[3]+=A[2], A[5]+=A[4], A[7]+=A[6]. Four independent additions run in 1 parallel step.',
    },
    {
      phase: 'Up-Sweep',
      title: 'Up-Sweep d = 2 (2 parallel adds)',
      arr: a2,
      activePairs: [
        [1, 3],
        [5, 7],
      ],
      opsThisStep: 2,
      cumOps: 6,
      tone: '',
      summary:
        'Stride d=2: indices 3 and 7 collect 4-element subtree sums (A[3]+=A[1], A[7]+=A[5]). Half as many active threads as d=1.',
    },
    {
      phase: 'Up-Sweep',
      title: 'Up-Sweep d = 4 (Root total computed)',
      arr: a3,
      activePairs: [[3, 7]],
      opsThisStep: 1,
      cumOps: 7,
      tone: 'lab-banner--ok',
      summary: `Stride d=4: A[7] += A[3] produces the full array reduction total (${total}) at the root index 7 in 7 total adds (N − 1).`,
    },
    {
      phase: 'Root Zero',
      title: 'Clear Last Element: A[7] ← 0 (Identity)',
      arr: a4,
      activePairs: [],
      clearedIdx: 7,
      opsThisStep: 0,
      cumOps: 7,
      tone: 'lab-banner--warn',
      summary: `Before Down-Sweep, overwrite root A[7] (was ${total}) with the additive identity 0. Every node now receives the exclusive sum of elements strictly to its left.`,
    },
    {
      phase: 'Down-Sweep',
      title: 'Down-Sweep d = 4 (1 swap-and-add)',
      arr: a5,
      activePairs: [[3, 7]],
      opsThisStep: 1,
      cumOps: 8,
      tone: '',
      summary:
        'Stride d=4: left child A[3] takes root 0, while right child A[7] becomes old A[3] + 0. Both half-trees now hold their exact left-prefix seed.',
    },
    {
      phase: 'Down-Sweep',
      title: 'Down-Sweep d = 2 (2 swap-and-adds)',
      arr: a6,
      activePairs: [
        [1, 3],
        [5, 7],
      ],
      opsThisStep: 2,
      cumOps: 10,
      tone: '',
      summary:
        'Stride d=2: pairs (1,3) and (5,7) swap left child down and add into right child. All 4 quarter-tree prefixes are now exact.',
    },
    {
      phase: 'Down-Sweep',
      title: 'Down-Sweep d = 1 (Final Exclusive Scan)',
      arr: a7,
      activePairs: [
        [0, 1],
        [2, 3],
        [4, 5],
        [6, 7],
      ],
      opsThisStep: 4,
      cumOps: 14,
      tone: 'lab-banner--ok',
      summary:
        'Done! Exclusive scan complete in 14 adds = 2(N − 1) work and 2·log₂(8) = 6 tree stages. Work stays O(N) as N scales to millions.',
    },
  ];
}

function buildHillisSteps(input: number[]): ScanStep[] {
  const s0 = [...input];
  const s1 = s0.map((v, i) => (i >= 1 ? v + s0[i - 1] : v));
  const s2 = s1.map((v, i) => (i >= 2 ? v + s1[i - 2] : v));
  const s3 = s2.map((v, i) => (i >= 4 ? v + s2[i - 4] : v));

  return [
    {
      phase: 'Initial',
      title: 'Step 0: Initial Input Array (POE Predict)',
      arr: s0,
      activePairs: [],
      opsThisStep: 0,
      cumOps: 0,
      tone: '',
      summary:
        'Step 0: Hillis–Steele skips the Down-Sweep by updating nearly every lane at every stride d=1,2,4 (producing an INCLUSIVE scan). Predict total additions!',
    },
    {
      phase: 'Stride 1',
      title: 'Hillis–Steele Stride d = 1 (7 adds)',
      arr: s1,
      activePairs: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
      ],
      opsThisStep: 7,
      cumOps: 7,
      tone: '',
      summary:
        'All lanes i ≥ 1 read A[i−1] simultaneously (requires double-buffering or barrier between read & write) and add: 7 additions in 1 step.',
    },
    {
      phase: 'Stride 2',
      title: 'Hillis–Steele Stride d = 2 (6 adds)',
      arr: s2,
      activePairs: [
        [0, 2],
        [1, 3],
        [2, 4],
        [3, 5],
        [4, 6],
        [5, 7],
      ],
      opsThisStep: 6,
      cumOps: 13,
      tone: '',
      summary:
        'All lanes i ≥ 2 add A[i−2]: 6 additions. Cumulative work is already 13 ops (almost equal to Blelloch’s entire 14-op run!).',
    },
    {
      phase: 'Stride 4',
      title: 'Hillis–Steele Stride d = 4 (Inclusive Scan Done)',
      arr: s3,
      activePairs: [
        [0, 4],
        [1, 5],
        [2, 6],
        [3, 7],
      ],
      opsThisStep: 4,
      cumOps: 17,
      tone: 'lab-banner--warn',
      summary:
        'Finished inclusive scan in only 3 stages (log₂ N span), BUT spent 17 adds! At N = 1024, Hillis–Steele burns ~9,217 adds vs. Blelloch’s 2,046 (4.5× more work).',
    },
  ];
}

interface ItsStep {
  label: string;
  mask0_15: string;
  mask16_31: string;
  pc0_15: string;
  pc16_31: string;
  status: 'ok' | 'warn' | 'danger';
  explanation: string;
}

function getItsSteps(safe: boolean): ItsStep[] {
  if (!safe) {
    return [
      {
        label: 'Step 0: Enter Branch',
        mask0_15: 'ACTIVE (T0..T15)',
        mask16_31: 'ACTIVE (T16..T31)',
        pc0_15: 'PC = 0x100 (if tid < 16)',
        pc16_31: 'PC = 0x100 (if tid < 16)',
        status: 'ok',
        explanation:
          'Step 0 (POE Predict): All 32 lanes enter `if (tid < 16) { workA(); __syncthreads(); } else { workB(); }`. Predict what Volta Independent Thread Scheduling (ITS) does at the barrier!',
      },
      {
        label: 'Step 1: Diverge',
        mask0_15: 'EXEC (T0..T15)',
        mask16_31: 'YIELDED (waiting)',
        pc0_15: 'PC = 0x108 (workA)',
        pc16_31: 'PC = 0x140 (else)',
        status: 'warn',
        explanation:
          'Volta ITS tracks per-thread PCs and schedules the `then` group (0x0000FFFF) first while `else` threads sit at PC 0x140.',
      },
      {
        label: 'Step 2: Barrier Stall',
        mask0_15: 'BLOCKED AT BARRIER',
        mask16_31: 'WAITING FOR T0..15',
        pc0_15: 'PC = 0x110 (__syncthreads)',
        pc16_31: 'PC = 0x140 (never reaches 0x110)',
        status: 'danger',
        explanation:
          'DEADLOCK! `T0..T15` wait at barrier 0x110 for all CTA threads (`T16..T31`), while `T16..T31` wait on `else` or hit a different barrier PC—hanging the SM warp forever!',
      },
    ];
  }
  return [
    {
      label: 'Step 0: Enter Branch',
      mask0_15: 'ACTIVE (T0..T15)',
      mask16_31: 'ACTIVE (T16..T31)',
      pc0_15: 'PC = 0x100 (if tid < 16)',
      pc16_31: 'PC = 0x100 (if tid < 16)',
      status: 'ok',
      explanation:
        'Step 0: Move `__syncthreads()` OUTSIDE the divergent branch (or use `__syncwarp(0x0000FFFF)` with explicit active mask matching participating lanes).',
    },
    {
      label: 'Step 1: Divergent Work',
      mask0_15: 'EXEC workA()',
      mask16_31: 'EXEC workB()',
      pc0_15: 'PC = 0x108 → 0x160',
      pc16_31: 'PC = 0x140 → 0x160',
      status: 'ok',
      explanation:
        'Both halves execute their branch paths independently (`workA` then `workB`) and arrive at the reconvergence point 0x160 after the `if/else`.',
    },
    {
      label: 'Step 2: Reconverged Sync',
      mask0_15: 'SYNCED (0xFFFFFFFF)',
      mask16_31: 'SYNCED (0xFFFFFFFF)',
      pc0_15: 'PC = 0x160 (__syncthreads)',
      pc16_31: 'PC = 0x160 (__syncthreads)',
      status: 'ok',
      explanation:
        'SAFE! All 32 lanes reach the exact same barrier PC 0x160 with full mask `0xFFFFFFFF`, flushing shared-memory writes cleanly without deadlock.',
    },
  ];
}

export function BlellochScanWarpLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('scan');

  // Mode 1: Scan state
  const [preset, setPreset] = useState<PresetKey>('classic');
  const [scanAlgo, setScanAlgo] = useState<ScanAlgo>('blelloch');
  const [scanStepIdx, setScanStepIdx] = useState(0);

  // Mode 2: 32-bank state
  const [stride, setStride] = useState<StrideOption>(32);
  const [padded, setPadded] = useState(false);
  const [bankStepIdx, setBankStepIdx] = useState(0); // 0 = predict issued, 1 = bank conflict trace

  // Mode 3: Volta ITS state
  const [itsSafe, setItsSafe] = useState(false);
  const [itsStepIdx, setItsStepIdx] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  const scanSteps = useMemo(() => {
    const vals = PRESETS[preset].values;
    return scanAlgo === 'blelloch' ? buildBlellochSteps(vals) : buildHillisSteps(vals);
  }, [preset, scanAlgo]);

  const currentScan = scanSteps[Math.min(scanStepIdx, scanSteps.length - 1)];

  const bankAnalysis = useMemo(() => {
    const hits: number[][] = Array.from({ length: 32 }, () => []);
    for (let t = 0; t < 32; t++) {
      const idx = t * stride;
      const addr = padded ? idx + (idx >> 5) : idx;
      const bank = addr & 31;
      hits[bank].push(t);
    }
    const maxWay = Math.max(...hits.map((h) => h.length), 1);
    const activeBanks = hits.filter((h) => h.length > 0).length;
    const effPct = Math.round((100 / maxWay) * 10) / 10;
    return { hits, maxWay, activeBanks, effPct };
  }, [stride, padded]);

  const itsSteps = useMemo(() => getItsSteps(itsSafe), [itsSafe]);
  const currentIts = itsSteps[Math.min(itsStepIdx, itsSteps.length - 1)];

  const stepCount = mode === 'scan' ? scanSteps.length : mode === 'banks' ? 2 : itsSteps.length;
  const activeStep = mode === 'scan' ? scanStepIdx : mode === 'banks' ? bankStepIdx : itsStepIdx;

  const setActiveStep = (next: number) => {
    const clamped = Math.max(0, Math.min(stepCount - 1, next));
    if (mode === 'scan') setScanStepIdx(clamped);
    else if (mode === 'banks') setBankStepIdx(clamped);
    else setItsStepIdx(clamped);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.bsw-anim-target',
        { scale: 0.96, opacity: 0.72 },
        { scale: 1, opacity: 1, duration: 0.24, stagger: 0.02, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, scanStepIdx, scanAlgo, preset, stride, padded, bankStepIdx, itsStepIdx, itsSafe, reducedMotion] }
  );

  const selectMode = (m: LabMode) => {
    setMode(m);
    setScanStepIdx(0);
    setBankStepIdx(0);
    setItsStepIdx(0);
  };

  return (
    <CustomLab
      title="Interactive Lab: Blelloch Scan, 32-Bank Conflicts & Volta ITS"
      badge="Tree Scan · Shared Memory · Warp Divergence"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={activeStep === 0}
            onClick={() => setActiveStep(activeStep - 1)}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {activeStep + 1} / {stepCount}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={activeStep === stepCount - 1}
            onClick={() => setActiveStep(activeStep + 1)}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setActiveStep(0)}
            title="Reset to Step 0 (POE Predict)"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Mode Switcher */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills" role="tablist" aria-label="Simulator Modes">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'scan'}
              className={`step-pill ${mode === 'scan' ? 'active' : ''}`}
              onClick={() => selectMode('scan')}
            >
              1. Blelloch vs. Hillis–Steele Scan
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'banks'}
              className={`step-pill ${mode === 'banks' ? 'active' : ''}`}
              onClick={() => selectMode('banks')}
            >
              2. 32-Bank Shared-Memory Conflicts
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'its'}
              className={`step-pill ${mode === 'its' ? 'active' : ''}`}
              onClick={() => selectMode('its')}
            >
              3. Volta+ ITS &amp; Barrier Deadlock
            </button>
          </div>

          {mode === 'scan' && (
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${scanAlgo === 'blelloch' ? 'active' : ''}`}
                onClick={() => {
                  setScanAlgo('blelloch');
                  setScanStepIdx(0);
                }}
              >
                <Layers size={13} /> Blelloch O(N)
              </button>
              <button
                type="button"
                className={`step-btn ${scanAlgo === 'hillis' ? 'active' : ''}`}
                onClick={() => {
                  setScanAlgo('hillis');
                  setScanStepIdx(0);
                }}
              >
                <Cpu size={13} /> Hillis–Steele O(N log N)
              </button>
            </div>
          )}

          {mode === 'banks' && (
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${!padded ? 'danger-active' : ''}`}
                onClick={() => setPadded(false)}
              >
                <ShieldAlert size={13} /> Raw: idx
              </button>
              <button
                type="button"
                className={`step-btn ${padded ? 'active' : ''}`}
                onClick={() => setPadded(true)}
              >
                <ShieldCheck size={13} /> Padded: idx + (idx &gt;&gt; 5)
              </button>
            </div>
          )}

          {mode === 'its' && (
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${!itsSafe ? 'danger-active' : ''}`}
                onClick={() => {
                  setItsSafe(false);
                  setItsStepIdx(0);
                }}
              >
                <ShieldAlert size={13} /> Divergent Barrier (Bug)
              </button>
              <button
                type="button"
                className={`step-btn ${itsSafe ? 'active' : ''}`}
                onClick={() => {
                  setItsSafe(true);
                  setItsStepIdx(0);
                }}
              >
                <ShieldCheck size={13} /> Reconverged Barrier (Safe)
              </button>
            </div>
          )}
        </div>

        {/* MODE 1: BLELLOCH VS HILLIS-STEELE */}
        {mode === 'scan' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="step-pills">
                {scanSteps.map((s, idx) => (
                  <button
                    key={`${s.phase}-${idx}`}
                    type="button"
                    className={`step-pill ${scanStepIdx === idx ? 'active' : ''}`}
                    onClick={() => setScanStepIdx(idx)}
                  >
                    {idx}. {s.phase}
                  </button>
                ))}
              </div>
              <div className="prim-controls">
                {(Object.keys(PRESETS) as PresetKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`step-btn ${preset === k ? 'active' : ''}`}
                    onClick={() => {
                      setPreset(k);
                      setScanStepIdx(0);
                    }}
                  >
                    {PRESETS[k].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.6rem 0.75rem', background: 'var(--bg-subtle)' }}>
              <svg
                viewBox="0 0 840 164"
                style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 164 }}
                role="img"
                aria-label="8-element parallel scan slot state and active addition pairs"
              >
                <defs>
                  <marker id="bsw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                  <marker id="bsw-arr-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
                  </marker>
                </defs>

                {/* Header strip */}
                <text x="16" y="18" fontSize="10.8" fontWeight="700" fill="var(--text)">
                  {currentScan.title}
                </text>
                <text x="824" y="18" textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Step ops: +{currentScan.opsThisStep} · Cumulative adds: {currentScan.cumOps}
                </text>

                {/* Active pair arcs */}
                {currentScan.activePairs.map(([src, dst], idx) => {
                  const x1 = 56 + src * 98 + 38;
                  const x2 = 56 + dst * 98 + 38;
                  const mid = (x1 + x2) / 2;
                  const arcH = Math.min(44, 14 + (dst - src) * 7.5);
                  const isDown = currentScan.phase === 'Down-Sweep';
                  return (
                    <path
                      key={`${src}-${dst}-${idx}`}
                      d={`M ${x1} 52 Q ${mid} ${52 - arcH} ${x2} 52`}
                      fill="none"
                      stroke={isDown ? 'var(--purple)' : 'var(--accent)'}
                      strokeWidth="1.8"
                      markerEnd={isDown ? 'url(#bsw-arr-pur)' : 'url(#bsw-arr)'}
                    />
                  );
                })}

                {/* 8 Array Slots */}
                {currentScan.arr.map((val, idx) => {
                  const x = 56 + idx * 98;
                  const isDst = currentScan.activePairs.some(([, dst]) => dst === idx);
                  const isSrc = currentScan.activePairs.some(([src]) => src === idx);
                  const isCleared = currentScan.clearedIdx === idx;
                  const fill = isCleared
                    ? 'var(--warn-soft)'
                    : isDst
                    ? 'var(--accent-soft)'
                    : isSrc
                    ? 'var(--purple-soft)'
                    : 'var(--bg-elevated)';
                  const stroke = isCleared
                    ? 'var(--warn)'
                    : isDst
                    ? 'var(--accent)'
                    : isSrc
                    ? 'var(--purple)'
                    : 'var(--border-strong)';
                  return (
                    <g key={idx} className="bsw-anim-target" transform={`translate(${x}, 56)`}>
                      <rect x="0" y="0" width="76" height="58" rx="8" fill={fill} stroke={stroke} strokeWidth={isDst || isCleared ? '2' : '1.4'} />
                      <text x="38" y="16" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        idx [{idx}]
                      </text>
                      <text x="38" y="41" textAnchor="middle" fontSize="17" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {val}
                      </text>
                      <text x="38" y="75" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                        Bank {idx}
                      </text>
                    </g>
                  );
                })}

                {/* Bottom comparison */}
                <text x="16" y="154" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Input: [{PRESETS[preset].values.join(', ')}] · Blelloch total = 14 ops (exclusive) · Hillis–Steele total = 17 ops (inclusive)
                </text>
              </svg>
            </div>

            <div className={`lab-banner ${currentScan.tone}`}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
                {currentScan.tone === 'lab-banner--ok' ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : currentScan.tone === 'lab-banner--warn' ? (
                  <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>{currentScan.summary}</span>
              </div>
            </div>
          </>
        )}

        {/* MODE 2: 32-BANK SHARED MEMORY CONFLICTS */}
        {mode === 'banks' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="step-pills" role="group" aria-label="Warp Stride">
                {([1, 2, 4, 8, 16, 32] as StrideOption[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`step-pill ${stride === s ? 'active' : ''}`}
                    onClick={() => {
                      setStride(s);
                      setBankStepIdx(1);
                    }}
                  >
                    Stride = {s}
                  </button>
                ))}
              </div>
              <div className="kv-row" style={{ fontSize: '0.8rem', alignItems: 'center' }}>
                <span>Address formula:</span>
                <code className="mono">{padded ? 'idx + (idx >> 5)' : 'idx = tid * stride'}</code>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.6rem 0.75rem', background: 'var(--bg-subtle)' }}>
              <svg
                viewBox="0 0 840 166"
                style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 166 }}
                role="img"
                aria-label="32-bank GPU shared memory access distribution across 32 warp lanes"
              >
                <text x="14" y="18" fontSize="10.8" fontWeight="700" fill="var(--text)">
                  {bankStepIdx === 0
                    ? `Step 0 (Predict): 32 Warp Lanes T0..T31 Issue __shared__[ ${padded ? 'idx + (idx>>5)' : 'idx'} ] at Stride ${stride}`
                    : `Step 1 (Observe): ${bankAnalysis.maxWay}-Way Conflict → ${bankAnalysis.maxWay}× Serialized Replay (${bankAnalysis.effPct}% Bandwidth)`}
                </text>

                {bankAnalysis.hits.map((threads, bank) => {
                  const col = bank % 16;
                  const row = Math.floor(bank / 16);
                  const x = 14 + col * 51;
                  const y = 30 + row * 64;
                  const count = threads.length;
                  const showResult = bankStepIdx === 1;
                  const isConflict = showResult && count > 1;
                  const isOk = showResult && count === 1;
                  const fill = isConflict
                    ? 'var(--danger-soft)'
                    : isOk
                    ? 'var(--ok-soft)'
                    : 'var(--bg-elevated)';
                  const stroke = isConflict
                    ? 'var(--danger)'
                    : isOk
                    ? 'var(--ok)'
                    : 'var(--border-strong)';
                  return (
                    <g key={bank} className="bsw-anim-target" transform={`translate(${x}, ${y})`}>
                      <rect x="0" y="0" width="46" height="54" rx="6" fill={fill} stroke={stroke} strokeWidth={isConflict ? '1.8' : '1.2'} />
                      <text x="23" y="15" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        B{bank}
                      </text>
                      <text
                        x="23"
                        y="33"
                        textAnchor="middle"
                        fontSize="11.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={isConflict ? 'var(--danger)' : isOk ? 'var(--ok)' : 'var(--text-faint)'}
                      >
                        {showResult ? `${count}×` : '?'}
                      </text>
                      <text x="23" y="47" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        {showResult ? (count === 0 ? 'idle' : count === 1 ? `T${threads[0]}` : `${count} lanes`) : 'pending'}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className={`lab-banner ${bankStepIdx === 0 ? '' : bankAnalysis.maxWay > 1 ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
                {bankStepIdx === 0 ? (
                  <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
                ) : bankAnalysis.maxWay > 1 ? (
                  <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>
                  {bankStepIdx === 0
                    ? `Step 0 (POE Predict): With stride = ${stride} and ${padded ? 'padding idx + (idx >> 5)' : 'no padding'}, how many warp lanes hit Bank 0 simultaneously? Click Next to observe.`
                    : bankAnalysis.maxWay > 1
                    ? `${bankAnalysis.maxWay}-way bank conflict! Bank 0 receives ${bankAnalysis.hits[0].length} distinct 4 B addresses (${bankAnalysis.hits[0].slice(0, 4).map((t) => `T${t}`).join(', ')}…), forcing hardware to serialize into ${bankAnalysis.maxWay} replays (${bankAnalysis.effPct}% efficiency). Toggle "Padded: idx + (idx >> 5)" to fix!`
                    : `Zero bank conflicts (1× transaction, 100% shared-memory bandwidth)! ${padded ? 'Adding (idx >> 5) shifts every 32-element tile by 1 bank so all 32 warp lanes hit distinct banks B0..B31.' : 'Stride 1 maps T0..T31 cleanly 1-to-1 across B0..B31.'}`}
                </span>
              </div>
            </div>
          </>
        )}

        {/* MODE 3: VOLTA+ ITS & BARRIER DEADLOCK */}
        {mode === 'its' && (
          <>
            <div className="step-pills">
              {itsSteps.map((s, idx) => (
                <button
                  key={s.label}
                  type="button"
                  className={`step-pill ${itsStepIdx === idx ? 'active' : ''}`}
                  onClick={() => setItsStepIdx(idx)}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="lab-grid-2">
              <div className="panel-box bsw-anim-target" style={{ padding: '0.7rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Half-Warp A: Lanes T0..T15 (mask 0x0000FFFF)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Execution State</span>
                    <strong className="mono" style={{ color: currentIts.status === 'danger' ? 'var(--danger)' : 'var(--ok)' }}>
                      {currentIts.mask0_15}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Per-Thread PC (Volta+ ITS)</span>
                    <strong className="mono">{currentIts.pc0_15}</strong>
                  </div>
                </div>
              </div>

              <div className="panel-box bsw-anim-target" style={{ padding: '0.7rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  Half-Warp B: Lanes T16..T31 (mask 0xFFFF0000)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Execution State</span>
                    <strong className="mono" style={{ color: currentIts.status === 'danger' ? 'var(--danger)' : currentIts.status === 'warn' ? 'var(--warn)' : 'var(--ok)' }}>
                      {currentIts.mask16_31}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Per-Thread PC (Volta+ ITS)</span>
                    <strong className="mono">{currentIts.pc16_31}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className={`lab-banner ${currentIts.status === 'danger' ? 'lab-banner--danger' : currentIts.status === 'warn' ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
                {currentIts.status === 'danger' ? (
                  <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                ) : currentIts.status === 'warn' ? (
                  <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>{currentIts.explanation}</span>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
