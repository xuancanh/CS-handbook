import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function RationalsVsRealsSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of the punctured rational number line missing square root of 2 against the complete real number line"
    >
      {/* Top: Rationals Q */}
      <rect x="18" y="16" width="724" height="86" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="36" y="40" fontSize="13" fontWeight="700" fill="var(--warn)">
        Rational Numbers (ℚ) — Dense, Yet Full of Invisible Holes
      </text>
      <line x1="60" y1="70" x2="700" y2="70" stroke="var(--warn)" strokeWidth="2.5" strokeDasharray="6 3" />
      {/* Rational ticks */}
      {[
        { x: 100, label: '1.0' },
        { x: 250, label: '1.4' },
        { x: 350, label: '1.41' },
        { x: 410, label: '1.414' },
        { x: 510, label: '1.415' },
        { x: 585, label: '1.42' },
        { x: 660, label: '1.5' },
      ].map((pt) => (
        <g key={pt.label}>
          <circle cx={pt.x} cy="70" r="4" fill="var(--warn)" />
          <text x={pt.x} y="91" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {pt.label}
          </text>
        </g>
      ))}
      {/* Hole at sqrt(2) */}
      <circle cx="460" cy="70" r="8" fill="var(--bg-stage)" stroke="var(--danger)" strokeWidth="2.5" />
      <text x="460" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Missing: √2 ∉ ℚ
      </text>

      {/* Bottom: Reals R */}
      <rect x="18" y="122" width="724" height="86" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="36" y="146" fontSize="13" fontWeight="700" fill="var(--ok)">
        Real Numbers (ℝ) — Complete Continuum (Least Upper Bound Property)
      </text>
      <line x1="60" y1="176" x2="700" y2="176" stroke="var(--ok)" strokeWidth="3.5" />
      <line x1="60" y1="176" x2="460" y2="176" stroke="var(--accent)" strokeWidth="5.5" opacity="0.65" />
      <circle cx="460" cy="176" r="7" fill="var(--ok)" stroke="var(--bg-stage)" strokeWidth="2" />
      <text x="255" y="165" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--accent)">
        Set S = &#123; x ∈ ℝ : x² &lt; 2 &#125;
      </text>
      <text x="460" y="198" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        sup(S) = √2 ∈ ℝ (Every hole sealed!)
      </text>
      <text x="595" y="165" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Upper bounds: x ≥ √2
      </text>
    </svg>
  );
}

function EpsilonDeltaDiagramSvg() {
  return (
    <svg
      viewBox="0 0 760 280"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Geometric epsilon-delta corridor diagram showing how choosing delta forces curve values inside L plus or minus epsilon"
    >
      {/* Background panel */}
      <rect x="16" y="12" width="728" height="256" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />

      {/* Axes */}
      <line x1="88" y1="226" x2="540" y2="226" stroke="var(--text-faint)" strokeWidth="1.5" />
      <line x1="88" y1="30" x2="88" y2="226" stroke="var(--text-faint)" strokeWidth="1.5" />

      {/* Epsilon horizontal band */}
      <rect x="88" y="88" width="440" height="80" fill="var(--ok-soft)" opacity="0.9" />
      <line x1="88" y1="88" x2="528" y2="88" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="5 3" />
      <line x1="88" y1="168" x2="528" y2="168" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="5 3" />
      <line x1="88" y1="128" x2="528" y2="128" stroke="var(--ok)" strokeWidth="1.4" />

      {/* Delta vertical band */}
      <rect x="260" y="34" width="110" height="192" fill="var(--accent-soft)" opacity="0.72" />
      <line x1="260" y1="34" x2="260" y2="226" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="5 3" />
      <line x1="370" y1="34" x2="370" y2="226" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="5 3" />
      <line x1="315" y1="34" x2="315" y2="226" stroke="var(--accent)" strokeWidth="1.4" />

      {/* Safe rectangle */}
      <rect x="260" y="88" width="110" height="80" fill="none" stroke="var(--purple)" strokeWidth="2.4" />

      {/* Curve passing cleanly through left/right walls inside safe box */}
      <path
        d="M 118 206 C 200 185, 250 160, 315 128 C 370 100, 425 70, 512 42"
        fill="none"
        stroke="var(--text)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Punctured point (c, L) */}
      <circle cx="315" cy="128" r="6" fill="var(--bg-stage)" stroke="var(--danger)" strokeWidth="2.4" />

      {/* Y-axis annotations */}
      <text x="80" y="92" textAnchor="end" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--ok)">L + ε</text>
      <text x="80" y="132" textAnchor="end" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">L</text>
      <text x="80" y="172" textAnchor="end" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--ok)">L − ε</text>

      {/* X-axis annotations */}
      <text x="260" y="244" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--accent)">c − δ</text>
      <text x="315" y="246" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">c</text>
      <text x="370" y="244" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--accent)">c + δ</text>

      {/* Legend callouts on right */}
      <rect x="556" y="42" width="170" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="568" y="64" fontSize="11.5" fontWeight="700" fill="var(--ok)">1. Adversary sets ε</text>
      <text x="568" y="82" fontSize="10.5" fill="var(--text-secondary)">Horizontal target corridor</text>

      <rect x="556" y="112" width="170" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="568" y="134" fontSize="11.5" fontWeight="700" fill="var(--accent)">2. You respond with δ</text>
      <text x="568" y="152" fontSize="10.5" fill="var(--text-secondary)">Vertical window around c</text>

      <rect x="556" y="182" width="170" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="568" y="204" fontSize="11.5" fontWeight="700" fill="var(--purple)">3. Check: 0 &lt; |x − c| &lt; δ</text>
      <text x="568" y="222" fontSize="10.5" fill="var(--text-secondary)">Hole at x = c is ignored!</text>
    </svg>
  );
}

