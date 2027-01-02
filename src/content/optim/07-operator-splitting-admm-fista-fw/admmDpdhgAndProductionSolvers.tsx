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
import { AdmmFistaFrankWolfeLab } from './labs/AdmmFistaFrankWolfeLab';

const PDLP_VS_OSQP_CODE = `def pdlp_gpu_pdhg_step(x, y, K, KT, c, b, tau, sigma):
    # Chambolle-Pock PDHG (factorization-free: pure GPU SpMV via K and KT)
    # Precondition K_hat = D1 @ K @ D2 via Ruiz equilibration before loop!
    x_next = box_project(x - tau * (c + KT @ y))
    x_bar = 2.0 * x_next - x          # Over-relaxation extrapolation (theta = 1)
    y_next = y + sigma * (K @ x_bar - b)
    return x_next, y_next             # Restart & balance primal weight every ~40 iters

def osqp_1khz_mpc_tick(qdldl_factors, q_new, l_new, u_new, x_warm, z_warm, y_warm, rho):
    # OSQP: KKT matrix [P + sigma*I, A^T; A, -1/rho*I] factored ONCE offline via QDLDL!
    for _ in range(25):               # Warm-started shifted trajectory -> ~0.35 ms total
        rhs = build_rhs(q_new, z_warm, y_warm, rho)
        x_tilde, nu = qdldl_solve(qdldl_factors, rhs)  # Pure O(nnz(L)) triangular solve
        z_next = clamp(alpha * x_tilde + (1 - alpha) * z_warm + y_warm / rho, l_new, u_new)
        y_warm = y_warm + rho * (alpha * x_tilde + (1 - alpha) * z_warm - z_next)
        x_warm, z_warm = x_tilde, z_next
    return x_warm`;

function AdmmSplittingSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Alternating Direction Method of Multipliers ADMM decomposition splitting f(x) and g(z) coupled by Ax + Bz = c through dual price variable u"
    >
      <defs>
        <marker id="admm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        ADMM Decomposition: min f(x) + g(z)  s.t.  Ax + Bz = c  (Dual Price u)
      </text>

      <rect x="34" y="56" width="224" height="86" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="146" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">1. x-Update (f-block)</text>
      <text x="146" y="99" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">argmin f(x) + (ρ/2)‖Ax+Bz−c+u‖²</text>
      <text x="146" y="123" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Uses cached KKT or CG solve</text>

      <line x1="258" y1="99" x2="294" y2="99" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#admm-arr)" />

      <rect x="298" y="56" width="224" height="86" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="410" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">2. z-Update (g-block)</text>
      <text x="410" y="99" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">argmin g(z) + (ρ/2)‖Ax+Bz−c+u‖²</text>
      <text x="410" y="123" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Closed-form prox (box, ℓ₁, PSD)</text>

      <line x1="522" y1="99" x2="558" y2="99" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#admm-arr)" />

      <rect x="562" y="56" width="224" height="86" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="674" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">3. Dual Price u-Update</text>
      <text x="674" y="99" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">u ← u + (Ax + Bz − c)</text>
      <text x="674" y="123" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Tracks primal residual r_k → 0</text>

      <text x="410" y="170" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Dual Residual s_{'{'}k+1{'}'} = ρ Aᵀ B (z_{'{'}k+1{'}'} − z_k) → 0  |  Equivalent to Douglas–Rachford on Dual!
      </text>
    </svg>
  );
}

function ConsensusAdmmTraceSvg() {
  // Number line from 0 to 6.5 -> x in [70, 750]
  const mapX = (val: number) => 70 + (val / 6.5) * 680;
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2-agent consensus ADMM trace averaging Agent 1 wanting x1 = 2 and Agent 2 wanting x2 = 6 toward the true consensus z* = 4 over two iterations starting from z0 = 0"
    >
      <defs>
        <marker id="cadmm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        2-Agent Consensus ADMM: Agent 1 wants 2, Agent 2 wants 6  (ρ = 1, z₀ = 0, u₁⁰ = u₂⁰ = 0 → z* = 4)
      </text>

      {/* Axis */}
      <line x1="56" y1="114" x2="764" y2="114" stroke="var(--border-strong)" strokeWidth="1.8" />
      {[0, 1, 2, 3, 4, 5, 6].map((v) => (
        <g key={v}>
          <line x1={mapX(v)} y1="108" x2={mapX(v)} y2="120" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x={mapX(v)} y="133" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {v}.0
          </text>
        </g>
      ))}

      {/* Agent ideal targets */}
      <circle cx={mapX(2)} cy="114" r="5" fill="var(--accent)" />
      <text x={mapX(2)} y="152" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">Agent 1 target (2)</text>
      <circle cx={mapX(6)} cy="114" r="5" fill="var(--purple)" />
      <text x={mapX(6)} y="152" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">Agent 2 target (6)</text>
      <circle cx={mapX(4)} cy="114" r="6" fill="var(--ok)" />
      <text x={mapX(4)} y="174" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        True Consensus z* = (2 + 6) / 2 = 4.0
      </text>

      {/* Iteration 1 markers */}
      <rect x="44" y="48" width="332" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="58" y="64" fontSize="8.5" fontWeight="700" fill="var(--accent)">Iter 1: x₁=1.0, x₂=3.0 → avg z₁=2.0</text>
      <text x="58" y="78" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">u₁=−1.0, u₂=+1.0  |  ‖r₁‖=1.414, ‖s₁‖=2.828</text>

      {/* Iteration 2 markers */}
      <rect x="412" y="48" width="364" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="426" y="64" fontSize="8.5" fontWeight="700" fill="var(--ok)">Iter 2: x₁=2.5, x₂=3.5 → avg z₂=3.0</text>
      <text x="426" y="78" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">u₁=−1.5, u₂=+1.5  |  ‖r₂‖=0.707, ‖s₂‖=1.414</text>

      {/* Progression arrows on z */}
      <path d={`M ${mapX(0)} 104 Q ${mapX(1)} 88 ${mapX(2) - 6} 102`} fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#cadmm-arr)" />
      <text x={mapX(0)} y="152" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">z₀=0</text>

      <path d={`M ${mapX(2)} 104 Q ${mapX(2.5)} 88 ${mapX(3) - 6} 102`} fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#cadmm-arr)" />
      <path d={`M ${mapX(3)} 104 Q ${mapX(3.5)} 88 ${mapX(4) - 6} 102`} fill="none" stroke="var(--ok)" strokeWidth="1.9" strokeDasharray="4 2" markerEnd="url(#cadmm-arr)" />

      <text x={mapX(3)} y="100" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">z₂=3.0</text>
    </svg>
  );
}

function PdhgRuizSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Chambolle-Pock PDHG factorization-free loop paired with Ruiz diagonal equilibration scaling rows and columns to unit infinity norm"
    >
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        A. Chambolle–Pock PDHG: Zero Factorizations
      </text>
      <text x="30" y="50" fontSize="9.2" fill="var(--text-muted)">
        Alternates primal/dual proximals using extrapolated K x̄ (SpMV!)
      </text>
      <rect x="38" y="64" width="338" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="207" y="86" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        x_{'{'}k+1{'}'} = prox_{'{'}τf{'}'}(x_k − τ Kᵀ y_k)   [SpMV Kᵀ y]
      </text>
      <rect x="38" y="108" width="338" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--purple)" />
      <text x="207" y="127" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        x̄_{'{'}k+1{'}'} = 2 x_{'{'}k+1{'}'} − x_k   [Over-relaxation θ=1]
      </text>
      <rect x="38" y="146" width="338" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="207" y="167" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        y_{'{'}k+1{'}'} = prox_{'{'}σg*{'}'}(y_k + σ K x̄_{'{'}k+1{'}'})   [SpMV K x̄]
      </text>

      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="34" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        B. Ruíz Equilibration: D₁ K D₂ Shrinks ‖K‖₂
      </text>
      <text x="436" y="50" fontSize="9.2" fill="var(--text-muted)">
        PDHG stability requires τσ ‖K‖₂² &lt; 1 — scaling cures bad rows!
      </text>
      <rect x="444" y="68" width="154" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="521" y="90" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Before Ruíz</text>
      <text x="521" y="108" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Row 1: 10⁴</text>
      <text x="521" y="124" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Row 2: 10⁻²</text>

      <rect x="628" y="68" width="154" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="705" y="90" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">After Ruíz (10×)</text>
      <text x="705" y="108" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">‖rowᵢ‖_∞ → 1.0</text>
      <text x="705" y="124" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">‖colⱼ‖_∞ → 1.0</text>

      <text x="613" y="168" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cuts κ(K) by 10²–10⁴× in O(nnz) prior to GPU PDHG!
      </text>
    </svg>
  );
}

