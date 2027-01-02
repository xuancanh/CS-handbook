import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function VariationalPathsSvg() {
  return (
    <svg
      viewBox="0 0 760 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of the stationary optimal curve y*(x) and a nearby perturbed curve y*(x) + epsilon eta(x) sharing fixed endpoints A and B"
    >
      {/* Background grid card */}
      <rect x="20" y="14" width="720" height="236" rx="12" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />

      {/* Axes */}
      <line x1="80" y1="205" x2="660" y2="205" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="80" y1="205" x2="80" y2="42" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="670" y="209" fontSize="12" fontWeight="600" fill="var(--text-secondary)">x</text>
      <text x="72" y="34" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-secondary)">y</text>

      {/* Fixed x=a, x=b dashed guides */}
      <line x1="145" y1="168" x2="145" y2="205" stroke="var(--text-faint)" strokeDasharray="4 4" strokeWidth="1.2" />
      <line x1="590" y1="78" x2="590" y2="205" stroke="var(--text-faint)" strokeDasharray="4 4" strokeWidth="1.2" />
      <text x="145" y="222" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">a</text>
      <text x="590" y="222" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">b</text>

      {/* Distractor high curve */}
      <path
        d="M 145 168 C 250 220, 460 190, 590 78"
        fill="none"
        stroke="var(--text-faint)"
        strokeWidth="1.6"
        strokeDasharray="6 5"
      />
      <text x="415" y="185" textAnchor="middle" fontSize="10.5" fill="var(--text-faint)">
        Arbitrary competitor path
      </text>

      {/* Optimal stationary path y*(x) */}
      <path
        d="M 145 168 L 590 78"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="3"
      />
      <text x="360" y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Stationary path y*(x)  [δJ = 0]
      </text>

      {/* Perturbed path y*(x) + εη(x) */}
      <path
        d="M 145 168 C 250 62, 420 52, 590 78"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.4"
      />
      <text x="330" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Perturbed curve y(x) = y*(x) + ε·η(x)
      </text>

      {/* Vertical perturbation arrow εη(x) */}
      <line x1="305" y1="135" x2="305" y2="82" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 2" />
      <polygon points="305,76 300,86 310,86" fill="var(--accent)" />
      <rect x="314" y="92" width="96" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
      <text x="362" y="108" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ε·η(x) bump
      </text>

      {/* Endpoints A and B */}
      <circle cx="145" cy="168" r="6" fill="var(--bg)" stroke="var(--ok)" strokeWidth="2.5" />
      <rect x="92" y="132" width="84" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="134" y="149" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
        A: η(a) = 0
      </text>

      <circle cx="590" cy="78" r="6" fill="var(--bg)" stroke="var(--ok)" strokeWidth="2.5" />
      <rect x="604" y="64" width="110" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="659" y="81" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
        B: η(b) = 0
      </text>

      {/* Bottom caption */}
      <text x="380" y="241" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        Ordinary calculus varies a number x ∈ ℝ. Calculus of variations varies an entire function y(x) with pinned endpoints.
      </text>
    </svg>
  );
}

function IntegrationByPartsTrickSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Visual pipeline showing how integration by parts moves the derivative off the perturbation eta prime and kills the boundary term because eta vanishes at a and b"
    >
      <rect x="14" y="14" width="732" height="192" rx="12" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.2" />

      {/* Box 1 */}
      <rect x="36" y="46" width="196" height="104" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="134" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">1. Differentiate J[y + εη]</text>
      <text x="134" y="96" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        ∫ [ (∂L/∂y)·η + (∂L/∂y′)·η′ ] dx
      </text>
      <text x="134" y="122" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Problem: η and η′ are coupled!
      </text>
      <text x="134" y="136" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        We want pure η(x) factored out.
      </text>

      {/* Arrow 1 -> 2 */}
      <line x1="234" y1="98" x2="274" y2="98" stroke="var(--border-strong)" strokeWidth="2" />
      <polygon points="280,98 270,93 270,103" fill="var(--border-strong)" />
      <text x="256" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">IBP</text>

      {/* Box 2 */}
      <rect x="282" y="46" width="204" height="104" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="384" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">2. Integration by Parts</text>
      <text x="384" y="96" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        [ (∂L/∂y′)·η ]ₐᵇ  →  0
      </text>
      <text x="384" y="120" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        − ∫ d/dx(∂L/∂y′) · η(x) dx
      </text>
      <text x="384" y="138" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Pinned ends kill boundary term!
      </text>

      {/* Arrow 2 -> 3 */}
      <line x1="488" y1="98" x2="528" y2="98" stroke="var(--border-strong)" strokeWidth="2" />
      <polygon points="534,98 524,93 524,103" fill="var(--border-strong)" />
      <text x="510" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">∀η</text>

      {/* Box 3 */}
      <rect x="536" y="46" width="188" height="104" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="630" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">3. Euler–Lagrange PDE/ODE</text>
      <text x="630" y="98" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ∂L/∂y − d/dx(∂L/∂y′) = 0
      </text>
      <text x="630" y="122" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Holds for every x ∈ (a, b)
      </text>
      <text x="630" y="136" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        by Fundamental Lemma!
      </text>

      {/* Footer note */}
      <text x="380" y="182" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        One integration by parts converts an infinite-dimensional test over all curves η(x) into a single local differential equation.
      </text>
    </svg>
  );
}

function FiniteVsFunctionalSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison between a finite-dimensional vector gradient and an infinite-dimensional functional derivative"
    >
      {/* Left panel: Finite vector */}
      <rect x="18" y="14" width="346" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="191" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Finite Vector x ∈ ℝⁿ
      </text>
      {[
        { h: 52, x: 75, lbl: 'x₁' },
        { h: 88, x: 130, lbl: 'x₂' },
        { h: 68, x: 185, lbl: 'x₃' },
        { h: 102, x: 240, lbl: 'x₄' },
        { h: 42, x: 295, lbl: 'x₅' },
      ].map((b) => (
        <g key={b.lbl}>
          <rect x={b.x - 16} y={158 - b.h} width="32" height={b.h} rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
          <text x={b.x} y={175} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {b.lbl}
          </text>
        </g>
      ))}
      <line x1="48" y1="158" x2="334" y2="158" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="191" y="196" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        df = Σ (∂f / ∂xᵢ) · δxᵢ  =  ⟨∇f, δx⟩
      </text>

      {/* Right panel: Continuous function */}
      <rect x="396" y="14" width="346" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="569" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        Continuous Density ρ(x)
      </text>
      <path
        d="M 432 158 C 470 154, 495 72, 540 82 C 585 92, 610 120, 645 96 C 675 76, 692 150, 712 158 Z"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="2.2"
      />
      {/* Small bump δρ */}
      <path
        d="M 552 93 C 562 66, 576 66, 586 101"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2"
        strokeDasharray="4 2"
      />
      <text x="569" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">bump δρ(x)</text>
      <line x1="426" y1="158" x2="716" y2="158" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="569" y="175" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        continuous index x ∈ ℝ
      </text>
      <text x="569" y="196" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        δF = ∫ (δF / δρ)(x) · δρ(x) dx
      </text>
    </svg>
  );
}

function L2VsWassersteinSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of L2 functional gradient flow teleporting probability mass vertically versus Wasserstein-2 optimal transport moving mass horizontally"
    >
      {/* Left: L2 */}
      <rect x="18" y="14" width="346" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="191" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        L² Flow: Vertical Birth &amp; Death
      </text>
      <line x1="42" y1="168" x2="340" y2="168" stroke="var(--border-strong)" strokeWidth="1.3" />
      {/* Source bell ρ */}
      <path d="M 60 168 Q 108 62, 156 168" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="108" y="185" textAnchor="middle" fontSize="10.5" fill="var(--warn)">ρ (shrinks)</text>
      {/* Down arrow */}
      <line x1="108" y1="88" x2="108" y2="128" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="108,134 103,124 113,124" fill="var(--danger)" />
      {/* Target bell p */}
      <path d="M 224 168 Q 272 62, 320 168" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="272" y="185" textAnchor="middle" fontSize="10.5" fill="var(--ok)">p (grows)</text>
      {/* Up arrow */}
      <line x1="272" y1="134" x2="272" y2="94" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="272,88 267,98 277,98" fill="var(--ok)" />
      <text x="191" y="201" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Blind to distance! Can violate ρ ≥ 0 or ∫ρ = 1.
      </text>

      {/* Right: Wasserstein-2 */}
      <rect x="396" y="14" width="346" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="569" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        Wasserstein-2 Flow: Slide Mass Smoothly
      </text>
      <line x1="420" y1="168" x2="718" y2="168" stroke="var(--border-strong)" strokeWidth="1.3" />
      {/* Source bell ρ */}
      <path d="M 438 168 Q 486 62, 534 168" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="486" y="185" textAnchor="middle" fontSize="10.5" fill="var(--accent)">ρ₀</text>
      {/* Intermediate bell */}
      <path d="M 520 168 Q 568 62, 616 168" fill="none" stroke="var(--teal)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="568" y="185" textAnchor="middle" fontSize="10.5" fill="var(--teal)">ρₜ</text>
      {/* Target bell p */}
      <path d="M 602 168 Q 650 62, 698 168" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="650" y="185" textAnchor="middle" fontSize="10.5" fill="var(--ok)">p</text>
      {/* Horizontal transport arrow */}
      <line x1="504" y1="92" x2="626" y2="92" stroke="var(--teal)" strokeWidth="2.4" />
      <polygon points="632,92 622,87 622,97" fill="var(--teal)" />
      <text x="568" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">velocity v = −∇(δF/δρ)</text>
      <text x="569" y="201" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Conserves ρ ≥ 0 and ∫ρ = 1 automatically!
      </text>
    </svg>
  );
}

