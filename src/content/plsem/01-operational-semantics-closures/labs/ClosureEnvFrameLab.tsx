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

type PresetId = 'heap-escape' | 'lua-upvalue' | 'flat-vs-linked' | 'tail-vs-nontail';
type PredictionChoice = 'heap-box' | 'stack-safe' | 'space-leak' | 'o1-reuse';

interface StackSlot {
  id: string;
  frame: string;
  name: string;
  val: string;
  status: 'active' | 'escaped' | 'freed' | 'reused';
}

interface HeapNode {
  id: string;
  title: string;
  fields: string[];
  bytes: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
}

interface PointerEdge {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  label: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
  dashed?: boolean;
}

interface FramePreset {
  id: string;
  shortLabel: string;
  title: string;
  runtimeTag: string;
  codeSnippet: string;
  predictionQuestion: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictNote: string;
}

const PRESETS: Record<PresetId, FramePreset> = {
  'heap-escape': {
    id: 'heap-escape',
    shortLabel: '1. Upward Funarg (Go/Python)',
    title: 'Upward Funarg: Captured Variable Escapes Returning Stack Frame',
    runtimeTag: 'Lexical Closure · Escape Analysis',
    codeSnippet: `func makeCounter(start int) func() int {
  n := start              // captured & mutated
  return func() int { n++; return n }
}`,
    predictionQuestion:
      'makeCounter returns the inner closure, which reads and mutates n after makeCounter’s stack frame pops. Where must n live at runtime?',
    truth: 'heap-box',
    stepSummaries: [
      'Inspect makeCounter(10): the inner closure captures n and mutates it on every later call. Predict where n must be allocated before stepping.',
      'Call makeCounter(10): if n lived purely inside the stack frame, returning the closure would leave a dangling pointer once SP (Stack Pointer) pops.',
      'Return to caller: escape analysis (Go) or cell-boxing (Python/Scheme) allocates n on the heap and stores its pointer inside the closure struct.',
      'Verified: the closure struct holds { code_ptr, &cell_n } on the heap; subsequent inc() calls safely read and mutate n = 11, 12 without use-after-return.',
    ],
    verdictNote: 'Upward funarg + mutation forces heap allocation of a shared mutable cell (or Rust Arc<Mutex<T>> / RefCell).',
  },
  'lua-upvalue': {
    id: 'lua-upvalue',
    shortLabel: '2. Lua Open → Closed Upvalue',
    title: 'Lua 5.0+ Upvalues: Zero-Heap While Open, Migrated When Scope Exits',
    runtimeTag: 'Lua VM · OpenUpVal List',
    codeSnippet: `local function makeAdder(k)
  local x = k + 1         -- VM stack slot R[1]
  return function(y) return x + y end
end`,
    predictionQuestion:
      'While makeAdder is still running, x sits in VM stack register R[1]. What happens when makeAdder returns and leaves scope?',
    truth: 'heap-box',
    stepSummaries: [
      'Inspect Lua 5.0+ bytecode setup: local x starts in register R[1] on the Lua stack while the inner closure references it via an UpVal descriptor.',
      'While makeAdder is active (Open Upvalue): UpVal.v points directly into stack slot R[1] — zero extra heap copy needed while both share the stack.',
      'Scope exit (luaF_close): before R[1] is popped, the VM copies R[1]’s value into UpVal.u.value and redirects UpVal.v = &UpVal.u.value (Closed Upvalue).',
      'Verified: fast stack-register access during the function’s lifetime, followed by safe O(1) migration into the UpVal object when the stack frame closes.',
    ],
    verdictNote: 'Lua avoids boxing non-escaping locals and lazily closes open upvalues at scope exit via luaF_close.',
  },
  'flat-vs-linked': {
    id: 'flat-vs-linked',
    shortLabel: '3. Linked Env Leak vs. Flat Closure',
    title: 'Linked Environment Chain Space Leak vs. Flat Closure Free-Variable Capture',
    runtimeTag: 'GC Space Safety · Shao & Appel 1994',
    codeSnippet: `function mkReader() {
  const bigBuf = alloc(64_000_000); // 64 MB dead!
  const tag = bigBuf.length;        // only tag used
  return () => tag;
}`,
    predictionQuestion:
      'The returned closure only references tag (8 bytes), never bigBuf (64 MB). What happens under a naive Linked Environment Frame representation?',
    truth: 'space-leak',
    stepSummaries: [
      'Inspect mkReader(): bigBuf occupies 64 MB in the outer activation frame, but the returned lambda only references the 8-byte integer tag.',
      'Linked Frame layout: the closure stores { code_ptr, env_ptr → Frame(mkReader) }. Even though bigBuf is dead, the frame pointer keeps bigBuf reachable.',
      'Flat Closure layout (Comparison): compiler computes FV(λ) = {tag} and copies ONLY tag into { code_ptr, tag = 64000000 }, dropping the frame link.',
      'Space Leak Confirmed: naive linked frames retain 64 MB until the closure dies; flat closures (or compiler-pruned frames) keep only 16 bytes reachable.',
    ],
    verdictNote: 'Safe-for-space compilation requires flat closures (or liveness-pruned linked frames) so dead outer bindings are garbage-collected.',
  },
  'tail-vs-nontail': {
    id: 'tail-vs-nontail',
    shortLabel: '4. Proper Tail Call vs. Non-Tail',
    title: 'Proper Tail Calls (PTC): Frame Reuse O(1) vs. Pending Continuation O(N)',
    runtimeTag: 'Clinger 1998 · Tail Recursion',
    codeSnippet: `// Non-tail: sum(n) = n + sum(n - 1)   [pending +]
// Tail:     sumT(n, acc) = sumT(n - 1, acc + n)`,
    predictionQuestion:
      'When sumT(n, acc) executes sumT(n - 1, acc + n) as its very last action, how much stack space does N = 10,000 require under Proper Tail Calls?',
    truth: 'o1-reuse',
    stepSummaries: [
      'Inspect both functions at n = 3: sum(3) still must add 3 AFTER sum(2) returns, whereas sumT(3, 0) has zero work left after calling sumT(2, 3).',
      'Non-tail call sum(3): pushes a new continuation frame [3 + []] onto the call stack, growing depth linearly O(N) until hitting the base case.',
      'Proper Tail Call sumT(3, 0): overwrites the current stack frame’s parameters (n=2, acc=3) and executes a direct jump (jmp), keeping stack depth at 1!',
      'Verified: tail calls are semantically equivalent to passing the caller’s continuation κ directly without wrapping it — yielding O(1) stack space.',
    ],
    verdictNote: 'Proper Tail Calls (PTC) prevent O(N) stack overflow in CPS (Continuation-Passing Style) and state-machine loops.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Allocate / Call',
  '3. Return / Transition',
  '4. Memory Verdict',
] as const;

const CHOICE_LABELS: Record<PredictionChoice, string> = {
  'heap-box': 'Heap Cell / Closed UpVal',
  'stack-safe': 'Raw Stack Pointer Only',
  'space-leak': '64 MB Frame Space Leak',
  'o1-reuse': 'O(1) Stack Frame Reuse',
};

function getSceneData(presetId: PresetId, step: number): {
  stackSlots: StackSlot[];
  heapNodes: HeapNode[];
  edges: PointerEdge[];
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
} {
  if (presetId === 'heap-escape') {
    if (step === 0) {
      return {
        stackSlots: [
          { id: 's0', frame: 'caller', name: 'inc = ?', val: 'pending', status: 'active' },
          { id: 's1', frame: 'makeCounter', name: 'n (param)', val: '10', status: 'active' },
        ],
        heapNodes: [
          {
            id: 'h0',
            title: 'Closure Layout (Pending)',
            fields: ['code_ptr → λ_inc', 'env → ??? (stack or heap?)'],
            bytes: '16 B',
            tone: 'accent',
          },
        ],
        edges: [],
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        stackSlots: [
          { id: 's0', frame: 'caller', name: 'inc', val: '→ Closure#1', status: 'active' },
          { id: 's1', frame: 'makeCounter', name: 'n (boxed ptr)', val: '→ Heap Cell', status: 'escaped' },
        ],
        heapNodes: [
          {
            id: 'h0',
            title: 'Closure#1 (Heap)',
            fields: ['code_ptr: &fn_inc', 'env_ptr: → Cell_n'],
            bytes: '16 B',
            tone: 'accent',
          },
          {
            id: 'h1',
            title: 'Cell_n (Escaped Box)',
            fields: ['value: 10 (mutable)'],
            bytes: '8 B',
            tone: 'warn',
          },
        ],
        edges: [
          { fromX: 312, fromY: 133, toX: 424, toY: 188, label: 'escapes', tone: 'warn', dashed: true },
          { fromX: 540, fromY: 118, toX: 540, toY: 152, label: 'env_ptr', tone: 'accent' },
        ],
        bannerTone: '',
      };
    }
    return {
      stackSlots: [
        { id: 's0', frame: 'caller', name: 'inc', val: '→ Closure#1', status: 'active' },
        { id: 's1', frame: 'makeCounter [POPPED]', name: 'n (old slot)', val: 'reclaimed', status: 'freed' },
      ],
      heapNodes: [
        {
          id: 'h0',
          title: 'Closure#1 (Heap)',
          fields: ['code_ptr: &fn_inc', 'env_ptr: → Cell_n'],
          bytes: '16 B',
          tone: 'ok',
        },
        {
          id: 'h1',
          title: 'Cell_n (Alive on Heap)',
          fields: [step === 2 ? 'value: 10 (safe after pop!)' : 'value: 10 → 11 → 12'],
          bytes: '8 B',
          tone: 'ok',
        },
      ],
      edges: [
        { fromX: 312, fromY: 73, toX: 424, toY: 82, label: 'inc', tone: 'ok' },
        { fromX: 540, fromY: 118, toX: 540, toY: 152, label: 'env_ptr', tone: 'ok' },
      ],
      bannerTone: step === 3 ? 'lab-banner--ok' : '',
    };
  }

  if (presetId === 'lua-upvalue') {
    if (step === 0) {
      return {
        stackSlots: [
          { id: 's0', frame: 'caller', name: 'R[0] add5', val: 'pending', status: 'active' },
          { id: 's1', frame: 'makeAdder', name: 'R[1] local x', val: '6 (k=5)', status: 'active' },
        ],
        heapNodes: [
          {
            id: 'h0',
            title: 'Lua Closure (LClosure)',
            fields: ['p: Proto(adder)', 'upvals[0]: → UpVal#0'],
            bytes: '24 B',
            tone: 'accent',
          },
        ],
        edges: [],
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        stackSlots: [
          { id: 's0', frame: 'caller', name: 'R[0] add5', val: '→ LClosure', status: 'active' },
          { id: 's1', frame: 'makeAdder (OPEN)', name: 'R[1] local x', val: '6 (on stack)', status: 'active' },
        ],
        heapNodes: [
          {
            id: 'h0',
            title: 'LClosure (Heap)',
            fields: ['p: Proto(adder)', 'upvals[0]: → UpVal#0'],
            bytes: '24 B',
            tone: 'accent',
          },
          {
            id: 'h1',
            title: 'UpVal#0 (OPEN state)',
            fields: ['v: &Stack[R[1]]', 'u.value: (unused yet)'],
            bytes: '24 B',
            tone: 'warn',
          },
        ],
        edges: [
          { fromX: 424, fromY: 188, toX: 312, toY: 133, label: 'v = &R[1]', tone: 'warn' },
          { fromX: 540, fromY: 118, toX: 540, toY: 152, label: 'upvals[0]', tone: 'accent' },
        ],
        bannerTone: '',
      };
    }
    return {
      stackSlots: [
        { id: 's0', frame: 'caller', name: 'R[0] add5', val: '→ LClosure', status: 'active' },
        { id: 's1', frame: 'makeAdder [CLOSED]', name: 'R[1] popped', val: 'freed by OP_RETURN', status: 'freed' },
      ],
      heapNodes: [
        {
          id: 'h0',
          title: 'LClosure (Heap)',
          fields: ['p: Proto(adder)', 'upvals[0]: → UpVal#0'],
          bytes: '24 B',
          tone: 'ok',
        },
        {
          id: 'h1',
          title: 'UpVal#0 (CLOSED via luaF_close)',
          fields: ['v: &this.u.value (internal)', 'u.value: 6 (copied from R[1])'],
          bytes: '24 B',
          tone: 'ok',
        },
      ],
      edges: [
        { fromX: 312, fromY: 73, toX: 424, toY: 82, label: 'add5', tone: 'ok' },
        { fromX: 540, fromY: 118, toX: 540, toY: 152, label: 'upvals[0]', tone: 'ok' },
      ],
      bannerTone: step === 3 ? 'lab-banner--ok' : '',
    };
  }

  if (presetId === 'flat-vs-linked') {
    if (step === 0) {
      return {
        stackSlots: [
          { id: 's0', frame: 'caller', name: 'rd', val: 'pending', status: 'active' },
          { id: 's1', frame: 'mkReader', name: 'bigBuf / tag', val: '64 MB / 64M', status: 'active' },
        ],
        heapNodes: [
          {
            id: 'h0',
            title: 'Closure Candidate',
            fields: ['code: () => tag', 'FV = { tag } only'],
            bytes: '?',
            tone: 'accent',
          },
        ],
        edges: [],
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        stackSlots: [
          { id: 's0', frame: 'caller', name: 'rd', val: '→ LinkedClosure', status: 'active' },
          { id: 's1', frame: 'mkReader (Heap Frame)', name: 'bigBuf + tag', val: 'pinned via env_ptr!', status: 'escaped' },
        ],
        heapNodes: [
          {
            id: 'h0',
            title: 'Linked Closure',
            fields: ['code: &fn_rd', 'env_ptr: → Frame(mkReader)'],
            bytes: '16 B',
            tone: 'danger',
          },
          {
            id: 'h1',
            title: 'Frame(mkReader) RETAINED',
            fields: ['tag: 64000000 (live)', 'bigBuf: [64 MB DEAD DATA!]'],
            bytes: '64 MB!',
            tone: 'danger',
          },
        ],
        edges: [
          { fromX: 540, fromY: 118, toX: 540, toY: 152, label: 'retains all', tone: 'danger' },
        ],
        bannerTone: '',
      };
    }
    return {
      stackSlots: [
        { id: 's0', frame: 'caller', name: 'rd', val: '→ FlatClosure', status: 'active' },
        { id: 's1', frame: 'mkReader [GC-ELIGIBLE]', name: 'bigBuf', val: 'unreferenced → freed', status: 'freed' },
      ],
      heapNodes: [
        {
          id: 'h0',
          title: 'Flat Closure (Safe-for-Space)',
          fields: ['code: &fn_rd', 'slot[0] tag: 64000000'],
          bytes: '16 B',
          tone: 'ok',
        },
        {
          id: 'h1',
          title: 'Dead Frame vs. Linked Leak',
          fields: ['Linked env: 64,000,016 B retained', 'Flat closure: 16 B total (bigBuf freed!)'],
          bytes: '16 B vs 64 MB',
          tone: step === 3 ? 'warn' : 'ok',
        },
      ],
      edges: [
        { fromX: 312, fromY: 73, toX: 424, toY: 82, label: 'rd', tone: 'ok' },
      ],
      bannerTone: step === 3 ? 'lab-banner--warn' : '',
    };
  }

  // tail-vs-nontail
  if (step === 0) {
    return {
      stackSlots: [
        { id: 's0', frame: 'Frame #0: sumT(3, 0)', name: 'n=3, acc=0', val: 'tail call ready', status: 'active' },
        { id: 's1', frame: 'Compare: sum(3)', name: 'n=3', val: 'needs + after return', status: 'active' },
      ],
      heapNodes: [
        {
          id: 'h0',
          title: 'Continuation κ₀',
          fields: ['sumT passes κ₀ directly', 'sum wraps κ₁ = λv. 3 + κ₀(v)'],
          bytes: 'O(1) vs O(N)',
          tone: 'accent',
        },
      ],
      edges: [],
      bannerTone: '',
    };
  }
  if (step === 1) {
    return {
      stackSlots: [
        { id: 's0', frame: 'Non-Tail Frame 0', name: 'sum(3)', val: 'κ: 3 + []', status: 'escaped' },
        { id: 's1', frame: 'Non-Tail Frame 1', name: 'sum(2)', val: 'κ: 2 + []', status: 'escaped' },
        { id: 's2', frame: 'Non-Tail Frame 2', name: 'sum(1)', val: 'κ: 1 + []', status: 'escaped' },
      ],
      heapNodes: [
        {
          id: 'h0',
          title: 'Non-Tail Stack Depth: O(N)',
          fields: ['3 pending addition frames on stack', 'N=100,000 → Stack Overflow!'],
          bytes: 'O(N) frames',
          tone: 'danger',
        },
        {
          id: 'h1',
          title: 'Tail Call: Frame 0 Overwritten',
          fields: ['sumT(3,0) → jmp sumT(2,3)', 'Only 1 active frame in flight'],
          bytes: 'O(1) space',
          tone: 'ok',
        },
      ],
      edges: [],
      bannerTone: '',
    };
  }
  return {
    stackSlots: [
      { id: 's0', frame: 'Slot #0 (REUSED IN PLACE)', name: step === 2 ? 'sumT(1, 5)' : 'sumT(0, 6)', val: step === 2 ? 'jmp → (0, 6)' : 'returns 6 to κ₀!', status: 'reused' },
      { id: 's1', frame: 'Slot #1 (Never Pushed)', name: 'unused', val: '0 extra frames', status: 'freed' },
    ],
    heapNodes: [
      {
        id: 'h0',
        title: 'Proper Tail Call (PTC) Execution',
        fields: ['n=3,acc=0 → n=2,acc=3 → n=1,acc=5 → 6', 'Instruction: jmp sumT (no call push)'],
        bytes: '1 frame total',
        tone: 'ok',
      },
      {
        id: 'h1',
        title: 'Continuation Invariant',
        fields: ['Caller κ₀ passed unchanged', 'Safe for infinite tail loops / CPS'],
        bytes: 'O(1) space',
        tone: 'ok',
      },
    ],
    edges: [
      { fromX: 312, fromY: 73, toX: 424, toY: 82, label: 'jmp / κ₀', tone: 'ok' },
    ],
    bannerTone: step === 3 ? 'lab-banner--ok' : '',
  };
}

export function ClosureEnvFrameLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('heap-escape');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const scene = getSceneData(presetId, step);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.closure-lab-anim',
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const toneColors = (tone: HeapNode['tone']) => {
    if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
    if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
    if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
    if (tone === 'purple') return { fill: 'var(--purple-soft)', stroke: 'var(--purple)' };
    return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
  };

  const slotColors = (status: StackSlot['status']) => {
    if (status === 'reused') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
    if (status === 'escaped') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
    if (status === 'freed') return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' };
    return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
  };

  return (
    <CustomLab
      title="Interactive Lab: Closure Environment Frames, Upvalues & Proper Tail Calls"
      badge="Step-0 POE · Frame Tracer"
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
        {/* Preset selector */}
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

        {/* Step pills */}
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
            {(['heap-box', 'stack-safe', 'space-leak', 'o1-reuse'] as PredictionChoice[]).map((choice) => (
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

        {/* Dual Pane: Code + Stack/Heap Frame SVG */}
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
              {preset.runtimeTag}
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
            viewBox="0 0 760 250"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
            role="img"
            aria-label={`Stack frame and heap closure memory diagram for ${preset.title}`}
          >
            <defs>
              <marker id="clf-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="clf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="clf-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="clf-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* Left Container: Call Stack / VM Registers */}
            <rect x="12" y="10" width="316" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="28" y="32" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              CALL STACK / VM REGISTERS
            </text>

            {scene.stackSlots.map((slot, idx) => {
              const y = 48 + idx * 60;
              const { fill, stroke } = slotColors(slot.status);
              return (
                <g key={slot.id} className="closure-lab-anim">
                  <rect x="26" y={y} width="286" height="50" rx="7" fill={fill} stroke={stroke} strokeWidth="1.6" />
                  <text x="36" y={y + 18} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
                    {slot.frame}
                  </text>
                  <text x="36" y={y + 37} fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {slot.name}
                  </text>
                  <text x="300" y={y + 37} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {slot.val}
                  </text>
                </g>
              );
            })}

            {/* Right Container: Heap Closures & Upvalues */}
            <rect x="408" y="10" width="340" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="424" y="32" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              HEAP OBJECTS / CLOSURE STRUCTS
            </text>

            {scene.heapNodes.map((node, idx) => {
              const y = 46 + idx * 106;
              const { fill, stroke } = toneColors(node.tone);
              return (
                <g key={node.id} className="closure-lab-anim">
                  <rect x="424" y={y} width="308" height="72" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
                  <text x="436" y={y + 20} fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
                    {node.title}
                  </text>
                  <text x="720" y={y + 20} textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {node.bytes}
                  </text>
                  {node.fields.map((f, fIdx) => (
                    <text
                      key={f}
                      x="436"
                      y={y + 40 + fIdx * 17}
                      fontSize="10.2"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {f}
                    </text>
                  ))}
                </g>
              );
            })}

            {/* Pointer Edges */}
            {scene.edges.map((edge, idx) => {
              const color =
                edge.tone === 'ok'
                  ? 'var(--ok)'
                  : edge.tone === 'warn'
                  ? 'var(--warn)'
                  : edge.tone === 'danger'
                  ? 'var(--danger)'
                  : 'var(--accent)';
              const marker =
                edge.tone === 'ok'
                  ? 'url(#clf-arr-ok)'
                  : edge.tone === 'warn'
                  ? 'url(#clf-arr-warn)'
                  : edge.tone === 'danger'
                  ? 'url(#clf-arr-danger)'
                  : 'url(#clf-arr-accent)';
              const midX = (edge.fromX + edge.toX) / 2;
              const midY = (edge.fromY + edge.toY) / 2;
              const isVertical = Math.abs(edge.fromX - edge.toX) < 10;
              return (
                <g key={`edge-${idx}`} className="closure-lab-anim">
                  <line
                    x1={edge.fromX}
                    y1={edge.fromY}
                    x2={edge.toX}
                    y2={edge.toY}
                    stroke={color}
                    strokeWidth="2"
                    strokeDasharray={edge.dashed ? '4 3' : undefined}
                    markerEnd={marker}
                  />
                  <rect
                    x={isVertical ? midX + 6 : midX - 34}
                    y={isVertical ? midY - 9 : midY - 18}
                    width={68}
                    height={16}
                    rx={4}
                    fill="var(--bg-elevated)"
                    stroke={color}
                    strokeWidth="1"
                  />
                  <text
                    x={isVertical ? midX + 40 : midX}
                    y={isVertical ? midY + 3 : midY - 6}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={color}
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${scene.bannerTone}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && scene.bannerTone === 'lab-banner--ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && scene.bannerTone !== 'lab-banner--ok' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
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
                  <strong>Verdict:</strong> {CHOICE_LABELS[preset.truth]} — {preset.verdictNote}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${CHOICE_LABELS[prediction]}) differed`}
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
