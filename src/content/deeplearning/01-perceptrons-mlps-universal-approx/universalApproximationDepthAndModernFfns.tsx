import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { MlpDecisionBoundaryLab } from './labs/MlpDecisionBoundaryLab';

function TriangleBasisAndSawtoothSvg() {
  // Left: 3-ReLU triangle hat function on [0.2, 0.8]
  // Right: Telgarsky g^1, g^2, g^3 on [0, 1]
  const tri = (x: number) => {
    const r1 = Math.max(0, x - 0.2);
    const r2 = Math.max(0, x - 0.5);
    const r3 = Math.max(0, x - 0.8);
    return (r1 - 2 * r2 + r3) / 0.3;
  };
  const g1 = (x: number) => Math.max(0, 2 * x) - 4 * Math.max(0, x - 0.5) + 2 * Math.max(0, x - 1);
  const g2 = (x: number) => g1(g1(x));
  const g3 = (x: number) => g1(g2(x));

  const mapLX = (x: number) => 46 + x * 320;
  const mapLY = (y: number) => 152 - y * 92;
  const triPts: string[] = [];
  for (let i = 0; i <= 100; i++) {
    const x = i / 100;
    triPts.push(`${mapLX(x).toFixed(1)},${mapLY(tri(x)).toFixed(1)}`);
  }

  const mapRX = (x: number) => 446 + x * 336;
  const mapRY = (y: number) => 152 - y * 94;
  const g1Pts: string[] = [];
  const g2Pts: string[] = [];
  const g3Pts: string[] = [];
  for (let i = 0; i <= 160; i++) {
    const x = i / 160;
    g1Pts.push(`${mapRX(x).toFixed(1)},${mapRY(g1(x)).toFixed(1)}`);
    g2Pts.push(`${mapRX(x).toFixed(1)},${mapRY(g2(x)).toFixed(1)}`);
    g3Pts.push(`${mapRX(x).toFixed(1)},${mapRY(g3(x)).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="3-ReLU localized hat bump function for Universal Approximation on left, and Telgarsky depth-1, depth-2, depth-3 sawtooth frequency doubling on right"
    >
      {/* Left: UAT Triangle Hat */}
      <rect x="14" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Constructive UAT Basis: 3-ReLU Triangle Bump
      </text>

      <line x1="46" y1="152" x2="368" y2="152" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="46" y1="50" x2="46" y2="160" stroke="var(--border-strong)" strokeWidth="1.2" />

      <polyline fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.4" points={triPts.join(' ')} />
      <circle cx={mapLX(0.2)} cy={mapLY(0)} r="3.5" fill="var(--text)" />
      <circle cx={mapLX(0.5)} cy={mapLY(1)} r="4" fill="var(--ok)" />
      <circle cx={mapLX(0.8)} cy={mapLY(0)} r="3.5" fill="var(--text)" />

      <text x={mapLX(0.2)} y="166" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">a=0.2</text>
      <text x={mapLX(0.5)} y="166" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">mid=0.5</text>
      <text x={mapLX(0.8)} y="166" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">b=0.8</text>
      <text x="207" y="180" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Δ(x) = [ReLU(x−a) − 2·ReLU(x−m) + ReLU(x−b)] / (m−a)
      </text>

      {/* Right: Telgarsky Sawtooth */}
      <rect x="418" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        B. Telgarsky Folding: g⁽¹⁾ (2 pcs) → g⁽²⁾ (4) → g⁽³⁾ (8)
      </text>

      <line x1="446" y1="152" x2="782" y2="152" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="446" y1="50" x2="446" y2="160" stroke="var(--border-strong)" strokeWidth="1.2" />

      <polyline fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 3" points={g1Pts.join(' ')} />
      <polyline fill="none" stroke="var(--ok)" strokeWidth="1.8" points={g2Pts.join(' ')} />
      <polyline fill="none" stroke="var(--purple)" strokeWidth="2.1" points={g3Pts.join(' ')} />

      <text x="454" y="52" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">--- L=1 (1 peak)</text>
      <text x="560" y="52" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">— L=2 (2 peaks)</text>
      <text x="674" y="52" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">— L=3 (4 peaks)</text>

      <text x="614" y="178" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        3L ReLU units → 2^L pieces; shallow depth-2 needs ≥ 2^L − 1 units
      </text>
    </svg>
  );
}

function DeadReluAndSwigluSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Variance collapse in Xavier-initialized deep ReLU vs He initialization on left, and SwiGLU 3-matrix gated FFN architecture on right"
    >
      {/* Left: Variance Collapse & Dead ReLU */}
      <rect x="14" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. ReLU Variance Collapse: Xavier (1/d) vs. He (2/d)
      </text>

      {/* Depth bars l=1..5 */}
      <line x1="58" y1="154" x2="376" y2="154" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="58" y1="48" x2="58" y2="154" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="48" y="64" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
      <text x="48" y="156" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.0</text>

      {/* He Init: stays at 1.0 */}
      <line x1="66" y1="62" x2="366" y2="62" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="366" y="54" textAnchor="end" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        He Init (σ²=2/d): Var(h⁽ˡ⁾) ≈ 1.0
      </text>

      {/* Xavier Init: decays as (1/2)^l */}
      {[1, 2, 3, 4, 5].map((l) => {
        const x = 66 + (l - 1) * 68;
        const v = Math.pow(0.5, l);
        const barH = v * 92;
        return (
          <g key={l}>
            <rect x={x} y={154 - barH} width="32" height={barH} rx="3" fill="var(--danger)" opacity="0.82" />
            <text x={x + 16} y={148 - barH} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
              {v.toFixed(2)}
            </text>
            <text x={x + 16} y="168" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              L={l}
            </text>
          </g>
        );
      })}
      <text x="220" y="183" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Xavier (1/d) halves variance per ReLU layer → 0.03 at L=5!
      </text>

      {/* Right: SwiGLU FFN Architecture */}
      <rect x="418" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Modern LLM SwiGLU FFN (3 Projections, d_ffn = ⁸⁄₃ d)
      </text>

      {/* Input x */}
      <rect x="434" y="84" width="66" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="467" y="104" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x</text>
      <text x="467" y="119" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">(B, d)</text>

      {/* Top branch: W_gate + SiLU */}
      <line x1="500" y1="98" x2="528" y2="68" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="528" y="48" width="120" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="588" y="66" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">SiLU(x · W_gate)</text>
      <text x="588" y="80" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">(B, ⁸⁄₃ d)</text>

      {/* Bottom branch: W_up */}
      <line x1="500" y1="114" x2="528" y2="136" stroke="var(--purple)" strokeWidth="1.6" />
      <rect x="528" y="116" width="120" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="588" y="134" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">x · W_up</text>
      <text x="588" y="148" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">(B, ⁸⁄₃ d)</text>

      {/* Elementwise multiply */}
      <circle cx="674" cy="106" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="674" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">⊙</text>
      <line x1="648" y1="68" x2="665" y2="96" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="648" y1="136" x2="665" y2="116" stroke="var(--purple)" strokeWidth="1.5" />

      {/* W_down */}
      <line x1="687" y1="106" x2="706" y2="106" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="706" y="84" width="84" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="748" y="103" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">· W_down</text>
      <text x="748" y="118" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">→ (B, d)</text>

      <text x="612" y="180" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        3 matrices × d × (⁸⁄₃ d) = 8 d² params (exact parity with 4d ReLU/GELU!)
      </text>
    </svg>
  );
}

export const universalApproxAndModernFfnsTopic: Topic = {
  id: 'universal-approximation-depth-and-modern-ffns',
  number: '1.2',
  title: 'Universal Approximation, Depth-vs.-Width Separation, Training Pathologies & Modern FFNs',
  summary:
    'Prove Cybenko/Hornik Universal Approximation Theorems and their curse-of-dimensionality limits, derive Telgarsky’s exponential depth-vs.-width separation, diagnose Dead-ReLU collapse, master SwiGLU LLM FFNs, and explore MlpDecisionBoundaryLab.',
  status: 'ready',
  sections: [
    {
      id: 'universal-approximation-and-depth-separation',
      number: '1.2.1',
      title: 'Universal Approximation (Cybenko / Hornik) & Telgarsky Depth-vs.-Width Separation',
      depth: 'internals',
      summary:
        'Contrast Cybenko/Hornik density theorems and Barron/Yarotsky dimension bounds against Telgarsky’s constructive 2^L exponential depth separation and Montúfar’s region-count scaling.',
      prerequisites: ['nonlinearities-polytopes-and-mlp-autodiff'],
      terms: [
        'Universal Approximation Theorem (UAT)',
        'Cybenko Theorem',
        'Hornik / Leshno Theorem',
        'Curse of Dimensionality',
        'Barron Space',
        'Telgarsky Depth Separation',
        'Montúfar Linear Region Bound',
      ],
      slides: [
        {
          id: 'cybenko-hornik-uat',
          title: 'Universal Approximation Theorems: Cybenko (1989) & Hornik–Leshno (1991–1993)',
          subtitle: 'Stage 2 · Why 1 hidden layer is dense in C(K) iff the activation φ is non-polynomial',
          tag: 'Theory · Expressivity',
          fragments: 2,
          takeaway:
            'A 1-hidden-layer MLP f(x) = Σ v_j φ(w_jᵀx + b_j) is dense in C(K) on any compact set K ⊂ ℝᵈ if and only if φ is non-polynomial; constructive proof builds localized bump bases from ReLU triplets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TriangleBasisAndSawtoothSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Cybenko (1989) &amp; Leshno et al. (1993) Statements
                    </div>
                    <MathFormula
                      tex="\forall f \in C(K),\ \forall \varepsilon > 0,\ \exists m \in \mathbb{N}:\ \sup_{\mathbf{x}\in K} \left| f(\mathbf{x}) - \sum_{j=1}^{m} v_j\,\phi(\mathbf{w}_j^T\mathbf{x} + b_j) \right| < \varepsilon"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <em>Notation:</em> compact <MathFormula tex="K \subset \mathbb{R}^d" /> = closed, bounded input region;{' '}
                      <MathFormula tex="C(K)" /> = all continuous functions on <MathFormula tex="K" />;{' '}
                      <MathFormula tex="\sup" /> = worst-case max error; <strong>iff</strong> = if and only if. Cybenko
                      proved density for sigmoidal <MathFormula tex="\phi" />; Hornik (1991) extended it to bounded
                      non-constant activations; Leshno et al. (1993) proved the sharp iff rule:{' '}
                      <strong><MathFormula tex="\phi" /> is not a polynomial</strong>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Polynomials Fail &amp; Constructive ReLU Bumps
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div>
                        If <MathFormula tex="\phi" /> is a degree-<MathFormula tex="p" /> polynomial, then{' '}
                        <MathFormula tex="\sum v_j \phi(\mathbf{w}_j^T\mathbf{x}+b_j)" /> has degree <MathFormula tex="\le p" />{' '}
                        for ANY width <MathFormula tex="m" />—it can never approximate <MathFormula tex="x^{p+1}" />!
                      </div>
                      <div>
                        With ReLU, 3 units form a localized tent <MathFormula tex="\Delta_{[a,b]}(x)" /> of arbitrary
                        narrowness, allowing piecewise-linear Riemann/interpolant approximation of any continuous curve.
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
                Look at Panel A first to see <em>how</em> a single hidden layer actually builds arbitrary shapes. Combine just
                three shifted ReLUs—turn on a slope of <MathFormula tex="+1" /> at <MathFormula tex="a=0.2" />, bend it down
                with <MathFormula tex="-2" /> at the midpoint <MathFormula tex="m=0.5" />, and flatten it back to zero with{' '}
                <MathFormula tex="+1" /> at <MathFormula tex="b=0.8" />—then divide by <MathFormula tex="m-a=0.3" />. Out pops a
                neat triangle bump of height 1 that vanishes everywhere outside <MathFormula tex="[0.2, 0.8]" />! Place many
                narrow bumps side by side, scale each to match your target curve&apos;s height, and their sum hugs any
                continuous curve arbitrarily closely.
              </p>
              <p>
                That also clears up a classic myth: Universal Approximation does <em>not</em> need bounded squashing curves
                like sigmoid or tanh. Leshno et al. (1993) proved any continuous activation—even unbounded ReLU—works <em>if
                and only if</em> it is not an algebraic polynomial (because sums of degree-<MathFormula tex="p" />{' '}
                polynomials stay trapped at degree <MathFormula tex="\le p" /> no matter how wide you make the layer).
              </p>
            </>
          ),
          references: [
            {
              label: 'Approximation by Superpositions of a Sigmoidal Function',
              authors: 'G. Cybenko',
              venue: 'Mathematics of Control, Signals and Systems 2',
              year: 1989,
            },
            {
              label: 'Approximation Capabilities of Multilayer Feedforward Networks',
              authors: 'K. Hornik',
              venue: 'Neural Networks 4(2)',
              year: 1991,
            },
            {
              label: 'Multilayer Feedforward Networks with a Nonpolynomial Activation Function Can Approximate Any Function',
              authors: 'M. Leshno, V. Y. Lin, A. Pinkus & S. Schocken',
              venue: 'Neural Networks 6(6)',
              year: 1993,
            },
          ],
        },
        {
          id: 'uat-curse-of-dimensionality',
          title: 'What UAT Does NOT Guarantee: Curse of Dimensionality vs. Barron Space',
          subtitle: 'Stage 2 & 4 · Worst-case O(ε⁻ᵈ) width blow-up (Yarotsky) vs. O(1/√m) Fourier regularity (Barron)',
          tag: 'Theory · Approximation Rates',
          fragments: 1,
          takeaway:
            'UAT is a pure existence theorem with no width bound: general C¹/Lipschitz functions in ℝᵈ require Ω(ε⁻ᵈ) parameters, whereas functions with bounded Fourier first moment (Barron space) achieve O(1/√m) error independent of d.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Width Required for ε = 0.01 Error: Worst-Case Lipschitz Ω(ε⁻ᵈ) vs. Barron O(1/ε²)"
                defaultScale="log"
                items={[
                  {
                    label: 'Barron Space (any d)',
                    sublabel: '‖∇̂f‖_L¹ ≤ 1 ⇒ m = O(ε⁻²)',
                    value: 10000,
                    displayValue: '~10⁴ units',
                    tone: 'ok',
                  },
                  {
                    label: 'Lipschitz d = 2',
                    sublabel: 'O(ε⁻²) = (100)²',
                    value: 10000,
                    displayValue: '10⁴ units',
                    tone: 'accent',
                  },
                  {
                    label: 'Lipschitz d = 4',
                    sublabel: 'O(ε⁻⁴) = (100)⁴',
                    value: 100000000,
                    displayValue: '10⁸ units',
                    tone: 'warn',
                  },
                  {
                    label: 'Lipschitz d = 8',
                    sublabel: 'O(ε⁻⁸) = 10¹⁶ (intractable!)',
                    value: 10000000000000000,
                    displayValue: '10¹⁶ units',
                    tone: 'danger',
                  },
                ]}
                footnote="Even at modest dimension d = 8, worst-case shallow approximation needs 10¹⁶ parameters—explaining why real-world learnable targets must have low intrinsic / compositional structure."
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Barron (1993) Dimension-Free Rate
                    </div>
                    <MathFormula
                      tex="C_f = \int_{\mathbb{R}^d} \|\boldsymbol{\omega}\|_2 |\hat{f}(\boldsymbol{\omega})|\,d\boldsymbol{\omega} < \infty \implies \|f - f_m\|_{L^2(\mu)}^2 \le \frac{(2 C_f)^2}{m}"
                      display
                    />
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <strong>Barron space:</strong> functions whose high-frequency Fourier energy decays fast enough that
                      weighted total frequency <MathFormula tex="C_f" /> stays finite.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Yarotsky (2017) Sobolev Lower Bound
                    </div>
                    <MathFormula
                      tex="\text{For } f \in W^{n,\infty}([0,1]^d),\quad \text{params } P(\varepsilon) = \Omega\!\left(\varepsilon^{-d/n}\right)"
                      display
                    />
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <strong>Lipschitz / Sobolev:</strong> <MathFormula tex="W^{n,\infty}" /> = functions whose derivatives
                      up to order <MathFormula tex="n" /> stay bounded (for <MathFormula tex="n=1" />, slope-bounded
                      <strong> Lipschitz</strong> functions). <MathFormula tex="\Omega(\cdot)" /> = lower bound (&ldquo;at least&rdquo;).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the log-scale bar chart from top to bottom—every step doubles the input dimension <MathFormula tex="d" />,
                yet worst-case required width explodes astronomically! Targeting error <MathFormula tex="\varepsilon = 0.01" />{' '}
                means <MathFormula tex="1/\varepsilon = 100" />. For a merely Lipschitz function, covering every cell of a{' '}
                <MathFormula tex="d" />-dimensional grid requires <MathFormula tex="100^d" /> neurons: manageable at{' '}
                <MathFormula tex="d=2" /> (<MathFormula tex="10^4" />), painful at <MathFormula tex="d=4" /> ({' '}
                <MathFormula tex="10^8" />), and completely impossible at <MathFormula tex="d=8" /> ({' '}
                <MathFormula tex="10^{16}" />—more weights than all memory on Earth!).
              </p>
              <p>
                Now contrast the green Barron bar at the top: when a target function is smooth in the Fourier sense ({' '}
                <MathFormula tex="C_f < \infty" />), error drops as <MathFormula tex="1/\sqrt{m}" /> with <em>no{' '}
                <MathFormula tex="d" /> in the exponent</em>. Remember both caveats whenever someone invokes Universal
                Approximation: it guarantees weights exist, not that the network stays small or that gradient descent will
                find them.
              </p>
            </>
          ),
          references: [
            {
              label: 'Universal Approximation Bounds for Superpositions of a Sigmoidal Function',
              authors: 'A. R. Barron',
              venue: 'IEEE Transactions on Information Theory 39(3)',
              year: 1993,
            },
            {
              label: 'Error Bounds for Approximations with Deep ReLU Networks',
              authors: 'D. Yarotsky',
              venue: 'Neural Networks 94',
              year: 2017,
            },
          ],
        },
        {
          id: 'telgarsky-depth-separation',
          title: 'Telgarsky (2016) Exponential Depth-vs.-Width Separation Proof',
          subtitle: 'Stage 2 · Composing O(L) units across L layers yields 2^L oscillations unreachable by shallow width o(2^L)',
          tag: 'Theory · Depth Separation',
          fragments: 1,
          takeaway:
            'Depth buys exponential oscillation capacity: L composed 3-unit triangle layers compute a 2^L-piece sawtooth with 3L neurons, whereas any 2-layer ReLU net needs at least 2^L − 1 neurons.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Telgarsky (2016) Constructive Sawtooth Separation Proof"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Base 1-layer 3-ReLU triangle map g(x)',
                    tex: 'g(x) = 2\\,\\mathrm{ReLU}(x) - 4\\,\\mathrm{ReLU}(x - \\tfrac{1}{2}) + 2\\,\\mathrm{ReLU}(x - 1), \\quad g:[0,1]\\to[0,1]',
                    note: 'Exact check: g(0)=0, g(0.5)=1, g(1)=0, with slope +2 on [0, 0.5] and slope −2 on [0.5, 1]. Uses 3 ReLU units.',
                  },
                  {
                    label: 'L-fold depth composition g^(L)(x)',
                    tex: 'g^{(L)}(x) = (\\underbrace{g \\circ g \\circ \\cdots \\circ g}_{L\\text{ times}})(x) \\implies 3L \\text{ hidden units, } 2^{L-1} \\text{ peaks, } 2^{L} \\text{ affine pieces}',
                    note: 'Every time x sweeps across a half-interval where g^(L−1) traverses [0,1], applying g folds it once more, doubling frequency!',
                  },
                  {
                    label: 'Upper bound on shallow / bounded-depth crossings',
                    tex: '\\text{A depth-}k\\text{ ReLU net of width } m \\text{ has } \\le (2m)^k \\text{ linear pieces on } \\mathbb{R}; \\text{ for } k=2:\\ \\le m+1 \\text{ pieces}',
                    note: 'For k=2 (1 hidden ReLU layer) on ℝ, each neuron contributes at most 1 breakpoint, giving ≤ m + 1 linear segments!',
                  },
                  {
                    label: 'Exponential separation lower bound',
                    tex: '\\text{To match } g^{(L)} \\text{ (}2^{L-1}\\text{ peaks)}, \\text{ a shallow depth-2 net needs } m \\ge 2^L - 1; \\text{ depth } k = O(L^{1/3}) \\text{ needs } m = \\Omega(2^{L^{1/3}})',
                    note: 'In Telgarsky’s general theorem (k ≤ L^{1/3}), classification error on the alternating sawtooth labels stays ≥ 1/6 unless width grows exponentially!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Depth Beats Width on Hierarchical Functions">
                  Composition multiplies the number of folded domains layer-by-layer (each layer reuses the folds of
                  every earlier layer), whereas width only adds breakpoints additively in 1D (or polynomially{' '}
                  <MathFormula tex="O(m^d)" /> in <MathFormula tex="\mathbb{R}^d" />).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Recall Panel B from the opening slide of this topic—those stacked sawtooth waves visualize the exact four
                steps of Telgarsky&apos;s (2016) proof. Step 1 builds a single triangle wave <MathFormula tex="g(x)" /> from
                just three ReLUs that climbs from 0 to 1 and falls back to 0. Step 2 feeds that wave right back into itself:
                every time the input goes up the left slope or down the right slope, the next layer runs through an entire
                fresh triangle, <em>doubling</em> the peaks (<MathFormula tex="L=1 \to 2 \to 3" /> gives 1, 2, then 4 peaks)
                and doubling the linear pieces (<MathFormula tex="2^L" />) while adding only 3 neurons per layer!
              </p>
              <p>
                Steps 3 and 4 spring the trap on shallow networks. On a 1D line, each neuron in a single hidden layer creates
                only one bend, so <MathFormula tex="m" /> neurons give at most <MathFormula tex="m+1" /> pieces. To mimic{' '}
                <MathFormula tex="g^{(L)}" />&apos;s <MathFormula tex="2^L" /> pieces, a shallow network needs exponentially
                many neurons—proving unconditionally that depth buys exponential compositional power.
              </p>
            </>
          ),
          references: [
            {
              label: 'Benefits of Depth in Neural Networks',
              authors: 'M. Telgarsky',
              venue: 'COLT (PMLR 49)',
              year: 2016,
            },
          ],
        },
        {
          id: 'montufar-linear-regions-bound',
          title: 'High-Dimensional Region Scaling: Montúfar et al. (2014)',
          subtitle: 'Stage 2 & 3 · Exponential O((m/d)^((L−1)d)) polytope count in depth L vs. polynomial O(m^d) in width',
          tag: 'Internals · Polytope Scaling',
          fragments: 1,
          takeaway:
            'In ℝᵈ, a depth-L ReLU MLP of width m ≥ d creates Ω((⌊m/d⌋)^((L−1)d) · m^d) linear regions—scaling exponentially with depth L but only polynomially with width m at fixed depth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Max Linear Regions for Fixed Total Budget (~120 Neurons) in d = 4 Dimensions"
                defaultScale="log"
                items={[
                  {
                    label: 'Shallow: L = 1, m = 120',
                    sublabel: 'Σₖ₌₀⁴ C(120, k) ≈ 8.5 × 10⁶',
                    value: 8511861,
                    displayValue: '8.5 × 10⁶',
                    tone: 'warn',
                  },
                  {
                    label: 'Medium: L = 3, m = 40',
                    sublabel: '(40/4)⁸ · Σ C(40,k) ≈ 1.0 × 10¹³',
                    value: 10000000000000,
                    displayValue: '~1.0 × 10¹³',
                    tone: 'accent',
                  },
                  {
                    label: 'Deep: L = 10, m = 12',
                    sublabel: '(12/4)³⁶ · Σ C(12,k) ≈ 1.2 × 10²⁰',
                    value: 120000000000000000000,
                    displayValue: '~1.2 × 10²⁰',
                    tone: 'ok',
                  },
                ]}
                footnote="Constructive lower bound via Montúfar et al. (2014): stacking L=10 layers of width m=12 (same 120 neurons!) increases expressible linear regions by >10¹³× over width m=120."
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Montúfar, Pascanu, Cho &amp; Bengio (NeurIPS 2014) Lower Bound
                  </div>
                  <MathFormula
                    tex="N_{\text{regions}}^{\max}(d, m, L) = \Omega\!\left( \left\lfloor \frac{m}{d} \right\rfloor^{(L - 1)d} \sum_{k=0}^{d} \binom{m}{k} \right) \quad (m \ge d)"
                    display
                  />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <em>How it works:</em> <MathFormula tex="\Omega(\cdot)" /> means &ldquo;at least proportional to.&rdquo;
                    Each hidden layer folds <MathFormula tex="d" /> perpendicular coordinates into{' '}
                    <MathFormula tex="\lfloor m/d \rfloor" /> overlapping strips and maps them back onto the same{' '}
                    <MathFormula tex="[0,1]^d" /> cube, multiplying the region count by{' '}
                    <MathFormula tex="(\lfloor m/d \rfloor)^d" /> at every added layer!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three bars in the chart—every single architecture gets the exact same budget of 120 neurons in{' '}
                <MathFormula tex="d = 4" /> dimensions, only rearranged from wide-and-shallow to narrow-and-deep! Putting all
                120 neurons in one wide layer caps out around <MathFormula tex="8.5 \times 10^6" /> linear cells. Splitting
                them into 3 layers of 40 jumps six orders of magnitude to <MathFormula tex="10^{13}" />, and stacking 10 layers
                of 12 explodes past <MathFormula tex="10^{20}" />—over ten trillion times more potential cells for the same
                neuron count!
              </p>
              <p>
                One healthy dose of realism from Hanin and Rolnick (2019): these formulas are <em>worst-case ceilings</em>.
                Real randomly initialized and trained networks usually occupy only a modest polynomial slice of those cells,
                giving them smooth generalization in practice while keeping deep folding capacity on tap where the data
                needs it.
              </p>
            </>
          ),
          references: [
            {
              label: 'On the Number of Linear Regions of Deep Neural Networks',
              authors: 'G. Montúfar, R. Pascanu, K. Cho & Y. Bengio',
              venue: 'NeurIPS',
              year: 2014,
            },
            {
              label: 'Complexity of Linear Regions in Deep Networks',
              authors: 'B. Hanin & D. Rolnick',
              venue: 'ICML',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-telgarsky-and-uat',
          title: 'Diagnostic Check: UAT Limits & Telgarsky Depth Separation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'UAT holds for any non-polynomial activation without bounding width, whereas depth L multiplies piecewise-linear folds exponentially (2^L) compared to shallow additive width.',
          visual: (
            <CheckQuestion
              scenario="An engineer claims: (1) 'Because of Cybenko’s Universal Approximation Theorem, a 1-hidden-layer MLP with polynomial activation φ(z) = z³ can approximate cos(x) to ε = 10⁻⁴ on [−1, 1]'; and (2) 'A 1-hidden-layer ReLU net with 500 units can exactly match a 12-layer Telgarsky sawtooth network g^(12)(x) with 36 total units.'"
              prompt="Which critique accurately identifies BOTH errors in the engineer’s claims?"
              options={[
                {
                  id: 'a',
                  label: 'Both claims fail: cubic combinations stay degree ≤ 3 at any width, and g^(12) yields 4,096 pieces vs ≤ 501 shallow',
                  detail: 'Correct: Leshno et al.’s iff condition rules out polynomial activations (degree-3 combinations never exceed degree 3), and g^(12) has 2¹² = 4,096 > 501 affine pieces!',
                },
                {
                  id: 'b',
                  label: 'Claim 1 holds (z³ is continuous and unbounded), while Claim 2 fails because 1-layer ReLU cannot fit periodic waves',
                  detail: 'Even though z³ is continuous, any finite linear combination Σ vⱼ(wⱼx + bⱼ)³ remains a degree-≤3 polynomial and cannot match cos(x) within 10⁻⁴.',
                },
                {
                  id: 'c',
                  label: 'Claim 1 fails (z³ stays polynomial), while Claim 2 holds because 500 units give more parameters than 36 deep units',
                  detail: 'Total parameter count does not determine linear-region count: 36 units across 12 layers generate 2¹² = 4,096 pieces vs. ≤ 501 for depth-2 width-500.',
                },
                {
                  id: 'd',
                  label: 'Both claims hold provided training uses AdamW with cosine decay and enough epochs to escape saddle points',
                  detail: 'Optimizer choice cannot overcome algebraic degree caps (Claim 1) or piecewise-linear piece-count ceilings (Claim 2).',
                },
              ]}
              correctId="a"
              explanation="First, by Leshno et al. (1993), Universal Approximation holds if and only if φ is non-polynomial: any width-m combination of cubics Σ vⱼ(wⱼx + bⱼ)³ is still a cubic polynomial, so it has a hard approximation floor against cos(x). Second, Telgarsky’s 12-layer sawtooth (3×12 = 36 units) has 2¹² = 4,096 affine pieces on [0,1], whereas a 1-hidden-layer ReLU net with 500 units has at most 501 pieces."
            />
          ),
          notes: (
            <>
              <p>
                Test both claims with one quick calculation each: ask whether combining degree-3 terms can ever raise a
                polynomial&apos;s degree, and count how many linear pieces a depth-12 sawtooth creates versus a single layer
                of 500 ReLU creases.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dead-relu-swiglu-sota-and-lab',
      number: '1.2.2',
      title: 'Dead-ReLU Pathologies, SwiGLU LLM FFNs, 2024–2026 SOTA & Interactive Lab',
      depth: 'sota',
      summary:
        'Analyze Dead-ReLU trapping and He initialization, derive SwiGLU parameter-parity width scaling (8/3 d_model), review 2024–2026 theory (KANs, μP, FFN memories/MoE), apply Staff diagnostics, and run MlpDecisionBoundaryLab.',
      prerequisites: ['universal-approximation-and-depth-separation'],
      terms: [
        'Dead-ReLU Trapping',
        'He / Kaiming Initialization',
        'SwiGLU FFN Width Scaling',
        'Kolmogorov–Arnold Networks (KANs)',
        'Maximal Update Parameterization (μP)',
        'Neural Tangent Kernel (NTK)',
      ],
      slides: [
        {
          id: 'dead-relu-trapping-and-init',
          title: 'Optimization Pathologies: Dead-ReLU Trapping & Initialization Variance',
          subtitle: 'Stage 4 · Why Xavier init collapses deep ReLU variance by 0.5^L and how large steps kill neurons forever',
          tag: 'Trade-Offs · Optimization Cliffs',
          fragments: 2,
          takeaway:
            'Because ReLU zeros negative half-spaces, Xavier init (Var = 1/d_in) shrinks activation variance by (½)^L across depth, while a large gradient step pushing wᵀx + b < 0 for all data kills a ReLU neuron irreversibly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DeadReluAndSwigluSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Dead-ReLU Gradient Annihilation
                    </div>
                    <MathFormula
                      tex="\forall \mathbf{x}_i \in \mathcal{D},\ \mathbf{w}_j^T \mathbf{x}_i + b_j \le 0 \implies \frac{\partial \mathcal{L}}{\partial \mathbf{w}_j} = \mathbf{0},\ \frac{\partial \mathcal{L}}{\partial b_j} = 0"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Once a hyperplane drifts outside the data cloud (typically from an aggressive early SGD/Adam
                      step or overly negative bias init), zero samples activate unit <MathFormula tex="j" />. Without
                      weight decay or smooth negative gradients, unit <MathFormula tex="j" /> stays permanently dead!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. He / Kaiming Variance Derivation
                    </div>
                    <MathFormula
                      tex="\mathrm{Var}(z^{(l)}) = d_{\text{in}}\,\mathrm{Var}(W)\,\mathbb{E}[(h^{(l-1)})^2] = \frac{d_{\text{in}}}{2}\,\mathrm{Var}(W)\,\mathrm{Var}(z^{(l-1)})"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because symmetric <MathFormula tex="z^{(l-1)}" /> has half its energy clipped by ReLU,{' '}
                      <MathFormula tex="\mathbb{E}[\mathrm{ReLU}(z)^2] = \frac{1}{2}\mathrm{Var}(z)" />. Setting{' '}
                      <MathFormula tex="\mathrm{Var}(W) = \frac{2}{d_{\text{in}}}" /> (He et al., 2015) keeps variance{' '}
                      <MathFormula tex="1.0" /> across arbitrary depth!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Watch the red bars in Panel A drop like dominoes from left to right. Before 2015, most networks used Xavier
                initialization (<MathFormula tex="\mathrm{Var}(W) = 1/d_{\text{in}}" />), which assumed symmetric activations
                like tanh that never discard half the signal. With ReLU, every layer zeroes out roughly half of its negative
                pre-activations, cutting variance in half each step: 0.50 at layer 1, 0.25 at layer 2, down to just 0.03 by
                layer 5! By layer 20, the signal shrinks by <MathFormula tex="2^{-20} \approx 10^{-6}" />, disappearing into
                low-precision rounding noise.
              </p>
              <p>
                The green horizontal line at the top shows Kaiming He&apos;s (2015) exact fix from Box 2: doubling the weight
                variance to <MathFormula tex="2/d_{\text{in}}" /> cancels the factor of <MathFormula tex="\tfrac{1}{2}" />{' '}
                removed by ReLU, keeping variance steady at 1.0 across depth. Even then, remember Box 1—if one oversized
                gradient step pushes a neuron&apos;s hyperplane completely past the data cloud, both forward output and
                backward gradient lock at zero forever.
              </p>
            </>
          ),
          references: [
            {
              label: 'Delving Deep into Rectifiers: Surpassing Human-Level Performance on ImageNet Classification',
              authors: 'K. He, X. Zhang, S. Ren & J. Sun',
              venue: 'ICCV',
              year: 2015,
            },
          ],
        },
        {
          id: 'swiglu-llm-ffn-scaling',
          title: 'Modern LLM FFN Architecture: SwiGLU & Width Scaling (8/3 d_model)',
          subtitle: 'Stage 5 · Why frontier LLMs replaced 4d ReLU/GELU FFNs with 3-matrix SwiGLU at 8/3 d_model',
          tag: 'SOTA · LLM FFN Design',
          fragments: 2,
          takeaway:
            'SwiGLU replaces the 2-matrix 4d_model FFN with a 3-matrix bilinear gate (SiLU(x W_gate) ⊙ x W_up) W_down; matching parameter & FLOP budgets sets hidden width d_ffn = ⅔(4 d_model) = ⁸⁄₃ d_model.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Exact Parameter-Parity Width Algebra: Standard 2-Matrix FFN vs. SwiGLU"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Standard Transformer FFN (Vaswani et al., 2017 / GPT-3)',
                    tex: '\\mathrm{FFN}_{\\text{std}}(\\mathbf{x}) = \\phi(\\mathbf{x}W_1)\\,W_2, \\quad W_1 \\in \\mathbb{R}^{d \\times 4d},\\ W_2 \\in \\mathbb{R}^{4d \\times d} \\implies \\text{Params} = 2 \\cdot d \\cdot (4d) = 8 d^2',
                    note: 'Classic 4× expansion factor uses two linear matrices (biases omitted, standard in modern LLMs).',
                  },
                  {
                    label: 'SwiGLU 3-Matrix Gated FFN (Shazeer, 2020)',
                    tex: '\\mathrm{FFN}_{\\text{SwiGLU}}(\\mathbf{x}) = \\big(\\mathrm{SiLU}(\\mathbf{x}W_{\\text{gate}}) \\odot (\\mathbf{x}W_{\\text{up}})\\big) W_{\\text{down}}, \\quad \\text{Params} = 3 \\cdot d \\cdot d_{\\text{ffn}}',
                    note: 'Two parallel up-projections (W_gate and W_up) + one down-projection W_down.',
                  },
                  {
                    label: 'Solve for exact parameter & FLOP parity',
                    tex: '3 \\cdot d \\cdot d_{\\text{ffn}} = 8 d^2 \\implies d_{\\text{ffn}} = \\frac{8}{3} d \\approx 2.667\\,d',
                    note: 'PaLM, LLaMA-1/2 (7B: d=4096 → d_ffn=11008 ≈ 2.6875d), and Mistral use ~8/3 d rounded to a multiple of 256!',
                  },
                  {
                    label: 'Modern Over-Expanded FFN Variants (LLaMA-3 8B)',
                    tex: '\\text{LLaMA-3 8B: } d = 4096,\\ d_{\\text{ffn}} = 14336 = 3.5\\,d \\quad (\\text{because Grouped-Query Attention (GQA) saved KV params!})',
                    note: 'Because GQA shrinks attention projection parameters, LLaMA-3 reinvests that parameter budget into a wider 3.5× SwiGLU FFN.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="invariant" title="Why Bilinear Gating Outperforms Plain ReLU/GELU">
                    <MathFormula tex="\mathrm{SiLU}(\mathbf{x}W_{\text{gate}}) \odot (\mathbf{x}W_{\text{up}})" /> introduces
                    multiplicative second-order interactions between projections and smooth negative-region gradients,
                    empirically cutting perplexity at fixed compute/parameter budgets across PaLM and LLaMA ablations.
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="production" title="Tensor-Core Hardware Alignment (multiple_of = 256)">
                    Never set raw <MathFormula tex="\lfloor \frac{8}{3} d \rfloor" /> without rounding up to a multiple of
                    128 or 256 (e.g., <code className="mono">4096 * 8/3 = 10922 → 11008</code>): unaligned widths
                    break GPU Tensor Core tile shapes (<strong>MMA</strong> = matrix-multiply-accumulate) and slow down
                    fast matrix multiplies (<strong>GEMM</strong>).
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps alongside Panel B of the previous slide&apos;s SwiGLU diagram. A
                classic Transformer feed-forward layer (FFN) expands a token vector from width <MathFormula tex="d" /> up to{' '}
                <MathFormula tex="4d" /> and projects back down to <MathFormula tex="d" />: two big matrices totaling{' '}
                <MathFormula tex="8d^2" /> parameters. Modern LLMs like LLaMA, Qwen, and Mistral replace that with{' '}
                <strong>SwiGLU</strong>, which splits the upward step into two parallel projections—a SiLU-activated gate{' '}
                <MathFormula tex="W_{\text{gate}}" /> and a value branch <MathFormula tex="W_{\text{up}}" />—then multiplies
                them element-by-element (<MathFormula tex="\odot" />) before projecting down via{' '}
                <MathFormula tex="W_{\text{down}}" />.
              </p>
              <p>
                Because three matrices cost <MathFormula tex="3 \cdot d \cdot d_{\text{ffn}}" /> parameters, Step 3 solves{' '}
                <MathFormula tex="3 d_{\text{ffn}} = 8d" /> to get the famous <MathFormula tex="\tfrac{8}{3}d" /> rule—keeping
                total compute and parameter count identical while adding smooth multiplicative gating! Finally, round up to a
                multiple of 256 so GPU Tensor Core matrix tiles run at peak speed, and note that modern bias-free FFNs pair
                with RMSNorm to save memory bandwidth.
              </p>
            </>
          ),
          references: [
            {
              label: 'GLU Variants Improve Transformer',
              authors: 'N. Shazeer',
              venue: 'arXiv:2002.05202',
              year: 2020,
            },
            {
              label: 'LLaMA: Open and Efficient Foundation Language Models',
              authors: 'H. Touvron et al.',
              venue: 'arXiv:2302.13971',
              year: 2023,
            },
            {
              label: 'The Llama 3 Herd of Models',
              authors: 'Llama Team, AI @ Meta',
              venue: 'arXiv:2407.21783',
              year: 2024,
            },
          ],
        },
        {
          id: 'recent-2024-2026-theory-sota',
          title: '2024–2026 Frontier Theory: KANs, μP Feature Learning & Sparse Memory FFNs',
          subtitle: 'Stage 5 · Verified modern alternatives & scaling laws beyond classical MLPs',
          tag: 'SOTA · 2024–2026 Research',
          fragments: 2,
          takeaway:
            'Frontier MLP theory bridges Kolmogorov–Arnold spline edges (KANs), width-invariant feature learning (μP escaping the lazy NTK regime), and viewing Transformer FFNs as sparse key-value memory banks (MoE).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Kolmogorov–Arnold Networks (KANs, 2024–2025)
                    </div>
                    <MathFormula
                      tex="\Phi_l(\mathbf{x})_j = \sum_{i=1}^{d_{\text{in}}} \phi_{l,j,i}(x_i)"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Liu et al. (2024, ICLR 2025) move learnable nonlinearities from fixed <em>nodes</em> onto{' '}
                      <em>edges</em> via <strong>B-splines</strong> (smooth piecewise-polynomial curves). Strong on
                      low-dimensional <strong>PDE</strong> (partial differential equation) and symbolic scientific tasks,
                      but spline lookups lack GPU Tensor-Core matrix-multiply density compared to SwiGLU MLPs at LLM scale.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2. Lazy NTK vs. μP Feature Learning
                    </div>
                    <MathFormula
                      tex="\mu\text{P: } \eta_{\text{hidden}} \propto \frac{1}{\text{width}},\ \sigma_{\text{init}} \propto \frac{1}{\sqrt{\text{width}}}"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Under standard init, infinite-width MLPs freeze in the <strong>Neural Tangent Kernel (NTK)</strong>{' '}
                      <em>lazy regime</em> (weights barely move from init, acting like a fixed linear kernel; Jacot et al.,
                      2018). <strong>Maximal Update Parameterization (μP)</strong> (Yang &amp; Hu, 2021) keeps feature updates{' '}
                      <MathFormula tex="\Theta(1)" /> (constant-size as width grows) so optimal learning rate (LR) transfers
                      from 40M proxy models to 10B+ runs!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. FFNs as Key-Value Memories &amp; Fine-Grained MoE
                    </div>
                    <MathFormula
                      tex="\mathrm{FFN}(\mathbf{x}) = \sum_{e \in \text{Top-}K} g_e(\mathbf{x})\,\mathrm{SwiGLU}_e(\mathbf{x})"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Geva et al. (EMNLP 2021) showed FFN rows act as key-value pattern detectors. Frontier 2024–2025
                      models (e.g., DeepSeek-V3, 2024) split SwiGLU FFNs into many fine-grained{' '}
                      <strong>Mixture-of-Experts (MoE)</strong> modules with shared + routed experts (<strong>Top-K</strong>{' '}
                      = each token wakes only its <MathFormula tex="K" /> highest-scoring experts), scaling capacity without
                      proportional active compute (FLOPs).
                    </div>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <Callout kind="research" title="Empirical Takeaway on ReLU vs. SwiGLU Sparsity (2023–2025)">
                  Even though ReLU naturally yields ~85–95% zero activations in deep Transformer FFNs (&ldquo;lazy neuron
                  sparsity&rdquo;, Mirzadeh et al., 2023), dense pre-training still prefers SwiGLU for lower
                  cross-entropy loss per FLOP; &ldquo;ReLUfication&rdquo; is mainly applied post-hoc for edge/CPU
                  inference sparsity.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                These three cards map out where classic MLP theory meets modern research. Card 1 asks whether we even need
                fixed node activations: Kolmogorov–Arnold Networks (KANs) place small learnable B-spline curves on every
                edge, shining on compact physics and symbolic equations where interpretability matters, even though dense
                SwiGLU matrix multiplies still dominate GPU throughput for large language models.
              </p>
              <p>
                Card 2 explains a subtle scaling breakthrough: in standard PyTorch parameterization, widening a network
                pushes it into the &ldquo;lazy&rdquo; Neural Tangent Kernel (NTK) regime where weights barely budge from
                random initialization. Scaling the hidden learning rate down as <MathFormula tex="1/\text{width}" /> under{' '}
                <MathFormula tex="\mu\text{P}" /> keeps hidden feature updates <MathFormula tex="\Theta(1)" />, letting you
                tune hyperparameters cheaply on a tiny model and reuse them verbatim at billion-parameter scale. Finally,
                Card 3 reframes Transformer FFNs as huge key-value lookup memories—and Mixture-of-Experts (MoE) activates only
                the top-<MathFormula tex="K" /> SwiGLU experts per token to grow knowledge without matching compute cost.
              </p>
            </>
          ),
          references: [
            {
              label: 'KAN: Kolmogorov–Arnold Networks',
              authors: 'Z. Liu, Y. Wang, S. Vaidya, F. Ruehle, J. Halverson, M. Soljačić, T. Y. Hou & M. Tegmark',
              venue: 'ICLR (arXiv:2404.19756)',
              year: 2025,
            },
            {
              label: 'Tensor Programs IV: Feature Learning in Infinite-Width Neural Networks (μP)',
              authors: 'G. Yang & E. J. Hu',
              venue: 'ICML',
              year: 2021,
            },
            {
              label: 'Transformer Feed-Forward Layers Are Key-Value Memories',
              authors: 'M. Geva, R. Schuster, J. Berant & O. Levy',
              venue: 'EMNLP',
              year: 2021,
            },
            {
              label: 'DeepSeek-V3 Technical Report',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2412.19437',
              year: 2024,
            },
          ],
        },
        {
          id: 'production-mlp-ffn-diagnostics',
          title: 'Staff / Principal Production Engineering: MLP Diagnostics & Architecture Selection',
          subtitle: 'Stage 6 · Dead-neuron telemetry, variance forensics, and choosing MLPs vs. SwiGLU vs. GBDTs',
          tag: 'Production · Staff Engineering',
          fragments: 2,
          takeaway:
            'Instrument per-layer activation sparsity and Jacobian norms before scaling training runs; pick SwiGLU for dense sequence/LLM FFNs, standard MLPs with LayerNorm/SiLU for continuous embeddings, and GBDTs for small raw tabular tables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Training Forensics &amp; Telemetry Checklist
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>Dead-Neuron Fraction:</strong> Track fraction of neurons with{' '}
                        <MathFormula tex="h_j = 0" /> across an entire validation batch. For ReLU,{' '}
                        <MathFormula tex="> 30\%" /> dead early in training signals excessive LR or missing He init.
                      </li>
                      <li>
                        <strong>Activation RMS Drift:</strong> Log <MathFormula tex="\text{RMS}(h^{(l)})" /> per layer;
                        exponential decay or blow-up across depth indicates missing normalization (RMSNorm/LayerNorm) or
                        unscaled residual branches (<MathFormula tex="1/\sqrt{2L}" />).
                      </li>
                      <li>
                        <strong>SwiGLU Gate Saturation:</strong> Monitor <MathFormula tex="\sigma(x W_{\text{gate}})" />{' '}
                        variance; spiky logit outliers cause BF16 overflow in <MathFormula tex="W_{\text{up}} \odot W_{\text{gate}}" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Production Architecture Selection Matrix
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>Frontier LLM / Multimodal FFNs:</strong> Pre-RMSNorm + <strong>SwiGLU</strong> at{' '}
                        <MathFormula tex="d_{\text{ffn}} \approx \frac{8}{3}d_{\text{model}}" /> (or fine-grained MoE),
                        aligned to <code className="mono">multiple_of=256</code>.
                      </li>
                      <li>
                        <strong>Low-D Scientific / PDE Surrogates:</strong> Smooth <MathFormula tex="C^\infty" />{' '}
                        activations (<strong>SiLU / GELU / tanh</strong>) or <strong>KANs</strong> (ReLU has zero
                        second derivative <MathFormula tex="\text{ReLU}'' = 0" />, breaking Physics-Informed Neural Net
                        Laplacians!).
                      </li>
                      <li>
                        <strong>Heterogeneous Tabular (&lt;100k rows):</strong> Gradient-Boosted Decision Trees
                        (XGBoost / LightGBM) beat vanilla MLPs via axis-aligned splits unless paired with categorical
                        embeddings + Periodic/Fourier encodings.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Classic PINN / Control Bug: Using ReLU Inside Second-Order Losses">
                If your loss differentiates the network twice with respect to inputs (e.g.,{' '}
                <MathFormula tex="\nabla_{\mathbf{x}}^2 f(\mathbf{x})" /> in Physics-Informed Neural Networks or score
                matching), ReLU yields <MathFormula tex="0" /> second derivatives almost everywhere! Use{' '}
                <MathFormula tex="\mathrm{SiLU}" />, <MathFormula tex="\mathrm{GELU}" />, or <MathFormula tex="\tanh" />.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Before scaling up a training run, treat the two panels above as your pre-flight checklist. On the left
                (telemetry), three simple per-layer metrics catch almost every MLP failure early: the fraction of dead ReLU
                neurons stuck at zero across a validation batch (over 30% early on usually means the learning rate is too
                high or He init is missing), activation RMS drift across layers (telling you if normalization or residual
                scaling is missing), and SwiGLU gate spikes that risk BF16 overflow.
              </p>
              <p>
                On the right (architecture choice), match the building block to the problem geometry. Use SwiGLU FFNs for
                sequences and LLMs, tree ensembles (GBDTs) for small raw tabular tables, and smooth activations like SiLU or
                GELU whenever your loss differentiates twice with respect to inputs. As the pitfall box warns, ReLU&apos;s
                flat linear patches make its second-derivative matrix (the <strong>Hessian</strong>) identically zero almost
                everywhere—silently breaking Physics-Informed Neural Network (PINN) curvature terms!
              </p>
            </>
          ),
        },
        {
          id: 'mlp-decision-boundary-interactive-lab',
          title: 'Interactive Lab: Decision Boundaries, Polytopes, Dead ReLUs & Sawtooth Depth',
          subtitle: 'Predict–Observe–Explain (POE) + live activation, bias, and depth sliders',
          tag: 'Interactive Lab · Section 1.2.2',
          fragments: 0,
          takeaway:
            'Explore live how 2 hidden ReLUs fold XOR, how ReLU polytopes contrast with smooth GELU/SiLU, how negative biases trap ReLU gradients at 0, and how depth L multiplies sawtooth segments as 2^L.',
          visual: <MlpDecisionBoundaryLab />,
          notes: (
            <>
              <p>
                Walk through all four presets and experiment with the live parameter strip:
              </p>
              <ol>
                <li>
                  <strong>XOR Linear Collapse vs. MLP:</strong> Toggle between 1-layer linear (stuck at 75%) and 2-layer
                  ReLU MLP (100% separation in <MathFormula tex="(h_1, h_2)" /> space).
                </li>
                <li>
                  <strong>ReLU Polytopes vs. GELU/SiLU:</strong> Switch activations to see sharp polygonal facets turn
                  into rounded <MathFormula tex="C^\infty" /> contours while inspecting the Zaslavsky 7-region bound.
                </li>
                <li>
                  <strong>Dead-ReLU Trapping:</strong> Drag bias <MathFormula tex="b_2" /> down to{' '}
                  <MathFormula tex="-2.6" /> with ReLU to watch active samples hit <MathFormula tex="0/4" /> and gradient
                  scale collapse to <MathFormula tex="0.000" />, then switch to SiLU/GELU to restore gradient flow.
                </li>
                <li>
                  <strong>Telgarsky Depth Separation:</strong> Step depth <MathFormula tex="L = 1 \dots 4" /> to observe{' '}
                  <MathFormula tex="2^L" /> affine pieces created by just <MathFormula tex="3L" /> hidden units.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-swiglu-dead-relu-production',
          title: 'Diagnostic Check: SwiGLU Width Scaling & Dead-ReLU Forensics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'Matching an 8d² two-matrix FFN budget with a 3-matrix SwiGLU FFN requires d_ffn = (8/3) d_model (aligned to Tensor Core tiles), while ReLU units with z ≤ 0 across all data stall irreversibly.',
          visual: (
            <CheckQuestion
              scenario="An LLM team migrates a d_model = 3072 Transformer layer from a standard 2-matrix GELU FFN (d_ffn = 4 · d_model = 12288, bias=False) to a 3-matrix SwiGLU FFN (W_gate, W_up, W_down, bias=False) while keeping total FFN parameter count nearly identical and Tensor-Core aligned (multiple of 256)."
              prompt="Which SwiGLU intermediate width d_ffn matches the 2-matrix parameter budget, and what happens if they instead ran a deep ReLU FFN with Xavier init (1/d_in) and no normalization?"
              options={[
                {
                  id: 'a',
                  label: 'd_ffn = 12288 (4 · d_model); Xavier init doubles ReLU variance per layer and avoids dead-neuron drift',
                  detail: 'Keeping d_ffn = 4d with 3 matrices increases FFN parameters by 1.5× (12d² vs 8d²), and Xavier halves ReLU variance rather than doubling it.',
                },
                {
                  id: 'b',
                  label: 'd_ffn = 6144 (2 · d_model); Xavier init preserves unit variance across depth and prevents dead ReLUs',
                  detail: 'd_ffn = 2d only gives 6d² parameters (25% smaller than 8d²), and Xavier init decays ReLU variance by 0.5 per layer.',
                },
                {
                  id: 'c',
                  label: 'd_ffn = 4096 (4/3 · d_model); ReLU neurons recover from dead states via second-order Hessian curvature',
                  detail: '4/3 d gives only 4d² parameters (half budget), and dead ReLU neurons have 0 first- and second-order gradients.',
                },
                {
                  id: 'd',
                  label: 'd_ffn = 8192 (⁸⁄₃ · d_model, 256-aligned); Xavier init shrinks ReLU variance by 0.5^L toward dead collapse',
                  detail: 'Correct: (⁸⁄₃) × 3072 = 8192 gives exact 8d² parity (3 × 3072 × 8192 = 8 × 3072², and 8192 = 32 × 256!), whereas Xavier 1/d_in decays ReLU variance by (½)^L across depth.',
                },
              ]}
              correctId="d"
              explanation="A 2-matrix 4d FFN has 2 · d · (4d) = 8d² parameters. A 3-matrix SwiGLU FFN has 3 · d · d_ffn parameters, so exact parity gives d_ffn = (8/3)d. For d = 3072, (8/3) × 3072 = 8192, which is already an exact multiple of 256 (32 × 256). Meanwhile, using Xavier init (Var = 1/d_in) on ReLU without He scaling (2/d_in) causes forward activation variance to shrink by 0.5 per layer, starving deep layers and risking dead-ReLU trapping."
            />
          ),
          notes: (
            <>
              <p>
                Set up the two checks side by side: match <MathFormula tex="3 \cdot d \cdot d_{\text{ffn}}" /> against the
                old two-matrix <MathFormula tex="8d^2" /> budget (rounding to a multiple of 256 if needed), then recall what
                missing He&apos;s factor of 2 does to ReLU variance layer by layer.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
