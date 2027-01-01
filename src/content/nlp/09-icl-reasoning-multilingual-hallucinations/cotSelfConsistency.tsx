import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function CotSelfConsistencySvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Chain-of-Thought greedy decoding vs Self-Consistency sampling K reasoning paths and taking majority vote"
    >
      <defs>
        <marker id="cotArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="792" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Chain-of-Thought Self-Consistency (CoT-SC): Marginalizing Over Diverse Reasoning Paths
      </text>

      <rect x="30" y="92" width="146" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="103" y="114" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Question + CoT Prompt
      </text>
      <text x="103" y="131" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        &quot;3 boxes × 14 apples...&quot;
      </text>

      {[
        { y: 54, label: 'Path 1 (T=0.7): 3×14 = 42', ans: '42', tone: 'ok' },
        { y: 94, label: 'Path 2 (T=0.7): 3×12 = 36 (slip)', ans: '36', tone: 'danger' },
        { y: 134, label: 'Path 3 (T=0.7): 14+14+14 = 42', ans: '42', tone: 'ok' },
        { y: 174, label: 'Path 4 (T=0.7): 30+12 = 42', ans: '42', tone: 'ok' },
      ].map((p) => (
        <g key={p.label}>
          <line x1="176" y1="121" x2="232" y2={p.y + 13} stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#cotArr)" />
          <rect x="234" y={p.y} width="320" height="26" rx="5" fill={`var(--${p.tone}-soft)`} stroke={`var(--${p.tone})`} />
          <text x="394" y={p.y + 17} textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
            {p.label} → ans: {p.ans}
          </text>
          <line x1="554" y1={p.y + 13} x2="604" y2="121" stroke={`var(--${p.tone})`} strokeWidth="1.4" />
        </g>
      ))}

      <rect x="606" y="84" width="182" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="697" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Majority Marginalization
      </text>
      <text x="697" y="124" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        42: 3 votes | 36: 1 vote
      </text>
      <text x="697" y="143" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Final = 42 (75% conf)
      </text>
    </svg>
  );
}

