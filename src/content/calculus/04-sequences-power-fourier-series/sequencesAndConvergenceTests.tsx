import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function MonotoneSequenceSvg() {
  const pts = [
    { n: 1, v: 1.0 },
    { n: 2, v: 1.732 },
    { n: 3, v: 1.932 },
    { n: 4, v: 1.983 },
    { n: 5, v: 1.996 },
    { n: 6, v: 1.999 },
  ];
  const toX = (n: number) => 80 + (n - 1) * 108;
  const toY = (v: number) => 176 - ((v - 0.7) / 1.5) * 136;

  return (
    <svg
      viewBox="0 0 740 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Monotone increasing bounded sequence converging toward ceiling L equals 2"
    >
      <rect x="14" y="12" width="712" height="181" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <line x1="60" y1={toY(2.0)} x2="680" y2={toY(2.0)} stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="6 4" />
      <text x="688" y={toY(2.0) + 4} fontSize="11" fontWeight="700" fill="var(--ok)">L=2</text>
      <line x1="60" y1="176" x2="680" y2="176" stroke="var(--text-faint)" strokeWidth="1.2" />
      {pts.map((p, i) => (
        <g key={p.n}>
          {i > 0 && (
            <line
              x1={toX(pts[i - 1].n)}
              y1={toY(pts[i - 1].v)}
              x2={toX(p.n)}
              y2={toY(p.v)}
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
          )}
          <circle cx={toX(p.n)} cy={toY(p.v)} r="5.5" fill="var(--accent)" stroke="var(--bg-stage)" strokeWidth="1.8" />
          <text x={toX(p.n)} y="191" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">n={p.n}</text>
          <text x={toX(p.n)} y={toY(p.v) - 11} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{p.v.toFixed(3)}</text>
        </g>
      ))}
    </svg>
  );
}