const klFunctionalCode = `import math

def kl_functional(rho, p, dx):
    # D_KL(rho || p) = integral rho(x) * log(rho(x) / p(x)) dx
    total = 0.0
    for r_i, p_i in zip(rho, p):
        if r_i > 0:
            total += r_i * math.log(r_i / p_i) * dx
    return total

def analytical_first_variation(rho, p):
    # delta D_KL / delta rho = log(rho / p) + 1
    return [math.log(r_i / p_i) + 1.0 for r_i, p_i in zip(rho, p)]

def directional_fd_check(rho, p, eta, dx, eps=1e-6):
    # (J[rho + eps*eta] - J[rho - eps*eta]) / (2 * eps)
    plus = [r + eps * e for r, e in zip(rho, eta)]
    minus = [r - eps * e for r, e in zip(rho, eta)]
    return (kl_functional(plus, p, dx) - kl_functional(minus, p, dx)) / (2 * eps)

dx = 0.05
xs = [-2.0 + i * dx for i in range(81)]
rho = [math.exp(-0.5 * (x - 0.3)**2) for x in xs]
p = [math.exp(-0.5 * x**2) for x in xs]
# Smooth bump perturbation eta(x) vanishing near edges
eta = [math.exp(-x**2) * math.sin(x) for x in xs]

fd = directional_fd_check(rho, p, eta, dx)
var = analytical_first_variation(rho, p)
exact = sum(v * e * dx for v, e in zip(var, eta))
print(f"FD={fd:.8f} | exact={exact:.8f} | diff={abs(fd - exact):.2e}")`;

