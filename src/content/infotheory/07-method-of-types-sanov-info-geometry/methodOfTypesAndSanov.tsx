import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function MethodOfTypesHistogramSvg() {
  return (
    <svg
      viewBox="0 0 820 216"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Grouping 16 binary length-4 sequences into 5 empirical type classes indexed by k zeros, showing exact type-class probability and exponential concentration around Q equals (0.75, 0.25)"
    >
      <rect x="14" y="10" width="792" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
        Worked Example (n = 4 Draws, Biased Coin Q = (0.75, 0.25)): 16 Sequences → 5 Empirical Types
      </text>
      <text x="30" y="47" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Let k = count of 0s; every string in T(P) shares Q⁴(x⁴) = 2^(−4[H(P) + D(P‖Q)]), with |𝒫₄| = 5 ≪ 2⁴ = 16
      </text>

      {/* 5 Type cards: k = count of 0s so P = (k/4, (4-k)/4) */}
      {[
        { k: 0, seqs: '1111', count: 1, pStr: '0.004', kl: '2.000', prob: '0.4%', tone: 'var(--danger)' },
        { k: 1, seqs: '0111…', count: 4, pStr: '0.012', kl: '0.792', prob: '4.7%', tone: 'var(--warn)' },
        { k: 2, seqs: '0011…', count: 6, pStr: '0.035', kl: '0.208', prob: '21.1%', tone: 'var(--accent)' },
        { k: 3, seqs: '0001…', count: 4, pStr: '0.105', kl: '0.000', prob: '42.2%', tone: 'var(--ok)' },
        { k: 4, seqs: '0000', count: 1, pStr: '0.316', kl: '0.415', prob: '31.6%', tone: 'var(--teal)' },
      ].map((t, i) => {
        const x = 28 + i * 154;
        return (
          <g key={t.k}>
            <rect x={x} y="62" width="142" height="130" rx="8" fill="var(--bg-subtle)" stroke={t.tone} strokeWidth="1.6" />
            <text x={x + 71} y="81" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={t.tone}>
              Type P = ({t.k}/4, {4 - t.k}/4)
            </text>
            <text x={x + 71} y="97" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              |T(P)| = C(4,{t.k}) = {t.count}
            </text>
            <text x={x + 71} y="113" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {t.seqs}
            </text>
            <rect x={x + 14} y="123" width="114" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={x + 71} y="137" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
              D(P‖Q) = {t.kl} b
            </text>
            <text x={x + 71} y="162" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              1 seq: {t.pStr}
            </text>
            <text x={x + 71} y="179" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill={t.tone}>
              Total: {t.prob}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function SanovIProjectionSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Sanov theorem I-projection P star minimizing KL divergence from true distribution Q over a convex set E, and Chernoff midpoint between P0 and P1"
    >
      {/* Left: Sanov I-Projection */}
      <rect x="14" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        A. Sanov’s Theorem &amp; I-Projection (KL Closest Point)
      </text>
      <text x="30" y="47" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Rare empirical event E ⊂ 𝒫(𝒳) is dominated by P* = argmin D(P ‖ Q)
      </text>

      {/* Convex set E */}
      <path d="M 222 64 C 282 54, 366 72, 364 114 C 362 146, 272 152, 214 138 C 190 128, 190 76, 222 64 Z" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="292" y="104" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Rare Set E
      </text>
      <text x="292" y="120" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (e.g. E_P[f] ≥ α)
      </text>

      {/* Source Q and projection line */}
      <circle cx="80" cy="108" r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="80" y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Q</text>

      <line x1="94" y1="108" x2="192" y2="105" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="144" y="96" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        min D(P‖Q)
      </text>

      <circle cx="195" cy="105" r="8.5" fill="var(--danger)" />
      <text x="195" y="88" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">P*</text>

      <rect x="30" y="148" width="356" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="208" y="163" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Qⁿ(E) ≈ 2^(−n · D(P* ‖ Q)) · MaxEnt when Q = Uniform
      </text>
      <text x="208" y="176" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        I-projection P* is the unique KL-closest distribution inside convex E
      </text>

      {/* Right: Hypothesis Testing */}
      <rect x="418" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        B. Chernoff–Stein vs. Symmetric Chernoff Midpoint
      </text>
      <text x="434" y="47" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Likelihood ratio boundary partitions types between H₀: P₀ and H₁: P₁
      </text>

      <line x1="454" y1="106" x2="770" y2="106" stroke="var(--border-strong)" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="484" cy="106" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="484" y="110" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">P₀</text>

      <circle cx="740" cy="106" r="14" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="740" y="110" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">P₁</text>

      {/* Symmetric Chernoff point */}
      <circle cx="612" cy="106" r="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="612" y="83" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Chernoff P_λ*
      </text>
      <text x="612" y="130" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        C(P₀,P₁) = D(P_λ*‖P₀) = D(P_λ*‖P₁)
      </text>

      {/* Stein asymmetric boundary */}
      <rect x="434" y="148" width="356" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="612" y="163" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Neyman–Pearson (α ≤ ε fixed): βₙ ≈ 2^(−n·D(P₀‖P₁))
      </text>
      <text x="612" y="176" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Symmetric Bayes Error: P_e ≈ 2^(−n·C(P₀,P₁)), C ≤ min(D₀₁, D₁₀)
      </text>
    </svg>
  );
}

const SPRT_CODE = `import math

def kl_bits(p, q):
    return sum(pi * math.log2(pi / qi) for pi, qi in zip(p, q) if pi > 0)

def stein_sample_bound(p0, p1, beta_target=1e-6):
    """Min n for Type-II error <= beta_target at fixed Type-I error <= eps."""
    d01 = kl_bits(p0, p1)
    return math.ceil(math.log2(1.0 / beta_target) / d01)

def chernoff_info_bits(p0, p1, steps=200):
    """Symmetric Chernoff exponent C(P0, P1) = -min_lam log2 sum P0^lam P1^(1-lam)."""
    best_z = float('inf')
    for i in range(steps + 1):
        lam = i / steps
        z = sum((a ** lam) * (b ** (1.0 - lam)) for a, b in zip(p0, p1))
        if z < best_z:
            best_z = z
    return -math.log2(best_z)

def sprt_step(log_lr_bits, x, p0, p1, alpha=0.01, beta=1e-6):
    """Wald Sequential Probability Ratio Test (SPRT) online update."""
    log_lr_bits += math.log2(p1[x] / p0[x])
    upper = math.log2((1.0 - beta) / alpha)
    lower = math.log2(beta / (1.0 - alpha))
    if log_lr_bits >= upper:
        return log_lr_bits, "REJECT H0 (Drift H1)"
    if log_lr_bits <= lower:
        return log_lr_bits, "ACCEPT H0"
    return log_lr_bits, "CONTINUE"`;

export const methodOfTypesAndSanovTopic: Topic = {
  id: 'method-of-types-and-sanov',
  number: '3.1',
  title: 'Method of Types, Sanov’s Theorem & Hypothesis Testing',
  summary:
    'Understand why empirical frequencies concentrate exponentially via the Method of Types, Sanov’s large-deviations theorem, Pinsker’s inequality, Maximum Entropy (I-Projection), Chernoff–Stein’s lemma, and Chernoff information.',
  status: 'ready',
  sections: [
    {
      id: 'types-empirical-concentration-and-sanov',
      number: '3.1.1',
      title: 'Method of Types, Sanov’s Theorem, Pinsker’s Inequality & MaxEnt',
      depth: 'concept',
      summary:
        'Group exponential sequence spaces into polynomially many empirical types, derive exact type-class probabilities 2^(−n[H(P)+D(P‖Q)]), prove Sanov’s Theorem and Pinsker’s TV–KL inequality, and connect Maximum Entropy (MaxEnt) to I-Projection.',
      prerequisites: [
        'Typical Sets & the Asymptotic Equipartition Property (AEP)',
        'Shannon Entropy H(X) & KL Divergence D_KL(P ‖ Q)',
      ],
      terms: [
        'Method of Types',
        'Empirical Distribution (Type)',
        'Sanov’s Theorem',
        'I-Projection',
        'Pinsker’s Inequality',
        'Maximum Entropy (MaxEnt)',
      ],
      slides: [
        {
          id: 'types-first-principles-coin',
          title: 'Why Empirical Frequencies Concentrate: Grouping 2ⁿ Sequences into Polynomial Types',
          subtitle: 'Exact combinatorics on a length-4 biased coin before taking n → ∞',
          tag: 'Basics · Stage 1 Intuition',
          fragments: 2,
          takeaway:
            'Although |𝒳|ⁿ sequences grow exponentially, the number of distinct empirical histograms (types) grows only polynomially as ≤ (n+1)^|𝒳|, and every sequence sharing a type has identical i.i.d. probability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MethodOfTypesHistogramSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. What Is a Type? (Plus Quick Notation Reminder)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="n" /> independent, identically distributed (<strong>i.i.d.</strong>) draws{' '}
                      <MathFormula tex="x^n = (x_1,\dots,x_n) \in \mathcal{X}^n" />, its{' '}
                      <strong>type (empirical distribution)</strong>{' '}
                      <MathFormula tex="P_{x^n}(a) = \frac{1}{n} N(a \mid x^n)" /> counts the fraction of each symbol{' '}
                      <MathFormula tex="a" />. All strings sharing the same histogram form the{' '}
                      <strong>type class</strong> <MathFormula tex="T(P)" />. Here{' '}
                      <MathFormula tex="H(P) = -\sum P(a)\log_2 P(a)" /> is Shannon entropy (average surprise in bits),
                      and <MathFormula tex="D(P\|Q)" /> is shorthand for KL divergence{' '}
                      <MathFormula tex="D_{\mathrm{KL}}(P\|Q) = \sum P(a)\log_2(P(a)/Q(a))" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Polynomial Beats Exponential
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Each count <MathFormula tex="N(a \mid x^n)" /> lies in <MathFormula tex="\{0,1,\dots,n\}" /> (only{' '}
                      <MathFormula tex="n + 1" /> choices), so total distinct types satisfy{' '}
                      <MathFormula tex="|\mathcal{P}_n(\mathcal{X})| \le (n+1)^{|\mathcal{X}|}" />. Even at{' '}
                      <MathFormula tex="n = 1{,}000" /> coin flips, <MathFormula tex="2^{1000}" /> raw sequences collapse
                      into just <MathFormula tex="1{,}001" /> histograms!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you flip a biased coin that lands on <MathFormula tex="0" /> with probability{' '}
                <MathFormula tex="0.75" /> and on <MathFormula tex="1" /> with probability <MathFormula tex="0.25" />,
                and you want to know how unlikely it is to observe mostly <MathFormula tex="1" />s. Tracking every
                individual outcome sequence quickly becomes hopeless because there are <MathFormula tex="2^n" />{' '}
                strings. The <strong>Method of Types</strong> (developed by Imre Csiszár and János Körner) sidesteps
                that explosion by grouping all strings with identical symbol frequencies into a single histogram called
                a type, sharpening the Asymptotic Equipartition Property (AEP—the fact that almost all probability mass
                lives on nearly uniform “typical” strings) into exact finite-sample arithmetic.
              </p>
              <p>
                Read the five cards in the diagram from left to right, where <MathFormula tex="k" /> counts the number
                of zeros. All four strings containing three zeros and one one (<MathFormula tex="0001, 0010, 0100, 1000" />)
                belong to the type <MathFormula tex="P = (3/4, 1/4)" /> and share the exact probability{' '}
                <MathFormula tex="0.75^3 \cdot 0.25 = 0.105" />, giving a combined mass of <MathFormula tex="42.2\%" />.
                By contrast, <MathFormula tex="1111" /> has type <MathFormula tex="P = (0/4, 4/4)" /> with a huge
                mismatch penalty <MathFormula tex="D(P\|Q) = 2.000" /> bits per flip and only <MathFormula tex="0.4\%" />{' '}
                total mass. Next, we turn that exact grouping into a four-line proof of Sanov’s Theorem.
              </p>
              <Callout kind="invariant" title="Permutation Invariance of i.i.d. Sources">
                Because i.i.d. probability{' '}
                <MathFormula tex="Q^n(x^n) = \prod_{i=1}^n Q(x_i) = \prod_{a\in\mathcal{X}} Q(a)^{n P_{x^n}(a)}" />{' '}
                depends <em>only</em> on symbol counts, every string in <MathFormula tex="T(P)" /> is equally likely
                under <em>every</em> i.i.d. source <MathFormula tex="Q" />!
              </Callout>
            </>
          ),
          terms: ['Method of Types', 'Empirical Distribution (Type)'],
          references: [
            {
              label: 'Elements of Information Theory (Chapter 11: Information Theory and Statistics)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'method-of-types-exact-derivation',
          title: 'Exact Type Probability, Type-Class Size & Sanov’s Large-Deviations Theorem',
          subtitle: 'Proving Qⁿ(xⁿ) = 2^(−n[H(P) + D(P‖Q)]) and Sanov’s tight KL rate exponent',
          tag: 'Foundations · Stage 2 Proof',
          fragments: 0,
          takeaway:
            'In any type class T(P), individual probability 2^(−n[H(P)+D(P‖Q)]) multiplies by size |T(P)| ≈ 2^(nH(P)) so entropy H(P) cancels, leaving Qⁿ(T(P)) ≈ 2^(−n D(P‖Q)) and Sanov’s exponent D(P*‖Q).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Method of Types & Sanov’s Theorem (Exact Finite-n Bounds)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Polynomial Count of Types',
                    tex: '|\\mathcal{P}_n(\\mathcal{X})| = \\binom{n + |\\mathcal{X}| - 1}{|\\mathcal{X}| - 1} \\le (n+1)^{|\\mathcal{X}|}',
                    note: 'Stars-and-bars counts nonnegative integer count vectors summing to n; polynomial in n vs. exponential |𝒳|ⁿ sequences.',
                  },
                  {
                    label: 'Exact Probability of Any xⁿ ∈ T(P) Under i.i.d. Q',
                    tex: 'Q^n(x^n) = \\prod_{a \\in \\mathcal{X}} Q(a)^{n P(a)} = 2^{-n \\sum_a P(a)\\log_2 \\frac{1}{Q(a)}} = 2^{-n\\bigl(H(P) + D(P \\| Q)\\bigr)}',
                    note: 'Split −log₂ Q(a) = −log₂ P(a) + log₂(P(a)/Q(a)) to separate intrinsic type entropy H(P) from mismatch KL divergence D(P ‖ Q).',
                  },
                  {
                    label: 'Tight Bounds on Type-Class Cardinality |T(P)|',
                    tex: '\\frac{1}{(n+1)^{|\\mathcal{X}|}} 2^{n H(P)} \\le |T(P)| \\le 2^{n H(P)}',
                    note: 'Since Pⁿ(T(P)) ≤ 1 and every xⁿ ∈ T(P) has Pⁿ(xⁿ) = 2^(−nH(P)), |T(P)| ≤ 2^(nH(P)); T(P) is the most probable type under Pⁿ, giving the lower bound.',
                  },
                  {
                    label: 'Type-Class Probability & Sanov’s Theorem',
                    tex: 'Q^n(E) = \\sum_{P \\in E \\cap \\mathcal{P}_n} |T(P)|\\,2^{-n(H(P)+D(P\\|Q))} \\le (n+1)^{|\\mathcal{X}|}\\, 2^{-n D(P^* \\| Q)},\\quad P^* = \\arg\\min_{P \\in E} D(P \\| Q)',
                    note: 'H(P) cancels identically! Over any set E (closure of its interior), the rare-event rate exponent lim −(1/n) log₂ Qⁿ(E) equals D(P* ‖ Q).',
                  },
                ]}
              />
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Concrete Plug-In Check (n = 4 and n = 20 with Q = (0.75, 0.25))
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  For type <MathFormula tex="P = (2/4, 2/4)" /> at <MathFormula tex="n=4" />: intrinsic entropy{' '}
                  <MathFormula tex="H(P) = 1.000" /> bit, mismatch <MathFormula tex="D(P\|Q) = 0.2075" /> bits, so each
                  string has probability <MathFormula tex="2^{-4(1.2075)} = 0.0352" /> and multiplying by{' '}
                  <MathFormula tex="|T(P)| = \binom{4}{2} = 6" /> yields <MathFormula tex="Q^4(T(P)) = 0.2109" />. Now
                  consider the rare event <MathFormula tex="E = \{\text{at least half } 1\text{s}\}" /> across{' '}
                  <MathFormula tex="n = 20" /> flips: the closest distribution in <MathFormula tex="E" /> to{' '}
                  <MathFormula tex="Q" /> is <MathFormula tex="P^* = (0.5, 0.5)" />, giving decay factor{' '}
                  <MathFormula tex="2^{-20 \times 0.2075} = 0.0563" /> (exact tail{' '}
                  <MathFormula tex="0.0139" />; by <MathFormula tex="n = 40" /> the exact tail collapses to{' '}
                  <MathFormula tex="0.00057" />).
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every step in this four-line derivation answers a single question: <em>if Nature draws from Q, how
                rarely will our sample histogram look like P?</em> Step 1 proves the number of possible histograms is
                only polynomial in <MathFormula tex="n" />, which guarantees that summing over all of them can never
                create an exponential factor. Step 2 rewrites the probability of any single string in{' '}
                <MathFormula tex="T(P)" /> using its cross-entropy <MathFormula tex="H(P) + D(P\|Q)" />: the first
                term captures how spread out the type is, while the second penalizes how badly it disagrees with{' '}
                <MathFormula tex="Q" />.
              </p>
              <p>
                The magic happens when Step 3 and Step 4 multiply the single-string probability by the type-class size{' '}
                <MathFormula tex="|T(P)|" />. Because there are roughly <MathFormula tex="2^{nH(P)}" /> ways to
                rearrange a histogram of entropy <MathFormula tex="H(P)" />, the <MathFormula tex="2^{nH(P)}" /> and{' '}
                <MathFormula tex="2^{-nH(P)}" /> factors cancel identically—leaving pure KL divergence{' '}
                <MathFormula tex="2^{-nD(P\|Q)}" />. When an event <MathFormula tex="E" /> allows many atypical
                histograms, the single closest one <MathFormula tex="P^*" /> dominates the entire sum.
              </p>
              <p>
                Note one subtle hypothesis for the matching lower bound in <strong>Sanov’s Theorem</strong>: the set{' '}
                <MathFormula tex="E" /> should be the closure of its interior so that rational types inside{' '}
                <MathFormula tex="E" /> can approach <MathFormula tex="P^*" /> arbitrarily closely as{' '}
                <MathFormula tex="n \to \infty" />. Next, we turn KL bounds into concrete probability-error guarantees
                and see why Sanov’s closest point <MathFormula tex="P^*" /> produces the classical Boltzmann / Maximum
                Entropy distribution.
              </p>
            </>
          ),
          terms: ['Method of Types', 'Sanov’s Theorem', 'I-Projection'],
          references: [
            {
              label: 'The Method of Types',
              authors: 'Csiszár, I.',
              venue: 'IEEE Transactions on Information Theory, 44(6), pp. 2505–2523',
              year: 1998,
            },
          ],
        },
        {
          id: 'pinsker-and-maxent-iprojection',
          title: 'Pinsker’s Inequality, I-Projection & Maximum Entropy (MaxEnt)',
          subtitle: 'Converting KL bounds into L₁ / Total Variation guarantees and deriving exponential families from Sanov conditioning',
          tag: 'Foundations · Inequalities & MaxEnt',
          fragments: 2,
          takeaway:
            'Pinsker’s inequality guarantees D(P‖Q) ≥ (1 / 2 ln 2)‖P−Q‖₁², so small KL forces distributions to be close in L₁; meanwhile, Sanov’s I-projection onto linear moment constraints yields Jaynes’s Maximum Entropy exponential family.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SanovIProjectionSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Pinsker’s Inequality (KL → L₁ / TV)</div>
                    <MathFormula tex="D(P \| Q) \ge \frac{1}{2 \ln 2} \|P - Q\|_1^2 = \frac{2}{\ln 2}\,\mathrm{TV}(P, Q)^2" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Total Variation (TV)</strong>{' '}
                      <MathFormula tex="\mathrm{TV}(P,Q) = \frac{1}{2}\sum_x |P(x)-Q(x)| = \sup_A |P(A)-Q(A)|" /> is
                      the worst-case probability gap on any event <MathFormula tex="A" />. In nats (natural logs),{' '}
                      <MathFormula tex="D_{\mathrm{nats}} \ge 2\,\mathrm{TV}^2" />. Worked check:{' '}
                      <MathFormula tex="P=(0.6,0.4), Q=(0.5,0.5)" /> gives <MathFormula tex="\mathrm{TV}=0.10" /> and{' '}
                      <MathFormula tex="2\,\mathrm{TV}^2/\ln 2 = 0.0289 \le D(P\|Q) = 0.0290" /> bits!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. I-Projection &amp; Maximum Entropy (MaxEnt)
                    </div>
                    <MathFormula tex="P^*(x) = \frac{Q(x)\exp\!\bigl(\sum_k \lambda_k f_k(x)\bigr)}{Z(\lambda)}" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      The <strong>I-Projection</strong> <MathFormula tex="P^*" /> is the unique distribution inside
                      constraint set <MathFormula tex="E = \{P : \mathbb{E}_P[f_k] = \alpha_k\}" /> minimizing{' '}
                      <MathFormula tex="D(P\|Q)" />, with normalizing constant (partition function){' '}
                      <MathFormula tex="Z(\lambda)" /> and Lagrange multipliers <MathFormula tex="\lambda_k" />. When{' '}
                      <MathFormula tex="Q" /> is uniform, <MathFormula tex="D(P\|Q) = \log_2|\mathcal{X}| - H(P)" />,
                      so minimizing KL equals <strong>Maximum Entropy (MaxEnt)</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two natural questions immediately follow Sanov’s Theorem: first, if an empirical histogram sits close to{' '}
                <MathFormula tex="Q" /> in KL divergence, how closely must the probabilities of downstream events agree?
                Panel 1 answers with <strong>Pinsker’s inequality</strong>. Because Total Variation captures the largest
                possible probability discrepancy across <em>every</em> measurable subset <MathFormula tex="A" />, a
                tight bound on KL divergence automatically caps worst-case error on any decision rule. Notice how tight
                our worked coin check is: <MathFormula tex="0.0289" /> bits lower-bounds the true{' '}
                <MathFormula tex="0.0290" /> bits!
              </p>
              <p>
                Second, what does the winning distribution <MathFormula tex="P^*" /> inside a rare constraint set{' '}
                <MathFormula tex="E" /> actually look like? Panel A illustrates the <strong>I-Projection</strong>—the
                point in convex set <MathFormula tex="E" /> closest to <MathFormula tex="Q" /> under{' '}
                <MathFormula tex="D(P\|Q)" />. By the Gibbs Conditioning Principle, if you draw <MathFormula tex="n" />{' '}
                independent particles from <MathFormula tex="Q" /> and observe only that their average energy equals{' '}
                <MathFormula tex="\alpha" />, then a typical particle behaves as if drawn from the exponential family{' '}
                <MathFormula tex="P^*(x) \propto Q(x)e^{\lambda f(x)}" />.
              </p>
              <Callout kind="pitfall" title="Pinsker’s Inequality Is One-Way">
                Small <MathFormula tex="D(P\|Q)" /> forces small <MathFormula tex="\|P-Q\|_1" />, but the converse is{' '}
                <strong>false</strong>! Two distributions can be within <MathFormula tex="\mathrm{TV}(P,Q) = 0.01" /> yet
                have <MathFormula tex="D(P\|Q) = +\infty" /> if <MathFormula tex="Q(x)=0" /> on a rare event where{' '}
                <MathFormula tex="P(x)=0.01" />.
              </Callout>
            </>
          ),
          terms: ['Pinsker’s Inequality', 'I-Projection', 'Maximum Entropy (MaxEnt)'],
          references: [
            {
              label: 'Information Theory and Statistical Mechanics',
              authors: 'Jaynes, E. T.',
              venue: 'Physical Review, 106(4), pp. 620–630',
              year: 1957,
            },
          ],
        },
        {
          id: 'check-types-sanov-pinsker',
          title: 'Diagnostic Check: Method of Types, Sanov’s Theorem & Pinsker’s Inequality',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'In Sanov’s Theorem, rare-event probability decays exponentially in n·D(P*‖Q) up to polynomial (n+1)^|𝒳| factors, while Pinsker’s inequality converts KL bounds into Total Variation error bounds.',
          visual: (
            <CheckQuestion
              scenario="An observability pipeline monitors 4-category HTTP status buckets (|𝒳| = 4) against baseline Q. In a window of n = 200 requests, a rare traffic pattern E occurs with I-projection P* ∈ E having D(P* ‖ Q) = 0.08 bits/request. Separately, a compressed telemetry sketch Q̃ satisfies D(P ‖ Q̃) ≤ 0.02 nats."
              prompt="Which statement accurately characterizes BOTH the rare-event probability Qⁿ(E) and the worst-case Total Variation error TV(P, Q̃)?"
              options={[
                {
                  id: 'a',
                  label: 'Qⁿ(E) decays only polynomially as 1/201⁴, and TV(P, Q̃) can still reach 1.0 even when D(P‖Q̃) = 0.02 nats',
                  detail: '(n+1)^|𝒳| is only a polynomial prefactor multiplying the exponential decay 2^(−n·D(P*‖Q)); Pinsker prevents TV from reaching 1.0.',
                },
                {
                  id: 'b',
                  label: 'Qⁿ(E) ≤ 201⁴ · 2^(−200 × 0.08) decays exponentially at rate D(P*‖Q), and Pinsker guarantees TV(P, Q̃) ≤ √(0.02 / 2) = 0.10',
                  detail: 'In nats, D_nats ≥ 2·TV², so TV ≤ √(0.02 / 2) = 0.10; and Method of Types bounds Qⁿ(E) by (n+1)^|𝒳| · 2^(−n·D(P*‖Q)).',
                },
                {
                  id: 'c',
                  label: 'Sanov’s exponent uses reverse KL D(Q‖P*), while Pinsker bounds L₂ distance rather than L₁ / Total Variation',
                  detail: 'Sanov’s exponent is always forward KL from the empirical I-projection P* to source Q: D(P*‖Q), and Pinsker bounds L₁ / TV.',
                },
                {
                  id: 'd',
                  label: 'The number of empirical types grows exponentially as 4²⁰⁰, making Method of Types unusable at n = 200',
                  detail: 'Sequences grow as 4²⁰⁰, whereas distinct empirical types grow only polynomially as C(203, 3) ≤ 201⁴.',
                },
              ]}
              correctId="b"
              explanation="Method of Types bounds |𝒫_n(𝒳)| ≤ (n+1)^|𝒳| = 201⁴, so Sanov’s upper bound gives Qⁿ(E) ≤ 201⁴ · 2^(−200 × 0.08) = 201⁴ · 2^(−16) (exponential decay dominated by D(P*‖Q) = 0.08 bits/req). Meanwhile, Pinsker’s inequality in nats states D_nats(P‖Q̃) ≥ ½‖P−Q̃‖₁² = 2·TV(P,Q̃)², yielding TV(P,Q̃) ≤ √(0.02 / 2) = 0.10!"
            />
          ),
          notes: (
            <>
              <p>
                Always double-check the direction of KL inside Sanov’s Theorem: it is{' '}
                <MathFormula tex="D(P^* \| Q)" />, running from the observed empirical type <MathFormula tex="P^*" />{' '}
                to the true source <MathFormula tex="Q" />. If <MathFormula tex="Q" /> assigns zero probability to an
                outcome that <MathFormula tex="P^*" /> requires, then <MathFormula tex="D(P^* \| Q) = +\infty" />—which
                matches physical reality because <MathFormula tex="Q" /> can literally never emit a forbidden symbol.
              </p>
              <p>
                On the second half of the question, remember the unit conversion before applying Pinsker’s inequality:
                in <em>nats</em>, the factor is simply <MathFormula tex="D_{\mathrm{nats}} \ge 2\,\mathrm{TV}^2" />, so
                dividing <MathFormula tex="0.02" /> by <MathFormula tex="2" /> and taking the square root yields{' '}
                <MathFormula tex="0.10" /> directly. In <em>bits</em>, you first multiply by{' '}
                <MathFormula tex="\ln 2 \approx 0.693" /> to convert to nats.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'chernoff-stein-hypothesis-testing',
      number: '3.1.2',
      title: 'Binary Hypothesis Testing: Chernoff–Stein Lemma & Chernoff Information',
      depth: 'mechanism',
      summary:
        'Derive optimal Neyman–Pearson likelihood-ratio tests via empirical types, prove the asymmetric Chernoff–Stein exponent D(P₀‖P₁) vs. Bayesian Chernoff Information C(P₀, P₁), and compute sequential SPRT sample bounds.',
      prerequisites: ['Section 3.1.1 (Method of Types & Sanov’s Theorem)'],
      terms: [
        'Chernoff–Stein Lemma',
        'Chernoff Information',
        'Neyman–Pearson Lemma',
        'Sequential Probability Ratio Test (SPRT)',
      ],
      slides: [
        {
          id: 'chernoff-stein-and-chernoff-info',
          title: 'Chernoff–Stein Lemma vs. Chernoff Information: Asymmetric & Symmetric Exponents',
          subtitle: 'Why fixing false-alarm rate α ≤ ε unlocks D(P₀‖P₁), whereas balanced error hits the tilted geodesic C(P₀, P₁)',
          tag: 'Core Mechanism · Stage 3 Theory',
          fragments: 2,
          takeaway:
            'Under Neyman–Pearson (fixing Type-I error αₙ ≤ ε), Type-II error decays at D(P₀‖P₁); under symmetric Bayesian error π₀αₙ + π₁βₙ, both errors balance at Chernoff Information C(P₀, P₁) ≤ min(D(P₀‖P₁), D(P₁‖P₀)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Chernoff–Stein Lemma (Asymmetric)
                    </div>
                    <MathFormula tex="\lim_{n\to\infty} -\frac{1}{n}\log_2 \beta_n^{\epsilon} = D(P_0 \| P_1)" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Decide between <MathFormula tex="H_0: X^n \sim P_0" /> and <MathFormula tex="H_1: X^n \sim P_1" />{' '}
                      via acceptance region <MathFormula tex="A_n" />. Cap <strong>Type-I error (false alarm)</strong>{' '}
                      <MathFormula tex="\alpha_n = P_0^n(A_n^c) \le \epsilon" /> for any fixed{' '}
                      <MathFormula tex="\epsilon \in (0,1)" />. Then the optimal <strong>Type-II error (miss rate)</strong>{' '}
                      <MathFormula tex="\beta_n = P_1^n(A_n)" /> decays exponentially at rate{' '}
                      <MathFormula tex="D(P_0 \| P_1)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Chernoff Information (Symmetric Bayes)
                    </div>
                    <MathFormula tex="C(P_0, P_1) = -\min_{0 \le \lambda \le 1} \log_2 \sum_{x \in \mathcal{X}} P_0(x)^{\lambda} P_1(x)^{1-\lambda}" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      To minimize total error <MathFormula tex="P_e^{(n)} = \pi_0\alpha_n + \pi_1\beta_n" /> (with
                      priors <MathFormula tex="\pi_0, \pi_1 > 0" />), Sanov’s boundary sits at the tilted distribution{' '}
                      <MathFormula tex="P_{\lambda^*}(x) \propto P_0(x)^{\lambda^*} P_1(x)^{1-\lambda^*}" /> equidistant
                      from both hypotheses:{' '}
                      <MathFormula tex="D(P_{\lambda^*}\|P_0) = D(P_{\lambda^*}\|P_1) = C(P_0, P_1)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--border-strong)' }}>
                <div className="panel-box-title">Neyman–Pearson Lemma + Small-Number Comparison</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  The <strong>Neyman–Pearson Lemma</strong> proves the optimal test accepts <MathFormula tex="H_0" /> iff{' '}
                  <MathFormula tex="\frac{1}{n}\log_2 \frac{P_0^n(x^n)}{P_1^n(x^n)} \ge \gamma" />, which rewrites in
                  type space as <MathFormula tex="D(P_{x^n} \| P_1) - D(P_{x^n} \| P_0) \ge \gamma" />—a linear
                  half-space! Example (<MathFormula tex="P_0=\mathrm{Bern}(0.20), P_1=\mathrm{Bern}(0.70)" />):{' '}
                  <MathFormula tex="D(P_0\|P_1) = 0.771" /> bits vs. <MathFormula tex="C = 0.211" /> bits, so targeting{' '}
                  <MathFormula tex="10^{-6}" /> needs only <MathFormula tex="n \approx 26" /> samples under Stein vs.{' '}
                  <MathFormula tex="n \approx 95" /> for both errors symmetrically!
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Section 3.1.1 we measured how rarely a <em>single</em> source <MathFormula tex="Q" /> produces an
                atypical histogram. Hypothesis testing asks the closely related two-source question: given{' '}
                <MathFormula tex="n" /> samples, how quickly can we tell <MathFormula tex="P_0" /> apart from{' '}
                <MathFormula tex="P_1" />? By rewriting the Neyman–Pearson log-likelihood ratio in terms of empirical
                type <MathFormula tex="P_{x^n}" />, the optimal decision rule turns out to be a simple geometric test:
                whichever hypothesis is closer in KL divergence (shifted by threshold <MathFormula tex="\gamma" />) wins.
              </p>
              <p>
                That geometry immediately explains the dramatic gap between our two exponents. In{' '}
                <strong>Chernoff–Stein</strong>, you only ask the false-alarm rate <MathFormula tex="\alpha_n" /> to
                stay below a constant budget <MathFormula tex="\epsilon" /> (such as <MathFormula tex="1\%" />), not to
                shrink exponentially. That lets you hug the acceptance region tightly around <MathFormula tex="P_0" />’s
                typical set, forcing <MathFormula tex="P_1" /> to travel the entire KL distance{' '}
                <MathFormula tex="D(P_0\|P_1)" />.
              </p>
              <p>
                When you instead insist that <em>both</em> false alarms and missed detections vanish exponentially, the
                two Sanov exponents equalize at the tilted midpoint <MathFormula tex="P_{\lambda^*}" />, giving the
                strictly smaller Chernoff Information <MathFormula tex="C(P_0, P_1)" />. Notice on our Bernoulli example
                that balancing both errors nearly quadruples the required sample size from <MathFormula tex="26" /> to{' '}
                <MathFormula tex="95" />. Next, let us implement both bounds and Wald’s online sequential detector in
                Python.
              </p>
            </>
          ),
          terms: ['Chernoff–Stein Lemma', 'Chernoff Information', 'Neyman–Pearson Lemma'],
          references: [
            {
              label: 'A Measure of Asymptotic Efficiency for Tests of a Hypothesis Based on the Sum of Observations',
              authors: 'Chernoff, H.',
              venue: 'The Annals of Mathematical Statistics, 23(4), pp. 493–507',
              year: 1952,
            },
          ],
        },
        {
          id: 'sequential-sprt-sample-bounds-code',
          title: 'Computing Sequential Hypothesis-Test (SPRT) & Chernoff Sample Bounds',
          subtitle: 'Exact Python sizing for A/B canary rollouts and online telemetry drift detectors',
          tag: 'Production · Stage 3/6 Code',
          fragments: 0,
          takeaway:
            'Wald’s Sequential Probability Ratio Test (SPRT) accumulates log-likelihood ratios online and matches the Chernoff–Stein expected sample bound O(log(1/β) / D(P₀‖P₁))—often stopping 2–4× faster than fixed-horizon tests.',
          visual: (
            <CodeWalkthrough
              title="Chernoff–Stein Sample Sizing & Wald SPRT Detector"
              filename="sprt_sample_bound.py"
              language="python"
              code={SPRT_CODE}
              steps={[
                {
                  title: '1. Exact KL Divergence in Bits',
                  lines: [3, 4],
                  tag: 'KL Core',
                  explanation:
                    'Computes D(P₀ ‖ P₁) in bits/sample; notice 0·log(0/q) = 0 is handled cleanly by filtering pi > 0.',
                },
                {
                  title: '2. Neyman–Pearson Fixed-n Stein Sizing',
                  lines: [6, 7, 8, 9],
                  tag: 'Stein Bound',
                  explanation:
                    'To achieve Type-II miss rate β ≤ 10⁻⁶ at fixed false-alarm α, you need roughly ⌈log₂(1/β) / D(P₀‖P₁)⌉ samples.',
                },
                {
                  title: '3. Symmetric Chernoff Exponent Grid Search',
                  lines: [11, 12, 13, 14, 15, 16, 17, 18, 19],
                  tag: 'Chernoff C',
                  explanation:
                    'Minimizes the Chernoff affinity ∑ P₀(x)^λ P₁(x)^(1−λ) over λ ∈ [0, 1]; −log₂(min) yields the exact symmetric error exponent C(P₀, P₁).',
                },
                {
                  title: '4. Online Wald SPRT Stopping Rule',
                  lines: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
                  tag: 'Online SPRT',
                  explanation:
                    'Updates cumulative log-likelihood ratio LLR += log₂(P₁(x)/P₀(x)) per event and stops immediately upon crossing the upper (reject H₀) or lower (accept H₀) Wald threshold.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Translating Chernoff–Stein and Chernoff Information into production code takes fewer than thirty lines
                of Python. The first three functions compute fixed-horizon sample budgets directly from discrete
                distributions: <code>kl_bits</code> gives the asymmetric Stein rate, <code>stein_sample_bound</code>{' '}
                divides target bits of evidence <MathFormula tex="\log_2(1/\beta)" /> by that rate, and{' '}
                <code>chernoff_info_bits</code> scans the convex affinity curve over <MathFormula tex="\lambda \in [0,1]" />{' '}
                to locate the symmetric midpoint exponent.
              </p>
              <p>
                Fixed-batch tests, however, must wait for the worst-case sample count even when an outage is obvious
                after five requests. <strong>Wald’s Sequential Probability Ratio Test (SPRT)</strong> in{' '}
                <code>sprt_step</code> solves this by tracking the running log-likelihood ratio{' '}
                <MathFormula tex="\mathrm{LLR} = \sum \log_2(P_1(x_i)/P_0(x_i))" /> and stopping the instant it hits
                either Wald boundary. Remarkably, it achieves <em>both</em> Stein exponents simultaneously in
                expectation: <MathFormula tex="\mathbb{E}_{P_0}[N] \approx \log_2(1/\beta)/D(P_0\|P_1)" /> and{' '}
                <MathFormula tex="\mathbb{E}_{P_1}[N] \approx \log_2(1/\alpha)/D(P_1\|P_0)" />.
              </p>
              <p>
                In practice, keep two caveats in mind when deploying SPRT for canary rollouts or fraud alerts. First,
                discrete events slightly overshoot the thresholds, so the formula gives conservative error guarantees.
                Second, real traffic is rarely exact i.i.d., so teams often pair SPRT with clipped per-event ratios or
                composite mixture priors to guard against sudden heavy-tailed bursts.
              </p>
            </>
          ),
          terms: ['Sequential Probability Ratio Test (SPRT)', 'Chernoff–Stein Lemma', 'Chernoff Information'],
        },
        {
          id: 'check-chernoff-stein',
          title: 'Diagnostic Check: Chernoff–Stein Asymmetric vs. Chernoff Symmetric Testing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'Fixing false-alarm α ≤ ε allows Type-II error to decay at D(P₀‖P₁), whereas forcing both errors down symmetrically hits C(P₀, P₁) ≤ min(D(P₀‖P₁), D(P₁‖P₀)).',
          visual: (
            <CheckQuestion
              scenario="A fraud detection system compares legitimate traffic P₀ = Bern(0.05) against bot traffic P₁ = Bern(0.40). Here D(P₀‖P₁) ≈ 0.480 bits/event, D(P₁‖P₀) ≈ 0.802 bits/event, and symmetric Chernoff Information C(P₀, P₁) ≈ 0.161 bits/event."
              prompt="If you allow a 2% false-positive rate (α ≤ 0.02) and want miss rate β ≤ 2⁻¹⁴ (≈ 6.1×10⁻⁵) under a fixed-length Neyman–Pearson test, approximately how many events n are required vs. forcing BOTH α and β ≤ 2⁻¹⁴?"
              options={[
                {
                  id: 'a',
                  label: 'Asymmetric Neyman–Pearson needs n ≈ ⌈14 / 0.480⌉ = 30 events, whereas forcing both α, β ≤ 2⁻¹⁴ needs n ≈ ⌈14 / 0.161⌉ = 88 events',
                  detail: 'Chernoff–Stein uses D(P₀‖P₁) = 0.480 when α ≤ 0.02 is fixed, whereas simultaneous exponential decay of both errors hits symmetric C(P₀, P₁) = 0.161.',
                },
                {
                  id: 'b',
                  label: 'Asymmetric Neyman–Pearson uses D(P₁‖P₀) = 0.802 (n ≈ 18 events), while symmetric error uses the average (0.480+0.802)/2',
                  detail: 'Fixing α = P₀(reject H₀) ≤ ε gives exponent D(P₀‖P₁) (not D(P₁‖P₀)), and Chernoff C(P₀,P₁) is strictly less than the arithmetic mean.',
                },
                {
                  id: 'c',
                  label: 'Both regimes require identical n = 88 events because Neyman–Pearson cannot beat Chernoff Information',
                  detail: 'Chernoff Information bounds balanced error, whereas allowing constant α = 0.02 lets Neyman–Pearson achieve the larger Stein exponent D(P₀‖P₁).',
                },
                {
                  id: 'd',
                  label: 'Fixing α ≤ 0.02 makes β decay only polynomially at 1/n, so exponential sample sizing is impossible',
                  detail: 'Even with α ≤ ε fixed, β decays exponentially at 2^(−n·D(P₀‖P₁)).',
                },
              ]}
              correctId="a"
              explanation="By the Chernoff–Stein Lemma, fixing Type-I error αₙ ≤ 0.02 yields Type-II error βₙ ≈ 2^(−n·D(P₀‖P₁)), so n ≈ ⌈14 / 0.480⌉ = 30 events suffices to push β ≤ 2⁻¹⁴! In contrast, demanding BOTH false-positive α and false-negative β decay to 2⁻¹⁴ pushes the boundary to the equidistant Chernoff midpoint C(P₀, P₁) ≈ 0.161 (at p* ≈ 0.181), requiring ~88 events."
            />
          ),
          notes: (
            <>
              <p>
                Pause to check which direction of KL corresponds to your business constraint. Because we capped the{' '}
                <em>false-positive</em> rate under legitimate traffic <MathFormula tex="P_0" />, the Stein exponent is{' '}
                <MathFormula tex="D(P_0\|P_1) \approx 0.480" /> bits/event—not <MathFormula tex="D(P_1\|P_0) \approx 0.802" />.
                Reversing the constraint (capping missed fraud at <MathFormula tex="2\%" /> and minimizing false alarms)
                flips the exponent to <MathFormula tex="0.802" /> and cuts the asymptotic sample count almost in half.
              </p>
              <p>
                Also appreciate how dramatically asymmetric tests outperform symmetric ones: requiring{' '}
                <MathFormula tex="14" /> bits of confidence on <em>both</em> errors pushes the boundary to the tilted
                midpoint <MathFormula tex="p^* \approx 0.181" />, tripling the window from <MathFormula tex="30" /> to{' '}
                <MathFormula tex="88" /> events. In Topic 3.2, we step back and reveal the smooth curved geometry
                behind KL divergence, exponential families, and Chernoff geodesics.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
