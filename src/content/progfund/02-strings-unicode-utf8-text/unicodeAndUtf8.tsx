import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { Utf8GraphemeSliceLab } from './labs/Utf8GraphemeSliceLab';

function FourTextLayersSvg() {
  return (
    <svg
      viewBox="0 0 780 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="The four layers of text representation from raw UTF-8 bytes up through UTF-16 code units, Unicode scalar values, and user-perceived grapheme clusters"
    >
      {[
        { y: 14, bg: 'var(--ok-soft)', bd: 'var(--ok-border)', fg: 'var(--ok)', title: 'Layer 4 · Grapheme Cluster (User-Perceived Character)', ex: 'Example: "👨‍👩‍👧‍👦" = 1 cluster   |   "e\u0301" = 1 cluster   |   "A" = 1 cluster' },
        { y: 68, bg: 'var(--purple-soft)', bd: 'var(--purple-border)', fg: 'var(--purple)', title: 'Layer 3 · Unicode Scalar Value (Code Point minus surrogates)', ex: 'U+0041 ("A")  ·  U+00E9 ("é")  ·  U+1F600 ("😀")  ·  U+200D (ZWJ)' },
        { y: 122, bg: 'var(--warn-soft)', bd: 'var(--warn-border)', fg: 'var(--warn)', title: 'Layer 2 · Encoding Code Unit (UTF-16 16-bit / UTF-8 8-bit)', ex: 'UTF-16 (JS/Java/C#): "😀" = 2 units (surrogate pair D83D DE00)' },
        { y: 176, bg: 'var(--accent-soft)', bd: 'var(--accent-border)', fg: 'var(--accent)', title: 'Layer 1 · Raw Wire & Memory Bytes (UTF-8 octet stream)', ex: 'UTF-8: "A" = 41  ·  "é" = C3 A9  ·  "€" = E2 82 AC  ·  "😀" = F0 9F 98 80' },
      ].map((row) => (
        <g key={row.title}>
          <rect x="24" y={row.y} width="732" height="44" rx="8" fill={row.bg} stroke={row.bd} strokeWidth="1.5" />
          <text x="42" y={row.y + 19} fontSize="11.2" fontWeight="700" fill={row.fg}>{row.title}</text>
          <text x="42" y={row.y + 35} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{row.ex}</text>
        </g>
      ))}
    </svg>
  );
}

function Utf8PrefixTableSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="UTF-8 variable-length byte prefix rules for 1-byte, 2-byte, 3-byte, and 4-byte encoded Unicode scalar values"
    >
      <text x="390" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        UTF-8 Self-Synchronizing Prefix Rules (Ken Thompson &amp; Rob Pike, 1992)
      </text>
      {[
        { y: 38, label: '1 byte (7 bits)', range: 'U+0000 – U+007F', pattern: '0xxxxxxx', tone: 'var(--ok)', soft: 'var(--ok-soft)', bd: 'var(--ok-border)' },
        { y: 76, label: '2 bytes (11 bits)', range: 'U+0080 – U+07FF', pattern: '110xxxxx  10xxxxxx', tone: 'var(--accent)', soft: 'var(--accent-soft)', bd: 'var(--accent-border)' },
        { y: 114, label: '3 bytes (16 bits)', range: 'U+0800 – U+FFFF', pattern: '1110xxxx  10xxxxxx  10xxxxxx', tone: 'var(--purple)', soft: 'var(--purple-soft)', bd: 'var(--purple-border)' },
        { y: 152, label: '4 bytes (21 bits)', range: 'U+10000 – U+10FFFF', pattern: '11110xxx  10xxxxxx  10xxxxxx  10xxxxxx', tone: 'var(--warn)', soft: 'var(--warn-soft)', bd: 'var(--warn-border)' },
      ].map((r) => (
        <g key={r.label}>
          <rect x="20" y={r.y} width="740" height="31" rx="6" fill={r.soft} stroke={r.bd} strokeWidth="1.2" />
          <text x="36" y={r.y + 20} fontSize="10.5" fontWeight="700" fill={r.tone}>{r.label}</text>
          <text x="172" y={r.y + 20} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{r.range}</text>
          <text x="346" y={r.y + 20} fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>{r.pattern}</text>
        </g>
      ))}
    </svg>
  );
}

