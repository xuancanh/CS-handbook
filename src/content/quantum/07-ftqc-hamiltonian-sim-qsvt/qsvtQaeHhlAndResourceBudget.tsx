import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { HamiltonianQsvtLab } from './labs/HamiltonianQsvtLab';

function BlockEncodingQspSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Block-encoding unitary U_A embedding A/alpha in the top-left corner and Quantum Signal Processing alternating U_A with single-qubit phase rotations exp(i phi_k Z)"
    >
      {/* Left: Block Encoding Matrix */}
      <rect x="14" y="10" width="320" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="174" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Block-Encoding U_A (α ≥ ‖A‖)
      </text>

      <rect x="78" y="52" width="192" height="106" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="174" y1="52" x2="174" y2="158" stroke="var(--border-strong)" strokeDasharray="3 3" />
      <line x1="78" y1="105" x2="270" y2="105" stroke="var(--border-strong)" strokeDasharray="3 3" />
      <rect x="78" y="52" width="96" height="53" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="126" y="83" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A / α
      </text>
      <text x="222" y="83" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">*</text>
      <text x="126" y="136" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">*</text>
      <text x="222" y="136" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">*</text>
      <text x="174" y="179" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (⟨0^a| ⊗ I) U_A (|0^a⟩ ⊗ I) = A / α
      </text>

      {/* Right: QSVT Alternating Circuit */}
      <rect x="352" y="10" width="454" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="579" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. QSP / QSVT Alternating Phase Sequence (Degree d)
      </text>

      <line x1="376" y1="78" x2="784" y2="78" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="376" y1="126" x2="784" y2="126" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="374" y="68" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">|0⟩_signal</text>
      <text x="374" y="144" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">|ψ⟩_sys</text>

      {[420, 520, 620, 720].map((x, idx) => (
        <g key={x}>
          <rect x={x} y="62" width="38" height="32" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x={x + 19} y="81" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            Z(φ{idx})
          </text>
          {idx < 3 && (
            <g>
              <rect x={x + 48} y="66" width="42" height="72" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
              <text x={x + 69} y="106" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {idx % 2 === 0 ? 'U_A' : 'U_A†'}
              </text>
            </g>
          )}
        </g>
      ))}
      <text x="579" y="177" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Top-left block becomes polynomial P^(SV)(A / α) of degree d!
      </text>
    </svg>
  );
}

const FTQC_SIZING_PYTHON = `import math

def budget_ftqc_t_factories(n_logical: int, n_t_gates: int, p_phys: float = 1e-3,
                            p_th: float = 1e-2, cycle_us: float = 1.0,
                            n_factories: int = 12):
    """Staff FTQC sizing: Surface Code distance d + magic-state factory throughput."""
    lam = p_th / p_phys
    target_err_per_cycle = 0.01 / max(1, n_t_gates * 10)
    # Solve (p_phys / p_th)^((d+1)/2) <= target_err_per_cycle
    d = math.ceil((2 * math.log(0.1 / target_err_per_cycle)) / math.log(lam) - 1)
    if d % 2 == 0:
        d += 1
    mem_qubits = n_logical * (2 * d * d - 1)
    # 2-level 15-to-1 factory footprint (~4,700 phys qubits @ p=1e-3)
    factory_qubits = n_factories * 4700
    t_cycles_per_factory = 6 * d
    t_per_sec = n_factories * (1e6 / cycle_us) / t_cycles_per_factory
    runtime_hours = (n_t_gates / t_per_sec) / 3600.0
    return {
        "distance_d": d,
        "total_phys_qubits": mem_qubits + factory_qubits,
        "factory_share_pct": round(100 * factory_qubits / (mem_qubits + factory_qubits), 1),
        "runtime_hours": round(runtime_hours, 2),
    }

print(budget_ftqc_t_factories(n_logical=120, n_t_gates=5_000_000_000))`;

