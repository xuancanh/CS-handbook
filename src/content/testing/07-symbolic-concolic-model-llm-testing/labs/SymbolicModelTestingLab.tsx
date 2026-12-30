import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'concolic-magic-unblock'
  | 'path-explosion-aliasing'
  | 'mbt-snapshot-drift'
  | 'llm-judge-flake-quarantine';

interface LabNode {
  id: string;
  title: string;
  detail: string;
  x: number;
  y: number;
  w: number;
  tone: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger';
}

interface LabEdge {
  from: string;
  to: string;
  stepMin: number;
  fault?: boolean;
}

interface ConstraintRow {
  label: string;
  formula: string;
  status: 'pending' | 'sat' | 'unsat' | 'timeout' | 'warn';
}

interface PredictOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  engineTag: string;
  questionStem: string;
  options: PredictOption[];
  truth: string;
  metrics: {
    engine: string;
    pathBudget: string;
    solverOrOracle: string;
    outcome: string;
  };
  nodes: LabNode[];
  edges: LabEdge[];
  stepConstraints: [ConstraintRow[], ConstraintRow[], ConstraintRow[], ConstraintRow[]];
  stepSummaries: [string, string, string, string];
  verdictTitle: string;
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'concolic-magic-unblock': {
    id: 'concolic-magic-unblock',
    shortLabel: '1. Concolic + AFL++ Sync',
    title: 'SymCC Concolic Engine Unblocking Coverage-Guided Fuzzing on 0xDEADBEEF',
    engineTag: 'Hybrid Fuzzing (SymCC + Z3 -> AFL++)',
    questionStem:
      'AFL++ stalls at if (hdr.magic == 0xDEADBEEF) with concrete seed [0x41414141, 16]. Predict how SymCC produces the unblocking seed in one pass:',
    options: [
      { id: 'negate-solve', label: 'Record concrete path, negate !(magic == 0xDEADBEEF), solve with Z3' },
      { id: 'brute-force', label: 'Enumerate all 2^32 concrete magic values in LLVM bitcode' },
      { id: 'drop-branch', label: 'Rewrite the binary to delete the equality check in AFL++' },
      { id: 'retry-3x', label: 'Re-run the same seed 3 times until ASLR aligns the pointer' },
    ],
    truth: 'negate-solve',
    metrics: {
      engine: 'SymCC (native) + Z3 BV32',
      pathBudget: '1 concrete trace -> 2 SMT queries',
      solverOrOracle: 'Z3 solve: 1.4 ms',
      outcome: 'Unblocks 4 downstream edges',
    },
    nodes: [
      { id: 'N0', title: 'Seed: 0x41414141', detail: 'Concrete run', x: 18, y: 34, w: 124, tone: 'accent' },
      { id: 'N1', title: 'c1: len >= 8', detail: 'True (len=16)', x: 168, y: 34, w: 124, tone: 'ok' },
      { id: 'N2', title: 'c2: magic==0xDEAD..', detail: 'False -> Negate!', x: 168, y: 124, w: 124, tone: 'warn' },
      { id: 'N3', title: 'AFL++ Queue Sync', detail: 'New: 0xDEADBEEF', x: 18, y: 124, w: 124, tone: 'ok' },
    ],
    edges: [
      { from: 'N0', to: 'N1', stepMin: 0 },
      { from: 'N1', to: 'N2', stepMin: 1 },
      { from: 'N2', to: 'N3', stepMin: 2 },
    ],
    stepConstraints: [
      [
        { label: 'Concrete Input', formula: 'magic = 0x41414141, len = 16', status: 'pending' },
        { label: 'Path Cond Pi', formula: 'Pi = true', status: 'pending' },
        { label: 'AFL++ State', formula: 'Stalled at c2 (virgin_bits unchanged)', status: 'warn' },
      ],
      [
        { label: 'c1 (Branch 1)', formula: 'bvuge(len_sym, 8) == true', status: 'sat' },
        { label: 'c2 (Concrete)', formula: 'magic_sym != 0xDEADBEEF', status: 'warn' },
        { label: 'Negated Query', formula: 'Pi_alt = c1 AND (magic_sym == 0xDEADBEEF)', status: 'pending' },
      ],
      [
        { label: 'Z3 Model', formula: 'magic_sym -> 0xDEADBEEF, len_sym -> 16', status: 'sat' },
        { label: 'Witness Bytes', formula: 'EF BE AD DE 10 00 00 00 ...', status: 'sat' },
        { label: 'Solver Cost', formula: '1.4 ms (QF_BV bitvector theory)', status: 'sat' },
      ],
      [
        { label: 'AFL++ Import', formula: 'sync/symcc/id:000001 -> new bitmap bits!', status: 'sat' },
        { label: 'Mutator Yield', formula: 'AFL++ mutates payload after magic header', status: 'sat' },
        { label: 'Downstream Bug', formula: 'len_sym = 0x7FFFFFFF triggers ASan OOB', status: 'warn' },
      ],
    ],
    stepSummaries: [
      'Initial seed [0x41414141, 16] runs natively under SymCC instrumentation. AFL++ has stalled on the 32-bit magic constant check.',
      'SymCC executes the concrete path while shadowing symbolic ASTs in parallel, logging c1 (len >= 8) and the missed branch c2 (magic == 0xDEADBEEF).',
      'To flip c2 without violating c1, SymCC emits Pi_alt = (len_sym >= 8) AND (magic_sym == 0xDEADBEEF) to Z3. Z3 returns exact bytes in 1.4 ms.',
      'The new witness seed is dropped into AFL++ sync dir; coverage-guided mutations now explore deep parser states at >10k exec/s.',
    ],
    verdictTitle: 'Hybrid Fuzzing Combines Speed with Algebraic Precision',
    verdictDetail:
      'Random greybox fuzzing excels at high-throughput local exploration (>10k exec/s) but stalls on 32/64-bit equality guards. Concolic execution solves the algebraic wall once and hands the seed back to AFL++.',
  },
  'path-explosion-aliasing': {
    id: 'path-explosion-aliasing',
    shortLabel: '2. Explosion & Aliasing',
    title: '2^k Loop Fork Blowup & Symbolic Pointer Aliasing (arr[sym_i])',
    engineTag: 'Classic KLEE vs. Concretization',
    questionStem:
      'A classic symbolic engine executes a 20-iteration loop with a data-dependent branch per iteration plus buf[sym_i] = 1. Predict the primary scaling bottleneck:',
    options: [
      { id: 'fork-smt-cliff', label: '2^20 (1,048,576) forked path states + SMT array-theory blowup' },
      { id: 'zero-branches', label: 'Symbolic execution refuses to fork inside any for-loop' },
      { id: 'klee-skips-heap', label: 'KLEE silently ignores all heap writes without tracking memory' },
      { id: 'smt-o1', label: 'SMT bitvector queries always solve in O(1) constant time' },
    ],
    truth: 'fork-smt-cliff',
    metrics: {
      engine: 'KLEE (LLVM IR) vs. Concretize',
      pathBudget: 'k = 20 branches -> 1,048,576 paths',
      solverOrOracle: 'Array Theory select/store cliff',
      outcome: 'Timeout without concretization',
    },
    nodes: [
      { id: 'N0', title: 'Loop i = 0..19', detail: '2^k path forks', x: 18, y: 34, w: 124, tone: 'accent' },
      { id: 'N1', title: 'Fork Tree: 1.05M', detail: 'Memory OOM risk', x: 168, y: 34, w: 124, tone: 'danger' },
      { id: 'N2', title: 'buf[sym_i] = 1', detail: 'May alias 4,096 B', x: 168, y: 124, w: 124, tone: 'warn' },
      { id: 'N3', title: 'Bounded / Concretize', detail: 'SymCC / Kani bound', x: 18, y: 124, w: 124, tone: 'ok' },
    ],
    edges: [
      { from: 'N0', to: 'N1', stepMin: 1, fault: true },
      { from: 'N1', to: 'N2', stepMin: 2, fault: true },
      { from: 'N2', to: 'N3', stepMin: 3 },
    ],
    stepConstraints: [
      [
        { label: 'Loop Input', formula: 'sym_x[0..19] unconstrained BV8', status: 'pending' },
        { label: 'Active States', formula: '1 state at loop entry', status: 'sat' },
        { label: 'Memory Model', formula: 'buf[0..4095] symbolic object', status: 'pending' },
      ],
      [
        { label: 'Branch Blowup', formula: '2^20 = 1,048,576 feasible states', status: 'timeout' },
        { label: 'State Copy Cost', formula: 'COW pages + path constraint DAGs saturate RAM', status: 'timeout' },
        { label: 'BFS vs. Random', formula: 'DFS gets stuck in deep loop; Random-Path diversifies', status: 'warn' },
      ],
      [
        { label: 'Symbolic Index', formula: 'store(buf, sym_i, 1) -> select(buf, j)', status: 'timeout' },
        { label: 'Alias Disjunction', formula: 'ite(sym_i == j, 1, old[j]) across reads', status: 'warn' },
        { label: 'Solver Time', formula: '> 30,000 ms (SMT solver timeout cliff)', status: 'timeout' },
      ],
      [
        { label: 'Concretize sym_i', formula: 'Fix sym_i == concrete(3) -> O(1) store!', status: 'sat' },
        { label: 'Trade-off', formula: 'Sound (real path), Incomplete (misses other aliases)', status: 'warn' },
        { label: 'Rust Kani Bound', formula: '#[kani::unwind(21)] proves bounded safety', status: 'sat' },
      ],
    ],
    stepSummaries: [
      'Classic symbolic execution enters a 20-step loop where each iteration branches on an independent symbolic byte.',
      'Path Explosion: every if/else forks the symbolic state. At depth 20, 2^20 = 1,048,576 active path formulas compete for memory and solver budget.',
      'Memory Aliasing: writing buf[sym_i] = 1 forces SMT array theory or if-then-else chains on every subsequent read, triggering a solver timeout cliff.',
      'Mitigation: Concolic engines (SymCC/QSYM) concretize symbolic pointers to their runtime address (preserving soundness, trading completeness), while Kani bounds loop unwinding.',
    ],
    verdictTitle: 'Soundness Preserved, Completeness Bounded',
    verdictDetail:
      'Path explosion and symbolic pointer aliasing make full symbolic completeness intractable on real programs. Production engines use coverage-guided search heuristics, concretization, and explicit unwind bounds.',
  },
  'mbt-snapshot-drift': {
    id: 'mbt-snapshot-drift',
    shortLabel: '3. MBT & Golden Snapshots',
    title: 'Model-Based State Machine Testing + Canonical Snapshot Scrubber',
    engineTag: 'Hypothesis RuleBasedStateMachine + Golden Diff',
    questionStem:
      'A stateful LRU cache passes every single-op unit test, yet fails in prod under interleaved put/evict/get. How does MBT expose the bug without hand-writing a 12-step test?',
    options: [
      { id: 'seq-model', label: 'Generate valid op sequences via preconditions & compare vs. ref dict' },
      { id: 'blind-update', label: 'Run snapshot --update after every failure so tests stay green' },
      { id: 'remove-pre', label: 'Disable all preconditions so invalid deletes run randomly' },
      { id: 'hash-clock', label: 'Embed raw wall-clock timestamps inside the golden snapshot' },
    ],
    truth: 'seq-model',
    metrics: {
      engine: 'Hypothesis Stateful + Canonicalizer',
      pathBudget: '64 op sequences x 25 steps',
      solverOrOracle: 'Model Oracle + Scrubbed AST Diff',
      outcome: 'Shrunk to 4-step counterexample',
    },
    nodes: [
      { id: 'N0', title: 'Abstract Model', detail: 'ref: OrderedDict', x: 18, y: 34, w: 124, tone: 'accent' },
      { id: 'N1', title: 'Precondition Rule', detail: 'len(keys) > 0', x: 168, y: 34, w: 124, tone: 'ok' },
      { id: 'N2', title: 'SUT != Model', detail: 'Evicted hot key!', x: 168, y: 124, w: 124, tone: 'danger' },
      { id: 'N3', title: 'Canonical Snap', detail: 'Sorted + Scrubbed', x: 18, y: 124, w: 124, tone: 'ok' },
    ],
    edges: [
      { from: 'N0', to: 'N1', stepMin: 0 },
      { from: 'N1', to: 'N2', stepMin: 2, fault: true },
      { from: 'N2', to: 'N3', stepMin: 3 },
    ],
    stepConstraints: [
      [
        { label: 'Model Init', formula: 'ref = OrderedDict(cap=2); sut = LruCache(2)', status: 'sat' },
        { label: 'Rule 1 (put)', formula: 'put(k, v): updates both ref & sut', status: 'sat' },
        { label: 'Rule 2 (get)', formula: 'precondition(len(ref) > 0): assert sut[k] == ref[k]', status: 'pending' },
      ],
      [
        { label: 'Step 1..2', formula: 'put("a",1) -> put("b",2) [full]', status: 'sat' },
        { label: 'Step 3', formula: 'get("a") -> should refresh "a" to MRU!', status: 'pending' },
        { label: 'SUT Bug', formula: 'SUT read value without moving node to head', status: 'warn' },
      ],
      [
        { label: 'Step 4', formula: 'put("c",3) -> ref evicts "b", SUT evicts "a"!', status: 'timeout' },
        { label: 'Step 5 Oracle', formula: 'get("a"): ref=1, sut=None -> INVARIANT FAIL', status: 'timeout' },
        { label: 'Shrunk Trace', formula: '20 steps minimized to [put(a), put(b), get(a), put(c)]', status: 'sat' },
      ],
      [
        { label: 'Snapshot Trap', formula: 'Raw dump includes ptr=0x7f1a & ts=173557...', status: 'warn' },
        { label: 'Canonicalize', formula: 'Sort map keys, redact UUID/ts -> <TS>, <PTR>', status: 'sat' },
        { label: 'Diff Gate', formula: 'Human inspects semantic diff before --update', status: 'sat' },
      ],
    ],
    stepSummaries: [
      'Initialize a simple in-memory OrderedDict as the reference model alongside the production LruCache SUT. Preconditions ensure valid keys.',
      'The state-machine generator emits put("a",1), put("b",2), then get("a"). The SUT forgets to promote "a" to most-recently-used on read.',
      'On put("c",3), the reference model evicts "b" while the SUT evicts "a". Step-by-step oracle catches the divergence and shrinks it to 4 ops.',
      'For golden snapshot outputs (e.g., query plans/ASTs), deterministic key sorting and volatile-field scrubbing prevent noise and blind --update drift.',
    ],
    verdictTitle: 'Precondition-Guarded MBT Catches Deep Sequence Bugs',
    verdictDetail:
      'Model-Based Testing explores multi-step state transitions automatically against a tiny specification model, while canonicalized snapshots lock structured outputs without brittle timestamp noise.',
  },
  'llm-judge-flake-quarantine': {
    id: 'llm-judge-flake-quarantine',
    shortLabel: '4. LLM Eval & Flake Math',
    title: 'Calibrated LLM Rubric Oracles & Statistical CI Flake Quarantine',
    engineTag: 'Eval Gate + Binomial Quarantine SLA',
    questionStem:
      'A CI suite of N = 1,000 tests has per-test flake rate p = 0.002 (0.2%). Predict the probability of a spurious red PR build when running with zero retries:',
    options: [
      { id: 'eighty-six-pct', label: '~86.5% spurious red builds (1 - (1 - 0.002)^1000)' },
      { id: 'zero-two-pct', label: '0.2% spurious red builds (constant regardless of N)' },
      { id: 'two-pct', label: '2.0% spurious red builds (additive 10x cap)' },
      { id: 'zero-pct', label: '0.0% because independent flakes cancel each other out' },
    ],
    truth: 'eighty-six-pct',
    metrics: {
      engine: 'LLM Eval + CI Quarantine Controller',
      pathBudget: 'N = 1,000 tests, p_flake = 0.002',
      solverOrOracle: 'Judge kappa >= 0.80 + JSON Schema',
      outcome: '1 - (0.998)^1000 = 86.5% red!',
    },
    nodes: [
      { id: 'N0', title: '1. Schema & Tools', detail: 'Deterministic 100%', x: 18, y: 34, w: 124, tone: 'ok' },
      { id: 'N1', title: '2. Invariance Check', detail: 'Paraphrase/Swap', x: 168, y: 34, w: 124, tone: 'accent' },
      { id: 'N2', title: '3. Calibrated Judge', detail: 'Cohen kappa = 0.84', x: 168, y: 124, w: 124, tone: 'warn' },
      { id: 'N3', title: '4. Flake Quarantine', detail: 'Shadow lane + SLA', x: 18, y: 124, w: 124, tone: 'danger' },
    ],
    edges: [
      { from: 'N0', to: 'N1', stepMin: 0 },
      { from: 'N1', to: 'N2', stepMin: 1 },
      { from: 'N2', to: 'N3', stepMin: 2, fault: true },
    ],
    stepConstraints: [
      [
        { label: 'Tier 1: Schema', formula: 'JSON valid + citation_id in retrieved_docs', status: 'sat' },
        { label: 'Tier 2: Metamorphic', formula: 'score(reordered_context) within eps', status: 'sat' },
        { label: 'Exact String Fail', formula: 'Never assert output == "fixed string" on LLM', status: 'warn' },
      ],
      [
        { label: 'Judge Bias', formula: 'Position swap (A,B) vs (B,A) eliminates order bias', status: 'sat' },
        { label: 'Calibration Set', formula: '150 human-labeled goldens -> kappa = 0.84', status: 'sat' },
        { label: 'Golden Drift', formula: 'Model weight bump shifts rubric pass rate -7%', status: 'warn' },
      ],
      [
        { label: 'Flake Explosion', formula: 'P(red) = 1 - (1 - 0.002)^1000 = 86.49%', status: 'timeout' },
        { label: 'Naive retry=3', formula: 'Masks real race with P(mask) = 1 - (1-q)^3!', status: 'timeout' },
        { label: 'Rolling Window', formula: '3 flakes in 50 main runs -> QUARANTINE', status: 'warn' },
      ],
      [
        { label: 'Quarantine Lane', formula: 'Moved out of PR blocker; auto-files Jira + owner', status: 'sat' },
        { label: 'Promotion Gate', formula: 'Requires 100 consecutive passes to un-quarantine', status: 'sat' },
        { label: 'Regression Triage', formula: 'AI clusters stack traces + git-bisect confirms root PR', status: 'sat' },
      ],
    ],
    stepSummaries: [
      'LLM pipelines separate deterministic invariants (JSON schema, tool args, citation grounding) from stochastic phrasing.',
      'Pairwise LLM-as-a-Judge swaps A/B prompt positions to cancel bias and verifies agreement (Cohen kappa >= 0.80) against human-labeled goldens.',
      'At N = 1,000 tests and p = 0.2% per-test flake, 86.5% of PR builds fail spuriously! Blanket retry=3 only hides real concurrency bugs.',
      'Quarantine controllers isolate flaky tests into a non-blocking shadow lane, enforce owner SLAs, and require consecutive clean runs before promotion.',
    ],
    verdictTitle: 'Statistical Discipline Beats Blind Retries & String Matching',
    verdictDetail:
      'Stochastic LLM features need layered deterministic + calibrated rubric oracles, while large CI fleets need statistical quarantine lanes instead of blind retries that mask Heisenbugs.',
  },
};

