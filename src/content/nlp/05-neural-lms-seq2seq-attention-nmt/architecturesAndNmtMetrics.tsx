import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function ArchFamiliesMaskSvg() {
  const drawMatrix = (
    ox: number,
    oy: number,
    n: number,
    cell: number,
    isAllowed: (r: number, c: number) => boolean,
    color: string
  ) => {
    const cells = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const ok = isAllowed(r, c);
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={ox + c * (cell + 2)}
            y={oy + r * (cell + 2)}
            width={cell}
            height={cell}
            rx={3}
            fill={ok ? color : 'var(--bg-subtle)'}
            fillOpacity={ok ? 0.85 : 1}
            stroke={ok ? color : 'var(--border)'}
            strokeWidth="1"
          />
        );
      }
    }
    return cells;
  };

  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Attention mask topologies for Encoder-only BERT, Decoder-only GPT, and Encoder-Decoder T5 architectures"
    >
      {/* 1. Encoder-only */}
      <rect x="14" y="12" width="248" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="138" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Encoder-Only (BERT / RoBERTa)
      </text>
      <text x="138" y="50" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Full Bidirectional Mask (MLM)
      </text>
      {drawMatrix(82, 66, 5, 20, () => true, 'var(--accent)')}
      <text x="138" y="196" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Best for embeddings, NER, NLI, rerankers
      </text>

      {/* 2. Decoder-only */}
      <rect x="286" y="12" width="248" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="410" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Decoder-Only (GPT / Llama)
      </text>
      <text x="410" y="50" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Lower-Triangular Causal Mask (CLM)
      </text>
      {drawMatrix(354, 66, 5, 20, (r, c) => c <= r, 'var(--purple)')}
      <text x="410" y="196" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        100% token efficiency; KV-cache friendly
      </text>

      {/* 3. Encoder-Decoder */}
      <rect x="558" y="12" width="248" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="682" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Encoder–Decoder (T5 / NLLB)
      </text>
      <text x="682" y="50" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Prefix Bidirectional + Causal Cross-Attn
      </text>
      {/* Top 3 rows encoder full, bottom 2 rows causal */}
      {drawMatrix(
        626,
        66,
        5,
        20,
        (r, c) => (r < 3 && c < 3) || (r >= 3 && c <= r),
        'var(--teal)'
      )}
      <text x="682" y="196" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Strong inductive bias for NMT &amp; summarization
      </text>
    </svg>
  );
}

function BleuVsCometPitfallSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="How BLEU fails on synonyms and word scrambling while chrF handles morphology and COMET scores semantic adequacy"
    >
      {/* Reference */}
      <rect x="14" y="12" width="792" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="30" y="31" fontSize="9.6" fontWeight="700" fill="var(--text-muted)">
        SOURCE (DE): &ldquo;Der kleine Hund schläft tief.&rdquo;
      </text>
      <text x="30" y="47" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        REFERENCE (EN): &ldquo;The little dog sleeps deeply .&rdquo;
      </text>

      {/* Case 1: Good Paraphrase penalized by BLEU */}
      <rect x="14" y="68" width="386" height="134" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="30" y="90" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Candidate A: Semantically Accurate Paraphrase
      </text>
      <text x="30" y="109" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        &ldquo;A small puppy is sleeping soundly .&rdquo;
      </text>
      <rect x="30" y="124" width="166" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="113" y="145" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        BLEU-4 ≈ 0.0
      </text>
      <text x="113" y="164" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Zero 4-gram overlap!
      </text>
      <text x="113" y="178" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Blind to synonyms
      </text>

      <rect x="210" y="124" width="174" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="297" y="145" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        COMET ≈ 0.89 (High)
      </text>
      <text x="297" y="164" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Cross-lingual XLM-R
      </text>
      <text x="297" y="178" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Matches source + ref meaning
      </text>

      {/* Case 2: Word salad / partial gibberish */}
      <rect x="420" y="68" width="386" height="134" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="436" y="90" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Candidate B: Swapped Subject/Object or Scrambled
      </text>
      <text x="436" y="109" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        &ldquo;deeply . sleeps dog The little&rdquo;
      </text>
      <rect x="436" y="124" width="166" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="519" y="145" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        BLEU-1 = 100.0!
      </text>
      <text x="519" y="164" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Unigrams ignore syntax;
      </text>
      <text x="519" y="178" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        critical flips score high
      </text>

      <rect x="616" y="124" width="174" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="703" y="145" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        COMET ≈ 0.31 (Low)
      </text>
      <text x="703" y="164" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Penalizes broken fluency
      </text>
      <text x="703" y="178" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        and semantic distortion
      </text>
    </svg>
  );
}

