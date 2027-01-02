import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { FourierGibbsConvergenceLab } from './labs/FourierGibbsConvergenceLab';

function GibbsOvershootSvg() {
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Gibbs phenomenon showing a Fourier partial sum ringing and overshooting a square wave jump by approximately 8.95 percent of the jump height"
    >
      <rect x="14" y="12" width="732" height="181" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Square target */}
      <path d="M 60 156 L 260 156 L 260 66 L 540 66 L 540 156 L 700 156" fill="none" stroke="var(--text-faint)" strokeWidth="2.2" strokeDasharray="6 4" />
      {/* 1.179 line */}
      <line x1="250" y1="49" x2="430" y2="49" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 3" />
      {/* Partial sum ringing */}
      <path
        d="M 60 156 Q 160 154, 210 158 Q 238 172, 248 168 L 260 111 L 272 49 Q 282 78, 294 64 Q 312 72, 330 65 Q 370 68, 430 66 Q 490 64, 514 70 Q 528 49, 540 111 L 552 172 Q 564 148, 580 158 Q 620 154, 700 156"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
      />
      <circle cx="272" cy="49" r="5" fill="var(--danger)" stroke="var(--bg-stage)" strokeWidth="1.5" />
      <text x="282" y="42" fontSize="11" fontWeight="700" fill="var(--danger)">Peak ≈ +1.179 (8.95% of jump = 2)</text>
      <text x="400" y="90" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">Spike gets narrower (width ~ π/N)</text>
      <text x="400" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">yet its HEIGHT stays stuck forever!</text>
      <text x="64" y="148" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">−1</text>
      <text x="64" y="72" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">+1</text>
    </svg>
  );
}

