import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { BPlusTreeLab } from './labs/BPlusTreeLab';

function StaticHashOverflowSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Static hash index showing O(1) direct bucket access versus collision overflow chains when keys grow beyond fixed bucket count N"
    >
      {/* Hash Function Box */}
      <rect x="14" y="54" width="142" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="85" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Hash Function
      </text>
      <text x="85" y="100" textAnchor="middle" fontSize="10" fill="var(--text)" className="mono">
        b = h(k) mod N
      </text>
      <text x="85" y="116" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        N = 4 fixed buckets
      </text>

      {/* Arrows to buckets */}
      <line x1="156" y1="74" x2="226" y2="42" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="228,41 220,40 223,47" fill="var(--ok)" />

      <line x1="156" y1="96" x2="226" y2="122" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="228,123 222,116 219,124" fill="var(--danger)" />

      {/* Bucket Array */}
      {[
        { idx: 0, label: 'Bucket 0 (Page 10)', keys: 'k=4, k=16', tone: 'ok' as const, y: 18 },
        { idx: 1, label: 'Bucket 1 (Page 11)', keys: 'k=9', tone: 'neutral' as const, y: 60 },
        { idx: 2, label: 'Bucket 2 (Page 12)', keys: 'k=2, k=10 [FULL!]', tone: 'danger' as const, y: 102 },
        { idx: 3, label: 'Bucket 3 (Page 13)', keys: 'k=7, k=15', tone: 'neutral' as const, y: 144 },
      ].map((b) => (
        <g key={b.idx}>
          <rect
            x="230"
            y={b.y}
            width="176"
            height="34"
            rx="5"
            fill={
              b.tone === 'ok'
                ? 'var(--ok-soft)'
                : b.tone === 'danger'
                ? 'var(--danger-soft)'
                : 'var(--bg-elevated)'
            }
            stroke={
              b.tone === 'ok'
                ? 'var(--ok)'
                : b.tone === 'danger'
                ? 'var(--danger)'
                : 'var(--border-strong)'
            }
            strokeWidth={b.tone === 'neutral' ? 1.2 : 1.6}
          />
          <text
            x="242"
            y={b.y + 13}
            fontSize="8.8"
            fontWeight="700"
            fill={b.tone === 'danger' ? 'var(--danger)' : b.tone === 'ok' ? 'var(--ok)' : 'var(--text-muted)'}
            className="mono"
          >
            {b.label}
          </text>
          <text x="242" y={b.y + 27} fontSize="9.2" fill="var(--text)" className="mono">
            {b.keys}
          </text>
        </g>
      ))}

      {/* Healthy annotation */}
      <text x="424" y="39" fontSize="9.8" fontWeight="650" fill="var(--ok)">
        ✓ 1 page read (O(1) equality lookup!)
      </text>

      {/* Overflow Chain on Bucket 2 */}
      <line x1="406" y1="119" x2="438" y2="119" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="440,119 433,115 433,123" fill="var(--danger)" />

      <rect x="442" y="102" width="136" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="510" y="116" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)" className="mono">
        Overflow Page #1
      </text>
      <text x="510" y="129" textAnchor="middle" fontSize="9" fill="var(--text)" className="mono">
        k=18, k=26 [FULL!]
      </text>

      <line x1="578" y1="119" x2="608" y2="119" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="610,119 603,115 603,123" fill="var(--danger)" />

      <rect x="612" y="102" width="174" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="699" y="116" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)" className="mono">
        Overflow Page #2 → ...
      </text>
      <text x="699" y="129" textAnchor="middle" fontSize="9" fill="var(--text)" className="mono">
        Degrades to O(N) scan!
      </text>

      <text x="610" y="160" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Growing N requires stop-the-world full table rehash unless hashing is dynamic!
      </text>
    </svg>
  );
}

function ExtendibleHashIntroSvg() {
  return (
    <svg
      viewBox="0 0 800 134"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Extendible Hashing directory of 2 to the power of d pointers mapping prefix bits to disk buckets with local depth d_L and shared pointers"
    >
      <rect x="10" y="6" width="780" height="122" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Left: Directory */}
      <text x="86" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Directory (d = 2 ⇒ 2² = 4 slots)
      </text>
      {[
        { bits: '00', y: 32, targetY: 42, tone: 'accent' as const },
        { bits: '01', y: 54, targetY: 74, tone: 'teal' as const },
        { bits: '10', y: 76, targetY: 106, tone: 'warn' as const },
        { bits: '11', y: 98, targetY: 106, tone: 'warn' as const },
      ].map((slot) => (
        <g key={slot.bits}>
          <rect
            x="28"
            y={slot.y}
            width="116"
            height="18"
            rx="3"
            fill="var(--bg-elevated)"
            stroke={`var(--${slot.tone}-border)`}
          />
          <text x="56" y={slot.y + 12.5} textAnchor="middle" fontSize="9" fontWeight="700" fill={`var(--${slot.tone})`} className="mono">
            {slot.bits}
          </text>
          <text x="110" y={slot.y + 12.5} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)" className="mono">
            ptr →
          </text>
          <line
            x1="144"
            y1={slot.y + 9}
            x2="212"
            y2={slot.targetY}
            stroke={`var(--${slot.tone})`}
            strokeWidth="1.6"
          />
          <polygon
            points={`215,${slot.targetY} 208,${slot.targetY - 3.5} 208,${slot.targetY + 3.5}`}
            fill={`var(--${slot.tone})`}
          />
        </g>
      ))}

      {/* Middle: Buckets */}
      <text x="327" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Disk Buckets (each stores local depth d_L)
      </text>

      <rect x="218" y="30" width="218" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="327" y="46" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)" className="mono">
        B_A (d_L=2): [0001, 0010]
      </text>

      <rect x="218" y="62" width="218" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="327" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)" className="mono">
        B_B (d_L=2): [0100]
      </text>

      <rect x="218" y="94" width="218" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="327" y="111" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)" className="mono">
        B_C (d_L=1): [1001, 1100] ← 2 ptrs!
      </text>

      {/* Right: Plain-English Definitions Box */}
      <rect x="444" y="18" width="338" height="100" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="458" y="36" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        Directory:
        <tspan fontWeight="400" fill="var(--text-secondary)"> In-memory array of 2^d bucket pointers.</tspan>
      </text>
      <text x="458" y="56" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Global Depth (d):
        <tspan fontWeight="400" fill="var(--text-secondary)"> Hash prefix bits checked by directory.</tspan>
      </text>
      <text x="458" y="76" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        Local Depth (d_L):
        <tspan fontWeight="400" fill="var(--text-secondary)"> Bits keys in that bucket share (d_L ≤ d).</tspan>
      </text>
      <text x="458" y="96" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        Shared Pointers:
        <tspan fontWeight="400" fill="var(--text-secondary)"> 2^(d − d_L) slots point to a bucket!</tspan>
      </text>
      <text x="458" y="111" fontSize="8.3" fill="var(--text-muted)">
        Split if d_L &lt; d ⇒ no doubling · Split if d_L = d ⇒ double dir only!
      </text>
    </svg>
  );
}

function LinearHashingSvg() {
  return (
    <svg
      viewBox="0 0 800 144"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Linear Hashing bucket array showing split pointer s and paired hash functions h_L and h_(L+1) without a directory"
    >
      <rect x="12" y="8" width="776" height="128" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="400" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Linear Hashing Snapshot (Round L = 0, N = 4, Split Pointer s = 1 — Zero Directory!)
      </text>

      {/* Buckets 0..4 */}
      {[
        { id: 0, tag: 'Split! (mod 8)', sub: 'h₁ = 000', tone: 'ok' as const, x: 30 },
        { id: 1, tag: '← SPLIT PTR s', sub: 'next to split', tone: 'warn' as const, x: 180 },
        { id: 2, tag: 'Unsplit (mod 4)', sub: 'h₀ = 10', tone: 'neutral' as const, x: 330 },
        { id: 3, tag: 'Unsplit (mod 4)', sub: 'h₀ = 11', tone: 'neutral' as const, x: 480 },
        { id: 4, tag: 'New (0 + N)', sub: 'h₁ = 100', tone: 'ok' as const, x: 630 },
      ].map((b) => (
        <g key={b.id}>
          <rect
            x={b.x}
            y="38"
            width="136"
            height="54"
            rx="6"
            fill={
              b.tone === 'ok'
                ? 'var(--ok-soft)'
                : b.tone === 'warn'
                ? 'var(--warn-soft)'
                : 'var(--bg-elevated)'
            }
            stroke={
              b.tone === 'ok'
                ? 'var(--ok)'
                : b.tone === 'warn'
                ? 'var(--warn)'
                : 'var(--border-strong)'
            }
            strokeWidth={b.tone === 'neutral' ? 1.2 : 1.7}
          />
          <text x={b.x + 68} y="54" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)" className="mono">
            Bucket {b.id}
          </text>
          <text
            x={b.x + 68}
            y="70"
            textAnchor="middle"
            fontSize="8.6"
            fontWeight="700"
            fill={b.tone === 'ok' ? 'var(--ok)' : b.tone === 'warn' ? 'var(--warn)' : 'var(--text-muted)'}
          >
            {b.tag}
          </text>
          <text x={b.x + 68} y="84" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)" className="mono">
            {b.sub}
          </text>
        </g>
      ))}

      {/* Arc showing bucket 0 split into bucket 0 & 4 */}
      <path
        d="M 98 92 Q 398 118 698 92"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <text x="400" y="124" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)" className="mono">
        Lookup(k): b = h_L(k); if (b &lt; s) then b = h_(L+1)(k);  // When s == N·2^L: s ← 0, L ← L + 1
      </text>
    </svg>
  );
}

function PessimisticCrabbingSvg() {
  return (
    <svg
      viewBox="0 0 800 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Hand-over-hand pessimistic latch crabbing: releasing ancestor X-latch when child is safe versus holding ancestor X-latches when child is full and unsafe"
    >
      {/* Left: Safe Child */}
      <rect x="12" y="8" width="378" height="140" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="201" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Case A · Child Is SAFE (Not Full) → Release Ancestors!
      </text>

      <rect x="38" y="40" width="136" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeDasharray="4 2" />
      <text x="106" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)" className="mono">
        Root [ X → FREE! ]
      </text>

      <line x1="174" y1="54" x2="210" y2="54" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="212,54 205,50 205,58" fill="var(--ok)" />

      <rect x="214" y="40" width="154" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="291" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)" className="mono">
        L2 [ X-HELD · 2/3 ]
      </text>

      <rect x="28" y="82" width="346" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="201" y="100" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--text)">
        1. Latch Root (X) → 2. Latch Child L2 (X) → 3. L2 has spare room!
      </text>
      <text x="201" y="116" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        L2 cannot split upward ⇒ immediately UNLATCH Root so others enter.
      </text>
      <text x="201" y="130" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        (Still forced a brief exclusive Root latch before checking L2!)
      </text>

      {/* Right: Unsafe Child */}
      <rect x="408" y="8" width="380" height="140" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="598" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Case B · Child Is UNSAFE (Full!) → Hold Ancestors!
      </text>

      <rect x="418" y="40" width="114" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="475" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)" className="mono">
        Root [ X-HELD ]
      </text>

      <line x1="532" y1="54" x2="548" y2="54" stroke="var(--danger)" strokeWidth="1.8" />
      <polygon points="550,54 544,50 544,58" fill="var(--danger)" />

      <rect x="552" y="40" width="112" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="608" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)" className="mono">
        L2 [ X · 3/3! ]
      </text>

      <line x1="664" y1="54" x2="684" y2="54" stroke="var(--danger)" strokeWidth="1.8" />
      <polygon points="686,54 680,50 680,58" fill="var(--danger)" />

      <rect x="688" y="40" width="84" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="730" y="58" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)" className="mono">
        Leaf [ X ]
      </text>

      <rect x="416" y="82" width="364" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="598" y="100" textAnchor="middle" fontSize="8.7" fontWeight="650" fill="var(--text)">
        L2 is full (3/3 keys) ⇒ a leaf split below COULD split L2 into Root!
      </text>
      <text x="598" y="116" textAnchor="middle" fontSize="8.6" fill="var(--danger)">
        KEEP Root + L2 X-latches until a safe child or leaf is reached.
      </text>
      <text x="598" y="130" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Top-down latch ordering prevents deadlocks without a wait-for graph.
      </text>
    </svg>
  );
}