function Ruiz2x2TraceSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Step-by-step 2x2 Ruiz equilibration trace transforming K = [[100, 0.1], [0, 0.01]] with condition number 10,000 through Pass 1 to condition number 3.17 and Pass 2 to condition number 1.058"
    >
      <defs>
        <marker id="ruiz-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        2×2 Ruíz Hand Trace: K⁽ᵗ⁺¹⁾ = Dᵣ⁻¹ K⁽ᵗ⁾ D_c⁻¹  with  Dᵣ = √‖row‖_∞,  D_c = √‖col‖_∞
      </text>

      {/* Pass 0 */}
      <rect x="30" y="54" width="222" height="114" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="141" y="75" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">Pass 0 (Raw Matrix K)</text>
      <text x="141" y="100" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">[ 100.0    0.10 ]</text>
      <text x="141" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">[   0.0    0.01 ]</text>
      <text x="141" y="142" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">κ = 10,000 : 1</text>
      <text x="141" y="158" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Dᵣ=(10, 0.1), D_c=(10, 0.316)</text>

      <line x1="252" y1="111" x2="294" y2="111" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#ruiz-arr)" />

      {/* Pass 1 */}
      <rect x="299" y="54" width="222" height="114" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="410" y="75" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">Pass 1 (After 1 Sweep)</text>
      <text x="410" y="100" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">[ 1.000   0.0316 ]</text>
      <text x="410" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">[ 0.000   0.3162 ]</text>
      <text x="410" y="142" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">κ = 3.17 : 1</text>
      <text x="410" y="158" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Dᵣ=(1.0, 0.562), D_c=(1.0, 0.562)</text>

      <line x1="521" y1="111" x2="563" y2="111" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#ruiz-arr)" />

      {/* Pass 2 */}
      <rect x="568" y="54" width="222" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="679" y="75" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">Pass 2 (Equilibrated!)</text>
      <text x="679" y="100" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">[ 1.000   0.0562 ]</text>
      <text x="679" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">[ 0.000   1.0000 ]</text>
      <text x="679" y="142" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">κ = 1.058 : 1 ✓</text>
      <text x="679" y="158" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">All ‖row‖_∞ = 1 &amp; ‖col‖_∞ = 1!</text>
    </svg>
  );
}

