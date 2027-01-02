import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function BpeMergeTraceSvg() {
  const rows = [
    { step: 'Init', merge: 'characters only', count: '—', tokens: '79', seg: 'l o w · n e w e s t · w i d e s t' },
    { step: '#1', merge: '(e, s) → es', count: '9', tokens: '70', seg: 'l o w · n e w es t · w i d es t' },
    { step: '#2', merge: '(es, t) → est', count: '9', tokens: '61', seg: 'l o w · n e w est · w i d est' },
    { step: '#3', merge: '(l, o) → lo', count: '7', tokens: '54', seg: 'lo w · lo w e r · n e w est' },
    { step: '#4', merge: '(lo, w) → low', count: '7', tokens: '47', seg: 'low · low e r · n e w est' },
  ];
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hand-traced byte-pair encoding merges on the toy corpus low, lower, newest, widest"
    >
      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Hand-Traced Byte-Pair Encoding (BPE): {'{'}low×5, lower×2, newest×6, widest×3{'}'} (79 chars)
      </text>
      <rect x="26" y="42" width="768" height="22" rx="4" fill="var(--bg-subtle)" />
      <text x="38" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Step</text>
      <text x="100" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Merge rule learned</text>
      <text x="262" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Pair count</text>
      <text x="352" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Corpus tokens</text>
      <text x="462" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Example segmentation</text>
      {rows.map((r, idx) => {
        const y = 70 + idx * 24;
        return (
          <g key={r.step}>
            <line x1="26" y1={y + 18} x2="794" y2={y + 18} stroke="var(--border)" strokeWidth="0.8" />
            <text x="38" y={y + 12} fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{r.step}</text>
            <text x="100" y={y + 12} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{r.merge}</text>
            <text x="262" y={y + 12} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--warn)">{r.count}</text>
            <text x="352" y={y + 12} fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">{r.tokens}</text>
            <text x="462" y={y + 12} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{r.seg}</text>
          </g>
        );
      })}
      <text x="28" y="191" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Tie-break at #1: (e, s) and (s, t) both occur 9× (newest×6 + widest×3); ties break lexicographically → (e, s) wins.
      </text>
    </svg>
  );
}