function SqueezeTheoremSvg() {
  return (
    <svg
      viewBox="0 0 740 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Squeeze theorem sandwiching oscillating function x squared sin(1/x) between negative x squared and positive x squared"
    >
      <rect x="16" y="12" width="708" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Axes */}
      <line x1="60" y1="100" x2="680" y2="100" stroke="var(--text-faint)" strokeWidth="1.2" />
      <line x1="370" y1="24" x2="370" y2="176" stroke="var(--text-faint)" strokeWidth="1.2" />
      {/* Upper envelope +x^2 */}
      <path d="M 100 28 Q 370 172 640 28" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeDasharray="6 4" />
      {/* Lower envelope -x^2 */}
      <path d="M 100 172 Q 370 28 640 172" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="6 4" />
      {/* Sandwiched curve */}
      <path
        d="M 120 40 C 170 165, 220 42, 260 130 C 290 66, 315 118, 336 86 C 350 108, 360 95, 370 100 C 380 105, 390 92, 404 114 C 425 82, 450 134, 480 70 C 520 158, 570 35, 620 160"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.6"
      />
      <circle cx="370" cy="100" r="5" fill="var(--danger)" stroke="var(--bg-stage)" strokeWidth="1.8" />
      <text x="128" y="34" fontSize="11.5" fontWeight="700" fill="var(--ok)">Upper guard: h(x) = +x²</text>
      <text x="128" y="176" fontSize="11.5" fontWeight="700" fill="var(--accent)">Lower guard: g(x) = −x²</text>
      <text x="530" y="54" fontSize="11.5" fontWeight="700" fill="var(--purple)">f(x) = x² sin(1/x)</text>
      <text x="384" y="116" fontSize="11" fontWeight="700" fill="var(--danger)">Pinched to L = 0</text>
    </svg>
  );
}

