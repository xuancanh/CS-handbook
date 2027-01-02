import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

export function PathCopySharingSvg() {
  return (
    <svg
      viewBox="0 0 840 280"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Structural sharing via O(log n) path copying: updating one leaf allocates only a new root-to-leaf path while sharing unchanged sibling subtrees between version 1 and version 2"
    >
      <defs>
        <marker id="ds5-pc-old" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ds5-pc-new" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="264" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Path Copying (Structural Sharing): O(log n) Cloned Nodes vs. O(n) Deep Copy
      </text>
      <text x="814" y="30" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        2 new roots share ~99% of subtrees
      </text>

      {/* Root v1 */}
      <rect x="210" y="48" width="144" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="282" y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Root v1 (old)
      </text>

      {/* Root v2 */}
      <rect x="486" y="48" width="144" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="558" y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Root v2 (cloned)
      </text>

      {/* Level 1 nodes: Shared Left, Old Right, New Right */}
      <rect x="52" y="122" width="188" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="146" y="140" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Subtree L [0..511]
      </text>
      <text x="146" y="154" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        SHARED by v1 &amp; v2 (0 copies)
      </text>

      <rect x="290" y="122" width="164" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="372" y="140" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Inner R1 [512..1023]
      </text>
      <text x="372" y="154" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        v1 only (unchanged)
      </text>

      <rect x="568" y="122" width="188" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="662" y="140" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Inner R2 (cloned)
      </text>
      <text x="662" y="154" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        points to shared + new leaf
      </text>

      {/* Level 2 leaves */}
      <rect x="310" y="204" width="144" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="382" y="222" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Leaf A: x = 10
      </text>
      <text x="382" y="235" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        visible via Root v1
      </text>

      <rect x="476" y="204" width="160" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="556" y="222" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf B (SHARED)
      </text>
      <text x="556" y="235" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        reused by R1 &amp; R2
      </text>

      <rect x="658" y="204" width="150" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="733" y="222" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Leaf A&apos;: x = 99
      </text>
      <text x="733" y="235" textAnchor="middle" fontSize="8.4" fill="var(--ok)">
        visible via Root v2
      </text>

      {/* Edges */}
      <line x1="250" y1="82" x2="156" y2="120" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ds5-pc-old)" />
      <line x1="312" y1="82" x2="365" y2="120" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ds5-pc-old)" />
      <line x1="510" y1="82" x2="196" y2="120" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="5 3" markerEnd="url(#ds5-pc-new)" />
      <line x1="588" y1="82" x2="652" y2="120" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ds5-pc-new)" />

      <line x1="372" y1="162" x2="380" y2="202" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ds5-pc-old)" />
      <line x1="406" y1="162" x2="516" y2="202" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#ds5-pc-old)" />
      <line x1="636" y1="162" x2="574" y2="202" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="5 3" markerEnd="url(#ds5-pc-new)" />
      <line x1="686" y1="162" x2="728" y2="202" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ds5-pc-new)" />
    </svg>
  );
}

export function HamtPopcntBitmapSvg() {
  const activeSlots = new Set([1, 4, 7, 13, 21]);
  const targetSlot = 13;

  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Hash Array Mapped Trie (HAMT) 32-bit presence bitmap compressed via Population Count (POPCNT) so a sparse 32-way trie node stores only 5 compact child pointers instead of 32"
    >
      <defs>
        <marker id="ds5-hamt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="294" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        HAMT (Hash Array Mapped Trie): 5-Bit Hash Chunk + 32-Bit Bitmap + POPCNT Compact Array
      </text>
      <text x="814" y="30" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Bagwell (2001) · 32-way branching
      </text>

      {/* Step 1: 32-bit hash chunk */}
      <rect x="26" y="46" width="788" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="64" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Slice 5 bits at level d: chunk = (hash &gt;&gt; (5 * d)) &amp; 0x1F = 0b01101 = slot 13
      </text>
      <text x="40" y="81" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Test presence bit: (bitmap &amp; (1u &lt;&lt; 13)) != 0 -&gt; present! Now count set bits strictly BELOW bit 13.
      </text>

      {/* Step 2: 32-bit bitmap strip (bits 0..23 shown cleanly + ... 31) */}
      <text x="26" y="112" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. uint32_t bitmap (32 bits total; active slots = 1, 4, 7, 13, 21):
      </text>
      {Array.from({ length: 24 }, (_, bit) => {
        const x = 26 + bit * 32.8;
        const isOne = activeSlots.has(bit);
        const isTarget = bit === targetSlot;
        const isBelowTarget = isOne && bit < targetSlot;
        const fill = isTarget
          ? 'var(--ok-soft)'
          : isBelowTarget
          ? 'var(--accent-soft)'
          : isOne
          ? 'var(--purple-soft)'
          : 'var(--bg-subtle)';
        const stroke = isTarget
          ? 'var(--ok)'
          : isBelowTarget
          ? 'var(--accent)'
          : isOne
          ? 'var(--purple)'
          : 'var(--border)';
        return (
          <g key={`bm-${bit}`}>
            <rect x={x} y="120" width="29" height="34" rx="4" fill={fill} stroke={stroke} strokeWidth={isTarget || isBelowTarget ? '1.6' : '1'} />
            <text x={x + 14.5} y="133" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {bit}
            </text>
            <text
              x={x + 14.5}
              y="147"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isTarget ? 'var(--ok)' : isBelowTarget ? 'var(--accent)' : isOne ? 'var(--purple)' : 'var(--text-muted)'}
            >
              {isOne ? '1' : '0'}
            </text>
          </g>
        );
      })}

      {/* Step 3: POPCNT arrow cleanly routed to compact array slot 3 */}
      <rect x="26" y="166" width="440" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="246" y="182" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        POPCNT(bitmap &amp; ((1u &lt;&lt; 13) - 1)) = popcnt({`bits 1, 4, 7`}) = 3
      </text>
      <line x1="466" y1="178" x2="573" y2="218" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ds5-hamt-arr)" />

      {/* Step 4: Compact 5-slot array */}
      <text x="26" y="212" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Compressed Node* children[5] (40 B vs. 256 B — 84% RAM saved):
      </text>
      {[
        { idx: 0, slot: 1, label: 'slot 1', tone: 'accent' },
        { idx: 1, slot: 4, label: 'slot 4', tone: 'accent' },
        { idx: 2, slot: 7, label: 'slot 7', tone: 'accent' },
        { idx: 3, slot: 13, label: 'slot 13', tone: 'ok' },
        { idx: 4, slot: 21, label: 'slot 21', tone: 'purple' },
      ].map((entry) => {
        const x = 26 + entry.idx * 158;
        const isHit = entry.slot === targetSlot;
        return (
          <g key={`comp-${entry.slot}`}>
            <rect
              x={x}
              y="222"
              width="146"
              height="44"
              rx="6"
              fill={isHit ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isHit ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={isHit ? '1.8' : '1.2'}
            />
            <text
              x={x + 73}
              y="241"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isHit ? 'var(--ok)' : 'var(--text)'}
            >
              children[{entry.idx}] ({entry.label})
            </text>
            <text
              x={x + 73}
              y="256"
              textAnchor="middle"
              fontSize="8.6"
              fontFamily="var(--font-mono)"
              fill={isHit ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {isHit ? 'EXACT HIT idx = 3' : '8 B ptr / Entry'}
            </text>
          </g>
        );
      })}

      <text x="26" y="288" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        One x86 POPCNT / ARM CNT instruction turns any sparse 32-way trie node into a dense contiguous array.
      </text>
    </svg>
  );
}

