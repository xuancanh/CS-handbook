import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function GreedyVsBeamTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Greedy decoding commits to a myopic high first token while Beam Search B=2 tracks top two paths and finds a higher joint probability sequence"
    >
      <defs>
        <marker id="gbArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="gbArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Greedy */}
      <rect x="14" y="12" width="382" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Greedy Search (B = 1): Myopic Local Trap
      </text>
      <text x="32" y="50" fontSize="9.2" fill="var(--text-muted)">
        Picks argmax at t=1 (&ldquo;The&rdquo; 0.50), missing higher-joint path (&ldquo;A&rdquo; 0.40)
      </text>

      <rect x="36" y="100" width="54" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="63" y="119" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        &lt;bos&gt;
      </text>

      <line x1="90" y1="110" x2="148" y2="86" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#gbArr)" />
      <rect x="150" y="70" width="84" height="30" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="192" y="89" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        The (0.50)
      </text>

      <line x1="234" y1="85" x2="274" y2="85" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#gbArr)" />
      <rect x="276" y="70" width="102" height="30" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="327" y="89" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        cat (0.30)
      </text>
      <text x="327" y="114" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Joint = 0.50×0.30 = 0.15
      </text>

      <rect x="150" y="138" width="84" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" opacity="0.55" />
      <text x="192" y="157" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        A (0.40) ✗
      </text>
      <text x="210" y="190" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Pruned immediately — never explores &ldquo;A dog&rdquo;!
      </text>

      {/* Right: Beam B=2 */}
      <rect x="416" y="12" width="390" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="434" y="34" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Beam Search (B = 2): Retains Parallel Hypotheses
      </text>
      <text x="434" y="50" fontSize="9.2" fill="var(--text-muted)">
        Keeps top B prefixes per step; discovers higher-scoring joint sequence!
      </text>

      <rect x="434" y="100" width="54" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="461" y="119" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        &lt;bos&gt;
      </text>

      <line x1="488" y1="110" x2="544" y2="86" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="546" y="70" width="84" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="588" y="89" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        The (0.50)
      </text>
      <line x1="630" y1="85" x2="668" y2="85" stroke="var(--accent)" strokeWidth="1.4" />
      <rect x="670" y="70" width="118" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="729" y="89" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        cat (0.30) → 0.15
      </text>

      <line x1="488" y1="120" x2="544" y2="148" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#gbArrOk)" />
      <rect x="546" y="134" width="84" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="588" y="153" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        A (0.40)
      </text>
      <line x1="630" y1="149" x2="668" y2="149" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#gbArrOk)" />
      <rect x="670" y="134" width="118" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="729" y="153" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        dog (0.70) → 0.28!
      </text>

      <text x="612" y="190" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Joint 0.28 &gt; 0.15 — Beam beats Greedy!
      </text>
    </svg>
  );
}

function NeuralDegenerationLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Positive feedback loop causing neural text degeneration under greedy or beam search"
    >
      <rect x="14" y="12" width="792" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="11" fontWeight="700" fill="var(--warn)">
        Why Likelihood Maximization Causes Repetition Loops (Holtzman et al., 2020)
      </text>

      {[
        { x: 32, title: '1st Occurrence', text: '"...and I don\'t know"', prob: 'P("know") ≈ 0.35', col: 'var(--accent)', bg: 'var(--accent-soft)' },
        { x: 224, title: '2nd Occurrence', text: '"...and I don\'t know,"', prob: 'P("and") jumps → 0.72', col: 'var(--warn)', bg: 'var(--warn-soft)' },
        { x: 416, title: '3rd Occurrence', text: '"...and I don\'t know,"', prob: 'P("and") spikes → 0.94', col: 'var(--danger)', bg: 'var(--danger-soft)' },
        { x: 608, title: 'Infinite Trap', text: 'Loop forever until max_tok', prob: 'P(repeat) → 0.99+', col: 'var(--danger)', bg: 'var(--danger-soft)' },
      ].map((step) => (
        <g key={step.title}>
          <rect x={step.x} y="54" width="176" height="86" rx="8" fill={step.bg} stroke={step.col} strokeWidth="1.4" />
          <text x={step.x + 88} y="75" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={step.col}>
            {step.title}
          </text>
          <text x={step.x + 88} y="97" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            {step.text}
          </text>
          <text x={step.x + 88} y="122" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={step.col}>
            {step.prob}
          </text>
        </g>
      ))}
      <text x="410" y="168" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Self-reinforcing in-context copying: induction heads see a repeating pattern and predict it with near-1.0 confidence!
      </text>
    </svg>
  );
}

