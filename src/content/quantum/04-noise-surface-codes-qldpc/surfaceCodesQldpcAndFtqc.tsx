import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { SurfaceCodeSyndromeLab } from './labs/SurfaceCodeSyndromeLab';

function SurfaceCodeCheckerboardSvg() {
  const cols = [100, 175, 250];
  const rows = [62, 132, 202];

  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Rotated Surface Code checkerboard showing weight-4 and weight-2 X and Z stabilizer plaquettes, logical X-bar vertical chain, logical Z-bar horizontal chain, and code distance scaling parameters"
    >
      {/* Left Panel: Checkerboard Lattice */}
      <rect x="14" y="10" width="380" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="204" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Rotated Surface Code Patch [[d², 1, d]] (d = 3)
      </text>

      {/* Boundary arches */}
      <path d="M 100 62 A 37.5 28 0 0 1 175 62 Z" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="137.5" y="49" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        X₂
      </text>
      <path d="M 175 202 A 37.5 28 0 0 0 250 202 Z" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="212.5" y="219" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        X₂
      </text>
      <path d="M 100 132 A 28 35 0 0 0 100 202 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="82" y="170" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Z₂
      </text>
      <path d="M 250 62 A 28 35 0 0 1 250 132 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="268" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Z₂
      </text>

      {/* Bulk plaquettes */}
      <rect x="100" y="62" width="75" height="70" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="137.5" y="101" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Z₄
      </text>
      <rect x="175" y="62" width="75" height="70" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="212.5" y="101" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        X₄
      </text>
      <rect x="100" y="132" width="75" height="70" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="137.5" y="171" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        X₄
      </text>
      <rect x="175" y="132" width="75" height="70" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="212.5" y="171" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Z₄
      </text>

      {/* Logical Z-bar horizontal chain (top row) and Logical X-bar vertical chain (right col) */}
      <line x1="100" y1="62" x2="250" y2="62" stroke="var(--warn)" strokeWidth="3.2" strokeDasharray="5 3" />
      <line x1="250" y1="62" x2="250" y2="202" stroke="var(--ok)" strokeWidth="3.2" strokeDasharray="5 3" />

      {/* Data qubits */}
      {rows.map((ry, r) =>
        cols.map((cx, c) => (
          <g key={`sc-node-${r}-${c}`}>
            <circle cx={cx} cy={ry} r="9.5" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.6" />
            <text x={cx} y={ry + 3.2} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r * 3 + c}
            </text>
          </g>
        ))
      )}

      {/* Logical chain badges clear of nodes */}
      <rect x="278" y="114" width="104" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="330" y="129" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Logical X̄ (col)
      </text>
      <text x="330" y="142" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Weight d = 3
      </text>

      <rect x="115" y="226" width="190" height="20" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="210" y="239" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Logical Z̄ (top row): Weight d = 3
      </text>

      {/* Right Panel: Why Surface Codes Dominate Hardware */}
      <rect x="412" y="10" width="394" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="430" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        Topological CSS Design: Nearest-Neighbor Only!
      </text>

      <rect x="430" y="48" width="358" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="444" y="68" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. Planar 2D Grid + Weight-4 Parity Checks
      </text>
      <text x="444" y="85" fontSize="9.5" fill="var(--text-secondary)">
        Every stabilizer touches at most 4 adjacent data qubits via 1 ancilla
      </text>
      <text x="444" y="99" fontSize="9.3" fill="var(--text-muted)">
        Zero long-range wires needed — matches superconducting chips!
      </text>

      <rect x="430" y="116" width="358" height="58" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="444" y="136" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        2. Commutativity via Even Overlap (0 or 2)
      </text>
      <text x="444" y="153" fontSize="9.5" fill="var(--text-secondary)">
        Adjacent X₄ and Z₄ tiles share exactly 2 data qubits → [X_a, Z_b] = 0
      </text>
      <text x="444" y="167" fontSize="9.3" fill="var(--text-muted)">
        Z-plaquettes catch X flips; X-plaquettes catch Z flips independently
      </text>

      <rect x="430" y="184" width="358" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="444" y="204" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        3. Code Distance d = Minimum Logical Operator Weight
      </text>
      <text x="444" y="221" fontSize="9.1" fill="var(--text-secondary)">
        Undetected fault must span all d qubits edge-to-edge
      </text>
      <text x="444" y="235" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Corrects t = ⌊(d−1)/2⌋ faults · Uses 2d² − 1 total physical qubits
      </text>
    </svg>
  );
}

function QldpcVsSurfaceSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between 2D planar Surface Codes encoding k=1 logical qubit at vanishing rate 1/d squared versus Quantum Low-Density Parity-Check qLDPC codes achieving constant rate k/n using bounded non-local couplers"
    >
      {/* Left: Surface Code */}
      <rect x="14" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--warn)">
        A. 2D Surface Code: Rate k/n = 1/d² → 0
      </text>
      <text x="32" y="51" fontSize="9.8" fill="var(--text-muted)">
        Bravyi–Poulin–Terhal (BPT) 2D locality bound: k·d² ≤ O(n)
      </text>

      <rect x="32" y="66" width="350" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="207" y="88" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        d = 25 → 2(25)² − 1 = 1,249 qubits / 1 logical qubit!
      </text>
      <text x="207" y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Only nearest-neighbor 2D coupling, but steep spatial qubit tax
      </text>

      <rect x="32" y="132" width="350" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        12 logical qubits at d = 12 needs ~3,456 physical qubits
      </text>
      <text x="207" y="170" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        (12 independent patches × 288 physical data + ancilla qubits)
      </text>

      {/* Right: qLDPC Code */}
      <rect x="420" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="438" y="34" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. qLDPC Codes: Constant Rate k/n = Θ(1)
      </text>
      <text x="438" y="51" fontSize="9.8" fill="var(--text-muted)">
        Bounded-weight checks (w = O(1)) + non-local torus/expander edges
      </text>

      <rect x="438" y="66" width="350" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="88" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        IBM "Gross" BB Code: [[144, 12, 12]] (+144 ancillas = 288)
      </text>
      <text x="613" y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Packs 12 logical qubits at distance 12 into 288 total physical qubits!
      </text>

      <rect x="438" y="132" width="350" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="613" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        &gt;10× Qubit Reduction vs. Surface Code
      </text>
      <text x="613" y="170" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Tradeoff: requires long-range couplers or shuttled neutral atoms
      </text>
    </svg>
  );
}