export function RopePieceTableWorkedSvg() {
  return (
    <svg
      viewBox="0 0 840 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Worked example inserting big space into hello world at offset 6 comparing flat string memmove, Rope subtree split and concat, and Piece Table append-only add buffer with descriptors"
    >
      <defs>
        <marker id="ds5-rp-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="ds5-rp-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ds5-rp-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="314" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Worked Example: Insert &quot;big &quot; at Offset 6 into &quot;hello world&quot; -&gt; &quot;hello big world&quot;
      </text>
      <text x="814" y="30" textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        3 ways to represent the exact same edit
      </text>

      {/* Lane 1: Flat string memmove */}
      <rect x="26" y="44" width="788" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="40" y="63" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1. Flat String (Contiguous Array) — O(n) memmove
      </text>
      <rect x="614" y="50" width="184" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="706" y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Copies tail (N - 6) bytes
      </text>

      <rect x="40" y="75" width="118" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="99" y="95" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;hello &quot; [0..5]
      </text>
      <rect x="166" y="75" width="98" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="215" y="95" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        &quot;world&quot; [6..10]
      </text>

      <line x1="274" y1="91" x2="318" y2="91" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#ds5-rp-warn)" />
      <text x="296" y="84" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        shift +4
      </text>

      <rect x="328" y="75" width="118" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="387" y="95" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;hello &quot; [0..5]
      </text>
      <rect x="452" y="75" width="88" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="496" y="95" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        &quot;big &quot; [6..9]
      </text>
      <rect x="546" y="75" width="108" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="600" y="95" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        &quot;world&quot; [10..14]
      </text>
      <text x="668" y="95" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        100 MiB -&gt; stalls!
      </text>

      {/* Lane 2: Rope split/concat */}
      <rect x="26" y="134" width="788" height="82" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="40" y="153" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Rope (Weighted Tree Split + Concat) — O(log n) nodes
      </text>
      <rect x="614" y="140" width="184" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="706" y="154" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Old root kept for Undo!
      </text>

      <rect x="40" y="167" width="144" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="112" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf L: &quot;hello &quot;
      </text>
      <text x="112" y="195" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        weight = 6 (SHARED)
      </text>

      <line x1="192" y1="184" x2="218" y2="184" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#ds5-rp-ok)" />

      <rect x="226" y="167" width="138" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="295" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        New Leaf: &quot;big &quot;
      </text>
      <text x="295" y="195" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        weight = 4 (NEW)
      </text>

      <line x1="372" y1="184" x2="398" y2="184" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#ds5-rp-ok)" />

      <rect x="406" y="167" width="144" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="478" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf R: &quot;world&quot;
      </text>
      <text x="478" y="195" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        weight = 5 (SHARED)
      </text>

      <rect x="572" y="167" width="226" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="685" y="182" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        New Root: len = 6 + 4 + 5 = 15
      </text>
      <text x="685" y="195" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        zero shift of &quot;hello &quot; or &quot;world&quot;
      </text>

      {/* Lane 3: Piece Table */}
      <rect x="26" y="228" width="788" height="82" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="40" y="247" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        3. Piece Table / Piece Tree — Immutable Original + Append-Only Add Buffer
      </text>
      <rect x="614" y="234" width="184" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="706" y="248" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Zero mutation of Original
      </text>

      <rect x="40" y="260" width="176" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="128" y="275" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        orig: &quot;hello world&quot;
      </text>
      <text x="128" y="288" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        read-only (never rewritten)
      </text>

      <rect x="226" y="260" width="120" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="286" y="275" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        add: &quot;big &quot;
      </text>
      <text x="286" y="288" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        append-only log
      </text>

      <line x1="352" y1="278" x2="378" y2="278" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ds5-rp-acc)" />

      <rect x="386" y="260" width="132" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="452" y="275" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        [orig, 0, len=6]
      </text>
      <text x="452" y="288" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        -&gt; &quot;hello &quot;
      </text>

      <rect x="526" y="260" width="132" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="592" y="275" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [add, 0, len=4]
      </text>
      <text x="592" y="288" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        -&gt; &quot;big &quot;
      </text>

      <rect x="666" y="260" width="132" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="732" y="275" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        [orig, 6, len=5]
      </text>
      <text x="732" y="288" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        -&gt; &quot;world&quot;
      </text>
    </svg>
  );
}

