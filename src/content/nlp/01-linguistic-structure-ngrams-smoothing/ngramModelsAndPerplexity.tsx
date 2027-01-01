import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function BigramWindowSvg() {
  return (
    <svg
      viewBox="0 0 760 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Markov bigram context window over a sentence padded with start and end boundary tokens"
    >
      <defs>
        <marker id="ngArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {[
        { x: 24, w: 72, tok: '<s>', sub: 't=0', bg: 'var(--bg-subtle)', fg: 'var(--text-muted)', bd: 'var(--border-strong)' },
        { x: 124, w: 92, tok: 'I', sub: 't=1', bg: 'var(--accent-soft)', fg: 'var(--accent)', bd: 'var(--accent-border)' },
        { x: 244, w: 100, tok: 'love', sub: 't=2', bg: 'var(--accent-soft)', fg: 'var(--accent)', bd: 'var(--accent-border)' },
        { x: 372, w: 124, tok: 'natural', sub: 't=3 (context)', bg: 'var(--purple-soft)', fg: 'var(--purple)', bd: 'var(--purple)' },
        { x: 524, w: 128, tok: 'language', sub: 't=4 (target)', bg: 'var(--ok-soft)', fg: 'var(--ok)', bd: 'var(--ok)' },
        { x: 678, w: 62, tok: '</s>', sub: 't=5', bg: 'var(--bg-subtle)', fg: 'var(--text-muted)', bd: 'var(--border-strong)' },
      ].map((b) => (
        <g key={b.sub}>
          <rect x={b.x} y="48" width={b.w} height="44" rx="8" fill={b.bg} stroke={b.bd} strokeWidth="1.8" />
          <text x={b.x + b.w / 2} y="74" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill={b.fg}>
            {b.tok}
          </text>
          <text x={b.x + b.w / 2} y="109" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
            {b.sub}
          </text>
        </g>
      ))}

      {/* Bigram highlight bracket */}
      <rect x="364" y="38" width="296" height="82" rx="10" fill="none" stroke="var(--accent)" strokeDasharray="5 3" strokeWidth="1.6" />
      <path d="M 434 48 C 460 18, 558 18, 584 46" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ngArr)" />
      <rect x="442" y="8" width="136" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="510" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        P(language | natural)
      </text>

      <rect x="40" y="138" width="680" height="54" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="380" y="160" textAnchor="middle" fontSize="11.5" fontWeight="650" fill="var(--text)">
        Bigram (Order-1 Markov) discards &ldquo;I love&rdquo; when predicting &ldquo;language&rdquo;:
      </text>
      <text x="380" y="179" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P(language | &lt;s&gt;, I, love, natural)  ≈  P(language | natural)
      </text>
    </svg>
  );
}

const MLE_PYTHON_CODE = `import math
from collections import Counter

def train_bigram_mle(sentences: list[str]):
    uni = Counter()
    bi = Counter()
    for s in sentences:
        toks = ["<s>"] + s.lower().split() + ["</s>"]
        uni.update(toks)
        bi.update(zip(toks[:-1], toks[1:]))
    return uni, bi

def log_sentence_prob(tokens: list[str], uni: Counter, bi: Counter) -> float:
    log2_p = 0.0
    for prev_w, curr_w in zip(tokens[:-1], tokens[1:]):
        c_bi = bi[(prev_w, curr_w)]
        c_prev = uni[prev_w]
        if c_bi == 0 or c_prev == 0:
            return float("-inf")
        log2_p += math.log2(c_bi / c_prev)
    return log2_p`;