export const realNumbersAndLimitsTopic: Topic = {
  id: 'real-numbers-and-limits',
  number: '1.1',
  title: 'Completeness of ℝ & Formal ε–δ Limits',
  summary:
    'Why rational numbers leave invisible gaps, the Least Upper Bound property of ℝ, intuitive-to-formal ε–δ limits, algebraic limit laws, the Squeeze Theorem, and how to prove a limit does not exist.',
  status: 'ready',
  sections: [
    {
      id: 'calc-01-completeness-of-reals',
      number: '1.1.1',
      title: 'Completeness of the Real Line',
      depth: 'concept',
      summary:
        'Motivating gaps in ℚ, plain-English vocabulary for upper bounds and supremum, hand-worked nested approximations of √2, and the completeness axiom of ℝ.',
      terms: ['Completeness Axiom', 'Supremum (sup)', 'Infimum (inf)', 'Archimedean Property', 'Dedekind Cut'],
      slides: [
        {
          id: 'calc-01-reals-primer',
          title: 'Why Fractions Are Not Enough for Calculus',
          subtitle: 'Before taking a single limit, we need a number line with zero missing points.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Calculus breaks on rational numbers alone because smooth curves can jump straight through an irrational hole like √2.',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>
                  Imagine plotting <MathFormula tex="f(x) = x^2 - 2" /> using only fractions{' '}
                  <MathFormula tex="\mathbb{Q}" />. At <MathFormula tex="x = 1" />, the output is{' '}
                  <strong>−1</strong> (negative). At <MathFormula tex="x = 2" />, the output is{' '}
                  <strong>+2</strong> (positive). Yet there is <em>no fraction</em>{' '}
                  <MathFormula tex="p/q" /> with <MathFormula tex="(p/q)^2 = 2" />! Without plugging
                  these invisible holes, a curve can cross from below zero to above zero without ever
                  hitting zero.
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Number Sets</div>
                    <div style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                      <MathFormula tex="\mathbb{N}" /> = counting (1, 2, 3…)
                      <br />
                      <MathFormula tex="\mathbb{Z}" /> = integers (…−1, 0, 1…)
                      <br />
                      <MathFormula tex="\mathbb{Q}" /> = fractions <MathFormula tex="p/q,\ q \neq 0" />
                      <br />
                      <MathFormula tex="\mathbb{R}" /> = full continuous line (reals)
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Upper Bound &amp; sup</div>
                    <div style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                      A number <strong>M</strong> is an <em>upper bound</em> of set <strong>S</strong> if{' '}
                      <MathFormula tex="s \le M" /> for every <MathFormula tex="s \in S" />.
                      <br />
                      <strong>sup(S)</strong> (supremum) is the <em>smallest possible</em> upper bound — the tightest ceiling.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Completeness</div>
                    <div style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                      A number system is <strong>complete</strong> if every non-empty set with an upper
                      bound has its tightest ceiling <em>inside</em> the system itself — zero missing points.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <strong>Quick Quantifier Key (used throughout Calculus):</strong>{' '}
                    <MathFormula tex="\forall" /> means &ldquo;for every&rdquo;,{' '}
                    <MathFormula tex="\exists" /> means &ldquo;there exists at least one&rdquo;,{' '}
                    <MathFormula tex="\in" /> means &ldquo;belongs to&rdquo;, and{' '}
                    <MathFormula tex="|a - b|" /> is the non-negative distance between{' '}
                    <MathFormula tex="a" /> and <MathFormula tex="b" /> on the number line.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every theorem in calculus — limits, the Intermediate Value Theorem, derivatives, and integrals — quietly assumes the number line has <strong>no gaps</strong>. Fractions (<MathFormula tex="\mathbb{Q}" />) feel crowded because between any two fractions lies their midpoint. Surprisingly, that density is not enough: <MathFormula tex="\sqrt{2}" />, <MathFormula tex="\pi" />, and <MathFormula tex="e" /> are all missing from <MathFormula tex="\mathbb{Q}" />.
              </p>
              <p>
                To keep everything self-contained, memorize just three words from this slide: an <strong>upper bound</strong> is any ceiling above a set, the <strong>supremum</strong> (written <MathFormula tex="\sup" />) is the lowest such ceiling, and <strong>completeness</strong> promises that ceiling actually exists as a real number.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-reals-diagram',
          title: 'Visualizing the Gap: Punctured ℚ vs. Complete ℝ',
          subtitle: 'Every bounded non-empty subset of ℝ has a tightest ceiling sitting inside ℝ.',
          tag: 'Visual Mental Model',
          visual: <RationalsVsRealsSvg />,
          notes: (
            <div>
              <p>
                Walk through the two strips from left to right. In the <strong>top amber strip</strong>, we march upward through fractions whose squares stay below 2: <code>1.0</code>, <code>1.4</code>, <code>1.41</code>, <code>1.414</code>. Every step gets closer to the ceiling, yet the exact spot marked by the hollow red ring (<MathFormula tex="\sqrt{2}" />) does not belong to <MathFormula tex="\mathbb{Q}" />. There is no smallest rational upper bound!
              </p>
              <p>
                Now look at the <strong>bottom green strip</strong>. The real line <MathFormula tex="\mathbb{R}" /> seals every irrational gap. For the set <MathFormula tex="S = \{x \in \mathbb{R} : x^2 &lt; 2\}" />, the blue highlight stops flush against the filled green dot <MathFormula tex="\sup(S) = \sqrt{2}" />. Notice that <strong>supremum does not have to belong to S</strong> — here <MathFormula tex="\sqrt{2} \notin S" /> because <MathFormula tex="(\sqrt{2})^2 = 2" /> is not strictly less than 2 — yet <MathFormula tex="\sup(S)" /> still lives inside <MathFormula tex="\mathbb{R}" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-sqrt2-worked',
          title: 'Worked by Hand: Trapping √2 with Nested Intervals',
          subtitle: 'Watch rational approximations squeeze an irrational ceiling down to three decimals.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Proving √2 Exists as sup(S) via Small-Number Squaring"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define the lower set S and check it is bounded',
                  tex: 'S = \\{x \\in \\mathbb{R} : x > 0 \\text{ and } x^2 < 2\\}, \\qquad 1 \\in S, \\; 2 \\text{ is an upper bound}',
                  note: 'Since 1² = 1 < 2, S is non-empty. Since every x ≥ 2 satisfies x² ≥ 4 > 2, M = 2 sits above all of S.',
                },
                {
                  label: 'Narrow by tenths and hundredths by hand',
                  tex: '1.4^2 = 1.96 < 2 < 2.25 = 1.5^2 \\implies 1.41^2 = 1.9881 < 2 < 2.0164 = 1.42^2',
                  note: 'At every decimal digit, the gap width shrinks by a factor of 10: [1, 2] → [1.4, 1.5] → [1.41, 1.42] → [1.414, 1.415].',
                },
                {
                  label: 'Invoke Completeness to name the ceiling α',
                  tex: '\\alpha := \\sup(S) \\in \\mathbb{R}, \\qquad \\text{claim: } \\alpha^2 = 2',
                  note: 'Completeness hands us α without constructing it digit by digit forever. Now eliminate α² < 2 and α² > 2.',
                },
                {
                  label: 'Rule out α² < 2 (contradiction with upper bound)',
                  tex: '\\text{If } \\alpha^2 < 2,\\; \\text{pick } 0 < h < 1 \\text{ with } h < \\frac{2 - \\alpha^2}{2\\alpha + 1} \\implies (\\alpha + h)^2 = \\alpha^2 + 2\\alpha h + h^2 < \\alpha^2 + (2\\alpha+1)h < 2',
                  note: 'That puts α + h inside S, contradicting that α is an upper bound! Symmetric logic rules out α² > 2. Thus α² = 2.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Step through this derivation slowly. In step 2, verify the arithmetic yourself: <MathFormula tex="1.4 \times 1.4 = 1.96" /> and <MathFormula tex="1.41 \times 1.41 = 1.9881" />. Notice how <MathFormula tex="h^2 &lt; h" /> whenever <MathFormula tex="0 &lt; h &lt; 1" /> — that tiny trick replaces messy quadratic terms with the linear bound <MathFormula tex="(2\alpha + 1)h" />.
              </p>
              <p>
                That exact pattern — <em>choose a tiny positive nudge h that beats a linear error term</em> — is the core muscle you will use in every <MathFormula tex="\varepsilon" />–<MathFormula tex="\delta" /> limit proof next.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-completeness-axioms',
          title: 'Formal Completeness Properties & Retrieval Check',
          subtitle: 'Three immediate consequences of the Least Upper Bound Axiom that power all of analysis.',
          tag: 'Formal Theory',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Least Upper Bound Axiom</div>
                  <MathFormula tex="S \neq \emptyset,\ S \text{ bounded above} \implies \exists\,\sup(S) \in \mathbb{R}" display />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Flipping signs gives the Greatest Lower Bound (<MathFormula tex="\inf(S)" />) for sets bounded below.
                    <br />
                    <strong>Variables:</strong> <MathFormula tex="S \subseteq \mathbb{R}" /> is any non-empty subset.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Archimedean Property &amp; Density</div>
                  <MathFormula tex="\forall\,x \in \mathbb{R},\ \exists\,n \in \mathbb{N} \text{ s.t. } n > x" display />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Equivalently, for any <MathFormula tex="\varepsilon &gt; 0" />, <MathFormula tex="1/n &lt; \varepsilon" /> for large <MathFormula tex="n" />. Between any <MathFormula tex="a &lt; b" />, there is always a rational <MathFormula tex="q \in \mathbb{Q}" />.
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="Consider the open interval S = { x ∈ ℝ : 0 ≤ x < 5 }. Which statement about its supremum (sup) and maximum (max) is TRUE?"
                options={[
                  { id: 'a', label: 'sup(S) = 5 and max(S) = 5', detail: 'Both equal the right endpoint.' },
                  { id: 'b', label: 'sup(S) = 5, while max(S) does not exist', detail: '5 is the tightest upper bound, but 5 ∉ S.' },
                  { id: 'c', label: 'sup(S) = 4.999 and max(S) = 4.999', detail: 'Stop just before 5.' },
                  { id: 'd', label: 'Neither sup(S) nor max(S) exists', detail: 'Open intervals cannot have upper bounds.' },
                ]}
                correctId="b"
                explanation="The maximum must belong to S. For any x ∈ S, the midpoint (x + 5)/2 is strictly larger and still in S, so no max exists. However, 5 is the least upper bound, so sup(S) = 5 exists in ℝ."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                A frequent beginner trap is confusing <strong>supremum</strong> with <strong>maximum</strong>. When a set contains its tightest ceiling (like <MathFormula tex="[0, 5]" />), the two agree: <MathFormula tex="\max = \sup = 5" />. When the endpoint is excluded (like <MathFormula tex="[0, 5)" />), <MathFormula tex="\max" /> fails to exist, yet <MathFormula tex="\sup" /> still equals <MathFormula tex="5" />.
              </p>
              <p>
                The <strong>Archimedean property</strong> rules out &ldquo;infinitely large&rdquo; or &ldquo;infinitesimal&rdquo; real numbers: no matter how tiny your error tolerance <MathFormula tex="\varepsilon &gt; 0" /> is, taking a big enough integer <MathFormula tex="n" /> forces <MathFormula tex="1/n &lt; \varepsilon" />.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'calc-01-epsilon-delta-limits',
      number: '1.1.2',
      title: 'From Intuition to Formal ε–δ Limits',
      depth: 'mechanism',
      summary:
        'Turning &ldquo;approaches L&rdquo; into an airtight adversary game, hand-worked linear and quadratic ε–δ proofs, limit laws, the Squeeze Theorem, and negating limits for oscillatory functions.',
      terms: ['ε–δ Definition', 'Punctured Neighborhood', 'Squeeze Theorem', 'One-Sided Limit', 'Indeterminate Form 0/0'],
      slides: [
        {
          id: 'calc-01-limit-primer',
          title: 'Limits: What a Function Aims For, Even at a Hole',
          subtitle: 'Evaluating f(c) directly can crash with 0/0 — a limit inspects every neighbor near c instead.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'A limit depends ONLY on inputs strictly near c, never on the value f(c) itself.',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>
                  Consider <MathFormula tex="f(x) = \frac{x^2 - 1}{x - 1}" />. Plugging in{' '}
                  <MathFormula tex="x = 1" /> yields <MathFormula tex="\frac{0}{0}" /> (undefined!). Yet at{' '}
                  <MathFormula tex="x = 0.99" />, <MathFormula tex="f(0.99) = 1.99" />, and at{' '}
                  <MathFormula tex="x = 1.001" />, <MathFormula tex="f(1.001) = 2.001" />. How do we make
                  &ldquo;gets arbitrarily close to 2&rdquo; mathematically bulletproof?
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-4">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>ε (epsilon)</div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                      Positive output tolerance (<MathFormula tex="\varepsilon &gt; 0" />). Think: &ldquo;how close to target <MathFormula tex="L" /> must <MathFormula tex="f(x)" /> land?&rdquo;
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>δ (delta)</div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                      Positive input radius (<MathFormula tex="\delta &gt; 0" />). Think: &ldquo;how tightly around <MathFormula tex="c" /> must we keep <MathFormula tex="x" />?&rdquo;
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Punctured Window</div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                      <MathFormula tex="0 < |x - c| < \delta" />. The left side <MathFormula tex="0 &lt;" /> deliberately <strong>skips</strong> <MathFormula tex="x = c" />!
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Target Limit L</div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                      <MathFormula tex="\lim_{x \to c} f(x) = L" /> means: no matter how tiny <MathFormula tex="\varepsilon" /> is, a working <MathFormula tex="\delta" /> exists.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <MathFormula
                    tex="\lim_{x \to c} f(x) = L \iff \forall\,\varepsilon > 0,\ \exists\,\delta > 0 \text{ such that } 0 < |x - c| < \delta \implies |f(x) - L| < \varepsilon"
                    display
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    <strong>Read aloud:</strong> &ldquo;For every output tolerance <MathFormula tex="\varepsilon &gt; 0" />, I can find an input radius <MathFormula tex="\delta &gt; 0" /> so that any <MathFormula tex="x" /> within <MathFormula tex="\delta" /> of <MathFormula tex="c" /> (excluding <MathFormula tex="c" /> itself) outputs within <MathFormula tex="\varepsilon" /> of <MathFormula tex="L" />.&rdquo;
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of <MathFormula tex="\varepsilon" />–<MathFormula tex="\delta" /> as a two-player challenge game. <strong>Player 1 (the skeptic)</strong> names any tiny positive tolerance <MathFormula tex="\varepsilon" /> — say <MathFormula tex="0.01" />, then <MathFormula tex="0.0001" />. <strong>Player 2 (you)</strong> must reply with a positive input radius <MathFormula tex="\delta" /> (which is allowed to depend on <MathFormula tex="\varepsilon" /> and <MathFormula tex="c" />!) that keeps every nearby output inside the band <MathFormula tex="(L - \varepsilon,\ L + \varepsilon)" />.
              </p>
              <p>
                Notice the strict inequality <MathFormula tex="0 &lt; |x - c|" />. That single zero is what makes <MathFormula tex="(x^2 - 1)/(x - 1)" /> have limit 2 even though plugging in <MathFormula tex="x = 1" /> fails. Because <MathFormula tex="x \neq c" />, we are legally allowed to cancel <MathFormula tex="(x - 1)" />!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-ed-diagram',
          title: 'The Geometric ε–δ Corridor Game',
          subtitle: 'First draw the horizontal target band (ε), then squeeze the vertical window (δ) until the curve stays inside.',
          tag: 'Visual Mental Model',
          visual: <EpsilonDeltaDiagramSvg />,
          notes: (
            <div>
              <p>
                Read the three numbered boxes on the right alongside the graph:
              </p>
              <ol>
                <li><strong>Green horizontal band (<MathFormula tex="L \pm \varepsilon" />):</strong> The skeptic locks this height first. Your curve must not exit through the top or bottom edge inside your chosen window.</li>
                <li><strong>Blue vertical band (<MathFormula tex="c \pm \delta" />):</strong> You control this width. Shrinking <MathFormula tex="\delta" /> pulls the vertical walls inward until the curve only enters and exits through the left and right edges of the purple box.</li>
                <li><strong>Hollow red circle at <MathFormula tex="(c, L)" />:</strong> Even if <MathFormula tex="f(c)" /> is missing or jumped off to <MathFormula tex="y = 999" />, the limit still equals <MathFormula tex="L" /> because the center line <MathFormula tex="x = c" /> is excluded by <MathFormula tex="0 &lt; |x - c|" />.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'calc-01-ed-worked',
          title: 'Worked by Hand: Linear & Quadratic ε–δ Proofs',
          subtitle: 'Why quadratic proofs add a preliminary clamp (δ ≤ 1) before dividing by the slope.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="Example A: lim_{x→1} (2x + 1) = 3"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Test with ε = 0.2 first',
                      tex: '|(2x+1) - 3| = 2|x - 1| < 0.2 \\implies |x - 1| < 0.1',
                      note: 'So δ = 0.1 keeps f(x) within 0.2 of 3.',
                    },
                    {
                      label: 'Generalize for any ε > 0',
                      tex: '\\text{Choose } \\delta = \\frac{\\varepsilon}{2} > 0',
                      note: 'If 0 < |x − 1| < ε/2, multiply both sides by 2:',
                    },
                    {
                      label: 'Verify forward implication',
                      tex: '|f(x) - 3| = 2|x - 1| < 2\\left(\\frac{\\varepsilon}{2}\\right) = \\varepsilon',
                      note: 'Done! Constant slope gives a clean single-formula δ.',
                    },
                  ]}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="Example B: lim_{x→2} x² = 4"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Factor out |x − 2|',
                      tex: '|x^2 - 4| = |x + 2| \\cdot |x - 2|',
                      note: 'UnlikeExample A, the multiplier |x + 2| depends on x!',
                    },
                    {
                      label: 'Cap δ ≤ 1 to bound |x + 2|',
                      tex: '|x - 2| < 1 \\implies 1 < x < 3 \\implies 3 < x + 2 < 5',
                      note: 'By restricting x to (1, 3), the extra factor is guaranteed < 5.',
                    },
                    {
                      label: 'Combine both caps with min',
                      tex: '\\delta := \\min\\!\\left(1,\\ \\frac{\\varepsilon}{5}\\right) \\implies |x^2 - 4| < 5 \\cdot \\frac{\\varepsilon}{5} = \\varepsilon',
                      note: 'Using min ensures BOTH |x − 2| < 1 and |x − 2| < ε/5 hold simultaneously.',
                    },
                  ]}
                />
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the universal <strong>scratch-work-then-proof</strong> recipe. In Example B, you never want <MathFormula tex="\delta" /> to depend on <MathFormula tex="x" /> (that would be circular, because <MathFormula tex="\delta" /> must work for <em>all</em> <MathFormula tex="x" /> in the window). By capping <MathFormula tex="\delta \le 1" /> first, we freeze <MathFormula tex="x \in (1, 3)" />, which bounds <MathFormula tex="|x + 2| &lt; 5" /> uniformly.
              </p>
              <p>
                Quick check with concrete numbers: if <MathFormula tex="\varepsilon = 0.5" />, our formula picks <MathFormula tex="\delta = \min(1, 0.1) = 0.1" />. At the steepest edge <MathFormula tex="x = 2.1" />, <MathFormula tex="|2.1^2 - 4| = |4.41 - 4| = 0.41 &lt; 0.5" />. Safe!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-squeeze-and-laws',
          title: 'Limit Laws, One-Sided Limits & the Squeeze Theorem',
          subtitle: 'Algebraic shortcuts work once component limits exist; Squeeze handles wild oscillations pinned between clean curves.',
          tag: 'Core Theorems',
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <SqueezeTheoremSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Algebraic Limit Laws</div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.55 }}>
                    If <MathFormula tex="\lim_{x\to c} f = L" /> and <MathFormula tex="\lim_{x\to c} g = M" /> both exist finitely:
                    <br />• Sum/Diff: <MathFormula tex="\lim(f \pm g) = L \pm M" />
                    <br />• Product: <MathFormula tex="\lim(f \cdot g) = L \cdot M" />
                    <br />• Quotient: <MathFormula tex="\lim(f/g) = L/M" /> <strong>only when</strong> <MathFormula tex="M \neq 0" />!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Squeeze Theorem &amp; Famous Limit</div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.55 }}>
                    If <MathFormula tex="g(x) \le f(x) \le h(x)" /> near <MathFormula tex="c" /> and{' '}
                    <MathFormula tex="\lim_{x\to c} g = \lim_{x\to c} h = L" />, then{' '}
                    <MathFormula tex="\lim_{x\to c} f = L" />.
                    <br />
                    From <MathFormula tex="\cos x \le \frac{\sin x}{x} \le 1" /> on the unit circle, we prove{' '}
                    <MathFormula tex="\lim_{x\to 0}\frac{\sin x}{x} = 1" />.
                  </div>
                </div>
              </div>
              <Callout kind="invariant" title="Two-Sided Existence Criterion &amp; Quantifier Order Trap">
                <div style={{ fontSize: '0.83rem' }}>
                  A two-sided limit <MathFormula tex="\lim_{x\to c} f(x) = L" /> exists <strong>if and only if</strong> both one-sided limits agree: <MathFormula tex="\lim_{x\to c^-} f = \lim_{x\to c^+} f = L" />. Also, never swap <MathFormula tex="\forall\varepsilon\ \exists\delta" /> to <MathFormula tex="\exists\delta\ \forall\varepsilon" /> — requiring a single <MathFormula tex="\delta" /> to beat every <MathFormula tex="\varepsilon" /> forces <MathFormula tex="f(x) \equiv L" /> identically on the whole punctured window!
                </div>
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                In the Squeeze diagram, <MathFormula tex="f(x) = x^2 \sin(1/x)" /> oscillates infinitely often near zero — so <MathFormula tex="\lim_{x\to 0} \sin(1/x)" /> does <strong>not</strong> exist. Yet multiplying by <MathFormula tex="x^2" /> traps it between <MathFormula tex="-x^2" /> and <MathFormula tex="+x^2" />, which both pinch cleanly to <MathFormula tex="0" />. You cannot apply the Product Law here (since <MathFormula tex="\lim \sin(1/x)" /> fails to exist), so Squeeze saves the day.
              </p>
              <p>
                Remember the quotient caveat too: if denominator limit <MathFormula tex="M = 0" />, the form <MathFormula tex="0/0" /> is <em>indeterminate</em> (it might converge to anything, or diverge), while <MathFormula tex="c/0" /> with <MathFormula tex="c \neq 0" /> diverges to <MathFormula tex="\pm\infty" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-01-dne-and-check',
          title: 'Proving a Limit Does Not Exist & Retrieval Check',
          subtitle: 'Negate ∀ε ∃δ into ∃ε ∀δ: exhibit a bad ε and two nearby sequences pulling toward different values.',
          tag: 'Proof Strategy & Check',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Negating the Limit Definition (Sequential Criterion)</div>
                <MathFormula
                  tex="\exists\,\varepsilon_0 > 0 \text{ such that } \forall\,\delta > 0,\ \exists\,x \text{ with } 0 < |x - c| < \delta \text{ and } |f(x) - L| \ge \varepsilon_0"
                  display
                />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Classic Example — Topologist&apos;s Sine Curve <MathFormula tex="f(x) = \sin(1/x)" /> as <MathFormula tex="x \to 0" />:</strong>
                  <br />• Sequence 1: <MathFormula tex="x_n = \frac{1}{2\pi n + \pi/2} \to 0 \implies f(x_n) = +1" />.
                  <br />• Sequence 2: <MathFormula tex="y_n = \frac{1}{2\pi n + 3\pi/2} \to 0 \implies f(y_n) = -1" />.
                  <br />No candidate <MathFormula tex="L" /> can stay within <MathFormula tex="\varepsilon_0 = 0.5" /> of both <MathFormula tex="+1" /> and <MathFormula tex="-1" /> simultaneously, so the limit does not exist!
                </div>
              </div>

              <CheckQuestion
                prompt="You know lim_{x→0} x² = 0, and you want to find lim_{x→0} [x² · sin(1/x)]. Which justification is rigorously valid?"
                options={[
                  { id: 'a', label: 'Apply the Product Law: 0 · lim sin(1/x) = 0', detail: 'Zero times anything equals zero.' },
                  { id: 'b', label: 'Substitute x = 0 directly into the expression', detail: 'Evaluate 0² · sin(1/0).' },
                  { id: 'c', label: 'Apply the Squeeze Theorem using −x² ≤ x² sin(1/x) ≤ x²', detail: 'Since |sin(1/x)| ≤ 1 for all x ≠ 0, both envelopes converge to 0.' },
                  { id: 'd', label: 'The limit does not exist because sin(1/x) oscillates forever', detail: 'Oscillation always destroys limits.' },
                ]}
                correctId="c"
                explanation="The Product Law requires BOTH factor limits to exist finitely; lim sin(1/x) does not exist, so option (a) is invalid. Option (b) divides by zero. Because −1 ≤ sin(1/x) ≤ 1 for all x ≠ 0, multiplying by x² ≥ 0 sandwiches the function between −x² and +x², both tending to 0."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorize the <strong>two-sequence kill shot</strong>: whenever you suspect <MathFormula tex="\lim_{x\to c} f(x)" /> fails to exist, just produce two sequences <MathFormula tex="x_n \to c" /> and <MathFormula tex="y_n \to c" /> (with <MathFormula tex="x_n, y_n \neq c" />) whose outputs <MathFormula tex="f(x_n)" /> and <MathFormula tex="f(y_n)" /> settle on two different numbers. For <MathFormula tex="\lfloor x \rfloor" /> at <MathFormula tex="x = 1" />, take <MathFormula tex="x_n = 1 - 1/n \to 1^-" /> (outputs <MathFormula tex="0" />) and <MathFormula tex="y_n = 1 + 1/n \to 1^+" /> (outputs <MathFormula tex="1" />). Done in two lines!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
