import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, MetricChart, StateTrace } from '@/primitives';

function TokenGranularitySvg() {
  return (
    <svg
      viewBox="0 0 760 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of word-level, character-level, and subword tokenization on the word unfriendliness"
    >
      {/* Word */}
      <rect x="20" y="16" width="720" height="54" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="36" y="40" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Word-Level
      </text>
      <rect x="165" y="25" width="130" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="230" y="46" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--danger)">
        &lt;unk&gt;
      </text>
      <text x="320" y="46" fontSize="11" fill="var(--text-secondary)">
        1 token, but unseen morphological variants collapse to &lt;unk&gt; (|V| explodes &gt; 1M)
      </text>

      {/* Character */}
      <rect x="20" y="80" width="720" height="54" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="36" y="104" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Character-Level
      </text>
      <text x="165" y="110" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        [u][n][f][r][i][e][n][d][l][i][n][e][s][s]
      </text>
      <text x="468" y="110" fontSize="10.5" fill="var(--text-secondary)">
        14 tokens (0% OOV, but 5× seq len → 25× attn!)
      </text>

      {/* Subword */}
      <rect x="20" y="144" width="720" height="56" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="36" y="168" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Subword (BPE)
      </text>
      {[
        { x: 165, w: 54, t: 'un' },
        { x: 226, w: 72, t: 'friend' },
        { x: 305, w: 48, t: 'li' },
        { x: 360, w: 62, t: 'ness' },
      ].map((tok) => (
        <g key={tok.t}>
          <rect x={tok.x} y="154" width={tok.w} height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
          <text x={tok.x + tok.w / 2} y="175" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {tok.t}
          </text>
        </g>
      ))}
      <text x="438" y="175" fontSize="10.5" fill="var(--text-secondary)">
        4 tokens · Open-vocab · Compact |V| (32k–128k)
      </text>
    </svg>
  );
}

const BPE_PYTHON_CODE = `from collections import Counter

def train_bpe(word_freqs: dict[str, int], num_merges: int):
    splits = {w: list(w) + ["</w>"] for w in word_freqs}
    merges = []
    for _ in range(num_merges):
        pairs = Counter()
        for w, freq in word_freqs.items():
            syms = splits[w]
            for a, b in zip(syms, syms[1:]):
                pairs[(a, b)] += freq
        if not pairs:
            break
        best_a, best_b = max(pairs, key=pairs.get)
        merges.append((best_a, best_b))
        merged = best_a + best_b
        for w, syms in splits.items():
            out, i = [], 0
            while i < len(syms):
                if i < len(syms) - 1 and syms[i] == best_a and syms[i+1] == best_b:
                    out.append(merged); i += 2
                else:
                    out.append(syms[i]); i += 1
            splits[w] = out
    return merges`;

