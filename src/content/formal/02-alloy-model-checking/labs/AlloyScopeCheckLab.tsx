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
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'scope-cliff' | 'vacuous-fact' | 'symmetry-sbp' | 'ic3-pdr-unbounded';
type PredictionChoice = 'proven-safe' | 'false-safety' | 'counterexample';

interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
}

interface GraphEdge {
  from: string;
  to: string;
  label?: string;
  tone?: 'accent' | 'danger' | 'ok' | 'muted';
}

interface MatrixCell {
  row: string;
  col: string;
  val: '0' | '1' | 'x';
  highlight?: 'ok' | 'danger' | 'warn';
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  engineBadge: string;
  alloySnippet: string[];
  predictionQuestion: string;
  truth: PredictionChoice;
  nodes: GraphNode[];
  edges: GraphEdge[];
  matrixTitle: string;
  matrixHeaders: string[];
  matrixRows: MatrixCell[][];
  metrics: {
    label: string;
    value: string;
    tone: 'accent' | 'ok' | 'warn' | 'danger';
  }[];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'scope-cliff': {
    id: 'scope-cliff',
    shortLabel: '1. Scope k=3 vs k=4 Cliff',
    title: 'Ring Leader Election: check NoTwoLeaders for 3',
    engineBadge: 'Kodkod SAT · Scope k = 3',
    alloySnippet: [
      'sig Node { succ: one Node, leader: lone Node }',
      'fact { all n: Node | some m: n.^succ | m in leader }',
      'assert NoTwoLeaders { lone leader }',
      'check NoTwoLeaders for 3  -- Bug requires 4 nodes!',
    ],
    predictionQuestion:
      "A ring election bug creates 2 leaders only when two disjoint 2-node cycles form (minimum 4 nodes). What happens when you run 'check NoTwoLeaders for 3'?",
    truth: 'false-safety',
    nodes: [
      { id: 'n0', label: 'N0 (L)', x: 150, y: 74, tone: 'ok' },
      { id: 'n1', label: 'N1', x: 236, y: 158, tone: 'accent' },
      { id: 'n2', label: 'N2', x: 64, y: 158, tone: 'accent' },
    ],
    edges: [
      { from: 'n0', to: 'n1', tone: 'accent' },
      { from: 'n1', to: 'n2', tone: 'accent' },
      { from: 'n2', to: 'n0', tone: 'accent' },
    ],
    matrixTitle: 'Kodkod 3x3 Matrix for succ (k = 3)',
    matrixHeaders: ['N0', 'N1', 'N2'],
    matrixRows: [
      [
        { row: 'N0', col: 'N0', val: '0' },
        { row: 'N0', col: 'N1', val: '1', highlight: 'ok' },
        { row: 'N0', col: 'N2', val: '0' },
      ],
      [
        { row: 'N1', col: 'N0', val: '0' },
        { row: 'N1', col: 'N1', val: '0' },
        { row: 'N1', col: 'N2', val: '1', highlight: 'ok' },
      ],
      [
        { row: 'N2', col: 'N0', val: '1', highlight: 'ok' },
        { row: 'N2', col: 'N1', val: '0' },
        { row: 'N2', col: 'N2', val: '0' },
      ],
    ],
    metrics: [
      { label: 'SAT Vars (succ + leader)', value: '12 vars', tone: 'accent' },
      { label: 'k = 3 Result', value: 'UNSAT (0 bugs)', tone: 'warn' },
      { label: 'k = 4 Result', value: 'SAT (2 cycles!)', tone: 'danger' },
    ],
    stepSummaries: [
      "Inspect the Alloy assertion 'check NoTwoLeaders for 3'. Predict whether passing at scope k = 3 proves the ring protocol is safe for all ring sizes.",
      "Kodkod fixes universe {N0, N1, N2} and compiles 'succ' into a 3x3 Boolean matrix (9 vars) plus 'leader' (3 vars) in Conjunctive Normal Form (CNF).",
      'With 3 nodes, two disjoint cycles of size >= 2 cannot fit (2 + 2 = 4 > 3), so every valid 3-node graph collapses to 1 cycle or a 1-node self-loop.',
      "False sense of safety! 'check ... for 3' returns UNSAT (passes), missing the real 4-node split-ring counterexample ({N0<->N1}, {N2<->N3}). Bounded SAT only falsifies within scope k.",
    ],
    verdictDetail:
      'UNSAT at k = 3 does NOT prove unbounded safety: split-ring bug appears at k = 4 (two disjoint 2-cycles).',
  },
  'vacuous-fact': {
    id: 'vacuous-fact',
    shortLabel: '2. Vacuous Fact Trap',
    title: 'Over-Constrained Access Control: Vacuous Assertion Pass',
    engineBadge: 'Kodkod SAT · Vacuity Check',
    alloySnippet: [
      'sig User { role: one Role }',
      'fact { all u: User | some u.role }',
      'fact { no role }  -- Contradicts fact 1 for User != empty!',
      'assert NoAdminLeak { no u: User | u.role = Admin }',
    ],
    predictionQuestion:
      "With User forced non-empty (some User), fact 1 requires every User to have a role, while fact 2 forces role empty. What does 'check NoAdminLeak for 4' report?",
    truth: 'false-safety',
    nodes: [
      { id: 'u0', label: 'User0', x: 78, y: 84, tone: 'danger' },
      { id: 'u1', label: 'User1', x: 78, y: 158, tone: 'danger' },
      { id: 'r0', label: 'Admin', x: 226, y: 120, tone: 'warn' },
    ],
    edges: [],
    matrixTitle: 'Contradictory CNF Bounds (User != empty)',
    matrixHeaders: ['Admin', 'Guest'],
    matrixRows: [
      [
        { row: 'U0', col: 'Admin', val: '0', highlight: 'danger' },
        { row: 'U0', col: 'Guest', val: '0', highlight: 'danger' },
      ],
      [
        { row: 'U1', col: 'Admin', val: '0', highlight: 'danger' },
        { row: 'U1', col: 'Guest', val: '0', highlight: 'danger' },
      ],
    ],
    metrics: [
      { label: 'Valid Worlds (facts)', value: '0 instances!', tone: 'danger' },
      { label: 'assert Counterexamples', value: '0 (UNSAT)', tone: 'warn' },
      { label: 'Fix: run {} for 4', value: 'Catches vacuity', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the two fact blocks and assert NoAdminLeak. Predict whether check NoAdminLeak for 4 means your policy prevents admin leaks.',
      'Kodkod conjoins all fact clauses with not(NoAdminLeak) into one Boolean satisfiability (SAT) formula.',
      "Because 'some u.role' AND 'no role' are contradictory when User is non-empty, the fact clauses ALONE are already unsatisfiable (0 models exist)!",
      "Vacuous pass! False implies anything, so EVERY assertion passes trivially on an empty model space. Always run 'run {} for 4' (sanity witness) before trusting check.",
    ],
    verdictDetail:
      'Vacuous pass: facts have 0 satisfying instances, so check returns UNSAT regardless of whether the security invariant is true.',
  },
  'symmetry-sbp': {
    id: 'symmetry-sbp',
    shortLabel: '3. Symmetry Breaking (SBP)',
    title: 'Deadlock Graph Search: Isomorphism Pruning with SBP',
    engineBadge: 'Kodkod SAT · Lex-Leader SBP',
    alloySnippet: [
      'sig Proc { waits: lone Proc }',
      'pred Cycle { some p: Proc | p in p.^waits }',
      'assert Acyclic { not Cycle }',
      'check Acyclic for 4  -- 4! = 24 atom permutations',
    ],
    predictionQuestion:
      "A deadlock cycle P0 -> P1 -> P0 exists in a 4-process universe. What does 'check Acyclic for 4' produce, and how do Symmetry-Breaking Predicates (SBP) affect the search?",
    truth: 'counterexample',
    nodes: [
      { id: 'p0', label: 'P0', x: 84, y: 76, tone: 'danger' },
      { id: 'p1', label: 'P1', x: 222, y: 76, tone: 'danger' },
      { id: 'p2', label: 'P2', x: 84, y: 158, tone: 'accent' },
      { id: 'p3', label: 'P3', x: 222, y: 158, tone: 'accent' },
    ],
    edges: [
      { from: 'p0', to: 'p1', tone: 'danger' },
      { from: 'p1', to: 'p0', tone: 'danger' },
    ],
    matrixTitle: 'Canonical Lex-Leader Matrix (SBP Active)',
    matrixHeaders: ['P0', 'P1', 'P2', 'P3'],
    matrixRows: [
      [
        { row: 'P0', col: 'P0', val: '0' },
        { row: 'P0', col: 'P1', val: '1', highlight: 'danger' },
        { row: 'P0', col: 'P2', val: '0' },
        { row: 'P0', col: 'P3', val: '0' },
      ],
      [
        { row: 'P1', col: 'P0', val: '1', highlight: 'danger' },
        { row: 'P1', col: 'P1', val: '0' },
        { row: 'P1', col: 'P2', val: '0' },
        { row: 'P1', col: 'P3', val: '0' },
      ],
      [
        { row: 'P2', col: 'P0', val: '0' },
        { row: 'P2', col: 'P1', val: '0' },
        { row: 'P2', col: 'P2', val: '0' },
        { row: 'P2', col: 'P3', val: '0' },
      ],
      [
        { row: 'P3', col: 'P0', val: '0' },
        { row: 'P3', col: 'P1', val: '0' },
        { row: 'P3', col: 'P2', val: '0' },
        { row: 'P3', col: 'P3', val: '0' },
      ],
    ],
    metrics: [
      { label: 'Raw Permutations (4!)', value: '24 graphs', tone: 'warn' },
      { label: 'With SBP Lex-Leader', value: '1 canonical', tone: 'ok' },
      { label: 'SAT Verdict', value: 'Counterexample!', tone: 'danger' },
    ],
    stepSummaries: [
      'Inspect assert Acyclic on 4 unnamed processes {P0, P1, P2, P3}. Predict the solver verdict and whether SBP eliminates any real bugs.',
      'Atoms in sig Proc are interchangeable: swapping labels P0..P3 yields 4! = 24 isomorphic copies of any wait-for graph.',
      'Kodkod injects Symmetry-Breaking Predicates (SBP) enforcing lexicographic order on matrix rows, pruning 23 redundant permutations while keeping >= 1 representative per equivalence class.',
      'Counterexample found! Solver returns the canonical 2-cycle P0 <-> P1 immediately. SBP is sound and complete for bounded scope: it never hides a real bug.',
    ],
    verdictDetail:
      'Counterexample P0 -> P1 -> P0 found! SBP collapses 24 isomorphic labelings into 1 canonical representative.',
  },
  'ic3-pdr-unbounded': {
    id: 'ic3-pdr-unbounded',
    shortLabel: '4. Unbounded IC3 / PDR Proof',
    title: 'Mutual Exclusion Safety: IC3/PDR Inductive Frame Convergence',
    engineBadge: 'IC3 / PDR · Unbounded SAT',
    alloySnippet: [
      'Init: (pc0 = Idle) and (pc1 = Idle) and (lock = 0)',
      'Trans: Idle -> Wait -> Crit (if lock=0 set lock=1) -> Idle',
      'Prop P: not (pc0 = Crit and pc1 = Crit)',
      'Engine: IC3 / Property-Directed Reachability (unbounded)',
    ],
    predictionQuestion:
      'Bounded Model Checking (BMC) checks depths 0..k. How does IC3 / Property-Directed Reachability (PDR) verify Prop P across ALL unbounded execution depths?',
    truth: 'proven-safe',
    nodes: [
      { id: 'f0', label: 'F0: Init', x: 74, y: 74, tone: 'accent' },
      { id: 'f1', label: 'F1: lock=1', x: 220, y: 74, tone: 'purple' },
      { id: 'f2', label: 'F2 = F1!', x: 147, y: 158, tone: 'ok' },
    ],
    edges: [
      { from: 'f0', to: 'f1', tone: 'accent' },
      { from: 'f1', to: 'f2', tone: 'ok' },
    ],
    matrixTitle: 'IC3 Frame Clauses (Relative Inductiveness)',
    matrixHeaders: ['Frame', 'Learned Clause', 'Fixed?'],
    matrixRows: [
      [
        { row: 'F0', col: 'Frame', val: '1', highlight: 'ok' },
        { row: 'F0', col: 'Clause', val: '1' },
        { row: 'F0', col: 'Fixed', val: '0' },
      ],
      [
        { row: 'F1', col: 'Frame', val: '1', highlight: 'ok' },
        { row: 'F1', col: 'Clause', val: '1', highlight: 'ok' },
        { row: 'F1', col: 'Fixed', val: '0' },
      ],
      [
        { row: 'F2', col: 'Frame', val: '1', highlight: 'ok' },
        { row: 'F2', col: 'Clause', val: '1', highlight: 'ok' },
        { row: 'F2', col: 'Fixed', val: '1', highlight: 'ok' },
      ],
    ],
    metrics: [
      { label: 'BMC at depth k=8', value: 'Safe <= 8 only', tone: 'warn' },
      { label: 'IC3 Frame Fixed-Point', value: 'F2 == F1', tone: 'ok' },
      { label: 'Unbounded Proof', value: 'ALL depths!', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the 2-process mutex transition system and safety property P. Predict what IC3/PDR achieves when frames converge.',
      'IC3 maintains over-approximate step-bounded frames F0 <= F1 <= ... <= Fk where every frame satisfies P and transitions stay inside the next frame.',
      'When candidate bad state (Crit, Crit) tries to reach F1, a 1-step SAT query learns the blocking clause !(pc0=Crit & lock=0) and generalizes it inductively.',
      "Proven Safe for ALL depths! Once two adjacent frames match (F2 == F1), F1 is an inductive invariant (Init => F1, F1 & T => F1', F1 => P), giving an unbounded proof without unrolling.",
    ],
    verdictDetail:
      'Proven Safe unconditionally! Frame convergence F2 == F1 synthesizes an inductive invariant covering all reachable depths.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Encode / Frames',
  '3. Solver Search',
  '4. Verdict & Proof Scope',
] as const;

export function AlloyScopeCheckLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('scope-cliff');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [sbpEnabled, setSbpEnabled] = useState<boolean>(true);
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
        '.alloy-anim-target',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, sbpEnabled, reducedMotion] }
  );

  const showEncoding = step >= 1;
  const showSearch = step >= 2;
  const showVerdict = step >= 3;

  const truthLabels: Record<PredictionChoice, string> = {
    'proven-safe': 'Proven Safe (Unbounded)',
    'false-safety': 'Passes Scope Only (Misses Bug / Vacuous)',
    counterexample: 'Counterexample Found',
  };

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'proven-safe'
    ? 'lab-banner--ok'
    : preset.truth === 'false-safety'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  const nodeColor = (tone: GraphNode['tone']) => {
    switch (tone) {
      case 'ok':
        return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
      case 'warn':
        return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
      case 'danger':
        return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
      case 'purple':
        return { fill: 'var(--purple-soft)', stroke: 'var(--purple)' };
      default:
        return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
    }
  };

  return (
    <CustomLab
      title="Interactive Lab: Alloy Scopes, Symmetry Breaking & Unbounded IC3/PDR"
      badge="Model Finder · POE"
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

          {presetId === 'symmetry-sbp' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                SBP:
              </span>
              <button
                type="button"
                className={`step-btn ${sbpEnabled ? 'active' : ''}`}
                onClick={() => setSbpEnabled(true)}
              >
                SBP ON (1 class)
              </button>
              <button
                type="button"
                className={`step-btn ${!sbpEnabled ? 'active' : ''}`}
                onClick={() => setSbpEnabled(false)}
              >
                SBP OFF (24x perms)
              </button>
            </div>
          )}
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
              style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(['proven-safe', 'false-safety', 'counterexample'] as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {truthLabels[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Dual Pane Visualization: Relational Instance Graph + Boolean Matrix / Frame State */}
        <div className="lab-grid-2">
          {/* Left: Alloy Spec + Atom/State Graph SVG */}
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <strong className="mono" style={{ fontSize: '0.76rem', color: 'var(--text)' }}>
                {preset.title}
              </strong>
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent)' }}>
                {preset.engineBadge}
              </span>
            </div>

            <pre
              className="mono"
              style={{
                margin: '0 0 0.5rem',
                padding: '0.45rem 0.6rem',
                background: 'var(--bg-code)',
                borderRadius: 6,
                fontSize: '0.72rem',
                lineHeight: 1.45,
                overflowX: 'auto',
              }}
            >
              <code>{preset.alloySnippet.join('\n')}</code>
            </pre>

            <svg
              viewBox="0 0 300 212"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 300, margin: '0 auto' }}
              role="img"
              aria-label={`Relational instance graph for ${preset.title}`}
            >
              <defs>
                <marker id="alloy-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="alloy-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
                <marker id="alloy-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              <rect x="6" y="6" width="288" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="150" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showSearch ? 'Solver Candidate Instance / Frames' : 'Bounded Atom Universe (Step 0)'}
              </text>

              {/* Edges */}
              {showSearch &&
                preset.edges.map((e, i) => {
                  const src = preset.nodes.find((n) => n.id === e.from);
                  const dst = preset.nodes.find((n) => n.id === e.to);
                  if (!src || !dst) return null;
                  const dx = dst.x - src.x;
                  const dy = dst.y - src.y;
                  const len = Math.hypot(dx, dy) || 1;
                  const pad = Math.abs(dx) > Math.abs(dy) ? 44 : 30;
                  const x1 = src.x + (dx / len) * pad;
                  const y1 = src.y + (dy / len) * pad;
                  const x2 = dst.x - (dx / len) * pad;
                  const y2 = dst.y - (dy / len) * pad;
                  // Slight curve offset so bidirectional edges (P0 <-> P1) do not overlap
                  const nx = (-dy / len) * 10;
                  const ny = (dx / len) * 10;
                  const cx = (x1 + x2) / 2 + nx;
                  const cy = (y1 + y2) / 2 + ny;
                  const strokeColor =
                    e.tone === 'danger' ? 'var(--danger)' : e.tone === 'ok' ? 'var(--ok)' : 'var(--accent)';
                  const markerId =
                    e.tone === 'danger'
                      ? 'url(#alloy-arr-danger)'
                      : e.tone === 'ok'
                      ? 'url(#alloy-arr-ok)'
                      : 'url(#alloy-arr-accent)';
                  return (
                    <path
                      key={`edge-${i}`}
                      className="alloy-anim-target"
                      d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="2"
                      markerEnd={markerId}
                    />
                  );
                })}

              {/* Nodes */}
              {preset.nodes.map((n) => {
                const colors = nodeColor(showSearch ? n.tone : 'accent');
                return (
                  <g key={n.id} className="alloy-anim-target">
                    <rect
                      x={n.x - 42}
                      y={n.y - 16}
                      width="84"
                      height="32"
                      rx="8"
                      fill={colors.fill}
                      stroke={colors.stroke}
                      strokeWidth="1.7"
                    />
                    <text
                      x={n.x}
                      y={n.y + 4}
                      textAnchor="middle"
                      fontSize="10.2"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {n.label}
                    </text>
                  </g>
                );
              })}

              {/* Bottom caption inside SVG, clear of nodes */}
              <text x="150" y="196" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {presetId === 'vacuous-fact' && showSearch
                  ? '0 valid worlds satisfy both facts (UNSAT!)'
                  : presetId === 'symmetry-sbp' && showSearch
                  ? sbpEnabled
                    ? 'SBP keeps canonical P0 <-> P1 (1/24)'
                    : 'No SBP: 24 isomorphic permutations!'
                  : presetId === 'scope-cliff' && showSearch
                  ? 'k=3 fits 1 cycle; k=4 allows 2 cycles!'
                  : presetId === 'ic3-pdr-unbounded' && showSearch
                  ? 'Inductive fixed point F2 == F1 reached'
                  : 'Advance steps to trace SAT / IC3 encoding'}
              </text>
            </svg>
          </div>

          {/* Right: Boolean Matrix / Frame Clauses + Metrics */}
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: 0 }}>
            <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text)' }}>
              {preset.matrixTitle}
            </div>

            <div style={{ opacity: showEncoding ? 1 : 0.45, transition: 'opacity 0.2s' }}>
              <table className="state-trace-table" style={{ fontSize: '0.75rem' }}>
                <thead>
                  <tr>
                    <th>Atom / Step</th>
                    {preset.matrixHeaders.map((h) => (
                      <th key={h} className="mono">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {preset.matrixRows.map((row, rIdx) => (
                    <tr key={`row-${rIdx}`} className="alloy-anim-target">
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {row[0]?.row}
                      </td>
                      {row.map((cell, cIdx) => {
                        const cellColor =
                          !showSearch || !cell.highlight
                            ? 'var(--text-secondary)'
                            : cell.highlight === 'ok'
                            ? 'var(--ok)'
                            : cell.highlight === 'danger'
                            ? 'var(--danger)'
                            : 'var(--warn)';
                        return (
                          <td
                            key={`c-${rIdx}-${cIdx}`}
                            className="mono"
                            style={{ fontWeight: cell.highlight && showSearch ? 700 : 400, color: cellColor }}
                          >
                            {showEncoding ? cell.val : '?'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.4rem', marginTop: 'auto' }}>
              {preset.metrics.map((m) => (
                <div
                  key={m.label}
                  className="alloy-anim-target"
                  style={{
                    minWidth: 0,
                    padding: '0.4rem 0.5rem',
                    borderRadius: 6,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{m.label}</div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      color:
                        m.tone === 'ok'
                          ? 'var(--ok)'
                          : m.tone === 'danger'
                          ? 'var(--danger)'
                          : m.tone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--accent)',
                    }}
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth === 'proven-safe' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth === 'false-safety' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth === 'counterexample' && (
                <ShieldAlert size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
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
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched!'
                      : `Your prediction (${truthLabels[prediction]}) differed`}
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