export const surfaceCodesQldpcAndFtqcTopic: Topic = {
  id: 'surface-codes-qldpc-ftqc',
  number: '7.2',
  title: 'Surface Codes, Threshold Theorem, qLDPC & Magic-State Distillation',
  summary:
    'Scale from Shor’s code to planar 2D Surface Codes with local checkerboard stabilizers, derive the Threshold Theorem exponential suppression law, compare constant-rate qLDPC architectures, resolve the Eastin–Knill T-gate bottleneck via Magic-State Distillation, and explore the interactive SurfaceCodeSyndromeLab.',
  status: 'ready',
  sections: [
    {
      id: 'surface-codes-and-threshold-theorem',
      number: '7.2.1',
      title: '2D Planar Surface Codes & the Fault-Tolerance Threshold Theorem',
      depth: 'mechanism',
      summary:
        'Encode logical qubits across topological boundary chains on a 2D checkerboard lattice and derive why operating below the physical threshold p_th exponentially suppresses logical error rates as distance d grows.',
      prerequisites: ['syndrome-collapse-three-qubit-shor'],
      terms: [
        'Surface Code',
        'Code Distance (d)',
        'Minimum-Weight Perfect Matching (MWPM)',
        'Threshold Theorem',
        'Error Suppression Factor (Λ)',
      ],
      slides: [
        {
          id: 'surface-codes-checkerboard-distance',
          title: '2D Planar Surface Codes: Checkerboard Stabilizers & Code Distance d',
          subtitle: 'Topological Quantum Error Correction (QEC) using nearest-neighbor parity checks on a 2D grid',
          tag: 'Mechanism · Topological QEC',
          fragments: 2,
          takeaway:
            'A rotated [[d², 1, d]] Surface Code tiles alternating X and Z plaquettes on a 2D grid; any undetected logical operator must stretch across all d qubits from one boundary to its opposite.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SurfaceCodeCheckerboardSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Calderbank–Shor–Steane (CSS) Plaquettes</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Originally formulated on a torus by Alexei Kitaev (2003) and flattened onto a planar patch with
                      open boundaries, each interior square measures either <MathFormula tex="X^{\otimes 4}" /> (catching{' '}
                      <MathFormula tex="Z" /> phase flips) or <MathFormula tex="Z^{\otimes 4}" /> (catching{' '}
                      <MathFormula tex="X" /> bit flips). Physical errors appear as pairs of{' '}
                      <strong>syndrome defects</strong> at the endpoints of error chains!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Decoding via Minimum-Weight Perfect Matching (MWPM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When sparse errors trigger pairs of defects across space-time syndrome rounds, classical decoders
                      run <strong>Minimum-Weight Perfect Matching (MWPM)</strong> (Edmonds’ blossom algorithm / Sparse
                      Blossom) in real time (<MathFormula tex="\sim 1\,\mu\text{s}" /> per round) to pair defects with
                      the shortest Pauli chain—correcting any pattern of weight{' '}
                      <MathFormula tex="\le \lfloor(d-1)/2\rfloor" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did the <strong>Surface Code</strong> become the workhorse of superconducting and trapped-ion
                roadmaps? Unlike Shor’s code (which needs weight-6 non-local checks) or general codes, the planar
                rotated Surface Code requires <em>only 2D nearest-neighbor interactions</em> (degree-4 connectivity),
                and achieves a remarkably high circuit-level fault-tolerance threshold near{' '}
                <MathFormula tex="p_{\text{th}} \approx 1\%" />.
              </p>
              <p>
                Crucially, the decoder does <em>not</em> need to guess the exact physical qubits that failed—it only needs
                its recovery chain plus the true error chain to form closed loops (stabilizers) rather than a chain
                connecting opposite boundaries (logical <MathFormula tex="\bar{X}" /> or <MathFormula tex="\bar{Z}" />).
              </p>
            </>
          ),
          terms: ['Surface Code', 'Code Distance (d)', 'Minimum-Weight Perfect Matching (MWPM)'],
          references: [
            {
              label: 'Fault-tolerant quantum computation by anyons',
              authors: 'Kitaev, A. Yu.',
              venue: 'Annals of Physics, 303(1), pp. 2–30',
              year: 2003,
            },
            {
              label: 'Surface codes: Towards practical large-scale quantum computation',
              authors: 'Fowler, A. G., Mariantoni, M., Martinis, J. M., & Cleland, A. N.',
              venue: 'Physical Review A, 86(3), 032324',
              year: 2012,
            },
          ],
        },
        {
          id: 'threshold-theorem-exponential-suppression',
          title: 'The Threshold Theorem & Exponential Logical Error Suppression',
          subtitle: 'When physical gate error p sits below p_th, larger codes win exponentially—above p_th, redundancy hurts',
          tag: 'Mechanism · Scaling Law',
          fragments: 1,
          takeaway:
            'Below the physical threshold (p < p_th ≈ 1%), logical error rate scales as ε_L ∝ (p / p_th)^{(d+1)/2} = Λ^{-(d+1)/2}, turning noisy qubits into arbitrarily reliable FTQC memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving Logical Failure Probability as a Function of Physical Error p and Distance d"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Count minimum uncorrectable error chains',
                    tex: 't = \\left\\lfloor \\frac{d - 1}{2} \\right\\rfloor \\implies \\text{minimum failing weight is } t + 1 = \\frac{d + 1}{2} \\text{ (odd } d\\text{)}',
                    note: 'A distance-d code corrects every error pattern of weight ≤ t; failure begins when at least (d+1)/2 faults align along a logical chain.',
                  },
                  {
                    label: 'Bound combinatorial path multiplicity vs. p^{(d+1)/2}',
                    tex: '\\varepsilon_L(d, p) \\approx C \\left(\\frac{p}{p_{\\text{th}}}\\right)^{(d+1)/2} = C \\cdot \\Lambda^{-(d+1)/2}, \\qquad \\Lambda \\equiv \\frac{p_{\\text{th}}}{p}',
                    note: 'Here p_th absorbs the combinatorial factor of how many weight-(d+1)/2 error chains exist per round (~1% circuit-level for Surface Codes).',
                  },
                  {
                    label: 'Interpret the Threshold Dichotomy (Λ > 1 vs. Λ < 1)',
                    tex: 'p < p_{\\text{th}} \\;(\\Lambda > 1) \\implies \\lim_{d\\to\\infty} \\varepsilon_L = 0 \\qquad\\text{vs.}\\qquad p > p_{\\text{th}} \\;(\\Lambda < 1) \\implies \\text{larger } d \\text{ is WORSE!}',
                    note: 'Above threshold, adding more noisy qubits injects faults faster than redundant checks can match them. Below threshold, every +2 step in distance divides ε_L by Λ!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Illustrative Logical Error per Cycle ε_L vs. Code Distance d at p = 0.1% (p_th ≈ 1%, Λ ≈ 10)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'd = 3 (17 qubits)',
                      sublabel: 'Corrects t = 1 fault: ~(0.1)¹·⁵ scale (~10⁻²)',
                      value: 10000000,
                      displayValue: '~10⁻² / cycle',
                      tone: 'danger',
                    },
                    {
                      label: 'd = 7 (97 qubits)',
                      sublabel: 'Corrects t = 3 faults: Λ⁻⁴ suppression (~10⁻⁴)',
                      value: 100000,
                      displayValue: '~10⁻⁴ / cycle',
                      tone: 'warn',
                    },
                    {
                      label: 'd = 15 (449 qubits)',
                      sublabel: 'Corrects t = 7 faults: Λ⁻⁸ suppression (~10⁻⁸)',
                      value: 10,
                      displayValue: '~10⁻⁸ / cycle',
                      tone: 'accent',
                    },
                    {
                      label: 'd = 23 (1,057 qubits)',
                      sublabel: 'Corrects t = 11 faults: Fault-Tolerant Quantum Computing (FTQC) regime',
                      value: 1,
                      displayValue: '< 10⁻¹¹ / cycle',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Log₁₀ relative error rate (normalized to d=23 = 1). With error suppression factor Λ ≈ 2–10 below threshold, increasing d from 3 to 23 slashes logical failure by >9 orders of magnitude."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The <strong>Threshold Theorem</strong> (Aharonov &amp; Ben-Or 1997; Kitaev 1997; Knill, Laflamme &amp;
                Zurek 1998) resolved the central theoretical objection to quantum computing: you do <em>not</em> need
                zero physical noise to run arbitrarily deep algorithms like Shor’s factoring—you only need physical error
                rates below a constant threshold <MathFormula tex="p_{\text{th}}" />!
              </p>
              <Callout kind="research" title="Experimental Milestone: Below-Threshold Suppression (2024)">
                In December 2024, Google Quantum AI demonstrated on their 105-qubit <em>Willow</em> superconducting
                processor that scaling a rotated Surface Code from <MathFormula tex="d=3 \to 5 \to 7" /> achieved an
                error suppression factor of <MathFormula tex="\Lambda = 2.14 \pm 0.02" /> per distance step of 2, pushing
                logical memory lifetime beyond the best constituent physical qubit!
              </Callout>
            </>
          ),
          terms: ['Threshold Theorem', 'Error Suppression Factor (Λ)'],
          references: [
            {
              label: 'Fault-tolerant quantum computation with constant error',
              authors: 'Aharonov, D. & Ben-Or, M.',
              venue: 'Proceedings of the 29th Annual ACM Symposium on Theory of Computing (STOC), pp. 176–188',
              year: 1997,
            },
            {
              label: 'Quantum error correction below the surface code threshold',
              authors: 'Google Quantum AI and Collaborators',
              venue: 'Nature, 638, pp. 920–926',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-surface-code-distance-threshold',
          title: 'Diagnostic Check: Code Distance d & Threshold Scaling',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Increasing surface code distance by +2 (e.g. d=5 to d=7) multiplies logical suppression by Λ = p_th / p only when physical noise sits below threshold (Λ > 1).',
          visual: (
            <CheckQuestion
              scenario="A hardware team operates a rotated Surface Code below threshold with error suppression factor Λ = p_th / p = 4. At distance d = 5 (49 total physical qubits including ancillas), the logical error rate per cycle is ε_L(5) = 1.6 × 10⁻³."
              prompt="Approximately what logical error rate ε_L(7) and total physical qubit count (data + ancilla, 2d² − 1) do they get when scaling up to distance d = 7?"
              options={[
                {
                  id: 'a',
                  label: 'ε_L(7) ≈ 4.0 × 10⁻⁴ (4× lower) using 97 physical qubits (2·7² − 1)',
                  detail: 'Correct: stepping d from 5 to 7 increases (d+1)/2 by 1, dividing ε_L by Λ = 4 while qubit count scales as 2d² − 1 = 97.',
                },
                {
                  id: 'b',
                  label: 'ε_L(7) ≈ 1.0 × 10⁻⁴ (16× lower) using 49 physical qubits',
                  detail: 'Divides by Λ² instead of Λ and forgets that qubit count grows quadratically as 2d² − 1.',
                },
                {
                  id: 'c',
                  label: 'ε_L(7) ≈ 6.4 × 10⁻³ (4× worse) because adding more noisy qubits increases failures',
                  detail: 'Applies above-threshold behavior (Λ < 1) even though the scenario states Λ = 4 > 1.',
                },
                {
                  id: 'd',
                  label: 'ε_L(7) ≈ 4.0 × 10⁻⁴ using 14 physical qubits (2d)',
                  detail: 'Confuses 1D repetition code qubit scaling (2d−1) with 2D Surface Code area scaling (2d²−1).',
                },
              ]}
              correctId="a"
              explanation="Since ε_L(d) ∝ Λ^{-(d+1)/2}, moving from d = 5 ((5+1)/2 = 3) to d = 7 ((7+1)/2 = 4) adds one extra factor of Λ = 4 in suppression: 1.6×10⁻³ / 4 = 4.0×10⁻⁴. A rotated distance-d patch uses d² data qubits plus d² − 1 stabilizer ancillas = 2(7²) − 1 = 97 physical qubits."
            />
          ),
          notes: (
            <>
              <p>
                Look at the quadratic qubit cost when scaling a 2D planar Surface Code: each patch encodes{' '}
                <MathFormula tex="k = 1" /> logical qubit in <MathFormula tex="2d^2 - 1" /> physical qubits (data +
                ancilla). Stepping distance from <MathFormula tex="d = 5" /> to <MathFormula tex="d = 7" /> adds one
                more suppression factor <MathFormula tex="\Lambda = 4" /> while growing patch size from{' '}
                <MathFormula tex="49" /> to <MathFormula tex="97" /> physical qubits; reaching <MathFormula tex="d = 25" />{' '}
                requires <MathFormula tex="1{,}249" /> physical qubits per logical qubit!
              </p>
              <p>
                Breaking that quadratic <MathFormula tex="1/d^2" /> rate ceiling is precisely why Section 7.2.2 moves
                to constant-rate <strong>Quantum Low-Density Parity-Check (qLDPC)</strong> codes using sparse
                long-range parity checks.
              </p>
            </>
          ),
          terms: ['Code Distance (d)', 'Error Suppression Factor (Λ)', 'Threshold Theorem'],
        },
      ],
    },
    {
      id: 'qldpc-magic-states-and-syndrome-lab',
      number: '7.2.2',
      title: 'qLDPC Constant-Rate Codes, Magic-State Distillation & Syndrome Lab',
      depth: 'sota',
      summary:
        'Break the 2D Surface Code 1/d² rate bound using Quantum Low-Density Parity-Check (qLDPC) codes, examine why Eastin–Knill forces Magic-State Distillation for logical T gates, and run the interactive SurfaceCodeSyndromeLab.',
      prerequisites: ['surface-codes-and-threshold-theorem'],
      terms: [
        'Quantum Low-Density Parity-Check (qLDPC)',
        'Bivariate Bicycle (BB) Code',
        'Eastin–Knill Theorem',
        'Magic-State Distillation',
        'Lattice Surgery',
      ],
      slides: [
        {
          id: 'qldpc-constant-rate-overhead',
          title: 'Quantum Low-Density Parity-Check (qLDPC) Codes: Constant-Rate Overhead',
          subtitle: 'Why relaxing 2D nearest-neighbor geometry breaks the Bravyi–Poulin–Terhal 1/d² ceiling by >10×',
          tag: 'SOTA · High-Rate QEC',
          fragments: 2,
          takeaway:
            '2D local codes satisfy k·d² ≤ O(n), forcing vanishing rate k/n → 0; Quantum Low-Density Parity-Check (qLDPC) codes use bounded-weight non-local checks to achieve constant rate k/n = Θ(1) and up to >10× qubit savings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <QldpcVsSurfaceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. What Makes a Code "qLDPC"?</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>Quantum Low-Density Parity-Check (qLDPC)</strong> code keeps every stabilizer check
                      sparse—touching at most <MathFormula tex="w = O(1)" /> qubits (e.g., weight-6 checks), and each
                      qubit participates in <MathFormula tex="O(1)" /> checks—so syndrome circuits stay shallow and keep
                      high thresholds (<MathFormula tex="\sim 0.7\%" />), while dropping 2D planarity for a small number
                      of long-range edges!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Bivariate Bicycle (BB) Codes &amp; Hardware Fit
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Bravyi et al. (2024) introduced <strong>Bivariate Bicycle (BB)</strong> codes such as{' '}
                      <span className="mono">[[144, 12, 12]]</span> ("Gross" code): 12 logical qubits protected to
                      distance 12 in just 288 physical qubits (a <strong>&gt;10×</strong> qubit saving over 12{' '}
                      <MathFormula tex="d=12" /> Surface Codes!). Neutral-atom optical tweezers and superconducting
                      multilayer couplers now target BB/qLDPC architectures directly.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 2010, Bravyi, Poulin, and Terhal proved a strict geometric no-go theorem: any stabilizer code whose
                checks are local in a 2D plane is trapped by <MathFormula tex="k d^2 \le O(n)" />. To raise distance{' '}
                <MathFormula tex="d" />, Surface Codes must blow up <MathFormula tex="n \propto d^2" /> per logical qubit.
              </p>
              <p>
                By lifting checks off a flat 2D grid onto higher-dimensional product graphs (such as Panteleev–Kalachev’s
                "good" qLDPC codes with <MathFormula tex="k = \Theta(n)" /> and <MathFormula tex="d = \Theta(n)" />, or
                hardware-friendly weight-6 <strong>Bivariate Bicycle</strong> codes embedding into two planar layers),
                qLDPC memories slash a 1-million-qubit FTQC blueprint down toward ~100,000 physical qubits!
              </p>
            </>
          ),
          terms: ['Quantum Low-Density Parity-Check (qLDPC)', 'Bivariate Bicycle (BB) Code'],
          references: [
            {
              label: 'High-threshold and low-overhead fault-tolerant quantum memory',
              authors: 'Bravyi, S., Cross, A. W., Gambetta, J. M., Maslov, D., Rall, P., & Yoder, T. J.',
              venue: 'Nature, 627, pp. 778–782',
              year: 2024,
            },
            {
              label: 'Tradeoffs for reliable quantum information storage in 2D systems',
              authors: 'Bravyi, S., Poulin, D., & Terhal, B.',
              venue: 'Physical Review Letters, 104(5), 050503',
              year: 2010,
            },
          ],
        },
        {
          id: 'magic-state-distillation-t-bottleneck',
          title: 'Fault-Tolerant Logical Gates: Eastin–Knill & Magic-State Distillation',
          subtitle: 'Why Clifford gates are cheap in Fault-Tolerant Quantum Computing (FTQC) while T gates dominate chip area',
          tag: 'Internals · FTQC Bottleneck',
          fragments: 1,
          takeaway:
            'By the Eastin–Knill Theorem, no QEC code implements a universal gate set transversally; Surface Codes run Cliffords via lattice surgery and burn most physical qubits in Magic-State Distillation T-factories.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">1. Eastin–Knill No-Go &amp; Lattice Surgery</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                    <strong>Eastin–Knill Theorem (2009):</strong> No non-trivial QEC code can implement a continuous or
                    universal gate set purely <em>transversally</em> (applying qubit-by-qubit physical gates without
                    cross-qubit entanglement that spreads errors).
                  </p>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Cheap Clifford Gates:</strong> On Surface Codes, transversal{' '}
                      <MathFormula tex="X, Z, H" /> (with patch rotation) and <strong>Lattice Surgery</strong> (merging
                      and splitting patch boundaries to execute logical <strong>Controlled-NOT (CNOT)</strong> and{' '}
                      <MathFormula tex="S" />) are native and fault-tolerant.
                    </div>
                    <div>
                      <strong>The Non-Clifford T Wall:</strong> Without <MathFormula tex="T" />, Gottesman–Knill makes
                      the entire fault-tolerant computer classically simulable!
                    </div>
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. Magic-State Distillation (15-to-1 T-Factories)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                    To execute logical <MathFormula tex="T" /> without breaking fault tolerance,{' '}
                    <strong>FTQC</strong> architectures run dedicated distillation factories:
                  </p>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Step A (Inject):</strong> Prepare noisy physical{' '}
                      <MathFormula tex="|A\rangle = T|+\rangle = (|0\rangle + e^{i\pi/4}|1\rangle)/\sqrt{2}" /> states
                      inside low-distance patches with raw error <MathFormula tex="p \sim 10^{-3}" />.
                    </div>
                    <div>
                      <strong>Step B (Distill 15 → 1):</strong> Run a Clifford-only <MathFormula tex="[[15,1,3]]" />{' '}
                      Reed–Muller check circuit (Bravyi–Kitaev 2005) on 15 noisy{' '}
                      <MathFormula tex="|A\rangle" /> inputs, post-selecting on trivial syndromes to output 1 purified
                      magic state with error <MathFormula tex="35p^3 \approx 3.5 \times 10^{-8}" />!
                    </div>
                    <div>
                      <strong>Step C (Gate Teleport):</strong> Consume purified <MathFormula tex="|A\rangle" /> via one
                      logical CNOT + measurement + conditional <MathFormula tex="S" /> to apply logical{' '}
                      <MathFormula tex="T" />!
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Typical Physical Qubit Budget in a Large-Scale FTQC Shor / Chemistry Architecture (~10⁶ Qubits)"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Magic-State Distillation (T-Factories)',
                      sublabel: '2–3 rounds of 15-to-1 distillation supplying continuous T-gate throughput',
                      value: 65,
                      displayValue: '~60–75% of physical qubits',
                      tone: 'purple',
                    },
                    {
                      label: 'Logical Memory & Routing Buses',
                      sublabel: 'Algorithmic data patches + lattice-surgery ancilla channels',
                      value: 35,
                      displayValue: '~25–40% of physical qubits',
                      tone: 'accent',
                    },
                  ]}
                  footnote="Because Clifford gates are native and T gates consume entire 15-to-1 distillation factories, minimizing T-count and T-depth (Ch 2) directly shrinks hardware footprint."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Everything from Chapter 2 through Chapter 7 now locks together: in Chapter 2 we saw why{' '}
                <code>Clifford + T</code> is universal while Cliffords alone are classically simulable; in Chapters 4–6
                we compiled Shor’s modular exponentiation, QSVT chemistry, and lattice-surgery schedules into discrete <code>CNOT + H + T</code>{' '}
                gates; here in Chapter 7
                we see why physical hardware splits into two dramatically unequal regimes:
              </p>
              <ul>
                <li>
                  <strong>Logical Memory Patches (Surface Code or qLDPC):</strong> Store qubits and execute Clifford gates
                  via lattice surgery.
                </li>
                <li>
                  <strong>Magic-State T-Factories:</strong> Repeatedly distill noisy <MathFormula tex="|A\rangle" />{' '}
                  ancillas (<MathFormula tex="p \mapsto 35p^3 \mapsto 35(35p^3)^3" />) so non-Clifford{' '}
                  <MathFormula tex="T" /> gates can be injected via gate teleportation. Recent 2024 "magic state
                  cultivation" proposals aim to cut this factory footprint further!
                </li>
              </ul>
            </>
          ),
          terms: ['Eastin–Knill Theorem', 'Magic-State Distillation', 'Lattice Surgery'],
          references: [
            {
              label: 'Restrictions on Transversal Encoded Quantum Gate Sets',
              authors: 'Eastin, B. & Knill, E.',
              venue: 'Physical Review Letters, 102(11), 110502',
              year: 2009,
            },
            {
              label: 'Universal quantum computation with ideal Clifford gates and noisy ancillas',
              authors: 'Bravyi, S. & Kitaev, A.',
              venue: 'Physical Review A, 71(2), 022316',
              year: 2005,
            },
          ],
        },
        {
          id: 'surface-code-syndrome-lab',
          title: 'Interactive Lab: Rotated Surface Code [[9, 1, 3]] Syndrome & MWPM Decoder',
          subtitle: 'Predict at Step 0, extract X/Z syndromes, watch MWPM match defects, and test the distance-3 breaking point',
          tag: 'Interactive Lab · Surface Code QEC',
          fragments: 0,
          takeaway:
            'Independent CSS Z- and X-plaquettes isolate any weight-1 error (X, Z, or Y) up to stabilizer degeneracy, while a weight-2 error chain tricks MWPM into a silent logical fault.',
          visual: <SurfaceCodeSyndromeLab />,
          notes: (
            <>
              <p>
                Step through all four Predict–Observe–Explain (POE) presets and the clickable Fault-Injection Sandbox:
              </p>
              <ol>
                <li>
                  <strong>Single X₄ Error:</strong> Watch interior <MathFormula tex="Z_A, Z_B" /> plaquettes turn red
                  (<MathFormula tex="-1" />) while <MathFormula tex="X" />-checks stay silent; MWPM pairs the two
                  defects across <MathFormula tex="D_4" /> (weight 1).
                </li>
                <li>
                  <strong>Single Y₄ (CSS Decoupling):</strong> Observe <MathFormula tex="Y_4 = iX_4 Z_4" /> trigger
                  all four interior checks simultaneously, yet independent <MathFormula tex="X" /> and{' '}
                  <MathFormula tex="Z" /> decoders recover it cleanly.
                </li>
                <li>
                  <strong>Degenerate X₁ vs. X₀:</strong> Both <MathFormula tex="X_1" /> and <MathFormula tex="X_0" />{' '}
                  yield the single defect <MathFormula tex="\{Z_A\}" />. Applying <MathFormula tex="X_0" /> leaves
                  residual <MathFormula tex="X_0 X_1 = X_C \in \mathcal{S}" />—harmless stabilizer degeneracy!
                </li>
                <li>
                  <strong>Weight-2 Z₁Z₂ Failure:</strong> Adjacent <MathFormula tex="Z_1" /> and <MathFormula tex="Z_2" />{' '}
                  cancel <MathFormula tex="X_A" /> mod 2, leaving only <MathFormula tex="X_C" />. MWPM applies{' '}
                  <MathFormula tex="Z_0" />, creating <MathFormula tex="Z_0 Z_1 Z_2 = \bar{Z}" /> (a silent logical
                  phase-flip!).
                </li>
              </ol>
            </>
          ),
          terms: ['Surface Code', 'Minimum-Weight Perfect Matching (MWPM)', 'Code Distance (d)'],
        },
        {
          id: 'check-qldpc-magic-state-distillation',
          title: 'Diagnostic Check: qLDPC Overhead & Magic-State Distillation',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'qLDPC codes overcome the 2D 1/d² rate bound via bounded-weight non-local checks, while Magic-State Distillation overcomes Eastin–Knill by purifying |A⟩ = T|+⟩ states with Clifford circuits.',
          visual: (
            <CheckQuestion
              scenario="An architect wants to run a fault-tolerant quantum algorithm containing 10⁸ logical T gates and 100 logical data qubits at logical error below 10⁻¹⁰."
              prompt="Which architectural statement accurately describes how qLDPC memory and Magic-State Distillation interact to solve this?"
              options={[
                {
                  id: 'a',
                  label: 'qLDPC codes support transversal T gates directly on all 100 logical qubits, eliminating Magic-State Distillation',
                  detail: 'Violates the Eastin–Knill Theorem: no QEC code supports a universal transversal gate set.',
                },
                {
                  id: 'b',
                  label: '2D Surface Codes achieve constant encoding rate k/n = Θ(1) as distance d grows, matching qLDPC memory efficiency',
                  detail: 'Violates the Bravyi–Poulin–Terhal 2D bound k·d² ≤ O(n): Surface Code rate vanishes as 1/d².',
                },
                {
                  id: 'c',
                  label: 'Magic-State Distillation consumes noisy non-Clifford T gates to purify Clifford CNOT gates from error p to p³',
                  detail: 'Inverted: Clifford gates are already native/cheap; distillation uses Clifford checks to purify noisy |A⟩ = T|+⟩ magic states.',
                },
                {
                  id: 'd',
                  label: 'qLDPC compresses memory via constant-rate checks, while 15-to-1 Clifford factories purify |A⟩ = T|+⟩ to inject T gates',
                  detail: 'Correct: qLDPC targets memory overhead while Magic-State Distillation supplies non-Clifford T gates around Eastin–Knill.',
                },
              ]}
              correctId="d"
              explanation="Eastin–Knill forbids a universal transversal gate set in any QEC code (including Surface Codes and qLDPC). Therefore, high-rate qLDPC codes (like Bivariate Bicycle [[144,12,12]]) compress logical memory qubits by >10× via constant-rate bounded-weight checks, while dedicated 15-to-1 Clifford distillation factories purify noisy |A⟩ = T|+⟩ magic states (p → 35p³ per round) so T gates can be teleported into the computation."
            />
          ),
          notes: (
            <>
              <p>
                Notice the clean division of labor in a fault-tolerant quantum computer: <strong>qLDPC codes</strong>{' '}
                (such as IBM’s weight-6 Bivariate Bicycle <span className="mono">[[144, 12, 12]]</span> code) solve the{' '}
                <em>memory</em> problem by breaking the 2D planar <MathFormula tex="1/d^2" /> rate ceiling using sparse
                long-range parity checks, saving <MathFormula tex="&gt;10\times" /> in physical qubit count.
              </p>
              <p>
                Separately, because the <strong>Eastin–Knill Theorem</strong> forbids any code from performing a
                universal gate set purely transversally, <strong>Magic-State Distillation</strong> (15-to-1 factories
                running cheap Clifford checks to purify <MathFormula tex="|A\rangle = T|+\rangle" /> from error{' '}
                <MathFormula tex="p \to 35p^3" />) solves the <em>non-Clifford compute</em> problem. Pairing high-rate
                qLDPC memory with faster magic-state factories—or 2024 magic-state cultivation—is a leading frontier in
                2024–2026 fault-tolerant architecture design.
              </p>
            </>
          ),
          terms: ['Quantum Low-Density Parity-Check (qLDPC)', 'Magic-State Distillation', 'Eastin–Knill Theorem'],
        },
      ],
    },
  ],
};
