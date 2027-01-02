import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function CodeHierarchySvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Non-Singular Ambiguous codes, Uniquely Decodable non-prefix codes, and Instantaneous Prefix-Free binary tree codes"
    >
      {/* Panel A: Non-Singular but Ambiguous */}
      <rect x="14" y="10" width="250" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Non-Singular (Ambiguous!)
      </text>
      <text x="28" y="48" fontSize="9.5" fill="var(--text-muted)">
        Distinct codewords, collides on concat
      </text>
      <rect x="28" y="62" width="222" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="81" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        A → 0    B → 1    C → 01
      </text>
      <text x="40" y="100" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Stream "01" = "C" OR "AB"!
      </text>
      <text x="40" y="119" fontSize="9.2" fill="var(--text-muted)">
        Cannot decode without separators
      </text>
      <rect x="28" y="148" width="222" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="139" y="170" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Lossless Concatenation Fails ✗
      </text>
      <text x="139" y="187" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Requires out-of-band delimiters
      </text>

      {/* Panel B: Uniquely Decodable (Non-Prefix) */}
      <rect x="285" y="10" width="250" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="299" y="32" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        B. Uniquely Decodable (Delayed)
      </text>
      <text x="299" y="48" fontSize="9.5" fill="var(--text-muted)">
        Unique parse, unbounded lookahead
      </text>
      <rect x="299" y="62" width="222" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="311" y="81" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        A → 0    B → 01    C → 011
      </text>
      <text x="311" y="100" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        "0111..." wait for next "0"
      </text>
      <text x="311" y="119" fontSize="9.2" fill="var(--text-muted)">
        ("0" acts as a backward-looking comma)
      </text>
      <rect x="299" y="148" width="222" height="52" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="170" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Decodable, Not Instantaneous
      </text>
      <text x="410" y="187" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Zero-delay streaming impossible
      </text>

      {/* Panel C: Prefix-Free (Instantaneous) */}
      <rect x="556" y="10" width="250" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="570" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        C. Prefix-Free (Instantaneous) ✓
      </text>
      <text x="570" y="48" fontSize="9.5" fill="var(--text-muted)">
        No codeword is a prefix of another
      </text>

      {/* Mini Binary Tree */}
      <line x1="681" y1="74" x2="626" y2="112" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="681" y1="74" x2="736" y2="112" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="736" y1="120" x2="700" y2="162" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="736" y1="120" x2="772" y2="162" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="646" y="90" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">0</text>
      <text x="716" y="90" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>
      <text x="710" y="144" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">0</text>
      <text x="760" y="144" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">1</text>

      <circle cx="681" cy="72" r="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <circle cx="736" cy="116" r="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="598" y="108" width="56" height="22" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="626" y="123" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">A: 0</text>

      <rect x="670" y="160" width="58" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="699" y="175" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">B: 10</text>

      <rect x="742" y="160" width="58" height="22" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="771" y="175" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">C: 11</text>

      <text x="681" y="203" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        All codewords sit at tree leaves!
      </text>
    </svg>
  );
}

function HuffmanExchangeSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Huffman greedy merge process and sibling-exchange optimality proof at maximum tree depth"
    >
      {/* Left: Bottom-up greedy merge */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Bottom-Up Greedy Merge (4 Symbols)
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Merge 2 lowest-probability nodes: O(n log n) heap or O(n) 2-queue
      </text>

      {/* Root 1.0 */}
      <line x1="206" y1="74" x2="106" y2="112" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="206" y1="74" x2="294" y2="112" stroke="var(--border-strong)" strokeWidth="1.8" />
      <rect x="166" y="56" width="80" height="22" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="206" y="71" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Root 1.00</text>

      {/* Left: A (0.50) */}
      <rect x="54" y="110" width="104" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="106" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">A (0.50) → 0</text>

      {/* Right internal 0.50 */}
      <line x1="294" y1="122" x2="232" y2="158" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="294" y1="122" x2="344" y2="158" stroke="var(--border-strong)" strokeWidth="1.6" />
      <rect x="252" y="106" width="84" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="294" y="121" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">0.50</text>

      {/* B (0.25) */}
      <rect x="179" y="158" width="106" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="232" y="176" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">B (0.25) → 10</text>

      {/* Merge C+D (0.25) */}
      <line x1="344" y1="170" x2="314" y2="188" stroke="var(--teal)" strokeWidth="1.5" />
      <line x1="344" y1="170" x2="374" y2="188" stroke="var(--warn)" strokeWidth="1.5" />
      <rect x="314" y="154" width="60" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="344" y="168" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">0.25</text>

      <text x="300" y="199" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">C(0.15):110</text>
      <text x="362" y="199" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">D(0.10):111</text>

      {/* Right: Exchange Optimality Proof */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Why Greedy Is Provably Optimal (Exchange Lemma)
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Two rarest symbols (p_c, p_d) MUST be siblings at max depth ℓ_max
      </text>

      <rect x="436" y="64" width="354" height="60" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="450" y="84" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Suppose optimal tree puts heavier a (p_a ≥ p_c) at ℓ_max:
      </text>
      <text x="450" y="103" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        ΔL̄ = (p_a − p_c)(ℓ_c − ℓ_max) ≤ 0  (since ℓ_c ≤ ℓ_max)
      </text>

      <rect x="436" y="136" width="354" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="158" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Swapping Never Increases Average Length!
      </text>
      <text x="613" y="177" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Induction on n−1 ⇒ Huffman minimizes Σ pᵢℓᵢ over prefix codes
      </text>
    </svg>
  );
}

