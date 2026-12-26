import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { ConcentrationTailLab } from './labs/ConcentrationTailLab';

function HoeffdingVsChebyshevSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of sample complexity scaling n(delta) for Chebyshev 1/(4*eps^2*delta) versus Hoeffding ln(2/delta)/(2*eps^2) as failure probability delta shrinks from 0.1 to 1e-6"
    >
      {/* Left: Sample Complexity Scaling */}
      <rect x="14" y="10" width="408" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Samples Needed for ±0.05 Error vs. Failure Target δ
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Chebyshev costs 1/δ (exponential blowup in bits of certainty); Hoeffding costs ln(2/δ)
      </text>

      {[
        { delta: 'δ = 10% (0.1)', cheb: 'n = 1,000', hoeff: 'n = 600', y: 66, wC: 48, wH: 30 },
        { delta: 'δ = 1% (0.01)', cheb: 'n = 10,000', hoeff: 'n = 1,060', y: 102, wC: 112, wH: 46 },
        { delta: 'δ = 0.01% (10⁻⁴)', cheb: 'n = 1,000,000', hoeff: 'n = 1,981', y: 138, wC: 214, wH: 66 },
      ].map((r) => (
        <g key={r.delta}>
          <text x="30" y={r.y + 12} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.delta}
          </text>
          {/* Chebyshev bar */}
          <rect x="150" y={r.y} width={r.wC} height="13" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
          <text x={156 + r.wC} y={r.y + 10} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            Cheb: {r.cheb}
          </text>
          {/* Hoeffding bar */}
          <rect x="150" y={r.y + 15} width={r.wH} height="13" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={156 + r.wH} y={r.y + 25} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            Hoeff: {r.hoeff}
          </text>
        </g>
      ))}

      <rect x="30" y="176" width="376" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="218" y="192" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        1,000× tighter δ costs 1,000× samples under Chebyshev vs. +1,381 under Hoeffding!
      </text>

      {/* Right: Bounded Range Variance Proxy */}
      <rect x="438" y="10" width="368" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="454" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Hoeffding's Lemma: Bounded X_i ∈ [a_i, b_i]
      </text>
      <text x="454" y="48" fontSize="9.6" fill="var(--text-muted)">
        Worst-case variance on [a, b] is a two-point coin at endpoints: (b − a)² / 4
      </text>

      <line x1="472" y1="118" x2="772" y2="118" stroke="var(--border-strong)" strokeWidth="1.8" />
      <circle cx="484" cy="118" r="5" fill="var(--teal)" />
      <text x="484" y="138" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a_i
      </text>
      <circle cx="760" cy="118" r="5" fill="var(--teal)" />
      <text x="760" y="138" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        b_i
      </text>
      <line x1="622" y1="108" x2="622" y2="128" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="622" y="96" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        sub-Gaussian σ² ≤ (b_i − a_i)² / 4
      </text>

      <rect x="454" y="152" width="336" height="46" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="622" y="171" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        P(|X̄ − μ| ≥ ε) ≤ 2 · exp(-2n²ε² / ∑(b_i − a_i)²)
      </text>
      <text x="622" y="187" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        For [0, 1] variables: 2 · exp(-2nε²) — zero distribution knowledge needed!
      </text>
    </svg>
  );
}

function CountMinSketchSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Count-Min Sketch architecture with d independent hash rows of width w = ceil(e/epsilon): each row bounds overestimation via Markov's inequality (<= 1/e) and taking the minimum across d rows amplifies success exponentially to 1 - exp(-d)"
    >
      {/* Left: Stream & d Hash Rows */}
      <rect x="14" y="10" width="446" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Count-Min Sketch (CMS): d Rows × w = ⌈e/ε⌉ Counters
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Each row j uses pairwise-independent hash h_j(x) ∈ &#123;0,…,w−1&#125;; always ≥ true count a_x
      </text>

      {/* Query item box */}
      <rect x="28" y="84" width="66" height="54" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="61" y="107" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        key x
      </text>
      <text x="61" y="123" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        true a_x
      </text>

      {/* d rows */}
      {[
        { row: 'Row 1 (h₁)', hit: 2, val: 'a_x + 12', tone: 'var(--warn)', y: 64 },
        { row: 'Row 2 (h₂)', hit: 4, val: 'a_x + 2', tone: 'var(--ok)', y: 102 },
        { row: 'Row d (h_d)', hit: 1, val: 'a_x + 19', tone: 'var(--warn)', y: 140 },
      ].map((r, rIdx) => (
        <g key={r.row}>
          <line x1="94" y1="111" x2="128" y2={r.y + 13} stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="134" y={r.y + 17} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {r.row}
          </text>
          {[0, 1, 2, 3, 4, 5].map((cIdx) => {
            const isHit = cIdx === r.hit;
            return (
              <rect
                key={`${rIdx}-${cIdx}`}
                x={208 + cIdx * 34}
                y={r.y + 2}
                width="30"
                height="22"
                rx="4"
                fill={isHit ? (r.tone === 'var(--ok)' ? 'var(--ok-soft)' : 'var(--warn-soft)') : 'var(--bg-subtle)'}
                stroke={isHit ? r.tone : 'var(--border)'}
                strokeWidth={isHit ? 1.6 : 1}
              />
            );
          })}
          <text
            x={223 + r.hit * 34}
            y={r.y + 16}
            textAnchor="middle"
            fontSize="8.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={r.tone}
          >
            hit
          </text>
          <text x="416" y={r.y + 16} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
            {r.val}
          </text>
        </g>
      ))}

      <rect x="28" y="176" width="416" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="236" y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Query â_x = min_j C[j, h_j(x)] → picks closest estimate (a_x + 2)!
      </text>

      {/* Right: Markov + Independent Amplification */}
      <rect x="476" y="10" width="330" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="492" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Two-Step Proof: Markov + Independence
      </text>
      <text x="492" y="48" fontSize="9.5" fill="var(--text-muted)">
        Pairwise hash inside each row; mutual independence across rows
      </text>

      <rect x="492" y="64" width="298" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="504" y="82" fontSize="9.6" fontWeight="700" fill="var(--text)">
        1. Single Row Error Z_j = C[j, h_j(x)] − a_x ≥ 0
      </text>
      <text x="504" y="98" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E[Z_j] ≤ ‖a‖₁ / w = (ε/e) · ‖a‖₁
      </text>
      <text x="504" y="113" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        Markov: P(Z_j ≥ ε‖a‖₁) ≤ 1/e ≈ 0.368
      </text>

      <rect x="492" y="132" width="298" height="66" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="504" y="150" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        2. Minimum Over d Independent Rows
      </text>
      <text x="504" y="166" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        min_j Z_j ≥ ε‖a‖₁ ⟺ ∀j: Z_j ≥ ε‖a‖₁
      </text>
      <text x="504" y="182" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        P(fail) ≤ (1/e)^d = e^(-d) = δ  (d = ⌈ln(1/δ)⌉)
      </text>
    </svg>
  );
}

function BloomAndPacSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two production applications of exponential concentration: Bloom filter false-positive concentration around (1 - exp(-kn/m))^k and PAC learning Empirical Risk Minimization via Hoeffding plus Union Bound"
    >
      {/* Left: Bloom Filter */}
      <rect x="14" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        A. Bloom Filter False-Positive Concentration
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        m bits, n keys, k hashes: bit occupancy Z concentrates tightly
      </text>

      {/* Bit array visual */}
      <g>
        {[1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0].map((bit, i) => (
          <g key={i}>
            <rect
              x={30 + i * 29}
              y="66"
              width="25"
              height="26"
              rx="4"
              fill={bit ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
              stroke={bit ? 'var(--teal)' : 'var(--border)'}
            />
            <text
              x={42.5 + i * 29}
              y="83"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={bit ? 'var(--teal)' : 'var(--text-faint)'}
            >
              {bit}
            </text>
          </g>
        ))}
      </g>

      <rect x="30" y="104" width="356" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="122" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Expected fraction of 1-bits: p ≈ 1 − e^(-kn/m)
      </text>
      <text x="42" y="140" fontSize="9.2" fill="var(--text-secondary)">
        Changing one hash input flips ≤ 1 bit (Lipschitz-1)!
      </text>
      <text x="42" y="157" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        McDiarmid / Azuma: P(|Z/m − p| ≥ ε) ≤ 2·exp(-2m²ε² / (kn))
      </text>
      <text x="42" y="176" fontSize="9.2" fill="var(--text-muted)">
        False positive rate concentrates at (1 − e^(-kn/m))^k ≈ (0.6185)^(m/n)
      </text>

      {/* Right: PAC Learning */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        B. Probably Approximately Correct (PAC) Learning
      </text>
      <text x="434" y="48" fontSize="9.5" fill="var(--text-muted)">
        Empirical Risk Minimization (ERM) over finite hypothesis class ℋ
      </text>

      <rect x="434" y="64" width="356" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="612" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Single h ∈ ℋ: P(|R_emp(h) − R(h)| ≥ ε) ≤ 2·exp(-2nε²)
      </text>
      <text x="612" y="101" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Bounded 0-1 loss L(h(x), y) ∈ &#123;0, 1&#125; satisfies Hoeffding directly
      </text>

      <rect x="434" y="122" width="356" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="612" y="141" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Union Bound Over All |ℋ| Hypotheses (Uniform Convergence)
      </text>
      <text x="612" y="159" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        n ≥ (1 / (2ε²)) · ln(2|ℋ| / δ)
      </text>
      <text x="612" y="177" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Even |ℋ| = 10¹² costs only ln(10¹²) ≈ 27.6 — linear in parameter bits!
      </text>
    </svg>
  );
}