export const unicodeAndUtf8Topic: Topic = {
  id: 'unicode-and-utf8',
  number: '2.1',
  title: 'ASCII, Unicode Scalar Values, UTF-8 & Graphemes',
  summary:
    'Why "character" is ambiguous, how UTF-8 encodes 1.1 million Unicode code points self-synchronizingly, and how naive string slicing crashes or corrupts text.',
  status: 'ready',
  sections: [
    {
      id: 'four-layers-text',
      number: '2.1.1',
      title: 'From ASCII to Unicode: The Four Layers of Text',
      depth: 'concept',
      summary: 'Stop treating strings as arrays of characters — every string has four distinct lengths depending on the layer.',
      terms: ['ASCII', 'code point', 'scalar value', 'code unit', 'grapheme cluster', 'surrogate pair'],
      slides: [
        {
          id: 'pf-2-1-1-primer',
          title: 'What Is "Length" of a String? There Are Four Right Answers',
          subtitle: 'The word "café" has length 4, 5, or 6 depending on which abstraction layer you ask.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Always specify the unit: bytes, UTF-16 code units, Unicode scalar values, or grapheme clusters.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FourTextLayersSvg />
              <Fragment index={1}>
                <div className="panel-box">
                  <p className="panel-box-title">Zero-Lookup Text Vocabulary</p>
                  <div className="kv-list">
                    <div className="kv-row"><span><strong>ASCII</strong></span><span>7-bit encoding (0–127): English letters, digits, control codes</span></div>
                    <div className="kv-row"><span><strong>Code Point</strong></span><span>Integer ID in Unicode (U+0000 to U+10FFFF; 1,114,112 slots)</span></div>
                    <div className="kv-row"><span><strong>Scalar Value</strong></span><span>Valid code point excluding UTF-16 surrogates (U+D800–U+DFFF)</span></div>
                    <div className="kv-row"><span><strong>Grapheme Cluster</strong></span><span>What a human reader counts as one visible symbol (base + marks + ZWJ)</span></div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Read the stack from bottom to top. Network sockets and files only hold <strong>Layer 1 bytes</strong>. Older runtimes like JavaScript, Java, and C# expose <strong>Layer 2 UTF-16 code units</strong> via <code>.length</code> — which splits modern emojis like 😀 into two halves! Python 3 exposes <strong>Layer 3 code points</strong>. Only <strong>Layer 4 grapheme clusters</strong> (via Unicode UAX #29 segmentation) match what humans expect when pressing Backspace or limiting a username to 16 characters.
            </p>
          ),
        },
        {
          id: 'pf-2-1-1-table',
          title: 'Worked Comparison: Four Strings Across All Four Layers',
          subtitle: 'Every language’s built-in len() / .length measures a different column!',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <p className="panel-box-title">Side-by-Side Counts (Exact Measurements)</p>
              <div className="kv-list">
                <div className="kv-row">
                  <strong>String</strong>
                  <span className="mono">UTF-8 bytes | UTF-16 units | Code pts | Graphemes</span>
                </div>
                <div className="kv-row">
                  <span className="mono">&quot;A&quot;</span>
                  <span className="mono">1 | 1 | 1 | 1</span>
                </div>
                <div className="kv-row">
                  <span className="mono">&quot;é&quot; (NFC U+00E9)</span>
                  <span className="mono">2 | 1 | 1 | 1</span>
                </div>
                <div className="kv-row">
                  <span className="mono">&quot;e&#x0301;&quot; (NFD e + U+0301)</span>
                  <span className="mono">3 | 2 | 2 | 1</span>
                </div>
                <div className="kv-row">
                  <span className="mono">&quot;😀&quot; (U+1F600)</span>
                  <span className="mono">4 | 2 | 1 | 1</span>
                </div>
                <div className="kv-row">
                  <span className="mono">&quot;👨‍👩‍👧‍👦&quot; (ZWJ family)</span>
                  <span className="mono">25 | 11 | 7 | 1</span>
                </div>
              </div>
              <p style={{ margin: '0.65rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <strong>Language cheat sheet:</strong> Rust/Go <code>len()</code> = UTF-8 bytes · JS/Java/C# <code>.length</code> = UTF-16 units · Python <code>len()</code> = code points · Swift <code>.count</code> = grapheme clusters.
              </p>
            </div>
          ),
          notes: (
            <p>
              That last row explains why a Twitter/X character counter or UI truncation routine breaks catastrophically if you use the wrong layer: <code>"👨‍👩‍👧‍👦".length</code> is <code>11</code> in JavaScript and <code>25</code> in Go/Rust bytes, even though every human sees <strong>1 emoji</strong>!
            </p>
          ),
        },
        {
          id: 'pf-2-1-1-check',
          title: 'Quick Check: JavaScript .length on Emoji',
          subtitle: 'Apply the four-layer model to a real UI bug.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Why does '😀'.length evaluate to 2 in JavaScript and Java?"
              options={[
                { id: 'a', label: 'Because UTF-8 encodes emojis in 2 bytes' },
                { id: 'b', label: 'Because ASCII reserves 2 slots for symbols' },
                { id: 'c', label: 'Because JS/Java .length counts 16-bit UTF-16 code units, and U+1F600 requires a 2-unit surrogate pair' },
                { id: 'd', label: 'Because emojis always include a hidden skin-tone modifier' },
              ]}
              correctId="c"
              explanation="U+1F600 exceeds the 16-bit Basic Multilingual Plane (U+0000–U+FFFF). UTF-16 encodes it as a high/low surrogate pair (0xD83D 0xDE00), so .length reports 2 code units."
            />
          ),
          notes: (
            <p>
              Because UTF-16 is a <em>variable-length</em> encoding (1 or 2 units), assuming one JS string index equals one character is just as wrong as assuming one UTF-8 byte equals one character!
            </p>
          ),
        },
      ],
    },
    {
      id: 'utf8-bit-encoding',
      number: '2.1.2',
      title: 'UTF-8 Bit Encoding & Self-Synchronization',
      depth: 'mechanism',
      summary: 'How UTF-8 stays 100% ASCII-compatible, forbids overlong encodings, and lets decoders resync mid-stream.',
      terms: ['UTF-8', 'continuation byte', 'self-synchronizing', 'overlong encoding'],
      slides: [
        {
          id: 'pf-2-1-2-prefix',
          title: 'UTF-8 Prefix Bits: Why It Won the Encoding Wars',
          subtitle: 'No byte of a multi-byte character ever looks like ASCII (0x00–0x7F) or a continuation byte.',
          tag: 'Visual Diagram',
          takeaway: 'Every continuation byte starts with 10xxxxxx, so leading bytes and ASCII can never collide.',
          visual: <Utf8PrefixTableSvg />,
          notes: (
            <p>
              Notice the genius of Ken Thompson and Rob Pike’s 1992 design: (1) Valid ASCII is automatically valid UTF-8 byte-for-byte — including <code>0x00</code> null terminators and <code>/</code> path separators. (2) If you drop into the middle of a byte stream, you can tell immediately whether you landed on a continuation byte (<code>10xxxxxx</code>) or the start of a character. (3) The number of leading <code>1</code> bits in the lead byte (2, 3, or 4) equals the total byte length of that sequence!
            </p>
          ),
        },
        {
          id: 'pf-2-1-2-worked',
          title: 'Worked Example: Encoding the Euro Sign € (U+20AC) to UTF-8',
          subtitle: 'Pack the 16 binary bits of U+20AC directly into the x-slots of the 3-byte template.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Manual UTF-8 Encoding of € (U+20AC → E2 82 AC)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Select byte count from range',
                  tex: 'U+0800 \\le U+20AC \\le U+FFFF \\implies \\text{3-byte template}',
                  note: 'Template: 1110xxxx  10xxxxxx  10xxxxxx (4 + 6 + 6 = 16 payload bits).',
                },
                {
                  label: '2. Expand 0x20AC into 16 bits',
                  tex: '2 = 0010,\\; 0 = 0000,\\; A = 1010,\\; C = 1100 \\implies 0010\\,000010\\,101100',
                  note: 'Grouped as 4 bits, 6 bits, and 6 bits from left to right.',
                },
                {
                  label: '3. Fill the x-slots',
                  tex: '1110\\mathbf{0010}\\; 10\\mathbf{000010}\\; 10\\mathbf{101100}',
                  note: 'Convert each byte to hex: 11100010 = 0xE2, 10000010 = 0x82, 10101100 = 0xAC.',
                },
                {
                  label: '4. Result & Overlong Security Rule',
                  tex: '\\text{UTF-8}(€) = \\text{E2 82 AC}',
                  note: 'Rule: ALWAYS use the shortest encoding. Encoding "/" (U+002F) as 2 bytes (C0 AF) is an illegal overlong encoding historically used to bypass firewall path filters!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step 4 highlights a real security milestone: early web servers decoded overlong UTF-8 <em>after</em> checking for <code>../</code>, allowing attackers to smuggle directory traversal sequences via <code>C0 AF</code>! Today, RFC 3629 mandates rejecting every overlong sequence and every surrogate code point immediately at decode time.
            </p>
          ),
        },
        {
          id: 'pf-2-1-2-chart',
          title: 'Memory Footprint: UTF-8 vs. UTF-16 vs. UTF-32',
          subtitle: 'Approximate bytes needed to store 1,000 characters of representative text.',
          tag: 'Metric Chart',
          visual: (
            <MetricChart
              title="Bytes for 1,000 Characters Across Encodings"
              defaultScale="linear"
              items={[
                { label: 'UTF-8 (English / JSON / HTML)', sublabel: '1 byte per ASCII char', value: 1000, displayValue: '1,000 B', tone: 'ok' },
                { label: 'UTF-16 (English / JSON)', sublabel: '2 bytes per char', value: 2000, displayValue: '2,000 B', tone: 'warn' },
                { label: 'UTF-8 (Cyrillic / Greek / Arabic)', sublabel: '2 bytes per char', value: 2000, displayValue: '2,000 B', tone: 'accent' },
                { label: 'UTF-8 (CJK Japanese/Chinese)', sublabel: '3 bytes per char', value: 3000, displayValue: '3,000 B', tone: 'purple' },
                { label: 'UTF-32 (Any script)', sublabel: '4 bytes fixed per char', value: 4000, displayValue: '4,000 B', tone: 'danger' },
              ]}
              footnote="UTF-8 dominates the web (~98%+ of pages) because markup, JSON keys, URLs, and code are overwhelmingly ASCII."
            />
          ),
          notes: (
            <p>
              UTF-32 buys O(1) code-point indexing — yet wastes up to 4× RAM and <em>still</em> fails to index grapheme clusters in O(1)! That is why UTF-8 won almost everywhere for storage, networking, and modern runtimes (Rust, Go, Swift 5+, Python PEP 393 compact strings).
            </p>
          ),
        },
      ],
    },
    {
      id: 'slicing-panics-bugs',
      number: '2.1.3',
      title: 'Index-Slicing Panics, Surrogate Halves & Truncation Bugs',
      depth: 'internals',
      summary: 'See exactly what happens when byte or UTF-16 slicers cut blindly across code point boundaries.',
      terms: ['U+FFFD', 'UTF-8 boundary panic', 'lone surrogate', 'VARCHAR truncation'],
      slides: [
        {
          id: 'pf-2-1-3-code',
          title: 'Byte Slicing Panic in Rust vs. Safe Truncation',
          subtitle: 'Rust forbids splitting a UTF-8 character in half at runtime — preventing silent mojibake.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Unsafe Byte Slice vs. Boundary-Safe Truncation (Rust)"
              filename="slice_utf8.rs"
              language="rust"
              code={`fn bad_preview(s: &str) -> &str {
    // "café" has bytes: [63, 61, 66, C3, A9] (len = 5)
    &s[..4]  // PANIC: byte index 4 is not a char boundary!
}

fn safe_byte_preview(s: &str, max_bytes: usize) -> &str {
    if s.len() <= max_bytes { return s; }
    let mut end = max_bytes;
    while end > 0 && !s.is_char_boundary(end) {
        end -= 1; // Step backward off 10xxxxxx continuation bytes
    }
    &s[..end]
}
// For user-visible truncation, use unicode_segmentation::UnicodeSegmentation::graphemes()`}
              steps={[
                {
                  title: 'The crash site',
                  lines: [2, 3],
                  explanation: 'Index 4 lands on 0xA9, the second byte of "é". Rust guarantees every &str is valid UTF-8, so it panics rather than returning broken bytes.',
                  tag: 'Panic',
                },
                {
                  title: 'Walking backward to a boundary',
                  lines: [6, 9, 10, 11],
                  explanation: 'Stepping back while !is_char_boundary(end) takes at most 3 iterations (O(1)!) because UTF-8 code points are at most 4 bytes long.',
                  tag: 'Safe Bytes',
                },
                {
                  title: 'When you want human characters',
                  lines: [14],
                  explanation: 'Byte-boundary safety prevents panics, but only grapheme segmentation avoids detaching combining marks or breaking ZWJ emojis.',
                  tag: 'Best Practice',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Rust turns a subtle data-corruption bug (splitting a 2-byte UTF-8 sequence in half) into an explicit panic. Better yet, finding the nearest earlier UTF-8 character boundary takes at most 3 loop iterations — strictly <code>O(1)</code>! In Rust 1.91+ / nightly helpers and crates like <code>unicode-segmentation</code>, grapheme-aware truncation makes UI previews spotless.
            </p>
          ),
        },
        {
          id: 'pf-2-1-3-trace',
          title: 'Truncating Log Lines & SQL Buffers Into Mojibake (U+FFFD)',
          subtitle: 'What happens when a fixed-byte log forwarder chops "Price: €10" at 8 bytes.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="8-Byte Buffer Chop of 'Hi €5' (UTF-8: 48 69 20 E2 82 AC 35)"
              columns={['Stage', 'Bytes / Output', 'Health']}
              steps={[
                {
                  label: 'Original',
                  summary: '7 valid UTF-8 bytes encoding 5 characters',
                  status: 'ok',
                  state: { Bytes: '48 69 20 E2 82 AC 35', Decoded: '"Hi €5"', Validity: 'Valid UTF-8' },
                },
                {
                  label: 'Naive cap=5',
                  summary: 'Cuts mid-sequence after 0xE2 0x82 — missing 0xAC!',
                  status: 'fault',
                  state: { Bytes: '48 69 20 E2 82', Decoded: '"Hi " (U+FFFD!)', Validity: 'CORRUPTED — JSON parser rejects!' },
                },
                {
                  label: 'Boundary-aware cap=5',
                  summary: 'Backs up to index 3 (before lead byte 0xE2)',
                  status: 'ok',
                  state: { Bytes: '48 69 20', Decoded: '"Hi "', Validity: 'Valid UTF-8 preserved' },
                },
              ]}
            />
          ),
          notes: (
            <p>
              This happens in production constantly: a logging agent, Kafka producer, or HTTP chunk splitter truncates a message at <code>MAX_BYTES = 1024</code>, slicing a single emoji or Euro sign in half. Downstream Go/Rust/JSON consumers then crash or drop the entire event batch because of one stray <code>0xE2 0x82</code> tail!
            </p>
          ),
        },
      ],
    },
    {
      id: 'unicode-lab-section',
      number: '2.1.4',
      title: 'Interactive Lab: Inspect & Slice Real Unicode Strings',
      depth: 'sota',
      summary: 'Explore UTF-8 bytes, UTF-16 code units, code points, grapheme clusters, and NFC/NFKC normalization live.',
      terms: ['interactive lab', 'segmentation', 'normalization'],
      slides: [
        {
          id: 'pf-2-1-4-lab',
          title: 'Interactive Lab: UTF-8, Surrogates & Grapheme Slicer',
          subtitle: 'Drag the slice slider across byte, UTF-16, code point, and grapheme modes to trigger real bugs safely.',
          tag: 'Interactive Lab',
          visual: <Utf8GraphemeSliceLab />,
          notes: (
            <p>
              Experiment with <strong>café (NFC)</strong> vs. <strong>cafe&#x0301; (NFD)</strong> — visually identical, yet different byte lengths and <code>Raw === NFC</code> results. Then select the ZWJ family emoji and drag the slice slider in <code>byte</code> mode vs. <code>utf16</code> mode vs. <code>grapheme</code> mode to feel the exact difference between all four text layers.
            </p>
          ),
        },
      ],
    },
  ],
};
