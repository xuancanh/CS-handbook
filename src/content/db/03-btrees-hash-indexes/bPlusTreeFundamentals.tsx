import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { BPlusTreeLab } from './labs/BPlusTreeLab';

function BstVsDiskPageSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between a tall Binary Search Tree wasting 99.7 percent of each 8 KiB disk page versus a short high-fanout B+Tree packing hundreds of keys per page"
    >
      {/* Left: Binary Search Tree on Disk */}
      <rect x="12" y="10" width="368" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="196" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Binary Search Tree on Disk (1 Key / Page)
      </text>
      <text x="196" y="48" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Height = log₂(100M) ≈ 27 random disk page reads
      </text>

      {/* Tall narrow BST nodes */}
      <rect x="162" y="60" width="68" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="196" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)" className="mono">50M</text>
      <line x1="180" y1="82" x2="128" y2="100" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="212" y1="82" x2="264" y2="100" stroke="var(--danger)" strokeWidth="1.8" />

      <rect x="92" y="100" width="68" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="126" y="115" textAnchor="middle" fontSize="10" fill="var(--text-muted)" className="mono">25M</text>

      <rect x="232" y="100" width="68" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="266" y="115" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)" className="mono">75M</text>
      <line x1="252" y1="122" x2="220" y2="140" stroke="var(--danger)" strokeWidth="1.8" />
      <line x1="280" y1="122" x2="312" y2="140" stroke="var(--border-strong)" strokeWidth="1.4" />

      <rect x="178" y="140" width="84" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="220" y="155" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)" className="mono">...24 more</text>

      <text x="196" y="184" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Each 8 KiB read fetches 1 key (24 B) → 99.7% wasted I/O
      </text>

      {/* Right: High-Fanout Page-Aligned B+Tree */}
      <rect x="404" y="10" width="384" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="596" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Page-Aligned B+Tree (~500 Keys / 8 KiB Page)
      </text>
      <text x="596" y="48" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Height = log₅₀₀(125M) = 3 page reads (top 2 levels fit in RAM!)
      </text>

      {/* Root page */}
      <rect x="420" y="60" width="352" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="596" y="77" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)" className="mono">
        ROOT (8 KiB): [250k | 500k |...| 124.7M] (500 ptrs)
      </text>

      {/* Level 2 */}
      <line x1="510" y1="86" x2="474" y2="106" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="596" y1="86" x2="596" y2="106" stroke="var(--ok)" strokeWidth="2" />
      <line x1="682" y1="86" x2="718" y2="106" stroke="var(--border-strong)" strokeWidth="1.2" />

      <rect x="424" y="106" width="102" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="475" y="121" textAnchor="middle" fontSize="9" fill="var(--text-muted)" className="mono">L2 #1 (8 KiB)</text>

      <rect x="542" y="106" width="108" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="596" y="121" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)" className="mono">L2 #250 (RAM)</text>

      <rect x="666" y="106" width="104" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="718" y="121" textAnchor="middle" fontSize="9" fill="var(--text-muted)" className="mono">L2 #500</text>

      {/* Level 3 Leaf */}
      <line x1="596" y1="128" x2="596" y2="148" stroke="var(--ok)" strokeWidth="2" />
      <rect x="420" y="148" width="352" height="24" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="596" y="164" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--teal)" className="mono">
        LEAF (1 Cold SSD Read): [key → RID] → next leaf
      </text>

      <text x="596" y="186" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        1 disk read narrows the search by 500× instead of 2×!
      </text>
    </svg>
  );
}

function BTreeVsBPlusTreeSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Structural comparison between a classic B-Tree storing payloads in internal nodes versus a B+Tree keeping only routing keys in internal nodes and linking leaves"
    >
      {/* Left: Classic B-Tree */}
      <rect x="12" y="10" width="374" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="199" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Classic B-Tree (Values Everywhere)
      </text>
      <text x="199" y="48" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Internal nodes hold (Key + Value/RID) → lower fanout
      </text>

      {/* B-Tree Root */}
      <rect x="58" y="62" width="282" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="199" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)" className="mono">
        [ 20 → Row/RID ]  |  [ 40 → Row/RID ]
      </text>
      <text x="199" y="90" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Payloads steal routing space from internal pages
      </text>

      {/* B-Tree Children */}
      <line x1="112" y1="96" x2="78" y2="122" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="199" y1="96" x2="199" y2="122" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="286" y1="96" x2="320" y2="122" stroke="var(--border-strong)" strokeWidth="1.4" />

      <rect x="28" y="122" width="100" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="78" y="141" textAnchor="middle" fontSize="9.5" fill="var(--text)" className="mono">10:r  15:r</text>

      <rect x="148" y="122" width="102" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="199" y="141" textAnchor="middle" fontSize="9.5" fill="var(--text)" className="mono">25:r  30:r</text>

      <rect x="270" y="122" width="100" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="320" y="141" textAnchor="middle" fontSize="9.5" fill="var(--text)" className="mono">50:r  60:r</text>

      <text x="199" y="176" textAnchor="middle" fontSize="9.5" fill="var(--danger)" fontWeight="600">
        Range scan [15..50]: must zig-zag up to Root for 20 &amp; 40!
      </text>
      <text x="199" y="194" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        No leaf sibling pointers · unpredictable lookup depth
      </text>

      {/* Right: B+Tree */}
      <rect x="404" y="10" width="384" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="596" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        B+Tree (Routing Above, Linked Leaves Below)
      </text>
      <text x="596" y="48" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Internal nodes hold ONLY separator keys + child page_ids
      </text>

      {/* B+Tree Root */}
      <rect x="466" y="62" width="260" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="596" y="78" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)" className="mono">
        [ 20  |  40 ]  (pure signposts)
      </text>
      <text x="596" y="90" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Max fanout F · 20 &amp; 40 also live in leaves!
      </text>

      {/* B+Tree Edges */}
      <line x1="518" y1="94" x2="474" y2="122" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="596" y1="94" x2="596" y2="122" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="674" y1="94" x2="718" y2="122" stroke="var(--accent)" strokeWidth="1.5" />

      {/* B+Tree Linked Leaves */}
      <rect x="420" y="122" width="106" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="473" y="142" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--text)" className="mono">10:r 15:r</text>

      <line x1="526" y1="138" x2="540" y2="138" stroke="var(--teal)" strokeWidth="2" />
      <polygon points="542,138 536,134 536,142" fill="var(--teal)" />

      <rect x="543" y="122" width="106" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="596" y="142" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--text)" className="mono">20:r 25:r 30:r</text>

      <line x1="649" y1="138" x2="663" y2="138" stroke="var(--teal)" strokeWidth="2" />
      <polygon points="665,138 659,134 659,142" fill="var(--teal)" />

      <rect x="666" y="122" width="108" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="720" y="142" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--text)" className="mono">40:r 50:r 60:r</text>

      <text x="596" y="176" textAnchor="middle" fontSize="9.5" fill="var(--ok)" fontWeight="650">
        Range scan [15..50]: descend once to 15, then walk leaf → leaf!
      </text>
      <text x="596" y="194" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Every leaf is at identical depth · sequential prefetch-friendly
      </text>
    </svg>
  );
}

function WorkedLeafSplitSvg() {
  return (
    <svg
      viewBox="0 0 800 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Step-by-step order-4 B+Tree leaf split inserting key 28 into full leaf [20, 25, 30] and copying separator 28 up into the root"
    >
      {/* Left: Before Split (Overflow) */}
      <rect x="12" y="10" width="352" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="188" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Insert 28 → Leaf L2 Overflows (4/3 Keys)
      </text>

      <rect x="116" y="44" width="144" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="188" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)" className="mono">
        Root: [ 20 | 40 ]
      </text>

      <line x1="148" y1="74" x2="65" y2="108" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="188" y1="74" x2="186" y2="108" stroke="var(--warn)" strokeWidth="2.2" />
      <line x1="228" y1="74" x2="309" y2="108" stroke="var(--border-strong)" strokeWidth="1.3" />

      <rect x="20" y="108" width="90" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="65" y="128" textAnchor="middle" fontSize="9.2" fill="var(--text)" className="mono">L1: 10 15</text>

      <rect x="118" y="108" width="136" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="186" y="128" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)" className="mono">
        L2: 20 25 28 30!
      </text>

      <rect x="262" y="108" width="94" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="309" y="128" textAnchor="middle" fontSize="8.8" fill="var(--text)" className="mono">L3: 40 50 60</text>

      <rect x="24" y="156" width="328" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="188" y="174" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--text)">
        Search path: Root (20 ≤ 28 &lt; 40) → middle child L2
      </text>
      <text x="188" y="191" textAnchor="middle" fontSize="9" fill="var(--danger)">
        L2 exceeds max 3 keys! Allocate new leaf L4 &amp; split 50/50.
      </text>

      {/* Transition arrow */}
      <text x="383" y="114" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--accent)">
        ⇒
      </text>

      {/* Right: After Split (Copy Up) */}
      <rect x="404" y="10" width="384" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="596" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Split L2 → L2 + L4 &amp; COPY Separator 28 Up
      </text>

      <rect x="504" y="44" width="184" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="596" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)" className="mono">
        Root: [ 20 | 28★ | 40 ]
      </text>

      <line x1="528" y1="74" x2="454" y2="108" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="572" y1="74" x2="544" y2="108" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="620" y1="74" x2="637" y2="108" stroke="var(--warn)" strokeWidth="2" />
      <line x1="664" y1="74" x2="734" y2="108" stroke="var(--border-strong)" strokeWidth="1.3" />

      <rect x="414" y="108" width="80" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="454" y="128" textAnchor="middle" fontSize="8.8" fill="var(--text)" className="mono">L1: 10 15</text>

      <rect x="504" y="108" width="80" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="544" y="128" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)" className="mono">L2: 20 25</text>

      <rect x="594" y="108" width="86" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="637" y="128" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)" className="mono">L4: 28★ 30</text>

      <rect x="688" y="108" width="92" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="734" y="128" textAnchor="middle" fontSize="8.5" fill="var(--text)" className="mono">L3: 40 50 60</text>

      {/* Sibling links */}
      <text x="499" y="127" textAnchor="middle" fontSize="10" fill="var(--teal)" fontWeight="700">→</text>
      <text x="589" y="127" textAnchor="middle" fontSize="10" fill="var(--warn)" fontWeight="700">→</text>
      <text x="684" y="127" textAnchor="middle" fontSize="10" fill="var(--teal)" fontWeight="700">→</text>

      <rect x="416" y="156" width="360" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="596" y="174" textAnchor="middle" fontSize="9.1" fontWeight="650" fill="var(--text)">
        Leaf Split = COPY UP (28 stays in L4 AND appears in Root)
      </text>
      <text x="596" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Internal/Root Split = PUSH UP (middle key moves up; height +1)
      </text>
    </svg>
  );
}

