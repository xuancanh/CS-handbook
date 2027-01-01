import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { RopeYarnContextRotLab } from './labs/RopeYarnContextRotLab';

function AttentionSinkStreamingSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="StreamingLLM pins the first 4 attention sink tokens plus a rolling KV window so softmax mass has a stable anchor"
    >
      {/* Left: Naive Sliding Window Collapse */}
      <rect x="14" y="12" width="382" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Naive Sliding-Window Eviction (Perplexity Explodes!)
      </text>
      <text x="32" y="50" fontSize="9.2" fill="var(--text-muted)">
        Once token 0 (&lt;bos&gt;) is evicted at step L+1, softmax loses its dump target
      </text>

      {[
        { x: 32, lbl: 't=0..3', dropped: true },
        { x: 112, lbl: 't=100', dropped: false },
        { x: 192, lbl: 't=101', dropped: false },
        { x: 272, lbl: 't=102', dropped: false },
      ].map((b) => (
        <g key={b.lbl}>
          <rect
            x={b.x}
            y="72"
            width="68"
            height="42"
            rx="6"
            fill={b.dropped ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={b.dropped ? 'var(--danger)' : 'var(--border-strong)'}
            strokeDasharray={b.dropped ? '4 2' : undefined}
          />
          <text
            x={b.x + 34}
            y="92"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={b.dropped ? 'var(--danger)' : 'var(--text)'}
          >
            {b.lbl}
          </text>
          <text x={b.x + 34} y="106" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            {b.dropped ? 'EVICTED!' : 'in window'}
          </text>
        </g>
      ))}

      <rect x="32" y="132" width="346" height="60" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="205" y="153" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        ∑ α_j = 1 forces unwanted mass onto random window tokens!
      </text>
      <text x="205" y="172" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        PPL jumps from 5.4 → &gt;1,000 immediately after token 0 leaves cache
      </text>

      {/* Right: StreamingLLM Sink + Rolling Window */}
      <rect x="416" y="12" width="390" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="434" y="34" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. StreamingLLM: Pin 4 Sink Tokens + Rolling KV Window
      </text>
      <text x="434" y="50" fontSize="9.2" fill="var(--text-muted)">
        Keep tokens 0..3 pinned forever + evict only oldest middle tokens (4..N−W)
      </text>

      <rect x="434" y="72" width="84" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="476" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sink 0..3
      </text>
      <text x="476" y="105" textAnchor="middle" fontSize="8.1" fill="var(--ok)">
        PINNED
      </text>

      <rect x="526" y="72" width="66" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="559" y="91" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        evicted
      </text>
      <text x="559" y="105" textAnchor="middle" fontSize="8" fill="var(--text-faint)">
        middle
      </text>

      <rect x="600" y="72" width="188" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="694" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Rolling Recent Window (W)
      </text>
      <text x="694" y="105" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Re-indexed with contiguous RoPE!
      </text>

      <rect x="434" y="132" width="354" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="611" y="153" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Stable PPL across 4,000,000+ streamed tokens!
      </text>
      <text x="611" y="172" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Critical detail: assign cache positions [0..3, 4..W+3] BEFORE RoPE
      </text>
    </svg>
  );
}

function LostInTheMiddleSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="U-shaped Lost-in-the-Middle accuracy curve and single-needle NIAH versus multi-hop RULER degradation"
    >
      <rect x="14" y="12" width="792" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Context Rot: U-Shaped Lost-in-the-Middle &amp; NIAH vs. RULER Multi-Hop Gap
      </text>

      {/* Axes */}
      <line x1="80" y1="54" x2="80" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="80" y1="168" x2="500" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="42" y="64" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">100%</text>
      <text x="48" y="116" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">50%</text>
      <text x="54" y="168" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0%</text>

      <text x="105" y="184" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">0% (Primacy)</text>
      <text x="290" y="184" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">50% (Dead Middle)</text>
      <text x="465" y="184" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">100% (Recency)</text>

      {/* Single-needle NIAH shallow dip */}
      <path d="M 92 62 Q 290 95 488 60" fill="none" stroke="var(--accent)" strokeWidth="2.8" />
      <text x="415" y="76" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        NIAH (1 needle)
      </text>

      {/* Multi-hop RULER / Lost-in-the-middle deep U-curve */}
      <path d="M 92 72 Q 290 162 488 68" fill="none" stroke="var(--danger)" strokeWidth="3" />
      <text x="290" y="142" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        RULER Multi-Hop / BABILong U-Dip!
      </text>

      {/* Right side diagnosis box */}
      <rect x="524" y="54" width="266" height="134" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="538" y="76" fontSize="10" fontWeight="700" fill="var(--text)">
        Why Middle Context &ldquo;Rots&rdquo;
      </text>
      <text x="538" y="96" fontSize="8.6" fill="var(--text-secondary)">
        1. Primacy (0%): Attention Sinks keep early
      </text>
      <text x="550" y="110" fontSize="8.6" fill="var(--text-secondary)">
        tokens sharp in every layer.
      </text>
      <text x="538" y="129" fontSize="8.6" fill="var(--text-secondary)">
        2. Recency (100%): Small RoPE Δ and recent
      </text>
      <text x="550" y="143" fontSize="8.6" fill="var(--text-secondary)">
        tokens dominate causal attention.
      </text>
      <text x="538" y="162" fontSize="8.6" fill="var(--danger)">
        3. Middle (50%): Drowned by distractor noise
      </text>
      <text x="550" y="176" fontSize="8.6" fill="var(--danger)">
        &amp; softmax dilution as length scales!
      </text>
    </svg>
  );
}

