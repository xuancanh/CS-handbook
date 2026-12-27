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
import { AnsHuffmanCodingLab } from './labs/AnsHuffmanCodingLab';

function ArithmeticIntervalSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Arithmetic Coding subdividing [0, 1) by Cumulative Distribution Function probabilities and emitting Most Significant Bits during renormalization"
    >
      {/* Left: Recursive Subdivision */}
      <rect x="14" y="10" width="444" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Shrinking Sub-Interval [L_n, H_n) ⊂ [0, 1)
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Cumulative Distribution Function (CDF): A [0, 0.8), B [0.8, 0.95), C [0.95, 1.0)
      </text>

      {/* Level 0 */}
      <text x="30" y="78" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Init</text>
      <rect x="86" y="62" width="280" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="226" y="77" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">A (0.80)</text>
      <rect x="366" y="62" width="52" height="22" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="392" y="77" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">B</text>
      <rect x="418" y="62" width="24" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="430" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">C</text>

      {/* Level 1: Encode A -> [0, 0.80) */}
      <line x1="86" y1="84" x2="86" y2="104" stroke="var(--accent)" strokeDasharray="3 2" />
      <line x1="366" y1="84" x2="442" y2="104" stroke="var(--accent)" strokeDasharray="3 2" />
      <text x="30" y="120" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">+ "A"</text>
      <rect x="86" y="104" width="280" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="226" y="119" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">[0.00, 0.64) ← A</text>
      <rect x="366" y="104" width="52" height="22" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="392" y="119" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">B</text>
      <rect x="418" y="104" width="24" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />

      {/* Level 2: Encode A -> [0, 0.64) then B */}
      <line x1="86" y1="126" x2="86" y2="146" stroke="var(--accent)" strokeDasharray="3 2" />
      <line x1="366" y1="126" x2="442" y2="146" stroke="var(--accent)" strokeDasharray="3 2" />
      <text x="30" y="162" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">+ "AB"</text>
      <rect x="86" y="146" width="280" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="366" y="146" width="52" height="22" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.1" />
      <text x="392" y="161" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">B</text>
      <rect x="418" y="146" width="24" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      <text x="236" y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Width W₃ = 0.80 × 0.80 × 0.15 = 0.096 ⇒ −log₂(W₃) = 3.38 bits!
      </text>

      {/* Right: MSB Renormalization */}
      <rect x="472" y="10" width="334" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="488" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Streaming Bit Renormalization
      </text>
      <text x="488" y="48" fontSize="9.5" fill="var(--text-muted)">
        Prevent precision underflow via Most Significant Bit (MSB) emit
      </text>

      <rect x="488" y="64" width="302" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="500" y="81" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        E1: [L, H) ⊂ [0, 0.5)  ⇒ Emit '0', zoom 2×
      </text>
      <text x="500" y="97" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        L ← 2L,  H ← 2H  (MSB fixed to 0)
      </text>

      <rect x="488" y="114" width="302" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="500" y="131" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        E2: [L, H) ⊂ [0.5, 1) ⇒ Emit '1', zoom 2×
      </text>
      <text x="500" y="147" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        L ← 2(L − 0.5),  H ← 2(H − 0.5)
      </text>

      <rect x="488" y="164" width="302" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="500" y="180" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        E3: [0.25, 0.75) straddle ⇒ Zoom around 0.5,
      </text>
      <text x="500" y="193" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        increment pending carry counter!
      </text>
    </svg>
  );
}

function AnsVsArithmeticSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Arithmetic Coding using 2 state registers FIFO versus Asymmetric Numeral Systems using 1 integer register LIFO"
    >
      {/* Left: Arithmetic Coding (2 registers, FIFO) */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        A. Arithmetic / Range Coding (2 Registers, FIFO)
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Tracks an interval: lower bound L + interval width R
      </text>

      <rect x="36" y="64" width="160" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="116" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Register 1: low
      </text>
      <text x="116" y="99" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        32/64-bit base
      </text>

      <rect x="216" y="64" width="160" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="296" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Register 2: range
      </text>
      <text x="296" y="99" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        interval width
      </text>

      <rect x="36" y="122" width="340" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="206" y="142" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        First-In, First-Out (FIFO) Queue Physics
      </text>
      <text x="206" y="160" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Adds info at LSBs (range shrinks), emits MSBs
      </text>
      <text x="206" y="177" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Decoder needs division/binary search + carry handling
      </text>

      {/* Right: ANS (1 register, LIFO) */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Asymmetric Numeral Systems (ANS): 1 Register, LIFO
      </text>
      <text x="436" y="48" fontSize="9.5" fill="var(--text-muted)">
        Collapses (low, range) into ONE natural integer state x!
      </text>

      <rect x="466" y="64" width="294" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="613" y="83" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Single Register: x ∈ [M, bM − 1]
      </text>
      <text x="613" y="99" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x′ ≈ x / p_s  (adds −log₂ p_s bits at LSB!)
      </text>

      <rect x="436" y="122" width="354" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="613" y="142" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Last-In, First-Out (LIFO) Stack Physics
      </text>
      <text x="613" y="160" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Adds AND flushes bits at LSBs ⇒ zero carry!
      </text>
      <text x="613" y="177" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Finite state space ⇒ precompile into 1 LUT (tANS)!
      </text>
    </svg>
  );
}