const HAMT_CODE = `#include <stdint.h>
#include <stdlib.h>
#include <string.h>

typedef struct HamtNode {
    uint32_t bitmap;        /* 1 bit per present 5-bit slot (0..31) */
    struct HamtNode *child[]; /* Flexible array: length == popcnt(bitmap) */
} HamtNode;

static inline int sparse_index(uint32_t bitmap, uint32_t slot) {
    uint32_t mask = (1U << slot) - 1U;
    return __builtin_popcount(bitmap & mask); /* Single POPCNT instruction */
}

HamtNode *hamt_clone_insert(const HamtNode *old, uint32_t slot, HamtNode *new_child) {
    uint32_t bit = 1U << slot;
    int idx = sparse_index(old->bitmap, slot);
    int old_len = __builtin_popcount(old->bitmap);
    if (old->bitmap & bit) {
        HamtNode *copy = malloc(sizeof(HamtNode) + (size_t)old_len * sizeof(HamtNode *));
        copy->bitmap = old->bitmap;
        memcpy(copy->child, old->child, (size_t)old_len * sizeof(HamtNode *));
        copy->child[idx] = new_child;       /* Replace 1 slot; siblings shared */
        return copy;
    }
    HamtNode *grown = malloc(sizeof(HamtNode) + (size_t)(old_len + 1) * sizeof(HamtNode *));
    grown->bitmap = old->bitmap | bit;
    memcpy(grown->child, old->child, (size_t)idx * sizeof(HamtNode *));
    grown->child[idx] = new_child;          /* Insert at POPCNT offset */
    memcpy(grown->child + idx + 1, old->child + idx, (size_t)(old_len - idx) * sizeof(HamtNode *));
    return grown;
}`;

