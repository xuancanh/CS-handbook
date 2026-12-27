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

type PresetId = 'curry-howard-pi' | 'vec-termination' | 'tcb-lrat-reflection' | 'axiom-hygiene';
type OptionId = 'a' | 'b' | 'c';

interface PredictOption {
  id: OptionId;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  badgeText: string;
  predictionQuestion: string;
  options: PredictOption[];
  correctOption: OptionId;
  verdictTone: 'ok' | 'warn' | 'danger';
  verdictLabel: string;
  leanLines: string[];
  stepSummaries: [string, string, string, string];
  witnessDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'curry-howard-pi': {
    id: 'curry-howard-pi',
    shortLabel: '1. Curry–Howard Π/Σ',
    title: 'Curry–Howard Isomorphism: Propositions as Types & Proof Terms',
    badgeText: 'CIC Kernel · Type Checking = Proof Verification',
    predictionQuestion:
      'Under Curry–Howard, a proof of `∀ x : α, P x → Q x` is a dependent function `Π (x : α), P x → Q x`. What happens if a tactic outputs a term returning `P x` instead of `Q x`?',
    options: [
      { id: 'a', label: 'The small De Bruijn kernel rejects it immediately as a type mismatch' },
      { id: 'b', label: 'The kernel trusts the tactic automatically without checking the term' },
      { id: 'c', label: 'Runtime execution throws a NullPointerException when Q x is called' },
    ],
    correctOption: 'a',
    verdictTone: 'ok',
    verdictLabel: 'KERNEL ACCEPTED VALID TERM · REJECTED TYPE-MISMATCHED TERM',
    leanLines: [
      'Prop:  ∀ (x : Nat), P x → Q x     (Universal Implication)',
      'Type:  Π (x : Nat), P x → Q x     (Dependent Function Type)',
      'Valid: fun (x : Nat) (h : P x) => f x h   : Π x, P x → Q x',
      'Bad:   fun (x : Nat) (h : P x) => h       : Π x, P x → P x  [FAIL]',
    ],
    stepSummaries: [
      'Inspect how Lean 4 / Rocq encode logic via Curry–Howard: every proposition is a Type (or Prop), and every proof is a well-typed lambda term. Predict what happens on a bad term.',
      'Elaboration: tactics (`intro x h; exact f x h`) construct an explicit lambda term in the Calculus of Inductive Constructions (CIC).',
      'Kernel Check: the ~10k-LOC kernel ignores the tactic script and runs a deterministic type-checker on the raw lambda term against the target type `Π (x : Nat), P x → Q x`.',
      'Verdict: `fun x h => f x h` type-checks and is accepted; returning `h : P x` fails type unification (`P x ≠ Q x`) and is rejected with zero trust placed in tactics!',
    ],
    witnessDetail: 'De Bruijn Criterion: Untrusted elaborator/LLM builds term; tiny kernel verifies Γ ⊢ t : T',
  },
  'vec-termination': {
    id: 'vec-termination',
    shortLabel: '2. Vec & Termination',
    title: 'Inductive Families (Vec α n) & Structural Termination Guard',
    badgeText: 'Soundness · No Non-Terminating False',
    predictionQuestion:
      'Why does Lean 4 / Rocq reject `def loop (n : Nat) : False := loop (n + 1)` while accepting `append : Vec α n → Vec α m → Vec α (n + m)`?',
    options: [
      { id: 'a', label: 'Non-terminating recursion inhabits False (logical inconsistency); Vec shrinks structurally' },
      { id: 'b', label: 'Lean forbids all recursive functions on natural numbers' },
      { id: 'c', label: 'Vec erases n at compile time so the kernel never checks lengths' },
    ],
    correctOption: 'a',
    verdictTone: 'danger',
    verdictLabel: 'TERMINATION GUARD: loop Rejected (Unsound!) · Vec append Accepted',
    leanLines: [
      'inductive Vec (α : Type) : Nat → Type where',
      '  | nil : Vec α 0 | cons : α → Vec α n → Vec α (n + 1)',
      'def append : Vec α n → Vec α m → Vec α (n + m)   [n shrinks!]',
      'def loop (n : Nat) : False := loop (n + 1)        [REJECTED!]',
    ],
    stepSummaries: [
      'Compare two recursive definitions: length-indexed `Vec.append` vs. infinite recursion `loop : False`. Predict why the kernel enforces termination.',
      'Dependent Indexing: in `Vec.append`, matching `cons x xs` exposes a strictly smaller structural subterm `xs : Vec α k`, guaranteeing termination in finite steps.',
      'Consistency Trap: if `loop (n : Nat) : False := loop (n + 1)` were accepted, `loop 0` would have type `False`—collapsing the entire proof assistant into `True = False`!',
      'Termination Checker Verdict: structural recursion on `xs` passes; non-decreasing `n + 1` fails well-founded termination check and is rejected before entering the environment.',
    ],
    witnessDetail: 'Total Type Theory: Every function must be total & strictly positive so False remains uninhabited',
  },
  'tcb-lrat-reflection': {
    id: 'tcb-lrat-reflection',
    shortLabel: '3. TCB & LRAT Reflection',
    title: 'Proof Reflection & Certificates: Untrusted CaDiCaL/LLM + Tiny Kernel',
    badgeText: 'SOTA · Lean 4 bv_decide + LRAT',
    predictionQuestion:
      'Lean 4 `bv_decide` calls external C++ SAT solver CaDiCaL (or an LLM proposes a proof) on a 64-bit BitVec identity. Does this add CaDiCaL or the LLM to the Trusted Computing Base (TCB)?',
    options: [
      { id: 'a', label: 'Yes: any bug in CaDiCaL silently certifies false theorems' },
      { id: 'b', label: 'No: CaDiCaL emits an LRAT proof certificate verified inside the Lean kernel' },
      { id: 'c', label: 'Only if Z3 is also installed on the CI runner' },
    ],
    correctOption: 'b',
    verdictTone: 'ok',
    verdictLabel: 'TCB UNCHANGED: Kernel Verifies LRAT Certificate via Proof by Reflection',
    leanLines: [
      'Goal: ∀ (x y : BitVec 64), (x &&& y) + (x ^^^ y) == x ||| y ...',
      'Step 1 (Untrusted): Bit-blast + CaDiCaL solves CNF → outputs LRAT log',
      'Step 2 (Reflected): Kernel runs verified `checkLrat` inside Lean',
      'TCB Impact: 0 lines of CaDiCaL trusted; a bad LRAT trace simply FAILS',
    ],
    stepSummaries: [
      'Examine how Lean 4 `bv_decide` (and SMT hammers / LLM provers) combine untrusted speed with kernel-grade soundness. Predict the TCB impact.',
      'Untrusted Search: external C++ CaDiCaL searches millions of clauses in milliseconds and produces an explicit Linear Resolution Asymmetric Tautology (LRAT) UNSAT trace.',
      'Proof by Reflection: instead of trusting CaDiCaL’s exit code, Lean executes a kernel-checked LRAT checker over the certificate to synthesize a valid `False` elimination.',
      'TCB Preserved! Even if CaDiCaL, an SMT hammer, or an LLM hallucinates, a forged certificate cannot pass the tiny deterministic kernel check.',
    ],
    witnessDetail: 'TCB Boundary: CaDiCaL / LLM = Untrusted Oracle; Lean Kernel + Verified Checker = Trusted',
  },
  'axiom-hygiene': {
    id: 'axiom-hygiene',
    shortLabel: '4. Axiom Hygiene Audit',
    title: 'Axiom Hygiene in CI: Catching Hidden `sorryAx` / `Admitted` Proofs',
    badgeText: 'CI Gate · #print axioms',
    predictionQuestion:
      'Helper lemma `helper_inv` ends with `sorry` (or Rocq `Admitted`), and top-level `theorem cedar_safe` uses `helper_inv`. `lake build` compiles with warnings. What reveals the hole in CI?',
    options: [
      { id: 'a', label: '#print axioms cedar_safe lists `sorryAx` — transitive dependency exposed!' },
      { id: 'b', label: 'Because `cedar_safe` itself has no `sorry`, it is mathematically proven' },
      { id: 'c', label: 'Prop erasure deletes `helper_inv` so `sorry` cannot affect soundness' },
    ],
    correctOption: 'a',
    verdictTone: 'warn',
    verdictLabel: 'AUDIT ALERT: `#print axioms` Exposes `sorryAx` Transitively!',
    leanLines: [
      'lemma helper_inv : P := by sorry    -- injects `sorryAx`!',
      'theorem cedar_safe : Safe := by exact wrap helper_inv',
      '> #print axioms cedar_safe',
      "  'cedar_safe' depends on axioms: [propext, Classical.choice, sorryAx]",
    ],
    stepSummaries: [
      'Inspect a multi-module proof where `cedar_safe` looks clean but calls `helper_inv` containing `sorry`. Predict whether `cedar_safe` is sound.',
      'Transitive Axiom Propagation: `sorry` in Lean (like `Admitted` in Rocq) elaborates to an axiom `sorryAx : ∀ α, α`, which inhabits ANY proposition.',
      'CI Audit: running `#print axioms cedar_safe` (or `coqchk` / `lean4checker`) walks the kernel dependency DAG and lists every axiom used transitively.',
      'Caught in CI! Only standard foundations (`propext`, `Classical.choice`, `Quot.sound`) are permitted—any occurrence of `sorryAx` or custom `axiom` fails the build.',
    ],
    witnessDetail: 'Allowed Axioms: [propext, Classical.choice, Quot.sound] · Forbidden: [sorryAx, unsafe, custom Axiom]',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Elaborate / Generate',
  '3. Kernel Verification',
  '4. TCB Audit Verdict',
] as const;

export function CurryHowardDependentTypeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('curry-howard-pi');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<OptionId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ch-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showStep1 = step >= 1;
  const showStep2 = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.verdictTone === 'ok'
    ? 'lab-banner--ok'
    : preset.verdictTone === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.correctOption;
  const correctLabel =
    preset.options.find((o) => o.id === preset.correctOption)?.label ?? '';