export const variationalCalculusAndFlowsTopic: Topic = {
  id: 'calc-08-variational-calculus-flows',
  number: '8.1',
  title: 'Calculus of Variations, Euler–Lagrange & Functional Derivatives',
  summary:
    'Optimize entire functions instead of finite vectors using the first variation, Euler–Lagrange equation, Noether symmetry intuition, functional derivatives of KL divergence, and L² vs. Wasserstein-2 gradient flows.',
  status: 'ready',
  sections: [
    {
      id: 'calc-08-s1-euler-lagrange',
      number: '8.1.1',
      title: 'Functionals, Stationary Action & the Euler–Lagrange Equation',
      depth: 'concept',
      summary:
        'Lift calculus from finding the best number x* to finding the best curve y*(x) via integration by parts and stationary action.',
      terms: [
        'Functional J[y]',
        'Lagrangian L(x, y, y′)',
        'Test perturbation η(x)',
        'First variation δJ',
        'Euler–Lagrange equation',
        'Beltrami identity',
      ],
      slides: [
        {
          id: 'calc-08-s1-1-primer',
          title: 'Optimizing Entire Curves Instead of Numbers (Primer)',
          subtitle: 'From f(x) = number to J[y] = number: what changes when your unknown is a function.',
          tag: 'Vocabulary',
          fragments: 2,
          takeaway: 'A functional takes a whole curve y(x) as input and returns a single scalar score J[y] (length, time, energy, or loss).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <VariationalPathsSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.82rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Functional &amp; Lagrangian</div>
                    <div>
                      <MathFormula tex="J[y] = \int_a^b L\bigl(x,\, y(x),\, y'(x)\bigr)\,dx" display />
                    </div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      <strong>L</strong> scores each tiny slice of the path by position <em>x</em>, height <em>y</em>, and slope <em>y′</em>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Admissible Perturbation</div>
                    <div>
                      <MathFormula tex="y_\varepsilon(x) = y^*(x) + \varepsilon\,\eta(x), \quad \eta(a)=\eta(b)=0" display />
                    </div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      A small smooth bump <strong>η(x)</strong> scaled by <strong>ε</strong>. Zero at both ends keeps the endpoints pinned!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Stationary Condition (First Variation = 0)">
                  Just like setting <MathFormula tex="f'(x^*) = 0" /> for an ordinary function, a curve <MathFormula tex="y^*" /> is{' '}
                  <strong>stationary</strong> when the 1D function <MathFormula tex="\phi(\varepsilon) = J[y^* + \varepsilon \eta]" /> satisfies{' '}
                  <MathFormula tex="\phi'(0) = 0" /> for <em>every</em> smooth bump <MathFormula tex="\eta" />. We write this as{' '}
                  <MathFormula tex="\delta J[y^*; \eta] = 0" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Up through Chapter 7, your unknown was always a number <MathFormula tex="x \in \mathbb{R}" /> or a finite vector{' '}
                <MathFormula tex="\mathbf{x} \in \mathbb{R}^n" />. In physics, robotics, optimal control, and generative modeling, the
                unknown is often an <strong>entire function</strong> — a trajectory, a cable shape, a velocity field, or a probability
                density.
              </p>
              <p>
                How do you differentiate with respect to a curve? Leonhard Euler and Joseph-Louis Lagrange realized a brilliant trick:
                freeze one candidate curve <MathFormula tex="y^*(x)" />, add a tiny bump <MathFormula tex="\varepsilon \eta(x)" />, and
                treat the bump amplitude <MathFormula tex="\varepsilon \in \mathbb{R}" /> as an ordinary 1-variable calculus input!
              </p>
            </>
          ),
        },
        {
          id: 'calc-08-s1-2-ibp',
          title: 'The Integration-by-Parts Trick Behind Euler–Lagrange',
          subtitle: 'Moving one derivative off η′(x) turns an infinite curve search into a single local differential equation.',
          tag: 'Mechanism',
          fragments: 1,
          takeaway: 'Because η(a) = η(b) = 0 kills the boundary term, the Fundamental Lemma forces ∂L/∂y − d/dx(∂L/∂y′) = 0 pointwise.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <IntegrationByPartsTrickSvg />
              <Fragment index={1}>
                <MathFormula
                  tex="\frac{\partial L}{\partial y} - \frac{d}{dx}\!\left(\frac{\partial L}{\partial y'}\right) = 0 \qquad \forall\, x \in (a, b)"
                  display
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three boxes left to right:
              </p>
              <ol>
                <li>
                  <strong>Differentiate inside the integral:</strong> By the multivariable chain rule (Chapter 5), differentiating{' '}
                  <MathFormula tex="L(x, y + \varepsilon\eta, y' + \varepsilon\eta')" /> at <MathFormula tex="\varepsilon = 0" /> gives{' '}
                  <MathFormula tex="\frac{\partial L}{\partial y}\eta + \frac{\partial L}{\partial y'}\eta'" />.
                </li>
                <li>
                  <strong>Integration by parts (Chapter 3):</strong> We cannot factor out <MathFormula tex="\eta" /> while{' '}
                  <MathFormula tex="\eta'" /> is trapped inside. Integrating <MathFormula tex="\int_a^b \frac{\partial L}{\partial y'}\eta'\,dx" />{' '}
                  by parts moves the derivative onto <MathFormula tex="\frac{\partial L}{\partial y'}" /> with a minus sign, leaving a
                  boundary term <MathFormula tex="[\frac{\partial L}{\partial y'}\eta]_a^b" /> that vanishes identically because{' '}
                  <MathFormula tex="\eta(a) = \eta(b) = 0" />.
                </li>
                <li>
                  <strong>Fundamental Lemma:</strong> If a continuous function <MathFormula tex="g(x)" /> satisfies{' '}
                  <MathFormula tex="\int_a^b g(x)\eta(x)\,dx = 0" /> for every smooth bump <MathFormula tex="\eta" />, then{' '}
                  <MathFormula tex="g(x) = 0" /> everywhere — otherwise you could pick a bump localized where <MathFormula tex="g(x) > 0" />{' '}
                  and get a strictly positive integral!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'calc-08-s1-3-worked',
          title: 'Worked Example: Shortest Path & Newton’s Second Law',
          subtitle: 'Compute two iconic Euler–Lagrange equations step by step by hand.',
          tag: 'Worked Example',
          takeaway: 'One master equation recovers both straight-line Euclidean geometry and classical mechanics F = ma.',
          visual: (
            <Derivation
              title="Two Hand-Worked Euler–Lagrange Solutions"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Example A: Arc-length Lagrangian in ℝ²',
                  tex: 'J[y] = \\int_a^b \\sqrt{1 + (y\')^2}\\,dx \\implies L = \\sqrt{1 + (y\')^2}',
                  note: 'Here L depends only on the slope y′ (not on y or x). Goal: prove the shortest curve between A and B is a straight line.',
                },
                {
                  label: 'Compute the two partial derivatives of L',
                  tex: '\\frac{\\partial L}{\\partial y} = 0, \\qquad \\frac{\\partial L}{\\partial y\'} = \\frac{y\'}{\\sqrt{1 + (y\')^2}}',
                  note: 'Plug into ∂L/∂y − d/dx(∂L/∂y′) = 0 to get d/dx( y′ / √(1 + y′²) ) = 0.',
                },
                {
                  label: 'Solve for y(x)',
                  tex: '\\frac{y\'}{\\sqrt{1+(y\')^2}} = C \\implies y\' = m \\text{ (const)} \\implies y(x) = mx + b',
                  note: 'The function g(s) = s/√(1+s²) is strictly increasing, so constant g(y′) forces constant slope m. Done!',
                },
                {
                  label: 'Example B: Spring-mass action L = T − V',
                  tex: 'L(q, \\dot{q}) = \\tfrac{1}{2}m\\dot{q}^2 - \\tfrac{1}{2}kq^2',
                  note: 'Kinetic energy T minus potential energy V, integrated over time t from t₀ to t₁.',
                },
                {
                  label: 'Apply Euler–Lagrange in time t',
                  tex: '\\frac{\\partial L}{\\partial q} = -kq, \\quad \\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot{q}} = m\\ddot{q} \\implies m\\ddot{q} = -kq',
                  note: 'Hooke’s law F = −kq pops straight out of stationary action — connecting directly to Chapter 7’s harmonic oscillator!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the Euler–Lagrange equation separates algebra from geometry: once you write down the scalar score{' '}
                <MathFormula tex="L" />, you never have to draw force vectors or guess coordinate projections.
              </p>
              <p>
                <strong>Double-check the shortcut:</strong> Whenever <MathFormula tex="L" /> does not depend explicitly on{' '}
                <MathFormula tex="y" /> (called a <em>cyclic coordinate</em>), <MathFormula tex="\frac{\partial L}{\partial y} = 0" />,
                so <MathFormula tex="\frac{\partial L}{\partial y'}" /> is immediately a conserved constant! In mechanics, that is
                literally conservation of momentum.
              </p>
            </>
          ),
        },
        {
          id: 'calc-08-s1-4-beltrami-check',
          title: 'Beltrami Identity, Noether Intuition & Retrieval Check',
          subtitle: 'Classical variational landmarks and spotting the stationary-vs-minimum trap.',
          tag: 'Check',
          fragments: 1,
          takeaway: 'Symmetries of L produce conserved invariants (Noether), and δJ = 0 finds stationary paths (not always global minima).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.82rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Beltrami Identity (No Explicit x)</div>
                  <MathFormula tex="L - y'\,\frac{\partial L}{\partial y'} = C" display />
                  <div style={{ color: 'var(--text-secondary)' }}>
                    Solves the <strong>Brachistochrone</strong> (fastest frictionless slide = cycloid) and hanging <strong>catenary</strong>{' '}
                    (cosh curve) in a few lines!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Noether’s Theorem (1918)</div>
                  <div style={{ color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Every continuous symmetry of <MathFormula tex="L" /> yields a conserved quantity:
                    <br />• Time-shift symmetry → <strong>Energy</strong>
                    <br />• Space-shift symmetry → <strong>Momentum</strong>
                    <br />• Rotation symmetry → <strong>Angular momentum</strong>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="Why does the Euler–Lagrange equation alone NOT guarantee that y*(x) is a global minimum of J[y]?"
                  options={[
                    { id: 'a', label: 'Integration by parts only holds for linear Lagrangians L.' },
                    { id: 'b', label: 'δJ = 0 is a first-order stationary condition — y* could be a maximum, saddle point, or only a local minimum.' },
                    { id: 'c', label: 'The boundary condition η(a) = η(b) = 0 forces J[y*] = 0.' },
                    { id: 'd', label: 'Euler–Lagrange ignores the slope term y′(x) in L(x, y, y′).' },
                  ]}
                  correctId="b"
                  explanation="Just like f′(x*) = 0 in 1D calculus, δJ = 0 catches minima, maxima, and saddles alike (e.g., light rays can take a local extremum of travel time, or the long arc around a sphere is a geodesic saddle). Second-variation / Legendre-Jacobi checks are needed to confirm minimality."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A subtle naming fix worth keeping in mind: physicists often say &ldquo;Principle of <em>Least</em> Action,&rdquo; but
                the mathematically exact name is the <strong>Principle of Stationary Action</strong>. Just like setting a gradient to zero
                can land on a saddle point, <MathFormula tex="\delta J = 0" /> is necessary for a smooth interior extremum but not
                sufficient for a global minimum.
              </p>
              <p>
                In robotics and trajectory optimization, the Euler–Lagrange framework also gives the continuous-time equations of motion
                for multi-joint arms directly from kinetic and potential energy — no tangled free-body diagrams needed.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'calc-08-s2-functional-wasserstein',
      number: '8.1.2',
      title: 'Functional Derivatives & KL / Wasserstein Gradient Flows',
      depth: 'internals',
      summary:
        'Extend the gradient vector ∇f to probability densities ρ(x) via the functional derivative δF/δρ, then contrast L² vertical flows with optimal-transport Wasserstein-2 flows.',
      terms: [
        'Functional derivative δF/δρ',
        'First variation of KL divergence',
        'Lagrange multiplier for ∫ρ = 1',
        'L² gradient flow',
        'Wasserstein-2 (W₂) gradient flow',
        'Fokker–Planck / continuity equation',
      ],
      slides: [
        {
          id: 'calc-08-s2-1-primer',
          title: 'From Vector Gradients ∇f to Functional Derivatives δF/δρ',
          subtitle: 'Replacing discrete index i with continuous coordinate x turns sums into integrals.',
          tag: 'Vocabulary',
          fragments: 1,
          takeaway: 'The functional derivative (δF/δρ)(x) tells you how fast the score F[ρ] rises when you place a tiny unit bump of mass at point x.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FiniteVsFunctionalSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Universal Test Definition (Gâteaux / Fréchet in Function Space)">
                  <MathFormula
                    tex="\left.\frac{d}{d\varepsilon} F[\rho + \varepsilon\,\eta]\right|_{\varepsilon=0} = \int \frac{\delta F}{\delta \rho}(x)\,\eta(x)\,dx"
                    display
                  />
                  Always check <strong>which inner product</strong> you chose! The formula above defines{' '}
                  <MathFormula tex="\frac{\delta F}{\delta \rho}" /> using the standard <MathFormula tex="L^2" /> inner product{' '}
                  <MathFormula tex="\langle u, v \rangle_{L^2} = \int u(x)v(x)\,dx" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                If you think of a function <MathFormula tex="\rho(x)" /> as an infinitely long vector indexed by every real number{' '}
                <MathFormula tex="x" />, the functional derivative <MathFormula tex="\frac{\delta F}{\delta \rho}(x)" /> is simply
                the &ldquo;<em>x</em>-th entry of the gradient.&rdquo;
              </p>
              <p>
                When you only have a finite grid of points spaced by <MathFormula tex="\Delta x" />, the integral becomes a Riemann
                sum <MathFormula tex="\sum_i \frac{\delta F}{\delta \rho}(x_i)\,\eta(x_i)\,\Delta x" />. Notice the extra{' '}
                <MathFormula tex="\Delta x" /> factor — that is the difference between a plain partial derivative{' '}
                <MathFormula tex="\partial F / \partial \rho_i" /> and the grid-independent functional derivative{' '}
                <MathFormula tex="\delta F / \delta \rho(x_i) = (\partial F / \partial \rho_i) / \Delta x" />!
              </p>
            </>
          ),
        },
        {
          id: 'calc-08-s2-2-kl-worked',
          title: 'Worked Example: First Variation of KL Divergence',
          subtitle: 'Differentiate D_KL(ρ ∥ p) with respect to the density ρ(x) step by step by hand.',
          tag: 'Worked Example',
          takeaway: 'For KL divergence, δD_KL/δρ = log(ρ/p) + 1 — and enforcing ∫ρ = 1 shifts it by a constant Lagrange multiplier λ.',
          visual: (
            <Derivation
              title="Computing δD_KL(ρ ∥ p) / δρ(x) by Hand"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Write KL divergence as a functional of ρ',
                  tex: 'F[\\rho] = D_{\\mathrm{KL}}(\\rho \\parallel p) = \\int \\rho(x)\\,\\log\\frac{\\rho(x)}{p(x)}\\,dx',
                  note: 'Here p(x) > 0 is a fixed target density and ρ(x) > 0 is the candidate density we are nudging.',
                },
                {
                  label: 'Perturb ρ → ρ + εη and differentiate at ε = 0',
                  tex: '\\left.\\frac{d}{d\\varepsilon}\\Bigl[(\\rho + \\varepsilon\\eta)\\log\\frac{\\rho + \\varepsilon\\eta}{p}\\Bigr]\\right|_{\\varepsilon=0} = \\eta\\log\\frac{\\rho}{p} + \\rho\\cdot\\frac{\\eta}{\\rho}',
                  note: 'Product rule: first differentiate (ρ + εη), then differentiate log((ρ + εη)/p) using the chain rule.',
                },
                {
                  label: 'Simplify and read off the coefficient of η(x)',
                  tex: '\\delta F = \\int \\Bigl(\\log\\frac{\\rho(x)}{p(x)} + 1\\Bigr)\\,\\eta(x)\\,dx \\implies \\frac{\\delta D_{\\mathrm{KL}}}{\\delta \\rho}(x) = \\log\\frac{\\rho(x)}{p(x)} + 1',
                  note: 'Because there is no ρ′ term here, we do not even need integration by parts!',
                },
                {
                  label: 'Enforce normalization ∫ρ(x)dx = 1 (Chapter 5 Lagrange multiplier)',
                  tex: '\\mathcal{L}[\\rho, \\lambda] = D_{\\mathrm{KL}}(\\rho \\parallel p) + \\lambda\\Bigl(\\int \\rho(x)\\,dx - 1\\Bigr) = 0 \\implies \\log\\frac{\\rho}{p} + 1 + \\lambda = 0',
                  note: 'Solving gives ρ*(x) = p(x)·e^{−(1+λ)}. Normalizing ∫ρ* = 1 forces e^{−(1+λ)} = 1, proving ρ* = p uniquely!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Pause and admire how every earlier chapter clicks together right here:
              </p>
              <ul>
                <li>Chapter 2 gives the 1D product and chain rules on <MathFormula tex="\rho \log(\rho/p)" />.</li>
                <li>Chapter 3 lets us differentiate inside the integral.</li>
                <li>Chapter 5 gives the Lagrange multiplier <MathFormula tex="\lambda" /> enforcing total probability mass = 1.</li>
              </ul>
              <p>
                Notice also the gradient of <MathFormula tex="\frac{\delta D_{\mathrm{KL}}}{\delta \rho}" /> in space <em>x</em>:{' '}
                <MathFormula tex="\nabla_x \log(\rho/p) = \nabla_x \log \rho - \nabla_x \log p" />! That difference between the current
                score <MathFormula tex="\nabla \log \rho" /> and the target score <MathFormula tex="\nabla \log p" /> is the exact force
                driving diffusion samplers and Langevin dynamics.
              </p>
            </>
          ),
        },
        {
          id: 'calc-08-s2-3-w2',
          title: 'L² Gradient Flow vs. Wasserstein-2 Optimal Transport Flow',
          subtitle: 'Why moving probability mass requires transport geometry instead of raw vertical subtraction.',
          tag: 'Geometry',
          fragments: 1,
          takeaway: 'W₂ gradient flow slides probability along velocity v = −∇(δF/δρ), preserving positivity and unit mass automatically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <L2VsWassersteinSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.81rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">L² Descent (Reaction Equation)</div>
                    <MathFormula tex="\partial_t \rho = -\frac{\delta F}{\delta \rho}" display />
                    <div style={{ color: 'var(--text-secondary)' }}>
                      Creates and deletes mass locally. Two distant Gaussians never slide toward each other.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">W₂ Descent (Continuity / Fokker–Planck)</div>
                    <MathFormula tex="\partial_t \rho = \nabla \cdot \!\left(\rho\,\nabla\frac{\delta F}{\delta \rho}\right)" display />
                    <div style={{ color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="F = D_{\mathrm{KL}}(\rho \| e^{-U})" />, this becomes{' '}
                      <MathFormula tex="\partial_t \rho = \nabla\cdot(\rho \nabla U) + \Delta \rho" /> — exact Langevin diffusion!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <MathFormula tex="\rho(x)" /> as a pile of sand you want to reshape into target pile <MathFormula tex="p(x)" />.
                An <MathFormula tex="L^2" /> gradient step says &ldquo;scoop sand out of the old spot into thin air, and magically
                materialize new sand at the target.&rdquo; It completely ignores the horizontal distance between the two piles.
              </p>
              <p>
                The <strong>Wasserstein-2 (<MathFormula tex="W_2" />)</strong> metric prices movement by work (mass × distance²). Under
                that geometry (Jordan–Kinderlehrer–Otto, 1998), the steepest descent of KL divergence is literally the{' '}
                <strong>Fokker–Planck equation</strong>: particles drift downhill on <MathFormula tex="U = -\log p" /> while Brownian
                noise spreads them out (the Laplacian <MathFormula tex="\Delta \rho" />).
              </p>
            </>
          ),
        },
        {
          id: 'calc-08-s2-4-code-sota',
          title: 'Verifying Functional Derivatives & Diffusion SOTA Check',
          subtitle: 'Numerical directional check in Python, density-zero hazards, and 2024–2026 generative flows.',
          tag: 'Code & SOTA',
          fragments: 1,
          takeaway: 'Always validate analytical δF/δρ with a central finite-difference directional test before coding variational solvers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Verify δD_KL/δρ = log(ρ/p) + 1 with Finite Differences"
                filename="verify_kl_variation.py"
                language="python"
                code={klFunctionalCode}
                steps={[
                  {
                    title: 'Discretize the KL integral',
                    lines: [3, 9],
                    explanation: 'Multiply by grid spacing dx so the sum approximates the continuous integral D_KL(ρ ∥ p).',
                  },
                  {
                    title: 'Analytical functional derivative',
                    lines: [11, 13],
                    explanation: 'Returns log(ρ_i / p_i) + 1 at every grid node — independent of dx!',
                  },
                  {
                    title: 'Directional central finite difference',
                    lines: [15, 19],
                    explanation: 'Perturbs the whole curve ρ by ±ε·η and compares against ⟨δF/δρ, η⟩_{L²} = Σ v_i·η_i·dx.',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                <Callout kind="pitfall" title="Boundary Zero Hazard: ρ(x) → 0">
                  In <MathFormula tex="\log(\rho/p)" />, any bin where <MathFormula tex="\rho_i = 0" /> or <MathFormula tex="p_i = 0" />{' '}
                  produces <MathFormula tex="-\infty / +\infty" />. Guard numerical tests with strictly positive densities or small
                  regularization floors.
                </Callout>
                <Callout kind="research" title="2024–2026: JKO & Score/Flow Links">
                  Modern diffusion and Wasserstein gradient-flow solvers discretize <MathFormula tex="W_2" /> descent with JKO
                  proximal steps or score-based particles — unifying variational calculus directly with generative modeling.
                </Callout>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="Why does the Wasserstein-2 gradient flow ∂_t ρ = ∇ · (ρ ∇(δF/δρ)) preserve total mass ∫ρ(x)dx = 1 automatically?"
                  options={[
                    { id: 'a', label: 'Because log(ρ/p) cancels out when ρ is Gaussian.' },
                    { id: 'b', label: 'Because it subtracts the mean of δF/δρ at every time step manually.' },
                    { id: 'c', label: 'Because it is in divergence form ∂_t ρ = −∇·J; by Gauss’s Divergence Theorem (Ch. 6), total flux out of ℝⁿ vanishes when ρ → 0 at infinity.' },
                    { id: 'd', label: 'Because the functional derivative δF/δρ is always strictly negative.' },
                  ]}
                  correctId="c"
                  explanation="Integrating ∂_t ρ = −∇·J over all space turns the volume integral into a boundary flux integral at infinity via Gauss's Divergence Theorem (Chapter 6). As long as probability flux vanishes at infinity, d/dt ∫ρ dx = 0 identically — no ad-hoc renormalization required."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that the Python check passes to around <MathFormula tex="10^{-11}" /> precision (central difference truncation
                error is <MathFormula tex="O(\varepsilon^2)" /> from Chapter 2). That single 20-line sanity test catches sign errors,
                missing <MathFormula tex="\Delta x" /> weights, and dropped boundary terms instantly.
              </p>
              <p>
                Next up in Topic 8.2, we shift from symbolic continuous variations to <strong>automatic differentiation</strong> —
                the exact algorithmic engine that computes those gradients and adjoints across millions of parameters at machine
                precision.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