export const greedyBeamAndDegenerationTopic: Topic = {
  id: 'greedy-beam-and-degeneration',
  number: '7.1',
  title: 'Greedy Search, Beam Search & Neural Degeneration',
  summary:
    'Decoding as tree search over |V|^T sequences, Beam Search with length penalties, and why maximizing sequence likelihood triggers repetition loops in open-ended text.',
  status: 'ready',
  sections: [
    {
      id: 'greedy-vs-beam-search',
      number: '7.1.1',
      title: 'Greedy Decoding vs. Beam Search & Length Penalty',
      depth: 'concept',
      summary:
        'Why an autoregressive LM outputs probabilities rather than strings, how Beam Search approximates MAP decoding, and how length normalization stops premature EOS truncation.',
      terms: [
        'Decoding',
        'Greedy Search',
        'Beam Search',
        'Length Penalty',
        'MAP Decoding',
      ],
      slides: [
        {
          id: 'decoding-vocab-primer',
          title: 'From Next-Token Logits to Full Sequences',
          subtitle: 'Exact maximization over |V|^T sequences is intractable—so we approximate with search or sampling.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'A language model only scores one next-token distribution at a time; turning those probabilities into a multi-token response requires a decoding strategy.',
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
                <strong>The Search Problem:</strong> For vocabulary size <MathFormula tex="|V| = 128{,}000" /> and length{' '}
                <MathFormula tex="T = 50" />, there are <MathFormula tex="128{,}000^{50}" /> possible responses. Finding
                the globally highest-probability sequence <MathFormula tex="\arg\max_y P(y \mid x)" /> is impossible by
                brute force.
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Deterministic Search Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Greedy Decoding:</strong> Always pick <MathFormula tex="\hat{y}_t = \arg\max_v P(v \mid y_{<t}, x)" />{' '}
                        (beam width <MathFormula tex="B = 1" />). Fast, deterministic, but myopic.
                      </li>
                      <li>
                        <strong>Beam Search (Width <MathFormula tex="B" />):</strong> Maintain the top-<MathFormula tex="B" />{' '}
                        running prefixes at each step, expanding <MathFormula tex="B \times |V|" /> candidates and pruning back to <MathFormula tex="B" />.
                      </li>
                      <li>
                        <strong>Cumulative Log-Prob:</strong> <MathFormula tex="\log P(y_{1..t}) = \sum_{i=1}^{t} \log P(y_i \mid y_{<i})" />{' '}
                        (strictly negative, decreases every step!).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Normalization &amp; Quality Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Short-Sequence Bias:</strong> Multiplying probabilities <MathFormula tex="\le 1" /> penalizes
                        longer sentences, tempting Beam Search to emit <code>&lt;eos&gt;</code> early.
                      </li>
                      <li>
                        <strong>Length Penalty (<MathFormula tex="\alpha" />):</strong> Divides log-score by{' '}
                        <MathFormula tex="((5 + |y|)/6)^\alpha" /> so longer, fluent outputs compete fairly.
                      </li>
                      <li>
                        <strong>Neural Degeneration:</strong> Paradoxical phenomenon where high-probability outputs become
                        bland or trapped in repetition loops.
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
                Chapters 5 and 6 focused on how a model computes next-token logits <MathFormula tex="z_t \in \mathbb{R}^{|V|}" />.
                Chapter 7 studies the crucial final mile: <strong>how we choose tokens from <MathFormula tex="z_t" /></strong>.
              </p>
              <p>
                Even with an identical trained checkpoint, changing decoding hyperparameters transforms an AI from
                a robotic repeater into a creative storyteller—or from a 5% JSON syntax crasher into a 100% schema-valid API.
              </p>
            </>
          ),
        },
        {
          id: 'greedy-vs-beam-diagram',
          title: 'Visualizing the Greedy Myopic Trap vs. Beam Width B = 2',
          subtitle: 'Why picking the single best token now can forfeit a higher-probability sequence overall.',
          tag: 'Mechanism',
          visual: <GreedyVsBeamTreeSvg />,
          notes: (
            <>
              <p>
                Look at Panel A vs. Panel B. At step 1, <code>&ldquo;The&rdquo;</code> beats <code>&ldquo;A&rdquo;</code>{' '}
                (0.50 vs. 0.40), so Greedy commits irrevocably to <code>&ldquo;The&rdquo;</code>. At step 2,{' '}
                <code>&ldquo;The&rdquo;</code> splits its mass across many nouns (best is <code>&ldquo;cat&rdquo;</code>{' '}
                at 0.30 → joint <MathFormula tex="0.15" />).
              </p>
              <p>
                Meanwhile, Beam Search (<MathFormula tex="B = 2" />) kept <code>&ldquo;A&rdquo;</code> alive in the
                second slot, discovering <code>&ldquo;A dog&rdquo;</code> with joint probability{' '}
                <MathFormula tex="0.40 \times 0.70 = 0.28" />—nearly double Greedy&rsquo;s score!
              </p>
            </>
          ),
        },
        {
          id: 'beam-length-penalty-math',
          title: 'Worked Calculation: Fixing Beam Short-Sequence Bias with Length Penalty',
          subtitle: 'Computing Google NMT length normalization on two competing beam hypotheses.',
          tag: 'Worked Math',
          visual: (
            <Derivation
              title="Why Raw Log-Prob Favors Truncation & How α = 0.7 Fixes It"
              steps={[
                {
                  label: 'Compare raw log-probabilities of short vs. complete translation',
                  tex: 'y_{\\text{short}}\\;(L=2):\\; \\sum \\log P = -1.8, \\qquad y_{\\text{full}}\\;(L=6):\\; \\sum \\log P = -3.6',
                  note: 'Every additional token adds a negative log-probability! Raw sum picks the incomplete 2-token output (-1.8 > -3.6).',
                },
                {
                  label: 'Google NMT length penalty formula (Wu et al., 2016)',
                  tex: '\\text{score}(y) = \\frac{\\log P(y \\mid x)}{LP(y)}, \\qquad LP(y) = \\frac{(5 + |y|)^\\alpha}{(5 + 1)^\\alpha}',
                  note: 'α = 0 gives raw unnormalized log-prob; α = 1.0 gives near-mean per-token log-prob; NMT typically uses α ∈ [0.6, 0.8].',
                },
                {
                  label: 'Evaluate both hypotheses at α = 0.7',
                  tex: 'LP(2) = (7/6)^{0.7} \\approx 1.114,\\quad LP(6) = (11/6)^{0.7} \\approx 1.529',
                  note: 'Divide log-probs by LP: score(short) = -1.8 / 1.114 = -1.616 vs. score(full) = -3.6 / 1.529 = -2.354 (closer, or if full had -2.4: -2.4/1.529 = -1.570 > -1.616!).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice the constant <code>5</code> in <MathFormula tex="(5 + |y|)^\alpha / 6^\alpha" />: dividing simply by{' '}
              <MathFormula tex="|y|^\alpha" /> can over-reward 1-token fluctuations, so adding 5 dampens length sensitivity
              on very short phrases while normalizing cleanly on multi-clause sentences.
            </p>
          ),
        },
      ],
    },
    {
      id: 'neural-degeneration-repetition',
      number: '7.1.2',
      title: 'The Curious Case of Neural Text Degeneration',
      depth: 'mechanism',
      summary:
        'Why human text is NOT the highest-probability sequence under an LM, how self-reinforcing repetition loops form under Greedy/Beam, and when to use Beam vs. Sampling.',
      terms: [
        'Neural Degeneration',
        'Repetition Loop',
        'Entropy Rate',
        'Human Perplexity',
        'Closed vs. Open-Ended',
      ],
      slides: [
        {
          id: 'degeneration-loop-diagram',
          title: 'Why High-Probability Decoding Gets Stuck in Repetition Loops',
          subtitle: 'Human language fluctuates in surprise; strict MAP maximization locks onto boring cycles.',
          tag: 'Failure Mode',
          takeaway:
            'Human prose lives in a moderate-entropy "typical" band, whereas Greedy and Beam Search chase unnaturally flat, high-probability loops.',
          visual: <NeuralDegenerationLoopSvg />,
          notes: (
            <>
              <p>
                Holtzman et al. (2020, <em>&ldquo;The Curious Case of Neural Text Degeneration&rdquo;</em>) revealed a
                fundamental paradox: when you plot per-token probability along a human-written paragraph, humans
                constantly dip into surprising, informative tokens (<MathFormula tex="P \approx 0.05\text{–}0.3" />) to
                introduce new ideas.
              </p>
              <p>
                By contrast, Beam Search maximizes total probability—so it avoids informative surprises and instead
                repeats safe phrases. Worse, once a phrase repeats twice in the context window, Transformer{' '}
                <strong>induction heads</strong> lock onto the repeating pattern and push the conditional probability of
                repeating it a 3rd, 4th, and 100th time above <code>0.99</code>!
              </p>
              <Callout kind="invariant" title="When Beam Search Works vs. Fails">
                <strong>Use Beam Search (B = 4–5)</strong> on <em>tightly constrained conditional tasks</em> (NMT, ASR,
                OCR) where the source input dictates the target facts and length is bounded.{' '}
                <strong>Avoid Beam Search</strong> on open-ended dialogue, story writing, or coding agents—use
                calibrated stochastic sampling (Topic 7.2) instead!
              </Callout>
            </>
          ),
        },
        {
          id: 'degeneration-check',
          title: 'Quick Check: Why Beam Search Fails in Open-Ended Generation',
          subtitle: 'Distinguishing conditional NMT alignment from open-ended entropy.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You deploy a creative-writing assistant using Beam Search (B = 6, α = 0.7) instead of sampling. Users complain the stories quickly collapse into generic cliches and endless loops like 'she walked and walked and walked...'. Why?"
              options={[
                {
                  id: 'a',
                  label: 'Maximizing sequence likelihood under an LM favors safe, self-reinforcing high-probability loops rather than the moderate-surprise band of human prose',
                  detail: 'Holtzman et al. showed MAP decoding deviates sharply from human token entropy.',
                },
                {
                  id: 'b',
                  label: 'Beam Search drops the KV cache after every 3 tokens, causing amnesia',
                  detail: 'Beam search maintains separate KV caches (or prefix trees) for all B beams.',
                },
                {
                  id: 'c',
                  label: 'Length penalty α = 0.7 forces the model to generate infinite sequences',
                  detail: 'Length penalty only re-ranks finished EOS hypotheses vs. active beams.',
                },
                {
                  id: 'd',
                  label: 'Teacher Forcing prevents models from learning stopping probabilities',
                  detail: 'Models learn <eos> normally; repetition occurs because loops outscore <eos> per token.',
                },
              ]}
              correctId="a"
              explanation="In open-ended generation, human text maintains a roughly steady information density (moderate entropy), not maximum probability. Beam search chases the highest-likelihood mode, which triggers induction-head copy loops where repeating tokens achieve P > 0.99."
            />
          ),
          notes: (
            <p>
              To preserve diversity while preventing degeneration in open-ended tasks, modern inference stacks switch
              from deterministic Beam Search to truncated stochastic sampling (Temperature + Top-p / Min-p).
            </p>
          ),
        },
      ],
    },
  ],
};
