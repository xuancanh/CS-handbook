import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { ConditionNumberRefinementLab } from './labs/ConditionNumberRefinementLab';

function MixedPrecIrDiagramSvg() {
  return (
    <svg
      viewBox="0 0 740 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Three-precision mixed-precision iterative refinement loop showing low precision factorization, high precision residual, and working precision solution update"
    >
      <defs>
        <marker id="irArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      {/* Step 1 */}
      <rect x="24" y="34" width="160" height="80" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="104" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">1. Factorize ONCE</text>
      <text x="104" y="75" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">PA ≈ L U</text>
      <text x="104" y="96" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Precision u_f (FP16/BF16)</text>
      <text x="104" y="109" textAnchor="middle" fontSize="9.5" fill="var(--warn)">O(n³) — Tensor Core speed!</text>

      {/* Step 2 */}
      <rect x="210" y="34" width="160" height="80" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="290" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">2. Residual</text>
      <text x="290" y="75" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">r_k = b − A x_k</text>
      <text x="290" y="96" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Precision u_r (FP64 / extra)</text>
      <text x="290" y="109" textAnchor="middle" fontSize="9.5" fill="var(--ok)">O(n²) — cheap &amp; accurate!</text>

      {/* Step 3 */}
      <rect x="396" y="34" width="150" height="80" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="471" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">3. Solve Correction</text>
      <text x="471" y="75" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">LU d_k = r_k</text>
      <text x="471" y="96" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Reuse low-prec L, U</text>
      <text x="471" y="109" textAnchor="middle" fontSize="9.5" fill="var(--warn)">O(n²) triangular solve</text>

      {/* Step 4 */}
      <rect x="572" y="34" width="144" height="80" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="644" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">4. Update</text>
      <text x="644" y="75" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">x_k+1 = x_k + d_k</text>
      <text x="644" y="96" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Working prec u (FP32/64)</text>
      <text x="644" y="109" textAnchor="middle" fontSize="9.5" fill="var(--accent)">O(n) vector add</text>

      {/* Forward arrows */}
      <line x1="184" y1="74" x2="207" y2="74" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#irArrow)" />
      <line x1="370" y1="74" x2="393" y2="74" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#irArrow)" />
      <line x1="546" y1="74" x2="569" y2="74" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#irArrow)" />

      {/* Loop back */}
      <path d="M 644,114 L 644,148 L 290,148 L 290,117" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 3" markerEnd="url(#irArrow)" />
      <rect x="372" y="136" width="196" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="470" y="152" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Repeat k = 0, 1, 2… until converged
      </text>
      <text x="370" y="178" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Carson–Higham (2018): delivers FP64 accuracy while doing 99% of O(n³) FLOPs in FP16/BF16!
      </text>
    </svg>
  );
}

export const roundingAndRefinementTopic: Topic = {
  id: 'rounding-and-refinement',
  number: '2.2',
  title: 'Stochastic Rounding & Mixed-Precision Iterative Refinement',
  summary:
    'Prevent low-precision stagnation with unbiased stochastic rounding, accelerate linear solvers 4–16× with 3-precision iterative refinement, and explore GMRES-IR & Ozaki slicing.',
  status: 'ready',
  sections: [
    {
      id: 'stochastic-rounding',
      number: '2.2.1',
      title: 'Stochastic Rounding vs. RTNE & Stagnation',
      depth: 'concept',
      summary:
        'Why tiny weight updates vanish completely under deterministic RTNE — and how probabilistic rounding eliminates stagnation.',
      terms: ['stochastic rounding', 'swamping', 'stagnation', 'unbiased rounding', 'variance'],
      slides: [
        {
          id: 'num-2-2-1-primer',
          title: 'The Swamping Trap: When 1.0 + 0.0002 = 1.0 Forever',
          subtitle: 'In low precision, repeated small updates disappear completely under deterministic RTNE.',
          tag: 'Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>RTNE (Deterministic)</div>
                  <p style={{ margin: 0, fontSize: '0.86rem' }}>
                    In FP16, the gap between <span className="mono">1.0</span> and the next float is{' '}
                    <span className="mono">2⁻¹⁰ ≈ 0.000977</span> (half-ULP ≈ <span className="mono">0.000488</span>).
                    Adding <span className="mono">0.0002</span> a million times produces <strong>exact 1.0</strong>!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Stochastic Rounding (SR)</div>
                  <p style={{ margin: 0, fontSize: '0.86rem' }}>
                    Given <span className="mono">x</span> between adjacent floats <span className="mono">x_lo</span> and{' '}
                    <span className="mono">x_hi</span>, round <strong>up</strong> with probability{' '}
                    <span className="mono">p = (x − x_lo) / (x_hi − x_lo)</span>, and <strong>down</strong> with probability{' '}
                    <span className="mono">1 − p</span>.
                  </p>
                </div>
              </div>
              <MathFormula display tex={String.raw`\mathbb{E}[\operatorname{SR}(x)] = p \cdot x_{\text{hi}} + (1 - p) \cdot x_{\text{lo}} = x \quad \text{(strictly unbiased!)},\qquad \operatorname{Var}[\operatorname{SR}(x)] \le \frac{\operatorname{ULP}(x)^2}{4}`} />
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Stagnation (swamping)</strong> is a huge problem in low-precision ML optimizers (e.g., updating a
                BF16/FP16 parameter with a tiny learning rate) and long ODE time-stepping simulations (where the time step{' '}
                <span className="mono">Δt · f</span> falls below half an ULP of <span className="mono">y</span>).
              </p>
              <p>
                <strong>Stochastic rounding (SR)</strong> behaves like an unbiased estimator: on average across 500 steps of{' '}
                <span className="mono">+0.0002</span>, it rounds up ~102 times by <span className="mono">0.000977</span>{' '}
                and lands right on <span className="mono">1.100</span>! The catch? Individual rounding error can be up to{' '}
                <strong>1.0 ULP</strong> (twice RTNE’s 0.5 ULP bound), and you need a fast hardware PRNG + lose bitwise
                determinism unless you seed reproducibly.
              </p>
            </div>
          ),
        },
        {
          id: 'num-2-2-1-check',
          title: 'Quick Check: Stochastic Rounding Trade-offs',
          subtitle: 'Check when to enable SR vs. RTNE.',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="research" title="Hardware Support (2024–2026)">
                Hardware stochastic rounding is baked into Graphcore IPUs, Intel Gaudi, AMD Instinct MI300, and NVIDIA
                Blackwell FP4/FP8 datapaths (e.g., PTX <span className="mono">cvt.rs</span> instruction) specifically to
                prevent gradient stagnation during low-precision training without keeping full FP32 master weights everywhere.
              </Callout>
              <CheckQuestion
                prompt="Which property is TRUE of stochastic rounding (SR) compared to standard round-to-nearest-even (RTNE)?"
                options={[
                  { id: 'a', label: 'SR has a smaller worst-case single-operation rounding error than RTNE.' },
                  { id: 'b', label: 'SR requires zero randomness and produces identical outputs across all seeds.' },
                  { id: 'c', label: 'SR is strictly unbiased (E[SR(x)] = x) and avoids stagnation on sub-½-ULP increments, at the cost of up to 1 ULP single-step error and extra variance.' },
                  { id: 'd', label: 'SR eliminates the need for exponent bits in BF16.' },
                ]}
                correctId="c"
                explanation="SR can round a number to the FARTHER neighbor (up to 1 ULP error, twice RTNE's 0.5 ULP worst case), but its expectation equals the exact real value x, preventing systematic drift and sub-½-ULP stalling."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice also how Connolly, Higham &amp; Mary (2021) proved that with stochastic rounding, inner product
                error grows probabilistically as <span className="mono">O(√n · u)</span> instead of{' '}
                <span className="mono">O(n · u)</span>, even for adversarial inputs that defeat RTNE!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'mixed-precision-ir',
      number: '2.2.2',
      title: 'Mixed-Precision Iterative Refinement (FP16/BF16 + FP64 Residual)',
      depth: 'mechanism',
      summary:
        'Factorize Ax = b at Tensor Core speed in FP16/BF16 and polish the solution to full FP64 accuracy in O(n²) residual steps.',
      terms: ['iterative refinement', 'Carson-Higham', 'u_f', 'u_r', 'dgesv', 'cuSOLVER'],
      slides: [
        {
          id: 'num-2-2-2-diagram',
          title: 'The 3-Precision Iterative Refinement Architecture',
          subtitle: 'Pay O(n³) once in low precision; pay O(n²) a few times in high precision.',
          tag: 'Architecture',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MixedPrecIrDiagramSvg />
              <div className="panel-box">
                <div className="panel-box-title">Why This Works Asymptotically</div>
                <p style={{ margin: 0, fontSize: '0.86rem' }}>
                  For a 10,000 × 10,000 matrix, LU factorization takes <span className="mono">⅔ n³ ≈ 6.7 × 10¹¹</span>{' '}
                  FLOPs, while each residual + solve iteration takes only <span className="mono">4 n² ≈ 4 × 10⁸</span>{' '}
                  FLOPs — <strong>1,600× smaller</strong>! Even 5 refinement steps add less than 0.4% overhead.
                </p>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Iterative refinement was invented by Wilkinson in 1948, and modernized by <strong>Carson &amp; Higham
                (2018)</strong> into the general 3-precision framework <span className="mono">(u_f, u, u_r)</span>:
              </p>
              <ul>
                <li><span className="mono">u_f</span>: factorization precision (e.g., FP16 or BF16 on Tensor Cores, ~16× faster than FP64).</li>
                <li><span className="mono">u</span>: working precision where <span className="mono">x_k</span> lives (e.g., FP64).</li>
                <li><span className="mono">u_r</span>: residual precision for <span className="mono">r_k = b − A x_k</span> (typically FP64 or higher so cancellation in <span className="mono">b − A x_k</span> doesn’t ruin the correction!).</li>
              </ul>
              <p>
                <strong>Convergence condition for plain LU-IR:</strong> it converges linearly whenever{' '}
                <span className="mono">κ(A) · u_f &lt; 1</span> (roughly <span className="mono">κ(A) ≲ 10³</span> for
                FP16, <span className="mono">κ(A) ≲ 10⁷</span> for FP32).
              </p>
            </div>
          ),
        },
        {
          id: 'num-2-2-2-code',
          title: 'Mixed-Precision Iterative Refinement in Python / NumPy',
          subtitle: 'Twenty lines of crystal-clear code matching LAPACK dsgesv and cuSOLVER IRS.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="3-Precision LU Iterative Refinement (FP16/FP32 factor + FP64 residual)"
              filename="mixed_prec_ir.py"
              language="python"
              code={`import numpy as np
from scipy.linalg import lu_factor, lu_solve

def mixed_precision_ir(A64, b64, max_iter=10):
    # 1. Cast & factorize ONCE in low precision (e.g., float32 or float16)
    lu, piv = lu_factor(A64.astype(np.float32))

    # 2. Initial guess in working precision (float64)
    x = lu_solve((lu, piv), b64.astype(np.float32)).astype(np.float64)
    normA = np.linalg.norm(A64, np.inf)
    normb = np.linalg.norm(b64, np.inf)

    for k in range(max_iter):
        # 3. Compute residual in HIGH precision (prevents cancellation!)
        r = b64 - A64 @ x
        eta = np.linalg.norm(r, np.inf) / (normA * np.linalg.norm(x, np.inf) + normb)
        if eta < 1e-15:
            break  # Full FP64 backward stability achieved!

        # 4. Solve for correction d using low-precision LU factors
        d = lu_solve((lu, piv), r.astype(np.float32)).astype(np.float64)
        x = x + d
    return x, k`}
              steps={[
                {
                  title: 'O(n³) factorization in low precision',
                  lines: [5, 6],
                  explanation: 'The heavy O(n³) work happens once in FP32 (or FP16/BF16 Tensor Cores), running 2×–16× faster and using half/quarter the memory bandwidth.',
                },
                {
                  title: 'High-precision residual r = b - Ax',
                  lines: [14, 15, 16, 17, 18],
                  explanation: 'As x approaches x*, A@x nearly equals b, causing massive cancellation. Computing r in FP64 exposes the exact remaining error digits.',
                },
                {
                  title: 'O(n²) correction & stopping rule',
                  lines: [21, 22],
                  explanation: 'Notice we stop on the Rigal–Gaches backward error η, NOT on ‖d‖ alone, because η directly certifies backward stability.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Real GPU libraries like <strong>MAGMA</strong>, <strong>cuSOLVER</strong> (<span className="mono">cusolverDnIRSXgels</span>),
                and <strong>HPL-MxP</strong> (the mixed-precision TOP500 supercomputer benchmark!) use this exact loop to
                break exaFLOP records while still delivering IEEE FP64 solutions!
              </p>
            </div>
          ),
        },
        {
          id: 'num-2-2-2-lab',
          title: 'Interactive Lab: Mixed-Precision Refinement & Stochastic Rounding',
          subtitle: 'Push κ(A) past 1 / u_low to watch plain LU-IR stall, and watch RTNE freeze on sub-½-ULP updates.',
          tag: 'Interactive Lab',
          visual: <ConditionNumberRefinementLab />,
          notes: (
            <div>
              <p>
                Two great experiments to try right now:
              </p>
              <ol>
                <li>
                  Select <strong>FP16</strong> factorization, set <strong>ε = 10⁻³</strong> (<span className="mono">κ ≈ 4000</span>),
                  and toggle <strong>Residual: FP64 vs. FP32</strong>. Notice how FP64 residual pushes all the way to ~16
                  digits while FP32 residual hits a hard ceiling at ~7 digits! Now drag <strong>ε → 10⁻⁴</strong> and
                  watch plain LU-IR break when the low-precision matrix rounds to singular.
                </li>
                <li>
                  Switch to the <strong>RTNE vs. Stochastic Rounding</strong> tab and click <strong>Resample Seed</strong>{' '}
                  a few times — watch RTNE stay flatlined at 1.000 forever while SR faithfully tracks the exact slope.
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
    {
      id: 'gmres-ir-ozaki',
      number: '2.2.3',
      title: 'SOTA 2024–2026: GMRES-IR & the Ozaki Scheme',
      depth: 'sota',
      summary:
        'Widen mixed-precision stability to κ(A) ≈ 10¹⁰ using preconditioned GMRES-IR, and emulate exact FP64 GEMM on INT8/FP16 Tensor Cores via Ozaki slicing.',
      terms: ['GMRES-IR', 'Carson-Higham', 'Ozaki scheme', 'HPL-MxP', 'Tensor Core emulation'],
      slides: [
        {
          id: 'num-2-2-3-sota',
          title: 'How GMRES-IR & Ozaki Break the FP16 Conditioning Barrier',
          subtitle: 'Two breakthrough ideas powering modern exascale HPC and AI-accelerated scientific solvers.',
          tag: 'SOTA',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--purple-soft)', borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>GMRES-IR (Higham &amp; Pranesh 2019)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    Plain LU-IR fails when <span className="mono">κ(A) &gt; u_f⁻¹</span> (e.g., <span className="mono">&gt; 2048</span>{' '}
                    in FP16). <strong>GMRES-IR</strong> uses the low-precision LU factors <span className="mono">U⁻¹L⁻¹</span>{' '}
                    as a <em>left preconditioner</em> for FP64 GMRES on <span className="mono">A d_k = r_k</span>.
                    Because GMRES repairs the handful of badly captured singular directions, it converges up to{' '}
                    <strong>κ(A) ≲ u_f⁻¹ · u⁻¹/² ≈ 10¹¹</strong>!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--teal-soft)', borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Ozaki Scheme (2024–2026 HPC Revival)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    Instead of relying on native FP64 units (scarce on Blackwell/AI GPUs!), <strong>Ozaki slicing</strong>{' '}
                    splits each FP64 matrix entry into 6–10 non-overlapping <strong>INT8</strong> (or FP16) bit-slices
                    via power-of-2 scaling, runs error-free INT8 Tensor Core GEMMs, and reassembles an{' '}
                    <strong>exact bit-for-bit FP64</strong> product at 2–4× higher throughput!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="Plain FP16-factorized LU iterative refinement stalls once κ(A) reaches ~10³. How does GMRES-IR extend convergence to κ(A) ≈ 10¹⁰?"
                  options={[
                    { id: 'a', label: 'It switches the residual computation from FP64 down to FP16.' },
                    { id: 'b', label: 'It drops the LU factorization entirely and uses Jacobi iteration.' },
                    { id: 'c', label: 'It uses the FP16 LU factors as a preconditioner inside a higher-precision GMRES solve for the correction d_k.' },
                    { id: 'd', label: 'It disables subnormal numbers to accelerate triangular solves.' },
                  ]}
                  correctId="c"
                  explanation="Applying U⁻¹L⁻¹ as a preconditioner inside GMRES leaves most eigenvalues clustered near 1 and isolates the few corrupted directions in a tiny Krylov subspace that GMRES eliminates in a handful of iterations."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>2024–2026 industry shift:</strong> AI accelerators are dedicating ever less silicon area to native
                FP64 datapaths while skyrocketing INT8/FP8/FP4 Tensor Core FLOPs. Both <strong>GMRES-IR</strong> (using
                low-precision factorizations as preconditioners) and the <strong>Ozaki scheme</strong> (exact FP64 GEMM
                emulation via INT8 Tensor Cores — e.g., <span className="mono">ozIMMU</span> and NVIDIA’s cuBLAS FP64
                emulation) bridge the gap so physics, CFD, and finance codes keep full 16-digit reliability on AI GPUs.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
