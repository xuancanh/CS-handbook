import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { EntropyRateUniversalLzLab } from './labs/EntropyRateUniversalLzLab';

const PYTHON_LZ77_LZW_CODE = `def lz77_encode(data: bytes, win: int = 32768) -> list[tuple]:
    tokens, i = [], 0
    while i < len(data):
        best_dist, best_len = 0, 0
        start = max(0, i - win)
        for j in range(start, i):  # Production uses hash chains, not O(win) scan
            length = 0
            while i + length < len(data) and data[j + length] == data[i + length]:
                length += 1
            if length >= 3 and length > best_len:
                best_dist, best_len = i - j, length
        if best_len >= 3:
            tokens.append(("MATCH", best_dist, best_len))
            i += best_len
        else:
            tokens.append(("LIT", data[i]))
            i += 1
    return tokens

def lzw_encode(text: str) -> list[int]:
    table = {chr(i): i for i in range(256)}  # Pre-seed all 256 single bytes
    next_code, w, out = 256, "", []
    for ch in text:
        wc = w + ch
        if wc in table:
            w = wc
        else:
            out.append(table[w])               # Emit prefix code ONLY (no extra literal!)
            if next_code < 4096:               # 12-bit cap (GIF / compress)
                table[wc] = next_code
                next_code += 1
            w = ch
    if w: out.append(table[w])
    return out`;

const PYTHON_PROD_TELEMETRY_CODE = `import math
from collections import Counter

def empirical_entropy_rates(data: bytes) -> tuple[float, float, float]:
    n = len(data)
    h0 = -sum((c / n) * math.log2(c / n) for c in Counter(data).values())
    # Order-1 conditional entropy H(X_t | X_{t-1})
    pairs = Counter(zip(data, data[1:]))
    prev_counts = Counter(data[:-1])
    h1 = -sum((cnt / (n - 1)) * math.log2(cnt / prev_counts[a]) for (a, _), cnt in pairs.items())
    # Order-2 conditional entropy H(X_t | X_{t-2}, X_{t-1})
    triples = Counter(zip(data, data[1:], data[2:]))
    ctx2 = Counter(zip(data[:-1], data[1:]))
    h2 = -sum((cnt / (n - 2)) * math.log2(cnt / ctx2[(a, b)]) for (a, b, _), cnt in triples.items())
    return h0, h1, h2

def llm_loss_to_bpb(loss_nats_per_token: float, num_tokens: int, utf8_bytes: int) -> float:
    # Tokenizer-independent Shannon BPB: total cross-entropy bits / raw UTF-8 bytes
    total_bits = num_tokens * (loss_nats_per_token / math.log(2))
    return total_bits / utf8_bytes

def zstd_dict_roi(msg_bytes: int, cold_bpb: float, dict_bpb: float, msgs_per_sec: int) -> float:
    saved_bytes_per_msg = msg_bytes * (cold_bpb - dict_bpb) / 8.0
    egress_mb_saved_per_sec = (saved_bytes_per_msg * msgs_per_sec) / 1e6
    return egress_mb_saved_per_sec  # Compare against ~112 KB ZSTD_CDict RAM footprint`;

function Lz77VsLzwSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between LZ77 sliding window distance-length back-references and LZ78 or LZW explicit prefix trie integer code dictionaries"
    >
      {/* Left: LZ77 */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. LZ77 Sliding Window (gzip, zstd, LZ4)
      </text>
      <text x="30" y="47" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Implicit dictionary = last W bytes in RAM (32 KiB – 128 MiB)
      </text>

      {/* Window boxes */}
      <rect x="30" y="64" width="218" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="139" y="81" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Search Buffer (History W)
      </text>
      <text x="139" y="97" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        ... "status":"ok","svc":"auth"
      </text>

      <rect x="256" y="64" width="128" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="320" y="81" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Lookahead
      </text>
      <text x="320" y="97" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        "status":"ok"
      </text>

      <rect x="30" y="122" width="354" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="44" y="141" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Emits (distance=26, length=13) + Literal Bytes
      </text>
      <text x="44" y="159" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Decoder needs ZERO hash table—just memcpy from ring buffer!
      </text>
      <text x="44" y="172" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        zstd pairs LZ77 matches with FSE/tANS entropy coding (1.2 GB/s).
      </text>

      {/* Right: LZ78 / LZW */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="31" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        B. LZ78 / LZW Explicit Trie (GIF, TIFF, compress)
      </text>
      <text x="436" y="47" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Explicit prefix trie indexed by integer codes 0..4095
      </text>

      <rect x="436" y="64" width="354" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="450" y="81" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        LZW Trick: pre-seed 0..255 with single bytes!
      </text>
      <text x="450" y="97" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        Emit ONLY code w (12b) — infer next byte from next token!
      </text>

      <rect x="436" y="122" width="354" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="450" y="141" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Trade-Off: Fixed Table Cap &amp; Pointer Chasing
      </text>
      <text x="450" y="159" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Once 4096 entries fill up, LZW freezes or flushes (CLEAR code).
      </text>
      <text x="450" y="172" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Decoder must rebuild same dictionary table (slower than LZ77).
      </text>
    </svg>
  );
}

function BwtMtfPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="bzip2 pipeline transforming raw input via Burrows-Wheeler Transform context sorting, Move-to-Front index collapse, Zero Run-Length Encoding, and Huffman or ANS coding"
    >
      <defs>
        <marker id="bwt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Block-Sorting Context Pipeline (bzip2): Zero-Loss Rearrangement Before Entropy Coding
      </text>

      {[
        {
          x: 28,
          w: 170,
          title: '1. Input Block',
          line1: '"BANANA$"',
          line2: 'Scattered contexts',
          tone: 'var(--text)',
          fill: 'var(--bg-subtle)',
          border: 'var(--border-strong)',
        },
        {
          x: 222,
          w: 180,
          title: '2. BWT Sort',
          line1: 'L = "BNN$AAA"',
          line2: 'Same right-ctx grouped!',
          tone: 'var(--accent)',
          fill: 'var(--accent-soft)',
          border: 'var(--accent)',
        },
        {
          x: 426,
          w: 174,
          title: '3. MTF + RLE0',
          line1: '[2,3,0,3,3,0,0]',
          line2: 'Runs collapse to zeros',
          tone: 'var(--purple)',
          fill: 'var(--purple-soft)',
          border: 'var(--purple)',
        },
        {
          x: 624,
          w: 168,
          title: '4. Huffman / ANS',
          line1: 'Skewed 0-heavy PMF',
          line2: 'Approaches H(𝒳)!',
          tone: 'var(--ok)',
          fill: 'var(--ok-soft)',
          border: 'var(--ok)',
        },
      ].map((box, idx) => (
        <g key={box.title}>
          <rect x={box.x} y="52" width={box.w} height="92" rx="8" fill={box.fill} stroke={box.border} strokeWidth="1.6" />
          <text x={box.x + box.w / 2} y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fill={box.tone}>
            {box.title}
          </text>
          <text x={box.x + box.w / 2} y="98" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {box.line1}
          </text>
          <text x={box.x + box.w / 2} y="122" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {box.line2}
          </text>
          {idx < 3 && (
            <line
              x1={box.x + box.w + 2}
              y1="98"
              x2={box.x + box.w + 20}
              y2="98"
              stroke="var(--accent)"
              strokeWidth="1.8"
              markerEnd="url(#bwt-arr)"
            />
          )}
        </g>
      ))}

      <text x="410" y="169" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Key Insight: BWT changes ZERO symbol frequencies (H(X₁) unchanged), yet turns global Markov context into local runs!
      </text>
    </svg>
  );
}