export const architecturesAndNmtMetricsTopic: Topic = {
  id: 'architectures-and-nmt-metrics',
  number: '5.3',
  title: 'Encoder, Decoder-Only, T5 & NMT Metrics (BLEU, chrF, COMET)',
  summary:
    'Comparing Encoder-only, Decoder-only, and Encoder–Decoder (T5) architectures, and dissecting BLEU brevity/clipping pitfalls versus chrF and learned COMET evaluation.',
  status: 'ready',
  sections: [
    {
      id: 'encoder-decoder-tradeoffs',
      number: '5.3.1',
      title: 'Encoder vs. Decoder-Only vs. Encoder–Decoder (T5) Tradeoffs',
      depth: 'internals',
      summary:
        'How attention mask topology, training signal density, parameter efficiency, and KV-cache inference shape architectural choice.',
      terms: [
        'Encoder-Only',
        'Decoder-Only',
        'Encoder–Decoder',
        'Span Corruption',
        'T5',
      ],
      slides: [
        {
          id: 'arch-families-visual',
          title: 'Attention Mask Topology Determines Information Flow',
          subtitle: 'Bidirectional context encoding vs. causal generation vs. asymmetric prefix-to-target transduction.',
          tag: 'Architecture Matrix',
          takeaway:
            'Encoder–Decoder separates bidirectional source understanding from causal generation; Decoder-only unifies both under one causal mask for superior pretraining scaling.',
          visual: <ArchFamiliesMaskSvg />,
          notes: (
            <>
              <p>
                All three Transformer families share the exact same building blocks—multi-head attention, MLP blocks,
                and layer normalization—yet differ fundamentally in <strong>which tokens can see which</strong>:
              </p>
              <ul>
                <li>
                  <strong>Encoder-only (BERT, ModernBERT):</strong> Every token sees every other token (full{' '}
                  <MathFormula tex="N \times N" /> mask). Trained via Masked Language Modeling (predicting ~15% masked
                  tokens). Unmatched for embedding/classification/reranking, but cannot natively decode variable-length
                  sequences autoregressively.
                </li>
                <li>
                  <strong>Decoder-only (GPT, Llama, Qwen):</strong> Token <MathFormula tex="t" /> sees only{' '}
                  <MathFormula tex="\le t" /> (lower-triangular causal mask). <strong>100% of tokens</strong> contribute
                  next-token supervision gradients, and prompt KV-caches persist seamlessly across multi-turn chat.
                </li>
                <li>
                  <strong>Encoder–Decoder (T5, BART, NLLB-200):</strong> The encoder applies a bidirectional mask over
                  the source <MathFormula tex="x" />; the decoder applies a causal self-attention mask over{' '}
                  <MathFormula tex="y_{<t}" /> plus <strong>cross-attention</strong> into frozen encoder representations.
                  Pretrained via <strong>span corruption</strong> (masking contiguous spans and reconstructing only the
                  dropped sentinel spans).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 't5-vs-decoder-only-tradeoffs',
          title: 'Why Decoder-Only Won General LLMs — Yet T5/NLLB Still Shines in Seq2Seq',
          subtitle: 'Parameter allocation, inference FLOPs, and conditional transduction efficiency.',
          tag: 'Tradeoffs',
          fragments: 3,
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Why Decoder-Only Scales Better
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Every parameter participates in every token! No artificial 50/50 split between encoder and decoder
                    weights, 100% token gradient density, and trivial multi-turn KV-cache prefix reuse.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Where Encoder–Decoder Wins
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                    For conditional transduction (NMT like NLLB-200, ASR like Whisper, or doc-to-SQL), bidirectional
                    encoding of a long source + a lightweight shallow decoder cuts per-output-token decode FLOPs by 2×–4×!
                  </p>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Causal Rank Bottleneck Caveat
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                    A causal decoder processing a prompt left-to-right cannot revise early token representations using
                    later prompt tokens (prompt-token 1 never sees prompt-token 500), slightly hurting pure encoding tasks.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the inference asymmetry in production NMT and speech (like Whisper or Google Translate): suppose
                you translate a 500-token input into 60 tokens. A 12-layer Encoder + 4-layer Decoder (deep encoder,
                shallow decoder) runs the 12 layers once in parallel at prefill, and only executes 4 decoder layers per
                autoregressive token—saving massive memory bandwidth during decoding.
              </p>
              <Callout kind="production" title="Rule of Thumb for Architecture Selection">
                Choose <strong>Encoder-only</strong> for fast sub-10ms embeddings/classification;{' '}
                <strong>Encoder–Decoder</strong> for dedicated high-throughput translation, ASR, or structured
                summarization under strict parameter budgets; and <strong>Decoder-only</strong> for open-ended
                reasoning, instruction following, and multi-turn serving with prefix KV caching.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'nmt-metrics-bleu-chrf-comet',
      number: '5.3.2',
      title: 'NMT Evaluation: BLEU Pitfalls vs. chrF & Learned COMET',
      depth: 'sota',
      summary:
        'Deriving BLEU clipped n-gram precision and brevity penalty, exposing synonym and tokenization failure modes, and contrasting chrF with learned cross-lingual COMET.',
      terms: [
        'BLEU',
        'Modified Precision',
        'Brevity Penalty',
        'chrF',
        'COMET',
      ],
      slides: [
        {
          id: 'bleu-derivation',
          title: 'Inside BLEU: Clipped n-Gram Precision & Brevity Penalty',
          subtitle: 'How BLEU works mathematically—and why clipping alone does not stop short outputs.',
          tag: 'Formal Math',
          takeaway:
            'BLEU multiplies a length-guarding Brevity Penalty by the geometric mean of clipped 1..4-gram precisions; zero 4-gram matches zero out the score unless smoothed.',
          visual: (
            <Derivation
              title="Exact BLEU-4 Score Calculation (Papineni et al., 2002)"
              steps={[
                {
                  label: 'Clipped n-gram precision (defeats word-repetition gaming)',
                  tex: 'p_n = \\frac{\\sum_{g \\in \\text{ngrams}_n(\\hat{y})} \\min\\big(\\text{count}_{\\hat{y}}(g),\\; \\max_{r} \\text{count}_r(g)\\big)}{\\sum_{g \\in \\text{ngrams}_n(\\hat{y})} \\text{count}_{\\hat{y}}(g)}',
                  note: 'Without clipping, outputting "the the the the" against a reference with one "the" would score 100% unigram precision. Clipping caps matches at the reference count.',
                },
                {
                  label: 'Brevity Penalty BP (defeats ultra-short output gaming)',
                  tex: '\\text{BP} = \\begin{cases} 1 & \\text{if } c > r \\\\ \\exp(1 - r / c) & \\text{if } c \\le r \\end{cases}',
                  note: 'Precision has no recall denominator! Outputting just 1 matching word ("the") gives p_1 = 1.0. BP penalizes candidate length c < reference length r exponentially.',
                },
                {
                  label: 'Geometric mean of n = 1..4',
                  tex: '\\text{BLEU} = \\text{BP} \\cdot \\exp\\!\\left(\\sum_{n=1}^{4} \\frac{1}{4} \\log p_n\\right)',
                  note: 'Worked check: if c=8, r=10, BP = exp(1 - 10/8) = e^{-0.25} ≈ 0.779. If p_1=0.75, p_2=0.50, p_3=0.25, p_4=0.125, geom mean = 0.329, BLEU = 0.779 × 0.329 = 25.6.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                BLEU was designed as a fast corpus-level proxy in 2002 when reference comparisons ran in milliseconds.
                Every piece of the formula patches a loophole: <strong>clipping</strong> prevents repeating{' '}
                <em>&ldquo;the&rdquo;</em> forever, <strong>Brevity Penalty</strong> prevents outputting a single safe
                word, and the <strong>geometric mean</strong> forces higher-order phrase fluency (<MathFormula tex="n = 3, 4" />).
              </p>
              <p>
                Note also a subtle operational trap: BLEU depends directly on <strong>tokenization</strong>! Comparing
                two papers&rsquo; BLEU scores without identical detokenization (standardized via <code>sacreBLEU</code>)
                is invalid—splitting hyphenated words differently can shift BLEU by 2–4 points with zero translation
                improvement.
              </p>
            </>
          ),
        },
        {
          id: 'bleu-chrf-comet-comparison',
          title: 'Why BLEU Breaks: Synonyms, Morphology & Learned COMET',
          subtitle: 'Surface string matching fails on valid paraphrases and rich morphology.',
          tag: 'Failure Modes & SOTA',
          visual: <BleuVsCometPitfallSvg />,
          notes: (
            <>
              <p>
                Look at Candidate A vs. Candidate B. Both are real failure modes of surface <MathFormula tex="n" />-gram
                overlap:
              </p>
              <ul>
                <li>
                  <strong>Synonym blindness:</strong> <em>&ldquo;A small puppy is sleeping soundly.&rdquo;</em> conveys
                  the exact meaning of <em>&ldquo;The little dog sleeps deeply.&rdquo;</em>, yet shares zero 2-grams,
                  3-grams, or 4-grams—yielding near-zero sentence BLEU.
                </li>
                <li>
                  <strong>Morphological fragility:</strong> In Turkish, Finnish, or German, a single suffix mismatch
                  (<code>Hunde</code> vs. <code>Hundes</code>) zeroes out the entire word token under BLEU.{' '}
                  <strong>chrF / chrF++</strong> solves this by computing character <MathFormula tex="n" />-gram{' '}
                  <MathFormula tex="F_\beta" /> scores (plus word bigrams in <code>chrF++</code>), granting partial
                  credit for shared stems and eliminating tokenizer dependence!
                </li>
                <li>
                  <strong>Learned Neural Metrics (COMET, MetricX):</strong> Built on multilingual encoders (e.g.
                  XLM-RoBERTa), <strong>COMET</strong> embeds the <em>source</em> <MathFormula tex="x" />, candidate{' '}
                  <MathFormula tex="\hat{y}" />, and reference <MathFormula tex="y^*" /> simultaneously (or even
                  reference-free QE: <MathFormula tex="(x, \hat{y})" /> alone!) and regresses against human DA/MQM
                  quality judgments.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'nmt-metrics-correlation-chart',
          title: 'Human Correlation & Production Evaluation Standard',
          subtitle: 'Comparing surface n-gram overlap against character F-score and neural metrics (WMT findings).',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Typical Segment-Level Kendall τ / Pearson Correlation with Human MQM Judgments (Higher = Better)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                {
                  label: 'BLEU (word 1..4-gram)',
                  sublabel: 'Fast, tokenizer-sensitive, blind to paraphrases',
                  value: 28,
                  displayValue: 'r ≈ 0.28',
                  tone: 'danger',
                },
                {
                  label: 'chrF++ (char + word 2-gram)',
                  sublabel: 'Tokenizer-free, morphology-aware string F-score',
                  value: 44,
                  displayValue: 'r ≈ 0.44',
                  tone: 'warn',
                },
                {
                  label: 'BERTScore (monolingual embed)',
                  sublabel: 'Soft cosine matching, ignores source adequacy',
                  value: 52,
                  displayValue: 'r ≈ 0.52',
                  tone: 'accent',
                },
                {
                  label: 'COMET-22 (tri-encoder XLM-R)',
                  sublabel: 'Source + Hyp + Ref trained on human MQM scores',
                  value: 76,
                  displayValue: 'r ≈ 0.76',
                  tone: 'ok',
                },
                {
                  label: 'MetricX-24 / COMETKiwi (QE)',
                  sublabel: 'Reference-free quality estimation from (src, hyp)',
                  value: 74,
                  displayValue: 'r ≈ 0.74',
                  tone: 'teal',
                },
              ]}
              footnote="Illustrative relative correlation tiers from WMT Metrics Shared Tasks; exact numbers vary by language pair and domain."
            />
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="Goodhart's Law on Metrics">
                Never optimize a single neural metric like COMET blindly with RL (minimum-risk training) without a
                regularization check: models can learn adversarial <em>metric-hacking</em> quirks (e.g., mimicking
                high-MQM punctuation or fluency patterns while hallucinating entities). Pair <strong>COMET</strong>{' '}
                with <strong>chrF++</strong> and periodic human MQM error audits (omission, mistranslation, fluency).
              </Callout>
            </>
          ),
        },
        {
          id: 'nmt-metrics-check',
          title: 'Quick Check: Choosing & Debugging NMT Metrics',
          subtitle: 'Diagnosing why BLEU disagrees with human raters on an LLM translator.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You upgrade a German-to-English NMT system to a modern LLM. Human MQM evaluators rate the new translations significantly higher for accuracy and fluency, yet corpus sacreBLEU drops by 2.5 points. Which explanation is most likely?"
              options={[
                {
                  id: 'a',
                  label: 'The LLM has worse exposure bias than the older model',
                  detail: 'Higher human fluency and accuracy contradict severe exposure bias.',
                },
                {
                  id: 'b',
                  label: 'BLEU requires teacher-forced references, which LLMs do not support',
                  detail: 'BLEU evaluates decoded text strings, not teacher-forced probabilities.',
                },
                {
                  id: 'c',
                  label: 'chrF++ always scores lower than BLEU on fluent English outputs',
                  detail: 'chrF++ is a 0–100 character F-score and is unrelated to why sacreBLEU dropped here.',
                },
                {
                  id: 'd',
                  label: 'The LLM produces natural paraphrases and idiomatic wordings that differ lexically from the literal reference sentence, triggering BLEU surface-n-gram penalties',
                  detail: 'WMT evaluations repeatedly found BLEU under-ranks fluent LLM translations.',
                },
              ]}
              correctId="d"
              explanation="This exact phenomenon occurred across WMT22–WMT24 when evaluating GPT-class LLMs against NMT baselines: LLMs favor natural phrasing and valid synonyms that miss exact 3/4-gram matches with a single literal reference, whereas COMET and human raters reward the semantic fidelity."
            />
          ),
          notes: (
            <p>
              In modern evaluation suites, keep <code>sacreBLEU</code> + <code>chrF++</code> as cheap sanity regression
              checks for lexical/morphological drift, and gate release decisions on <strong>COMET</strong> + targeted
              human MQM audits.
            </p>
          ),
        },
      ],
    },
  ],
};