export const admmDpdhgAndProductionSolversTopic: Topic = {
  id: 'admm-pdhg-and-production-solvers',
  number: '6.2',
  title: 'ADMM, Douglas–Rachford, Chambolle–Pock PDHG & GPU/MPC Solvers',
  summary:
    'From Dual Ascent and Augmented Lagrangian (ALM) to ADMM and Douglas–Rachford splitting; a 2-agent consensus hand-trace; primal/dual residual criteria (r_k, s_k) and adaptive ρ balancing; the 10⁻³ vs. 10⁻⁹ tail-convergence cliff against IPMs; Chambolle–Pock PDHG and Ruíz diagonal preconditioning; 2024–2026 GPU-accelerated LPs (NVIDIA cuOpt / Google PDLP) and OSQP (QDLDL caching); plus distributed consensus, 1 kHz MPC QPs, and AdmmFistaFrankWolfeLab.',
  status: 'ready',
  sections: [
    {
      id: 'alm-admm-douglas-rachford-residuals',
      number: '6.2.1',
      title: 'Dual Ascent, Augmented Lagrangian, ADMM & Residual Scaling',
      depth: 'internals',
      summary:
        'Deriving ADMM from Dual Ascent and Augmented Lagrangian smoothing, tracing a 2-agent consensus example by hand, connecting ADMM to Douglas–Rachford monotone splitting, diagnosing primal/dual residuals (r_k, s_k) with adaptive ρ scaling, and confronting the 10⁻³ vs. 10⁻⁹ first-order tail cliff.',
      prerequisites: ['proximal-gradient-fista-and-frank-wolfe', 'optim-03-kkt-sgd'],
      terms: [
        'Augmented Lagrangian Method (ALM)',
        'Alternating Direction Method of Multipliers (ADMM)',
        'Douglas–Rachford Splitting',
        'Primal & Dual Residuals',
        'Adaptive Penalty Scaling (ρ)',
      ],
      slides: [
        {
          id: 'dual-ascent-alm-admm-douglas-rachford',
          title: 'From Dual Ascent & ALM to ADMM & Douglas–Rachford Splitting',
          subtitle:
            'Think of two teams negotiating a shared budget x = z through a coordinating price tag u—until both agree exactly',
          tag: 'Intuition & Theory · ADMM & DR',
          fragments: 2,
          takeaway:
            'ALM adds (ρ/2)‖Ax − b‖₂² to make dual ascent robust without strict convexity; ADMM splits the joint minimization into separate x and z blocks, equivalent to Douglas–Rachford splitting on the dual.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AdmmSplittingSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Plain-English Vocabulary Primer
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
                      <li>
                        <strong>ALM (Augmented Lagrangian Method)</strong>: adds a gentle rubber-band penalty{' '}
                        <MathFormula tex="\tfrac{\rho}{2}\|Ax+Bz-c\|_2^2" /> so Lagrangian dual updates stay smooth.
                      </li>
                      <li>
                        <strong>ADMM</strong>: solves the <MathFormula tex="x" />-block and <MathFormula tex="z" />-block{' '}
                        <em>one at a time</em> instead of together, then nudges price <MathFormula tex="u" />.
                      </li>
                      <li>
                        <strong>Douglas–Rachford (DRS)</strong>: the monotone-operator reflection trick that proves
                        ADMM converges for <em>every</em> <MathFormula tex="\rho &gt; 0" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Why Alternating Beats Joint ALM Minimization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Classic ALM minimizes <MathFormula tex="x" /> and <MathFormula tex="z" /> <em>jointly</em>,
                      tangling smooth and nonsmooth terms together. <strong>ADMM</strong> freezes{' '}
                      <MathFormula tex="z" /> to run a clean <MathFormula tex="x" /> solve, then freezes{' '}
                      <MathFormula tex="x" /> to run a closed-form <MathFormula tex="z" /> prox!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Derivation
                title="Scaled ADMM Equations & KKT Residual Structure"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Augmented Lagrangian with scaled dual u = (1/ρ)y',
                    tex: '\\mathcal{L}_\\rho(x, z, y) = f(x) + g(z) + y^T(Ax + Bz - c) + \\frac{\\rho}{2}\\|Ax + Bz - c\\|_2^2',
                    note: 'Adding the quadratic penalty (ρ/2)‖r‖² leaves the feasible minimum unchanged while eliminating Dual Ascent oscillations on linear/non-strictly-convex objectives!',
                  },
                  {
                    label: 'Alternating x, z, and dual price u = y/ρ updates',
                    tex: 'x_{k+1} = \\arg\\min_x \\mathcal{L}_\\rho(x, z_k, u_k), \\quad z_{k+1} = \\arg\\min_z \\mathcal{L}_\\rho(x_{k+1}, z, u_k), \\quad u_{k+1} = u_k + (Ax_{k+1} + Bz_{k+1} - c)',
                    note: 'Decoupling x and z lets each subproblem use its own ideal geometry (e.g., sparse KKT for quadratic f vs. elementwise clipping for g)!',
                  },
                  {
                    label: 'Equivalence to Douglas–Rachford Splitting (DRS)',
                    tex: 'w_{k+1} = w_k + \\big(J_{\\rho B^*}(2 J_{\\rho A^*}(w_k) - w_k) - J_{\\rho A^*}(w_k)\\big)',
                    note: 'Applying Douglas–Rachford reflection-averaging to the dual problem 0 ∈ (∂f* + ∂g*)(y) reproduces ADMM identically—proving global convergence for ANY ρ > 0!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <em>Quick inline reminder:</em> In <strong>Lagrangian duality</strong>, every hard equality constraint{' '}
                <MathFormula tex="Ax + Bz = c" /> gets a Lagrange multiplier (&ldquo;price tag&rdquo;){' '}
                <MathFormula tex="y" /> that penalizes violating the rule. A solution satisfies the{' '}
                <strong>KKT conditions</strong> when the constraint violation is zero (primal feasibility) and both
                blocks&rsquo; gradients balance the price (dual stationarity).
              </p>
              <p>
                Why does plain Dual Ascent fail on linear programs? If <MathFormula tex="f(x) = c^T x" />, minimizing a
                flat line over all <MathFormula tex="x" /> shoots off to <MathFormula tex="-\infty" /> whenever the
                price <MathFormula tex="y" /> is even slightly wrong! <strong>ALM</strong> fixes that by adding a
                quadratic rubber band <MathFormula tex="\tfrac{\rho}{2}\|Ax + Bz - c\|_2^2" />: now the subproblem
                always curves upward cleanly, yet the optimum at <MathFormula tex="Ax + Bz = c" /> is completely
                unchanged because the rubber band has zero length when feasible!
              </p>
              <p>
                <strong>How to read the three boxes above:</strong> ADMM splits the problem into three bite-sized
                sweeps—blue box updates <MathFormula tex="x" /> holding <MathFormula tex="z" /> fixed, teal box updates{' '}
                <MathFormula tex="z" /> holding <MathFormula tex="x" /> fixed, and purple box accumulates the running
                mismatch into the scaled price <MathFormula tex="u = y/\rho" />. Let&rsquo;s watch two concrete agents
                average their answers by hand next!
              </p>
            </>
          ),
          references: [
            {
              label: 'Distributed Optimization and Statistical Learning via the Alternating Direction Method of Multipliers',
              authors: 'Boyd, S., Parikh, N., Chu, E., Peleato, B., & Eckstein, J.',
              venue: 'Foundations and Trends in Machine Learning, 3(1)',
              year: 2011,
            },
          ],
        },
        {
          id: 'consensus-admm-2agent-hand-trace',
          title: 'Worked Hand Trace: 2-Agent Consensus ADMM Toward z* = 4.0',
          subtitle: 'Watch Agent 1 (wants 2) and Agent 2 (wants 6) negotiate via shared average z and dual prices u₁, u₂ over two iterations',
          tag: 'Worked Trace · Consensus ADMM',
          fragments: 2,
          takeaway:
            'With ρ = 1 and z₀ = 0, two iterations of consensus ADMM pull z from 0.0 → 2.0 → 3.0 while both primal residual ‖r_k‖ and dual residual ‖s_k‖ drop by exactly 50% per sweep.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ConsensusAdmmTraceSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Iteration 1 (Start: z₀ = 0, u₁⁰ = 0, u₂⁰ = 0, ρ = 1)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <div>
                        <strong>Local solves:</strong>{' '}
                        <MathFormula tex="x_i = \frac{a_i + \rho(z - u_i)}{1 + \rho}" />{' '}
                        gives <MathFormula tex="x_1 = \frac{2 + 0}{2} = 1.0" />,{' '}
                        <MathFormula tex="x_2 = \frac{6 + 0}{2} = 3.0" />.
                      </div>
                      <div>
                        <strong>Average:</strong>{' '}
                        <MathFormula tex="z_1 = \frac{(1+0) + (3+0)}{2} = 2.0" />.
                      </div>
                      <div>
                        <strong>Dual prices:</strong>{' '}
                        <MathFormula tex="u_1 = 0 + (1 - 2) = -1.0" />,{' '}
                        <MathFormula tex="u_2 = 0 + (3 - 2) = +1.0" />.
                      </div>
                      <div>
                        <strong>Residuals:</strong>{' '}
                        <MathFormula tex="\|r_1\| = \sqrt{(-1)^2+1^2} = 1.414" />,{' '}
                        <MathFormula tex="\|s_1\| = \sqrt{2}|2 - 0| = 2.828" />.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Iteration 2 (From z₁ = 2, u₁¹ = −1, u₂¹ = +1)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <div>
                        <strong>Local solves:</strong>{' '}
                        <MathFormula tex="x_1 = \frac{2 + (2 - (-1))}{2} = 2.5" />,{' '}
                        <MathFormula tex="x_2 = \frac{6 + (2 - 1)}{2} = 3.5" />.
                      </div>
                      <div>
                        <strong>Average:</strong>{' '}
                        <MathFormula tex="z_2 = \frac{(2.5-1) + (3.5+1)}{2} = 3.0" />.
                      </div>
                      <div>
                        <strong>Dual prices:</strong>{' '}
                        <MathFormula tex="u_1 = -1 + (2.5 - 3) = -1.5" />,{' '}
                        <MathFormula tex="u_2 = 1 + (3.5 - 3) = +1.5" />.
                      </div>
                      <div>
                        <strong>Residuals:</strong>{' '}
                        <MathFormula tex="\|r_2\| = 0.707" />,{' '}
                        <MathFormula tex="\|s_2\| = 1.414" /> — <strong>both halved!</strong>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is the simplest possible ADMM problem: minimize{' '}
                <MathFormula tex="\tfrac{1}{2}(x_1 - 2)^2 + \tfrac{1}{2}(x_2 - 6)^2" /> subject to{' '}
                <MathFormula tex="x_1 = z" /> and <MathFormula tex="x_2 = z" />. Obviously the best compromise is the
                midpoint <MathFormula tex="z^* = 4.0" />, with each agent compromising by <MathFormula tex="2" /> units
                (so at optimality the balanced prices are <MathFormula tex="u_1^* = -2.0,\; u_2^* = +2.0" />).
              </p>
              <p>
                <strong>Watch the beauty of the dual price <MathFormula tex="u_i" />:</strong> On Iteration 1, both
                agents are pulled left toward the bad initial guess <MathFormula tex="z_0 = 0" />, landing at{' '}
                <MathFormula tex="x_1 = 1.0" /> and <MathFormula tex="x_2 = 3.0" />. Their average lifts{' '}
                <MathFormula tex="z_1" /> to <MathFormula tex="2.0" />. Notice that Agent 1 ended up{' '}
                <em>below</em> the average (<MathFormula tex="1 - 2 = -1" />), so its price shifts to{' '}
                <MathFormula tex="u_1 = -1" />—telling Agent 1 to stop pulling left so hard on the next round! Agent 2
                gets <MathFormula tex="u_2 = +1" />, telling it to pull harder right.
              </p>
              <p>
                On Iteration 2, the two agents leap to <MathFormula tex="2.5" /> and <MathFormula tex="3.5" />, their
                average advances to <MathFormula tex="z_2 = 3.0" />, and <em>both</em> residuals cut cleanly in half:{' '}
                <MathFormula tex="1.414 \to 0.707" /> and <MathFormula tex="2.828 \to 1.414" />! By Iteration 4,{' '}
                <MathFormula tex="z_4 = 3.75" />; by Iteration 10, consensus is accurate to three decimals—without
                either agent ever seeing the other agent&rsquo;s private objective!
              </p>
            </>
          ),
        },
        {
          id: 'admm-residuals-and-adaptive-rho',
          title: 'Primal/Dual Residuals (r_k, s_k) & Adaptive ρ Penalty Scaling',
          subtitle:
            'Measuring KKT satisfaction after every ADMM sweep and balancing penalty ρ dynamically so neither residual stalls',
          tag: 'Internals · Convergence Diagnostics',
          fragments: 2,
          takeaway:
            'ADMM terminates when primal residual r_k = Ax_k + Bz_k − c and dual residual s_k = ρ AᵀB(z_k − z_{k−1}) fall below tolerances; adaptive ρ balances ‖r_k‖ and ‖s_k‖ within 10×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Exact Primal &amp; Dual KKT Residuals (r_k, s_k)
                    </div>
                    <MathFormula
                      tex="r_{k+1} = A x_{k+1} + B z_{k+1} - c, \qquad s_{k+1} = \rho \, A^T B (z_{k+1} - z_k)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Notice why <MathFormula tex="s_{k+1}" /> has that exact formula: since{' '}
                      <MathFormula tex="z_{k+1}" /> minimizes <MathFormula tex="\mathcal{L}_\rho" />,{' '}
                      <MathFormula tex="0 \in \partial g(z_{k+1}) + B^T y_{k+1}" /> holds automatically! Only the{' '}
                      <MathFormula tex="x" />-stationarity error remains nonzero—equal to{' '}
                      <MathFormula tex="\rho A^T B (z_{k+1} - z_k)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. He–Yang–Wang Residual Balancing (Adaptive ρ)
                    </div>
                    <MathFormula
                      tex="\rho_{k+1} = \begin{cases} 2 \rho_k & \text{if } \|r_k\|_2 > 10 \|s_k\|_2 \\ \rho_k / 2 & \text{if } \|s_k\|_2 > 10 \|r_k\|_2 \\ \rho_k & \text{otherwise} \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Remember to rescale the scaled dual variable <MathFormula tex="u_{k+1} \leftarrow u_k / 2" /> (or{' '}
                      <MathFormula tex="2 u_k" />) when <MathFormula tex="\rho" /> changes so the true dual price{' '}
                      <MathFormula tex="y = \rho u" /> stays continuous!
                    </p>
                  </div>
                </Fragment>
              </div>
              <StateTrace
                title="Effect of Penalty ρ on ADMM Convergence (Target: ‖r‖ ≤ 10⁻³, ‖s‖ ≤ 10⁻³)"
                columns={['Penalty Regime', 'Residual Dynamics', 'Outcome']}
                steps={[
                  {
                    label: 'Tiny ρ = 0.05 (Under-penalized)',
                    summary: 'Dual steps shrink while primal equality violation Ax + Bz = c drifts slowly.',
                    status: 'fault',
                    state: {
                      'Primal ‖r‖': 'Huge (stalls > 1.0)',
                      'Dual ‖s‖': 'Tiny (< 0.02)',
                    },
                  },
                  {
                    label: 'Huge ρ = 25.0 (Over-penalized)',
                    summary: 'Forces Ax ≈ −Bz immediately, freezing z and exploding dual discrepancy s_k.',
                    status: 'fault',
                    state: {
                      'Primal ‖r‖': 'Tiny (< 0.01)',
                      'Dual ‖s‖': 'Huge (stalls > 2.0)',
                    },
                  },
                  {
                    label: 'Adaptive ρ (OSQP / COSMO)',
                    summary: 'Adjusts ρ whenever ‖r‖ and ‖s‖ diverge by > 10× (plus Ruíz equilibration).',
                    status: 'ok',
                    state: {
                      'Primal & Dual': 'Balanced decay ‖r_k‖ ≈ ‖s_k‖ → 0',
                      'Iteration Count': '10×–50× fewer sweeps than badly tuned ρ',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <MathFormula tex="\rho" /> as the <em>stiffness</em> of the rubber band tying{' '}
                <MathFormula tex="Ax" /> to <MathFormula tex="c - Bz" />. In the state trace above, notice the two
                opposite failure modes. If <MathFormula tex="\rho" /> is <strong>too loose</strong> (<code>0.05</code>),
                each agent happily ignores the equality constraint: dual residual <MathFormula tex="\|s_k\|" /> looks
                tiny while constraint mismatch <MathFormula tex="\|r_k\|" /> stays huge! Conversely, if{' '}
                <MathFormula tex="\rho" /> is <strong>too stiff</strong> (<code>25.0</code>), the rubber band glues{' '}
                <MathFormula tex="Ax \approx -Bz" /> on Step 1 so <MathFormula tex="\|r_k\|" /> looks near zero—yet{' '}
                <MathFormula tex="z" /> can barely budge toward the optimum, leaving dual residual{' '}
                <MathFormula tex="\|s_k\|" /> stalled high.
              </p>
              <p>
                <strong>Two critical engineering details:</strong> First, whenever adaptive balancing doubles{' '}
                <MathFormula tex="\rho \leftarrow 2\rho" />, you <em>must</em> halve the scaled dual variable{' '}
                <MathFormula tex="u \leftarrow u/2" /> (and vice versa when halving <MathFormula tex="\rho" />). Why?
                Because the real Lagrange multiplier is <MathFormula tex="y = \rho u" />; forgetting to rescale causes
                an artificial price shock that throws away dozens of iterations of progress!
              </p>
              <p>
                Second, remember the hidden cost inside cached-factorization solvers like <code>OSQP</code>: changing{' '}
                <MathFormula tex="\rho" /> modifies the diagonal block <MathFormula tex="-\rho^{-1} I" /> of the KKT
                matrix, forcing a fresh sparse <MathFormula tex="LDL^T" /> re-factorization. That is why production
                solvers only trigger adaptive <MathFormula tex="\rho" /> checks infrequently (e.g., every 100–200
                sweeps) or when the residual ratio exceeds <MathFormula tex="5\times\text{–}10\times" />.
              </p>
            </>
          ),
        },
        {
          id: 'tail-convergence-cliff-splitting-vs-ipm',
          title: 'The Slow Tail Convergence Cliff: 10⁻³ Splitting vs. 10⁻⁹ IPM',
          subtitle:
            'Understanding the fundamental trade-off between cheap O(1/ε) first-order operator splitting and O(√n log(1/ε)) interior-point methods',
          tag: 'Deep Trade-Off · Tail Convergence',
          fragments: 1,
          takeaway:
            'Operator splitting (ADMM, FISTA, PDHG) reaches 10⁻³–10⁻⁴ accuracy in milliseconds at massive scale, but its sublinear/slow-linear tail struggles to hit 10⁻⁹ where IPMs excel.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Target Precision vs. Wall-Clock Cost Regime (Large Sparse QP / Conic Problem)"
                defaultScale="log"
                items={[
                  {
                    label: 'ADMM / PDHG to 10⁻³ (Fast Coarse)',
                    sublabel: 'Pure SpMV / cached triangular solves: hits 0.1% accuracy rapidly',
                    value: 1,
                    displayValue: '1× (milliseconds)',
                    tone: 'ok',
                  },
                  {
                    label: 'ADMM / PDHG to 10⁻⁹ (Slow Tail!)',
                    sublabel: 'O(1/ε) or slow linear rate requires 10⁵–10⁶ sweeps on ill-conditioned tails',
                    value: 1000,
                    displayValue: '~1,000× slower tail!',
                    tone: 'danger',
                  },
                  {
                    label: 'Conic IPM (Clarabel) to 10⁻⁹',
                    sublabel: 'Quadratically centered Newton steps: ~25 iterations independent of ε!',
                    value: 15,
                    displayValue: '~15× (if KKT fits RAM)',
                    tone: 'accent',
                  },
                ]}
                footnote="Rule of thumb: use splitting when 10⁻³–10⁻⁴ suffices or d ≥ 10⁶ overflows IPM memory; use IPM (or LP crossover) when 10⁻⁸–10⁻⁹ precision is mandatory."
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    Why Most ML, Control &amp; Signal Tasks Don’t Need 10⁻⁹
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In machine learning (statistical noise floor <MathFormula tex="\sim 10^{-2}" />), real-time robotics
                    MPC (sensor noise <MathFormula tex="\sim 10^{-3}" />), and image denoising, solving past{' '}
                    <MathFormula tex="10^{-4}" /> brings zero real-world improvement—making splitting unbeatable!
                    Conversely, financial clearing, orbital trajectories, and formal LMI verification demand{' '}
                    <MathFormula tex="10^{-8}" /> precision (Clarabel IPM or Simplex crossover).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <em>Quick inline reminder:</em> An <strong>Interior-Point Method (IPM)</strong> stays strictly inside the
                feasible region using a smooth logarithmic barrier and takes second-order Newton steps—costing a full
                KKT factorization each step, yet converging in roughly 20–30 steps whether you ask for{' '}
                <MathFormula tex="10^{-3}" /> or <MathFormula tex="10^{-10}" />!
              </p>
              <p>
                Look at the log-scale bar chart above—this single trade-off explains nearly every solver choice in
                industry. Because first-order splitting takes tiny, ultra-cheap steps, it rockets down from{' '}
                <MathFormula tex="10^{0}" /> to <MathFormula tex="10^{-3}" /> in milliseconds (green bar). Yet once it
                enters the flat tail near the optimum, cutting error by another factor of{' '}
                <MathFormula tex="10^6" /> (to <MathFormula tex="10^{-9}" />) can multiply iteration count by{' '}
                <MathFormula tex="1{,}000\times" /> or more (red bar)!
              </p>
              <p>
                That is why modern 2024–2026 LP/QP pipelines often pair <em>both</em> worlds: run GPU{' '}
                <code>PDLP</code> or <code>cuOpt</code> to reach <MathFormula tex="10^{-4}" /> in seconds on a
                100-million-nonzero problem, and only if exact vertex optimality (<MathFormula tex="10^{-9}" />) is
                legally or numerically required, hand that warm point to a <strong>crossover</strong> routine that
                snaps it onto an exact Simplex corner!
              </p>
            </>
          ),
        },
        {
          id: 'check-admm-residuals-tail',
          title: 'Diagnostic Check: ADMM Residuals, Adaptive ρ & Tail Trade-Offs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'ADMM balances primal residual r_k and dual residual s_k via adaptive ρ scaling, achieving blazing speed to 10⁻³–10⁻⁴ while conceding 10⁻⁹ high-precision tails to IPMs.',
          visual: (
            <CheckQuestion
              scenario="An engineer is running ADMM with fixed penalty ρ = 1000 on a large constrained QP. After 500 iterations, the primal residual ‖r_k‖₂ = 10⁻⁸ is tiny, yet the dual residual ‖s_k‖₂ = 4.2 remains huge and the objective has stalled far from optimal."
              prompt="What is happening geometrically, and how does an adaptive solver like OSQP fix it?"
              options={[
                {
                  id: 'a',
                  label: 'ρ is too small; multiplying ρ by 100× will shrink the dual residual s_k = ρ AᵀB(z_k − z_{k−1})',
                  detail: 'Increasing ρ further worsens dual stiffness and forces z to freeze even harder.',
                },
                {
                  id: 'b',
                  label: 'ADMM cannot solve QPs without computing a full 2nd-order interior-point log-barrier Hessian',
                  detail: 'ADMM solves QPs via augmented Lagrangian splitting without log-barrier Hessians.',
                },
                {
                  id: 'c',
                  label: 'ADMM is diverging because Douglas–Rachford splitting only converges when ρ = 1 exactly',
                  detail: 'Douglas–Rachford / ADMM converges theoretically for every ρ > 0; ρ only governs practical conditioning balance.',
                },
                {
                  id: 'd',
                  label: 'Over-large ρ = 1000 forces Ax ≈ −Bz too aggressively, starving z movement and inflating s_k; halving ρ when ‖s_k‖ > 10‖r_k‖ (and rescaling u) restores balanced convergence',
                  detail: 'Residual balancing lowers ρ to relax the tight primal penalty so x and z progress together toward ‖r_k‖ ≈ ‖s_k‖ → 0.',
                },
              ]}
              correctId="d"
              explanation="When ρ is orders of magnitude too large, the quadratic penalty (ρ/2)‖Ax + Bz − c‖² pins iterates onto the equality manifold prematurely, making primal residual r_k tiny while starving dual progress (huge s_k). Adaptive ρ balancing halves ρ (and doubles u) whenever ‖s_k‖ > 10‖r_k‖."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly each wrong option isolates a common misconception: <strong>(a)</strong> pulls the
                rubber band even tighter in the wrong direction; <strong>(b)</strong> confuses ADMM with a barrier IPM;
                and <strong>(c)</strong> misremembers Douglas–Rachford theory—ADMM converges for <em>every</em>{' '}
                <MathFormula tex="\rho &gt; 0" />, though a terrible <MathFormula tex="\rho" /> makes practical
                convergence painfully sluggish.
              </p>
              <p>
                Takeaway habit for debugging production ADMM logs: always plot <em>both</em>{' '}
                <MathFormula tex="\|r_k\|" /> and <MathFormula tex="\|s_k\|" /> side by side. Monitoring only constraint
                violation <MathFormula tex="\|r_k\|" /> creates a false green checkmark while{' '}
                <MathFormula tex="\|s_k\|" /> quietly warns you that the objective is nowhere near optimal!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'pdhg-pdlp-osqp-consensus-mpc',
      number: '6.2.2',
      title: 'Chambolle–Pock PDHG, Ruíz Preconditioning, GPU LPs (PDLP/cuOpt), OSQP & Lab',
      depth: 'sota',
      summary:
        'Factorization-free Chambolle–Pock Primal-Dual Hybrid Gradient (PDHG), Ruíz diagonal equilibration with a 2×2 hand-trace, 2024–2026 GPU-accelerated LP engines (NVIDIA cuOpt & Google PDLP) vs. OSQP (QDLDL KKT caching), Staff production applications to Distributed Consensus (xᵢ = z) and 1 kHz real-time MPC QPs, plus AdmmFistaFrankWolfeLab.',
      prerequisites: ['alm-admm-douglas-rachford-residuals'],
      terms: [
        'Primal-Dual Hybrid Gradient (PDHG)',
        'Ruíz Equilibration',
        'PDLP',
        'NVIDIA cuOpt',
        'OSQP (QDLDL)',
        'Model Predictive Control (MPC)',
      ],
      slides: [
        {
          id: 'chambolle-pock-pdhg-and-ruiz',
          title: 'Chambolle–Pock PDHG & Ruíz Diagonal Preconditioning',
          subtitle:
            'Solving saddle-point problems min_x max_y f(x) + ⟨Kx, y⟩ − g*(y) with zero matrix factorizations—and curing ill-conditioning via O(nnz) Ruíz scaling',
          tag: 'Intuition & Primer · PDHG & Ruíz',
          fragments: 2,
          takeaway:
            'PDHG replaces KKT matrix inversions with pure SpMV (Kx, Kᵀy) plus over-relaxation x̄ = 2x_{k+1} − x_k; Ruíz equilibration scales rows/cols of K to ℓ_∞ norm 1 so step sizes τσ < 1/‖K‖₂² stay large.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PdhgRuizSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      1. Plain-English Vocabulary &amp; Why x̄ = 2x_{'{k+1}'} − x_k Works
                    </div>
                    <MathFormula
                      tex="\min_x \max_y \; f(x) + \langle Kx, y \rangle - g^*(y), \qquad \tau \sigma \|K\|_2^2 < 1"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>PDHG</strong> alternates primal <MathFormula tex="x" /> and dual <MathFormula tex="y" />{' '}
                      updates using only sparse matrix-vector multiplies (<strong>SpMV</strong>: <MathFormula tex="Kx" />
                      , <MathFormula tex="K^T y" />). Adding <strong>over-relaxation</strong>{' '}
                      <MathFormula tex="\bar{x}_{k+1} = 2x_{k+1} - x_k" /> stops simultaneous min-max steps from
                      spiraling outward!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Ruíz Equilibration (D₁ K D₂) &amp; Solver Map
                    </div>
                    <MathFormula
                      tex="D_r^{(t)} = \mathrm{diag}\!\left(\sqrt{\|K^{(t)}_{i,:}\|_\infty}\right), \quad D_c^{(t)} = \mathrm{diag}\!\left(\sqrt{\|K^{(t)}_{:,j}\|_\infty}\right), \quad K^{(t+1)} = (D_r^{(t)})^{-1} K^{(t)} (D_c^{(t)})^{-1}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Ruíz equilibration</strong> balances row/column units to <MathFormula tex="1.0" /> in{' '}
                      <MathFormula tex="O(\mathrm{nnz})" /> time. Powering GPU LP engines{' '}
                      <strong>PDLP</strong> &amp; <strong>NVIDIA cuOpt</strong>, while <strong>OSQP</strong> caches one
                      sparse <strong>QDLDL</strong> factorization for QPs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle remaining bottleneck in ADMM: even though ADMM splits <MathFormula tex="f" /> and{' '}
                <MathFormula tex="g" />, its <MathFormula tex="x" />-update still asks you to solve a linear system
                involving <MathFormula tex="I + \rho K^T K" />. For giant 100-million-nonzero linear programs on a GPU,
                factoring that matrix runs straight out of memory!
              </p>
              <p>
                <strong>How to read Panel A:</strong> <strong>Chambolle–Pock PDHG</strong> removes the matrix
                inversion completely by writing the problem as a two-player game (a <em>saddle point</em>:{' '}
                <MathFormula tex="x" /> minimizes, <MathFormula tex="y" /> maximizes). You take one tiny step on{' '}
                <MathFormula tex="x" /> using <MathFormula tex="K^T y" />, peek forward with the over-relaxation step{' '}
                <MathFormula tex="\bar{x}_{k+1} = 2x_{k+1} - x_k" />, then take one tiny step on{' '}
                <MathFormula tex="y" /> using <MathFormula tex="K \bar{x}_{k+1}" />. Without that{' '}
                <MathFormula tex="\bar{x}" /> lookahead, primal-dual games spiral outward like an undamped orbit;
                with it, they converge smoothly!
              </p>
              <p>
                <strong>How to read Panel B:</strong> The only catch is PDHG&rsquo;s step-size ceiling{' '}
                <MathFormula tex="\tau \sigma \|K\|_2^2 &lt; 1" />. If Row 1 measures dollars in millions (
                <MathFormula tex="10^4" />) and Row 2 measures grams (<MathFormula tex="10^{-2}" />), Row 1 forces a
                microscopic step size that freezes Row 2. <strong>Ruíz equilibration</strong> fixes those units in
                milliseconds before the loop even begins—let&rsquo;s trace a tiny <MathFormula tex="2 \times 2" /> matrix
                by hand next!
              </p>
            </>
          ),
          references: [
            {
              label: 'A First-Order Primal-Dual Algorithm for Convex Problems with Applications to Imaging',
              authors: 'Chambolle, A. & Pock, T.',
              venue: 'Journal of Mathematical Imaging and Vision, 40(1)',
              year: 2011,
            },
            {
              label: 'A Scaling Algorithm to Equilibrate Both Rows and Columns Norms in Matrices',
              authors: 'Ruíz, D.',
              venue: 'Rutherford Appleton Laboratory Technical Report RAL-TR-2001-034',
              year: 2001,
            },
          ],
        },
        {
          id: 'ruiz-2x2-hand-trace',
          title: 'Worked Hand Trace: 2×2 Ruíz Equilibration (κ: 10,000 → 1.058)',
          subtitle: 'Two O(nnz) passes of row/column √‖·‖_∞ scaling crush a 10,000:1 scale mismatch right before GPU PDHG starts',
          tag: 'Worked Trace · Preconditioning',
          fragments: 2,
          takeaway:
            'Applying D_r = diag(√‖row‖_∞) and D_c = diag(√‖col‖_∞) twice to K = [[100, 0.1], [0, 0.01]] brings every row and column ℓ_∞-norm to 1.0 and drops κ(K) from 10,000 to 1.058.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Ruiz2x2TraceSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Pass 1 Arithmetic: Dᵣ = (√100, √0.01), D_c = (√100, √0.1)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Entry <MathFormula tex="(1,1)" />: <MathFormula tex="100 / (10 \cdot 10) = 1.000" />. Entry{' '}
                      <MathFormula tex="(1,2)" />: <MathFormula tex="0.10 / (10 \cdot 0.3162) = 0.0316" />. Entry{' '}
                      <MathFormula tex="(2,2)" />: <MathFormula tex="0.01 / (0.1 \cdot 0.3162) = 0.3162" />. One pass
                      already slashes <MathFormula tex="\kappa" /> from <strong>10,000 → 3.17</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Pass 2 Reaches the Fixed Point (κ = 1.058!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Now Row 2 and Col 2 both have <MathFormula tex="\ell_\infty" />-norm{' '}
                      <MathFormula tex="0.3162" />, so <MathFormula tex="\sqrt{0.3162} = 0.5623" />. Entry{' '}
                      <MathFormula tex="(2,2)" /> becomes <MathFormula tex="0.3162 / 0.5623^2 = 1.000" /> and{' '}
                      <MathFormula tex="(1,2)" /> becomes <MathFormula tex="0.0316 / 0.5623 = 0.0562" />. Every row and
                      column now peaks at <strong>exact 1.0</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Ruíz takes the <em>square root</em> of each row and column&rsquo;s largest magnitude instead
                of dividing by the full norm right away: dividing by both rows and columns at the same time would
                double-divide every entry <MathFormula tex="K_{ij}" /> if you forgot the square root! Using{' '}
                <MathFormula tex="\sqrt{\|\text{row}_i\|_\infty}" /> and{' '}
                <MathFormula tex="\sqrt{\|\text{col}_j\|_\infty}" /> splits the scaling cleanly half-and-half and
                guarantees rapid symmetric convergence.
              </p>
              <p>
                <strong>What does this buy you in real solvers?</strong> Before Pass 0, the maximum singular value was{' '}
                <MathFormula tex="\|K\|_2 \approx 100" />, so PDHG&rsquo;s step-size ceiling was{' '}
                <MathFormula tex="\tau \sigma &lt; 10^{-4}" />—barely creeping forward on Row 2! After just two cheap
                passes touching each nonzero twice, <MathFormula tex="\|K^{(2)}\|_2 \approx 1.03" />, unlocking nearly{' '}
                <MathFormula tex="10{,}000\times" /> larger <MathFormula tex="\tau \sigma" />! And because it is purely
                diagonal scaling, unscaling the final answer back to original units is a single vector multiply{' '}
                <MathFormula tex="x = D_c \hat{x}" />, <MathFormula tex="y = D_r \hat{y}" />.
              </p>
            </>
          ),
        },
        {
          id: 'sota-2024-2026-pdlp-cuopt-osqp',
          title: '2024–2026 SOTA: GPU LPs (NVIDIA cuOpt / PDLP) & OSQP (QDLDL)',
          subtitle:
            'How GPU-parallel PDHG shatters Simplex/IPM memory walls for 10⁸-nonzero LPs, while OSQP caches QDLDL factorizations for microsecond QPs',
          tag: '2024–2026 SOTA · GPU & Real-Time Solvers',
          fragments: 1,
          takeaway:
            'Google PDLP and NVIDIA cuOpt turn massive LPs into pure GPU SpMVs via restarted, Ruíz-preconditioned PDHG; OSQP caches one sparse QDLDL factorization for microsecond ADMM QP sweeps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Factorization-Free GPU LP (PDLP/cuOpt) vs. Cached-KKT ADMM QP (OSQP)"
                filename="pdlp_and_osqp.py"
                language="python"
                code={PDLP_VS_OSQP_CODE}
                steps={[
                  {
                    title: '1. PDLP / NVIDIA cuOpt: Pure GPU SpMV LP Loop',
                    lines: [1, 2, 3, 4, 5, 6, 7],
                    tag: 'Zero LU / Cholesky',
                    explanation:
                      'Simplex and IPMs rely on sparse LU/Cholesky factorizations whose irregular dependency graphs stall GPU SIMT warps. PDLP (Applegate et al.) & NVIDIA cuOpt run restarted, Ruíz+Pock-Chambolle equilibrated PDHG—mapping 100% of compute to HBM bandwidth-bound GPU SpMV kernels (K @ x, KT @ y)!',
                  },
                  {
                    title: '2. OSQP: Single Offline QDLDL KKT Cache + Warm-Start',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16, 17],
                    tag: 'Cached LDLᵀ',
                    explanation:
                      'For structured QPs where KKT matrix dimensions are moderate (n ~ 10²–10⁵), OSQP factors the quasi-definite KKT matrix ONCE using QDLDL (symbolic + numeric LDLᵀ). Each ADMM step only executes fast O(nnz(L)) forward/back triangular solves!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Why GPUs Prefer PDLP Over Sparse Cholesky IPMs
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A single NVIDIA H100 delivers <strong>3.35 TB/s</strong> HBM3 memory bandwidth—ideal for streaming
                    CSR/COO sparse matrix-vector multiplies (<code>SpMV</code>), yet terrible for sequential sparse pivot
                    chasing in Simplex or Cholesky fill-in. That hardware mismatch drove the 2024–2026 GPU LP revolution
                    (<code>cuOpt</code> / <code>PDLP</code> / <code>cuPDLP</code>)!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <em>Quick inline reminder:</em> A <strong>quasi-definite</strong> matrix has positive entries on the
                top-left diagonal (<MathFormula tex="P + \sigma I \succ 0" />) and negative entries on the bottom-right
                diagonal (<MathFormula tex="-\rho^{-1} I \prec 0" />). Its <strong>QDLDL</strong> (quasi-definite{' '}
                <MathFormula tex="LDL^T" />) factorization generalizes Cholesky and the Schur complement without needing
                expensive dynamic row-swapping pivots!
              </p>
              <p>
                Compare the two functions side by side: <strong>PDLP / cuOpt</strong> (top) shines when the problem is
                so massive that even one sparse factorization blows past RAM—or when running on GPUs where massive
                parallelism feeds 3.35 TB/s of sparse matvecs effortlessly. <strong>OSQP</strong> (bottom) shines when
                you solve the <em>same shape</em> QP thousands of times in a row (like a robot updating wheel torques
                every millisecond): pay the one-time <code>QDLDL</code> factorization offline, then breeze through each
                online step with ultra-cheap triangular solves!
              </p>
              <Callout kind="research" title="Adaptive Restarts & Primal Weight in PDLP">
                Vanilla PDHG attains only <MathFormula tex="O(1/k)" /> on LPs. <strong>PDLP</strong> achieves{' '}
                <em>linear convergence</em> on LPs via two innovations: (1) <strong>adaptive restarts</strong> whenever
                normalized KKT residual drops by a fixed factor or worsens, and (2) dynamic{' '}
                <strong>primal weight</strong> <MathFormula tex="\omega = \sqrt{\sigma/\tau}" /> balancing primal vs. dual
                step distances!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Practical Large-Scale Linear Programming using Primal-Dual Hybrid Gradient (PDLP)',
              authors: 'Applegate, D., Díaz, M., Hinder, O., Lu, H., Lubin, M., O’Donoghue, B., & Schudy, W.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 34)',
              year: 2021,
            },
            {
              label: 'OSQP: An Operator Splitting Solver for Quadratic Programs',
              authors: 'Stellato, B., Banjac, G., Goulart, P., Bemporad, A., & Boyd, S.',
              venue: 'Mathematical Programming Computation, 12',
              year: 2020,
            },
          ],
        },
        {
          id: 'staff-app-consensus-and-1khz-mpc',
          title: 'Staff Production Applications: Distributed Consensus & 1 kHz MPC QPs',
          subtitle:
            'Scaling convex optimization across cluster nodes (xᵢ = z) and embedding warm-started OSQP inside 1-millisecond robotic control loops',
          tag: 'Staff App · Distributed & Real-Time Systems',
          fragments: 2,
          takeaway:
            'Consensus ADMM splits global risk across N machines via local variables xᵢ = z without centralizing raw data; warm-started OSQP solves 1 kHz MPC QPs in <0.4 ms via cached QDLDL.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Distributed Consensus ADMM (xᵢ = z)
                    </div>
                    <MathFormula
                      tex="\min_{x_1, \dots, x_N, z} \; \sum_{i=1}^N f_i(x_i) + g(z) \quad \text{s.t.} \quad x_i - z = 0 \;\; \forall i"
                      display
                    />
                    <MathFormula
                      tex="x_i^{k+1} = \arg\min_{x_i}\Big\{f_i(x_i) + \frac{\rho}{2}\|x_i - z^k + u_i^k\|_2^2\Big\}, \quad z^{k+1} = \mathrm{prox}_{g/N\rho}\!\left(\frac{1}{N}\sum_{i=1}^N(x_i^{k+1} + u_i^k)\right)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Each worker node <MathFormula tex="i" /> solves its local subproblem independently in parallel on
                      private data shards; the coordinator only executes an <code>AllReduce</code> mean + proximal step!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Real-Time 1 kHz Model Predictive Control (MPC)
                    </div>
                    <MathFormula
                      tex="\min_{u_{0:H-1}, x_{0:H}} \sum_{t=0}^{H-1} \big(x_t^T Q x_t + u_t^T R u_t\big) \quad \text{s.t.} \quad x_{t+1} = A x_t + B u_t,\; x_0 = x_{\text{sensor}}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Across consecutive <MathFormula tex="1\text{ ms}" /> (<MathFormula tex="1\text{ kHz}" />) control
                      ticks on legged robots or data-center chillers, dynamics <MathFormula tex="(P, A)" /> stay{' '}
                      <strong>constant</strong>—only sensor state <MathFormula tex="x_{\text{sensor}}" /> in{' '}
                      <MathFormula tex="(l, u)" /> shifts! Warm-starting <code>OSQP</code> from the shifted previous
                      horizon converges in ~15–25 cached <code>QDLDL</code> solves (<strong>~0.35 ms</strong>)!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Why IPMs Struggle at 1 kHz Embedded MPC">
                Unlike active-set or ADMM solvers, standard log-barrier Interior-Point Methods cannot trivially warm-start
                right on the boundary without losing centrality—meaning every <MathFormula tex="1\text{ ms}" /> tick
                re-factors the KKT matrix from scratch ~20 times! <code>OSQP</code> factors <code>QDLDL</code>{' '}
                <strong>zero</strong> times online and warm-starts directly on boundary-tight actuator limits!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Panel 1 is the exact <MathFormula tex="N" />-worker generalization of the 2-agent consensus
                problem we traced by hand earlier! Each hospital, factory, or datacenter rack <MathFormula tex="i" />{' '}
                keeps its sensitive raw data local, solves its own small <MathFormula tex="x_i" />-update, and only
                broadcasts the parameter vector <MathFormula tex="x_i + u_i" /> to the coordinator&rsquo;s{' '}
                <code>AllReduce</code> average—making privacy-preserving federated learning and multi-region grid
                dispatch practical without ever pooling raw rows.
              </p>
              <p>
                Panel 2 flips from horizontal cluster scale to vertical hard real-time deadlines. In{' '}
                <strong>Model Predictive Control (MPC)</strong>, a quadruped robot plans a short future trajectory of
                joint torques <MathFormula tex="u_{0:H-1}" />, executes only the first torque <MathFormula tex="u_0" />,
                reads new IMU sensors <MathFormula tex="1\text{ ms}" /> later, and re-solves! Because the robot&rsquo;s
                physics matrices <MathFormula tex="(P, A)" /> don&rsquo;t change between milliseconds,{' '}
                <code>OSQP</code> never re-factors its <code>QDLDL</code> KKT matrix—and because the new optimal plan is
                almost identical to the previous millisecond&rsquo;s plan shifted by one step, warm-starting converges
                in ~20 tiny triangular solves (<strong>~0.35 ms</strong>), leaving 65% headroom inside the{' '}
                <MathFormula tex="1\text{ ms}" /> budget!
              </p>
            </>
          ),
        },
        {
          id: 'admm-fista-fw-interactive-lab',
          title: 'Interactive Lab: FISTA Restart, Frank–Wolfe, ADMM & PDLP Ruíz',
          subtitle:
            'Predict–Observe–Explain (POE) across adaptive-restart FISTA, Away-Step Frank–Wolfe, ADMM (r_k, s_k) residual balancing, and Ruíz-scaled GPU PDHG',
          tag: 'Interactive Lab · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Compare ISTA vs. FISTA restarts, Away-Step Frank–Wolfe boundary drops, adaptive ρ residual balancing, and Ruíz preconditioning side by side.',
          visual: <AdmmFistaFrankWolfeLab />,
          notes: (
            <>
              <p>
                Take two minutes to walk through all four scenarios in <code>AdmmFistaFrankWolfeLab</code>. For each
                tab, pick your prediction <strong>first</strong> on Step 0, then click <strong>Next</strong> to watch
                the actual computed iterates unfold:
              </p>
              <ol>
                <li>
                  <strong>1. FISTA &amp; Restart:</strong> Watch vanilla FISTA shoot past ISTA early, ripple up to{' '}
                  <MathFormula tex="0.18" /> around <MathFormula tex="k=20" />, and finish at{' '}
                  <MathFormula tex="0.029" />—while Adaptive Restart dives smoothly to{' '}
                  <MathFormula tex="0.0032" />!
                </li>
                <li>
                  <strong>2. Frank–Wolfe vs. AFW:</strong> Watch vanilla FW bounce along the{' '}
                  <MathFormula tex="\ell_1" /> diamond edge (stuck at <MathFormula tex="0.030" /> error at{' '}
                  <MathFormula tex="k=10" />) while AFW drops the stale corner <MathFormula tex="(0, -1)" /> and lands
                  exactly on <MathFormula tex="(0.3, 0.7)" /> in just 4 steps!
                </li>
                <li>
                  <strong>3. ADMM (r_k, s_k) &amp; ρ:</strong> Compare fixed <MathFormula tex="\rho=0.05" /> (primal
                  lags early) and fixed <MathFormula tex="\rho=25" /> (dual stalls at <MathFormula tex="1.16" /> even
                  at <MathFormula tex="k=14" />) against Adaptive <MathFormula tex="\rho" /> balancing both residuals
                  and reaching <MathFormula tex="z = 2.000" /> by <MathFormula tex="k=8" />!
                </li>
                <li>
                  <strong>4. PDLP + Ruíz &amp; OSQP:</strong> Confirm our exact hand-trace: 2 passes of Ruíz scaling
                  collapse <MathFormula tex="\kappa = 10{,}000 \to 1.058" /> so GPU SpMVs run at full speed!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-pdhg-pdlp-osqp',
          title: 'Diagnostic Check: PDHG, Ruíz Equilibration, PDLP & 1 kHz OSQP',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'PDLP / cuOpt scale LPs to GPUs via Ruíz-equilibrated factorization-free PDHG SpMVs, whereas OSQP caches one QDLDL factorization for sub-millisecond warm-started MPC QPs.',
          visual: (
            <CheckQuestion
              scenario="A Staff systems team faces two workloads: (1) a 120-million-nonzero LP supply-chain network on 8× H100 GPUs where constraint coefficients span 10⁻³ to 10⁵; (2) an embedded 1 kHz quadruped-robot MPC QP (400 variables, constant Hessian P and constraint matrix A across ticks, varying sensor state x₀)."
              prompt="Which solver architecture and preconditioning strategy fits each workload?"
              options={[
                {
                  id: 'a',
                  label: 'Run unscaled sparse LU Simplex on the H100 GPUs for Workload 1, and cold-started dense SDP IPM on Workload 2',
                  detail: 'Sparse LU pivoting serializes on GPUs, and cold-started SDP IPMs exceed 1 ms budgets.',
                },
                {
                  id: 'b',
                  label: 'Use Ruíz-equilibrated, restarted PDHG (PDLP / NVIDIA cuOpt) with pure GPU SpMVs for Workload 1, and warm-started OSQP with a single offline cached QDLDL KKT factorization for Workload 2',
                  detail: 'Ruíz equilibration cures the 10⁸ range so GPU SpMVs converge linearly in PDLP; OSQP’s cached QDLDL + warm-start finishes 1 kHz MPC ticks in ~0.35 ms.',
                },
                {
                  id: 'c',
                  label: 'Use Away-Step Frank–Wolfe on Workload 1 without scaling, and Perturbed SGD on Workload 2',
                  detail: 'Away-Step FW requires tracking active vertices of a 120M-nonzero polytope, and Perturbed SGD does not enforce hard actuator constraints.',
                },
                {
                  id: 'd',
                  label: 'Run unpreconditioned PDHG on Workload 1 with τσ = 10⁻⁹, and re-factorize Clarabel from scratch every millisecond on Workload 2',
                  detail: 'Without Ruíz scaling, τσ < 1/‖K‖₂² crawls on small constraints; re-factorizing Clarabel from scratch cannot reliably meet 1 kHz deadlines.',
                },
              ]}
              correctId="b"
              explanation="Google PDLP and NVIDIA cuOpt use Ruíz diagonal equilibration plus restarted Chambolle–Pock PDHG so every iteration is pure HBM-friendly GPU SpMV (zero LU/Cholesky fill-in). Meanwhile, OSQP caches a single QDLDL KKT factorization offline and exploits warm-starting from the previous shifted MPC trajectory to run in <0.4 ms at 1 kHz."
            />
          ),
          notes: (
            <>
              <p>
                Every distractor here mismatches either the hardware or the problem structure: <strong>(a)</strong>{' '}
                tries to force sequential sparse LU pivoting onto massively parallel GPUs and blows past the{' '}
                <MathFormula tex="1\text{ ms}" /> robot budget; <strong>(c)</strong> tries to cache active polytope
                vertices on a 120M-nonzero LP and ignores hard actuator limits; and <strong>(d)</strong> skips Ruíz
                scaling (forcing glacial <MathFormula tex="10^{-9}" /> steps) while re-factoring a fresh IPM matrix
                every single millisecond.
              </p>
              <p>
                Matching hardware and solver structure gives you the Staff-level answer in <strong>(b)</strong>: pure
                bandwidth-bound GPU SpMVs with Ruíz preconditioning for massive LPs, and one-time offline{' '}
                <code>QDLDL</code> caching with warm-starts for sub-millisecond MPC QPs! With operator splitting now
                complete, <strong>Chapter 7</strong> advances to second-order{' '}
                <strong>Trust-Region Newton, Self-Concordance, Nonlinear Least Squares &amp; SQP</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