export const universalAlgorithmsAndLlmCompressionTopic: Topic = {
  id: 'universal-algorithms-and-llm-compression',
  number: '4.2',
  title: 'Universal Compressors, Context Mixing & LLM Arithmetic Coding',
  summary:
    'Internals of LZ77 vs. LZ78/LZW, Burrows–Wheeler Transform (BWT) + Move-to-Front (MTF), Prediction by Partial Matching (PPM) & Context-Tree Weighting (CTW), finite-window O(1/log n) warmup & memory cliffs, 2024–2026 LLM compression (Delétang et al. ICLR 2024), and Staff production zstd dictionary / BPB tooling.',
  status: 'ready',
  sections: [
    {
      id: 'lz-bwt-ppm-ctw-and-cliffs',
      number: '4.2.1',
      title: 'LZ77 vs. LZ78/LZW, BWT+MTF, PPM/CTW & Scaling Cliffs',
      depth: 'internals',
      summary:
        'Compare sliding-window LZ77 against explicit-trie LZ78/LZW, trace reversible BWT+MTF context sorting, examine variable-order PPM and Bayesian CTW context mixing, and diagnose finite-window O(1/log n) lag, short-block header bloat, and context-memory cliffs.',
      prerequisites: ['Section 4.1.2 (Universal Source Coding & Ziv–Lempel Theorem)'],
      terms: [
        'LZ77 Sliding Window',
        'Lempel–Ziv–Welch (LZW)',
        'Burrows–Wheeler Transform (BWT)',
        'Move-to-Front (MTF)',
        'Prediction by Partial Matching (PPM)',
        'Context-Tree Weighting (CTW)',
      ],
      slides: [
        {
          id: 'lz77-vs-lz78-lzw',
          title: 'LZ77 vs. LZ78/LZW: Sliding-Window Ring Buffers vs. Explicit Tries',
          subtitle: 'Why LZ77 (DEFLATE, zstd, LZ4) won modern systems via O(1) memcpy decoding while LZW powered GIF & Unix compress',
          tag: 'Internals · Dictionary Coding',
          fragments: 2,
          takeaway:
            'LZ77 references past substrings directly inside a ring buffer via (distance, length) pairs—enabling ultra-fast decoder memcpy—whereas LZ78/LZW builds an explicit prefix trie of integer codes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Lz77VsLzwSvg />
              <CodeWalkthrough
                title="Minimal LZ77 Sliding-Window Matcher vs. LZW Explicit Dictionary"
                filename="lz77_vs_lzw.py"
                language="python"
                code={PYTHON_LZ77_LZW_CODE}
                steps={[
                  {
                    title: '1. LZ77 Ring-Buffer Search & (distance, length) Match',
                    lines: [5, 6, 7, 8, 9, 10, 11, 12, 13],
                    tag: 'LZ77 Match',
                    explanation:
                      'Scan backward up to win bytes (hash-chained in gzip/zstd). Any ≥3-byte match collapses into (distance, length), letting the decoder copy bytes straight from its own already-decompressed output buffer.',
                  },
                  {
                    title: '2. LZW Pre-Seeded 256-Byte Dictionary',
                    lines: [20, 21, 22],
                    tag: 'LZW Init',
                    explanation:
                      'Unlike raw LZ78 (which emits a pointer + innovation byte), LZW pre-populates codes 0..255 with every single byte so tokens only emit integer code table[w]!',
                  },
                  {
                    title: '3. LZW 12-Bit Cap & Freeze Cliff',
                    lines: [27, 28, 29, 30],
                    tag: 'Table Cap',
                    explanation:
                      'Once next_code hits 4096 (or 65536), LZW stops learning new phrases unless it emits a special CLEAR reset code—causing catastrophic ratio collapse when data schema shifts mid-stream!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why LZ77 Dominates Modern Engines</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      LZ77 decoders do <em>zero</em> dictionary allocation or trie pointer chasing: a{' '}
                      <code>(dist, len)</code> token is just a SIMD copy from <code>out[pos - dist]</code>! Pairing
                      LZ77 matches with Huffman (<code>DEFLATE</code>/<code>gzip</code>) or FSE/tANS (<code>zstd</code>)
                      yields gigabyte-per-second decompression.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. LZW’s Subtle Decoder Edge Case
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because LZW omits the innovation character, the decoder stays 1 step behind—which triggers the
                      famous <code>cScSc</code> corner case when a newly added code is referenced immediately on the very
                      next step (resolved via <code>entry = prev + prev[0]</code>!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Zstandard (<code>zstd</code>, RFC 8878)</strong> supercharges LZ77: instead of storing
                every offset from scratch, it caches the <strong>3 most recent match offsets</strong> (`repcode 1..3`)!
                In structured arrays of structs or JSON records with fixed stride (e.g., every record is 64 bytes
                apart), repeating the same offset costs ~1–2 bits via FSE instead of a full 16–24 bit distance!
              </p>
            </>
          ),
          terms: ['LZ77 Sliding Window', 'Lempel–Ziv–Welch (LZW)'],
          references: [
            {
              label: 'A Universal Algorithm for Sequential Data Compression (LZ77)',
              authors: 'Ziv, J. & Lempel, A.',
              venue: 'IEEE Transactions on Information Theory, 23(3), pp. 337–343',
              year: 1977,
            },
            {
              label: 'A Technique for High-Performance Data Compression (LZW)',
              authors: 'Welch, T. A.',
              venue: 'IEEE Computer, 17(6), pp. 8–19',
              year: 1984,
            },
          ],
        },
        {
          id: 'bwt-mtf-context-clustering',
          title: 'Burrows–Wheeler Transform (BWT) + Move-to-Front (MTF) Context Clustering',
          subtitle: 'Sorting cyclic rotations groups identical right-contexts into contiguous runs, inverted cleanly via LF-mapping',
          tag: 'Internals · Block Sorting',
          fragments: 0,
          takeaway:
            'BWT permutes block characters by sorting their right-context suffixes so correlated contexts become local runs; Move-to-Front converts runs into zeros for Huffman/ANS, and LF-mapping inverts in O(n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BwtMtfPipelineSvg />
              <StateTrace
                title='Tracing Reversible BWT + MTF on "BANANA$" (Primary Index = 4)'
                columns={['Transform Stage', 'State / Sequence', 'Why Compression Improves']}
                steps={[
                  {
                    label: '1. Sort 7 Cyclic Rotations',
                    summary:
                      'Sort all cyclic shifts of "BANANA$" lexicographically ($ < A < B < N): rows begin with F = "$AAABNN" and end with L = "BNN$AAA".',
                    status: 'ok',
                    state: {
                      'Sorted Matrix (F..L)': '0:$BANANA, 1:A$BANAN, 2:ANA$BAN, 3:ANANA$B, 4:BANANA$, 5:NA$BANA, 6:NANA$BA',
                      'BWT Output': 'Last column L = "BNN$AAA", primary index = 4',
                    },
                  },
                  {
                    label: '2. Move-to-Front (MTF)',
                    summary:
                      'Maintain alphabet list [$ A B N]. Output each symbol’s index in the list, then move that symbol to index 0.',
                    status: 'ok',
                    state: {
                      'Input L': 'B · N · N · $ · A · A · A',
                      'MTF Indices': '[2, 3, 0, 3, 3, 0, 0]  (repeated symbols → 0!)',
                    },
                  },
                  {
                    label: '3. LF-Mapping O(n) Decode',
                    summary:
                      'Recover F by sorting L. Because sorting preserves relative order of identical chars, the k-th "A" in L IS the k-th "A" in F! Walk backwards from primary index 4.',
                    status: 'ok',
                    state: {
                      'First Col F': 'Sort("BNN$AAA") → "$AAABNN"',
                      'Inverse Walk': 'idx 4(L="$") → idx 0(L="A") → idx 1(L="N") → ... → "BANANA$" ✓',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>bzip2</code> uses 900 KiB blocks with BWT + MTF + RLE0 + Huffman: building a Suffix
                Array to compute BWT takes <MathFormula tex="O(n)" /> (SA-IS) or <MathFormula tex="O(n \log n)" /> time
                and <MathFormula tex="\sim 5n\text{–}9n" /> bytes of RAM—much slower than <code>LZ4</code> or{' '}
                <code>zstd</code>, yet it beats <code>gzip</code> substantially on repetitive English and source trees by
                grouping long-range contexts together!
              </p>
            </>
          ),
          terms: ['Burrows–Wheeler Transform (BWT)', 'Move-to-Front (MTF)'],
          references: [
            {
              label: 'A Block-sorting Lossless Data Compression Algorithm',
              authors: 'Burrows, M. & Wheeler, D. J.',
              venue: 'DEC Systems Research Center, Research Report 124',
              year: 1994,
            },
          ],
        },
        {
          id: 'ppm-ctw-bayesian-mixing',
          title: 'Prediction by Partial Matching (PPM) & Context-Tree Weighting (CTW)',
          subtitle: 'Variable-order Markov escape blending vs. exact Bayesian tree mixtures feeding Arithmetic / ANS coders',
          tag: 'Internals · Statistical Context Mixing',
          fragments: 3,
          takeaway:
            'PPM backs off via explicit escape symbols across context lengths k → k−1 → … → −1, whereas Context-Tree Weighting (CTW) computes an exact Bayesian mixture over ALL depth-D context trees in O(D) per bit.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. PPM (Cleary &amp; Witten, 1984)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Prediction by Partial Matching (PPM)</strong> predicts byte <MathFormula tex="x_t" /> from
                    the longest seen context <MathFormula tex="x_{t-k}^{t-1}" /> (up to order <MathFormula tex="k = 6\text{–}16" />{' '}
                    in <code>PPMd</code>). If <MathFormula tex="x_t" /> has never appeared in that context, PPM emits an{' '}
                    <strong>escape symbol</strong> and falls back to order <MathFormula tex="k-1" /> (excluding already
                    ruled-out symbols via <em>exclusion</em>) down to uniform order <MathFormula tex="-1" />!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. Context-Tree Weighting (CTW, 1995)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Rather than picking a single hard order <MathFormula tex="k" />, Willems, Shtarkov &amp; Tjalkens’{' '}
                    <strong>CTW</strong> puts a Krichevsky–Trofimov (KT) sequential Beta-Bernoulli estimator at every
                    node of a binary depth-<MathFormula tex="D" /> suffix tree and computes{' '}
                    <MathFormula tex="P_w(s) = \frac{1}{2} P_e(s) + \frac{1}{2} P_w(0s)P_w(1s)" />—an exact Bayesian
                    mixture over all <MathFormula tex="\sim 2^{2^D}" /> sub-trees in <MathFormula tex="O(D)" /> work!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Hybrid Engines (zstd vs. paq8)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Production <strong><code>zstd</code></strong> prioritizes speed: LZ77 matches + Finite State Entropy
                    (FSE/tANS) on literals, match lengths, and offsets. Extreme-ratio archivers like{' '}
                    <strong><code>paq8</code> / <code>cmix</code></strong> generalize CTW with hundreds of context models
                    (word, sparse, match, bit-level) gated by online logistic neural mixing + Secondary Symbol
                    Estimation (SSE) before Arithmetic Coding!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does <strong>Context-Tree Weighting (CTW)</strong> matter theoretically? Because for any bounded
                binary tree source of depth <MathFormula tex="\le D" /> with <MathFormula tex="|\mathcal{S}|" /> leaves,
                CTW’s parameter + model-selection redundancy is provably bounded by{' '}
                <MathFormula tex="\frac{|\mathcal{S}|}{2}\log_2 n + 2|\mathcal{S}| - 1" /> bits total—achieving the{' '}
                <MathFormula tex="O(\frac{\log n}{n})" /> Rissanen optimal convergence rate instead of LZ78’s sluggish{' '}
                <MathFormula tex="O(1/\log n)" />!
              </p>
            </>
          ),
          terms: ['Prediction by Partial Matching (PPM)', 'Context-Tree Weighting (CTW)'],
          references: [
            {
              label: 'Data Compression Using Adaptive Coding and Partial String Matching (PPM)',
              authors: 'Cleary, J. G. & Witten, I. H.',
              venue: 'IEEE Transactions on Communications, 32(4), pp. 396–402',
              year: 1984,
            },
            {
              label: 'The Context-Tree Weighting Method: Basic Properties',
              authors: 'Willems, F. M. J., Shtarkov, Y. M. & Tjalkens, T. J.',
              venue: 'IEEE Transactions on Information Theory, 41(3), pp. 653–664',
              year: 1995,
            },
          ],
        },
        {
          id: 'convergence-lag-and-memory-cliffs',
          title: 'Deep Trade-Offs: O(1/log n) Warmup Lag, Short-Block Headers & Memory Cliffs',
          subtitle: 'Why asymptotic universality fails on 200-byte RPC packets and why high-order Markov tries blow up RAM',
          tag: 'Trade-Offs · Scaling Cliffs',
          fragments: 3,
          takeaway:
            'LZ77/LZ78 convergence lags at O(1/log n), short payloads suffer frame/table header expansion, and naive order-k byte context models hit an exponential |Σ|^k RAM cliff.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Compression Overhead vs. Block Size & Window/Context Memory Footprint"
                defaultScale="linear"
                items={[
                  {
                    label: '64 B RPC Payload + cold zstd frame (no dict)',
                    sublabel: 'Frame header + FSE table > savings → EXPANDS payload!',
                    value: 9.2,
                    displayValue: '9.2 BPB (1.15× bloat)',
                    tone: 'danger',
                  },
                  {
                    label: '4 KiB Telemetry Chunk — cold LZ77 (gzip)',
                    sublabel: 'Sluggish O(1/log n) warmup lag before dictionary fills',
                    value: 3.4,
                    displayValue: '3.4 BPB',
                    tone: 'warn',
                  },
                  {
                    label: '4 KiB Telemetry Chunk — CTW / PPMd',
                    sublabel: 'Fast O((log n)/n) Bayesian context convergence',
                    value: 1.9,
                    displayValue: '1.9 BPB',
                    tone: 'teal',
                  },
                  {
                    label: '10 MB Telemetry Stream — zstd -19 (8 MiB window)',
                    sublabel: 'Amortizes warmup lag across megabytes at ~500 MB/s decode',
                    value: 1.4,
                    displayValue: '1.4 BPB',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: Below ~256 bytes, cold universal compressors often emit MORE bytes than raw input unless pre-seeded with a shared dictionary."
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. O(1 / log n) Warmup Lag
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Ziv–Lempel’s universality proof hides a slow <MathFormula tex="O(1 / \log_2 n)" /> convergence
                      rate: going from <MathFormula tex="n = 10^3" /> to <MathFormula tex="n = 10^6" /> only halves{' '}
                      <MathFormula tex="1/\log_2 n" />! Furthermore, a finite <MathFormula tex="32\text{ KiB}" />{' '}
                      <code>gzip</code> window forgets any repeated structure separated by more than{' '}
                      <MathFormula tex="32{,}768" /> bytes!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Short-Block Header Tax
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every <code>gzip</code> stream carries a ≥18-byte header/CRC32 trailer plus dynamic Huffman tree
                      headers; <code>zstd</code> writes frame + block + FSE headers. On individual 100-byte HTTP
                      headers or Redis values, header tax + cold dictionary often yields{' '}
                      <MathFormula tex="&gt; 100\%" /> output size!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Context-Order Memory Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Naive order-<MathFormula tex="k" /> byte Markov tables scale as <MathFormula tex="256^k" />. Even
                      sparse PPM tries saturate gigabytes of DRAM at <MathFormula tex="k \ge 12" /> (blowing L3 cache
                      with pointer-chasing stalls), whereas <code>xz</code>/LZMA2 needs up to <MathFormula tex="10\times" />{' '}
                      its 64 MiB–1 GiB dictionary size in encoder RAM!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the classic security trap too: <strong>CRIME / BREACH</strong> attacks exploit universal
                compression length! If an HTTPS response compresses attacker-controlled query text together with a
                secret CSRF token inside the same LZ77 window, matching prefixes shrink the ciphertext length—leaking
                secret bytes one character at a time! Never compress secret tokens alongside untrusted user input in the
                same LZ stream.
              </p>
            </>
          ),
          terms: ['LZ77 Sliding Window', 'Context-Tree Weighting (CTW)'],
        },
        {
          id: 'check-universal-mechanisms',
          title: 'Diagnostic Check: LZ77, BWT+MTF, CTW & Short-Block Cliffs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'LZ77 uses sliding-window ring-buffer copies, BWT+MTF clusters contexts before entropy coding, CTW mixes trees in Bayesian fashion, and cold LZ suffers O(1/log n) + header expansion on short frames.',
          visual: (
            <CheckQuestion
              scenario="A platform engineer benchmarks four lossless schemes on two workloads: (W1) a 50 MB source-code tarball, and (W2) isolated 150-byte JSON event payloads compressed one-by-one without a shared dictionary."
              prompt="Which diagnosis accurately explains the algorithmic mechanics and scaling behavior across W1 and W2?"
              options={[
                {
                  id: 'a',
                  label: 'On W1, BWT+MTF groups identical right-contexts into runs for Huffman/ANS; on W2, cold LZ suffers O(1/log n) lag + frame headers',
                  detail: 'BWT sorts cyclic rotations so shared suffixes cluster preceding chars; cold LZ on 150 B lacks history and pays header tax.',
                },
                {
                  id: 'b',
                  label: 'On W1, BWT discards repeated characters and relies on a 256⁸ transition table for inversion',
                  detail: 'BWT is an exact bijection inverted via O(n) LF-mapping with zero external transition tables.',
                },
                {
                  id: 'c',
                  label: 'On W2, LZW reaches H(𝒳) on 150-byte JSON payloads because 12-bit codes eliminate header overhead',
                  detail: 'LZW starts empty on each 150 B frame (expanding short strings via 12-bit codes before phrases repeat).',
                },
                {
                  id: 'd',
                  label: 'On W1, LZ77 requires an explicit trie decoder that chases pointers slower than LZW',
                  detail: 'LZ77 decoders do fast contiguous memcpy from a ring buffer, outperforming LZW dictionary lookups.',
                },
              ]}
              correctId="a"
              explanation="On large blocks (W1), Burrows–Wheeler Transform (BWT) groups identical right-contexts together so Move-to-Front (MTF) turns runs into zeros, while LF-mapping guarantees exact O(n) inversion. On isolated 150-byte JSON payloads (W2), cold LZ77/LZW cannot amortize frame headers or overcome its O(1/log n) dictionary warmup lag—making pre-trained dictionaries (zstd --train) essential!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the hierarchy sits: <code>LZ4</code> (speed, 64 KiB window) → <code>zstd</code>{' '}
                (LZ77 + repcodes + FSE/tANS) → <code>bzip2</code> (BWT + MTF) → <code>PPMd</code>/<code>CTW</code>/<code>paq8</code>{' '}
                (deep statistical context mixing). Next, Section 4.2.2 pushes context modeling to its 2024–2026 limit
                with Large Language Models!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'llm-compression-and-prod-telemetry',
      number: '4.2.2',
      title: '2024–2026 SOTA: LLM Compression, Production Telemetry & Interactive Lab',
      depth: 'sota',
      summary:
        'Explore Delétang et al. (ICLR 2024) "Language Modeling Is Compression" and Transformer-driven Arithmetic Coding (ts_zip / LLMZip), Staff production tools for empirical entropy-rate telemetry diagnostics, zstd --train dictionary ROI, LLM perplexity-as-BPB benchmarking, and EntropyRateUniversalLzLab.',
      prerequisites: [
        'Section 4.2.1 (LZ77, BWT+MTF, Context Mixing & Short-Block Cliffs)',
        'Chapter 3 (infotheory-02-source-coding: Arithmetic Coding)',
      ],
      terms: [
        'Language Modeling Is Compression',
        'Bits Per Byte (BPB)',
        'zstd Dictionary Training (--train)',
        'Perplexity',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'llm-arithmetic-compression-sota',
          title: '2024–2026 SOTA: Language Modeling Is Compression (Delétang et al., ICLR 2024)',
          subtitle: 'Replacing Markov tries with Transformer next-token logits P_θ(x_t | x_<t) inside Arithmetic Coding beats gzip & zstd by 2–3×',
          tag: 'SOTA · ICLR 2024 LLM Compression',
          fragments: 3,
          takeaway:
            'By Shannon’s Source Coding Theorem, ANY probabilistic predictor P_θ paired with Arithmetic Coding yields a lossless compressor of rate ≈ cross-entropy; Delétang et al. (ICLR 2024) and ts_zip/LLMZip beat gzip/zstd by 2–3× across text, DNA, and images.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Lossless Compression on 1 GB English Wikipedia (enwik9 / text) — Bits Per Byte (Lower Is Better)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Raw UTF-8 Bytes',
                    sublabel: 'Uncompressed 8-bit characters',
                    value: 8.0,
                    displayValue: '8.00 BPB (100%)',
                    tone: 'danger',
                  },
                  {
                    label: 'gzip -9 (LZ77 + Huffman)',
                    sublabel: '32 KiB window at ~400 MB/s decode',
                    value: 2.58,
                    displayValue: '2.58 BPB (32.3%)',
                    tone: 'warn',
                  },
                  {
                    label: 'zstd -19 (LZ77 + FSE/tANS)',
                    sublabel: 'Large window + repcodes at ~600 MB/s decode',
                    value: 2.24,
                    displayValue: '2.24 BPB (28.0%)',
                    tone: 'teal',
                  },
                  {
                    label: 'paq8 / cmix (Statistical Context Mixing)',
                    sublabel: 'Hundreds of hand-engineered context models',
                    value: 1.12,
                    displayValue: '1.12 BPB (14.0%)',
                    tone: 'purple',
                  },
                  {
                    label: 'Chinchilla 70B + Arithmetic Coding (ICLR 2024)',
                    sublabel: 'Delétang et al. (2024) / ts_zip / LLMZip regime',
                    value: 0.66,
                    displayValue: '0.66 BPB (8.3%)',
                    tone: 'ok',
                  },
                ]}
                footnote="Delétang et al. (ICLR 2024) showed Transformer predictors + Arithmetic Coding crush gzip/zstd by ~3× on text and even beat PNG/FLAC on out-of-domain image & audio patches."
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Equivalence: Predict = Compress</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Chapter 3’s Arithmetic Coder only needs a causal Cumulative Distribution Function (CDF) over
                      next tokens <MathFormula tex="P_\theta(x_t \mid x_{&lt;t})" />. Evaluating the exact same
                      deterministic LLM softmax on encoder and decoder compresses a stream to its exact cross-entropy{' '}
                      <MathFormula tex="-\sum \log_2 P_\theta(x_t \mid x_{&lt;t})" /> bits!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Multimodal Foundation Compression
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In <strong>Delétang et al. (ICLR 2024)</strong>, text-trained Chinchilla 70B compressed raw
                      ImageNet patches to <strong>43.4%</strong> (beating PNG&apos;s 58.5%) and LibriSpeech audio to{' '}
                      <strong>16.4%</strong> (beating FLAC&apos;s 30.9%)—proving Transformers learn universal sequential
                      in-context patterns!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. LLMZip, ts_zip &amp; Compute Cost
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Open tools like <strong><code>LLMZip</code></strong> (Valmeekam et al.) and Bellard’s{' '}
                      <strong><code>ts_zip</code></strong> achieve &lt;0.8 BPB on text. The catch: throughput is ~10–100
                      KB/s on GPU (vs. 1+ GB/s for <code>zstd</code>), and model weights must be pre-shared at receiver
                      (amortizing model size over gigabytes of archives).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle determinism pitfall in real GPU deployment of LLM Arithmetic Coding: floating-point
                non-associativity across different GPU architectures or batch sizes can flip a softmax probability by{' '}
                <MathFormula tex="10^{-7}" />, shifting an arithmetic coding interval boundary and corrupting the entire
                rest of the decoded file! Production implementations quantize logits to fixed-point integers (e.g., 16-bit
                or 24-bit integer CDFs) and run identical deterministic kernels on encode and decode.
              </p>
              <Callout kind="research" title="Hutter Prize & Solomonoff Induction">
                Marcus Hutter’s Hutter Prize tests lossless compression of 1 GB of Wikipedia (`enwik9`) precisely
                because compressing arbitrary human knowledge requires predicting syntax, physics, history, and code—making
                universal compression mathematically dual to general intelligence!
              </Callout>
            </>
          ),
          terms: ['Language Modeling Is Compression', 'Bits Per Byte (BPB)'],
          references: [
            {
              label: 'Language Modeling Is Compression',
              authors: 'Delétang, G., Ruoss, A., Duquenne, P.-A., Catt, E., Genewein, T., Mattern, C., Grau-Moya, J., Wenliang, L. K., Aitchison, M., Orseau, L., Hutter, M. & Veness, J.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2024,
            },
            {
              label: 'LLMZip: Lossless Text Compression using Large Language Models',
              authors: 'Valmeekam, C. S. K., Narayanan, K., Kalathil, D., Chamberland, J.-F. & Sprintson, A.',
              venue: 'arXiv:2306.04050',
              year: 2024,
            },
          ],
        },
        {
          id: 'staff-prod-telemetry-zstd-bpb',
          title: 'Staff Production: Telemetry Entropy Forensics, zstd --train ROI & LLM BPB',
          subtitle: 'Diagnosing incompressible UUIDs vs. short-record JSON redundancy, sizing zstd dictionaries, and normalizing tokenizer perplexity',
          tag: 'Production · Staff Engineering',
          fragments: 2,
          takeaway:
            'Estimate empirical H₀/H₁/H₂ before tuning compression flags, use zstd --train dictionaries to slash sub-4 KiB JSON/Protobuf egress by 2–3×, and convert LLM token loss to tokenizer-free Bits Per Byte (BPB).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Production Entropy Rate Forensics, LLM BPB & zstd Dictionary ROI"
                filename="prod_entropy_diagnostics.py"
                language="python"
                code={PYTHON_PROD_TELEMETRY_CODE}
                steps={[
                  {
                    title: '1. Empirical H₀, H₁, H₂ Entropy Rate Ladder',
                    lines: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
                    tag: 'Telemetry Audit',
                    explanation:
                      'If H₀ ≈ 7.95 b/B (random AES ciphertext or UUIDv4 hex), NO compressor can shrink it—skip CPU! If H₀ = 4.8 b/B drops to H₂ = 1.4 b/B, massive schema correlation exists.',
                  },
                  {
                    title: '2. Tokenizer-Free LLM Benchmarking via BPB',
                    lines: [16, 17, 18, 19],
                    tag: 'LLM BPB',
                    explanation:
                      'Raw Perplexity exp(loss) rewards larger vocabularies unfairly (a 128k tokenizer has lower per-token entropy than a 32k one). Multiplying token count by bits/token and dividing by UTF-8 bytes yields universal BPB!',
                  },
                  {
                    title: '3. zstd --train Dictionary Egress ROI',
                    lines: [21, 22, 23, 24],
                    tag: 'Dict ROI',
                    explanation:
                      'On 400 B JSON records at 50k RPS, lifting compression from 5.2 BPB to 2.1 BPB via a shared 112 KiB dictionary saves 155 B/msg = 7.75 MB/s egress—for one L2-resident ZSTD_CDict!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Diagnosing High-Entropy Waste in Logs</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Before throwing CPU at <code>zstd -19</code>, measure empirical <MathFormula tex="H_0, H_1, H_2" />{' '}
                      and run <code>zstd --train</code> on a 1,000-message sample. If most bytes are random{' '}
                      <code>trace_id</code> UUIDs or base64 JWTs (<MathFormula tex="H_2 \approx 6\text{–}8" /> b/B), switch
                      IDs to raw binary or skip compression on pre-compressed images/encrypted blobs!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. zstd Dictionary Deployment Checklist
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Train on ~100× target dict size (e.g., 10 MB of representative samples for a 112 KiB{' '}
                      <code>dict.zst</code>), pre-digest once into a read-only <code>ZSTD_CDict</code> /{' '}
                      <code>ZSTD_DDict</code> shared across worker threads, and pin the 32-bit{' '}
                      <code>dictID</code> in every frame header for zero-downtime schema rotation!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="production" title="Watch Out for Dictionary L2 Cache Thrashing & Version Drift">
                If you create 500 per-tenant dictionaries of 112 KiB each (~56 MB), random tenant traffic evicts{' '}
                <code>ZSTD_CDict</code> hash tables out of CPU L2/L3 cache and cuts throughput by 5×! Keep one
                schema-family dictionary per hot microservice topic, and keep the old <code>ZSTD_DDict</code> loaded
                during rolling deploys so consumers can still read frames tagged with previous <code>dictID</code>s.
              </Callout>
            </>
          ),
          terms: ['zstd Dictionary Training (--train)', 'Bits Per Byte (BPB)', 'Perplexity'],
          references: [
            {
              label: 'Zstandard Compression and the application/zstd Media Type (RFC 8878)',
              authors: 'Collet, Y. & Kucherawy, M.',
              venue: 'IETF RFC 8878',
              year: 2021,
            },
          ],
        },
        {
          id: 'entropy-rate-universal-lz-lab',
          title: 'Interactive Lab: Markov Entropy Rate, LZ78, BWT+MTF & LLM Compression',
          subtitle: 'Predict–Observe–Explain (POE) with live Markov persistence slider, LZ78 trie builder, BWT matrix sort, and short-block vs. LLM BPB comparison',
          tag: 'Interactive Lab · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Correlated streams hide huge redundancy below marginal H(X₁); universal LZ78/BWT learn structure online over long blocks, while zstd dictionaries and LLM arithmetic coding inject prior context for short frames and deep semantics.',
          visual: <EntropyRateUniversalLzLab />,
          notes: (
            <>
              <p>
                Work through all four presets using the Step-0 <strong>Predict–Observe–Explain (POE)</strong> workflow:
              </p>
              <ol>
                <li>
                  <strong>Markov Entropy Rate:</strong> Drag <MathFormula tex="p_{\text{stay}}" /> from{' '}
                  <MathFormula tex="0.50 \to 0.98" /> and watch true <MathFormula tex="H(\mathcal{X}) = H_2(1-p_{\text{stay}})" />{' '}
                  collapse while memoryless i.i.d. Huffman/ANS stays trapped at <MathFormula tex="1.000\text{ bit/sym}" />!
                </li>
                <li>
                  <strong>LZ78 Parsing &amp; Rate:</strong> Watch distinct-phrase greedy parsing expand trie depth
                  sublinearly (<MathFormula tex="c(n) \le n / \log_2 n" />) with zero prior distribution <MathFormula tex="P" />.
                </li>
                <li>
                  <strong>BWT + MTF Clustering:</strong> See cyclic rotation sorting pack all <code>A</code>s before{' '}
                  <code>NA</code> into <code>L = &quot;BNN$AAA&quot;</code> and collapse runs to zeros under MTF.
                </li>
                <li>
                  <strong>Short-Block vs. LLM BPB:</strong> Compare cold <code>gzip</code>/<code>zstd</code> on 400 B
                  JSON (<MathFormula tex="5.20\text{ BPB}" />) against <code>zstd --train</code> (<MathFormula tex="2.10\text{ BPB}" />)
                  and ICLR 2024 LLM Arithmetic Compression (<MathFormula tex="0.78\text{ BPB}" />).
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Entropy Rate H(𝒳)',
            'Burrows–Wheeler Transform (BWT)',
            'Bits Per Byte (BPB)',
          ],
        },
        {
          id: 'check-llm-bpb-and-zstd-dict',
          title: 'Diagnostic Check: LLM Compression, Tokenizer BPB & zstd --train ROI',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Pairing LLM next-token probabilities with Arithmetic Coding yields lossless compression at cross-entropy rate, Bits Per Byte (BPB) normalizes across distinct tokenizers, and zstd --train eliminates cold-start lag on small messages.',
          visual: (
            <CheckQuestion
              scenario="An ML infrastructure team evaluates two 7B models on a 10,000-byte English benchmark: Model A (32k BPE tokenizer, 2,600 tokens) achieves token cross-entropy loss 1.80 nats/token, while Model B (128k BPE tokenizer, 2,000 tokens) achieves token cross-entropy loss 2.50 nats/token. Separately, the team serves 400-byte JSON RPC responses at 80,000 req/s."
              prompt="Which model actually compresses the English benchmark better (lower Bits Per Byte, BPB) when paired with Arithmetic Coding, and how should the team compress the 400-byte JSON RPC responses?"
              options={[
                {
                  id: 'a',
                  label: 'Model A wins at 0.675 BPB (vs. 0.721 BPB for Model B); use LLM Arithmetic Coding for the 80k req/s JSON RPCs',
                  detail: 'BPB calculation is right, but LLM decoding runs at KB/s on GPUs—far too slow for 80k req/s RPC latency.',
                },
                {
                  id: 'b',
                  label: 'Model B wins because token perplexity exp(2.50) vs exp(1.80) favors larger 128k tokenizers; use cold gzip -9 for JSON',
                  detail: 'Higher loss means higher perplexity (worse), AND raw per-token perplexity cannot compare 32k vs 128k vocabularies.',
                },
                {
                  id: 'c',
                  label: 'Model A achieves lower BPB (0.675 vs. 0.721 BPB); use a pre-trained zstd --train dictionary for the 400 B JSON RPCs',
                  detail: 'Model A uses 2600×1.80/ln(2)/10000 = 0.675 BPB vs Model B’s 2000×2.50/ln(2)/10000 = 0.721 BPB; zstd --train gives instant hits at GB/s.',
                },
                {
                  id: 'd',
                  label: 'Both models achieve identical 0.50 BPB because Arithmetic Coding cancels tokenizer differences',
                  detail: 'Arithmetic Coding achieves each model’s true cross-entropy rate, which differs (0.675 vs. 0.721 BPB).',
                },
              ]}
              correctId="c"
              explanation="Convert total cross-entropy to bits and divide by raw UTF-8 bytes: Model A spends 2,600 × (1.80 / ln 2) ≈ 6,752 bits / 10,000 B = 0.675 BPB, beating Model B’s 2,000 × (2.50 / ln 2) ≈ 7,213 bits / 10,000 B = 0.721 BPB—proving why raw token perplexity cannot compare different tokenizers! Meanwhile, for 80k req/s of 400-byte JSON RPCs, a shared zstd --train dictionary removes O(1/log n) warmup lag at sub-microsecond CPU speed."
            />
          ),
          notes: (
            <>
              <p>
                Notice how Chapter 4 unifies classical information theory and modern AI: Shannon’s{' '}
                <MathFormula tex="H(\mathcal{X})" />, Ziv–Lempel’s universal parsing, BWT/CTW context models,{' '}
                <code>zstd --train</code> production dictionaries, and Delétang et al.’s (ICLR 2024) LLM arithmetic
                coding all chase the exact same fundamental limit—minimizing expected codelength{' '}
                <MathFormula tex="-\frac{1}{n}\log_2 P(X_1^n)" />! Next, Chapter 5 turns from <em>source compression</em>{' '}
                to <em>noisy channels</em> and forward error correction.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
