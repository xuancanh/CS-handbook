import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function PromptSensitivitySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three sources of few-shot prompt sensitivity: majority label bias, recency bias, and common-token prior"
    >
      <rect x="14" y="14" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Why Identical Few-Shot Examples Yield Wildly Different Accuracies (Zhao et al. Taxonomy)
      </text>

      {[
        {
          x: 28,
          title: '1. Majority-Label Bias',
          ex: 'Prompt: [Pos, Pos, Pos, Neg]',
          eff: 'Shifts decision prior toward "Pos"',
          fix: 'Balance demo counts OR calibrate',
          tone: 'warn',
        },
        {
          x: 288,
          title: '2. Recency Bias',
          ex: 'Prompt: [Neg, Neg, Pos, Pos]',
          eff: 'Last examples dominate local attention',
          fix: 'Interleave labels & put key demo last',
          tone: 'danger',
        },
        {
          x: 548,
          title: '3. Common-Token Prior',
          ex: 'Verbalizer: "Positive" vs "Joyful"',
          eff: 'LM favors high-pretraining-freq words',
          fix: 'Divide by P_null("N/A") prior',
          tone: 'purple',
        },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="54" width="244" height="136" rx="8" fill={`var(--${c.tone}-soft)`} stroke={`var(--${c.tone})`} strokeWidth="1.5" />
          <text x={c.x + 122} y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={`var(--${c.tone})`}>
            {c.title}
          </text>
          <rect x={c.x + 12} y="88" width="220" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x={c.x + 122} y="106" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.ex}
          </text>
          <text x={c.x + 122} y="136" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
            {c.eff}
          </text>
          <text x={c.x + 122} y="166" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
            Fix: {c.fix}
          </text>
        </g>
      ))}
    </svg>
  );
}

function InductionHeadSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-layer induction head circuit copying token B after matching previous-token key A in sequence [A][B]...[A]"
    >
      <defs>
        <marker id="ihArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ihArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="792" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        The Two-Layer Induction Head Circuit: Prefix Matching + Next-Token Copying ([A][B] ... [A] → [B])
      </text>

      {/* Tokens */}
      {[
        { x: 64, lbl: 'i=1: [A]', sub: 'e.g. "Review"', tone: 'accent' },
        { x: 254, lbl: 'i=2: [B]', sub: 'e.g. "Positive"', tone: 'ok' },
        { x: 454, lbl: 'i=3..k: ...', sub: 'New query context', tone: 'warn' },
        { x: 644, lbl: 'i=t: [A]', sub: 'Current token', tone: 'accent' },
      ].map((t) => (
        <g key={t.lbl}>
          <rect x={t.x} y="152" width="118" height="42" rx="6" fill={`var(--${t.tone}-soft)`} stroke={`var(--${t.tone})`} />
          <text x={t.x + 59} y="170" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {t.lbl}
          </text>
          <text x={t.x + 59} y="185" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
            {t.sub}
          </text>
        </g>
      ))}

      {/* Layer 1: Previous Token Head */}
      <rect x="174" y="98" width="210" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="279" y="114" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Layer 1: Previous-Token Head
      </text>
      <text x="279" y="127" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Copies key [A] from i=1 into slot i=2
      </text>
      <path d="M 123 152 Q 150 120 174 116" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#ihArr)" />
      <line x1="313" y1="134" x2="313" y2="152" stroke="var(--accent)" strokeWidth="1.5" />

      {/* Layer 2: Induction Head */}
      <rect x="440" y="52" width="280" height="38" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="580" y="69" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Layer 2: Induction Head (K-Composition)
      </text>
      <text x="580" y="83" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Query [A] matches Key &quot;prev=[A]&quot; at i=2 → outputs [B]!
      </text>

      <path d="M 703 152 L 660 90" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ihArr)" />
      <path d="M 325 98 Q 380 68 440 71" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ihArrOk)" />
    </svg>
  );
}