export const attentionSinksContextRotEvalsTopic: Topic = {
  id: 'attention-sinks-context-rot-evals',
  number: '6.3',
  title: 'Attention Sinks, NIAH vs. RULER & Lost-in-the-Middle',
  summary:
    'Understanding StreamingLLM attention sinks, why single-needle NIAH hides multi-hop context rot in RULER and BABILong, and mitigating U-shaped middle degradation.',
  status: 'ready',
  sections: [
    {
      id: 'attention-sinks-streamingllm',
      number: '6.3.1',
      title: 'Attention Sinks & Infinite-Stream KV Caching (StreamingLLM)',
      depth: 'internals',
      summary:
        'Why autoregressive Transformers dump massive idle softmax weight onto token 0, why naive sliding-window caches crash, and how pinning 4 sink tokens enables unbounded streaming.',
      terms: [
        'Attention Sink',
        'StreamingLLM',
        'Softmax Conservation',
        'KV Eviction',
        'Position Re-indexing',
      ],
      slides: [
        {
          id: 'attention-sink-mechanism',
          title: 'Why Token 0 Absorbs Massive Attention Even When Semantically Empty',
          subtitle: 'Softmax weights must sum to 1.0—so heads need a neutral "garbage can" key.',
          tag: 'Mechanism',
          takeaway:
            'Because softmax forces attention weights to sum to 1 even when a head has nothing relevant to attend to, models repurpose the always-visible initial tokens (0..3) as Attention Sinks.',
          visual: <AttentionSinkStreamingSvg />,
          notes: (
            <>
              <p>
                Xiao et al. (2023, <em>StreamingLLM</em>) uncovered a striking quirk inside virtually every causal LLM:
                across middle and upper layers, heads routinely assign <strong>40%–90%</strong> of their attention weight
                to the very first token (<code>&lt;bos&gt;</code> or a punctuation mark)—even when that token carries zero
                topic relevance!
              </p>
              <p>
                Why? Because standard softmax{' '}
                <MathFormula tex="\sum_{j=0}^{i} \alpha_{i,j} = 1" /> has no &ldquo;attend to nothing&rdquo; option.
                Whenever a head does not want to modify the residual stream, it must still place 100% of its probability
                somewhere. Token 0 is guaranteed to be visible to <em>every</em> future token under causal masking, so
                pretraining naturally elects tokens <code>0..3</code> as low-norm <strong>Attention Sinks</strong>.
              </p>
              <Callout kind="invariant" title="Crucial RoPE Re-Indexing Rule in StreamingLLM">
                In Panel B, notice you must store <strong>un-rotated keys</strong> in the rolling KV cache (or re-apply
                RoPE dynamically) so the retained tokens always hold contiguous cache positions{' '}
                <code>[0, 1, 2, 3, 4, ..., W+3]</code>. If you store pre-rotated keys with ever-growing positions{' '}
                <code>[0..3, 50000..54092]</code>, the model crashes once the gap exceeds <MathFormula tex="L_{\text{train}}" />!
              </Callout>
            </>
          ),
        },
        {
          id: 'sink-trace',
          title: 'Step-by-Step Trace: Eviction Crash vs. Sink Pinning',
          subtitle: 'Following KV cache occupancy and perplexity past L_train = 4,096.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="KV Cache State Across 4,098 Tokens (Window W = 4096)"
              columns={['Cache Property', 'State', 'Impact']}
              steps={[
                {
                  label: 't = 4096 (Full Cache)',
                  summary: 'Cache holds tokens 0..4095. Token 0 acts as sink absorbing 65% idle softmax mass.',
                  status: 'ok',
                  state: {
                    'Cached Indices': '[0, 1, 2, 3, ..., 4095]',
                    'Sink Absorber': 'Token 0 (<bos>) — intact',
                    'Perplexity (PPL)': '5.42 (normal)',
                  },
                },
                {
                  label: 't = 4097 (Naive Sliding Window)',
                  summary: 'Naive FIFO evicts token 0 to make room for 4096. No sink remains in cache!',
                  status: 'fault',
                  state: {
                    'Cached Indices': '[1, 2, 3, ..., 4096]',
                    'Sink Absorber': 'MISSING (evicted!)',
                    'Perplexity (PPL)': '1,840.0 (collapsed!)',
                  },
                },
                {
                  label: 't = 4097 (StreamingLLM Sink)',
                  summary: 'Pin [0..3], evict index 4 instead, and shift cache positions contiguously.',
                  status: 'ok',
                  state: {
                    'Cached Indices': '[0..3] + [5..4096] (RoPE slots 0..4095)',
                    'Sink Absorber': 'Tokens 0..3 pinned permanently',
                    'Perplexity (PPL)': '5.45 (stable indefinitely)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Note what StreamingLLM does and does <em>not</em> give you: pinning 4 sink tokens keeps generation fluent
              and coherent across millions of streamed chat turns (zero memory growth), <em>without</em> retaining exact
              factual details from evicted middle tokens. Modern architectures like <strong>Soft-Capping / Explicit
              Sink-Gate (GPT-OSS / Attention-with-Register)</strong> also train dedicated learnable sink tokens or
              <code>softmax1</code> (<MathFormula tex="1 + \sum e^{s_j}" /> in denominator) so models no longer need to
              hijack token 0!
            </p>
          ),
        },
      ],
    },
    {
      id: 'niah-ruler-lost-in-the-middle',
      number: '6.3.2',
      title: 'NIAH vs. RULER / BABILong & Lost-in-the-Middle Context Rot',
      depth: 'sota',
      summary:
        'Why 99% Needle-in-a-Haystack scores hide severe multi-hop context rot, diagnosing U-shaped Lost-in-the-Middle degradation, and interactive lab exploration.',
      terms: [
        'Needle-in-a-Haystack',
        'RULER',
        'BABILong',
        'Lost in the Middle',
        'Effective Context Length',
      ],
      slides: [
        {
          id: 'lost-in-middle-diagram',
          title: 'Why Single-Needle NIAH Lies — And What RULER / BABILong Expose',
          subtitle: 'Effective context length is often half of the advertised context window.',
          tag: 'Evaluation & Rot',
          takeaway:
            'Single-needle retrieval (NIAH) only tests 1-hop surface matching; multi-hop tracking benchmarks (RULER, BABILong) reveal steep U-shaped Context Rot in the middle.',
          visual: <LostInTheMiddleSvg />,
          notes: (
            <>
              <p>
                Marketing specs routinely boast <em>&ldquo;100% accuracy on Needle-in-a-Haystack (NIAH) at 128k–1M
                tokens.&rdquo;</em> Why can an LLM pass NIAH at 99% yet still fail your production RAG or multi-file
                codebase prompt?
              </p>
              <ul>
                <li>
                  <strong>NIAH is too easy:</strong> Inserting one alien sentence (<em>&ldquo;The secret passkey is
                  48291&rdquo;</em>) into unrelated Paul Graham essays tests only single-hop lexical/embedding retrieval
                  with zero competing distractors.
                </li>
                <li>
                  <strong>RULER (Hsieh et al., 2024) &amp; BABILong:</strong> Test <em>multi-hop variable tracing</em>{' '}
                  (<code>X=5; Y=X; Z=Y...</code>), multi-needle aggregation (<em>&ldquo;find all 5 cities&rdquo;</em>),
                  and frequent-word tracking amidst dense distractors. Across open and proprietary models, RULER showed
                  that a model advertised at <strong>128k</strong> often maintains ≥85% reasoning quality only up to{' '}
                  <strong>32k–64k effective context length</strong>!
                </li>
                <li>
                  <strong>Lost in the Middle (Liu et al., 2023):</strong> Accuracy forms a U-shape—highest when gold
                  evidence sits at the very start (<strong>primacy</strong>, aided by sink stabilization) or very end
                  (<strong>recency</strong>, aided by small RoPE phase difference), and lowest around 40%–60% depth.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'effective-context-chart',
          title: 'Advertised Context Window vs. Measured Effective Context (RULER)',
          subtitle: 'Why context rot degrades multi-hop aggregation long before single-needle copy fails.',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Representative Accuracy at 64k Context: NIAH Copy vs. RULER Multi-Hop Aggregation (%)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                {
                  label: 'Single-Needle NIAH (1 key)',
                  sublabel: 'Surface string retrieval in unrelated essays',
                  value: 98,
                  displayValue: '98%',
                  tone: 'ok',
                },
                {
                  label: 'Multi-Query NIAH (4 keys)',
                  sublabel: 'Retrieve 4 distinct facts without cross-linking',
                  value: 86,
                  displayValue: '86%',
                  tone: 'teal',
                },
                {
                  label: 'RULER Variable Tracking (2-hop)',
                  sublabel: 'Follow pointer chain A → B → C across 64k',
                  value: 68,
                  displayValue: '68%',
                  tone: 'accent',
                },
                {
                  label: 'RULER Aggregation / Freq Words',
                  sublabel: 'Global counting & synthesis across full prompt',
                  value: 52,
                  displayValue: '52%',
                  tone: 'warn',
                },
                {
                  label: 'BABILong QA3 (3-hop + noise)',
                  sublabel: 'Multi-fact causal deduction buried in distractor text',
                  value: 39,
                  displayValue: '39%',
                  tone: 'danger',
                },
              ]}
              footnote="Illustrative task difficulty ladder modeled after Hsieh et al. (RULER, 2024) and Kuratov et al. (BABILong, 2024)."
            />
          ),
          notes: (
            <>
              <Callout kind="production" title="Mitigating Lost-in-the-Middle in Production Prompts">
                1) <strong>Place high-priority retrieved chunks at the edges</strong> (most relevant doc #1 at the very
                top or right before the user question at the bottom, weakest chunks in the middle). 2){' '}
                <strong>Prune distractors aggressively</strong> (rerank top-20 → top-5 before stuffing 80k tokens;
                irrelevant filler degrades attention SNR). 3) <strong>Use Chain-of-Thought extraction</strong> (ask the
                model to quote relevant spans before synthesizing) to reset recency distances.
              </Callout>
            </>
          ),
        },
        {
          id: 'rope-yarn-context-rot-lab',
          title: 'Interactive Lab: RoPE Clocks, YaRN Bands & Context Rot',
          subtitle: 'Experiment with Unscaled vs. PI vs. NTK vs. YaRN rotations, StreamingLLM sinks, and NIAH vs. RULER U-curves.',
          tag: 'Interactive Lab',
          visual: <RopeYarnContextRotLab />,
          notes: (
            <>
              <p>
                Explore three concrete behaviors in the lab above:
              </p>
              <ol>
                <li>
                  Set target to <strong>16k (4×)</strong> and drag offset <code>Δ</code> past <code>4,096</code> under{' '}
                  <strong>Unscaled RoPE</strong>: watch the low-frequency clock <code>k=58</code> swing into OOD
                  angles and watch mid-context retrieval drop sharply.
                </li>
                <li>
                  Switch to <strong>Linear PI (÷s)</strong> and look at the High-Freq clock <code>k=0</code>: its angle
                  collapses by 4×, hurting fine-grained token separation. Then switch to <strong>YaRN</strong> to see{' '}
                  <code>k=0</code> restored while <code>k=58</code> remains safely scaled.
                </li>
                <li>
                  Toggle <strong>StreamingLLM Sink Tokens</strong> OFF to see softmax anchor failure, and compare the
                  blue <strong>NIAH</strong> bars against the teal/red <strong>RULER Multi-Hop</strong> U-dip at 50%
                  document depth.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'long-context-check',
          title: 'Quick Check: Attention Sinks & Context Rot',
          subtitle: 'Apply StreamingLLM and RULER diagnostics to a production incident.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A team deploys a 128k-context model for a multi-document QA agent. The model scores 99% on single-needle NIAH at 128k, yet misses answers whenever two relevant facts appear around token 60,000 among 40 distracting PDFs. Which diagnosis and fix is best?"
              options={[
                {
                  id: 'a',
                  label: 'The model lacks a positional encoding and is permutation-equivariant',
                  detail: 'If it had no positional encoding, NIAH and basic generation would already fail.',
                },
                {
                  id: 'b',
                  label: 'Single-needle NIAH hides multi-hop Context Rot and Lost-in-the-Middle dilution; fix by reranking/pruning distractors and placing top evidence near prompt boundaries',
                  detail: 'Addresses both softmax dilution in the middle and RULER multi-hop interference.',
                },
                {
                  id: 'c',
                  label: 'Evict the first 4 <bos>/system tokens from the KV cache to eliminate primacy bias',
                  detail: 'Evicting the first 4 tokens destroys Attention Sinks and crashes perplexity.',
                },
                {
                  id: 'd',
                  label: 'Switch from RoPE to ALiBi with steep slopes so distant tokens get larger negative penalties',
                  detail: 'Steep ALiBi penalties suppress long-range retrieval even further.',
                },
              ]}
              correctId="b"
              explanation="Single-needle NIAH tests isolated 1-hop matching, masking multi-hop reasoning loss and U-shaped Lost-in-the-Middle dilution at ~50% depth (60k/128k). Pruning distractor PDFs via reranking and placing highest-signal chunks near the start/end directly mitigates context rot."
            />
          ),
          notes: (
            <p>
              Always benchmark long-context systems on multi-hop synthesis and distractor stress tests (<code>RULER</code>{' '}
              or domain-specific multi-doc QA), never single-needle passkey lookup alone.
            </p>
          ),
        },
      ],
    },
  ],
};
