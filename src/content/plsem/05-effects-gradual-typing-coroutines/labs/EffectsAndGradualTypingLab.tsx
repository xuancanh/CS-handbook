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

type PresetId =
  | 'koka-effect-resume'
  | 'gradual-sound-blame'
  | 'gradual-erasure-unsound'
  | 'rust-stackless-fsm';

type PredictionChoice =
  | 'effect-resume'
  | 'gradual-blame'
  | 'gradual-unsound'
  | 'stackless-poll';

type Tone = 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'teal' | 'muted';

interface TraceRow {
  id: string;
  label: string;
  detail: string;
  badge: string;
  tone: Tone;
}

interface RuntimeNode {
  id: string;
  title: string;
  detail1: string;
  detail2: string;
  badge: string;
  tone: Tone;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modelTag: string;
  codeSnippet: string;
  predictionQuestion: string;
  truth: PredictionChoice;
  leftTitle: string;
  leftSubtitle: string;
  rightTitle: string;
  rightSubtitle: string;
  stepSummaries: [string, string, string, string];
  verdictNote: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'koka-effect-resume': {
    id: 'koka-effect-resume',
    shortLabel: '1. Effect Handler Resume',
    title: 'Algebraic Effect Handler: Capture & 1-Shot Resume Stack',
    modelTag: 'Koka / OCaml 5 · Delimited Continuation',
    codeSnippet: `effect Ask { ctl ask(key: string): int }
fun compute() { return ask("port") + 80 }
handle(compute) {
  ctl ask(k) -> resume(8000) // Resumes compute at '+ 80'!
}`,
    predictionQuestion:
      'When compute() performs ask("port") inside handle, what happens to its stack frame and how does + 80 run?',
    truth: 'effect-resume',
    leftTitle: 'Execution & Control Flow',
    leftSubtitle: 'Perform, suspend, and resume beats',
    rightTitle: 'Delimited Continuation & Handler Stack',
    rightSubtitle: 'Captured fiber / evidence frame state',
    stepSummaries: [
      'Inspect the program: compute() calls ask("port") + 80 without any async/Reader monad coloring. Predict how handle executes ask.',
      'Step 1 (Perform): ask("port") yields up to the nearest Ask handler delimiter, capturing the partial frame [? + 80] as continuation k.',
      'Step 2 (Handler & Resume): Handler clause runs resume(8000). In OCaml 5 it switches back to the 1-shot fiber; in Koka it invokes evidence k(8000).',
      'Verified: compute() resumes directly after ask("port") with 8000, evaluates 8000 + 80 = 8080, and exits the handler cleanly.',
    ],
    verdictNote:
      'Algebraic effect handlers separate effect syntax (ask) from interpretation (handle) and resume at the exact yield point via delimited continuations.',
  },
  'gradual-sound-blame': {
    id: 'gradual-sound-blame',
    shortLabel: '2. Sound Gradual Blame',
    title: 'Sound Gradual Typing: Higher-Order Proxy & Blame Assignment',
    modelTag: 'Typed Racket / Contracts · Sound Boundary',
    codeSnippet: `// Typed consumer expects (Int -> Int)
def apply_inc(f: Dyn -> Int, x: Int) -> Int: return f(x) + 1
// Untyped provider passes: f = lambda n: "oops"
apply_inc(f, 41)`,
    predictionQuestion:
      'In Sound Gradual Typing with higher-order casts, when does lambda n: "oops" fail and which side is blamed?',
    truth: 'gradual-blame',
    leftTitle: 'Boundary Crossing Trace',
    leftSubtitle: 'Static typed module ↔ untyped provider',
    rightTitle: 'Runtime Cast Wrapper & Blame Polarity',
    rightSubtitle: 'Guard ⟨Int←Dyn⟩ with positive/negative labels',
    stepSummaries: [
      'Inspect the gradual boundary: typed apply_inc receives untyped closure f. Predict when the mismatch is caught and who gets blamed.',
      'Step 1 (Proxy Wrap): Crossing from Dyn to (Int -> Int) wraps f in a higher-order guard with positive blame l+ on the untyped provider.',
      'Step 2 (Call & Return Cast): apply_inc calls f(41); the body runs and returns "oops". Before + 1 executes, range guard ⟨Int ⇐ Dyn⟩ checks "oops".',
      'Blame Raised (l+): The range cast traps "oops" ≠ Int at the boundary and blames the untyped provider—preserving Soundness at wrapper tax cost!',
    ],
    verdictNote:
      'Sound Gradual Typing wraps higher-order values at boundaries so static invariants hold, attributing failures via positive (provider) vs. negative (consumer) blame.',
  },
  'gradual-erasure-unsound': {
    id: 'gradual-erasure-unsound',
    shortLabel: '3. Unsound Erasure (TS)',
    title: 'Structural Type Erasure: TypeScript `any` Escape Hatch',
    modelTag: 'TypeScript / Python · Zero Wrapper Tax',
    codeSnippet: `// Unsound compatibility boundary via \`any\`
function parseCount(raw: any): number { return raw; }
const n: number = parseCount("42px");
const total = n + 10; // Emitted JS has zero runtime checks!`,
    predictionQuestion:
      'Because TypeScript erases type annotations (including `any` boundaries) during compilation, what happens at runtime?',
    truth: 'gradual-unsound',
    leftTitle: 'Compile-Time Check vs. Runtime JS',
    leftSubtitle: 'Static type consistency vs. erased execution',
    rightTitle: 'Type Environment & Heap Value',
    rightSubtitle: 'Static assumption vs. actual JS value',
    stepSummaries: [
      'Inspect parseCount(raw: any): number. The caller passes string "42px" and assigns the return to n: number. Predict runtime behavior.',
      'Step 1 (Type Check): Consistency accepts `any ~ number` in both directions. TypeScript emits zero cast wrappers—erasing `: number` and `: any`.',
      'Step 2 (Runtime Call): Plain JavaScript runs `return raw;` verbatim, binding string "42px" into variable n without raising any error.',
      'Unsound Silent Misbehavior: `n + 10` evaluates to "42px10"! Erasure gives zero runtime wrapper tax (Takikawa cliff avoided), sacrificing soundness.',
    ],
    verdictNote:
      'Industrial erased systems (TypeScript, Python mypy/pyright) trade runtime soundness at `any` boundaries for zero wrapper overhead and predictable speed.',
  },
  'rust-stackless-fsm': {
    id: 'rust-stackless-fsm',
    shortLabel: '4. Stackless Async FSM',
    title: 'Stackless Coroutine: Rust `async fn` Finite-State Machine (FSM)',
    modelTag: 'Rust Future::poll · Zero-Stack Suspend',
    codeSnippet: `async fn fetch_sum(sock: &Socket) -> i32 {
  let a = sock.read().await; // Yield point 0
  a + 10
} // Desugars to enum FetchSumFsm { Start, WaitRead, Done }`,
    predictionQuestion:
      'When sock.read().await returns Poll::Pending, where do live local variables sit while the OS thread runs other tasks?',
    truth: 'stackless-poll',
    leftTitle: 'Executor Poll Transitions',
    leftSubtitle: 'Future::poll(&mut Pin, &mut Context)',
    rightTitle: 'Inline State Machine Memory Layout',
    rightSubtitle: 'Compact enum (~56 B) vs. 2 KiB+ call stack',
    stepSummaries: [
      'Inspect async fn fetch_sum. Predict how Rust suspends across .await without allocating a separate per-task call stack.',
      'Step 1 (Poll 1 -> Pending): Start enters WaitRead, constructs child future sock.read() inline inside the enum, and receives Poll::Pending.',
      'Step 2 (Suspend): Discriminant stores state = 1 (WaitRead), registers Waker, and returns on the shared OS thread stack—zero stack copy!',
      'Step 3 (Poll 2 -> Ready): Waker re-schedules task; match jumps straight to WaitRead, reads a = 32, returns Poll::Ready(42), enters Done.',
    ],
    verdictNote:
      'Stackless coroutines lower yield points into a flat Finite-State Machine (FSM) enum, shrinking idle task RAM to tens of bytes with zero FFI stack switch.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Cross Boundary / Yield',
  '3. Runtime Mechanism',
  '4. Outcome & Verdict',
] as const;

const CHOICE_LABELS: Record<PredictionChoice, string> = {
  'effect-resume': 'Captures k; resume(8000) yields 8080',
  'gradual-blame': 'Range Cast Traps & Blames Provider',
  'gradual-unsound': 'Erased Types: Runs & Produces "42px10"',
  'stackless-poll': 'Saved in Compact Enum FSM; Returns Pending',
};

function getScene(presetId: PresetId, step: number): {
  rows: TraceRow[];
  nodes: RuntimeNode[];
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
} {
  if (presetId === 'koka-effect-resume') {
    const rows: TraceRow[] = [
      {
        id: 'r0',
        label: '1. handle(compute)',
        detail: 'Installs Ask handler delimiter',
        badge: step >= 0 ? 'INSTALLED' : 'IDLE',
        tone: 'accent',
      },
      {
        id: 'r1',
        label: '2. perform ask("port")',
        detail: 'Suspends compute() at + 80',
        badge: step >= 1 ? 'CAPTURED k' : 'PENDING',
        tone: step >= 1 ? 'purple' : 'muted',
      },
      {
        id: 'r2',
        label: '3. ctl ask -> resume(8000)',
        detail: '1-shot continuation invoked',
        badge: step >= 2 ? 'RESUMED' : 'PENDING',
        tone: step >= 2 ? 'teal' : 'muted',
      },
      {
        id: 'r3',
        label: '4. 8000 + 80 -> 8080',
        detail: 'Returns across handle boundary',
        badge: step >= 3 ? 'READY 8080' : 'PENDING',
        tone: step >= 3 ? 'ok' : 'muted',
      },
    ];
    const nodes: RuntimeNode[] =
      step === 0
        ? [
            {
              id: 'n0',
              title: 'Active Fiber Stack',
              detail1: 'Frame 1: handle(Ask -> resume(8000))',
              detail2: 'Frame 2: compute() -> ? + 80',
              badge: 'ACTIVE',
              tone: 'accent',
            },
          ]
        : step === 1
        ? [
            {
              id: 'n0',
              title: 'Handler Frame: Ask',
              detail1: 'Receives op = ask("port")',
              detail2: 'Binds 1-shot continuation k',
              badge: 'HANDLING',
              tone: 'warn',
            },
            {
              id: 'n1',
              title: 'Captured Continuation k',
              detail1: 'Slice: [compute: □ + 80]',
              detail2: 'Linear 1-shot (zero stack copy!)',
              badge: 'SUSPENDED',
              tone: 'purple',
            },
          ]
        : step === 2
        ? [
            {
              id: 'n0',
              title: 'resume(8000) Dispatched',
              detail1: 'Re-attaches fiber / invokes k(8000)',
              detail2: 'Hole □ filled with value 8000',
              badge: 'RESUMING',
              tone: 'teal',
            },
            {
              id: 'n1',
              title: 'Continuation k Consumed',
              detail1: '1-shot token spent (cannot replay)',
              detail2: 'Tail-resumptive -> direct call in Koka',
              badge: 'SPENT',
              tone: 'ok',
            },
          ]
        : [
            {
              id: 'n0',
              title: 'compute() Completed',
              detail1: 'Evaluated 8000 + 80 = 8080',
              detail2: 'Handler pops & returns 8080',
              badge: '8080 OK',
              tone: 'ok',
            },
          ];
    return { rows, nodes, bannerTone: step === 3 ? 'lab-banner--ok' : '' };
  }

  if (presetId === 'gradual-sound-blame') {
    const rows: TraceRow[] = [
      {
        id: 'r0',
        label: '1. Untyped f = λn."oops"',
        detail: 'Dynamic closure crosses to typed fn',
        badge: step >= 0 ? 'UNTYPED' : 'IDLE',
        tone: 'warn',
      },
      {
        id: 'r1',
        label: '2. Wrap f in Guard Proxy',
        detail: '⟨Int→Int ⇐ Dyn⟩ˡ⁺(f) allocated',
        badge: step >= 1 ? 'WRAPPED' : 'PENDING',
        tone: step >= 1 ? 'purple' : 'muted',
      },
      {
        id: 'r2',
        label: '3. f(41) returns "oops"',
        detail: 'Range check ⟨Int ⇐ Dyn⟩ runs',
        badge: step >= 2 ? 'MISMATCH!' : 'PENDING',
        tone: step >= 2 ? 'danger' : 'muted',
      },
      {
        id: 'r3',
        label: '4. Blame Error @ l+',
        detail: 'Prevents "oops" + 1 type confusion',
        badge: step >= 3 ? 'BLAME l+' : 'PENDING',
        tone: step >= 3 ? 'danger' : 'muted',
      },
    ];
    const nodes: RuntimeNode[] =
      step === 0
        ? [
            {
              id: 'n0',
              title: 'Module Boundary (Typed ↔ Dyn)',
              detail1: 'Consumer: apply_inc(f: Dyn→Int, x: Int)',
              detail2: 'Provider: untyped f returning String',
              badge: 'BOUNDARY',
              tone: 'accent',
            },
          ]
        : step === 1
        ? [
            {
              id: 'n0',
              title: 'Higher-Order Wrapper Proxy',
              detail1: 'Domain guard: ⟨Dyn ⇐ Int⟩ˡ⁻ (consumer)',
              detail2: 'Range guard: ⟨Int ⇐ Dyn⟩ˡ⁺ (provider)',
              badge: 'WRAPPER TAX',
              tone: 'purple',
            },
            {
              id: 'n1',
              title: 'Takikawa Cliff Mechanism',
              detail1: 'Repeated crossings stack O(k) proxies',
              detail2: 'Explains 10x-100x slowdown in 50/50 code',
              badge: 'INDRECTION',
              tone: 'warn',
            },
          ]
        : step === 2
        ? [
            {
              id: 'n0',
              title: 'Range Guard Check Failed',
              detail1: 'Expected runtime tag: Int',
              detail2: 'Observed return value: "oops" (Str)',
              badge: 'TRAP',
              tone: 'danger',
            },
          ]
        : [
            {
              id: 'n0',
              title: 'Soundness Preserved via Blame l+',
              detail1: 'Blames untyped provider (positive l+)',
              detail2: 'Typed apply_inc never sees invalid Int',
              badge: 'SOUND ✓',
              tone: 'ok',
            },
          ];
    return { rows, nodes, bannerTone: step === 3 ? 'lab-banner--warn' : '' };
  }

  if (presetId === 'gradual-erasure-unsound') {
    const rows: TraceRow[] = [
      {
        id: 'r0',
        label: '1. parseCount("42px")',
        detail: 'Parameter raw typed as `any`',
        badge: step >= 0 ? 'ANY TYPE' : 'IDLE',
        tone: 'accent',
      },
      {
        id: 'r1',
        label: '2. tsc Type-Check & Erase',
        detail: 'any ~ number accepted; 0 wrappers',
        badge: step >= 1 ? 'ERASED' : 'PENDING',
        tone: step >= 1 ? 'warn' : 'muted',
      },
      {
        id: 'r2',
        label: '3. n = "42px" at Runtime',
        detail: 'Static type claims n: number',
        badge: step >= 2 ? 'DESYNC!' : 'PENDING',
        tone: step >= 2 ? 'danger' : 'muted',
      },
      {
        id: 'r3',
        label: '4. n + 10 => "42px10"',
        detail: 'Silent JS string concatenation!',
        badge: step >= 3 ? 'UNSOUND' : 'PENDING',
        tone: step >= 3 ? 'danger' : 'muted',
      },
    ];
    const nodes: RuntimeNode[] =
      step === 0
        ? [
            {
              id: 'n0',
              title: 'TypeScript Type Checker',
              detail1: '`any` is consistent with every type (~)',
              detail2: 'Use `unknown` to force narrowing checks',
              badge: 'CHECKER',
              tone: 'accent',
            },
          ]
        : step === 1
        ? [
            {
              id: 'n0',
              title: 'Emitted JavaScript (Zero Wrappers)',
              detail1: 'function parseCount(raw) { return raw; }',
              detail2: '0 bytes overhead, 0 boundary casts',
              badge: '0% TAX',
              tone: 'ok',
            },
          ]
        : step === 2
        ? [
            {
              id: 'n0',
              title: 'Static vs. Dynamic Invariant Drift',
              detail1: 'Static Type Map:  n : number',
              detail2: 'Actual JS Heap:   n = "42px" (string!)',
              badge: 'DRIFT',
              tone: 'danger',
            },
          ]
        : [
            {
              id: 'n0',
              title: 'Unsound Execution Result',
              detail1: '"42px" + 10 evaluates to "42px10"',
              detail2: 'Fix: validate at I/O edge (zod / unknown)',
              badge: 'BUG LEAKED',
              tone: 'danger',
            },
          ];
    return { rows, nodes, bannerTone: step === 3 ? 'lab-banner--danger' : '' };
  }

  // rust-stackless-fsm
  const rows: TraceRow[] = [
    {
      id: 'r0',
      label: '1. fetch_sum(&sock)',
      detail: 'Allocates FetchSumFsm::Start (~56 B)',
      badge: step >= 0 ? 'STATE 0' : 'IDLE',
      tone: 'accent',
    },
    {
      id: 'r1',
      label: '2. poll() -> sock.read()',
      detail: 'Stores child ReadFuture inside enum',
      badge: step >= 1 ? 'POLLING' : 'PENDING',
      tone: step >= 1 ? 'purple' : 'muted',
    },
    {
      id: 'r2',
      label: '3. Returns Poll::Pending',
      detail: 'State=1 saved inline; OS stack freed',
      badge: step >= 2 ? 'YIELDED' : 'PENDING',
      tone: step >= 2 ? 'warn' : 'muted',
    },
    {
      id: 'r3',
      label: '4. Wake -> poll() -> 42',
      detail: 'Resumes WaitRead; returns Ready(42)',
      badge: step >= 3 ? 'DONE (42)' : 'PENDING',
      tone: step >= 3 ? 'ok' : 'muted',
    },
  ];
  const nodes: RuntimeNode[] =
    step === 0
      ? [
          {
            id: 'n0',
            title: 'enum FetchSumFsm (Cold Struct)',
            detail1: 'tag = Start(0) | sock: &Socket',
            detail2: 'Size ~56 B (vs 2048 B Go stack)',
            badge: 'UNPOLLED',
            tone: 'accent',
          },
        ]
      : step === 1
      ? [
          {
            id: 'n0',
            title: 'Active Variant: WaitRead(1)',
            detail1: 'Pinned via Pin<&mut FetchSumFsm>',
            detail2: 'Inline field: fut = ReadFuture(&sock)',
            badge: 'PINNED',
            tone: 'purple',
          },
          {
            id: 'n1',
            title: 'Shared Worker OS Stack',
            detail1: 'Runs poll() like normal function call',
            detail2: 'Zero FFI stack-switch overhead',
            badge: 'OS STACK',
            tone: 'teal',
          },
        ]
      : step === 2
      ? [
          {
            id: 'n0',
            title: 'Suspended State: WaitRead(1)',
            detail1: 'Waker registered with epoll / io_uring',
            detail2: 'OS stack popped; only 56 B stays in RAM',
            badge: 'PENDING',
            tone: 'warn',
          },
        ]
      : [
          {
            id: 'n0',
            title: 'Terminal Variant: Done(2)',
            detail1: 'a = 32 extracted -> 32 + 10 = 42',
            detail2: 'Returns Poll::Ready(42); re-poll panics',
            badge: 'READY 42',
            tone: 'ok',
          },
        ];
  return { rows, nodes, bannerTone: step === 3 ? 'lab-banner--ok' : '' };
}

export function EffectsAndGradualTypingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('koka-effect-resume');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const scene = getScene(presetId, step);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.eff-lab-anim',
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const toneStyle = (tone: Tone) => {
    if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    if (tone === 'purple') return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
    if (tone === 'teal') return { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' };
    if (tone === 'muted') {
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-muted)' };
    }
    return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
  };