function WorkedRootSplitSvg() {
  return (
    <svg
      viewBox="0 0 800 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Step-by-step order-4 B+Tree root split: inserting 55 splits leaf L3 and overflows root [20, 28, 40, 55], pushing 40 up into a brand-new root so height grows from 2 to 3"
    >
      {/* Left: Before Root Split (Root Overflow) */}
      <rect x="12" y="10" width="356" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="190" y="30" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        1. Insert 55 → L3 Splits &amp; Root Overflows (4/3 Keys!)
      </text>

      {/* Overflowing Root */}
      <rect x="48" y="42" width="284" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="190" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)" className="mono">
        Root: [ 20 | 28 | 40★ | 55 ]  (5 ptrs!)
      </text>

      {/* 5 Child Edges */}
      <line x1="88" y1="72" x2="50" y2="108" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="138" y1="72" x2="118" y2="108" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="190" y1="72" x2="188" y2="108" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="242" y1="72" x2="258" y2="108" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="292" y1="72" x2="328" y2="108" stroke="var(--warn)" strokeWidth="1.8" />

      {/* 5 Leaves */}
      {[
        { id: 'L1', keys: '10 15', x: 20, tone: 'neutral' as const },
        { id: 'L2', keys: '20 25', x: 88, tone: 'neutral' as const },
        { id: 'L4', keys: '28 30', x: 158, tone: 'neutral' as const },
        { id: 'L3', keys: '40 50', x: 228, tone: 'ok' as const },
        { id: 'L5', keys: '55 60', x: 296, tone: 'warn' as const },
      ].map((lf) => (
        <g key={lf.id}>
          <rect
            x={lf.x}
            y="108"
            width="62"
            height="34"
            rx="4"
            fill={lf.tone === 'ok' ? 'var(--ok-soft)' : lf.tone === 'warn' ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
            stroke={lf.tone === 'ok' ? 'var(--ok)' : lf.tone === 'warn' ? 'var(--warn)' : 'var(--border-strong)'}
          />
          <text x={lf.x + 31} y="121" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-muted)" className="mono">{lf.id}</text>
          <text x={lf.x + 31} y="135" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--text)" className="mono">{lf.keys}</text>
        </g>
      ))}

      <rect x="26" y="156" width="328" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="190" y="174" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        L3 [40,50,55,60] split into L3 + L5 and copied 55 up.
      </text>
      <text x="190" y="191" textAnchor="middle" fontSize="9.1" fill="var(--danger)">
        Now Root has 4 keys &gt; max 3 → split Root &amp; PUSH 40 up!
      </text>

      {/* Transition arrow */}
      <text x="385" y="114" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--accent)">
        ⇒
      </text>

      {/* Right: After Root Split (Push Up, Height 2 -> 3) */}
      <rect x="404" y="10" width="384" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="596" y="30" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. PUSH 40 Up into New Root → Height Grows 2 → 3!
      </text>

      {/* New Root */}
      <rect x="524" y="40" width="144" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="596" y="57" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)" className="mono">
        New Root: [ 40★ ]
      </text>

      {/* Root -> Level 2 edges */}
      <line x1="566" y1="66" x2="514" y2="86" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="626" y1="66" x2="688" y2="86" stroke="var(--warn)" strokeWidth="1.9" />

      {/* Level 2 Internal Nodes */}
      <rect x="444" y="86" width="140" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="514" y="103" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)" className="mono">
        Int L: [ 20 | 28 ]
      </text>

      <rect x="634" y="86" width="108" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="688" y="103" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)" className="mono">
        Int R: [ 55 ]
      </text>

      {/* Level 2 -> Leaves edges */}
      <line x1="468" y1="112" x2="447" y2="136" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="514" y1="112" x2="517" y2="136" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="560" y1="112" x2="587" y2="136" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="666" y1="112" x2="660" y2="136" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="710" y1="112" x2="732" y2="136" stroke="var(--warn)" strokeWidth="1.7" />

      {/* 5 Leaves at identical Depth 3 */}
      {[
        { id: 'L1', keys: '10 15', x: 416, tone: 'neutral' as const },
        { id: 'L2', keys: '20 25', x: 486, tone: 'neutral' as const },
        { id: 'L4', keys: '28 30', x: 556, tone: 'neutral' as const },
        { id: 'L3', keys: '40 50', x: 630, tone: 'ok' as const },
        { id: 'L5', keys: '55 60', x: 702, tone: 'warn' as const },
      ].map((lf, idx) => (
        <g key={`after-${lf.id}`}>
          <rect
            x={lf.x}
            y="136"
            width="62"
            height="32"
            rx="4"
            fill={lf.tone === 'ok' ? 'var(--ok-soft)' : lf.tone === 'warn' ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
            stroke={lf.tone === 'ok' ? 'var(--ok)' : lf.tone === 'warn' ? 'var(--warn)' : 'var(--border-strong)'}
          />
          <text x={lf.x + 31} y="148" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)" className="mono">{lf.id}</text>
          <text x={lf.x + 31} y="161" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--text)" className="mono">{lf.keys}</text>
          {idx < 4 && (
            <text x={lf.x + 66} y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">→</text>
          )}
        </g>
      ))}

      <rect x="414" y="176" width="364" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="596" y="194" textAnchor="middle" fontSize="8.4" fontWeight="650" fill="var(--ok)">
        40 is NOT in Int L or Int R (pure Push Up) · All 5 leaves at depth 3!
      </text>
    </svg>
  );
}

function DeleteBorrowMergeSvg() {
  return (
    <svg
      viewBox="0 0 800 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of textbook B+Tree delete borrowing from a sibling, merging underfull siblings, and production lazy deletion tombstones"
    >
      {/* Left Panel: Borrow */}
      <rect x="12" y="10" width="380" height="150" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="202" y="30" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Textbook Remedy A · Borrow (Redistribute)
      </text>

      {/* Parent separator update */}
      <rect x="130" y="40" width="144" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="202" y="56" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)" className="mono">
        Parent Sep: 20 → 25
      </text>

      {/* Before */}
      <text x="26" y="84" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">BEFORE</text>
      <rect x="72" y="70" width="118" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="131" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)" className="mono">L1: [10] (low!)</text>
      <rect x="218" y="70" width="154" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="295" y="86" textAnchor="middle" fontSize="9" fill="var(--text)" className="mono">L2: [20★, 25, 30]</text>
      <path d="M 238 94 Q 200 107 166 94" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <polygon points="164,93 171,92 169,98" fill="var(--ok)" />

      {/* After */}
      <text x="26" y="128" fontSize="8.5" fontWeight="700" fill="var(--ok)">AFTER</text>
      <rect x="78" y="114" width="126" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="141" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)" className="mono">L1: [10, 20★]</text>
      <text x="212" y="130" textAnchor="middle" fontSize="10" fill="var(--teal)" fontWeight="700">→</text>
      <rect x="220" y="114" width="152" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="296" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)" className="mono">L2: [25, 30]</text>
      <text x="202" y="152" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Sibling has spare key ⇒ steal 1 entry &amp; update parent separator (0 pages freed)
      </text>

      {/* Right Panel: Merge */}
      <rect x="408" y="10" width="380" height="150" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="598" y="30" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Textbook Remedy B · Merge (Coalesce)
      </text>

      <rect x="514" y="40" width="168" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="598" y="56" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)" className="mono">
        Parent: Drop Sep 20!
      </text>

      {/* Before */}
      <text x="422" y="84" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">BEFORE</text>
      <rect x="470" y="70" width="122" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="531" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)" className="mono">L1: [10] (low!)</text>
      <rect x="614" y="70" width="154" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="691" y="86" textAnchor="middle" fontSize="8.8" fill="var(--text)" className="mono">L2: [20, 25] (at min)</text>

      {/* After */}
      <text x="422" y="128" fontSize="8.5" fontWeight="700" fill="var(--warn)">AFTER</text>
      <rect x="474" y="114" width="166" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="557" y="130" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)" className="mono">L1: [10, 20, 25] → L3</text>
      <rect x="656" y="114" width="112" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="712" y="130" textAnchor="middle" fontSize="8.8" fill="var(--danger)" className="mono">L2 FREED</text>
      <text x="598" y="152" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Sibling at min ⇒ coalesce into L1, free L2, drop parent key (may cascade!)
      </text>

      {/* Bottom Strip: Lazy Deletion / Bloat Visual */}
      <rect x="12" y="170" width="776" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="26" y="190" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Production Reality · Lazy Tombstones (PostgreSQL / InnoDB):
      </text>
      <text x="26" y="207" fontSize="8.7" fill="var(--text-secondary)">
        Flag dead entries in-place (0 parent/sibling latches) → reclaim empty pages later.
      </text>
      <rect x="540" y="180" width="234" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="657" y="198" textAnchor="middle" fontSize="9" className="mono">
        <tspan fill="var(--text)" fontWeight="700">10</tspan>
        <tspan fill="var(--text-faint)"> | </tspan>
        <tspan fill="var(--danger)" textDecoration="line-through">15×</tspan>
        <tspan fill="var(--text-faint)"> | </tspan>
        <tspan fill="var(--danger)" textDecoration="line-through">20×</tspan>
        <tspan fill="var(--text-faint)"> | </tspan>
        <tspan fill="var(--text)" fontWeight="700">25</tspan>
        <tspan fill="var(--text-muted)">  (50% bloat!)</tspan>
      </text>
    </svg>
  );
}

