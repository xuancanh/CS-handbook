import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { StringMatchAndRedosLab } from './labs/StringMatchAndRedosLab';

function CompressionOnrampSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English compression primer showing LZ77 sliding window back-pointer on abracadabra and skewed coin-flip bar chart comparing Shannon limit, ANS/FSE, and Huffman 1-bit floor"
    >
      <defs>
        <marker id="algo07-comp-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        First Principles: Structural Repeats + Fractional-Bit Coding
      </text>
      <text x="814" y="30" textAnchor="end" fontSize="10.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Why zstd compresses better &amp; faster
      </text>

      {/* Left: LZ77 back-pointer */}
      <rect x="26" y="46" width="388" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="40" y="66" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Sliding Window Pointer: (offset, length)
      </text>

      {['a', 'b', 'r', 'a', 'c', 'a', 'd', 'a', 'b', 'r', 'a'].map((ch, idx) => {
        const x = 40 + idx * 32;
        const isSrc = idx < 4;
        const isMatch = idx >= 7;
        return (
          <g key={`co-${idx}`}>
            <rect
              x={x}
              y="80"
              width="28"
              height="30"
              rx="5"
              fill={isSrc ? 'var(--ok-soft)' : isMatch ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
              stroke={isSrc ? 'var(--ok)' : isMatch ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth="1.2"
            />
            <text x={x + 14} y="99" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {ch}
            </text>
          </g>
        );
      })}

      <path d="M 310 112 Q 204 148 98 112" fill="none" stroke="var(--ok)" strokeWidth="1.7" strokeDasharray="4 3" markerEnd="url(#algo07-comp-ok)" />
      <rect x="122" y="138" width="164" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="204" y="153" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        copy (off=7, len=4)
      </text>

      <text x="40" y="191" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Second &quot;abra&quot; becomes one short back-pointer.
      </text>

      {/* Right: Huffman vs ANS/FSE */}
      <rect x="430" y="46" width="384" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="444" y="66" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Skewed Source (90% &apos;0&apos;, 10% &apos;1&apos;): Bits / Symbol
      </text>

      <text x="444" y="96" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Shannon limit
      </text>
      <rect x="562" y="83" width="73" height="18" rx="4" fill="var(--accent)" />
      <text x="644" y="96" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        0.47 bits
      </text>

      <text x="444" y="128" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        FSE / ANS
      </text>
      <rect x="562" y="115" width="75" height="18" rx="4" fill="var(--ok)" />
      <text x="646" y="128" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.48 bits
      </text>

      <text x="444" y="160" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Huffman floor
      </text>
      <rect x="562" y="147" width="155" height="18" rx="4" fill="var(--danger)" />
      <text x="726" y="160" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1.00 bit
      </text>

      <text x="444" y="191" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Huffman wastes bits; ANS/FSE packs fractional bits.
      </text>
    </svg>
  );
}

function Lz77AndAnsPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Lempel-Ziv 77 (LZ77) sliding window match finder feeding (literal length, offset, match length) sequences into Finite-State Entropy (FSE) Asymmetric Numeral Systems (ANS) state table"
    >
      <defs>
        <marker id="algo07-lz-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo07-lz-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        LZ77 Deduplication + Asymmetric Numeral Systems (ANS) / Finite-State Entropy (FSE)
      </text>
      <text x="814" y="30" textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Stage 1: Structural | Stage 2: Statistical
      </text>

      {/* Stage 1: Sliding Window */}
      <rect x="24" y="48" width="382" height="156" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="38" y="69" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Lempel–Ziv 77 (LZ77) Sliding Window
      </text>

      <rect x="36" y="84" width="166" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="119" y="105" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        History: &quot;abracad&quot;
      </text>

      <rect x="212" y="84" width="182" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="303" y="105" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Lookahead: &quot;abra...&quot;
      </text>

      <path d="M 303 118 Q 211 148 119 118" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#algo07-lz-ok)" />
      <rect x="129" y="140" width="164" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="211" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        match(off=7, len=4)
      </text>

      <text x="38" y="186" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hash-chain finds longest prior substring -&gt; (LL, OF, ML)
      </text>

      {/* Connector */}
      <line x1="406" y1="126" x2="438" y2="126" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo07-lz-arr)" />

      {/* Stage 2: FSE / tANS */}
      <rect x="444" y="48" width="370" height="156" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="458" y="69" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Finite-State Entropy (FSE / tANS)
      </text>

      <rect x="460" y="84" width="150" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="535" y="102" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Huffman Floor
      </text>
      <text x="535" y="118" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        &gt;= 1.0 bit / symbol!
      </text>

      <rect x="626" y="84" width="172" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="712" y="102" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        tANS State x
      </text>
      <text x="712" y="118" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        packs -log2(p) &lt; 1 bit
      </text>

      <rect x="460" y="142" width="338" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="472" y="161" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        Decode: sym = table[x].sym;
      </text>
      <text x="472" y="178" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        x = table[x].base + readBits(table[x].nbBits);
      </text>
    </svg>
  );
}

function ZstdBlockLayoutSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Zstandard (zstd) compressed block layout separating Huffman-coded Literals from interleaved FSE sequence tables for Literal Length, Match Offset with 3-slot repcode cache, and Match Length"
    >
      <defs>
        <marker id="algo07-zstd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Zstandard (zstd) Block Anatomy: Independent Literals Stream + 3 Interleaved FSE State Machines
      </text>

      {[
        { x: 26, w: 120, title: 'Block Header', sub: '3B type + size', tone: 'normal' },
        { x: 162, w: 196, title: 'Literals Section', sub: 'Raw / RLE / 4-stream Huffman', tone: 'accent' },
        { x: 374, w: 230, title: 'FSE Sequence Tables', sub: 'LL + OF (repcode[0..2]) + ML', tone: 'ok' },
        { x: 620, w: 194, title: 'Reversed Bitstream', sub: '3 states share 1 bit-reader', tone: 'purple' },
      ].map((b, idx) => (
        <g key={b.title}>
          <rect
            x={b.x}
            y="48"
            width={b.w}
            height="64"
            rx="8"
            fill={b.tone === 'normal' ? 'var(--bg-subtle)' : `var(--${b.tone}-soft)`}
            stroke={b.tone === 'normal' ? 'var(--border-strong)' : `var(--${b.tone})`}
            strokeWidth="1.6"
          />
          <text x={b.x + b.w / 2} y="73" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y="93" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.sub}
          </text>
          {idx < 3 && (
            <line
              x1={b.x + b.w + 2}
              y1="80"
              x2={b.x + b.w + 14}
              y2="80"
              stroke="var(--accent)"
              strokeWidth="1.8"
              markerEnd="url(#algo07-zstd-arr)"
            />
          )}
        </g>
      ))}

      <rect x="26" y="128" width="788" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="147" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Why 4-way Huffman + 3-state FSE? Modern out-of-order CPUs decode 4 independent streams in parallel!
      </text>
      <text x="40" y="164" fontSize="9.4" fill="var(--text-secondary)">
        repcode[0..2] caches the 3 most recent match offsets (ideal for columnar records &amp; JSON keys at fixed strides).
      </text>
    </svg>
  );
}

function RegexAutomataOnrampSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English comparison of DFA single deterministic path versus NFA branching guesses, and backtracking regex explosion versus Thompson lockstep state set on (a+)+$"
    >
      <defs>
        <marker id="algo07-ro-norm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo07-ro-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        First Principles: DFA vs. NFA &amp; Why Backtracking Explodes
      </text>
      <text x="814" y="30" textAnchor="end" fontSize="10.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Same regex, two very different engines
      </text>

      {/* Left: DFA vs NFA */}
      <rect x="26" y="46" width="386" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="40" y="66" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. DFA (One Exit) vs. NFA (Branching Guesses)
      </text>

      <rect x="40" y="88" width="54" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="67" y="104" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        DFA
      </text>
      <rect x="108" y="86" width="48" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="132" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        q0
      </text>
      <line x1="156" y1="100" x2="210" y2="100" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#algo07-ro-norm)" />
      <text x="183" y="93" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        &apos;a&apos;
      </text>
      <rect x="216" y="86" width="48" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="240" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        q1
      </text>
      <text x="278" y="104" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 path / char
      </text>

      <rect x="40" y="150" width="54" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="67" y="166" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        NFA
      </text>
      <rect x="108" y="148" width="48" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="132" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        q0
      </text>
      <line x1="156" y1="156" x2="210" y2="144" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#algo07-ro-warn)" />
      <line x1="156" y1="168" x2="210" y2="180" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#algo07-ro-warn)" />
      <text x="183" y="143" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        &apos;a&apos;
      </text>
      <text x="183" y="186" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        &apos;a&apos;
      </text>
      <rect x="216" y="132" width="48" height="24" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="240" y="148" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        q1
      </text>
      <rect x="216" y="168" width="48" height="24" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="240" y="184" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        q2
      </text>
      <text x="278" y="166" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2+ choices
      </text>

      {/* Right: Backtracking vs Thompson */}
      <rect x="428" y="46" width="386" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="442" y="66" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Running (a+)+$ on &quot;aaaa!&quot; (4 a&apos;s, then !)
      </text>

      <rect x="442" y="82" width="358" height="54" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="456" y="102" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Backtracking (DFS guesses one split at a time)
      </text>
      <text x="456" y="122" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Tries (aaaa), (aaa)(a), (aa)(aa)... O(2^n)!
      </text>

      <rect x="442" y="146" width="358" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="456" y="166" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Thompson Lockstep (keeps one active state SET)
      </text>
      <text x="456" y="186" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Reads each char once -&gt; 5 steps, O(n * |P|)!
      </text>
    </svg>
  );
}

function RedosBacktrackingTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Catastrophic backtracking search tree for ^(a+)+$ on aaa! showing exponential O(2^n) failed splits versus Thompson NFA linear state-set scan"
    >
      <defs>
        <marker id="algo07-rd-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="algo07-rd-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Backtracking NFA Tree */}
      <rect x="12" y="8" width="430" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Backtracking NFA on ^(a+)+$ vs. &quot;aaa!&quot; (O(2^n))
      </text>

      {/* Edges */}
      <line x1="227" y1="68" x2="128" y2="108" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#algo07-rd-bad)" />
      <line x1="227" y1="68" x2="326" y2="108" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#algo07-rd-bad)" />
      <line x1="128" y1="138" x2="74" y2="174" stroke="var(--danger)" strokeWidth="1.4" markerEnd="url(#algo07-rd-bad)" />
      <line x1="128" y1="138" x2="182" y2="174" stroke="var(--danger)" strokeWidth="1.4" markerEnd="url(#algo07-rd-bad)" />
      <line x1="326" y1="138" x2="272" y2="174" stroke="var(--danger)" strokeWidth="1.4" markerEnd="url(#algo07-rd-bad)" />
      <line x1="326" y1="138" x2="380" y2="174" stroke="var(--danger)" strokeWidth="1.4" markerEnd="url(#algo07-rd-bad)" />

      {/* Nodes */}
      {[
        { lbl: 'start ""', x: 227, y: 54, w: 96 },
        { lbl: '(aaa) !', x: 128, y: 122, w: 88 },
        { lbl: '(aa)(a) !', x: 326, y: 122, w: 92 },
        { lbl: '(aa) !', x: 74, y: 188, w: 72 },
        { lbl: '(a)(a) !', x: 182, y: 188, w: 78 },
        { lbl: '(a)(aa)!', x: 272, y: 188, w: 78 },
        { lbl: '(a)(a)(a)!', x: 380, y: 188, w: 86 },
      ].map((n) => (
        <g key={n.lbl}>
          <rect x={n.x - n.w / 2} y={n.y - 14} width={n.w} height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      {/* Right: Thompson NFA State-Set */}
      <rect x="456" y="8" width="372" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="472" y="30" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Thompson NFA Lockstep Set (O(n · |P|))
      </text>

      {[
        { t: 't=0', ch: 'init', set: 'S = {q0}', x: 514, w: 100, tone: 'accent' },
        { t: 't=1..3', ch: 'a x 3', set: 'S = {q1, q2}', x: 642, w: 112, tone: 'ok' },
        { t: 't=4', ch: "'!'", set: 'S = {} FAIL', x: 764, w: 104, tone: 'warn' },
      ].map((s, idx, arr) => (
        <g key={s.t}>
          <rect
            x={s.x - s.w / 2}
            y="62"
            width={s.w}
            height="58"
            rx="8"
            fill={`var(--${s.tone}-soft)`}
            stroke={`var(--${s.tone})`}
            strokeWidth="1.5"
          />
          <text x={s.x} y="81" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {s.t} ({s.ch})
          </text>
          <text x={s.x} y="103" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {s.set}
          </text>
          {idx < arr.length - 1 && (
            <line
              x1={s.x + s.w / 2}
              y1="91"
              x2={arr[idx + 1].x - arr[idx + 1].w / 2 - 4}
              y2="91"
              stroke="var(--ok)"
              strokeWidth="1.8"
              markerEnd="url(#algo07-rd-ok)"
            />
          )}
        </g>
      ))}

      <rect x="472" y="142" width="340" height="64" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="484" y="163" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Deduplication kills exponential blowup:
      </text>
      <text x="484" y="180" fontSize="9.3" fill="var(--text-secondary)">
        All 2^n partition paths collapse into the SAME set S = &#123;q1, q2&#125;.
      </text>
      <text x="484" y="196" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        n = 30: Backtrack ~ 10^9 steps | Thompson = 31 steps
      </text>
    </svg>
  );
}

export const compressionAndRegexAutomataTopic: Topic = {
  id: 'compression-and-regex-automata',
  number: '8.2',
  title: 'LZ77/FSE Compression (zstd) & ReDoS vs. Thompson Automata',
  summary:
    'Trace Lempel–Ziv 77 (LZ77) sliding-window match tokens, Asymmetric Numeral Systems (ANS) / Finite-State Entropy (FSE) inside zstd, catastrophic NFA ReDoS backtracking, and guaranteed linear Thompson/RE2 automata.',
  status: 'ready',
  sections: [
    {
      id: 'lz77-ans-fse-zstd',
      number: '8.2.1',
      title: 'LZ77 Sliding Windows, Finite-State Entropy (FSE) & zstd Internals',
      depth: 'internals',
      summary:
        'Combine structural string deduplication (LZ77) with single-integer tabled Asymmetric Numeral Systems (tANS / FSE) to break Huffman’s 1-bit-per-symbol barrier at gigabyte-per-second speeds.',
      prerequisites: ['Section 8.1.1 (String Hashing & Windows)'],
      terms: ['Lempel–Ziv 77 (LZ77)', 'Asymmetric Numeral Systems (ANS)', 'Finite-State Entropy (FSE)', 'Zstandard (zstd)'],
      slides: [
        {
          id: 'compression-lz77-entropy-onramp',
          title: 'Two Ways to Shrink Data: Repeated Phrases & Fractional Bits',
          subtitle: 'Sliding-window (offset, length), Shannon entropy in plain English, and why zstd beats Huffman',
          tag: 'On-Ramp · Plain-English Primer',
          fragments: 2,
          takeaway:
            'Modern compressors combine structural back-pointers (offset, length) with fractional-bit entropy coding (ANS/FSE) to beat Huffman’s 1-bit-per-symbol floor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CompressionOnrampSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Sliding Window &amp; Shannon Entropy</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>sliding window</strong> keeps recent bytes in memory and replaces repeated phrases with a
                      tiny <code>(offset, length)</code> pointer saying &quot;copy <code>length</code> bytes starting{' '}
                      <code>offset</code> bytes back.&quot; <strong>Shannon entropy</strong> is the theoretical minimum
                      average bits per symbol achievable when common symbols get shorter codes and rare ones get longer
                      codes.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. ANS / FSE &amp; Why zstd Beats Huffman
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Classic Huffman must give every symbol at least 1 whole bit—wasting over half the output on skewed
                      data where one symbol appears 90% of the time. <strong>ANS / FSE</strong> blends fractional bits
                      inside a single rolling integer state, which is why <code>zstd</code> achieves tighter ratios than
                      Huffman-based DEFLATE at gigabyte-per-second speeds.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Lossless compression always attacks redundancy in two complementary stages. First comes structural
                deduplication: if a word, log prefix, or JSON key appeared recently, writing the same letters again
                wastes space. Panel A shows how a sliding window over <code>&quot;abracadabra&quot;</code> turns the
                second <code>&quot;abra&quot;</code> into a compact instruction—jump back 7 bytes and copy 4 bytes.
              </p>
              <p>
                Second comes statistical coding for the remaining symbols and pointers. Even when you assign short
                bit-strings to common symbols, classic Huffman hits a hard wall: every symbol code must be an integer
                number of bits (at least 1 bit). On a skewed stream where <code>0</code> occurs 90% of the time, the
                theoretical Shannon minimum is under half a bit per symbol, so Huffman wastes more than half your disk
                space! Panel B previews how Asymmetric Numeral Systems (ANS) and its fast table-driven cousin FSE pack
                multiple symbols&apos; fractional information into one integer state. Next, we zoom inside both stages
                of the real pipeline.
              </p>
            </>
          ),
          terms: ['Lempel–Ziv 77 (LZ77)', 'Asymmetric Numeral Systems (ANS)', 'Finite-State Entropy (FSE)'],
        },
        {
          id: 'lz77-and-asymmetric-numeral-systems',
          title: 'LZ77 Sliding Windows & Asymmetric Numeral Systems (ANS)',
          subtitle:
            'Lempel–Ziv 77 (LZ77) encodes repeated substrings as (offset, length); Finite-State Entropy (FSE) packs fractional bits',
          tag: 'Internals · Compression Pipeline',
          fragments: 2,
          takeaway:
            'LZ77 strips structural repetition into (literalLen, offset, matchLen) tokens, while tabled Asymmetric Numeral Systems (tANS / FSE) achieve Arithmetic Coding density using only table lookups.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Lz77AndAnsPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. LZ77 Hash-Chain &amp; Self-Overlap</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      LZ77 hashes 3–8 byte prefixes into a sliding history buffer and emits a{' '}
                      <code>(offset, matchLen)</code> token. When <code>matchLen &gt; offset</code>, byte-by-byte
                      copying from <code>out[i - offset]</code> naturally encodes run-length periodic repeats!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why tANS / FSE Beats Huffman
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Huffman assigns an integer number of bits per symbol, wasting space whenever{' '}
                      <MathFormula tex="p > 0.5" /> (<MathFormula tex="-\log_2 p < 1" />).{' '}
                      <strong>tabled Asymmetric Numeral Systems (tANS)</strong> packs fractional information inside an
                      integer state <MathFormula tex="x" /> updated by bit-shifts and table adds—zero multiply/divide!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left to right across the pipeline above. In Stage 1, LZ77 hashes short 3-to-8 byte slices of the
                lookahead buffer into a sliding history table so it finds prior matches without scanning the whole
                window. Each match emits a sequence triple: literal length (<code>LL</code>), distance back (
                <code>OF</code>), and match length (<code>ML</code>). A neat bonus appears whenever{' '}
                <code>matchLen &gt; offset</code>: copying one byte at a time from <code>out[i - offset]</code>{' '}
                naturally repeats a short pattern across an arbitrarily long run.
              </p>
              <p>
                Stage 2 solves the integer-bit flaw we just met. Classic Arithmetic Coding reaches the Shannon limit,
                but it forces the CPU to juggle two interval registers with slow multiplications and divisions on every
                symbol. Jarek Duda&apos;s Asymmetric Numeral Systems (ANS) collapses that state into a single integer{' '}
                <MathFormula tex="x" /> whose low bits absorb fractional entropy. Finite-State Entropy (FSE / tANS)
                precomputes the transitions into a tiny lookup table, so decoding one symbol is just a table read, a
                bit-shift, and an add—giving Arithmetic density at Huffman-like speed. Next, let us see how{' '}
                <code>zstd</code> wires these pieces into a production block format.
              </p>
              <Callout kind="invariant" title="LIFO Stack Property of ANS">
                Because ANS encodes into <MathFormula tex="x" /> by multiplying/expanding{' '}
                <MathFormula tex="x \to \lfloor x / p_s \rfloor" /> and decoding extracts{' '}
                <MathFormula tex="x \bmod M" /> in reverse, compressors encode blocks backward so decoders read the
                bitstream forward!
              </Callout>
            </>
          ),
          terms: ['Lempel–Ziv 77 (LZ77)', 'Asymmetric Numeral Systems (ANS)', 'Finite-State Entropy (FSE)'],
          references: [
            {
              label: 'A Universal Algorithm for Sequential Data Compression',
              authors: 'Ziv, J., & Lempel, A.',
              venue: 'IEEE Transactions on Information Theory, 23(3), pp. 337–343',
              year: 1977,
            },
            {
              label: 'Asymmetric Numeral Systems: Entropy Coding Combining Speed of Huffman Coding with Compression Rate of Arithmetic Coding',
              authors: 'Duda, J.',
              venue: 'arXiv:1311.2540',
              year: 2013,
            },
          ],
        },
        {
          id: 'zstd-block-internals-and-throughput',
          title: 'Zstandard (zstd) Internals: Sequences, FSE Tables & Pre-Trained Dictionaries',
          subtitle:
            'Separating 4-stream Huffman literals from 3 interleaved FSE sequence machines and repcode[0..2] caches',
          tag: 'Internals · Production Codec',
          fragments: 0,
          takeaway:
            'Zstandard splits blocks into Huffman-coded literals and 3 interleaved FSE sequence streams while caching the last 3 offsets (repcode) and supporting pre-trained dictionaries for small payloads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ZstdBlockLayoutSvg />
              <MetricChart
                title="Bits per Symbol on Skewed Binary Source (p(0) = 0.90, p(1) = 0.10, Shannon Limit = 0.469 bits)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Shannon Entropy H(X)',
                    sublabel: 'Information-theoretic lower bound',
                    value: 0.469,
                    displayValue: '0.469 bits/sym',
                    tone: 'teal',
                  },
                  {
                    label: 'Arithmetic / Range Coder',
                    sublabel: '2 state regs + mul/div per symbol',
                    value: 0.472,
                    displayValue: '0.472 bits/sym',
                    tone: 'purple',
                  },
                  {
                    label: 'FSE / tANS (zstd L=64 table)',
                    sublabel: '1 state int + shift/add table lookup',
                    value: 0.482,
                    displayValue: '0.482 bits/sym',
                    tone: 'ok',
                  },
                  {
                    label: 'Prefix-Free Huffman Code',
                    sublabel: 'Integer-bit floor wastes >53% bits',
                    value: 1.0,
                    displayValue: '1.000 bits/sym',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: Skewed literal-length and match-offset distributions routinely exceed p > 0.7 in LZ77 streams, where FSE saves massive header & sequence overhead over Huffman."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the block layout above and ask why Zstandard uses <em>both</em> Huffman and FSE instead of
                picking just one. Raw literal bytes span 256 possible values whose frequencies rarely exceed 50%, so a
                4-way parallel Huffman decoder keeps lookup tables small while saturating modern out-of-order CPU
                pipelines. By contrast, sequence codes—literal length (<code>LL</code>), offset (<code>OF</code>), and
                match length (<code>ML</code>)—come from tiny, heavily skewed alphabets where a single code often
                dominates 70–90% of a block.
              </p>
              <p>
                The chart underneath makes the payoff unmistakable: on a 90/10 skewed source, a 64-entry FSE table
                lands at 0.482 bits per symbol, hugging the 0.469-bit theoretical limit while cutting Huffman&apos;s
                1.000-bit cost in half. Interleaving all three FSE state machines over one reversed bitstream lets the
                CPU hide table-lookup latency, and the 3-slot <code>repcode[0..2]</code> cache recalls recurring struct
                strides for just a couple of bits. Before jumping to regex automata, test your understanding of this
                workload trade-off on the next check slide.
              </p>
              <Callout kind="production" title="Pre-Trained Dictionaries for Small Records">
                Standalone LZ77 fails on 200-byte JSON or Protobuf messages because there is no prior sliding-window
                history. Pre-training a shared dictionary seeds the initial history buffer and default FSE/Huffman
                tables across millions of tiny records—often boosting compression ratios from 1.2x to 4x+.
              </Callout>
            </>
          ),
          terms: ['Zstandard (zstd)', 'Finite-State Entropy (FSE)'],
          references: [
            {
              label: 'Zstandard Compression and the "application/zstd" Media Type',
              authors: 'Collet, Y., & Kucherawy, M.',
              venue: 'IETF RFC 8878',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-lz77-fse-zstd',
          title: 'Diagnostic Check: FSE Fractional Bits & zstd Repeat Offsets',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.1',
          takeaway:
            'FSE breaks Huffman’s 1-bit/symbol minimum via a single integer state updated by table lookups, and repcode[0..2] encodes recurring structural strides without full offset bits.',
          visual: (
            <CheckQuestion
              scenario="A telemetry pipeline compresses millions of fixed-stride 64-byte sensor structs using Zstandard (zstd), where field offsets repeat every 64 bytes and one match-length code appears 85% of the time."
              prompt="How do Finite-State Entropy (FSE) and zstd's repcode[0..2] cache optimize this workload compared to classic DEFLATE (Huffman + raw LZ77)?"
              options={[
                {
                  id: 'a',
                  label: 'FSE packs fractional bits in a state x; repcode skips offsets',
                  detail: 'p=0.85 drops well below 1 bit/sym while repcode reuses offset 64.',
                },
                {
                  id: 'b',
                  label: 'FSE resets its tree every 8 bytes; repcode drops match lengths',
                  detail: 'Frequent resets prevent state skew across fixed-stride records.',
                },
                {
                  id: 'c',
                  label: 'FSE runs slower than Arithmetic Coding; repcode hashes literals',
                  detail: 'Exact division per symbol compensates for literal hashing.',
                },
                {
                  id: 'd',
                  label: 'FSE forces 1 bit per symbol minimum; repcode duplicates blocks',
                  detail: 'Integer codewords guarantee byte-aligned frame boundaries.',
                },
              ]}
              correctId="a"
              explanation="With p = 0.85, Shannon entropy is -log2(0.85) = 0.234 bits per symbol—Huffman is forced to spend at least 1.0 full bit, whereas FSE/tANS stores fractional entropy inside state x at ~0.25 bits/sym via table lookup. Meanwhile, repcode[0..2] caches the 3 most recent offsets (64) so recurring field strides encode as tiny 2-bit repeat codes."
            />
          ),
          notes: (
            <>
              <p>
                Break the scenario into its two separate bottlenecks: one match-length code appearing 85% of the time
                tests the entropy coder&apos;s bit-per-symbol floor, while the fixed 64-byte struct stride tests how
                cheaply the format can re-emit an offset it just used moments ago.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'redos-thompson-dfa-lab',
      number: '8.2.2',
      title: 'Catastrophic NFA ReDoS, Thompson/RE2 Linear Scan & Lab',
      depth: 'sota',
      summary:
        'Diagnose O(2^n) Regular Expression Denial of Service (ReDoS) in backtracking Nondeterministic Finite Automaton (NFA) engines, enforce O(n * |P|) guarantees via Thompson state-set simulation and RE2 Lazy DFA caching, and test every algorithm in the Step-0 POE Lab.',
      prerequisites: ['Section 8.1.1 (Automata Basics)', 'Section 8.2.1 (Compression Pipeline)'],
      terms: ['ReDoS', 'Thompson NFA', 'Lazy DFA (RE2)'],
      slides: [
        {
          id: 'regex-nfa-dfa-onramp',
          title: 'Why Some Regexes Freeze Servers: NFA, DFA & Lockstep Matching',
          subtitle: 'Plain-English guide to backtracking explosions on (a+)+$ and Thompson state sets',
          tag: 'On-Ramp · Plain-English Primer',
          fragments: 2,
          takeaway:
            'Backtracking regex engines explore one guess at a time and explode on ambiguous loops like (a+)+$, while Thompson simulation tracks a single deduplicated set of active states.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RegexAutomataOnrampSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. NFA vs. DFA &amp; Backtracking Explosion</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a <strong>DFA</strong> (Deterministic Finite Automaton), every state has at most one exit arrow
                      per character—fast and predictable. In an <strong>NFA</strong> (Nondeterministic Finite
                      Automaton), one letter can branch to multiple candidate states. A backtracking engine picks one
                      guess, hits a dead end on <code>(a+)+$</code>, backs up, and retries every split—exploding to{' '}
                      <MathFormula tex="O(2^n)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Thompson Lockstep State Set
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of chasing guesses one by one, a <strong>Thompson lockstep state set</strong> advances{' '}
                      <em>every</em> currently reachable state together in one deduplicated set. Because duplicate paths
                      collapse into the same state ID, reading <code>&quot;aaaa!&quot;</code> takes 5 linear steps
                      instead of dozens of exponential retries.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every regex compiles into a small graph of states and labeled arrows called a finite automaton. Panel A
                contrasts the two flavors. A DFA acts like a strict subway map: standing at station <code>q0</code> and
                reading <code>&apos;a&apos;</code> gives you exactly one outgoing track. An NFA allows forks in the
                track—from <code>q0</code>, reading <code>&apos;a&apos;</code> could plausibly land you in either{' '}
                <code>q1</code> or <code>q2</code>.
              </p>
              <p>
                How an engine resolves those forks makes the difference between microseconds and a frozen server. On an
                ambiguous pattern like <code>(a+)+$</code> facing <code>&quot;aaaa!&quot;</code>, the engine has no way
                to know up front how to split the four <code>a</code>s between the inner and outer loops. A backtracking
                engine picks one split, crashes on <code>!</code>, rewinds, and tries another split—doubling its work
                with every extra <code>a</code>. A Thompson simulator refuses to track separate histories: it holds one
                deduplicated set of active states and steps every member forward together, guaranteeing linear scan time.
                Let us inspect the exact exponential search tree next.
              </p>
            </>
          ),
          terms: ['ReDoS', 'Thompson NFA'],
        },
        {
          id: 'redos-nfa-backtracking-catastrophe',
          title: 'Regular Expression Denial of Service (ReDoS): Exponential NFA Backtracking',
          subtitle:
            'Why backtracking Nondeterministic Finite Automaton (NFA) engines explode to O(2^n) on ambiguous quantifiers',
          tag: 'Internals · Security & Complexity',
          fragments: 2,
          takeaway:
            'Backtracking regex engines explore exponential parse trees when two quantifier paths can consume the same substring before failing on a trailing mismatch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RedosBacktrackingTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Ambiguous Quantifier Anatomy
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Nested or overlapping loops such as <code>(a+)+</code>, <code>(a|aa)+</code>, or{' '}
                      <code>.*a.*a.*b</code> offer multiple ways to split <MathFormula tex="n" /> matching characters.
                      On an unmatchable suffix like <code>&quot;!&quot;</code>, Depth-First Search (DFS) tries all{' '}
                      <MathFormula tex="2^n" /> partitions—hanging a thread for minutes at <MathFormula tex="n = 35" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Why Backreferences Break Regularity</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Engines supporting backreferences (<code>\1</code>, <code>\2</code> in PCRE, Python{' '}
                      <code>re</code>, JavaScript, Java) can express NP-complete problems (3-SAT reduction), forcing
                      them to retain recursive backtracking rather than pure finite-state automata.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace Panel A from top to bottom on the tiny 4-character trap <code>&quot;aaa!&quot;</code>: even with
                just three <code>a</code>s, nested quantifiers inside <code>^(a+)+$</code> force the backtracking search
                to test four different leaf splits before concluding the trailing <code>!</code> cannot match. Every
                additional <code>a</code> doubles the number of failed branches! What makes Regular Expression Denial of
                Service (ReDoS) so sneaky in practice is that benign test inputs pass instantaneously because the greedy
                first branch succeeds immediately—the <MathFormula tex="O(2^n)" /> cliff hides until an attacker sends
                a string that fails at the very last character.
              </p>
              <p>
                Now compare Panel B side by side. Thompson&apos;s simulation notices that whether you split{' '}
                <code>&quot;aaa&quot;</code> as <code>(aaa)</code>, <code>(aa)(a)</code>, or <code>(a)(a)(a)</code>, the
                automaton ends up in the exact same active states <code>&#123;q1, q2&#125;</code>. Merging duplicates
                collapses all <MathFormula tex="2^n" /> histories into one tiny set, finishing 30 characters in 31 steps
                instead of a billion. Next, let us walk through the Rust code that implements this lockstep simulator in
                under twenty-five lines.
              </p>
              <Callout kind="pitfall" title="Production CPU Starvation via Unvalidated Regexes">
                Empirical ecosystem studies (Davis et al., ESEC/FSE 2018) found thousands of ReDoS-vulnerable regexes in
                real npm and PyPI packages—where a single HTTP header or email validation check can pin an event-loop
                worker thread at 100% CPU.
              </Callout>
            </>
          ),
          terms: ['ReDoS'],
          references: [
            {
              label: 'Regular Expression Matching Can Be Simple And Fast',
              authors: 'Cox, R.',
              venue: 'swtch.com Technical Essay',
              year: 2007,
            },
            {
              label: 'The Impact of Regular Expression Denial of Service (ReDoS) in Practice',
              authors: 'Davis, J. C., Coghlan, C. A., Servant, F., & Lee, D.',
              venue: 'ACM ESEC/FSE, pp. 246–256',
              year: 2018,
            },
          ],
        },
        {
          id: 'thompson-nfa-and-re2-dfa',
          title: 'Thompson NFA Simulation & RE2 Lazy DFA: Guaranteed O(n · |P|) Scan',
          subtitle:
            'Lockstep state-set deduplication eliminates backtracking; Deterministic Finite Automaton (DFA) caching hits O(n)',
          tag: 'SOTA · Linear-Time Engines',
          fragments: 0,
          takeaway:
            'Thompson’s NFA simulation tracks a deduplicated set of <= |P| active states per input byte in O(n · |P|), while RE2’s Lazy DFA caches visited state-sets on demand for O(n) fast-path throughput.',
          visual: (
            <CodeWalkthrough
              title="Thompson NFA Lockstep State-Set Simulator (Zero Backtracking)"
              filename="thompson_nfa.rs"
              language="rust"
              code={`fn thompson_match(states: &[NfaState], start: usize, text: &[u8]) -> bool {
    let mut visited = vec![0usize; states.len()];
    let mut gen = 1usize;
    let mut curr = Vec::with_capacity(states.len());
    let mut next = Vec::with_capacity(states.len());

    add_epsilon_closure(states, start, &mut curr, &mut visited, gen);
    for &byte in text {
        gen += 1;
        next.clear();
        for &s in &curr {
            if let NfaState::Byte { ch, out } = states[s] {
                if ch == byte {
                    add_epsilon_closure(states, out, &mut next, &mut visited, gen);
                }
            }
        }
        std::mem::swap(&mut curr, &mut next);
        if curr.is_empty() { return false; }
    }
    curr.iter().any(|&s| matches!(states[s], NfaState::Match))
}`}
              steps={[
                {
                  title: 'Generation-Stamped Deduplication Array',
                  lines: [2, 3, 4, 5],
                  tag: 'O(1) Clear',
                  explanation:
                    'visited[s] == gen tracks whether NFA state s is already inside the next active state-set—incrementing gen resets membership in O(1) without zeroing the vector.',
                },
                {
                  title: 'Seed Initial Epsilon Closure',
                  lines: [7],
                  tag: 'Init Set',
                  explanation:
                    'add_epsilon_closure recursively expands split/epsilon transitions from start, adding each reachable byte-matching or Match state at most once.',
                },
                {
                  title: 'Lockstep Transition Across Active Set',
                  lines: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
                  tag: 'O(|P|) / byte',
                  explanation:
                    'Each input byte advances ALL active states simultaneously. Because curr.len() <= |P| and visited prevents duplicate inserts, every character costs at most O(|P|) work!',
                },
                {
                  title: 'Swap Sets & Early Exit',
                  lines: [18, 19, 21],
                  tag: 'O(n * |P|)',
                  explanation:
                    'If curr becomes empty, no path can possibly match and we exit early; otherwise after n bytes we check if any active state is Match.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the Rust implementation above and notice how cleanly it eliminates both backtracking and
                expensive heap allocations. Instead of clearing a boolean visited array on every input byte,{' '}
                <code>gen</code> increments by one and <code>visited[s] == gen</code> checks membership in constant
                time. That single integer stamp guarantees no NFA state enters <code>next</code> twice during the same
                character step, capping <code>curr.len()</code> at <MathFormula tex="|P|" /> and bounding total runtime
                strictly by <MathFormula tex="O(n \cdot |P|)" />.
              </p>
              <p>
                To run even faster in the common case, production engines like Google RE2 and Rust&apos;s{' '}
                <code>regex</code> crate sit a <em>Lazy DFA</em> in front of Thompson NFA. Building a full DFA ahead of
                time would explode memory on patterns like <code>.*a[01]{'{20}'}</code>, so a Lazy DFA computes each
                state-set transition only when real input actually visits it and caches the result inside a fixed memory
                budget—hitting <MathFormula tex="O(n)" /> speed while retaining a rock-solid linear fallback. Let us put
                every algorithm from Chapter 8 side by side in the interactive lab next.
              </p>
              <Callout kind="production" title="SIMD Literal Prefilters & Hyperscan">
                Modern engines (Rust <code>regex</code>, <code>ripgrep</code>, Intel Hyperscan) extract required literal
                substrings via Aho–Corasick and scan buffers with Single Instruction, Multiple Data (SIMD) vector
                instructions (such as <code>memchr</code> / Teddy)—invoking the finite automaton only at candidate offsets!
              </Callout>
            </>
          ),
          terms: ['Thompson NFA', 'Lazy DFA (RE2)'],
          references: [
            {
              label: 'Programming Techniques: Regular Expression Search Algorithm',
              authors: 'Thompson, K.',
              venue: 'Communications of the ACM (CACM), 11(6), pp. 419–422',
              year: 1968,
            },
            {
              label: 'Regular Expression Matching in the Wild',
              authors: 'Cox, R.',
              venue: 'swtch.com Technical Essay (RE2 Architecture)',
              year: 2010,
            },
          ],
        },
        {
          id: 'string-match-and-redos-lab-slide',
          title: 'Interactive Lab: String Matching, zstd Compression & ReDoS Automata Analyzer',
          subtitle:
            'Predict at Step 0, then trace KMP jumps, Aho–Corasick fail links, LZ77/FSE tokens, and NFA vs. Thompson DFA',
          tag: 'Interactive Lab · Strings & ReDoS POE',
          fragments: 0,
          takeaway:
            'Prefix borders, BFS failure links, LZ77+FSE state machines, and Thompson state-set deduplication all achieve deterministic streaming bounds by eliminating redundant backward work.',
          visual: <StringMatchAndRedosLab />,
          notes: (
            <>
              <p>
                At Step 0 of each preset, lock in a prediction before stepping forward:
              </p>
              <ol>
                <li>
                  <strong>KMP Prefix Jump:</strong> Watch <code>j</code> fall via <code>pi[3] = 2</code> while{' '}
                  <code>i = 4</code> never rewinds.
                </li>
                <li>
                  <strong>Aho–Corasick:</strong> Trace <code>fail(&quot;she&quot;) -&gt; &quot;he&quot;</code> on{' '}
                  <code>&apos;r&apos;</code> with zero input rewinds.
                </li>
                <li>
                  <strong>LZ77 + FSE:</strong> Inspect self-overlapping match <code>(off=4, len=8)</code> and fractional
                  FSE coding.
                </li>
                <li>
                  <strong>ReDoS vs. Thompson:</strong> Compare 31 backtracking calls against 5 lockstep transitions.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-strings-and-redos',
          title: 'Diagnostic Check: Lazy DFA Cache Eviction & ReDoS Immunity',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.2.2',
          takeaway:
            'RE2 and Rust regex guarantee linear O(n * |P|) worst-case execution even when a Lazy DFA exceeds its state cache budget by flushing or falling back to Thompson NFA.',
          visual: (
            <CheckQuestion
              scenario="A regex engine like Google RE2 or Rust regex runs a complex pattern .*a[01]{25} over a 10 MB log file using a Lazy Deterministic Finite Automaton (DFA) with an 8 MB state-cache cap."
              prompt="What happens if the input exercises more distinct active NFA state-sets than fit inside the 8 MB Lazy DFA cache?"
              options={[
                {
                  id: 'a',
                  label: 'Falls back to recursive NFA backtracking with a retry budget',
                  detail: 'Bounded DFS avoids memory exhaustion at the cost of ReDoS.',
                },
                {
                  id: 'b',
                  label: 'Evicts the entire pattern and rejects the input as a DoS attack',
                  detail: 'Any cache overflow aborts scanning immediately for safety.',
                },
                {
                  id: 'c',
                  label: 'Rebuilds a full static DFA across all 2^|P| subsets upfront',
                  detail: 'Static compilation prevents future runtime cache misses.',
                },
                {
                  id: 'd',
                  label: 'Flushes the DFA cache or falls back to O(n * |P|) Thompson NFA',
                  detail: 'Preserves bounded memory and guaranteed linear-time execution.',
                },
              ]}
              correctId="d"
              explanation="When the Lazy DFA state cache fills up, RE2 either clears the cache and keeps scanning (if the working set thrashes repeatedly, it switches to the lockstep Thompson NFA simulator) or delegates directly to Thompson NFA—preserving strict O(n * |P|) worst-case time and bounded memory with zero possibility of exponential ReDoS."
            />
          ),
          notes: (
            <>
              <p>
                Recall the two promises RE2 and Rust&apos;s regex crate refuse to break: bounded memory usage and strict
                linear worst-case runtime regardless of adversarial input. Ask which fallback option keeps both promises
                simultaneously once the fast-path cache runs full.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