const FSE_TANS_DECODE_CODE = `// Zstandard (zstd) Finite State Entropy (FSE / tANS) branchless decode loop
typedef struct {
    uint16_t newState;  // Next base state inside [M, 2M - 1] (typically M = 2^tableLog)
    uint8_t  symbol;    // Decoded output byte / token
    uint8_t  nbBits;    // Exact bit count to read from bitstream (0..tableLog)
} FSE_decode_t;

void FSE_decode_block(uint8_t *dst, size_t n_syms,
                      const FSE_decode_t *dt, BitReader *br, uint32_t state) {
    // 1. State x sits in [0, M-1] offset; 100% division-free & branch-free!
    for (size_t i = 0; i < n_syms; i++) {
        FSE_decode_t entry = dt[state];     // Single L1-cache Lookup Table (LUT) hit
        dst[i] = entry.symbol;              // Emit decoded symbol immediately

        uint32_t lowBits = BIT_readBitsFast(br, entry.nbBits); // Read nbBits (can be 0!)
        state = entry.newState + lowBits;   // Advance exact ANS state without multiply
    }
}`;

export const arithmeticCodingAndAnsTopic: Topic = {
  id: 'arithmetic-coding-and-ans',
  number: '3.2',
  title: 'Arithmetic Coding & Asymmetric Numeral Systems (ANS)',
  summary:
    'Break Huffman’s 1-bit integer wall with Arithmetic Range Coding, collapse the interval state into a single integer via Jarek Duda’s Asymmetric Numeral Systems (ANS), compile transitions into Tabled ANS (tANS / zstd FSE) lookup tables, and verify every mechanism in AnsHuffmanCodingLab.',
  status: 'ready',
  sections: [
    {
      id: 'arithmetic-and-range-coding',
      number: '3.2.1',
      title: 'Arithmetic & Range Coding: Breaking the 1-Bit Barrier',
      depth: 'mechanism',
      summary:
        'Encode an entire sequence as a single sub-interval of [0, 1) whose width equals the joint probability, achieving H(X) + O(1/n) bits/symbol—at the cost of dual-register state and carry propagation.',
      prerequisites: ['Section 3.1.2 (Huffman Coding & the 1-Bit Floor)'],
      terms: [
        'Arithmetic Coding',
        'Range Coding',
        'Cumulative Distribution Function (CDF)',
        'Most Significant Bit (MSB)',
        'Least Significant Bit (LSB)',
      ],
      slides: [
        {
          id: 'arithmetic-coding-interval-subdivision',
          title: 'Arithmetic Coding: Mapping Messages to Sub-Intervals of [0, 1)',
          subtitle: 'Replacing per-symbol integer bitstrings with recursive probability-interval scaling',
          tag: 'Mechanism · Arithmetic Coding',
          fragments: 2,
          takeaway:
            'Arithmetic coding shrinks [L, H) by factor p(x_t) at each symbol so the final width is ∏ p(x_t), letting a single binary fraction identify the entire stream in −log₂ ∏ p(x_t) + 2 bits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ArithmeticIntervalSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Joint Surprisal Without Combinatorial Explosion</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For symbol <MathFormula tex="s" /> with Cumulative Distribution Function (CDF) slice{' '}
                      <MathFormula tex="[C_s, C_s + p_s)" />, update{' '}
                      <MathFormula tex="L_{\text{new}} = L + W \cdot C_s" /> and{' '}
                      <MathFormula tex="W_{\text{new}} = W \cdot p_s" />. Computing the exact slice takes{' '}
                      <MathFormula tex="O(1)" /> memory—no <MathFormula tex="|\mathcal{X}|^k" /> table!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Binary Midpoint Needs ≤ −log₂ W_n + 2 Bits
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Any interval of width <MathFormula tex="W_n" /> contains a dyadic fraction{' '}
                      <MathFormula tex="k / 2^m" /> with <MathFormula tex="2^{-m} \le W_n / 2" />, meaning{' '}
                      <MathFormula tex="m \le \lceil -\log_2 W_n \rceil + 1" /> bits total—so overhead per symbol is{' '}
                      <MathFormula tex="\le 2 / n \to 0" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why couldn’t Huffman emit <MathFormula tex="0.32" /> bits for a <MathFormula tex="0.80" />-probability
                symbol? Because a prefix-free codeword lives on a binary tree whose depths are integers.{' '}
                <strong>Arithmetic Coding</strong> (Elias, Rissanen 1976, Pasco 1976) bypasses individual codewords
                altogether: it encodes the <em>entire message</em> as one high-precision real number inside{' '}
                <MathFormula tex="[L_n, H_n) \subset [0, 1)" />.
              </p>
              <p>
                Because <MathFormula tex="W_n = \prod_{t=1}^n p(x_t)" />, the Shannon–Fano bound for the whole stream is{' '}
                <MathFormula tex="-\log_2 W_n + 2 = \sum_{t=1}^n -\log_2 p(x_t) + 2" /> bits. Dividing by{' '}
                <MathFormula tex="n" /> gives <MathFormula tex="\bar{L} \le H(X) + \frac{2}{n}" />—reaching Shannon
                entropy even on a 99.9% skewed binary flag!
              </p>
              <Callout kind="invariant" title="Streaming Renormalization (MSB Flush)">
                Real implementations never use arbitrary-precision floats! Whenever <MathFormula tex="[L, H)" /> falls
                strictly inside <MathFormula tex="[0, 0.5)" /> or <MathFormula tex="[0.5, 1)" />, its{' '}
                <strong>Most Significant Bit (MSB)</strong> can never change again: emit that bit, shift both bounds
                left by 1 bit, and keep working inside a fixed 32-bit or 64-bit integer register.
              </Callout>
            </>
          ),
          terms: ['Arithmetic Coding', 'Cumulative Distribution Function (CDF)', 'Most Significant Bit (MSB)'],
          references: [
            {
              label: 'Generalized Kraft Inequality and Arithmetic Coding',
              authors: 'Rissanen, J. J.',
              venue: 'IBM Journal of Research and Development, 20(3), pp. 198–203',
              year: 1976,
            },
            {
              label: 'Arithmetic Coding for Data Compression',
              authors: 'Witten, I. H., Neal, R. M., & Cleary, J. G.',
              venue: 'Communications of the ACM, 30(6), pp. 520–540',
              year: 1987,
            },
          ],
        },
        {
          id: 'integer-range-coding-and-renorm',
          title: 'Integer Range Coding: Byte Renormalization & the Serial Bottleneck',
          subtitle: 'How fixed-point 32-bit Range Coders (Martin 1979) work—and why decoding remains slower than Huffman',
          tag: 'Mechanism · Range Coder',
          fragments: 0,
          takeaway:
            'Range coding replaces bit-by-bit E1/E2/E3 shifts with byte-wise renormalization on integer (low, range) registers, yet decoder interval scaling and carries still stall modern CPU pipelines.',
          visual: (
            <StateTrace
              title="32-Bit Integer Range Coder Trace (Scale M = 16, A:[0,12), B:[12,15), C:[15,16))"
              columns={['Register / Field', 'State Value', 'Transition']}
              steps={[
                {
                  label: 'Init [0, 256)',
                  summary: 'Initialize 8-bit toy Range Coder (real engines use 32-bit range = 0xFFFFFFFF). Quantized CDF: A=[0,12), B=[12,15), C=[15,16) over M=16.',
                  status: 'normal',
                  state: {
                    low: '0  (0x00)',
                    range: '256',
                    'scaled step': '—',
                    'out bytes': '[]',
                  },
                },
                {
                  label: 'Encode "A" [0,12)',
                  summary: 'r_step = range / 16 = 16. low += 0 * 16 = 0; range = 12 * 16 = 192. Since range ≥ 16, no MSB byte renormalization yet.',
                  status: 'normal',
                  state: {
                    low: '0  (0x00)',
                    range: '192',
                    'scaled step': '16 × [0, 12)',
                    'out bytes': '[]',
                  },
                },
                {
                  label: 'Encode "B" [12,15)',
                  summary: 'r_step = 192 / 16 = 12. low += 12 * 12 = 144 (0x90); range = 3 * 12 = 36. Still ≥ 16, interval shrinks to [144, 180).',
                  status: 'normal',
                  state: {
                    low: '144  (0x90)',
                    range: '36',
                    'scaled step': '12 × [12, 15)',
                    'out bytes': '[]',
                  },
                },
                {
                  label: 'Encode "C" + Renorm',
                  summary: 'r_step = 36 / 16 = 2. low = 144 + 15 * 2 = 174 (0xAE); range = 2 < 16! Flush top nibble/byte of low, shift range ≪ 4, and repeat.',
                  status: 'ok',
                  state: {
                    low: '224  (0xE0) after ≪4',
                    range: '32 (after ≪4)',
                    'scaled step': '2 × [15, 16)',
                    'out bytes': '[0xA] (flushed MSB!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice three subtle costs inside a fixed-point Range Coder:
              </p>
              <ol>
                <li>
                  <strong>Carry propagation:</strong> Adding to <code>low</code> can overflow into already-settled
                  top bits if <code>low + range</code> crosses a byte boundary (e.g. <code>0xFF → 0x00</code>), requiring
                  a pending-carry counter or a delayed cache byte.
                </li>
                <li>
                  <strong>Decode division / search:</strong> The decoder only sees the compressed value{' '}
                  <code>code</code> inside <code>[low, low + range)</code>. Finding which symbol contains{' '}
                  <code>(code − low) / (range / M)</code> requires an integer division (10–20 cycles) plus a CDF scan!
                </li>
                <li>
                  <strong>Serial state dependency:</strong> Every symbol modifies both <code>low</code> and{' '}
                  <code>range</code>, capping throughput around ~100–300 MB/s per core (versus &gt;1,500 MB/s for
                  Canonical Huffman).
                </li>
              </ol>
              <Callout kind="production" title="Where Range / Binary Arithmetic Coding Still Shines">
                Video and image codecs like <strong>Context-Adaptive Binary Arithmetic Coding (CABAC)</strong> in
                H.264/H.265 and multi-symbol CDF range coding in <strong>AOMedia Video 1 (AV1)</strong> still use
                arithmetic coding because probabilities change on <em>every single bit/pixel</em> based on spatial
                neighbors—making static table precomputation impractical.
              </Callout>
            </>
          ),
          terms: ['Range Coding', 'Least Significant Bit (LSB)'],
          references: [
            {
              label: 'Understanding and Implementing Arithmetic Coding (Carryless & Byte Renorm)',
              authors: 'Moffat, A., Neal, R. M., & Witten, I. H.',
              venue: 'ACM Transactions on Information Systems, 16(3), pp. 256–294',
              year: 1998,
            },
          ],
        },
        {
          id: 'check-arithmetic-coding-rate',
          title: 'Diagnostic Check: Arithmetic Coding Sub-Bit Precision',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          takeaway:
            'Arithmetic coding encodes a sequence of length n with probabilities p(x_t) into an interval of width ∏ p(x_t), achieving −∑ log₂ p(x_t) + O(1) total bits even when p_max > 0.5.',
          visual: (
            <CheckQuestion
              scenario="An encoder compresses a 1,000-symbol binary telemetry stream containing 900 '0's (p = 0.90) and 100 '1's (p = 0.10), where Shannon entropy H(0.90, 0.10) = 0.469 bits/symbol. Compare single-symbol Canonical Huffman against Arithmetic Range Coding."
              prompt="Approximately how many bits does Arithmetic Range Coding emit for the 1,000-symbol stream versus single-symbol Huffman?"
              options={[
                {
                  id: 'a',
                  label: 'Both emit ~1,000 bits because binary alphabets cannot compress below 1 bit/symbol',
                  detail: 'Confuses prefix-free integer codeword limits with stream-level Arithmetic Coding.',
                },
                {
                  id: 'b',
                  label: 'Arithmetic emits ~152 bits (1000 × −log₂ 0.90), ignoring the 100 rare symbols',
                  detail: 'Forgets the 100 occurrences of "1" that each cost −log₂(0.10) = 3.322 bits.',
                },
                {
                  id: 'c',
                  label: 'Arithmetic emits ~471 bits (~0.47 bits/sym), beating Huffman’s 1,000 bits by >2×',
                  detail: 'Final interval width (0.90)^900 · (0.10)^100 has −log₂ W ≈ 469 bits (+2 termination bits).',
                },
                {
                  id: 'd',
                  label: 'Huffman emits ~469 bits via Package-Merge, while Arithmetic emits ~500 bits',
                  detail: 'Package-Merge caps tree depth and still emits ≥ 1 bit per symbol.',
                },
              ]}
              correctId="c"
              explanation="The final Arithmetic Coding interval has width W = (0.90)^900 · (0.10)^100, so −log₂ W = 900(−log₂ 0.90) + 100(−log₂ 0.10) = 900(0.152) + 100(3.322) ≈ 469 bits (+ at most 2 termination bits = ~471 bits). Single-symbol Huffman has only 2 leaves and must assign 1 bit to '0' and 1 bit to '1', burning all 1,000 bits!"
            />
          ),
          notes: (
            <>
              <p>
                Arithmetic Coding achieves the exact Shannon rate <MathFormula tex="0.469" /> bits/symbol without
                building a giant <MathFormula tex="2^k" />-leaf block tree. Next, we see how{' '}
                <strong>Asymmetric Numeral Systems (ANS)</strong> keeps that exact <MathFormula tex="471" />-bit
                compression ratio while decoding at Canonical Huffman’s single-LUT speed!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'asymmetric-numeral-systems',
      number: '3.2.2',
      title: 'Asymmetric Numeral Systems (ANS): rANS & tANS (zstd FSE)',
      depth: 'internals',
      summary:
        'Understand Jarek Duda’s breakthrough: collapse Arithmetic’s 2-register FIFO interval into a 1-register LIFO integer state x, derive the exact rANS bijection, and compile it into branchless tANS / Zstandard Finite State Entropy (FSE) lookup tables.',
      prerequisites: ['Section 3.2.1 (Arithmetic & Range Coding)'],
      terms: [
        'Asymmetric Numeral Systems (ANS)',
        'Range Asymmetric Numeral Systems (rANS)',
        'Tabled Asymmetric Numeral Systems (tANS)',
        'Finite State Entropy (FSE)',
        'Zstandard (zstd)',
        'Last-In, First-Out (LIFO)',
        'Single Instruction, Multiple Data (SIMD)',
        'Instruction-Level Parallelism (ILP)',
      ],
      slides: [
        {
          id: 'ans-core-insight-single-integer',
          title: 'Asymmetric Numeral Systems (ANS): One Integer State, LIFO Symmetry',
          subtitle: 'Replacing Arithmetic’s (low, range) queue with a single natural number x storing fractional bits',
          tag: 'Internals · ANS Core Idea',
          fragments: 2,
          takeaway:
            'Symmetric base-b positional numerals multiply x by b (adding log₂ b bits); ANS scales x by 1/p_s ≈ M/F_s (adding −log₂ p_s bits) into a single LIFO integer state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AnsVsArithmeticSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. From Symmetric Base-b to Asymmetric p_s</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In ordinary base-10, appending digit <MathFormula tex="s \in \{0..9\}" /> computes{' '}
                      <MathFormula tex="x' = 10x + s" /> (increasing information by <MathFormula tex="\log_2 10" /> bits).
                      In <strong>Asymmetric Numeral Systems (ANS)</strong>, appending symbol <MathFormula tex="s" />{' '}
                      with frequency <MathFormula tex="p_s" /> maps <MathFormula tex="x' \approx x / p_s" />—growing{' '}
                      <MathFormula tex="\log_2 x" /> by exact <MathFormula tex="-\log_2 p_s" /> bits!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Last-In, First-Out (LIFO) Eliminates Carries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Arithmetic coding adds precision at the Least Significant Bit (LSB) and emits at the MSB (FIFO).
                      ANS both encodes <em>and</em> renormalizes at the LSB—operating like a stack where the encoder
                      processes input <strong>backwards</strong> so the decoder reads <strong>forwards</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Jarek Duda invented <strong>Asymmetric Numeral Systems (ANS)</strong> between 2009 and 2014 at
                Jagiellonian University, solving a 40-year-old bottleneck in data compression. Why did Arithmetic
                Coding need two registers (<code>low</code> and <code>range</code>)? Because it emitted output from the
                top (MSB) while adding information at the bottom (LSB), forcing it to track the exact sub-interval
                width!
              </p>
              <p>
                ANS drops the interval completely: all accumulated entropy lives inside <strong>one natural number</strong>{' '}
                <MathFormula tex="x" />. When <MathFormula tex="x" /> grows too large for a machine word (e.g.,{' '}
                <MathFormula tex="x \ge 2M" />), we simply spill its Least Significant Bits (LSBs) to the bitstream,
                keeping <MathFormula tex="x \in [M, 2M - 1]" />. Because information enters and exits from the{' '}
                <em>same end</em> of <MathFormula tex="x" />, there is <strong>zero carry propagation</strong>!
              </p>
              <Callout kind="invariant" title="Encoding Backwards for Forward Decoding">
                Because ANS behaves like a Last-In, First-Out (LIFO) stack, an encoder simply loops from index{' '}
                <code>n - 1</code> down to <code>0</code> over a block (such as a 32 KB Zstandard block). The
                decompressor then pops symbols straight forward from <code>0</code> to <code>n - 1</code> at full
                sequential memory speed!
              </Callout>
            </>
          ),
          terms: ['Asymmetric Numeral Systems (ANS)', 'Last-In, First-Out (LIFO)'],
          references: [
            {
              label: 'Asymmetric Numeral Systems: Entropy Coding Combining Speed of Huffman Coding with Compression Rate of Arithmetic Coding',
              authors: 'Duda, J.',
              venue: 'arXiv:1311.2540',
              year: 2014,
            },
          ],
        },
        {
          id: 'rans-arithmetic-bijection',
          title: 'Range Asymmetric Numeral Systems (rANS): Exact Bijective Formulas',
          subtitle: 'Partitioning the integers via quantized frequencies F_s summing to M = 2^R',
          tag: 'Internals · rANS Math',
          fragments: 0,
          takeaway:
            'rANS distributes every block of M consecutive integers among symbols in exact proportion F_s / M, letting one integer division during encode (and zero divisions during decode!) invert the state exactly.',
          visual: (
            <Derivation
              title="Exact Range Asymmetric Numeral Systems (rANS) Encode & Decode Bijection"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Quantize symbol probabilities to integer counts summing to M = 2^R',
                  tex: '\\sum_{s \\in \\mathcal{X}} F_s = M = 2^R, \\qquad C_s = \\sum_{j &lt; s} F_j \\in [0, M).',
                  note: 'Choose table scale M = 2^R (e.g. R = 12 ⇒ M = 4096). Every non-zero symbol gets quantized probability F_s / M.',
                },
                {
                  label: 'Define the bijective rANS encoding step C(x, s)',
                  tex: 'x_{\\text{new}} = C(x, s) = \\left\\lfloor \\frac{x}{F_s} \\right\\rfloor \\cdot M + C_s + (x \\bmod F_s).',
                  note: 'Think of x = q·F_s + r (with r ∈ [0, F_s)). Mapping x to q·M + (C_s + r) preserves exact uniqueness because C_s + r ∈ [C_s, C_s + F_s) uniquely identifies symbol s!',
                },
                {
                  label: 'Invert C(x, s) in O(1) without division in the decoder D(x_new)',
                  tex: '\\text{slot} = x_{\\text{new}} \\bmod M \\; (\\text{bitmask } x_{\\text{new}}\\, \\&\\, (M - 1)) \\implies s = \\text{sym}[\\text{slot}], \\quad x = F_s \\cdot (x_{\\text{new}} \\gg R) + (\\text{slot} - C_s).',
                  note: 'Because M = 2^R, modulo M is a 1-cycle bitwise AND and division by M is a 1-cycle bitshift (x >> R)! Zero hardware division on decode!',
                },
                {
                  label: 'Stream renormalization maintains x ∈ [L, bL) with zero carry',
                  tex: '\\text{Encode: while } x \\ge b \\cdot (L/M)\\cdot F_s:\\; \\text{emit } x \\bmod b,\\; x \\leftarrow \\lfloor x / b \\rfloor. \\quad \\text{Decode: while } x &lt; L:\\; x \\leftarrow b\\,x + \\text{read}().',
                  note: 'Keeping x inside [L, bL) ensures log₂(x_new / x) ≈ log₂(M / F_s) = −log₂(F_s / M) bits per symbol, hitting Shannon entropy!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Verify Step 2 and Step 3 on a concrete example! Suppose <MathFormula tex="M = 8" />,{' '}
                <MathFormula tex="F_A = 5, C_A = 0" />, and <MathFormula tex="x = 9" />.
              </p>
              <ul>
                <li>
                  <strong>Encode <code>A</code>:</strong> <MathFormula tex="\lfloor 9/5 \rfloor = 1" />,{' '}
                  <MathFormula tex="9 \bmod 5 = 4" />, so <MathFormula tex="x_{\text{new}} = 1 \cdot 8 + 0 + 4 = 12" />.
                </li>
                <li>
                  <strong>Decode from <code>12</code>:</strong> <MathFormula tex="\text{slot} = 12 \& 7 = 4 \in [0, 5)" />{' '}
                  identifies symbol <code>A</code>! Then{' '}
                  <MathFormula tex="x = 5 \cdot (12 \gg 3) + (4 - 0) = 5 \cdot 1 + 4 = 9" />—exact recovery with just
                  one multiply, one shift, and one mask!
                </li>
              </ul>
              <Callout kind="research" title="Interleaved SIMD rANS (Fabian Giesen, 2014)">
                Because an <code>rANS</code> decoder uses no branch-heavy bitstream prefix trees, Fabian Giesen
                demonstrated running <strong>4 or 8 independent <code>rANS</code> states in parallel</strong> inside
                256-bit Single Instruction, Multiple Data (SIMD) AVX2 registers (<code>ryg_rans</code>)—reaching
                multi-gigabyte-per-second decompression throughput with Arithmetic-level compression!
              </Callout>
            </>
          ),
          terms: [
            'Range Asymmetric Numeral Systems (rANS)',
            'Single Instruction, Multiple Data (SIMD)',
          ],
          references: [
            {
              label: 'Asymmetric Numeral Systems: Entropy Coding Combining Speed of Huffman with Compression Rate of Arithmetic',
              authors: 'Duda, J.',
              venue: 'arXiv:1311.2540',
              year: 2014,
            },
            {
              label: 'Interleaved Entropy Coders (ryg_rans)',
              authors: 'Giesen, F.',
              venue: 'arXiv:1402.3392',
              year: 2014,
            },
          ],
        },
        {
          id: 'tans-zstd-fse-code-walkthrough',
          title: 'Tabled ANS (tANS) & Zstandard (zstd) Finite State Entropy (FSE)',
          subtitle: 'Precompiling the entire rANS state transition into a flat Lookup Table: zero multiplies, zero divisions',
          tag: 'Internals · zstd FSE',
          fragments: 0,
          takeaway:
            'Tabled Asymmetric Numeral Systems (tANS)—deployed as Finite State Entropy (FSE) in Zstandard (zstd)—precomputes every state transition into a 2^R-entry table so decoding takes 1 array lookup and 1 bit-read.',
          visual: (
            <CodeWalkthrough
              title="Zstandard (zstd) FSE / tANS Branchless Symbol Decoding Loop"
              filename="fse_decompress.c"
              language="c"
              code={FSE_TANS_DECODE_CODE}
              steps={[
                {
                  title: '1. Precomputed finite state window x ∈ [M, 2M − 1]',
                  lines: [1, 2, 3, 4, 5],
                  tag: 'Table Layout',
                  explanation:
                    'Because tANS restricts normalized state x to a tiny power-of-two window [M, 2M − 1] (in zstd FSE, M = 2^tableLog with tableLog ∈ [5, 9], i.e., just 32 to 512 states!), every possible nextState, decoded symbol, and nbBits fits into a 4-byte FSE_decode_t struct!',
                },
                {
                  title: '2. Single L1 Lookup Table (LUT) hit replaces math',
                  lines: [10, 11],
                  tag: 'Zero Multiply / Divide',
                  explanation:
                    'Indexing dt[state] replaces rANS multiplication, CDF lookup, and division completely! A 512-entry FSE table is only 2 KB—staying permanently hot in L1 cache.',
                },
                {
                  title: '3. Read 0..tableLog bits and jump to exact next state',
                  lines: [13, 14],
                  tag: 'Fractional-Bit Magic',
                  explanation:
                    'Crucially, entry.nbBits can be 0! When a high-probability symbol like p = 0.85 transitions within [M, 2M − 1], some states emit 0 bits and others emit 1 bit—averaging exact −log₂(0.85) = 0.234 bits/symbol without ever branching!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                How does <strong>Tabled Asymmetric Numeral Systems (tANS)</strong> eliminate even the single integer
                multiplication of <code>rANS</code>? By picking a small normalized window{' '}
                <MathFormula tex="x \in [M, 2M - 1]" /> (with <MathFormula tex="b = 2" /> bit-renormalization) and
                precomputing the entire finite-state automaton at header load time!
              </p>
              <p>
                Notice also how <strong>Zstandard (zstd) Finite State Entropy (FSE)</strong> assigns symbols across
                the <MathFormula tex="M" /> table slots: rather than packing all <MathFormula tex="F_A" /> slots
                contiguously, <code>FSE</code> uses a coprime <em>symbol-spread</em> stride (step{' '}
                <MathFormula tex="(M \gg 1) + (M \gg 3) + 3" />) to distribute each symbol evenly across{' '}
                <MathFormula tex="[0, M - 1]" />—maximizing precision across states so average bits match{' '}
                <MathFormula tex="H(X)" /> to within <MathFormula tex="&lt; 0.01" /> bits/symbol even for tiny tables (
                <MathFormula tex="M = 64" /> or <MathFormula tex="512" />)!
              </p>
              <Callout kind="production" title="Instruction-Level Parallelism (ILP) in zstd">
                Just like Zstandard’s 4-stream Huffman decoder, `zstd` interleaves multiple independent FSE states (e.g.,
                literal length, match length, and offset sequences share one bitstream in reverse order, updating 3
                independent state variables per sequence!) so modern out-of-order CPU cores execute multiple{' '}
                <code>dt[state]</code> lookups in parallel via Instruction-Level Parallelism (ILP).
              </Callout>
            </>
          ),
          terms: [
            'Tabled Asymmetric Numeral Systems (tANS)',
            'Finite State Entropy (FSE)',
            'Zstandard (zstd)',
            'Instruction-Level Parallelism (ILP)',
          ],
          references: [
            {
              label: 'Finite State Entropy (FSE) / New Generation Entropy Coders',
              authors: 'Collet, Y.',
              venue: 'Fast Compression Blog & zstd Reference Implementation',
              year: 2015,
            },
            {
              label: 'RFC 8878: Zstandard Compression and the application/zstd Media Type',
              authors: 'Collet, Y. & Kucherawy, M.',
              venue: 'Internet Engineering Task Force (IETF)',
              year: 2021,
            },
          ],
        },
      ],
    },
    {
      id: 'entropy-coder-sota-and-lab',
      number: '3.2.3',
      title: 'Production Entropy Coding Trade-Offs, SOTA & Interactive Lab',
      depth: 'sota',
      summary:
        'Synthesize Canonical Huffman, Adaptive Arithmetic/CABAC, SIMD rANS, and zstd FSE (tANS) in modern production pipelines, then test every theorem interactively in AnsHuffmanCodingLab.',
      prerequisites: ['Section 3.2.2 (Asymmetric Numeral Systems: rANS & tANS)'],
      terms: [
        'Lempel–Ziv 1977 (LZ77)',
        'State of the Art (SOTA)',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'entropy-coder-tradeoff-sota',
          title: 'State of the Art (SOTA) Landscape: Picking the Right Entropy Coder',
          subtitle: 'Why Zstandard (zstd) pairs Lempel–Ziv 1977 (LZ77) with BOTH Canonical Huffman AND Finite State Entropy (FSE)',
          tag: 'SOTA · Production Trade-Offs',
          fragments: 0,
          takeaway:
            'No single entropy coder wins everywhere: static skewed small-alphabet tokens (LZ77 lengths/offsets) use tANS/FSE; 256-symbol byte literals use 4-stream Huffman; online adaptive video contexts use CABAC/Range Coding; large-alphabet media uses SIMD rANS.',
          visual: (
            <MetricChart
              title="Typical Single-Core Central Processing Unit (CPU) Decode Speed (MB/s) Across Entropy Coders"
              defaultScale="linear"
              allowScaleToggle={true}
              items={[
                {
                  label: '4-Stream Canonical Huffman (zstd literals)',
                  sublabel: '256 symbols, 2 KB LUT, limited at +1 bit floor if p > 0.5',
                  value: 1800,
                  displayValue: '~1,800 MB/s',
                  tone: 'accent',
                },
                {
                  label: 'Interleaved Single Instruction, Multiple Data (SIMD) rANS',
                  sublabel: '4–8 parallel lanes (ryg_rans), fractional-bit entropy, huge alphabets',
                  value: 1600,
                  displayValue: '~1,600 MB/s',
                  tone: 'teal',
                },
                {
                  label: 'Tabled ANS / FSE (zstd sequences)',
                  sublabel: 'Single-table lookup, fractional bits, tiny 32–512 state LUT',
                  value: 1200,
                  displayValue: '~1,200 MB/s',
                  tone: 'ok',
                },
                {
                  label: 'Scalar 32-bit Range Coder',
                  sublabel: '2-register (low, range), division / CDF search per symbol',
                  value: 280,
                  displayValue: '~280 MB/s',
                  tone: 'warn',
                },
                {
                  label: 'Adaptive Binary Arithmetic (CABAC)',
                  sublabel: 'Context-Adaptive Binary Arithmetic Coding (H.265 / AOMedia Video 1 (AV1)), serial bit loop',
                  value: 95,
                  displayValue: '~95 MB/s',
                  tone: 'danger',
                },
              ]}
              footnote="Representative single-core x86-64/ARM64 CPU throughput hierarchy: tANS/FSE and SIMD rANS match Canonical Huffman’s memory-bound speed regime while closing Arithmetic’s fractional-bit entropy gap."
            />
          ),
          notes: (
            <>
              <p>
                Why doesn’t <strong>Zstandard (zstd)</strong> use FSE for <em>everything</em>? Look closely at the
                alphabet size <MathFormula tex="|\mathcal{X}|" /> and table construction cost:
              </p>
              <ul>
                <li>
                  <strong>LZ77 Sequences (literal lengths, match lengths, offsets):</strong> Small alphabets (36–53
                  codes) that are often heavily skewed (<MathFormula tex="p_{\max} &gt; 0.5" />). Building a 64-to-512
                  state <code>FSE</code> table is negligible, and fractional-bit encoding saves substantial bits over
                  Huffman!
                </li>
                <li>
                  <strong>Raw Byte Literals (256 symbols):</strong> Encoding raw text or binaries has 256 possible
                  symbols; a <code>tANS</code> table would need <MathFormula tex="M \ge 2048" /> states to resolve rare
                  symbols cleanly, increasing header and L1 cache footprint, whereas 4-stream Canonical Huffman (with{' '}
                  <MathFormula tex="H \approx 4\text{–}6" /> bits/byte) hits near-entropy at peak CPU speed!
                </li>
                <li>
                  <strong>Joint Photographic Experts Group XL (JPEG XL) &amp; Bioinformatics (CRAM):</strong> Large or
                  per-context probability tables favor <strong>rANS</strong> (or SIMD-interleaved rANS), which needs no
                  big state-transition precomputation when distributions change across contexts.
                </li>
                <li>
                  <strong>Adaptive Video (H.265 / AV1):</strong> Per-pixel context models update probabilities on the
                  fly every symbol—where <strong>Range / Binary Arithmetic Coding</strong> stays undefeated because{' '}
                  <code>tANS</code> tables are expensive to rebuild mid-stream.
                </li>
              </ul>
              <Callout kind="research" title="2024–2026 Frontier: Neural Compression + Parallel rANS">
                Modern learned image/LLM weight compressors (e.g., neural autoencoders and quantization-aware token
                compressors) output dynamic per-element probability tensors on GPUs. Because GPU warps cannot execute
                serial Huffman bitstreams efficiently, recent systems batch thousands of independent{' '}
                <code>rANS</code> states across GPU threads—marrying neural probability estimators with exact parallel
                entropy coding!
              </Callout>
            </>
          ),
          terms: ['Lempel–Ziv 1977 (LZ77)', 'State of the Art (SOTA)'],
          references: [
            {
              label: 'RFC 8878: Zstandard Compression and the application/zstd Media Type',
              authors: 'Collet, Y. & Kucherawy, M.',
              venue: 'Internet Engineering Task Force (IETF)',
              year: 2021,
            },
            {
              label: 'The Use of Asymmetric Numeral Systems as an Accurate Replacement for Huffman Coding',
              authors: 'Duda, J., Tahboub, K., Gadgil, N. J., & Delp, E. J.',
              venue: 'Picture Coding Symposium (PCS)',
              year: 2015,
            },
            {
              label: 'JPEG XL Next-Generation Image Compression Architecture and Coding Tools',
              authors: 'Alakuijala, J. et al.',
              venue: 'Applications of Digital Image Processing XLII (SPIE)',
              year: 2019,
            },
          ],
        },
        {
          id: 'ans-huffman-coding-interactive-lab',
          title: 'Interactive Lab: Kraft Budget, Huffman, Arithmetic & tANS',
          subtitle: 'Predict–Observe–Explain (POE) across tree saturation, dyadic KL gaps, interval nesting, and 0-bit tANS transitions',
          tag: 'Interactive Lab · Section 3.2.3',
          fragments: 0,
          takeaway:
            'From Kraft’s unit interval budget to Huffman’s dyadic rounding, Arithmetic interval scaling, and tANS state absorption, optimal lossless coding converges on −log₂ p(x_t) bits/symbol.',
          visual: <AnsHuffmanCodingLab />,
          notes: (
            <>
              <p>
                Step through all four presets in <code>AnsHuffmanCodingLab</code> using the{' '}
                <strong>Predict–Observe–Explain (POE)</strong> loop:
              </p>
              <ol>
                <li>
                  <strong>Kraft–McMillan Budget:</strong> Watch how choosing <code>A = 0</code> prunes half the binary
                  tree and fills <code>0.50</code> of the unit interval, leaving zero room once <code>B</code> and{' '}
                  <code>C</code> spend <code>0.25 + 0.25</code>.
                </li>
                <li>
                  <strong>Huffman Dyadic Gap:</strong> Observe why integer lengths <code>(1, 2, 2)</code> force an
                  implied dyadic model <MathFormula tex="Q = (0.50, 0.25, 0.25)" />, adding exact KL divergence{' '}
                  <MathFormula tex="+0.143" /> bits/symbol above <MathFormula tex="H(X)" />.
                </li>
                <li>
                  <strong>Arithmetic Interval:</strong> Follow recursive zooming on <code>"AAB"</code> down to width{' '}
                  <MathFormula tex="W_3 = 0.098" /> (<MathFormula tex="3.351" /> bits vs. Huffman’s 4 bits).
                </li>
                <li>
                  <strong>tANS / FSE State Machine:</strong> Watch state <MathFormula tex="x_0 = 8" /> encode{' '}
                  <code>'A'</code> by transitioning <MathFormula tex="8 \to 11" /> while emitting{' '}
                  <strong>0 bits</strong> to the output stream!
                </li>
              </ol>
            </>
          ),
          terms: ['Predict–Observe–Explain (POE)', 'Finite State Entropy (FSE)'],
        },
        {
          id: 'check-ans-vs-huffman-fse',
          title: 'Diagnostic Check: Why Zstandard (zstd) Uses FSE (tANS) Over Huffman & Arithmetic',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.3',
          takeaway:
            'tANS / FSE achieves fractional-bit entropy like Arithmetic Coding while replacing multiplications and carries with a single L1-cached Lookup Table (LUT), operating LIFO.',
          visual: (
            <CheckQuestion
              scenario="A compression architect replaces a 1-symbol Canonical Huffman coder with Zstandard’s Finite State Entropy (FSE / tANS) on a 40-symbol LZ77 match-length stream where symbol '0' has probability 0.85, and then profiles CPU decoding."
              prompt="What explains BOTH the compression-ratio gain and the high CPU decoding speed of tANS / FSE?"
              options={[
                {
                  id: 'a',
                  label: 'tANS uses two 64-bit interval registers (low, range) with carry propagation to beat Huffman',
                  detail: 'Describes Range/Arithmetic Coding rather than single-state tANS.',
                },
                {
                  id: 'b',
                  label: 'tANS builds a 40^4-entry block Huffman table so every 4-tuple emits an integer codeword FIFO',
                  detail: 'Block Huffman explodes exponentially and uses FIFO prefix trees, not tANS.',
                },
                {
                  id: 'c',
                  label: 'tANS runs online adaptive CDF updates on every bit without lookup tables, matching CABAC speed',
                  detail: 'tANS uses static precomputed tables per block, not bit-by-bit adaptive CABAC.',
                },
                {
                  id: 'd',
                  label: 'tANS absorbs fractional bits into 1 LIFO integer state via 0-bit transitions in a flat LUT',
                  detail: 'A 2^R-entry table executes 1 lookup + 1 bit-read per symbol with zero divides or carries.',
                },
              ]}
              correctId="d"
              explanation="On a symbol with probability 0.85 (surprisal 0.234 bits), Canonical Huffman is trapped emitting ≥ 1 full bit, whereas tANS / FSE transitions between normalized states in [M, 2M − 1] and emits 0 bits on most '0' steps—accumulating fractional bits inside the single integer state. Because the entire state-transition function is precompiled into a tiny Lookup Table (LUT) and operates Last-In, First-Out (LIFO) with zero carries or divisions, decoding runs at ~1,200 MB/s per core!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how Chapter 3 closes the loop on lossless source coding: Shannon Entropy <MathFormula tex="H(X)" />{' '}
                (Chapter 2) isn’t just an abstract bound—Kraft–McMillan explains why prefix codes hit a dyadic ceiling,
                Huffman nails the optimal integer tree, Arithmetic Coding breaks into fractional bits, and Asymmetric
                Numeral Systems (ANS) delivers fractional-bit compression at hardware-friendly table-lookup speed. Next,
                Chapter 4 extends single-symbol i.i.d. coding to correlated streams via Markov entropy rates, universal
                Lempel–Ziv (LZ77/LZ78), BWT+MTF, and LLM arithmetic compression—before Chapter 5 flips from{' '}
                <em>removing redundancy</em> (source coding) to <em>adding structured redundancy</em> for noisy channels
                (channel capacity &amp; forward error correction).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