function ClusteredVsHeapSvg() {
  return (
    <svg
      viewBox="0 0 800 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between MySQL InnoDB clustered primary key index with double lookup for secondary indexes versus PostgreSQL unclustered secondary indexes pointing via TID to heap pages"
    >
      {/* Left: MySQL InnoDB Clustered */}
      <rect x="12" y="10" width="380" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="202" y="31" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        MySQL InnoDB: Clustered Index (Index-Organized Table)
      </text>
      <text x="202" y="46" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Secondary index stores Primary Key → Double Lookup!
      </text>

      {/* Secondary Index */}
      <rect x="28" y="60" width="154" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="105" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Secondary B+Tree (email)
      </text>
      <text x="105" y="95" textAnchor="middle" fontSize="9.2" fill="var(--text)" className="mono">
        "ada@co" → PK = 42
      </text>
      <text x="105" y="111" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Stores PK, NOT physical RID
      </text>

      {/* Arrow from secondary to PK root */}
      <line x1="182" y1="92" x2="212" y2="92" stroke="var(--warn)" strokeWidth="2" />
      <polygon points="214,92 207,88 207,96" fill="var(--warn)" />
      <text x="197" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">2nd</text>

      {/* Clustered PK Tree */}
      <rect x="216" y="60" width="160" height="106" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="296" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Clustered PK B+Tree
      </text>
      <rect x="234" y="86" width="124" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="296" y="101" textAnchor="middle" fontSize="9" fill="var(--text)" className="mono">Root → L2 (PK=42)</text>
      <line x1="296" y1="108" x2="296" y2="122" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="228" y="122" width="136" height="36" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="296" y="137" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)" className="mono">Leaf = Full Row!</text>
      <text x="296" y="151" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)" className="mono">42 | Ada | $900 | ...</text>

      <rect x="20" y="176" width="364" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="202" y="194" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--danger)">
        UUIDv4 PK = random leaf splits + 16 B bloat in EVERY secondary index!
      </text>

      {/* Right: PostgreSQL Heap + TID */}
      <rect x="408" y="10" width="380" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="598" y="31" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        PostgreSQL: Heap File + Unclustered Indexes
      </text>
      <text x="598" y="46" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Every index stores Tuple ID: TID = (page_id, slot_num)
      </text>

      {/* Secondary Index */}
      <rect x="422" y="60" width="156" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="500" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">
        Any B+Tree (PK or email)
      </text>
      <text x="500" y="95" textAnchor="middle" fontSize="9" fill="var(--text)" className="mono">
        "ada@co" → (p17, s4)
      </text>
      <text x="500" y="111" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        6-byte physical ctid pointer
      </text>

      {/* Direct Arrow to Heap */}
      <line x1="578" y1="92" x2="608" y2="92" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="610,92 603,88 603,96" fill="var(--ok)" />
      <text x="594" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">1 hop</text>

      {/* Heap Page */}
      <rect x="612" y="60" width="166" height="106" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="695" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Slotted Heap Page #17
      </text>
      <rect x="620" y="88" width="150" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="695" y="103" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)" className="mono">slot 3: 91 | Bob | ...</text>
      <rect x="620" y="116" width="150" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="695" y="132" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)" className="mono">slot 4: 42 | Ada | $900</text>
      <text x="695" y="156" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">Unsorted row order on disk</text>

      <rect x="416" y="176" width="364" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="598" y="194" textAnchor="middle" fontSize="8.6" fontWeight="650" fill="var(--warn)">
        Trade-off: Fast 1-hop secondary reads, but row moves update ALL indexes!
      </text>
    </svg>
  );
}

function HotAndCoveringSvg() {
  return (
    <svg
      viewBox="0 0 800 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Covering index with INCLUDE columns avoiding heap lookups versus PostgreSQL HOT Heap-Only Tuples avoiding secondary index writes on updates"
    >
      {/* Left: Covering Index (INCLUDE) */}
      <rect x="12" y="10" width="378" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="201" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Covering Index: INDEX (user_id) INCLUDE (status)
      </text>

      <rect x="56" y="45" width="290" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="201" y="63" textAnchor="middle" fontSize="9.2" fill="var(--text)" className="mono">
        Internal: [ user_id only ] → high fanout!
      </text>

      <line x1="201" y1="73" x2="201" y2="92" stroke="var(--accent)" strokeWidth="1.8" />

      <rect x="44" y="92" width="314" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="201" y="108" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)" className="mono">
        Leaf: user_id=42 | status="active" | TID=(p17, s4)
      </text>
      <text x="201" y="122" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        SELECT status WHERE user_id = 42 answered here!
      </text>

      <rect x="92" y="142" width="218" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="4 3" />
      <text x="201" y="158" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text-muted)">
        Heap Page #17 — SKIPPED!
      </text>
      <text x="201" y="172" textAnchor="middle" fontSize="8.5" fill="var(--ok)">
        Index-Only Scan (0 random heap reads)
      </text>

      {/* Right: PostgreSQL HOT (Heap-Only Tuples) */}
      <rect x="406" y="10" width="382" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="597" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        Heap-Only Tuples (HOT): Non-Indexed Update (0 Index Writes!)
      </text>

      {/* Unchanged indexes */}
      <rect x="420" y="48" width="128" height="86" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="484" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        5 B+Tree Indexes
      </text>
      <text x="484" y="84" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)" className="mono">
        idx_1 → (p17, s4)
      </text>
      <text x="484" y="99" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)" className="mono">
        idx_2 → (p17, s4)
      </text>
      <text x="484" y="120" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        UNTOUCHED (0 writes)
      </text>

      <line x1="548" y1="88" x2="576" y2="88" stroke="var(--teal)" strokeWidth="2" />
      <polygon points="578,88 571,84 571,92" fill="var(--teal)" />

      {/* Heap page with intra-page HOT chain */}
      <rect x="580" y="48" width="198" height="114" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="679" y="65" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">
        Heap Page #17 (fillfactor &lt; 100%)
      </text>
      <rect x="596" y="74" width="166" height="26" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="679" y="91" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)" className="mono">
        s4 (old): balance=$900
      </text>
      <text x="679" y="114" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--teal)">
        ↓ in-page HOT chain
      </text>
      <rect x="596" y="121" width="166" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="679" y="139" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)" className="mono">
        s9 (new): balance=$850
      </text>

      <text x="597" y="180" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Requires: (1) no indexed column modified, (2) free space on same heap page
      </text>
    </svg>
  );
}

