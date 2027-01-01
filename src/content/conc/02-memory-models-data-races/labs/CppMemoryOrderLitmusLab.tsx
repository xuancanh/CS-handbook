import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LitmusId = 'sb' | 'mp' | 'lb';
type ArchId = 'x86-tso' | 'arm64';
type OrderId = 'plain' | 'relaxed' | 'acq_rel' | 'seq_cst';

interface ScenarioOutcome {
  anomalyObserved: boolean;
  compilerUbOnly: boolean;
  verdictLabel: string;
  r0: string;
  r1: string;
  sb0: string;
  sb1: string;
  iq0: string;
  iq1: string;
  memX: string;
  memY: string;
  asm0: string;
  asm1: string;
  stepNotes: [string, string, string, string];
}

const LITMUS_META: Record<
  LitmusId,
  {
    short: string;
    name: string;
    initText: string;
    anomalyDesc: string;
    t0: (order: OrderId) => string[];
    t1: (order: OrderId) => string[];
  }
> = {
  sb: {
    short: 'SB · Store Buffering',
    name: 'Store Buffering (Dekker Pattern)',
    initText: 'x = 0, y = 0',
    anomalyDesc: 'r0 == 0 && r1 == 0 (impossible under SC)',
    t0: (o) =>
      o === 'plain'
        ? ['x = 1;', 'r0 = y;']
        : o === 'acq_rel'
          ? ['x.store(1, release);', 'r0 = y.load(acquire);']
          : [`x.store(1, ${o});`, `r0 = y.load(${o});`],
    t1: (o) =>
      o === 'plain'
        ? ['y = 1;', 'r1 = x;']
        : o === 'acq_rel'
          ? ['y.store(1, release);', 'r1 = x.load(acquire);']
          : [`y.store(1, ${o});`, `r1 = x.load(${o});`],
  },
  mp: {
    short: 'MP · Message Passing',
    name: 'Message Passing (Publish Payload)',
    initText: 'data = 0, flag = 0',
    anomalyDesc: 'r0 == 1 && r1 == 0 (flag seen, stale data!)',
    t0: (o) =>
      o === 'plain'
        ? ['data = 42;', 'flag = 1;']
        : o === 'acq_rel'
          ? ['data = 42;', 'flag.store(1, release);']
          : ['data = 42;', `flag.store(1, ${o});`],
    t1: (o) =>
      o === 'plain'
        ? ['r0 = flag;', 'r1 = data;']
        : o === 'acq_rel'
          ? ['r0 = flag.load(acquire);', 'r1 = (r0==1) ? data : 0;']
          : [`r0 = flag.load(${o});`, 'r1 = (r0==1) ? data : 0;'],
  },
  lb: {
    short: 'LB · Load Buffering',
    name: 'Load Buffering (Causal Loop)',
    initText: 'x = 0, y = 0',
    anomalyDesc: 'r0 == 1 && r1 == 1 (stores pass loads!)',
    t0: (o) =>
      o === 'plain'
        ? ['r0 = x;', 'y = 1;']
        : o === 'acq_rel'
          ? ['r0 = x.load(acquire);', 'y.store(1, release);']
          : [`r0 = x.load(${o});`, `y.store(1, ${o});`],
    t1: (o) =>
      o === 'plain'
        ? ['r1 = y;', 'x = 1;']
        : o === 'acq_rel'
          ? ['r1 = y.load(acquire);', 'x.store(1, release);']
          : [`r1 = y.load(${o});`, `x.store(1, ${o});`],
  },
};

const ORDER_LABELS: Record<OrderId, string> = {
  plain: 'Non-Atomic',
  relaxed: 'relaxed',
  acq_rel: 'acq / rel',
  seq_cst: 'seq_cst',
};

const STEP_PILLS = [
  '0. Predict (Initial)',
  '1. Issue Op 1',
  '2. Issue Op 2',
  '3. Drain & Verdict',
] as const;