function nodeColors(tone: LabNode['tone']) {
  switch (tone) {
    case 'ok':
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
    case 'warn':
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
    case 'danger':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
    case 'accent':
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
    default:
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' };
  }
}

export function SymbolicModelTestingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('concolic-magic-unblock');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const rows = preset.stepConstraints[step] ?? preset.stepConstraints[0];
  const isSolved = step === 3;
  const predictedCorrectly = prediction === preset.truth;

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        containerRef.current.querySelectorAll('.sym-anim-target'),
        { opacity: 0.72, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  return (
    <CustomLab
      title="Symbolic / Concolic, MBT, LLM Eval & Flake Quarantine Lab"
      badge="Interactive Lab · POE"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">Step {step + 1} / 4</span>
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
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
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

        {/* Metrics Strip */}
        <div
          className="lab-banner"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '0.5rem',
            fontSize: '0.75rem',
          }}
        >
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Engine: </span>
            <strong className="mono">{preset.metrics.engine}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Budget: </span>
            <strong className="mono">{preset.metrics.pathBudget}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Oracle: </span>
            <strong className="mono" style={{ color: 'var(--accent)' }}>
              {preset.metrics.solverOrOracle}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Result: </span>
            <strong className="mono" style={{ color: 'var(--warn)' }}>
              {preset.metrics.outcome}
            </strong>
          </div>
        </div>

        {/* POE Prediction Prompt */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: prediction === null ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 600, marginBottom: '0.4rem' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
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
        </div>

        {/* Main SVG Visualization */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.35rem',
              fontSize: '0.77rem',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Cpu size={14} style={{ color: 'var(--accent)' }} />
              <strong className="mono">{preset.title}</strong>
            </div>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {preset.engineTag}
            </span>
          </div>

          <svg
            viewBox="0 0 820 205"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive trace diagram for ${preset.title}`}
          >
            <defs>
              <marker id="sym-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="sym-arr-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* Left Execution / Model Flow */}
            <rect
              x="8"
              y="8"
              width="304"
              height="189"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="20" y="25" fontSize="9.5" fontWeight="700" fill="var(--text-muted)" fontFamily="var(--font-mono)">
              EXECUTION / STATE FLOW
            </text>

            {preset.edges.map((e, idx) => {
              const src = preset.nodes.find((n) => n.id === e.from);
              const dst = preset.nodes.find((n) => n.id === e.to);
              if (!src || !dst) return null;
              const active = step >= e.stepMin;
              const sameRow = Math.abs(src.y - dst.y) < 10;
              const sx = sameRow
                ? dst.x > src.x
                  ? src.x + src.w
                  : src.x
                : src.x + src.w / 2;
              const sy = sameRow ? src.y + 24 : src.y + 48;
              const ex = sameRow
                ? dst.x > src.x
                  ? dst.x - 4
                  : dst.x + dst.w + 4
                : dst.x + dst.w / 2;
              const ey = sameRow ? dst.y + 24 : dst.y - 4;
              const color = !active ? 'var(--border)' : e.fault ? 'var(--danger)' : 'var(--accent)';
              return (
                <line
                  key={`edge-${idx}`}
                  x1={sx}
                  y1={sy}
                  x2={ex}
                  y2={ey}
                  stroke={color}
                  strokeWidth={active ? 2 : 1.3}
                  strokeDasharray={active ? undefined : '4 3'}
                  markerEnd={active ? (e.fault ? 'url(#sym-arr-err)' : 'url(#sym-arr)') : undefined}
                />
              );
            })}

            {preset.nodes.map((node) => {
              const { fill, stroke } = nodeColors(node.tone);
              return (
                <g key={node.id} className="sym-anim-target">
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={48}
                    rx="7"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 20}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.title}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 36}
                    textAnchor="middle"
                    fontSize="8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {node.detail}
                  </text>
                </g>
              );
            })}

            {/* Right Panel: Path Constraints / Oracles */}
            <rect
              x="324"
              y="8"
              width="488"
              height="189"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="338" y="25" fontSize="9.5" fontWeight="700" fill="var(--text-muted)" fontFamily="var(--font-mono)">
              SOLVER / ORACLE STATE AT STEP {step + 1}
            </text>

            {rows.map((row, idx) => {
              const ry = 36 + idx * 51;
              const palette =
                row.status === 'sat'
                  ? { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' }
                  : row.status === 'timeout'
                  ? { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' }
                  : row.status === 'warn'
                  ? { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' }
                  : { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-muted)' };
              return (
                <g key={row.label} className="sym-anim-target">
                  <rect
                    x="338"
                    y={ry}
                    width="460"
                    height="42"
                    rx="7"
                    fill={palette.fill}
                    stroke={palette.stroke}
                    strokeWidth="1.3"
                  />
                  <text
                    x="352"
                    y={ry + 17}
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={palette.text}
                  >
                    {row.label}
                  </text>
                  <text
                    x="352"
                    y={ry + 33}
                    fontSize="8.8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {row.formula}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Observation Narrative */}
        <div
          className={`lab-banner ${isSolved ? (predictedCorrectly ? 'lab-banner--ok' : 'lab-banner--warn') : ''}`}
          style={{ fontSize: '0.82rem', alignItems: 'flex-start', flexDirection: 'column', gap: '0.3rem' }}
        >
          <div>
            <strong>Observe (Step {step + 1}/4):</strong> {preset.stepSummaries[step]}
          </div>
          {isSolved && (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', marginTop: '0.2rem' }}>
              {predictedCorrectly ? (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: '2px' }} />
              ) : (
                <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: '2px' }} />
              )}
              <div>
                <strong>
                  Explain — {preset.verdictTitle}
                  {prediction !== null
                    ? predictedCorrectly
                      ? ' (Your prediction matched!)'
                      : ' (Compare against your prediction)'
                    : ' (Select a prediction above to test yourself)'}
                  :
                </strong>{' '}
                {preset.verdictDetail}
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