export const qsvtQaeHhlAndResourceBudgetTopic: Topic = {
  id: 'qsvt-qae-hhl-ftqc-resources',
  number: '5.2',
  title: 'QSVT Grand Unification, QAE, Input Bottlenecks & Staff FTQC Budgeting',
  summary:
    'Unify Grover, Hamiltonian simulation, and HHL matrix inversion inside Quantum Singular Value Transformation (QSVT), audit QRAM and Tang dequantization caveats, inspect 2024–2026 FeMoco/battery resource estimates, and budget FTQC T-factories.',
  status: 'ready',
  sections: [
    {
      id: 'block-encoding-qsp-qsvt-qae-hhl',
      number: '5.2.1',
      title: 'Block-Encoding, QSP/QSVT Grand Unification, QAE & HHL/QRAM Caveats',
      depth: 'mechanism',
      summary:
        'Master Block-Encoding and Chebyshev Quantum Signal Processing (QSP), unify major quantum algorithms under QSVT, contrast QAE Heisenberg scaling, and dissect Aaronson’s HHL caveats and Tang’s dequantization.',
      prerequisites: ['lcu-and-optimal-qubitization'],
      terms: [
        'Block-Encoding',
        'Quantum Signal Processing (QSP)',
        'Quantum Singular Value Transformation (QSVT)',
        'Quantum Amplitude Estimation (QAE)',
        'HHL Algorithm',
        'QRAM Bottleneck',
        'Dequantization',
      ],
      slides: [
        {
          id: 'block-encoding-and-qsp-chebyshev',
          title: 'Block-Encoding & Quantum Signal Processing (QSP) Chebyshev Synthesis',
          subtitle: 'Turning one single-qubit phase vector (φ₀, …, φ_d) into any bounded matrix polynomial P(A)',
          tag: 'Mechanism · QSP Foundations',
          fragments: 2,
          takeaway:
            'Block-encoding embeds an arbitrary matrix A/α inside a unitary U_A; Quantum Signal Processing (QSP) interleaves a signal operator with single-qubit Z(φ_k) rotations to synthesize any bounded parity-pure Chebyshev polynomial P(x) with |P(x)| ≤ 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BlockEncodingQspSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Block-Encoding Generalizes Everything</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Hamiltonians, graph adjacency matrices, and linear-system matrices <MathFormula tex="A" /> are
                      typically <em>non-unitary</em>. A unitary <MathFormula tex="U_A" /> is an{' '}
                      <MathFormula tex="(\alpha, a, \epsilon)" />-<strong>block-encoding</strong> of <MathFormula tex="A" />{' '}
                      when <MathFormula tex="\|A - \alpha(\langle 0^a|\otimes I) U_A (|0^a\rangle\otimes I)\| \le \epsilon" />.
                      Every LCU circuit is immediately a block-encoding!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. QSP Signal Polynomial Theorem (Low–Yoder–Chuang)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Define single-qubit signal matrix <MathFormula tex="W(x) = \begin{pmatrix}x & i\sqrt{1-x^2}\\ i\sqrt{1-x^2} & x\end{pmatrix}" />.
                      Multiplying <MathFormula tex="e^{i\phi_0 Z} W(x) e^{i\phi_1 Z}\cdots W(x) e^{i\phi_d Z}" /> yields
                      top-left entry <MathFormula tex="P(x)" />—which can match <em>any</em> degree-<MathFormula tex="d" />{' '}
                      real Chebyshev polynomial expansion <MathFormula tex="\sum c_k T_k(x)" /> satisfying parity and{' '}
                      <MathFormula tex="|P(x)| \le 1" /> on <MathFormula tex="[-1, 1]" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels of the diagram above from left to right. On the left, a{' '}
                <strong>block-encoding</strong> embeds a non-unitary matrix <MathFormula tex="A/\alpha" /> inside the
                top-left <MathFormula tex="|0^a\rangle\langle 0^a|" /> corner of a larger unitary matrix{' '}
                <MathFormula tex="U_A" />. The sub-normalization factor <MathFormula tex="\alpha \ge \|A\|" /> ensures
                all singular values stay inside <MathFormula tex="[-1, 1]" /> so the surrounding matrix can be completed
                unitarily.
              </p>
              <p>
                On the right, <strong>Quantum Signal Processing (QSP)</strong> alternates calls to{' '}
                <MathFormula tex="U_A" /> (and <MathFormula tex="U_A^\dagger" />) with single-qubit phase gates{' '}
                <MathFormula tex="Z(\phi_k)" /> on just <strong>one extra signal qubit</strong>. Remarkably, all
                coefficients of an entire degree-<MathFormula tex="d" /> Chebyshev polynomial <MathFormula tex="P(A/\alpha)" />{' '}
                are stored classically in those <MathFormula tex="d+1" /> rotation angles <MathFormula tex="\phi_0,\dots,\phi_d" />!
              </p>
            </>
          ),
          terms: ['Block-Encoding', 'Quantum Signal Processing (QSP)'],
          references: [
            {
              label: 'Methodology of resonant equiangular composite quantum gates',
              authors: 'Low, G. H., Yoder, T. J., & Chuang, I. L.',
              venue: 'Physical Review X, 6(4), 041067',
              year: 2016,
            },
          ],
        },
        {
          id: 'qsvt-grand-unification-qae-hhl',
          title: 'Quantum Singular Value Transformation (QSVT) & Quantum Amplitude Estimation (QAE)',
          subtitle: 'Gilyén–Su–Low–Wiebe (STOC 2019): unifying Search, Hamiltonian Simulation, QPE, and HHL Matrix Inversion',
          tag: 'Formal Theory · Grand Unification',
          fragments: 1,
          takeaway:
            'QSVT lifts QSP to rectangular matrices A = UΣV† by transforming singular values σ_k ↦ P^(SV)(σ_k); changing only the classical phase angles recovers Grover, Hamiltonian simulation, QAE, and O(κ log(1/ε)) matrix inversion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="QSVT Grand Unification Table: Same Circuit Template, Four Polynomials"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Grover / Fixed-Point Amplitude Amplification (Chebyshev T_d)',
                    tex: 'P_{\\text{amp}}(x) = (-1)^k T_{2k+1}(x) \\;\\text{ or }\\; \\text{sign-threshold poly} \\implies O(\\sqrt{N}) \\text{ without overshooting!}',
                    note: 'Fixed-point QSVT amplifies any unknown overlap σ ≥ δ to 1−ε monotonically, curing Grover’s infamous "soufflé problem" where extra steps overshoot the target.',
                  },
                  {
                    label: '2. Optimal Hamiltonian Simulation (Jacobi–Anger Expansion)',
                    tex: 'e^{-ixt} = J_0(t) + 2\\sum_{k=1}^{\\infty} i^k J_k(t) T_k(x) \\implies d = \\mathcal{O}\\!\\left(\\alpha t + \\frac{\\log(1/\\epsilon)}{\\log\\log(1/\\epsilon)}\\right)',
                    note: 'Bessel coefficients J_k(t) decay super-exponentially once k > e·t/2, giving optimal additive Hamiltonian simulation directly from QSVT.',
                  },
                  {
                    label: '3. Matrix Inversion / HHL (Odd 1/x Polynomial on [1/κ, 1])',
                    tex: 'P_{\\text{inv}}(\\sigma) \\approx \\frac{1}{\\kappa \\sigma} \\;\\text{for } |\\sigma| \\in [1/\\kappa, 1] \\implies A^{-1}|b\\rangle \\text{ in } \\mathcal{O}\\!\\left(\\kappa\\,\\mathrm{polylog}(\\kappa/\\epsilon)\\right)',
                    note: 'Replaces QPE in Harrow–Hassidim–Lloyd (HHL, 2009) — cutting precision dependence from O(κ²/ε) exponentially down to O(κ log(1/ε))!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Quantum Amplitude Estimation (QAE): O(1/ε) Heisenberg Limit vs. O(1/ε²) Monte Carlo
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Given unitary <MathFormula tex="\mathcal{A}|0\rangle = \sqrt{1-a}|\Psi_0\rangle + \sqrt{a}|\Psi_1\rangle" />,
                    classical Monte Carlo sampling estimates <MathFormula tex="a" /> to error <MathFormula tex="\epsilon" /> in{' '}
                    <MathFormula tex="O(1/\epsilon^2)" /> shots. <strong>QAE</strong> (Brassard et al., 2002) runs QPE (or
                    modern QFT-free <em>Iterative QAE</em>, Grinko et al. 2021) on the Grover iterator{' '}
                    <MathFormula tex="Q" /> whose eigenangles are <MathFormula tex="\pm 2\arcsin\sqrt{a}" />, achieving{' '}
                    <MathFormula tex="O(1/\epsilon)" /> queries—a quadratic speedup for option pricing, risk VaR, and
                    expectation estimation!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before 2019, quantum algorithms looked like an unrelated zoo of clever tricks: Grover reflection, Shor
                QPE, HHL matrix inversion, and LCU Taylor simulation. Gilyén, Su, Low &amp; Wiebe (<em>STOC</em> 2019;
                see also Martyn et al. <em>PRX Quantum</em> 2021) proved that almost every non-Abelian quantum algorithm is
                simply <strong>QSVT</strong> running a different bounded polynomial on a block-encoded matrix!
              </p>
            </>
          ),
          terms: [
            'Quantum Singular Value Transformation (QSVT)',
            'Quantum Amplitude Estimation (QAE)',
            'HHL Algorithm',
          ],
          references: [
            {
              label: 'Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics',
              authors: 'Gilyén, A., Su, Y., Low, G. H., & Wiebe, N.',
              venue: 'Proceedings of the 51st Annual ACM SIGACT Symposium on Theory of Computing (STOC), pp. 193–204',
              year: 2019,
            },
            {
              label: 'Grand Unification of Quantum Algorithms',
              authors: 'Martyn, J. M., Rossi, Z. M., Tan, A. K., & Chuang, I. L.',
              venue: 'PRX Quantum, 2(4), 040203',
              year: 2021,
            },
          ],
        },
        {
          id: 'qram-bottleneck-hhl-tang-dequantization',
          title: 'The Input-Loading Wall: HHL Caveats, QRAM & Tang’s Dequantization',
          subtitle: 'Why HHL and quantum linear-algebra speedups vanish when data must be loaded from classical RAM—and how Tang dequantized low-rank QML',
          tag: 'Deep Trade-Off · Dequantization',
          fragments: 2,
          takeaway:
            'HHL/QSVT linear-system speedups require O(log N) state preparation, sparse/well-conditioned A (κ, s = polylog N), and scalar expectation readout; without QRAM or on low-rank data, Ewin Tang (2019) proved classical sampling matches quantum speedups.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Aaronson’s Four HHL Fine-Print Traps (2015)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                      <div>
                        <strong>1. State-Prep / QRAM Bottleneck:</strong> Loading an arbitrary{' '}
                        <MathFormula tex="N" />-entry vector <MathFormula tex="|b\rangle" /> or dense matrix{' '}
                        <MathFormula tex="A" /> into amplitudes takes <MathFormula tex="O(N)" /> gates—instantly
                        erasing the <MathFormula tex="O(\log N)" /> quantum speedup unless data is procedurally
                        generated (PDEs) or served by speculative <MathFormula tex="O(N)" />-hardware <strong>QRAM</strong>!
                      </div>
                      <div>
                        <strong>2. Sparsity &amp; Condition Number κ:</strong> Runtime scales as{' '}
                        <MathFormula tex="O(\kappa s^2 \log N)" />; ill-conditioned (<MathFormula tex="\kappa \sim N" />)
                        or dense matrices destroy exponential advantage.
                      </div>
                      <div>
                        <strong>3. Output Readout Trap:</strong> HHL prepares the state <MathFormula tex="|x\rangle \propto A^{-1}|b\rangle" />;
                        reading all <MathFormula tex="N" /> components requires <MathFormula tex="\Omega(N)" /> shots!
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Ewin Tang’s Quantum-Inspired Dequantization (STOC 2019)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                      Many early Quantum Machine Learning (QML) papers (e.g. Kerenidis–Prakash 2016 recommendation systems)
                      assumed <strong>Quantum Random Access Memory (QRAM)</strong> plus low-rank matrices.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In 2018/2019, 18-year-old undergrad <strong>Ewin Tang</strong> proved that if a classical computer
                      gets the <em>analogous</em> <MathFormula tex="\ell_2" />-norm <strong>Sampling &amp; Query (SQ)</strong>{' '}
                      tree data structure used to build QRAM, classical Monte Carlo SVD runs in{' '}
                      <MathFormula tex="\mathrm{poly}(k, \log N)" /> time—completely <strong>dequantizing</strong>{' '}
                      claimed exponential speedups for recommendation systems, low-rank PCA, and low-rank linear regression!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Where Exponential Linear-Algebra Speedups DO Survive">
                Genuine exponential advantage survives when <MathFormula tex="A" /> is <em>sparse, procedurally specified</em>{' '}
                (like 3D differential-equation PDE stencils or molecular Hamiltonians with <MathFormula tex="O(\mathrm{poly}\log N)" />{' '}
                entries and zero QRAM needed) AND you only need a global scalar observable{' '}
                <MathFormula tex="\langle x | M | x \rangle" />, not the full vector!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Also note hardware reality for <strong>QRAM</strong>: a bucket-brigade QRAM storing <MathFormula tex="N" />{' '}
                classical bits still requires <MathFormula tex="\Theta(N)" /> physical quantum router hardware and faces
                severe active error-correction overhead (Hann et al., <em>PRX Quantum</em> 2021)—meaning any claim
                relying on "free" <MathFormula tex="O(\log N)" /> QRAM loading of big classical tables must be audited
                with extreme skepticism!
              </p>
            </>
          ),
          terms: ['HHL Algorithm', 'QRAM Bottleneck', 'Dequantization'],
          references: [
            {
              label: 'Read the fine print',
              authors: 'Aaronson, S.',
              venue: 'Nature Physics, 11, pp. 291–293',
              year: 2015,
            },
            {
              label: 'A quantum-inspired classical algorithm for recommendation systems',
              authors: 'Tang, E.',
              venue: 'Proceedings of the 51st Annual ACM SIGACT Symposium on Theory of Computing (STOC), pp. 217–228',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-hhl-qram-tang-audit',
          title: 'Diagnostic Check: Auditing HHL, QRAM & Dequantization Claims',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'HHL/QSVT exponential speedups vanish if loading dense classical vectors takes O(N) gates, if κ scales with N, if full output vectors are read out, or if low-rank data admits Tang SQ dequantization.',
          visual: (
            <CheckQuestion
              scenario="A fintech pitch claims: 'Our fault-tolerant HHL/QSVT engine will invert dense N × N covariance matrices (N = 10⁸, rank k = 10, loaded from an SQL database) and return all 10⁸ portfolio weights exponentially faster than classical supercomputers.'"
              prompt="Which flaw(s) invalidate this exponential speedup claim?"
              options={[
                {
                  id: 'a',
                  label: 'Loading 10⁸ unstructured SQL entries costs Ω(N) gates without QRAM, returning all 10⁸ weights costs Ω(N) readout shots, and rank-10 matrices are classically dequantized by Tang’s SQ algorithm',
                  detail: 'Correct: all three Aaronson/Tang barriers hit simultaneously (dense input loading, full-vector readout, and low-rank classical dequantization).',
                },
                {
                  id: 'b',
                  label: 'HHL only works on symmetric matrices and fails on positive-definite covariance matrices',
                  detail: 'Covariance matrices are Hermitian and positive-semidefinite; Hermitian embedding handles general matrices too.',
                },
                {
                  id: 'c',
                  label: 'QSVT can invert matrices only when condition number κ > N',
                  detail: 'Large κ makes QSVT slower (O(κ log(1/ε))), not faster.',
                },
                {
                  id: 'd',
                  label: 'Tang’s dequantization only applies to Shor’s factoring algorithm, not linear algebra',
                  detail: 'Tang dequantized low-rank linear-algebra QML algorithms; Shor’s factoring remains untouched.',
                },
              ]}
              correctId="a"
              explanation="Every piece of the pitch breaks an Aaronson/Tang condition: (1) loading dense SQL data into quantum amplitudes takes O(N) gates; (2) reading out all N portfolio weights takes Ω(N) tomographic measurements; and (3) a low-rank (k = 10) covariance matrix with norm-sampling access is solved classically in poly(k, log N) time by Tang’s quantum-inspired SQ algorithm."
            />
          ),
          notes: (
            <p>
              Contrast this with Section 5.2.2: in <strong>ab initio quantum chemistry</strong> (FeMoco nitrogenase,
              battery electrolytes), the Hamiltonian is specified compactly by <MathFormula tex="O(N^4)" /> integrals
              in <MathFormula tex="N \sim 100\text{–}150" /> orbitals defining a <MathFormula tex="2^N" />-dimensional
              Hilbert space—no QRAM big-data bottleneck and no low-rank dequantization!
            </p>
          ),
          terms: ['HHL Algorithm', 'QRAM Bottleneck', 'Dequantization'],
        },
      ],
    },
    {
      id: 'sota-chemistry-staff-ftqc-lab',
      number: '5.2.2',
      title: '2024–2026 SOTA Chemistry Estimates, Staff T-Budgeting & Lab',
      depth: 'sota',
      summary:
        'Analyze QSVT/Qubitization resource estimates for FeMoco nitrogenase and Li-ion battery electrolytes, size surface-code distance d and parallel magic-state factories, and explore HamiltonianQsvtLab.',
      prerequisites: ['block-encoding-qsp-qsvt-qae-hhl'],
      terms: [
        'FeMoco Nitrogenase',
        'Tensor Hypercontraction (THC)',
        'Toffoli / T-Gate Count',
        'Magic-State Factory Allocation',
        'Spacetime Volume',
      ],
      slides: [
        {
          id: 'sota-femoco-and-li-ion-chemistry',
          title: '2024–2026 SOTA: FeMoco Nitrogenase & Li-Ion Electrolyte Resource Estimates',
          subtitle: 'How Qubitization + Tensor Hypercontraction (THC) slashed chemical FTQC estimates from trillions of gates down toward billions',
          tag: '2024–2026 SOTA · Quantum Chemistry',
          fragments: 1,
          takeaway:
            'Moving from Trotter–Suzuki to Qubitization + Tensor Hypercontraction (THC) cut FeMoco ground-state resource estimates by >100× down to ~10⁹–10¹⁰ Toffoli gates and ~4M physical surface-code qubits; similar QSVT/qubitization pipelines now target Li-ion battery electrolytes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Evolution of FeMoco Nitrogenase (76–152 Spin-Orbitals) Fault-Tolerant Toffoli / T-Gate Estimates"
                defaultScale="log"
                items={[
                  {
                    label: 'Reiher et al. (PNAS 2017) — Trotterization',
                    sublabel: 'Early 1st/2nd-order Trotter QPE benchmark (54 orbitals)',
                    value: 100000000000000,
                    displayValue: '~10¹⁴–10¹⁵ T gates',
                    tone: 'danger',
                  },
                  {
                    label: 'von Burg et al. (PRR 2021) — Double-Factorized Qubitization',
                    sublabel: 'Low-rank tensor factorization + Qubitization QPE (152 spin-orb)',
                    value: 10000000000,
                    displayValue: '~1.0 × 10¹⁰ Toffolis',
                    tone: 'warn',
                  },
                  {
                    label: 'Lee et al. (PRX Quantum 2021) — Tensor Hypercontraction (THC)',
                    sublabel: 'Compresses 1-norm α via non-orthogonal THC + Qubitization',
                    value: 5300000000,
                    displayValue: '~5.3 × 10⁹ Toffolis (~4M phys)',
                    tone: 'ok',
                  },
                  {
                    label: 'Li-Ion Battery FEC/EC Electrolyte (Kim et al. 2022–2025)',
                    sublabel: 'Double-factorized / THC Qubitization for SEI reduction chemistry',
                    value: 2000000000,
                    displayValue: '~10⁹–10¹⁰ Toffolis (~2–4M phys)',
                    tone: 'accent',
                  },
                ]}
                footnote="Log₁₀ scale. Cutting the Hamiltonian block-encoding 1-norm α via Tensor Hypercontraction (THC) and Qubitization shrunk FeMoco runtime from centuries down to ~days at 1 μs Surface Code cycles."
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="2024–2026 Frontier: Initial-State Overlap & qLDPC Synergy">
                  Even optimal Qubitization QPE succeeds with probability <MathFormula tex="|\langle \psi_{\text{init}} | E_0 \rangle|^2" />.
                  Active 2024–2026 research pairs classical Matrix Product State (DMRG) warm-start states with QSVT phase
                  estimation and high-rate qLDPC memories (Chapter 7) to drive physical footprints below 1 million qubits!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>FeMoco</strong> (the iron-molybdenum cofactor inside nitrogenase that fixes atmospheric{' '}
                <MathFormula tex="\text{N}_2" /> into ammonia at room temperature) and <strong>Li-ion solid-electrolyte
                interphase (SEI)</strong> chemistry (ethylene carbonate / fluoroethylene carbonate reduction pathways,
                Kim et al. <em>PRR</em> 2022) are flagship FTQC targets: strong multi-reference 3d transition-metal
                electron correlation breaks classical DFT and CCSD(T), yet active spaces sit around 100–160 spin-orbitals.
              </p>
            </>
          ),
          terms: ['FeMoco Nitrogenase', 'Tensor Hypercontraction (THC)', 'Toffoli / T-Gate Count'],
          references: [
            {
              label: 'Even More Efficient Quantum Computations of Chemistry Through Tensor Hypercontraction',
              authors: 'Lee, J., Berry, D. W., Gidney, C., Huggins, W. J., McClean, J. R., Wiebe, N., & Babbush, R.',
              venue: 'PRX Quantum, 2(3), 030305',
              year: 2021,
            },
            {
              label: 'Fault-tolerant resource estimate for quantum chemical simulations: Case study on Li-ion battery electrolyte molecules',
              authors: 'Kim, I. H. et al.',
              venue: 'Physical Review Research, 4(2), 023019',
              year: 2022,
            },
          ],
        },
        {
          id: 'staff-ftqc-t-count-factory-budget',
          title: 'Staff FTQC Sizing: T-Count, Magic-State Factory Allocation & Depth Budgeting',
          subtitle: 'End-to-end engineering formula mapping logical T-count and physical error p into surface-code distance d, factory count, and wall-clock hours',
          tag: 'Staff App · FTQC Resource Sizing',
          fragments: 1,
          takeaway:
            'Staff quantum engineers budget total spacetime volume (logical qubits × cycles) by sizing distance d so ε_L(d) ≪ 1/(N_T · n_L) and provisioning enough parallel magic-state T-factories so logical T consumption never stalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Staff FTQC Resource Estimator: Surface Code Distance d + Parallel T-Factories"
                filename="ftqc_resource_budget.py"
                language="python"
                code={FTQC_SIZING_PYTHON}
                steps={[
                  {
                    title: '1. Size Code Distance d from Total T-Gate Volume',
                    lines: [6, 7, 8, 9, 10, 11],
                    tag: 'Reliability Budget',
                    explanation:
                      'With N_T = 5×10⁹ T gates and p = 10⁻³ (Λ = 10), keeping spacetime logical error < 1% requires ε_L ≈ 2×10⁻¹³, pushing rotated Surface Code distance to d ≈ 23–25.',
                  },
                  {
                    title: '2. Price Memory Patches vs. 15-to-1 T-Factories',
                    lines: [12, 13, 14],
                    tag: 'Physical Qubit Split',
                    explanation:
                      '120 logical memory patches at d=25 need ~150k physical qubits, while 12 two-level distillation factories add ~56k qubits (or more at higher T-rate).',
                  },
                  {
                    title: '3. Match Factory T-Production to Algorithmic Depth',
                    lines: [15, 16, 17],
                    tag: 'Throughput Bottleneck',
                    explanation:
                      'Each factory outputs one purified |A⟩ every ~6d cycles (~150 μs). Provisioning 12 parallel factories sustains ~80k T/s, finishing 5×10⁹ T gates in ~17 hours!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Staff T-Depth vs. Qubit Space-Time Trade-Off">
                  Synthesizing continuous QSP rotation angles <MathFormula tex="\phi_k" /> to precision{' '}
                  <MathFormula tex="\delta" /> via Ross–Selinger costs <MathFormula tex="\sim 3\log_2(1/\delta)" />{' '}
                  <MathFormula tex="T" /> gates. Adding <strong>phase-gradient catalysis</strong> or{' '}
                  <strong>unary iteration</strong> (Babbush et al. 2018) trades extra ancilla qubits for 4×–10× fewer{' '}
                  <MathFormula tex="T" /> gates—always optimize total spacetime volume <MathFormula tex="Q_{\text{phys}} \times T_{\text{wall}}" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Chapter 5 algorithms connect directly to Chapter 6 compilation and Chapter 7 Fault-Tolerant architecture: every time an
                algorithmist lowers the Hamiltonian 1-norm <MathFormula tex="\alpha" /> or QSVT polynomial degree{' '}
                <MathFormula tex="d" />, <MathFormula tex="N_T" /> drops—shrinking both wall-clock runtime AND the required
                Surface Code distance <MathFormula tex="d_{\text{code}}" />!
              </p>
            </>
          ),
          terms: ['Toffoli / T-Gate Count', 'Magic-State Factory Allocation', 'Spacetime Volume'],
        },
        {
          id: 'hamiltonian-qsvt-interactive-lab',
          title: 'Interactive Lab: Trotter vs. Qubitization, QSVT Synthesis & T-Factories',
          subtitle: 'Predict–Observe–Explain (POE) Lab exploring query cliffs, QSVT polynomials, QAE Heisenberg scaling, and FeMoco factory sizing',
          tag: 'Interactive Lab · Chapter 5',
          fragments: 0,
          takeaway:
            'Qubitization decouples time αt and logarithmic precision log(1/ε); QSVT implements diverse algorithms via phase angles φ_k; QAE hits O(1/ε); and FTQC factories trade qubit area for T-gate throughput.',
          visual: <HamiltonianQsvtLab />,
          notes: (
            <>
              <p>
                Use the four interactive presets in sequence to verify every curve from Chapter 5:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Trotter vs. Qubitization):</strong> Sweep error target <MathFormula tex="\epsilon" />{' '}
                  from <MathFormula tex="10^{-1}" /> down to <MathFormula tex="10^{-7}" /> to watch 1st-order Trotter
                  shoot upward steeply while Qubitization barely moves thanks to additive{' '}
                  <MathFormula tex="\log(1/\epsilon)" /> precision scaling.
                </li>
                <li>
                  <strong>Preset 2 (QSVT Polynomials):</strong> Toggle between Matrix Inversion (<MathFormula tex="1/x" />),
                  Hamiltonian Simulation (<MathFormula tex="\cos(tx)" />), and Chebyshev amplification to see how the
                  exact same alternating circuit changes behavior purely via phase angles <MathFormula tex="\phi_k" />.
                </li>
                <li>
                  <strong>Preset 3 (QAE vs. Monte Carlo):</strong> Contrast <MathFormula tex="O(1/\epsilon)" />{' '}
                  Heisenberg scaling against classical <MathFormula tex="O(1/\epsilon^2)" /> sampling overhead.
                </li>
                <li>
                  <strong>Preset 4 (FTQC Factory Sizing):</strong> Adjust parallel 15-to-1 T-factories to trade physical
                  chip area against wall-clock runtime hours.
                </li>
              </ul>
            </>
          ),
          terms: ['Qubitization', 'Quantum Singular Value Transformation (QSVT)', 'Quantum Amplitude Estimation (QAE)'],
        },
        {
          id: 'check-staff-ftqc-t-factory-sizing',
          title: 'Diagnostic Check: Staff FTQC T-Factory & Distance Budgeting',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Both algorithm T-count N_T and magic-state factory parallelism govern FTQC feasibility: distance d scales logarithmically with N_T, while runtime scales inversely with parallel T-factories.',
          visual: (
            <CheckQuestion
              scenario="A staff architect budgets a Qubitization chemistry run with N_T = 4 × 10⁹ T gates at 1 μs QEC cycle time. With 4 parallel magic-state factories (each producing 1 purified T state every 150 μs), the run takes ~42 hours—exceeding the fridge's 12-hour hold stability window."
              prompt="Which engineering change reduces wall-clock runtime below 12 hours WITHOUT increasing physical gate noise or degrading precision?"
              options={[
                {
                  id: 'a',
                  label: 'Shrink Surface Code distance from d = 25 down to d = 5 to speed up logical cycles',
                  detail: 'Dropping distance from 25 to 5 blows up logical error rate above 1/N_T, destroying the computation.',
                },
                {
                  id: 'b',
                  label: 'Replace Qubitization with 1st-order Trotterization at ε = 10⁻⁶ to cut T-count',
                  detail: '1st-order Trotter at ε = 10⁻⁶ explodes gate count by orders of magnitude compared to Qubitization.',
                },
                {
                  id: 'c',
                  label: 'Scale magic-state allocation from 4 to 16 parallel T-factories (4× T throughput → ~10.4 hr) or apply THC to cut N_T',
                  detail: 'Correct: quadrupling parallel T-factory throughput cuts runtime 4× (42 hr → ~10.4 hr) while keeping distance d and accuracy intact.',
                },
                {
                  id: 'd',
                  label: 'Skip Magic-State Distillation and execute T gates directly via transversal CNOTs',
                  detail: 'Eastin–Knill forbids transversal universal gates; un-distilled T injection injects ~10⁻³ faults.',
                },
              ]}
              correctId="c"
              explanation="When algorithmic runtime is magic-state throughput bound, adding parallel T-factories (4 → 16) scales T-gate supply linearly (42 hr / 4 ≈ 10.4 hr) at the cost of extra physical factory qubits, or applying Tensor Hypercontraction (THC) compresses the Hamiltonian 1-norm α to reduce N_T directly."
            />
          ),
          notes: (
            <p>
              With Fault-Tolerant Quantum Algorithms mastered, Chapter 6 now shows how compilers and ZX-Calculus lower unitary circuits onto physical coupling graphs and lattice-surgery schedules—before Chapter 7 dives into decoherence (<MathFormula tex="T_1, T_2" />), Surface Codes, qLDPC, and Magic-State Distillation!
            </p>
          ),
          terms: ['Magic-State Factory Allocation', 'Toffoli / T-Gate Count', 'Spacetime Volume'],
        },
      ],
    },
  ],
};