function FertilitySkewSvg() {
  const rows = [
    { lang: 'English', text: 'hello world', chars: 11, bytes: 11, ratio: 1.0, color: 'var(--ok)' },
    { lang: 'Vietnamese', text: 'xin chào thế giới', chars: 17, bytes: 22, ratio: 1.29, color: 'var(--warn)' },
    { lang: 'Chinese', text: '你好世界', chars: 4, bytes: 12, ratio: 3.0, color: 'var(--danger)' },
    { lang: 'Hindi', text: 'नमस्ते दुनिया', chars: 13, bytes: 37, ratio: 2.85, color: 'var(--danger)' },
    { lang: 'Thai', text: 'สวัสดีชาวโลก', chars: 12, bytes: 36, ratio: 3.0, color: 'var(--danger)' },
  ];
  return (
    <svg
      viewBox="0 0 820 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="UTF-8 bytes per code point for the phrase hello world in five scripts"
    >
      <rect x="14" y="10" width="792" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Where Fertility Skew Begins: UTF-8 Bytes per Code Point for “hello world”
      </text>
      <text x="790" y="31" fontSize="7.2" textAnchor="end" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        cp = Unicode code point · B = UTF-8 bytes
      </text>
      {rows.map((r, idx) => {
        const y = 46 + idx * 27;
        const w = (r.ratio / 3.2) * 300;
        return (
          <g key={r.lang}>
            <text x="30" y={y + 12} fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{r.lang}</text>
            <text x="120" y={y + 12} fontSize="7.8" fill="var(--text-secondary)">{r.text}</text>
            <text x="262" y={y + 12} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {r.chars} cp → {r.bytes} B
            </text>
            <rect x="380" y={y} width="300" height="16" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x="380" y={y} width={w} height="16" rx="3" fill={r.color} opacity="0.8" />
            <text x="692" y={y + 12} fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={r.color}>
              {r.ratio.toFixed(2)} B/cp
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function BltArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Byte Latent Transformer: entropy patcher, local encoder, latent global transformer, local decoder"
    >
      <rect x="14" y="10" width="792" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Byte Latent Transformer (BLT): Dynamic Entropy Patching Replaces a Fixed Vocabulary
      </text>
      <rect x="28" y="46" width="170" height="118" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="40" y="64" fontSize="8.2" fontWeight="700" fill="var(--accent)">1. Entropy Patcher</text>
      <text x="40" y="82" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">small byte LM computes</text>
      <text x="40" y="96" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">entropy H(x_i) per byte</text>
      <text x="40" y="114" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">new patch if H &gt; θ_g</text>
      <text x="40" y="132" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">“the cat sat” → few,</text>
      <text x="40" y="146" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">long patches</text>

      <rect x="214" y="46" width="180" height="118" rx="8" fill="var(--bg-subtle)" stroke="var(--teal-border)" />
      <text x="226" y="64" fontSize="8.2" fontWeight="700" fill="var(--teal)">2. Local Encoder</text>
      <text x="226" y="82" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">byte emb + hash n-gram</text>
      <text x="226" y="96" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">embeddings (n = 3..8)</text>
      <text x="226" y="114" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">cross-attn pools bytes</text>
      <text x="226" y="128" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">→ one vector per patch</text>
      <text x="226" y="146" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">[T_bytes] → [P, d_g]</text>

      <rect x="410" y="46" width="200" height="118" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="422" y="64" fontSize="8.2" fontWeight="700" fill="var(--ok)">3. Latent Global Transformer</text>
      <text x="422" y="82" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">large causal model over</text>
      <text x="422" y="96" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">P patches (most FLOPs)</text>
      <text x="422" y="114" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">FLOPs ∝ P, not T_bytes</text>
      <text x="422" y="132" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">bigger patches → fewer</text>
      <text x="422" y="146" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">global steps per byte</text>

      <rect x="626" y="46" width="166" height="118" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="638" y="64" fontSize="8.2" fontWeight="700" fill="var(--purple)">4. Local Decoder</text>
      <text x="638" y="82" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">cross-attends to patch</text>
      <text x="638" y="96" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">latents, predicts the</text>
      <text x="638" y="110" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">next byte (V = 256)</text>
      <text x="638" y="132" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">no OOV, no glitch</text>
      <text x="638" y="146" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">tokens, sees spelling</text>
    </svg>
  );
}

function DataPipelineSvg() {
  const stages = [
    { name: 'Extract', sub: 'WARC → text', color: 'var(--text-muted)' },
    { name: 'Lang ID', sub: 'fastText score', color: 'var(--accent)' },
    { name: 'Heuristics', sub: 'Gopher/C4 rules', color: 'var(--teal)' },
    { name: 'MinHash LSH', sub: 'near-dup removal', color: 'var(--warn)' },
    { name: 'Quality clf', sub: 'FineWeb-Edu/DCLM', color: 'var(--ok)' },
    { name: 'Decontam', sub: 'eval n-grams', color: 'var(--purple)' },
    { name: 'Mix', sub: 'domain weights', color: 'var(--danger)' },
  ];
  return (
    <svg
      viewBox="0 0 820 110"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Web-scale pre-training data pipeline stages"
    >
      <rect x="14" y="8" width="792" height="94" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="27" fontSize="10" fontWeight="700" fill="var(--text)">
        Web-Scale Pre-Training Data Pipeline (Common Crawl WARC → Training Mixture)
      </text>
      {stages.map((s, idx) => {
        const x = 28 + idx * 110;
        return (
          <g key={s.name}>
            <rect x={x} y="40" width="98" height="48" rx="6" fill="var(--bg-subtle)" stroke={s.color} strokeWidth="1.3" />
            <text x={x + 12} y="59" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill={s.color}>{s.name}</text>
            <text x={x + 12} y="76" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{s.sub}</text>
          </g>
        );
      })}
    </svg>
  );
}

const BPE_TRAIN_CODE = `from collections import Counter

def train_bpe(word_counts: dict[str, int], num_merges: int):
    # 1. Byte-level base: every word becomes a tuple of UTF-8 byte ints (0..255)
    corpus = {tuple(w.encode("utf-8")): c for w, c in word_counts.items()}
    merges = []  # ordered list of ((left_id, right_id), new_token_id)
    for step in range(num_merges):
        # 2. Count adjacent pairs weighted by word frequency
        pairs = Counter()
        for sym, c in corpus.items():
            for a, b in zip(sym, sym[1:]):
                pairs[(a, b)] += c
        if not pairs:
            break
        # 3. Greedy: most frequent pair; ties -> lexicographically smallest
        best = min(pairs, key=lambda p: (-pairs[p], p))
        new_id = 256 + step  # fresh int ID keeps all symbols comparable
        merges.append((best, new_id))
        # 4. Rewrite every word with the new integer token ID
        new_corpus = {}
        for sym, c in corpus.items():
            out, i = [], 0
            while i < len(sym):
                if i + 1 < len(sym) and (sym[i], sym[i + 1]) == best:
                    out.append(new_id); i += 2
                else:
                    out.append(sym[i]); i += 1
            new_corpus[tuple(out)] = c
        corpus = new_corpus
    return merges  # vocab = 256 bytes + len(merges) (+ special tokens)
`;

export const tokenizationAndDataPipelinesTopic: Topic = {
  id: 'dl-11-tokenization-data-pipelines',
  number: '11.1',
  title: 'Tokenization, Tokenizer-Free Models & Web-Scale Data Pipelines',
  summary:
    'Byte-level BPE and Unigram SentencePiece from first principles, vocabulary-size scaling, fertility skew across scripts, arithmetic and glitch-token pathologies, Byte Latent Transformers, MinHash LSH and exact-substring deduplication, quality filtering, DoReMi/RegMix domain mixing, and synthetic data.',
  status: 'ready',
  sections: [
    {
      id: 'dl-11-subword-tokenization',
      number: '11.1.1',
      title: 'Subword Tokenization: Byte-Level BPE, Unigram & SentencePiece',
      depth: 'mechanism',
      summary:
        'Why language models need a discrete vocabulary, a hand-traced BPE merge sequence, the Unigram language-model objective with Viterbi decoding, byte-level fallbacks and SentencePiece internals, and the vocabulary-size scaling trade-off.',
      prerequisites: ['Chapter 6 (Transformer embeddings & softmax output layer)'],
      terms: [
        'Byte-Pair Encoding (BPE)',
        'Byte-Level BPE',
        'Unigram Language Model Tokenizer',
        'SentencePiece',
        'Pre-tokenization',
        'Vocabulary Size Scaling',
      ],
      slides: [
        {
          id: 'why-tokenize-bpe-hand-trace',
          title: 'Why Tokenize? A Hand-Traced Byte-Pair Encoding (BPE) Merge Sequence',
          subtitle: 'Stage 1 · Trading vocabulary size for sequence length, one greedy merge at a time',
          tag: 'Concept · BPE Intuition',
          fragments: 1,
          takeaway:
            'A tokenizer maps raw text to integer IDs; BPE starts from characters (or bytes) and repeatedly merges the most frequent adjacent pair, shrinking sequence length — here 79 → 47 tokens after only 4 merges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BpeMergeTraceSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    The Fundamental Trade-Off: Vocabulary Size V vs. Sequence Length T
                  </div>
                  <MathFormula
                    tex="\text{Attention cost} \propto T^2 d, \qquad \text{Embedding + unembedding params} = 2\,V d, \qquad \text{compression } \rho = \frac{\#\text{bytes}}{\#\text{tokens}}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Characters alone (V ≈ 256 bytes) make T long and attention expensive; whole words make V
                    unbounded and leave rare words out-of-vocabulary (OOV — unseen at tokenizer training time).
                    Subwords sit in between: modern English BPE vocabularies reach roughly ρ ≈ 4 bytes per token.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the table row by row. Start with 79 individual character tokens across{' '}
                <code>{'{'}low×5, lower×2, newest×6, widest×3{'}'}</code>. Count every adjacent pair weighted by word
                frequency: <code>(e, s)</code> occurs in <em>newest</em> (6) and <em>widest</em> (3) for 9 total, and{' '}
                <code>(s, t)</code> also occurs 9 times; <code>(w, e)</code> has 8; <code>(l, o)</code> and{' '}
                <code>(o, w)</code> have 7 each. Breaking the tie lexicographically picks <code>(e, s) → es</code>,
                removing 9 tokens (79 → 70). Merge #2 fuses <code>(es, t) → est</code> (70 → 61), and merges #3 and #4
                build <code>low</code> (61 → 54 → 47).
              </p>
              <p>
                BPE began as a 1994 compression algorithm (Gage) and was adapted for neural translation by Sennrich,
                Haddow &amp; Birch (ACL 2016). Reveal the panel below to see the core trade-off: each merge shrinks
                sequence length T (lowering quadratic attention cost) while growing vocabulary size V (raising the
                2Vd embedding and output-projection budget). At encode time, new text simply replays the learned merge
                list in rank order.
              </p>
            </>
          ),
          references: [
            {
              label: 'Neural Machine Translation of Rare Words with Subword Units',
              authors: 'Sennrich, Haddow & Birch',
              venue: 'ACL',
              year: 2016,
            },
          ],
        },
        {
          id: 'unigram-lm-and-viterbi',
          title: 'Formal Objectives: BPE as Greedy Compression vs. the Unigram Language Model',
          subtitle: 'Stage 2 · Exact definitions, EM training, Viterbi segmentation & subword regularization',
          tag: 'Foundations · Tokenizer Objectives',
          fragments: 1,
          takeaway:
            'BPE greedily maximizes pair-merge frequency bottom-up; the Unigram tokenizer instead starts from a large candidate vocabulary and prunes it top-down to maximize corpus likelihood under P(x) = Π p(x_i), decoding with Viterbi.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Unigram Language-Model Tokenization (Kudo, ACL 2018)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Model: each segmentation is a product of independent piece probabilities',
                    tex: 'P(\\mathbf{x}) = \\prod_{i=1}^{M} p(x_i), \\qquad \\sum_{v \\in \\mathcal{V}} p(v) = 1, \\qquad \\mathbf{x} = (x_1, \\dots, x_M) \\in \\mathcal{S}(X)',
                    note: 'S(X) is the set of all ways to split string X into vocabulary pieces.',
                  },
                  {
                    label: '2. Decode: Viterbi picks the most likely segmentation',
                    tex: '\\mathbf{x}^* = \\arg\\max_{\\mathbf{x} \\in \\mathcal{S}(X)} \\sum_{i} \\log p(x_i) \\quad \\text{(dynamic programming, } O(|X| \\cdot \\ell_{\\max}))',
                    note: 'Viterbi = DP over the segmentation lattice (ℓ_max = max piece length). “unrelated”: [un, related] = 0.08 × 0.02 = 1.6e−3 beats [unrelat, ed] = 5e−4 × 0.1 = 5e−5 and [u, n, related] = 2e−6.',
                  },
                  {
                    label: '3. Train: EM (Expectation–Maximization) over latent segmentations',
                    tex: '\\mathcal{L} = \\sum_{s=1}^{|D|} \\log \\sum_{\\mathbf{x} \\in \\mathcal{S}(X^{(s)})} P(\\mathbf{x}), \\qquad p(v) \\leftarrow \\frac{\\mathbb{E}[\\text{count}(v)]}{\\sum_{u} \\mathbb{E}[\\text{count}(u)]}',
                    note: 'E-step: expected piece counts via forward–backward over the lattice of valid splits. M-step: renormalize into new probabilities.',
                  },
                  {
                    label: '4. Prune: drop pieces whose removal hurts likelihood least',
                    tex: '\\text{loss}_v = \\mathcal{L} - \\mathcal{L}_{\\mathcal{V} \\setminus \\{v\\}}, \\qquad \\text{keep top } \\eta \\approx 80\\% \\text{ by loss}_v \\text{ each round, until } |\\mathcal{V}| = V_{\\text{target}}',
                    note: 'Single characters are always kept so every string stays encodable.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <Callout kind="invariant" title="Subword Regularization: a Free Data Augmentation">
                    Because Unigram defines a full distribution over segmentations, training can <em>sample</em>{' '}
                    <MathFormula tex="\mathbf{x} \sim P(\mathbf{x} \mid X)^{1/\tau}" /> (temperature <MathFormula tex="\tau" />) instead of always using Viterbi —
                    exposing the model to many segmentations of the same word. BPE-dropout (Provilkov et al., ACL 2020)
                    later gave BPE the same property by randomly skipping merges.
                  </Callout>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Comparing Different Tokenizers Fairly: Bits per Byte (BPB)
                    </div>
                    <MathFormula
                      tex="\text{BPB} = \frac{T_{\text{tok}}}{T_{\text{bytes}}} \cdot \frac{\mathcal{L}_{\text{tok}}}{\ln 2}"
                      display
                    />
                    <p style={{ fontSize: '0.8rem', margin: '0.25rem 0 0 0', lineHeight: 1.45 }}>
                      Raw cross-entropy <MathFormula tex="\mathcal{L}_{\text{tok}}" /> (nats per token) changes whenever a
                      tokenizer packs more or fewer bytes into each token. Dividing by <MathFormula tex="\ln 2" /> converts
                      nats to bits, and multiplying by tokens-per-byte normalizes onto raw UTF-8 bytes so any two lossless
                      tokenizers can be compared apples-to-apples.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Unigram flips BPE’s direction. BPE starts tiny and greedily merges bottom-up, so its learned
                <em>ordered</em> merge list <em>is</em> the tokenizer. Unigram starts huge and prunes top-down: Step 1
                assumes independent pieces, Step 2 uses Viterbi dynamic programming to pick the highest-log-probability
                split (making <code>[un, related]</code> beat awkward splits), Step 3 refines piece probabilities with
                Expectation–Maximization, and Step 4 drops whichever pieces hurt corpus likelihood the least until only
                V<sub>target</sub> remain.
              </p>
              <p>
                Neither greedy compression nor unigram likelihood optimizes the downstream transformer loss directly,
                which is why tokenizers must be compared empirically. Never compare raw per-token loss across different
                vocabularies — always normalize to <strong>bits per byte (BPB)</strong> as shown in the teal box, so a
                bigger vocabulary does not look worse simply because each token carries more information.
              </p>
            </>
          ),
          references: [
            {
              label: 'Subword Regularization: Improving NMT Models with Multiple Subword Candidates',
              authors: 'Kudo',
              venue: 'ACL',
              year: 2018,
            },
            {
              label: 'BPE-Dropout: Simple and Effective Subword Regularization',
              authors: 'Provilkov, Emelianenko & Voita',
              venue: 'ACL',
              year: 2020,
            },
          ],
        },
        {
          id: 'byte-level-bpe-sentencepiece-internals',
          title: 'Byte-Level BPE, Pre-Tokenization & SentencePiece Internals',
          subtitle: 'Stage 3 · From UTF-8 bytes to merge tables, regex splitting and whitespace-as-symbol',
          tag: 'Internals · Tokenizer Training Loop',
          fragments: 0,
          takeaway:
            'Byte-level BPE (GPT-2 onward) uses the 256 UTF-8 bytes as its base alphabet, guaranteeing zero OOV; a regex pre-tokenizer prevents merges across word/digit/punctuation boundaries, while SentencePiece treats whitespace as an ordinary symbol (▁) for lossless, language-agnostic detokenization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Minimal Byte-Level BPE Trainer"
                filename="train_bpe.py"
                language="python"
                code={BPE_TRAIN_CODE}
                steps={[
                  {
                    title: 'Byte-level base alphabet',
                    lines: [4, 5, 6],
                    explanation:
                      'Every string is first encoded as UTF-8 bytes (ints 0..255), so the initial vocabulary is exactly 256 symbols. Any Unicode string — emoji, Thai, binary junk — is representable with zero <unk> tokens.',
                    tag: 'No OOV',
                  },
                  {
                    title: 'Frequency-weighted pair statistics',
                    lines: [7, 8, 9, 10, 11, 12, 13, 14],
                    explanation:
                      'Words are counted once with multiplicity c (after regex pre-tokenization), so pair counting costs O(unique words × length) per merge instead of O(corpus bytes).',
                    tag: 'Counting',
                  },
                  {
                    title: 'Greedy merge selection & fresh ID',
                    lines: [15, 16, 17, 18],
                    explanation:
                      'The highest-count pair gets a fresh integer ID (256 + step) instead of nesting tuples like ((101, 115), 116). Keeping every symbol an int avoids tuple-vs-int TypeError during lexicographic tie-breaking. Production trainers use a priority queue for incremental updates.',
                    tag: 'Greedy',
                  },
                  {
                    title: 'Corpus rewrite & final vocabulary',
                    lines: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
                    explanation:
                      'Each merge adds one integer symbol. A 128K vocabulary such as Llama 3 is ≈256 bytes + ~128K merges + special tokens. Encoding replays merges in rank order.',
                    tag: 'Vocab',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Regex Pre-Tokenization
                  </div>
                  <p style={{ fontSize: '0.79rem', margin: 0, lineHeight: 1.45 }}>
                    Before BPE runs, a regex splits text into coarse chunks (contractions, letters, digits, punctuation,
                    spaces) so merges never cross chunk boundaries — keeping <code>“dog.”</code> and <code>“dog!”</code>{' '}
                    on the same <code>“dog”</code> token. GPT-4/Llama 3-era regexes cap digit runs at 3 characters.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    SentencePiece &amp; Byte-Level Fallback
                  </div>
                  <p style={{ fontSize: '0.79rem', margin: 0, lineHeight: 1.45 }}>
                    <strong>SentencePiece</strong> trains BPE or Unigram directly on raw Unicode streams, turning spaces
                    into the meta-symbol <code>▁</code> for lossless detokenization (critical for Chinese, Japanese,
                    Thai). With <code>byte_fallback</code> (<strong>byte-level fallback</strong>), unseen characters
                    decompose into raw UTF-8 byte tokens (<code>&lt;0x00&gt;…&lt;0xFF&gt;</code>) instead of <code>&lt;unk&gt;</code>.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all four stages of <code>train_bpe</code>. Notice why assigning <code>new_id = 256 + step</code>{' '}
                matters: if you appended the merged tuple <code>best</code> directly into <code>sym</code>, the very next
                iteration would compare a tuple against an int inside <code>min(pairs, key=lambda p: (-pairs[p], p))</code>{' '}
                and crash with a <code>TypeError</code>. Real libraries (like tiktoken and Hugging Face tokenizers) always
                represent symbols as flat integers.
              </p>
              <p>
                Compare the two production designs shown below the code: OpenAI’s byte-level BPE starts from the 256
                UTF-8 bytes after regex pre-tokenization, while SentencePiece (used by Llama 1/2 and Gemma) works on raw
                Unicode with <code>▁</code> for spaces and enables <code>byte_fallback</code> so rare scripts and emojis
                decompose cleanly into byte tokens with zero information loss.
              </p>
            </>
          ),
          references: [
            {
              label: 'Language Models are Unsupervised Multitask Learners (GPT-2 byte-level BPE)',
              authors: 'Radford et al.',
              venue: 'OpenAI Technical Report',
              year: 2019,
            },
            {
              label: 'SentencePiece: A simple and language independent subword tokenizer and detokenizer',
              authors: 'Kudo & Richardson',
              venue: 'EMNLP (System Demonstrations)',
              year: 2018,
            },
          ],
        },
        {
          id: 'vocabulary-size-scaling',
          title: 'Vocabulary Size as a Scaling Dimension',
          subtitle: 'Stage 4/5 · Embedding parameters, softmax cost, under-trained rows & compute-optimal V',
          tag: 'Trade-Offs · Vocabulary Scaling',
          fragments: 1,
          takeaway:
            'Larger V compresses text (fewer tokens per byte, cheaper attention) but adds 2·V·d parameters, a larger output softmax and more rarely-updated rows; Tao et al. (NeurIPS 2024) show the compute-optimal vocabulary grows with model size, and frontier vocabularies grew from 32K to 128K–256K.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Parameter & FLOP Accounting
                  </div>
                  <MathFormula tex="P_{\text{emb}} = V \cdot d \;(\times 2 \text{ if untied}), \qquad \text{FLOPs}_{\text{logits}} = 2\,V d \text{ per token}" display />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    <em>Untied</em> means separate input-embedding and output-unembedding matrices. Worked example:
                    V = 128,256 and d = 4,096 give 525M parameters per matrix — over 1B untied, i.e. ~13% of an 8B model.
                    For a 1B model with d = 2,048, the same vocabulary is ~25% of parameters, which is why small models
                    often tie input and output weights.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Compute-Optimal Vocabulary (Tao et al., NeurIPS 2024)
                  </div>
                  <MathFormula tex="V_{\text{opt}} \text{ grows sub-linearly with non-vocabulary params } N_{nv}" display />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Using three complementary methods — IsoFLOP fits (equal-compute sweeps, derived in §11.2.1),
                    derivative estimates, and parametric loss fits — they argue most LLMs use vocabularies that are too
                    small, predicting roughly 216K would have suited Llama 2 70B better than its 32K.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <MetricChart
                  title="Vocabulary Sizes of Representative Open Models"
                  defaultScale="linear"
                  items={[
                    { label: 'Llama 2', sublabel: 'SentencePiece BPE · digits split', value: 32000, displayValue: '32,000', tone: 'danger' },
                    { label: 'GPT-2', sublabel: 'Byte-level BPE', value: 50257, displayValue: '50,257', tone: 'warn' },
                    { label: 'Llama 3', sublabel: 'tiktoken-style BPE (100K + 28K multilingual)', value: 128256, displayValue: '128,256', tone: 'accent' },
                    { label: 'Qwen2 / Qwen2.5', sublabel: 'Byte-level BPE', value: 151646, displayValue: '≈151.6K', tone: 'teal' },
                    { label: 'Gemma 2 / 3', sublabel: 'SentencePiece', value: 256000, displayValue: '≈256K', tone: 'ok' },
                  ]}
                  footnote="Vocabulary growth since 2023 is driven by multilingual coverage, code, and the scaling-law argument that larger models can afford (and benefit from) larger V."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the bar chart from top to bottom to see how rapidly frontier vocabularies expanded: Llama 2 (32K)
                and GPT-2 (50K) sat in the first generation; Llama 3 jumped to 128K (adding ~28K multilingual tokens),
                Qwen2/2.5 reached ~152K, and Gemma 2/3 hit ~256K. Llama 3 reported that moving from Llama 2’s 32K to
                its 128K vocabulary lifted English compression from 3.17 to 3.94 characters per token, letting the model
                process substantially more text per training step.
              </p>
              <p>
                Watch the hidden statistical cost, though: natural-language token frequencies obey a{' '}
                <strong>Zipfian distribution</strong> (a few tokens appear constantly, most appear rarely). Doubling V
                mostly adds rare rows that receive very few gradient updates — the exact mechanism behind the
                glitch-token pathology we dissect in Section 11.1.2.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling Laws with Vocabulary: Larger Models Deserve Larger Vocabularies',
              authors: 'Tao et al.',
              venue: 'NeurIPS',
              year: 2024,
            },
            {
              label: 'The Llama 3 Herd of Models',
              authors: 'Grattafiori et al. (Llama Team, Meta)',
              venue: 'arXiv:2407.21783',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-subword-tokenization',
          title: 'Diagnostic Check: Tokenizer Objectives & Fair Loss Comparison',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.1.1',
          fragments: 0,
          takeaway:
            'Per-token losses are not comparable across tokenizers; normalize to bits per byte, and remember a bigger vocabulary trades embedding parameters for shorter sequences.',
          visual: (
            <CheckQuestion
              scenario="Team A (32K Unigram vocabulary) reports validation loss 2.10 nats/token. Team B (128K byte-level BPE) reports 2.45 nats/token on the same raw text. Team A's tokenizer yields 0.30 tokens per byte; Team B's yields 0.24 tokens per byte."
              prompt="Which model actually compresses the validation text better, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Team A — its per-token cross-entropy is 0.35 nats lower, and token loss measures compression directly',
                  detail: 'Per-token loss depends directly on how much text each token covers; it is not comparable across tokenizers.',
                },
                {
                  id: 'b',
                  label: 'Team B — normalized per byte, A ≈ 0.630 vs. B ≈ 0.588 nats/byte, so B predicts raw text better',
                  detail: 'Correct: 2.10 × 0.30 = 0.630 and 2.45 × 0.24 = 0.588 nats per byte (≈0.909 vs. 0.848 bits per byte).',
                },
                {
                  id: 'c',
                  label: 'They are tied — both tokenizers are lossless bijections, so total cross-entropy over text must match',
                  detail: 'Losslessness guarantees invertibility, not equal likelihood. The normalized losses differ.',
                },
                {
                  id: 'd',
                  label: 'Incomparable — Unigram and byte-level BPE define incompatible event spaces unless vocab sizes match',
                  detail: 'Bits per byte compares any two lossless tokenizers on the same raw text.',
                },
              ]}
              correctId="b"
              explanation="Loss per byte = loss per token × tokens per byte. Team A: 2.10 × 0.30 = 0.630 nats/byte; Team B: 2.45 × 0.24 = 0.588 nats/byte. Dividing by ln 2 gives 0.909 vs. 0.848 bits per byte. Team B's tokens each carry more bytes, so each token is harder to predict, yet the total code length for the text is shorter."
            />
          ),
          notes: (
            <>
              <p>
                This is one of the most common evaluation mistakes when comparing open models with different
                tokenizers (e.g., Llama 2 vs. Llama 3). Always report bits per byte or per-character perplexity when
                tokenizers differ.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-11-tokenizer-pathologies-blt',
      number: '11.1.2',
      title: 'Tokenizer Pathologies & Tokenizer-Free Byte Latent Transformers',
      depth: 'internals',
      summary:
        'Fertility skew across scripts and its cost/context consequences, digit-chunking arithmetic failures, under-trained glitch tokens and how to detect them, and the Byte Latent Transformer with entropy-based dynamic patching.',
      prerequisites: ['Section 11.1.1'],
      terms: [
        'Tokenizer Fertility',
        'Digit Chunking',
        'Glitch Token',
        'Under-trained Token',
        'Byte Latent Transformer (BLT)',
        'Entropy Patching',
      ],
      slides: [
        {
          id: 'fertility-skew-across-scripts',
          title: 'Fertility Skew: Why the Same Sentence Costs More in Hindi or Thai',
          subtitle: 'Stage 1/4 · UTF-8 byte inflation, merge starvation and the multilingual tax',
          tag: 'Pathology · Multilingual Fairness',
          fragments: 1,
          takeaway:
            'Fertility = tokens per word (or per character). Non-Latin scripts start at 2–3 UTF-8 bytes per code point and receive few merges when tokenizer training data is English-heavy, so equivalent content can need many times more tokens — raising price, latency and context usage while reducing effective context.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FertilitySkewSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Definitions & Consequences
                  </div>
                  <MathFormula
                    tex="\text{fertility}(\ell) = \frac{\#\text{tokens}(\text{text}_\ell)}{\#\text{words}(\text{text}_\ell)}, \qquad \text{parity}(\ell) = \frac{\#\text{tokens}(\text{text}_\ell)}{\#\text{tokens}(\text{text}_{\text{en}})}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    <strong>Fertility</strong> measures tokens per word; <strong>parity</strong> measures the token-count
                    ratio versus English on parallel text. UTF-8 uses 1–4 bytes per Unicode code point (character unit).
                    Petrov et al. (NeurIPS 2023) found some languages need up to ~15× more tokens than English for the
                    same meaning — multiplying per-token API price, attention cost (∝ T²), and context consumption.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the horizontal bars from top to bottom as a UTF-8 accounting check. The English phrase “hello world”
                is 11 plain ASCII code points encoded in 11 bytes (1.00 B/cp). Vietnamese adds diacritics, bumping 17 code
                points to 22 bytes (1.29 B/cp). Chinese, Hindi (Devanagari), and Thai all sit near 3 bytes per code
                point (2.85–3.00 B/cp). Before BPE merges even start, non-Latin scripts already pay a 3× length tax.
              </p>
              <p>
                When tokenizer training data is overwhelmingly English, non-Latin pairs rarely win merges, so that raw
                byte tax passes straight into the token sequence. The fix belongs in the tokenizer training mixture — not
                the model weights — which is why Llama 3 reserved 28K multilingual tokens and Gemma adopted a 256K
                vocabulary.
              </p>
            </>
          ),
          references: [
            {
              label: 'Language Model Tokenizers Introduce Unfairness Between Languages',
              authors: 'Petrov, La Malfa, Torr & Bibi',
              venue: 'NeurIPS',
              year: 2023,
            },
            {
              label: 'How Good is Your Tokenizer? On the Monolingual Performance of Multilingual Language Models',
              authors: 'Rust et al.',
              venue: 'ACL',
              year: 2021,
            },
          ],
        },
        {
          id: 'arithmetic-and-glitch-tokens',
          title: 'Arithmetic Failures & Glitch Tokens: When Segmentation Breaks Reasoning',
          subtitle: 'Stage 4 · Digit-chunk misalignment, spelling blindness, and under-trained embedding rows',
          tag: 'Pathology · Numbers & Glitches',
          fragments: 1,
          takeaway:
            'Left-to-right 3-digit chunking misaligns place value (12345 → [123][45]), hurting carry propagation; single-digit or right-to-left chunking fixes alignment. Glitch tokens arise when a token exists in the vocabulary but almost never appears in model training data, leaving its embedding near initialization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Place-Value Misalignment (Hand Trace)
                  </div>
                  <p className="mono" style={{ fontSize: '0.78rem', margin: '0.2rem 0', lineHeight: 1.6 }}>
                    L2R chunks: 12345 + 678 → [123][45] + [678]
                    <br />
                    R2L chunks: 12345 + 678 → [12][345] + [678]
                    <br />
                    Single-digit: [1][2][3][4][5] + [6][7][8]
                  </p>
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    With left-to-right (L2R) chunks, “345” is never a token here, so the units/tens/hundreds of the two
                    operands live in tokens of different shapes. Llama 1/2 split numbers into single digits; Singh &amp;
                    Strouse (2024) showed forcing right-to-left (R2L) 3-digit chunking markedly improves frontier-model
                    addition accuracy.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Glitch / Under-Trained Tokens
                  </div>
                  <MathFormula
                    tex="\nabla_{E_v}\mathcal{L} = 0 \;\text{ unless token } v \text{ appears} \;\Longrightarrow\; E_v \approx E_v^{(0)} - \lambda \textstyle\sum_t \eta_t E_v"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Here <MathFormula tex="E_v" /> is token <MathFormula tex="v" />’s embedding row,{' '}
                    <MathFormula tex="\lambda" /> is weight decay, and <MathFormula tex="\eta_t" /> is the learning rate.
                    Tokens like “ SolidGoldMagikarp” (frequent in tokenizer-training data but nearly absent from
                    model-training data) only shrink under weight decay, leaving out-of-distribution embeddings that
                    trigger bizarre completions.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Detecting Under-Trained Tokens Before Release">
                  Land &amp; Bartolo (EMNLP 2024) detect them from weights alone: compute the mean unembedding of known
                  unused tokens, rank all tokens by cosine similarity to it (or by low embedding norm), then confirm with
                  prompts asking the model to repeat the token. Run this whenever you train a new tokenizer on a
                  different corpus than the model.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two failure modes side by side. On the left, greedy L2R chunking slices numbers from the
                wrong end, breaking place-value alignment so the model must learn different addition rules for every
                digit offset; R2L or single-digit splitting fixes the alignment. On the right, a glitch token never
                receives a meaningful task gradient — only weight decay — so its embedding drifts silently toward zero
                or stays near random initialization.
              </p>
              <p>
                Two related side effects are worth knowing: <strong>spelling blindness</strong> (multi-character tokens
                hide individual letters, making character-counting tasks like counting “r”s in “strawberry” harder) and{' '}
                <strong>token-boundary sensitivity</strong> (a prompt ending in a trailing space forces an unusual split;
                serving engines fix this with <em>token healing</em>, backing up one token to re-tokenize across the
                prompt/generation seam).
              </p>
            </>
          ),
          references: [
            {
              label: 'Tokenization counts: the impact of tokenization on arithmetic in frontier LLMs',
              authors: 'Singh & Strouse',
              venue: 'arXiv:2402.14903',
              year: 2024,
            },
            {
              label: 'Fishing for Magikarp: Automatically Detecting Under-trained Tokens in Large Language Models',
              authors: 'Land & Bartolo',
              venue: 'EMNLP',
              year: 2024,
            },
          ],
        },
        {
          id: 'byte-latent-transformer',
          title: 'Tokenizer-Free Modeling: Byte Latent Transformers (BLT) & Entropy Patching',
          subtitle: 'Stage 5 · Dynamic byte patches allocate compute where the next byte is hard to predict',
          tag: 'SOTA · Tokenizer-Free',
          fragments: 1,
          takeaway:
            'BLT (Pagnoni et al., 2024) groups raw bytes into variable-length patches whose boundaries are placed where a small byte LM is uncertain; a large latent transformer runs only once per patch, so compute follows information content rather than a fixed vocabulary.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BltArchitectureSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Entropy Patching Rule & Compute Scaling
                  </div>
                  <MathFormula
                    tex="H(x_i) = -\sum_{v=0}^{255} p_{\phi}(v \mid x_{<i}) \log p_{\phi}(v \mid x_{<i}), \qquad \text{boundary at } i \iff H(x_i) > \theta_g, \qquad \text{FLOPs}_{\text{global}} \propto \frac{T_{\text{bytes}}}{\bar{p}}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    <MathFormula tex="H(x_i)" /> is the Shannon entropy (next-byte uncertainty) of a small byte LM{' '}
                    <MathFormula tex="p_\phi" />, <MathFormula tex="\theta_g" /> is the global split threshold,{' '}
                    <MathFormula tex="T_{\text{bytes}}" /> is the byte length, and <MathFormula tex="\bar{p}" /> is the
                    average patch length in bytes. Hash n-gram embeddings (lightweight lookup tables of byte n-grams,
                    n = 3..8) restore lexical cues without a fixed vocabulary. Predictable tails (“…ation”) merge into
                    long patches; surprising starts open a new patch.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four boxes in the diagram from left to right. Stage 1 runs a tiny byte-level language model to
                score each byte’s conditional entropy <MathFormula tex="H(x_i)" />; whenever uncertainty spikes past{' '}
                <MathFormula tex="\theta_g" />, it starts a new patch. Stage 2 (Local Encoder) embeds raw bytes plus
                hash n-gram embeddings and uses cross-attention to compress the <MathFormula tex="T_{\text{bytes}}" />{' '}
                bytes into <MathFormula tex="P" /> patch vectors of width <MathFormula tex="d_g" />. Stage 3 runs the
                expensive global causal Transformer over only those <MathFormula tex="P" /> patches. Stage 4 (Local
                Decoder) cross-attends back to predict the next raw byte from a fixed 256-entry vocabulary — zero OOV,
                zero glitch tokens.
              </p>
              <p>
                Unlike ByT5 (plain byte-level, very slow) or MegaByte (fixed-size patches), BLT adapts compute to
                information density. In FLOP-controlled runs up to 8B parameters and 4T bytes, it matched Llama 3-style
                tokenized models with up to ~50% fewer inference FLOPs via larger patches.
              </p>
            </>
          ),
          references: [
            {
              label: 'Byte Latent Transformer: Patches Scale Better Than Tokens',
              authors: 'Pagnoni et al.',
              venue: 'arXiv:2412.09871 (ACL 2025)',
              year: 2024,
            },
            {
              label: 'MEGABYTE: Predicting Million-byte Sequences with Multiscale Transformers',
              authors: 'Yu et al.',
              venue: 'NeurIPS',
              year: 2023,
            },
            {
              label: 'ByT5: Towards a Token-Free Future with Pre-trained Byte-to-Byte Models',
              authors: 'Xue et al.',
              venue: 'TACL',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-tokenizer-pathologies',
          title: 'Diagnostic Check: Glitch Tokens, Digits & Byte Models',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.1.2',
          fragments: 0,
          takeaway:
            'Under-trained tokens are a data-mismatch between tokenizer-training and model-training corpora, detectable from embedding statistics; digit alignment fixes arithmetic; byte models remove the vocabulary entirely.',
          visual: (
            <CheckQuestion
              scenario="After swapping in a new 200K tokenizer trained on a scraped forum dump, a 7B model's outputs become erratic whenever prompts contain certain rare usernames, and its multi-digit addition accuracy drops from 91% to 64%. The new tokenizer chunks digits left-to-right in groups of 3."
              prompt="Which diagnosis and fix address both symptoms?"
              options={[
                {
                  id: 'a',
                  label: 'Peak learning rate is destabilizing rare embeddings and arithmetic carries; halve LR and retrain the same BPE',
                  detail: 'A learning-rate issue would not target specific vocabulary items or digit grouping.',
                },
                {
                  id: 'b',
                  label: 'Vocabulary under-segments forum strings and multi-digit integers; expand BPE merges to 400K to cover rare tokens',
                  detail: 'More vocabulary adds even more rare, under-trained rows and does not fix digit alignment.',
                },
                {
                  id: 'c',
                  label: 'RoPE base frequency is too low for multi-digit token spans; raise θ_base to 1M and keep current digit chunking',
                  detail: 'Positional frequency affects long-context behavior, not specific tokens or digit chunking.',
                },
                {
                  id: 'd',
                  label: 'Under-trained embeddings plus L2R place-value mismatch; prune/audit rare merges and split digits R2L or singly',
                  detail: 'Correct: detect under-trained tokens via unembedding cosine similarity/norm, drop or retrain them, and split digits singly or right-to-left.',
                },
              ]}
              correctId="d"
              explanation="The forum dump made usernames frequent enough to become merges, but they rarely appear in the model's training mixture, so their embedding rows barely move from initialization — the classic glitch-token mechanism. Left-to-right 3-digit chunks misalign place values between operands. Fix the tokenizer training corpus (or prune those merges), audit with weight-based detection, and adopt single-digit or right-to-left digit chunking."
            />
          ),
          notes: (
            <>
              <p>
                A useful rule: the tokenizer's training corpus should be drawn from the same distribution as the model's
                pre-training mixture. Any token frequent in one but rare in the other is a glitch-token candidate.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-11-data-dedup-mixing-synthetic',
      number: '11.1.3',
      title: 'Web-Scale Data: MinHash LSH Deduplication, Quality Filtering, DoReMi/RegMix Mixing & Synthetic Data',
      depth: 'sota',
      summary:
        'Jaccard similarity and MinHash with locality-sensitive banding, suffix-array exact-substring deduplication, model-based quality filtering (FineWeb-Edu, DCLM), Group-DRO domain reweighting (DoReMi) and regression-based mixture search (RegMix), data-constrained repetition and synthetic-data risks.',
      prerequisites: ['Section 11.1.1', 'Basic probability'],
      terms: [
        'Jaccard Similarity',
        'MinHash',
        'Locality-Sensitive Hashing (LSH)',
        'Suffix Array Deduplication',
        'DoReMi',
        'RegMix',
        'Model Collapse',
      ],
      slides: [
        {
          id: 'minhash-lsh-derivation',
          title: 'Near-Duplicate Detection: MinHash & Locality-Sensitive Hashing',
          subtitle: 'Stage 2/3 · From Jaccard similarity to banded S-curves, with exact FineWeb parameters',
          tag: 'Mechanism · MinHash LSH',
          fragments: 1,
          takeaway:
            'The probability that two documents share a MinHash value equals their Jaccard similarity; splitting k hashes into b bands of r rows turns this into a sharp S-curve 1 − (1 − s^r)^b, so only near-duplicate pairs become candidates — in sub-quadratic time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="MinHash Collision Probability & LSH Banding"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Shingle documents and define Jaccard similarity',
                    tex: 'J(A, B) = \\frac{|S_A \\cap S_B|}{|S_A \\cup S_B|}, \\qquad S_A = \\{a,b,c,d\\},\\; S_B = \\{b,c,d,e\\} \\Rightarrow J = \\tfrac{3}{5} = 0.6',
                    note: 'Shingling converts each document into its set S_X of overlapping word n-grams (FineWeb uses 5-grams). Jaccard similarity J ∈ [0, 1] measures overlap divided by union.',
                  },
                  {
                    label: '2. MinHash: minimum of a random permutation',
                    tex: 'h_\\pi(A) = \\min_{x \\in S_A} \\pi(x), \\qquad \\Pr[h_\\pi(A) = h_\\pi(B)] = J(A, B)',
                    note: 'The minimum over the union lands in the intersection with probability |∩| / |∪|. k independent hashes estimate J with variance J(1−J)/k.',
                  },
                  {
                    label: '3. LSH (Locality-Sensitive Hashing) banding (b, r)',
                    tex: '\\Pr[\\text{candidate} \\mid s] = 1 - (1 - s^{r})^{b}, \\qquad \\text{threshold} \\approx (1/b)^{1/r}',
                    note: 'Split k = b·r MinHash values into b bands of r rows; two docs become candidates if ANY band matches on ALL r rows. One band matches w.p. s^r; all b miss w.p. (1 − s^r)^b.',
                  },
                  {
                    label: '4. FineWeb setting: k = 112 hashes, b = 14 bands × r = 8 rows',
                    tex: 's=0.5: 0.053, \\quad s=0.75: 0.77, \\quad s=0.8: 0.92, \\quad \\text{threshold} \\approx (1/14)^{1/8} \\approx 0.72',
                    note: 'Pairs below ~0.5 similarity are almost never compared; pairs above ~0.8 are almost always caught.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="FineWeb's Surprising Finding: Less Global Deduplication Can Be Better">
                  Penedo et al. (NeurIPS 2024 Datasets &amp; Benchmarks) found that deduplicating each Common Crawl snapshot
                  independently outperformed global deduplication across all 96 snapshots: global dedup disproportionately
                  kept low-quality unique pages while removing many high-quality pages that are legitimately repeated.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four steps carefully — this is a classic Staff-level systems derivation. First, convert
                each document into a set of word 5-grams (“shingles”) so similarity becomes set overlap (Jaccard
                similarity). Second, compute <em>k</em> independent MinHash values; each hash collides between two
                documents with probability equal to their Jaccard similarity <em>s</em>. Third, split those <em>k</em>{' '}
                values into <em>b</em> bands of <em>r</em> rows: hashing each band into a bucket finds matching bands in
                linear <em>O</em>(<em>N·k</em>) time instead of <em>O</em>(<em>N</em>²) all-pairs comparisons.
              </p>
              <p>
                Check the FineWeb numbers by hand (<MathFormula tex="b=14,\; r=8" />): at{' '}
                <MathFormula tex="s=0.75" />, <MathFormula tex="0.75^8 \approx 0.100" /> and{' '}
                <MathFormula tex="1 - 0.900^{14} \approx 0.77" />; at <MathFormula tex="s=0.50" />,{' '}
                <MathFormula tex="0.50^8 \approx 0.0039" /> and <MathFormula tex="1 - 0.9961^{14} \approx 0.053" />.
                That steep jump around 0.72 is the LSH S-curve — catching near-duplicates while ignoring unrelated pages.
              </p>
            </>
          ),
          references: [
            {
              label: 'On the resemblance and containment of documents (MinHash)',
              authors: 'Broder',
              venue: 'Compression and Complexity of Sequences',
              year: 1997,
            },
            {
              label: 'The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale',
              authors: 'Penedo et al.',
              venue: 'NeurIPS (Datasets & Benchmarks)',
              year: 2024,
            },
          ],
        },
        {
          id: 'exact-substring-dedup-and-quality-filtering',
          title: 'Exact-Substring Deduplication & Model-Based Quality Filtering',
          subtitle: 'Stage 3/5 · Suffix arrays, memorization, FineWeb-Edu and DCLM classifiers',
          tag: 'Pipeline · Dedup & Quality',
          fragments: 1,
          takeaway:
            'Suffix-array deduplication removes repeated spans (≥ 50 tokens) that MinHash misses; Lee et al. (ACL 2022) showed deduplication cuts verbatim memorization roughly 10× while matching or improving perplexity. Model-based quality classifiers (FineWeb-Edu, DCLM) then deliver the largest benchmark gains per token.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DataPipelineSvg />
              <StateTrace
                title="One Common Crawl Document Through the Pipeline"
                columns={['Field', 'Value', 'Transition']}
                steps={[
                  {
                    label: 'Extract & language ID',
                    summary: 'HTML boilerplate stripped from raw WARC archive (trafilatura-style); fastText (lightweight n-gram linear classifier) scores 0.93 ≥ 0.65 → keep as English.',
                    status: 'normal',
                    state: { tokens: '2,310', lang_score: '0.93', decision: 'keep' },
                  },
                  {
                    label: 'Heuristic filters',
                    summary: 'Gopher/C4-style rules: mean word length, symbol ratio, bullet-line fraction, repeated n-gram fraction all within bounds.',
                    status: 'ok',
                    state: { tokens: '2,310', dup_line_frac: '0.04', decision: 'keep' },
                  },
                  {
                    label: 'MinHash LSH',
                    summary: 'Shares 3 of 14 bands with an earlier document (estimated J ≈ 0.86) → near-duplicate cluster; keep one representative.',
                    status: 'fault',
                    state: { tokens: '2,310', est_jaccard: '0.86', decision: 'drop (dup)' },
                  },
                  {
                    label: 'Exact substring (suffix array)',
                    summary: 'A suffix array (sorted index of all corpus suffixes) finds any ≥ 50-token span repeated elsewhere (license footers, cookie banners) and trims it.',
                    status: 'normal',
                    state: { tokens: '1,980', spans_removed: '2', decision: 'trim' },
                  },
                  {
                    label: 'Quality classifier',
                    summary: 'Educational-value regressor (trained on LLM annotations) scores 3.4 ≥ 3 threshold → kept in the high-quality subset; followed by decontamination (eval n-gram removal).',
                    status: 'ok',
                    state: { tokens: '1,980', edu_score: '3.4', decision: 'keep (HQ)' },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Quality Filtering Is the Highest-Leverage Data Knob">
                  FineWeb-Edu used Llama-3-70B-Instruct to rate ~450K pages for educational value, trained a small
                  regressor on those labels and kept pages scoring ≥ 3 (~1.3T tokens), substantially improving
                  knowledge/reasoning benchmarks such as MMLU and ARC. DCLM (Li et al., 2024) reached similar conclusions
                  with a fastText classifier, training a 7B model to 64% 5-shot MMLU on 2.6T tokens.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the 7-stage pipeline diagram left to right: raw web archives (WARC) are parsed to plain text,
                filtered by fastText language ID and cheap Gopher/C4 heuristics, deduplicated with MinHash LSH and
                suffix-array exact-substring checks, scored by a learned quality classifier (FineWeb-Edu or DCLM),
                decontaminated against benchmark n-grams, and finally combined according to domain weights.
              </p>
              <p>
                Why do we need exact-substring deduplication <em>after</em> MinHash? Because a unique article can still
                embed a boilerplate footer repeated 60,000 times across the web (Lee et al. found a single 61-word
                sentence repeated over 60,000 times in C4). Always run decontamination <em>after</em> quality filtering:
                quality classifiers love exam-like prose and will otherwise pull test questions straight into training.
              </p>
            </>
          ),
          references: [
            {
              label: 'Deduplicating Training Data Makes Language Models Better',
              authors: 'Lee et al.',
              venue: 'ACL',
              year: 2022,
            },
            {
              label: 'DataComp-LM: In search of the next generation of training sets for language models',
              authors: 'Li et al.',
              venue: 'NeurIPS (Datasets & Benchmarks)',
              year: 2024,
            },
          ],
        },
        {
          id: 'doremi-regmix-domain-mixing',
          title: 'Domain Mixing: DoReMi Group-DRO Reweighting vs. RegMix Regression',
          subtitle: 'Stage 3/5 · Learning mixture weights α over domains with small proxy models',
          tag: 'Mechanism · Data Mixtures',
          fragments: 1,
          takeaway:
            'DoReMi trains a small proxy model with Group DRO, multiplicatively upweighting domains where the proxy lags a reference model most; RegMix trains hundreds of tiny models on random mixtures and fits a regressor from mixture to loss. Both transfer weights found at small scale to large training runs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="DoReMi: Group-DRO Domain Reweighting (Xie et al., NeurIPS 2023)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Group-DRO minimax objective over domain weights α ∈ Δ^k',
                    tex: '\\min_{\\theta} \\max_{\\alpha \\in \\Delta^k} \\sum_{i=1}^{k} \\alpha_i \\Big[ \\mathcal{L}_i(\\theta) - \\mathcal{L}_i(\\theta_{\\text{ref}}) \\Big]',
                    note: 'Group DRO (Distributionally Robust Optimization) maximizes worst-case weighted excess loss over the probability simplex Δ^k (α_i ≥ 0, Σ α_i = 1). Subtracting a frozen reference model θ_ref removes irreducible noise.',
                  },
                  {
                    label: '2. Per-domain excess loss on the current batch',
                    tex: '\\lambda_{t,i} = \\max\\!\\Big(\\tfrac{1}{|B_i|}\\textstyle\\sum_{x \\in B_i} \\big[\\ell_\\theta(x) - \\ell_{\\text{ref}}(x)\\big],\\; 0\\Big)',
                    note: 'Clipping at 0 ignores domains where the proxy already matches the reference.',
                  },
                  {
                    label: '3. Exponentiated-gradient update with uniform smoothing',
                    tex: '\\alpha_t^{\\prime} = \\alpha_{t-1} \\odot e^{\\eta \\lambda_t}, \\qquad \\alpha_t = (1 - c)\\,\\frac{\\alpha_t^{\\prime}}{\\sum_i \\alpha_{t,i}^{\\prime}} + c\\,\\mathbf{u}',
                    note: 'c·u mixes a uniform floor (u_i = 1/k) so no domain dies out. Hand trace (before smoothing, c = 0): α = (0.5, 0.5), λ = (0.4, 0.0), η = 1 → α′ = (0.746, 0.500) → α ≈ (0.60, 0.40).',
                  },
                  {
                    label: '4. Transfer: average α_t over training, retrain the large model',
                    tex: '\\bar{\\alpha} = \\frac{1}{T}\\sum_{t=1}^{T} \\alpha_t \\;\\;\\longrightarrow\\;\\; \\text{train 8B model on } \\bar{\\alpha}',
                    note: 'Weights from a 280M proxy improved an 8B model on The Pile, reaching baseline downstream accuracy ~2.6× faster.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    RegMix: Data Mixture as Regression (Liu et al., ICLR 2025)
                  </div>
                  <MathFormula
                    tex="\{(\alpha^{(j)}, \mathcal{L}^{(j)})\}_{j=1}^{512} \xrightarrow{\text{fit}} \hat{f}(\alpha) \approx \mathcal{L}, \qquad \alpha^* = \arg\min_{\alpha \in \Delta^k} \hat{f}(\alpha)"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    512 tiny (1M-parameter) models trained on random mixtures give (mixture, validation-loss) pairs; a
                    regressor (linear or LightGBM) is minimized by simulation, and the top mixture trains a 1B model. It
                    matched or beat human-designed and DoReMi mixtures using a small fraction of the search compute,
                    relying on the assumption that mixture rankings stay stable across scale.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Both methods solve the same chicken-and-egg problem: you cannot afford to grid-search domain weights on a
                70B run, so you learn them with tiny proxy models instead. <strong>DoReMi</strong> uses a single minimax
                run (Group DRO): why subtract a reference model <MathFormula tex="\theta_{\text{ref}}" />? Without it,
                noisy domains (like raw web dumps) always have high loss and would hog all the weight. Excess loss
                targets domains that are <em>still learnable</em>.
              </p>
              <p>
                <strong>RegMix</strong> takes an even simpler route: train 512 tiny 1M-parameter models on random
                mixtures, fit a surrogate regressor <MathFormula tex="\hat{f}(\alpha)" />, and optimize the mixture in
                seconds. Frontier labs then layer <strong>curriculum / annealing</strong> on top — training on a broad
                web mix for most steps and shifting toward high-quality math, code, and curated text during the final
                learning-rate cooldown.
              </p>
            </>
          ),
          references: [
            {
              label: 'DoReMi: Optimizing Data Mixtures Speeds Up Language Model Pretraining',
              authors: 'Xie et al.',
              venue: 'NeurIPS',
              year: 2023,
            },
            {
              label: 'RegMix: Data Mixture as Regression for Language Model Pre-training',
              authors: 'Liu et al.',
              venue: 'ICLR',
              year: 2025,
            },
          ],
        },
        {
          id: 'data-constrained-and-synthetic-data',
          title: 'Running Out of Data: Repetition, Synthetic Data & Model Collapse',
          subtitle: 'Stage 4/5/6 · Data-constrained scaling, rephrasing, textbook-quality synthesis and their failure modes',
          tag: 'SOTA · Data Frontier',
          fragments: 1,
          takeaway:
            'Up to ~4 epochs of repeated data are nearly as good as fresh data, with value decaying toward zero by ~16 epochs; synthetic data (rephrasing, textbooks, verified reasoning traces) extends supply, but training recursively on unfiltered model output collapses distribution tails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Data-Constrained Scaling (Muennighoff et al., NeurIPS 2023)
                  </div>
                  <MathFormula tex="D' = U_D + U_D R^*_D \left(1 - e^{-R_D / R^*_D}\right), \qquad R^*_D \approx 15.4" display />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    <MathFormula tex="U_D" /> unique tokens repeated <MathFormula tex="R_D" /> extra times act like{' '}
                    <MathFormula tex="D'" /> “effective” fresh tokens (<MathFormula tex="R_D^* \approx 15.4" /> is the
                    decay constant). At <MathFormula tex="R_D = 3" /> (4 epochs),{' '}
                    <MathFormula tex="D' \approx U_D(1 + 15.4 \times 0.177) \approx 3.7\,U_D" /> — almost the full 4×.
                    Returns saturate rapidly past ~4 epochs.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Model Collapse (Shumailov et al., Nature 2024)
                  </div>
                  <MathFormula tex="\hat{p}_{g+1} = \text{fit}\big(\text{samples} \sim \hat{p}_g\big) \;\Longrightarrow\; \text{tails of } p_0 \text{ vanish as } g \uparrow" display />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Here <MathFormula tex="p_0" /> is the original real-data distribution and{' '}
                    <MathFormula tex="\hat{p}_g" /> is the generation-<MathFormula tex="g" /> model trained on samples
                    from <MathFormula tex="\hat{p}_{g-1}" />. Each cycle under-samples rare facts and styles, collapsing
                    distribution tails. Mitigations: accumulate real data alongside synthetic, verify outputs, and seed
                    generation from diverse real documents.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Synthetic Pre-Training Data in 2023–2026">
                  Phi-1 (Gunasekar et al., 2023) showed “textbook-quality” synthetic code plus filtered web data lets a
                  1.3B model rival much larger ones on HumanEval; Phi-4 (Abdin et al., 2024) made synthetic data the core of
                  pre-training. WRAP (Maini et al., ACL 2024) rephrases web pages into Wikipedia/QA styles, speeding
                  pre-training. Synthetic data works best when <em>grounded</em> in real seed documents or{' '}
                  <em>verified</em> (unit tests, math checkers).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This slide answers what happens when frontier runs outgrow the supply of clean human text. On the left,
                Muennighoff et al.’s formula shows that repetition is surprisingly forgiving early on: 4 epochs (3 extra
                repeats) deliver roughly 3.7 epochs’ worth of fresh tokens. Only past ~16 epochs does additional
                repetition flatten toward zero marginal value.
              </p>
              <p>
                On the right, synthetic data looks like a tempting escape hatch — and works brilliantly when{' '}
                <em>grounded</em> in real seed pages (like WRAP rephrasing) or <em>verified</em> by unit tests and math
                checkers (like Phi-1/Phi-4). What fails is naive, recursive self-training that replaces real data with
                unfiltered model outputs, causing rare tails to vanish (model collapse). Treat synthetic corpora as a
                targeted supplement and monitor n-gram entropy and embedding diversity continuously.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling Data-Constrained Language Models',
              authors: 'Muennighoff et al.',
              venue: 'NeurIPS',
              year: 2023,
            },
            {
              label: 'AI models collapse when trained on recursively generated data',
              authors: 'Shumailov et al.',
              venue: 'Nature',
              year: 2024,
            },
            {
              label: 'Textbooks Are All You Need',
              authors: 'Gunasekar et al.',
              venue: 'arXiv:2306.11644',
              year: 2023,
            },
            {
              label: 'Rephrasing the Web: A Recipe for Compute and Data-Efficient Language Modeling',
              authors: 'Maini et al.',
              venue: 'ACL',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-data-pipelines',
          title: 'Diagnostic Check: LSH Thresholds & Mixture Weights',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.1.3',
          fragments: 0,
          takeaway:
            'The LSH threshold is set by (1/b)^{1/r}; more rows per band raise it and sharpen the S-curve, while more bands lower it.',
          visual: (
            <CheckQuestion
              scenario="Your MinHash LSH uses 112 hashes as 14 bands × 8 rows. Audits show many template-generated pages with Jaccard ≈ 0.6 slipping through, and you want them caught with high probability while still keeping the same 112 hashes."
              prompt="Which reconfiguration best achieves this, and what is the approximate new candidate probability at s = 0.6?"
              options={[
                {
                  id: 'a',
                  label: '28 bands × 4 rows: threshold ≈ (1/28)^(1/4) ≈ 0.43, raising recall at s = 0.6 to ≈ 0.98',
                  detail: 'Correct: fewer rows per band and more bands lower the threshold. 0.6⁴ = 0.1296; (0.8704)²⁸ ≈ 0.021, so Pr = 1 − (1 − 0.6⁴)²⁸ ≈ 0.98.',
                },
                {
                  id: 'b',
                  label: '7 bands × 16 rows: raising rows per band sharpens the S-curve and catches more s = 0.6 pairs',
                  detail: 'Threshold (1/7)^{1/16} ≈ 0.89 — this catches far fewer pairs at s = 0.6.',
                },
                {
                  id: 'c',
                  label: 'Keep 14 × 8 banding but switch from 5-gram to 50-gram shingles to catch long template runs',
                  detail: 'Longer shingles make Jaccard similarity of templated pages lower, not higher.',
                },
                {
                  id: 'd',
                  label: 'Keep 14 × 8 banding; recall depends only on total hashes k = 112, not how bands are split',
                  detail: 'Banding defines the S-curve; with fixed k it is the primary recall/precision knob.',
                },
              ]}
              correctId="a"
              explanation="Candidate probability is 1 − (1 − s^r)^b. With b = 28, r = 4: s^r = 0.6⁴ = 0.1296, (1 − 0.1296)²⁸ = exp(28 · ln 0.8704) ≈ exp(−3.89) ≈ 0.021, so Pr ≈ 0.98. The original 14 × 8 gives 0.6⁸ = 0.0168 and 1 − 0.9832¹⁴ ≈ 0.21. The cost is more false-positive candidates, which are then verified with exact Jaccard."
            />
          ),
          notes: (
            <>
              <p>
                Section 11.2 now turns from <em>what</em> we train on to <em>how much</em>: how to split a compute budget
                between parameters and tokens, and how to keep a multi-trillion-token run stable.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
