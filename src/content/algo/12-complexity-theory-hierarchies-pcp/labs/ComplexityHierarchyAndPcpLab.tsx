import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'hierarchies' | 'ip-pcp-seth';

type HierarchyPresetId = 'savitch-halving' | 'immerman-counting' | 'inclusion-collapse';
type HierarchyPrediction = 's-frames-s2-bits' | 'exp-frames' | 'log-count-inductive' | 'ph-sigma2';

type ProofPresetId = 'sumcheck-ip' | 'pcp-verifier' | 'seth-ov-edit';
type ProofPrediction = 'two-sevenths' | 'seven-eighths' | 'ov-breaks-seth' | 'half-prob';

interface HierarchyPreset {
  id: HierarchyPresetId;
  shortLabel: string;
  title: string;
  badgeText: string;
  topPill: string;
  bottomPill: string;
  questionStem: string;
  options: { id: HierarchyPrediction; label: string }[];
  truth: HierarchyPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

interface ProofPreset {
  id: ProofPresetId;
  shortLabel: string;
  title: string;
  badgeText: string;
  topPill: string;
  bottomPill: string;
  questionStem: string;
  options: { id: ProofPrediction; label: string }[];
  truth: ProofPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

const HIERARCHY_PRESETS: Record<HierarchyPresetId, HierarchyPreset> = {
  'savitch-halving': {
    id: 'savitch-halving',
    shortLabel: '1. Savitch Halving (PSPACE)',
    title: 'Savitch’s Theorem: Deterministic Midpoint Recursion on N = 2^{O(s(n))} Configurations',
    badgeText: 'NSPACE(s) ⊆ DSPACE(s²) · Stack Depth = log₂ N = O(s)',
    topPill: 'Configuration Graph G_M(x): N = 8 states (representing 2^{c·s(n)}) · Check CAN-REACH(C₀, C₇, 8)',
    bottomPill: 'Key trick: Reuse the SAME s(n)-bit midpoint register after the left subproblem returns!',
    questionStem:
      'Predict: Suppose a Nondeterministic Turing Machine (NTM) uses s(n) tape bits, yielding at most N = 2^{c·s(n)} configurations. How many stack frames and total deterministic tape bits does Savitch’s recursive midpoint algorithm CAN-REACH(u, v, N) hold simultaneously?',
    options: [
      { id: 's-frames-s2-bits', label: 'O(s(n)) frames · O(s(n)²) bits' },
      { id: 'exp-frames', label: 'O(2^{s(n)}) frames · O(2^{s(n)}) bits' },
      { id: 'log-count-inductive', label: 'O(1) frames · O(s(n)) bits' },
      { id: 'ph-sigma2', label: 'O(s(n)²) frames · O(s(n)³) bits' },
    ],
    truth: 's-frames-s2-bits',
    stepSummaries: [
      'Inspect the 8-configuration path C₀ → C₇. Storing a Breadth-First Search (BFS) visited table takes O(N) = 2^{O(s(n))} bits, which exceeds polynomial space.',
      'Observe: CAN-REACH(C₀, C₇, 8) tries midpoint C_m, recurses on LEFT (C₀ → C_m, 4 steps), then OVERWRITES the left sub-stack with RIGHT (C_m → C₇, 4 steps). Active recursion depth is log₂(8) = 3 = O(s(n)), and each frame stores (u, v, k, m) in O(s(n)) bits.',
      'Explain: Depth O(s(n)) × O(s(n)) bits per frame = O(s(n)²) deterministic space—proving PSPACE = NPSPACE at the cost of 2^{O(s²)} deterministic time!',
    ],
    verdict: 'O(s(n)) active stack frames × O(s(n)) bits/frame = O(s(n)²) total deterministic space',
  },
  'immerman-counting': {
    id: 'immerman-counting',
    shortLabel: '2. Immerman–Szelepcsényi (NL)',
    title: 'Immerman–Szelepcsényi Theorem (NL = co-NL): Inductive Reachability Counting',
    badgeText: '5-Node Directed Graph · O(log n) Work Tape · Verify t ∉ R₃',
    topPill: 'Goal: Prove t (Node 4) is NOT reachable from s (Node 0) using only O(log n) bits (no visited bitset!)',
    bottomPill: 'Inductive invariant: Knowing exact c_d = |R_d| lets an NTM verify non-membership in R_{d+1}',
    questionStem:
      'Predict: An NTM with only O(log n) space cannot store the set of visited vertices R_d of size up to n. How does Immerman–Szelepcsényi’s inductive counting prove NL = co-NL without a bitset?',
    options: [
      { id: 'log-count-inductive', label: 'Compute exact count c_d = |R_d| iteratively in O(log n) bits' },
      { id: 's-frames-s2-bits', label: 'Run Savitch recursion in O(log² n) bits' },
      { id: 'exp-frames', label: 'Enumerate all 2^n paths and store them on the work tape' },
      { id: 'ph-sigma2', label: 'Guess a polynomial-size circuit for PATH' },
    ],
    truth: 'log-count-inductive',
    stepSummaries: [
      'Examine the 5-node graph: s = v₀ reaches v₁, v₂ (at d=1) and v₃ (at d=2), while v₄ = t is disconnected. We only have O(log n) counter registers.',
      'Observe: Starting from c₀ = 1 ({v₀}), to compute c_{d+1} from c_d the NTM loops v = 0..n−1, nondeterministically enumerates all c_d nodes u ∈ R_d (verifying each guess in ≤ d steps and rejecting if any fails!), and checks if u = v or (u,v) ∈ E. Exact count c_d certifies nothing was skipped!',
      'Explain: Once c_{n−1} = |R_{n−1}| is known, a final pass guesses all c_{n−1} reachable vertices in ascending order, confirms none equals t, and accepts t ∉ PATH—proving NL = co-NL.',
    ],
    verdict: 'Inductive counting stores only O(log n)-bit vertex IDs and exact counts c_d to certify t ∉ R_{n−1}',
  },
  'inclusion-collapse': {
    id: 'inclusion-collapse',
    shortLabel: '3. Inclusion Chain & Collapse',
    title: 'Complexity Inclusion Chain & Karp–Lipton Collapse (NP ⊆ P/poly ⇒ PH = Σ₂ᵖ)',
    badgeText: 'L ⊆ NL ⊆ P ⊆ NP ⊆ PH ⊆ PSPACE = IP ⊆ EXP ⊆ NEXP',
    topPill: 'Known strict separations (Hierarchy Theorems): L ⊊ PSPACE and P ⊊ EXP and NL ⊊ PSPACE',
    bottomPill: 'Collapse trigger: If NP has polynomial-size circuits (NP ⊆ P/poly), the entire PH collapses to Σ₂ᵖ',
    questionStem:
      'Predict: Under the Karp–Lipton Theorem, what happens to the infinite Polynomial Hierarchy (PH = ⋃_k Σ_kᵖ) if Nondeterministic Polynomial Time (NP) admits Polynomial-Size Boolean Circuits (NP ⊆ P/poly)?',
    options: [
      { id: 'ph-sigma2', label: 'PH collapses to the second level (PH = Σ₂ᵖ)' },
      { id: 's-frames-s2-bits', label: 'P immediately equals PSPACE' },
      { id: 'exp-frames', label: 'EXP collapses into L' },
      { id: 'log-count-inductive', label: 'PH strictly separates into infinitely many levels' },
    ],
    truth: 'ph-sigma2',
    stepSummaries: [
      'Inspect the inclusion chain from Deterministic Logarithmic Space (L) through Exponential Time (EXP), highlighting open gaps vs. proven strict separations.',
      'Observe: If NP ⊆ P/poly, a Σ₂ᵖ machine can EXISTENTIALLY guess a polynomial-size circuit C_n deciding SAT, and UNIVERSALLY check across all formulas φ (using SAT self-reducibility!) that C_n produces a valid satisfying assignment whenever φ ∈ SAT.',
      'Explain: Because Π₂ᵖ queries can now be simulated inside Σ₂ᵖ, every level Σ_kᵖ (k ≥ 3) collapses down to Σ₂ᵖ—strong evidence that NP ⊈ P/poly!',
    ],
    verdict: '∃ circuit C ∀ formulas (self-reducibility check) puts Π₂ᵖ inside Σ₂ᵖ, collapsing PH to Σ₂ᵖ',
  },
};

const PROOF_PRESETS: Record<ProofPresetId, ProofPreset> = {
  'sumcheck-ip': {
    id: 'sumcheck-ip',
    shortLabel: '1. Sum-Check (IP = PSPACE)',
    title: 'Sum-Check Protocol over Finite Field 𝔽₇: Arithmetizing Boolean Sums',
    badgeText: 'g(x₁, x₂) = 2x₁² + x₁x₂ + x₂ (mod 7) · Claimed S = 6',
    topPill: 'Honest Sum: g(0,0)+g(0,1)+g(1,0)+g(1,1) = 0 + 1 + 2 + 3 = 6 (mod 7)',
    bottomPill: 'Soundness: By Schwartz–Zippel, a wrong degree-d univariate polynomial agrees at ≤ d points in 𝔽₇',
    questionStem:
      'Predict: In Round 1 of Sum-Check over finite field 𝔽₇ with claimed sum S = 6, a cheating prover sends a degree-2 univariate polynomial g̃₁(X₁) ≠ g₁(X₁) that still satisfies g̃₁(0) + g̃₁(1) ≡ 6 (mod 7). What is the maximum probability that a random challenge r₁ ∈ 𝔽₇ fails to catch the lie?',
    options: [
      { id: 'two-sevenths', label: '≤ 2 / 7 (degree / |𝔽₇|)' },
      { id: 'half-prob', label: '≤ 1 / 2' },
      { id: 'seven-eighths', label: '≤ 7 / 8' },
      { id: 'ov-breaks-seth', label: '0 (Round 1 check always catches it)' },
    ],
    truth: 'two-sevenths',
    stepSummaries: [
      'Inspect the 2-variable Sum-Check table for g(x₁, x₂) = 2x₁² + x₁x₂ + x₂ (mod 7). True marginal polynomial is g₁(X₁) = 4X₁² + X₁ + 1.',
      'Observe: Round 1 checks g̃₁(0) + g̃₁(1) ≡ 6 (passes even for a cheat!). The verifier picks random r₁ = 3 ∈ 𝔽₇, sending a reduced claim S′ = g̃₁(3). Because g̃₁ − g₁ is a nonzero degree-2 polynomial, it has at most 2 roots in 𝔽₇, so Pr[g̃₁(r₁) = g₁(r₁)] ≤ 2/7!',
      'Explain: Round 2 reduces to evaluating g(r₁, r₂) directly at a single random point (3, 5). Shamir adds degree-reduction operators to keep intermediate polynomial degrees O(n) for TQBF, proving IP = PSPACE!',
    ],
    verdict: 'Two distinct degree-2 polynomials over 𝔽₇ agree on at most 2 of 7 points (Pr ≤ 2/7)',
  },
  'pcp-verifier': {
    id: 'pcp-verifier',
    shortLabel: '2. PCP 3-Bit Verifier & 7/8',
    title: 'Probabilistically Checkable Proof (PCP): 3-Bit Queries & MAX-3SAT 7/8 Barrier',
    badgeText: 'NP = PCP[O(log n), O(1)] · Completeness 1 · Soundness ≤ 7/8 + ε',
    topPill: 'Verifier flips r = O(log n) random coins to pick 1 clause/linear test, reading only q = 3 bits',
    bottomPill: 'Hardness of Approximation: Distinguishing 100%-SAT vs ≤(7/8 + ε)-SAT would decide NP in P!',
    questionStem:
      'Predict: A random assignment satisfies 7/8 of clauses in any 3-SAT formula. Given NP = PCP[O(log n), O(1)] with 3-bit Håstad tests (accepting valid proofs with probability 1 and unsatisfiable inputs with probability ≤ 7/8 + ε), what does approximating MAX-3SAT within factor (7/8 + ε) imply?',
    options: [
      { id: 'seven-eighths', label: 'P = NP (gap-preserving reduction decides SAT)' },
      { id: 'two-sevenths', label: 'Only that NL = co-NL' },
      { id: 'half-prob', label: 'A randomized 1/2-approximation suffices to break SETH' },
      { id: 'ov-breaks-seth', label: 'MAX-3SAT admits a PTAS for every ε > 0' },
    ],
    truth: 'seven-eighths',
    stepSummaries: [
      'Examine the PCP verifier model: instead of reading an entire n-bit certificate, the verifier hashes O(log n) random bits into 3 bit locations of an algebraically encoded proof π.',
      'Observe: Each 3-bit test becomes a 3-literal clause (or 3-XOR constraint). If φ ∈ SAT, 100% of verifier checks accept. If φ ∉ SAT, at most (7/8 + ε) of tests can be satisfied simultaneously by ANY proof string π!',
      'Explain: An efficient (7/8 + ε)-approximation for MAX-3SAT separates the 1 vs (7/8 + ε) gap in polynomial time—solving NP-Complete SAT and proving P = NP unless 7/8 is tight!',
    ],
    verdict: 'Gap 1 vs (7/8 + ε) from 3-bit PCP makes beating random 7/8 on MAX-3SAT NP-hard',
  },
  'seth-ov-edit': {
    id: 'seth-ov-edit',
    shortLabel: '3. SETH → OV → Edit Distance',
    title: 'Fine-Grained Complexity: Strong Exponential Time Hypothesis (SETH) Quadratic Lower Bounds',
    badgeText: 'k-SAT (n vars, m clauses) → Orthogonal Vectors (N = 2^{n/2}) → Edit Distance',
    topPill: 'Split-in-the-middle: Left n/2 vars → N = 2^{n/2} vectors in A; Right n/2 vars → N vectors in B',
    bottomPill: 'Gadget reduction: ⟨a, b⟩ = 0 iff combined assignment satisfies all m clauses ⇒ O(N^{2−δ}) breaks SETH!',
    questionStem:
      'Predict: Splitting n variables of a k-SAT formula into halves produces sets A, B of size N = 2^{n/2} for Orthogonal Vectors (OV), which then embeds into Edit Distance on strings of length Θ(N). What happens if someone discovers an O(L^{1.9}) Edit Distance algorithm?',
    options: [
      { id: 'ov-breaks-seth', label: 'Refutes SETH (solves k-SAT in O(2^{0.95n}) time)' },
      { id: 'two-sevenths', label: 'Proves P = NP via Cook–Levin' },
      { id: 'seven-eighths', label: 'Collapses PSPACE to L' },
      { id: 'half-prob', label: 'Only speeds up 3-SAT for constant m' },
    ],
    truth: 'ov-breaks-seth',
    stepSummaries: [
      'Inspect the split-and-list reduction: each left half-assignment becomes a binary vector a ∈ {0,1}^m where a_j = 1 iff clause j is NOT yet satisfied by the left half.',
      'Observe: A pair (a, b) satisfies ⟨a, b⟩ = 0 iff no clause j has both a_j = 1 and b_j = 1 (every clause is satisfied by at least one half!). Backurs–Indyk encode each vector into Edit Distance string gadgets of total length L = Θ(N·m).',
      'Explain: An O(L^{1.9}) Edit Distance solver runs in O((2^{n/2})^{1.9} · poly(m)) = O(2^{0.95n}) time for ALL constant k—directly refuting SETH!',
    ],
    verdict: 'O(L^{2−δ}) Edit Distance / OV implies O(2^{(1−δ/2)n}) k-SAT, refuting SETH',
  },
};

const STEP_LABELS = ['0. Predict', '1. Observe Trace', '2. Explain'] as const;

export function ComplexityHierarchyAndPcpLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('hierarchies');
  const [hierPresetId, setHierPresetId] = useState<HierarchyPresetId>('savitch-halving');
  const [proofPresetId, setProofPresetId] = useState<ProofPresetId>('sumcheck-ip');
  const [step, setStep] = useState<number>(0);
  const [hierPred, setHierPred] = useState<HierarchyPrediction | null>(null);
  const [proofPred, setProofPred] = useState<ProofPrediction | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const hierPreset = HIERARCHY_PRESETS[hierPresetId];
  const proofPreset = PROOF_PRESETS[proofPresetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.algo12-lab-anim',
        { opacity: 0.55, y: 5 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, step, hierPresetId, proofPresetId, reducedMotion] }
  );