  return (
    <CustomLab
      title="Interactive Lab: Curry–Howard Type Checking, Termination & De Bruijn Kernel TCB"
      badge="Lean 4 / Rocq · POE"
      actions={
        <>
          <button
            type="button"
            className="lab-btn"
            disabled={step <= 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <button
            type="button"
            className="lab-btn lab-btn--primary"
            disabled={step >= 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
          >
            Next Step <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {(Object.keys(PRESETS) as PresetId[]).map((id) => {
            const p = PRESETS[id];
            const active = id === presetId;
            return (
              <button
                key={id}
                type="button"
                className={`lab-btn ${active ? 'lab-btn--primary' : ''}`}
                style={{ fontSize: '0.78rem', padding: '0.32rem 0.65rem' }}
                onClick={() => selectPreset(id)}
              >
                {p.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Prediction Box */}
        <div
          className="panel-box"
          style={{
            padding: '0.6rem 0.75rem',
            background: 'var(--bg-subtle)',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
              Predict First ({preset.title}):
            </span>
          </div>
          <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
            {preset.predictionQuestion}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {preset.options.map((opt) => {
              const selected = prediction === opt.id;
              const isCorrect = opt.id === preset.correctOption;
              let extraStyle: React.CSSProperties = { fontSize: '0.77rem', padding: '0.28rem 0.55rem' };
              if (showVerdict && isCorrect) {
                extraStyle = {
                  ...extraStyle,
                  borderColor: 'var(--ok)',
                  background: 'var(--ok-soft)',
                  color: 'var(--ok)',
                  fontWeight: 700,
                };
              } else if (showVerdict && selected && !isCorrect) {
                extraStyle = {
                  ...extraStyle,
                  borderColor: 'var(--danger)',
                  background: 'var(--danger-soft)',
                  color: 'var(--danger)',
                };
              } else if (selected) {
                extraStyle = {
                  ...extraStyle,
                  borderColor: 'var(--accent)',
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  fontWeight: 600,
                };
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  className="lab-btn"
                  style={extraStyle}
                  onClick={() => setPrediction(opt.id)}
                >
                  {opt.id.toUpperCase()}. {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Simulation Grid */}
        <div className="lab-grid-2" style={{ alignItems: 'stretch' }}>
          {/* Left: Architecture / Kernel Flow SVG */}
          <div className="panel-box" style={{ padding: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Type-Checker &amp; Trusted Computing Base (TCB) Pipeline
            </div>

            {presetId === 'curry-howard-pi' && (
              <svg
                viewBox="0 0 430 232"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Curry-Howard mapping propositions to dependent types and checking proof terms in the De Bruijn kernel"
              >
                <defs>
                  <marker id="ch-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                </defs>
                <rect x="6" y="6" width="418" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                <rect x="18" y="18" width="184" height="62" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
                <text x="110" y="37" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Untrusted Tactics / Term
                </text>
                <text x="110" y="54" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  intro x h; exact f x h
                </text>
                <text x="110" y="69" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
                  vs. bad term: exact h
                </text>

                <line x1="202" y1="49" x2="236" y2="49" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ch-arr1)" />

                <rect x="242" y="18" width="170" height="62" rx="6" fill={showStep1 ? 'var(--teal-soft)' : 'var(--bg-elevated)'} stroke={showStep1 ? 'var(--teal)' : 'var(--border-strong)'} strokeWidth="1.5" />
                <text x="327" y="37" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  CIC Lambda Term
                </text>
                <text x="327" y="54" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showStep1 ? 'λ x (h: P x). f x h' : 'Awaiting elaboration'}
                </text>
                <text x="327" y="69" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
                  Prop erased at extraction
                </text>

                {/* Kernel Box */}
                <rect x="18" y="96" width="394" height="118" rx="7" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.6" />
                <text x="215" y="116" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Small De Bruijn Kernel (~10k LOC TCB)
                </text>

                {showStep2 && (
                  <g className="ch-anim">
                    <rect x="30" y="128" width="178" height="46" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
                    <text x="119" y="147" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      Γ ⊢ (λx h. f x h) : Πx, P x → Q x
                    </text>
                    <text x="119" y="163" textAnchor="middle" fontSize="8" fill="var(--text)">
                      ACCEPTED ✓
                    </text>

                    <rect x="222" y="128" width="178" height="46" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
                    <text x="311" y="147" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      Γ ⊢ (λx h. h) : Πx, P x → Q x
                    </text>
                    <text x="311" y="163" textAnchor="middle" fontSize="8" fill="var(--danger)">
                      TYPE MISMATCH: P x ≠ Q x ✗
                    </text>
                  </g>
                )}

                <text x="215" y="200" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showVerdict ? 'Proof Checking = Type Checking (Zero Heuristic Trust)' : 'Step forward to watch kernel check both terms'}
                </text>
              </svg>
            )}

            {presetId === 'vec-termination' && (
              <svg
                viewBox="0 0 430 232"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Structural termination checker accepting Vec append and rejecting non-terminating False proof"
              >
                <rect x="6" y="6" width="418" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                {/* Vec append */}
                <rect x="18" y="18" width="394" height="88" rx="7" fill={showStep1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={showStep1 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
                <text x="30" y="38" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  1. Dependent Inductive Family: Vec α n
                </text>
                <text x="30" y="56" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
                  append (cons a as) bs := cons a (append as bs)
                </text>
                <text x="30" y="74" fontSize="8.2" fill="var(--text-secondary)">
                  {showStep1 ? 'Structural guard: k + 1 → k strictly decreases! Type checks Vec α (n + m).' : 'Length index n carried in type signature.'}
                </text>
                <text x="30" y="92" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showStep1 ? 'KERNEL: TOTAL & SOUND ✓' : 'Pending structural check...'}
                </text>

                {/* Non-terminating loop */}
                <rect x="18" y="120" width="394" height="94" rx="7" fill={showStep2 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke={showStep2 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.5" />
                <text x="30" y="140" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--danger)' : 'var(--text)'}>
                  2. Unbounded Recursion: loop (n : Nat) : False
                </text>
                <text x="30" y="158" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
                  loop n := loop (n + 1)
                </text>
                <text x="30" y="176" fontSize="8.2" fill="var(--text-secondary)">
                  {showStep2 ? 'Call argument n + 1 does NOT decrease; loop 0 would prove False!' : 'Checking structural / well-founded order...'}
                </text>
                <text x="30" y="196" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--danger)' : 'var(--text-muted)'}>
                  {showVerdict ? 'REJECTED: failed to show termination (soundness preserved)' : 'Advance to evaluate termination guard'}
                </text>
              </svg>
            )}

            {presetId === 'tcb-lrat-reflection' && (
              <svg
                viewBox="0 0 430 232"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Trusted Computing Base boundary showing untrusted CaDiCaL SAT solver producing LRAT certificate verified by Lean 4 kernel"
              >
                <defs>
                  <marker id="ch-lrat-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                </defs>
                <rect x="6" y="6" width="418" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                {/* Untrusted Zone */}
                <rect x="18" y="18" width="184" height="148" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 2" />
                <text x="110" y="37" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  UNTRUSTED ZONE (0 TCB)
                </text>
                <rect x="30" y="48" width="160" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="110" y="67" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  CaDiCaL C++ / LLM
                </text>
                <text x="110" y="82" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
                  100k+ LOC heuristic search
                </text>

                {showStep1 && (
                  <g className="ch-anim">
                    <rect x="30" y="106" width="160" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
                    <text x="110" y="125" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                      LRAT Certificate Trace
                    </text>
                    <text x="110" y="140" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
                      Resolution steps → □
                    </text>
                  </g>
                )}

                <line x1="202" y1="92" x2="236" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ch-lrat-arr)" />

                {/* Trusted Zone */}
                <rect x="242" y="18" width="170" height="148" rx="7" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={showStep2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.6" />
                <text x="327" y="37" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  TRUSTED KERNEL (TCB)
                </text>
                <rect x="254" y="52" width="146" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="327" y="71" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showStep2 ? 'checkLrat(trace) = true' : 'Awaiting certificate'}
                </text>
                <text x="327" y="88" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
                  Verified linear replay
                </text>
                <text x="327" y="138" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showVerdict ? 'QED: BitVec Theorem ✓' : 'Zero solver trust needed'}
                </text>

                <rect x="18" y="178" width="394" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="215" y="200" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showVerdict
                    ? 'Any CaDiCaL/LLM bug produces invalid LRAT → Kernel rejects!'
                    : 'Proof reflection keeps C++ solvers & LLMs outside the TCB'}
                </text>
              </svg>
            )}

            {presetId === 'axiom-hygiene' && (
              <svg
                viewBox="0 0 430 232"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Axiom dependency audit graph catching hidden sorryAx through transitive helper lemma"
              >
                <defs>
                  <marker id="ch-ax-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                  </marker>
                </defs>
                <rect x="6" y="6" width="418" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                <rect x="24" y="22" width="160" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
                <text x="104" y="42" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  theorem cedar_safe
                </text>
                <text x="104" y="60" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
                  No direct `sorry` visible!
                </text>

                <line x1="184" y1="51" x2="238" y2="51" stroke={showStep1 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.8" markerEnd={showStep1 ? 'url(#ch-ax-arr)' : undefined} />
                <text x="211" y="42" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  calls
                </text>

                <rect x="244" y="22" width="162" height="58" rx="6" fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke={showStep1 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.5" />
                <text x="325" y="42" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--danger)' : 'var(--text)'}>
                  lemma helper_inv
                </text>
                <text x="325" y="60" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--danger)' : 'var(--text-muted)'}>
                  {showStep1 ? 'uses `sorry` → sorryAx!' : 'hidden in module B'}
                </text>

                <rect x="24" y="102" width="382" height="110" rx="7" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--warn)' : 'var(--border)'} strokeWidth="1.5" />
                <text x="215" y="124" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  CI Gate: #print axioms cedar_safe
                </text>
                {showStep2 && (
                  <g className="ch-anim">
                    <text x="215" y="148" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
                      Standard: [propext, Classical.choice, Quot.sound]
                    </text>
                    <text x="215" y="170" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      TAINT DETECTED: sorryAx ∈ axioms(cedar_safe)!
                    </text>
                    <text x="215" y="194" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
                      {showVerdict ? 'CI build FAILS until sorryAx is eliminated' : 'Walking transitive kernel DAG...'}
                    </text>
                  </g>
                )}
              </svg>
            )}
          </div>

          {/* Right: Lean 4 / Rocq Code & Kernel Status */}
          <div className="panel-box" style={{ padding: '0.65rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent)' }}>
                {preset.badgeText}
              </strong>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Step {step + 1} / 4
              </span>
            </div>

            <pre
              style={{
                margin: 0,
                padding: '0.6rem',
                background: 'var(--bg-code)',
                borderRadius: 6,
                fontSize: '0.76rem',
                lineHeight: 1.5,
                overflowX: 'auto',
                border: '1px solid var(--border)',
              }}
            >
              <code>{preset.leanLines.join('\n')}</code>
            </pre>

            <div
              className="mono"
              style={{
                fontSize: '0.75rem',
                padding: '0.45rem 0.6rem',
                borderRadius: 6,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
              }}
            >
              <strong>Kernel State:</strong>{' '}
              {step === 0
                ? 'Choose your prediction, then advance through the kernel pipeline.'
                : step === 1
                ? 'Term / certificate elaborated outside the TCB.'
                : step === 2
                ? 'Kernel verification / axiom DAG walk executed.'
                : preset.verdictLabel}
            </div>
          </div>
        </div>

        {/* Bottom Step Summary & Verdict */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.verdictTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.verdictTone !== 'ok' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.verdictTone === 'warn' ? 'var(--warn)' : 'var(--danger)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.77rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Kernel Audit:</strong> {preset.witnessDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Predicted (${prediction.toUpperCase()}) differed — Answer: ${preset.correctOption.toUpperCase()}. ${correctLabel}`}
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