function PessimisticVsOptimisticCrabbingSvg() {
  return (
    <svg
      viewBox="0 0 800 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Pessimistic Latch Crabbing serializing all writers on the Root exclusive latch versus Optimistic Latch Crabbing allowing parallel shared root traversal"
    >
      {/* Left: Pessimistic */}
      <rect x="12" y="10" width="376" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="200" y="31" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        Pessimistic Crabbing: Root X-Latch Bottleneck
      </text>

      <rect x="108" y="44" width="184" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="200" y="63" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)" className="mono">
        ROOT [ X-LATCHED by T1 ]
      </text>

      {/* Queued threads */}
      <rect x="28" y="88" width="104" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="80" y="105" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--danger)" className="mono">T2: BLOCKED</text>

      <rect x="148" y="88" width="104" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="200" y="105" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--danger)" className="mono">T3: BLOCKED</text>

      <rect x="268" y="88" width="104" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="320" y="105" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--danger)" className="mono">T64: BLOCKED</text>

      <rect x="28" y="128" width="344" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="200" y="146" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        Every writer locks Root exclusively until L2 proves “safe”
      </text>
      <text x="200" y="162" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        63 cores sit idle on a 64-core CPU — even though
      </text>
      <text x="200" y="175" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        99.8% of inserts NEVER split the leaf!
      </text>

      {/* Right: Optimistic */}
      <rect x="408" y="10" width="380" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="598" y="31" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        Optimistic Crabbing: Parallel Shared Descent
      </text>

      <rect x="484" y="44" width="228" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="598" y="63" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)" className="mono">
        ROOT [ S-LATCH: T1, T2, T3... ]
      </text>

      {/* Parallel arrows down to distinct leaves */}
      <line x1="546" y1="74" x2="472" y2="96" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="598" y1="74" x2="598" y2="96" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="650" y1="74" x2="724" y2="96" stroke="var(--ok)" strokeWidth="1.8" />

      <rect x="413" y="96" width="118" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="472" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)" className="mono">Leaf A [X: T1]</text>

      <rect x="539" y="96" width="118" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="598" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)" className="mono">Leaf B [X: T2]</text>

      <rect x="665" y="96" width="118" height="26" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="724" y="113" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)" className="mono">Leaf C: FULL→Retry</text>

      <rect x="414" y="132" width="368" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="598" y="150" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        Take S-latches down to leaf; grab X-latch ONLY on leaf!
      </text>
      <text x="598" y="167" textAnchor="middle" fontSize="8.7" fill="var(--ok)">
        99.8% commit in parallel · rare 0.2% full leaf retries pessimistically
      </text>
    </svg>
  );
}

function ArtNodesSvg() {
  return (
    <svg
      viewBox="0 0 800 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Adaptive Radix Tree four dynamic node types: Node4, Node16 with SIMD comparison, Node48 with 256-byte child index, and Node256 direct array"
    >
      {[
        {
          title: 'Node4',
          cap: '1–4 children',
          layout: 'keys[4] + ptrs[4]',
          lookup: 'Linear scan (4 B)',
          size: '~48 B',
          tone: 'accent' as const,
          x: 12,
        },
        {
          title: 'Node16',
          cap: '5–16 children',
          layout: 'keys[16] + ptrs[16]',
          lookup: '1× SIMD (16-B parallel)!',
          size: '~160 B',
          tone: 'ok' as const,
          x: 208,
        },
        {
          title: 'Node48',
          cap: '17–48 children',
          layout: 'idx[256] → ptrs[48]',
          lookup: 'O(1) 2-step lookup',
          size: '~656 B',
          tone: 'purple' as const,
          x: 404,
        },
        {
          title: 'Node256',
          cap: '49–256 children',
          layout: 'ptrs[256] direct',
          lookup: 'O(1) single array hit',
          size: '~2.1 KiB',
          tone: 'teal' as const,
          x: 600,
        },
      ].map((n, i) => (
        <g key={n.title}>
          <rect
            x={n.x}
            y="14"
            width="180"
            height="148"
            rx="8"
            fill="var(--bg-elevated)"
            stroke={`var(--${n.tone}-border)`}
            strokeWidth="1.6"
          />
          <rect
            x={n.x}
            y="14"
            width="180"
            height="32"
            rx="8"
            fill={`var(--${n.tone}-soft)`}
          />
          <text
            x={n.x + 90}
            y="34"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill={`var(--${n.tone})`}
            className="mono"
          >
            {n.title}
          </text>
          <text x={n.x + 90} y="64" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--text)">
            {n.cap}
          </text>
          <rect x={n.x + 14} y="74" width="152" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x={n.x + 90} y="90" textAnchor="middle" fontSize="9" fill="var(--text-secondary)" className="mono">
            {n.layout}
          </text>
          <text x={n.x + 90} y="118" textAnchor="middle" fontSize="9.4" fontWeight="600" fill={`var(--${n.tone})`}>
            {n.lookup}
          </text>
          <text x={n.x + 90} y="144" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)" className="mono">
            Footprint: {n.size}
          </text>
          {i < 3 && (
            <text x={n.x + 188} y="90" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-faint)">
              →
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function BwTreeAndLearnedSvg() {
  return (
    <svg
      viewBox="0 0 800 162"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Left panel showing Bw-Tree Mapping Table pointing to an atomic CAS delta record chain over a base page; Right panel showing Learned Index RMI linear model approximating a sorted key CDF within error bound epsilon"
    >
      {/* Left: Bw-Tree Delta Chain */}
      <rect x="12" y="8" width="380" height="146" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="202" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Bw-Tree: Mapping Table + CAS Delta Chain
      </text>

      {/* Mapping Table */}
      <rect x="22" y="42" width="90" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="67" y="57" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)" className="mono">Mapping Tbl</text>
      <text x="67" y="73" textAnchor="middle" fontSize="8.2" fill="var(--text)" className="mono">PID 7 → ptr</text>
      <text x="67" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)" className="mono">atomic CAS</text>

      {/* Arrow to Delta 2 */}
      <line x1="112" y1="71" x2="128" y2="71" stroke="var(--warn)" strokeWidth="1.8" />
      <polygon points="130,71 124,67 124,75" fill="var(--warn)" />

      {/* Delta 2 */}
      <rect x="132" y="48" width="76" height="46" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="170" y="66" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)" className="mono">Δ Ins(42)</text>
      <text x="170" y="82" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)" className="mono">newest</text>

      {/* Arrow to Delta 1 */}
      <line x1="208" y1="71" x2="222" y2="71" stroke="var(--warn)" strokeWidth="1.6" />
      <polygon points="224,71 218,67 218,75" fill="var(--warn)" />

      {/* Delta 1 */}
      <rect x="226" y="48" width="76" height="46" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="264" y="66" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)" className="mono">Δ Ins(19)</text>
      <text x="264" y="82" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)" className="mono">prev Δ</text>

      {/* Arrow to Base */}
      <line x1="302" y1="71" x2="314" y2="71" stroke="var(--border-strong)" strokeWidth="1.6" />
      <polygon points="316,71 310,67 310,75" fill="var(--border-strong)" />

      {/* Base Page */}
      <rect x="318" y="42" width="62" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="349" y="62" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)" className="mono">Base</text>
      <text x="349" y="77" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)" className="mono">[10,25]</text>
      <text x="349" y="90" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)" className="mono">[50]</text>

      <text x="202" y="122" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--danger)">
        Zero latches, but pointer-chasing Δ chains kills L1/L2 CPU cache!
      </text>
      <text x="202" y="139" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        OLC B+Tree &amp; ART beat Bw-Tree on modern CPUs (Wang et al., SIGMOD 2018)
      </text>

      {/* Right: Learned Index CDF + RMI */}
      <rect x="408" y="8" width="380" height="146" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="598" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Learned Index (RMI): CDF Staircase ≈ Linear ± ε
      </text>

      {/* Plot Axes */}
      <line x1="450" y1="112" x2="758" y2="112" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="450" y1="38" x2="450" y2="112" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="436" y="78" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)" transform="rotate(-90 436 78)">
        Array Pos
      </text>
      <text x="604" y="126" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Sorted Key Value →
      </text>

      {/* Error band +- epsilon */}
      <polygon
        points="460,111 746,52 746,36 460,95"
        fill="var(--purple-soft)"
        opacity="0.7"
      />

      {/* Empirical CDF Staircase */}
      <polyline
        points="460,108 492,108 492,98 532,98 532,89 568,89 568,78 616,78 616,66 664,66 664,56 710,56 710,44 746,44"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2"
      />

      {/* Piecewise Linear RMI prediction line */}
      <line x1="460" y1="103" x2="746" y2="44" stroke="var(--purple)" strokeWidth="2" strokeDasharray="5 3" />

      {/* Highlight predicted point +- eps */}
      <circle cx="604" cy="73" r="3.5" fill="var(--warn)" />
      <line x1="604" y1="62" x2="604" y2="84" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="646" y="96" fontSize="8.6" fontWeight="700" fill="var(--warn)" className="mono">
        local search [pos ± ε]
      </text>

      <text x="598" y="142" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        10–100× less RAM on static sorted arrays · fragile under random OLTP inserts
      </text>
    </svg>
  );
}

function SpecializedIndexesSvg() {
  return (
    <svg
      viewBox="0 0 800 164"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Three specialized PostgreSQL index families: GIN inverted index for JSONB and full-text, GiST spatial R-Tree bounding boxes, and BRIN block range summaries for append-only logs"
    >
      {/* Panel 1: GIN */}
      <rect x="12" y="8" width="248" height="148" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="136" y="27" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        GIN (Generalized Inverted Index)
      </text>
      <text x="136" y="41" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        JSONB · Arrays · Full-Text Search
      </text>
      <rect x="24" y="52" width="224" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="136" y="68" textAnchor="middle" fontSize="8.6" fill="var(--text)" className="mono">
        "postgres" → [t2, t9, t14, t88]
      </text>
      <rect x="24" y="82" width="224" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="136" y="98" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--accent)" className="mono">
        "tag:vip" → [t2, t14, t51]
      </text>
      <text x="136" y="126" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        1 row fans out to many tokens →
      </text>
      <text x="136" y="141" textAnchor="middle" fontSize="8.4" fontWeight="650" fill="var(--accent)">
        fast @&gt; / @@ reads, slower updates
      </text>

      {/* Panel 2: GiST */}
      <rect x="276" y="8" width="248" height="148" rx="9" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="400" y="27" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        GiST (Generalized Search Tree)
      </text>
      <text x="400" y="41" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        PostGIS 2D/3D · Ranges · k-NN
      </text>
      <rect x="294" y="50" width="212" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <rect x="306" y="58" width="96" height="44" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="354" y="75" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--teal)" className="mono">MBR A</text>
      <circle cx="332" cy="88" r="2.8" fill="var(--teal)" />
      <circle cx="372" cy="91" r="2.8" fill="var(--teal)" />
      <rect x="386" y="64" width="108" height="40" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="440" y="80" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)" className="mono">MBR B</text>
      <circle cx="426" cy="94" r="2.8" fill="var(--purple)" />
      <circle cx="468" cy="88" r="2.8" fill="var(--purple)" />
      <text x="400" y="128" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Overlapping bounding boxes prune
      </text>
      <text x="400" y="143" textAnchor="middle" fontSize="8.4" fontWeight="650" fill="var(--teal)">
        spatial &amp;&amp; overlap &amp; &lt;-&gt; nearest
      </text>

      {/* Panel 3: BRIN */}
      <rect x="540" y="8" width="248" height="148" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="664" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        BRIN (Block Range Index)
      </text>
      <text x="664" y="41" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Append-Only Logs · Time-Series
      </text>
      <rect x="554" y="52" width="220" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="664" y="68" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)" className="mono">
        Pages 0–127:   [Jan 01 .. Jan 03]
      </text>
      <rect x="554" y="82" width="220" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="664" y="98" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)" className="mono">
        Pages 128–255: [Jan 03 .. Jan 06]
      </text>
      <text x="664" y="126" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Stores only min/max per 128 pages →
      </text>
      <text x="664" y="141" textAnchor="middle" fontSize="8.4" fontWeight="650" fill="var(--ok)">
        ~1,000× smaller than B+Tree!
      </text>
    </svg>
  );
}

