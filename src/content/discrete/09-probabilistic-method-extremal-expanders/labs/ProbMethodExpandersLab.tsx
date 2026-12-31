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
  | 'max-cut-expectation'
  | 'lll-vs-union'
  | 'gnp-giant-component'
  | 'spectral-mixing-gap';

interface LabOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  problemSpec: string;
  questionStem: string;
  options: LabOption[];
  correctOptionId: string;
  isAnomalyPreset?: boolean;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'max-cut-expectation': {
    id: 'max-cut-expectation',
    shortLabel: '1. Max-Cut & Derandomize',
    title: 'First-Moment Max-Cut (m/2) & Conditional-Expectation Derandomization',
    problemSpec: 'Graph G = (V, E) with 4 vertices and m = 5 edges: (0,1), (1,2), (2,3), (3,0), (0,2)',
    questionStem:
      'What does linearity of expectation guarantee for random coin-flip bipartitioning, and what cut size does greedy conditional expectation achieve?',
    options: [
      { id: 'mc_2', label: 'E[Cut] = 2.0; greedy cut achieves 2 edges' },
      { id: 'mc_25_4', label: 'E[Cut] = 2.5 ⇒ ∃ cut ≥ 3; conditional expectations build cut = 4' },
      { id: 'mc_5', label: 'E[Cut] = 5.0; every bipartite graph has a cut of all 5 edges' },
      { id: 'mc_dep', label: 'Cannot apply linearity because edge indicators X_e share endpoints' },
    ],
    correctOptionId: 'mc_25_4',
    stepSummaries: [
      'Assign each vertex v ∈ {0, 1, 2, 3} independently to L or R with fair coin p = 1/2. Predict E[Cut] and deterministic greedy cut.',
      'For every edge e = {u, v}, P(u, v in opposite sides) = 1/2. Linearity of expectation sums E[X_e] without requiring edge independence: E[Cut] = 5 × 1/2 = 2.5.',
      'Fix vertices deterministically via Conditional Expectations: place v₀ ∈ L, v₁ ∈ R (+1), v₂ ∈ L (+1, tie-break keeps E[Cut | prefix] = 3.0 ≥ 2.5), then v₃ ∈ R (+2).',
      'Verified! Since max(Cut) ≥ ⌈E[Cut]⌉ = 3, a cut ≥ 3 must exist; conditional expectations deterministically construct {0, 2} | {1, 3} cutting 4 edges in O(V + E) time.',
    ],
    verdictDetail: 'E[Cut] = m/2 = 2.5 ⇒ ∃ cut ≥ 3; deterministic greedy sweep finds cut = 4.',
  },
  'lll-vs-union': {
    id: 'lll-vs-union',
    shortLabel: '2. LLL vs. Union Bound',
    title: 'Lovász Local Lemma (LLL) & Moser–Tardos Resampling vs. Union Bound',
    problemSpec: 'm = 10 clauses of 3-SAT (p = P(Aᵢ) = 1/8 = 0.125), dependency degree d = 1',
    questionStem:
      'Why does the global Union Bound fail here while the Symmetric LLL still guarantees a satisfying assignment?',
    options: [
      { id: 'lll_both_fail', label: 'Both Union Bound and LLL fail because m·p = 1.25 > 1' },
      { id: 'lll_ub_ok', label: 'Union Bound succeeds at 1.25 because clauses are not identical' },
      {
        id: 'lll_ok',
        label: 'Union Bound fails (m·p = 1.25 > 1), but LLL holds: e·p·(d + 1) ≈ 0.680 ≤ 1',
      },
      { id: 'lll_mt_exp', label: 'LLL proves existence, yet Moser–Tardos needs Ω(2ᵐ) steps' },
    ],
    correctOptionId: 'lll_ok',
    stepSummaries: [
      'Each 3-SAT clause fails uniformly at random with probability p = 2⁻³ = 0.125 and shares variables with at most d = 1 other clause. Predict Union Bound vs. LLL.',
      'Evaluate global Union Bound across all m = 10 clauses: Σ P(Aᵢ) = 10 × 0.125 = 1.25 > 1. Union Bound is blind to sparse dependency structure and gives up!',
      'Check Symmetric LLL: e·p·(d + 1) = e × 0.125 × 2 ≈ 0.680 ≤ 1 (independent of m!). Local neighborhoods stay decoupled regardless of how large m grows.',
      'Verified! LLL guarantees P(⋂ ¬Aᵢ) > 0, and Moser–Tardos constructive resampling fixes violated clauses in ≤ m/d = 10 expected resamplings.',
    ],
    verdictDetail: 'Union Bound m·p = 1.25 > 1 (fails); LLL e·p·(d+1) = 0.680 ≤ 1 (holds ∀m); MT ≤ 10 resamplings.',
  },
  'gnp-giant-component': {
    id: 'gnp-giant-component',
    shortLabel: '3. G(n, p) Phase Shift',
    title: 'Erdős–Rényi G(n, p) Giant Component & Connectivity Phase Transitions',
    problemSpec: 'n = 1000 vertices sweeping expected degree c = np ∈ {0.5, 1.0, 2.5, ln n + 3}',
    questionStem:
      'At c = np = 2.5 (above the critical branching threshold c = 1), what fraction θ of vertices belong to the giant component?',
    options: [
      { id: 'gnp_log', label: 'θ ≈ 0.008 — components stay O(log n) until c = ln n ≈ 6.91' },
      { id: 'gnp_half', label: 'θ = 0.500 — exactly half of the graph joins at c = 2' },
      { id: 'gnp_giant', label: 'θ ≈ 0.893 — solving 1 − θ = e^(−2.5θ) yields a giant component of ~893 nodes' },
      { id: 'gnp_all', label: 'θ = 1.000 — graph is already connected with zero isolated nodes at c = 2.5' },
    ],
    correctOptionId: 'gnp_giant',
    stepSummaries: [
      'Inspect G(1000, p) at subcritical c = 0.5: branching factor < 1 dies exponentially, leaving largest component |C₁| = O(log n) ≈ 8 nodes.',
      'Cross the critical point c = np = 1.0: the branching tree goes critical, jumping |C₁| to Θ(n²/³) ≈ 100 nodes (~10% of the graph).',
      'Enter supercritical c = 2.5: fixed-point survival equation 1 − θ = e^(−2.5θ) solves to θ ≈ 0.8926 (~893 nodes), yet E[isolated] ≈ 1000·e^(−2.5) ≈ 82 nodes!',
      'Reach c = ln(1000) + 3 ≈ 9.91: E[isolated] drops to e⁻³ ≈ 0.05, eliminating all stragglers so G(n, p) becomes fully connected a.a.s.',
    ],
    verdictDetail: 'c=1 ⇒ Θ(n²/³); c=2.5 ⇒ θ ≈ 0.8926 giant + ~82 isolated; c > ln n ⇒ connected a.a.s.',
  },
  'spectral-mixing-gap': {
    id: 'spectral-mixing-gap',
    shortLabel: '4. Spectral Gap & Mixing',
    title: 'Cycle C₁₀ vs. Petersen Graph (n = 10, d = 3): Ramanujan & Mixing Time',
    problemSpec: 'Compare 10-vertex Cycle C₁₀ (d = 2, bipartite) vs. Petersen graph (d = 3, non-bipartite)',
    questionStem:
      'What are the nontrivial eigenvalue magnitude λ(G) and Ramanujan threshold 2√(d − 1) of the 3-regular Petersen graph?',
    options: [
      { id: 'spec_ram', label: 'λ(G) = 2 ≤ 2√2 ≈ 2.828 (Ramanujan! Spectral gap 1 − λ/d = 1/3)' },
      { id: 'spec_bip', label: 'λ(G) = 3 because every 3-regular graph on 10 nodes is bipartite' },
      { id: 'spec_fail', label: 'λ(G) = 2.9 > 2√2 ≈ 2.828 (violates Ramanujan bound)' },
      { id: 'spec_zero', label: 'λ(G) = 0 — complete spectrum collapse at n = 10' },
    ],
    correctOptionId: 'spec_ram',
    stepSummaries: [
      'Compare normalized adjacency spectra of C₁₀ (d = 2) and Petersen (d = 3), both on n = 10 vertices. Predict Petersen’s λ(G) and Ramanujan status.',
      'C₁₀ is bipartite with λ₁ = 2, λ₂ = 2cos(π/5) ≈ 1.618, and λ₁₀ = −2 (= −d!). Its lazy normalized gap is small (0.095), giving slow O(n²) diffusion.',
      'Petersen (d = 3) has spectrum {3¹, 1⁵, (−2)⁴}: non-bipartite (λ₁₀ = −2 ≠ −3), nontrivial max magnitude λ(G) = max(|1|, |−2|) = 2 < 2√(3−1) ≈ 2.828!',
      'Verified! Petersen is a true Ramanujan expander with normalized gap γ = 1 − 2/3 = 1/3, driving exponential total-variation mixing τ_mix = O(log n).',
    ],
    verdictDetail: 'Petersen spectrum {3¹, 1⁵, (-2)⁴} ⇒ λ = 2 ≤ 2√2 ≈ 2.828 (Ramanujan), gap γ = 1/3.',
  },
};