export const persistentHamtAndRopesTopic: Topic = {
  id: 'persistent-hamt-and-ropes',
  number: '11.1',
  title: 'Immutability, HAMTs & Persistent Text Buffers',
  summary:
    'O(log n) structural sharing via path copying, Bagwell Hash Array Mapped Tries (HAMTs) with 5-bit POPCNT bitmap compression, and Ropes vs. Piece Tables in modern editors (VS Code & Zed).',
  status: 'ready',
  sections: [
    {
      id: 'path-copying-persistence',
      number: '11.1.1',
      title: 'Immutability, Structural Sharing & Path Copying',
      depth: 'concept',
      prerequisites: ['ds-01-memory-layout', 'ds-03-trees-art'],
      summary:
        'Why compilers, Multi-Version Concurrency Control (MVCC) engines, and undo stacks rely on persistent trees that share O(n - log n) unchanged nodes across versions.',
      terms: [
        'Persistent Data Structure',
        'Structural Sharing',
        'Path Copying',
        'Partial vs. Full Persistence',
        'Fat-Node Method',
      ],
      slides: [
        {
          id: 'immutability-path-copying-intuition',
          title: 'Why Mutating in Place Breaks Snapshots — and Path Copying Fixes It',
          subtitle:
            'Immutable snapshots for Multi-Version Concurrency Control (MVCC), compiler Abstract Syntax Trees (ASTs), and lock-free readers via Copy-on-Write (COW) path copying',
          tag: 'Concept · Persistence',
          fragments: 2,
          takeaway:
            'Cloning only the O(log n) ancestor path from root to the edited leaf preserves every old snapshot intact while reusing ~99% of existing nodes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PathCopySharingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      COW Path Copying: O(log n) Nodes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because immutable nodes never mutate in place, an update clones only the{' '}
                      <code>O(log n)</code> root-to-leaf ancestor chain and stitches its pointers
                      into existing untouched sibling subtrees—avoiding <code>O(n)</code> deep
                      copies.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Atomic Root Pointer Swap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Publishing version <code>v2</code> takes a single atomic pointer swap on the
                      root reference. Readers holding <code>Root v1</code> observe a frozen,
                      lock-free snapshot with zero read-side synchronization.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think about what happens when a database holding 10 million rows must serve
                concurrent snapshots under <strong>Multi-Version Concurrency Control (MVCC)</strong>,
                or when a compiler transforms an <strong>Abstract Syntax Tree (AST)</strong> across
                optimization passes while keeping earlier states around for diagnostics. If you
                deep-copy the entire tree on every edit, a single write costs <code>O(n)</code> time
                and memory—which immediately collapses throughput on real workloads.
              </p>
              <p>
                <strong>Path copying</strong> solves this with one clean rule: treat every published
                node as immutable. When updating <code>Leaf A</code> to <code>Leaf A&apos;</code> in
                the diagram above, you allocate only a fresh root-to-leaf ancestor chain (
                <code>Inner R2</code> and <code>Root v2</code>). Every untouched sibling—including
                the entire <code>Subtree L [0..511]</code> and <code>Leaf B</code>—is wired in by
                pointer with zero copying. Readers holding <code>Root v1</code> still see{' '}
                <code>x = 10</code> safely while new readers follow <code>Root v2</code> to see{' '}
                <code>x = 99</code>.
              </p>
              <Callout kind="invariant" title="Immutability Enables Lock-Free Multi-Core Reads">
                Publishing a new snapshot requires only a single atomic root pointer swap. Once old
                readers leave an expired snapshot, unreachable nodes are reclaimed safely with
                reference counting or epoch-based reclamation.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Making Data Structures Persistent',
              authors: 'James R. Driscoll, Neil Sarnak, Daniel D. Sleator, and Robert E. Tarjan',
              venue: 'Journal of Computer and System Sciences (JCSS), 38(1):86–124',
              year: 1989,
              note: 'Formalizes partial, full, and confluent persistence along with fat-node and path-copying transformations.',
            },
          ],
        },
        {
          id: 'persistence-models-tradeoffs',
          title: 'Partial, Full & Confluent Persistence vs. Fat-Node Overhead',
          subtitle:
            'Comparing Driscoll–Sarnak–Tarjan fat nodes against pure path copying on modern hardware caches',
          tag: 'Concept · Cost Models',
          fragments: 0,
          takeaway:
            'Path copying beats fat-node versioning on multi-core CPUs because immutable nodes stay small, cache-friendly, and free of per-node version-list scans.',
          visual: (
            <StateTrace
              title="Three Persistence Models & Hardware Cache Consequences"
              columns={['Property', 'Path Copying (Pure COW)', 'Fat-Node Versioning']}
              steps={[
                {
                  label: 'Partial Persistence (Linear History)',
                  status: 'normal',
                  summary: 'Old versions are read-only; only the latest version accepts writes (e.g., MVCC B-tree snapshots).',
                  state: {
                    'Write Cost': 'O(log_B n) nodes cloned',
                    'Read Cost': 'Standard O(log_B n), 0 extra scan',
                    'Cache Behavior': 'Reads hit clean immutable cache lines',
                  },
                },
                {
                  label: 'Full Persistence (Branching Timelines)',
                  status: 'normal',
                  summary: 'Any past version can be forked and updated independently (e.g., Git commits, editor undo trees).',
                  state: {
                    'Write Cost': 'O(log_B n) nodes cloned per fork',
                    'Read Cost': 'Identical O(log_B n) lookup',
                    'Cache Behavior': 'Zero version-tag filtering during reads',
                  },
                },
                {
                  label: 'Confluent Persistence (Merging DAGs)',
                  status: 'ok',
                  summary: 'Two independent versions can merge into a new Directed Acyclic Graph (DAG) snapshot sharing both parents.',
                  state: {
                    'Write Cost': 'Structural diff / subtree reuse',
                    'Read Cost': 'O(log_B n) or O(1) root hop',
                    'Cache Behavior': 'Requires content-addressed / reference-counted nodes',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                When reading the table above, notice the three levels of persistence introduced by
                Driscoll, Sarnak, Sleator, and Tarjan (1989). In{' '}
                <strong>partial persistence</strong>, old versions are read-only history while only
                the latest version accepts edits (classic MVCC snapshots). In{' '}
                <strong>full persistence</strong>, you can fork and edit any past version (like Git
                branches or editor undo trees). In <strong>confluent persistence</strong>, two
                diverged versions can even merge back together into a single Directed Acyclic Graph
                (DAG) that shares both parents.
              </p>
              <p>
                The paper also proved a classic theoretical trick called{' '}
                <strong>fat-node versioning</strong>: instead of copying ancestors, each node stores
                an internal log of version-stamped pointer updates. That achieves <code>O(1)</code>{' '}
                amortized space on paper, which sounds tempting until you run it on real multi-core
                hardware.
              </p>
              <Callout kind="pitfall" title="Why Production Systems Prefer Path Copying Over Fat Nodes">
                Fat nodes bloat every node with version-stamped history logs, hurting cache-line
                density and forcing locks or atomic compare-and-swap (CAS) on shared node mutations.
                Pure <strong>path copying</strong> keeps nodes small and strictly read-only—removing
                reader contention across CPU cores—especially when wide fanout (32-way tries or
                B-trees) keeps tree height tiny.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-path-copying-persistence',
          title: 'Diagnostic Check: Path-Copying Pointer Counts & Sharing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.1.1',
          fragments: 0,
          takeaway:
            'Updating one leaf in a balanced persistent tree clones only the O(log_B n) nodes along its root-to-leaf path while sharing every unchanged sibling subtree.',
          visual: (
            <CheckQuestion
              scenario="A balanced persistent binary tree holds n = 1,024 leaves (height = 10 edges, 11 nodes on any root-to-leaf path). You persistently update the value of exactly one leaf to produce version v2 while keeping version v1 readable."
              prompt="How many tree nodes must be newly allocated for v2, and how many unchanged nodes are shared with v1?"
              options={[
                {
                  id: 'a',
                  label: 'Allocate all 2,047 nodes (deep copy); 0 nodes are shared between v1 and v2',
                  detail: 'Keeping v1 readable requires duplicating the entire binary tree in RAM.',
                },
                {
                  id: 'b',
                  label: 'Allocate 11 nodes along the root-to-leaf path; share the other 2,036 nodes',
                  detail: 'Clone only the modified leaf and its 10 ancestors; point siblings at v1.',
                },
                {
                  id: 'c',
                  label: 'Allocate 1 new leaf only; overwrite its parent pointer in place atomically',
                  detail: 'Updating the parent link in place leaves v1 pointing to the old leaf.',
                },
                {
                  id: 'd',
                  label: 'Allocate 512 nodes covering the whole modified half of the tree; share the other half',
                  detail: 'Every node inside the same root branch must be recreated on any edit.',
                },
              ]}
              correctId="b"
              explanation="A full binary tree with 1,024 leaves has 2,047 total nodes and depth 10. Path copying clones only the modified leaf plus its 10 ancestors (11 new nodes = O(log n)). Every other node—all 2,036 remaining nodes (~99.5% of the tree)—is immutable and shared safely by pointer between v1 and v2."
            />
          ),
          notes: (
            <p>
              Hold onto that ratio: updating one leaf out of a thousand only allocates 11 nodes—less
              than one percent of the tree. And if you widen each node from 2 children to 32
              children, the height shrinks from 10 to just 2! Next, we see how{' '}
              <strong>Hash Array Mapped Tries (HAMTs)</strong> achieve 32-way branching without
              wasting memory on empty pointer slots.
            </p>
          ),
        },
      ],
    },
    {
      id: 'bitmapped-tries-and-hamt',
      number: '11.1.2',
      title: 'Bitmapped Vector Tries & HAMTs (Bagwell 2001)',
      depth: 'mechanism',
      prerequisites: ['ds-01-memory-layout', 'ds-02-hashing-filters'],
      summary:
        '32-way (5-bit) branching paired with a 32-bit presence bitmap and hardware Population Count (POPCNT) indexing achieves O(1)-like depth (<= 7) with compact contiguous arrays.',
      terms: [
        'Hash Array Mapped Trie (HAMT)',
        'Bitmapped Vector Trie',
        'POPCNT Sparse Indexing',
        'Transient Batching',
        'HashCollisionNode',
      ],
      slides: [
        {
          id: 'hamt-popcnt-overview',
          title: 'HAMTs: Turning 32-Way Sparse Tries into Compact Contiguous Arrays',
          subtitle:
            'Hash Array Mapped Tries (Bagwell 2001) use 5-bit hash slices, a 32-bit presence bitmap, and hardware Population Count (POPCNT) to shrink 256-byte nodes down to populated slots only',
          tag: 'Mechanism · HAMT',
          fragments: 2,
          takeaway:
            'Testing (bitmap & (1u << slot)) checks slot existence in 1 cycle, and POPCNT(bitmap & ((1u << slot) - 1)) maps the 5-bit radix slot directly to its dense array index.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <HamtPopcntBitmapSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      32-Bit Presence Bitmap + POPCNT
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Phil Bagwell&apos;s HAMT stores one <code>uint32_t bitmap</code> marking active
                      radix slots, followed by a dense array of only <code>POPCNT(bitmap)</code>{' '}
                      populated child pointers—shrinking 256 B nodes to populated slots only.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Clojure, Scala &amp; Rust Persistent Collections
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Clojure&apos;s <code>PersistentHashMap</code> / <code>PersistentVector</code>{' '}
                      (a 32-way <strong>Bitmapped Vector Trie</strong>), Scala&apos;s{' '}
                      <code>HashMap</code>, and Rust&apos;s <code>im</code> / <code>rpds</code>{' '}
                      crates all use 5-bit branching with hardware <code>POPCNT</code> indexing.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                If you build a naive 32-way persistent trie, every internal node must reserve 32
                pointer slots—256 bytes on a 64-bit machine—even when only 3 or 4 children actually
                exist. Worse, every path-copied write would copy all 32 slots, wasting allocator
                space and CPU cache bandwidth on empty <code>NULL</code> entries.
              </p>
              <p>
                Follow the three steps in the diagram above to see Phil Bagwell&apos;s fix. First,
                slice 5 bits from the hash (<code>0b01101</code> = slot 13). Second, check bit 13 in
                the 32-bit <code>bitmap</code> to confirm a child exists. Third, mask off every bit
                strictly below 13 and run hardware <strong>POPCNT</strong>: bits 1, 4, and 7 are
                set, so the compact array index is <code>3</code>. That shrinks a 256-byte sparse
                node down to just 40 bytes of live pointers!
              </p>
              <Callout kind="production" title="Bounded Depth (≤ 7 for 32-Bit Hashes)">
                Consuming 5 hash bits per level caps tree height at <code>ceil(32 / 5) = 7</code>{' '}
                (or 13 for 64-bit hashes), delivering effectively <code>O(1)</code> lookup and
                path-copy write bounds with zero tree rotations.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Ideal Hash Trees',
              authors: 'Phil Bagwell',
              venue: 'EPFL Technical Report LAMP-REPORT-2001-001',
              year: 2001,
              note: 'Introduces the Hash Array Mapped Trie (HAMT) combining 32-way bitmaps with popcount array compression.',
            },
          ],
        },
        {
          id: 'hamt-bitfield-slicing',
          title: 'Bit-Level Anatomy: 32-Bit Hash Slicing & POPCNT Masking',
          subtitle:
            'Inspect how a 32-bit key hash splits into six 5-bit radix levels plus a 2-bit tail (depth <= 7)',
          tag: 'Mechanism · Bit Layout',
          fragments: 0,
          takeaway:
            'Each 5-bit slice selects 1 of 32 slots; masking with (1u << slot) - 1 isolates lower bits so POPCNT returns the exact dense offset.',
          visual: (
            <BitField
              title="32-Bit Hash Decomposition into 5-Bit HAMT Levels (ceil(32 / 5) = 7 levels)"
              wordWidthLabel="32-bit hash word"
              defaultSelectedId="lvl1"
              segments={[
                {
                  id: 'lvl6',
                  bits: '31:30',
                  name: 'Level 6 (2b)',
                  value: '0b10',
                  widthWeight: 2,
                  tone: 'purple',
                  description:
                    'Final 2 hash bits (4 slots) at maximum depth 7. If two distinct keys still collide on all 32 bits, HAMT terminates in a tiny CollisionNode.',
                  hardwareEffect: 'Caps worst-case pointer hops at 7 regardless of map size.',
                },
                {
                  id: 'lvl5',
                  bits: '29:25',
                  name: 'Level 5',
                  value: '0x0C',
                  widthWeight: 5,
                  tone: 'default',
                  description: '5-bit radix slice selecting 1 of 32 slots at depth 5.',
                },
                {
                  id: 'lvl4',
                  bits: '24:20',
                  name: 'Level 4',
                  value: '0x15',
                  widthWeight: 5,
                  tone: 'default',
                  description: '5-bit radix slice selecting 1 of 32 slots at depth 4.',
                },
                {
                  id: 'lvl3',
                  bits: '19:15',
                  name: 'Level 3',
                  value: '0x03',
                  widthWeight: 5,
                  tone: 'default',
                  description: '5-bit radix slice selecting 1 of 32 slots at depth 3.',
                },
                {
                  id: 'lvl2',
                  bits: '14:10',
                  name: 'Level 2',
                  value: '0x1B',
                  widthWeight: 5,
                  tone: 'teal',
                  description: '5-bit radix slice at depth 2: (hash >> 10) & 0x1F = 27.',
                },
                {
                  id: 'lvl1',
                  bits: '9:5',
                  name: 'Level 1',
                  value: '0x0D (13)',
                  widthWeight: 5,
                  tone: 'ok',
                  description:
                    'Selected slot 13 at depth 1. Sparse array offset is computed via POPCNT(bitmap & ((1u << 13) - 1)).',
                  hardwareEffect: 'Bitwise AND + single-cycle POPCNT (x86 POPCNT / ARM CNT).',
                },
                {
                  id: 'lvl0',
                  bits: '4:0',
                  name: 'Root L0',
                  value: '0x07',
                  widthWeight: 5,
                  tone: 'accent',
                  description:
                    'Lowest 5 bits (hash & 0x1F) dispatch directly from the root node bitmap.',
                  hardwareEffect: 'Root node stays hot in L1D cache across all lookups.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Click any segment in the bit-field diagram above to trace how a 32-bit hash is
                consumed from least-significant bits upward. Level 0 reads bits <code>4:0</code>,
                Level 1 reads bits <code>9:5</code>, and so on until Level 6 uses the final 2 bits
                (<code>31:30</code>). That 2-bit tail gives up to 4 slots at depth 7, and if two
                distinct keys somehow match on all 32 hash bits, the trie terminates cleanly in a
                tiny <code>CollisionNode</code> comparing full keys.
              </p>
              <p>
                When moving to <strong>64-bit hashes</strong>, libraries either keep 5-bit slices
                (depth <code>&lt;= 13</code>, smaller copy arrays) or switch to 6-bit slices with a{' '}
                <code>uint64_t</code> bitmap (64-way branching, depth <code>&lt;= 11</code>, fewer
                pointer hops).
              </p>
              <Callout kind="invariant" title="Why Bitmapped Vector Tries Love Tail Buffers">
                For sequential integer-indexed vectors (Clojure <code>PersistentVector</code>), a
                32-element <strong>tail array</strong> sits at the root so <code>push_back</code>{' '}
                copies only the small tail (&lt;= 32 elements) and flushes into the 32-way trie once
                every 32 appends—giving amortized <code>O(1)</code> append with <code>&lt;= 7</code>{' '}
                depth!
              </Callout>
            </>
          ),
        },
        {
          id: 'hamt-depth-memory-derivation',
          title: 'Depth Bound (<= 7) & Path-Copy Allocation Overhead Derivation',
          subtitle:
            'Why 32-way branching compresses millions of keys into constant-bounded cache hops',
          tag: 'Mechanism · Analysis',
          fragments: 0,
          takeaway:
            'At 5 bits per level, 1 billion distinct 32-bit hashes fit inside depth ceil(30 / 5) = 6 to 7, copying at most ~32 pointers per level instead of 10^9.',
          visual: (
            <Derivation
              title="Deriving HAMT Height Bound & Sparse Path-Copy Cost"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Branching factor per 5-bit radix slice',
                  tex: 'B = 2^5 = 32 \\text{ slots per node}',
                  note: 'Each node uses 1 uint32_t bitmap (4 B) plus k <= 32 child pointers.',
                },
                {
                  label: 'Maximum tree height for W-bit hash keys',
                  tex: 'H_{\\max}(W) = \\lceil W / 5 \\rceil \\implies H_{\\max}(32) = 7,\\; H_{\\max}(64) = 13',
                  note: 'Even at N = 10^9 keys, lookup traverses at most 7 levels (practically O(1)).',
                },
                {
                  label: 'Expected path-copy bytes per persistent insert',
                  tex: 'C_{\\text{copy}} \\le H_{\\max} \\cdot (4\\text{ B} + \\bar{k} \\cdot 8\\text{ B}) \\ll 7 \\cdot 260\\text{ B} \\approx 1.8\\text{ KiB}',
                  note: 'With average occupancy k = 4..8 near leaves, typical inserts allocate only ~300–600 bytes.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through each line of the derivation carefully to see why wide branching changes
                everything. Step 1 sets our branching factor to <code>B = 2^5 = 32</code> slots per
                node, backed by a single 4-byte bitmap. Step 2 shows that taking 5 bits per level
                bounds worst-case height to <code>ceil(W / 5)</code>—just 7 levels for 32-bit hashes
                even when a map holds a billion keys.
              </p>
              <p>
                Compare that with a persistent binary search tree (AVL or Red-Black): at{' '}
                <code>N = 1,048,576</code> keys, binary height is roughly 20 to 28 nodes, requiring
                3–4× more pointer hops on every lookup and path-copy write. Step 3 shows the real
                payoff: because leaf-adjacent HAMT nodes rarely hold all 32 children (typically 4 to
                8 entries), an average persistent insert allocates only around 300–600 bytes—not a
                full 260-byte copy at every single level.
              </p>
            </>
          ),
        },
        {
          id: 'hamt-popcnt-code',
          title: 'HAMT Sparse Index & Path-Copied Clone in C',
          subtitle:
            'Inspecting __builtin_popcount bitmask indexing and copy-on-write node cloning',
          tag: 'Mechanism · Code',
          fragments: 0,
          takeaway:
            'hamt_clone_insert computes idx = __builtin_popcount(bitmap & ((1U << slot) - 1U)) and clones only old_len pointers—never all 32 slots.',
          visual: (
            <CodeWalkthrough
              title="HAMT Sparse Bitmap Lookup & Path-Copied Insert"
              filename="hamt_node.c"
              language="c"
              code={HAMT_CODE}
              steps={[
                {
                  title: 'Flexible-Array Compressed Node Layout',
                  lines: [5, 6, 7, 8],
                  tag: 'LAYOUT',
                  explanation:
                    'Only a 4-byte bitmap plus the exact number of live child pointers (popcnt(bitmap)) are allocated—no empty NULL slots in RAM.',
                },
                {
                  title: 'Hardware POPCNT Sparse Index Mapping',
                  lines: [10, 11, 12, 13],
                  tag: 'POPCNT',
                  explanation:
                    '(1U << slot) - 1U sets every bit strictly below slot. Counting those 1-bits via __builtin_popcount maps slot 0..31 to compact index 0..k-1 in ~1–3 cycles.',
                },
                {
                  title: 'Overwrite Existing Slot (Share All Siblings)',
                  lines: [15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
                  tag: 'COW UPDATE',
                  explanation:
                    'When the slot bit is already 1, allocate old_len pointers, memcpy the old slice, and overwrite child[idx] with the newly cloned child—leaving old snapshots intact.',
                },
                {
                  title: 'Grow Compressed Array by 1 Entry',
                  lines: [25, 26, 27, 28, 29, 30],
                  tag: 'COW INSERT',
                  explanation:
                    'When inserting a new slot bit, set bitmap | bit, copy [0..idx-1], place new_child at idx, and shift [idx..old_len-1] up by 1.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four highlighted steps above to see how little C code a real
                persistent HAMT node needs. Lines 5–8 use a C flexible array member so every node
                stores one <code>uint32_t bitmap</code> immediately followed by exactly{' '}
                <code>popcnt(bitmap)</code> contiguous pointers. Lines 10–13 compute the dense index
                using <code>(1U &lt;&lt; slot) - 1U</code> to build a mask of all bits strictly
                below <code>slot</code>, then call <code>__builtin_popcount</code>, which compiles
                to a single hardware <code>POPCNT</code> (x86) or <code>CNT</code> (ARM)
                instruction.
              </p>
              <p>
                The two branches of <code>hamt_clone_insert</code> mirror our diagram: if the slot
                is already present (lines 15–24), copy the array at the same length and swap one
                pointer; if it is new (lines 25–30), grow the array by 1 slot and shift only the
                trailing pointers up by one position. Note that <code>1U &lt;&lt; slot</code> is
                always safe here because <code>slot</code> is bounded to <code>0..31</code>.
              </p>
              <Callout kind="pitfall" title="Watch 32-Bit Shift UB When Scaling to 64-Way Nodes">
                If you scale to a 64-way node (<code>uint64_t bitmap</code>, 6-bit slice), always
                use <code>1ULL &lt;&lt; slot</code>—using <code>1U &lt;&lt; slot</code> when{' '}
                <code>slot &gt;= 32</code> is undefined behavior in C/C++!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-hamt-popcnt',
          title: 'Diagnostic Check: HAMT Bitmap Compression & Path Copying',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.1.2',
          fragments: 0,
          takeaway:
            'POPCNT(bitmap & ((1u << slot) - 1)) converts a 5-bit radix slot into a dense compressed-array offset while path copying clones only ancestor nodes.',
          visual: (
            <CheckQuestion
              scenario="A HAMT internal node currently has bitmap = 0b0010_0100_0001_0010 (4 set bits at slots 1, 4, 10, 13) and stores 4 child pointers. You persistently insert a new key whose 5-bit slice at this level is slot 7."
              prompt="What array index does the new child receive in the cloned node, and how many sibling pointers in this node are discarded?"
              options={[
                {
                  id: 'a',
                  label: 'Index 7 in a 32-slot node; all 4 sibling subtrees must be deep-copied',
                  detail: 'Direct radix indexing allocates 256 bytes and clones every subtree.',
                },
                {
                  id: 'b',
                  label: 'Index 2 in a 5-slot node; 0 sibling subtrees are copied (all 4 shared)',
                  detail: 'popcnt counts slots 1 and 4 below bit 7, inserting at index 2.',
                },
                {
                  id: 'c',
                  label: 'Index 4 appended at the end; a linear scan resolves slot order later',
                  detail: 'Appending avoids shifting pointers by sorting only during reads.',
                },
                {
                  id: 'd',
                  label: 'Index 1 in a 4-slot node; slot 4 is overwritten in place atomically',
                  detail: 'Existing slots reuse memory so no new node allocation occurs.',
                },
              ]}
              correctId="b"
              explanation="Masking bitmap with (1u << 7) - 1 isolates bits 0..6, leaving slots 1 and 4 set (popcnt = 2). Thus the new child is inserted at compact index 2 inside a newly allocated 5-pointer node, while slots 1, 4, 10, and 13 remain shared by pointer with zero deep copying of sibling subtrees."
            />
          ),
          notes: (
            <p>
              Always trace the bit positions from bit 0 (least significant) upward before picking an
              offset. Here the set bits below slot 7 are slots 1 and 4—just two bits—so the compact
              index is 2, never 7. Notice also that none of the 4 existing sibling subtrees are
              copied; only this single node allocates a 5-pointer array, keeping both RAM overhead
              and path-copy latency tiny.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ropes-and-piece-tables',
      number: '11.1.3',
      title: 'Ropes & Piece Tables for Large Text Editors (VS Code & Zed)',
      depth: 'internals',
      prerequisites: ['ds-01-memory-layout', 'ds-03-trees-art'],
      summary:
        'Why flat arrays and single gap buffers stall on multi-megabyte files, and how immutable Piece Trees (VS Code) and SumTree Ropes (Zed) support O(log n) edits, line lookups, and zero-cost undo snapshots.',
      terms: [
        'Rope (Boehm et al. 1995)',
        'Piece Table / Piece Tree',
        'Gap Buffer',
        'SumTree Monoid Summary',
        'UTF-8 Byte vs. Line Indexing',
      ],
      slides: [
        {
          id: 'ropes-vs-piece-tables-editors',
          title: 'Ropes vs. Piece Tables: Inside VS Code & Zed Text Buffers',
          subtitle:
            'Comparing Gap Buffers, Ropes (Boehm et al. 1995), VS Code Piece Trees, and Zed immutable 8-bit Unicode Transformation Format (UTF-8) SumTree Ropes',
          tag: 'Internals · Text Editors',
          fragments: 0,
          takeaway:
            'Augmenting persistent B-tree/Rope nodes with monoid summaries (an associative binary op + identity element, no inverse required—e.g., byte length + newline count + UTF-16 length) makes offset, line-number, and undo snapshots O(log n).',
          visual: (
            <StateTrace
              title="Editing & Undo Architecture Across Production Text Buffer Designs"
              columns={['Operation / Metric', 'Piece Tree (VS Code)', 'SumTree Rope (Zed)']}
              steps={[
                {
                  label: '1. Initial 100 MiB File Open',
                  status: 'normal',
                  summary: 'Zero-copy or chunked load avoids reallocating a single contiguous edit array on keystrokes.',
                  state: {
                    'Piece Tree': '1 original immutable read-only buffer + Red-Black piece nodes',
                    'SumTree Rope': 'Balanced B-tree of ~128 B–1 KiB immutable UTF-8 chunk leaves',
                    'Line-Start Lookup': 'O(log P) via subtree newline count (lf_left)',
                  },
                },
                {
                  label: '2. Insert 1 Character at Cursor',
                  status: 'normal',
                  summary: 'Edits append to a tiny append-only buffer or split a single small leaf chunk.',
                  state: {
                    'Piece Tree': 'Append char to add-buffer; split 1 piece node into 2–3 pieces',
                    'SumTree Rope': 'Path-copy O(log N) B-tree nodes; rewrite 1 small UTF-8 leaf',
                    'Latency': 'Microseconds (no memmove of 100 MiB file)',
                  },
                },
                {
                  label: '3. Instant Undo / Concurrent Background Thread',
                  status: 'ok',
                  summary: 'Persistent trees let a background syntax parser or AI/LSP thread read a frozen buffer snapshot locklessly.',
                  state: {
                    'Piece Tree': 'Maintains undo stack of piece edits; mutable RB-tree on UI thread',
                    'SumTree Rope': 'True persistent root clone in O(1) — zero-copy background snapshot!',
                    'Monoid Summaries': 'Every node caches (bytes, lines, utf16_len, max_line_len)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A <strong>Gap Buffer</strong> (Emacs) keeps one movable gap inside a flat array:
                typing at a single cursor is <code>O(1)</code>, but jumping across a 100 MiB file or
                maintaining multi-cursor edits forces an <code>O(n)</code> <code>memmove</code>.
              </p>
              <ul>
                <li>
                  <strong>VS Code Piece Tree (Lyu 2018):</strong> Replaced an array of line strings
                  (which blew up memory on minified single-line files and multi-MB buffers) with a
                  Red-Black tree of <em>pieces</em> pointing into immutable original chunks + an
                  append-only edit buffer, caching <code>size_left</code> and{' '}
                  <code>lf_left</code> (line-feed count) for <code>O(log P)</code> line/column
                  navigation.
                </li>
                <li>
                  <strong>Zed SumTree Rope:</strong> Uses a persistent B-tree (high fanout for CPU
                  cache locality) over small contiguous UTF-8 text chunks. Because every internal
                  node stores monoid summaries (byte count, line count, UTF-16 offset), cloning the
                  entire 100 MiB document for a background tree-sitter parse or undo entry is an{' '}
                  <code>O(1)</code> root pointer copy!
                </li>
              </ul>
              <Callout kind="research" title="Why SumTree B-Trees Beat Binary Ropes in RAM">
                Classic 1995 binary Ropes (Boehm et al.) suffered pointer-chasing cache misses just
                like Red-Black trees. Packing chunks into wide B-tree nodes (fanout 8–16) with
                monoid summaries achieves both cache locality and persistent structural sharing.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Ropes: an Alternative to Strings',
              authors: 'Hans-J. Boehm, Russ Atkinson, and Michael Plass',
              venue: 'Software: Practice and Experience, 25(12):1315–1330',
              year: 1995,
              note: 'Introduces balanced binary tree strings with subtree weight indexing for O(log n) concat and substring.',
            },
            {
              label: 'Text Buffer Reimplementation (Piece Tree in VS Code)',
              authors: 'Peng Lyu',
              venue: 'Visual Studio Code Engineering Blog',
              year: 2018,
              note: 'Details combining Piece Tables with Red-Black trees and newline metadata to cut memory and speed up 30+ MB files.',
            },
          ],
        },
        {
          id: 'rope-piece-table-worked-example',
          title: 'Worked Example: Inserting "big " into "hello world"',
          subtitle:
            'Comparing flat-string memmove, Rope subtree split/concat, and Piece Table append-only descriptors step by step',
          tag: 'Internals · Worked Trace',
          fragments: 0,
          takeaway:
            'Both Ropes and Piece Tables turn a mid-buffer insert from shifting every trailing byte into linking a tiny new text chunk alongside unchanged original slices.',
          visual: <RopePieceTableWorkedSvg />,
          notes: (
            <>
              <p>
                Before reading any more editor theory, trace one tiny concrete edit across all three
                lanes in the diagram: inserting <code>&quot;big &quot;</code> at byte offset 6
                inside <code>&quot;hello world&quot;</code> to produce{' '}
                <code>&quot;hello big world&quot;</code>.
              </p>
              <p>
                In Lane 1 (a flat contiguous string), making room at offset 6 forces a{' '}
                <code>memmove</code> that slides every byte after index 5 four slots to the right.
                On 11 bytes that is invisible; on a 100 MiB log file it freezes the UI thread. Lane 2
                (a <strong>Rope</strong>) avoids shifting characters by splitting at offset 6 into
                two shared leaves (<code>&quot;hello &quot;</code> weight 6,{' '}
                <code>&quot;world&quot;</code> weight 5), allocating one tiny new leaf{' '}
                <code>&quot;big &quot;</code> (weight 4), and concatenating them under a new root
                whose total length is 15—leaving the old root intact for instant undo.
              </p>
              <p>
                Lane 3 (a <strong>Piece Table</strong>) takes an equally elegant shortcut: the
                original buffer is strictly read-only, new text is appended to a separate add
                buffer, and the document is simply a list (or balanced tree) of three lightweight{' '}
                <code>(buffer, offset, length)</code> descriptors. Undo simply restores the prior
                descriptor snapshot without touching either byte buffer.
              </p>
            </>
          ),
        },
        {
          id: 'check-rope-piece-tree',
          title: 'Diagnostic Check: Persistent Ropes & Piece Trees',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.1.3',
          fragments: 0,
          takeaway:
            'Immutable B-tree Ropes (SumTrees) combine O(log n) edits and monoid line summaries with O(1) persistent snapshots for undo and background threads.',
          visual: (
            <CheckQuestion
              scenario="An IDE opens a 120 MiB log file while running multi-cursor edits on the UI thread and incremental syntax highlighting on a background worker thread simultaneously."
              prompt="Why does an immutable SumTree Rope (or Piece Tree with persistent snapshots) outperform a standard Gap Buffer here?"
              options={[
                {
                  id: 'a',
                  label: 'Gap Buffers disallow appending bytes at the end of a file without full re-lexing',
                  detail: 'End-of-file appends require shifting the entire array backward.',
                },
                {
                  id: 'b',
                  label: 'Gap Buffers compress every line with gzip so random line lookups take O(n) time',
                  detail: 'Decompressing chunks blocks the UI thread on every scroll frame.',
                },
                {
                  id: 'c',
                  label: 'Ropes eliminate heap allocations entirely by storing all pieces on the call stack',
                  detail: 'Stack frames hold 120 MiB buffers without pointer indirection.',
                },
                {
                  id: 'd',
                  label: 'Immutable path-copied chunks give O(log n) edits, line counts, and O(1) snapshots',
                  detail: 'Background threads read frozen roots safely without blocking UI edits.',
                },
              ]}
              correctId="d"
              explanation="A Gap Buffer has only one contiguous gap, so multi-cursor edits at distant offsets trigger O(n) memmove shifts and sharing a mutable buffer with a background thread requires locking or O(n) copying. An immutable SumTree Rope stores small UTF-8 chunks in a persistent B-tree augmented with byte and newline sums, giving O(log n) edits/line seeks and O(1) lock-free snapshots."
            />
          ),
          notes: (
            <p>
              A Gap Buffer works wonderfully when one cursor types sequentially in a small file,
              because the gap sits right where you type. The moment you place multiple cursors far
              apart or let a background syntax thread read the same 120 MiB buffer, mutating one
              flat array breaks down. Persistent B-tree Ropes give both fast local edits and free,
              lock-free snapshots. Next, we tackle the trickier problem of diffing two giant
              persistent databases in <code>O(diff)</code> time using <strong>Prolly Trees</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