export const hashAndConcurrentIndexesTopic: Topic = {
  id: 'hash-and-concurrent-indexes',
  number: '4.2',
  title: 'Hash Indexes & Concurrent B+Tree Latches',
  summary:
    'Dynamic disk hash indexes (Extendible & Linear Hashing), hash-flooding security, locks vs. latches, pessimistic/optimistic latch crabbing, Lehman–Yao B-Link Trees + interactive lab, modern B+Tree compression, ART, Learned Indexes, and GIN/GiST/BRIN & PG 18.',
  status: 'ready',
  sections: [
    {
      id: 'hash-indexes-static-extendible-linear',
      number: '4.2.1',
      title: 'Hash Indexes: Static, Extendible & Linear Hashing',
      depth: 'mechanism',
      summary:
        'How hash indexes achieve O(1) equality lookups without trees, how Extendible Hashing doubles a directory without rehashing the file, how Linear Hashing eliminates the directory via a split pointer, and why hash indexes fail range queries.',
      prerequisites: ['Chapter 3: Disk pages & RIDs', 'Section 4.1: B+Tree equality vs. range scans'],
      terms: [
        'hash index',
        'hash bucket',
        'hash collision',
        'overflow chain',
        'Extendible Hashing',
        'global depth',
        'local depth',
        'directory doubling',
        'Linear Hashing',
        'split pointer',
        'Adaptive Hash Index',
      ],
      slides: [
        {
          id: 'static-hashing-and-overflow',
          title: 'Static Hashing & Why Disk Needs Dynamic Buckets',
          subtitle:
            'A hash index trades away key ordering in exchange for O(1) single-page equality lookups — until the table outgrows N buckets.',
          tag: 'Hash Foundations',
          fragments: 2,
          takeaway:
            'Static hashing hits the target page in 1 I/O when N is right-sized, but degrades into O(N) overflow page chains or stop-the-world full rehashes as data grows.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StaticHashOverflowSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Core Terms</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A <strong>hash index</strong> applies a deterministic <strong>hash function</strong>{' '}
                      <code>h(k)</code> to map a key directly to a disk <strong>bucket</strong> (1 fixed-size page
                      holding <code>(key, RID)</code> pairs, where <strong>RID</strong> = Row ID{' '}
                      <code>(page_id, slot_num)</code>) for <strong>O(1)</strong> (constant 1-page) equality lookup.
                      Two keys hitting the same bucket cause a <strong>hash collision</strong>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Static N Fails in Production</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If fixed bucket count <code>N</code> is too small, collisions form linked{' '}
                      <strong>overflow chains</strong> degrading reads to <strong>O(N)</strong> (linear page scans).
                      Resizing <code>N → 2N</code> invalidates <code>h(k) mod N</code> for <em>every key</em> —
                      forcing a stop-the-world full-table rehash!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['hash index', 'hash bucket', 'hash collision', 'overflow chain'],
          notes: (
            <>
              <p>
                Unlike a B+Tree that follows 3–4 pointer hops from root to leaf, a <strong>static hash index</strong>{' '}
                computes the exact target disk page in pure arithmetic:{' '}
                <MathFormula tex="\text{bucket\_id} = h(\text{key}) \bmod N" />. In the best case, reading a single
                bucket page yields the matching <code>(key, RID)</code> entry in <MathFormula tex="O(1)" /> disk I/O.
              </p>
              <p>
                The flaw is rigidity: database tables grow from 10,000 rows to 100,000,000 rows over their lifetime.
                Because changing the modulus <MathFormula tex="N" /> remaps nearly every key in the entire index,
                disk-based databases invented <strong>dynamic hashing schemes</strong> — specifically{' '}
                <strong>Extendible Hashing</strong> and <strong>Linear Hashing</strong> — that grow incrementally one
                bucket at a time without stop-the-world rehashing.
              </p>
              <Callout kind="pitfall" title="Security Lens: Hash-Flooding Algorithmic Complexity DoS">
                If a database or in-memory hash table uses a public, unseeded hash function{' '}
                <code>h(k) mod N</code>, an attacker can precompute thousands of distinct user-supplied keys (e.g.,
                API tokens, usernames, or JSON keys) that all collide into the exact same bucket — forcing every
                lookup down an <MathFormula tex="O(N)" /> overflow chain and spiking CPU to 100%! Modern engines
                prevent hash-flooding DoS by mixing a per-process or per-table random <strong>secret seed</strong>{' '}
                (e.g., SipHash or seeded Murmur/XXHash) so attackers cannot predict colliding buckets.
              </Callout>
            </>
          ),
        },
        {
          id: 'extendible-hashing-worked',
          title: 'Extendible Hashing: Global/Local Depth & Directory Doubling',
          subtitle:
            'Indirection through an in-memory directory of 2^d pointers lets an overflowing bucket split on the spot — without rehashing any other bucket.',
          tag: 'Worked Trace',
          takeaway:
            'Extendible Hashing uses the first d bits (global depth) to index a directory of 2^d pointers; only the 1 overflowing bucket splits (comparing local depth d_L vs. d), avoiding full-file rehashes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ExtendibleHashIntroSvg />
              <StateTrace
                title="Extendible Hashing Trace (Binary Prefix Bits · Bucket Capacity = 2)"
                columns={['Structure / Prefix', 'Current Mapping & Contents', 'Transition']}
                steps={[
                  {
                    label: '1. Initial State (d = 2)',
                    summary:
                      'Global depth d = 2 inspects top 2 bits (4 slots). Slots 10 & 11 share Bucket C (local depth d_L = 1 < d ⇒ 2^(2−1) = 2 pointers).',
                    status: 'normal',
                    state: {
                      'Global Depth (d)': 'd = 2 (Directory: 2² = 4 slots)',
                      'Prefix 00 / 01': '00 → B_A (d_L=2): [0001, 0010] FULL  |  01 → B_B (d_L=2): [0100]',
                      'Prefix 10 & 11': 'BOTH → B_C (d_L=1): [1001, 1100]  (FULL · shared bucket)',
                    },
                  },
                  {
                    label: '2. Insert 1110 (Split B_C, No Doubling)',
                    summary:
                      '1110 hits full B_C where d_L = 1 < d = 2! Allocate B_D, bump both to d_L = 2, split B_C’s 3 keys, and point 11 → B_D. Directory stays size 4!',
                    status: 'ok',
                    state: {
                      'Global Depth (d)': 'd = 2 (Directory unchanged: 4 slots)',
                      'Prefix 00 / 01': '00 → B_A (d_L=2): [0001, 0010] FULL  |  01 → B_B (d_L=2): [0100]',
                      'Prefix 10 & 11': '10 → B_C (d_L=2): [1001]  |  11 → B_D (d_L=2): [1100, 1110] (NEW)',
                    },
                  },
                  {
                    label: '3. Insert 0011 (Directory Doubles! d_L == d)',
                    summary:
                      '0011 hits full B_A where d_L = d = 2! Double directory (d: 2 → 3, 8 slots) and split ONLY B_A into B_A (000) + B_E (001). Other buckets gain 2 ptrs — 0 disk I/O!',
                    status: 'ok',
                    state: {
                      'Global Depth (d)': 'd = 3 (Directory DOUBLED: 2³ = 8 slots)',
                      'Prefix 000 / 001': '000 → B_A (d_L=3): [0001]  |  001 → B_E (d_L=3): [0010, 0011]',
                      'Prefixes 01x–11x': 'B_B (010,011), B_C (100,101), B_D (110,111) stay d_L=2 (0 rehash!)',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['Extendible Hashing', 'global depth', 'local depth', 'directory doubling'],
          notes: (
            <>
              <p>
                Introduced by Fagin et al. (ACM TODS 1979), <strong>Extendible Hashing</strong> places an array of{' '}
                <MathFormula tex="2^d" /> bucket pointers (the <strong>directory</strong>) in front of the actual
                disk buckets:
              </p>
              <ul>
                <li>
                  <strong>Global depth (<MathFormula tex="d" />):</strong> How many prefix (or suffix) hash bits the
                  directory inspects to pick a bucket pointer.
                </li>
                <li>
                  <strong>Local depth (<MathFormula tex="d_L" />):</strong> Stored inside each bucket; records how
                  many bits all keys inside that bucket agree on (<MathFormula tex="d_L \le d" />). Exactly{' '}
                  <MathFormula tex="2^{d - d_L}" /> directory entries point to that bucket.
                </li>
              </ul>
              <p>
                When a bucket overflows, we only split <em>that single bucket</em>. If{' '}
                <MathFormula tex="d_L < d" />, the directory already has enough granularity to point half of its
                slots to the new sibling bucket. Only when <MathFormula tex="d_L = d" /> do we double the in-memory
                directory array (<MathFormula tex="d \leftarrow d + 1" />) — a pure pointer copy that touches zero
                other disk buckets!
              </p>
              <Callout kind="pitfall" title="Skewed Keys Can Blow Up Directory Size">
                If a handful of colliding keys share a long identical hash prefix (or duplicate keys exceed one
                bucket page), repeated doubling can bloat the directory exponentially while leaving most buckets
                empty — which is why real implementations still permit overflow chains for identical keys.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Extendible Hashing — A Fast Access Method for Dynamic Files',
              authors: 'Ronald Fagin, Jürg Nievergelt, Nicholas Pippenger & H. Raymond Strong',
              venue: 'ACM Transactions on Database Systems (TODS)',
              year: 1979,
            },
          ],
        },
        {
          id: 'linear-hashing',
          title: 'Linear Hashing: Smooth Splitting Without a Directory',
          subtitle:
            'Instead of maintaining a directory that doubles in size, Linear Hashing splits buckets strictly in round-robin order using a single split pointer.',
          tag: 'Directory-Free Dynamic Hash',
          takeaway:
            'Linear Hashing eliminates the directory completely by splitting bucket s round-robin using paired hash functions h_L and h_(L+1), trading occasional short overflow pages for zero doubling spikes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <LinearHashingSvg />
              <StateTrace
                title="Worked Linear Hashing Trace (Initial N = 4 · Round L = 0: h₀ = mod 4, h₁ = mod 8)"
                columns={['State', 'Buckets & Overflow Chains', 'Transition']}
                steps={[
                  {
                    label: '1. Overflow on B2 (Split s = 0 → s = 1)',
                    summary:
                      'Bucket 2 overflows! Attach a temporary overflow page to B2, but split bucket s = 0 via h₁ (mod 8) into B0 & new B4, then advance s: 0 → 1.',
                    status: 'fault',
                    state: {
                      'Round / Ptr': 'L = 0, s = 1  (B0 split; B1..B3 unsplit)',
                      'Buckets 0–4': 'B0 (h₁:000) | B1 ←s | B2 + [ovf] | B3 | B4 (h₁:100)',
                      'Lookup Rule': 'b = h₀(k); if b < 1 use h₁(k) (routes to B0 or B4)',
                    },
                  },
                  {
                    label: '2. Sweeping s = 2 (B2 Splits & Cleans Overflow!)',
                    summary:
                      'Later overflows split B1 (s: 1→2), then reach B2 (s = 2)! Splitting B2 via h₁ into B2 + B6 empties and frees B2’s overflow page cleanly; s: 2 → 3.',
                    status: 'ok',
                    state: {
                      'Round / Ptr': 'L = 0, s = 3  (B0, B1, B2 split; only B3 unsplit)',
                      'Buckets 0–6': 'B0, B4 | B1, B5 | B2, B6 (overflow FREED!) | B3 ←s',
                      'Lookup Rule': 'b = h₀(k); if b < 3 use h₁(k) (now covers B0..B2 & B4..B6)',
                    },
                  },
                  {
                    label: '3. Split B3 → Round Wraps (s ← 0, L: 0 → 1!)',
                    summary:
                      'Splitting B3 into B3 + B7 makes s == N·2⁰ = 4! Table has doubled smoothly to 8 buckets with zero pause: reset s ← 0 and advance L ← 1 (h₁ = mod 8, h₂ = mod 16).',
                    status: 'ok',
                    state: {
                      'Round / Ptr': 'L = 1, s = 0  (8 buckets active · zero directory!)',
                      'Buckets 0–7': 'B0 ←s | B1 | B2 | B3 | B4 | B5 | B6 | B7  (all mod 8)',
                      'Lookup Rule': 'Now uses h₁ = mod 8 (and h₂ = mod 16 as next round splits)',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['Linear Hashing', 'split pointer', 'level L'],
          notes: (
            <>
              <p>
                Proposed by Witold Litwin (VLDB 1980), <strong>Linear Hashing</strong> eliminates Extendible
                Hashing’s directory altogether. At round (level) <MathFormula tex="L" />, we maintain two hash
                functions:
              </p>
              <MathFormula
                tex="h_L(k) = h(k) \bmod (N \cdot 2^L), \qquad h_{L+1}(k) = h(k) \bmod (N \cdot 2^{L+1})"
                display
              />
              <p>
                A single integer <strong>split pointer</strong> <MathFormula tex="s" /> tracks how many buckets in
                the current round have already been split. Buckets <MathFormula tex="0 \dots s-1" /> have been split
                into pairs with buckets <MathFormula tex="N \cdot 2^L \dots N \cdot 2^L + s - 1" />; buckets{' '}
                <MathFormula tex="s \dots N \cdot 2^L - 1" /> are still unsplit. Therefore a lookup simply evaluates{' '}
                <MathFormula tex="b = h_L(k)" />; if <MathFormula tex="b < s" />, it re-evaluates{' '}
                <MathFormula tex="h_{L+1}(k)" />. Once <MathFormula tex="s" /> reaches{' '}
                <MathFormula tex="N \cdot 2^L" />, the entire table has doubled smoothly, so we reset{' '}
                <MathFormula tex="s \leftarrow 0" /> and increment <MathFormula tex="L \leftarrow L + 1" />.
              </p>
              <Callout kind="production" title="Where Linear Hashing Lives in Production">
                PostgreSQL’s built-in <code>USING HASH</code> index is a disk-based variant of Litwin’s{' '}
                <strong>Linear Hashing</strong> (using power-of-two split groups and a tiny metapage bitmap),
                making it compact and completely free of giant directory allocations.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linear Hashing: A New Tool for File and Table Addressing',
              authors: 'Witold Litwin',
              venue: 'Proceedings of the 6th International Conference on Very Large Data Bases (VLDB)',
              year: 1980,
            },
          ],
        },
        {
          id: 'hash-vs-bplustree-tradeoffs',
          title: 'Hash Indexes vs. B+Trees: Equality vs. Ordering',
          subtitle:
            'Why B+Trees remain the default index in every relational database — and the exact niche where Hash indexes still win.',
          tag: 'Design Trade-Offs',
          fragments: 2,
          takeaway:
            'Hashing intentionally scrambles key order to spread collisions evenly — giving O(1) equality (=) lookups at the cost of making range scans, ORDER BY, and prefix LIKE completely impossible.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto' }}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: '0.81rem',
                    textAlign: 'left',
                  }}
                >
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.45rem 0.6rem' }}>Query Pattern</th>
                      <th style={{ padding: '0.45rem 0.6rem' }}>Hash Index</th>
                      <th style={{ padding: '0.45rem 0.6rem' }}>B+Tree Index</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        q: 'Equality (WHERE id = 42)',
                        h: 'O(1) — 1–2 page reads',
                        b: 'O(log_F N) — 3 reads (1 cold)',
                        hTone: 'var(--ok)',
                        bTone: 'var(--ok)',
                      },
                      {
                        q: 'Range (WHERE ts BETWEEN t1 AND t2)',
                        h: '✕ Useless (must full-scan table!)',
                        b: '✓ Fast seek + leaf → leaf scan',
                        hTone: 'var(--danger)',
                        bTone: 'var(--ok)',
                      },
                      {
                        q: 'Sorting (ORDER BY col) & MIN / MAX',
                        h: '✕ Useless (hash destroys order)',
                        b: '✓ Free (already sorted in leaves!)',
                        hTone: 'var(--danger)',
                        bTone: 'var(--ok)',
                      },
                      {
                        q: "Prefix / Leftmost Composite (LIKE 'ab%', (a,b))",
                        h: '✕ Useless (h("ab") ≠ h("abc"))',
                        b: '✓ Seeks leftmost prefix directly',
                        hTone: 'var(--danger)',
                        bTone: 'var(--ok)',
                      },
                    ].map((row) => (
                      <tr key={row.q} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.5rem 0.6rem', fontWeight: 600 }} className="mono">
                          {row.q}
                        </td>
                        <td style={{ padding: '0.5rem 0.6rem', color: row.hTone, fontWeight: 600 }}>{row.h}</td>
                        <td style={{ padding: '0.5rem 0.6rem', color: row.bTone, fontWeight: 600 }}>{row.b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">PostgreSQL USING HASH (PG 10+)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Stores only the <strong>4-byte hash code + 6-byte TID</strong> (Tuple ID, not the full key!).
                      Shines for equality lookups on huge strings (e.g., 500-byte URLs or SHA-256 digests) where a
                      B+Tree would suffer collapsed fanout. Protected by PostgreSQL’s <strong>WAL</strong>{' '}
                      (Write-Ahead Log, crash-recovery log) since PG 10.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">InnoDB Adaptive Hash Index (AHI)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      MySQL InnoDB automatically monitors hot B+Tree leaf pages and builds an{' '}
                      <strong>Adaptive Hash Index (AHI)</strong> — an in-memory hash table mapping hot key prefixes
                      directly to the buffer pool frame, giving B+Trees <MathFormula tex="O(1)" /> in-RAM equality
                      speed!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['PostgreSQL USING HASH', 'Adaptive Hash Index'],
          notes: (
            <>
              <p>
                A good cryptographic or non-cryptographic hash function (like MurmurHash3 or Jenkins hash) exhibits
                the <em>avalanche effect</em>: changing a single character of <code>"order_1001"</code> to{' '}
                <code>"order_1002"</code> sends the two keys to completely unrelated buckets. That destroys all
                locality for range scans, inequalities, <code>ORDER BY</code>, and composite prefix lookups.
              </p>
              <p>
                Because a B+Tree’s top 2 levels stay cached in the buffer pool anyway, a B+Tree point lookup costs
                just <strong>1 cold disk read</strong> — practically matching a hash index on disk I/O while also
                handling ranges, sorting, and prefixes! That is why B+Trees are the universal default index.
              </p>
              <Callout kind="production" title="When Engineers Disable InnoDB AHI">
                InnoDB’s Adaptive Hash Index speeds up read-heavy point lookups, but on heavily concurrent write
                workloads or large table drops, contending on the AHI partition latches can actually <em>hurt</em>{' '}
                tail latency — many high-throughput MySQL deployments benchmark{' '}
                <code>innodb_adaptive_hash_index = OFF</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-hash-indexes',
          title: 'Retrieval Check: Hash Index Limits & Dynamic Splitting',
          subtitle: 'Diagnose why hash indexes fail ordered queries and how dynamic hashing scales without full rehashes.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An analytics service creates a PostgreSQL USING HASH index (Linear Hashing) on events(created_at) and runs: SELECT * FROM events WHERE created_at BETWEEN '2026-01-01' AND '2026-01-07' ORDER BY created_at."
              prompt="Why does the query planner ignore the hash index (falling back to a sequential scan), and how does Linear Hashing avoid full-table rehashes when the index grows?"
              options={[
                {
                  id: 'a',
                  label: 'Hashing scrambles adjacent timestamps across unrelated buckets (destroying range/sort order); Linear Hashing grows smoothly by splitting bucket s round-robin via h_L / h_(L+1)',
                  detail: 'Hash functions exhibit the avalanche effect, so BETWEEN and ORDER BY cannot seek; Linear Hashing avoids a directory and full rehashes.',
                },
                {
                  id: 'b',
                  label: 'Hash indexes can serve BETWEEN ranges by walking bucket 0 → N sequentially, but cannot serve ORDER BY',
                  detail: 'Adjacent timestamps hash to adjacent buckets.',
                },
                {
                  id: 'c',
                  label: 'Linear Hashing doubles a 2^d directory on every split, which temporarily locks out range queries',
                  detail: 'Confuses Linear Hashing with Extendible Hashing.',
                },
                {
                  id: 'd',
                  label: 'Hash indexes only support INTEGER columns, never TIMESTAMP columns',
                  detail: 'Hash functions work on any byte sequence.',
                },
              ]}
              correctId="a"
              explanation="A hash function intentionally scatters adjacent keys (avalanche effect) across random buckets to avoid collisions — making range predicates (BETWEEN, >, <), ORDER BY, and prefix LIKE completely unusable on a hash index. When a Linear Hash index grows, it avoids stop-the-world rehashes by splitting bucket s in round-robin order using paired hash functions h_L and h_(L+1) (wrapping s ← 0, L ← L + 1 once a round finishes)."
            />
          ),
          notes: (
            <>
              <p>
                The core invariant is that hash functions are built around the <strong>avalanche effect</strong>:
                changing a single bit of input scrambles the output uniformly so keys spread evenly across buckets. That
                same scrambling destroys key order, making range scans (<code>BETWEEN</code>, <code>&gt;</code>,{' '}
                <code>&lt;</code>), <code>ORDER BY</code>, and prefix <code>LIKE</code> impossible. Meanwhile, Linear
                Hashing grows dynamically without a directory or stop-the-world rehash by splitting bucket{' '}
                <MathFormula tex="s" /> round-robin using paired hash functions <MathFormula tex="h_L" /> and{' '}
                <MathFormula tex="h_{L+1}" />.
              </p>
              <p>
                Why the distractors fail: <strong>(b)</strong> is false because adjacent timestamps scatter randomly
                across buckets rather than landing in sequential buckets; <strong>(c)</strong> confuses Linear Hashing
                with Extendible Hashing’s <MathFormula tex="2^d" /> pointer directory; and <strong>(d)</strong> is
                false because hash functions operate on arbitrary byte arrays (strings, timestamps, UUIDs). Always use
                a <strong>B+Tree</strong> (or <strong>BRIN</strong> for append-only logs — Section 4.2.3) for range
                or sorted queries, reserving <code>USING HASH</code> for pure equality (<code>=</code>) on wide keys.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'concurrent-btree-latches-blink',
      number: '4.2.2',
      title: 'Concurrent B+Trees: Latches, Crabbing & Lehman–Yao B-Link Trees',
      depth: 'internals',
      summary:
        'Why locks and latches are fundamentally different, how Pessimistic Latch Crabbing serializes on the root, how Optimistic Crabbing unlocks 99.8% parallel writes, and how Lehman–Yao B-Link Trees eliminate parent latch holding completely in PostgreSQL.',
      prerequisites: [
        'Chapter 3: Buffer pool frames & concurrent threads',
        'Section 4.1: B+Tree search, leaf splits, and root splits',
      ],
      terms: [
        'lock',
        'latch',
        'latch crabbing',
        'safe node',
        'pessimistic latch crabbing',
        'optimistic latch crabbing',
        'Lehman–Yao B-Link Tree',
        'High Key',
        'right-sibling pointer',
        'PostgreSQL nbtree',
      ],
      slides: [
        {
          id: 'locks-vs-latches',
          title: 'Locks vs. Latches: The Most Confused Distinction in Databases',
          subtitle:
            'Before synchronizing concurrent threads inside a B+Tree, separate logical transaction locks from nanosecond physical page latches.',
          tag: 'Concurrency Primitives',
          fragments: 2,
          takeaway:
            'Locks protect logical rows for an entire transaction (with deadlock detection & rollback); latches protect in-memory page bytes for nanoseconds (preventing deadlocks by strict ordering).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto' }}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: '0.81rem',
                    textAlign: 'left',
                  }}
                >
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.45rem 0.6rem' }}>Dimension</th>
                      <th style={{ padding: '0.45rem 0.6rem', color: 'var(--purple)' }}>Lock (Logical)</th>
                      <th style={{ padding: '0.45rem 0.6rem', color: 'var(--accent)' }}>Latch (Physical)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Protects', 'Logical DB content (rows, tables, key ranges)', 'In-memory data structures (buffer frames, B+Tree pages)'],
                      ['Held by', 'A SQL transaction (across multiple statements)', 'A single OS thread / worker during 1 page operation'],
                      ['Duration', 'Milliseconds to seconds (until COMMIT / ROLLBACK)', 'Nanoseconds to microseconds (1 memory read/write)'],
                      ['Modes & Primitives', 'Shared, Exclusive, Intent / Gap (transaction locks, Ch. 6)', 'Mutex (1 thread), rwlock (many S readers OR 1 X writer), spinlock (busy-wait via atomic CAS)'],
                      ['Deadlocks', 'Detected (wait-for graph) & broken by aborting a tx', 'NEVER detected — must be prevented by strict ordering!'],
                      ['Rollback', 'Undone if transaction aborts', 'Never rolled back (physical structure stays valid)'],
                    ].map(([dim, lockVal, latchVal]) => (
                      <tr key={dim} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.45rem 0.6rem', fontWeight: 700 }}>{dim}</td>
                        <td style={{ padding: '0.45rem 0.6rem', color: 'var(--text-secondary)' }}>{lockVal}</td>
                        <td style={{ padding: '0.45rem 0.6rem', color: 'var(--text-secondary)' }}>{latchVal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Self-Contained Latch Hardware &amp; Pin Rules</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      A buffer pool <strong>pin</strong> keeps a page in RAM, but does NOT stop Thread A from shifting
                      keys while Thread B binary-searches! A <strong>latch</strong> uses a <strong>mutex</strong> (one
                      thread at a time) or <strong>rwlock</strong> built from CPU <strong>CAS (Compare-And-Swap)</strong>{' '}
                      — an indivisible instruction that updates a memory word only if it still holds the expected value.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Latch Deadlock Prevention Invariant</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Because latches last nanoseconds and have zero deadlock detector, every B+Tree thread obeys a
                      strict global acquisition order: <strong>top-down (Parent → Child)</strong> and{' '}
                      <strong>left-to-right (Sibling → Right Sibling)</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['lock', 'latch', 'page latch', 'latch ordering', 'CAS (Compare-And-Swap)'],
          notes: (
            <>
              <p>
                Everything you need to understand concurrency inside a B+Tree is self-contained here without crossing
                into OS textbooks: in database internals (following Jim Gray and Goetz Graefe), we reserve{' '}
                <strong>Lock</strong> strictly for <em>logical transaction-level isolation</em> (protecting rows and
                key ranges across an entire SQL transaction for milliseconds to seconds, covered in Chapter 6) and use{' '}
                <strong>Latch</strong> (e.g., PostgreSQL’s <code>LWLock</code> — Lightweight Lock) for <em>physical
                in-memory byte protection</em> of a buffer pool page for nanoseconds to microseconds.
              </p>
              <p>
                Under the hood, a latch is implemented using an OS/CPU primitive: either a <strong>mutex</strong>{' '}
                (mutual-exclusion gate allowing only one worker thread inside a critical section, putting waiters to
                sleep if contended), a <strong>reader-writer latch (<code>rwlock</code>)</strong> allowing many{' '}
                <code>S</code> (shared) readers concurrently <em>or</em> one <code>X</code> (exclusive) writer, or a{' '}
                <strong>spinlock</strong> (a tight CPU busy-wait loop for ~10–50 ns critical sections). All three
                rely on <strong>CAS (Compare-And-Swap)</strong> — a single indivisible CPU hardware instruction{' '}
                <code>CAS(addr, expected, new)</code> that writes <code>new</code> only if <code>*addr == expected</code>,
                preventing two CPU cores from racing on the latch state flag.
              </p>
              <p>
                Imagine Thread 1 splits leaf page <code>L2</code> — copying half its slots to <code>L4</code> and
                compacting <code>L2</code>’s byte array — at the exact microsecond Thread 2 binary-searches{' '}
                <code>L2</code>’s slot offsets! Without an <code>S</code>-latch on Thread 2 and an{' '}
                <code>X</code>-latch on Thread 1, Thread 2 would read corrupted half-shifted bytes and crash or
                silently return wrong answers.
              </p>
              <Callout kind="invariant" title="No Deadlock Detector for Latches">
                Checking a wait-for graph on every 50-nanosecond page access would destroy throughput. Instead,
                database storage engines mathematically prove latch deadlock freedom by enforcing a single partial
                order (always latch parent before child, and left sibling before right sibling — never child-to-parent
                without releasing first!).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Modern B-Tree Techniques',
              authors: 'Goetz Graefe',
              venue: 'Foundations and Trends in Databases',
              year: 2011,
            },
          ],
        },
        {
          id: 'pessimistic-latch-crabbing',
          title: 'Pessimistic Latch Crabbing & the Root Bottleneck',
          subtitle:
            'Hold parent latches until you prove the child cannot split upward — safe and deadlock-free, but catastrophic on multi-core CPUs.',
          tag: 'Classic Protocol',
          fragments: 3,
          takeaway:
            'Pessimistic Latch Crabbing releases ancestor X-latches as soon as a child is “safe” (not full on insert, >half full on delete) — yet forces EVERY writer to serialize on an exclusive Root latch!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PessimisticCrabbingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. “Safe” Node Rule</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Mutating it cannot cascade upward: <strong>INSERT</strong> = not full (<code>keys &lt; M-1</code>);{' '}
                      <strong>DELETE</strong> = strictly &gt; half full.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Hand-over-Hand Crabbing</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Like a crab (plant new claw before lifting old), never release Parent until Child is latched.
                      Once Child is <strong>safe</strong>, release all ancestor <code>X</code> latches!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Fatal Root Bottleneck
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Every writer starts with an <strong>Exclusive (<code>X</code>) Root latch</strong> — queuing
                      64 CPU cores single-file even though 99.8% of inserts never split!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['latch crabbing', 'safe node', 'pessimistic latch crabbing', 'root latch bottleneck'],
          notes: (
            <>
              <p>
                <strong>Latch Crabbing</strong> (also called <strong>Latch Coupling</strong>) was the first
                provably safe concurrency protocol for B+Trees (Bayer &amp; Schkolnick, 1977). Notice the asymmetry
                between readers and writers:
              </p>
              <ul>
                <li>
                  <strong>Readers</strong> only take <code>S</code> (shared) latches, so hundreds of readers can
                  traverse the Root simultaneously without blocking each other.
                </li>
                <li>
                  <strong>Pessimistic Writers</strong> assume the worst case — “what if the leaf splits, and Level
                  2 splits, and the Root splits?” — so they grab an <code>X</code> (exclusive) latch on the Root
                  before even inspecting Level 2! That blocks <em>every other writer and every reader</em> trying to
                  enter the B+Tree!
                </li>
              </ul>
              <Callout kind="pitfall" title="Amdahl’s Law at the Root">
                Even if a writer holds the Root <code>X</code>-latch for only 300 nanoseconds before verifying that
                Level 2 is safe and releasing the Root, <strong>Amdahl’s Law</strong> (where even a tiny serial
                section caps parallel speedup) plus <strong>MESI/MOESI cache coherence</strong> (CPU protocols that
                invalidate and bounce that single shared cache line across all 64 cores) caps total tree throughput
                at a few hundred thousand ops/sec!
              </Callout>
            </>
          ),
        },
        {
          id: 'optimistic-latch-crabbing',
          title: 'Optimistic Latch Crabbing: Fast Path for the 99.8% Case',
          subtitle:
            'Bet that the target leaf will not split — traverse with Shared latches like a reader, and retry pessimistically only on the rare 0.2% split.',
          tag: 'Scalable Crabbing',
          fragments: 2,
          takeaway:
            'Because fanout F ≈ 500 means <0.4% of inserts split a leaf, descending with S-latches and taking X ONLY on the leaf eliminates Root contention on 99.8% of writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PessimisticVsOptimisticCrabbingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Fast Path &amp; OLC (99.8% of Writes)</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      1. Descend with <strong>Shared (<code>S</code>)</strong> crabbing (or{' '}
                      <strong>Optimistic Lock Coupling, OLC</strong>: check a 64-bit page version counter before &amp;
                      after reading with 0 atomic writes!).<br />
                      2. Take <strong>Exclusive (<code>X</code>)</strong> latch <em>only</em> on the target leaf; if
                      not full → insert and release!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Slow Path (Rare ~0.2% Split)</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If the leaf <em>is</em> full (not safe!), simply release the leaf <code>X</code> latch and{' '}
                      <strong>restart from the Root using Pessimistic Latch Crabbing</strong>. Paying 1 extra
                      traversal once every ~350 inserts is practically free!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['optimistic latch crabbing', 'Optimistic Lock Coupling (OLC)'],
          notes: (
            <>
              <p>
                <strong>Optimistic Latch Crabbing</strong> exploits the fanout math from Section 4.1.1: if each
                leaf holds ~350 keys on average, roughly 349 out of 350 inserts land in a leaf that has free space
                and require <em>zero</em> structural changes to any ancestor page!
              </p>
              <p>
                Descending with <code>S</code>-latches completely removes the Root serialization bottleneck during
                normal operation. Even better, modern main-memory engines (like Umbra and LeanStore) push this
                further with <strong>Optimistic Lock Coupling (OLC)</strong> (Leis et al.): instead of even writing
                a shared reader counter to the Root cache line (which still causes cache-line ping-pong across CPU
                sockets!), readers read a 64-bit <strong>version counter</strong> before and after inspecting a
                node, verifying the version didn’t change (no atomic writes on read paths at all!).
              </p>
            </>
          ),
          references: [
            {
              label: 'Modern B-Tree Techniques',
              authors: 'Goetz Graefe',
              venue: 'Foundations and Trends in Databases',
              year: 2011,
            },
          ],
        },
        {
          id: 'lehman-yao-blink-trees',
          title: 'Lehman–Yao B-Link Trees (1981): PostgreSQL nbtree in Action',
          subtitle:
            'Add a High Key and Right-Sibling Pointer to every page so readers NEVER hold parent latches — even right across a concurrent page split!',
          tag: 'Production Algorithm',
          takeaway:
            'By storing a High Key (HK) and right-sibling pointer (→) on every page and splitting left-to-right in two atomic steps, readers hold at most 1 latch at a time and chase → if target ≥ HK.',
          visual: (
            <SequenceDiagram
              title="Lehman–Yao B-Link Concurrent Split + Reader Right-Chase (Search Key = 30)"
              actors={[
                { id: 'writer', label: 'Writer T1', sublabel: 'Insert 28' },
                { id: 'reader', label: 'Reader T2', sublabel: 'Search 30' },
                { id: 'l2', label: 'Leaf L2', sublabel: 'Old [20,25,30]' },
                { id: 'l4', label: 'New Leaf L4', sublabel: 'Right Sibling' },
              ]}
              steps={[
                {
                  from: 'reader',
                  to: 'reader',
                  label: 'Read Root [20|40] → ptr = L2 (releases Root immediately!)',
                  detail:
                    'Reader T2 inspects Root P1, sees 20 ≤ 30 < 40, records child pointer L2, and IMMEDIATELY releases Root’s latch (zero latch coupling!).',
                  cost: '0 held latches',
                },
                {
                  from: 'writer',
                  to: 'l2',
                  label: 'X-Latch L2 → Half-Split into L2 + L4',
                  detail:
                    'Before T2 arrives at L2, Writer T1 latches L2 exclusively, allocates L4, moves [28, 30] into L4 (HK=40), sets L2.right = L4 and L2.HK = 28, then releases L2! Note: Root does NOT have 28 → L4 yet!',
                  cost: 'Step 1/2 atomic',
                },
                {
                  from: 'reader',
                  to: 'l2',
                  label: 'S-Latch L2 → Check: 30 ≥ L2.HK (28)!',
                  detail:
                    'Reader T2 arrives at L2 using its stale pointer from Root. It checks target (30) against L2’s High Key (28). Because 30 ≥ 28, T2 knows L2 just split and key 30 moved right!',
                  cost: 'Split detected!',
                  kind: 'fault',
                },
                {
                  from: 'l2',
                  to: 'l4',
                  label: 'Release L2 → Chase L2.right → S-Latch L4',
                  detail:
                    'T2 releases L2’s latch and follows L2.right directly to L4 (still holding at most 1 latch at a time — zero root retry!).',
                  cost: '+1 right hop',
                },
                {
                  from: 'l4',
                  to: 'reader',
                  label: 'Check 30 < L4.HK (40) → FOUND 30!',
                  detail:
                    'T2 finds 30 inside L4 and returns the RID! Meanwhile, T1 asynchronously finishes Step 2 by inserting (28 → L4) into the parent Root.',
                  cost: 'Success!',
                  kind: 'return',
                },
              ]}
            />
          ),
          terms: ['Lehman–Yao B-Link Tree', 'High Key', 'right-sibling pointer', 'PostgreSQL nbtree'],
          notes: (
            <>
              <p>
                Published by Philip Lehman and S. Bing Yao in ACM TODS (1981), the <strong>B-Link Tree</strong> is
                the exact concurrency algorithm implemented in <strong>PostgreSQL’s <code>nbtree</code></strong>{' '}
                (<code>src/backend/access/nbtree/</code>). It adds just two tiny fields to every internal and leaf
                page:
              </p>
              <ol>
                <li>
                  <strong>High Key (<code>HK</code>):</strong> An upper bound on all keys residing in this page (or
                  its subtree). Every key in page <MathFormula tex="P" /> is strictly less than{' '}
                  <MathFormula tex="P.\text{HK}" /> (or <MathFormula tex="\le" /> depending on duplicate handling).
                </li>
                <li>
                  <strong>Right-Sibling Pointer (<code>right</code>):</strong> A horizontal <code>page_id</code>{' '}
                  link to the next page at the <em>same level</em> (both internal and leaf levels!).
                </li>
              </ol>
              <p>
                <strong>Why Splits Become Completely Decoupled:</strong> A split executes in two separate atomic
                actions:
              </p>
              <ul>
                <li>
                  <strong>Half-split (Child level):</strong> Allocate right sibling <code>L4</code>, move upper
                  keys + old <code>HK</code> to <code>L4</code>, set <code>L2.right = L4</code> and{' '}
                  <code>L2.HK = separator</code>, then immediately release <code>L2</code>! At this instant, the
                  tree is already 100% searchable even though the parent does not yet point to <code>L4</code>!
                </li>
                <li>
                  <strong>Parent insertion (Upward):</strong> Insert <code>(separator, L4)</code> into the parent
                  page later (even if the parent itself split concurrently — T1 simply follows parent’s right-link!).
                </li>
              </ul>
              <Callout kind="production" title="PostgreSQL nbtree Enhancement">
                Real PostgreSQL <code>nbtree</code> extends Lehman–Yao with a <em>left</em> sibling pointer as well
                (for fast backward <code>ORDER BY ... DESC</code> scans) while taking extra care during backward
                scans to avoid deadlocking against forward left-to-right splits (using conditional{' '}
                <code>try-latch</code> + retry if a left sibling is busy).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Efficient Locking for Concurrent Operations on B-Trees',
              authors: 'Philip L. Lehman & S. Bing Yao',
              venue: 'ACM Transactions on Database Systems (TODS)',
              year: 1981,
              note: 'Landmark paper introducing High Keys and right-link chasing — the foundation of PostgreSQL nbtree.',
            },
          ],
        },
        {
          id: 'interactive-blink-lab',
          title: 'Interactive Lab: Lehman–Yao B-Link Half-Split & Right-Chase',
          subtitle:
            'Trigger an authentic uncommitted half-split (P3 → P3 + P5 without updating Root P1) and trace how High Keys let readers chase right safely.',
          tag: 'Interactive Lab',
          takeaway:
            'Even when Root P1 lacks the downlink to new leaf P5, P3’s High Key (HK=28) and right-sibling pointer (P3 → P5) guarantee every reader finds key 30 holding at most 1 latch at a time.',
          visual: <BPlusTreeLab initialMode="blink" enableBLink />,
          terms: ['half-split', 'High Key', 'right-sibling pointer', 'BTP_INCOMPLETE_SPLIT'],
          notes: (
            <>
              <p>
                Now that you know how latches and Lehman–Yao B-Link trees work, test the exact two-step split
                protocol interactively:
              </p>
              <ol>
                <li>
                  Click <strong>Half-Split + Right-Chase</strong>: leaf <code>P3 [20, 25, 30]</code> executes
                  Step 1 — splitting into <code>P3 [20, 25] (HK:28)</code> and <code>P5 [28, 30] (HK:40)</code>{' '}
                  <strong>without</strong> updating Root <code>P1 [20 | 40]</code>! Notice that <code>P5</code>{' '}
                  has <em>no parent edge</em> yet.
                </li>
                <li>
                  Watch the search for <code>30</code> (or type <code>28</code> and click <strong>Search</strong>):
                  Root <code>P1 [20 | 40]</code> legitimately routes to <code>P3</code> (since{' '}
                  <code>20 ≤ 30 &lt; 40</code>). Seeing <code>30 ≥ HK(28)</code> on <code>P3</code>, the reader
                  releases <code>P3</code> and chases <code>P3 → P5</code> to find <code>30</code>!
                </li>
                <li>
                  Click <strong>Step 2: Link P1 → P5</strong> to finish inserting separator <code>28</code> into
                  Root <code>P1</code> asynchronously.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-blink-concurrency',
          title: 'Retrieval Check: Multi-Core B+Tree Scaling & B-Link Safety',
          subtitle: 'Verify the exact invariant that makes Lehman–Yao B-Link Trees latch-coupling-free (at most 1 latch at a time, deadlock-free) for readers.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="On a 64-core server running PostgreSQL nbtree (Lehman–Yao B-Link), Writer T1 splits Leaf L2 ([20,25,30]) into L2 ([20,25], HK=28, right→L4) and L4 ([28,30], HK=40), but crashes or stalls BEFORE inserting (28 → L4) into the parent page."
              prompt="Reader T2 now searches for key 30 starting from the Root (which still points only to L2). What happens?"
              options={[
                {
                  id: 'a',
                  label: 'T2 lands on L2, sees 30 ≥ L2.HK (28), releases L2, follows L2.right → L4, and finds 30 cleanly',
                  detail: 'The High Key + right-sibling pointer guarantees reachability before the parent is updated.',
                },
                {
                  id: 'b',
                  label: 'T2 silently returns “Not Found” because 30 is no longer in L2 and the Root lacks a pointer to L4',
                  detail: 'Readers require parent pointers to be updated atomically with the leaf split.',
                },
                {
                  id: 'c',
                  label: 'T2 deadlocks with T1 because T2 still holds a Shared latch on the Root page',
                  detail: 'B-Link trees require latch crabbing from Root to Leaf.',
                },
                {
                  id: 'd',
                  label: 'T2 must scan every leaf from the leftmost leaf of the tree to recover',
                  detail: 'Missing parent separators trigger a full index scan.',
                },
              ]}
              correctId="a"
              explanation="This is the exact brilliance of Lehman–Yao (1981): updating L2’s High Key (HK=28) and right-sibling pointer (L2.right → L4) atomically during the half-split makes L4 immediately reachable via horizontal right-chasing! T2 holds zero parent latches, detects 30 ≥ HK(28) on L2, hops right to L4, and finds 30 without error or deadlock."
            />
          ),
          notes: (
            <>
              <p>
                The core Lehman–Yao B-Link invariant is that a split executes left-to-right in two decoupled steps:
                first, the half-split atomically creates <code>L4</code>, sets <code>L2.HK = 28</code> (High Key upper
                bound), and links <code>L2.right → L4</code> <em>before</em> touching the parent. Because{' '}
                <code>L4</code> is already reachable horizontally via <code>L2</code>, any reader holding zero parent
                latches detects <MathFormula tex="30 \ge L_2.\text{HK}\;(28)" />, releases <code>L2</code>, and chases{' '}
                <code>L2.right → L4</code> cleanly.
              </p>
              <p>
                Why the distractors fail: <strong>(b)</strong> is false because the High Key explicitly warns readers
                when keys moved right, preventing false misses; <strong>(c)</strong> is false because B-Link readers
                never hold parent latches (zero latch coupling, so zero deadlocks); and <strong>(d)</strong> is false
                because chasing right from <code>L2</code> reaches <code>L4</code> in one hop. In PostgreSQL, an
                uncommitted half-split is flagged <code>BTP_INCOMPLETE_SPLIT</code> so crash recovery or the next
                writer visiting that page finishes inserting the missing parent downlink!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-compression-art-learned',
      number: '4.2.3',
      title: 'Modern B+Tree Engineering, Adaptive Radix Trees & Learned Indexes',
      depth: 'sota',
      summary:
        'How modern B+Trees fight memory/fanout limits (suffix truncation, prefix compression, PG 13+ deduplication), Adaptive Radix Trees (ART), Bw-Trees & Learned Indexes, plus PostgreSQL GIN, GiST, BRIN & PG 18 upgrades.',
      prerequisites: [
        'Section 4.1: B+Tree fanout & leaf structure',
        'Section 4.2.2: Latches & concurrent index access',
      ],
      terms: [
        'suffix truncation',
        'prefix compression',
        'deduplication (posting list)',
        'Adaptive Radix Tree (ART)',
        'SIMD key comparison',
        'Bw-Tree',
        'delta record',
        'Learned Index',
        'Recursive Model Index (RMI)',
        'GIN',
        'GiST',
        'BRIN',
        'PostgreSQL 18 Skip Scan',
        'uuidv7()',
      ],
      slides: [
        {
          id: 'modern-btree-compression',
          title: 'Inside Modern B+Trees: Suffix Truncation, Prefix Compression & Deduplication',
          subtitle:
            'Production B+Trees are far denser than textbook diagrams — three page-level tricks multiply effective fanout and cut index RAM by 2–4×.',
          tag: 'Production B+Trees',
          fragments: 3,
          takeaway:
            'Suffix truncation boosts internal fanout, prefix compression shrinks per-page string keys, and PostgreSQL 13+ deduplication collapses duplicate keys into compact TID posting lists.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Suffix Truncation
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.75rem',
                      background: 'var(--bg-subtle)',
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                      marginBottom: '0.5rem',
                      lineHeight: 1.5,
                    }}
                  >
                    <div>Left max:  "api/v2/users/109"</div>
                    <div>Right min: "api/v2/users/201"</div>
                    <div style={{ color: 'var(--ok)', fontWeight: 700, marginTop: 3 }}>
                      Internal Sep: "api/v2/users/2"
                    </div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Internal routing nodes only need the <em>shortest prefix</em> that separates left from right!
                    Drops trailing bytes &amp; non-needed composite columns (PostgreSQL 12+, Graefe 2011) ⇒ huge
                    fanout boost.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Prefix Compression
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.75rem',
                      background: 'var(--bg-subtle)',
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                      marginBottom: '0.5rem',
                      lineHeight: 1.5,
                    }}
                  >
                    <div style={{ color: 'var(--teal)', fontWeight: 700 }}>
                      Page Prefix: "https://cdn.app/"
                    </div>
                    <div>slot 0: "img/01.png"</div>
                    <div>slot 1: "img/02.png"</div>
                    <div>slot 2: "img/03.png"</div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Because keys on a sorted leaf page share a common prefix (bounded by the page’s Low Key and High
                    Key), store the prefix <strong>once</strong> in the page header and store only suffixes per
                    slot!
                  </div>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Deduplication (PG 13+)
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.75rem',
                      background: 'var(--bg-subtle)',
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                      marginBottom: '0.5rem',
                      lineHeight: 1.5,
                    }}
                  >
                    <div style={{ color: 'var(--danger)' }}>Old: ("active",t1), ("active",t2)…</div>
                    <div style={{ color: 'var(--purple)', fontWeight: 700, marginTop: 3 }}>
                      Posting List:
                    </div>
                    <div>"active" → [t1, t2, t3, …, t99]</div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    For low-cardinality indexes, PostgreSQL 13+ stores the key <strong>once</strong> followed by a
                    compact sorted array of 6-byte TIDs (a <strong>posting list</strong>) — shrinking indexes by
                    2–3×!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['suffix truncation', 'prefix compression', 'deduplication', 'posting list'],
          notes: (
            <>
              <p>
                Goetz Graefe’s 2011 survey (<em>Modern B-Tree Techniques</em>) cataloged how real storage engines
                pack far more keys per page than naive B+Tree implementations:
              </p>
              <ul>
                <li>
                  <strong>Suffix Truncation:</strong> When leaf <code>L2</code> splits, instead of copying the full
                  separator key (and any <code>INCLUDE</code> columns or tie-breaker TIDs) into the parent, the
                  split algorithm chooses the shortest possible prefix that still routes keys correctly. In
                  PostgreSQL 12+, suffix truncation also picks split points near the middle of a leaf that yield the
                  shortest possible separator!
                </li>
                <li>
                  <strong>Deduplication (PostgreSQL 13+):</strong> Before PostgreSQL 13, indexing a low-cardinality
                  column like <code>status</code> or <code>country</code> repeated both the key value and the
                  16-byte index tuple header for every matching row! Deduplication merges duplicate keys on a leaf
                  page into a single <strong>posting list tuple</strong> (one key + tight array of 6-byte{' '}
                  <code>TID</code>s), dramatically reducing index disk size, WAL volume, and buffer pool pressure.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Modern B-Tree Techniques',
              authors: 'Goetz Graefe',
              venue: 'Foundations and Trends in Databases',
              year: 2011,
            },
          ],
        },
        {
          id: 'adaptive-radix-tree-art',
          title: 'Adaptive Radix Tree (ART): Cache-Friendly In-Memory Indexing',
          subtitle:
            'When the working set fits in RAM, CPU cache misses and branch mispredictions inside B+Tree binary search become the bottleneck — ART solves both.',
          tag: 'In-Memory SOTA',
          fragments: 2,
          takeaway:
            'ART (Leis et al., ICDE 2013) branches on key bytes using 4 dynamically sized nodes (Node4, Node16 SIMD, Node48, Node256) so lookup depth depends on key length k, never on row count N.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ArtNodesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Classic Tries Failed (and How ART Fixes Them)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A naive 256-way byte <strong>Radix Tree (Trie)</strong> wastes 2 KiB per node even when a
                      node has only 2 children! <strong>ART</strong> shrinks sparse nodes to <code>Node4</code> /{' '}
                      <code>Node16</code> — searched via 1 <strong>SIMD</strong> (Single Instruction, Multiple Data:
                      compares all 16 key bytes in parallel via x86 SSE / ARM NEON with zero branches!) — and
                      collapses single-child chains via <strong>Path Compression</strong>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">B+Tree vs. ART in Modern Engines</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>B+Tree:</strong> Best for disk/NVMe pages (8–16 KiB aligned I/O, minimal page reads).
                      <br />
                      <strong>ART:</strong> Used in <strong>DuckDB</strong>, <strong>HyPer</strong>, and{' '}
                      <strong>Umbra</strong> for in-memory primary/unique indexes — ultra-low L3 cache misses,
                      prefix-ordered range scans, and O(k) lookup independent of N!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Radix Tree (Trie)', 'Adaptive Radix Tree (ART)', 'Path Compression', 'Node16 SIMD'],
          notes: (
            <>
              <p>
                A <strong>Radix Tree (Trie)</strong> does not compare entire keys at each level like a B+Tree;
                instead, level <MathFormula tex="i" /> branches directly on the <MathFormula tex="i" />-th byte of
                the key (after transforming signed integers/floats into byte-comparable big-endian form). Thus tree
                height is bounded strictly by key length <MathFormula tex="k" /> (e.g., at most 8 bytes for a
                64-bit integer) regardless of whether the table holds 100 rows or 10 billion rows!
              </p>
              <p>
                Leis, Kemper, and Neumann (IEEE ICDE 2013) made radix trees practical for real databases with three
                techniques:
              </p>
              <ol>
                <li>
                  <strong>Adaptive node sizing:</strong> Start small (<code>Node4</code>) and upgrade smoothly to{' '}
                  <code>Node16</code> → <code>Node48</code> → <code>Node256</code> as children arrive (and shrink
                  back on delete), keeping memory overhead to just ~8–52 bytes per key.
                </li>
                <li>
                  <strong>Path Compression &amp; Lazy Expansion:</strong> Single-child internal chains collapse into
                  one stored prefix inside the node, and leaf subtrees don’t expand internal nodes until two keys
                  actually diverge.
                </li>
                <li>
                  <strong>SIMD parallel lookup:</strong> In <code>Node16</code>, a single x86 SSE2{' '}
                  <code>_mm_cmpeq_epi8</code> (or ARM NEON) instruction compares the target byte against all 16
                  child keys simultaneously in ~1–2 CPU cycles with zero branch mispredictions!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'The Adaptive Radix Tree: ARTful Indexing for Main-Memory Databases',
              authors: 'Viktor Leis, Alfons Kemper & Thomas Neumann',
              venue: 'IEEE International Conference on Data Engineering (ICDE)',
              year: 2013,
              note: 'Introduces Node4/16/48/256, SIMD lookup, path compression, and lazy expansion.',
            },
          ],
        },
        {
          id: 'bwtree-and-learned-indexes',
          title: 'Bw-Tree & Learned Indexes: Research Breakthroughs vs. Write-Heavy Reality',
          subtitle:
            'Two bold attempts to reinvent the B+Tree — and the sobering production lessons every Staff engineer should know.',
          tag: 'Research & Reality',
          fragments: 3,
          takeaway:
            'Latch-free Bw-Trees lose to Optimistic Lock Coupling B+Trees on cache locality, while Learned Indexes (RMI) shine on static read-only arrays but struggle on write-heavy dynamic OLTP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BwTreeAndLearnedSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Bw-Tree (Levandoski et al., ICDE 2013)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      A latch-free B+Tree replacing in-place page writes with a logical-to-physical{' '}
                      <strong>Mapping Table</strong> + atomic <strong>CAS (Compare-And-Swap)</strong>{' '}
                      <strong>delta chains</strong>. <em>Reality (Wang et al., SIGMOD 2018):</em> chasing delta
                      pointers destroys CPU cache locality — <strong>OLC (Optimistic Lock Coupling)</strong> B+Trees
                      &amp; <strong>ART</strong> beat it cleanly!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Learned Indexes / RMI (Kraska et al., SIGMOD 2018)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Models sorted key rank as a <strong>CDF (Cumulative Distribution Function)</strong>{' '}
                      <MathFormula tex="\text{pos} \approx F(\text{key}) \cdot N \pm \varepsilon" /> using an{' '}
                      <strong>RMI (Recursive Model Index)</strong> hierarchy of tiny linear equations + bounded local
                      search — shrinking internal routing RAM by <strong>10–100×</strong> on static arrays!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                  <div>
                    <strong>Write-Heavy Reality:</strong> Learned Indexes excel on immutable sorted files (e.g.,{' '}
                    <strong>LSM SSTables — sorted read-only files in Ch. 5</strong>), but random OLTP writes
                    invalidate slopes and require gapped arrays &amp; retraining — keeping{' '}
                    <strong>B-Link B+Trees</strong> undefeated for general OLTP!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Bw-Tree', 'Mapping Table', 'delta record', 'Learned Index', 'CDF', 'Recursive Model Index (RMI)'],
          notes: (
            <>
              <p>
                Understanding <em>why</em> ambitious index replacements succeed in narrow domains yet fail to
                unseat B+Trees overall is a hallmark of Principal-level systems judgment:
              </p>
              <ul>
                <li>
                  <strong>Bw-Tree lesson (“Latch-Free ≠ Faster”):</strong> Built originally for Microsoft SQL
                  Server Hekaton and Azure DocumentDB, the Bw-Tree proved that lock-free CAS operations don’t
                  automatically win on modern CPUs. In SIGMOD 2018, Wang et al. (CMU) showed that traversing linked
                  delta chains destroys CPU hardware prefetching and L1/L2 cache hit rates — an ordinary B+Tree
                  using lightweight Optimistic Lock Coupling beats it cleanly on both reads and writes.
                </li>
                <li>
                  <strong>Learned Index lesson (Static CDF vs. Dynamic OLTP):</strong> Kraska et al. (SIGMOD 2018)
                  sparked a huge research wave (followed by updatable designs like ALEX and LIPP). Where data is
                  immutable and sorted — such as read-only <strong>SSTable files</strong> inside LSM-Tree storage
                  engines (coming right up in <strong>Chapter 5</strong>!) — replacing internal B+Tree index blocks
                  with tiny piecewise-linear models is genuinely practical and saves massive RAM. For mutable
                  in-place OLTP tables with concurrent splits, crashes, and arbitrary skew, B+Trees remain king.
                </li>
              </ul>
              <Callout kind="research" title="Bridge to Chapter 5: When In-Place B+Tree Writes Hit Their Limit">
                Even with Lehman–Yao latching, a B+Tree still updates fixed 8 KiB pages <em>in place</em> — turning
                random writes into random disk I/O and write amplification. In <strong>Chapter 5</strong>, we flip
                the storage model completely: append-only <strong>LSM-Trees</strong>, Bloom filters, and columnar
                analytics engines!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Bw-Tree: A B-tree for New Hardware Platforms',
              authors: 'Justin J. Levandoski, David B. Lomet & Sudipta Sengupta',
              venue: 'IEEE International Conference on Data Engineering (ICDE)',
              year: 2013,
            },
            {
              label: 'Building a Bw-Tree Takes More Than Just Buzz Words',
              authors: 'Ziqi Wang, Andrew Pavlo, Hyeontaek Lim, Viktor Leis, Huanchen Zhang, Michael Kaminsky & David G. Andersen',
              venue: 'ACM SIGMOD',
              year: 2018,
              note: 'Empirical evaluation demonstrating why Optimistic Lock Coupling B+Trees & ART beat latch-free Bw-Trees.',
            },
            {
              label: 'The Case for Learned Index Structures',
              authors: 'Tim Kraska, Alex Beutel, Ed H. Chi, Jeffrey Dean & Neoklis Polyzotis',
              venue: 'ACM SIGMOD',
              year: 2018,
              note: 'Introduces modeling sorted indexes as Cumulative Distribution Functions via Recursive Model Indexes (RMI).',
            },
          ],
        },
        {
          id: 'specialized-indexes-and-pg18',
          title: 'Beyond Scalar B+Trees: GIN, GiST, BRIN & PostgreSQL 18',
          subtitle:
            'When scalar 1D ordering isn’t enough — specialized PostgreSQL index families for JSONB, geospatial, and append-only logs, plus PG 18 B+Tree upgrades.',
          tag: 'Production Ecosystem',
          fragments: 2,
          takeaway:
            'Pick GIN for multi-value JSONB/full-text, GiST for 2D spatial/range overlaps, BRIN for massive append-only time-series (1,000× smaller!), and leverage PG 18 B-Tree Skip Scan & native uuidv7().',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SpecializedIndexesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      PostgreSQL 18 B+Tree Upgrades (2025)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>1. B-Tree Skip Scan:</strong> Automatically probes each distinct value of an omitted
                      low-cardinality leading column in composite indexes (e.g., <code>WHERE b = 10</code> on{' '}
                      <code>(status, b)</code>).<br />
                      <strong>2. Native <code>uuidv7()</code>:</strong> Built-in RFC 9562 time-ordered UUIDs —
                      sequential rightmost-leaf appends without external extensions!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      When Even GiST Fails → Vector Preview (Ch. 11)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>BRIN (Block Range Index)</strong> needs physical sort correlation (append-only logs);{' '}
                      <strong>GIN (Generalized Inverted Index)</strong> batches writes via a pending list (watch the
                      4 MiB <code>fastupdate</code> flush cliff!); <strong>GiST (Generalized Search Tree)</strong>{' '}
                      R-Trees break down above ~10 dimensions! For 1,536-dim AI embeddings, Chapter 11 introduces{' '}
                      <strong>HNSW</strong> (Hierarchical Navigable Small World) graph vector indexes (
                      <code>pgvector</code>).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['GIN', 'GiST', 'BRIN', 'PostgreSQL 18 B-Tree Skip Scan', 'uuidv7()', 'HNSW'],
          notes: (
            <>
              <p>
                A B+Tree requires a total 1-dimensional ordering (<code>&lt;</code>, <code>=</code>,{' '}
                <code>&gt;</code>) on a scalar key. Production PostgreSQL ships three additional disk-based index
                access methods for workloads where a scalar B+Tree either cannot answer the query or wastes
                gigabytes of disk:
              </p>
              <ul>
                <li>
                  <strong>GIN (Generalized Inverted Index):</strong> Designed for <em>composite/multi-value</em>{' '}
                  columns like <code>JSONB</code>, arrays, and full-text <code>tsvector</code> documents. Instead
                  of 1 entry per row, GIN extracts every key/token inside the document and maps each distinct token
                  to a sorted posting list (or B+Tree of TIDs). Reads (<code>@&gt;</code>, <code>@@</code>) are
                  blazing fast, while writes are heavier (mitigated by GIN’s <code>fastupdate</code> pending list).
                </li>
                <li>
                  <strong>GiST (Generalized Search Tree):</strong> A balanced tree framework (Hellerstein et al.,
                  VLDB 1995) where internal nodes store lossy <em>predicates</em> — most famously 2D/3D Minimum
                  Bounding Rectangles (<strong>R-Trees</strong>) for PostGIS geospatial queries,{' '}
                  <code>tsrange</code> overlap checks, and <code>EXCLUDE USING gist</code> booking-conflict
                  constraints!
                </li>
                <li>
                  <strong>BRIN (Block Range Index):</strong> Stores only <code>(min, max)</code> summary metadata
                  per contiguous range of disk pages (default <code>pages_per_range = 128</code>, i.e., 1 MiB of
                  heap). On a 500 GiB append-only event/log table ordered by <code>created_at</code>, a B+Tree
                  index consumes ~15 GiB, whereas a BRIN index takes just <strong>~10 MiB</strong> (~1,000×
                  smaller!) and prunes 99.9% of block ranges during time-window scans. Warning: if rows are
                  physically shuffled (e.g., random updates/deletes), BRIN min/max ranges overlap and lose pruning
                  power!
                </li>
              </ul>
              <Callout kind="pitfall" title="Production Cliff: GIN fastupdate &amp; gin_pending_list_limit Latency Spikes">
                By default (<code>fastupdate = on</code>), PostgreSQL GIN buffers new postings in an unsorted pending
                list capped at <code>gin_pending_list_limit</code> (default <strong>4 MiB</strong>). Whenever an unlucky
                foreground <code>INSERT</code>/<code>UPDATE</code> pushes the pending list past 4 MiB — or a{' '}
                <code>SELECT</code> scans a bloated pending list — that foreground query synchronously flushes and merges
                all pending entries into the GIN B+Tree, causing sudden multi-second p99.9 latency cliffs! On latency-sensitive
                OLTP tables, disable it (<code>WITH (fastupdate = off)</code>) or shrink{' '}
                <code>gin_pending_list_limit</code> and schedule frequent <code>gin_clean_pending_list()</code> /{' '}
                <code>autovacuum</code> passes. (Also note: simultaneous <code>CREATE INDEX CONCURRENTLY</code> runs
                cannot finish concurrently — each waits on existing virtual XIDs and long-lived transactions.)
              </Callout>
              <Callout kind="production" title="PostgreSQL 18 Highlights for Index Architects">
                Released in 2025, <strong>PostgreSQL 18</strong> brought two long-awaited indexing wins straight
                into core: (1) <strong>B-Tree Skip Scan</strong>, allowing composite indexes to accelerate queries
                that omit a low-cardinality leading column without maintaining duplicate indexes; and (2) native{' '}
                <code>uuidv7()</code> (RFC 9562), giving every developer globally unique, time-sortable 128-bit
                keys that keep B+Tree leaves dense and cache-friendly out of the box.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Generalized Search Trees for Database Systems',
              authors: 'Joseph M. Hellerstein, Jeffrey F. Naughton & Avi Pfeffer',
              venue: 'Proceedings of the 21st VLDB Conference',
              year: 1995,
              note: 'Introduces the extensible GiST tree architecture powering PostgreSQL spatial and range indexes.',
            },
            {
              label: 'PostgreSQL 18 Release Notes (B-Tree Skip Scan & uuidv7)',
              authors: 'PostgreSQL Global Development Group',
              venue: 'PostgreSQL Official Docs',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-sota-indexing',
          title: 'Retrieval Check: Choosing the Right Modern Index Architecture',
          subtitle: 'Match workload physics — memory residency, mutability, and physical correlation — to the right index.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You are advising three teams: (1) a 2 TB append-only PostgreSQL telemetry table queried strictly by created_at windows; (2) a low-cardinality status column on a 100M-row mutable OLTP table; (3) an in-memory DuckDB primary-key point-lookup engine where L3 CPU cache misses dominate latency."
              prompt="Which index pairing best matches the physical bottlenecks of (1), (2), and (3) respectively?"
              options={[
                {
                  id: 'a',
                  label: '(1) BRIN (tiny min/max block summaries), (2) B+Tree with PG 13+ deduplication (posting lists), (3) Adaptive Radix Tree (ART with SIMD Node16)',
                  detail: 'Matches physical append correlation, duplicate-key compaction, and in-memory CPU cache locality.',
                },
                {
                  id: 'b',
                  label: '(1) GIN inverted index, (2) Learned Index (RMI), (3) Disk-based Bw-Tree with delta chains',
                  detail: 'GIN bloats scalar timestamps; RMI struggles on mutable OLTP; Bw-Tree hurts CPU cache locality.',
                },
                {
                  id: 'c',
                  label: '(1) Static Hash Index, (2) GiST R-Tree, (3) Classic B-Tree storing full rows in internal nodes',
                  detail: 'Hash cannot serve time ranges; GiST is for multi-D/ranges; classic B-Tree collapses fanout.',
                },
                {
                  id: 'd',
                  label: '(1) Learned Index (RMI), (2) Unseeded Hash Index, (3) Pessimistic Latch-Crabbing B+Tree',
                  detail: 'Unseeded hashes risk DoS & break ordering; pessimistic crabbing serializes on the root.',
                },
              ]}
              correctId="a"
              explanation="(1) Append-only time-series tables have near-1.0 physical sort correlation, so a BRIN index prunes irrelevant 128-page ranges at ~1,000× smaller footprint than a B+Tree. (2) Low-cardinality mutable OLTP columns shine with PostgreSQL 13+ B+Tree deduplication, collapsing repeated keys into compact 6-byte TID posting lists while supporting concurrent updates. (3) In-memory engines like DuckDB and Umbra use Adaptive Radix Trees (ART) with SIMD Node16 comparisons and O(k) key-length depth to minimize L3 cache misses and branch mispredictions."
            />
          ),
          notes: (
            <>
              <p>
                Principal-level index selection matches three physical constraints: <strong>storage medium</strong>{' '}
                (NVMe disk pages vs. CPU L3 cache lines), <strong>mutability</strong> (immutable vs. random OLTP vs.
                append-only), and <strong>query predicate</strong>. Here: <strong>(1) BRIN</strong> exploits
                append-only physical correlation to prune 128-page ranges using min/max summaries at ~1,000× smaller
                footprint than a B+Tree; <strong>(2) PG 13+ B+Tree deduplication</strong> compacts repeated
                low-cardinality keys into 6-byte TID posting lists while handling concurrent mutations; and{' '}
                <strong>(3) ART</strong> uses adaptive Node4/16/48/256 layouts with SIMD Node16 comparisons for{' '}
                <MathFormula tex="O(k)" /> key-length depth and minimal CPU cache misses in RAM.
              </p>
              <p>
                Why the distractors fail: <strong>(b)</strong> mismatches GIN (built for multi-token JSONB/text, not
                scalar logs), RMI (fragile on mutable OLTP inserts), and Bw-Tree (hurts CPU cache locality via delta
                chasing); <strong>(c)</strong> pairs Hash (cannot serve time ranges), GiST (spatial/range overlaps),
                and classic B-Tree (low fanout); and <strong>(d)</strong> puts static RMI on append-only logs,
                unseeded Hash (DoS risk), and pessimistic crabbing (root X-latch bottleneck) in RAM.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