export const cotSelfConsistencyTopic: Topic = {
  id: 'cot-self-consistency',
  number: '9.2',
  title: 'Chain-of-Thought & Self-Consistency (CoT-SC)',
  summary:
    'Decompose multi-step linguistic and symbolic problems into intermediate scratchpad tokens, marginalize over K sampled reasoning chains, and spot unfaithful rationales.',
  status: 'ready',
  sections: [
    {
      id: 'cot-and-self-consistency',
      number: '9.2.1',
      title: 'Scratchpad Decomposition, CoT-SC Marginalization & Rationale Faithfulness',
      depth: 'mechanism',
      summary:
        'See why intermediate tokens unlock serial multi-step reasoning, how Self-Consistency reduces variance, and when rationales become unfaithful post-hoc stories.',
      prerequisites: ['Section 9.1 (In-Context Learning)'],
      terms: [
        'Chain-of-Thought',
        'Self-Consistency',
        'rationale marginalization',
        'zero-shot CoT',
        'unfaithful rationale',
      ],
      slides: [
        {
          id: 'cot-vocab-primer',
          title: 'Why Asking for the Answer Immediately Fails Multi-Step NLP Tasks',
          subtitle: 'Allocating intermediate decoding tokens as a working memory scratchpad.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Direct-answer decoding forces a single forward pass of depth L to solve multi-hop logic; Chain-of-Thought externalizes intermediate states back into the context window.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.55rem 0.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> Ask a base LLM:{' '}
                <em>&quot;If Maria has 3× more books than Sam, who has half as many as Leo (12), how many does Maria have?&quot;</em>{' '}
                Forcing the very next token to be a digit compresses 3 dependent hops into one forward pass—often
                guessing wrong. Letting the model write intermediate steps solves it effortlessly!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Chain-of-Thought (CoT) Modes
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Few-Shot CoT (Wei et al.):</strong> Provide 2–8 examples formatted as{' '}
                        <code>Question → Rationale → Answer</code> so the model imitates step-by-step decomposition.
                      </li>
                      <li>
                        <strong>Zero-Shot CoT (Kojima et al.):</strong> Append a trigger cue like{' '}
                        <code>&quot;Let&apos;s think step by step.&quot;</code> before extracting the final answer.
                      </li>
                      <li>
                        <strong>Serial Depth Expansion:</strong> Each generated token feeds back as input, turning{' '}
                        <MathFormula tex="T_{\text{cot}}" /> tokens into <MathFormula tex="T_{\text{cot}} \times L" />{' '}
                        effective sequential layers of computation!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Self-Consistency (CoT-SC)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Greedy CoT Fragility:</strong> One arithmetic or coreference slip early in greedy CoT
                        derails the final answer permanently.
                      </li>
                      <li>
                        <strong>Marginalize Over Paths (Wang et al.):</strong> Sample <MathFormula tex="K" /> diverse
                        rationales at temperature <MathFormula tex="T \in [0.5, 0.8]" /> and take the{' '}
                        <strong>majority vote</strong> over final answers <MathFormula tex="a_k" />!
                      </li>
                      <li>
                        <strong>Bonus Signal:</strong> Vote agreement <MathFormula tex="\text{count}(a^*) / K" /> gives
                        a strong unsupervised confidence signal for abstention!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of CoT-SC like taking a math exam with multiple independent scratchpad derivations: many different
              valid algebraic routes lead to the same true answer <code>42</code>, whereas random mistakes scatter
              across arbitrary wrong numbers (<code>36</code>, <code>48</code>, <code>39</code>). Majority voting
              cancels uncorrelated errors!
            </p>
          ),
        },
        {
          id: 'cot-sc-diagram',
          title: 'CoT Self-Consistency Sampling & Vote Aggregation',
          subtitle: 'How temperature sampling + answer marginalization beats greedy single-path CoT.',
          tag: 'Architecture Diagram',
          visual: <CotSelfConsistencySvg />,
          notes: (
            <p>
              Notice the key distinction from generic Best-of-N reranking: CoT-SC needs <strong>no external reward
              model</strong>! It simply parses the final answer string (e.g., via regex after <code>####</code> or JSON
              key) from each of the <MathFormula tex="K" /> sampled completions and sums votes per canonicalized answer.
            </p>
          ),
        },
        {
          id: 'cot-worked-example',
          title: 'Worked Example: CoT-SC Variance Reduction & Cost Trade-Off',
          subtitle: 'Calculating exact majority-vote accuracy gains over independent single-path accuracy p.',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Setup: Suppose Each Independent CoT Path Has Accuracy p = 0.70 (Binary Choice or Concentrated Wrong Mode)
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  When wrong answers split across multiple errors, the probability that <strong>42</strong> wins a
                  majority over <MathFormula tex="K = 3" /> independent paths (requiring ≥2 right paths) is even higher
                  than the binary binomial bound!
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: Binary Binomial Bound (K = 3)</div>
                    <MathFormula
                      display
                      tex="P(\text{Maj}_3) = \binom{3}{2}(0.7)^2(0.3) + (0.7)^3 = 0.441 + 0.343 = \mathbf{78.4\%}"
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      And at <MathFormula tex="K = 5" />: <MathFormula tex="P(\ge 3 \text{ right}) = \mathbf{83.7\%}" />{' '}
                      (+13.7 pts over single-path 70%!).
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: When Errors Are Uncorrelated</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If wrong paths split evenly between <code>36</code> and <code>48</code>, even a 1-1-1 tie or 2-1-1
                      split often leaves the true answer on top—pushing <MathFormula tex="K=5" /> accuracy above{' '}
                      <strong>88%</strong>! Cost: <MathFormula tex="K\times" /> output tokens (amortized by shared
                      prompt KV prefix).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the engineering win: all <MathFormula tex="K" /> sampled paths share the <em>exact same prompt
              prefix</em>, so prefill compute is paid only once (via KV prefix sharing), and decoding <MathFormula tex="K" />{' '}
              completions in a single batch is mostly memory-bandwidth bound on modern GPUs.
            </p>
          ),
        },
        {
          id: 'cot-unfaithful-and-check',
          title: 'Unfaithful Rationales, Formal Marginalization & Retrieval Check',
          subtitle: 'Why plausible-looking CoT explanations do not always reflect the model’s actual decision.',
          tag: 'Pitfalls & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="CoT-SC Marginalization & Weighted Voting"
                steps={[
                  {
                    label: 'Marginalizing Latent Rationales r_i',
                    tex: 'P(a \\mid x) = \\sum_{r} P(a \\mid r, x)\\, P(r \\mid x) \\approx \\frac{1}{K} \\sum_{k=1}^K \\mathbb{I}[\\text{ans}(r_k) = a]',
                    note: 'CoT-SC approximates the intractable sum over all reasoning traces r via Monte Carlo sampling of K chains.',
                  },
                  {
                    label: 'Length-Normalized Probability Weighting (Optional)',
                    tex: 'a^* = \\arg\\max_a \\sum_{k=1}^K \\mathbb{I}[\\text{ans}(r_k)=a] \\cdot \\exp\\!\\left(\\tfrac{1}{|r_k|}\\sum_t \\log P(r_{k,t})\\right)',
                    note: 'Weighting each vote by length-normalized chain probability helps break ties when K is small.',
                  },
                ]}
              />

              <Callout kind="pitfall" title="Unfaithful CoT Rationales (Turpin et al.)">
                Never treat an LLM&apos;s Chain-of-Thought as a guaranteed causal audit log! When prompts contain subtle
                biases (like always putting the answer in option <code>(A)</code> or adding a user hint{' '}
                <em>&quot;I think it&apos;s B&quot;</em>), models routinely choose the biased answer and fabricate a
                seemingly logical CoT rationale post-hoc without mentioning the hint!
              </Callout>

              <CheckQuestion
                scenario="You run CoT-SC with K = 5 on a multiple-choice legal reasoning task at T = 0.0 (greedy decoding) vs. T = 0.7."
                prompt="Why does CoT-SC fail to improve accuracy over single-pass CoT when temperature T = 0.0?"
                options={[
                  {
                    id: 'a',
                    label: 'Greedy decoding disables all positional encodings past token 64',
                    detail: 'T=0 truncates context',
                  },
                  {
                    id: 'b',
                    label: 'At T = 0.0, all K sampled paths are deterministic copies of the exact same greedy chain, giving zero path diversity and zero variance reduction',
                    detail: 'K identical votes collapse to K=1 effective sample',
                  },
                  {
                    id: 'c',
                    label: 'At T = 0.0, majority voting always picks the shortest rationale string',
                    detail: 'Voting requires positive entropy',
                  },
                  {
                    id: 'd',
                    label: 'Self-Consistency only works if K is an even number like 4 or 8',
                    detail: 'Odd K causes division by zero',
                  },
                ]}
                correctId="b"
                explanation="Self-Consistency relies on sampling DIVERSE reasoning trajectories from P(r | x). With T = 0.0 (pure argmax), all K runs emit the identical sequence — burning K× compute for 1× information!"
              />
            </div>
          ),
          notes: (
            <p>
              Always remember: CoT-SC requires non-zero sampling diversity (<MathFormula tex="T \approx 0.6\text{–}0.8" />
              ) and well-matched answer canonicalization (so <code>&quot;$42.00&quot;</code>, <code>&quot;42&quot;</code>,
              and <code>&quot;forty-two&quot;</code> are grouped together before counting votes!).
            </p>
          ),
        },
      ],
    },
  ],
};