function evaluateScenario(litmus: LitmusId, arch: ArchId, order: OrderId): ScenarioOutcome {
  if (litmus === 'sb') {
    const allowed = order !== 'seq_cst';
    const asm0 =
      arch === 'x86-tso'
        ? order === 'seq_cst'
          ? 'XCHG [x], 1  ; implicit LOCK\nMOV  r0, [y]'
          : 'MOV  [x], 1  ; buffered!\nMOV  r0, [y]'
        : order === 'seq_cst'
          ? 'STLR w1, [x] ; RCsc release\nLDAR w0, [y] ; waits STLR'
          : order === 'acq_rel'
            ? 'STLR  w1, [x] ; RCpc\nLDAPR w0, [y] ; bypasses STLR!'
            : 'STR  w1, [x]\nLDR  w0, [y]';
    const asm1 =
      arch === 'x86-tso'
        ? order === 'seq_cst'
          ? 'XCHG [y], 1  ; implicit LOCK\nMOV  r1, [x]'
          : 'MOV  [y], 1  ; buffered!\nMOV  r1, [x]'
        : order === 'seq_cst'
          ? 'STLR w1, [y] ; RCsc release\nLDAR w1, [x] ; waits STLR'
          : order === 'acq_rel'
            ? 'STLR  w1, [y] ; RCpc\nLDAPR w1, [x] ; bypasses STLR!'
            : 'STR  w1, [y]\nLDR  w1, [x]';

    if (allowed) {
      const reason =
        order === 'plain'
          ? 'Data Race UB + hardware Store Buffer lets both loads bypass pending writes.'
          : order === 'relaxed'
            ? 'relaxed permits Store→Load reordering; both stores sit in core Store Buffers.'
            : arch === 'x86-tso'
              ? 'release/acquire emit plain MOV on x86-TSO—Store Buffers still cause W→R bypass!'
              : 'ARMv8.3 LDAPR (RCpc) legally bypasses older STLR in the Store Buffer!';
      return {
        anomalyObserved: true,
        compilerUbOnly: false,
        verdictLabel: order === 'plain' ? 'SC VIOLATION + DATA RACE (UB)' : 'SC VIOLATION: r0=0, r1=0',
        r0: '0',
        r1: '0',
        sb0: 'x ← 1',
        sb1: 'y ← 1',
        iq0: 'empty',
        iq1: 'empty',
        memX: '0 → 1',
        memY: '0 → 1',
        asm0,
        asm1,
        stepNotes: [
          `Predict: Before running, can BOTH r0 and r1 read 0? (${ORDER_LABELS[order]} on ${arch === 'x86-tso' ? 'x86-TSO' : 'ARM64'}).`,
          'Core 0 buffers x ← 1 in SB0; Core 1 buffers y ← 1 in SB1. Coherent L1/RAM still holds x = 0, y = 0!',
          'Both cores execute their loads BEFORE their store buffers drain: r0 reads y=0 and r1 reads x=0.',
          `Drained: x=1, y=1 in RAM, yet r0==0 && r1==0! ${reason}`,
        ],
      };
    }

    return {
      anomalyObserved: false,
      compilerUbOnly: false,
      verdictLabel: 'SC PRESERVED: (0, 0) FORBIDDEN',
      r0: '1',
      r1: '0 (or 1)',
      sb0: 'flushed',
      sb1: 'flushed',
      iq0: 'empty',
      iq1: 'empty',
      memX: '1',
      memY: '1',
      asm0,
      asm1,
      stepNotes: [
        'Predict: With memory_order_seq_cst, can Core 0 and Core 1 both read 0?',
        arch === 'x86-tso'
          ? 'Core 0 executes XCHG [x], 1 (implicit LOCK drains SB0 to L1 before MOV r0, [y] can issue).'
          : 'Core 0 executes STLR [x]; Core 1 executes STLR [y]. RCsc enforces a single total global order.',
        'At least one core’s store drains globally before the other core’s seq_cst load reads cache.',
        'Verdict: (r0=0, r1=0) is impossible. Every execution matches an SC interleaving (e.g., r0=1, r1=0).',
      ],
    };
  }

  if (litmus === 'mp') {
    const hardwareReorders =
      (arch === 'arm64' && (order === 'plain' || order === 'relaxed')) ||
      (arch === 'x86-tso' && order === 'plain');
    const compilerUbOnly = arch === 'x86-tso' && order === 'relaxed';
    const isUnsafe = hardwareReorders || compilerUbOnly;

    const asm0 =
      arch === 'x86-tso'
        ? order === 'seq_cst'
          ? 'MOV  [data], 42\nXCHG [flag], 1'
          : 'MOV  [data], 42\nMOV  [flag], 1'
        : order === 'seq_cst' || order === 'acq_rel'
          ? 'STR  w0, [data]\nSTLR w1, [flag] ; release'
          : 'STR  w0, [data]\nSTR  w1, [flag] ; W→W free';

    const asm1 =
      arch === 'x86-tso'
        ? 'MOV  r0, [flag]\nMOV  r1, [data]'
        : order === 'seq_cst'
          ? 'LDAR w0, [flag]\nLDR  w1, [data]'
          : order === 'acq_rel'
            ? 'LDAPR w0, [flag] ; RCpc\nLDR   w1, [data]'
            : 'LDR  w0, [flag]\nLDR  w1, [data]  ; R→R free';

    if (isUnsafe) {
      return {
        anomalyObserved: true,
        compilerUbOnly,
        verdictLabel:
          order === 'plain'
            ? 'DATA RACE UB: r0=1, r1=0'
            : compilerUbOnly
              ? 'C++ DATA RACE UB (x86 HW Masks W→W)'
              : 'ARM64 REORDERING: r0=1, r1=0',
        r0: '1',
        r1: '0',
        sb0: arch === 'arm64' ? 'flag←1 overtakes data←42' : 'compiler hoisted flag=1',
        sb1: arch === 'arm64' ? 'stale data=0 in L1 / IQ' : 'hoisted r1=data',
        iq0: 'empty',
        iq1: arch === 'arm64' ? 'inv(data) queued!' : 'empty',
        memX: '0 → 42',
        memY: '0 → 1',
        asm0,
        asm1,
        stepNotes: [
          `Predict: If Core 1 observes flag == 1, is it guaranteed to read data == 42 under ${ORDER_LABELS[order]}?`,
          arch === 'arm64'
            ? 'Core 0 issues data=42 and flag=1 without STLR; weak ordering drains flag=1 to cache BEFORE data=42!'
            : 'Compiler sees no synchronization edge and can hoist flag=1 (or r1=data) despite x86-TSO FIFO store buffers.',
          'Core 1 reads flag == 1, then reads data from L1 (or stale Invalidation Queue) and gets 0!',
          compilerUbOnly
            ? 'Warning: x86-TSO silicon preserves W→W, hiding this bug in tests—yet non-atomic data + relaxed flag is still C++20 UB!'
            : 'Corrupted publication: r0 == 1 && r1 == 0! Fix by pairing release (flag=1) with acquire (load flag).',
        ],
      };
    }

    return {
      anomalyObserved: false,
      compilerUbOnly: false,
      verdictLabel: 'SAFE PUBLICATION: r0=1 ⇒ r1=42',
      r0: '1',
      r1: '42',
      sb0: 'data=42 ordered before flag=1',
      sb1: 'empty',
      iq0: 'empty',
      iq1: 'invalidations applied',
      memX: '42',
      memY: '1',
      asm0,
      asm1,
      stepNotes: [
        'Predict: With release/acquire (or seq_cst), can Core 1 see flag == 1 and stale data == 0?',
        'Core 0 stores data = 42, then executes release store flag = 1 (data cannot sink past release).',
        'Core 1 loads flag == 1 with acquire (r1 = data cannot hoist before acquire; invalidations drain).',
        'Happens-Before holds: data = 42 →sb flag.store(rel) →sw flag.load(acq) →sb read data ⇒ r1 == 42!',
      ],
    };
  }

  // Litmus 3: LB (Load Buffering)
  const lbAllowed = order === 'plain' || (order === 'relaxed' && arch === 'arm64');
  const lbCompilerRisk = order === 'relaxed' && arch === 'x86-tso';
  const asm0 =
    arch === 'x86-tso'
      ? order === 'seq_cst'
        ? 'MOV  r0, [x]\nXCHG [y], 1'
        : 'MOV  r0, [x]\nMOV  [y], 1'
      : order === 'seq_cst'
        ? 'LDAR w0, [x]\nSTLR w1, [y]'
        : order === 'acq_rel'
          ? 'LDAPR w0, [x]\nSTLR  w1, [y]'
          : 'LDR  w0, [x]\nSTR  w1, [y] ; R→W speculates!';
  const asm1 =
    arch === 'x86-tso'
      ? order === 'seq_cst'
        ? 'MOV  r1, [y]\nXCHG [x], 1'
        : 'MOV  r1, [y]\nMOV  [x], 1'
      : order === 'seq_cst'
        ? 'LDAR w1, [y]\nSTLR w0, [x]'
        : order === 'acq_rel'
          ? 'LDAPR w1, [y]\nSTLR  w0, [x]'
          : 'LDR  w1, [y]\nSTR  w0, [x] ; R→W speculates!';

  if (lbAllowed || lbCompilerRisk) {
    return {
      anomalyObserved: true,
      compilerUbOnly: lbCompilerRisk,
      verdictLabel: lbCompilerRisk
        ? 'RELAXED ALLOWS (x86 HW Forbids R→W)'
        : 'SC VIOLATION: r0=1, r1=1',
      r0: '1',
      r1: '1',
      sb0: 'y←1 committed early',
      sb1: 'x←1 committed early',
      iq0: 'empty',
      iq1: 'empty',
      memX: '1',
      memY: '1',
      asm0,
      asm1,
      stepNotes: [
        `Predict: Can Core 0 read x == 1 AND Core 1 read y == 1 when stores occur AFTER loads?`,
        arch === 'arm64'
          ? 'ARM64 OOO pipeline speculatively commits stores y=1 and x=1 BEFORE older relaxed loads complete!'
          : 'C++20 relaxed permits R→W compiler reordering, though x86-TSO silicon itself preserves R→W.',
        'Core 0’s load sees x=1 written by Core 1; Core 1’s load sees y=1 written by Core 0.',
        'Circular Load Buffering: (r0=1, r1=1)! Unlike SB, acquire/release IS enough to forbid LB.',
      ],
    };
  }

  return {
    anomalyObserved: false,
    compilerUbOnly: false,
    verdictLabel: 'SC PRESERVED: (1, 1) FORBIDDEN',
    r0: '0 (or 1)',
    r1: '0',
    sb0: 'ordered after load',
    sb1: 'ordered after load',
    iq0: 'empty',
    iq1: 'empty',
    memX: '1',
    memY: '1',
    asm0,
    asm1,
    stepNotes: [
      'Predict: Does acquire/release (without full seq_cst) forbid Load Buffering (1, 1)?',
      'Core 0’s acquire load prevents y.store(1, release) from hoisting before x.load(acquire).',
      'Core 1’s acquire load similarly pins x.store(1, release) after y.load(acquire).',
      'Notice the contrast: Acquire-Release forbids LB (R→W), while SB (W→R) requires SeqCst!',
    ],
  };
}

