import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function FixedWindowVsRnnSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Fixed-window Bengio neural language model versus recurrent neural language model with unbounded hidden state"
    >
      <defs>
        <marker id="nlp5Arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="nlp5ArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Fixed-Window MLP */}
      <rect x="14" y="12" width="382" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Fixed-Window Neural LM (Bengio 2003, k = 3)
      </text>
      <text x="32" y="50" fontSize="9.4" fill="var(--text-muted)">
        Blind to any word outside the fixed sliding window of size k
      </text>

      {/* Blind token */}
      <rect x="28" y="138" width="70" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="4 2" />
      <text x="63" y="158" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Alice (t−4)
      </text>
      <text x="63" y="182" textAnchor="middle" fontSize="8.3" fill="var(--danger)">
        dropped!
      </text>

      {/* Window tokens */}
      {[
        { x: 112, tok: 'opened' },
        { x: 186, tok: 'the' },
        { x: 260, tok: 'heavy' },
      ].map((w) => (
        <g key={w.tok}>
          <rect x={w.x} y="138" width="64" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x={w.x + 32} y="158" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
            {w.tok}
          </text>
          <line x1={w.x + 32} y1="138" x2="218" y2="106" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#nlp5Arr)" />
        </g>
      ))}

      <rect x="138" y="70" width="160" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="218" y="91" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Concat [e₁; e₂; e₃] → MLP → ŷ
      </text>
      <text x="218" y="198" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Weights grow as O(k · d · |V|); cannot condition beyond k
      </text>

      {/* Right: Recurrent LM */}
      <rect x="418" y="12" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="436" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Recurrent Neural LM (Mikolov 2010 / LSTM)
      </text>
      <text x="436" y="50" fontSize="9.4" fill="var(--text-muted)">
        Shared weights W_h, W_x roll forward; h_t summarizes unbounded prefix
      </text>

      {[
        { x: 444, tok: 'Alice', h: 'h₁' },
        { x: 534, tok: 'opened', h: 'h₂' },
        { x: 624, tok: 'the', h: 'h₃' },
        { x: 714, tok: 'heavy', h: 'h₄' },
      ].map((step, idx) => (
        <g key={step.tok}>
          <rect x={step.x} y="82" width="58" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x={step.x + 29} y="103" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {step.h}
          </text>
          <rect x={step.x} y="142" width="58" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={step.x + 29} y="160" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
            {step.tok}
          </text>
          <line x1={step.x + 29} y1="142" x2={step.x + 29} y2="118" stroke="var(--ok)" strokeWidth="1.4" markerEnd="url(#nlp5ArrOk)" />
          {idx < 3 && (
            <line x1={step.x + 58} y1="99" x2={step.x + 88} y2="99" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#nlp5ArrOk)" />
          )}
        </g>
      ))}
      <text x="612" y="198" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Constant parameter count vs. length, but sequential O(T) latency & gradient decay
      </text>
    </svg>
  );
}

function TeacherForcingVsExposureBiasSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Teacher forcing training on ground-truth tokens versus free-running inference where one mistake compounds into exposure bias"
    >
      <defs>
        <marker id="tfArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="tfArrErr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top: Training with Teacher Forcing */}
      <rect x="14" y="12" width="792" height="90" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Training (Teacher Forcing): Next input is ALWAYS the gold ground-truth token y*_t
      </text>
      {['<bos>', 'The', 'cat', 'sat'].map((tok, idx) => {
        const x = 40 + idx * 185;
        return (
          <g key={tok}>
            <rect x={x} y="52" width="112" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x={x + 56} y="72" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
              in: {tok}
            </text>
            {idx < 3 && (
              <line x1={x + 112} y1="68" x2={x + 183} y2="68" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#tfArr)" />
            )}
          </g>
        );
      })}

      {/* Bottom: Inference Exposure Bias */}
      <rect x="14" y="116" width="792" height="94" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="30" y="137" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Inference (Free-Running Autoregressive): Feeds own sample ŷ_t back — one slip compounds!
      </text>
      {[
        { tok: '<bos>', ok: true },
        { tok: 'The', ok: true },
        { tok: 'car (slip!)', ok: false },
        { tok: 'drove (drift)', ok: false },
      ].map((item, idx) => {
        const x = 40 + idx * 185;
        return (
          <g key={item.tok}>
            <rect
              x={x}
              y="156"
              width="126"
              height="34"
              rx="6"
              fill={item.ok ? 'var(--accent-soft)' : 'var(--danger-soft)'}
              stroke={item.ok ? 'var(--accent-border)' : 'var(--danger)'}
            />
            <text
              x={x + 63}
              y="177"
              textAnchor="middle"
              fontSize="9.8"
              fontFamily="var(--font-mono)"
              fontWeight="700"
              fill={item.ok ? 'var(--accent)' : 'var(--danger)'}
            >
              ŷ: {item.tok}
            </text>
            {idx < 3 && (
              <line
                x1={x + 126}
                y1="173"
                x2={x + 183}
                y2="173"
                stroke={idx >= 1 ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="1.5"
                markerEnd={idx >= 1 ? 'url(#tfArrErr)' : 'url(#tfArr)'}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export const neuralLmsTeacherForcingTopic: Topic = {
  id: 'neural-lms-teacher-forcing',
  number: '5.1',
  title: 'Neural Language Models, LSTMs & Exposure Bias',
  summary:
    'From sparse N-gram tables and fixed-window MLPs to recurrent/LSTM state compression, Teacher Forcing training, and autoregressive Exposure Bias.',
  status: 'ready',
  sections: [
    {
      id: 'fixed-window-vs-rnn-lms',
      number: '5.1.1',
      title: 'Fixed-Window vs. Recurrent & LSTM Language Models',
      depth: 'concept',
      summary:
        'Why neural embeddings cure N-gram sparsity, why fixed-window MLPs hit a wall, and how RNN/LSTM gating carries unbounded prefix state.',
      terms: [
        'Neural Language Model',
        'Fixed-Window MLP',
        'Hidden State',
        'Vanishing Gradient',
        'LSTM',
      ],
      slides: [
        {
          id: 'nlm-motivation-vocab',
          title: 'Why Move Beyond Count-Based N-Grams?',
          subtitle: 'Continuous embeddings share statistical strength across unseen word combinations.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Neural LMs replace brittle discrete count tables with dense vector projections so similar words share probability mass.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '4px solid var(--accent)',
                  background: 'var(--accent-soft)',
                  fontSize: '0.88rem',
                }}
              >
                <strong>The Sparsity Wall:</strong> In Chapter 1, an <MathFormula tex="N" />-gram model stores an
                explicit table entry for every seen tuple. Even if it saw <em>&ldquo;the cat sat on the mat&rdquo;</em>{' '}
                1,000 times, it assigns near-zero count to <em>&ldquo;the kitten lounged on the rug&rdquo;</em> unless
                smoothing bails it out.
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Core Neural LM Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Embedding Matrix (<MathFormula tex="E \in \mathbb{R}^{|V| \times d}" />):</strong> Maps
                        each vocabulary token ID to a dense <MathFormula tex="d" />-dimensional feature vector.
                      </li>
                      <li>
                        <strong>Logits (<MathFormula tex="z \in \mathbb{R}^{|V|}" />):</strong> Unnormalized scores
                        computed for every next-token candidate before normalization.
                      </li>
                      <li>
                        <strong>Softmax:</strong> Converts logits into a valid probability distribution{' '}
                        <MathFormula tex="P(w_t \mid w_{<t}) = \frac{\exp(z_{w_t})}{\sum_{v \in V} \exp(z_v)}" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Sequential Architecture Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Fixed-Window LM:</strong> Concatenates only the last <MathFormula tex="k" /> embeddings
                        into a feedforward MLP (Bengio et al., 2003).
                      </li>
                      <li>
                        <strong>Recurrent Hidden State (<MathFormula tex="h_t" />):</strong> A fixed-width summary
                        vector updated step-by-step from <MathFormula tex="h_{t-1}" /> and current token{' '}
                        <MathFormula tex="x_t" />.
                      </li>
                      <li>
                        <strong>LSTM Gates:</strong> Forget (<MathFormula tex="f_t" />), input (<MathFormula tex="i_t" />),
                        and output (<MathFormula tex="o_t" />) sigmoids regulating an additive cell highway{' '}
                        <MathFormula tex="c_t" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1, N-gram language models estimated next-word probabilities by counting exact token histories
                and backing off with Kneser–Ney smoothing. Even with smoothing, discrete tables suffer from the{' '}
                <strong>curse of dimensionality</strong>: a 5-gram over a 50,000-word vocabulary has{' '}
                <MathFormula tex="50{,}000^5 \approx 3.1 \times 10^{23}" /> possible contexts.
              </p>
              <p>
                A <strong>Neural Language Model</strong> solves sparsity through geometry. Because{' '}
                <em>&ldquo;cat&rdquo;</em> and <em>&ldquo;kitten&rdquo;</em> sit close together in the embedding matrix{' '}
                <MathFormula tex="E" />, training on <em>&ldquo;the cat sat&rdquo;</em> automatically lifts the
                predicted probability of <em>&ldquo;the kitten sat&rdquo;</em>.
              </p>
            </>
          ),
        },
        {
          id: 'fixed-window-vs-rnn-diagram',
          title: 'Architecture Walkthrough: Fixed Window vs. Recurrent State',
          subtitle: 'Why sliding windows drop long-range subjects and how recurrence reuses one transition cell.',
          tag: 'Architecture',
          takeaway:
            'Fixed-window MLPs grow linearly in weights with window size k and forget everything beyond k; RNNs keep parameter count O(1) in sequence length.',
          visual: <FixedWindowVsRnnSvg />,
          notes: (
            <>
              <p>
                Look at Panel A (<strong>Bengio 2003 Fixed-Window LM</strong>). To predict the token after{' '}
                <em>&ldquo;Alice opened the heavy ___&rdquo;</em> with window <MathFormula tex="k = 3" />, the model
                concatenates the embeddings of <em>opened</em>, <em>the</em>, and <em>heavy</em>. The subject{' '}
                <em>&ldquo;Alice&rdquo;</em> at <MathFormula tex="t - 4" /> is completely truncated! Worse, expanding{' '}
                <MathFormula tex="k" /> from 3 to 100 multiplies the first-layer input matrix by 33× and still fails on
                token 101.
              </p>
              <p>
                Look at Panel B (<strong>Recurrent Neural LM</strong>). Instead of separate weight slices per position,
                an RNN applies the exact same transition matrices at every time step:
              </p>
              <MathFormula
                tex="h_t = \tanh(W_h h_{t-1} + W_x x_t + b), \qquad P(w_{t+1} \mid w_{\le t}) = \text{softmax}(W_{\text{out}} h_t)"
                display
              />
              <p>
                Here <MathFormula tex="x_t = E[w_t] \in \mathbb{R}^d" /> is the token embedding,{' '}
                <MathFormula tex="h_t \in \mathbb{R}^{d_h}" /> is the hidden state, and{' '}
                <MathFormula tex="W_{\text{out}} \in \mathbb{R}^{|V| \times d_h}" /> projects the hidden state to
                vocabulary logits.
              </p>
            </>
          ),
        },
        {
          id: 'rnn-lstm-worked-trace',
          title: 'Worked Hand Calculation: RNN Collapse vs. LSTM Cell Highway',
          subtitle: 'Tracing a 3-step gradient/state propagation with real numbers.',
          tag: 'Worked Example',
          takeaway:
            'Repeated multiplication by W_h shrinks vanilla RNN gradients exponentially in distance T, whereas an LSTM additive cell path preserves memory when forget gate f_t ≈ 1.',
          visual: (
            <Derivation
              title="Why Vanilla RNNs Forget While LSTMs Remember (3-Step Trace)"
              steps={[
                {
                  label: 'Vanilla RNN state recurrence across 3 steps',
                  tex: 'h_t = \\tanh(w_h h_{t-1} + w_x x_t), \\quad w_h = 0.5',
                  note: 'Scalar toy model: we want information from x_1 = 1.0 to survive while x_2 = 0, x_3 = 0.',
                },
                {
                  label: 'Vanilla RNN forward decay & backprop product',
                  tex: '\\frac{\\partial h_3}{\\partial h_1} = \\prod_{t=2}^{3} w_h (1 - h_t^2) \\le (0.5)^2 = 0.25 \\;\\xrightarrow{T=20}\\; 0.5^{19} \\approx 1.9\\times 10^{-6}',
                  note: 'Over 20 tokens (e.g., matching a singular subject to its verb), the gradient signal vanishes by six orders of magnitude.',
                },
                {
                  label: 'LSTM additive cell update',
                  tex: 'c_t = f_t \\odot c_{t-1} + i_t \\odot \\tilde{c}_t, \\qquad f_t = \\sigma(W_f [h_{t-1}; x_t] + b_f)',
                  note: 'If the forget gate learns f_t = 0.98 and input gate i_t = 0.01 for filler words, the cell stores c_1 nearly intact.',
                },
                {
                  label: 'LSTM gradient across T = 20 filler steps',
                  tex: '\\frac{\\partial c_{20}}{\\partial c_1} \\approx \\prod_{t=2}^{20} f_t = 0.98^{19} \\approx 0.681',
                  note: '68% of the gradient flows straight back across 19 tokens instead of 0.0002%—making subject-verb agreement learnable!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the four equations above. In a vanilla RNN, the Jacobian{' '}
                <MathFormula tex="\partial h_t / \partial h_{t-1}" /> multiplies by <MathFormula tex="W_h" /> and the{' '}
                <MathFormula tex="\tanh'" /> derivative (which is at most 1 and often 0.2–0.5). Any singular value below 1
                causes <strong>vanishing gradients</strong>; any above 1 causes <strong>exploding gradients</strong>{' '}
                (mitigated by gradient clipping <MathFormula tex="\|g\| \le \tau_{\text{clip}}" />).
              </p>
              <Callout kind="invariant" title="LSTM Highway vs. Transformer Direct Skip">
                Even with an LSTM cell highway <MathFormula tex="c_t" />, memory is still squeezed into a single{' '}
                <MathFormula tex="d_h" />-dimensional vector updated sequentially in <MathFormula tex="O(T)" /> time—no
                GPU parallelism across time during training, and finite capacity over 1,000+ tokens. That limitation
                directly motivated Attention (Topic 5.2) and Transformers.
              </Callout>
            </>
          ),
        },
        {
          id: 'rnn-lstm-check',
          title: 'Quick Check: Fixed-Window vs. LSTM Scaling',
          subtitle: 'Verify parameter scaling and vanishing-gradient behavior.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You double your context requirement from k = 8 tokens to k = 64 tokens. What happens to a Fixed-Window MLP LM versus an LSTM LM of fixed hidden width d_h = 512?"
              options={[
                {
                  id: 'a',
                  label: 'Both models must multiply their input layer weights by 8x',
                  detail: 'Recurrent models also concatenate all k previous embeddings at every step.',
                },
                {
                  id: 'b',
                  label: 'Fixed-Window MLP input layer grows 8x; LSTM parameter count stays constant',
                  detail: 'LSTM reuses the same transition matrices at each step regardless of T.',
                },
                {
                  id: 'c',
                  label: 'LSTM parameter count grows quadratically with sequence length T',
                  detail: 'Self-attention is O(T^2) in activations, not LSTM parameter count.',
                },
                {
                  id: 'd',
                  label: 'Fixed-Window MLP eliminates vanishing gradients while LSTM creates them',
                  detail: 'Fixed-Window MLPs have no recurrence, so they simply drop tokens beyond k.',
                },
              ]}
              correctId="b"
              explanation="A Fixed-Window MLP concatenates k embeddings of size d, so its first linear layer has shape (k·d) × d_h—growing 8x when k grows 8x. An LSTM applies the same shared gate matrices at every step, keeping parameter count constant in sequence length T."
            />
          ),
          notes: (
            <p>
              Keep parameter count distinct from runtime/memory complexity: an LSTM has <MathFormula tex="O(1)" />{' '}
              parameters in sequence length <MathFormula tex="T" /> and <MathFormula tex="O(T)" /> sequential steps,
              whereas a Transformer has <MathFormula tex="O(1)" /> sequential depth during training and{' '}
              <MathFormula tex="O(T^2)" /> pairwise attention work.
            </p>
          ),
        },
      ],
    },
    {
      id: 'teacher-forcing-exposure-bias',
      number: '5.1.2',
      title: 'Teacher Forcing & Exposure Bias',
      depth: 'mechanism',
      summary:
        'How autoregressive models train in parallel or step-by-step using gold prefixes, why free-running inference drifts, and how Scheduled Sampling & modern LLMs cope.',
      terms: [
        'Teacher Forcing',
        'Exposure Bias',
        'Train-Test Mismatch',
        'Scheduled Sampling',
        'Cross-Entropy Loss',
      ],
      slides: [
        {
          id: 'teacher-forcing-diagram',
          title: 'Training with Gold Prefixes vs. Free-Running Rollout',
          subtitle: 'Why training conditions on y*_{<t} while inference must condition on ŷ_{<t}.',
          tag: 'Core Mechanism',
          takeaway:
            'Teacher Forcing stabilizes and parallelizes training by feeding ground-truth prefix tokens, creating Exposure Bias when test-time samples diverge.',
          visual: <TeacherForcingVsExposureBiasSvg />,
          notes: (
            <>
              <p>
                Suppose a model is learning to generate <code>&ldquo;The cat sat&rdquo;</code>. Early in training, its
                weights are random, so at step 1 it predicts <code>&ldquo;zebra&rdquo;</code> instead of{' '}
                <code>&ldquo;The&rdquo;</code>. If we fed <code>&ldquo;zebra&rdquo;</code> into step 2, every subsequent
                target would be evaluated on nonsense context and training would diverge.
              </p>
              <p>
                <strong>Teacher Forcing</strong> fixes this by clamping step <MathFormula tex="t" />&rsquo;s input to the
                ground-truth prefix <MathFormula tex="y^*_{<t}" /> regardless of what the model predicted at{' '}
                <MathFormula tex="t - 1" />. We minimize step-wise negative log-likelihood:
              </p>
              <MathFormula
                tex="\mathcal{L}_{\text{TF}}(\theta) = -\sum_{t=1}^{T} \log P_\theta(y^*_t \mid y^*_{<t}, x)"
                display
              />
              <p>
                Notice the catch: at inference time, we do not have <MathFormula tex="y^*_{<t}" />! The model must feed
                back its own generated tokens <MathFormula tex="\hat{y}_{<t}" />. That distribution shift between gold
                prefixes during training and self-generated prefixes during inference is{' '}
                <strong>Exposure Bias</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'exposure-bias-trace',
          title: 'Step-by-Step Trace: Compounding Error & Scheduled Sampling',
          subtitle: 'Watching a single low-probability slip derail a 4-token autoregressive rollout.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Autoregressive Rollout vs. Scheduled Sampling"
              columns={['Rollout Variable', 'Current Value', 'Status']}
              steps={[
                {
                  label: 'Step t=1 (BOS)',
                  summary: 'Both training and inference start identically on <bos>; model outputs P("The") = 0.82.',
                  status: 'ok',
                  state: {
                    'Input Prefix': '<bos>',
                    'Model Top-1': 'The (p=0.82)',
                    'Prefix Source': 'Ground truth (<bos>)',
                    'Distributional Drift': '0% (in-distribution)',
                  },
                },
                {
                  label: 'Step t=2 (Slip)',
                  summary: 'At t=2, random sampling picks plausible token "car" (p=0.14) instead of gold "cat" (p=0.51).',
                  status: 'fault',
                  state: {
                    'Input Prefix': '<bos> The',
                    'Model Top-1': 'cat (0.51) | sampled: car (0.14)',
                    'Prefix Source': 'Self-generated ŷ_2',
                    'Distributional Drift': 'Minor lexical divergence',
                  },
                },
                {
                  label: 'Step t=3 (Compounding)',
                  summary: 'Because input is now "...car", model enters an unseen trajectory and strongly prefers "drove" over "sat".',
                  status: 'fault',
                  state: {
                    'Input Prefix': '<bos> The car',
                    'Model Top-1': 'drove (p=0.74) vs gold sat (0.01)',
                    'Prefix Source': 'Self-generated ŷ_2="car"',
                    'Distributional Drift': 'Severe cascading drift (Exposure Bias)',
                  },
                },
                {
                  label: 'Mitigation: Scheduled Sampling',
                  summary: 'During training, flip a coin ε_epoch to feed ŷ_{t-1} instead of y*_{t-1} so the model learns recovery.',
                  status: 'ok',
                  state: {
                    'Input Prefix': '<bos> The [car with prob ε]',
                    'Model Top-1': 'Learns recovery or consistent continuation',
                    'Prefix Source': 'Mixed (1-ε) gold + ε model sample',
                    'Distributional Drift': 'Reduced at cost of loss inconsistency',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 steps above. Under pure Teacher Forcing, the model never practices recovering from its
                own mistakes because its training distribution only ever shows clean gold prefixes. In sequence-level
                theorems (Ross et al. DAgger analysis), an error probability <MathFormula tex="\epsilon" /> per step can
                yield <MathFormula tex="O(T^2 \epsilon)" /> total sequence error instead of <MathFormula tex="O(T \epsilon)" />.
              </p>
              <Callout kind="pitfall" title="Why Scheduled Sampling Isn't Free">
                Scheduled Sampling (Bengio et al., 2015) mixes <MathFormula tex="\hat{y}_{t-1}" /> into training inputs,
                but it breaks Transformer parallelism (requiring sequential rollouts) and can teach inconsistent targets—if
                a sampled prefix already changed the meaning, forcing the original gold next token penalizes a coherent
                continuation!
              </Callout>
            </>
          ),
        },
        {
          id: 'modern-teacher-forcing-code',
          title: 'How Modern Decoder LLMs Implement Parallel Teacher Forcing',
          subtitle: 'Shifted cross-entropy over a causal mask—and how post-training mitigates exposure bias.',
          tag: 'Code & SOTA',
          takeaway:
            'Modern LLMs still pretrain with 100% Teacher Forcing via a single shifted cross-entropy pass, then fix trajectory drift via RL / DPO / on-policy rollouts.',
          visual: (
            <CodeWalkthrough
              title="Parallel Causal Teacher Forcing in PyTorch"
              filename="teacher_forcing_loss.py"
              language="python"
              code={`def causal_lm_loss(model, token_ids):
    # token_ids: (B, T) e.g. [<bos>, The, cat, sat, <eos>]
    inputs  = token_ids[:, :-1]   # (B, T-1): [<bos>, The, cat, sat]
    targets = token_ids[:, 1:]    # (B, T-1): [The, cat, sat, <eos>]

    # Causal mask guarantees position t only sees inputs[:, :t+1]
    logits = model(inputs)        # (B, T-1, |V|) in ONE parallel forward pass

    return F.cross_entropy(
        logits.reshape(-1, logits.size(-1)),
        targets.reshape(-1),
        ignore_index=PAD_ID,
    )`}
              steps={[
                {
                  title: 'Shift inputs and targets by 1 position',
                  lines: [2, 3, 4],
                  tag: 'Teacher Forcing',
                  explanation:
                    'Every position t receives the exact gold prefix token_ids[:, :t+1] as input and predicts token_ids[:, t+1].',
                },
                {
                  title: 'Compute all T-1 steps simultaneously',
                  lines: [6, 7],
                  tag: 'Parallelism',
                  explanation:
                    'Unlike an RNN that loops T times sequentially, a causal Transformer computes all T-1 next-token logit vectors in one matrix multiplication.',
                },
                {
                  title: 'Flatten and compute cross-entropy',
                  lines: [9, 10, 11, 12, 13],
                  tag: 'Objective',
                  explanation:
                    'Because Teacher Forcing decouples steps during training, pretraining scales to trillions of tokens—at the cost of Exposure Bias solved later via on-policy RLHF / GRPO.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A surprising fact for many engineers: GPT-4, Llama 4, and DeepSeek-V3 all pretrain with pure{' '}
                <strong>Teacher Forcing</strong>! Why? Because slicing <code>inputs = ids[:, :-1]</code> and{' '}
                <code>targets = ids[:, 1:]</code> unlocks 100% GPU tensor-core parallelism across the sequence length.
              </p>
              <Callout kind="research" title="2024–2026 Solution to Exposure Bias: On-Policy Post-Training">
                Instead of brittle Scheduled Sampling during pretraining, frontier pipelines cure Exposure Bias in{' '}
                <strong>post-training</strong> (PPO, GRPO, online DPO, or Minimum Risk Training / sequence-level
                distillation): the model generates full free-running rollouts <MathFormula tex="\hat{y}_{1..T}" /> on its
                own distribution and receives trajectory-level rewards.
              </Callout>
            </>
          ),
        },
        {
          id: 'teacher-forcing-check',
          title: 'Quick Check: Diagnosing Exposure Bias',
          subtitle: 'Spot train-test mismatch in production sequence models.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An encoder-decoder translation model gets very low token-level validation loss (perplexity 2.1) under standard validation, yet produces incoherent runaway text after 12 tokens during greedy decoding. What is the primary cause?"
              options={[
                {
                  id: 'a',
                  label: 'Token-level validation uses Teacher Forcing (gold prefixes), hiding autoregressive Exposure Bias',
                  detail: 'Validation loss feeds y*_{<t}, whereas decoding feeds its own ŷ_{<t} errors forward.',
                },
                {
                  id: 'b',
                  label: 'Greedy decoding has higher variance than high-temperature sampling',
                  detail: 'Greedy decoding is deterministic (zero variance); high temperature increases randomness.',
                },
                {
                  id: 'c',
                  label: 'Cross-entropy loss forbids the model from predicting EOS tokens',
                  detail: 'Cross-entropy trains EOS probability normally whenever EOS appears in targets.',
                },
                {
                  id: 'd',
                  label: 'The embedding matrix E is too small to represent 12 tokens',
                  detail: 'Embedding matrix size is |V| × d, independent of sequence length 12.',
                },
              ]}
              correctId="a"
              explanation="Standard validation perplexity evaluates the model with Teacher Forcing—feeding the true prefix at every position. If a single prediction slips during free-running inference, the model encounters prefixes never seen during training (Exposure Bias) and snowballs."
            />
          ),
          notes: (
            <p>
              Always evaluate generative models with <strong>free-running sequence metrics</strong> (e.g., BLEU, COMET,
              pass@1, or human/judge eval on decoded rollouts), never teacher-forced validation perplexity alone.
            </p>
          ),
        },
      ],
    },
  ],
};