export const chernoffHoeffdingAndSketchesTopic: Topic = {
  id: 'probstat-03-chernoff-hoeffding-sketches',
  number: '4.2',
  title: 'Chernoff Bounds, Hoeffding Inequality & Production Systems',
  summary:
    'Derive Multiplicative Chernoff Bounds and Hoeffding’s Inequality (e^(-2nε²)), see when variance-adaptive Chernoff beats variance-blind Hoeffding, power Count-Min Sketch, Bloom filters, and PAC bounds, explore ConcentrationTailLab, and survey SOTA sub-exponential & Median-of-Means bounds.',
  status: 'ready',
  sections: [
    {
      id: 'chernoff-and-hoeffding-bounds',
      number: '4.2.1',
      title: "Multiplicative Chernoff Bounds & Hoeffding's Inequality",
      depth: 'mechanism',
      summary:
        'Specialize the MGF Chernoff method to independent Bernoulli sums (Multiplicative Chernoff) and arbitrary bounded random variables X_i ∈ [a_i, b_i] (Hoeffding’s Inequality).',
      prerequisites: ['Section 4.1.2 (Moment Generating Functions & Chernoff Tilting)'],
      terms: [
        'Multiplicative Chernoff Bound',
        "Hoeffding's Lemma",
        "Hoeffding's Inequality",
      ],
      slides: [
        {
          id: 'multiplicative-chernoff-bounds',
          title: 'Multiplicative Chernoff Bounds for Bernoulli & Rare-Event Sums',
          subtitle: 'Scaling tail thresholds as (1 ± δ)μ adapts cleanly when mean p is tiny',
          tag: 'Mechanism · Multiplicative Tail',
          fragments: 2,
          takeaway:
            'For independent X_i ∈ [0, 1] with μ = E[∑X_i], P(X ≥ (1+δ)μ) ≤ (e^δ / (1+δ)^(1+δ))^μ ≤ exp(-δ²μ / (2+δ))—adapting to small μ even when p ≪ 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving the Multiplicative Chernoff Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Bound the Bernoulli MGF via 1 + x ≤ e^x',
                    tex: 'M_{X_i}(t) = 1 - p_i + p_i e^t = 1 + p_i(e^t - 1) \\;\\le\\; \\exp\\!\\big(p_i(e^t - 1)\\big)',
                    note: 'Multiplying over independent trials replaces ∑p_i with the single mean μ = ∑p_i!',
                  },
                  {
                    label: 'Plug into Chernoff at a = (1+δ)μ and pick t* = ln(1+δ)',
                    tex: '\\mathbb{P}\\big(X \\ge (1+\\delta)\\mu\\big) \\;\\le\\; \\exp\\!\\big(-t(1+\\delta)\\mu + \\mu(e^t - 1)\\big) \\;=\\; \\left(\\frac{e^{\\delta}}{(1+\\delta)^{1+\\delta}}\\right)^{\\!\\mu}',
                    note: 'Setting derivative 0 gives e^t = 1+δ, i.e., t* = ln(1+δ) > 0 for any δ > 0.',
                  },
                  {
                    label: 'Quadratic simplification (and exact KL infimum form)',
                    tex: '\\mathbb{P}\\big(X \\ge (1+\\delta)\\mu\\big) \\;\\le\\; \\exp\\!\\left(-\\frac{\\delta^2 \\mu}{2 + \\delta}\\right), \\qquad \\mathbb{P}\\big(X \\le (1-\\delta)\\mu\\big) \\;\\le\\; \\exp\\!\\left(-\\frac{\\delta^2 \\mu}{2}\\right)',
                    note: 'Notice: for δ ∈ (0, 1], 2 + δ ≤ 3 gives the famous exp(-δ²μ / 3) rule of thumb.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Exact MGF-KL Form vs. Poisson Approximation</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For i.i.d. <MathFormula tex="\text{Bernoulli}(p)" />, keeping <MathFormula tex="(1-p + pe^t)^n" />{' '}
                      without <MathFormula tex="1+x \le e^x" /> yields the exact <strong>Kullback–Leibler (KL)</strong>{' '}
                      Chernoff bound <MathFormula tex="\exp(-n D_{\mathrm{KL}}(p+\varepsilon \,\|\, p))" />, which is
                      always tighter than both the Poisson multiplicative form and Hoeffding!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Why Rare Events Need Multiplicative Scaling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="p = 0.001" /> and <MathFormula tex="n = 10{,}000" /> (<MathFormula tex="\mu = 10" />),
                      doubling the mean (<MathFormula tex="\delta = 1, X \ge 20" />) has additive shift{' '}
                      <MathFormula tex="\varepsilon = 0.001" />. Multiplicative Chernoff gives{' '}
                      <MathFormula tex="e^{-10/3} \approx 3.6\%" />, whereas additive <MathFormula tex="e^{-2n\varepsilon^2}" />{' '}
                      gives <MathFormula tex="e^{-0.02} \approx 98\%" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In randomized algorithms (quicksort pivots, randomized routing, balls-into-bins, Bloom filter
                saturation), probabilities <MathFormula tex="p_i" /> are often tiny (<MathFormula tex="O(1/n)" /> or{' '}
                <MathFormula tex="O(\ln n / n)" />). Whenever <MathFormula tex="p \ll 1/2" />,{' '}
                <strong>variance scales with <MathFormula tex="\mu = np" /></strong> rather than <MathFormula tex="n" />,
                so multiplicative Chernoff’s <MathFormula tex="\delta^2 \mu" /> exponent beats additive{' '}
                <MathFormula tex="2n\varepsilon^2" /> by orders of magnitude.
              </p>
              <Callout kind="invariant" title="Large δ ≥ 1 Behavior: Poisson-Like e^(-μ δ ln δ)">
                Notice that for large relative spikes <MathFormula tex="\delta \gg 1" /> (like hash-bucket overflow), the
                denominator in <MathFormula tex="\delta^2 \mu / (2+\delta)" /> grows linearly in <MathFormula tex="\delta" />,
                giving <MathFormula tex="e^{-\Omega(\delta \mu)}" /> (and in fact <MathFormula tex="(e/\delta)^{\delta\mu}" />
                from the exact ratio)—matching Poisson tail decay rather than Gaussian <MathFormula tex="e^{-\delta^2}" />!
              </Callout>
            </>
          ),
          terms: ['Multiplicative Chernoff Bound'],
          references: [
            {
              label: 'Probability and Computing (2nd ed.)',
              authors: 'M. Mitzenmacher & E. Upfal',
              venue: 'Cambridge University Press, Ch. 4',
              year: 2017,
              note: 'Full derivation of upper and lower multiplicative Chernoff bounds.',
            },
          ],
        },
        {
          id: 'hoeffding-lemma-and-inequality',
          title: "Hoeffding's Lemma & Hoeffding's Inequality (e^(-2nε²))",
          subtitle: 'Distribution-free exponential concentration for any independent bounded variables X_i ∈ [a_i, b_i]',
          tag: 'Mechanism · Bounded Variables',
          fragments: 2,
          takeaway:
            'Hoeffding’s Lemma proves any zero-mean variable on [a_i, b_i] is sub-Gaussian with σ_i² ≤ (b_i − a_i)² / 4, yielding P(|X̄ − μ| ≥ ε) ≤ 2·exp(-2nε²) for X_i ∈ [0, 1].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HoeffdingVsChebyshevSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Hoeffding's Lemma (Exact Constant 1/8)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="X \in [a, b]" /> and <MathFormula tex="\mathbb{E}[X] = \mu" />, then{' '}
                      <MathFormula tex="\psi''_{X-\mu}(t) = \operatorname{Var}_{\text{tilted}}(X) \le \frac{(b-a)^2}{4}" />{' '}
                      (Popoviciu’s variance bound on <MathFormula tex="[a,b]" />). Integrating twice gives{' '}
                      <MathFormula tex="\mathbb{E}[e^{t(X-\mu)}] \le \exp\!\left(\frac{t^2(b-a)^2}{8}\right)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Variance-Blind Trap When p ≪ 0.5
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Hoeffding replaces every variable’s true variance <MathFormula tex="\sigma_i^2" /> with the
                      worst-case bound <MathFormula tex="(b_i - a_i)^2 / 4 = 1/4" />. For <MathFormula tex="p = 0.5" />,
                      that’s exact; for <MathFormula tex="p = 0.01" />, it overestimates variance by{' '}
                      <MathFormula tex="25\times" />—so Chernoff or Bernstein wins!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Wassily Hoeffding (1963) proved that you do not even need identically distributed variables—just{' '}
                <strong>independence</strong> and <strong>bounded support</strong> <MathFormula tex="X_i \in [a_i, b_i]" />:
              </p>
              <MathFormula
                tex="\mathbb{P}\!\left(\sum_{i=1}^n (X_i - \mathbb{E}[X_i]) \ge t\right) \;\le\; \exp\!\left(-\frac{2t^2}{\sum_{i=1}^n (b_i - a_i)^2}\right)"
                display
              />
              <p>
                Setting <MathFormula tex="[a_i, b_i] = [0, 1]" /> and <MathFormula tex="t = n\varepsilon" /> gives the
                ubiquitous machine learning and statistics formula{' '}
                <MathFormula tex="\mathbb{P}(|\bar{X}_n - \mu| \ge \varepsilon) \le 2 e^{-2n\varepsilon^2}" />, and
                notice it matches Pinsker’s inequality <MathFormula tex="D_{\mathrm{KL}}(p+\varepsilon \| p) \ge 2\varepsilon^2" />!
              </p>
            </>
          ),
          terms: ["Hoeffding's Lemma", "Hoeffding's Inequality"],
          references: [
            {
              label: 'Probability Inequalities for Sums of Bounded Random Variables',
              authors: 'W. Hoeffding',
              venue: 'Journal of the American Statistical Association (JASA), 58(301): 13–30',
              year: 1963,
              note: 'Original proof of Hoeffding’s Lemma and bounded-sum exponential tail inequality.',
            },
          ],
        },
        {
          id: 'check-hoeffding-sample-complexity',
          title: 'Diagnostic Check: Sample Complexity Scaling Under Hoeffding',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'Under Hoeffding’s n ≥ ln(2/δ) / (2ε²), halving the error tolerance ε multiplies sample count by 4×, whereas squaring confidence (δ → δ²) only multiplies sample count by 2×.',
          visual: (
            <CheckQuestion
              scenario="An ML evaluation pipeline estimates a classifier's accuracy (0-1 loss in [0, 1]) on an i.i.d. test set using Hoeffding's Inequality: n ≥ ln(2/δ) / (2ε²). Baseline configuration (ε = 0.04, δ = 0.02) requires n₀ samples. Now you tighten BOTH: halve error to ε' = 0.02 AND square failure probability to δ' = 0.0004 (= δ²)."
              prompt="Approximately how does the required sample count n' scale relative to n₀?"
              options={[
                {
                  id: 'a',
                  label: 'About 7.4× larger: 4× from halving ε, and ~1.85× from δ → δ² inside ln(2/δ)',
                  detail: 'ln(2 / 0.0004) / ln(2 / 0.02) = ln(5000) / ln(100) ≈ 8.517 / 4.605 ≈ 1.85; 4 × 1.85 ≈ 7.4×.',
                },
                {
                  id: 'b',
                  label: 'About 200× larger: 4× from halving ε, and 50× from shrinking δ by 50×',
                  detail: 'Sample complexity scales inversely with δ just like Chebyshev.',
                },
                {
                  id: 'c',
                  label: 'About 4× larger: confidence δ cancels out when n grows above 1/ε²',
                  detail: 'Hoeffding depends only on ε² for high-confidence bounds.',
                },
                {
                  id: 'd',
                  label: 'About 16× larger: 4× from halving ε, and 4× from squaring δ',
                  detail: 'Both ε and δ enter quadratically in the exponent.',
                },
              ]}
              correctId="a"
              explanation="From n = ln(2/δ) / (2ε²): halving ε from 0.04 to 0.02 multiplies 1/(2ε²) by 4×. Meanwhile, tightening δ from 0.02 to 0.0004 (a 50× stricter failure bar!) only changes the numerator from ln(100) ≈ 4.605 to ln(5000) ≈ 8.517 (1.85×). Total scaling is 4 × 1.85 ≈ 7.4×—whereas Chebyshev's 1/(4ε²δ) would demand 4 × 50 = 200×!"
            />
          ),
          notes: (
            <>
              <p>
                Notice the operational engineering takeaway: <strong>precision (<MathFormula tex="\varepsilon" />) is
                expensive (<MathFormula tex="1/\varepsilon^2" />), while certainty (<MathFormula tex="1-\delta" />) is
                nearly free (<MathFormula tex="\ln(1/\delta)" />)</strong> under exponential concentration.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sketches-bloom-pac-systems',
      number: '4.2.2',
      title: 'Count-Min Sketch, Bloom Filters & PAC Sample Complexity',
      depth: 'internals',
      summary:
        'See how real systems combine Markov, Chernoff, Hoeffding, and the Union Bound inside sublinear streaming sketches (Count-Min Sketch), membership filters (Bloom filters), and Probably Approximately Correct (PAC) learning bounds.',
      prerequisites: ['Section 4.2.1 (Chernoff & Hoeffding Inequalities)'],
      terms: [
        'Count-Min Sketch (CMS)',
        'Bloom Filter',
        'Probably Approximately Correct (PAC) Learning',
        'Union Bound',
      ],
      slides: [
        {
          id: 'count-min-sketch-markov-chernoff',
          title: 'Count-Min Sketch (CMS): Pairwise Hashing + Min-of-d Amplification',
          subtitle: 'Why CMS needs Markov per row—not full independence—and boosts certainty exponentially across rows',
          tag: 'Internals · Streaming Sketch',
          fragments: 2,
          takeaway:
            'Count-Min Sketch sets width w = ⌈e/ε⌉ so Markov caps each row’s overestimation probability at 1/e, and takes the minimum across d = ⌈ln(1/δ)⌉ independent rows to drop failure probability to e^(-d) ≤ δ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CountMinSketchSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Overestimation-Only Guarantees Min Works</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because frequency updates <MathFormula tex="c \ge 0" /> only increment counters, every row satisfies{' '}
                      <MathFormula tex="C[j, h_j(x)] = a_x + Z_j \ge a_x" /> (<MathFormula tex="Z_j \ge 0" />). Non-negativity
                      unlocks Markov on <MathFormula tex="Z_j" /> AND guarantees taking <MathFormula tex="\min_j" /> never
                      underestimates <MathFormula tex="a_x" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Count Sketch (Signed) Uses Median + Chernoff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When updates can be negative (turnstile deletions), <strong>Count Sketch</strong> uses random{' '}
                      <MathFormula tex="s_j(x) \in \{-1, +1\}" /> signs, bounds each row via Chebyshev, and takes the{' '}
                      <strong>median</strong> over <MathFormula tex="d = O(\ln(1/\delta))" /> rows—analyzed via a
                      multiplicative Chernoff bound on how many rows fail!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <strong>Count-Min Sketch (CMS)</strong> separates its independence requirements:
              </p>
              <ul>
                <li>
                  <strong>Within each row:</strong> Hash collisions among keys only depend on{' '}
                  <MathFormula tex="\mathbb{P}(h_j(x) = h_j(y)) \le 1/w" />, so cheap <strong>pairwise-independent</strong>{' '}
                  hash functions (<MathFormula tex="(ax + b) \bmod p \bmod w" />) suffice for Markov!
                </li>
                <li>
                  <strong>Across rows:</strong> Mutual independence of the <MathFormula tex="d" /> hash functions gives{' '}
                  <MathFormula tex="(1/e)^d = e^{-d} \le \delta" /> in <MathFormula tex="O(\frac{1}{\varepsilon}\ln\frac{1}{\delta})" />{' '}
                  total counters—megabytes instead of terabytes for heavy-hitter telemetry!
                </li>
              </ul>
            </>
          ),
          terms: ['Count-Min Sketch (CMS)'],
          references: [
            {
              label: 'An Improved Data Stream Summary: The Count-Min Sketch and Its Applications',
              authors: 'G. Cormode & S. Muthukrishnan',
              venue: 'Journal of Algorithms, 55(1): 58–75',
              year: 2005,
              note: 'Markov + min-of-d amplification proof for point, range, and inner-product queries.',
            },
          ],
        },
        {
          id: 'bloom-filter-and-pac-bounds',
          title: 'Bloom Filters & Probably Approximately Correct (PAC) Learning Bounds',
          subtitle: 'Concentration of correlated bit arrays and uniform convergence over finite hypothesis classes',
          tag: 'Internals · Storage & ML Theory',
          fragments: 2,
          takeaway:
            'Bloom filters rely on bounded-difference concentration so actual false-positive rates stay sharply near (1 − e^(-kn/m))^k; PAC learning combines Hoeffding with the Union Bound for n = O((ln|ℋ| + ln(1/δ))/ε²).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BloomAndPacSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Bloom Filter Subtlety: Bits Are Negatively Correlated</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because each key sets <MathFormula tex="k" /> positions in the <MathFormula tex="m" />-bit array,
                      the <MathFormula tex="m" /> bit indicators are slightly dependent. Yet flipping any single hash
                      evaluation changes total set bits <MathFormula tex="Z" /> by at most <MathFormula tex="1" />—so
                      Azuma–Hoeffding guarantees <MathFormula tex="Z/m" /> concentrates exponentially around{' '}
                      <MathFormula tex="1 - e^{-kn/m}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why PAC Complexity Scales as ln|ℋ|
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <strong>Empirical Risk Minimization (ERM)</strong>, the chosen hypothesis{' '}
                      <MathFormula tex="\hat{h}" /> depends on the training set—breaking single-hypothesis Hoeffding!
                      Taking a Union Bound over all <MathFormula tex="|\mathcal{H}|" /> hypotheses costs only{' '}
                      <MathFormula tex="\ln|\mathcal{H}|" /> extra samples because Hoeffding decays exponentially.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the dual miracle of exponential concentration in both systems and ML:
              </p>
              <ul>
                <li>
                  <strong>Bloom Filters (RocksDB / LSM-trees / CDN caches):</strong> If <MathFormula tex="Z" /> wandered
                  widely around its expectation, false-positive spikes would hammer disk SSTables. Concentration ensures
                  the empirical false-positive rate stays locked at <MathFormula tex="(1 - e^{-kn/m})^k" /> with{' '}
                  <MathFormula tex="k^* = \frac{m}{n}\ln 2" /> (~<MathFormula tex="0.6185^{m/n}" />, or ~1% at{' '}
                  <MathFormula tex="9.6" /> bits/key).
                </li>
                <li>
                  <strong>PAC Learning (Valiant 1984):</strong> For any finite class <MathFormula tex="\mathcal{H}" />{' '}
                  (e.g., <MathFormula tex="2^B" /> models representable in <MathFormula tex="B" /> bits),{' '}
                  <MathFormula tex="\ln |\mathcal{H}| = B \ln 2" />—meaning generalization error scales linearly with
                  description length <MathFormula tex="B" /> rather than <MathFormula tex="2^B" />!
                </li>
              </ul>
            </>
          ),
          terms: ['Bloom Filter', 'Probably Approximately Correct (PAC) Learning', 'Union Bound'],
          references: [
            {
              label: 'Space/Time Trade-offs in Hash Coding with Allowable Errors',
              authors: 'B. H. Bloom',
              venue: 'Communications of the ACM, 13(7): 422–426',
              year: 1970,
              note: 'Original Bloom filter bit-array design and false-positive rate analysis.',
            },
            {
              label: 'A Theory of the Learnable',
              authors: 'L. G. Valiant',
              venue: 'Communications of the ACM, 27(11): 1134–1142',
              year: 1984,
              note: 'Foundational formulation of Probably Approximately Correct (PAC) sample complexity.',
            },
          ],
        },
        {
          id: 'python-simulation-tail-audit',
          title: 'Executable Audit: Simulating Concentration Bounds in Python',
          subtitle: 'Verify Markov, Chebyshev, Hoeffding, MGF-Chernoff, and Union Bound survival empirically',
          tag: 'Internals · Executable Code',
          fragments: 0,
          takeaway:
            'Always audit whether your regime is variance-dominated (use Chernoff/KL or Bernstein) or worst-case bounded (Hoeffding) before sizing sketches, tests, or sample budgets.',
          visual: (
            <CodeWalkthrough
              title="Auditing Tail Bounds & Union Bound Survival for Bernoulli Sums"
              filename="concentration_audit.py"
              language="python"
              code={`import math, random

def tail_bounds(n: int, p: float, eps: float) -> dict[str, float]:
    mu = n * p
    var = n * p * (1.0 - p)
    t = eps * n
    delta = t / mu
    q = p + eps
    kl = q * math.log(q / p) + (1.0 - q) * math.log((1.0 - q) / (1.0 - p))
    return {
        "markov": min(1.0, mu / (mu + t)),
        "chebyshev": min(1.0, var / (t * t)),
        "hoeffding": math.exp(-2.0 * n * eps * eps),
        "mult_chernoff": (math.exp(delta) / ((1.0 + delta) ** (1.0 + delta))) ** mu,
        "exact_mgf_kl": math.exp(-n * kl),
    }

def empirical_exceedance(n: int, p: float, eps: float, trials: int = 20_000) -> float:
    cutoff = n * (p + eps)
    hits = sum(1 for _ in range(trials) if sum(random.random() < p for _ in range(n)) >= cutoff)
    return hits / trials

print("Rare event (p=0.01, n=1000, eps=0.015):", tail_bounds(1000, 0.01, 0.015))
print("Empirical P(X >= 25):", empirical_exceedance(1000, 0.01, 0.015))`}
              steps={[
                {
                  title: '1. Compute Exact Mean, Variance & KL Divergence',
                  lines: [4, 5, 6, 7, 8, 9],
                  tag: 'Moment Setup',
                  explanation:
                    'Extracts μ = np, true variance σ² = np(1−p), additive shift ε, multiplicative shift δ = t/μ, and Bernoulli Kullback–Leibler (KL) divergence D_KL(p+ε || p).',
                },
                {
                  title: '2. Polynomial vs. Exponential Bounds',
                  lines: [10, 11, 12, 13, 14, 15, 16],
                  tag: 'Analytical Bounds',
                  explanation:
                    'Notice Hoeffding exp(-2nε²) ignores p completely, whereas Multiplicative Chernoff uses μ = np and Exact MGF KL uses D_KL(p+ε || p) — strictly dominating both!',
                },
                {
                  title: '3. Monte Carlo Ground-Truth Check',
                  lines: [18, 19, 20, 21],
                  tag: 'Empirical Audit',
                  explanation:
                    'Simulates 20,000 i.i.d. sums to confirm empirical exceedance sits cleanly below every valid upper bound (~4.2e-5 for rare event p=0.01, n=1000, X≥25).',
                },
                {
                  title: '4. Rare-Event Regime Pitfall Exposed',
                  lines: [23, 24],
                  tag: 'Production Lesson',
                  explanation:
                    'At p=0.01, n=1000, ε=0.015: Hoeffding reports 0.638 (worse than Chebyshev 0.044!), while Exact MGF KL drops to 3.28e-4 — showing why sketch and anomaly alerts use Chernoff/Bernstein.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly a 25-line Python audit exposes when a textbook bound is vacuous in your operating
                regime. Before picking sketch dimensions <MathFormula tex="(w, d)" /> or A/B sample sizes, verify both
                worst-case boundedness (<MathFormula tex="2e^{-2n\varepsilon^2}" />) and low-variance regimes
                (Chernoff/Bernstein).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lab-sota-and-retrieval-check',
      number: '4.2.3',
      title: 'Interactive Tail Lab, SOTA Concentration & Diagnostic Check',
      depth: 'sota',
      summary:
        'Run Predict–Observe–Explain (POE) experiments in ConcentrationTailLab across moderate-n, rare-event, max-variance, and Union-Bound regimes, then bridge to Bernstein, Azuma–McDiarmid, and Median-of-Means SOTA.',
      prerequisites: ['Section 4.2.1 (Chernoff & Hoeffding)', 'Section 4.2.2 (Sketches, Bloom & PAC)'],
      terms: [
        "Bernstein's Inequality",
        "McDiarmid's Bounded Differences Inequality",
        'Median-of-Means (MoM)',
      ],
      slides: [
        {
          id: 'concentration-tail-lab-slide',
          title: 'Interactive Lab: Markov vs. Chebyshev vs. Chernoff vs. Hoeffding',
          subtitle: 'Predict–Observe–Explain (POE) across 4 regimes: small n, rare p = 0.01, max variance, and Union Bound ×1000',
          tag: 'SOTA · Interactive POE Lab',
          fragments: 0,
          takeaway:
            'Exponential Chernoff/Hoeffding tails crush Markov and Chebyshev on moderate-to-large n and union bounds, while variance-adaptive Chernoff beats variance-blind Hoeffding by ~1,940× on rare events.',
          visual: <ConcentrationTailLab />,
          notes: (
            <>
              <p>
                Walk through all 4 presets in <strong>Predict–Observe–Explain (POE)</strong> order:
              </p>
              <ol>
                <li>
                  <strong>Preset 1 (Moderate n=40):</strong> Even at 40 flips, Hoeffding and Chernoff already beat
                  Chebyshev by over <MathFormula tex="14\times" />.
                </li>
                <li>
                  <strong>Preset 2 (Rare Event p=0.01):</strong> Watch variance-blind Hoeffding spike to{' '}
                  <code>63.8%</code>—worse than Chebyshev!—while MGF Chernoff drops to <code>0.033%</code>.
                </li>
                <li>
                  <strong>Preset 3 (Max Variance p=0.50):</strong> At maximum Bernoulli variance{' '}
                  <MathFormula tex="1/4" />, Hoeffding tightly matches the exact KL Chernoff bound.
                </li>
                <li>
                  <strong>Preset 4 (Union Bound M=1000):</strong> Chebyshev ×1000 becomes completely vacuous (100%),
                  while Hoeffding ×1000 stays under <code>0.012%</code>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sota-concentration-frontiers',
          title: 'State of the Art (SOTA): Bernstein, McDiarmid & Median-of-Means',
          subtitle: 'Modern concentration tools for sub-exponential tails, dependent systems, and heavy-tailed telemetry',
          tag: 'SOTA · Modern Concentration',
          fragments: 3,
          takeaway:
            'Modern systems and ML rely on Bernstein (variance-adaptive + unbounded sub-exponential), Azuma–McDiarmid (dependent bounded functions), and Median-of-Means (exponential tails under heavy-tailed data).',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Bernstein's Inequality</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Combines Hoeffding’s range <MathFormula tex="M" /> with true variance{' '}
                    <MathFormula tex="\sigma^2 = \sum \operatorname{Var}(X_i)" />:{' '}
                    <MathFormula tex="\mathbb{P}(S_n - \mu \ge t) \le \exp\!\left(-\frac{t^2/2}{\sigma^2 + Mt/3}\right)" />.
                    Bridges Gaussian <MathFormula tex="e^{-t^2/(2\sigma^2)}" /> at moderate <MathFormula tex="t" /> and
                    sub-exponential <MathFormula tex="e^{-3t/(2M)}" /> at large <MathFormula tex="t" />—fixing
                    Hoeffding’s rare-event blind spot!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Azuma–Hoeffding &amp; McDiarmid
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Extends <MathFormula tex="e^{-2n\varepsilon^2}" /> from linear sums to ANY function{' '}
                    <MathFormula tex="f(X_1,\dots,X_n)" /> of independent inputs whose value changes by at most{' '}
                    <MathFormula tex="c_i" /> when coordinate <MathFormula tex="i" /> flips:{' '}
                    <MathFormula tex="\mathbb{P}(|f - \mathbb{E}[f]| \ge t) \le 2\exp\!\left(-\frac{2t^2}{\sum c_i^2}\right)" />{' '}
                    (powering Bloom filter occupancy, load balancing, and Rademacher generalization!).
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Median-of-Means (MoM) for Heavy Tails
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    When data is heavy-tailed (finite <MathFormula tex="\sigma^2" />, infinite MGF): partition{' '}
                    <MathFormula tex="n" /> samples into <MathFormula tex="k = \lceil 8\ln(1/\delta)\rceil" /> blocks,
                    take each block’s sample mean (bounded by Chebyshev <MathFormula tex="\le 1/4" />), then output the{' '}
                    <strong>median</strong> of the <MathFormula tex="k" /> means—recovering sub-Gaussian{' '}
                    <MathFormula tex="O(\sigma\sqrt{\ln(1/\delta)/n})" /> tails!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Median-of-Means (MoM)</strong> echoes the exact same trick we saw in Count Sketch:
                use Chebyshev inside <MathFormula tex="k" /> independent blocks to guarantee each block fails with
                probability <MathFormula tex="\le 1/4" />, then apply a Binomial Chernoff bound to the{' '}
                <em>indicator</em> of whether more than half the blocks fail—achieving exponential confidence{' '}
                <MathFormula tex="1-\delta" /> even when the underlying raw samples have no Moment Generating Function!
              </p>
              <Callout kind="research" title="Sub-Exponential Matrix & Gradient Bounds (2015–2026)">
                In modern distributed ML and randomized numerical linear algebra, scalar Chernoff/Bernstein lift directly
                to <strong>Matrix Bernstein</strong> (Tropp 2015) and heavy-tailed stochastic gradient clipping
                (Lugosi &amp; Mendelson 2019), bounding spectral-norm error{' '}
                <MathFormula tex="\|\frac{1}{n}\sum A_i - \mathbb{E}[A]\|_2" /> for randomized SVD and sketching!
              </Callout>
            </>
          ),
          terms: ["Bernstein's Inequality", "McDiarmid's Bounded Differences Inequality", 'Median-of-Means (MoM)'],
          references: [
            {
              label: 'Concentration Inequalities: A Nonasymptotic Theory of Independence',
              authors: 'S. Boucheron, G. Lugosi & P. Massart',
              venue: 'Oxford University Press, Ch. 2 & Ch. 6',
              year: 2013,
              note: 'Bernstein, Bennett, and McDiarmid bounded-differences inequalities.',
            },
            {
              label: 'Mean Estimation and Regression Under Heavy-Tailed Distributions: A Survey',
              authors: 'G. Lugosi & S. Mendelson',
              venue: 'Foundations of Computational Mathematics, 19: 1145–1190',
              year: 2019,
              note: 'Sub-Gaussian confidence via Median-of-Means under only finite second moments.',
            },
          ],
        },
        {
          id: 'check-concentration-synthesis',
          title: 'Diagnostic Check: Selecting Bounds in Production Systems',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.3',
          fragments: 0,
          takeaway:
            'Count-Min Sketch pairs Markov (pairwise hashing per row) with min-of-d exponential amplification; rare-event bounded sums favor Chernoff/Bernstein; heavy-tailed finite-variance means favor Median-of-Means.',
          visual: (
            <CheckQuestion
              scenario="You are sizing a Count-Min Sketch (CMS) to track heavy-hitter API keys across a stream of N events. You only want to use fast 2-universal (pairwise-independent) hash functions within each row, and you need additive error ≤ ε·N with failure probability ≤ δ = 10⁻⁶."
              prompt="Which combination of bounds justifies your CMS dimensions (width w, depth d)?"
              options={[
                {
                  id: 'a',
                  label: 'Apply Hoeffding within each row (w = ⌈2/ε²⌉) and a Union Bound across d rows',
                  detail: 'Each row averages independent hash collisions inside [0, 1].',
                },
                {
                  id: 'b',
                  label: 'Apply Chebyshev within each row (w = ⌈1/ε²⌉) and take the maximum across d rows',
                  detail: 'Pairwise hashing guarantees variance control, and max keeps the upper envelope.',
                },
                {
                  id: 'c',
                  label: 'Apply Markov within each row (w = ⌈e/ε⌉) and take the minimum across d = ⌈ln(1/δ)⌉ independent rows',
                  detail: 'Pairwise independence suffices for E[Z_j] ≤ N/w; non-negativity makes P(min ≥ εN) ≤ (1/e)^d.',
                },
                {
                  id: 'd',
                  label: 'Apply Multiplicative Chernoff inside a single row (d = 1, w = ⌈ln(1/δ)/ε⌉)',
                  detail: '2-universal hashes have finite MGFs, so one wide row already gives exp(-d) tails.',
                },
              ]}
              correctId="c"
              explanation="Within a single CMS row, collision error Z_j ≥ 0 is non-negative and only uses E[h_j(x) = h_j(y)] ≤ 1/w from pairwise independence, so Markov gives P(Z_j ≥ εN) ≤ 1/e when w = ⌈e/ε⌉. Because updates are non-negative, the query estimate â_x = min_j C[j, h_j(x)] fails only if ALL d independent rows fail simultaneously: (1/e)^d = e^(-d) ≤ δ for d = ⌈ln(1/δ)⌉ ≈ 14 rows for δ = 10⁻⁶."
            />
          ),
          notes: (
            <>
              <p>
                With Chapter 4 complete, you now hold the full ladder of probability concentration: Markov (first moment)
                → Chebyshev (second moment &amp; pairwise hashing) → MGF Chernoff &amp; Hoeffding (exponential tails for
                independent sums) → Bernstein, McDiarmid &amp; Median-of-Means (modern SOTA). Next in Chapter 5, we apply
                these tools to <strong>Markov Chains, Spectral Mixing Times, and Queueing Theory</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