export const sequencesAndConvergenceTestsTopic: Topic = {
  id: 'sequences-and-convergence-tests',
  number: '4.1',
  title: 'Sequences, Series Convergence Tests & Rearrangement Trap',
  summary:
    'Monotone convergence and Cauchy sequences in ℝ, partial sums and the harmonic trap, Ratio/Root/Integral/Alternating tests, and why conditionally convergent series break commutativity.',
  status: 'ready',
  sections: [
    {
      id: 'calc-04-sequences-cauchy',
      number: '4.1.1',
      title: 'Sequences, Monotone Convergence & Cauchy Criterion',
      depth: 'concept',
      summary:
        'Ordered infinite lists approaching a limit, why monotone bounded sequences always converge in ℝ, hand-worked nested radical limit, and the Cauchy criterion.',
      terms: ['Sequence (aₙ)', 'Monotone Convergence Theorem', 'Cauchy Sequence', 'Partial Sum Sₙ'],
      slides: [
        {
          id: 'calc-04-seq-primer',
          title: 'Sequences: Stepping Toward a Limit One Index at a Time',
          subtitle: 'Every infinite series is just a sequence of running totals — master sequences first!',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'In complete ℝ, any sequence that only moves up (and stays under a ceiling) or whose tail points cluster tightly together MUST converge.',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>
                  Imagine computing <MathFormula tex="L = \sqrt{2 + \sqrt{2 + \sqrt{2 + \cdots}}}" /> or checking whether an iterative solver converges even when you do <strong>not know the exact answer L in advance</strong>. How can we prove a limit exists without guessing <MathFormula tex="L" /> first?
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Sequence Limit (ε–N)</div>
                    <div style={{ fontSize: '0.79rem', lineHeight: 1.45 }}>
                      <MathFormula tex="a_n \to L" /> means for every <MathFormula tex="\varepsilon &gt; 0" />, there is a cutoff <MathFormula tex="N" /> with <MathFormula tex="|a_n - L| &lt; \varepsilon" /> for all <MathFormula tex="n \ge N" />.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Monotone Convergence</div>
                    <div style={{ fontSize: '0.79rem', lineHeight: 1.45 }}>
                      Non-decreasing + bounded above <MathFormula tex="\implies" /> converges to <MathFormula tex="\sup\{a_n\}" />! (Direct gift of Chapter 1 Completeness.)
                    </div>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Cauchy Criterion</div>
                    <div style={{ fontSize: '0.79rem', lineHeight: 1.45 }}>
                      <MathFormula tex="\forall\,\varepsilon &gt; 0,\ \exists\,N:\ m,n \ge N \implies |a_m - a_n| &lt; \varepsilon" />. Proves convergence <em>without knowing L</em>!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.82rem' }}>
                  <strong>Vital connection:</strong> In <MathFormula tex="\mathbb{Q}" />, the sequence <MathFormula tex="1, 1.4, 1.41, 1.414\dots" /> is Cauchy yet fails to converge in <MathFormula tex="\mathbb{Q}" />! In complete <MathFormula tex="\mathbb{R}" />, <strong>Cauchy ⟺ Convergent</strong>.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how Chapter 1&apos;s Completeness Axiom pays dividends again! Both the <strong>Monotone Convergence Theorem</strong> and the <strong>Cauchy Criterion</strong> let you prove an algorithm converges <em>before</em> solving for the exact limit value <MathFormula tex="L" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-04-mono-svg',
          title: 'Visualizing a Bounded Monotone Sequence Approaching 2',
          subtitle: 'Once you prove aₙ ≤ aₙ₊₁ ≤ 2, take the limit on both sides of the recurrence to solve for L.',
          tag: 'Visual Mental Model',
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <MonotoneSequenceSvg />
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.82rem', lineHeight: 1.55 }}>
                <strong>Recurrence:</strong> <MathFormula tex="a_1 = 1,\ a_{n+1} = \sqrt{2 + a_n}" />. By induction <MathFormula tex="a_n &lt; 2" /> and <MathFormula tex="a_{n+1} &gt; a_n" />, so <MathFormula tex="L = \lim a_n" /> exists! Now pass limits inside the continuous square root: <MathFormula tex="L = \sqrt{2 + L} \implies L^2 - L - 2 = 0 \implies (L-2)(L+1)=0 \implies L = 2" />.
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Warning:</strong> NEVER solve <MathFormula tex="L = \sqrt{2 + L}" /> <em>before</em> proving the limit exists! Applying the same trick blindly to <MathFormula tex="a_{n+1} = 2 a_n - 1" /> starting at <MathFormula tex="a_1 = 5" /> yields the fake answer <MathFormula tex="L = 1" />, even though the sequence explodes to <MathFormula tex="+\infty" />!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-04-cauchy-check',
          title: 'Sequential Continuity Trap & Retrieval Check',
          subtitle: 'Why consecutive terms shrinking |aₙ₊₁ − aₙ| → 0 is NOT enough to be Cauchy!',
          tag: 'Counterexample & Check',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <Callout kind="pitfall" title="Classic Counterexample: Harmonic Partial Sums Sₙ = ∑ 1/k">
                <div style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                  Adjacent gaps shrink to zero: <MathFormula tex="|S_{n+1} - S_n| = \frac{1}{n+1} \to 0" />. Yet comparing <MathFormula tex="S_{2n} - S_n = \frac{1}{n+1} + \dots + \frac{1}{2n} \ge n \cdot \frac{1}{2n} = \frac{1}{2}" /> fails Cauchy for <MathFormula tex="\varepsilon = 0.5" />! That is why you must check ALL pairs <MathFormula tex="m, n \ge N" />, not just neighbors.
                </div>
              </Callout>

              <CheckQuestion
                prompt="Which statement about a real sequence (aₙ) is GUARANTEED to be true?"
                options={[
                  { id: 'a', label: 'If |aₙ₊₁ − aₙ| → 0, then (aₙ) converges', detail: 'Adjacent differences vanish.' },
                  { id: 'b', label: 'If (aₙ) is increasing and bounded above, then (aₙ) converges in ℝ', detail: 'Monotone Convergence Theorem.' },
                  { id: 'c', label: 'If (aₙ) is bounded, then (aₙ) converges', detail: 'e.g. (−1)ⁿ is bounded.' },
                  { id: 'd', label: 'If aₙ → 0, then ∑ aₙ converges', detail: 'Term vanishes.' },
                ]}
                correctId="b"
                explanation="Option (b) is the Monotone Convergence Theorem (direct consequence of completeness of ℝ). Option (a) fails for Sₙ = ∑ 1/k (and √n!), option (c) fails for (−1)ⁿ, and option (d) fails for the harmonic series ∑ 1/n."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly option (a) and (d) warn you about the exact same trap: <strong>a step size shrinking to zero does not stop the cumulative sum from climbing to infinity!</strong> (Think of taking steps of <MathFormula tex="1/n" />: each step feels tiny, yet the harmonic series diverges like <MathFormula tex="\ln n" />.)
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'calc-04-convergence-tests',
      number: '4.1.2',
      title: 'Series Convergence Tests & Riemann Rearrangement Trap',
      depth: 'mechanism',
      summary:
        'Selecting the right convergence test (Integral, Ratio, Root, Alternating), hand-worked geometric & factorial tests, and absolute vs. conditional convergence.',
      terms: ['Absolute Convergence', 'Conditional Convergence', 'Ratio Test', 'Root Test', 'Alternating Series Test', 'Riemann Rearrangement'],
      slides: [
        {
          id: 'calc-04-tests-toolkit',
          title: 'Infinite Series Convergence Test Playbook',
          subtitle: 'Check the n-th term test first, then match the shape of aₙ to the fastest test.',
          tag: 'Decision Toolkit',
          visual: (
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  <div className="panel-box-title">1. n-th Term Test (Filter)</div>
                  If <MathFormula tex="a_n \not\to 0" />, series <strong>diverges immediately</strong>. If <MathFormula tex="a_n \to 0" />, inconclusive!
                </div>
                <div className="panel-box" style={{ minWidth: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  <div className="panel-box-title">2. Integral &amp; p-Series Test</div>
                  <MathFormula tex="\sum 1/n^p" /> converges <MathFormula tex="\iff p &gt; 1" />. Matches Chapter 3&apos;s improper integral!
                </div>
                <div className="panel-box" style={{ minWidth: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  <div className="panel-box-title">3. Ratio Test (Factorials / Powers)</div>
                  <MathFormula tex="L = \lim \left|\frac{a_{n+1}}{a_n}\right|" />: <MathFormula tex="L &lt; 1" /> conv. abs., <MathFormula tex="L &gt; 1" /> div., <MathFormula tex="L = 1" /> inconclusive!
                </div>
                <div className="panel-box" style={{ minWidth: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  <div className="panel-box-title">4. Root &amp; Alternating (Leibniz)</div>
                  Root: <MathFormula tex="L = \limsup |a_n|^{1/n}" /> (beats Ratio for <MathFormula tex="n" />-th powers).
                  <br />Alternating <MathFormula tex="\sum (-1)^n b_n" />: <MathFormula tex="b_n \downarrow 0 \implies" /> converges with error <MathFormula tex="\le b_{N+1}" />!
                </div>
              </div>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.81rem' }}>
                <strong>Geometric Series Anchor:</strong> <MathFormula tex="\sum_{k=0}^{\infty} ar^k = \frac{a}{1 - r}" /> converges <strong>iff</strong> <MathFormula tex="|r| &lt; 1" />. Notice both the Ratio and Root tests literally compare your tail against a geometric series!
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorize this instant routing rule: see <strong>factorials or exponentials</strong>? Reach for the <strong>Ratio Test</strong>. See an <strong>outer n-th power</strong> like <MathFormula tex="(2n/(3n+1))^n" />? Reach for the <strong>Root Test</strong>. See <strong>pure rational powers</strong> like <MathFormula tex="n/(n^3+1)" />? Both Ratio and Root give <MathFormula tex="L = 1" /> (useless!), so use <strong>Limit Comparison</strong> against <MathFormula tex="1/n^2" />.
              </p>
            </div>
          ),
        },
        {
          id: 'calc-04-ratio-worked',
          title: 'Worked by Hand: Ratio Test on eˣ & Alternating Error',
          subtitle: 'Proving ∑ xⁿ/n! converges everywhere on ℝ, and bounding ln(2) to 1% accuracy.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Ratio Test for ∑ xⁿ/n! and Alternating Bound on ln(2)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Set up the Ratio Test for aₙ = xⁿ / n! (x ≠ 0)',
                  tex: '\\left|\\frac{a_{n+1}}{a_n}\\right| = \\left|\\frac{x^{n+1}}{(n+1)!} \\cdot \\frac{n!}{x^n}\\right| = \\frac{|x|}{n + 1}',
                  note: 'Factorials telescope beautifully: n! / (n+1)! = 1 / (n+1).',
                },
                {
                  label: 'Take n → ∞ for ANY fixed real x',
                  tex: 'L = \\lim_{n \\to \\infty} \\frac{|x|}{n + 1} = 0 < 1',
                  note: 'Since L = 0 < 1 regardless of |x|, the series converges ABSOLUTELY on all of ℝ (R = ∞)!',
                },
                {
                  label: 'Apply Alternating Series Test to ln(2) = 1 − 1/2 + 1/3 − 1/4 + …',
                  tex: 'b_n = \\frac{1}{n} > 0, \\quad b_{n+1} < b_n, \\quad \\lim b_n = 0 \\implies \\text{converges!}',
                  note: 'Notice it does NOT converge absolutely because ∑ |aₙ| = ∑ 1/n diverges!',
                },
                {
                  label: 'Bound truncation error with next omitted term',
                  tex: '\\left|\\ln 2 - S_{99}\\right| \\le b_{100} = \\frac{1}{100} = 0.01',
                  note: 'Slow convergence! To get 6 digits takes ~1,000,000 terms — far slower than geometric series.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how the Ratio Test proves in two lines that factorials <MathFormula tex="n!" /> crush <em>every</em> exponential <MathFormula tex="|x|^n" /> as <MathFormula tex="n \to \infty" />. That is also why <MathFormula tex="\lim_{n\to\infty} \frac{x^n}{n!} = 0" /> automatically by the n-th term test!
              </p>
            </div>
          ),
        },
        {
          id: 'calc-04-rearrangement-trap',
          title: 'Absolute vs. Conditional Convergence (Rearrangement Trap!)',
          subtitle: 'Infinite addition is NOT commutative unless the absolute values also sum to a finite number.',
          tag: 'Deep Pitfall & Check',
          visual: (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Absolute Convergence (∑ |aₙ| &lt; ∞)</div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
                    Every rearrangement in ANY order converges to the <strong>exact same sum</strong>. Example: <MathFormula tex="\sum \frac{(-1)^n}{n^2}" />. Safe for parallel map-reduce reordering!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Conditional (∑ aₙ finite, ∑ |aₙ| = ∞)</div>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
                    <strong>Riemann Rearrangement Theorem:</strong> By shuffling the exact same terms, you can make it converge to <strong>ANY real number you want</strong> (or <MathFormula tex="\pm\infty" />)!
                  </div>
                </div>
              </div>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.81rem' }}>
                <strong>Famous Proof by Example:</strong> Take <MathFormula tex="\ln 2 = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots" />. Regroup each positive odd term with two negative even terms:
                <MathFormula tex="\left(1 - \frac{1}{2}\right) - \frac{1}{4} + \left(\frac{1}{3} - \frac{1}{6}\right) - \frac{1}{8} + \cdots = \frac{1}{2}\left(1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots\right) = \frac{1}{2}\ln 2!" display />
              </div>

              <CheckQuestion
                prompt="Which statement about the alternating harmonic series ∑ (−1)^(n−1) / n is TRUE?"
                options={[
                  { id: 'a', label: 'It diverges because the harmonic series diverges', detail: 'Alternating signs do not help.' },
                  { id: 'b', label: 'It converges absolutely to ln(2)', detail: '∑ |aₙ| also converges.' },
                  { id: 'c', label: 'Any permutation of its terms still sums to ln(2)', detail: 'Addition is always commutative.' },
                  { id: 'd', label: 'It converges conditionally to ln(2), so reordering its terms can change the sum', detail: 'Converges by Leibniz test, yet ∑ 1/n = ∞.' },
                ]}
                correctId="d"
                explanation="The alternating harmonic series converges by the Alternating Series Test (1/n decreases to 0), yet ∑ |aₙ| = ∑ 1/n diverges — making it conditionally convergent. By the Riemann Rearrangement Theorem, reordering its terms can yield any target real number (like ½ ln 2)."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Verify the algebra in the grey box! Each pair <MathFormula tex="(\frac{1}{2k-1} - \frac{1}{4k-2})" /> equals <MathFormula tex="\frac{1}{4k-2} = \frac{1}{2} \cdot \frac{1}{2k-1}" />, and the leftover term is <MathFormula tex="-\frac{1}{4k} = -\frac{1}{2} \cdot \frac{1}{2k}" />. Factoring out <MathFormula tex="\frac{1}{2}" /> reproduces the exact original series cut in half — using every single term exactly once!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
