import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { SamplingConstrainedFsmLab } from './labs/SamplingConstrainedFsmLab';

function OutlinesVsXgrammarSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Outlines precompiled DFA regex token bitmask versus xgrammar context-independent and stack-dependent CFG mask splitting"
    >
      <defs>
        <marker id="fsmArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fsmArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Outlines Regex DFA */}
      <rect x="14" y="12" width="382" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Outlines: Precompiled Regex → Token DFA (O(1) Lookup)
      </text>
      <text x="32" y="50" fontSize="9.1" fill="var(--text-muted)">
        Pre-walk multi-char BPE tokens through char DFA once before generation
      </text>

      <rect x="34" y="72" width="84" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="76" y="95" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        State q₀
      </text>
      <line x1="118" y1="91" x2="162" y2="91" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#fsmArr)" />
      <text x="140" y="83" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;id&quot;:
      </text>

      <rect x="164" y="72" width="84" height="38" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="206" y="95" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        State q₃
      </text>
      <line x1="248" y1="91" x2="292" y2="91" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#fsmArr)" />
      <text x="270" y="83" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [0-9]+
      </text>

      <rect x="294" y="72" width="84" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="336" y="95" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        q_acc
      </text>

      <rect x="34" y="130" width="344" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="150" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Token &ldquo;{`{"id": `}&rdquo; (7 chars) jumps q₀ → q₃ in ONE step!
      </text>
      <text x="206" y="169" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Runtime overhead per token: single bitmask lookup M[q] → &lt;50 μs
      </text>

      {/* Right: xgrammar CFG Split */}
      <rect x="416" y="12" width="390" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="434" y="34" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. xgrammar: Context-Free Grammar (Pushdown + Split)
      </text>
      <text x="434" y="50" fontSize="9.1" fill="var(--text-muted)">
        Handles recursive nesting (arbitrary JSON/SQL/Python) at ~40 μs/token
      </text>

      <rect x="434" y="68" width="174" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="521" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Context-Independent (~99% V)
      </text>
      <text x="521" y="106" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Precomputed static bitmask per
      </text>
      <text x="521" y="119" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        PDA state (cached once!)
      </text>

      <rect x="620" y="68" width="168" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="704" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        Stack-Dependent (&lt;1% V)
      </text>
      <text x="704" y="106" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Tokens crossing brace/quote
      </text>
      <text x="704" y="119" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        boundaries checked live
      </text>

      <rect x="434" y="138" width="354" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="611" y="159" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Overlapped on CPU while GPU runs next-token GEMM!
      </text>
      <text x="611" y="176" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Supports jump-forward coalescing on deterministic schema keys
      </text>
    </svg>
  );
}