export const powerAndFourierSeriesTopic: Topic = {
  id: 'power-and-fourier-series',
  number: '4.2',
  title: 'Power Series, Maclaurin Expansions & Fourier L² Analysis',
  summary:
    'Radius and interval of convergence, canonical Maclaurin expansions, uniform convergence (Weierstrass M-test), Fourier L² orthogonality, Parseval’s identity, Gibbs overshoot, and spectral decay.',
  status: 'ready',
  sections: [
    {
      id: 'calc-04-power-maclaurin',
      number: '4.2.1',
      title: 'Power Series, Radius of Convergence & Maclaurin Table',
      depth: 'mechanism',
      summary:
        'Finding exact convergence disks via the Ratio/Root test, checking endpoints manually, canonical Maclaurin expansions, and uniform convergence guarantees.',
      terms: ['Power Series', 'Radius of Convergence R', 'Maclaurin Series', 'Uniform Convergence', 'Weierstrass M-Test'],
      slides: [
        {
          id: 'calc-04-power-primer',
          title: 'Power Series: Infinite Polynomials With a Sharp Boundary',
          subtitle: 'Every power series converges inside |x − a| < R, diverges outside, and needs manual checks at the edges.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Inside its open radius |x − a| < R, a power series acts like a smooth polynomial — you can differentiate and integrate it term by term!',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <MathFormula tex="\sum_{n=0}^{\infty} c_n (x - a)^n, \qquad R = \frac{1}{\limsup_{n\to\infty} |c_n|^{1/n}} = \lim_{n\to\infty} \left|\frac{c_n}{c_{n+1}}\right| \text{ (when it exists)}" display />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                  <strong>Cauchy–Hadamard Theorem:</strong> Converges absolutely for <MathFormula tex="|x - a| &lt; R" />, diverges for <MathFormula tex="|x - a| &gt; R" />. Check endpoints <MathFormula tex="x = a \pm R" /> individually!
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Five Canonical Maclaurin Expansions (a = 0) to Memorize</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem', fontSize: '0.8rem' }}>
                    <div style={{ minWidth: 0 }}><MathFormula tex="e^x = \sum_{n=0}^\infty \frac{x^n}{n!}" /> <span style={{ color: 'var(--ok)' }}>(R = ∞)</span></div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="\frac{1}{1-x} = \sum_{n=0}^\infty x^n" /> <span style={{ color: 'var(--warn)' }}>(|x| &lt; 1)</span></div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="\sin x = \sum_{m=0}^\infty \frac{(-1)^m x^{2m+1}}{(2m+1)!}" /> <span style={{ color: 'var(--ok)' }}>(R = ∞)</span></div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="\cos x = \sum_{m=0}^\infty \frac{(-1)^m x^{2m}}{(2m)!}" /> <span style={{ color: 'var(--ok)' }}>(R = ∞)</span></div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="\ln(1+x) = \sum_{n=1}^\infty \frac{(-1)^{n-1} x^n}{n}" /> <span style={{ color: 'var(--purple)' }}>((−1, 1])</span></div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="\arctan x = \sum_{m=0}^\infty \frac{(-1)^m x^{2m+1}}{2m+1}" /> <span style={{ color: 'var(--purple)' }}>([−1, 1])</span></div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.81rem' }}>
                  <strong>Uniform Convergence &amp; Weierstrass M-Test:</strong> If <MathFormula tex="|f_n(x)| \le M_n" /> for all <MathFormula tex="x" /> and <MathFormula tex="\sum M_n &lt; \infty" />, the series converges <em>uniformly</em> — guaranteeing the limit function is continuous and letting you swap <MathFormula tex="\int" /> and <MathFormula tex="\sum" /> safely!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the bottom two series come directly from term-by-term integration! Integrate <MathFormula tex="\frac{1}{1+t} = 1 - t + t^2 - \cdots" /> to get <MathFormula tex="\ln(1+x)" /> (check endpoints: at <MathFormula tex="x = 1" />, alternating harmonic converges to <MathFormula tex="\ln 2" />; at <MathFormula tex="x = -1" />, harmonic diverges!). Integrate <MathFormula tex="\frac{1}{1+t^2}" /> to get <MathFormula tex="\arctan x" /> (converges at both <MathFormula tex="\pm 1" />!).
              </p>
            </div>
          ),
        },
        {
          id: 'calc-04-power-check',
          title: 'Complex-Plane Mystery Explained & Retrieval Check',
          subtitle: 'Why does 1 / (1 + x²) — completely smooth on all of ℝ — stop converging at |x| = 1?',
          tag: 'Insight & Check',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <Callout kind="research" title="Hidden Poles in the Complex Plane">
                <div style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                  On the real line, <MathFormula tex="f(x) = \frac{1}{1 + x^2}" /> looks perfectly smooth everywhere! Yet its Maclaurin series <MathFormula tex="1 - x^2 + x^4 - \cdots" /> breaks down past <MathFormula tex="|x| = 1" /> because the complex plane holds poles at <MathFormula tex="x = \pm i" />, sitting at distance <strong>1</strong> from the origin! (A Taylor series only sees as far as the nearest complex singularity.)
                </div>
              </Callout>

              <CheckQuestion
                prompt="What is the EXACT interval of convergence of the Maclaurin series for ln(1 + x) = ∑_{n=1}^∞ (−1)^(n−1) xⁿ / n?"
                options={[
                  { id: 'a', label: '(−1, 1] — diverges at x = −1, converges at x = +1', detail: 'At x = −1 it is −∑ 1/n; at x = +1 it is alternating harmonic.' },
                  { id: 'b', label: '(−1, 1) — diverges at both endpoints', detail: 'Strict open disk only.' },
                  { id: 'c', label: '[−1, 1] — converges at both endpoints', detail: 'Both endpoints converge.' },
                  { id: 'd', label: '(−∞, ∞) — converges for all real x', detail: 'Same as exp(x).' },
                ]}
                correctId="a"
                explanation="The Ratio Test gives R = 1, so it converges on (−1, 1) and diverges for |x| > 1. Testing endpoints: at x = −1, the series becomes −∑ 1/n (negative harmonic, diverges). At x = +1, it becomes ∑ (−1)^(n−1)/n (alternating harmonic, converges conditionally to ln 2). Exact interval: (−1, 1]."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Always remember: <strong>Radius R</strong> alone is not enough when endpoints matter — test <MathFormula tex="a - R" /> and <MathFormula tex="a + R" /> separately every time!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'calc-04-fourier-gibbs',
      number: '4.2.2',
      title: 'Fourier L² Orthogonality, Gibbs Phenomenon & Spectral Decay',
      depth: 'internals',
      summary:
        'Projecting periodic signals onto orthogonal sine/cosine waves, deriving square-wave coefficients, Parseval’s energy conservation, spectral decay rates, the 8.95% Wilbraham–Gibbs overshoot, interactive lab, and Staff triage.',
      terms: ['Fourier Series', 'L² Orthogonality', 'Parseval’s Identity', 'Gibbs Phenomenon', 'Spectral Decay'],
      slides: [
        {
          id: 'calc-04-fourier-primer',
          title: 'Fourier Series: Decomposing Any Wave into Orthogonal Harmonics',
          subtitle: 'Think of sines and cosines as perpendicular axes inside an infinite-dimensional function space L².',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Orthogonality kills every cross-term integral, letting you read off each frequency amplitude independently in one inner product.',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>L² Inner Product &amp; Orthogonality on [−π, π]</div>
                <MathFormula tex="\langle f, g \rangle := \int_{-\pi}^{\pi} f(x)\,g(x)\,dx, \qquad \int_{-\pi}^{\pi} \sin(mx)\sin(nx)\,dx = \pi\,\delta_{mn}" display />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                  Here <MathFormula tex="\delta_{mn} = 1" /> if <MathFormula tex="m = n" /> and <MathFormula tex="0" /> otherwise — distinct frequencies are perpendicular! (Also <MathFormula tex="\int \sin(mx)\cos(nx)\,dx = 0" /> for all <MathFormula tex="m, n" />.)
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Continuous Fourier Series Expansion &amp; Coefficients</div>
                  <MathFormula tex="f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \big(a_n \cos(nx) + b_n \sin(nx)\big)" display />
                  <MathFormula tex="a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(nx)\,dx, \qquad b_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(nx)\,dx" display />
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.81rem' }}>
                  <strong>Parseval&apos;s Identity (Energy Conservation):</strong>{' '}
                  <MathFormula tex="\frac{1}{\pi}\int_{-\pi}^{\pi} |f(x)|^2\,dx = \frac{a_0^2}{2} + \sum_{n=1}^{\infty} (a_n^2 + b_n^2)" />.
                  <br /><em>Boundary note:</em> Continuous <MathFormula tex="L^2" /> Fourier series live here in Calculus; discrete DFT/FFT/Z-transforms live in the Signal Processing book!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                If you know dot products in linear algebra, Fourier coefficients are <em>identical</em>! To find the coordinate along basis vector <MathFormula tex="\sin(nx)" />, simply take the inner product <MathFormula tex="\langle f, \sin(nx) \rangle" /> and divide by its squared length <MathFormula tex="\|\sin(nx)\|^2 = \pi" />.
              </p>
              <p>
                Notice the symmetry shortcut: <strong>odd functions</strong> (<MathFormula tex="f(-x) = -f(x)" />, like square/sawtooth/triangle) have all <MathFormula tex="a_n = 0" /> (pure sines!), while <strong>even functions</strong> (<MathFormula tex="f(-x) = f(x)" />) have all <MathFormula tex="b_n = 0" /> (pure cosines!).
              </p>
            </div>
          ),
        },
        {
          id: 'calc-04-square-worked',
          title: 'Worked by Hand: Fourier Series of the Square Wave',
          subtitle: 'Odd symmetry eliminates all cosines; integrate sin(nx) on [0, π] to get 4/(πk)!',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Computing bₙ for f(x) = +1 on (0, π), −1 on (−π, 0)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Use odd symmetry to drop all aₙ = 0',
                  tex: 'a_n = 0 \\;\\forall n \\ge 0, \\qquad b_n = \\frac{2}{\\pi} \\int_0^{\\pi} 1 \\cdot \\sin(nx)\\,dx',
                  note: 'Since both f(x) and sin(nx) are odd, their product is even — double the integral on [0, π]!',
                },
                {
                  label: 'Evaluate the definite integral by FTC II',
                  tex: 'b_n = \\frac{2}{\\pi}\\left[-\\frac{\\cos(nx)}{n}\\right]_0^{\\pi} = \\frac{2}{\\pi n}\\big(1 - (-1)^n\\big)',
                  note: 'Recall cos(nπ) = (−1)ⁿ and cos(0) = 1.',
                },
                {
                  label: 'Split even vs. odd harmonics',
                  tex: 'b_n = \\begin{cases} 0 & n \\text{ even} \\\\ \\frac{4}{\\pi n} & n = 2m+1 \\text{ odd} \\end{cases}',
                  note: 'Only odd harmonics survive, decaying slowly as O(1/n)!',
                },
                {
                  label: 'Bonus via Parseval at x = 0..π: prove the Basel sum!',
                  tex: '\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} 1^2\\,dx = 2 = \\sum_{m=0}^{\\infty} \\frac{16}{\\pi^2(2m+1)^2} \\implies \\sum_{m=0}^{\\infty} \\frac{1}{(2m+1)^2} = \\frac{\\pi^2}{8}',
                  note: 'Multiplying by 4/3 immediately recovers Euler’s famous ∑ 1/n² = π²/6!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Pause and enjoy step 4 — using a square wave&apos;s energy conservation (Parseval) to prove <MathFormula tex="\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}" /> in two lines is one of the coolest cross-connections in all of mathematics!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-04-gibbs-decay',
          title: 'The Gibbs Phenomenon & Smoothness → Spectral Decay',
          subtitle: 'Smooth curves lose high frequencies exponentially fast; sharp jumps cause an unkillable ~8.95% ring.',
          tag: 'Phenomenon & Rates',
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <GibbsOvershootSvg />
              <div className="lab-grid-4">
                <div className="panel-box">
                  <div className="panel-box-title">Jump Cliff</div>
                  <div className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>|cₖ| ~ O(1/k)</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Gibbs overshoot ≈ 8.95% of jump height forever!</div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">C⁰ Corner Kink</div>
                  <div className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>|cₖ| ~ O(1/k²)</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Triangle wave: uniform convergence, zero ringing.</div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Cᵐ Smooth</div>
                  <div className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>|cₖ| ~ O(1/kᵐ⁺²)</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Every continuous derivative buys another power of k!</div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Analytic (C^∞)</div>
                  <div className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>|cₖ| ~ O(e⁻ᵅᵏ)</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Spectral accuracy: JPEG/audio heaven!</div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Here is the most counterintuitive fact about Fourier series: for a square wave, the <strong>L² (RMS) error goes to zero</strong> as <MathFormula tex="N \to \infty" />, yet the <strong>peak pointwise overshoot stays stuck at ≈ 1.179</strong> (<MathFormula tex="\frac{2}{\pi}\int_0^\pi \frac{\sin t}{t}\,dt \approx 1.17898" />, or <strong>8.95%</strong> of the total jump height <MathFormula tex="2" />)! Adding a million harmonics only squeezes the overshoot spike skinnier — it never flattens it.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-04-interactive-lab',
          title: 'Interactive Lab: Fourier Harmonics, Gibbs & Rearrangement',
          subtitle: 'Watch the 8.95% spike stay pinned at N = 35, toggle Lanczos damping, then flip the alternating harmonic order!',
          tag: 'Interactive Lab',
          visual: <FourierGibbsConvergenceLab />,
          notes: (
            <div>
              <p>
                Three experiments to lock Chapter 4 into memory:
              </p>
              <ol>
                <li>On <strong>Square Wave</strong>, drag <code>N</code> from <code>3</code> all the way to <code>35</code> — watch the overshoot stay stubbornly near <strong>~9%</strong> while RMS error keeps dropping! Then click <strong>Lanczos σ-Damping: ON</strong> to watch the ringing vanish.</li>
                <li>Switch to <strong>Triangle Wave</strong> — notice how fast it locks onto the dashed target even at <code>N = 3</code> thanks to <MathFormula tex="O(1/k^2)" /> decay!</li>
                <li>Open the <strong>Rearrangement Trap</strong> tab and toggle between standard order (<code>0.693</code>) and rearranged order (<code>0.347</code>).</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'calc-04-triage-check',
          title: 'Staff Production Triage & Retrieval Check',
          subtitle: 'Handling ringing artifacts in compression/PDEs and avoiding non-associative float reductions.',
          tag: 'Production Triage',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Callout kind="production" title="Mitigating Gibbs Ringing (JPEG / Spectral PDEs)">
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5 }}>
                    Hard-truncating Fourier modes near sharp edges creates halo artifacts (JPEG ringing around text!). Apply smooth tapering windows (Hann, raised cosine, or Lanczos <MathFormula tex="\sigma" />-factors) when reconstructing discontinuities.
                  </div>
                </Callout>
                <Callout kind="pitfall" title="Spectral Bias in Neural Networks &amp; Float Drift">
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5 }}>
                    Standard MLPs learn low-frequency modes first and struggle on sharp discontinuities (why NeRFs add Fourier positional features!). Also, summing alternating large terms in IEEE 754 loses precision — use Kahan summation.
                  </div>
                </Callout>
              </div>

              <CheckQuestion
                prompt="As you add more and more Fourier harmonics (N → ∞) to a square wave jumping from −1 to +1, what happens to the peak Gibbs overshoot near the jump?"
                options={[
                  { id: 'a', label: 'It shrinks smoothly to 0% as N → ∞', detail: 'Uniform convergence kills the spike.' },
                  { id: 'b', label: 'It grows unboundedly toward +∞', detail: 'Adding more sines stacks higher peaks.' },
                  { id: 'c', label: 'Its width shrinks like O(1/N), while its peak height stays stuck near ~8.95% of the jump', detail: 'Converges in L², NOT uniformly!' },
                  { id: 'd', label: 'It drops to 0% once N passes 100', detail: 'High enough cutoff removes ringing.' },
                ]}
                correctId="c"
                explanation="Because the square wave has a jump discontinuity, its Fourier partial sums converge in L² (mean-square error → 0) and pointwise away from the jump, yet NOT uniformly. The spike narrows like π/N while hovering stubbornly at Wilbraham–Gibbs height ≈ 1.179 (~8.95% of the jump height 2)."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Congratulations — you just completed the full <strong>Single-Variable Calculus &amp; Analysis</strong> arc! From completeness of <MathFormula tex="\mathbb{R}" /> and <MathFormula tex="\varepsilon" />–<MathFormula tex="\delta" /> limits through derivatives/Taylor/dual numbers, Riemann/FTC/Gaussian/Stirling integrals, and infinite/power/Fourier <MathFormula tex="L^2" /> series, you now have every foundation needed for multivariable gradients, Jacobians, vector calculus, ODEs, and the calculus of variations in Chapters 5–8.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