export const bPlusTreeFundamentalsTopic: Topic = {
  id: 'bplus-tree-fundamentals',
  number: '4.1',
  title: 'B+Tree Fundamentals & Worked Operations',
  summary:
    'Why Binary Search Trees collapse on disk, how high-fanout B+Trees locate 125M+ rows in 3 page reads, worked splits/deletes, interactive order-4 simulator, clustered vs. heap physical layouts, covering indexes, HOT, and composite index prefixes.',
  status: 'ready',
  sections: [
    {
      id: 'bplus-tree-concept-and-math',
      number: '4.1.1',
      title: 'Why Disk Needs B+Trees: Fanout, Structure & Operations',
      depth: 'concept',
      summary:
        'From Binary Search Tree I/O failure to B+Tree architecture, exact fanout & buffer-pool residency math, worked order-4 search/split/delete traces, and why production engines defer merges.',
      prerequisites: [
        'Chapters 1–2: Relational tables, primary keys & foreign keys',
        'Chapter 3: Fixed-size disk pages (4–16 KiB), RID (page_id, slot_num), buffer pool frames',
      ],
      terms: [
        'index',
        'search key',
        'B-Tree',
        'B+Tree',
        'fanout',
        'order M',
        'internal node',
        'leaf node',
        'separator key',
        'leaf split',
        'root split',
        'lazy deletion',
      ],
      slides: [
        {
          id: 'why-bst-fails-on-disk',
          title: 'Why Binary Search Trees Fail on Disk',
          subtitle:
            'An index maps search keys to row locations (RIDs: page_id + slot_num) — but disk pages are 8 KiB blocks, not single pointers.',
          tag: 'Motivation',
          fragments: 2,
          takeaway:
            'A Binary Search Tree (BST) wastes 99.7% of every 8 KiB disk read and burns ~27 random I/Os on 100M rows; B+Trees pack ~500 keys per page to finish in 3 reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BstVsDiskPageSvg />
              <Fragment index={1}>
                <MetricChart
                  title="Page Reads to Find 1 Row in a 100,000,000-Row Table (8 KiB Pages)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Unsorted Heap Scan (Ch. 3)',
                      sublabel: 'Sequential scan of all 2.5M pages',
                      value: 2500000,
                      displayValue: '2,500,000 pages',
                      tone: 'danger',
                    },
                    {
                      label: 'Disk Binary Search Tree (BST)',
                      sublabel: '1 key/node ⇒ log₂(10⁸) random hops',
                      value: 27,
                      displayValue: '27 random reads',
                      tone: 'warn',
                    },
                    {
                      label: 'B+Tree (Fanout F ≈ 500)',
                      sublabel: 'Root + L2 cached in RAM ⇒ 1 cold SSD read',
                      value: 3,
                      displayValue: '3 reads (1 cold)',
                      tone: 'ok',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.82rem' }}>
                  <div>
                    <strong>Core Design Rule &amp; Vocabulary:</strong> A <strong>Binary Search Tree (BST)</strong>{' '}
                    branches 2 ways per node, whereas a <strong>B+Tree</strong> (balanced multi-way page tree) packs
                    hundreds of sorted keys into each 4–16 KiB disk page (<em>I/O</em> = disk read/write). Its leaves
                    map a <strong>Primary Key (PK)</strong> or <strong>secondary search key</strong> (like{' '}
                    <code>email</code>) to each row’s physical <strong>RID (Row ID: <code>(page_id, slot_num)</code>)</strong>{' '}
                    so 1 NVMe flash read eliminates ~500 subtrees!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['index', 'search key', 'Binary Search Tree', 'fanout'],
          notes: (
            <>
              <p>
                In Chapter 3 we stored table rows inside unsorted <strong>heap pages</strong>, where each row is
                located by a physical <strong>RID</strong> <code>(page_id, slot_num)</code>. Without an auxiliary
                lookup structure, answering <code>SELECT * FROM users WHERE id = 84729103</code> forces a full
                table scan across millions of disk pages.
              </p>
              <p>
                An <strong>index</strong> is an auxiliary data structure sorted (or hashed) on a{' '}
                <strong>search key</strong> (one or more columns) that maps a key directly to the matching row(s)
                or their RIDs. Your first instinct from an in-memory algorithms class might be a balanced{' '}
                <strong>Binary Search Tree (BST)</strong> (like a Red-Black or AVL tree). On disk, a BST fails for
                two physical reasons:
              </p>
              <ul>
                <li>
                  <strong>Catastrophic space waste per I/O:</strong> Storage devices read and write entire
                  fixed-size 8 KiB pages. Fetching an 8 KiB page just to compare <em>one</em> 8-byte key and two
                  8-byte pointers discards 99.7% of the bytes transferred from disk.
                </li>
                <li>
                  <strong>Excessive tree height:</strong> Branching by only 2 per node produces height{' '}
                  <MathFormula tex="\lceil \log_2(10^8) \rceil = 27" />. At ~50–100 µs per cold NVMe random read
                  (or 5–10 ms on spinning HDDs), chasing 27 random pointers destroys OLTP tail latency.
                </li>
              </ul>
              <Callout kind="invariant" title="Hardware-Shaped Trees">
                Because the unit of disk transfer is a multi-kilobyte <strong>page</strong>, a disk-resident tree
                must maximize its <strong>branching factor (fanout)</strong> by packing hundreds of sorted keys and
                child <code>page_id</code> pointers into every single page.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Ubiquitous B-Tree',
              authors: 'Douglas Comer',
              venue: 'ACM Computing Surveys (CSUR)',
              year: 1979,
              note: 'Classic survey establishing why high-fanout balanced page trees dominate disk storage.',
            },
          ],
        },
        {
          id: 'btree-vs-bplustree',
          title: 'B-Tree vs. B+Tree: Routing Above, Linked Data Below',
          subtitle:
            'Nearly every relational database uses a B+Tree rather than a classic B-Tree — because separating routing from data maximizes fanout and unlocks fast range scans.',
          tag: 'Core Abstraction',
          fragments: 3,
          takeaway:
            'B+Trees store values/RIDs ONLY in leaf pages and chain leaves horizontally — giving maximum internal fanout, uniform lookup depth, and sequential range scans.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BTreeVsBPlusTreeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Internal (Routing) Nodes</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Hold <strong>only</strong> sorted <em>separator keys</em> and child <code>page_id</code> pointers. Zero row payloads ⇒ maximum <strong>fanout</strong> and minimum tree height.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Leaf Nodes + Sibling Chain</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Hold <strong>every</strong> key paired with its RID (or full row), plus a horizontal <code>→</code> sibling pointer so <code>BETWEEN</code> and <code>ORDER BY</code> stream sequentially.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Balanced Invariant (Order M)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Every root-to-leaf path has identical length. Non-root nodes stay at least <strong>half full</strong> (≥ ⌈M/2⌉ children), preventing degenerate skew.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['B-Tree', 'B+Tree', 'internal node', 'leaf node', 'separator key', 'order M'],
          notes: (
            <>
              <p>
                People casually say “B-Tree index” in SQL (even PostgreSQL’s syntax is <code>USING btree</code>),
                but virtually every production relational engine (PostgreSQL, MySQL/InnoDB, SQLite, Oracle, SQL
                Server) actually implements a <strong>B+Tree</strong> variant.
              </p>
              <p>
                In a classic <strong>B-Tree</strong> (Bayer &amp; McCreight, 1972), each key appears once anywhere in
                the tree along with its data record or RID. While a lookup might occasionally stop early at an
                internal node, storing bulky values inside internal pages dramatically shrinks the number of keys
                that fit per page (shrinking fanout and increasing height). Worse, a range scan like{' '}
                <code>WHERE id BETWEEN 15 AND 50</code> must repeatedly walk back up to parent pages and descend
                into adjacent subtrees.
              </p>
              <p>
                A <strong>B+Tree</strong> of <strong>order M</strong> (where each internal node holds at most{' '}
                <MathFormula tex="M" /> child pointers and <MathFormula tex="M-1" /> separator keys) enforces three
                clean invariants:
              </p>
              <ol>
                <li>
                  <strong>Separation of routing and data:</strong> Internal nodes contain only separator keys and
                  child <code>page_id</code>s. All data pointers (RIDs) or full rows reside exclusively in leaf
                  pages.
                </li>
                <li>
                  <strong>Linked leaves:</strong> Leaf pages form a sorted singly- or doubly-linked list via
                  sibling pointers (<code>next_page_id</code> / <code>prev_page_id</code>), enabling forward and
                  reverse range scans without re-traversing upper levels.
                </li>
                <li>
                  <strong>Strict height balance:</strong> Every leaf sits at the exact same depth from the root,
                  guaranteed because the tree only grows taller by splitting the root.
                </li>
              </ol>
              <Callout kind="production" title="SQL Naming Quirks">
                PostgreSQL’s <code>CREATE INDEX ... USING btree</code> is actually a Lehman–Yao{' '}
                <strong>B+Tree</strong> (specifically a B-Link tree, covered in Topic 4.2). SQLite uses a B+Tree for
                standard <code>rowid</code> tables (rows stored exclusively in leaves), while using classic B-Tree
                internal payload storage for index B-trees and <code>WITHOUT ROWID</code> tables.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Modern B-Tree Techniques',
              authors: 'Goetz Graefe',
              venue: 'Foundations and Trends in Databases',
              year: 2011,
              note: 'Definitive engineering monograph covering B+Tree layout, splits, latching, and compression.',
            },
          ],
        },
        {
          id: 'fanout-math-derivation',
          title: 'Fanout Math: 125 Million Rows in 3 Page Reads',
          subtitle:
            'Exponential growth in branching factor means a 3-level B+Tree spans a hundred million rows — and its top two levels fit easily inside RAM.',
          tag: 'Quantitative Model',
          takeaway:
            'With 8 KiB pages and 16-byte (key, page_id) entries, fanout F ≈ 500 ⇒ 500³ = 125M unclustered entries in 3 levels, and Levels 1–2 take just 3.91 MiB of buffer pool RAM.',
          visual: (
            <Derivation
              title="B+Tree Fanout, Height & Buffer Pool Residency (8 KiB Pages)"
              steps={[
                {
                  label: 'Usable routing bytes per 8 KiB internal page',
                  tex: 'B_{\\text{usable}} = 8192\\text{ B} - 192\\text{ B (header/special)} = 8000\\text{ B}',
                  note: 'Every page reserves a small page metadata header (recovery sequence number, flags, free-space offsets, sibling pointers) before storing sorted keys and child page_ids.',
                },
                {
                  label: 'Maximum fanout F for 8-byte BIGINT keys + 8-byte page_ids',
                  tex: 'F = \\left\\lfloor \\frac{8000\\text{ B}}{8\\text{ B (key)} + 8\\text{ B (page\\_id)}} \\right\\rfloor = 500\\text{ children / page}',
                  note: 'A single 8 KiB internal page routes across 500 child pages (499 separator keys + 500 child pointers).',
                },
                {
                  label: 'Total unclustered leaf entries indexed at height h = 3 (16 B/entry)',
                  tex: '\\text{Max capacity} = 500^3 = 125{,}000{,}000 \\quad (\\text{at } 69\\%\\text{ avg fill: } 345^3 \\approx 41\\text{M};\\; h=4 \\Rightarrow 14.1\\text{B})',
                  note: 'Assumes 16 B unclustered leaf entries (8 B key + 8 B RID). Clustered InnoDB leaves storing 200–500 B full rows hold ~16–40 rows/leaf (~4M–10M rows at h=3). Real trees under random inserts average ~ln(2) ≈ 69% fill (Yao 1978).',
                },
                {
                  label: 'Buffer pool RAM needed to cache ALL internal routing pages (Levels 1 & 2)',
                  tex: '\\text{RAM}_{\\text{internal}} = (1 + 500) \\times 8\\text{ KiB} = 4{,}008\\text{ KiB} = 3.91\\text{ MiB}',
                  note: 'Dividing 4,008 KiB by 1,024 gives just 3.91 MiB of buffer pool for the entire routing skeleton! Point lookups hit L1 and L2 in nanoseconds in RAM and need at most 1 cold disk read for the leaf.',
                },
              ]}
            />
          ),
          terms: ['fanout', 'page occupancy', 'buffer pool residency'],
          notes: (
            <>
              <p>
                This four-line calculation explains why B+Trees have dominated database storage for over 45 years.
                Because height grows as <MathFormula tex="\log_F N" /> and <MathFormula tex="F" /> sits in the
                hundreds, tree height is effectively a tiny constant (3 or 4) across almost every OLTP dataset on
                Earth.
              </p>
              <p>
                Even more important is the <strong>memory skew between internal pages and leaf pages</strong>. In a
                height-3 tree with <MathFormula tex="F = 500" />, internal nodes account for only{' '}
                <MathFormula tex="501 / 250{,}501 \approx 0.2\%" /> of the index’s pages. Because every single
                query traverses the root and Level 2, the buffer pool’s replacement policy (Chapter 3: Clock /
                LRU-K) keeps those 3.91 MiB permanently hot in RAM.
              </p>
              <Callout kind="pitfall" title="Wide Keys Kill Fanout Exponentially">
                Suppose someone indexes a 256-byte URL or composite string key instead of an 8-byte integer. Now
                each internal entry costs ~264 bytes, collapsing fanout from 500 down to{' '}
                <MathFormula tex="\lfloor 8000 / 264 \rfloor = 30" />! At <MathFormula tex="F = 30" />, indexing
                125M rows requires height <MathFormula tex="\lceil \log_{30}(1.25 \times 10^8) \rceil = 6" />{' '}
                instead of 3 — doubling lookup latency and inflating internal routing pages from 3.91 MiB to over
                1.1 GiB of RAM!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Ubiquitous B-Tree',
              authors: 'Douglas Comer',
              venue: 'ACM Computing Surveys (CSUR)',
              year: 1979,
            },
          ],
        },
        {
          id: 'worked-search-and-leaf-split',
          title: 'Worked Example (Order M=4): Search & Leaf Split',
          subtitle:
            'Tracing a tiny order-4 tree (max 3 keys per node) exposes the single most important distinction in B+Tree mutations: Copy Up vs. Push Up.',
          tag: 'Worked Walkthrough',
          fragments: 3,
          takeaway:
            'A leaf split COPIES the right leaf’s first key up to the parent (keeping the key in the leaf); an internal/root split PUSHES the middle key up (removing it from children).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <WorkedLeafSplitSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Step 1 · Root-to-Leaf Search</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      At internal node <code>[20 | 40]</code>: keys <code>&lt; 20</code> go left,{' '}
                      <code>[20, 40)</code> go middle, <code>≥ 40</code> go right. So <code>28</code> descends directly to <code>L2</code>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Step 2 · Leaf Split (Copy Up)</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <code>[20, 25, 28, 30]</code> splits into <code>L2 [20, 25]</code> and new{' '}
                      <code>L4 [28, 30]</code>. Stitch <code>L2 → L4 → L3</code> and <strong>copy</strong>{' '}
                      <code>28</code> into Root!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Step 3 · Root Split (Push Up)</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If Root itself overflows to 4 keys, split it into two internal nodes, <strong>push</strong>{' '}
                      the middle separator into a brand-new Root (do NOT duplicate it below) → height grows 2 → 3!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['leaf split', 'root split', 'copy up', 'push up'],
          notes: (
            <>
              <p>
                Walk through the left and right panels of the diagram step-by-step for an <strong>order-4 B+Tree</strong>{' '}
                (max <MathFormula tex="M = 4" /> child pointers and max <MathFormula tex="M - 1 = 3" /> keys per page):
              </p>
              <ol>
                <li>
                  <strong>Search for key <code>28</code>:</strong> Start at <code>Root [20 | 40]</code>. Because{' '}
                  <code>20 ≤ 28 &lt; 40</code>, follow the middle child pointer down to leaf{' '}
                  <code>L2 [20, 25, 30]</code>.
                </li>
                <li>
                  <strong>Insert &amp; overflow:</strong> Inserting <code>28</code> in sorted order produces{' '}
                  <code>[20, 25, 28, 30]</code> (4 keys &gt; max 3). Allocate a new leaf <code>L4</code>, keep the
                  lower half <code>[20, 25]</code> in <code>L2</code>, move the upper half <code>[28, 30]</code> into{' '}
                  <code>L4</code>, and stitch the leaf linked list: <code>L2 → L4 → L3</code>.
                </li>
                <li>
                  <strong>Copy <code>28</code> up to Root:</strong> Insert separator <code>28</code> and pointer{' '}
                  <code>L4</code> into <code>Root</code>, yielding <code>Root [20 | 28★ | 40]</code> (3 keys ≤ max 3,
                  so splitting stops here!).
                </li>
              </ol>
              <p>
                Why does a <strong>leaf split</strong> <em>copy</em> the separator key up, whereas an{' '}
                <strong>internal split</strong> <em>pushes</em> the middle key up?
              </p>
              <ul>
                <li>
                  <strong>Leaf split (Copy Up):</strong> Remember the B+Tree invariant — <em>every</em> real data
                  entry must exist in the leaf linked list! If you moved <code>28</code> out of leaf{' '}
                  <code>L4</code> into the root, a range scan walking leaf-to-leaf would skip row <code>28</code>{' '}
                  and lose its RID. Therefore <code>28</code> stays in <code>L4</code> while a <em>routing copy</em>{' '}
                  is inserted into the parent.
                </li>
                <li>
                  <strong>Internal split (Push Up):</strong> Internal nodes store pure routing signposts, not rows.
                  Splitting an overflowing internal node <code>[20, 28, 40, 55]</code> with 5 child pointers into
                  left <code>[20, 28]</code> (3 children) and right <code>[55]</code> (2 children) leaves{' '}
                  <code>40</code> as the exact boundary between left’s rightmost subtree and right’s leftmost
                  subtree — so <code>40</code> is promoted up to the parent (or a brand-new root) without remaining
                  in either child.
                </li>
              </ul>
              <Callout kind="invariant" title="Trees Grow Only at the Root">
                Because splits propagate upward and height increases <em>only</em> when the root splits into two
                children beneath a new root, every leaf in a B+Tree automatically gains +1 depth simultaneously.
                The tree can never become unbalanced on one branch.
              </Callout>
            </>
          ),
        },
        {
          id: 'worked-root-split-push-up',
          title: 'Worked Example (Order M=4): Internal & Root Split — Push Up',
          subtitle:
            'Continuing from our leaf split: inserting 55 overflows Leaf L3 AND overflows the full Root — demonstrating Push Up and how B+Trees grow strictly balanced.',
          tag: 'Worked Walkthrough',
          fragments: 2,
          takeaway:
            'Internal/root splits PUSH the middle separator up (removing it from both child internal nodes) and allocate a new Root — increasing every leaf’s depth simultaneously from 2 to 3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <WorkedRootSplitSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Leaf Split = COPY UP (Data Lives in Leaves)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      When <code>L3 [40, 50, 55, 60]</code> splits into <code>L3 [40, 50]</code> +{' '}
                      <code>L5 [55, 60]</code>, key <strong>55 MUST remain in L5</strong> so range scans walking
                      leaves never lose row 55 — we <em>copy</em> 55 up to the parent.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Internal / Root Split = PUSH UP (Pure Signposts)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      When Root <code>[20, 28, 40, 55]</code> overflows, internal keys hold zero row data. Split
                      into <code>[20, 28]</code> (3 ptrs) and <code>[55]</code> (2 ptrs), and{' '}
                      <strong>push 40 out</strong> into New Root <code>[40]</code> → height 2 → 3!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['root split', 'internal split', 'push up', 'copy up', 'strict height balance'],
          notes: (
            <>
              <p>
                Continuing from the previous slide’s tree (<code>Root [20 | 28 | 40]</code>, where rightmost leaf{' '}
                <code>L3 [40, 50, 60]</code> is already full at 3/3 keys), trace inserting <code>55</code> across
                both panels:
              </p>
              <ol>
                <li>
                  <strong>Descend &amp; split Leaf <code>L3</code> (Copy Up):</strong> Because <code>55 ≥ 40</code>, the
                  search routes to <code>L3</code>. Adding <code>55</code> yields <code>[40, 50, 55, 60]</code> (4/3
                  keys → overflow!). Split <code>L3</code> into <code>L3 [40, 50]</code> and new{' '}
                  <code>L5 [55, 60]</code>, stitch <code>L3 → L5</code>, and <strong>copy</strong> <code>55</code>{' '}
                  up into the parent Root.
                </li>
                <li>
                  <strong>Overflowing Root <code>[20, 28, 40, 55]</code> (5 child pointers!):</strong> Now the Root
                  itself holds 4 keys (&gt; max 3) and 5 child pointers <code>[L1, L2, L4, L3, L5]</code>.
                </li>
                <li>
                  <strong>Split Root &amp; Push <code>40</code> Up:</strong> Pick middle key <code>40</code> (index 2).
                  Everything before <code>40</code> becomes <code>Int L [20, 28]</code> (3 pointers{' '}
                  <code>L1, L2, L4</code>); everything after <code>40</code> becomes <code>Int R [55]</code> (2
                  pointers <code>L3, L5</code>); and <code>40</code> is <strong>pushed out</strong> into a brand-new{' '}
                  <code>New Root [40]</code>.
                </li>
              </ol>
              <p>
                This resolves the #1 confusion engineers hit when recalling B+Trees:{' '}
                <strong>
                  <code>55</code> stays in leaf <code>L5</code> (Copy Up), while <code>40</code> disappears from Level 2
                  internal nodes (Push Up)
                </strong>{' '}
                — yet key <code>40</code>’s actual data entry still lives safely inside leaf <code>L3</code>!
              </p>
              <Callout kind="invariant" title="Uniform Depth Guarantee">
                Notice how every single leaf (<code>L1</code> through <code>L5</code>) sits at exact depth 3 after
                the root split. Because a B+Tree grows taller <em>only</em> at the root (never by hanging an extra
                level off one leaf), worst-case lookup depth never drifts from{' '}
                <MathFormula tex="O(\log_F N)" />.
              </Callout>
            </>
          ),
        },
        {
          id: 'delete-borrow-merge-lazy',
          title: 'Delete, Borrowing & Merging — and Why Real DBs Stay Lazy',
          subtitle:
            'Textbook B+Trees rebalance underfull nodes immediately; production engines deliberately avoid eager merges to prevent write thrashing.',
          tag: 'Mutations & Reality',
          fragments: 2,
          takeaway:
            'Textbook delete restores ≥50% occupancy via sibling borrowing or merging, but real databases mostly mark tuples dead lazily and reclaim empty pages asynchronously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DeleteBorrowMergeSvg />
              <Fragment index={1}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                  <div>
                    <strong>Why Production Engines Prefer Lazy Deletion:</strong> Eager merging causes{' '}
                    <strong>split–merge oscillation</strong> (“yo-yo thrashing” when pages hover around 50% fill)
                    and requires latching parent + sibling pages simultaneously on hot delete paths.
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                  <div>
                    <strong>Reclaiming Space Safely:</strong> PostgreSQL and InnoDB mark deleted entries dead
                    in-place and recycle completely empty pages later via background{' '}
                    <code>VACUUM</code> (dead-row reclaimer) / purge threads — plus PG 14+ cleans dead duplicates
                    right before a page split!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['underflow', 'borrowing', 'merging', 'lazy deletion', 'index bloat', 'bottom-up index deletion'],
          notes: (
            <>
              <p>
                Walk through the two textbook rebalancing cases in an order-4 leaf (max 3 keys, minimum{' '}
                <MathFormula tex="\lceil (4-1)/2 \rceil = 2" /> keys) after deleting key <code>15</code> drops{' '}
                <code>L1 [10, 15]</code> to <code>L1 [10]</code> (underflow: 1 &lt; min 2):
              </p>
              <ul>
                <li>
                  <strong>Remedy A — Borrow (Redistribute):</strong> Right sibling <code>L2 [20, 25, 30]</code> has 3
                  keys (strictly above minimum 2). Move <code>20</code> into <code>L1 [10, 20]</code>, leaving{' '}
                  <code>L2 [25, 30]</code>, and update the parent separator from <code>20</code> to <code>L2</code>’s
                  new smallest key <code>25</code>. Zero pages are freed and the parent’s key count does not change.
                </li>
                <li>
                  <strong>Remedy B — Merge (Coalesce):</strong> If sibling <code>L2 [20, 25]</code> is already at
                  minimum occupancy (2 keys), borrowing would make <code>L2</code> underflow. Instead, coalesce{' '}
                  <code>L1 [10]</code> and <code>L2 [20, 25]</code> into <code>L1 [10, 20, 25]</code>, free page{' '}
                  <code>L2</code>, and delete separator <code>20</code> from the parent (which can cascade up to the
                  root!).
                </li>
              </ul>
              <p>
                In real multi-core databases, strict immediate merging creates two serious headaches:
              </p>
              <ol>
                <li>
                  <strong>Split–merge thrashing:</strong> Imagine a workload alternating inserts and deletes at the
                  boundary of a page. Merging two pages only to immediately split them again 10 milliseconds later
                  burns disk writes and write-ahead log bandwidth for zero net benefit.
                </li>
                <li>
                  <strong>Concurrency complexity:</strong> Merging requires acquiring exclusive latches on the
                  underflowing leaf, its sibling, <em>and</em> the parent page simultaneously — risking deadlocks
                  against top-down searches (Topic 4.2).
                </li>
              </ol>
              <p>
                <strong>PostgreSQL 14+ Bottom-Up Index Deletion:</strong> When a B+Tree leaf page is about to split
                due to repeated updates to the same logical row (generating dead tuple pointers in unclustered
                indexes), PostgreSQL 14+ runs a lightweight <em>bottom-up deletion pass</em> targeted at duplicate
                keys on that page — reclaiming dead entries just in time to avoid an unnecessary page split and
                cutting index bloat dramatically!
              </p>
              <Callout kind="pitfall" title="Index Bloat from Lazy Deletion">
                Because PostgreSQL only recycles a B+Tree leaf page when it becomes <em>completely empty</em> (0
                live keys), a table that grows to 100M rows and then deletes 95% of random keys can leave behind a
                sparse, “bloated” index where thousands of pages each hold just 1–2 surviving keys! That is why
                database engineers periodically monitor index bloat and run <code>REINDEX CONCURRENTLY</code> or{' '}
                <code>pg_repack</code>.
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
          id: 'check-fanout-collapse',
          title: 'Retrieval Check: Diagnosing a Sudden Index Slowdown',
          subtitle: 'Apply fanout math to a real schema design mistake.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Table: events (100,000,000 rows, 8 KiB index pages). Team A indexes an 8-byte BIGINT event_id. Team B replaces it with a 256-byte VARCHAR composite token as the indexed key."
              prompt="What is the primary structural consequence inside the B+Tree when key width jumps from 8 bytes to 256 bytes?"
              options={[
                {
                  id: 'a',
                  label: 'Internal page fanout collapses by ~16×, increasing tree height and exploding internal-node RAM usage',
                  detail: 'Each internal entry grows from ~16 B to ~264 B, shrinking F from ~500 down to ~30.',
                },
                {
                  id: 'b',
                  label: 'Tree height stays 3 because B+Trees automatically store long keys in the heap',
                  detail: 'Only leaf pages grow wider; internal nodes remain 16 B per entry.',
                },
                {
                  id: 'c',
                  label: 'Range scans stop working because VARCHAR keys cannot be linked in leaf sibling lists',
                  detail: 'String keys force the storage engine to fall back to a hash index.',
                },
                {
                  id: 'd',
                  label: 'Leaf splits stop copying keys up and start pushing them up to save space',
                  detail: 'B+Trees drop leaf keys when keys exceed 128 bytes.',
                },
              ]}
              correctId="a"
              explanation="Internal nodes must store separator keys to route searches. Growing each key from 8 B to 256 B shrinks fanout F from ~500 to ~30 (8000 / 264), pushing height from 3 to 6 for 100M rows and inflating the internal routing levels from ~4 MiB to >1 GiB of buffer pool RAM — causing far more cache misses and disk I/Os per lookup."
            />
          ),
          notes: (
            <>
              <p>
                The core invariant is the fanout equation{' '}
                <MathFormula tex="F = \lfloor B_{\text{usable}} / (k + p) \rfloor" />: internal routing pages must
                store separator keys alongside child pointers to route descending searches. Widening the key{' '}
                <MathFormula tex="k" /> from 8 bytes to 256 bytes shrinks fanout by ~16× (from ~500 to ~30), pushing
                100M-row tree height from 3 to 6 and exploding internal routing RAM from ~3.91 MiB to over 1 GiB —
                evicting hot upper pages and multiplying random disk reads.
              </p>
              <p>
                Why the distractors fail: <strong>(b)</strong> is false because B+Trees cannot offload internal
                separator keys to the heap (doing so would require extra random heap I/Os at every tree level);{' '}
                <strong>(c)</strong> is false because B+Tree leaf sibling chains link any lexicographically ordered
                type, including <code>VARCHAR</code>; and <strong>(d)</strong> is false because leaf splits always{' '}
                <em>copy</em> keys up regardless of byte width so leaf scans remain complete. Even when strings are
                unavoidable, modern engines apply <strong>suffix truncation</strong> inside internal nodes (Topic
                4.2.3) to keep separator prefixes short, though random high-entropy tokens defeat prefix sharing.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bplus-tree-lab-and-layouts',
      number: '4.1.2',
      title: 'Interactive B+Tree Lab, Physical Layouts & Access Paths',
      depth: 'mechanism',
      summary:
        'Hands-on order-4 B+Tree simulator (splits, search, lazy deletion), clustered (InnoDB) vs. heap + TID (PostgreSQL) layouts, UUIDv4 vs. UUIDv7, covering indexes, HOT, composite prefixes, and page internals / bulk loading / online builds.',
      prerequisites: ['Section 4.1.1: B+Tree fanout, leaf splits, root splits, sibling links'],
      terms: [
        'clustered index',
        'unclustered index',
        'double lookup',
        'TID (ctid)',
        'UUIDv4 fragmentation',
        'UUIDv7',
        'covering index',
        'INCLUDE columns',
        'Index-Only Scan',
        'HOT (Heap-Only Tuples)',
        'composite index',
        'leftmost-prefix rule',
        'B-Tree Skip Scan',
        'bottom-up bulk loading',
        'CREATE INDEX CONCURRENTLY',
      ],
      slides: [
        {
          id: 'interactive-bplus-tree-lab',
          title: 'Interactive Lab: Order-4 B+Tree Simulator',
          subtitle:
            'Insert keys to watch Leaf Splits (Copy Up) and Root Splits (Push Up, Height 2 → 3), trace search paths, and trigger Lazy Deletion tombstones.',
          tag: 'Interactive Lab',
          takeaway:
            'Every leaf split copies a separator up, every root split pushes a separator up to grow height uniformly across all leaves, and lazy deletes tombstone entries in-place.',
          visual: <BPlusTreeLab initialMode="standard" enableBLink={false} />,
          terms: ['leaf split', 'root split', 'copy up', 'push up', 'lazy deletion'],
          notes: (
            <>
              <p>
                Use this order-4 simulator (maximum 3 keys per node) to verify every B+Tree invariant visually:
              </p>
              <ol>
                <li>
                  Click <strong>+28 (Leaf Split)</strong>: watch leaf <code>P3 [20, 25, 30]</code> overflow, split
                  into <code>P3 [20, 25]</code> and <code>P5 [28, 30]</code>, stitch the leaf pointer{' '}
                  <code>P3 → P5 → P4</code>, and <strong>copy</strong> separator <code>28</code> up into root{' '}
                  <code>P1</code>.
                </li>
                <li>
                  Click <strong>+55 (Root Split 2→3)</strong>: inserting <code>55</code> splits leaf{' '}
                  <code>P4</code>, which copies <code>55</code> into an already-full root <code>P1</code>! Root{' '}
                  <code>P1</code> then splits and <strong>pushes</strong> <code>40</code> up into a brand-new root{' '}
                  <code>P8</code> — growing tree height cleanly from 2 to 3 along path{' '}
                  <code>P8 → P7 → P6</code>.
                </li>
                <li>
                  Click <strong>Del 25 (Tombstone)</strong>: observe how real engines flag dead tuples in-place
                  without immediately borrowing or merging sibling pages.
                </li>
              </ol>
              <Callout kind="production" title="Coming Up in Section 4.2.2">
                Once we introduce physical page latches and the Lehman–Yao B-Link concurrency protocol in Section
                4.2.2, we will unlock this simulator’s <strong>B-Link High Key</strong> mode to interactively test
                uncommitted half-splits and horizontal right-chasing!
              </Callout>
            </>
          ),
        },
        {
          id: 'clustered-vs-heap-and-uuid',
          title: 'Clustered (InnoDB) vs. Heap + TID (PostgreSQL) & the UUIDv4 Trap',
          subtitle:
            'What a B+Tree leaf points to — full row, Primary Key, or physical heap TID — dictates write amplification (extra disk writes per logical update) and PK choice.',
          tag: 'Physical Layout',
          fragments: 3,
          takeaway:
            'InnoDB secondary indexes store the Primary Key (double lookup + UUIDv4 bloat catastrophe); PostgreSQL indexes store a 6-byte physical heap TID (1-hop read, write-amplified moves).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ClusteredVsHeapSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">InnoDB Clustered PK (Primary Key)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Table rows <em>are</em> the Primary Key (PK) B+Tree leaves. PK range scans are sequential, but
                      secondary lookups probe <strong>two</strong> B+Trees (Secondary → PK).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">PostgreSQL Heap + TID (Tuple ID)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      All indexes store a direct 6-byte physical <strong>Tuple Identifier</strong> (<code>ctid</code>{' '}
                      = <code>(block, offset)</code>) to an unsorted heap page: 1-hop reads, but row moves update{' '}
                      <em>every</em> index.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">UUIDv4 vs. UUIDv7 (PG 18!)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>UUID</strong> (128-bit Universally Unique Identifier): random <strong>UUIDv4</strong>{' '}
                      scatters inserts (~50% fill, random splits). Time-ordered <strong>UUIDv7</strong> (native{' '}
                      <code>uuidv7()</code> in PostgreSQL 18!) appends cleanly to the rightmost leaf!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['clustered index', 'unclustered index', 'double lookup', 'TID', 'UUIDv4', 'UUIDv7', 'write amplification'],
          notes: (
            <>
              <p>
                A B+Tree leaf maps a search key to a payload — and the two dominant open-source relational
                databases made opposite architectural choices for that payload:
              </p>
              <ul>
                <li>
                  <strong>MySQL InnoDB (Clustered Index / Index-Organized Table):</strong> Every table{' '}
                  <em>must</em> have a Primary Key B+Tree whose leaf pages contain the entire table row. Why do
                  InnoDB secondary indexes store the <strong>Primary Key</strong> instead of a physical{' '}
                  <code>(page_id, slot_num)</code>? Because whenever the PK B+Tree splits a leaf page, half the
                  rows move to a new <code>page_id</code>! Storing the logical PK in secondary indexes means
                  splitting a clustered leaf never forces InnoDB to update any secondary index — at the cost of a{' '}
                  <strong>double lookup</strong> on secondary reads and duplicating the PK bytes in every secondary
                  index.
                </li>
                <li>
                  <strong>PostgreSQL (Heap File + Unclustered Indexes):</strong> Rows live in an unsorted slotted
                  heap file, and every index (even the Primary Key!) maps <code>key → ctid</code> (a 6-byte
                  Tuple Identifier: 4-byte <code>block_num</code> + 2-byte <code>offset_num</code>). Secondary
                  lookups jump straight to the heap page in 1 hop and stay compact regardless of PK width — but any
                  update that relocates a row to a new heap page must insert new entries into <em>all</em> indexes.
                </li>
              </ul>
              <Callout kind="pitfall" title="The UUIDv4 Fragmentation Catastrophe in InnoDB">
                Using a random 128-bit <code>UUIDv4</code> (or 36-byte ASCII UUID string!) as an InnoDB Primary
                Key causes a triple disaster: (1) every insert lands in a random leaf page across the entire table,
                destroying buffer pool locality and forcing random disk reads just to insert; (2) mid-page splits
                leave leaves ~50–69% full instead of InnoDB’s ~94% sequential-append fill factor; and (3) every
                secondary index bloats by 16–36 bytes per row because it embeds the PK. If you need globally unique
                IDs, prefer time-ordered <strong>UUIDv7</strong> (RFC 9562 — built natively into PostgreSQL 18 as{' '}
                <code>uuidv7()</code>!) or <strong>ULID</strong> stored as 16-byte binary (<code>BINARY(16)</code>{' '}
                / native <code>uuid</code>).
              </Callout>
              <Callout kind="production" title="Staff+ Nuance: Rightmost-Leaf Contention on Monotonic Keys">
                While monotonic <code>BIGINT</code> or <code>UUIDv7</code> keys eliminate random leaf splits and
                keep buffer-pool hit rates near 100%, extreme multi-core insert rates (tens of thousands of
                concurrent inserts/sec into one table) funnel every writer onto the single{' '}
                <strong>rightmost leaf page</strong>, creating exclusive page-latch contention (Section 4.2.2).
                Engines mitigate this with rightmost-page insertion fastpaths (InnoDB/PostgreSQL); at massive scale,
                architects spread the hot edge via <strong>hash partitioning</strong> or a small shard-prefix byte
                before the monotonic timestamp.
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
          id: 'covering-indexes-and-hot',
          title: 'Covering Indexes (INCLUDE), Index-Only Scans & PostgreSQL HOT',
          subtitle:
            'Two surgical storage optimizations that eliminate random heap reads on SELECTs and eliminate index write amplification on UPDATEs.',
          tag: 'Access Optimization',
          fragments: 2,
          takeaway:
            'INCLUDE columns let queries finish entirely inside index leaves (Index-Only Scans) without bloating internal routing pages; PostgreSQL HOT avoids ALL index writes on non-indexed in-page updates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HotAndCoveringSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Covering Index &amp; INCLUDE (Read Win)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <code>CREATE INDEX idx ON orders (user_id) INCLUDE (total, status);</code>
                      <br />
                      Non-key <code>INCLUDE</code> columns are stored <strong>only in leaf pages</strong> — internal
                      routing pages stay narrow (high fanout!), yet queries projecting <code>total, status</code>{' '}
                      run an <strong>Index-Only Scan</strong> with 0 heap fetches!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">PostgreSQL HOT — Heap-Only Tuples (Write Win)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Because PostgreSQL keeps old row versions for concurrent readers (<strong>MVCC</strong> =
                      Multi-Version Concurrency Control, Ch. 6), an <code>UPDATE</code> writes a new tuple version at
                      a new TID. With <strong>Heap-Only Tuples (HOT)</strong>, if no indexed column changed and the
                      same heap page has reserved space (<code>fillfactor &lt; 100</code> = % filled on insert),
                      PostgreSQL chains <code>old → new</code> inside that page — <strong>0 index writes!</strong>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['covering index', 'INCLUDE', 'Index-Only Scan', 'HOT (Heap-Only Tuples)', 'fillfactor'],
          notes: (
            <>
              <p>
                <strong>Covering Indexes &amp; Index-Only Scans:</strong> Fetching 1,000 matching rows through an
                unclustered index can trigger up to 1,000 random heap page reads. If all columns required by the
                query (<code>SELECT</code>, <code>WHERE</code>, <code>ORDER BY</code>) already live in the index
                leaf, the engine performs an <strong>Index-Only Scan</strong> and skips the heap entirely. Using{' '}
                <code>INCLUDE (col)</code> (PostgreSQL 11+, SQL Server) is strictly superior to appending{' '}
                <code>col</code> to the key list when you never search or sort on <code>col</code>, because{' '}
                <code>INCLUDE</code> columns are omitted from internal routing nodes — preserving fanout.
              </p>
              <p>
                <strong>PostgreSQL Visibility Map Nuance:</strong> Because PostgreSQL stores row visibility
                metadata (whether a row version is committed and visible to your query) on the heap page rather
                than inside the B+Tree leaf, an Index-Only Scan first checks a tiny per-table bitmap called the{' '}
                <strong>Visibility Map</strong> (1 bit per 8 KiB heap page). If a page’s “all-visible” bit is set
                (maintained by <code>VACUUM</code>), PostgreSQL skips the heap completely; otherwise it falls back
                to checking the heap page.
              </p>
              <Callout kind="production" title="Tuning fillfactor to Unlock HOT">
                By default, PostgreSQL fills heap pages to <code>fillfactor = 100</code> (100% full), leaving no
                room on the same page for HOT updates! On update-heavy tables (such as counters, session states, or
                balances where an indexed <code>id</code> stays constant while a non-indexed <code>balance</code>{' '}
                changes constantly), lowering <code>ALTER TABLE t SET (fillfactor = 80)</code> reserves 20% free
                space per heap page — dramatically boosting HOT ratio and slashing index write amplification.
              </Callout>
            </>
          ),
        },
        {
          id: 'composite-index-leftmost-prefix',
          title: 'Composite Indexes & the Leftmost-Prefix Rule',
          subtitle:
            'A multi-column B+Tree sorts keys lexicographically like a phone book (Last Name, First Name, City) — which dictates which WHERE clauses can seek.',
          tag: 'Query Access Paths',
          fragments: 3,
          takeaway:
            'An index on (a, b, c) supports fast seeks on prefixes (a), (a, b), and (a, b, c) — stopping after the first range predicate! Follow ESR: Equality → Sort → Range.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                {/* Left: Lexicographically Sorted Leaf View */}
                <div className="panel-box">
                  <div className="panel-box-title">Leaf Key Order for INDEX (a, b, c)</div>
                  <div
                    className="mono"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: '0.25rem',
                      fontSize: '0.79rem',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--text-muted)', paddingBottom: 3 }}>a</div>
                    <div style={{ fontWeight: 700, color: 'var(--text-muted)', paddingBottom: 3 }}>b</div>
                    <div style={{ fontWeight: 700, color: 'var(--text-muted)', paddingBottom: 3 }}>c</div>
                    {[
                      { a: 1, b: 10, c: 2, hi: 'none' },
                      { a: 1, b: 20, c: 9, hi: 'none' },
                      { a: 5, b: 10, c: 3, hi: 'ok' },
                      { a: 5, b: 10, c: 8, hi: 'ok' },
                      { a: 5, b: 14, c: 1, hi: 'warn' },
                      { a: 5, b: 19, c: 3, hi: 'warn' },
                      { a: 9, b: 10, c: 4, hi: 'none' },
                    ].map((row, idx) => (
                      <div
                        key={idx}
                        style={{
                          gridColumn: '1 / -1',
                          display: 'grid',
                          gridTemplateColumns: 'repeat(3, 1fr)',
                          padding: '0.2rem 0.4rem',
                          borderRadius: 4,
                          background:
                            row.hi === 'ok'
                              ? 'var(--ok-soft)'
                              : row.hi === 'warn'
                              ? 'var(--warn-soft)'
                              : 'var(--bg-subtle)',
                          border:
                            row.hi === 'ok'
                              ? '1px solid var(--ok-border)'
                              : row.hi === 'warn'
                              ? '1px solid var(--warn-border)'
                              : '1px solid transparent',
                          fontWeight: row.hi !== 'none' ? 700 : 400,
                        }}
                      >
                        <span>{row.a}</span>
                        <span>{row.b}</span>
                        <span>{row.c}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Predicate Matching Rules */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ok)' }} className="mono">
                        ✓ WHERE a = 5 AND b = 10 ORDER BY c
                      </div>
                      <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                        Contiguous slice (green rows)! <code>a</code> and <code>b</code> are pinned equal, so{' '}
                        <code>c</code> is already strictly sorted — zero extra sort needed.
                      </div>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--warn)' }} className="mono">
                        ⚠ WHERE a = 5 AND b &gt; 10 AND c = 3
                      </div>
                      <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                        Seeks <code>(5, 10)</code>, then scans yellow rows — notice <code>c</code> goes{' '}
                        <code>1, 3</code> (unsorted across distinct <code>b</code> values!). Range stops prefix seek!
                      </div>
                    </div>
                  </Fragment>
                  <Fragment index={3} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--danger)' }} className="mono">
                        ✕ WHERE b = 10  (missing leading column a!)
                      </div>
                      <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                        <code>b = 10</code> is scattered under <code>a = 1, 5, 9</code>. Cannot single-seek — unless
                        leading <code>a</code> has tiny cardinality (<strong>PG 18 B-Tree Skip Scan</strong>!).
                      </div>
                    </div>
                  </Fragment>
                </div>
              </div>
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.81rem' }}>
                <strong>ESR Column Ordering Heuristic:</strong> Put <strong>E</strong>quality columns first,{' '}
                <strong>S</strong>ort (<code>ORDER BY</code>) columns second, and <strong>R</strong>ange columns (
                <code>&gt;</code>, <code>&lt;</code>, <code>BETWEEN</code>) last! (<strong>PG 18 Skip Scan</strong>{' '}
                can rescue omitted low-cardinality leading columns by probing each distinct <code>a</code> value.)
              </div>
            </div>
          ),
          terms: ['composite index', 'leftmost-prefix rule', 'ESR rule', 'B-Tree Skip Scan'],
          notes: (
            <>
              <p>
                A <strong>composite index</strong> on <code>(a, b, c)</code> stores tuple keys sorted first by{' '}
                <code>a</code>; ties in <code>a</code> are broken by <code>b</code>; ties in <code>(a, b)</code> are
                broken by <code>c</code>. Think of a printed phone book sorted by{' '}
                <code>(last_name, first_name)</code>:
              </p>
              <ul>
                <li>
                  Finding everyone with <code>last_name = 'Kim'</code> is instantaneous (binary search straight to
                  the contiguous <code>Kim</code> section).
                </li>
                <li>
                  Finding everyone with <code>first_name = 'Alex'</code> regardless of last name is impossible via
                  binary search because <code>Alex</code> is scattered across every letter A–Z!
                </li>
                <li>
                  Finding <code>last_name &gt; 'K' AND first_name = 'Alex'</code> can jump to <code>K</code>, but
                  once <code>last_name</code> varies (<code>Kim</code>, <code>Lee</code>, <code>Ng</code>…),{' '}
                  <code>first_name</code> resets on every last name and must be filtered row-by-row.
                </li>
              </ul>
              <Callout kind="production" title="Index Skip Scan Exception">
                Oracle, SQLite, and MySQL 8+ (and PostgreSQL 18) support an optimization called{' '}
                <strong>Index Skip Scan</strong> when the omitted leading column <code>a</code> has very few
                distinct values (e.g., <code>gender</code> or <code>is_active</code> with 2–5 values): the engine
                probes <code>(a=val_1, b=10)</code>, <code>(a=val_2, b=10)</code>, … in a loop. It helps only when
                the leading column has tiny cardinality — never rely on it when <code>a</code> has millions of
                distinct values.
              </Callout>
            </>
          ),
        },
        {
          id: 'page-internals-bulk-online-builds',
          title: 'Page Internals: Duplicates, Bulk Loading & Online Index Builds',
          subtitle:
            'Bridging Ch. 3 slotted pages to B+Tree binary search, tie-breaking duplicate keys, building indexes bottom-up, and deploying them online.',
          tag: 'Production Engineering',
          fragments: 3,
          takeaway:
            'B+Tree pages sort slot offsets for O(log₂ F) binary search, disambiguate duplicate keys via hidden (key, TID/PK), bulk-load bottom-up at ~90–100% fill, and build online via 2-phase scans.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Slotted Page &amp; Duplicate Keys
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.73rem',
                        background: 'var(--bg-subtle)',
                        padding: '0.45rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        border: '1px solid var(--border)',
                        marginBottom: '0.45rem',
                        lineHeight: 1.5,
                      }}
                    >
                      <div>Slot array sorted by key → O(log₂ F)</div>
                      <div style={{ color: 'var(--accent)', fontWeight: 700, marginTop: 2 }}>
                        Non-unique key stored as:
                      </div>
                      <div>("active", TID₁) &lt; ("active", TID₂)</div>
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Each B+Tree page is a <strong>Ch. 3 slotted page</strong> whose slot offsets stay sorted for
                      binary search (~9 steps for F=500). Engines append a hidden <code>TID</code> (PG) or{' '}
                      <code>PK</code> (InnoDB) tie-breaker so <em>every</em> entry is strictly unique!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Bottom-Up Bulk Loading
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.73rem',
                        background: 'var(--bg-subtle)',
                        padding: '0.45rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        border: '1px solid var(--border)',
                        marginBottom: '0.45rem',
                        lineHeight: 1.5,
                      }}
                    >
                      <div>1. Scan table → external sort (key, RID)</div>
                      <div>2. Stream leaves left → right (90% fill)</div>
                      <div style={{ color: 'var(--ok)', fontWeight: 700, marginTop: 2 }}>
                        3. Emit internal parents bottom-up!
                      </div>
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Inserting 100M unsorted rows top-down triggers millions of random page splits (~69% fill).{' '}
                      <strong>Bottom-up bulk loading</strong> sorts once and packs contiguous leaves at 90–100%
                      fill — 5–10× faster and ~30% smaller!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Online Builds (CONCURRENTLY)
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.73rem',
                        background: 'var(--bg-subtle)',
                        padding: '0.45rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        border: '1px solid var(--border)',
                        marginBottom: '0.45rem',
                        lineHeight: 1.5,
                      }}
                    >
                      <div>CREATE INDEX CONCURRENTLY ...</div>
                      <div>Pass 1: build snapshot (writes stay live!)</div>
                      <div style={{ color: 'var(--warn)', fontWeight: 700, marginTop: 2 }}>
                        Pass 2: catch up missed writes → VALID
                      </div>
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Plain <code>CREATE INDEX</code> blocks all table writes in PostgreSQL!{' '}
                      <code>CONCURRENTLY</code> runs a 2-phase scan without write locks — watch out: if it fails
                      mid-build, it leaves an <strong><code>INVALID</code></strong> index that still slows writes!
                    </div>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.81rem' }}>
                <strong>Production Checklist:</strong> Always check <code>pg_index.indisvalid = false</code> after a
                cancelled <code>CREATE INDEX CONCURRENTLY</code> — an <code>INVALID</code> index is ignored by
                queries yet still maintained on every <code>INSERT/UPDATE</code> until you <code>DROP INDEX</code>{' '}
                and rebuild!
              </div>
            </div>
          ),
          terms: [
            'slotted B+Tree page',
            'duplicate key tie-breaker',
            'bottom-up bulk loading',
            'CREATE INDEX CONCURRENTLY',
            'INVALID index',
          ],
          notes: (
            <>
              <p>
                Three operational details separate textbook B+Tree theory from safe production database engineering:
              </p>
              <ol>
                <li>
                  <strong>Inside a B+Tree page &amp; Duplicate Keys:</strong> Just like Chapter 3’s slotted heap
                  page, a B+Tree page stores a compact array of 2-byte line pointers (slot offsets) at the top of
                  the page pointing to variable-length key payloads packed from the bottom up. Keeping the slot
                  array in sorted key order lets the CPU run binary search in{' '}
                  <MathFormula tex="\lceil \log_2(500) \rceil = 9" /> comparisons without shifting bulky key bytes
                  on every insert! For non-unique indexes (e.g., <code>status = 'active'</code>), PostgreSQL 12+
                  treats the heap <code>TID</code> as a hidden trailing key column (<code>(key, TID)</code>), and
                  InnoDB appends the clustered <code>PK</code> — guaranteeing total key ordering, deterministic
                  splits across duplicate runs, and O(log N) deletes of a specific duplicate row.
                </li>
                <li>
                  <strong>Bottom-Up Bulk Loading:</strong> When you run <code>CREATE INDEX</code> on an existing
                  100M-row table, neither PostgreSQL nor InnoDB inserts rows one-by-one from the root. Instead they
                  extract all <code>(key, RID)</code> pairs, perform an external merge sort (Chapter 8), and stream
                  sorted leaf pages sequentially onto disk at default 90% fill (leaving 10% headroom for future
                  inserts), building parent routing pages bottom-up in a single pass.
                </li>
                <li>
                  <strong>Online Index Builds (PostgreSQL <code>CREATE INDEX CONCURRENTLY</code>):</strong> Taking
                  a <code>SHARE</code> lock on a busy production table blocks all <code>INSERT/UPDATE/DELETE</code>{' '}
                  traffic for minutes or hours. <code>CREATE INDEX CONCURRENTLY</code> registers the index metadata
                  first, waits for old transactions, builds the bulk-loaded tree in Pass 1 while concurrent writes
                  proceed, then runs Pass 2 to merge tuples written during Pass 1 before flipping{' '}
                  <code>indisvalid = true</code>. If Pass 2 hits a unique constraint violation or gets canceled,
                  PostgreSQL cannot roll back the catalog entry cleanly — leaving an <code>INVALID</code> zombie
                  index that must be dropped explicitly.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'PostgreSQL Documentation: Building Indexes Concurrently',
              authors: 'PostgreSQL Global Development Group',
              venue: 'PostgreSQL Official Docs',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-innodb-uuidv4',
          title: 'Retrieval Check: Production InnoDB Primary Key Incident',
          subtitle: 'Predict the physical storage impact before rolling out a schema migration.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A high-write MySQL InnoDB orders table (120M rows, 5 secondary indexes) migrates its Primary Key from auto-increment 8-byte BIGINT to a random 36-byte CHAR(36) UUIDv4 string."
              prompt="Which combination of failures will the SRE team observe immediately under sustained write traffic?"
              options={[
                {
                  id: 'a',
                  label: 'Random clustered leaf splits (~50% fill), buffer pool thrashing, AND ~3.3 GB+ extra bloat across each secondary index',
                  detail: 'InnoDB secondary indexes embed the PK, and random keys scatter inserts across the entire clustered tree.',
                },
                {
                  id: 'b',
                  label: 'Only the Primary Key index grows; the 5 secondary indexes stay identical in size because they store 6-byte physical TIDs',
                  detail: 'InnoDB decouples secondary indexes from the PK layout.',
                },
                {
                  id: 'c',
                  label: 'Writes speed up because spreading inserts randomly across leaves eliminates rightmost-leaf contention',
                  detail: 'Random writes always hit RAM in a clustered B+Tree.',
                },
                {
                  id: 'd',
                  label: 'Range scans on created_at become Index-Only Scans automatically because UUIDv4 embeds a timestamp',
                  detail: 'UUIDv4 is monotonically time-ordered.',
                },
              ]}
              correctId="a"
              explanation="In InnoDB, the table IS the Primary Key B+Tree and every secondary index stores the Primary Key as its row pointer. Switching from 8-byte monotonic BIGINT to 36-byte random UUIDv4 destroys rightmost-leaf append locality (causing random page reads, mid-leaf splits, and ~50% fill factor) AND adds 28 extra bytes per row to every one of the 5 secondary indexes (~3.36 GB raw bloat per secondary index before page overhead!)."
            />
          ),
          notes: (
            <>
              <p>
                The governing invariant in MySQL InnoDB is that <strong>the table is the Primary Key (PK) B+Tree</strong>,
                and every secondary index embeds the logical PK as its row pointer so clustered leaf splits never
                require rewriting secondary indexes. Switching from an 8-byte monotonic <code>BIGINT</code> to a
                random 36-byte <code>CHAR(36)</code> UUIDv4 breaks rightmost-leaf append locality (causing cold page
                reads, mid-leaf splits, and ~50% fill factor) while adding 28 bytes per row across all 5 secondary
                indexes (~3.36 GB raw bloat per secondary index before page overhead).
              </p>
              <p>
                Why the distractors fail: <strong>(b)</strong> confuses InnoDB with PostgreSQL’s heap + 6-byte{' '}
                <code>ctid</code> architecture; <strong>(c)</strong> mistakes random leaf scatter for free RAM hits
                (random keys thrash the buffer pool and trigger disk reads on every insert); and <strong>(d)</strong>{' '}
                confuses random UUIDv4 with time-ordered UUIDv7, and a PK index still cannot cover arbitrary{' '}
                <code>created_at</code> scans. In PostgreSQL, secondary indexes stay compact via <code>ctid</code>,
                though a random UUIDv4 PK index itself still suffers random splits compared to <code>BIGINT</code> or
                binary <code>UUIDv7</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