const STEP_LABELS = ['Step 0: Predict', 'Step 1: Model', 'Step 2: Trace', 'Step 3: Verify'];

function MaxCutSvg({ step }: { step: number }) {
  const showEdges = step >= 1;
  const showGreedy = step >= 2;
  const showDone = step >= 3;

  const nodes = [
    { id: 'v₀', x: 96, y: 74, side: 'L' },
    { id: 'v₁', x: 244, y: 74, side: 'R' },
    { id: 'v₂', x: 96, y: 162, side: 'L' },
    { id: 'v₃', x: 244, y: 162, side: 'R' },
  ];
  const edges = [
    { a: 0, b: 1, cut: true },
    { a: 1, b: 2, cut: true },
    { a: 2, b: 3, cut: true },
    { a: 3, b: 0, cut: true },
    { a: 0, b: 2, cut: false },
  ];

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Max-Cut 4-vertex graph showing coin flip expectation m/2 = 2.5 and conditional expectation deterministic cut of 4 edges"
    >
      <rect x="12" y="10" width="332" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        Graph G (|V| = 4, m = 5 edges)
      </text>

      {showGreedy && (
        <line x1="170" y1="44" x2="170" y2="192" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="5 4" />
      )}
      {showGreedy && (
        <>
          <text x="96" y="48" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
            Side L {'{v₀, v₂}'}
          </text>
          <text x="244" y="48" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--teal)">
            Side R {'{v₁, v₃}'}
          </text>
        </>
      )}

      {edges.map((e, i) => {
        const na = nodes[e.a];
        const nb = nodes[e.b];
        const isCut = showGreedy && e.cut;
        return (
          <line
            key={`mc-e-${i}`}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke={isCut ? 'var(--ok)' : showGreedy ? 'var(--danger)' : showEdges ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth={isCut ? 2.6 : 1.8}
            strokeDasharray={showGreedy && !e.cut ? '4 3' : undefined}
          />
        );
      })}

      {nodes.map((n) => {
        const inL = n.side === 'L';
        return (
          <g key={n.id} className="pm-anim-target">
            <circle
              cx={n.x}
              cy={n.y}
              r="20"
              fill={!showGreedy ? 'var(--bg-subtle)' : inL ? 'var(--accent-soft)' : 'var(--teal-soft)'}
              stroke={!showGreedy ? 'var(--border-strong)' : inL ? 'var(--accent)' : 'var(--teal)'}
              strokeWidth="2"
            />
            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {n.id}
            </text>
          </g>
        );
      })}

      <text x="178" y="198" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        {showGreedy ? '4 edges cross cut (solid green); 1 edge internal (v₀,v₂)' : 'Fair coin flip per vertex: P(edge cut) = 1/2'}
      </text>

      {/* Right panel: Conditional expectation trace */}
      <rect x="358" y="10" width="450" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="374" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        Method of Conditional Expectations Trace
      </text>

      {[
        { lbl: 'Init (Random)', detail: 'E[Cut] = Σ₅ (1/2) = 2.50', show: showEdges, tone: 'accent' },
        { lbl: 'Fix v₀=L, v₁=R', detail: '1 cut + 4·(1/2) = 3.00 ≥ 2.50', show: showGreedy, tone: 'teal' },
        { lbl: 'Fix v₂=L', detail: '1 cut + 0 internal + 2·(1/2) = 2.00? Wait: E[Cut|v₂=L]=2.0 vs R=3.0', show: false, tone: 'teal' },
      ].slice(0, 2).map((row, idx) => {
        const y = 46 + idx * 38;
        return (
          <g key={row.lbl} className="pm-anim-target">
            <rect x="374" y={y} width="418" height="30" rx="6" fill="var(--bg-subtle)" stroke={row.show ? `var(--${row.tone})` : 'var(--border)'} />
            <text x="386" y={y + 19} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${row.tone})`}>
              {row.lbl}
            </text>
            <text x="780" y={y + 19} textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.show ? row.detail : 'awaiting step'}
            </text>
          </g>
        );
      })}

      {/* Corrected v2 greedy choice trace */}
      <g className="pm-anim-target">
        <rect x="374" y="122" width="418" height="32" rx="6" fill="var(--bg-subtle)" stroke={showGreedy ? 'var(--accent)' : 'var(--border)'} />
        <text x="386" y="142" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          Fix v₂=L, v₃=R
        </text>
        <text x="780" y="142" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
          {showGreedy ? 'Cut: (0,1)+(1,2)+(2,3)+(3,0) = 4 edges!' : 'awaiting greedy sweep'}
        </text>
      </g>

      <rect
        x="374"
        y="164"
        width="418"
        height="32"
        rx="6"
        fill={showDone ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={showDone ? 'var(--ok)' : 'var(--border)'}
        strokeWidth={showDone ? 1.6 : 1}
      />
      <text x="583" y="184" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showDone ? 'var(--ok)' : 'var(--text-muted)'}>
        {showDone ? 'Deterministic Cut = 4 ≥ ⌈E[Cut]⌉ = 3  (O(V+E))' : 'Conditional expectation never drops below initial 2.5'}
      </text>
    </svg>
  );
}

function LllVsUnionSvg({ step }: { step: number }) {
  const showUnion = step >= 1;
  const showLll = step >= 2;
  const showMt = step >= 3;

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Union Bound failing at m*p = 1.25 versus Lovasz Local Lemma succeeding at e*p*(d+1) = 0.680"
    >
      {/* Left: Sparse dependency graph */}
      <rect x="12" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        Dependency Graph Γ (m = 10 clauses, max deg d = 1)
      </text>

      {[0, 1, 2, 3, 4].map((pairIdx) => {
        const y = 58 + pairIdx * 28;
        const isResampled = showMt && pairIdx === 1;
        return (
          <g key={`pair-${pairIdx}`} className="pm-anim-target">
            <line x1="126" y1={y} x2="214" y2={y} stroke="var(--border-strong)" strokeWidth="1.6" />
            <rect
              x="54"
              y={y - 11}
              width="72"
              height="22"
              rx="5"
              fill={isResampled ? 'var(--warn-soft)' : 'var(--accent-soft)'}
              stroke={isResampled ? 'var(--warn)' : 'var(--accent)'}
            />
            <text x="90" y={y + 3.5} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              A_{2 * pairIdx + 1} (p=⅛)
            </text>
            <rect x="214" y={y - 11} width="72" height="22" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
            <text x="250" y={y + 3.5} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              A_{2 * pairIdx + 2} (p=⅛)
            </text>
            <text x="340" y={y + 3.5} textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {isResampled ? 'resample vbl' : 'indep of others'}
            </text>
          </g>
        );
      })}

      {/* Right: Union Bound vs LLL */}
      <rect x="412" y="10" width="396" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="428" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        Global Union Bound vs. Local Lemma Gate
      </text>

      {/* Union Bound Bar */}
      <rect x="428" y="48" width="364" height="58" rx="8" fill={showUnion ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={showUnion ? 'var(--danger)' : 'var(--border)'} />
      <text x="440" y="68" fontSize="9.8" fontWeight="700" fill={showUnion ? 'var(--danger)' : 'var(--text)'}>
        1. Union Bound: Σᵢ P(Aᵢ) = m · p = 10 × 0.125 = 1.25
      </text>
      <text x="440" y="88" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showUnion ? 'FAILS (> 1): cannot rule out P(⋃ Aᵢ) = 1 as m grows!' : 'Pending Step 1 evaluation'}
      </text>

      {/* Symmetric LLL Bar */}
      <rect x="428" y="116" width="364" height="80" rx="8" fill={showLll ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showLll ? 'var(--ok)' : 'var(--border)'} />
      <text x="440" y="136" fontSize="9.8" fontWeight="700" fill={showLll ? 'var(--ok)' : 'var(--text)'}>
        2. Symmetric LLL: e · p · (d + 1) = e · (1/8) · 2 ≈ 0.680 ≤ 1
      </text>
      <text x="440" y="156" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showLll ? 'HOLDS ∀m! Independent of total clause count m.' : 'Pending Step 2 local degree check'}
      </text>
      <text x="440" y="176" fontSize="8.8" fontFamily="var(--font-mono)" fill={showMt ? 'var(--ok)' : 'var(--text-muted)'}>
        {showMt ? '3. Moser–Tardos resampling terminates in ≤ m/d = 10 steps!' : 'Step 3 reveals constructive resampling bound'}
      </text>
    </svg>
  );
}

function GnpPhaseSvg({ step }: { step: number }) {
  const regimes = [
    { c: 'c = 0.5', label: 'Subcritical', size: '~8 (O(log n))', theta: 0.01, tone: 'teal', activeAt: 0 },
    { c: 'c = 1.0', label: 'Critical', size: '~100 (Θ(n²/³))', theta: 0.1, tone: 'warn', activeAt: 1 },
    { c: 'c = 2.5', label: 'Giant Comp.', size: '~893 (89.3%)', theta: 0.893, tone: 'accent', activeAt: 2 },
    { c: 'c = ln n + 3', label: 'Connected', size: '1000 (100%)', theta: 1.0, tone: 'ok', activeAt: 3 },
  ];

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Erdos-Renyi G(n,p) phase transitions across c=0.5, 1.0, 2.5, and ln n + 3 showing giant component emergence"
    >
      <rect x="12" y="10" width="796" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        Erdős–Rényi G(1000, p): Giant Component Fraction θ = |C₁| / n vs. Mean Degree c = np
      </text>

      {regimes.map((r, idx) => {
        const x = 28 + idx * 194;
        const unlocked = step >= r.activeAt;
        const isCurrent = step === r.activeAt;
        const barH = Math.round(r.theta * 88);
        return (
          <g key={r.c} className="pm-anim-target">
            <rect
              x={x}
              y="46"
              width="180"
              height="148"
              rx="8"
              fill={isCurrent ? `var(--${r.tone}-soft)` : 'var(--bg-subtle)'}
              stroke={unlocked ? `var(--${r.tone})` : 'var(--border)'}
              strokeWidth={isCurrent ? 1.8 : 1.1}
            />
            <text x={x + 90} y="65" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${r.tone})`}>
              {r.c}
            </text>
            <text x={x + 90} y="80" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
              {r.label}
            </text>

            {/* Bar meter */}
            <rect x={x + 62} y="90" width="56" height="88" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            {unlocked && (
              <rect
                x={x + 64}
                y={176 - barH}
                width="52"
                height={Math.max(4, barH)}
                rx="4"
                fill={`var(--${r.tone})`}
                opacity="0.85"
              />
            )}
            <text x={x + 90} y="189" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {unlocked ? r.size : '?'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function SpectralMixingSvg({ step }: { step: number }) {
  const showC10 = step >= 1;
  const showPet = step >= 2;
  const showGap = step >= 3;

  // Map normalized eigenvalues in [-1, 1] onto x in [44, 368]
  const mapX = (mu: number, leftX: number, span: number) => leftX + ((mu + 1) / 2) * span;

  const c10Norm = [-1, -0.809, -0.309, 0.309, 0.809, 1];
  const petNorm = [-2 / 3, 1 / 3, 1];
  const ramNorm = 2 * Math.sqrt(2) / 3; // ~ 0.9428

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Normalized eigenvalue spectrum comparing bipartite cycle C10 against 3-regular Ramanujan Petersen graph"
    >
      {/* Top: C10 */}
      <rect x="12" y="10" width="796" height="92" rx="10" fill="var(--bg-elevated)" stroke={showC10 ? 'var(--warn)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="26" y="30" fontSize="10.5" fontWeight="700" fill={showC10 ? 'var(--warn)' : 'var(--text)'}>
        1. Cycle C₁₀ (n = 10, d = 2, Bipartite): Normalized Eigenvalues λᵢ / d ∈ [−1, 1]
      </text>
      <line x1="60" y1="62" x2="740" y2="62" stroke="var(--border-strong)" strokeWidth="1.6" />
      {c10Norm.map((mu, i) => {
        const cx = mapX(mu, 60, 680);
        const isDanger = Math.abs(mu + 1) < 0.01;
        return (
          <g key={`c10-${i}`}>
            <circle cx={cx} cy="62" r="5.5" fill={isDanger ? 'var(--danger)' : 'var(--warn)'} />
            <text x={cx} y="82" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {mu.toFixed(2)}
            </text>
          </g>
        );
      })}
      <text x="760" y="66" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        {showC10 ? 'λₙ/d = −1!' : ''}
      </text>

      {/* Bottom: Petersen */}
      <rect x="12" y="114" width="796" height="94" rx="10" fill="var(--bg-elevated)" stroke={showPet ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
      <text x="26" y="134" fontSize="10.5" fontWeight="700" fill={showPet ? 'var(--ok)' : 'var(--text)'}>
        2. Petersen Graph (n = 10, d = 3, Ramanujan): Spectrum {'{3¹, 1⁵, (-2)⁴}'} ⇒ λ/d ∈ {'{-0.67, 0.33, 1.00}'}
      </text>
      <line x1="60" y1="166" x2="740" y2="166" stroke="var(--border-strong)" strokeWidth="1.6" />

      {/* Ramanujan window [-2sqrt(2)/3, +2sqrt(2)/3] */}
      {showPet && (
        <rect
          x={mapX(-ramNorm, 60, 680)}
          y="148"
          width={mapX(ramNorm, 60, 680) - mapX(-ramNorm, 60, 680)}
          height="36"
          rx="4"
          fill="var(--ok-soft)"
          stroke="var(--ok)"
          strokeDasharray="4 3"
          opacity="0.7"
        />
      )}

      {petNorm.map((mu, i) => {
        const cx = mapX(mu, 60, 680);
        return (
          <g key={`pet-${i}`}>
            <circle cx={cx} cy="166" r="6" fill={mu === 1 ? 'var(--accent)' : 'var(--ok)'} />
            <text x={cx} y="189" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {mu.toFixed(2)}
            </text>
          </g>
        );
      })}
      <text x="792" y="198" textAnchor="end" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill={showGap ? 'var(--ok)' : 'var(--text-muted)'}>
        {showGap ? 'Ramanujan wall ±2√2/3 ≈ ±0.94; γ = 1 − 2/3 = 1/3' : 'Dashed box = Ramanujan bound ±2√(d−1)/d'}
      </text>
    </svg>
  );
}

export function ProbMethodExpandersLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('max-cut-expectation');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);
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
        '.pm-anim-target',
        { opacity: 0.6, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctOptionId;
  const chosenLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';
  const bannerClass = !showVerdict
    ? ''
    : preset.isAnomalyPreset
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="Interactive Lab: Probabilistic Method, LLL, G(n, p) & Spectral Expanders"
      badge="Predict–Observe–Explain (POE)"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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

        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
            background: 'var(--bg-subtle)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            <span className="mono" style={{ color: 'var(--accent)', marginRight: '0.35rem' }}>
              Predict–Observe–Explain (POE) Target:
            </span>
            <span className="mono" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>
              {preset.problemSpec}
            </span>
            <div style={{ marginTop: '0.25rem', color: 'var(--text)' }}>{preset.questionStem}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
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

        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          {presetId === 'max-cut-expectation' && <MaxCutSvg step={step} />}
          {presetId === 'lll-vs-union' && <LllVsUnionSvg step={step} />}
          {presetId === 'gnp-giant-component' && <GnpPhaseSvg step={step} />}
          {presetId === 'spectral-mixing-gap' && <SpectralMixingSvg step={step} />}
        </div>

        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && !preset.isAnomalyPreset && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.isAnomalyPreset && (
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
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${chosenLabel}) differed`}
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