const CONTEXTUAL_CAL_CODE = `# Contextual Calibration (Zhao et al., 2021) — Zero-Weight Few-Shot Debiasing
import numpy as np

def contextual_calibrate(query_probs: np.ndarray, null_probs: np.ndarray) -> np.ndarray:
    """
    query_probs: raw softmax over label tokens for [Demos + Query]
    null_probs:  raw softmax over label tokens for [Demos + "N/A"]
    """
    W_inv = 1.0 / np.clip(null_probs, 1e-8, 1.0)
    unnormalized = W_inv * query_probs
    return unnormalized / unnormalized.sum()

# Example: 2 Neg -> 2 Pos prompt causes recency bias toward Positive
p_null  = np.array([0.76, 0.24])   # [Positive, Negative] on "Input: N/A"
p_query = np.array([0.68, 0.32])   # Model mistakenly predicts Positive!
p_cal   = contextual_calibrate(p_query, p_null)
# Result: [0.402, 0.598] -> Negative restored without updating any weights!`;

export const iclSensitivityInductionHeadsTopic: Topic = {
  id: 'icl-sensitivity-induction-heads',
  number: '9.1',
  title: 'Few-Shot Prompting Sensitivity, Induction Heads & ICL Theory',
  summary:
    'Diagnose order and majority-label biases in few-shot prompts, calibrate them away, and understand how induction heads implement Bayesian inference and meta-optimization in-context.',
  status: 'ready',
  sections: [
    {
      id: 'few-shot-sensitivity-calibration',
      number: '9.1.1',
      title: 'Few-Shot Prompt Sensitivity & Contextual Calibration',
      depth: 'concept',
      summary:
        'See why reordering identical demonstrations swings accuracy by 30+ points and how content-free null calibration removes prior skew.',
      prerequisites: ['Chapters 5 & 7 (Autoregressive Decoding & Logit Softmax)'],
      terms: [
        'in-context learning',
        'order sensitivity',
        'majority-label bias',
        'recency bias',
        'contextual calibration',
        'verbalizer',
      ],
      slides: [
        {
          id: 'icl-vocab-primer',
          title: 'Why Changing Example Order Can Flip LLM Accuracy From 88% to 52%',
          subtitle: 'In-context learning adapts predictions without gradient updates — but inherits strong surface priors.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Few-shot prompting does not start from a blank slate: majority counts, final-example recency, and label-word pretraining frequency bias raw output logits.',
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
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> You put 4 sentiment examples in a
                prompt and get 88% validation accuracy. A teammate shuffles the exact same 4 examples and accuracy drops
                to 52% (near random guessing!). Why? Because LLMs predict the <em>next token</em> conditioned on prompt
                patterns, not an order-invariant loss function.
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      In-Context Learning (ICL) Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Demonstrations (Shots):</strong> Input-output pairs <MathFormula tex="(x_i, y_i)" />{' '}
                        placed in the prompt prefix with <strong>zero weight updates</strong>.
                      </li>
                      <li>
                        <strong>Verbalizer:</strong> Mapping abstract task classes (e.g., class 0/1) to surface tokens
                        (<code>&quot;Negative&quot;</code> / <code>&quot;Positive&quot;</code>).
                      </li>
                      <li>
                        <strong>Format / Template Sensitivity:</strong> Changing delimiters (<code>=&gt;</code> vs{' '}
                        <code>Label:</code>) or whitespace alters attention routing and probability mass.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Three Core Prompt Biases
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Majority-Label Bias:</strong> Repeating one label 3 times in 4 shots inflates its
                        baseline probability across all test inputs.
                      </li>
                      <li>
                        <strong>Recency Bias:</strong> Labels appearing near the end of the prompt get higher attention
                        and copy bias into the query slot.
                      </li>
                      <li>
                        <strong>Common-Token Bias:</strong> Words frequent during pretraining (<code>&quot;Positive&quot;</code>)
                        beat rarer synonyms (<code>&quot;Ecstatic&quot;</code>).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              In classical supervised learning, shuffling training rows makes zero difference to the global optimum of
              convex logistic regression. In autoregressive ICL, causal attention is strictly asymmetric—tokens near the
              query sit closer in positional distance (RoPE/ALiBi) and act as strong continuation cues.
            </p>
          ),
        },
        {
          id: 'icl-sensitivity-diagram',
          title: 'Visualizing the Three Prompt Skew Modes & Null-Input Fixes',
          subtitle: 'How prompt structure warps the decision boundary before the query is even read.',
          tag: 'Taxonomy Diagram',
          visual: <PromptSensitivitySvg />,
          notes: (
            <p>
              Notice the common thread across all three columns: every bias shows up <em>even when the test input
              carries zero information</em> (like <code>&quot;N/A&quot;</code> or an empty string)! That key
              observation leads directly to Zhao et al.&apos;s <strong>Contextual Calibration</strong>: measure the
              model&apos;s biased prior on a content-free input, then divide it out.
            </p>
          ),
        },
        {
          id: 'icl-contextual-calibration-worked',
          title: 'Worked Example: Canceling Recency Bias With Contextual Calibration',
          subtitle: 'Inverting the content-free null distribution by hand in 3 arithmetic steps.',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Observed Softmax Probabilities (Prompt: 2 Neg → 2 Pos)
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  • <strong>Content-Free Null Query</strong> (<code>&quot;Review: N/A → Sentiment:&quot;</code>):{' '}
                  <MathFormula tex="\mathbf{p}_{\text{null}} = [0.76,\; 0.24]" /> (76% Positive purely from recency!)
                  <br />• <strong>Real Negative Query</strong> (<code>&quot;Awful screen, crashes hourly&quot;</code>):{' '}
                  <MathFormula tex="\mathbf{p}_{\text{raw}} = [0.68,\; 0.32]" /> (Wrongly predicts Positive!)
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: Divide by Null Prior</div>
                    <MathFormula
                      display
                      tex="\tilde{q}(\text{Pos}) = \frac{0.68}{0.76} \approx 0.895, \quad \tilde{q}(\text{Neg}) = \frac{0.32}{0.24} \approx 1.333"
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Because 0.32 is <em>higher</em> than the null baseline 0.24 while 0.68 is <em>lower</em> than 0.76,
                      the ratio flips immediately!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: Renormalize Posteriors</div>
                    <MathFormula
                      display
                      tex="q(\text{Neg}) = \frac{1.333}{0.895 + 1.333} = \mathbf{59.8\%} > q(\text{Pos}) = 40.2\%"
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--ok)', fontWeight: 600 }}>
                      Correct Negative prediction restored with zero retraining!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              In practice, averaging <MathFormula tex="\mathbf{p}_{\text{null}}" /> over 2–3 content-free strings (
              <code>&quot;N/A&quot;</code>, <code>&quot;[MASK]&quot;</code>, <code>&quot;&quot;</code>) gives an even
              cleaner baseline prior, turning brittle few-shot prompts into stable classifiers.
            </p>
          ),
        },
        {
          id: 'icl-cal-code-and-check',
          title: 'Contextual Calibration Code & Sensitivity Retrieval Check',
          subtitle: 'Inspect the 5-line calibration function and verify prompt-bias diagnosis.',
          tag: 'Code & Retrieval Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Contextual Calibration for Few-Shot Classification"
                filename="contextual_cal.py"
                language="python"
                code={CONTEXTUAL_CAL_CODE}
                steps={[
                  {
                    title: 'Diagonal Prior Inverse Matrix',
                    lines: [10],
                    tag: 'W = diag(p_null)⁻¹',
                    explanation:
                      'Compute 1 / p_null per class (clipped for numerical stability) so over-represented label tokens are downweighted proportionally to their content-free probability.',
                  },
                  {
                    title: 'Rescale & Renormalize Query Probs',
                    lines: [11, 12],
                    tag: 'Affine Calibration',
                    explanation:
                      'Multiplying query_probs by W_inv and normalizing projects the biased decision boundary back onto the origin (equal 50/50 prior on N/A).',
                  },
                ]}
              />
              <CheckQuestion
                scenario='A 4-shot sentiment prompt ends with two Positive examples. On the content-free input "N/A", the LLM predicts P(Positive)=0.80 and P(Negative)=0.20. On a test review, it outputs P(Positive)=0.70, P(Negative)=0.30.'
                prompt="After applying Contextual Calibration (q proportional to p_raw / p_null), what does the calibrated classifier predict?"
                options={[
                  {
                    id: 'a',
                    label: 'Negative (q_Neg = 0.30/0.20 = 1.50 > q_Pos = 0.70/0.80 = 0.875 → 63.2% Negative)',
                    detail: 'Normalized ratio puts Negative firmly ahead despite raw P(Pos)=0.70',
                  },
                  {
                    id: 'b',
                    label: 'Positive, because raw P(Positive) = 0.70 is still larger than 0.50',
                    detail: 'Raw majority threshold overrides calibration',
                  },
                  {
                    id: 'c',
                    label: 'Abstain, because 0.70 < 0.80 means negative log-likelihood',
                    detail: 'Ratio < 1 forces abstention',
                  },
                  {
                    id: 'd',
                    label: 'Exact 50/50 tie because both prompts contain 4 demonstrations',
                    detail: 'Balanced shots always yield uniform calibrated probs',
                  },
                ]}
                correctId="a"
                explanation="Dividing each class probability by its content-free baseline compares how much the real review shifts probability relative to N/A: Negative rises from 0.20 to 0.30 (1.50x), while Positive actually drops from 0.80 to 0.70 (0.875x)!"
              />
            </div>
          ),
          notes: (
            <p>
              Notice how intuitive the ratio <MathFormula tex="p_{\text{raw}}(y) / p_{\text{null}}(y)" /> is: it measures
              the <em>likelihood lift</em> contributed by the actual query text relative to an empty query.
            </p>
          ),
        },
      ],
    },
    {
      id: 'induction-heads-bayesian-meta-opt',
      number: '9.1.2',
      title: 'Induction Heads & ICL as Implicit Bayesian / Gradient Meta-Optimization',
      depth: 'mechanism',
      summary:
        'Connect the concrete 2-layer induction head copying circuit to theoretical views of ICL as Bayesian concept selection and 1-step implicit gradient descent.',
      prerequisites: ['Section 9.1.1 (ICL Prompting)'],
      terms: [
        'induction head',
        'previous-token head',
        'K-composition',
        'implicit Bayesian inference',
        'implicit gradient descent',
        'linear attention',
      ],
      slides: [
        {
          id: 'induction-vocab-primer',
          title: 'How Can a Frozen Transformer Learn a New Task From Prompt Tokens?',
          subtitle: 'Three complementary lenses: mechanistic circuits, Bayesian concept inference, and implicit meta-gradients.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'In-Context Learning is not magic: attention heads physically store and match in-context (key → value) associations, behaving algebraically like Bayesian updating and local gradient steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--purple)',
                  padding: '0.55rem 0.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--purple)' }}>Motivating Mystery:</strong> During inference, every weight
                matrix <MathFormula tex="W_Q, W_K, W_V, W_{\text{MLP}}" /> is completely frozen. Yet showing 5 examples
                of a brand-new mapping (say, translating emojis to numbers) lets the model solve the 6th example! How?
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Mechanistic View: Induction Heads</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>2-Layer Attention Circuit (Olsson et al.):</strong> Emerges sharply via a phase
                        transition during pretraining right when ICL loss plummets!
                      </li>
                      <li>
                        <strong>Layer 1 (Previous-Token Head):</strong> Copies token <MathFormula tex="[A]" /> from
                        position <MathFormula tex="i-1" /> into the residual stream at position <MathFormula tex="i" />{' '}
                        (where <MathFormula tex="[B]" /> sits).
                      </li>
                      <li>
                        <strong>Layer 2 (Induction Head):</strong> Current query <MathFormula tex="[A]" /> attends to
                        keys matching <em>&quot;preceded by [A]&quot;</em> and copies value <MathFormula tex="[B]" />!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Statistical &amp; Optimization Views</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Implicit Bayesian Inference (Xie et al.):</strong> Prompt demos narrow the posterior
                        <MathFormula tex="P(\theta \mid x_{1:k}, y_{1:k})" /> over latent pretraining concepts/formats{' '}
                        <MathFormula tex="\theta" />.
                      </li>
                      <li>
                        <strong>Implicit Gradient Descent (Von Oswald / Akyürek):</strong> Linear self-attention{' '}
                        <MathFormula tex="\sum_i v_i (k_i^\top q)" /> is algebraically identical to updating a fast
                        weight matrix <MathFormula tex="\Delta W = \sum_i y_i x_i^\top" /> via 1-step GD!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how these three explanations reinforce one another rather than competing: the{' '}
              <strong>induction head</strong> is the physical Transformer motif implementing non-parametric nearest-neighbor
              copying (<MathFormula tex="[A][B] \dots [A] \to [B]" />), while linear-attention equivalence and Bayesian
              posterior inference explain what that soft key-value lookup computes on continuous features and latent task
              concepts!
            </p>
          ),
        },
        {
          id: 'induction-head-svg',
          title: 'Tracing the Two-Layer Induction Head Circuit Step by Step',
          subtitle: 'Why a 1-layer Transformer cannot build generalized [A][B] ... [A] → [B] copying without K-composition.',
          tag: 'Circuit Diagram',
          visual: <InductionHeadSvg />,
          notes: (
            <p>
              Walk bottom-up: why does this require <em>two</em> layers? In Layer 1, token <MathFormula tex="i=2" /> (
              <code>[B]</code>) attends backward by relative offset <MathFormula tex="-1" /> and writes{' '}
              <code>&quot;my previous token was [A]&quot;</code> into its residual stream. Only in Layer 2 can token{' '}
              <MathFormula tex="i=t" /> (<code>[A]</code>) issue a query <em>&quot;who was preceded by [A]?&quot;</em>,
              match <MathFormula tex="i=2" />, and pull out <code>[B]</code>! That cross-layer Key wiring is called{' '}
              <strong>K-composition</strong>.
            </p>
          ),
        },
        {
          id: 'icl-worked-linear-attention',
          title: 'Worked Algebraic Bridge: Linear Attention = One-Step Meta-Gradient',
          subtitle: 'Verifying on 2 tiny in-context vectors how attention builds an implicit weight update ΔW.',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Tiny 2-Shot Linear Regression Prompt</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Suppose two demos have normalized inputs <MathFormula tex="\mathbf{x}_1 = [1, 0]^\top, y_1 = 2" /> and{' '}
                  <MathFormula tex="\mathbf{x}_2 = [0, 1]^\top, y_2 = -3" />, and query is{' '}
                  <MathFormula tex="\mathbf{x}_q = [0.5, 0.5]^\top" />. Start with zero weights{' '}
                  <MathFormula tex="\mathbf{w}_0 = [0, 0]^\top" />.
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Explicit 1-Step Gradient Descent</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Squared error loss at <MathFormula tex="\mathbf{w}_0=0" /> has gradient{' '}
                      <MathFormula tex="-\sum_i y_i \mathbf{x}_i" />. With step size <MathFormula tex="\eta = 1" />:
                    </p>
                    <MathFormula display tex="\mathbf{w}_1 = \eta (y_1 \mathbf{x}_1 + y_2 \mathbf{x}_2) = [2, -3]^\top" />
                    <div style={{ fontSize: '0.79rem' }}>
                      Prediction: <MathFormula tex="\mathbf{w}_1^\top \mathbf{x}_q = 2(0.5) - 3(0.5) = \mathbf{-0.5}" />.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2. Unnormalized Linear Attention</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Set keys <MathFormula tex="\mathbf{k}_i = \mathbf{x}_i" />, values <MathFormula tex="v_i = y_i" />,
                      query <MathFormula tex="\mathbf{q} = \mathbf{x}_q" />:
                    </p>
                    <MathFormula
                      display
                      tex="\hat{y}_q = \sum_{i=1}^2 v_i (\mathbf{k}_i^\top \mathbf{q}) = 2(0.5) + (-3)(0.5) = \mathbf{-0.5}"
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--ok)', fontWeight: 600 }}>
                      Exact match! Multi-layer attention iterates multi-step GD!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Look how clean that duality is: the key-value cache <MathFormula tex="(K, V)" /> in the prompt literally
              acts as a <em>non-parametric fast weight matrix</em>{' '}
              <MathFormula tex="\Delta W = \sum_i v_i k_i^\top" /> applied on the fly to <MathFormula tex="q" />.
              Meanwhile, in Xie et al.&apos;s Bayesian framing, if pretraining generated text from latent concepts{' '}
              <MathFormula tex="\theta \sim P(\theta)" />, conditioning on <MathFormula tex="(x_{1:k}, y_{1:k})" />{' '}
              shrinks posterior entropy onto the true concept <MathFormula tex="\theta^*" /> as{' '}
              <MathFormula tex="k" /> grows!
            </p>
          ),
        },
        {
          id: 'icl-theory-derivation-check',
          title: 'Formal Bayesian & Meta-Optimization Equations + Check',
          subtitle: 'Review the exact posterior marginalization and check why induction heads need ≥2 layers.',
          tag: 'Theory & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="ICL Dual Formulation: Bayesian Marginalization & Dual Attention"
                steps={[
                  {
                    label: 'Bayesian Concept Marginalization (Xie et al.)',
                    tex: 'P(y_q \\mid x_q, S_k) = \\int_\\Theta P(y_q \\mid x_q, \\theta)\\, P(\\theta \\mid S_k)\\, d\\theta',
                    note: 'S_k = {(x_1,y_1)...(x_k,y_k)}. As k grows, P(theta | S_k) concentrates on the latent concept theta* even if prompts have mild format noise.',
                  },
                  {
                    label: 'Linear Attention as Outer-Product Fast Weights',
                    tex: '\\text{Attn}(\\mathbf{q}, K, V) = \\Big(\\sum_{i=1}^k \\mathbf{v}_i \\mathbf{k}_i^\\top\\Big)\\mathbf{q} = \\Delta W_{\\text{GD}} \\mathbf{q}',
                    note: 'Each token pair (k_i, v_i) contributes a rank-1 gradient update to the implicit linear predictor.',
                  },
                ]}
              />
              <CheckQuestion
                scenario="You inspect a 1-layer causal Transformer with RoPE positional encodings and find it fails on out-of-distribution [A][B] ... [A] → [B] copying when A and B are unseen random tokens."
                prompt="Why is a single attention layer structurally insufficient to implement a general induction head?"
                options={[
                  {
                    id: 'a',
                    label: 'Single-layer attention lacks softmax normalization across keys',
                    detail: '1-layer models use unnormalized dot products',
                  },
                  {
                    id: 'b',
                    label: 'To copy [B] when seeing [A], the key at [B] must first encode its predecessor [A] — requiring Layer 1 (previous-token head) followed by Layer 2 (K-composition match)',
                    detail: 'Induction requires composing two attention hops: i-1 -> i (Layer 1) and t -> i (Layer 2)',
                  },
                  {
                    id: 'c',
                    label: 'RoPE prevents any attention head from attending more than 1 token backward',
                    detail: 'Rotary encodings cap context length',
                  },
                  {
                    id: 'd',
                    label: 'Unseen random tokens cannot pass through an embedding matrix without gradient descent',
                    detail: 'Frozen embeddings zero out random tokens',
                  },
                ]}
                correctId="b"
                explanation="A single layer can only compare the current token [A] directly against past tokens — it would attend to the old [A], not [B]! Layer 1 must first copy [A] forward onto [B]'s residual stream so Layer 2 can match [A] to [B]'s key."
              />
            </div>
          ),
          notes: (
            <p>
              Keep this practical implication in mind: if a model shows weak ICL on novel symbols or custom task schemas,
              check whether it has mature induction-head layers—and remember that Bayesian ICL assumes your prompt format
              falls near the distribution of pretraining concepts, explaining why bizarre formatting breaks small models!
            </p>
          ),
        },
      ],
    },
  ],
};
