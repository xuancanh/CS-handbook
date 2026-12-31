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
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Grouping 16 binary length-4 sequences into 5 empirical type classes showing exact type-class probability and exponential concentration around Q equals 0.75"
    >
      <rect x="14" y="10" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
        Hand-Traceable Worked Example (n = 4 Draws from Biased Coin Q = (0.75, 0.25)): 16 Sequences → 5 Types
      </text>
      <text x="30" y="47" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every sequence in type T(k/4) has identical probability Q⁴(x⁴) = 2^(−4[H(P) + D(P‖Q)]); total types |𝒫₄| = 5 ≪ 2⁴ = 16
      </text>

      {/* 5 Type cards */}
      {[
        { k: 0, seqs: '1111', count: 1, pStr: '0.004', kl: '2.000', prob: '0.4%', tone: 'var(--danger)' },
        { k: 1, seqs: '0111…', count: 4, pStr: '0.012', kl: '0.849', prob: '4.7%', tone: 'var(--warn)' },
        { k: 2, seqs: '0011…', count: 6, pStr: '0.035', kl: '0.208', prob: '21.1%', tone: 'var(--accent)' },
        { k: 3, seqs: '0001…', count: 4, pStr: '0.105', kl: '0.000', prob: '42.2%', tone: 'var(--ok)' },
        { k: 4, seqs: '0000', count: 1, pStr: '0.316', kl: '0.415', prob: '31.6%', tone: 'var(--teal)' },
      ].map((t, i) => {
        const x = 28 + i * 154;
        return (
          <g key={t.k}>
            <rect x={x} y="62" width="142" height="126" rx="8" fill="var(--bg-subtle)" stroke={t.tone} strokeWidth="1.6" />
            <text x={x + 71} y="80" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={t.tone}>
              Type P = ({4 - t.k}/4, {t.k}/4)
            </text>
            <text x={x + 71} y="96" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              |T(P)| = C(4,{t.k}) = {t.count}
            </text>
            <text x={x + 71} y="112" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {t.seqs}
            </text>
            <rect x={x + 14} y="122" width="114" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={x + 71} y="136" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
              D(P‖Q) = {t.kl} b
            </text>
            <text x={x + 71} y="160" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              1 seq: {t.pStr}
            </text>
            <text x={x + 71} y="177" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill={t.tone}>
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
      <text x="30" y="31" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        A. Sanov’s Theorem &amp; I-Projection (KL Closest Point)
      </text>
      <text x="30" y="47" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Rare empirical event E ⊂ 𝒫(𝒳) is dominated by P* = argmin D(P ‖ Q)
      </text>

      {/* Convex set E */}
      <path d="M 218 68 C 282 54, 368 82, 366 132 C 364 174, 266 184, 212 162 C 188 148, 186 84, 218 68 Z" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="294" y="124" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Rare Set E
      </text>
      <text x="294" y="140" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (e.g. E_P[f] ≥ α)
      </text>

      {/* Source Q and projection line */}
      <circle cx="84" cy="124" r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="84" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Q</text>

      <line x1="98" y1="124" x2="196" y2="120" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="148" y="112" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        min D(P‖Q)
      </text>

      <circle cx="198" cy="120" r="9" fill="var(--danger)" />
      <text x="198" y="102" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">P*</text>

      <text x="208" y="182" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Qⁿ(E) ≈ 2^(−n · D(P* ‖ Q)) · MaxEnt when Q = Uniform!
      </text>

      {/* Right: Hypothesis Testing */}
      <rect x="418" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        B. Chernoff–Stein vs. Symmetric Chernoff Midpoint
      </text>
      <text x="434" y="47" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Likelihood ratio boundary partitions types between H₀: P₀ and H₁: P₁
      </text>

      <line x1="454" y1="108" x2="770" y2="108" stroke="var(--border-strong)" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="484" cy="108" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="484" y="112" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">P₀</text>

      <circle cx="740" cy="108" r="14" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="740" y="112" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">P₁</text>

      {/* Symmetric Chernoff point */}
      <circle cx="612" cy="108" r="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="612" y="84" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Chernoff P_λ*
      </text>
      <text x="612" y="132" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        C(P₀,P₁) = D(P_λ*‖P₀) = D(P_λ*‖P₁)
      </text>

      {/* Stein asymmetric boundary */}
      <rect x="434" y="148" width="356" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="612" y="163" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Neyman–Pearson (α ≤ ε fixed): βₙ ≈ 2^(−n·D(P₀‖P₁))
      </text>
      <text x="612" y="176" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
        'Chapter 1 (infotheory-04-prob-log-basics: Typical Sets AEP)',
        'Chapter 2 (infotheory-01-entropy: Shannon Entropy H(X) & KL Divergence D(P‖Q))',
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
                    <div className="panel-box-title">1. What Is a Type?</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For a sequence <MathFormula tex="x^n = (x_1,\dots,x_n) \in \mathcal{X}^n" />, its{' '}
                      <strong>type (empirical distribution)</strong>{' '}
                      <MathFormula tex="P_{x^n}(a) = \frac{1}{n} N(a \mid x^n)" /> simply counts how often each symbol{' '}
                      <MathFormula tex="a \in \mathcal{X}" /> appears. All sequences with the exact same histogram form
                      the <strong>type class</strong> <MathFormula tex="T(P)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Polynomial Beats Exponential
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Each fraction <MathFormula tex="N(a \mid x^n)/n" /> takes only{' '}
                      <MathFormula tex="n + 1" /> possible values, so the number of types satisfies{' '}
                      <MathFormula tex="|\mathcal{P}_n(\mathcal{X})| \le (n+1)^{|\mathcal{X}|}" />. Even at{' '}
                      <MathFormula tex="n = 1{,}000" /> binary draws, <MathFormula tex="2^{1000}" /> sequences collapse
                      into just <MathFormula tex="1{,}001" /> types!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1, the Asymptotic Equipartition Property (AEP) told us that typical sequences carry almost all
                probability mass. The <strong>Method of Types</strong> (pioneered by Imre Csiszár and János Körner)
                sharpens AEP from an asymptotic epsilon-delta statement into an <em>exact, finite-n</em> combinatorial
                calculus: you can sum over all types <MathFormula tex="\mathcal{P}_n" /> with at most a polynomial factor{' '}
                <MathFormula tex="(n+1)^{|\mathcal{X}|}" />!
              </p>
              <Callout kind="invariant" title="Permutation Invariance of i.i.d. Sources">
                Because i.i.d. probability <MathFormula tex="Q^n(x^n) = \prod_{i=1}^n Q(x_i) = \prod_{a\in\mathcal{X}} Q(a)^{n P_{x^n}(a)}" />{' '}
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
                  note: 'Split -log₂ Q(a) = -log₂ P(a) + log₂(P(a)/Q(a)) to separate intrinsic type entropy H(P) from mismatch KL divergence D(P ‖ Q).',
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
          ),
          notes: (
            <>
              <p>
                Notice the striking beauty of Step 2: when <MathFormula tex="x^n" /> has empirical distribution{' '}
                <MathFormula tex="P" />, its log-probability under <MathFormula tex="Q" /> is{' '}
                <MathFormula tex="n(H(P) + D(P\|Q))" />, which is the exact cross-entropy of{' '}
                <MathFormula tex="P" /> relative to <MathFormula tex="Q" />! And when you sum over all{' '}
                <MathFormula tex="|T(P)| \approx 2^{nH(P)}" /> permutations, the <MathFormula tex="2^{nH(P)}" /> factor
                cancels cleanly, isolating pure KL divergence <MathFormula tex="2^{-nD(P\|Q)}" />.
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
                      In nats, <MathFormula tex="D_{\mathrm{nats}}(P\|Q) \ge \frac{1}{2}\|P-Q\|_1^2" />. Because{' '}
                      <strong>Total Variation (TV)</strong> <MathFormula tex="\frac{1}{2}\|P-Q\|_1 = \sup_A |P(A)-Q(A)|" />{' '}
                      caps worst-case event shift, bounding KL bounds <em>every</em> downstream decision metric!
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
                      Conditioning <MathFormula tex="Q^n" /> on empirical constraints{' '}
                      <MathFormula tex="\mathbb{E}_P[f_k(X)] = \alpha_k" /> concentrates mass on the{' '}
                      <strong>I-Projection</strong> <MathFormula tex="P^*" />. When <MathFormula tex="Q" /> is uniform,{' '}
                      <MathFormula tex="D(P\|Q) = \log_2|\mathcal{X}| - H(P)" />, so minimizing KL equals{' '}
                      <strong>Maximum Entropy (MaxEnt)</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Observe the <strong>Conditional Limit Theorem (Gibbs Conditioning Principle)</strong>: if you draw{' '}
                <MathFormula tex="n" /> independent photons or tokens from <MathFormula tex="Q" /> and observe only that
                their sample average energy equals <MathFormula tex="\alpha" />, then conditioned on that rare macrostate,
                the empirical distribution of a typical draw converges to the Boltzmann/exponential-family I-projection{' '}
                <MathFormula tex="P^*(x) \propto Q(x)e^{\lambda f(x)}" />!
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
                Notice the direction of KL in Sanov’s Theorem: <MathFormula tex="D(P^* \| Q)" />, NOT{' '}
                <MathFormula tex="D(Q \| P^*)" />! If <MathFormula tex="Q" /> assigns zero probability to an outcome that{' '}
                <MathFormula tex="P^*" /> requires, <MathFormula tex="D(P^* \| Q) = +\infty" />—which makes complete
                physical sense because it is strictly impossible for source <MathFormula tex="Q" /> to emit a symbol it
                has probability 0 of generating!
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
                      Test <MathFormula tex="H_0: X^n \sim P_0" /> vs. <MathFormula tex="H_1: X^n \sim P_1" />. Fix{' '}
                      <strong>Type-I error</strong> <MathFormula tex="\alpha_n = P_0^n(A_n^c) \le \epsilon" /> (for ANY{' '}
                      <MathFormula tex="\epsilon \in (0,1)" />!). Choosing <MathFormula tex="A_n" /> around{' '}
                      <MathFormula tex="P_0" />’s typical set makes <strong>Type-II error</strong>{' '}
                      <MathFormula tex="\beta_n = P_1^n(A_n)" /> decay at rate <MathFormula tex="D(P_0 \| P_1)" />—even
                      independent of <MathFormula tex="\epsilon" /> to first order!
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
                      To minimize total error <MathFormula tex="P_e^{(n)} = \pi_0\alpha_n + \pi_1\beta_n" />, Sanov’s
                      boundary sits at the tilted distribution{' '}
                      <MathFormula tex="P_{\lambda^*}(x) \propto P_0(x)^{\lambda^*} P_1(x)^{1-\lambda^*}" /> equidistant
                      from both hypotheses:{' '}
                      <MathFormula tex="D(P_{\lambda^*}\|P_0) = D(P_{\lambda^*}\|P_1) = C(P_0, P_1)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--border-strong)' }}>
                <div className="panel-box-title">Neyman–Pearson Likelihood Ratio Is Purely a Type Test</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Accepting <MathFormula tex="H_0" /> iff{' '}
                  <MathFormula tex="\frac{1}{n}\log_2 \frac{P_0^n(x^n)}{P_1^n(x^n)} \ge \gamma" /> rewrites identically in
                  terms of empirical type <MathFormula tex="P_{x^n}" /> as{' '}
                  <MathFormula tex="D(P_{x^n} \| P_1) - D(P_{x^n} \| P_0) \ge \gamma" />: the decision hyperplane is a
                  half-space in empirical frequency space!
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why can <strong>Chernoff–Stein</strong> achieve exponent <MathFormula tex="D(P_0 \| P_1)" /> while{' '}
                <strong>Chernoff Information</strong> only hits the smaller midpoint{' '}
                <MathFormula tex="C(P_0, P_1)" />? Because in Chernoff–Stein, you only need{' '}
                <MathFormula tex="\alpha_n \le \epsilon" /> (say <MathFormula tex="1\%" /> false alarm—constant, not
                exponentially decaying!), so you can put the acceptance boundary right at the edge of{' '}
                <MathFormula tex="P_0" />’s typical set, forcing <MathFormula tex="P_1" /> to travel the full KL
                distance <MathFormula tex="D(P_0 \| P_1)" />. When you demand <em>both</em> <MathFormula tex="\alpha_n" />{' '}
                and <MathFormula tex="\beta_n" /> decay exponentially at equal speed, they meet at the Chernoff midpoint!
              </p>
            </>
          ),
          terms: ['Chernoff–Stein Lemma', 'Chernoff Information', 'Neyman–Pearson Lemma'],
          references: [
            {
              label: 'A Measure of Asymptotic Efficiency for Tests of a Hypothesis Based on the sum of Observations',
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
                    'Computes D(P₀ ‖ P₁) in bits/sample; notice 0·log(0/q) = 0 is handled by filtering pi > 0.',
                },
                {
                  title: '2. Neyman–Pearson Fixed-n Stein Sizing',
                  lines: [6, 7, 8, 9],
                  tag: 'Stein Bound',
                  explanation:
                    'To achieve Type-II miss rate β ≤ 10⁻⁶ at fixed false-alarm α, you need roughly ⌈log₂(1/β) / D(P₀‖P₁)⌉ samples.',
                },
                {
                  title: '3. Symmetric Chernoff Exponent Bisection/Grid',
                  lines: [11, 12, 13, 14, 15, 16, 17, 18, 19],
                  tag: 'Chernoff C',
                  explanation:
                    'Minimizes the Bhattacharyya/Chernoff affinity ∑ P₀(x)^λ P₁(x)^(1−λ) over λ ∈ [0,1]; −log₂(min) gives the exact symmetric error exponent C(P₀, P₁).',
                },
                {
                  title: '4. Online Wald SPRT Stopping Rule',
                  lines: [21, 22, 23, 24, 25, 26, 27, 28, 29],
                  tag: 'Online SPRT',
                  explanation:
                    'Updates cumulative log-likelihood ratio LLR += log₂(P₁(x)/P₀(x)) per event and stops immediately upon crossing upper or lower Wald thresholds.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Under Wald’s Sequential Probability Ratio Test (SPRT), the expected sample count under{' '}
                <MathFormula tex="H_0" /> is <MathFormula tex="\mathbb{E}_{P_0}[N] \approx \frac{\log_2(1/\beta)}{D(P_0\|P_1)}" />{' '}
                AND under <MathFormula tex="H_1" /> is <MathFormula tex="\mathbb{E}_{P_1}[N] \approx \frac{\log_2(1/\alpha)}{D(P_1\|P_0)}" />—simultaneously
                achieving <em>both</em> asymmetric Stein exponents in expectation! That is why production canary
                analysis and clinical trials prefer sequential tests over fixed-sample batches.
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
              scenario="A fraud detection system compares legitimate traffic P₀ = Bern(0.05) against bot traffic P₁ = Bern(0.40). Here D(P₀‖P₁) ≈ 0.562 bits/event, D(P₁‖P₀) ≈ 0.903 bits/event, and symmetric Chernoff Information C(P₀, P₁) ≈ 0.175 bits/event."
              prompt="If you allow a 2% false-positive rate (α ≤ 0.02) and want miss rate β ≤ 2⁻¹⁴ (≈ 6.1×10⁻⁵) under a fixed-length Neyman–Pearson test, approximately how many events n are required vs. forcing BOTH α and β ≤ 2⁻¹⁴?"
              options={[
                {
                  id: 'a',
                  label: 'Asymmetric Neyman–Pearson needs n ≈ ⌈14 / 0.562⌉ ≈ 25 events, whereas forcing both α, β ≤ 2⁻¹⁴ needs n ≈ ⌈14 / 0.175⌉ = 80 events',
                  detail: 'Chernoff–Stein uses D(P₀‖P₁) = 0.562 when α ≤ 0.02 is fixed, whereas simultaneous exponential decay of both errors hits symmetric C(P₀, P₁) = 0.175.',
                },
                {
                  id: 'b',
                  label: 'Asymmetric Neyman–Pearson uses D(P₁‖P₀) = 0.903 (n ≈ 16 events), while symmetric error uses the average (0.562+0.903)/2',
                  detail: 'Fixing α = P₀(reject H₀) ≤ ε gives exponent D(P₀‖P₁) (not D(P₁‖P₀)), and Chernoff C(P₀,P₁) is strictly less than the arithmetic mean.',
                },
                {
                  id: 'c',
                  label: 'Both regimes require identical n = 80 events because Neyman–Pearson cannot beat Chernoff Information',
                  detail: 'Chernoff Information bounds balanced error, whereas allowing constant α = 0.02 lets Neyman–Pearson achieve the larger Stein exponent D(P₀‖P₁).',
                },
                {
                  id: 'd',
                  label: 'Fixing α ≤ 0.02 makes β decay only polynomially at 1/n, so exponential sample sizing is impossible',
                  detail: 'Even with α ≤ ε fixed, β decays exponentially at 2^(−n·D(P₀‖P₁)).',
                },
              ]}
              correctId="a"
              explanation="By the Chernoff–Stein Lemma, fixing Type-I error αₙ ≤ 0.02 yields Type-II error βₙ ≈ 2^(−n·D(P₀‖P₁)), so n ≈ ⌈14 / 0.562⌉ = 25 events suffices to push β ≤ 2⁻¹⁴! In contrast, demanding BOTH false-positive α and false-negative β decay to 2⁻¹⁴ pushes the boundary to the equidistant Chernoff midpoint C(P₀, P₁) ≈ 0.175, requiring ~80 events."
            />
          ),
          notes: (
            <>
              <p>
                Notice how switching the roles of <MathFormula tex="H_0" /> and <MathFormula tex="H_1" /> changes the
                sample count dramatically when KL is asymmetric (<MathFormula tex="0.562" /> vs.{' '}
                <MathFormula tex="0.903" /> bits/event): a rare anomaly <MathFormula tex="P_1" /> is easier to falsify
                against <MathFormula tex="P_0" /> than vice versa!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
