import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function TmVsNtmSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between a single-path Deterministic Turing Machine computation and a branching Nondeterministic Turing Machine computation tree"
    >
      <defs>
        <marker
          id="algo12-tm-arr"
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
          id="algo12-tm-arr-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="204"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />

      {/* Left: DTM */}
      <rect x="24" y="20" width="384" height="180" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="40" y="42" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Deterministic Turing Machine (DTM): Single Path
      </text>
      <text x="40" y="59" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        δ: Q × Γ → Q × Γ × {'{L, R}'} (unique next step)
      </text>

      {[
        { lbl: 'C₀', x: 42, tone: 'accent' },
        { lbl: 'C₁', x: 132, tone: 'accent' },
        { lbl: 'C₂', x: 222, tone: 'accent' },
        { lbl: 'q_acc', x: 312, tone: 'ok' },
      ].map((c, idx) => (
        <g key={c.lbl}>
          {idx < 3 && (
            <line
              x1={c.x + 58}
              y1="106"
              x2={c.x + 86}
              y2="106"
              stroke="var(--accent)"
              strokeWidth="1.8"
              markerEnd="url(#algo12-tm-arr)"
            />
          )}
          <rect
            x={c.x}
            y="84"
            width="58"
            height="44"
            rx="7"
            fill={`var(--${c.tone}-soft)`}
            stroke={`var(--${c.tone})`}
            strokeWidth="1.6"
          />
          <text
            x={c.x + 29}
            y="110"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {c.lbl}
          </text>
        </g>
      ))}

      <rect x="42" y="148" width="348" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="216" y="171" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        TIME = length of unique path · SPACE = max tape cells touched
      </text>

      {/* Right: NTM */}
      <rect x="424" y="20" width="392" height="180" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="440" y="42" fontSize="11" fontWeight="700" fill="var(--warn)">
        B. Nondeterministic Turing Machine (NTM): Branch Tree
      </text>
      <text x="440" y="59" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        δ: Q × Γ → 𝒫(Q × Γ × {'{L, R}'}) (accepts if ≥ 1 branch accepts)
      </text>

      {/* Tree edges */}
      <line x1="510" y1="106" x2="582" y2="88" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="510" y1="112" x2="582" y2="132" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo12-tm-arr-ok)" />
      <line x1="636" y1="86" x2="706" y2="78" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="636" y1="132" x2="706" y2="132" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo12-tm-arr-ok)" />

      <rect x="446" y="88" width="64" height="38" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="478" y="111" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        C₀
      </text>

      <rect x="586" y="70" width="50" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="611" y="90" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        C₁ᵃ
      </text>

      <rect x="586" y="116" width="50" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="611" y="136" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        C₁ᵇ
      </text>

      <rect x="712" y="66" width="82" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="753" y="84" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        q_rej
      </text>

      <rect x="712" y="116" width="82" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="753" y="136" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        q_acc ✓
      </text>

      <rect x="434" y="156" width="372" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="620" y="176" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        NTIME / NSPACE = worst-case depth / tape across ALL branches
      </text>
    </svg>
  );
}

function ComplexityInclusionChainSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Canonical Complexity Inclusion Chain from L and NL through P, NP, PSPACE, EXP, and NEXP with strict Hierarchy Theorem separations"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="182"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The Classical Complexity Inclusion Chain &amp; Proven Strict Separations
      </text>

      {[
        { lbl: 'L', sub: 'DSPACE(log n)', x: 24, w: 94, tone: 'ok' },
        { lbl: 'NL', sub: 'NSPACE(log n)', x: 138, w: 96, tone: 'teal' },
        { lbl: 'P', sub: 'DTIME(n^k)', x: 254, w: 86, tone: 'accent' },
        { lbl: 'NP', sub: 'NTIME(n^k)', x: 360, w: 90, tone: 'warn' },
        { lbl: 'PSPACE', sub: 'DSPACE(n^k)', x: 470, w: 104, tone: 'purple' },
        { lbl: 'EXP', sub: 'DTIME(2^{n^k})', x: 594, w: 104, tone: 'danger' },
        { lbl: 'NEXP', sub: 'NTIME(2^{n^k})', x: 718, w: 98, tone: 'danger' },
      ].map((c, idx, arr) => (
        <g key={c.lbl}>
          <rect
            x={c.x}
            y="48"
            width={c.w}
            height="66"
            rx="8"
            fill={`var(--${c.tone}-soft)`}
            stroke={`var(--${c.tone})`}
            strokeWidth="1.6"
          />
          <text
            x={c.x + c.w / 2}
            y="75"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {c.lbl}
          </text>
          <text
            x={c.x + c.w / 2}
            y="96"
            textAnchor="middle"
            fontSize="8.8"
            fontFamily="var(--font-mono)"
            fill={`var(--${c.tone})`}
          >
            {c.sub}
          </text>
          {idx < arr.length - 1 && (
            <text
              x={c.x + c.w + 10}
              y="86"
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill="var(--text-muted)"
            >
              ⊆
            </text>
          )}
        </g>
      ))}

      {/* Strict separation brackets */}
      <path d="M 71 122 L 71 136 L 522 136 L 522 122" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="196" y="126" width="200" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="296" y="140" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L ⊊ PSPACE (Space Hierarchy)
      </text>

      <path d="M 297 148 L 297 166 L 646 166 L 646 148" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="384" y="156" width="180" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="474" y="170" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        P ⊊ EXP (Time Hierarchy)
      </text>
    </svg>
  );
}

function LadnerLandscapeSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Ladner's Theorem showing NP-Intermediate problems strictly between P and NP-Complete when P does not equal NP"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="182"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Ladner’s Theorem (1975): If P ≠ NP, NP Splits Into Infinitely Many Degrees
      </text>

      {/* P */}
      <rect x="28" y="52" width="196" height="118" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="126" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P (Poly-Time)
      </text>
      <text x="126" y="98" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        2-SAT, Shortest Path,
      </text>
      <text x="126" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Linear Programming, PRIMES
      </text>
      <text x="126" y="142" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        All p-reducible to ∅
      </text>

      {/* NPI */}
      <rect x="258" y="52" width="320" height="118" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="418" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        NP-Intermediate (NPI) — Infinitely Dense!
      </text>
      <text x="418" y="98" textAnchor="middle" fontSize="9.5" fill="var(--text)">
        SAT_H = {'{φ 10^{n^{H(n)}} : φ ∈ SAT}'} (Artificial)
      </text>
      <text x="418" y="118" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Natural candidates: Graph Isomorphism (quasi-poly),
      </text>
      <text x="418" y="134" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Integer Factoring, Discrete Log, GapSVP
      </text>
      <text x="418" y="156" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        Neither in P nor NP-Complete (if P ≠ NP)
      </text>

      {/* NPC */}
      <rect x="612" y="52" width="200" height="118" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="712" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        NP-Complete (NPC)
      </text>
      <text x="712" y="98" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        3-SAT, Clique, Vertex Cover,
      </text>
      <text x="712" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Hamiltonian Cycle, Integer Linear Prog.
      </text>
      <text x="712" y="142" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        All NP ≤_p reduce here
      </text>
    </svg>
  );
}

function TqbfGameTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="True Quantified Boolean Formula (TQBF) evaluation as an alternating two-player game tree between Existential player and Universal adversary"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="182"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        True Quantified Boolean Formula (TQBF): ∃x₁ ∀x₂ ((x₁ ∨ ¬x₂) ∧ (x₁ ∨ x₂)) = True
      </text>

      {/* Root: Exists x1 */}
      <rect x="280" y="46" width="280" height="34" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="67" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ∃x₁ (Player 1 wins if ≥1 branch)
      </text>

      {/* Edges level 1 */}
      <line x1="360" y1="80" x2="210" y2="104" stroke="var(--danger)" strokeWidth="1.6" />
      <line x1="480" y1="80" x2="630" y2="104" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="265" y="92" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        x₁ = 0
      </text>
      <text x="565" y="92" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        x₁ = 1 ✓
      </text>

      {/* Level 2: Forall x2 */}
      <rect x="115" y="104" width="190" height="30" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="210" y="123" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ∀x₂ (Fails at x₂ = 1)
      </text>

      <rect x="535" y="104" width="190" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="630" y="123" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ∀x₂ (Both x₂=0,1 True!)
      </text>

      {/* Leaves */}
      <line x1="165" y1="134" x2="120" y2="152" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="255" y1="134" x2="300" y2="152" stroke="var(--danger)" strokeWidth="1.3" />
      <line x1="585" y1="134" x2="540" y2="152" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="675" y1="134" x2="720" y2="152" stroke="var(--ok)" strokeWidth="1.5" />

      {[
        { x: 65, txt: 'x₂=0 → T', tone: 'ok' },
        { x: 245, txt: 'x₂=1 → F', tone: 'danger' },
        { x: 485, txt: 'x₂=0 → T', tone: 'ok' },
        { x: 665, txt: 'x₂=1 → T', tone: 'ok' },
      ].map((leaf) => (
        <g key={leaf.x}>
          <rect x={leaf.x} y="152" width="110" height="26" rx="5" fill={`var(--${leaf.tone}-soft)`} stroke={`var(--${leaf.tone}-border)`} />
          <text x={leaf.x + 55} y="169" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${leaf.tone})`}>
            {leaf.txt}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const turingMachinesHierarchiesAndSpaceTopic: Topic = {
  id: 'turing-machines-hierarchies-and-space',
  number: '15.1',
  title: 'Turing Machine Complexity Classes, Hierarchy Theorems & Space Bounds',
  summary:
    'Formal Deterministic and Nondeterministic Turing Machines (DTM/NTM), TIME/SPACE classes and inclusion chains, Time and Space Hierarchy diagonalization, Ladner’s NP-Intermediate theorem, Savitch’s Theorem (PSPACE = NPSPACE), TQBF completeness, and Logspace / Immerman–Szelepcsényi (NL = co-NL).',
  status: 'ready',
  sections: [
    {
      id: 'tm-models-and-inclusion-chain',
      number: '15.1.1',
      title: 'Turing Machine Models, Time/Space Bounds & The Inclusion Chain',
      depth: 'concept',
      summary:
        'Machine-independent complexity via Deterministic and Nondeterministic Turing Machines (DTM/NTM), formal TIME(f(n)) and SPACE(f(n)) definitions, and the inclusion chain L ⊆ NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXP ⊆ NEXP.',
      prerequisites: ['Chapter 12 (algo-10-np-ann: P, NP, and Cook–Levin SAT)'],
      terms: [
        'Deterministic Turing Machine (DTM)',
        'Nondeterministic Turing Machine (NTM)',
        'TIME(f(n)) & SPACE(f(n))',
        'Configuration Graph',
      ],
      slides: [
        {
          id: 'tm-basics-determinism-vs-nondeterminism',
          title: 'From Runtime Benchmarks to Turing Machine (TM) Time & Space',
          subtitle:
            'Deterministic Turing Machine (DTM) vs. Nondeterministic Turing Machine (NTM) vs. Random-Access Machine (RAM)',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'All physically reasonable sequential models (1-tape TM, k-tape TM, Random-Access Machine) are polynomially equivalent in time and linearly equivalent in space—making P and PSPACE machine-independent.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--accent-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.55rem 0.75rem',
                }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.3rem' }}>
                  Plain-English On-Ramp: How Do We Compare Problems Without Picking a Laptop?
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  Suppose one friend times a graph solver in Python on an old laptop and another runs C++ on a server—raw
                  seconds depend on hardware. To measure the <em>inherent</em> difficulty of a problem, we strip a
                  computer down to a <strong>Turing Machine (TM)</strong>: an endless strip of cells (<strong>tape</strong>),
                  a movable read/write arm (<strong>head</strong>), a tiny rulebook (<strong>finite state table</strong>),
                  and a transition rule <strong>δ</strong> saying <em>(current state, symbol seen) → (next state, write symbol, move L/R)</em>.
                  A <strong>Deterministic TM (DTM)</strong> follows one single path; a <strong>Nondeterministic TM (NTM)</strong>{' '}
                  branches over guesses in parallel and accepts if <em>at least one</em> branch succeeds.{' '}
                  <strong>Time</strong> counts steps along a path; <strong>Space</strong> counts distinct tape cells
                  ever touched—giving us the master map{' '}
                  <strong>L ⊆ NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXPTIME</strong> (from a tiny pointer notebook up to
                  exponentially long brute-force search).
                </p>
              </div>
              <TmVsNtmSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Worked Example: Palindrome on 1-Tape vs. 2-Tape DTM
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Checking whether <MathFormula tex="w \in \{0,1\}^n" /> is a palindrome takes{' '}
                      <strong><MathFormula tex="\Theta(n^2)" /> steps</strong> on a 1-tape DTM (shuttle left-to-right),
                      but <strong><MathFormula tex="O(n)" /> steps</strong> on a 2-tape DTM (copy to tape 2, scan opposite
                      directions). Yet both stay inside <MathFormula tex="\mathbf{P}" />: multi-tape simulation costs at
                      most <MathFormula tex="O(T(n)^2)" /> on a 1-tape DTM!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Configuration Tuples &amp; Church–Turing Robustness
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A TM snapshot (<strong>configuration</strong>) is{' '}
                      <MathFormula tex="C = (q, \text{tape contents}, \text{head positions})" />. Every Random-Access
                      Machine (RAM) step with <MathFormula tex="O(\log T)" />-bit registers simulates in{' '}
                      <MathFormula tex="\text{poly}(T)" /> DTM steps (Extended Church–Turing Thesis).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before proving big theorems about what computers can never solve quickly, we need a ruler that does not
                bend when hardware improves. That is the role of the Turing Machine in Panel A above: by stripping away
                caches, branch predictors, and instruction sets, every computation reduces to a sequence of snapshots
                called <em>configurations</em> (<MathFormula tex="C_0 \to C_1 \to C_2 \to \dots" />). Each snapshot
                records only three things: the current state, what is written on the tape, and where the read/write head
                sits.
              </p>
              <p>
                Panel B shows the crucial mental shift for complexity theory: nondeterminism. Rather than representing
                a physical parallel chip, a Nondeterministic Turing Machine (NTM) models <em>guessing plus checking</em>.
                If any single branch reaches <MathFormula tex="q_{\text{acc}}" />, the whole machine accepts—even if
                millions of sibling branches end at <MathFormula tex="q_{\text{rej}}" />. Formally, the transition
                function returns a set of possible next moves instead of one unique move. Notice how the palindrome
                example proves why polynomial time is so forgiving: moving from two tapes to one slows us from linear
                to quadratic time, yet both stay squarely inside <MathFormula tex="\mathbf{P}" />.
              </p>
              <p>
                One subtle accounting detail matters for sublinear space: when measuring{' '}
                <MathFormula tex="O(\log n)" /> memory, we give the machine a separate <strong>read-only input tape</strong>{' '}
                plus a <strong>read/write work tape</strong>, and only count cells touched on the work tape. With this
                clean model in hand, the next slide lines up all the major time and space classes into one continuous
                inclusion chain.
              </p>
              <Callout kind="invariant" title="Polynomial Equivalence Invariant">
                While concrete runtime exponents change between 1-tape TMs, <MathFormula tex="k" />-tape TMs, and RAM
                CPUs (making fine-grained <MathFormula tex="O(n)" /> vs. <MathFormula tex="O(n^2)" /> model-sensitive),
                the class <MathFormula tex="\mathbf{P} = \bigcup_{c \ge 1} \text{TIME}(n^c)" /> is completely invariant
                across all of them.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Introduction to the Theory of Computation (3rd ed.)',
              authors: 'Sipser, M.',
              venue: 'Cengage Learning',
              year: 2012,
            },
            {
              label: 'Computational Complexity: A Modern Approach',
              authors: 'Arora, S., & Barak, B.',
              venue: 'Cambridge University Press',
              year: 2009,
            },
          ],
        },
        {
          id: 'time-space-classes-inclusion-chain',
          title: 'Formal TIME(f(n)), SPACE(f(n)) & The Fundamental Inclusion Chain',
          subtitle:
            'Deterministic Logarithmic Space (L), Nondeterministic Logspace (NL), Deterministic & Nondeterministic Polynomial Time (P, NP), Polynomial Space (PSPACE), Exponential Time (EXP), and Nondeterministic Exponential Time (NEXP)',
          tag: 'Theory · Class Taxonomy',
          fragments: 2,
          takeaway:
            'Reusable memory makes space far more potent than time: TIME(t) ⊆ SPACE(t) ⊆ TIME(2^{O(t)}) yields L ⊆ NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXP ⊆ NEXP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ComplexityInclusionChainSvg />
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', background: 'var(--bg-subtle)', fontSize: '0.76rem', color: 'var(--text-secondary)' }}
              >
                <strong>Everyday intuition along the chain:</strong>{' '}
                <strong style={{ color: 'var(--ok)' }}>L</strong> = compare two pointers (palindrome check) ·{' '}
                <strong style={{ color: 'var(--teal)' }}>NL</strong> = walk a directed maze ·{' '}
                <strong style={{ color: 'var(--accent)' }}>P</strong> = shortest path / sorting ·{' '}
                <strong style={{ color: 'var(--warn)' }}>NP</strong> = verify a Sudoku solution ·{' '}
                <strong style={{ color: 'var(--purple)' }}>PSPACE</strong> = winning strategy in a board game ·{' '}
                <strong style={{ color: 'var(--danger)' }}>EXP</strong> = brute-force a giant puzzle.
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Configuration-Counting Bound: TIME(t) ⊆ SPACE(t) ⊆ TIME(2^{O(t)})"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Time bounds Space',
                        tex: '\\text{TIME}(t(n)) \\subseteq \\text{SPACE}(t(n))',
                        note: 'A TM executes ≤ 1 head move per step, so it touches at most t(n) + 1 tape cells.',
                      },
                      {
                        label: 'Count distinct configurations in space s(n)',
                        tex: '|\\mathcal{C}_M(x)| \\le |Q| \\cdot n \\cdot (s(n) \\cdot |\\Gamma|^{s(n)}) = 2^{O(s(n))}',
                        note: 'For s(n) ≥ log n, n = 2^{log n} folds cleanly into 2^{O(s(n))} distinct machine snapshots.',
                      },
                      {
                        label: 'Cycle avoidance bounds deterministic time',
                        tex: '\\text{SPACE}(s(n)) \\subseteq \\text{TIME}(2^{O(s(n))})',
                        note: 'A halting DTM cannot repeat a configuration without looping forever, capping runtime at |C_M(x)|.',
                      },
                      {
                        label: 'NTM simulation via DFS/BFS on configuration graph',
                        tex: '\\text{NP} \\subseteq \\text{PSPACE} \\subseteq \\text{EXP}',
                        note: 'Try all poly-size NP certificates sequentially (reusing poly space!); DFS on 2^{poly(n)} configs runs in EXP.',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why We Expect Separations Yet Cannot Prove P ≠ NP
                    </div>
                    <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Even though <MathFormula tex="\mathbf{L} \subsetneq \mathbf{PSPACE}" /> and{' '}
                      <MathFormula tex="\mathbf{P} \subsetneq \mathbf{EXP}" /> are unconditionally proven,{' '}
                      <strong>every adjacent link</strong> in{' '}
                      <MathFormula tex="\mathbf{L} \subseteq \mathbf{NL} \subseteq \mathbf{P} \subseteq \mathbf{NP} \subseteq \mathbf{PSPACE} \subseteq \mathbf{EXP}" />{' '}
                      remains open!
                    </p>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      All we know unconditionally is that at least one step between{' '}
                      <MathFormula tex="\mathbf{P}" /> and <MathFormula tex="\mathbf{EXP}" /> (and between{' '}
                      <MathFormula tex="\mathbf{L}" /> and <MathFormula tex="\mathbf{PSPACE}" />) is strict.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does space sit so strongly above time in the chain? Because time can never be rewound, whereas
                memory can be erased and reused as many times as you like. An <MathFormula tex="\mathbf{NP}" /> solver
                can try every candidate solution one after another on the same polynomial-sized scratchpad, which puts{' '}
                <MathFormula tex="\mathbf{NP} \subseteq \mathbf{PSPACE}" />.
              </p>
              <p>
                The single proof trick behind almost every arrow in the diagram is <strong>configuration counting</strong>.
                Read step 2 of the derivation carefully: if a machine uses <MathFormula tex="s(n)" /> work-tape cells,
                there are only <MathFormula tex="2^{O(s(n))}" /> possible snapshots it can ever occupy. A halting
                deterministic machine can never revisit the same snapshot (or it would loop forever!), so its runtime is
                capped by the total number of snapshots. Plugging in <MathFormula tex="s(n) = c \log_2 n" /> turns{' '}
                <MathFormula tex="2^{O(\log n)}" /> into a polynomial—which means standard Breadth-First Search (BFS) on
                the configuration graph solves any <MathFormula tex="\mathbf{NL}" /> problem in{' '}
                <MathFormula tex="\mathbf{P}" />!
              </p>
              <p>
                The green and blue brackets at the bottom highlight a humbling fact: we know the two ends are strictly
                different (<MathFormula tex="\mathbf{L} \subsetneq \mathbf{PSPACE}" /> and{' '}
                <MathFormula tex="\mathbf{P} \subsetneq \mathbf{EXP}" />), yet every single adjacent{' '}
                <MathFormula tex="\subseteq" /> sign remains unproven. Test your intuition on the configuration-graph
                counting check next before we prove those strict separations.
              </p>
              <Callout kind="pitfall" title="Do Not Confuse PSPACE with EXP">
                Because memory can be erased and reused while time cannot, <MathFormula tex="\mathbf{PSPACE}" /> holds
                all of <MathFormula tex="\mathbf{NP}" />, <MathFormula tex="\mathbf{co\text{-}NP}" />, and the entire
                Polynomial Hierarchy, yet sits inside <MathFormula tex="\mathbf{EXP}" />. Notice we do{' '}
                <em>not</em> even know whether <MathFormula tex="\mathbf{PSPACE} \neq \mathbf{EXP}" />!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On the Computational Complexity of Algorithms',
              authors: 'Hartmanis, J., & Stearns, R. E.',
              venue: 'Transactions of the American Mathematical Society, 117:285–306',
              year: 1965,
            },
          ],
        },
        {
          id: 'check-inclusion-config-counting',
          title: 'Diagnostic Check: Configuration Graphs & Space-vs-Time Inclusions',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 15.1.1',
          fragments: 0,
          takeaway:
            'A space-s(n) machine has 2^{O(s(n))} distinct configurations; BFS/reachability on that graph puts NL ⊆ P and PSPACE ⊆ EXP.',
          visual: (
            <CheckQuestion
              scenario="A Nondeterministic Turing Machine (NTM) M reads an n-bit input on a read-only tape and uses at most s(n) = 3 log₂ n bits on its read/write work tape."
              prompt="Why can a Deterministic Turing Machine (DTM) decide whether M accepts x in Deterministic Polynomial Time (P)?"
              options={[
                {
                  id: 'a',
                  label: 'M has at most poly(n) distinct configurations, so deterministic BFS finds an accepting path in P',
                  detail: 'States × input head × work-tape head × 2^{3 log₂ n} work contents is O(n^4 log n) nodes.',
                },
                {
                  id: 'b',
                  label: 'Because NTM branching always finishes in O(log n) steps regardless of tape reuse',
                  detail: 'An O(log n)-space machine can still run for polynomial time before halting.',
                },
                {
                  id: 'c',
                  label: 'Because every NTM can be simulated without time overhead by a 2-tape DTM',
                  detail: 'Simulating nondeterminism deterministically does not run in O(1) overhead.',
                },
                {
                  id: 'd',
                  label: 'Because s(n) = 3 log₂ n forces the input length n to be logarithmic',
                  detail: 'The input length is still n; only the read/write work tape is O(log n) bits.',
                },
              ]}
              correctId="a"
              explanation="With read-only input of length n and s(n) = 3 log₂ n work-tape bits, M's total number of distinct configurations (state, input head, work head, work tape) is |Q| · n · (3 log₂ n) · 2^{3 log₂ n} = poly(n). Constructing this explicit graph and running deterministic BFS/DFS checks reachability to an accepting configuration in polynomial time—proving NL ⊆ P."
            />
          ),
          notes: (
            <p>
              Count how many distinct values each piece of the machine snapshot can take—state, input-head index,
              work-head index, and work-tape contents—and multiply them together. That exact configuration-graph
              reachability view reappears in Savitch&apos;s Theorem, <code>TQBF</code>, and Immerman–Szelepcsényi later
              in this topic.
            </p>
          ),
        },
      ],
    },
    {
      id: 'hierarchy-theorems-and-ladner',
      number: '15.1.2',
      title: 'Time & Space Hierarchy Theorems and Ladner’s Theorem',
      depth: 'mechanism',
      summary:
        'Strict separation proofs via diagonalization (Time Hierarchy P ⊊ EXP, Space Hierarchy L ⊊ PSPACE) and Ladner’s delayed-diagonalization theorem proving NP-Intermediate (NPI) problems exist whenever P ≠ NP.',
      prerequisites: ['Section 15.1.1 (DTM/NTM configurations and universal simulation)'],
      terms: [
        'Time-Constructible Function',
        'Diagonalization',
        'Universal Simulator',
        'NP-Intermediate (NPI)',
      ],
      slides: [
        {
          id: 'time-space-hierarchy-diagonalization',
          title: 'Time & Space Hierarchy Theorems: Diagonalization Proves Strict Containment',
          subtitle:
            'Why giving a Deterministic Turing Machine (DTM) strictly more time or space unlocks strictly more languages: P ⊊ EXP and L ⊊ PSPACE',
          tag: 'Mechanism · Diagonalization',
          fragments: 2,
          takeaway:
            'A clocked Universal Turing Machine D simulates M_x(x) for budget f(n) and flips the answer—forcing D ∉ TIME(o(f(n)/log f(n))) and proving P ⊊ EXP and L ⊊ PSPACE.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Plain-English intuition (Diagonalization):</strong> Imagine listing every fast program{' '}
                  <MathFormula tex="M_1, M_2, M_3, \dots" /> and building a table of what <MathFormula tex="M_i" />{' '}
                  outputs on input <MathFormula tex="\langle M_i \rangle" />. A slower “contrarian” machine{' '}
                  <strong>D</strong> runs <MathFormula tex="M_i(\langle M_i \rangle)" /> inside a strict clock budget
                  and <strong>flips the answer</strong>—guaranteeing D disagrees with every single fast program on at
                  least one input! (“Time-constructible” simply means D can count up to budget <MathFormula tex="f(n)" />{' '}
                  without running over budget.)
                </p>
              </div>
              <CodeWalkthrough
                title="Diagonalizer Machine D(⟨M⟩) Proof Sketch (Time Hierarchy Theorem)"
                filename="time_hierarchy_diag.py"
                language="python"
                code={`def D(encoded_M: str) -> bool:
    # 1. Require time-constructible bound f(n) computable in O(f(n)) steps
    n = len(encoded_M)
    budget = compute_time_budget_f(n)  # e.g., f(n) = 2^n

    # 2. Simulate Universal TM U(M, M) with step-counter overhead O(log f(n))
    #    on a 2-tape DTM (Hennie-Stearns 1966)
    status, output = simulate_with_clock(M=encoded_M, inp=encoded_M, max_steps=budget)

    # 3. Diagonalize: flip M's output if it finished within budget
    if status == "HALTED":
        return not output
    return False  # Timed out -> still differs if M runs in o(f(n) / log f(n))`}
                steps={[
                  {
                    title: 'Time-Constructible Budget f(n)',
                    lines: [2, 3],
                    tag: 'Precondition',
                    explanation:
                      'D first computes f(n) inside O(f(n)) steps. Non-constructible functions can break the theorem (Gap Theorem!).',
                  },
                  {
                    title: 'Universal Simulation Overhead',
                    lines: [5, 7],
                    tag: 'Hennie–Stearns',
                    explanation:
                      'Simulating an arbitrary k-tape TM M inside one fixed 2-tape Universal TM costs O(t(n) log t(n)) steps for t(n) steps of M.',
                  },
                  {
                    title: 'The Diagonal Flip',
                    lines: [9, 12],
                    tag: 'Contradiction',
                    explanation:
                      'If some M ran in t(n) = o(f(n)/log f(n)) time and decided L(D), then D(⟨M⟩) finishes its simulation inside f(n) and returns ¬M(⟨M⟩)—contradiction!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Time Hierarchy Theorem (Hartmanis–Stearns)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      For any time-constructible <MathFormula tex="f(n)" />, if{' '}
                      <MathFormula tex="g(n) \log g(n) = o(f(n))" />, then{' '}
                      <MathFormula tex="\text{TIME}(g(n)) \subsetneq \text{TIME}(f(n))" />. Setting{' '}
                      <MathFormula tex="g(n) = n^k" /> and <MathFormula tex="f(n) = 2^n" /> proves{' '}
                      <strong><MathFormula tex="\mathbf{P} \subsetneq \mathbf{EXP}" /></strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Space Hierarchy Theorem (Even Tighter!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      For space-constructible <MathFormula tex="f(n) \ge \log n" />, any{' '}
                      <MathFormula tex="g(n) = o(f(n))" /> yields{' '}
                      <MathFormula tex="\text{SPACE}(g(n)) \subsetneq \text{SPACE}(f(n))" /> (no{' '}
                      <MathFormula tex="\log" /> factor needed because fixed-tape simulation has constant space
                      overhead!). Thus <strong><MathFormula tex="\mathbf{L} \subsetneq \mathbf{PSPACE}" /></strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three steps of <code>time_hierarchy_diag.py</code> above to see why diagonalization
                proves something genuinely unconditional. First, the contrarian machine <code>D</code> computes its step
                budget <MathFormula tex="f(n)" />—say, <MathFormula tex="2^n" /> steps. Second, it runs a fixed
                universal simulator on <MathFormula tex="(M, M)" /> with a clock, which pays a small{' '}
                <MathFormula tex="O(\log f(n))" /> bookkeeping overhead per simulated step (Hennie–Stearns 1966). Third,
                whenever <MathFormula tex="M" /> halts in time, <code>D</code> returns the exact opposite Boolean bit.
              </p>
              <p>
                Now suppose for contradiction that some fast machine <MathFormula tex="M" /> running in{' '}
                <MathFormula tex="o(f(n)/\log f(n))" /> time solved the exact same language as <code>D</code>. When we
                feed <MathFormula tex="M" /> its own description <MathFormula tex="\langle M \rangle" />, our universal
                simulator finishes comfortably inside the <MathFormula tex="f(n)" /> clock and outputs{' '}
                <MathFormula tex="\neg M(\langle M \rangle)" />—forcing <MathFormula tex="D" /> and{' '}
                <MathFormula tex="M" /> to disagree! Notice the Space Hierarchy Theorem avoids even the{' '}
                <MathFormula tex="\log" /> factor because simulating a tape machine in-place costs only a constant
                factor of extra cells.
              </p>
              <p>
                Surprisingly, the same core idea extends to nondeterministic classes too: Cook, Seiferas–Fischer–Meyer,
                and Žák proved <MathFormula tex="\text{NTIME}(n^k) \subsetneq \text{NTIME}(n^{k+1})" /> and{' '}
                <MathFormula tex="\mathbf{NP} \subsetneq \mathbf{NEXP}" /> using <em>lazy diagonalization</em>, since
                an NTM cannot directly flip another NTM&apos;s accepting branch in a single step. Next, we turn this
                diagonalization lens <em>inside</em> <MathFormula tex="\mathbf{NP}" /> itself.
              </p>
              <Callout kind="research" title="Padding Trick: Why P = NP Would Collapse EXP = NEXP">
                If <MathFormula tex="\mathbf{P} = \mathbf{NP}" />, padding every <MathFormula tex="\mathbf{NEXP}" />{' '}
                input <MathFormula tex="x" /> with <MathFormula tex="2^{|x|^c}" /> dummy symbols moves the problem into{' '}
                <MathFormula tex="\mathbf{NP} = \mathbf{P}" />, collapsing <MathFormula tex="\mathbf{EXP} = \mathbf{NEXP}" />.
                Contrapositively, proving <MathFormula tex="\mathbf{EXP} \neq \mathbf{NEXP}" /> is implied by{' '}
                <MathFormula tex="\mathbf{P} \neq \mathbf{NP}" /> (though not vice versa!).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Two-Tape vs. One-Tape Off-Line Turing Machines',
              authors: 'Hennie, F. C., & Stearns, R. E.',
              venue: 'Journal of the ACM (JACM), 13(4):533–546',
              year: 1966,
            },
            {
              label: 'A Recursive Diagonalization Technique for Nondeterministic Time Hierarchies',
              authors: 'Žák, S.',
              venue: 'Theoretical Computer Science, 26(3):327–333',
              year: 1983,
            },
          ],
        },
        {
          id: 'ladners-theorem-np-intermediate',
          title: 'Ladner’s Theorem: Why NP-Intermediate (NPI) Problems Must Exist if P ≠ NP',
          subtitle:
            'Delayed diagonalization carves an infinite hierarchy of problems strictly inside Nondeterministic Polynomial Time (NP) yet neither in P nor NP-Complete (NPC)',
          tag: 'Mechanism · Fine Structure of NP',
          fragments: 2,
          takeaway:
            'Assuming P ≠ NP, NP is not a binary cliff of P vs. NP-Complete—Ladner’s padded SAT_H forms an infinite dense lattice of NP-Intermediate degrees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <LadnerLandscapeSvg />
              <div
                className="panel-box"
                style={{ padding: '0.42rem 0.7rem', background: 'var(--bg-subtle)', borderColor: 'var(--purple-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                  <strong>Plain-English intuition (Delayed Diagonalization):</strong> Adding trailing dummy zeros to a
                  SAT formula makes it <em>artificially easier</em> relative to its new length (a brute-force search
                  on the short formula looks polynomial in the padded length!). Ladner toggles padding slowly: turn it
                  ON until <MathFormula tex="\text{SAT}_H" /> breaks every candidate poly-time solver{' '}
                  <MathFormula tex="M_i" />, then turn it OFF until it breaks every reduction from SAT—trapping{' '}
                  <MathFormula tex="\text{SAT}_H" /> forever in the middle zone!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Ladner’s Delayed-Diagonalization Padding Construction"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Define padded language SAT_H',
                        tex: '\\text{SAT}_H = \\{\\phi\\,10^{n^{H(n)}} : \\phi \\in \\text{SAT},\\; n = |\\phi|\\}',
                        note: 'Larger H(n) pads instances to huge lengths, making SAT_H easier; H(n)=O(1) keeps it NP-Complete.',
                      },
                      {
                        label: 'Slowly growing selector H(n)',
                        tex: 'H(n) = \\min\\{ i &lt; \\log\\log n : M_i \\text{ fails on } \\text{SAT}_H \\text{ or } R_i \\text{ fails } \\text{SAT} \\le_p \\text{SAT}_H \\}',
                        note: 'Check up to input size log log n in poly(n) time so H(n) itself is polynomial-time computable!',
                      },
                      {
                        label: 'Both extremes self-destruct if P ≠ NP',
                        tex: 'H(n) \\to \\infty \\implies \\text{SAT}_H \\in \\mathbf{P} \\quad\\text{vs.}\quad H(n) \\text{ bounded} \\implies \\text{SAT} \\in \\mathbf{P}',
                        note: 'If SAT_H were in P, H(n) would stall at some i, leaving almost no padding so SAT reduces to SAT_H ⇒ SAT ∈ P!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Natural NP-Intermediate Candidates in Practice
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>Graph Isomorphism (GI):</strong> Babai (2016) achieved quasi-polynomial{' '}
                        <MathFormula tex="2^{O((\log n)^3)}" /> time; if GI were NPC, the Polynomial Hierarchy would
                        collapse!
                      </li>
                      <li>
                        <strong>Integer Factoring &amp; Discrete Log:</strong> Both lie in{' '}
                        <MathFormula tex="\mathbf{NP} \cap \mathbf{co\text{-}NP}" /> and{' '}
                        <MathFormula tex="\mathbf{BQP}" /> (Shor&apos;s quantum algorithm), making NPC status deeply
                        unlikely.
                      </li>
                      <li>
                        <strong>Lattice Problems (GapSVP):</strong> Foundations of post-quantum lattice cryptography
                        lie in <MathFormula tex="\mathbf{NP} \cap \mathbf{co\text{-}NP}" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Many students picture <MathFormula tex="\mathbf{NP}" /> as a sharp cliff: every problem is either easy
                (in <MathFormula tex="\mathbf{P}" />) or maximally hard (<MathFormula tex="\mathbf{NP}" />-Complete).
                The diagram above shows why that picture is false the moment <MathFormula tex="\mathbf{P} \neq \mathbf{NP}" />.
                Ladner constructs an artificial language <MathFormula tex="\text{SAT}_H" /> by gluing{' '}
                <MathFormula tex="n^{H(n)}" /> dummy zeros onto the end of a Boolean formula <MathFormula tex="\phi" />.
                When <MathFormula tex="H(n)" /> is huge, a slow brute-force solver looks polynomial relative to the
                bloated input length; when <MathFormula tex="H(n)" /> is constant, the language stays as hard as SAT.
              </p>
              <p>
                How can a polynomial-time machine compute <MathFormula tex="H(n)" /> without solving SAT itself? By
                looking <em>far into the past</em>: it only checks whether candidate machines <MathFormula tex="M_i" /> or
                reductions <MathFormula tex="R_i" /> failed on tiny inputs up to length{' '}
                <MathFormula tex="\log \log n" />. Brute-forcing SAT on length <MathFormula tex="\log \log n" /> takes
                merely <MathFormula tex="2^{\log \log n} = \log n" /> steps—effortless inside{' '}
                <MathFormula tex="\mathbf{P}" />! This trick is called <em>delayed diagonalization</em> because the
                diagonal flip is discovered exponentially later, after <MathFormula tex="n" /> is large enough to afford
                the check.
              </p>
              <p>
                If <MathFormula tex="\text{SAT}_H" /> were ever in <MathFormula tex="\mathbf{P}" />,{' '}
                <MathFormula tex="H(n)" /> would freeze at the index of that solver, collapsing padding and forcing{' '}
                <MathFormula tex="\text{SAT} \in \mathbf{P}" />—a contradiction! Real-world cryptography relies on
                natural residents of this middle region, such as Factoring, Discrete Log, and Lattice problems.
              </p>
              <Callout kind="invariant" title="Why NP ∩ co-NP Cannot Be NP-Complete (Unless NP = co-NP)">
                If any problem in <MathFormula tex="\mathbf{NP} \cap \mathbf{co\text{-}NP}" /> (such as Factoring or
                Primality before AKS) were NP-Complete, then every problem in <MathFormula tex="\mathbf{NP}" /> would
                have succinct no-certificates, forcing <MathFormula tex="\mathbf{NP} = \mathbf{co\text{-}NP}" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On the Structure of Polynomial Time Reducibility',
              authors: 'Ladner, R. E.',
              venue: 'Journal of the ACM (JACM), 22(1):155–171',
              year: 1975,
            },
            {
              label: 'Graph Isomorphism in Quasipolynomial Time',
              authors: 'Babai, L.',
              venue: 'ACM Symposium on Theory of Computing (STOC)',
              year: 2016,
            },
          ],
        },
        {
          id: 'check-hierarchy-ladner',
          title: 'Diagnostic Check: Diagonalization Overheads & Ladner’s Theorem',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 15.1.2',
          fragments: 0,
          takeaway:
            'Time Hierarchy requires time-constructible bounds with g(n) log g(n) = o(f(n)); Ladner’s delayed diagonalization yields NP-Intermediate languages whenever P ≠ NP.',
          visual: (
            <CheckQuestion
              scenario="A theorist wants to prove a strict separation between two complexity classes and asks whether Ladner’s Theorem or the Time Hierarchy Theorem applies."
              prompt="Which statement is UNCONDITIONALLY true WITHOUT assuming P ≠ NP?"
              options={[
                {
                  id: 'a',
                  label: 'Graph Isomorphism is strictly in NP-Intermediate (neither in P nor NP-Complete)',
                  detail: 'If P = NP, then P = NP-Intermediate collapses and GI ∈ P.',
                },
                {
                  id: 'b',
                  label: 'TIME(n²) = TIME(n² log n) because constant-factor speedups erase the log n overhead',
                  detail: 'Linear Speedup removes constant factors, not a log n universal-simulation factor.',
                },
                {
                  id: 'c',
                  label: 'P ⊊ EXP and L ⊊ PSPACE hold unconditionally by Time and Space Hierarchy Theorems',
                  detail: 'Clocked diagonalization over constructible functions separates poly from exp strictly.',
                },
                {
                  id: 'd',
                  label: 'Every problem in NP is either in P or is NP-Complete',
                  detail: 'False if P ≠ NP by Ladner’s Theorem; only holds trivially if P = NP.',
                },
              ]}
              correctId="c"
              explanation="Both P ⊊ EXP (Time Hierarchy Theorem, since n^k log(n^k) = o(2^n)) and L ⊊ PSPACE (Space Hierarchy Theorem, since log n = o(n)) are unconditionally proven by diagonalization. By contrast, NP-Intermediate problems (like Ladner's SAT_H) exist conditionally IF P ≠ NP."
            />
          ),
          notes: (
            <p>
              Carefully separate what holds <em>unconditionally</em> from what requires assuming{' '}
              <MathFormula tex="\mathbf{P} \neq \mathbf{NP}" />. Also remember why constructibility matters:
              Borodin&apos;s Gap Theorem shows non-constructible bounds can create huge deserts containing no new
              languages at all—diagonalization needs a clock it can actually compute.
            </p>
          ),
        },
      ],
    },
    {
      id: 'savitch-and-pspace-completeness',
      number: '15.1.3',
      title: 'Space Complexity: Savitch’s Theorem & PSPACE-Completeness (TQBF)',
      depth: 'mechanism',
      summary:
        'Recursive midpoint search proving Savitch’s Theorem (NSPACE(s(n)) ⊆ DSPACE(s(n)²) and PSPACE = NPSPACE), plus Stockmeyer–Meyer’s reduction proving True Quantified Boolean Formula (TQBF) is PSPACE-Complete.',
      prerequisites: ['Section 15.1.1 (Configuration graphs)', 'Section 15.1.2 (Space Hierarchy)'],
      terms: [
        'Savitch’s Theorem',
        'PSPACE = NPSPACE',
        'True Quantified Boolean Formula (TQBF)',
        'Alternating Game Tree',
      ],
      slides: [
        {
          id: 'savitch-theorem-pspace-npspace',
          title: 'Savitch’s Theorem: PSPACE = NPSPACE via Recursive Midpoint Search',
          subtitle:
            'Why nondeterminism adds at most a quadratic blowup to polynomial space: NSPACE(s(n)) ⊆ DSPACE(s(n)²)',
          tag: 'Mechanism · Space Savitch',
          fragments: 2,
          takeaway:
            'Savitch’s CAN-REACH(u, v, k) halves path length k = 2^{O(s)} to k/2 while reusing the exact same work tape for left then right subcalls—bounding deterministic space by O(s(n)²) at the cost of 2^{O(s²)} time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.42rem 0.7rem', background: 'var(--bg-subtle)', borderColor: 'var(--ok-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                  <strong>Plain-English intuition (Halving + Scratchpad Reuse):</strong> To ask “can we walk from{' '}
                  <MathFormula tex="u" /> to <MathFormula tex="v" /> in <MathFormula tex="k" /> steps?” without storing
                  a huge visited list, guess every possible halfway point <MathFormula tex="w" /> and check two
                  half-length trips: <MathFormula tex="u \to w" /> in <MathFormula tex="k/2" /> steps, then{' '}
                  <strong>erase your scratchpad</strong> and reuse the <em>exact same memory</em> to check{' '}
                  <MathFormula tex="w \to v" /> in <MathFormula tex="k/2" /> steps!
                </p>
              </div>
              <StateTrace
                title="Worked Trace: CAN-REACH(C₀, C₄, 4) on a 5-Configuration NTM Path"
                columns={['Call Stack / Register', 'Active State', 'Space Transition']}
                steps={[
                  {
                    label: 'Root (k=4)',
                    status: 'normal',
                    summary: 'Check if C₀ reaches C₄ in ≤ 4 steps. Loop candidate midpoints w; test w = C₂.',
                    state: {
                      Frame_0: 'u=C₀, v=C₄, k=4, w=C₂',
                      Frame_1: 'empty',
                      Active_Bits: '1 × O(s(n))',
                    },
                  },
                  {
                    label: 'Left Subcall (k=2)',
                    status: 'normal',
                    summary: 'Recurse on left half CAN-REACH(C₀, C₂, 2) with midpoint w₁ = C₁. Base edges C₀→C₁→C₂ pass!',
                    state: {
                      Frame_0: 'u=C₀, v=C₄, k=4, w=C₂',
                      Frame_1: 'u=C₀, v=C₂, k=2, w=C₁',
                      Active_Bits: '2 × O(s(n))',
                    },
                  },
                  {
                    label: 'Reclaim & Right (k=2)',
                    status: 'ok',
                    summary: 'Left subcall returns TRUE and frees Frame_1! Reuse SAME Frame_1 memory for CAN-REACH(C₂, C₄, 2)!',
                    state: {
                      Frame_0: 'u=C₀, v=C₄, k=4, w=C₂',
                      Frame_1: 'u=C₂, v=C₄, k=2, w=C₃ (REUSED)',
                      Active_Bits: '2 × O(s(n))',
                    },
                  },
                  {
                    label: 'Accept Verdict',
                    status: 'ok',
                    summary: 'Both halves return TRUE ⇒ C₀ reaches C₄! Peak stack frames = log₂ k = O(s(n)).',
                    state: {
                      Frame_0: 'RETURN TRUE',
                      Frame_1: 'freed',
                      Active_Bits: 'O(log₂ N) × O(s(n)) = O(s(n)²)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Savitch Space Bound Proof (s(n) ≥ log n)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Configuration count',
                        tex: 'N = |\\mathcal{C}_M(x)| \\le 2^{c \\cdot s(n)}',
                        note: 'Any accepting computation of an s(n)-space NTM visits ≤ N distinct configurations.',
                      },
                      {
                        label: 'Halving recursion depth',
                        tex: 'D = \\lceil \\log_2 N \\rceil \\le c \\cdot s(n) = O(s(n))',
                        note: 'Every recursive call halves the path length budget k → k/2 until k = 1.',
                      },
                      {
                        label: 'Total active deterministic space',
                        tex: '\\text{Space} = D \\cdot O(s(n)) = O(s(n)^2)',
                        note: 'Right branch overwrites left branch stack frames; squaring a polynomial stays polynomial!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Savitch Does NOT Prove L = NL
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="s(n) = \log n" />, Savitch gives{' '}
                      <MathFormula tex="\mathbf{NL} \subseteq \text{DSPACE}((\log n)^2)" />—not{' '}
                      <MathFormula tex="O(\log n)" />! Squaring a polynomial <MathFormula tex="n^k \mapsto n^{2k}" />{' '}
                      keeps <MathFormula tex="\mathbf{PSPACE} = \mathbf{NPSPACE}" />, whereas squaring{' '}
                      <MathFormula tex="\log n \mapsto \log^2 n" /> exits <MathFormula tex="\mathbf{L}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Time and space behave very differently under nondeterminism. For time, eliminating guesses seems to cost
                an exponential blowup (that is the heart of <MathFormula tex="\mathbf{P} \stackrel{?}{=} \mathbf{NP}" />).
                For space, Savitch showed in 1970 that eliminating guesses costs merely a <em>square</em>—meaning{' '}
                <MathFormula tex="\mathbf{PSPACE} = \mathbf{NPSPACE}" />!
              </p>
              <p>
                Trace the four rows above closely to catch the key move in row 3: <code>CAN-REACH(C₀, C₄, 4)</code>{' '}
                first recurses on the left half <code>(C₀, C₂, 2)</code>. Once that call finishes and returns{' '}
                <code>TRUE</code>, all of its scratchpad memory (<code>Frame_1</code>) is completely wiped and reused
                for the right half <code>(C₂, C₄, 2)</code>. Because each recursive call halves the path budget{' '}
                <MathFormula tex="k" /> from <MathFormula tex="N = 2^{c \cdot s(n)}" /> down to <MathFormula tex="1" />,
                the stack is never deeper than <MathFormula tex="\log_2 N = O(s(n))" /> frames, and each frame holds a
                few snapshots of size <MathFormula tex="O(s(n))" />—giving total space{' '}
                <MathFormula tex="O(s(n)^2)" />.
              </p>
              <p>
                The hidden price is wall-clock time: because Savitch forgets previous work every time it erases a frame,
                it loops over all <MathFormula tex="2^{O(s(n))}" /> midpoints at every level, blowing time up to{' '}
                <MathFormula tex="2^{O(s(n)^2)}" />. Next, we reuse this exact midpoint halving trick to prove the
                canonical <MathFormula tex="\mathbf{PSPACE}" />-complete problem: <code>TQBF</code>.
              </p>
              <Callout kind="invariant" title="PSPACE = co-PSPACE Automatically">
                Because a deterministic machine can simply flip Accept and Reject on a halting{' '}
                <MathFormula tex="\mathbf{PSPACE}" /> algorithm, <MathFormula tex="\mathbf{PSPACE} = \mathbf{co\text{-}PSPACE}" />{' '}
                holds trivially—and by Savitch, <MathFormula tex="\mathbf{NPSPACE} = \mathbf{co\text{-}NPSPACE}" /> too.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Relationships Between Nondeterministic and Deterministic Tape Complexities',
              authors: 'Savitch, W. J.',
              venue: 'Journal of Computer and System Sciences (JCSS), 4(2):177–192',
              year: 1970,
            },
          ],
        },
        {
          id: 'pspace-completeness-tqbf',
          title: 'PSPACE-Completeness & True Quantified Boolean Formula (TQBF)',
          subtitle:
            'Alternating quantifiers model two-player games—and Savitch’s midpoint trick keeps the Cook–Levin-style configuration formula polynomial in size',
          tag: 'Mechanism · PSPACE-Completeness',
          fragments: 2,
          takeaway:
            'TQBF is PSPACE-Complete because ∀ quantification collapses the two recursive branches of Savitch’s midpoint predicate ψ_k(u,v) into a SINGLE recursive subformula of polynomial depth O(s(n)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.42rem 0.7rem', background: 'var(--bg-subtle)', borderColor: 'var(--purple-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                  <strong>Plain-English intuition (Alternating Quantifiers):</strong> Regular SAT asks “is there{' '}
                  <em>some</em> choice of variables (<MathFormula tex="\exists" />) that makes the formula true?”{' '}
                  <strong>TQBF</strong> turns it into a two-player game: <strong>∃x₁</strong> means <em>Player 1</em>{' '}
                  picks <MathFormula tex="x_1 \in \{0,1\}" /> trying to win; <strong>∀x₂</strong> means{' '}
                  <em>Player 2 (the adversary)</em> picks <MathFormula tex="x_2 \in \{0,1\}" /> trying to make Player 1
                  lose! The formula is True iff Player 1 has a guaranteed winning strategy against every move.
                </p>
              </div>
              <TqbfGameTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Naive Halving Fails &amp; How ∀ Fixes Blowup
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Writing <MathFormula tex="\psi_k(u,v) \equiv \exists w\, [\psi_{k/2}(u,w) \land \psi_{k/2}(w,v)]" />{' '}
                      doubles formula size at each of <MathFormula tex="n^c" /> levels—exploding to{' '}
                      <MathFormula tex="2^{n^c}" />! Instead, Stockmeyer–Meyer reuse ONE{' '}
                      <MathFormula tex="\psi_{k/2}" /> via a universal quantifier:
                    </p>
                    <MathFormula
                      display
                      tex="\psi_k(u,v) \equiv \exists w\,\forall (a,b) \in \{(u,w),(w,v)\}:\; \psi_{k/2}(a,b)"
                    />
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Canonical PSPACE-Complete Problems
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>Generalized Geography / Hex / Go (n×n):</strong> Finding a winning strategy with
                        unbounded alternating moves reduces directly from <MathFormula tex="\text{TQBF}" />.
                      </li>
                      <li>
                        <strong>Regular Expression Equivalence (ALL_REX):</strong> Checking whether a regex with
                        squaring/complement matches <MathFormula tex="\Sigma^*" />.
                      </li>
                      <li>
                        <strong>Temporal Logic Model Checking (Linear / Computation Tree Logic, LTL / CTL*):</strong>{' '}
                        Verifying safety/liveness across exponential state spaces.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the game tree above for <MathFormula tex="\exists x_1 \forall x_2 ((x_1 \lor \neg x_2) \land (x_1 \lor x_2))" />.
                If Player 1 foolishly picks <MathFormula tex="x_1 = 0" />, Player 2 responds with{' '}
                <MathFormula tex="x_2 = 1" /> and wins. So Player 1 picks <MathFormula tex="x_1 = 1" />, forcing both of
                Player 2&apos;s replies (<MathFormula tex="x_2 = 0" /> and <MathFormula tex="x_2 = 1" />) to land on True.
                Solving such a game takes only <MathFormula tex="O(n)" /> stack frames via recursive DFS—trying{' '}
                <MathFormula tex="x_i = 0" />, wiping the scratchpad, then trying <MathFormula tex="x_i = 1" />—so{' '}
                <MathFormula tex="\text{TQBF} \in \mathbf{PSPACE}" />.
              </p>
              <p>
                The cleverer direction is proving every <MathFormula tex="\mathbf{PSPACE}" /> machine reduces to{' '}
                <MathFormula tex="\text{TQBF}" /> in polynomial time. If we copy Savitch&apos;s formula verbatim—writing{' '}
                <MathFormula tex="\psi_{k/2}(u, w) \land \psi_{k/2}(w, v)" />—the formula doubles in size at every single
                halving level and explodes exponentially! Box 1 above shows Stockmeyer and Meyer&apos;s escape: write{' '}
                <MathFormula tex="\psi_{k/2}(a, b)" /> <em>only once</em> and ask the universal quantifier{' '}
                <MathFormula tex="\forall (a, b) \in \{(u, w), (w, v)\}" /> to test both halves using one selector bit.
                Now the formula grows by just <MathFormula tex="O(s(n))" /> per level, landing cleanly at{' '}
                <MathFormula tex="O(s(n)^2)" /> total size!
              </p>
              <p>
                This game-tree structure explains why proving a winning strategy in unbounded games like Generalized
                Geography or Hex is <MathFormula tex="\mathbf{PSPACE}" />-complete, and why industrial verifiers treat
                unbounded reachability differently from bounded SAT checks.
              </p>
              <Callout kind="production" title="Bounded vs. Unbounded Horizon in Formal Verification">
                Bounded Model Checking (BMC) unrolls a hardware/protocol transition relation for fixed depth{' '}
                <MathFormula tex="k" /> (an <strong>NP</strong> / SAT query). Unbounded reachability across arbitrary
                step counts becomes <strong>PSPACE-Complete</strong>, explaining why industrial verifiers combine SAT
                with inductive invariants (IC3/PDR) rather than raw QBF unrolling.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Word Problems Requiring Exponential Time',
              authors: 'Stockmeyer, L. J., & Meyer, A. R.',
              venue: 'ACM Symposium on Theory of Computing (STOC)',
              year: 1973,
            },
          ],
        },
        {
          id: 'check-savitch-tqbf',
          title: 'Diagnostic Check: Savitch Recursion & TQBF Formula Compression',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 15.1.3',
          fragments: 0,
          takeaway:
            'Universal quantification (∀) folds Savitch’s two half-path checks into one subformula—preventing exponential formula blowup in the PSPACE → TQBF reduction.',
          visual: (
            <CheckQuestion
              scenario="You are reducing a PSPACE machine M (using s(n) = n² tape cells, so N ≤ 2^{cn²} configurations) to a True Quantified Boolean Formula (TQBF) of polynomial size."
              prompt="Why cannot the reduction simply expand ψ_k(u,v) into ∃w (ψ_{k/2}(u,w) ∧ ψ_{k/2}(w,v))?"
              options={[
                {
                  id: 'a',
                  label: 'Because existential quantifiers cannot encode Boolean conjunction (∧)',
                  detail: 'Existential quantifiers combine freely with conjunctions.',
                },
                {
                  id: 'b',
                  label: 'Writing ψ_{k/2} twice doubles formula size across log₂ N = Θ(n²) levels, blowing up to 2^{Θ(n²)}',
                  detail: 'Wrapping the two endpoint pairs inside ∀(a,b) ∈ {(u,w),(w,v)} keeps one ψ_{k/2} copy per level.',
                },
                {
                  id: 'c',
                  label: 'Because Savitch’s Theorem fails when s(n) ≥ n²',
                  detail: 'Savitch holds for every space-constructible s(n) ≥ log n.',
                },
                {
                  id: 'd',
                  label: 'Because TQBF only allows existential quantifiers (∃) without universal quantifiers (∀)',
                  detail: 'TQBF explicitly alternates arbitrary ∃ and ∀ quantifiers.',
                },
              ]}
              correctId="b"
              explanation="Expanding ψ_k(u, v) into two separate copies of ψ_{k/2} yields a recurrence L(k) = 2·L(k/2) + O(s(n)), which solves to L(2^{cn²}) = 2^{Θ(n²)}—exponential, not a polynomial-time reduction! Using ∀(a,b) ∈ {(u,w), (w,v)} reduces L(k) = L(k/2) + O(s(n)), keeping total TQBF size O(s(n)²) = O(n⁴)."
            />
          ),
          notes: (
            <p>
              Write down the recurrence for formula length <MathFormula tex="L(k)" /> as a function of the path budget{' '}
              <MathFormula tex="k" /> when <MathFormula tex="\psi_{k/2}" /> appears twice versus once. That exact
              universal-quantifier reuse trick also explains why Alternating Polynomial Time equals{' '}
              <MathFormula tex="\mathbf{PSPACE}" /> (<MathFormula tex="\mathbf{AP} = \mathbf{PSPACE}" />).
            </p>
          ),
        },
      ],
    },
    {
      id: 'logspace-immerman-and-solver-internals',
      number: '15.1.4',
      title: 'Logspace Classes (L, NL, co-NL) & Solver / Verifier Internals',
      depth: 'internals',
      summary:
        'Read-only input logspace transducers, PATH as NL-Complete, Immerman–Szelepcsényi’s inductive counting proof (NL = co-NL), and Staff/Principal production internals of SAT/QBF solvers and model checkers.',
      prerequisites: ['Section 15.1.3 (Savitch and configuration reachability)'],
      terms: [
        'Logspace Transducer',
        'PATH (s-t Reachability)',
        'Immerman–Szelepcsényi Theorem',
        'Conflict-Driven Clause Learning (CDCL)',
      ],
      slides: [
        {
          id: 'logspace-classes-path-nl-complete',
          title: 'Logarithmic Space (L, NL) & Why PATH Is NL-Complete',
          subtitle:
            'Constant pointers into a read-only input tape, composable logspace reductions, and directed s-t reachability',
          tag: 'Internals · Sublinear Space',
          fragments: 2,
          takeaway:
            'O(log n) work space holds O(1) vertex indices; logspace reductions compose by recomputing input bits on demand, making directed PATH complete for NL.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    What Fits in O(log n) Bits?
                  </div>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    On an input graph with <MathFormula tex="n" /> vertices, an integer vertex ID or loop counter takes{' '}
                    <MathFormula tex="\lceil \log_2 n \rceil" /> bits. Thus an{' '}
                    <strong><MathFormula tex="\mathbf{L}" /> (Deterministic Logarithmic Space)</strong> or{' '}
                    <strong><MathFormula tex="\mathbf{NL}" /> (Nondeterministic Logarithmic Space)</strong> machine can
                    hold <MathFormula tex="O(1)" /> pointers/counters, <strong>never</strong> an array of size{' '}
                    <MathFormula tex="\Theta(n)" /> (like a BFS queue or DFS <code>visited[]</code> bitset!).
                  </p>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Example in L:</strong> Undirected <MathFormula tex="s\text{-}t" /> connectivity{' '}
                    (<code>USTCON</code>; Reingold 2008 via expander walks!).
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Directed PATH Is NL-Complete
                  </div>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Given <MathFormula tex="\langle G=(V,E), s, t \rangle" />, an <MathFormula tex="\mathbf{NL}" />{' '}
                    machine stores only <code>curr = s</code> and step count <code>steps = 0</code> (both{' '}
                    <MathFormula tex="O(\log n)" /> bits), nondeterministically jumps to an out-neighbor{' '}
                    <code>next</code> up to <MathFormula tex="|V|" /> times, and accepts if <code>curr == t</code>.
                  </p>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Conversely, any <MathFormula tex="\mathbf{NL}" /> machine&apos;s configuration graph has{' '}
                    <MathFormula tex="\text{poly}(n)" /> nodes, each representable in <MathFormula tex="O(\log n)" />{' '}
                    bits—so a logspace transducer emits <MathFormula tex="(G_M, C_{\text{start}}, C_{\text{acc}})" />!
                  </p>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Subtlety: How Logspace Reductions Compose
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      A logspace transducer <MathFormula tex="f" /> writes its <MathFormula tex="\text{poly}(n)" />-bit
                      output to a write-once tape—it cannot store <MathFormula tex="f(x)" /> in RAM! To compose{' '}
                      <MathFormula tex="g(f(x))" />, <MathFormula tex="g" /> stores only the virtual cursor index{' '}
                      <MathFormula tex="i" /> and re-runs <MathFormula tex="f(x)" /> from scratch whenever it needs bit{' '}
                      <MathFormula tex="i" /> (trading <MathFormula tex="\text{poly}(n)" /> time to stay in{' '}
                      <MathFormula tex="O(\log n)" /> space).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2-SAT ∈ NL (Implication Graph Reachability)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Each clause <MathFormula tex="(a \lor b)" /> creates edges <MathFormula tex="\neg a \to b" /> and{' '}
                      <MathFormula tex="\neg b \to a" />. Unsatisfiability reduces to checking whether some variable{' '}
                      <MathFormula tex="x" /> has paths <MathFormula tex="x \leadsto \neg x" /> and{' '}
                      <MathFormula tex="\neg x \leadsto x" />—putting 2-Literal Satisfiability (<code>2-SAT</code>) in{' '}
                      <MathFormula tex="\mathbf{co\text{-}NL} = \mathbf{NL}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Drop all the way down to the bottom of our complexity ladder: logarithmic space. With only{' '}
                <MathFormula tex="O(\log n)" /> bits on its read/write work tape, an algorithm can hold a fixed handful
                of integer loop counters and vertex IDs—like a programmer given three 64-bit registers and no heap or
                stack arrays! Because a standard BFS queue or DFS <code>visited[]</code> array requires{' '}
                <MathFormula tex="\Theta(n)" /> bits, graph reachability in <MathFormula tex="\mathbf{L}" /> and{' '}
                <MathFormula tex="\mathbf{NL}" /> requires completely different thinking.
              </p>
              <p>
                Directed <code>PATH</code> sits naturally in <MathFormula tex="\mathbf{NL}" /> because a
                nondeterministic machine only needs to remember where it stands right now (<code>curr</code>) and how
                many hops it has taken (<code>steps</code>), guessing one out-neighbor at a time. To prove{' '}
                <code>PATH</code> is <MathFormula tex="\mathbf{NL}" />-complete, we need reductions that themselves run
                in logspace—not polynomial time, which would trivially solve any <MathFormula tex="\mathbf{NL}" />{' '}
                problem during the reduction! Fragment 1 highlights the subtle composition trick: because a logspace
                transducer cannot buffer its own <MathFormula tex="\text{poly}(n)" />-bit output, composing two
                reductions recomputes each needed input bit on the fly.
              </p>
              <p>
                Now ask a startling question: checking whether a path <em>exists</em> in <MathFormula tex="\mathbf{NL}" />{' '}
                is easy (just guess the path!). How could a tiny <MathFormula tex="\mathbf{NL}" /> machine ever prove
                that <strong>no path exists</strong>? That is the celebrated Immerman–Szelepcsényi Theorem on the next
                slide.
              </p>
              <Callout kind="research" title="Reingold’s Theorem (2008): Undirected PATH ∈ L">
                While directed <code>PATH</code> is <MathFormula tex="\mathbf{NL}" />-complete, Reingold proved
                undirected reachability (<code>USTCON</code>) is in deterministic <MathFormula tex="\mathbf{L}" /> by
                iteratively powering the graph via zig-zag expander products until every connected component has
                logarithmic diameter!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Undirected Connectivity in Log-Space',
              authors: 'Reingold, O.',
              venue: 'Journal of the ACM (JACM), 55(4):1–24',
              year: 2008,
            },
          ],
        },
        {
          id: 'immerman-szelepcsenyi-nl-conl',
          title: 'Immerman–Szelepcsényi Theorem (NL = co-NL): Inductive Vertex Counting',
          subtitle:
            'How an Nondeterministic Logarithmic Space (NL) machine certifies NON-reachability (t ∉ R) in O(log n) bits without storing a visited table',
          tag: 'Internals · Inductive Counting',
          fragments: 2,
          takeaway:
            'Knowing the exact count c_d of vertices reachable within d steps lets an NL machine enumerate every u ∈ R_d (halting and rejecting if a nondeterministic branch skips one) to compute c_{d+1} and certify t ∉ R_{n−1}.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.42rem 0.7rem', background: 'var(--bg-subtle)', borderColor: 'var(--ok-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                  <strong>Plain-English intuition (Inductive Counting):</strong> Imagine a bouncer whose pocket
                  notebook only fits one number—not a full guest list. If you know there are <strong>exactly 4</strong>{' '}
                  VIPs inside (<MathFormula tex="c_d = 4" />), and someone reads you 4 <em>different</em> names in
                  strict alphabetical order (<MathFormula tex="u_1 &lt; u_2 &lt; u_3 &lt; u_4" />) with a valid ticket
                  for each, you are <strong>100% certain nobody was skipped</strong>—so if Alice isn&apos;t on that
                  short list, Alice is definitely not inside!
                </p>
              </div>
              <Derivation
                title="Inductive Counting Algorithm in O(log n) Space (c₀ → c₁ → … → c_{n−1})"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Base case d = 0',
                    tex: 'R_0 = \\{s\\}, \\quad c_0 = |R_0| = 1',
                    note: 'Only s is reachable in 0 steps. Store c_0 = 1 in O(log n) bits.',
                  },
                  {
                    label: 'Inductive step: compute c_{d+1} given c_d',
                    tex: '\\forall v \\in V:\\; \\text{enumerate all } u_1 &lt; u_2 &lt; \\dots &lt; u_{c_d} \\in R_d \\text{ nondeterministically}',
                    note: 'If a branch fails to reach u_i in ≤ d steps, REJECT that branch! Any surviving branch MUST have visited all c_d true members of R_d.',
                  },
                  {
                    label: 'Update c_{d+1} without storing R_d',
                    tex: 'v \\in R_{d+1} \\iff \\exists i \\in [1, c_d] : (u_i = v) \\lor (u_i, v) \\in E',
                    note: 'Increment counter c_{d+1} by 1 if any verified u_i reaches v in ≤ 1 edge; discard u_i immediately.',
                  },
                  {
                    label: 'Final non-reachability certificate',
                    tex: '\\text{Enumerate } c_{n-1} \\text{ distinct } u \\in R_{n-1}; \\text{ accept iff } \\forall u,\\; u \\neq t',
                    note: 'Because c_{n−1} = |R_{n−1}| is exact, seeing c_{n−1} distinct reachable nodes ≠ t proves t is unreachable!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Why Ascending Order u₁ &lt; u₂ &lt; … Prevents Double-Counting
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Enforcing strict vertex-ID order <MathFormula tex="u_{\text{prev}} &lt; u_{\text{curr}}" /> uses
                      only two <MathFormula tex="O(\log n)" />-bit registers and guarantees every guessed vertex in{' '}
                      <MathFormula tex="R_d" /> is distinct—so seeing <MathFormula tex="c_d" /> valid vertices proves
                      no reachable vertex was omitted!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Contrast with NP vs. co-NP
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Inductive counting works in <MathFormula tex="\mathbf{NL}" /> because the configuration graph has{' '}
                      <MathFormula tex="\text{poly}(n)" /> vertices (enumerable in poly time). In{' '}
                      <MathFormula tex="\mathbf{NP}" />, configuration graphs have <MathFormula tex="2^{\text{poly}(n)}" />{' '}
                      vertices—so enumerating <MathFormula tex="c_d" /> takes exponential time, leaving{' '}
                      <MathFormula tex="\mathbf{NP} \stackrel{?}{=} \mathbf{co\text{-}NP}" /> wide open!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                For nearly two decades after Savitch, theorists assumed <MathFormula tex="\mathbf{NL} \neq \mathbf{co\text{-}NL}" />,
                much like <MathFormula tex="\mathbf{NP} \neq \mathbf{co\text{-}NP}" /> today. In 1987–1988, Neil
                Immerman and Róbert Szelepcsényi independently shocked the field (and won the 1995 Gödel Prize) by
                proving they are equal—using only a couple of integer counters!
              </p>
              <p>
                Walk through the derivation step by step. Let <MathFormula tex="c_d = |R_d|" /> be the exact count of
                vertices reachable from <MathFormula tex="s" /> in at most <MathFormula tex="d" /> edges. We start at{' '}
                <MathFormula tex="c_0 = 1" /> (just <MathFormula tex="s" /> itself). Given <MathFormula tex="c_d" />,
                we test each vertex <MathFormula tex="v \in V" /> one by one: to see if <MathFormula tex="v" /> belongs
                to <MathFormula tex="R_{d+1}" />, we nondeterministically guess <MathFormula tex="c_d" /> distinct
                vertices <MathFormula tex="u_1 &lt; u_2 &lt; \dots &lt; u_{c_d}" /> in strictly ascending ID order
                (preventing double-counting with just two registers!) and guess a short proof path of length{' '}
                <MathFormula tex="\le d" /> to each one. If any guess fails, that single branch aborts. Any surviving
                branch has necessarily swept through <em>every</em> member of <MathFormula tex="R_d" />, so checking
                whether <MathFormula tex="u_i = v" /> or <MathFormula tex="(u_i, v) \in E" /> gives the exact count{' '}
                <MathFormula tex="c_{d+1}" />.
              </p>
              <p>
                Finally, knowing <MathFormula tex="c_{n-1}" /> lets one last pass guess all{' '}
                <MathFormula tex="c_{n-1}" /> distinct reachable nodes and accept only if none equals{' '}
                <MathFormula tex="t" />. Next, let us see how all these theoretical space-vs-time cliffs show up inside
                real SAT solvers, QBF engines, and model checkers.
              </p>
              <Callout kind="pitfall" title="Do Not Confuse Rejecting a Branch with Rejecting the Input">
                During step <MathFormula tex="u_i" />, if the machine guesses a path of length{' '}
                <MathFormula tex="\le d" /> that fails to reach <MathFormula tex="u_i" />, ONLY that nondeterministic
                branch aborts (halts and rejects). Because an <MathFormula tex="\mathbf{NL}" /> machine accepts iff{' '}
                <em>at least one</em> branch accepts, there always exists an honest branch that guesses the true{' '}
                <MathFormula tex="c_d" /> vertices and valid paths for each—provided the input really satisfies{' '}
                <MathFormula tex="t \notin R_{n-1}" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Nondeterministic Space Is Closed Under Complementation',
              authors: 'Immerman, N.',
              venue: 'SIAM Journal on Computing (SICOMP), 17(5):935–938',
              year: 1988,
            },
            {
              label: 'The Method of Forced Enumeration for Nondeterministic Automata',
              authors: 'Szelepcsényi, R.',
              venue: 'Acta Informatica, 26(3):279–284',
              year: 1988,
            },
          ],
        },
        {
          id: 'prod-solvers-model-checkers-internals',
          title: 'Production Internals & Staff Applications: SAT / QBF Solvers & Model Checkers',
          subtitle:
            'How Conflict-Driven Clause Learning (CDCL), Quantified Boolean Formula (QBF) solvers, and explicit-state model checkers trade Dynamic Random-Access Memory (DRAM) vs. Savitch recomputation',
          tag: 'Production · Staff Diagnostics',
          fragments: 2,
          takeaway:
            'Explicit-state model checkers (TLC/SPIN) hit a 2^{O(s)} RAM wall, CDCL SAT solvers bound memory via learnt-clause garbage collection (LBD), and QBF solvers pay exponential time across quantifier alternations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MetricChart
                title="Production Verification Engines: Space-Time Trade-Off on a 64-State Protocol (s ≈ 64 bits)"
                defaultScale="log"
                items={[
                  {
                    label: 'Explicit BFS Hash Table (TLC / SPIN)',
                    sublabel: 'Stores visited fingerprints in RAM/NVMe; fastest time if |Reachable| ≤ 10⁹ states (~64 GiB)',
                    value: 64,
                    displayValue: 'O(2^s) RAM cliff',
                    tone: 'warn',
                  },
                  {
                    label: 'CDCL Bounded SAT (Kissat / CaDiCaL)',
                    sublabel: 'Unrolls k steps (NP query); Literal Block Distance (LBD) evicts weak learnt clauses to cap RAM',
                    value: 8,
                    displayValue: 'O(k·|Φ|) + clause GC',
                    tone: 'ok',
                  },
                  {
                    label: 'QBF Search (DepQBF) — Unbounded Horizon',
                    sublabel: 'PSPACE-complete ∀/∃ search; compact O(n) stack + clause/cube learning, blows up on alternations',
                    value: 12,
                    displayValue: 'Low RAM, exp alt-time',
                    tone: 'accent',
                  },
                  {
                    label: 'Pure Savitch Midpoint Recursion',
                    sublabel: 'O(s²) bits (tiny!) but 2^{O(s²)} recomputation renders it impractical above ~12 bits',
                    value: 512,
                    displayValue: '2^{O(s²)} time stall',
                    tone: 'danger',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <CodeWalkthrough
                    title="Command-Line Interface (CLI) Diagnostics: Profiling CDCL Memory & Search Cliffs"
                    filename="diag_solver.sh"
                    language="bash"
                    code={`# 1. Measure peak Resident Set Size (RSS) & page faults of CaDiCaL/Kissat
/usr/bin/time -v kissat --time=60 protocol_bmc_k40.cnf | grep -E "c (conflicts|decisions|learned|process-time)"

# 2. Check Last-Level Cache (LLC) miss rate during unit propagation (watchlists!)
perf stat -e cycles,instructions,LLC-load-misses,dTLB-load-misses kissat protocol_bmc_k40.cnf

# 3. Inspect Z3 Satisfiability Modulo Theories (SMT) solver memory & quantifiers
z3 -st memory_max_size=16384 model_check.smt2 | grep -E "max-memory|conflicts|quant-instantiations"`}
                    steps={[
                      {
                        title: 'CDCL Conflict & Learnt-Clause Telemetry',
                        lines: [1, 2],
                        tag: 'Kissat CLI',
                        explanation:
                          'Unbounded learnt clauses grow RAM linearly with conflicts; tier-based LBD eviction (keeping glue clauses with LBD ≤ 2) stabilizes RSS.',
                      },
                      {
                        title: 'Watchlist Pointer-Chasing Bottleneck',
                        lines: [4, 5],
                        tag: 'perf stat',
                        explanation:
                          'Two-watched-literals unit propagation spends ~70–85% of CPU cycles stalled on LLC/DRAM cache misses chasing clause pointers.',
                      },
                      {
                        title: 'Quantifier Alternation Cliff in SMT/QBF',
                        lines: [7, 8],
                        tag: 'Z3 -st',
                        explanation:
                          'Switching a bound from pure NP (QF_BV) to ∀∃ quantified arrays jumps complexity from NP to PH/PSPACE—watch quant-instantiations.',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Staff Sizing Math: Explicit State Fingerprint Memory
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      In <code>TLA+ TLC</code>, storing 64-bit state fingerprints in an open-addressed table at 75% load
                      factor costs <MathFormula tex="\approx 10.7\text{ bytes/state}" />. Checking{' '}
                      <MathFormula tex="10^9" /> reachable states needs <MathFormula tex="\approx 10.7\text{ GB}" />{' '}
                      DRAM; reaching <MathFormula tex="10^{11}" /> states hits a <strong>1 TB RAM wall</strong>, forcing
                      teams to switch to Bloom-filter lossy hashing (<code>SPIN -DBITSTATE</code>) or symbolic Property
                      Directed Reachability (<code>IC3/PDR</code>) SAT verification!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Everything we built in Topic 15.1 predicts exact failure modes in production verification tools. Look at
                the log-scale comparison chart above for a tiny 64-bit protocol state vector: explicit-state model
                checkers like <code>TLC</code> or <code>SPIN</code> run straight into the{' '}
                <MathFormula tex="2^s" /> RAM cliff because they cache every visited state fingerprint in DRAM to avoid
                re-exploring cycles. Once reachable states pass a billion, hash tables hit gigabytes and then terabytes.
              </p>
              <p>
                Bounded SAT solvers (<code>Kissat</code>, <code>CaDiCaL</code>) dodge that wall by unrolling only{' '}
                <MathFormula tex="k" /> transition steps—keeping the problem inside <MathFormula tex="\mathbf{NP}" />—and
                periodically throwing away low-value learnt clauses using <strong>Literal Block Distance (LBD)</strong> so
                memory stays flat. By contrast, Quantified Boolean Formula (<code>QBF</code>) solvers tackle unbounded
                horizons where <MathFormula tex="\forall\exists" /> alternations push the problem into{' '}
                <MathFormula tex="\mathbf{PSPACE}" />: their call stack stays tiny, yet runtime explodes as alternation
                depth grows. Pure Savitch recursion sits at the extreme corner—tiny <MathFormula tex="O(s^2)" /> memory
                but unusable <MathFormula tex="2^{O(s^2)}" /> recomputation time.
              </p>
              <p>
                When profiling real solvers with the CLI commands in Fragment 1, watch two metrics first: learnt-clause
                RSS growth and last-level cache misses inside unit propagation watchlists. Try the final Topic 15.1
                diagnostic check next to sharpen your instinct for input size versus succinct state-vector width.
              </p>
              <Callout kind="production" title="Tuning Rule: Never Enable Unbounded Quantifiers on Hot CI Checks">
                In automated infrastructure verification (e.g., AWS Zelkova / IAM policy equivalence or Kubernetes RBAC
                reachability), keep queries inside decidable fragments (<code>QF_BV</code> / <code>QF_LIA</code> /
                monadic Datalog) rather than unrestricted <MathFormula tex="\forall\exists" /> quantified formulas whose
                solver latency exhibits heavy-tailed timeouts.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Predicting Learnt Clauses Quality in Modern SAT Solvers',
              authors: 'Audemard, G., & Simon, L.',
              venue: 'International Joint Conference on Artificial Intelligence (IJCAI)',
              year: 2009,
            },
            {
              label: 'Efficient Implementation of Property Directed Reachability (IC3/PDR)',
              authors: 'Een, N., Mishchenko, A., & Brayton, R.',
              venue: 'Formal Methods in Computer-Aided Design (FMCAD)',
              year: 2011,
            },
          ],
        },
        {
          id: 'check-nl-and-solver-sizing',
          title: 'Diagnostic Check: Immerman–Szelepcsényi & Production Space Cliffs',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 15.1.4',
          fragments: 0,
          takeaway:
            'Immerman–Szelepcsényi proves NL = co-NL via inductive reachability counts c_d in O(log n) bits; explicit model checkers trade 2^s RAM for fast BFS whereas CDCL SAT uses LBD clause eviction.',
          visual: (
            <CheckQuestion
              scenario="An engineer claims that because NL = co-NL (Immerman–Szelepcsényi), an explicit-state model checker like TLA+ TLC can verify non-reachability of a bug state in a 10¹²-state protocol using only O(log(10¹²)) ≈ 40 bits of RAM."
              prompt="Why is that engineering extrapolation misleading for practical wall-clock verification time?"
              options={[
                {
                  id: 'a',
                  label: 'Because Immerman–Szelepcsényi only applies to undirected graphs, not directed transition systems',
                  detail: 'Immerman–Szelepcsényi holds for all directed graphs (PATH ∈ NL = co-NL).',
                },
                {
                  id: 'b',
                  label: 'Because O(log N) space prevents storing any integer greater than log N',
                  detail: 'O(log N) bits CAN store an integer up to N = 10¹².',
                },
                {
                  id: 'c',
                  label: 'Because co-NL machines cannot output Boolean Accept/Reject decisions',
                  detail: 'Every decision class outputs Accept/Reject.',
                },
                {
                  id: 'd',
                  label: 'An NL machine uses nondeterminism; simulating it deterministically still requires poly(N) = poly(10¹²) time (or O(log² N) space with 2^{O(log² N)} Savitch time)',
                  detail: 'Logspace in N = 2^s is still exponential in the state-vector bit-width s.',
                },
              ]}
              correctId="d"
              explanation="Two compounding facts break the naive claim: (1) NL = co-NL proves existence of a NONDETERMINISTIC O(log N)-space verifier, whereas real deterministic CPUs must simulate NL via either BFS (taking O(N) = 10¹² RAM and time) or Savitch's recursion (taking O(log² N) space and N^{O(log N)} time!). (2) N = 10¹² is already exponential in the protocol's state bit-width s, which is why real systems use symbolic IC3/PDR SAT rather than explicit enumeration."
            />
          ),
          notes: (
            <p>
              Watch the sneaky trap between <em>explicit graph size</em> <MathFormula tex="N" /> and{' '}
              <em>protocol state-vector bit-width</em> <MathFormula tex="s" /> (where <MathFormula tex="N = 2^s" />).
              Also remember what kind of machine Immerman–Szelepcsényi gives you—and what real CPUs actually execute.
            </p>
          ),
        },
      ],
    },
  ],
};