export const constrainedCfgFsmDecodingTopic: Topic = {
  id: 'constrained-cfg-fsm-decoding',
  number: '7.3',
  title: 'CFG & Regex FSM Constrained Decoding (Outlines & xgrammar)',
  summary:
    'Guaranteeing 100% valid JSON, Regex, and CFG outputs via logit bitmasking, multi-char subword DFA compilation, xgrammar stack-mask splitting, and reasoning calibration traps.',
  status: 'ready',
  sections: [
    {
      id: 'regex-fsm-logit-masking',
      number: '7.3.1',
      title: 'Regex & Finite-State Machine (FSM) Constrained Decoding',
      depth: 'internals',
      summary:
        'Why prompt engineering alone cannot guarantee valid JSON, how Outlines compiles regexes into token-level DFAs, and how subword tokens cross state boundaries.',
      terms: [
        'Constrained Decoding',
        'Logit Masking',
        'Finite-State Machine (FSM)',
        'Outlines',
        'Token Coalescing',
      ],
      slides: [
        {
          id: 'fsm-masking-architecture',
          title: 'Zero-Syntax-Error Generation via Vocabulary Logit Masking',
          subtitle: 'Force invalid tokens to −∞ before softmax so sampling can never violate grammar.',
          tag: 'Architecture',
          takeaway:
            'Constrained decoding intersects the model’s next-token logits with a grammar-derived bitmask M[q] ∈ {0, −∞}^|V|, guaranteeing 100% syntactic validity.',
          visual: <OutlinesVsXgrammarSvg />,
          notes: (
            <>
              <p>
                Prompting an LLM with <em>&ldquo;Respond ONLY in valid JSON matching this schema&rdquo;</em> fails on
                0.5%–5% of edge cases (trailing commas, markdown fences <code>```json</code>, unescaped quotes). In
                automated tool-calling and agent pipelines, a single invalid JSON crashes downstream parsers.
              </p>
              <p>
                <strong>Logit Masking</strong> solves this mathematically: before sampling at step <MathFormula tex="t" />,
                maintain a grammar parser state <MathFormula tex="q_t" />, look up the boolean mask of vocabulary tokens{' '}
                <MathFormula tex="v \in V" /> that form valid continuations from <MathFormula tex="q_t" />, and add{' '}
                <MathFormula tex="-\infty" /> to every disallowed logit:
              </p>
              <MathFormula
                tex="\tilde{z}_v = \begin{cases} z_v & \text{if } v \text{ is valid from } q_t \\ -\infty & \text{otherwise} \end{cases}"
                display
              />
              <p>
                Why was naive masking slow in early libraries? Because checking 128,000 subword strings with a regex
                engine at every decode step took 20–50 ms on CPU—slower than the GPU forward pass itself!{' '}
                <strong>Outlines</strong> (Willard &amp; Louf, 2023) eliminated that bottleneck by noticing a key
                invariant: for any regular expression (or non-recursive JSON schema), you can compile the character DFA{' '}
                <em>once</em> and precompute a static map <MathFormula tex="(q, v) \mapsto q'" /> across all{' '}
                <MathFormula tex="|V|" /> subword strings—reducing per-token masking to an <MathFormula tex="O(1)" />{' '}
                bitmask lookup!
              </p>
            </>
          ),
        },
        {
          id: 'fsm-masking-code',
          title: 'Implementing Subword-Aware FSM Masking & Coalescing',
          subtitle: 'Handling multi-character BPE tokens and skipping forced deterministic spans.',
          tag: 'Code & Internals',
          visual: (
            <CodeWalkthrough
              title="Subword DFA Index Construction & Step Masking (Outlines Pattern)"
              filename="fsm_constrained_decode.py"
              language="python"
              code={`def build_token_dfa_index(char_dfa, vocab: list[str]):
    # Precompute once per schema (can be cached across requests!)
    valid_masks = {}   # state -> set of allowed token_ids
    next_state  = {}   # (state, token_id) -> target_state

    for q in char_dfa.states:
        allowed = set()
        for tok_id, tok_str in enumerate(vocab):
            cur = q
            ok = True
            for ch in tok_str:          # Walk multi-char BPE token char-by-char
                cur = char_dfa.step(cur, ch)
                if cur is None:
                    ok = False
                    break
            if ok:
                allowed.add(tok_id)
                next_state[(q, tok_id)] = cur
        valid_masks[q] = allowed
    return valid_masks, next_state`}
              steps={[
                {
                  title: 'Precompute per-state token transitions',
                  lines: [1, 2, 3, 4],
                  tag: 'Offline / Cached',
                  explanation:
                    'Schema compilation runs once and can be cached by JSON schema hash across thousands of API calls.',
                },
                {
                  title: 'Trace multi-character BPE tokens across DFA edges',
                  lines: [9, 10, 11, 12, 13, 14, 15],
                  tag: 'Subword Bridge',
                  explanation:
                    'Because BPE tokens like `": "` span multiple characters, walking char_dfa.step character-by-character verifies the full token path and captures its exact final DFA state.',
                },
                {
                  title: 'Store O(1) bitmask and fast-forward coalescing',
                  lines: [16, 17, 18, 19],
                  tag: 'Runtime O(1)',
                  explanation:
                    'During decoding, applying valid_masks[q] takes microseconds. Better yet, if |valid_masks[q]| == 1 (e.g. mandatory JSON key `", \\"score\\": "`), the engine appends those tokens directly with zero GPU pass!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice <strong>Token Coalescing (Jump-Forward Decoding)</strong> in step 3: in a rigid JSON schema like{' '}
                <code>{`{"user_id": ..., "status": ...}`}</code>, boilerplate keys and punctuation are 100%
                deterministic. Injecting them straight into the KV prefill without running single-token decode steps can
                make constrained JSON generation <em>faster</em> than unconstrained text!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cfg-xgrammar-and-calibration',
      number: '7.3.2',
      title: 'CFG Pushdown Automata, xgrammar & Calibration Traps',
      depth: 'sota',
      summary:
        'Scaling from Regex DFAs to full Context-Free Grammars with xgrammar, CPU-GPU mask overlap, and avoiding Chain-of-Thought distortion.',
      terms: [
        'Context-Free Grammar (CFG)',
        'Pushdown Automaton',
        'xgrammar',
        'Bitmask Overlap',
        'Schema Distortion',
      ],
      slides: [
        {
          id: 'xgrammar-speed-chart',
          title: 'Why Full CFGs Need xgrammar — And How It Hits Sub-50 μs',
          subtitle: 'Splitting 128k tokens into static context-independent masks + tiny runtime stack checks.',
          tag: 'SOTA Engine',
          visual: (
            <MetricChart
              title="Per-Token CPU Grammar Mask Overhead on 128k Vocabulary (Lower = Better)"
              defaultScale="log"
              items={[
                {
                  label: 'Naive Regex Scan (per step)',
                  sublabel: 'Matches regex against 128k strings every token',
                  value: 35000,
                  displayValue: '~35,000 μs (35 ms)',
                  tone: 'danger',
                },
                {
                  label: 'Dynamic Earley CFG Parser',
                  sublabel: 'Evaluates full pushdown stack on all 128k tokens',
                  value: 4500,
                  displayValue: '~4,500 μs (4.5 ms)',
                  tone: 'warn',
                },
                {
                  label: 'Outlines (Regex / Flat JSON)',
                  sublabel: 'Precompiled DFA bitmask lookup (regex-only)',
                  value: 55,
                  displayValue: '~55 μs',
                  tone: 'accent',
                },
                {
                  label: 'xgrammar (Full CFG + Pushdown)',
                  sublabel: '99% static bitmask + <1% stack check + GPU overlap',
                  value: 40,
                  displayValue: '~40 μs (<0.2% step)',
                  tone: 'ok',
                },
              ]}
              footnote="Illustrative order-of-magnitude latency comparison (Dong et al., xgrammar 2024 vs. naive CPU grammar checkers)."
            />
          ),
          notes: (
            <>
              <p>
                A regular expression DFA cannot express arbitrarily nested parentheses, recursive JSON objects, or valid
                Python/SQL syntax—for those you need a <strong>Context-Free Grammar (CFG)</strong> backed by a{' '}
                <strong>Pushdown Automaton (PDA)</strong> stack.
              </p>
              <p>
                <strong>xgrammar</strong> (Dong et al., 2024) solved full CFG latency by observing that at any PDA state,
                over 99% of vocabulary tokens never touch stack-closing delimiters (like <code>{`}`}</code> or{' '}
                <code>)</code>) and can be classified purely from local state! Only the tiny &lt;1%{' '}
                <em>context-dependent</em> subset needs live stack inspection, which runs on CPU asynchronously while
                the GPU computes the previous layer&rsquo;s matrix multiplies—achieving near-zero serving overhead.
              </p>
            </>
          ),
        },
        {
          id: 'schema-distortion-pitfall',
          title: 'Production Trap: Constrained Decoding Can Hurt Reasoning Accuracy',
          subtitle: 'Why forcing a strict schema on token 1 degrades math & classification ("Let Me Speak Freely").',
          tag: 'Production Pitfall',
          fragments: 2,
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Bad: Immediate Answer-First Schema
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '0 0 0.45rem' }}>
                    Schema: <code>{`{"label": "yes"|"no", "reason": "..."}`}</code>
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                    Forcing the model to commit to <code>&ldquo;yes&rdquo;</code> or <code>&ldquo;no&rdquo;</code> on
                    token 3 strips away Chain-of-Thought scratchpad compute—and forces unnatural BPE splits that skew
                    probability mass (Tam et al., 2024).
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Best Practice: Reason Free, Constrain Late
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '0 0 0.45rem' }}>
                    Schema: <code>{`{"reasoning": "...", "label": "yes"|"no"}`}</code> (or unconstrained CoT → FSM JSON)
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                    Put unconstrained reasoning fields <em>first</em> (or emit free CoT inside <code>&lt;think&gt;</code>{' '}
                    tags) and apply strict FSM/CFG masking only to the final structured extraction block!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="Subword Boundary Probability Distortion">
                Be aware of a subtle tokenizer quirk under strict constraints: if a prompt expects{' '}
                <code>&ldquo;apple&rdquo;</code> vs. <code>&ldquo;apricot&rdquo;</code>, and your FSM only masks at
                character boundaries without accounting for whitespace/quote prefixes (e.g. <code>&quot;apple</code> vs.{' '}
                <code>&quot;</code> + <code>apple</code>), different BPE paths compete unevenly. Always use tokenizer-native
                engines (<code>Outlines</code> / <code>xgrammar</code> / <code>llguidance</code>) and place{' '}
                <code>reasoning</code> fields before decision enums!
              </Callout>
            </>
          ),
        },
        {
          id: 'sampling-fsm-interactive-lab',
          title: 'Interactive Lab: Sampling Filters, Watermarking & Regex/JSON FSM Masking',
          subtitle: 'Experiment live with Temperature, Top-k, Top-p, Min-p, Green/Red Watermark bias, and step-by-step DFA masking.',
          tag: 'Interactive Lab',
          visual: <SamplingConstrainedFsmLab />,
          notes: (
            <>
              <p>
                Run these three experiments across the two tabs in the lab above:
              </p>
              <ol>
                <li>
                  In <strong>Sampling &amp; Watermark</strong>, pick the <strong>Flat</strong> story distribution, raise
                  Temperature to <code>τ = 1.6</code>, and watch <strong>Top-p = 0.9</strong> still let low-prob tail
                  words survive—then adjust <strong>Min-p = 0.15</strong> to slice off absurd outliers dynamically.
                </li>
                <li>
                  Switch to the <strong>Peaked</strong> factual distribution (<code>&ldquo;Paris&rdquo;</code>) and drag{' '}
                  <strong>Watermark Green Bias δ</strong> from <code>0</code> to <code>2.0</code>: observe how{' '}
                  <code>&ldquo;Paris&rdquo;</code> (Red) stays dominant, showing why watermarking preserves factual
                  precision!
                </li>
                <li>
                  Switch to the <strong>JSON / Regex FSM Mask</strong> tab and step through all 5 DFA transitions to see
                  multi-character token advancement and deterministic key coalescing.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'constrained-decoding-check',
          title: 'Quick Check: Production Constrained Generation',
          subtitle: 'Troubleshooting latency and reasoning quality in structured output APIs.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You run a structured extraction service using xgrammar CFG decoding. JSON parse errors dropped to 0%, latency is fast, yet classification accuracy dropped 8% after switching from free-text CoT to `{'answer': 'A'|'B'|'C', 'explanation': '...'}`. What is the most effective fix?"
              options={[
                {
                  id: 'a',
                  label: 'Disable logit masking and add Beam Search B = 10 over unconstrained text',
                  detail: 'Reintroduces 1–5% JSON syntax failures and neural repetition risk.',
                },
                {
                  id: 'b',
                  label: 'Switch from xgrammar to naive per-step regex scanning so the model slows down and thinks longer',
                  detail: 'CPU regex scanning delays sampling on the host; it gives the GPU zero extra compute.',
                },
                {
                  id: 'c',
                  label: 'Reorder the JSON schema so `explanation` (or an unconstrained `<think>` block) comes BEFORE `answer`, allowing reasoning tokens before the constrained enum',
                  detail: 'Restores test-time Chain-of-Thought compute before locking the discrete choice.',
                },
                {
                  id: 'd',
                  label: 'Set Temperature τ = 2.0 on the `answer` enum token so all choices stay plausible',
                  detail: 'High temperature on a single decision token adds random label noise.',
                },
              ]}
              correctId="c"
              explanation="Putting `answer` first forces the model to decide on the first value token before generating any reasoning tokens. Putting `explanation` first—or letting the model think unconstrained before triggering the structured output block—preserves CoT accuracy while keeping 100% schema validity."
            />
          ),
          notes: (
            <p>
              Structured generation gives you 100% syntactic reliability at negligible CPU/GPU cost when paired with{' '}
              <code>Outlines</code> or <code>xgrammar</code>—just never force the final decision before the model has
              room to reason!
            </p>
          ),
        },
      ],
    },
  ],
};
