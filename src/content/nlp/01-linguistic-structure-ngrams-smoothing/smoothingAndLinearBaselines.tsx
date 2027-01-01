import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { NgramPerplexitySmoothingLab } from './labs/NgramPerplexitySmoothingLab';

function SmoothingComparisonSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Laplace add-alpha, Good-Turing frequency-of-frequency discounting, and Interpolated Kneser-Ney continuation smoothing"
    >
      {/* Box 1: Laplace */}
      <rect x="18" y="16" width="228" height="192" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="132" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        1. Laplace (Add-α)
      </text>
      <text x="132" y="62" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        (C(w_&#123;t-1&#125;, w_t) + α) / (C + α|V|)
      </text>
      <rect x="34" y="78" width="196" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="132" y="98" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Steals too much mass when |V| is large!
      </text>
      <text x="132" y="116" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        If C=10, |V|=50k, α=1:
      </text>
      <text x="132" y="131" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        99.98% mass goes to unseen pairs!
      </text>
      <text x="132" y="170" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Good only for Naive Bayes (small |V|),
      </text>
      <text x="132" y="186" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        never for N-gram LMs.
      </text>

      {/* Box 2: Good-Turing */}
      <rect x="266" y="16" width="228" height="192" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="380" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        2. Good–Turing
      </text>
      <text x="380" y="62" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        c* = (c + 1) · N_&#123;c+1&#125; / N_c
      </text>
      <rect x="282" y="78" width="196" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="380" y="98" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Uses count-of-counts N_c:
      </text>
      <text x="380" y="116" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Total unseen mass ≈ N₁ / N
      </text>
      <text x="380" y="131" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        (Singleton ratio estimates unseen!)
      </text>
      <text x="380" y="170" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Limitation: treats all unseen words
      </text>
      <text x="380" y="186" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        uniformly; ignores backoff context.
      </text>

      {/* Box 3: Interpolated Kneser-Ney */}
      <rect x="514" y="16" width="228" height="192" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="628" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        3. Interpolated Kneser–Ney
      </text>
      <text x="628" y="62" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        max(c - d, 0)/C + λ · P_cont(w)
      </text>
      <rect x="530" y="78" width="196" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="628" y="98" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        1) Absolute discount d ≈ 0.75
      </text>
      <text x="628" y="115" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        2) Continuation P_cont(w) counts
      </text>
      <text x="628" y="131" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        distinct left contexts N₁₊(• w)!
      </text>
      <text x="628" y="170" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Gold standard for N-gram LMs
      </text>
      <text x="628" y="186" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        (KenLM, ASR lattices, edge priors).
      </text>
    </svg>
  );
}