export const ngramModelsAndPerplexityTopic: Topic = {
  id: 'ngram-models-perplexity',
  number: '1.2',
  title: 'N-gram Markov Language Models & Perplexity',
  summary:
    'Factor sentence probabilities via the chain rule and Markov independence, estimate N-grams via MLE in log-space, and derive Perplexity from cross-entropy.',
  status: 'ready',
  sections: [
    {
      id: 'markov-chain-rule-mle',
      number: '1.2.1',
      title: 'Autoregressive Factoring, Markov Assumption & MLE',
      depth: 'concept',
      summary:
        'Breaking the combinatorial explosion of full sentence history using N-1 token context windows and boundary padding.',
      terms: [
        'language model',
        'chain rule of probability',
        'Markov assumption',
        'N-gram',
        'Maximum Likelihood Estimation (MLE)',
        'log-probability underflow',
      ],
      slides: [
        {
          id: 'ngram-motivating-vocab',
          title: 'Predicting the Next Word Without Memorizing Every Sentence',
          subtitle: 'Why exact history lookup fails and how the Markov approximation makes probability estimation tractable.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'An N-gram model approximates the probability of word w_t given all past history by conditioning only on the last N-1 words.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Scoring Fluency (&ldquo;wreck a nice beach&rdquo; vs. &ldquo;recognize speech&rdquo;)
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Speech recognizers, spell checkers, and autocomplete engines all need a score{' '}
                  <span className="mono">P(w₁, w₂, …, w_T)</span> telling them which word sequence sounds like real
                  language. Yet even for a 20-word sentence over a 50,000-word vocabulary, there are{' '}
                  <span className="mono">50,000²⁰ ≈ 10⁹⁴</span> possible sentences—more than atoms in the observable
                  universe!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Core Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Chain Rule:</strong> Exact factorization <span className="mono">P(w₁…w_T) = ∏ P(w_t | w₁…w_&#123;t-1&#125;)</span>.</li>
                      <li><strong>Markov Assumption (Order k):</strong> Only the last <span className="mono">k = N - 1</span> tokens matter.</li>
                      <li><strong>N-gram:</strong> A contiguous slice of <span className="mono">N</span> tokens (<span className="mono">N=1</span> unigram, <span className="mono">N=2</span> bigram, <span className="mono">N=3</span> trigram).</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Boundary Tokens &amp; MLE Counting
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>&lt;s&gt; and &lt;/s&gt;:</strong> Explicit start/end markers ensure probabilities over all sentence lengths sum cleanly to 1.</li>
                      <li><strong>MLE (Maximum Likelihood):</strong> Relative frequency ratio <span className="mono">C(w_&#123;t-1&#125;, w_t) / C(w_&#123;t-1&#125;)</span>.</li>
                      <li><strong>Log-Space:</strong> Always sum <span className="mono">log P</span> instead of multiplying tiny floats.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Without <span className="mono">&lt;/s&gt;</span>, a language model has no proper stopping distribution: the
              probabilities of length-1 sentences sum to 1, length-2 sentences sum to 1, and summing over all lengths
              diverges to infinity! Adding <span className="mono">&lt;/s&gt;</span> makes sentence length part of the
              probability space so <span className="mono">∑_&#123;W ∈ Σ*&#125; P(W) = 1</span>.
            </p>
          ),
        },
        {
          id: 'ngram-window-diagram',
          title: 'Visualizing the Sliding Markov Context Window',
          subtitle: 'Exact chain rule vs. N-gram truncation and parameter scaling.',
          tag: 'Mechanism',
          takeaway: 'Increasing N captures longer dependencies at the cost of exponential parameter growth O(|V|^N) and severe data sparsity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BigramWindowSvg />
              <div className="panel-box">
                <MathFormula
                  display
                  tex="P(w_1^T) = \prod_{t=1}^{T} P(w_t \mid w_1^{t-1}) \approx \prod_{t=1}^{T} P(w_t \mid w_{t-N+1}^{t-1}), \qquad \hat{P}_{\text{MLE}}(w_t \mid w_{t-1}) = \frac{C(w_{t-1}, w_t)}{C(w_{t-1})}"
                />
                <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                  Here <strong>w₁ᵀ</strong> denotes the sequence <span className="mono">(w₁, …, w_T)</span>;{' '}
                  <strong>C(·)</strong> is the raw corpus count; for unigrams (<span className="mono">N=1</span>),{' '}
                  <span className="mono">P(w_t) = C(w_t) / N_tokens</span>.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the trade-off as <span className="mono">N</span> increases: with vocabulary{' '}
                <span className="mono">|V| = 50,000</span>, a bigram table has up to{' '}
                <span className="mono">2.5 × 10⁹</span> possible entries, a trigram table{' '}
                <span className="mono">1.25 × 10¹⁴</span>, and a 5-gram table{' '}
                <span className="mono">3.1 × 10²³</span>.
              </p>
              <p>
                Classic statistical systems store only <em>observed</em> n-grams in compressed tries (such as KenLM), yet
                every unseen combination defaults to zero unless smoothed.
              </p>
            </>
          ),
        },
        {
          id: 'ngram-worked-counts',
          title: 'Worked Example: Computing Bigram MLE by Hand',
          subtitle: 'Counting transitions over a 3-sentence corpus and scoring a held-out sentence.',
          tag: 'Worked Example',
          takeaway: 'Every probability leaving a given conditioning context w_{t-1} sums to 1.0, including transitions into </s>.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Training Corpus (3 Sentences)</div>
                <div className="mono" style={{ fontSize: '0.78rem', lineHeight: 1.7, background: 'var(--bg-code)', padding: '0.55rem', borderRadius: 'var(--radius-sm)' }}>
                  1. &lt;s&gt; I love NLP &lt;/s&gt;
                  <br />
                  2. &lt;s&gt; I love math &lt;/s&gt;
                  <br />
                  3. &lt;s&gt; NLP is fun &lt;/s&gt;
                </div>
                <div style={{ marginTop: '0.55rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Unigram counts C(w):</strong>
                  <br />
                  <span className="mono">&lt;s&gt;: 3, I: 2, love: 2, NLP: 2, math: 1, is: 1, fun: 1, &lt;/s&gt;: 3</span>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Bigram MLE Ratios &amp; Test Score</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  <li><span className="mono">P(I | &lt;s&gt;) = 2/3 ≈ 0.667</span>; <span className="mono">P(NLP | &lt;s&gt;) = 1/3</span></li>
                  <li><span className="mono">P(love | I) = 2/2 = 1.000</span></li>
                  <li><span className="mono">P(NLP | love) = 1/2 = 0.500</span>; <span className="mono">P(math | love) = 1/2</span></li>
                  <li><span className="mono">P(&lt;/s&gt; | NLP) = 1/2 = 0.500</span>; <span className="mono">P(is | NLP) = 1/2</span></li>
                </ul>
                <div style={{ marginTop: '0.5rem', padding: '0.45rem', background: 'var(--ok-soft)', borderRadius: 'var(--radius-xs)', fontSize: '0.77rem' }}>
                  <strong>Test &ldquo;&lt;s&gt; I love NLP &lt;/s&gt;&rdquo;:</strong>
                  <br />
                  <span className="mono">(2/3) × (1) × (1/2) × (1/2) = 1/6 ≈ 0.167</span>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Check the row sum invariant: out of <span className="mono">&ldquo;NLP&rdquo;</span> (count 2), one
              occurrence goes to <span className="mono">&lt;/s&gt;</span> and one goes to{' '}
              <span className="mono">&ldquo;is&rdquo;</span>, so <span className="mono">0.5 + 0.5 = 1.0</span>. Now test{' '}
              <span className="mono">&ldquo;&lt;s&gt; I love fun &lt;/s&gt;&rdquo;</span>: because{' '}
              <span className="mono">C(love, fun) = 0</span>, MLE immediately assigns probability <strong>0</strong>!
            </p>
          ),
        },
        {
          id: 'ngram-mle-code',
          title: 'Code Walkthrough: Bigram MLE & IEEE-754 Underflow Prevention',
          subtitle: 'Always accumulate log2 probabilities instead of multiplying raw probabilities.',
          tag: 'Implementation',
          takeaway: 'Multiplying probabilities of ~0.01 across 200 words hits 10^-400, underflowing IEEE-754 float64 (min normal ~2.2e-308) straight to 0.0.',
          visual: (
            <CodeWalkthrough
              title="Bigram MLE Training & Log-Space Scoring"
              filename="ngram_mle.py"
              language="python"
              code={MLE_PYTHON_CODE}
              steps={[
                {
                  title: 'Pad sentence boundaries',
                  lines: [7, 8, 9],
                  explanation: 'Prepend <s> and append </s> so start-of-sentence and stop probabilities are explicitly normalized.',
                  tag: 'Boundaries',
                },
                {
                  title: 'Count unigrams & adjacent bigrams',
                  lines: [8, 9],
                  explanation: 'zip(toks[:-1], toks[1:]) streams adjacent pairs in O(T) time without allocating an n×n matrix.',
                  tag: 'Counts',
                },
                {
                  title: 'Zero-count guard',
                  lines: [16, 17],
                  explanation: 'An unseen bigram yields probability 0, which corresponds to -inf in log-space (Perplexity = inf).',
                  tag: 'Sparsity',
                },
                {
                  title: 'Log2 accumulation',
                  lines: [18],
                  explanation: 'Summing log2(p) stays numerically stable across millions of tokens and feeds directly into cross-entropy and Perplexity.',
                  tag: 'Numerical Stability',
                },
              ]}
            />
          ),
          notes: (
            <p>
              In IEEE-754 double precision (<span className="mono">float64</span>), the smallest positive normal number is{' '}
              <span className="mono">2.225 × 10⁻³⁰⁸</span>. Scoring even a single paragraph of 200 words where each word
              has average probability <span className="mono">0.02</span> produces <span className="mono">0.02²⁰⁰ ≈ 10⁻³⁴⁰</span>,
              which silently flushes to <span className="mono">0.0</span> in standard multiplication—while{' '}
              <span className="mono">∑ log₂ P</span> equals a clean <span className="mono">-1128.77 bits</span>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'cross-entropy-perplexity',
      number: '1.2.2',
      title: 'Cross-Entropy, Perplexity Derivation & Zero-Probability Collapse',
      depth: 'mechanism',
      summary:
        'Deriving Perplexity step-by-step from geometric mean inverse probability and information-theoretic cross-entropy, plus the shared-tokenizer rule.',
      terms: [
        'perplexity (PPL)',
        'cross-entropy',
        'branching factor',
        'intrinsic vs. extrinsic evaluation',
        'bits per token',
      ],
      slides: [
        {
          id: 'ppl-motivating-vocab',
          title: 'How Do We Score a Language Model Without Running Every App?',
          subtitle: 'Intrinsic evaluation via held-out test likelihood and effective branching factor.',
          tag: 'Evaluation',
          fragments: 2,
          takeaway: 'Perplexity measures how surprised a model is by unseen held-out text; lower perplexity means higher probability assigned to real language.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--teal)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Intuition: Effective Branching Factor
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Imagine rolling a fair <span className="mono">K</span>-sided die at every word position. Each token has
                  probability <span className="mono">1/K</span>, so guessing the next word is like choosing uniformly
                  among <span className="mono">K</span> equally likely options. A model with{' '}
                  <strong>Perplexity = 12</strong> is on average as uncertain as rolling a 12-sided die per token!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Intrinsic vs. Extrinsic Eval
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Extrinsic:</strong> Measure end-task accuracy (WER in speech, F1 in NER). Expensive to rerun per ablation.</li>
                      <li><strong>Intrinsic (Perplexity):</strong> Evaluate held-out test text probability directly—fast, cheap, task-agnostic proxy.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Critical Rule: Held-Out Test Split
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Never</strong> compute perplexity on the training set (overfitted models memorize training sentences).</li>
                      <li>One single <span className="mono">P(w_i | w_&#123;&lt;i&#125;) = 0</span> forces <span className="mono">PPL → ∞</span>.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Why invert probability? Because a better model assigns <em>higher</em> probability to test text, so taking
              the inverse <span className="mono">1/P</span> makes &ldquo;lower is better&rdquo; match intuitive error
              metrics, and normalizing by the <span className="mono">N</span>-th root stops longer documents from
              artificially inflating the score.
            </p>
          ),
        },
        {
          id: 'ppl-derivation',
          title: 'Step-by-Step Derivation: Inverse Probability to 2^H',
          subtitle: 'Connecting geometric mean branching factor directly to information-theoretic cross-entropy.',
          tag: 'Derivation',
          takeaway: 'PPL(W) = 2^(-1/N ∑ log₂ P(w_i | w_{<i})) = 2^H — literally 2 raised to the average bits per token.',
          visual: (
            <Derivation
              title="Perplexity from Held-Out Likelihood & Cross-Entropy"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Inverse probability normalized by length N',
                  tex: String.raw`\text{PPL}(W) = P(w_1, w_2, \dots, w_N)^{-\frac{1}{N}} = \sqrt[N]{\frac{1}{P(w_1, \dots, w_N)}}`,
                  note: 'Taking the N-th root computes the geometric mean inverse probability per token so 10-word and 10,000-word test sets sit on the same scale.',
                },
                {
                  label: '2. Factor via the autoregressive chain rule',
                  tex: String.raw`\text{PPL}(W) = \left( \prod_{i=1}^{N} \frac{1}{P(w_i \mid w_{<i})} \right)^{\frac{1}{N}}`,
                  note: 'For a fair K-sided die where P(w_i | w_{<i}) = 1/K at every step, (K^N)^{1/N} = K exactly.',
                },
                {
                  label: '3. Rewrite product as exponentiated sum in base 2',
                  tex: String.raw`\text{PPL}(W) = 2^{\log_2 \left( \prod_{i=1}^{N} P(w_i \mid w_{<i})^{-1/N} \right)} = 2^{-\frac{1}{N} \sum_{i=1}^{N} \log_2 P(w_i \mid w_{<i})}`,
                  note: 'In practice we evaluate the exponent first in log-space to avoid overflow/underflow.',
                },
                {
                  label: '4. Identify the Cross-Entropy H(P_data, P_model)',
                  tex: String.raw`H(W) = -\frac{1}{N}\sum_{i=1}^{N} \log_2 P(w_i \mid w_{<i}) \quad \Longrightarrow \quad \text{PPL}(W) = 2^{H(W)}`,
                  note: 'H(W) is empirical cross-entropy in bits/token (or nats/token if using natural log e^H). Minimizing cross-entropy loss during training identically minimizes Perplexity!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step 4 explains why modern neural language models train with cross-entropy loss: reducing cross-entropy by 1
              bit/token cuts Perplexity cleanly in half (<span className="mono">2^(H-1) = 0.5 · 2^H</span>). Notice that
              using natural log <span className="mono">ln</span> gives <span className="mono">PPL = exp(H_nats)</span>,
              which produces the exact same numerical Perplexity as <span className="mono">2^(H_bits)</span>!
            </p>
          ),
        },
        {
          id: 'ppl-worked-numerical',
          title: 'Worked Numerical Comparison: Uniform vs. Unigram vs. Bigram',
          subtitle: 'Hand-calculating exact cross-entropy and Perplexity over a 4-token sequence.',
          tag: 'Worked Example',
          takeaway: 'Perplexity collapses to the branching factor K for uniform guesses and drops sharply as context sharpens next-token predictions.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Test Sequence: (I, love, NLP, &lt;/s&gt;) with N = 4 Predicted Tokens, |V| = 8</div>
              <table className="data-table" style={{ fontSize: '0.79rem', width: '100%' }}>
                <thead>
                  <tr>
                    <th>Model</th>
                    <th>Token Probabilities P(w_i | w_&#123;&lt;i&#125;)</th>
                    <th>Cross-Entropy H (bits/tok)</th>
                    <th>Perplexity = 2^H</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Uniform (|V|=8)</strong></td>
                    <td className="mono">1/8, 1/8, 1/8, 1/8</td>
                    <td className="mono">-1/4 · (4 · -3) = 3.000</td>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>2³ = 8.00</td>
                  </tr>
                  <tr>
                    <td><strong>Smoothed Unigram</strong></td>
                    <td className="mono">1/8, 1/8, 1/8, 1/4</td>
                    <td className="mono">(3 + 3 + 3 + 2) / 4 = 2.750</td>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>2^2.75 = 6.73</td>
                  </tr>
                  <tr>
                    <td><strong>Bigram MLE (seen)</strong></td>
                    <td className="mono">2/3, 1, 1/2, 1/2</td>
                    <td className="mono">(0.585 + 0 + 1 + 1) / 4 = 0.646</td>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>2^0.646 = 1.56</td>
                  </tr>
                  <tr>
                    <td><strong>Bigram MLE (1 unseen)</strong></td>
                    <td className="mono">2/3, 1, 0, 1/2</td>
                    <td className="mono">∞ (because -log₂ 0 = ∞)</td>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>∞ (Crashed!)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Look at row 3 vs. row 4: assigning even <em>one</em> token zero probability destroys the geometric average
              completely. That is why every practical N-gram model must reserve non-zero mass for unseen events via
              smoothing.
            </p>
          ),
        },
        {
          id: 'ppl-tokenizer-pitfall',
          title: 'Retrieval Check: The Tokenizer Comparison Trap',
          subtitle: 'When is comparing Perplexity across two language models mathematically invalid?',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CheckQuestion
                prompt="Team A reports PPL = 14.2 with a 128k BPE tokenizer; Team B reports PPL = 5.1 with a character-level tokenizer on the exact same test book. Which statement is true?"
                scenario="Both models are evaluated on identical raw UTF-8 text, but their tokenizers chop the text into different numbers of tokens N."
                options={[
                  {
                    id: 'a',
                    label: 'Team B is strictly better because 5.1 < 14.2 on the same book.',
                    detail: 'Ignores the N-token denominator.',
                  },
                  {
                    id: 'b',
                    label: 'Team A is strictly better because subwords predict longer spans.',
                    detail: 'Subword PPL cannot be compared directly without normalizing.',
                  },
                  {
                    id: 'c',
                    label: 'Their perplexities are incomparable directly; convert both to bits-per-byte (BPB) or bits-per-character (BPC) using total raw bytes instead of token count N.',
                    detail: 'PPL normalizes by N tokens, and character tokenizers split one hard word choice across 5 easy character predictions.',
                  },
                  {
                    id: 'd',
                    label: 'Multiply Team B’s perplexity by 128,000 / 256 to normalize vocabularies.',
                    detail: 'Linearly scaling by vocabulary size does not preserve likelihood equivalence.',
                  },
                ]}
                correctId="c"
                explanation="Perplexity divides total negative log-likelihood (-∑ log₂ P) by the model's own token count N. Once a character model sees 't-h-e-r-m-o', predicting 'm-e-t-e-r' has near-1.0 probability per character, artificially lowering per-token PPL! To compare models with different tokenizers fairly, divide total negative log2 likelihood by the exact same raw UTF-8 byte count (Bits-Per-Byte, BPB) or word count."
              />
              <Callout kind="production" title="Benchmarking Rule: Use Bits-Per-Byte (BPB) Across Tokenizers">
                Total sequence negative log-likelihood <span className="mono">-∑ log₂ P(doc)</span> measures the exact
                compressed size of the document in bits. Dividing by raw UTF-8 byte length <span className="mono">N_bytes</span>{' '}
                yields an apples-to-apples compression metric invariant to BPE vocabulary size.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              This is one of the most common evaluation mistakes in industry LLM benchmarks: changing the tokenizer
              silently changes <span className="mono">N</span> in <span className="mono">2^(-1/N ∑ log₂ P)</span>,
              making raw token perplexity meaningless across different tokenizers.
            </p>
          ),
        },
      ],
    },
  ],
};