export const subwordAlgorithmsTopic: Topic = {
  id: 'subword-algorithms-bpe-wordpiece-unigram',
  number: '2.1',
  title: 'Subword Algorithms: BPE, WordPiece & Unigram LM',
  summary:
    'Solve the out-of-vocabulary vs. sequence-length tradeoff using data-driven subwords, trace greedy BPE merges and rank-ordered inference, and contrast WordPiece PMI scoring with SentencePiece Unigram pruning.',
  status: 'ready',
  sections: [
    {
      id: 'oov-vs-sequence-length',
      number: '2.1.1',
      title: 'The OOV & Sequence-Length Dilemma',
      depth: 'concept',
      summary:
        'Why neither whole-word dictionaries nor raw character streams scale for modern neural language models.',
      terms: [
        'subword tokenization',
        'out-of-vocabulary (OOV)',
        'pre-tokenization',
        'fertility',
        'compression ratio',
      ],
      slides: [
        {
          id: 'tok-motivating-vocab',
          title: 'Between Words and Characters: Why Tokenization Shapes Everything',
          subtitle: 'Subword tokenizers balance vocabulary memory against Transformer sequence length.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'Subwords keep common words intact as 1 token while gracefully decomposing rare words, typos, and morphology into reusable pieces.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: The Two Impossible Extremes
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Zipf&apos;s and Heaps&apos; laws proved that word vocabularies never close. If you cap a word table at
                  50,000 words, unseen derivatives like <span className="mono">unfriendliness</span> turn into{' '}
                  <span className="mono">&lt;unk&gt;</span>. If you drop down to characters, a 1,000-word essay becomes
                  5,500 tokens—making quadratic self-attention <span className="mono">5.5² ≈ 30×</span> slower!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Core Tokenization Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Vocabulary Size (|V|):</strong> Number of discrete token IDs mapped to rows in the embedding matrix <span className="mono">E ∈ ℝ^(|V|×d)</span>.</li>
                      <li><strong>Pre-tokenization:</strong> Regex rule splitting raw text into coarse chunks (words, spaces, punctuation, digits) before subword merging.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Quality Metrics
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Fertility:</strong> Average subword tokens per linguistic word (ideal ≈ 1.0–1.4; &gt;4.0 hurts context budget).</li>
                      <li><strong>OOV Rate:</strong> Fraction of tokens mapped to <span className="mono">&lt;unk&gt;</span> (0.0% with byte fallback).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Every subword algorithm splits into two distinct phases: <strong>training</strong> (learning a fixed merge
              table or subword lexicon of size <span className="mono">|V|</span> from a representative corpus) and{' '}
              <strong>inference/encoding</strong> (deterministically segmenting new text using those learned rules).
            </p>
          ),
        },
        {
          id: 'tok-granularity-diagram',
          title: 'Visualizing Word vs. Character vs. Subword Tradeoffs',
          subtitle: 'Embedding table size vs. sequence length and quadratic attention cost.',
          tag: 'Tradeoffs',
          takeaway: 'Subwords sit at the Pareto frontier: ~32k–128k vocabulary size keeps sequence length ~1.25× word count with near-zero OOV.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TokenGranularitySvg />
              <MetricChart
                title="Relative Attention Compute O(T²) per 1,000 English Words"
                defaultScale="log"
                items={[
                  { label: 'Word-Level (1,000 tok)', value: 1.0, displayValue: '1.0× (breaks on OOV)', tone: 'danger' },
                  { label: 'Subword 128k BBPE (~1,280 tok)', value: 1.64, displayValue: '1.6× (0% OOV)', tone: 'ok' },
                  { label: 'Subword 32k BPE (~1,420 tok)', value: 2.02, displayValue: '2.0× (0% OOV)', tone: 'accent' },
                  { label: 'Character / UTF-8 Bytes (~5,400 tok)', value: 29.16, displayValue: '29.2× attn FLOPs!', tone: 'warn' },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Look closely at the embedding matrix cost too: with hidden dimension <span className="mono">d = 4096</span>{' '}
              and <span className="mono">|V| = 128,256</span> (Llama-3), the input embedding + untied output LM head
              consume <span className="mono">2 × 128,256 × 4096 ≈ 1.05 billion parameters</span>! Increasing{' '}
              <span className="mono">|V|</span> shrinks sequence length <span className="mono">T</span>, but bloats
              softmax and embedding memory.
            </p>
          ),
        },
        {
          id: 'tok-worked-comparison',
          title: 'Worked Example: Segmenting "unbelievable preprocessing 2026"',
          subtitle: 'Observing how word, character, and subword regimes handle prefixes, compounds, and numbers.',
          tag: 'Worked Example',
          takeaway: 'Subwords preserve frequent roots ("believe", "process") while splitting rare prefixes/suffixes ("un", "pre", "able", "ing") and digits.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Input: &ldquo;unbelievable preprocessing 2026&rdquo;</div>
              <table className="data-table" style={{ fontSize: '0.79rem', width: '100%' }}>
                <thead>
                  <tr>
                    <th>Scheme</th>
                    <th>Token Sequence</th>
                    <th>Token Count</th>
                    <th>Failure / Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Word (|V|=30k)</strong></td>
                    <td className="mono">[unbelievable, &lt;unk&gt;, &lt;unk&gt;]</td>
                    <td className="mono">3</td>
                    <td style={{ color: 'var(--danger)' }}>Loses &ldquo;preprocessing&rdquo; &amp; &ldquo;2026&rdquo; completely!</td>
                  </tr>
                  <tr>
                    <td><strong>Character</strong></td>
                    <td className="mono">[u,n,b,e,l,…, ,2,0,2,6]</td>
                    <td className="mono">31</td>
                    <td style={{ color: 'var(--warn)' }}>Lossless, but 10× longer sequence</td>
                  </tr>
                  <tr>
                    <td><strong>Subword (GPT-4o / Llama-3)</strong></td>
                    <td className="mono">[un, believ, able, _pre, processing, _202, 6]</td>
                    <td className="mono">7</td>
                    <td style={{ color: 'var(--ok)' }}>Meaningful roots + lossless digits</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Notice how <span className="mono">_202</span> + <span className="mono">6</span> splits a 4-digit year in
              GPT-4o/Llama-3 (which cap digit chunks at 3 digits via regex pre-tokenization). We will examine why that
              3-digit rule vs. 1-digit splitting affects arithmetic reasoning later in Section 2.2.2!
            </p>
          ),
        },
        {
          id: 'tok-intro-check',
          title: 'Retrieval Check: Subword Vocabulary & Compute Tradeoffs',
          subtitle: 'Verify the relationship between vocabulary size, sequence length, and embedding parameter budget.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You upgrade an LLM tokenizer from |V| = 32,000 to |V| = 256,000 while keeping model width d = 4096 fixed. What is the direct architectural consequence?"
              scenario="Assume an untied input embedding matrix and output LM head projection."
              options={[
                {
                  id: 'a',
                  label: 'Average token sequence length T increases because larger vocabularies split words finer.',
                  detail: 'Opposite: larger vocabularies absorb more full words and multi-char stems, shortening T.',
                },
                {
                  id: 'b',
                  label: 'The model becomes completely unable to handle unseen words without <unk>.',
                  detail: 'Byte-level BPE with 256 base bytes remains 0% OOV regardless of |V| >= 256.',
                },
                {
                  id: 'c',
                  label: 'Self-attention FLOPs increase quadratically across every transformer block.',
                  detail: 'Attention scales as O(T²), which actually decreases when larger |V| compresses text into fewer tokens T.',
                },
                {
                  id: 'd',
                  label: 'Sequence length T drops (especially on non-English text), but embedding + LM-head parameters jump by ~1.83B parameters and rare tokens receive sparser gradient updates.',
                  detail: '2 × (256,000 - 32,000) × 4096 ≈ 1.835B extra weights, plus softmax normalization over 8× more classes.',
                },
              ]}
              correctId="d"
              explanation="Adding 224,000 vocabulary entries with d = 4096 adds 2 × 224,000 × 4096 ≈ 1.835 billion parameters across the embedding table and output LM head, and forces every output logit step to normalize a 256k-way softmax—even though shorter sequences T speed up attention."
            />
          ),
          notes: (
            <p>
              This exact tradeoff explains why Gemma-2 (256k) shines on multilingual compression while Llama-3 settled at
              128k and smaller edge models often prefer 32k–64k vocabularies.
            </p>
          ),
        },
      ],
    },
    {
      id: 'bpe-worked-merge-trace',
      number: '2.1.2',
      title: 'Byte-Pair Encoding (BPE) Worked Merge Trace',
      depth: 'mechanism',
      summary:
        'Bottom-up frequency-based BPE training, step-by-step corpus merge trace, and why inference MUST replay merge ranks in learned order.',
      terms: [
        'Byte-Pair Encoding (BPE)',
        'merge rule',
        'merge rank priority',
        'end-of-word symbol </w>',
      ],
      slides: [
        {
          id: 'bpe-primer',
          title: 'How BPE Compresses Text Bottom-Up',
          subtitle: 'Adapted from Gage (1994) data compression to neural NLP by Sennrich et al. (2016).',
          tag: 'Algorithm',
          takeaway: 'BPE iteratively replaces the single most frequent adjacent pair (a, b) with a new symbol ab until |V| reaches the target merge budget.',
          visual: (
            <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                Three-Step BPE Training Loop
              </div>
              <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                <li>
                  <strong>Initialize:</strong> Split pre-tokenized words into base characters (or UTF-8 bytes) plus an
                  end-of-word boundary marker (<span className="mono">&lt;/w&gt;</span> or leading space{' '}
                  <span className="mono">Ġ</span>) so merges never cross word boundaries.
                </li>
                <li>
                  <strong>Count &amp; Merge:</strong> Count all adjacent symbol pairs weighted by word frequency; pick the
                  pair <span className="mono">(a*, b*)</span> with maximum count and fuse every occurrence into{' '}
                  <span className="mono">a*b*</span>. Record <span className="mono">(a*, b*)</span> as merge rank{' '}
                  <span className="mono">r</span>.
                </li>
                <li>
                  <strong>Repeat:</strong> Run <span className="mono">K</span> merge steps until{' '}
                  <span className="mono">|V| = |V_base| + K</span>.
                </li>
              </ol>
            </div>
          ),
          notes: (
            <p>
              Why keep the boundary marker (<span className="mono">&lt;/w&gt;</span> in Sennrich 2016 or{' '}
              <span className="mono">Ġ</span> in GPT-2)? Without it, the suffix <span className="mono">est</span> at the
              end of <span className="mono">newest</span> would look identical to the stem <span className="mono">est</span>{' '}
              inside <span className="mono">estimate</span>, losing morphological position information and making
              detokenization ambiguous!
            </p>
          ),
        },
        {
          id: 'bpe-state-trace',
          title: 'Worked Merge Trace: "low (5), lower (2), newest (6), widest (3)"',
          subtitle: 'Step through the exact pair frequency updates and vocabulary merges.',
          tag: 'Trace',
          takeaway: 'Early merges lock onto frequent inflectional endings ("e+s -> es", "es+t -> est", "est+</w> -> est</w>") before merging whole stems.',
          visual: (
            <StateTrace
              title="BPE Greedy Merge Trace (Classic Sennrich Corpus)"
              columns={['Corpus / Pair State', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Init',
                  summary: 'Base characters + </w>; total base vocab = 11 symbols.',
                  status: 'normal',
                  state: {
                    'Corpus state': 'l o w </w> (5), l o w e r </w> (2), n e w e s t </w> (6), w i d e s t </w> (3)',
                    'Top pair counts': '(e, s): 9, (s, t): 9, (t, </w>): 9, (l, o): 7, (o, w): 7',
                    'Next merge': 'e + s → es (tie broken deterministically)',
                  },
                },
                {
                  label: 'Merge 1: es',
                  summary: 'Merged (e, s) -> es across newest(6) and widest(3) = 9 occurrences.',
                  status: 'ok',
                  state: {
                    'Corpus state': 'l o w </w> (5), l o w e r </w> (2), n e w es t </w> (6), w i d es t </w> (3)',
                    'Top pair counts': '(es, t): 9, (t, </w>): 9, (l, o): 7, (o, w): 7, (n, e): 6',
                    'Next merge': 'es + t → est',
                  },
                },
                {
                  label: 'Merge 2: est',
                  summary: 'Merged (es, t) -> est (count 9).',
                  status: 'ok',
                  state: {
                    'Corpus state': 'l o w </w> (5), l o w e r </w> (2), n e w est </w> (6), w i d est </w> (3)',
                    'Top pair counts': '(est, </w>): 9, (l, o): 7, (o, w): 7, (n, e): 6, (e, w): 6',
                    'Next merge': 'est + </w> → est</w>',
                  },
                },
                {
                  label: 'Merge 3: est</w>',
                  summary: 'Suffix + word-end fused! Notice "est</w>" will never match mid-word "est".',
                  status: 'ok',
                  state: {
                    'Corpus state': 'l o w </w> (5), l o w e r </w> (2), n e w est</w> (6), w i d est</w> (3)',
                    'Top pair counts': '(l, o): 7, (o, w): 7, (n, e): 6, (e, w): 6, (w, est</w>): 6',
                    'Next merge': 'l + o → lo',
                  },
                },
                {
                  label: 'Merge 4: lo & 5: low',
                  summary: 'Two merges fuse "l+o" (7) then "lo+w" (7) into stem "low" shared by "low" and "lower".',
                  status: 'ok',
                  state: {
                    'Corpus state': 'low </w> (5), low e r </w> (2), n e w est</w> (6), w i d est</w> (3)',
                    'Top pair counts': '(n, e): 6, (e, w): 6, (w, est</w>): 6, (low, </w>): 5',
                    'Next merge': 'n + e → ne (then ne + w → new, new + est</w> → newest</w>)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look at Merge 4 &amp; 5: both <span className="mono">low</span> and <span className="mono">lower</span>{' '}
              share the stem <span className="mono">low</span>. When an unseen word <span className="mono">lowest</span>{' '}
              arrives at test time, BPE splits it cleanly into <span className="mono">[low, est&lt;/w&gt;]</span>!
            </p>
          ),
        },
        {
          id: 'bpe-code-walkthrough',
          title: 'Code Walkthrough: BPE Training Loop',
          subtitle: 'Counting weighted adjacent pairs and updating split lists in Python.',
          tag: 'Implementation',
          takeaway: 'Real BPE engines (HuggingFace tokenizers / tiktoken) maintain an inverted index + priority heap for O(N log |V|) training instead of rescanning all words.',
          visual: (
            <CodeWalkthrough
              title="Reference BPE Trainer (Weighted Adjacent Pair Merges)"
              filename="train_bpe.py"
              language="python"
              code={BPE_PYTHON_CODE}
              steps={[
                {
                  title: 'Character + </w> initialization',
                  lines: [4, 5],
                  explanation: 'Each unique pre-tokenized word maps to its character list plus </w>; merges records the ordered merge priority.',
                  tag: 'Init',
                },
                {
                  title: 'Weighted bigram counting',
                  lines: [7, 8, 9, 10, 11],
                  explanation: 'Multiply each adjacent symbol pair by word frequency instead of scanning raw corpus text repeatedly.',
                  tag: 'Count',
                },
                {
                  title: 'Greedy argmax selection',
                  lines: [14, 15, 16],
                  explanation: 'Pick the single highest-frequency pair and append it to the ordered merge list.',
                  tag: 'Select',
                },
                {
                  title: 'Left-to-right non-overlapping rewrite',
                  lines: [17, 18, 19, 20, 21, 22, 23, 24],
                  explanation: 'When merging (a, a) on "aaa", left-to-right scan produces [aa, a] deterministically (i += 2 skips the consumed pair).',
                  tag: 'Apply',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Note line 21: scanning left-to-right on <span className="mono">a a a</span> with merge{' '}
              <span className="mono">(a, a) → aa</span> yields <span className="mono">[aa, a]</span>, never{' '}
              <span className="mono">[a, aa]</span>. Consistency between training and inference rewrite direction is
              critical.
            </p>
          ),
        },
        {
          id: 'bpe-inference-rank-trap',
          title: 'Inference Trap: Rank-Ordered Merge Replay vs. Longest-Match',
          subtitle: 'Why BPE encoding is NOT greedy longest-substring matching.',
          tag: 'Internals',
          takeaway: 'At inference, BPE must repeatedly merge the pair with the LOWEST merge rank (earliest learned rule) present in the current word.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderLeft: '4px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Correct BPE Inference (Lowest Merge Rank)
                </div>
                <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose merge ranks are: <strong>#1</strong> <span className="mono">(t, h) → th</span>,{' '}
                  <strong>#2</strong> <span className="mono">(e, r) → er</span>, <strong>#3</strong>{' '}
                  <span className="mono">(h, e) → he</span>, <strong>#4</strong> <span className="mono">(th, er) → ther</span>.
                  <br />
                  Encode <span className="mono">t h e r</span>:
                </p>
                <div className="mono" style={{ fontSize: '0.78rem', background: 'var(--bg-code)', padding: '0.45rem', borderRadius: 'var(--radius-xs)' }}>
                  [t, h, e, r] → (#1) [th, e, r] → (#2) [th, er] → (#4) [ther]
                </div>
              </div>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Wrong Heuristic (Greedy Left-to-Right Pair / Overlap)
                </div>
                <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  If you instead had <span className="mono">he</span> (rank #3) and picked an arbitrary substring like{' '}
                  <span className="mono">he</span> first, you would get <span className="mono">[t, he, r]</span>—blocking{' '}
                  <span className="mono">th + er</span> completely!
                </p>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                  This is also why BPE encoding can produce <em>multiple</em> tokenizations for the same string if
                  spaces/prompts split differently (e.g., <span className="mono">&ldquo;123&rdquo;</span> vs.{' '}
                  <span className="mono">&ldquo;12&rdquo; + &ldquo;3&rdquo;</span> — known as <strong>token boundary healing</strong>!).
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Token boundary healing</strong> is a famous LLM inference gotcha: if a prompt ends mid-word with{' '}
              <span className="mono">&ldquo;http:&rdquo;</span>, the tokenizer emits <span className="mono">[&ldquo;http&rdquo;, &ldquo;:&rdquo;]</span>,
              even though in training <span className="mono">&ldquo;http://&rdquo;</span> was one single token! Next-token
              prediction over <span className="mono">&ldquo;:&rdquo;</span> then looks out-of-distribution unless you back
              up and re-tokenize the boundary.
            </p>
          ),
        },
      ],
    },
    {
      id: 'wordpiece-and-unigram',
      number: '2.1.3',
      title: 'WordPiece & Unigram LM (SentencePiece)',
      depth: 'mechanism',
      summary:
        'Mutual-information likelihood scoring in WordPiece (BERT) vs. top-down probabilistic pruning and Viterbi segmentation in Unigram LM.',
      terms: [
        'WordPiece',
        'Unigram Language Model',
        'SentencePiece',
        'Viterbi segmentation',
        'subword regularization',
        'BPE-dropout',
      ],
      slides: [
        {
          id: 'wp-unigram-primer',
          title: 'Beyond Raw Pair Counts: Likelihood & Top-Down Pruning',
          subtitle: 'How WordPiece (BERT) and Unigram LM (T5/Llama-1/XLNet) differ from BPE.',
          tag: 'Comparison',
          fragments: 2,
          takeaway: 'BPE and WordPiece build vocabularies bottom-up by merging; Unigram LM shrinks an oversized vocabulary top-down by pruning.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1}>
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    WordPiece (Schuster &amp; Nakajima 2012; BERT)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    <li><strong>Training:</strong> Bottom-up like BPE, but scores merges by <em>pointwise mutual information</em> (how much more often <span className="mono">xy</span> occurs together than by chance).</li>
                    <li><strong>Inference:</strong> Does NOT store merge ranks—uses fast <strong>greedy longest-match-first</strong> prefix scanning (<span className="mono">##</span> marks non-initial pieces).</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Unigram LM / SentencePiece (Kudo 2018; T5, Gemma)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    <li><strong>Training:</strong> Starts with a huge seed vocabulary (e.g., 1M substrings), runs EM to estimate unigram probs <span className="mono">P(x)</span>, and deletes the bottom 10–20% whose removal hurts corpus log-likelihood least.</li>
                    <li><strong>Inference:</strong> Uses <strong>Viterbi DP</strong> to find the highest-probability segmentation <span className="mono">∏ P(x_i)</span>—or samples alternatives!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Clarification on terminology: <strong>SentencePiece</strong> is an open-source software library (treating
              whitespace explicitly as <span className="mono">▁</span>, <span className="mono">U+2581</span>, so no
              language-specific pre-tokenizer is required) that implements <em>both</em> BPE and Unigram LM. T5 and
              Albert use SentencePiece-Unigram, while Llama-1/2 used SentencePiece-BPE.
            </p>
          ),
        },
        {
          id: 'bpe-wp-unigram-math',
          title: 'Formal Objectives: BPE vs. WordPiece vs. Unigram LM',
          subtitle: 'Comparing merge/prune scoring criteria and inference algorithms side by side.',
          tag: 'Mathematics',
          takeaway: 'WordPiece divides joint count by marginal product freq(x)·freq(y) so common letters do not dominate merges unfairly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>BPE Score</div>
                  <MathFormula display tex="\text{score}(x,y) = \text{freq}(xy)" />
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Direction: Bottom-up. Inference: Lowest merge-rank replay.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>WordPiece Score</div>
                  <MathFormula display tex="\text{score}(x,y) = \frac{\text{freq}(xy)}{\text{freq}(x)\cdot\text{freq}(y)}" />
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Direction: Bottom-up. Inference: Greedy longest-prefix match.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Unigram LM Objective</div>
                  <MathFormula display tex="\mathbf{x}^* = \arg\max_{\mathbf{x}\in S(X)} \prod_{i=1}^{M} P(x_i)" />
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Direction: Top-down pruning by <span className="mono">Δℒ</span>. Inference: Viterbi DP.
                  </div>
                </div>
              </div>
              <div className="panel-box">
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Why WordPiece divides by freq(x)·freq(y):</strong> In raw BPE, <span className="mono">(t, h)</span>{' '}
                  wins simply because <span className="mono">t</span> and <span className="mono">h</span> are everywhere.
                  WordPiece asks: <em>Given how often x and y occur separately, is xy surprisingly cohesive?</em> That
                  favors rare but tightly bound pairs like <span className="mono">(q, u)</span> early!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              In Unigram LM, each candidate token <span className="mono">v</span> in the seed dictionary is evaluated by
              recomputing the corpus marginal likelihood <span className="mono">ℒ = ∑ log(∑_&#123;x∈S(X)&#125; P(x))</span>{' '}
              without <span className="mono">v</span>. Tokens whose loss drop <span className="mono">Δℒ</span> is tiny
              (because other subwords cover them cleanly) get pruned first.
            </p>
          ),
        },
        {
          id: 'unigram-worked-viterbi',
          title: 'Worked Example: Unigram Viterbi Split & Subword Regularization',
          subtitle: 'Scoring competing segmentations of "unfair" and sampling alternatives to prevent overfitting.',
          tag: 'Worked Example',
          takeaway: 'Because Unigram assigns probabilities to subwords, a single word has a distribution over multiple valid segmentations.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Unigram Lexicon Probabilities for &ldquo;unfair&rdquo;</div>
              <div className="mono" style={{ fontSize: '0.77rem', marginBottom: '0.55rem', color: 'var(--text-muted)' }}>
                P(un)=0.04, P(fair)=0.03, P(u)=0.06, P(n)=0.08, P(f)=0.05, P(air)=0.02, P(unfair)=0.0005
              </div>
              <table className="data-table" style={{ fontSize: '0.79rem', width: '100%' }}>
                <thead>
                  <tr>
                    <th>Candidate Segmentation</th>
                    <th>Product Probability ∏ P(x_i)</th>
                    <th>∑ log P(x_i)</th>
                    <th>Viterbi Choice</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">[un, fair]</td>
                    <td className="mono">0.04 × 0.03 = 0.00120</td>
                    <td className="mono">-6.725</td>
                    <td style={{ color: 'var(--ok)', fontWeight: 700 }}>Winner!</td>
                  </tr>
                  <tr>
                    <td className="mono">[unfair]</td>
                    <td className="mono">0.00050</td>
                    <td className="mono">-7.601</td>
                    <td>#2</td>
                  </tr>
                  <tr>
                    <td className="mono">[un, f, air]</td>
                    <td className="mono">0.04 × 0.05 × 0.02 = 0.00004</td>
                    <td className="mono">-10.127</td>
                    <td>#3</td>
                  </tr>
                </tbody>
              </table>
              <div style={{ marginTop: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                <strong>Subword Regularization (Kudo 2018 / BPE-dropout):</strong> During training, occasionally sampling{' '}
                <span className="mono">[un, f, air]</span> instead of always picking <span className="mono">[un, fair]</span>{' '}
                teaches models character-level composition and boosts robustness on typos and NMT!
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how <span className="mono">[un, fair]</span> beats the single token <span className="mono">[unfair]</span>{' '}
              if <span className="mono">unfair</span> is rare in the lexicon—unless <span className="mono">P(unfair) &gt; 0.0012</span>.
              During inference, deterministic Viterbi always picks the max-likelihood path; during training, stochastic
              sampling (controlled by temperature <span className="mono">α</span>) regularizes the encoder.
            </p>
          ),
        },
        {
          id: 'wp-unigram-check',
          title: 'Retrieval Check: BPE vs. WordPiece vs. Unigram',
          subtitle: 'Identify the structural and algorithmic differences across the big three subword families.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which property uniquely distinguishes Unigram LM (SentencePiece) from standard greedy BPE?"
              scenario="Comparing vocabulary construction and inference-time segmentation."
              options={[
                {
                  id: 'a',
                  label: 'Unigram LM can only encode English ASCII characters and emits <unk> on UTF-8.',
                  detail: 'SentencePiece supports full Unicode and optional byte fallback.',
                },
                {
                  id: 'b',
                  label: 'Unigram LM builds its vocabulary top-down via likelihood pruning and decodes via Viterbi probabilities, naturally supporting stochastic subword sampling.',
                  detail: 'Exactly: probabilistic lexicon + Viterbi/EM.',
                },
                {
                  id: 'c',
                  label: 'Unigram LM merges pairs strictly by raw adjacency frequency freq(x, y).',
                  detail: 'That is BPE.',
                },
                {
                  id: 'd',
                  label: 'Unigram LM uses greedy longest-prefix matching with ## continuation markers.',
                  detail: 'That is WordPiece (BERT).',
                },
              ]}
              correctId="b"
              explanation="Standard BPE merges bottom-up by raw frequency and replays merge ranks; WordPiece merges bottom-up by pointwise mutual information and encodes via greedy longest-match; Unigram LM starts with a large seed lexicon, prunes tokens minimizing likelihood drop via EM, and segments via Viterbi."
            />
          ),
          notes: (
            <p>
              With the three core subword algorithms clear, let&apos;s inspect what happens when byte-level BPE hits
              global scripts, math problems, and chat control tokens.
            </p>
          ),
        },
      ],
    },
  ],
};