export const smoothingAndLinearBaselinesTopic: Topic = {
  id: 'smoothing-kneser-ney-linear-baselines',
  number: '1.3',
  title: 'Smoothing, Interpolated Kneser–Ney & Linear Baselines',
  summary:
    'Redistribute probability mass cleanly from seen events to unseen events via Laplace, Good–Turing, and Interpolated Kneser–Ney smoothing, and build fast Naive Bayes and Logistic Regression baselines.',
  status: 'ready',
  sections: [
    {
      id: 'laplace-good-turing-kneser-ney',
      number: '1.3.1',
      title: 'Laplace, Good–Turing & Interpolated Kneser–Ney Smoothing',
      depth: 'internals',
      summary:
        'Why add-one fails at large vocabulary sizes, how Good–Turing uses singleton frequency-of-frequency counts, and why Kneser–Ney continuation counts beat raw unigrams.',
      terms: [
        'Laplace smoothing',
        'Good–Turing estimation',
        'absolute discounting',
        'Interpolated Kneser–Ney',
        'continuation probability',
        'backoff vs. interpolation',
      ],
      slides: [
        {
          id: 'smoothing-motivating-vocab',
          title: 'The &ldquo;San Francisco&rdquo; Paradox: Why Raw Unigrams Mislead Backoff',
          subtitle: 'Shaving mass from seen counts works only if the fallback distribution measures versatility, not raw frequency.',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'Good smoothing must reserve the right amount of unseen mass AND distribute it toward words that appear in diverse contexts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--purple)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Example: &ldquo;I couldn&apos;t see without my reading ___&rdquo;
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose neither <span className="mono">&ldquo;reading glasses&rdquo;</span> nor{' '}
                  <span className="mono">&ldquo;reading Francisco&rdquo;</span> appeared in our training set. If we fall
                  back to raw unigram counts, <span className="mono">&ldquo;Francisco&rdquo;</span> might appear 500
                  times (almost exclusively after <span className="mono">&ldquo;San&rdquo;</span>) while{' '}
                  <span className="mono">&ldquo;glasses&rdquo;</span> appears only 100 times—fooling a naive backoff
                  model into preferring <em>&ldquo;reading Francisco&rdquo;</em>!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Backoff vs. Interpolation
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Backoff (Katz):</strong> Consult lower-order <span className="mono">(N-1)</span>-gram <em>only</em> when <span className="mono">N</span>-gram count is zero.</li>
                      <li><strong>Interpolation:</strong> Always blend higher- and lower-order estimates using learned weights <span className="mono">λ</span> so lower-order evidence helps even low-count seen bigrams.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Core Smoothing Primitives
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Discounting:</strong> Subtract mass from observed counts (multiplicative or fixed <span className="mono">d ∈ (0,1)</span>) so total probability remains 1.0.</li>
                      <li><strong>Continuation Count <span className="mono">N₁₊(• w)</span>:</strong> Number of <em>distinct left contexts</em> preceding <span className="mono">w</span>—measures versatility!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              This insight—that a word&apos;s likelihood of completing an <em>unseen</em> context depends on how many{' '}
              <em>different</em> words precede it rather than its total corpus count—is the exact breakthrough that made
              Interpolated Kneser–Ney (1995) the undisputed N-gram gold standard for over two decades.
            </p>
          ),
        },
        {
          id: 'smoothing-diagram-formulas',
          title: 'Three Eras of Smoothing: Laplace, Good–Turing, Kneser–Ney',
          subtitle: 'How each method carves unseen mass and allocates it across candidates.',
          tag: 'Mechanism',
          takeaway: 'Good-Turing calibrates total unseen mass via singletons N₁/N; Kneser-Ney pairs constant discounting d ≈ 0.75 with continuation probability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SmoothingComparisonSvg />
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                  Interpolated Kneser–Ney Bigram Equation
                </div>
                <MathFormula
                  display
                  tex="P_{\text{KN}}(w_i \mid w_{i-1}) = \frac{\max\big(C(w_{i-1}, w_i) - d,\; 0\big)}{C(w_{i-1})} + \lambda(w_{i-1})\, P_{\text{cont}}(w_i)"
                />
                <MathFormula
                  display
                  tex="\lambda(w_{i-1}) = \frac{d}{C(w_{i-1})}\, N_{1+}(w_{i-1} \bullet), \qquad P_{\text{cont}}(w_i) = \frac{N_{1+}(\bullet w_i)}{\sum_{w'} N_{1+}(\bullet w')}"
                />
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  <strong>d</strong> ≈ 0.75 is the fixed absolute discount;{' '}
                  <strong>N₁₊(w_&#123;i-1&#125; •)</strong> counts distinct words observed after <span className="mono">w_&#123;i-1&#125;</span>{' '}
                  (guaranteeing <span className="mono">∑_&#123;w_i&#125; P_KN = 1</span>);{' '}
                  <strong>N₁₊(• w_i)</strong> counts distinct left predecessors of <span className="mono">w_i</span>; denominator{' '}
                  <span className="mono">∑ N₁₊(• w&apos;)</span> equals total unique bigrams in the corpus.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the normalization check in <span className="mono">λ(w_&#123;i-1&#125;)</span>! Suppose word{' '}
                <span className="mono">w_&#123;i-1&#125;</span> appears <span className="mono">C = 10</span> times
                followed by 4 distinct next words. Subtracting <span className="mono">d</span> from each of those 4
                positive bigram counts removes exactly <span className="mono">4 · d</span> total count mass, leaving
                missing probability <span className="mono">(4 · d) / 10 = (d / C) · N₁₊(w_&#123;i-1&#125; •)</span>.
                Multiplying that exact missing mass by <span className="mono">P_cont(w_i)</span> (which sums to 1 over{' '}
                <span className="mono">w_i</span>) guarantees a perfectly valid probability distribution!
              </p>
              <p>
                Why did constant subtraction <span className="mono">-d</span> replace Good–Turing? Church &amp; Gale (1991)
                discovered empirically that across large corpora, <span className="mono">c* ≈ c - 0.75</span> holds
                remarkably accurately for almost all small counts <span className="mono">c ≥ 1</span>!
              </p>
            </>
          ),
        },
        {
          id: 'smoothing-worked-kn',
          title: 'Worked Example: Kneser–Ney vs. Laplace on "reading ___"',
          subtitle: 'Hand-calculating continuation probabilities and λ weights on exact numbers.',
          tag: 'Worked Example',
          takeaway: 'Because "glasses" appears after 4 predecessors while "francisco" appears after only 1 ("san"), P_KN gives glasses 4× higher unseen probability.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Given: C(&ldquo;reading&rdquo;) = 4 across 3 distinct next words (books, news, articles), total unique bigrams = 20, d = 0.75
              </div>
              <div className="lab-grid-2" style={{ marginTop: '0.45rem' }}>
                <div style={{ padding: '0.6rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent)', marginBottom: '0.3rem' }}>
                    Step 1: Compute Interpolation Weight λ(&ldquo;reading&rdquo;)
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', lineHeight: 1.6 }}>
                    N₁₊(reading •) = 3 distinct right words
                    <br />
                    λ(reading) = (0.75 / 4) × 3 = 2.25 / 4 = <strong>0.5625</strong>
                  </div>
                </div>
                <div style={{ padding: '0.6rem', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--ok)', marginBottom: '0.3rem' }}>
                    Step 2: Unseen Bigram Scores P_KN(w | &ldquo;reading&rdquo;)
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', lineHeight: 1.6 }}>
                    P_cont(glasses) = 4 / 20 = 0.20 → P_KN = 0.5625 × 0.20 = <strong style={{ color: 'var(--ok)' }}>0.1125</strong>
                    <br />
                    P_cont(francisco) = 1 / 20 = 0.05 → P_KN = 0.5625 × 0.05 = <strong style={{ color: 'var(--danger)' }}>0.0281</strong>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: '0.55rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Compare <strong>Laplace (+1)</strong> with |V|=16: both unseen words receive identical{' '}
                <span className="mono">(0 + 1) / (4 + 16) = 0.0500</span>—destroying the distinction between versatile
                <em> glasses</em> and rigid <em>francisco</em>!
              </div>
            </div>
          ),
          notes: (
            <p>
              For production N-gram models (<span className="mono">N = 4</span> or <span className="mono">5</span>),
              Modified Kneser–Ney (Chen &amp; Goodman, 1999) uses three separate discounts <span className="mono">d₁, d₂, d₃₊</span>{' '}
              for counts 1, 2, and ≥3, and recurses the continuation formulation down every level except the highest order.
            </p>
          ),
        },
        {
          id: 'ngram-smoothing-lab-slide',
          title: 'Interactive Lab: Perplexity & Kneser–Ney Smoothing',
          subtitle: 'Experiment with MLE, Laplace, Good–Turing, and Interpolated Kneser–Ney on held-out test text.',
          tag: 'Interactive Lab',
          takeaway: 'Watch MLE explode to ∞ on a single unseen bigram while Kneser–Ney reserves unseen mass proportionally to context diversity.',
          visual: <NgramPerplexitySmoothingLab />,
          notes: (
            <>
              <p>
                Try switching between <strong>MLE</strong> and <strong>Interpolated Kneser–Ney</strong> on the{' '}
                <em>San Francisco vs. Glasses</em> preset, then adjust the absolute discount <span className="mono">d</span>{' '}
                slider to observe how higher <span className="mono">d</span> shifts more probability mass from observed
                bigrams into the continuation prior <span className="mono">P_cont</span>.
              </p>
            </>
          ),
        },
        {
          id: 'ngram-sota-triage',
          title: 'Modern Role of Kneser–Ney & Staff Production Triage',
          subtitle: 'Where classic N-gram LMs still win over Transformers in 2024–2026 systems.',
          tag: 'Production',
          takeaway: 'Compressed Kneser-Ney tries (KenLM) score queries in microseconds on CPU with zero GPU memory—ideal for ASR rescoring, anomaly filters, and edge priors.',
          visual: (
            <div className="lab-grid-2">
              <Callout kind="production" title="Where KenLM / Kneser–Ney Still Runs in Production">
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.55 }}>
                  <li>
                    <strong>Corpus Quality Filtering:</strong> CCNet / RedPajama filter trillions of web crawl documents
                    using fast 5-gram Kneser–Ney Wikipedia perplexity thresholds on cheap CPUs before LLM pretraining.
                  </li>
                  <li>
                    <strong>Edge ASR &amp; Keyboard Decoding:</strong> Sub-millisecond shallow fusion with CTC/RNN-T audio
                    beams (Chapter 10) using 10–50 MB memory-mapped KenLM tries.
                  </li>
                </ul>
              </Callout>
              <Callout kind="research" title="2024–2026 Hybrid Revival: Infini-gram">
                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  Liu et al. (2024) showed <strong>∞-gram</strong> (unbounded-order N-gram via suffix arrays over
                  trillion-token corpora) complements neural LLMs: interpolating a trillion-token exact suffix-array
                  distribution with a 7B LLM lowers domain perplexity and detects pretraining data contamination instantly.
                </p>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Even in an era of billion-parameter Transformers, O(1)-lookup statistical models remain indispensable as
              fast pre-filters, audit tools for memorization/contamination, and ultra-low-latency CPU priors.
            </p>
          ),
        },
      ],
    },
    {
      id: 'naive-bayes-logreg-baselines',
      number: '1.3.2',
      title: 'Naive Bayes & Logistic Regression Text Baselines',
      depth: 'mechanism',
      summary:
        'Generative Multinomial Naive Bayes vs. discriminative Logistic Regression (MaxEnt) for text classification, correlated-feature double counting, and production triage.',
      terms: [
        'Bag-of-Words (BoW)',
        'Multinomial Naive Bayes',
        'conditional independence',
        'Logistic Regression (MaxEnt)',
        'double counting',
      ],
      slides: [
        {
          id: 'linear-baselines-primer',
          title: 'Before Launching a GPU: Strong Linear Text Baselines',
          subtitle: 'Generative Naive Bayes models P(x, y); discriminative Logistic Regression models P(y | x) directly.',
          tag: 'Baselines',
          fragments: 2,
          takeaway: 'Never deploy a neural classifier without beating a TF-IDF + Logistic Regression baseline first.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: 100,000 Support Tickets per Second
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  You need to route incoming tickets into 20 categories with &lt;2 ms p99 latency on CPU. Representing
                  each document as a <strong>Bag-of-Words</strong> (ignoring word order, counting unigrams + bigrams)
                  lets two linear classifiers solve 90% of routing tasks effortlessly.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Multinomial Naive Bayes (Generative)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Learns how each class generates words: computes class priors <span className="mono">P(c)</span> and
                      Laplace-smoothed word likelihoods <span className="mono">P(w | c)</span> in a single closed-form
                      pass over counts. Assumes words are <em>conditionally independent</em> given class <span className="mono">c</span>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Logistic Regression / MaxEnt (Discriminative)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Directly optimizes class boundaries <span className="mono">P(c | x)</span> via softmax over
                      weighted feature sums <span className="mono">w_c · x + b_c</span> with L2 regularization. Handles
                      correlated features cleanly without double-counting evidence.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice both Naive Bayes and Logistic Regression make linear decision boundaries in log-space! The
              difference is how weights are estimated: Naive Bayes sets each word&apos;s log-likelihood ratio independently
              from counts, whereas Logistic Regression solves a convex optimization across all features jointly.
            </p>
          ),
        },
        {
          id: 'nb-vs-logreg-math',
          title: 'Mathematical Comparison: Naive Bayes vs. Logistic Regression',
          subtitle: 'Closed-form generative log-posterior vs. convex discriminative cross-entropy.',
          tag: 'Mathematics',
          takeaway: 'Logistic Regression splits weight across correlated features, whereas Naive Bayes double-counts correlated words and produces overconfident posteriors.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Multinomial Naive Bayes (Add-α)
                </div>
                <MathFormula
                  display
                  tex="\hat{c} = \arg\max_{c \in \mathcal{C}} \left[ \log P(c) + \sum_{i=1}^{|d|} \log P(w_i \mid c) \right]"
                />
                <MathFormula
                  display
                  tex="P(w \mid c) = \frac{C(w, c) + \alpha}{\sum_{w' \in V} C(w', c) + \alpha |V|}"
                />
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Training time: <strong>O(N_tokens)</strong> single pass, zero gradient descent. Fast on tiny datasets
                  (high bias, low variance).
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                  Multinomial Logistic Regression (L2)
                </div>
                <MathFormula
                  display
                  tex="P(y = c \mid \mathbf{x}) = \frac{\exp(\mathbf{w}_c^\top \mathbf{x} + b_c)}{\sum_{c'} \exp(\mathbf{w}_{c'}^\top \mathbf{x} + b_{c'})}"
                />
                <MathFormula
                  display
                  tex="\mathcal{L} = -\sum_{i} \log P(y_i \mid \mathbf{x}_i) + \frac{\lambda}{2}\sum_c \|\mathbf{w}_c\|_2^2"
                />
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Convex objective: unique global optimum via L-BFGS / SGD. Better calibrated probabilities and higher
                  accuracy as data grows.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Ng &amp; Jordan (2001) proved a classic theorem: Naive Bayes reaches its asymptotic accuracy faster on very
              small training sets (<span className="mono">O(log n)</span> samples vs. <span className="mono">O(n)</span>{' '}
              for Logistic Regression), while Logistic Regression achieves strictly lower asymptotic error once enough
              labeled documents exist to learn feature correlations.
            </p>
          ),
        },
        {
          id: 'nb-worked-double-count',
          title: 'Worked Example: How Correlated Words Fool Naive Bayes',
          subtitle: 'Comparing Spam vs. Ham scoring when "San" and "Francisco" (or "free" and "prize") always co-occur.',
          tag: 'Worked Example',
          takeaway: 'If two words always appear together, Naive Bayes multiplies their likelihood ratios twice, pushing P(spam|x) toward extreme 0.99+ probabilities.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Setup: Equal Priors P(Spam) = P(Ham) = 0.5; Document = &ldquo;free prize&rdquo;</div>
              <div className="lab-grid-2" style={{ marginTop: '0.4rem' }}>
                <div style={{ padding: '0.6rem', background: 'var(--warn-soft)', borderRadius: 'var(--radius-sm)', fontSize: '0.79rem' }}>
                  <strong>Naive Bayes (Assumes Independence):</strong>
                  <br />
                  Suppose <span className="mono">P(free|Spam)/P(free|Ham) = 5</span> and{' '}
                  <span className="mono">P(prize|Spam)/P(prize|Ham) = 5</span>, even though in data{' '}
                  <span className="mono">&ldquo;free&rdquo;</span> and <span className="mono">&ldquo;prize&rdquo;</span>{' '}
                  always co-occur!
                  <br />
                  NB posterior odds = <span className="mono">1 × 5 × 5 = 25:1</span> →{' '}
                  <span className="mono">P(Spam|x) = 25/26 = 96.2%</span> (double-counted!).
                </div>
                <div style={{ padding: '0.6rem', background: 'var(--ok-soft)', borderRadius: 'var(--radius-sm)', fontSize: '0.79rem' }}>
                  <strong>Logistic Regression (Joint Weights):</strong>
                  <br />
                  Optimization notices <span className="mono">x_free ≡ x_prize</span> carry redundant signal, so L2
                  regularization splits the true log-odds <span className="mono">ln(5) ≈ 1.61</span> evenly:{' '}
                  <span className="mono">w_free = 0.805, w_prize = 0.805</span>.
                  <br />
                  LR posterior odds = <span className="mono">exp(1.61) = 5:1</span> →{' '}
                  <span className="mono">P(Spam|x) = 5/6 = 83.3%</span> (calibrated!).
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              In real corpora, adding bigram or trigram features makes the double-counting problem dramatically worse for
              Naive Bayes (<span className="mono">&ldquo;new&rdquo;</span>, <span className="mono">&ldquo;york&rdquo;</span>,
              and <span className="mono">&ldquo;new york&rdquo;</span> all get counted independently), whereas Logistic
              Regression with L2 regularization distributes weights cleanly across overlapping n-gram features.
            </p>
          ),
        },
        {
          id: 'linear-baseline-check',
          title: 'Retrieval Check & Production Baseline Triage',
          subtitle: 'Verify when to use Naive Bayes, Logistic Regression, or a neural encoder.',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CheckQuestion
                prompt="You add character 3-grams, word unigrams, and word bigrams as overlapping features to a text toxicity classifier with 200,000 labeled comments. Why does L2-regularized Logistic Regression outperform Multinomial Naive Bayes here?"
                scenario="Many features overlap heavily (e.g., 'toxic', 'toxi', 'oxic', 'is toxic')."
                options={[
                  {
                    id: 'a',
                    label: 'Logistic Regression jointly weights correlated and overlapping features via convex cross-entropy optimization, avoiding Naive Bayes double-counting and probability miscalibration.',
                    detail: 'True: discriminative optimization splits weights across redundant features.',
                  },
                  {
                    id: 'b',
                    label: 'Naive Bayes cannot handle Laplace smoothing when bigrams are included.',
                    detail: 'False: add-α works on any discrete feature vocabulary.',
                  },
                  {
                    id: 'c',
                    label: 'Logistic Regression automatically learns deep syntactic parse trees from Bag-of-Words.',
                    detail: 'False: both are linear models over explicit feature vectors.',
                  },
                  {
                    id: 'd',
                    label: 'Naive Bayes takes O(n³) time to train whereas Logistic Regression is closed-form.',
                    detail: 'Backwards: Naive Bayes is O(N) closed-form; Logistic Regression requires iterative optimization.',
                  },
                ]}
                correctId="a"
                explanation="Because overlapping unigrams, bigrams, and character n-grams violate conditional independence massively, Naive Bayes over-accumulates redundant evidence and miscalibrates probabilities. With 200k labeled examples, L2-regularized Logistic Regression learns joint weights cleanly."
              />
              <Callout kind="production" title="Staff Triage: FastText / TF-IDF + Logistic Regression First">
                Before provisioning GPU inference for a transformer classifier, benchmark TF-IDF (word 1–2 grams + char
                3–5 grams) + Logistic Regression (or subword FastText). It trains in seconds, runs in &lt;1 ms per
                request on CPU, exposes exact per-token feature weights for compliance audits, and gives you a calibrated
                hard baseline.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              In Chapter 2, we replace fixed word vocabularies and naive space-splitting with learned{' '}
              <strong>subword tokenizers</strong> (BPE, WordPiece, Unigram) and discover how tokenization itself drives
              multilingual cost skew, arithmetic errors, and security injection surfaces.
            </p>
          ),
        },
      ],
    },
  ],
};