  const switchMode = (next: LabMode) => {
    setMode(next);
    setStep(0);
    setHierPred(null);
    setProofPred(null);
  };

  const selectHierPreset = (id: HierarchyPresetId) => {
    setHierPresetId(id);
    setStep(0);
    setHierPred(null);
  };

  const selectProofPreset = (id: ProofPresetId) => {
    setProofPresetId(id);
    setStep(0);
    setProofPred(null);
  };

  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const hasPred = mode === 'hierarchies' ? hierPred !== null : proofPred !== null;
  const matched =
    mode === 'hierarchies' ? hierPred === hierPreset.truth : proofPred === proofPreset.truth;

  const bannerClass = !showExplain
    ? ''
    : !hasPred || matched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  const currentTopPill = mode === 'hierarchies' ? hierPreset.topPill : proofPreset.topPill;
  const currentBottomPill = mode === 'hierarchies' ? hierPreset.bottomPill : proofPreset.bottomPill;

  return (
    <CustomLab
      title="Interactive Lab: Complexity Hierarchies, Savitch Halving, Sum-Check, PCP & SETH"
      badge="Theory Lab · POE"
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
              setHierPred(null);
              setProofPred(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Mode Switcher + Step Pills */}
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
              className={`step-btn ${mode === 'hierarchies' ? 'active' : ''}`}
              onClick={() => switchMode('hierarchies')}
            >
              Mode A: Space, NL &amp; PH Hierarchies
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'ip-pcp-seth' ? 'active' : ''}`}
              onClick={() => switchMode('ip-pcp-seth')}
            >
              Mode B: IP Sum-Check, PCP &amp; SETH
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

        {/* Preset Selector */}
        <div className="step-pills">
          {mode === 'hierarchies'
            ? (Object.keys(HIERARCHY_PRESETS) as HierarchyPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${hierPresetId === id ? 'active' : ''}`}
                  onClick={() => selectHierPreset(id)}
                >
                  {HIERARCHY_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(PROOF_PRESETS) as ProofPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${proofPresetId === id ? 'active' : ''}`}
                  onClick={() => selectProofPreset(id)}
                >
                  {PROOF_PRESETS[id].shortLabel}
                </button>
              ))}
        </div>

        {/* Prediction Question Stem directly ABOVE Predict buttons */}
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
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', lineHeight: 1.45 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{mode === 'hierarchies' ? hierPreset.questionStem : proofPreset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'hierarchies'
              ? hierPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${hierPred === opt.id ? 'active' : ''}`}
                    onClick={() => setHierPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : proofPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${proofPred === opt.id ? 'active' : ''}`}
                    onClick={() => setProofPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        {/* Interactive Visualization SVG */}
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
              {mode === 'hierarchies' ? hierPreset.title : proofPreset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
              {mode === 'hierarchies' ? hierPreset.badgeText : proofPreset.badgeText}
            </span>
          </div>

          <svg
            viewBox="0 0 840 310"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive complexity theory trace for ${
              mode === 'hierarchies' ? hierPreset.title : proofPreset.title
            }`}
          >
            <defs>
              <marker
                id="algo12-lab-arr-accent"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker
                id="algo12-lab-arr-ok"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker
                id="algo12-lab-arr-warn"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
            </defs>

            {/* Outer Container */}
            <rect
              x="8"
              y="8"
              width="824"
              height="294"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            {/* Top Info Pill (well clear of content below) */}
            <rect
              x="22"
              y="18"
              width="796"
              height="26"
              rx="6"
              fill="var(--bg-subtle)"
              stroke="var(--border)"
            />
            <text
              x="420"
              y="35"
              textAnchor="middle"
              fontSize="10.2"
              fontFamily="var(--font-mono)"
              fontWeight="600"
              fill="var(--text-secondary)"
            >
              {currentTopPill}
            </text>

            {/* ================= MODE A: SAVITCH HALVING ================= */}
            {mode === 'hierarchies' && hierPresetId === 'savitch-halving' && (
              <g className="algo12-lab-anim">
                {/* Configuration Chain C0 .. C7 */}
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                  const x = 44 + i * 96;
                  const isStart = i === 0;
                  const isEnd = i === 7;
                  const isMid = showObserve && i === 4;
                  const isMid2 = showObserve && i === 2;
                  const fill = isStart
                    ? 'var(--accent-soft)'
                    : isEnd
                    ? 'var(--ok-soft)'
                    : isMid || isMid2
                    ? 'var(--warn-soft)'
                    : 'var(--bg-subtle)';
                  const stroke = isStart
                    ? 'var(--accent)'
                    : isEnd
                    ? 'var(--ok)'
                    : isMid || isMid2
                    ? 'var(--warn)'
                    : 'var(--border-strong)';
                  return (
                    <g key={i}>
                      {i < 7 && (
                        <line
                          x1={x + 58}
                          y1="86"
                          x2={x + 92}
                          y2="86"
                          stroke={showObserve ? 'var(--ok)' : 'var(--border-strong)'}
                          strokeWidth="1.6"
                          markerEnd={showObserve ? 'url(#algo12-lab-arr-ok)' : undefined}
                        />
                      )}
                      <rect x={x} y="66" width="58" height="40" rx="7" fill={fill} stroke={stroke} strokeWidth="1.6" />
                      <text
                        x={x + 29}
                        y="90"
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        C_{i}
                      </text>
                    </g>
                  );
                })}

                {/* Recursion Tree / Stack Frames */}
                <rect x="30" y="124" width="440" height="126" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="46" y="144" fontSize="10.5" fontWeight="700" fill="var(--accent)">
                  Active Call Stack (Depth = log₂ 8 = 3 frames; Left Reused Before Right!)
                </text>

                {[
                  {
                    lvl: 'Depth 0',
                    call: 'CAN-REACH(C₀, C₇, 8)  [try mid = C₄]',
                    color: 'accent',
                    y: 156,
                  },
                  {
                    lvl: 'Depth 1',
                    call: 'CAN-REACH(C₀, C₄, 4)  [try mid = C₂] → reuse for (C₄, C₇, 4)',
                    color: 'warn',
                    y: 184,
                  },
                  {
                    lvl: 'Depth 2',
                    call: 'CAN-REACH(C₀, C₂, 2)  [try mid = C₁] → base case edge check',
                    color: 'ok',
                    y: 212,
                  },
                ].map((f, idx) => (
                  <g key={f.lvl} opacity={showObserve ? 1 : idx === 0 ? 1 : 0.35}>
                    <rect
                      x="44"
                      y={f.y}
                      width="412"
                      height="22"
                      rx="5"
                      fill={`var(--${f.color}-soft)`}
                      stroke={`var(--${f.color}-border)`}
                    />
                    <text
                      x="54"
                      y={f.y + 15}
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fontWeight="700"
                      fill={`var(--${f.color})`}
                    >
                      {f.lvl}: {f.call}
                    </text>
                  </g>
                ))}

                {/* Right Box: Space Trade-off Summary */}
                <rect
                  x="488"
                  y="124"
                  width="324"
                  height="126"
                  rx="8"
                  fill={showExplain ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                  stroke={showExplain ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth="1.5"
                />
                <text x="650" y="145" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  Deterministic Space vs. Time Cost
                </text>
                <text x="650" y="168" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Frame size: (u, v, k, m) = O(s(n)) bits
                </text>
                <text x="650" y="189" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
                  Stack depth: log₂(2^{'{c·s(n)}'}) = O(s(n))
                </text>
                <text x="650" y="212" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Total Space = O(s(n)²) bits!' : 'Predict space from depth × frame'}
                </text>
                <text x="650" y="233" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Time blows up to 2^{'{O(s(n)²)}'} (recomputes subtrees)
                </text>
              </g>
            )}

            {/* ================= MODE A: IMMERMAN-SZELEPCSENYI ================= */}
            {mode === 'hierarchies' && hierPresetId === 'immerman-counting' && (
              <g className="algo12-lab-anim">
                {/* 5-node Graph on Left */}
                <rect x="28" y="56" width="380" height="194" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="44" y="76" fontSize="10.5" fontWeight="700" fill="var(--accent)">
                  Reachability Graph G (n = 5 vertices, s = v₀, target t = v₄)
                </text>

                {/* Edges */}
                <line x1="94" y1="138" x2="152" y2="104" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo12-lab-arr-ok)" />
                <line x1="94" y1="152" x2="152" y2="186" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo12-lab-arr-ok)" />
                <line x1="204" y1="104" x2="262" y2="138" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo12-lab-arr-ok)" />
                <line x1="204" y1="186" x2="262" y2="152" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo12-lab-arr-ok)" />

                {[
                  { id: 'v₀ (s)', x: 68, y: 145, d: 'd=0', tone: 'accent' },
                  { id: 'v₁', x: 178, y: 100, d: 'd=1', tone: 'ok' },
                  { id: 'v₂', x: 178, y: 190, d: 'd=1', tone: 'ok' },
                  { id: 'v₃', x: 288, y: 145, d: 'd=2', tone: 'ok' },
                  { id: 'v₄ (t)', x: 368, y: 145, d: 'unreach', tone: 'danger' },
                ].map((node) => (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="22"
                      fill={`var(--${node.tone}-soft)`}
                      stroke={`var(--${node.tone})`}
                      strokeWidth="1.7"
                    />
                    <text
                      x={node.x}
                      y={node.y + 3}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {node.id}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 34}
                      textAnchor="middle"
                      fontSize="8.8"
                      fontFamily="var(--font-mono)"
                      fill={`var(--${node.tone})`}
                    >
                      {showObserve ? node.d : '?'}
                    </text>
                  </g>
                ))}

                {/* Right: Inductive Counting Registers */}
                <rect x="424" y="56" width="390" height="194" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="440" y="76" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  O(log n)-Bit Work Tape Counters (No Bitset!)
                </text>

                {[
                  {
                    step: 'd = 0',
                    desc: 'c₀ = |R₀| = 1  ({v₀})',
                    tone: 'accent',
                    y: 90,
                  },
                  {
                    step: 'd = 1',
                    desc: 'Enumerate c₀=1 seed → finds v₀, v₁, v₂ ⇒ c₁ = 3',
                    tone: 'ok',
                    y: 126,
                  },
                  {
                    step: 'd = 2',
                    desc: 'Enumerate c₁=3 seeds → finds +v₃ ⇒ c₂ = 4 (v₄ skipped)',
                    tone: 'ok',
                    y: 162,
                  },
                  {
                    step: 'Final',
                    desc: 'Guess c₄=4 distinct u ∈ R₄: verify none = v₄ ⇒ ACCEPT t∉R!',
                    tone: 'warn',
                    y: 198,
                  },
                ].map((row, idx) => (
                  <g key={row.step} opacity={showObserve || idx === 0 ? 1 : 0.35}>
                    <rect
                      x="438"
                      y={row.y}
                      width="362"
                      height="28"
                      rx="5"
                      fill={`var(--${row.tone}-soft)`}
                      stroke={`var(--${row.tone}-border)`}
                    />
                    <text
                      x="448"
                      y={row.y + 18}
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fontWeight="700"
                      fill={`var(--${row.tone})`}
                    >
                      {row.step}: {row.desc}
                    </text>
                  </g>
                ))}
              </g>
            )}

            {/* ================= MODE A: INCLUSION COLLAPSE ================= */}
            {mode === 'hierarchies' && hierPresetId === 'inclusion-collapse' && (
              <g className="algo12-lab-anim">
                {[
                  { lbl: 'L', sub: 'O(log n) sp', x: 26, w: 68, tone: 'ok' },
                  { lbl: 'NL', sub: '= co-NL', x: 108, w: 72, tone: 'teal' },
                  { lbl: 'P', sub: 'poly time', x: 194, w: 70, tone: 'accent' },
                  { lbl: 'NP', sub: '∃ cert', x: 278, w: 74, tone: 'warn' },
                  { lbl: 'PH', sub: 'Σ₂ᵖ = PH?', x: 366, w: 94, tone: 'purple' },
                  { lbl: 'PSPACE', sub: '= IP = NPSPACE', x: 474, w: 122, tone: 'accent' },
                  { lbl: 'EXP', sub: 'P ⊊ EXP', x: 610, w: 88, tone: 'danger' },
                  { lbl: 'NEXP', sub: '⊈ ACC⁰', x: 712, w: 100, tone: 'danger' },
                ].map((c, idx, arr) => (
                  <g key={c.lbl}>
                    <rect
                      x={c.x}
                      y="64"
                      width={c.w}
                      height="64"
                      rx="8"
                      fill={`var(--${c.tone}-soft)`}
                      stroke={`var(--${c.tone})`}
                      strokeWidth="1.6"
                    />
                    <text
                      x={c.x + c.w / 2}
                      y="91"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {c.lbl}
                    </text>
                    <text
                      x={c.x + c.w / 2}
                      y="112"
                      textAnchor="middle"
                      fontSize="8.8"
                      fontFamily="var(--font-mono)"
                      fill={`var(--${c.tone})`}
                    >
                      {c.sub}
                    </text>
                    {idx < arr.length - 1 && (
                      <text
                        x={c.x + c.w + 7}
                        y="100"
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="700"
                        fill="var(--text-muted)"
                      >
                        ⊆
                      </text>
                    )}
                  </g>
                ))}

                {/* Karp-Lipton Collapse Diagram */}
                <rect
                  x="26"
                  y="148"
                  width="788"
                  height="102"
                  rx="8"
                  fill={showObserve ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
                  stroke={showObserve ? 'var(--purple)' : 'var(--border)'}
                  strokeWidth="1.5"
                />
                <text x="44" y="170" fontSize="10.8" fontWeight="700" fill="var(--purple)">
                  Karp–Lipton Trigger: Suppose NP ⊆ P/poly (Every input length n has a poly-size SAT circuit C_n)
                </text>
                <text x="44" y="192" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve
                    ? '1. ∃ C_n (poly bits) : guess the SAT solver circuit in the existential Σ₂ᵖ quantifier'
                    : '1. Predict what happens when a Σ₂ᵖ machine guesses circuit C_n...'}
                </text>
                <text x="44" y="212" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve
                    ? '2. ∀ φ (|φ| ≤ n) : use SAT self-reducibility (fix x₁=0/1) to verify C_n never lies!'
                    : '2. Can a ∀ quantifier verify a guessed circuit C_n works on ALL formulas?'}
                </text>
                <text x="44" y="234" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showExplain
                    ? 'Result: Π₂ᵖ ⊆ Σ₂ᵖ ⇒ ALL levels Σ_kᵖ, Π_kᵖ (k ≥ 3) collapse down to PH = Σ₂ᵖ!'
                    : 'Advance to Observe / Explain to verify the collapse level'}
                </text>
              </g>
            )}

            {/* ================= MODE B: SUM-CHECK ================= */}
            {mode === 'ip-pcp-seth' && proofPresetId === 'sumcheck-ip' && (
              <g className="algo12-lab-anim">
                {/* Truth table on Left */}
                <rect x="26" y="56" width="290" height="194" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="42" y="76" fontSize="10.2" fontWeight="700" fill="var(--accent)">
                  g(x₁, x₂) = 2x₁² + x₁x₂ + x₂ (mod 7)
                </text>
                {[
                  { pt: '(0, 0)', val: '0', y: 92 },
                  { pt: '(0, 1)', val: '1', y: 120 },
                  { pt: '(1, 0)', val: '2', y: 148 },
                  { pt: '(1, 1)', val: '3', y: 176 },
                ].map((r) => (
                  <g key={r.pt}>
                    <rect x="40" y={r.y} width="262" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                    <text x="54" y={r.y + 15} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
                      g{r.pt} = {r.val}
                    </text>
                  </g>
                ))}
                <text x="44" y="222" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  True Sum S = 0 + 1 + 2 + 3 = 6 (mod 7)
                </text>
                <text x="44" y="240" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Honest g₁(X₁) = 4X₁² + X₁ + 1 (deg 2)
                </text>

                {/* Right: Prover <-> Verifier Protocol Rounds */}
                <rect x="334" y="56" width="480" height="194" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="350" y="76" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  Interactive Sum-Check Rounds (Prover P ↔ Verifier V)
                </text>

                {[
                  {
                    lbl: 'Round 1 (P → V)',
                    msg: 'Send g̃₁(X₁) of deg ≤ 2. V checks g̃₁(0)+g̃₁(1) ≡ 6 (mod 7).',
                    tone: 'accent',
                    y: 88,
                  },
                  {
                    lbl: 'Challenge (V → P)',
                    msg: showObserve
                      ? 'V picks random r₁ = 3 ∈ 𝔽₇! Cheat survives iff g̃₁(3) = g₁(3) (Pr ≤ 2/7).'
                      : 'V samples uniform r₁ ∈ 𝔽₇ and sends to Prover...',
                    tone: 'warn',
                    y: 126,
                  },
                  {
                    lbl: 'Round 2 (P → V)',
                    msg: showObserve
                      ? 'Send g̃₂(X₂) = g(3, X₂) = 4X₂ + 4. V checks g̃₂(0)+g̃₂(1) ≡ g̃₁(3) (mod 7).'
                      : 'Prover sends univariate g̃₂(X₂) for fixed r₁...',
                    tone: 'teal',
                    y: 164,
                  },
                  {
                    lbl: 'Oracle Eval (V)',
                    msg: showExplain
                      ? 'V picks r₂ = 5 ∈ 𝔽₇ and directly checks g(3, 5) = 38 ≡ 3 ≡ g̃₂(5)!'
                      : 'Final single-point evaluation catches mismatch with high prob.',
                    tone: 'ok',
                    y: 202,
                  },
                ].map((stepBox, idx) => (
                  <g key={stepBox.lbl} opacity={showObserve || idx === 0 ? 1 : 0.4}>
                    <rect
                      x="348"
                      y={stepBox.y}
                      width="452"
                      height="30"
                      rx="5"
                      fill={`var(--${stepBox.tone}-soft)`}
                      stroke={`var(--${stepBox.tone}-border)`}
                    />
                    <text
                      x="358"
                      y={stepBox.y + 19}
                      fontSize="9.3"
                      fontFamily="var(--font-mono)"
                      fontWeight="600"
                      fill="var(--text)"
                    >
                      {stepBox.lbl}: {stepBox.msg}
                    </text>
                  </g>
                ))}
              </g>
            )}

            {/* ================= MODE B: PCP VERIFIER ================= */}
            {mode === 'ip-pcp-seth' && proofPresetId === 'pcp-verifier' && (
              <g className="algo12-lab-anim">
                {/* Random coins */}
                <rect x="28" y="66" width="190" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
                <text x="123" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  r ∈ {'{0,1}'}^O(log n)
                </text>
                <text x="123" y="112" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  Picks 1 of poly(n) tests
                </text>
                <text x="123" y="128" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  O(log n) random coins
                </text>

                {/* Proof tape */}
                <rect x="28" y="160" width="510" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="44" y="182" fontSize="10.2" fontWeight="700" fill="var(--text)">
                  Encoded Proof π (Polynomial Length; Only 3 Bits Queried!)
                </text>
                {Array.from({ length: 12 }).map((_, idx) => {
                  const queried = idx === 2 || idx === 6 || idx === 10;
                  const bx = 44 + idx * 40;
                  return (
                    <g key={idx}>
                      <rect
                        x={bx}
                        y="196"
                        width="32"
                        height="34"
                        rx="5"
                        fill={queried && showObserve ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
                        stroke={queried && showObserve ? 'var(--warn)' : 'var(--border)'}
                        strokeWidth={queried && showObserve ? 2 : 1.2}
                      />
                      <text
                        x={bx + 16}
                        y="217"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={queried && showObserve ? 'var(--warn)' : 'var(--text-secondary)'}
                      >
                        {idx % 2 === 0 ? '1' : '0'}
                      </text>
                    </g>
                  );
                })}

                {/* Arrows into 3-bit verifier */}
                <line x1="218" y1="102" x2="572" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo12-lab-arr-accent)" />
                <line x1="538" y1="202" x2="572" y2="176" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#algo12-lab-arr-warn)" />

                {/* 3-Bit Verifier Box */}
                <rect
                  x="578"
                  y="66"
                  width="234"
                  height="178"
                  rx="8"
                  fill={showExplain ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                  stroke={showExplain ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth="1.6"
                />
                <text x="695" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                  3-Bit PCP Verifier V^π(x)
                </text>
                <text x="695" y="116" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Queries: π[i₁], π[i₂], π[i₃]
                </text>
                <text x="695" y="140" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                  If x ∈ L: Pr[Accept] = 1
                </text>
                <text x="695" y="162" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
                  If x ∉ L: Pr[Accept] ≤ 7/8 + ε
                </text>
                <rect x="594" y="180" width="202" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="695" y="200" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
                  {showObserve ? 'Each check = 3-SAT clause!' : 'Predict MAX-3SAT implication'}
                </text>
                <text x="695" y="217" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showExplain ? '(7/8 + ε)-approx ⇒ P = NP' : 'Constant queries, poly(n) clauses'}
                </text>
              </g>
            )}

            {/* ================= MODE B: SETH -> OV -> EDIT DISTANCE ================= */}
            {mode === 'ip-pcp-seth' && proofPresetId === 'seth-ov-edit' && (
              <g className="algo12-lab-anim">
                {/* Stage 1: k-SAT */}
                <rect x="24" y="64" width="220" height="178" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
                <text x="134" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
                  1. k-SAT Instance Φ
                </text>
                <text x="134" y="112" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  n variables, m clauses
                </text>
                <text x="134" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Split into n/2 + n/2 halves
                </text>
                <rect x="40" y="156" width="188" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
                <text x="134" y="180" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  SETH Hypothesis:
                </text>
                <text x="134" y="200" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {"No O(2^{(1−δ)n}) algo ∀ k"}
                </text>

                <line x1="244" y1="153" x2="294" y2="153" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo12-lab-arr-accent)" />

                {/* Stage 2: Orthogonal Vectors */}
                <rect x="300" y="64" width="242" height="178" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
                <text x="421" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
                  2. Orthogonal Vectors (OV)
                </text>
                <text x="421" y="112" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  |A| = |B| = N = 2^{'{n/2}'} in {'{0,1}'}^m
                </text>
                <text x="421" y="134" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  a_j = 1 iff left misses clause j
                </text>
                <rect x="316" y="156" width="210" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
                <text x="421" y="180" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? '∃(a,b): ⟨a, b⟩ = 0 ⇔ Φ ∈ SAT' : 'Pairwise dot-product check'}
                </text>
                <text x="421" y="200" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
                  O(N^{'{2−δ}'}) ⇒ O(2^{'{(1−δ/2)n}'})
                </text>

                <line x1="542" y1="153" x2="592" y2="153" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo12-lab-arr-ok)" />

                {/* Stage 3: Edit Distance / LCS */}
                <rect x="598" y="64" width="216" height="178" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                <text x="706" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
                  3. Edit Distance / LCS
                </text>
                <text x="706" y="112" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  Strings S_A, S_B of length L = Θ(N·m)
                </text>
                <text x="706" y="134" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Vector gadgets align cheaply
                </text>
                <rect x="614" y="156" width="184" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                <text x="706" y="180" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showExplain ? 'O(L^{1.9}) ⇒ O(2^{0.95n})!' : 'Lower bound: L^{2−o(1)}'}
                </text>
                <text x="706" y="200" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showExplain ? 'Breaks SETH!' : 'O(L²) DP is conditionally tight'}
                </text>
              </g>
            )}

            {/* Bottom Invariant Pill */}
            <rect
              x="22"
              y="264"
              width="796"
              height="28"
              rx="6"
              fill={showExplain ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={showExplain ? 'var(--ok-border)' : 'var(--border)'}
            />
            <text
              x="420"
              y="282"
              textAnchor="middle"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fontWeight="600"
              fill={showExplain ? 'var(--ok)' : 'var(--text-secondary)'}
            >
              {currentBottomPill}
            </text>
          </svg>
        </div>

        {/* Step Narrative Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showExplain && hasPred && !matched ? (
              <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <CheckCircle2 size={17} style={{ color: showExplain ? 'var(--ok)' : 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.84rem', lineHeight: 1.48 }}>
              <strong>{STEP_LABELS[step]}: </strong>
              {mode === 'hierarchies' ? hierPreset.stepSummaries[step] : proofPreset.stepSummaries[step]}
              {showExplain && (
                <div style={{ marginTop: '0.3rem', fontWeight: 600 }}>
                  {hasPred
                    ? matched
                      ? `Prediction matched! `
                      : `Prediction differed — `
                    : `Verdict: `}
                  {mode === 'hierarchies' ? hierPreset.verdict : proofPreset.verdict}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