  return (
    <CustomLab
      title="Interactive Lab: Effect Resume Stacks, Gradual Casts & Stackless Async FSM"
      badge="Step-0 POE · Runtime & Type Boundary Tracer"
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
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Predict–Observe–Explain (POE) across Algebraic Effect Handler delimited continuations, Gradual Typing
          Dynamic (<code>Dyn</code> / <code>any</code>) boundaries, and Stackless Finite-State Machine (FSM) coroutines.
        </div>

        {/* Preset Selector */}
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

        {/* Step Pills */}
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

        {/* Prediction Question Stem DIRECTLY ABOVE Predict: buttons */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.45rem' }}>
            <strong>Predict before stepping:</strong> {preset.predictionQuestion}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(
              ['effect-resume', 'gradual-blame', 'gradual-unsound', 'stackless-poll'] as PredictionChoice[]
            ).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {CHOICE_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Code + Runtime State SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
              flexWrap: 'wrap',
              gap: '0.35rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
              {preset.modelTag}
            </span>
          </div>

          <pre
            className="mono"
            style={{
              margin: '0 0 0.55rem',
              padding: '0.5rem 0.7rem',
              background: 'var(--bg-code)',
              borderRadius: 6,
              border: '1px solid var(--border)',
              fontSize: '0.76rem',
              lineHeight: 1.5,
              overflowX: 'auto',
              color: 'var(--text)',
            }}
          >
            <code>{preset.codeSnippet}</code>
          </pre>

          <svg
            viewBox="0 0 780 278"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
            role="img"
            aria-label={`Runtime execution and memory layout diagram for ${preset.title}`}
          >
            <defs>
              <marker id="eff-lab-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Left Panel */}
            <rect
              x="10"
              y="10"
              width="365"
              height="258"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="24" y="31" fontSize="11.2" fontWeight="700" fill="var(--text)">
              {preset.leftTitle}
            </text>
            <text x="24" y="47" fontSize="9.2" fill="var(--text-muted)">
              {preset.leftSubtitle}
            </text>

            {scene.rows.map((row, idx) => {
              const y = 60 + idx * 50;
              const st = toneStyle(row.tone);
              return (
                <g key={row.id} className="eff-lab-anim">
                  <rect x="22" y={y} width="341" height="42" rx="6" fill={st.fill} stroke={st.stroke} strokeWidth="1.2" />
                  <text x="32" y={y + 17} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {row.label}
                  </text>
                  <text x="32" y={y + 33} fontSize="8.8" fill="var(--text-secondary)">
                    {row.detail}
                  </text>
                  <rect
                    x="268"
                    y={y + 10}
                    width="86"
                    height="22"
                    rx="4"
                    fill="var(--bg-elevated)"
                    stroke={st.stroke}
                    strokeWidth="1"
                  />
                  <text
                    x="311"
                    y={y + 24}
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={st.text}
                  >
                    {row.badge}
                  </text>
                </g>
              );
            })}

            {/* Connector Arrow */}
            <line
              x1="378"
              y1="139"
              x2="401"
              y2="139"
              stroke="var(--accent)"
              strokeWidth="1.8"
              markerEnd="url(#eff-lab-arr)"
            />

            {/* Right Panel */}
            <rect
              x="405"
              y="10"
              width="365"
              height="258"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--accent)"
              strokeWidth="1.5"
            />
            <text x="419" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
              {preset.rightTitle}
            </text>
            <text x="419" y="47" fontSize="9.2" fill="var(--text-muted)">
              {preset.rightSubtitle}
            </text>

            {scene.nodes.map((node, idx) => {
              const y = 60 + idx * 66;
              const st = toneStyle(node.tone);
              return (
                <g key={node.id} className="eff-lab-anim">
                  <rect x="417" y={y} width="341" height="58" rx="6" fill={st.fill} stroke={st.stroke} strokeWidth="1.3" />
                  <text x="427" y={y + 19} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={st.text}>
                    {node.title}
                  </text>
                  <rect
                    x="660"
                    y={y + 8}
                    width="88"
                    height="20"
                    rx="4"
                    fill="var(--bg-elevated)"
                    stroke={st.stroke}
                    strokeWidth="1"
                  />
                  <text
                    x="704"
                    y={y + 21}
                    textAnchor="middle"
                    fontSize="8.1"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={st.text}
                  >
                    {node.badge}
                  </text>
                  <text x="427" y={y + 36} fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
                    {node.detail1}
                  </text>
                  <text x="427" y={y + 50} fontSize="8.6" fill="var(--text-secondary)">
                    {node.detail2}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Explanation + POE Prediction Feedback */}
        <div className={`lab-banner ${scene.bannerTone}`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
            <div style={{ fontSize: '0.84rem', color: 'var(--text)' }}>
              <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
            </div>
            {showVerdict && (
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                <strong>Invariant:</strong> {preset.verdictNote}
              </div>
            )}
            {showVerdict && prediction !== null && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {predictionMatched ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
                <span>
                  {predictionMatched
                    ? `Your prediction ("${CHOICE_LABELS[prediction]}") matches the trace!`
                    : `You predicted "${CHOICE_LABELS[prediction]}", whereas this mechanism yields "${CHOICE_LABELS[preset.truth]}".`}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