export function CppMemoryOrderLitmusLab() {
  const { reducedMotion } = useSlidePlayback();
  const [litmus, setLitmus] = useState<LitmusId>('sb');
  const [arch, setArch] = useState<ArchId>('x86-tso');
  const [order, setOrder] = useState<OrderId>('relaxed');
  const [step, setStep] = useState<number>(0); // Initialize at Step 0 for POE learning

  const containerRef = useRef<HTMLDivElement>(null);

  const meta = LITMUS_META[litmus];
  const sim = evaluateScenario(litmus, arch, order);

  const t0Lines = meta.t0(order);
  const t1Lines = meta.t1(order);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.litmus-pulse',
        { scale: 0.96, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, litmus, arch, order, reducedMotion] }
  );

  const selectLitmus = (next: LitmusId) => {
    setLitmus(next);
    setStep(0);
  };

  const selectArch = (next: ArchId) => {
    setArch(next);
    setStep(0);
  };

  const selectOrder = (next: OrderId) => {
    setOrder(next);
    setStep(0);
  };

  const showStep1 = step >= 1;
  const showStep2 = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass =
    showVerdict && sim.anomalyObserved
      ? sim.compilerUbOnly
        ? 'lab-banner--warn'
        : 'lab-banner--danger'
      : showVerdict
        ? 'lab-banner--ok'
        : '';

  return (
    <CustomLab
      title="Interactive C++20 Memory Order & Hardware Litmus Explorer"
      badge="Store Buffers · Invalidation Queues · Fences (RCpc / RCsc)"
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
            {step + 1} / {STEP_PILLS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_PILLS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_PILLS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setStep(0)}
            title="Reset to Step 0 (Predict)"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
        {/* Controls Row 1: Litmus + Arch + Order */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.45rem',
          }}
        >
          <div className="step-pills" role="group" aria-label="Litmus Test">
            {(Object.keys(LITMUS_META) as LitmusId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${litmus === id ? 'active' : ''}`}
                onClick={() => selectLitmus(id)}
              >
                {LITMUS_META[id].short}
              </button>
            ))}
          </div>

          <div className="prim-controls" role="group" aria-label="CPU Architecture">
            <button
              type="button"
              className={`step-btn ${arch === 'x86-tso' ? 'active' : ''}`}
              onClick={() => selectArch('x86-tso')}
            >
              <Cpu size={13} /> x86-TSO
            </button>
            <button
              type="button"
              className={`step-btn ${arch === 'arm64' ? 'active' : ''}`}
              onClick={() => selectArch('arm64')}
            >
              <Cpu size={13} /> ARMv8.3 (LDAPR)
            </button>
          </div>

          <div className="step-pills" role="group" aria-label="Memory Order">
            {(Object.keys(ORDER_LABELS) as OrderId[]).map((o) => (
              <button
                key={o}
                type="button"
                className={`step-pill ${order === o ? 'active' : ''}`}
                onClick={() => selectOrder(o)}
              >
                {ORDER_LABELS[o]}
              </button>
            ))}
          </div>
        </div>

        {/* Step Pills */}
        <div className="step-pills" role="tablist" aria-label="Execution Steps">
          {STEP_PILLS.map((label, idx) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={step === idx}
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Hardware Microarchitecture SVG */}
        <div className="panel-box" style={{ padding: '0.5rem 0.6rem', background: 'var(--bg-subtle)' }}>
          <svg
            viewBox="0 0 880 226"
            style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 226 }}
            role="img"
            aria-label="Two CPU cores with store buffers and invalidation queues connected to shared cache memory"
          >
            <defs>
              <marker id="lit-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lit-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* Top Init Strip */}
            <rect x="16" y="6" width="848" height="24" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="28" y="22" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {meta.name} · Init: {meta.initText}
            </text>
            <text x="852" y="22" textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
              Target Anomaly: {meta.anomalyDesc}
            </text>

            {/* CORE 0 */}
            <g transform="translate(16, 40)">
              <rect
                x="0"
                y="0"
                width="268"
                height="176"
                rx="10"
                fill="var(--bg-elevated)"
                stroke={showStep1 ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth="1.8"
              />
              <text x="14" y="20" fontSize="11.5" fontWeight="700" fill="var(--accent)">
                Core 0 (Thread 0)
              </text>
              <text x="254" y="20" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {arch === 'x86-tso' ? 'TSO' : 'ARMv8.3'}
              </text>

              {/* Code lines */}
              <rect
                x="12"
                y="28"
                width="244"
                height="24"
                rx="5"
                fill={step === 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                stroke={step === 1 ? 'var(--accent-border)' : 'var(--border)'}
              />
              <text x="20" y="44" fontSize="10.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
                1. {t0Lines[0]}
              </text>

              <rect
                x="12"
                y="56"
                width="244"
                height="24"
                rx="5"
                fill={step === 2 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                stroke={step === 2 ? 'var(--accent-border)' : 'var(--border)'}
              />
              <text x="20" y="72" fontSize="10.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
                2. {t0Lines[1]}
              </text>

              {/* Store Buffer 0 */}
              <rect
                className="litmus-pulse"
                x="12"
                y="90"
                width="244"
                height="34"
                rx="6"
                fill={showStep1 && sim.anomalyObserved ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                stroke={showStep1 && sim.anomalyObserved ? 'var(--warn-border)' : 'var(--border)'}
              />
              <text x="20" y="105" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
                STORE BUFFER (SB0)
              </text>
              <text x="20" y="118" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showStep1 ? sim.sb0 : 'empty'}
              </text>

              {/* Register r0 */}
              <rect
                className="litmus-pulse"
                x="12"
                y="132"
                width="244"
                height="34"
                rx="6"
                fill={showVerdict ? (sim.anomalyObserved ? 'var(--danger-soft)' : 'var(--ok-soft)') : 'var(--bg-subtle)'}
                stroke={showVerdict ? (sim.anomalyObserved ? 'var(--danger)' : 'var(--ok)') : 'var(--border)'}
              />
              <text x="20" y="147" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
                LOCAL REGISTER r0 · IQ0: {showStep1 ? sim.iq0 : 'empty'}
              </text>
              <text
                x="20"
                y="160"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={showVerdict ? (sim.anomalyObserved ? 'var(--danger)' : 'var(--ok)') : 'var(--text)'}
              >
                {showStep2 ? `r0 = ${sim.r0}` : 'r0 = ?'}
              </text>
            </g>

            {/* CENTER: COHERENT L1/RAM & INTERCONNECT */}
            <g transform="translate(320, 46)">
              <rect
                x="0"
                y="0"
                width="240"
                height="164"
                rx="10"
                fill="var(--bg-elevated)"
                stroke={showVerdict ? (sim.anomalyObserved ? 'var(--danger)' : 'var(--ok)') : 'var(--border-strong)'}
                strokeWidth="1.8"
              />
              <text x="120" y="21" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                Coherent Memory (MESI L1 / RAM)
              </text>
              <text x="120" y="36" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Single-address SWMR holds
              </text>

              <rect x="16" y="48" width="98" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
              <text x="65" y="66" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {litmus === 'mp' ? 'data' : 'x'}
              </text>
              <text x="65" y="83" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showVerdict ? sim.memX : '0'}
              </text>

              <rect x="126" y="48" width="98" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
              <text x="175" y="66" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {litmus === 'mp' ? 'flag' : 'y'}
              </text>
              <text x="175" y="83" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                {showVerdict ? sim.memY : '0'}
              </text>

              {/* Verdict pill */}
              <rect
                className="litmus-pulse"
                x="14"
                y="106"
                width="212"
                height="44"
                rx="7"
                fill={
                  showVerdict
                    ? sim.anomalyObserved
                      ? sim.compilerUbOnly
                        ? 'var(--warn-soft)'
                        : 'var(--danger-soft)'
                      : 'var(--ok-soft)'
                    : 'var(--bg-subtle)'
                }
                stroke={
                  showVerdict
                    ? sim.anomalyObserved
                      ? sim.compilerUbOnly
                        ? 'var(--warn)'
                        : 'var(--danger)'
                      : 'var(--ok)'
                    : 'var(--border)'
                }
              />
              <text
                x="120"
                y="124"
                textAnchor="middle"
                fontSize="9.8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={
                  showVerdict
                    ? sim.anomalyObserved
                      ? sim.compilerUbOnly
                        ? 'var(--warn)'
                        : 'var(--danger)'
                      : 'var(--ok)'
                    : 'var(--text-muted)'
                }
              >
                {showVerdict ? sim.verdictLabel : 'EXECUTION IN PROGRESS'}
              </text>
              <text x="120" y="140" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showVerdict
                  ? `Observed: r0=${sim.r0}, r1=${sim.r1}`
                  : `Step ${step + 1} of 4 · Order: ${ORDER_LABELS[order]}`}
              </text>
            </g>

            {/* Arrows */}
            <line
              x1="284"
              y1="128"
              x2="318"
              y2="128"
              stroke={sim.anomalyObserved && showVerdict ? 'var(--danger)' : 'var(--accent)'}
              strokeWidth="2"
              markerEnd={sim.anomalyObserved && showVerdict ? 'url(#lit-warn)' : 'url(#lit-arr)'}
            />
            <line
              x1="596"
              y1="128"
              x2="562"
              y2="128"
              stroke={sim.anomalyObserved && showVerdict ? 'var(--danger)' : 'var(--accent)'}
              strokeWidth="2"
              markerEnd={sim.anomalyObserved && showVerdict ? 'url(#lit-warn)' : 'url(#lit-arr)'}
            />

            {/* CORE 1 */}
            <g transform="translate(596, 40)">
              <rect
                x="0"
                y="0"
                width="268"
                height="176"
                rx="10"
                fill="var(--bg-elevated)"
                stroke={showStep1 ? 'var(--purple)' : 'var(--border-strong)'}
                strokeWidth="1.8"
              />
              <text x="14" y="20" fontSize="11.5" fontWeight="700" fill="var(--purple)">
                Core 1 (Thread 1)
              </text>
              <text x="254" y="20" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {arch === 'x86-tso' ? 'TSO' : 'ARMv8.3'}
              </text>

              <rect
                x="12"
                y="28"
                width="244"
                height="24"
                rx="5"
                fill={step === 1 ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
                stroke={step === 1 ? 'var(--purple-border)' : 'var(--border)'}
              />
              <text x="20" y="44" fontSize="10.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
                1. {t1Lines[0]}
              </text>

              <rect
                x="12"
                y="56"
                width="244"
                height="24"
                rx="5"
                fill={step === 2 ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
                stroke={step === 2 ? 'var(--purple-border)' : 'var(--border)'}
              />
              <text x="20" y="72" fontSize="10.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
                2. {t1Lines[1]}
              </text>

              <rect
                className="litmus-pulse"
                x="12"
                y="90"
                width="244"
                height="34"
                rx="6"
                fill={showStep1 && sim.anomalyObserved ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                stroke={showStep1 && sim.anomalyObserved ? 'var(--warn-border)' : 'var(--border)'}
              />
              <text x="20" y="105" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
                STORE BUFFER (SB1)
              </text>
              <text x="20" y="118" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showStep1 ? sim.sb1 : 'empty'}
              </text>

              <rect
                className="litmus-pulse"
                x="12"
                y="132"
                width="244"
                height="34"
                rx="6"
                fill={showVerdict ? (sim.anomalyObserved ? 'var(--danger-soft)' : 'var(--ok-soft)') : 'var(--bg-subtle)'}
                stroke={showVerdict ? (sim.anomalyObserved ? 'var(--danger)' : 'var(--ok)') : 'var(--border)'}
              />
              <text x="20" y="147" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
                LOCAL REGISTER r1 · IQ1: {showStep1 ? sim.iq1 : 'empty'}
              </text>
              <text
                x="20"
                y="160"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={showVerdict ? (sim.anomalyObserved ? 'var(--danger)' : 'var(--ok)') : 'var(--text)'}
              >
                {showStep2 ? `r1 = ${sim.r1}` : 'r1 = ?'}
              </text>
            </g>
          </svg>
        </div>

        {/* Step Explanation Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {showVerdict && sim.anomalyObserved ? (
              sim.compilerUbOnly ? (
                <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : showVerdict ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{sim.stepNotes[step]}</span>
          </div>
        </div>

        {/* Bottom 2-Column Assembly + Semantics Summary */}
        <div className="lab-grid-2">
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
              Emitted Assembly ({arch === 'x86-tso' ? 'x86-64 TSO' : 'ARMv8.3-A'})
            </div>
            <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
              <pre className="mono" style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', minWidth: 0 }}>
                {`// Core 0\n${sim.asm0}`}
              </pre>
              <pre className="mono" style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', minWidth: 0 }}>
                {`// Core 1\n${sim.asm1}`}
              </pre>
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.65rem 0.85rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
              C++20 Contract &amp; Hardware Rule
            </div>
            <div className="kv-list" style={{ gap: '0.28rem', fontSize: '0.8rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>SC outcome status</span>
                <strong className="mono" style={{ color: sim.anomalyObserved ? 'var(--danger)' : 'var(--ok)' }}>
                  {sim.anomalyObserved ? 'Non-SC Allowed' : 'SC Guaranteed'}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Hardware barrier</span>
                <strong className="mono">
                  {arch === 'x86-tso'
                    ? order === 'seq_cst'
                      ? 'XCHG / MFENCE (drain SB)'
                      : 'None (plain MOV)'
                    : order === 'seq_cst'
                      ? 'STLR + LDAR (RCsc)'
                      : order === 'acq_rel'
                        ? 'STLR + LDAPR (RCpc)'
                        : 'None (STR / LDR)'}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Minimal C++20 fix</span>
                <strong className="mono">
                  {litmus === 'sb' ? 'memory_order_seq_cst' : 'release / acquire'}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