const CANONICAL_HUFFMAN_CODE = `def build_canonical_huffman(lengths: dict[str, int]) -> dict[str, str]:
    """Derive deterministic prefix-free codewords from bit-lengths ONLY."""
    # 1. Sort symbols by (bit_length, symbol) — zero tree pointers stored!
    ordered = sorted(lengths.items(), key=lambda kv: (kv[1], kv[0]))
    codewords: dict[str, str] = {}
    code = 0
    prev_len = 0

    for sym, bit_len in ordered:
        # 2. Left-shift code whenever bit_len increases to preserve prefix-freedom
        code <<= (bit_len - prev_len)
        codewords[sym] = format(code, f"0{bit_len}b")
        code += 1          # 3. Next sibling at same depth increments by 1
        prev_len = bit_len
    return codewords

def build_decode_lut(codewords: dict[str, str], max_len: int) -> list[tuple[str, int]]:
    """Build O(1) lookup table of size 2^max_len for branchless CPU decode."""
    table = [("", 0)] * (1 << max_len)
    for sym, bits in codewords.items():
        pad = max_len - len(bits)
        base = int(bits, 2) << pad
        for suffix in range(1 << pad):
            table[base | suffix] = (sym, len(bits))
    return table`;

export const prefixCodesAndHuffmanTopic: Topic = {
  id: 'prefix-codes-and-huffman',
  number: '4.1',
  title: 'Prefix-Free Codes, Kraft–McMillan & Huffman Optimality',
  summary:
    'From variable-length self-delimiting trees to the Kraft–McMillan length budget, Shannon’s H(X) ≤ L̄ < H(X) + 1 limit, optimal Huffman merges, Canonical Lookup Tables (LUTs), and the 1-bit integer quantization floor.',
  status: 'ready',
  sections: [
    {
      id: 'prefix-free-and-kraft-mcmillan',
      number: '4.1.1',
      title: 'Prefix-Free Codes, Kraft–McMillan & Shannon Source Coding Bound',
      depth: 'concept',
      summary:
        'Why self-delimiting codes require prefix freedom, why non-prefix uniquely decodable codes gain zero extra length capacity (Kraft–McMillan), and how dyadic distributions nail Shannon’s entropy bound within 1 bit.',
      prerequisites: [
        'Surprisal (−log₂ p), Shannon Entropy H(X), and KL Divergence D_KL(P ‖ Q) (recapped inline)',
      ],
      terms: [
        'Prefix-Free (Instantaneous) Code',
        'Uniquely Decodable Code',
        'Kraft–McMillan Inequality',
        'Shannon Source Coding Theorem',
        'Kullback–Leibler (KL) Divergence',
      ],
      slides: [
        {
          id: 'uniquely-decodable-and-prefix-free',
          title: 'Variable-Length Coding: Why Prefix-Free Trees Decode Instantly',
          subtitle: 'Variable-length bitstreams need zero commas when every codeword sits at a leaf of a binary tree',
          tag: 'Concept · Prefix Codes',
          fragments: 2,
          takeaway:
            'A Prefix-Free (Instantaneous) code places every codeword on a tree leaf so the decoder emits each symbol the exact cycle its final bit arrives, with zero lookahead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeHierarchySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Uniquely Decodable vs. Instantaneous</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A code is <strong>Uniquely Decodable (UD)</strong> if no two distinct source strings concatenate
                      to the same bit sequence. It is <strong>Instantaneous (Prefix-Free)</strong> if no codeword is a
                      prefix of any other—so decoding requires zero future bits!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Trees Rule Variable-Length Compression
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Choosing a short codeword of length <MathFormula tex="\ell" /> prunes an entire subtree of{' '}
                      <MathFormula tex="2^{\ell_{\max} - \ell}" /> descendants. For example, assigning{' '}
                      <code>A = 0, B = 10, C = 110, D = 111</code> decodes <code>011010111</code> unambiguously as{' '}
                      <code>0|110|10|111 → ACBD</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Fixed-length codes assign <MathFormula tex="\lceil \log_2 |\mathcal{X}| \rceil" /> bits to every
                symbol regardless of frequency—wasting bandwidth whenever some symbols appear far more often than
                others. Variable-length codes beat fixed-length encoding by giving frequent symbols short bitstrings and
                rare symbols long ones, much like Morse code gives the letter <code>E</code> a single dot while rare
                letters receive four signals.
              </p>
              <p>
                Omitting explicit separators between codewords creates a parsing hazard, which the three panels above
                contrast directly. In Panel A (non-singular but ambiguous), <code>A = 0</code>, <code>B = 1</code>, and{' '}
                <code>C = 01</code> let <code>01</code> decode as either <code>AB</code> or <code>C</code>. In Panel B
                (uniquely decodable with delay), <code>A = 0, B = 01, C = 011</code> parses uniquely once the next{' '}
                <code>0</code> arrives, forcing unbounded lookahead. In Panel C (prefix-free / instantaneous), every
                codeword sits strictly at a leaf of a binary tree, so a 4-symbol code like{' '}
                <code>A = 0, B = 10, C = 110, D = 111</code> parses <code>011010111</code> immediately left-to-right as{' '}
                <code>ACBD</code> with zero buffering.
              </p>
              <p>
                Next, we formalize the exact mathematical budget governing how short those tree leaves can be—and prove
                the surprising result that delayed uniquely decodable codes like Panel B buy zero compression gain over
                instantaneous prefix-free trees.
              </p>
              <Callout kind="invariant" title="Strict Containment Hierarchy">
                All <em>Prefix-Free</em> codes are <em>Uniquely Decodable</em>, and all <em>Uniquely Decodable</em>{' '}
                codes are <em>Non-Singular</em> (all single codewords distinct)—but neither converse holds! Yet
                remarkably, McMillan proved that relaxing prefix-freedom to arbitrary uniquely decodable codes buys
                zero shorter average lengths.
              </Callout>
            </>
          ),
          terms: ['Prefix-Free (Instantaneous) Code', 'Uniquely Decodable Code'],
          references: [
            {
              label: 'A Mathematical Theory of Communication',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, 27(3), pp. 379–423',
              year: 1948,
            },
            {
              label: 'Elements of Information Theory (Chapter 5: Data Compression)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience, 2nd Edition',
              year: 2006,
            },
          ],
        },
        {
          id: 'kraft-mcmillan-inequality',
          title: 'The Kraft–McMillan Inequality: Budgeting the Unit Interval',
          subtitle: 'Every uniquely decodable D-ary code obeys Σ D^(−ℓᵢ) ≤ 1—and any length tuple satisfying it builds a prefix-free tree',
          tag: 'Mechanism · Kraft–McMillan',
          fragments: 0,
          takeaway:
            'Because Σ D^(−ℓᵢ) ≤ 1 is both necessary for ALL uniquely decodable codes and sufficient for prefix-free codes, non-prefix UD codes offer zero compression advantage.',
          visual: (
            <Derivation
              title="Proof of the Kraft–McMillan Inequality (Binary Alphabet D = 2)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Kraft (1949) — Tree-leaf counting for prefix-free codes',
                  tex: '\\text{Let } \\ell_{\\max} = \\max_i \\ell_i.\\; \\text{Each codeword of length } \\ell_i \\text{ claims } 2^{\\ell_{\\max} - \\ell_i} \\text{ disjoint leaves at depth } \\ell_{\\max}.',
                  note: 'Since no codeword is a prefix of another, their depth-ℓ_max descendant sets cannot overlap; summing over all m codewords cannot exceed the 2^(ℓ_max) total leaves.',
                },
                {
                  label: 'Divide by 2^(ℓ_max) to recover the Kraft sum',
                  tex: '\\sum_{i=1}^m 2^{\\ell_{\\max} - \\ell_i} \\le 2^{\\ell_{\\max}} \\iff \\sum_{i=1}^m 2^{-\\ell_i} \\le 1.',
                  note: 'Conversely, sorting lengths ℓ₁ ≤ ℓ₂ ≤ … ≤ ℓ_m and assigning disjoint dyadic sub-intervals of width 2^(−ℓᵢ) inside [0, 1) builds a valid prefix-free code. Sanity check: lengths (1, 2, 3, 3) spend 0.5 + 0.25 + 0.125 + 0.125 = 1.00 exactly.',
                },
                {
                  label: 'McMillan (1956) — Expand k-th power for ANY uniquely decodable code',
                  tex: '\\left(\\sum_{i=1}^m D^{-\\ell_i}\\right)^k = \\sum_{x_1 \\dots x_k \\in \\mathcal{X}^k} D^{-\\ell(x_1 \\dots x_k)} = \\sum_{L = k}^{k \\ell_{\\max}} N(L)\\, D^{-L}',
                  note: 'Here N(L) is the number of k-symbol messages whose concatenated codewords have total length L.',
                },
                {
                  label: 'Bound N(L) ≤ D^L via unique decodability and take k → ∞',
                  tex: 'N(L) \\le D^L \\implies \\left(\\sum_{i=1}^m D^{-\\ell_i}\\right)^k \\le k\\,\\ell_{\\max} \\implies \\sum_{i=1}^m D^{-\\ell_i} \\le \\lim_{k \\to \\infty} (k\\,\\ell_{\\max})^{1/k} = 1.',
                  note: 'If two k-symbol tuples produced the same L-symbol string, unique decodability would fail! Since a linear polynomial k·ℓ_max cannot dominate an exponential K^k for K > 1, we must have K ≤ 1.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Think of <MathFormula tex="2^{-\ell_i}" /> as the <strong>dyadic area</strong> (or probability budget)
                spent by assigning a codeword of length <MathFormula tex="\ell_i" /> bits. A 1-bit codeword spends half
                of the entire binary code space (<MathFormula tex="2^{-1} = 0.50" />); a 2-bit codeword spends a quarter
                (<MathFormula tex="2^{-2} = 0.25" />). Thus a 4-symbol code with lengths <code>(1, 2, 3, 3)</code>{' '}
                spends <MathFormula tex="0.50 + 0.25 + 0.125 + 0.125 = 1.00" />—filling the entire unit interval with
                zero leftover leaves—whereas <code>(1, 1, 3, 3)</code> overspends at{' '}
                <MathFormula tex="1.25 &gt; 1" /> and is impossible.
              </p>
              <p>
                McMillan’s polynomial trick in Steps 3–4 is one of the cleanest arguments in theoretical computer
                science. Even if a clever non-prefix uniquely decodable code somehow cheated on single symbols,
                concatenating <MathFormula tex="k" /> symbols causes its Kraft power <MathFormula tex="K^k" /> to grow
                exponentially while the number of distinct bitstrings of length at most{' '}
                <MathFormula tex="k\ell_{\max}" /> only bounds <MathFormula tex="N(L) D^{-L} \le 1" /> linearly in{' '}
                <MathFormula tex="k\ell_{\max}" />. Taking the <MathFormula tex="k" />-th root as{' '}
                <MathFormula tex="k \to \infty" /> forces <MathFormula tex="K \le 1" />.
              </p>
              <p>
                Because every length tuple satisfying <MathFormula tex="\sum D^{-\ell_i} \le 1" /> can be realized by
                a prefix-free tree, non-prefix uniquely decodable codes offer zero compression advantage over
                instantaneous trees. Next, we pair Kraft’s length budget with Shannon entropy to derive the exact lower
                and upper bounds on optimal expected codeword length.
              </p>
              <Callout kind="pitfall" title="Incomplete vs. Complete Codes">
                If <MathFormula tex="\sum 2^{-\ell_i} &lt; 1" />, the binary tree has unused leaf capacity—you can always
                shorten at least one codeword by deleting a redundant trailing bit and achieve a strictly lower average
                length! Every optimal prefix-free code for <MathFormula tex="|\mathcal{X}| \ge 2" /> is a{' '}
                <em>full</em> binary tree with <MathFormula tex="\sum 2^{-\ell_i} = 1" />.
              </Callout>
            </>
          ),
          terms: ['Kraft–McMillan Inequality', 'Prefix-Free (Instantaneous) Code'],
          references: [
            {
              label: 'A Device for Quantizing, Grouping, and Coding Amplitude-Modulated Pulses',
              authors: 'Kraft, L. G.',
              venue: 'M.S. Thesis, Massachusetts Institute of Technology (MIT)',
              year: 1949,
            },
            {
              label: 'Two Inequalities Implied by Unique Decodability',
              authors: 'McMillan, B.',
              venue: 'IRE Transactions on Information Theory, 2(4), pp. 115–116',
              year: 1956,
            },
          ],
        },
        {
          id: 'shannon-source-coding-bound',
          title: 'Shannon Source Coding Theorem: H(X) ≤ L̄* < H(X) + 1',
          subtitle: 'Linking Shannon entropy H(X) and Kullback–Leibler (KL) divergence directly to optimal prefix-free lengths',
          tag: 'Concept · Entropy Limit',
          fragments: 0,
          takeaway:
            'Any mismatch between codeword lengths ℓᵢ and true surprisal −log₂ pᵢ adds exact Kullback–Leibler (KL) overhead D_KL(P ‖ Q), bounding optimal integer prefix codes inside [H(X), H(X) + 1).',
          visual: (
            <Derivation
              title="Deriving Shannon’s Lower & Upper Bounds on Expected Codeword Length L̄"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define implied dyadic distribution Q from any Kraft-valid lengths ℓᵢ',
                  tex: 'Z = \\sum_{i=1}^m 2^{-\\ell_i} \\le 1, \\qquad q_i = \\frac{2^{-\\ell_i}}{Z} \\implies \\ell_i = -\\log_2 q_i - \\log_2 Z.',
                  note: 'Here Z ≤ 1 is the Kraft sum; normalizing by Z turns 2^(−ℓᵢ) into a valid probability distribution Q.',
                },
                {
                  label: 'Compute expected length L̄ as Entropy + KL Divergence + Slack',
                  tex: '\\bar{L} = \\sum_{i=1}^m p_i \\ell_i = \\sum_{i=1}^m p_i \\log_2 \\frac{1}{p_i} + \\sum_{i=1}^m p_i \\log_2 \\frac{p_i}{q_i} + \\log_2 \\frac{1}{Z} = H(X) + D_{\\mathrm{KL}}(P \\| Q) + \\log_2 \\frac{1}{Z}.',
                  note: 'Here H(X) = −∑ pᵢ log₂ pᵢ is Shannon entropy and D_KL(P ‖ Q) = ∑ pᵢ log₂(pᵢ / qᵢ) is KL divergence. By Gibbs’ inequality (D_KL(P ‖ Q) ≥ 0, with equality iff P = Q) and Z ≤ 1 ⇒ log₂(1/Z) ≥ 0, we obtain the universal converse L̄ ≥ H(X).',
                },
                {
                  label: 'Achieve upper bound via Shannon–Fano lengths ℓᵢ = ⌈−log₂ pᵢ⌉',
                  tex: '\\sum_{i=1}^m 2^{-\\lceil -\\log_2 p_i \\rceil} \\le \\sum_{i=1}^m 2^{\\log_2 p_i} = \\sum_{i=1}^m p_i = 1 \\quad (\\text{Kraft-valid!})',
                  note: 'Rounding −log₂ pᵢ up to the next integer shrinks 2^(−ℓᵢ) ≤ pᵢ, guaranteeing the Kraft sum never exceeds 1.',
                },
                {
                  label: 'Bound the ceiling rounding penalty strictly below 1 bit/symbol',
                  tex: '\\ell_i < -\\log_2 p_i + 1 \\implies \\bar{L}^* \\le \\sum_{i=1}^m p_i (-\\log_2 p_i + 1) = H(X) + 1.',
                  note: 'Thus the optimal prefix-free code satisfies H(X) ≤ L̄* < H(X) + 1—equality holds iff P is dyadic (every pᵢ = 2^(−kᵢ)).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step 2 binds entropy, mismatch cost, and tree completeness into a single identity:{' '}
                <MathFormula tex="\bar{L} - H(X) = D_{\mathrm{KL}}(P \| Q) + \log_2(1/Z)" />. Here{' '}
                <MathFormula tex="H(X) = -\sum p_i \log_2 p_i" /> measures the true average surprisal of the source,
                and the Kullback–Leibler (KL) divergence <MathFormula tex="D_{\mathrm{KL}}(P \| Q) \ge 0" /> (always
                non-negative by Gibbs’ inequality, vanishing if and only if <MathFormula tex="P = Q" />) measures the
                extra bits paid because integer lengths <MathFormula tex="\ell_i" /> force a{' '}
                <strong>dyadic model</strong> <MathFormula tex="q_i = 2^{-\ell_i} / Z" />.
              </p>
              <p>
                Plug in a concrete 4-symbol dyadic source <MathFormula tex="P = (0.50, 0.25, 0.125, 0.125)" />: its
                exact surprisals are <MathFormula tex="(1, 2, 3, 3)" />, so <MathFormula tex="H(X) = 1.75" /> bits,
                lengths <MathFormula tex="(1, 2, 3, 3)" /> yield <MathFormula tex="Q = P" />, and{' '}
                <MathFormula tex="D_{\mathrm{KL}} = 0" /> hits <MathFormula tex="\bar{L}^* = 1.75" /> bits exactly.
                Whenever probabilities are not powers of <MathFormula tex="1/2" />, rounding{' '}
                <MathFormula tex="\lceil -\log_2 p_i \rceil &lt; -\log_2 p_i + 1" /> adds a strictly sub-1-bit penalty
                per symbol.
              </p>
              <p>
                For high-entropy alphabets (like text bytes where <MathFormula tex="H(X) \approx 5\text{–}7" /> bits),
                a fraction of a bit is modest; for skewed binary streams (<MathFormula tex="H(X) = 0.286" /> bits), a{' '}
                <MathFormula tex="+0.714" />-bit floor is disastrous—motivating Arithmetic Coding and Asymmetric Numeral
                Systems (<code>ANS</code>) in Topic 4.2. First, let us test your intuition with a quick diagnostic
                check on Kraft–McMillan.
              </p>
              <Callout kind="invariant" title="Asymptotic Block Limit">
                Applying a symbol-by-symbol prefix code to <MathFormula tex="n" />-symbol blocks{' '}
                <MathFormula tex="X^n" /> divides the <code>+1</code> rounding penalty across <MathFormula tex="n" />{' '}
                symbols: <MathFormula tex="H(X) \le \frac{1}{n}\bar{L}_n^* &lt; H(X) + \frac{1}{n}" /> for independent
                identically distributed (i.i.d.) sources.
              </Callout>
            </>
          ),
          terms: ['Shannon Source Coding Theorem', 'Kullback–Leibler (KL) Divergence'],
          references: [
            {
              label: 'A Mathematical Theory of Communication',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, 27(3), pp. 379–423',
              year: 1948,
            },
            {
              label: 'Elements of Information Theory (Chapter 5.3–5.4)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley-Interscience, 2nd Edition',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-kraft-and-shannon-bound',
          title: 'Diagnostic Check: Kraft–McMillan & Uniquely Decodable Bounds',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          takeaway:
            'Any valid uniquely decodable binary code must obey Σ 2^(−ℓᵢ) ≤ 1 and achieve expected length L̄ ≥ H(X), regardless of whether it is prefix-free.',
          visual: (
            <CheckQuestion
              scenario="A telemetry protocol encodes 4 event types with probabilities P = (0.50, 0.25, 0.125, 0.125), so H(X) = 1.75 bits/event. An engineer proposes a clever non-prefix uniquely decodable code with codeword lengths (1, 1, 3, 3) to drop the expected length to 0.50(1) + 0.25(1) + 0.125(3) + 0.125(3) = 1.50 bits/event."
              prompt="Why is the proposed (1, 1, 3, 3) code mathematically impossible—even without prefix-freedom?"
              options={[
                {
                  id: 'a',
                  label: 'Kraft–McMillan sum is 1.25 > 1 (and 1.50 < H(X) = 1.75)',
                  detail: 'Both McMillan’s inequality (Σ 2⁻ˡᵢ ≤ 1) and Shannon’s converse (L̄ ≥ H(X)) rule it out.',
                },
                {
                  id: 'b',
                  label: 'Only prefix-free codes fail at (1, 1, 3, 3); non-prefix codes work with lookahead',
                  detail: 'Claims non-prefix uniquely decodable codes can beat Σ 2⁻ˡᵢ ≤ 1 using buffering.',
                },
                {
                  id: 'c',
                  label: 'Kraft–McMillan allows Σ 2⁻ˡᵢ ≤ 2 for non-prefix codes, so only H(X) is violated',
                  detail: 'Misstates the Kraft–McMillan upper bound as 2 instead of 1.',
                },
                {
                  id: 'd',
                  label: 'Lengths (1, 1, 3, 3) are valid, but Shannon’s theorem requires block size n ≥ 2',
                  detail: 'Incorrectly assumes 1.50 bits/event is achievable on 4 symbols.',
                },
              ]}
              correctId="a"
              explanation="For lengths (1, 1, 3, 3), the Kraft–McMillan sum is 2⁻¹ + 2⁻¹ + 2⁻³ + 2⁻³ = 0.5 + 0.5 + 0.125 + 0.125 = 1.25 > 1. By McMillan’s Theorem, NO uniquely decodable binary code (prefix-free or not!) can have those lengths. Furthermore, 1.50 < H(X) = 1.75 violates Shannon’s Source Coding converse L̄ ≥ H(X). Notice that since P is dyadic, (1, 2, 3, 3) achieves exact H(X) = 1.75 bits/event."
            />
          ),
          notes: (
            <>
              <p>
                Every valid dyadic distribution <MathFormula tex="P = (2^{-1}, 2^{-2}, 2^{-3}, 2^{-3})" /> already hits
                the Kraft equality <MathFormula tex="\sum 2^{-\ell_i} = 1" /> with zero slack. Trying to shorten the
                second symbol from length 2 to length 1 pushes the Kraft–McMillan sum to{' '}
                <MathFormula tex="0.5 + 0.5 + 0.125 + 0.125 = 1.25 &gt; 1" /> and drops expected length to{' '}
                <MathFormula tex="1.50 &lt; H(X) = 1.75" />—violating both McMillan’s theorem and Shannon’s converse
                simultaneously.
              </p>
              <p>
                Notice that the feasible dyadic assignment <code>(1, 2, 3, 3)</code> achieves exact{' '}
                <MathFormula tex="\bar{L}^* = 1.75" /> bits/event. In Section 4.1.2, we move from testing candidate
                length vectors to <em>constructing</em> the provably optimal prefix tree automatically for any
                arbitrary probability distribution using Huffman’s greedy algorithm.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'huffman-optimality-and-canonical',
      number: '4.1.2',
      title: 'Optimal Huffman Trees, Canonical Lookup Tables (LUTs) & the 1-Bit Floor',
      depth: 'mechanism',
      summary:
        'Derive Huffman’s greedy optimality via the sibling-exchange lemma, engineer Canonical Huffman codes and O(1) Lookup Tables (LUTs) used in DEFLATE and Zstandard (zstd), and quantify the 1-bit integer bottleneck.',
      prerequisites: ['Section 4.1.1 (Kraft–McMillan & Shannon Bound)'],
      terms: [
        'Huffman Coding',
        'Canonical Huffman Code',
        'Lookup Table (LUT)',
        'Dyadic Quantization Penalty',
      ],
      slides: [
        {
          id: 'huffman-greedy-optimality',
          title: 'Huffman Coding: Provably Optimal Integer-Length Prefix Trees',
          subtitle: 'Bottom-up greedy merging achieves the minimum possible expected length L̄* among all prefix-free codes',
          tag: 'Mechanism · Huffman Proof',
          fragments: 2,
          takeaway:
            'By the sibling-exchange lemma, the two least probable symbols always share the deepest internal parent; greedy bottom-up merging reduces an n-symbol problem optimally to n − 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HuffmanExchangeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. O(n) Two-Queue Construction</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Once symbols are sorted by probability <MathFormula tex="p_1 \le \dots \le p_n" />, keep two
                      queues—sorted leaves <MathFormula tex="Q_1" /> and merged internal nodes <MathFormula tex="Q_2" />.
                      Because merged sums arrive in non-decreasing order, popping the minimum twice takes{' '}
                      <MathFormula tex="O(1)" /> time per merge (<MathFormula tex="O(n)" /> total)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Optimal ≠ Equal to H(X)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Huffman is optimal <em>over integer-length prefix codes</em>, guaranteeing{' '}
                      <MathFormula tex="H(X) \le \bar{L}_{\mathrm{Huff}} &lt; H(X) + \min(p_{\max} + 0.086,\, 1)" />{' '}
                      (Gallager’s tight upper bound). Yet when <MathFormula tex="p_{\max} \to 1" />, it still pays ≥ 1
                      bit per symbol!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 1951, David Huffman solved a term paper problem posed by Robert Fano, who had proposed top-down{' '}
                <em>Shannon–Fano</em> splitting (partitioning probabilities into nearly 50/50 halves). Top-down
                splitting can be strictly suboptimal: on <MathFormula tex="(0.35, 0.17, 0.17, 0.16, 0.15)" />, a 50/50
                split gives lengths <code>(2, 2, 2, 3, 3)</code> (<MathFormula tex="\bar{L} = 2.31" /> bits), whereas
                Huffman’s bottom-up merge produces <code>(1, 3, 3, 3, 3)</code> (<MathFormula tex="\bar{L} = 2.30" />{' '}
                bits).
              </p>
              <p>
                Trace the 4-symbol merge in Panel A above step by step: <code>C (0.15)</code> and <code>D (0.10)</code>{' '}
                merge into <code>0.25</code>; next, <code>B (0.25)</code> merges with <code>0.25</code> into{' '}
                <code>0.50</code>; finally, <code>A (0.50)</code> merges with <code>0.50</code> at the root. The
                resulting expected length is <MathFormula tex="0.50(1)+0.25(2)+0.15(3)+0.10(3)=1.750" /> bits/symbol—just{' '}
                <MathFormula tex="0.007" /> bits above <MathFormula tex="H(X) = 1.743" />! Panel B shows why greedy
                merging is optimal by induction: swapping a heavier symbol up and a rarer symbol down never increases{' '}
                <MathFormula tex="\sum p_i \ell_i" />.
              </p>
              <p>
                In 1978, Robert Gallager proved an even tighter redundancy bound than <MathFormula tex="H(X) + 1" />:
                single-symbol Huffman overhead never exceeds{' '}
                <MathFormula tex="p_{\max} + 1 + \log_2(\log_2 e) - \log_2 e \approx p_{\max} + 0.086" /> bits when{' '}
                <MathFormula tex="p_{\max} &lt; 0.5" />, and <MathFormula tex="2 - H(p_{\max}) - p_{\max}" /> when{' '}
                <MathFormula tex="p_{\max} \ge 0.5" /> (approaching 1 full bit as{' '}
                <MathFormula tex="p_{\max} \to 1" />). Next, we see how real codecs serialize and decode Huffman trees
                at gigabytes per second without pointer chasing.
              </p>
              <Callout kind="invariant" title="Length-Bounded Huffman (Package-Merge)">
                Production codecs like DEFLATE (RFC 1951) and Zstandard (zstd) cap maximum codeword length at{' '}
                <MathFormula tex="\ell_{\max} \le 15" /> or <MathFormula tex="11" /> bits so codewords fit in a compact
                CPU Lookup Table (LUT). When skewed frequencies try to build a depth-20 tree, codecs run the{' '}
                <strong>Package-Merge</strong> algorithm (Larmore &amp; Hirschberg, 1990) to find the optimal
                prefix-free code subject to <MathFormula tex="\ell_i \le \ell_{\max}" />.
              </Callout>
            </>
          ),
          terms: ['Huffman Coding'],
          references: [
            {
              label: 'A Method for the Construction of Minimum-Redundancy Codes',
              authors: 'Huffman, D. A.',
              venue: 'Proceedings of the IRE, 40(9), pp. 1098–1101',
              year: 1952,
            },
            {
              label: 'Variations on a Theme by Huffman',
              authors: 'Gallager, R. G.',
              venue: 'IEEE Transactions on Information Theory, 24(6), pp. 668–674',
              year: 1978,
            },
          ],
        },
        {
          id: 'huffman-code-walkthrough-and-canonical',
          title: 'Canonical Huffman Codes & Single-Cycle Lookup Table (LUT) Decoding',
          subtitle: 'Used in Zstandard (zstd), DEFLATE, and Joint Photographic Experts Group (JPEG): transmit only bit-lengths, decode in O(1) per symbol',
          tag: 'Internals · Canonical Huffman',
          fragments: 0,
          takeaway:
            'Canonical Huffman assigns deterministic left-shifted codewords from sorted bit-lengths alone, slashing header metadata and enabling branchless 2^(max_len)-entry Lookup Table (LUT) decoding.',
          visual: (
            <CodeWalkthrough
              title="Canonical Huffman Assignment & Branchless O(1) Lookup Table (LUT) Builder"
              filename="canonical_huffman.py"
              language="python"
              code={CANONICAL_HUFFMAN_CODE}
              steps={[
                {
                  title: '1. Sort by (bit_length, symbol) — zero tree pointers',
                  lines: [3, 4],
                  tag: 'Compact Header',
                  explanation:
                    'Because any two prefix codes with identical length vectors have identical expected bit rate L̄, the encoder only writes the array of integer lengths L[0..n-1] to the file header—no tree topology or parent/child pointers needed!',
                },
                {
                  title: '2. Shift left on depth jumps to guarantee prefix-freedom',
                  lines: [9, 10, 11, 12, 13],
                  tag: 'Canonical Rule',
                  explanation:
                    'Sorting numerically orders codewords lexicographically within each depth. When bit_len increases by Δ = bit_len − prev_len, shifting left by Δ moves past all used subtrees before assigning the next leaf. Example (A:1, B:2, C:3, D:3): A→0, B→(1≪1)=10, C→(11≪1)=110, D→111.',
                },
                {
                  title: '3. Replicate suffixes into a flat 2^max_len Lookup Table',
                  lines: [16, 17, 18, 19, 20, 21, 22, 23],
                  tag: 'Branchless Decode',
                  explanation:
                    'Instead of walking a pointer tree bit-by-bit (1 branch misprediction per bit!), the Central Processing Unit (CPU) peeks max_len bits from a 64-bit bit-buffer, indexes table[peek] in 1 cycle to get (sym, bit_len), and advances the buffer by bit_len bits.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Bit-by-bit traversal of a pointer-based Huffman tree is catastrophic on modern superscalar Central
                Processing Units (CPUs): every random compressed bit triggers an unpredictable branch (
                <code>if (bit) node = node-&gt;right</code>), flushing the pipeline roughly 15 cycles per bit.{' '}
                <strong>Canonical Huffman</strong> fixes both header size and decode speed by reconstructing
                deterministic codewords purely from sorted bit-lengths.
              </p>
              <p>
                Trace <code>build_canonical_huffman</code> on our 4-symbol lengths{' '}
                <code>{'{A: 1, B: 2, C: 3, D: 3}'}</code>: <code>A</code> starts at <code>0</code> and increments{' '}
                <code>code</code> to <code>1</code>; <code>B</code> shifts left by <code>2 − 1 = 1</code> to become{' '}
                <code>10₂</code> (then <code>code = 11₂</code>); <code>C</code> shifts left to <code>110₂</code>; and{' '}
                <code>D</code> takes <code>111₂</code>. With <code>max_len = 3</code>, <code>build_decode_lut</code>{' '}
                replicates <code>A</code> across all 4 slots <code>000..011</code> and <code>B</code> across{' '}
                <code>100..101</code>, producing a flat 8-entry table.
              </p>
              <p>
                In <strong>Zstandard (zstd)</strong>, weights are capped at <MathFormula tex="\ell_{\max} \le 11" />{' '}
                bits, so the full decode LUT holds <MathFormula tex="2^{11} = 2048" /> two-byte entries (just 4 KB—hot
                inside L1 data cache). Each symbol decode reduces to three branchless steps: peek 11 bits from the
                bit-buffer, read <code>(symbol, nbits) = LUT[peek11]</code> in one L1 hit, and advance the buffer by{' '}
                <code>nbits</code>. Yet even with O(1) decoding, Huffman hits a fundamental compression wall on skewed
                sources, as the next slide quantifies.
              </p>
              <Callout kind="production" title="Multi-Stream Huffman in Zstandard (zstd)">
                Even with a branchless LUT, sequential bit consumption creates a loop-carried data dependency (the next
                peek offset depends on the previous <code>nbits</code>). So Zstandard splits literal blocks into{' '}
                <strong>4 independent interleaved bitstreams</strong>, keeping 4 CPU decode dependency chains in flight
                simultaneously!
              </Callout>
            </>
          ),
          terms: ['Canonical Huffman Code', 'Lookup Table (LUT)'],
          references: [
            {
              label: 'Generating a Canonical Prefix Code',
              authors: 'Schwartz, E. S. & Kallick, B.',
              venue: 'Journal of the ACM, 11(3), pp. 302–307',
              year: 1964,
            },
            {
              label: 'RFC 1951: DEFLATE Compressed Data Format Specification',
              authors: 'Deutsch, P.',
              venue: 'Internet Engineering Task Force (IETF)',
              year: 1996,
            },
            {
              label: 'RFC 8878: Zstandard Compression and the application/zstd Media Type',
              authors: 'Collet, Y. & Kucherawy, M.',
              venue: 'Internet Engineering Task Force (IETF)',
              year: 2021,
            },
          ],
        },
        {
          id: 'huffman-1bit-ceiling-and-block-coding',
          title: 'The 1-Bit Integer Quantization Ceiling & Block-Coding Explosion',
          subtitle: 'Why Huffman wastes 250%+ bandwidth on skewed streams (p_A = 0.95) and why k-symbol blocking explodes memory',
          tag: 'Mechanism · Dyadic Gap',
          fragments: 0,
          takeaway:
            'Single-symbol Huffman must emit at least 1 bit per symbol even when H(X) = 0.286 bits; k-tuple blocking shrinks the gap by 1/k but blows up the Lookup Table size exponentially as |𝒳|^k.',
          visual: (
            <MetricChart
              title="Bits per Symbol on Binary Source P = (0.95, 0.05), Exact Entropy H(X) = 0.2864 bits/sym"
              defaultScale="linear"
              allowScaleToggle={true}
              items={[
                {
                  label: 'Shannon Entropy Limit H(X)',
                  sublabel: 'Theoretical lossless lower bound',
                  value: 0.2864,
                  displayValue: '0.286 bits/sym',
                  tone: 'ok',
                },
                {
                  label: 'Arithmetic / Asymmetric Numeral Systems (ANS)',
                  sublabel: 'Fractional-bit precision, O(|𝒳|) table',
                  value: 0.289,
                  displayValue: '0.289 bits/sym',
                  tone: 'teal',
                },
                {
                  label: '4-Symbol Block Huffman (2⁴=16 leaves)',
                  sublabel: 'L̄₄ / 4 = 1.469 / 4 reduces +1/4 slack, 16-entry code',
                  value: 0.3672,
                  displayValue: '0.367 bits/sym',
                  tone: 'accent',
                },
                {
                  label: '2-Symbol Block Huffman (2²=4 leaves)',
                  sublabel: 'L̄₂ / 2 = 1.1475 / 2 bits per symbol',
                  value: 0.5738,
                  displayValue: '0.574 bits/sym',
                  tone: 'purple',
                },
                {
                  label: 'Single-Symbol Huffman (k = 1)',
                  sublabel: 'Forced to emit 1 full bit on 0.95-prob "A"!',
                  value: 1.0,
                  displayValue: '1.000 bits/sym',
                  tone: 'danger',
                },
              ]}
              footnote="Even at 4-symbol blocking on a tiny 2-symbol alphabet, Huffman still pays +28.2% redundancy (0.367 vs. 0.286). On a 256-byte alphabet, 2-symbol blocking requires 256² = 65,536 leaves!"
            />
          ),
          notes: (
            <>
              <p>
                Consider a sparse binary flag stream or Lempel–Ziv 1977 (LZ77) match-type stream where <code>A</code>{' '}
                occurs <MathFormula tex="95\%" /> of the time (<MathFormula tex="-\log_2 0.95 = 0.074" /> bits of
                surprisal) and <code>B</code> occurs <MathFormula tex="5\%" /> of the time (
                <MathFormula tex="-\log_2 0.05 = 4.322" /> bits). Its exact Shannon entropy is{' '}
                <MathFormula tex="H(0.95, 0.05) = 0.95(0.074) + 0.05(4.322) = 0.2864" /> bits/symbol, yet single-symbol
                Huffman assigns <code>A → 0</code> and <code>B → 1</code>—burning a full <MathFormula tex="1.000" />{' '}
                bit/symbol for zero compression.
              </p>
              <p>
                Grouping symbols into blocks amortizes the integer rounding floor, as the bars illustrate. At{' '}
                <MathFormula tex="k = 2" />, the pair probabilities <code>AA (0.9025)</code>, <code>AB (0.0475)</code>,{' '}
                <code>BA (0.0475)</code>, and <code>BB (0.0025)</code> receive Huffman lengths <code>(1, 2, 3, 3)</code>,
                giving <MathFormula tex="\bar{L}_2 = 1.1475" /> bits per pair, or <MathFormula tex="0.574" />{' '}
                bits/symbol—still double Shannon’s limit. Expanding to <MathFormula tex="k = 4" /> (16 leaves) lowers
                the rate to <MathFormula tex="\bar{L}_4 / 4 = 1.469 / 4 = 0.367" /> bits/symbol, which is still{' '}
                <MathFormula tex="+28.2\%" /> above entropy.
              </p>
              <p>
                While blocking works on a tiny 2-symbol toy alphabet, it explodes exponentially as{' '}
                <MathFormula tex="|\mathcal{X}|^k" /> on real byte alphabets. Before breaking that 1-bit ceiling with
                Arithmetic Coding and Asymmetric Numeral Systems in Topic 4.2, pause to verify Canonical Huffman and
                length-bounded coding in the diagnostic check next.
              </p>
              <Callout kind="research" title="Why Block Coding Fails on Large Alphabets">
                To eliminate the integer rounding tax via blocking, you would need block size{' '}
                <MathFormula tex="k \ge 10" />. On a 256-symbol alphabet, <MathFormula tex="256^{10} = 2^{80}" />{' '}
                leaves—completely impossible to store or train! We need an entropy coder that represents{' '}
                <strong>fractional bits per symbol</strong> directly with <MathFormula tex="O(|\mathcal{X}|)" /> memory.
              </Callout>
            </>
          ),
          terms: ['Dyadic Quantization Penalty', 'Huffman Coding'],
        },
        {
          id: 'check-huffman-canonical-redundancy',
          title: 'Diagnostic Check: Huffman Optimality & Canonical Lookup Tables',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          takeaway:
            'Canonical Huffman transmits only bit-lengths L[sym] rather than tree pointers, and its redundancy comes from dyadic rounding 2^(−ℓᵢ) rather than suboptimal tree construction.',
          visual: (
            <CheckQuestion
              scenario="A Zstandard (zstd) literal block has 256 byte values, dominated by 0x00 at probability 0.90 and 255 rare byte values sharing the remaining 0.10. Maximum codeword length is capped at 11 bits via Package-Merge, and the header stores Canonical Huffman lengths L[0..255]."
              prompt="Which statement accurately describes the bitrate and decode mechanics of this Canonical Huffman code?"
              options={[
                {
                  id: 'a',
                  label: '0x00 gets ~0.152 bits/byte because Package-Merge allows fractional codeword lengths',
                  detail: 'Prefix-free codewords are integer bitstrings and cannot emit 0.152 bits per symbol.',
                },
                {
                  id: 'b',
                  label: '0x00 still costs ≥ 1 bit/byte (≥ 6× its 0.152-bit surprisal), decoded in 1 LUT lookup',
                  detail: 'Every symbol consumes ≥ 1 integer bit, while a 2048-entry table decodes any symbol in O(1).',
                },
                {
                  id: 'c',
                  label: 'Canonical ordering requires storing both parent pointers and symbol frequencies in the header',
                  detail: 'Canonical reconstruction needs ONLY the bit-length array L[0..255].',
                },
                {
                  id: 'd',
                  label: 'Capping length at 11 bits makes the code non-prefix, requiring lookahead buffering',
                  detail: 'Package-Merge produces a valid prefix-free tree with max depth ≤ 11.',
                },
              ]}
              correctId="b"
              explanation="Every prefix-free binary codeword has integer length ≥ 1 bit, so 0x00 (surprisal −log₂ 0.90 = 0.152 bits) is forced to take 1 full bit—paying at least a 6.5× overhead on 0x00! On the decode side, Canonical Huffman reconstructs all codewords deterministically from L[0..255] alone and populates a 2¹¹ = 2048-entry Lookup Table (LUT) for single-cycle branchless decoding."
            />
          ),
          notes: (
            <>
              <p>
                Length-bounded algorithms like Package-Merge enforce the maximum depth constraint{' '}
                <MathFormula tex="\ell_i \le 11" /> so the Canonical Huffman decode table stays compact at{' '}
                <MathFormula tex="2^{11} = 2048" /> entries (4 KB in L1 cache) and reconstructs deterministically from{' '}
                <code>L[0..255]</code> alone. However, every prefix codeword must still emit at least 1 full integer
                bit, leaving <code>0x00</code> (<MathFormula tex="-\log_2 0.90 = 0.152" /> bits) overpriced by{' '}
                <MathFormula tex="6.6\times" />.
              </p>
              <p>
                Notice how cleanly this sets up Topic 4.2: whenever a data stream has one dominant symbol (such as zeros,
                spaces, or small LZ77 match-length bins with <MathFormula tex="p &gt; 0.5" />), Huffman hits a hard
                1-bit wall. Arithmetic Coding and Asymmetric Numeral Systems (ANS) break straight through that wall!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
