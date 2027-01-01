import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { JoinExecutionLab } from './labs/JoinExecutionLab';

/* ============================================================
   Section 8.2.1 SVGs: Joins (Nested Loop, Grace Hash, Sort-Merge)
   ============================================================ */

function NestedLoopVariantsSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Simple Nested Loop Join, Block Nested Loop Join buffering B minus 2 outer pages, and Index Nested Loop Join probing a B+Tree"
    >
      {/* Card 1: Simple NLJ */}
      <rect x="8" y="10" width="256" height="208" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="136" y="31" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        1. Simple (Tuple) NLJ
      </text>
      <text x="136" y="45" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        1 tuple of R → full scan of S
      </text>
      <rect x="22" y="58" width="228" height="62" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="32" y="75" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        for each tuple r in R:
      </text>
      <text x="32" y="90" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        {'  '}for each tuple s in S:
      </text>
      <text x="32" y="105" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {'    '}if (r.cid == s.cid) emit
      </text>
      <rect x="22" y="130" width="228" height="74" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="136" y="149" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Cost: M + (pR · M) · N
      </text>
      <text x="136" y="167" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        M=200p, pR=100 rows/p, N=500p ⇒
      </text>
      <text x="136" y="182" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        10,000,200 page I/Os!
      </text>
      <text x="136" y="197" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Never used in production
      </text>

      {/* Card 2: Block NLJ */}
      <rect x="282" y="10" width="256" height="208" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="410" y="31" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        2. Block Nested Loop (BNLJ)
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Chunk of (B − 2) pages of R in RAM
      </text>
      <rect x="296" y="58" width="228" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <rect x="304" y="68" width="128" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="368" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        B−2 frames: R
      </text>
      <rect x="436" y="68" width="40" height="22" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="456" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">
        1: S
      </text>
      <rect x="480" y="68" width="38" height="22" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="499" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Out
      </text>
      <text x="410" y="108" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Scan S once per (B−2)-page chunk
      </text>

      <rect x="296" y="130" width="228" height="74" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="410" y="149" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        M + ⌈M / (B − 2)⌉ · N
      </text>
      <text x="410" y="167" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        M=200, N=500, B=52 ⇒
      </text>
      <text x="410" y="182" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        2,200 I/Os (4,500× better!)
      </text>
      <text x="410" y="197" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Works for any predicate (&lt;, ≠)
      </text>

      {/* Card 3: Index NLJ */}
      <rect x="556" y="10" width="256" height="208" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="684" y="31" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        3. Index Nested Loop (INLJ)
      </text>
      <text x="684" y="45" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Probe B+Tree index on Inner S
      </text>
      <rect x="570" y="58" width="228" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="684" y="77" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        for r in Outer R (e.g., 5 rows):
      </text>
      <text x="684" y="93" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'  '}B+Tree_Probe(S.idx, r.cid)
      </text>
      <text x="684" y="110" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        ~2–4 page reads per outer row
      </text>

      <rect x="570" y="130" width="228" height="74" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="684" y="149" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        M + |R| · C_probe
      </text>
      <text x="684" y="167" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        5 filtered rows × 3 I/Os ⇒
      </text>
      <text x="684" y="182" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~16 I/Os (never scans S!)
      </text>
      <text x="684" y="197" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Slow if |R| is huge (random I/O)
      </text>
    </svg>
  );
}

function GraceHashJoinSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Worked key-level trace of Grace Hash Join Phase 1 partitioning via h1(k) mod 2 to disk buckets and Phase 2 building and probing partition 0 in RAM via independent h2(k)"
    >
      <defs>
        <marker
          id="ghjArr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="29" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Worked Trace: Grace Hash Join (B = 3 Frames, Build R Exceeds RAM)
      </text>

      {/* Phase 1 Left: Input -> h1 -> Disk Partitions */}
      <rect x="22" y="42" width="380" height="172" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="212" y="60" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Phase 1: Partition R &amp; S with h₁(k) = k mod 2  [2(M+N)]
      </text>
      <rect x="34" y="70" width="166" height="44" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="86" fontSize="8.8" fontWeight="700" fill="var(--text)">
        R keys: [1, 2, 3, 4, 5, 6]
      </text>
      <text x="42" y="102" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        S keys: [2, 4, 6, 7]
      </text>

      <path d="M 200 92 L 226 92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ghjArr)" />

      <rect x="230" y="68" width="160" height="48" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="240" y="85" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Bucket 0 (even):
      </text>
      <text x="240" y="101" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        R₀=[2,4,6]  S₀=[2,4,6]
      </text>

      <rect x="230" y="124" width="160" height="48" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="240" y="141" fontSize="8.8" fontWeight="700" fontFamily="var(--purple)">
        Bucket 1 (odd):
      </text>
      <text x="240" y="157" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        R₁=[1,3,5]  S₁=[7]
      </text>

      <text x="212" y="196" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--text-secondary)">
        Invariant: R₀ can ONLY match S₀ (0 cross-bucket checks!)
      </text>

      {/* Arrow Phase 1 -> Phase 2 */}
      <path d="M 402 128 L 424 128" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ghjArr)" />

      {/* Phase 2 Right: Build & Probe with h2 */}
      <rect x="428" y="42" width="370" height="172" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="613" y="60" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Phase 2: Build &amp; Probe Each Bucket via h₂(k)  [M+N]
      </text>

      <rect x="442" y="70" width="342" height="58" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="452" y="87" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Step 2a — Load R₀=[2,4,6] into RAM hash table (uses h₂≠h₁):
      </text>
      <text x="452" y="103" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        slot[h₂(2)]→2 · slot[h₂(4)]→4 · slot[h₂(6)]→6
      </text>
      <text x="452" y="119" fontSize="8.8" fill="var(--text-secondary)">
        Stream S₀=[2,4,6] page-by-page → emits (2,2), (4,4), (6,6)!
      </text>

      <rect x="442" y="136" width="342" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="452" y="153" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Step 2b — Clear RAM, load R₁=[1,3,5], stream S₁=[7]:
      </text>
      <text x="452" y="169" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        h₂(7) misses [1,3,5] → 0 matches · Total I/O = 3(M+N)!
      </text>

      <text x="613" y="201" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--warn)">
        If any Rᵢ &gt; B−2 (skew): recursively re-partition (Rᵢ, Sᵢ) with h₃!
      </text>
    </svg>
  );
}

function SortMergeJoinSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Sort-Merge Join two-pointer sweep with duplicate-key backtracking and how combined Pass 1 merge-join drops cost from 5(M+N) to 3(M+N)"
    >
      <rect x="8" y="8" width="804" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="29" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Sort-Merge Join: Two-Pointer Duplicate Sweep &amp; The 5(M+N) → 3(M+N) Trick
      </text>

      {/* Left: Two-Pointer Sweep with Duplicate Backtracking */}
      <rect x="22" y="42" width="380" height="172" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="212" y="60" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        Two-Pointer Sweep (Duplicate Keys Need Mark &amp; Reset)
      </text>

      <text x="36" y="84" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Sorted R:  [ 1 ,  3ₐ ,  3_b ,  5 ]
      </text>
      <text x="36" y="104" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        Sorted S:  [ 2 ,  3ₓ ,  3ᵧ ,  4 ]
      </text>

      <rect x="34" y="118" width="356" height="84" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="44" y="135" fontSize="8.8" fill="var(--text)">
        1. Advance smaller pointer: <tspan fontFamily="var(--font-mono)">1 &lt; 2</tspan> (skip 1),{' '}
        <tspan fontFamily="var(--font-mono)">2 &lt; 3</tspan> (skip 2).
      </text>
      <text x="44" y="152" fontSize="8.8" fill="var(--text)">
        2. Match on <tspan fontFamily="var(--font-mono)" fontWeight="700">3</tspan>: <tspan fontWeight="700">mark</tspan> start of <tspan fontFamily="var(--font-mono)">3ₓ</tspan> in S!
      </text>
      <text x="44" y="169" fontSize="8.8" fill="var(--text)">
        3. Emit <tspan fontFamily="var(--font-mono)">(3ₐ,3ₓ),(3ₐ,3ᵧ)</tspan> → advance R to <tspan fontFamily="var(--font-mono)">3_b</tspan>.
      </text>
      <text x="44" y="186" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        4. Reset S to mark! Emit (3_b,3ₓ),(3_b,3ᵧ) → 4 pairs.
      </text>

      {/* Right: Naive 5(M+N) vs Combined 3(M+N) */}
      <rect x="418" y="42" width="380" height="172" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="608" y="60" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        How Combined Pass 1 Drops 5(M+N) → 3(M+N)
      </text>

      <rect x="432" y="72" width="352" height="54" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="442" y="89" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Naive Separate Sort + Merge:  4M + 4N + (M+N) = 5(M+N)
      </text>
      <text x="442" y="106" fontSize="8.8" fill="var(--text-secondary)">
        2-pass sort writes fully sorted R &amp; S to disk, then reads both
      </text>
      <text x="442" y="119" fontSize="8.8" fill="var(--text-secondary)">
        back a 3rd time just to run the two-pointer merge!
      </text>

      <rect x="432" y="134" width="352" height="68" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="442" y="151" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Combined Pass 1 Merge-Join:  2(M+N) + (M+N) = 3(M+N)
      </text>
      <text x="442" y="168" fontSize="8.8" fill="var(--text-secondary)">
        Pass 0 writes runs (2(M+N)). Pass 1 merges ALL runs of R &amp; S
      </text>
      <text x="442" y="182" fontSize="8.8" fill="var(--text-secondary)">
        simultaneously in RAM and emits joined pairs directly!
      </text>
      <text x="442" y="196" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Requires: ⌈M/B⌉ + ⌈N/B⌉ ≤ B − 1 input frames!
      </text>
    </svg>
  );
}

/* ============================================================
   Section 8.2.2 SVGs: Hash Table Internals, Radix & Bloom Pushdown
   ============================================================ */

function InMemoryHashTablesSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Chained Bucket hash tables with pointer chasing, Open Addressing with Linear Probing and Robin Hood displacement, and Salted or SwissTable 16-bit fingerprint tags"
    >
      {/* Card 1: Chained Buckets */}
      <rect x="8" y="10" width="256" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="136" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        1. Chained Buckets (Pointer Chase)
      </text>
      <rect x="24" y="44" width="224" height="96" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      {/* Directory Row 0 */}
      <rect x="32" y="52" width="44" height="20" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="54" y="65" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        dir[0]
      </text>
      <line x1="76" y1="62" x2="88" y2="62" stroke="var(--text-muted)" strokeWidth="1.2" />
      <rect x="90" y="52" width="40" height="20" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="110" y="65" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        k=12
      </text>
      <line x1="130" y1="62" x2="142" y2="62" stroke="var(--text-muted)" strokeWidth="1.2" />
      <rect x="144" y="52" width="40" height="20" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="164" y="65" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        k=44
      </text>

      {/* Directory Row 1 */}
      <rect x="32" y="78" width="44" height="20" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="54" y="91" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        dir[1]
      </text>
      <line x1="76" y1="88" x2="88" y2="88" stroke="var(--text-muted)" strokeWidth="1.2" />
      <rect x="90" y="78" width="40" height="20" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="110" y="91" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        null
      </text>

      {/* Directory Row 2 */}
      <rect x="32" y="104" width="44" height="20" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="54" y="117" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        dir[2]
      </text>
      <line x1="76" y1="114" x2="86" y2="114" stroke="var(--danger)" strokeWidth="1.3" />
      <rect x="88" y="104" width="38" height="20" rx="3" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="107" y="117" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        heap
      </text>
      <line x1="126" y1="114" x2="136" y2="114" stroke="var(--danger)" strokeWidth="1.3" />
      <rect x="138" y="104" width="38" height="20" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="157" y="117" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        k=18
      </text>
      <line x1="176" y1="114" x2="186" y2="114" stroke="var(--danger)" strokeWidth="1.3" />
      <rect x="188" y="104" width="38" height="20" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="207" y="117" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        k=90
      </text>

      <text x="136" y="135" textAnchor="middle" fontSize="8.4" fontWeight="600" fill="var(--danger)">
        2+ dependent DRAM misses per chain!
      </text>
      <rect x="24" y="148" width="224" height="56" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="34" y="166" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Poor CPU Cache Locality:
      </text>
      <text x="34" y="182" fontSize="8.8" fill="var(--text-secondary)">
        Linked-list nodes scatter across heap
      </text>
      <text x="34" y="196" fontSize="8.8" fill="var(--text-secondary)">
        pages; CPU stalls on every pointer hop.
      </text>

      {/* Card 2: Open Addressing + Robin Hood */}
      <rect x="282" y="10" width="256" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="410" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        2. Open Addressing + Robin Hood
      </text>
      <rect x="298" y="44" width="224" height="96" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="410" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Flat Contiguous Array (1 Cache Line = 64 B)
      </text>
      {[
        { idx: '0', k: '12', psl: 'd=0', hit: false },
        { idx: '1', k: '44', psl: 'd=1', hit: true },
        { idx: '2', k: '18', psl: 'd=0', hit: false },
        { idx: '3', k: '90', psl: 'd=1', hit: true },
      ].map((slot, i) => (
        <g key={slot.idx}>
          <rect
            x={308 + i * 52}
            y="72"
            width="48"
            height="42"
            rx="4"
            fill={slot.hit ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={slot.hit ? 'var(--accent)' : 'var(--border)'}
          />
          <text x={332 + i * 52} y="89" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            k={slot.k}
          </text>
          <text x={332 + i * 52} y="105" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
            {slot.psl}
          </text>
        </g>
      ))}
      <text x="410" y="130" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Linear probe scans slot+1, slot+2 in L1!
      </text>
      <rect x="298" y="148" width="224" height="56" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="308" y="166" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Robin Hood Caps Tail Probes:
      </text>
      <text x="308" y="182" fontSize="8.8" fill="var(--text-secondary)">
        Steals slot from &quot;rich&quot; key (small d)
      </text>
      <text x="308" y="196" fontSize="8.8" fill="var(--text-secondary)">
        to aid &quot;poor&quot; key (large probe distance d).
      </text>

      {/* Card 3: Salted / SwissTable Tags */}
      <rect x="556" y="10" width="256" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="684" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        3. Salted Tags / SwissTable SIMD
      </text>
      <rect x="572" y="44" width="224" height="96" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="684" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Metadata Byte / 16-bit Salt Tag Filter
      </text>
      <rect x="582" y="72" width="204" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="684" y="89" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        tags[16]: [A3 | 7F | 19 | E2 | ...]
      </text>
      <text x="684" y="114" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        1 SIMD cmp checks 16 tags at once!
      </text>
      <text x="684" y="130" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Rejects 99.6% misses without tuple read!
      </text>
      <rect x="572" y="148" width="224" height="56" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="582" y="166" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Used in DuckDB, HyPer &amp; Abseil:
      </text>
      <text x="582" y="182" fontSize="8.8" fill="var(--text-secondary)">
        Only dereference full tuple in DRAM
      </text>
      <text x="582" y="196" fontSize="8.8" fill="var(--text-secondary)">
        when the compact hash tag matches!
      </text>
    </svg>
  );
}

function RadixPartitioningSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Unpartitioned random hash table probing causing L3 cache and TLB misses versus Partitioned Radix Hash Join fitting each partition in L2 cache and TLB"
    >
      {/* Left: Unpartitioned */}
      <rect x="10" y="10" width="392" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="206" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Unpartitioned In-Memory Probe (Cache &amp; TLB Thrashing)
      </text>

      <rect x="28" y="46" width="356" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="206" y="64" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Single 256 MiB Hash Table in DRAM (exceeds L3 &amp; TLB!)
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect
          key={i}
          x={40 + i * 42}
          y="76"
          width="36"
          height="24"
          rx="3"
          fill={i === 1 || i === 5 || i === 6 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
          stroke={i === 1 || i === 5 || i === 6 ? 'var(--danger)' : 'var(--border)'}
        />
      ))}
      <text x="206" y="118" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Random probe → ~80 ns DRAM + TLB (page walk)!
      </text>

      <rect x="28" y="142" width="356" height="60" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="40" y="159" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Why Chained Buckets &amp; Unpartitioned Probing Hurt:
      </text>
      <text x="40" y="175" fontSize="8.8" fill="var(--text-secondary)">
        Probes jump randomly across 256 MiB, blowing L3 &amp; 64-entry
      </text>
      <text x="40" y="190" fontSize="8.8" fill="var(--text-secondary)">
        L1 dTLB (data page address cache) on every tuple.
      </text>

      {/* Right: Radix Partitioned + Open Addressing */}
      <rect x="418" y="10" width="392" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="614" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Partitioned Radix Hash Join + Open Addressing
      </text>

      <rect x="436" y="46" width="356" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="614" y="64" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Radix-Cluster into P = 1,024 L2-Resident Partitions (~256 KiB each)
      </text>
      {[
        { label: 'P0 (L2)', x: 448, active: true },
        { label: 'P1 (L2)', x: 534, active: false },
        { label: 'P2 (L2)', x: 620, active: false },
        { label: '... P1023', x: 706, active: false },
      ].map((p) => (
        <g key={p.label}>
          <rect
            x={p.x}
            y="76"
            width="76"
            height="26"
            rx="4"
            fill={p.active ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={p.active ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={p.active ? 1.6 : 1}
          />
          <text
            x={p.x + 38}
            y="93"
            textAnchor="middle"
            fontSize="8.8"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={p.active ? 'var(--ok)' : 'var(--text-muted)'}
          >
            {p.label}
          </text>
        </g>
      ))}
      <text x="614" y="118" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Each partition fits inside L2 cache (~4 ns) + TLB reach!
      </text>

      <rect x="436" y="142" width="356" height="60" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="448" y="159" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Multi-Pass Radix + Open Addressing Inside L2:
      </text>
      <text x="448" y="175" fontSize="8.8" fill="var(--text-secondary)">
        Route keys by low r radix bits (64 × 64 passes stay inside
      </text>
      <text x="448" y="190" fontSize="8.8" fill="var(--text-secondary)">
        the 64-entry L1 dTLB), then probe contiguously in L2!
      </text>
    </svg>
  );
}

function BloomFilterPushdownSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Bloom-filter semi-join pushdown from Hash Build side down into the Probe table scan rejecting 97 percent of non-matching rows early"
    >
      <defs>
        <marker
          id="bfArrOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="bfArrPur"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="204" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Bloom-Filter Semi-Join Pushdown (Sideways Information Passing)
      </text>

      {/* Top: Hash Join Node */}
      <rect x="290" y="40" width="240" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="410" y="57" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Hash Join (Build + Probe)
      </text>
      <text x="410" y="73" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Only 3% of Fact rows actually match!
      </text>

      {/* Left: Small Build Side */}
      <rect x="28" y="130" width="242" height="66" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="149" y="149" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Build Side: Customers (Filtered)
      </text>
      <text x="149" y="166" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        country = &apos;JP&apos; → 10,000 keys
      </text>
      <text x="149" y="183" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Builds Hash Table + 16 KiB Bloom
      </text>
      <path d="M 190 130 L 335 84" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#bfArrOk)" />

      {/* Sideways Bloom Filter Pushdown Arrow */}
      <path
        d="M 272 156 L 474 156"
        stroke="var(--purple)"
        strokeWidth="2.4"
        strokeDasharray="6 3"
        markerEnd="url(#bfArrPur)"
      />
      <rect x="290" y="128" width="174" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="377" y="146" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        16 KiB Bloom Filter (L1!)
      </text>
      <text x="377" y="162" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        + [min, max] pushed down
      </text>

      {/* Right: Huge Probe Side */}
      <rect x="480" y="122" width="314" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="637" y="141" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Probe Scan: Orders (1,000,000,000 rows)
      </text>
      <text x="637" y="158" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        1. Min/Max skips Parquet Row Groups
      </text>
      <text x="637" y="174" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Bloom rejects ~97% rows in L1!
      </text>
      <text x="637" y="189" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Only 30M candidates reach Hash Probe
      </text>

      <path d="M 600 122 L 485 84" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#bfArrOk)" />
      <text x="605" y="102" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        30M rows (33× less traffic!)
      </text>
    </svg>
  );
}

function HashAggSpillFlowSvg() {
  return (
    <svg
      viewBox="0 0 820 82"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Three-step PostgreSQL disk-based HashAggregate spill workflow: fill work_mem hash table, freeze and hash unseen keys to pgsql_tmp partitions, then re-read and aggregate each partition"
    >
      <defs>
        <marker
          id="haArr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>
      <rect x="6" y="4" width="808" height="74" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      <rect x="18" y="14" width="244" height="54" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="140" y="32" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        1. Fill RAM Table (≤ work_mem)
      </text>
      <text x="140" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Insert keys up to NDV (distinct) budget;
      </text>
      <text x="140" y="61" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        update sums in RAM while it fits.
      </text>

      <path d="M 264 41 L 284 41" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#haArr)" />

      <rect x="288" y="14" width="246" height="54" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="411" y="32" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--warn)">
        2. Freeze &amp; Spill New Keys to Disk
      </text>
      <text x="411" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Freeze RAM table, hash unseen keys
      </text>
      <text x="411" y="61" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        into spill partitions in pgsql_tmp.
      </text>

      <path d="M 536 41 L 556 41" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#haArr)" />

      <rect x="560" y="14" width="242" height="54" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="681" y="32" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--danger)">
        3. Re-Read &amp; Aggregate Batches
      </text>
      <text x="681" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Emit frozen RAM groups, then load
      </text>
      <text x="681" y="61" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        each spill batch into RAM (98× slower!).
      </text>
    </svg>
  );
}

/* ============================================================
   Section 8.2.3 SVGs: Morsel-Driven Parallelism & WCOJ
   ============================================================ */

function ExchangeVsMorselSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Classical Volcano Exchange static partitioning causing straggler stalls versus Morsel-Driven Parallelism dynamically stealing 100K-tuple NUMA-local morsels across all cores"
    >
      {/* Left: Volcano Exchange */}
      <rect x="10" y="10" width="392" height="216" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="206" y="30" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        Volcano Exchange (Static Partitioning, 1990)
      </text>
      <text x="206" y="44" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Fixed slices assigned upfront → skew creates stragglers
      </text>

      {[
        { core: 'Core 0', pct: 32, status: 'IDLE waiting...', tone: 'var(--text-faint)', fill: 'var(--accent)' },
        { core: 'Core 1', pct: 28, status: 'IDLE waiting...', tone: 'var(--text-faint)', fill: 'var(--accent)' },
        { core: 'Core 2', pct: 35, status: 'IDLE waiting...', tone: 'var(--text-faint)', fill: 'var(--accent)' },
        { core: 'Core 3', pct: 96, status: 'STRAGGLER (skewed!)', tone: 'var(--danger)', fill: 'var(--danger)' },
      ].map((c, idx) => {
        const y = 58 + idx * 30;
        return (
          <g key={c.core}>
            <text x="24" y={y + 15} fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.core}
            </text>
            <rect x="74" y={y + 2} width="208" height="18" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
            <rect x="74" y={y + 2} width={Math.round(2.08 * c.pct)} height="18" rx="3" fill={c.fill} opacity="0.82" />
            <text x="288" y={y + 15} fontSize="8.8" fontWeight="600" fill={c.tone}>
              {c.status}
            </text>
          </g>
        );
      })}

      <rect x="24" y="182" width="364" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="201" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--danger)">
        Barrier stalls on straggler; cross-thread Exchange queues add overhead.
      </text>

      {/* Right: Morsel-Driven Parallelism */}
      <rect x="418" y="10" width="392" height="216" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="614" y="30" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Morsel-Driven Parallelism (Leis et al., SIGMOD 2014)
      </text>
      <text x="614" y="44" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Dynamic work-stealing of ~100K-tuple NUMA-local morsels
      </text>

      {[
        { core: 'Core 0', blocks: [36, 40, 38, 42, 40], socket: 'NUMA 0' },
        { core: 'Core 1', blocks: [34, 42, 40, 38, 42], socket: 'NUMA 0' },
        { core: 'Core 2', blocks: [44, 34, 42, 40, 36], socket: 'NUMA 1' },
        { core: 'Core 3', blocks: [48, 44, 36, 34, 34], socket: 'NUMA 1' },
      ].map((c, idx) => {
        const y = 58 + idx * 30;
        let cx = 74 + 410;
        return (
          <g key={c.core}>
            <text x="432" y={y + 15} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.core}
            </text>
            {c.blocks.map((w, bIdx) => {
              const x = cx;
              cx += w + 3;
              return (
                <rect
                  key={bIdx}
                  x={x}
                  y={y + 2}
                  width={w}
                  height="18"
                  rx="3"
                  fill={idx < 2 ? 'var(--ok)' : 'var(--teal)'}
                  opacity={bIdx === 4 ? 0.65 : 0.88}
                />
              );
            })}
            <text x="706" y={y + 15} fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              {c.socket} ✓
            </text>
          </g>
        );
      })}

      <rect x="432" y="182" width="364" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="201" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--ok)">
        All cores finish together (~100% utilization) · Zero Exchange queues!
      </text>
    </svg>
  );
}

function ParallelHashJoinSvg() {
  return (
    <svg
      viewBox="0 0 820 148"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Three-phase Lock-Free Parallel Hash Join: thread-local build buffers, pipeline breaker barrier with disjoint partition directory construction, and read-only parallel probe"
    >
      <defs>
        <marker
          id="phjArr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="6" width="804" height="136" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Phase 1 */}
      <rect x="20" y="18" width="234" height="112" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="137" y="36" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        1. Thread-Local Build (0 Locks)
      </text>
      <text x="32" y="56" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0 steals R → Buf₀[P0..Pk]
      </text>
      <text x="32" y="73" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 1 steals R → Buf₁[P0..Pk]
      </text>
      <text x="32" y="94" fontSize="8.8" fill="var(--text-secondary)">
        Each core appends to private buffers;
      </text>
      <text x="32" y="110" fontSize="8.8" fill="var(--text-secondary)">
        zero mutexes or atomic CAS (Compare-And-Swap)!
      </text>

      <path d="M 256 74 L 284 74" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#phjArr)" />

      {/* Phase 2 */}
      <rect x="288" y="18" width="244" height="112" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="410" y="36" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        2. Barrier + Disjoint Directories
      </text>
      <text x="300" y="56" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        [Sync Barrier: all R morsels done]
      </text>
      <text x="300" y="74" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0 builds Dir(P0) · Core 1 Dir(P1)
      </text>
      <text x="300" y="94" fontSize="8.8" fill="var(--text-secondary)">
        Cores claim disjoint radix partitions
      </text>
      <text x="300" y="110" fontSize="8.8" fill="var(--text-secondary)">
        and build hash slots in parallel.
      </text>

      <path d="M 534 74 L 562 74" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#phjArr)" />

      {/* Phase 3 */}
      <rect x="566" y="18" width="234" height="112" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="683" y="36" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        3. Lock-Free Parallel Probe
      </text>
      <text x="578" y="56" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Hash Table is now READ-ONLY!
      </text>
      <text x="578" y="74" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        All cores steal morsels of S → probe
      </text>
      <text x="578" y="94" fontSize="8.8" fill="var(--text-secondary)">
        Runs at full DRAM/L3 bandwidth with
      </text>
      <text x="578" y="110" fontSize="8.8" fill="var(--text-secondary)">
        automatic skew balancing on S!
      </text>
    </svg>
  );
}

function ComposableStackAndHftSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Composable Data Stack combining Substrait query plans, Apache Arrow zero-copy memory, and Velox or DataFusion engines alongside kdb+ and q high-frequency tick-database vectorization"
    >
      <defs>
        <marker
          id="csArr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Composable Data Stack */}
      <rect x="10" y="10" width="446" height="202" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="233" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        The Composable Data Stack (Open Modular Engines)
      </text>

      <rect x="28" y="44" width="410" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="233" y="65" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text)">
        Frontends &amp; Planners: SQL · Polars · Ibis · DuckDB · Spark
      </text>

      <path d="M 233 78 L 233 92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#csArr)" />

      <rect x="28" y="95" width="410" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="233" y="111" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--purple)">
        Substrait (Cross-Language Portable Relational Plan IR)
      </text>
      <text x="233" y="124" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Serializes operator trees once; decouples optimizer from executor
      </text>

      <path d="M 233 131 L 233 145" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#csArr)" />

      <rect x="28" y="148" width="410" height="50" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="233" y="166" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Apache Arrow (Zero-Copy Columnar Memory) + SIMD Executors
      </text>
      <text x="233" y="184" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        DataFusion (Rust) &amp; Meta Velox (C++) share Arrow buffers (0 copy/parse)!
      </text>

      {/* Right: HFT kdb+/q Vectorization */}
      <rect x="472" y="10" width="338" height="202" rx="8" fill="var(--bg-subtle)" stroke="var(--teal-border)" />
      <text x="641" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        High-Frequency Trading (HFT) Tick-DB (kdb+ / q)
      </text>

      <rect x="488" y="44" width="306" height="64" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="641" y="62" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Contiguous Column Arrays (Zero Row Objects)
      </text>
      <text x="500" y="80" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        sym: `AAPL`AAPL`MSFT   px: 189.4 189.6 412.1
      </text>
      <text x="500" y="96" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        select vwap: size wavg px by sym from trade
      </text>

      <rect x="488" y="118" width="306" height="80" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="500" y="136" fontSize="9" fontWeight="700" fill="var(--teal)">
        Array-at-a-Time Vector Ops:
      </text>
      <text x="500" y="153" fontSize="8.8" fill="var(--text-secondary)">
        • In-memory temporal joins (asof aj, window wj)
      </text>
      <text x="500" y="169" fontSize="8.8" fill="var(--text-secondary)">
        • Interpreted q dispatches straight onto tight C
      </text>
      <text x="500" y="184" fontSize="8.8" fill="var(--text-secondary)">
        array loops — sub-ms over millions of ticks!
      </text>
    </svg>
  );
}

function WcojTriangleSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Toy 4-node graph comparing Binary Join intermediate explosion of N squared wedges versus Worst-Case Optimal Join intersecting nested relational tries to match the AGM bound O(N to the 1.5)"
    >
      {/* Left: Binary Join Explosion */}
      <rect x="10" y="10" width="392" height="230" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="206" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Binary Join Tree: R(a,b) ⋈ S(b,c) ⋈ T(c,a)
      </text>
      <rect x="24" y="42" width="364" height="114" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="206" y="60" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Toy 4-Node Graph: edges (1,2),(1,3),(1,4),(2,3),(2,4)
      </text>
      <text x="206" y="79" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Step 1: R(a,b) ⋈ S(b,c) builds ALL 2-hop wedges!
      </text>
      <text x="206" y="98" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Worst Case: Θ(N²) doomed paths materialized!
      </text>
      <text x="206" y="118" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        e.g., star graph (N=100K) builds ~10¹⁰ pairs, then T
      </text>
      <text x="206" y="135" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        discards 99.9% (only triangles (1,2,3) &amp; (1,2,4) close!).
      </text>

      <rect x="24" y="166" width="364" height="62" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="185" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--danger)">
        AGM Bound Intuition (Why Max Triangles = O(N¹·⁵)):
      </text>
      <text x="206" y="202" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        With N edges, the densest clique has V ≈ √(2N) vertices ⇒
      </text>
      <text x="206" y="218" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        at most C(V,3) = O(V³) = O(N¹·⁵) triangles can exist!
      </text>

      {/* Right: WCOJ */}
      <rect x="418" y="10" width="392" height="230" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="614" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        Worst-Case Optimal Join (Nested Trie Intersection)
      </text>
      <rect x="432" y="42" width="364" height="114" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="444" y="60" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Nested Trie R[a]→sorted b: R[1]=[2,3,4], R[2]=[3,4]
      </text>
      <text x="444" y="79" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Intersect a ∈ R.a ∩ T.a  (pick a=1)
      </text>
      <text x="444" y="97" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Intersect b ∈ R[1].b ∩ S.b  (pick b=2)
      </text>
      <text x="444" y="115" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Intersect c ∈ S[2].c ∩ T[1].c = {'{3,4}'} → emit!
      </text>
      <text x="614" y="138" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Never exceeds AGM bound O(N¹·⁵) — zero N² blowup!
      </text>

      <rect x="432" y="166" width="364" height="62" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="614" y="185" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--purple)">
        Leapfrog Triejoin (2014) · Free Join (SIGMOD 2023)
      </text>
      <text x="614" y="202" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Joins 1 variable at a time across all relations via sorted tries;
      </text>
      <text x="614" y="218" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        powers cyclic graph &amp; fraud-ring queries in Umbra, KùzuDB.
      </text>
    </svg>
  );
}

/* ============================================================
   Topic 8.2 Export
   ============================================================ */

export const joinsSortAndParallelismTopic: Topic = {
  id: 'joins-sort-and-parallelism',
  number: '8.2',
  title: 'External Sort, Join Algorithms & Parallelism',
  summary:
    'How database engines sort terabytes in 2 disk passes, execute Block Nested Loop, Grace Hash, and Sort-Merge Joins, optimize cache/TLB probing & Bloom pushdown, avoid work_mem spills, and scale across many cores via Morsel-Driven Parallelism.',
  status: 'ready',
  sections: [
    /* ----------------------------------------------------------
       Section 8.2.1 — Mechanism
       ---------------------------------------------------------- */
    {
      id: 'external-sort-and-join-algorithms',
      number: '8.2.1',
      title: 'External k-Way Merge Sort & Classical Join Algorithms',
      depth: 'mechanism',
      summary:
        'Derive External k-Way Merge Sort under a buffer pool budget of B frames, compare Simple/Block/Index Nested Loop, Grace Hash, and Sort-Merge Joins, and experiment live in the interactive JoinExecutionLab.',
      prerequisites: [
        'Chapters 1–7 (Buffer pool budget B frames, B+Trees, sequential vs. random I/O)',
        'Topic 8.1 (Relational algebra, blocking pipeline breakers, Volcano vs. Vectorized execution)',
      ],
      terms: [
        'external merge sort',
        'sorted run',
        'k-way merge',
        'nested loop join',
        'block nested loop join',
        'index nested loop join',
        'Grace hash join',
        'recursive partitioning',
        'sort-merge join',
        'join skew',
      ],
      slides: [
        {
          id: 'worked-external-sort-trace',
          title: 'Worked Trace: External k-Way Merge Sort (N = 8, B = 3)',
          subtitle:
            'Step through Pass 0 run creation and multi-pass (B−1)-way merging under a per-operator memory budget B (e.g., PostgreSQL work_mem).',
          tag: 'Worked Trace',
          takeaway:
            'B here is THIS operator’s private memory budget (work_mem), NOT the global Buffer Pool (shared_buffers); with B=3, k = B−1 = 2 input frames + 1 output frame.',
          visual: (
            <StateTrace
              title="External (B−1)-Way Merge Sort Trace (N = 8 Unsorted Pages, Operator Budget B = 3 Frames)"
              columns={['Sort State', 'Value / Buffers', 'Pass Step']}
              steps={[
                {
                  label: 'Initial Unsorted Disk File',
                  summary:
                    '8 unsorted pages sit on disk. This Sort operator receives B = 3 RAM frames (its private work_mem budget, distinct from global shared_buffers).',
                  state: {
                    'Disk Input': '8 unsorted pages [P0..P7]',
                    'RAM Frames (B=3)': '3 empty frames (work_mem)',
                    'Sorted Runs': 'none',
                    'Cumulative I/O': '0 page I/Os',
                  },
                },
                {
                  label: 'Pass 0a: Sort Pages P0..P2',
                  summary:
                    'Read 3 pages into RAM, sort keys in memory (Quicksort or Radix Sort), and flush contiguous sorted Run 0 (3 pages) to temp disk.',
                  state: {
                    'Disk Input': 'P3..P7 remaining',
                    'RAM Frames (B=3)': '[P0, P1, P2] sorted in RAM',
                    'Sorted Runs': 'Run0 (3p)',
                    'Cumulative I/O': '6 I/Os (3 Read + 3 Write)',
                  },
                },
                {
                  label: 'Pass 0b: Create Runs 1 & 2',
                  summary:
                    'Repeat for P3..P5 (Run 1, 3 pages) and P6..P7 (Run 2, 2 pages). Pass 0 creates ⌈8/3⌉ = 3 sorted runs in 2N = 16 sequential I/Os.',
                  state: {
                    'Disk Input': 'consumed',
                    'RAM Frames (B=3)': 'flushed',
                    'Sorted Runs': 'Run0(3p), Run1(3p), Run2(2p)',
                    'Cumulative I/O': '16 I/Os (2N sequential)',
                  },
                },
                {
                  label: 'Pass 1: 2-Way Merge (Run0 + Run1)',
                  summary:
                    'Fan-in k = B−1 = 2 input frames + 1 output frame. Run0 & Run1 merge via a 2-entry min-heap into Run01 (6 pages); Run2 waits because 3 runs > k=2.',
                  status: 'fault',
                  state: {
                    'Disk Input': 'merging Run0 + Run1',
                    'RAM Frames (B=3)': 'In0(Run0), In1(Run1), Out(1p)',
                    'Sorted Runs': 'Run01(6p), Run2(2p)',
                    'Cumulative I/O': '28 I/Os (+6R +6W)',
                  },
                },
                {
                  label: 'Pass 2: Final Merge (Run01 + Run2)',
                  summary:
                    'Only 2 runs remain (2 ≤ B−1). Merge Run01 and Run2 in 1 pass to produce the fully sorted 8-page output (Total: 3 passes; 2-pass limit was B(B−1) = 6 < 8).',
                  status: 'ok',
                  state: {
                    'Disk Input': 'Run01 + Run2',
                    'RAM Frames (B=3)': 'In0(Run01), In1(Run2), Out(1p)',
                    'Sorted Runs': '1 Final Sorted Output (8p)',
                    'Cumulative I/O': '44 I/Os (48 if final written)',
                  },
                },
              ]}
            />
          ),
          terms: ['external merge sort', 'sorted run', 'k-way merge'],
          notes: (
            <>
              <p>
                <strong>Bridge from Chapter 3 (Buffer Pool vs. Operator Memory):</strong> In Chapter 3,{' '}
                <code>shared_buffers</code> (e.g., 64 GB) is the server-wide cache of database pages shared across all
                connections. By contrast, the <MathFormula tex="B" /> frames used by a Sort or Hash Join represent{' '}
                <strong>that individual operator&apos;s private working-memory budget</strong> (such as PostgreSQL{' '}
                <code>work_mem</code>, often just <code>4–64 MB</code>!). That is why a 200-page or 100,000-page sort
                spills to temporary files even on a server with 64 GB of RAM.
              </p>
              <p>
                Notice also how Pass 0 sorts each <MathFormula tex="B" />-page chunk in memory before flushing: engines
                use either comparison-based <strong>Quicksort</strong> or <strong>Radix Sort</strong> (a
                non-comparison <MathFormula tex="O(N)" /> sort that buckets integer/byte prefixes digit-by-digit).
              </p>
            </>
          ),
        },
        {
          id: 'external-kway-merge-sort',
          title: 'External k-Way Merge Sort: Cost Derivation & The B(B−1) Miracle',
          subtitle:
            'Formalize Pass 0 and k-way merge pass counts under operator budget B — and see why 80 MiB of RAM sorts 800 GiB in just 2 passes.',
          tag: 'Cost Derivation',
          takeaway:
            'With F = M/B memory frames, External (F−1)-Way Merge Sort hits O((N/B) log_{M/B}(N/B)) I/Os — matching Aggarwal & Vitter’s (1988) Ω((N/B) log_{M/B}(N/B)) External Memory lower bound!',
          visual: (
            <Derivation
              title="External (F−1)-Way Merge Sort I/O Cost & Aggarwal–Vitter (1988) Lower Bound"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Notation Alignment with Ch. 5 External Memory Model (N, M, B)',
                  tex: '\\text{Pages } P = \\frac{N}{B}, \\qquad \\text{RAM Frames } F = \\frac{M}{B} \\quad (\\text{data } N,\\text{ RAM } M,\\text{ block } B)',
                  note: 'Aligning with Ch. 5: N is total dataset bytes/records, M is operator RAM, and B is page size—so N/B is disk pages and M/B is buffer frames (denoted B_frames in simplified slides).',
                },
                {
                  label: 'Pass 0 — Initial Sorted Run Creation',
                  tex: 'R_0 = \\left\\lceil \\frac{N/B}{M/B} \\right\\rceil = \\left\\lceil \\frac{N}{M} \\right\\rceil \\text{ sorted runs}, \\qquad \\text{Pass 0 I/O} = 2\\frac{N}{B}',
                  note: 'Read M/B pages into operator memory (work_mem), sort in RAM (Quicksort or O(N) Radix Sort), and flush one contiguous sorted run to disk (2(N/B) sequential I/Os).',
                },
                {
                  label: 'Passes 1..p — (F−1)-Way Merge via Min-Heap (F = M/B)',
                  tex: '\\text{Fan-in } k = \\frac{M}{B} - 1 \\implies \\text{Passes} = 1 + \\left\\lceil \\log_{M/B - 1} \\left\\lceil \\frac{N}{M} \\right\\rceil \\right\\rceil',
                  note: 'Dedicate (M/B)−1 frames as input buffers and 1 frame as output buffer. A min-heap shrinks run count by factor (M/B − 1) every pass.',
                },
                {
                  label: 'Aggarwal–Vitter (CACM 1988) Lower Bound & Two-Pass Capacity',
                  tex: '\\text{I/O}_{\\text{merge}} = O\\!\\left(\\frac{N}{B}\\log_{M/B}\\frac{N}{B}\\right) \\;=\\; \\Omega\\!\\left(\\frac{N}{B}\\log_{M/B}\\frac{N}{B}\\right)_{\\text{Aggarwal–Vitter}}',
                  note: 'External k-way merge sort is asymptotically OPTIMAL in the DAM (Disk Access Machine, I/O-counting) model! For 2 passes (4(N/B) I/Os), N/B ≤ F(F−1): 8 MiB RAM (F=1,000 frames) sorts 8 GiB; 80 MiB sorts 800 GiB.',
                },
              ]}
            />
          ),
          terms: ['external merge sort', 'sorted run', 'k-way merge', 'Aggarwal-Vitter lower bound'],
          notes: (
            <>
              <p>
                Why can&apos;t we just run standard Quicksort over a file larger than RAM? Quicksort jumps randomly
                between opposite ends of the array, triggering random disk page faults on nearly every partition step.{' '}
                <strong>External Merge Sort</strong> turns sorting into 100% sequential multi-megabyte disk I/O.
              </p>
              <p>
                <strong>Information-Theoretic Optimality (Aggarwal &amp; Vitter, CACM 1988):</strong> In the{' '}
                <em>Disk Access Machine (DAM)</em> / External Memory model with dataset size <MathFormula tex="N" />,
                RAM capacity <MathFormula tex="M" />, and block size <MathFormula tex="B" /> (matching Chapter 5&apos;s{' '}
                <MathFormula tex="(N, M, B)" /> model), Aggarwal and Vitter proved that <em>any</em> comparison-based
                external sorting algorithm must perform at least{' '}
                <MathFormula tex="\Omega\!\left(\frac{N}{B}\log_{M/B}\frac{N}{B}\right)" /> block I/Os (when{' '}
                <MathFormula tex="M/B \ge 2" />). External <MathFormula tex="(M/B - 1)" />-way merge sort matches this
                lower bound up to constant factors!
              </p>
              <p>
                Two classic engineering refinements appear in production databases (PostgreSQL{' '}
                <code>tuplesort.c</code>, DuckDB external sort):
              </p>
              <ul>
                <li>
                  <strong>Double Buffering:</strong> Split the <MathFormula tex="F = M/B" /> frames into half as many
                  input slots with <em>two</em> frames per run so asynchronous I/O prefetches the next page of each run
                  while the CPU merges the current page — hiding SSD latency almost completely.
                </li>
                <li>
                  <strong>Prefix / Abbreviated Keys:</strong> Store the first 8 bytes of a string key directly inside
                  the sort tuple header so 99% of comparisons are single 64-bit integer register compares without
                  dereferencing heap pointers!
                </li>
              </ul>
              <Callout kind="invariant" title="Quadratic Scaling of 2-Pass Capacity">
                Doubling sort RAM frames <MathFormula tex="F = M/B" /> quadruples the dataset size sortable in 2 passes
                because capacity grows as <MathFormula tex="F(F-1) \approx F^2" />. That is why even modest RAM budgets
                almost never need 3+ merge passes in practice.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Input/Output Complexity of Sorting and Related Problems',
              authors: 'Alok Aggarwal, Jeffrey Scott Vitter',
              venue: 'Communications of the ACM',
              year: 1988,
              note: 'Established the External Memory (N, M, B) model and the Ω((N/B) log_{M/B}(N/B)) sorting lower bound.',
            },
          ],
        },
        {
          id: 'nested-loop-joins',
          title: 'Nested Loop Joins: Simple, Block & Index Nested Loop',
          subtitle:
            'The simplest join family works on ANY predicate (including inequalities) — and teaches the #1 rule of join ordering: put the smaller table outside!',
          tag: 'Join Algorithms',
          fragments: 3,
          takeaway:
            'Block Nested Loop cuts inner scans by factor (B−2) — always place the smaller relation on the outer loop, or use Index Nested Loop when outer is tiny.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.66rem' }}>
              <NestedLoopVariantsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Smaller Table MUST Be Outer
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="M + \lceil M/(B-2)\rceil \cdot N" />, swapping <MathFormula tex="M" /> and{' '}
                      <MathFormula tex="N" /> keeps the second term roughly <MathFormula tex="\frac{MN}{B-2}" />, so
                      the leading <MathFormula tex="+ M" /> favors smaller <MathFormula tex="M" /> — and if{' '}
                      <MathFormula tex="M \le B-2" />, inner <MathFormula tex="N" /> is scanned just{' '}
                      <strong>once</strong> (<MathFormula tex="M + N" />)!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      When Index NLJ (INLJ) Wins (OLTP)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      For <strong>OLTP</strong> (fast indexed transactional lookups), joining 10 filtered orders against a
                      100M-row <code>Users</code> table via its primary-key B+Tree reads ~30 pages total — 100,000×
                      faster than scanning all of <code>Users</code> for a hash join.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      When Index NLJ Dies (Misestimates!)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      If the optimizer thinks outer has 10 rows but it actually has 2M rows, Index NLJ issues 2M random
                      B+Tree probes — turning a 1-second Hash Join into a 10-minute outage (Chapter 9!).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['nested loop join', 'block nested loop join', 'index nested loop join'],
          notes: (
            <>
              <p>
                Suppose we want to join outer relation <MathFormula tex="R" /> (<MathFormula tex="M" /> pages,{' '}
                <MathFormula tex="p_R" /> tuples/page) with inner relation <MathFormula tex="S" /> (
                <MathFormula tex="N" /> pages) under a buffer budget of <MathFormula tex="B" /> frames:
              </p>
              <ul>
                <li>
                  <strong>Simple (Tuple) Nested Loop Join:</strong> Scans all <MathFormula tex="N" /> pages of{' '}
                  <MathFormula tex="S" /> once for <em>every individual tuple</em> of <MathFormula tex="R" />. Cost:{' '}
                  <MathFormula tex="M + (p_R \cdot M) \cdot N" />. Purely pedagogical — real engines never do this.
                </li>
                <li>
                  <strong>Block Nested Loop Join (BNLJ):</strong> Reads a large chunk of <MathFormula tex="B - 2" />{' '}
                  pages of <MathFormula tex="R" /> into RAM (reserving 1 frame to stream pages of{' '}
                  <MathFormula tex="S" /> and 1 frame for output), then checks every tuple of <MathFormula tex="S" />{' '}
                  against the entire in-memory chunk of <MathFormula tex="R" /> (often hashing the in-memory block for
                  fast CPU matching!). Cost: <MathFormula tex="M + \lceil M / (B - 2) \rceil \cdot N" />. Still useful
                  for <strong>non-equi joins</strong> (e.g., <code>r.start &lt;= s.ts AND s.ts &lt;= r.end</code>)
                  where hash joins cannot apply.
                </li>
                <li>
                  <strong>Index Nested Loop Join (INLJ):</strong> Exploits an existing B+Tree (or Hash) index on{' '}
                  <MathFormula tex="S" />&apos;s join key. Cost: <MathFormula tex="M + |R| \cdot C_{\text{probe}}" />,
                  where <MathFormula tex="C_{\text{probe}} \approx 1\text{--}4" /> page I/Os depending on how many
                  upper B+Tree levels are cached in the buffer pool.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'grace-hash-join-deep-dive',
          title: 'Grace Hash Join: 2-Phase Partitioning, Skew & Hybrid Hash',
          subtitle:
            'Partition both unsorted tables by hash onto disk in Phase 1, then build and probe each small bucket in RAM during Phase 2 in just 3(M + N) I/Os.',
          tag: 'Hash Join',
          fragments: 3,
          takeaway:
            'Grace Hash Join runs in M + N if the smaller build side fits in B − 2 frames, or 3(M + N) via h₁ disk partitioning and independent h₂ in-memory probing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.66rem' }}>
              <GraceHashJoinSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Phase 2 Needs h₂ ≠ h₁
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Every key inside bucket <MathFormula tex="R_i" /> already shares the exact same{' '}
                      <code>h₁(k) mod (B−1)</code>! Reusing <MathFormula tex="h_1" /> in RAM would dump all keys into{' '}
                      <strong>one collision chain</strong> — so Phase 2 hashes with an independent <MathFormula tex="h_2" />.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Skew &amp; Recursive Partitioning
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      If key skew overflows bucket <MathFormula tex="|R_i| > B-2" />, recursively re-partition{' '}
                      <MathFormula tex="(R_i, S_i)" /> with <MathFormula tex="h_3" />. If all tuples share one key
                      value, fall back to Block Nested Loop on that bucket!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Hybrid Hash Join (PostgreSQL)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="M" /> barely exceeds <MathFormula tex="B-2" />, keep Partition 0 pinned in
                      RAM during Phase 1 and probe it immediately — smoothly blending <MathFormula tex="M+N" /> and{' '}
                      <MathFormula tex="3(M+N)" />!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Grace hash join', 'recursive partitioning', 'join skew'],
          notes: (
            <>
              <p>
                <strong>Grace Hash Join</strong> (named after the GRACE database machine, Kitsuregawa et al. 1983)
                executes large unsorted equi-joins without sorting:
              </p>
              <ul>
                <li>
                  <strong>RAM-Fit Fast Path (<MathFormula tex="M \le B - 2" />):</strong> Skip disk partitioning
                  entirely! Build an in-memory hash table on smaller relation <MathFormula tex="R" /> (
                  <MathFormula tex="M" /> I/Os, reserving 1 frame to stream <MathFormula tex="S" /> and 1 for output),
                  then stream <MathFormula tex="S" /> once to probe (<MathFormula tex="N" /> I/Os). Total ={' '}
                  <strong><MathFormula tex="M + N" /> I/Os</strong>!
                </li>
                <li>
                  <strong>Disk-Spill Path (<MathFormula tex="M > B - 2" />):</strong> Phase 1 partitions both{' '}
                  <MathFormula tex="R" /> and <MathFormula tex="S" /> into <MathFormula tex="B - 1" /> disk buckets
                  using <MathFormula tex="h_1" /> (Read <MathFormula tex="M+N" />, Write <MathFormula tex="M+N" />).
                  Phase 2 loads each <MathFormula tex="R_i" /> into RAM using <MathFormula tex="h_2" /> and streams{' '}
                  <MathFormula tex="S_i" /> to probe (Read <MathFormula tex="M+N" />). Total ={' '}
                  <strong><MathFormula tex="3(M + N)" /> I/Os</strong> whenever <MathFormula tex="M \le (B-1)(B-2)" />.
                </li>
              </ul>
              <Callout kind="production" title="NULL-Key Stripping & OUTER JOIN Build-Side Rules">
                Two SQL semantics matter enormously in physical join execution: (1) For an{' '}
                <code>INNER JOIN</code>, SQL specifies that <code>NULL = NULL</code> is never true — so engines drop{' '}
                <code>NULL</code> join keys immediately during scan/partitioning, preventing a million <code>NULL</code>{' '}
                rows from hammering one skewed Grace Hash bucket! (2) For a <code>LEFT OUTER JOIN</code> (
                <code>R LEFT JOIN S</code>), if the engine builds the hash table on <code>R</code> instead of{' '}
                <code>S</code>, it must store a <code>matched</code> bit on every build entry and scan the hash table at
                the end to emit unmatched <code>R</code> rows (which also breaks lock-free read-only probing!).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Application of Hash to Data Base Machine and Its Architecture',
              authors: 'Masaru Kitsuregawa, Hidehiko Tanaka, Tohru Moto-Oka',
              venue: 'New Generation Computing',
              year: 1983,
            },
          ],
        },
        {
          id: 'sort-merge-join-deep-dive',
          title: 'Sort-Merge Join: Two-Pointer Sweep & The 5(M+N) → 3(M+N) Optimization',
          subtitle:
            'Sort both inputs on the join key, then sweep two pointers forward — eliminating an extra full disk write/read by fusing Pass 1 merge with the join.',
          tag: 'Sort-Merge Join',
          fragments: 2,
          takeaway:
            'Combining Pass 1 merging of R and S directly with the two-pointer join drops Sort-Merge I/O from 5(M+N) to 3(M+N) — whenever ⌈M/B⌉ + ⌈N/B⌉ ≤ B − 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.66rem' }}>
              <SortMergeJoinSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Deriving the 5(M+N) → 3(M+N) Shortcut
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Sorting <MathFormula tex="R" /> and <MathFormula tex="S" /> separately first costs{' '}
                      <MathFormula tex="4M + 4N" />, plus <MathFormula tex="M+N" /> to scan &amp; merge-join ={' '}
                      <strong><MathFormula tex="5(M+N)" /></strong>. Instead, if total Pass 0 runs{' '}
                      <MathFormula tex="\lceil M/B \rceil + \lceil N/B \rceil \le B - 1" />, Pass 1 merges all runs of{' '}
                      <em>both</em> tables together and joins on the fly in <strong><MathFormula tex="3(M+N)" /></strong>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      When Sort-Merge Beats Grace Hash Join
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      (1) Inputs are <strong>pre-sorted</strong> by clustered B+Trees (0 sort cost →{' '}
                      <MathFormula tex="M + N" />), (2) query wants <code>ORDER BY</code> on the join key, or (3) severe{' '}
                      <strong>key skew</strong> overflows Grace Hash buckets (beware many-to-many backtracking!).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['sort-merge join', 'external merge sort', 'join skew'],
          notes: (
            <>
              <p>
                Walk through the two-pointer trace in the diagram above: scanning sorted{' '}
                <code>R = [1, 3ₐ, 3_b, 5]</code> and <code>S = [2, 3ₓ, 3ᵧ, 4]</code> advances whichever pointer holds
                the smaller key (<code>1 &lt; 2</code>, then <code>2 &lt; 3</code>). When both pointers meet on key{' '}
                <code>3</code>, the inner pointer on <MathFormula tex="S" /> must <strong>mark</strong> the first{' '}
                <code>3</code> and <strong>reset</strong> back to that mark for every additional <code>3</code> in{' '}
                <MathFormula tex="R" /> — emitting all <MathFormula tex="d_R \cdot d_S = 2 \times 2 = 4" /> matching
                pairs. In a pathological all-duplicate key column, even Sort-Merge degrades to{' '}
                <MathFormula tex="O(|R| \cdot |S|)" /> comparisons (spilling if one duplicate group exceeds RAM).
              </p>
              <Callout kind="invariant" title="Combined Pass 1 Capacity Bound">
                Because Pass 1 must hold one active input buffer per sorted run of <em>both</em>{' '}
                <MathFormula tex="R" /> and <MathFormula tex="S" /> simultaneously (plus 1 output buffer), the{' '}
                <MathFormula tex="3(M+N)" /> optimization holds whenever{' '}
                <MathFormula tex="\lceil M/B \rceil + \lceil N/B \rceil \le B - 1" /> — roughly{' '}
                <MathFormula tex="M + N \le B(B - 1)" />!
              </Callout>
            </>
          ),
        },
        {
          id: 'join-execution-interactive-lab',
          title: 'Interactive Lab: Join Cost & Vectorized Execution Simulator',
          subtitle:
            'Vary outer size M, inner size N, buffer pool B, and Volcano vs. Vectorized execution to observe spill cliffs and virtual-call savings live.',
          tag: 'Interactive Lab',
          takeaway:
            'Keeping the smaller build table M ≤ B − 2 slashes Hash Join I/O by 3×, while 1,024-tuple vector batches cut CPU virtual dispatch calls by ~1,000×.',
          visual: <JoinExecutionLab />,
          notes: (
            <>
              <p>Try these four illuminating experiments in the simulator:</p>
              <ol>
                <li>
                  <strong>Click &quot;Preset: RAM Fit&quot; (<MathFormula tex="M=200, N=5{,}000, B=250" />):</strong>{' '}
                  Watch Grace Hash Join drop to <code>5,200</code> page I/Os (<MathFormula tex="M + N" />, 0 spill)
                  because only the smaller build table <MathFormula tex="M \le B - 2" /> must fit in RAM — beating
                  Sort-Merge Join (<code>15,600</code> I/Os, since <MathFormula tex="M+N > B" />) by 3×!
                </li>
                <li>
                  <strong>Click &quot;Swap M ↔ N&quot; from RAM Fit (<MathFormula tex="M=5{,}000, N=200" />):</strong>{' '}
                  Watch inverted build order immediately force Grace Hash Join to spill (<code>15,600</code> I/Os) and
                  BNLJ to jump from <code>5,200</code> to <code>9,200</code> I/Os!
                </li>
                <li>
                  <strong>Click &quot;Preset: BNLJ Cliff&quot; (<MathFormula tex="M=2{,}000, N=5{,}000, B=10" />):</strong>{' '}
                  Block Nested Loop scans the 5,000-page inner table <strong>250 times</strong> (<code>1,252,000</code>{' '}
                  page I/Os — <strong>25.6× slower</strong> than Grace Hash Join&apos;s <code>49,000</code> I/Os across
                  3 recursive partitioning passes, and 23.6× slower than multi-pass Sort-Merge&apos;s <code>53,000</code>{' '}
                  I/Os!).
                </li>
                <li>
                  <strong>Toggle Volcano (1 row) ↔ Vector (1,024):</strong> Watch virtual <code>next()</code> calls
                  collapse by over <strong>1,000×</strong> (e.g., from 3.44 million indirect calls down to just 3,364
                  batched calls) with a matching drop in CPU dispatch latency.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'joins-sort-mechanism-check',
          title: 'Retrieval Check: Choosing the Optimal Join Under Budget B',
          subtitle:
            'Apply the join I/O cost models to a concrete buffer pool scenario.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="Equi-join: R ⋈ S on R.id = S.r_id (neither table is indexed or pre-sorted)
- Relation R: M = 200 pages
- Relation S: N = 5,000 pages
- Available Buffer Pool Budget: B = 250 frames"
              prompt="Which physical join plan minimizes total disk page I/O, and what is its exact page I/O cost?"
              options={[
                {
                  id: 'a',
                  label: 'Sort-Merge Join: 3(M + N) = 15,600 page I/Os',
                  detail: 'Both R and S must be externally sorted since M + N = 5,200 > B.',
                },
                {
                  id: 'b',
                  label: 'In-Memory Hash Join (Build on R, Probe with S): M + N = 5,200 page I/Os',
                  detail: 'Because R (200 pages) fits completely inside B = 250 frames, zero partitions spill to disk!',
                },
                {
                  id: 'c',
                  label: 'Block Nested Loop Join with S as Outer: N + ⌈N/(B−2)⌉·M = 9,200 page I/Os',
                  detail: 'Putting the larger table S on the outside requires 21 scans of R.',
                },
                {
                  id: 'd',
                  label: 'Grace Hash Join (Build on S, Probe with R): 3(M + N) = 15,600 page I/Os',
                  detail: 'Building on S (5,000 pages) overflows B = 250 and forces full disk partitioning.',
                },
              ]}
              correctId="b"
              explanation="Because the smaller table R (200 pages) fits entirely inside B = 250 buffer frames, a Hash Join building on R reads R once (200 I/Os), keeps the hash table resident in RAM, and streams S once to probe (5,000 I/Os) for just 5,200 page I/Os total! Notice that Block Nested Loop with R as outer also achieves 5,200 page I/Os (M + ⌈200/248⌉·N = 5,200), but Hash Join beats BNLJ on CPU by orders of magnitude (O(1) hash lookup vs. O(|R|) linear scan per probe tuple)."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the buffer math for <MathFormula tex="M = 200, N = 5{,}000, B = 250" />: because the
                smaller relation <MathFormula tex="R" /> fits completely inside <MathFormula tex="B - 2 = 248" /> buffer
                frames, an In-Memory Hash Join builds the hash table on <MathFormula tex="R" /> in{' '}
                <MathFormula tex="200" /> page reads and streams <MathFormula tex="S" /> once in{' '}
                <MathFormula tex="5{,}000" /> reads — totaling <code>5,200</code> page I/Os with zero disk spills. By
                contrast, Sort-Merge Join requires sorting both tables (<MathFormula tex="M + N = 5{,}200 > B" />),
                costing <MathFormula tex="3(M + N) = 15{,}600" /> I/Os; putting larger <MathFormula tex="S" /> on the
                outer loop of BNLJ forces <MathFormula tex="\lceil 5000 / 248 \rceil = 21" /> scans of{' '}
                <MathFormula tex="R" /> (<MathFormula tex="5000 + 21 \times 200 = 9{,}200" /> I/Os); and building a Grace
                Hash table on <MathFormula tex="S" /> unnecessarily spills to disk (<MathFormula tex="15{,}600" /> I/Os).
              </p>
              <p>
                Notice the classic tie-breaker between BNLJ (with <MathFormula tex="R" /> outer) and In-Memory Hash Join
                when <MathFormula tex="M \le B - 2" />: both perform identical disk I/O (<MathFormula tex="M + N" />),
                which is why production engines build an in-memory hash table over the <MathFormula tex="B - 2" /> outer
                pages whenever the join predicate is equality — turning <MathFormula tex="O(|R| \cdot |S|)" /> CPU
                comparisons into <MathFormula tex="O(|R| + |S|)" />!
              </p>
            </>
          ),
        },
      ],
    },

    /* ----------------------------------------------------------
       Section 8.2.2 — Internals
       ---------------------------------------------------------- */
    {
      id: 'hash-join-aggregation-internals',
      number: '8.2.2',
      title: 'Hash Join Microarchitecture, Bloom Filters & Aggregation Spills',
      depth: 'internals',
      summary:
        'Look beneath the I/O formulas into CPU caches, TLB reach, open-addressing vs. radix hash tables, Bloom-filter semi-join pushdown, and PostgreSQL work_mem hash aggregation spill cliffs.',
      prerequisites: [
        'Section 8.2.1 (Grace Hash Join, external merge sort, buffer pool frames B)',
        'Chapter 5 (Bloom filters, Parquet zone maps & row groups)',
      ],
      terms: [
        'linear probing',
        'Robin Hood hashing',
        'radix hash join',
        'TLB thrashing',
        'Bloom-filter pushdown',
        'sideways information passing',
        'hash aggregation',
        'stream aggregation',
        'work_mem',
        'hash spill',
      ],
      slides: [
        {
          id: 'in-memory-hash-tables',
          title: 'In-Memory Hash Tables: Chaining, Open Addressing & Salted Tags',
          subtitle:
            'Chapter 4 covered disk hash indexes — inside RAM, modern join engines abandon linked-list buckets for flat cache-line arrays and SIMD metadata tags.',
          tag: 'Hash Table Design',
          fragments: 3,
          takeaway:
            'Modern engines replace pointer-chasing chained buckets with contiguous open-addressed arrays (Linear/Robin Hood) plus compact 8–16 bit hash fingerprint tags.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.66rem' }}>
              <InMemoryHashTablesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Chained Buckets Stall CPUs
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Separate chaining stores a pointer per bucket to heap-allocated linked-list nodes — causing 2+
                      dependent ~80 ns DRAM misses per lookup instead of reading one contiguous 64-byte cache line.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Open Addressing &amp; Robin Hood
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Open addressing</strong> stores entries directly in one flat array: on collision,{' '}
                      <strong>linear probing</strong> checks <code>slot+1, +2</code> in the same cache line.{' '}
                      <strong>Robin Hood hashing</strong> swaps entries so probe distance <code>d</code> (PSL: probe
                      sequence length) stays tightly bounded.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Salted Tags &amp; SwissTable Filters
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Storing an 8–16 bit hash fingerprint (&quot;salt&quot;) in a compact metadata directory (used by
                      Google <strong>SwissTable</strong>, DuckDB, and HyPer) rejects 99.6% of misses via SIMD before
                      fetching full tuples!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['linear probing', 'Robin Hood hashing'],
          notes: (
            <>
              <p>
                In Chapter 4 we studied disk-oriented dynamic hash indexes (Static, Extendible, and Linear Hashing)
                designed to minimize disk page splits. Inside a query operator&apos;s temporary RAM hash table, the
                bottleneck is completely different: <strong>CPU cache-line locality</strong>.
              </p>
              <p>
                Unpartitioned engines like HyPer and DuckDB also use <strong>software prefetching</strong> (such as the
                C/C++ intrinsic <code>__builtin_prefetch</code>) in vectorized batches: they compute hashes for 32
                probe rows at once, issue non-blocking memory prefetch hints for all 32 slots, and then inspect the
                slots after DRAM latency has overlapped!
              </p>
              <Callout kind="pitfall" title="Security Lens: Hash-Flooding Algorithmic-Complexity DoS">
                If an in-memory hash table uses a deterministic, unseeded hash function, an attacker submitting crafted
                query parameters or JSON keys can force millions of keys into the exact same bucket/probe chain —
                degrading an <MathFormula tex="O(N)" /> Hash Join or Hash Aggregate into <MathFormula tex="O(N^2)" />{' '}
                CPU exhaustion! Production engines mitigate this by mixing a <strong>per-query randomized seed</strong>{' '}
                (e.g., SipHash or randomized Murmur/XXHash) into every runtime hash table.
              </Callout>
            </>
          ),
        },
        {
          id: 'hash-join-microarchitecture',
          title: 'Cache & TLB-Conscious Radix Hash Partitioning',
          subtitle:
            'Once a build table fits in RAM, random lookups across 256 MiB still thrash CPU L2/L3 caches and the L1 data TLB — radix clustering fixes both.',
          tag: 'CPU & TLB Internals',
          fragments: 2,
          takeaway:
            'Routing keys by low radix bits into 256 KiB L2-resident partitions avoids ~80 ns DRAM misses — using 2-pass 64 × 64 fan-out to stay within the 64-entry L1 dTLB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.66rem' }}>
              <RadixPartitioningSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Radix-Bit Clustering into L2 Cache
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Inspect the lowest <code>r</code> <strong>radix bits</strong> of <code>hash(key)</code> to scatter
                      build and probe tuples into <MathFormula tex="2^r" /> small partitions (~256 KiB each). Every
                      sub-hash-table then probes inside L2 cache (~4 ns) instead of DRAM (~80 ns)!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      L1 dTLB Fan-Out Limit (64 Entries)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Writing to 4,096 partitions simultaneously touches 4,096 distinct 4 KiB pages — blowing past the
                      64-entry <strong>L1 dTLB</strong> (Data Translation Lookaside Buffer, caching virtual-to-physical
                      page addresses) and triggering slow page walks. Solution: <strong>2-pass 64 × 64</strong> radix
                      or <strong>2 MiB huge pages</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['radix hash join', 'TLB thrashing'],
          notes: (
            <>
              <p>
                On modern servers with 256+ GB of RAM, a 10M-row build table occupies hundreds of megabytes — far
                larger than a CPU core&apos;s L2 cache (256 KiB–1 MiB) and shared L3 cache (32–128 MiB). Every
                unpartitioned probe into a 256 MiB hash table suffers a <strong>last-level cache (LLC) miss</strong>{' '}
                (~80 ns DRAM stall) AND potentially a <strong>TLB miss</strong> (requiring the CPU&apos;s hardware MMU
                to walk 4-level OS page tables).
              </p>
              <p>
                <strong>Partitioned Radix Hash Join</strong> (Manegold, Boncz &amp; Kersten, IEEE TKDE 2002; Balkesen et
                al., ICDE 2013) performs 1 or 2 cache-conscious radix passes (keeping per-pass fan-out{' '}
                <MathFormula tex="\le 64" /> so all active output buffers fit inside the L1 dTLB!) to cluster keys into
                L2-sized partitions before building and probing.
              </p>
              <Callout kind="research" title="No-Partitioning vs. Radix Partitioning">
                Balkesen et al. (ICDE 2013) showed that Radix Hash Join wins when hardware memory bandwidth is scarce
                and build tables are huge, whereas modern SIMD/prefetch-pipelined unpartitioned hash joins (like HyPer
                and DuckDB using compiler software cache-line prefetch hints, <code>__builtin_prefetch</code>) stay
                competitive with far lower partitioning overhead when paired with Bloom filters!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Optimizing Main-Memory Join on Modern Hardware',
              authors: 'Stefan Manegold, Peter Boncz, Martin Kersten',
              venue: 'IEEE TKDE',
              year: 2002,
            },
            {
              label: 'Main-Memory Hash Joins on Multi-Core CPUs: Tuning to the Underlying Hardware',
              authors: 'Cagri Balkesen, Jens Teubner, Gustavo Alonso, M. Tamer Özsu',
              venue: 'IEEE ICDE',
              year: 2013,
            },
          ],
        },
        {
          id: 'bloom-filter-semijoin-pushdown',
          title: 'Bloom-Filter Semi-Join Pushdown (Sideways Information Passing)',
          subtitle:
            'Why drag 1 billion non-matching fact rows up into a Hash Probe when a 16 KiB L1-resident Bloom Filter can kill 97% of them inside the table scan?',
          tag: 'Production Superpower',
          fragments: 2,
          takeaway:
            'Pushing a compact Bloom filter (and min/max range) sideways from Hash Build down to the Probe Scan eliminates >95% of wasted hash probes and I/O.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.66rem' }}>
              <BloomFilterPushdownSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Zero False Negatives = 100% Exact Semantics
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Recall Chapter 5: a <strong>Bloom filter</strong> never drops a true match (0% false negatives).
                      Rare false positives (~1%) simply flow upward and get cleanly rejected by the exact Hash Probe!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Synergy with Columnar Storage (Parquet / DuckDB)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Along with the Bloom filter, Hash Build pushes <code>[min_key, max_key]</code> down to the
                      Parquet scan — skipping entire Row Groups via zone maps and avoiding late column decompression!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Bloom-filter pushdown', 'sideways information passing'],
          notes: (
            <>
              <p>
                In star-schema analytics (e.g., 1B-row <code>Orders</code> fact table joined to a selective{' '}
                <code>Customers WHERE country = &apos;JP&apos;</code> dimension table), almost every probe row fails
                to match. Without optimization, the scan operator decodes all columns of all 1B rows, passes them
                through intermediate buffers, hashes their join keys, and suffers a cache miss probing the hash table
                — just to throw 97% of them away!
              </p>
              <p>
                <strong>Bloom-Filter Semi-Join Pushdown</strong> (a form of <em>Sideways Information Passing</em>)
                fixes this at runtime:
              </p>
              <ol>
                <li>
                  During Pipeline 1 (Hash Build), as the engine inserts keys from <code>Customers</code> into the hash
                  table, it simultaneously inserts those keys into a tiny <strong>register/L1-blocked Bloom filter</strong>{' '}
                  (e.g., 10 bits/key → 10,000 keys take only <code>12.5 KiB</code>) and tracks <code>min(cid)</code>{' '}
                  and <code>max(cid)</code>.
                </li>
                <li>
                  Before Pipeline 2 (Probe Scan) starts, the Hash Join hands that Bloom filter and min/max bounds down
                  to the <code>Orders</code> scan operator.
                </li>
                <li>
                  The scan evaluates the Bloom filter in a few SIMD instructions per vector inside L1 cache — skipping
                  non-matching rows <em>before</em> decoding payload columns (late materialization) and skipping whole
                  Parquet Row Groups whose zone maps fall outside <code>[min, max]</code>!
                </li>
              </ol>
              <Callout kind="production" title="Ubiquitous Across Modern Engines">
                Bloom-filter runtime pushdown (often called <em>Runtime Filters</em> or <em>Dynamic Pruning</em>) is a
                marquee performance feature in <strong>DuckDB</strong>, <strong>Apache Spark / Photon</strong>,{' '}
                <strong>Snowflake</strong>, <strong>ClickHouse</strong>, <strong>SQL Server</strong>, and{' '}
                <strong>Oracle</strong>.
              </Callout>
            </>
          ),
        },
        {
          id: 'hash-aggregation-spilling',
          title: 'Hash Aggregation & The PostgreSQL work_mem Spill Cliff',
          subtitle:
            'Hash Aggregation runs in O(N) pure RAM while distinct groups fit — cross work_mem by 1 byte and latency explodes 100× onto disk.',
          tag: 'Production Failure Mode',
          fragments: 2,
          takeaway:
            'Every Hash/Sort node gets its own work_mem budget: too small causes 100× disk-spill cliffs; setting it globally too high risks OOM kills under concurrency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <HashAggSpillFlowSvg />
              <MetricChart
                title="PostgreSQL GROUP BY user_id Latency: In-Memory vs. work_mem Spill (10M Rows, 250K Groups)"
                defaultScale="linear"
                items={[
                  {
                    label: 'In-Memory HashAgg',
                    sublabel: 'work_mem = 64 MB · 0 disk batches',
                    value: 22,
                    displayValue: '22 ms',
                    tone: 'ok',
                  },
                  {
                    label: 'Spilled HashAgg (4× spill)',
                    sublabel: 'work_mem = 8 MB · Batches: 8 on pgsql_tmp',
                    value: 640,
                    displayValue: '640 ms (29×)',
                    tone: 'warn',
                  },
                  {
                    label: 'Severe Spill (Default 4 MB)',
                    sublabel: 'work_mem = 4 MB · Batches: 32 disk thrash',
                    value: 2150,
                    displayValue: '2,150 ms (98×!)',
                    tone: 'danger',
                  },
                ]}
                footnote="Illustrative latency cliff when group-table state (~28 MB) exceeds PostgreSQL work_mem and spills partitions to temporary files."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Hash Agg vs. Stream (Sort) Agg
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Hash Agg</strong> keeps <code>group_key → (sum, count)</code> in RAM: memory scales with{' '}
                      <strong>NDV (Number of Distinct Values)</strong>, not total rows! <strong>Stream Agg</strong>{' '}
                      needs <MathFormula tex="O(1)" /> RAM, but requires input sorted on the group key.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The work_mem OOM Trap
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      PostgreSQL allocates <code>work_mem</code> <strong>per Sort/Hash node per worker</strong>, NOT per
                      server! Setting <code>work_mem = 2 GB</code> globally × 4 nodes × 50 queries ={' '}
                      <strong>400 GB RAM → Linux OOM (Out-Of-Memory) killer!</strong> Tune per-session for analytics instead.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['hash aggregation', 'stream aggregation', 'work_mem', 'hash spill'],
          notes: (
            <>
              <p>
                A <strong>Hash Aggregate</strong> (<code>GROUP BY</code>) is remarkably memory-efficient when group
                cardinality — formally <strong>NDV (Number of Distinct Values)</strong> — is low: aggregating 1 billion
                rows grouped by 50 US states needs only 50 hash entries (~4 KiB of RAM!).
              </p>
              <p>
                The danger appears on <strong>high-cardinality grouping</strong> (e.g., <code>GROUP BY session_id</code>{' '}
                or <code>GROUP BY user_id</code> with millions of unique keys). Since PostgreSQL 13, when a{' '}
                <code>HashAggregate</code> exceeds <code>work_mem</code> (whose conservative default is just{' '}
                <code>4 MB</code>!), PostgreSQL switches to <strong>Disk-Based Hash Aggregation</strong>: it freezes
                the current in-memory groups, hashes unseen keys into temporary spill partition files under{' '}
                <code>base/pgsql_tmp</code>, and later re-reads those partitions one by one.
              </p>
              <Callout kind="pitfall" title="Spotting Spills & Protecting Disk with temp_file_limit">
                Always check <code>EXPLAIN (ANALYZE, BUFFERS)</code> (PostgreSQL&apos;s runtime execution profiler,
                covered in full in Chapter 9) for <code>Disk Usage: ...kB</code>, <code>Batches: N</code> (anything &gt;
                1 means a Hash Join or Hash Aggregate spilled!), or <code>Sort Method: external merge Disk</code>. For
                heavy BI sessions, raise <code>SET LOCAL work_mem = &apos;256MB&apos;;</code> inside that transaction —
                and set <code>temp_file_limit</code> in <code>postgresql.conf</code> so a single runaway query spilling
                terabytes to <code>pgsql_tmp</code> fails cleanly instead of filling the primary disk and crashing the
                database!
              </Callout>
            </>
          ),
        },
        {
          id: 'hash-internals-check',
          title: 'Retrieval Check: Diagnosing a work_mem Spill Cliff',
          subtitle: 'Interpret an EXPLAIN spill symptom and choose the safest production mitigation.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A PostgreSQL 16 OLTP+Analytics server (64 GB RAM, 300 active connections, global work_mem = 4 MB) runs an hourly report:
  SELECT e.session_id, SUM(e.duration) FROM events e JOIN campaigns c ON e.cid = c.cid GROUP BY e.session_id;
EXPLAIN (ANALYZE, BUFFERS) (PostgreSQL's runtime execution profiler, covered in detail in Ch 9) shows:
  Hash Join (Batches: 1, Memory: 128kB)  --> fast!
  HashAggregate (Batches: 64, Disk Usage: 312MB) --> 4.8 seconds!"
              prompt="Why did HashAggregate take 4.8 seconds while Hash Join stayed fast, and what is the SAFEST production fix?"
              options={[
                {
                  id: 'a',
                  label: 'Raise global postgresql.conf work_mem to 1 GB so every query stays in RAM',
                  detail: 'With 300 concurrent connections × multiple hash/sort nodes, 1 GB global work_mem risks >300 GB RAM and Linux OOM kills.',
                },
                {
                  id: 'b',
                  label: '3M distinct session_id groups exceeded 4 MB work_mem, spilling 64 disk batches; raise work_mem via SET LOCAL only for this reporting session (or add a pre-sorted index)',
                  detail: 'Scoped session work_mem fixes the 312 MB spill without exposing the 300 OLTP connections to OOM.',
                },
                {
                  id: 'c',
                  label: 'The Hash Join spilled because events is much larger than campaigns',
                  detail: 'EXPLAIN explicitly reports Batches: 1 (0 spills) on the Hash Join because the build side campaigns fit in 128 KB.',
                },
                {
                  id: 'd',
                  label: 'Disable HashAggregate permanently so PostgreSQL always uses Block Nested Loop',
                  detail: 'Block Nested Loop is a join algorithm, not a grouping algorithm.',
                },
              ]}
              correctId="b"
              explanation="The Hash Join built on the tiny campaigns table (128 KB, Batches: 1 = zero disk spill), whereas HashAggregate had to track millions of distinct session_id accumulators (~312 MB), smashing into the 4 MB work_mem limit and spilling 64 batches to pgsql_tmp. Raising work_mem globally to 1 GB on a 300-connection server is a notorious OOM footgun; setting SET LOCAL work_mem = '512MB' scoped to the reporting job (or using a dedicated read replica / connection pool role) safely eliminates the spill!"
            />
          ),
          notes: (
            <>
              <p>
                Read the <code>EXPLAIN (ANALYZE, BUFFERS)</code> counters line by line: <code>Hash Join</code> reports{' '}
                <code>Batches: 1, Memory: 128kB</code>, confirming the small <code>campaigns</code> build table fit in
                RAM with zero disk spills (eliminating option c). Meanwhile, <code>HashAggregate</code> reports{' '}
                <code>Batches: 64, Disk Usage: 312MB</code> because millions of distinct <code>session_id</code> groups
                blew past the 4 MB <code>work_mem</code> cap and spilled 64 temporary partition files to{' '}
                <code>pgsql_tmp</code>.
              </p>
              <p>
                Raising global <code>work_mem</code> to 1 GB (option a) on a 300-connection server risks multiplying 300
                sessions × multiple hash/sort nodes past 64 GB RAM into a Linux OOM kill, and Block Nested Loop (option
                d) is a join method, not an aggregation operator. Instead, scope <code>SET LOCAL work_mem</code> to the
                reporting job (or add a pre-sorted index for Stream/GroupAggregate). Note also that PostgreSQL 13
                introduced <code>hash_mem_multiplier</code> (defaulting to <code>1.0</code> in PG 13–14, then raised to{' '}
                <code>2.0</code> in PG 15+), giving hash operators twice <code>work_mem</code> of headroom relative to
                sort nodes while keeping global defaults safe for OLTP.
              </p>
            </>
          ),
        },
      ],
    },

    /* ----------------------------------------------------------
       Section 8.2.3 — State of the Art
       ---------------------------------------------------------- */
    {
      id: 'intra-query-parallelism-wcoj',
      number: '8.2.3',
      title: 'Morsel-Driven Parallelism & Worst-Case Optimal Joins',
      depth: 'sota',
      summary:
        'Scale single analytical queries across 64–128 NUMA cores without straggler stalls using Morsel-Driven Parallelism (Leis et al., SIGMOD 2014), and glimpse how Worst-Case Optimal Joins (WCOJ) break the binary join barrier on cyclic graph queries.',
      prerequisites: [
        'Sections 8.1.2–8.2.2 (Vectorized/JIT pipelines, pipeline breakers, hash join internals)',
      ],
      terms: [
        'intra-query parallelism',
        'Exchange operator',
        'Morsel-Driven Parallelism',
        'morsel',
        'NUMA locality',
        'work stealing',
        'Worst-Case Optimal Join',
        'AGM bound',
        'Leapfrog Triejoin',
      ],
      slides: [
        {
          id: 'exchange-vs-morsel-parallelism',
          title: 'From Volcano Exchange to Morsel-Driven Parallelism',
          subtitle:
            'Static partitioning stalls 63 cores waiting for 1 skewed straggler — Morsel-Driven Parallelism (Leis et al., SIGMOD 2014) dynamically steals NUMA-local work.',
          tag: 'Many-Core SOTA',
          fragments: 3,
          takeaway:
            'Morsel-Driven Parallelism slices tables into ~100K-tuple NUMA-local morsels dynamically pulled by cores, eliminating skew stalls and cross-thread Exchange queue overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.66rem' }}>
              <ExchangeVsMorselSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Classical Volcano Exchange (1990)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Graefe&apos;s <code>Exchange</code> operator bolted parallelism onto existing plans via static
                      partitioning + cross-thread queues — simple, but helpless against <strong>data skew</strong> and
                      queue synchronization overhead.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Dynamic Morsels (~100K Tuples)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      A lightweight lock-free dispatcher hands each core one small <strong>morsel</strong> at a time.
                      If one morsel is dense/expensive, idle cores keep pulling other morsels — zero tail stragglers!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      NUMA First-Touch &amp; cgroup memory.high
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>NUMA</strong> (Non-Uniform Memory Access: multi-socket RAM where local memory is ~70 ns vs.
                      ~140 ns remote): Linux <code>first-touch</code> pins pages to the init thread&apos;s socket unless
                      workers init local morsels (or use <code>numactl --interleave=all</code>). Watch{' '}
                      <strong>cgroup <code>memory.high</code></strong> (container soft RAM cap whose direct reclaim
                      throttles threads)!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'intra-query parallelism',
            'Exchange operator',
            'Morsel-Driven Parallelism',
            'morsel',
            'NUMA locality',
            'NUMA first-touch',
            'cgroup memory.high',
            'work stealing',
          ],
          notes: (
            <>
              <p>
                Running a single heavy analytical query across all 64 or 128 cores of a modern server is called{' '}
                <strong>Intra-Query Parallelism</strong>. For two decades, engines relied on Goetz Graefe&apos;s{' '}
                <strong>Volcano <code>Exchange</code> operator</strong> (SIGMOD 1990), which statically divided inputs
                across worker threads and shuttled tuples through producer–consumer queues.
              </p>
              <p>
                <strong>NUMA 101 (Non-Uniform Memory Access):</strong> On a 2-socket or 4-socket server, each CPU socket
                is directly wired to its own local DRAM DIMMs (~70 ns access latency). Reading memory attached to{' '}
                <em>another</em> socket must traverse the cross-socket interconnect (Intel UPI or AMD Infinity Fabric),
                roughly doubling latency (~140 ns) and halving effective memory bandwidth. Static <code>Exchange</code>{' '}
                plans suffer three bottlenecks on NUMA servers: (1) predicate skew creates straggler cores, (2) shuffling
                tuples through cross-thread queues trashes caches, and (3) parallelism degree is frozen at compile time.
              </p>
              <p>
                In 2014, Viktor Leis, Peter Boncz, Alfons Kemper, and Thomas Neumann revolutionized parallel query
                execution with <strong>Morsel-Driven Parallelism</strong> (SIGMOD 2014, pioneered in HyPer):
              </p>
              <ul>
                <li>
                  <strong>1 Worker Thread per Physical Core:</strong> Threads execute the exact same pipeline code in
                  parallel without inserting <code>Exchange</code> operators into the plan.
                </li>
                <li>
                  <strong>Fine-Grained Morsels:</strong> Each base table is partitioned into small contiguous chunks
                  called <strong>morsels</strong> (~100,000 tuples). Each thread runs a morsel all the way from scan to
                  the next pipeline breaker in local cache before asking the dispatcher for the next morsel.
                </li>
                <li>
                  <strong>Elasticity:</strong> Between any two morsels, the scheduler can smoothly reallocate cores to
                  newly arrived interactive queries in microseconds!
                </li>
              </ul>
              <Callout kind="pitfall" title="NUMA First-Touch Allocation & cgroup memory.high Throttling">
                <p>
                  <strong>Linux <code>first-touch</code> Trap:</strong> Linux assigns physical DRAM pages to whichever
                  NUMA socket <em>first writes</em> to each 4 KiB page. If a single coordinator thread allocates and
                  zeroes a 128 GiB shared hash table or buffer pool on Socket 0, all pages lock onto Socket 0 — choking
                  Socket 1 workers on remote QPI/UPI links! In Morsel-Driven engines, workers allocate/initialize their
                  own NUMA-local partition buffers; for shared pools (PostgreSQL/InnoDB), launch with{' '}
                  <code>numactl --interleave=all</code> and set <code>innodb_numa_interleave=ON</code>.
                </p>
                <p style={{ marginTop: '0.35rem' }}>
                  <strong>Container <code>memory.high</code> Throttling:</strong> In Kubernetes/Docker cgroups v2, if
                  parallel hash-join/sort workers push <code>anon + file</code> past the soft{' '}
                  <code>memory.high</code> cap, Linux puts allocating threads to sleep in synchronous direct reclaim —
                  crushing 64-core query speed by 5–10× without triggering an OOMKill!
                </p>
              </Callout>
              <Callout kind="production" title="Industry-Wide Adoption">
                Morsel-Driven Parallelism is now the gold standard of modern OLAP engines: it powers{' '}
                <strong>HyPer</strong>, <strong>Umbra</strong>, <strong>DuckDB</strong>, <strong>ClickHouse</strong>,
                and <strong>Snowflake</strong>&apos;s execution layer!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Encapsulation of Parallelism in the Volcano Query Processing System',
              authors: 'Goetz Graefe',
              venue: 'ACM SIGMOD',
              year: 1990,
            },
            {
              label: 'Morsel-Driven Parallelism: A NUMA-Aware Query Evaluation Framework for the Many-Core Age',
              authors: 'Viktor Leis, Peter Boncz, Alfons Kemper, Thomas Neumann',
              venue: 'ACM SIGMOD',
              year: 2014,
            },
          ],
        },
        {
          id: 'parallel-pipelines-in-production',
          title: 'Parallel Hash Joins & The Modern Execution Landscape',
          subtitle:
            'How lock-free parallel pipelines coordinate across pipeline breakers — and how PostgreSQL, DuckDB, HyPer/Umbra, and Velox combine these ideas.',
          tag: 'Production Matrix',
          fragments: 2,
          takeaway:
            'Modern parallel hash joins avoid build-time lock contention via thread-local partitioned buffers, one barrier, and a 100% lock-free read-only probe phase.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <Fragment index={1} focusMode="highlight">
                <ParallelHashJoinSvg />
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem', overflowX: 'auto' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Production Query Execution Engines at a Glance
                  </div>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      fontSize: '0.77rem',
                      textAlign: 'left',
                    }}
                  >
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                        <th style={{ padding: '0.35rem 0.45rem' }}>Engine</th>
                        <th style={{ padding: '0.35rem 0.45rem' }}>Execution Model</th>
                        <th style={{ padding: '0.35rem 0.45rem' }}>Parallelism Model</th>
                        <th style={{ padding: '0.35rem 0.45rem' }}>Signature Strength</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.38rem 0.45rem', fontWeight: 700, color: 'var(--text)' }}>PostgreSQL 16+</td>
                        <td style={{ padding: '0.38rem 0.45rem' }}>Volcano Pull (+ optional LLVM JIT)</td>
                        <td style={{ padding: '0.38rem 0.45rem' }}>Process-based Gather + Parallel Hash</td>
                        <td style={{ padding: '0.38rem 0.45rem', color: 'var(--text-secondary)' }}>Rock-solid OLTP + rich indexes/MVCC</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.38rem 0.45rem', fontWeight: 700, color: 'var(--ok)' }}>DuckDB</td>
                        <td style={{ padding: '0.38rem 0.45rem' }}>Vectorized (2,048-row DataChunks)</td>
                        <td style={{ padding: '0.38rem 0.45rem' }}>Morsel-Driven Push Pipelines</td>
                        <td style={{ padding: '0.38rem 0.45rem', color: 'var(--text-secondary)' }}>0 ms compile, in-process Parquet OLAP</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.38rem 0.45rem', fontWeight: 700, color: 'var(--purple)' }}>HyPer / Umbra</td>
                        <td style={{ padding: '0.38rem 0.45rem' }}>Data-Centric Push JIT (Flying Start)</td>
                        <td style={{ padding: '0.38rem 0.45rem' }}>NUMA-Aware Morsel-Driven</td>
                        <td style={{ padding: '0.38rem 0.45rem', color: 'var(--text-secondary)' }}>Register-resident loops + fast startup</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.38rem 0.45rem', fontWeight: 700, color: 'var(--accent)' }}>Meta Velox / Photon</td>
                        <td style={{ padding: '0.38rem 0.45rem' }}>C++ Vectorized SIMD Engine</td>
                        <td style={{ padding: '0.38rem 0.45rem' }}>Task/Driver Pool + Distributed Exchange</td>
                        <td style={{ padding: '0.38rem 0.45rem', color: 'var(--text-secondary)' }}>Unified lakehouse backend (Presto/Spark)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Morsel-Driven Parallelism', 'intra-query parallelism'],
          notes: (
            <>
              <p>
                Notice how cleanly <strong>Pipeline Breakers</strong> (Section 8.1.1) double as{' '}
                <strong>Parallel Synchronization Barriers</strong>: inside any streaming pipeline (e.g.,{' '}
                <code>Scan → Filter → HashBuildLocal</code>), every core operates on completely private state with zero
                cross-core locking. Cores synchronize <em>only</em> at the pipeline breaker barrier, then launch the
                next pipeline across all cores!
              </p>
              <p>
                Even PostgreSQL — historically a single-process-per-connection Volcano engine — added{' '}
                <strong>Parallel Seq Scan</strong>, <strong>Parallel Hash Join</strong> (sharing one dynamic shared
                memory hash table across worker processes), and <strong>Parallel Hash Aggregate</strong>, bridging much
                of the single-query multicore gap for mixed OLTP/analytics workloads.
              </p>
              <Callout kind="production" title="Bridge to Distributed Joins (Spark, Trino & Snowflake)">
                Grace Hash Join&apos;s single-node disk math maps 1-to-1 onto distributed cloud warehouses (covered in
                detail in Chapter 11): when the smaller build table <MathFormula tex="R" /> fits in node RAM, engines
                run a <strong>Broadcast Hash Join</strong> (replicated <MathFormula tex="R" /> on every worker, zero
                shuffle of huge <MathFormula tex="S" /> — the distributed analog of <MathFormula tex="M \le B - 2" />!).
                When both tables are huge, engines run a <strong>Shuffle (Repartition) Hash Join</strong> — applying{' '}
                <MathFormula tex="h_1(\text{key}) \bmod P" /> across the network instead of temp disk!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'DuckDB: an Embeddable Analytical Database',
              authors: 'Mark Raasveldt, Hannes Mühleisen',
              venue: 'ACM SIGMOD',
              year: 2019,
            },
            {
              label: 'Velox: Meta’s Unified Execution Engine',
              authors: 'Pedro Pedreira et al.',
              venue: 'PVLDB',
              year: 2022,
            },
          ],
        },
        {
          id: 'composable-data-stack-and-hft',
          title: 'SOTA Ecosystem: Composable Data Stack & HFT Vectorization',
          subtitle:
            'Modern engines standardize memory (Apache Arrow) and plans (Substrait) so Velox and DataFusion plug anywhere — echoing kdb+/q’s HFT tick vectorization.',
          tag: 'SOTA Ecosystem',
          fragments: 2,
          takeaway:
            'Substrait + Apache Arrow + Velox/DataFusion decouple planners from vectorized executors with zero-copy sharing, while kdb+/q hits sub-ms HFT analytics via contiguous column arrays.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.64rem' }}>
              <ComposableStackAndHftSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.58rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Composable Stack: Arrow · Substrait · DataFusion · Velox
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Instead of rebuilding parsers and optimizers per engine, <strong>Substrait</strong> encodes a
                      portable relational plan, <strong>Apache Arrow</strong> provides a language-agnostic zero-copy
                      columnar memory layout, and <strong>DataFusion</strong> (Rust) / <strong>Meta Velox</strong>{' '}
                      (C++) execute vectorized SIMD pipelines directly on Arrow buffers.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.58rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      HFT Tick-DB Vectorization &amp; Pinned Execution (kdb+ / LMAX)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>kdb+ / q</strong> stores columns as contiguous memory-mapped arrays so <code>asof</code>{' '}
                      joins run in tight C vector loops; ultra-low-latency <strong>HFT</strong> (High-Frequency
                      Trading) engines isolate cores via Linux <code>isolcpus</code> / <code>nohz_full</code> (no
                      scheduler/timer interrupts) &amp; <code>mlockall()</code> (no page faults), offloading{' '}
                      <code>fsync()</code> to an async <code>O_DIRECT</code> (unbuffered) <strong>SPSC</strong>{' '}
                      (Single-Producer Single-Consumer) ring-buffer logger!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['vectorized execution', 'SIMD', 'operator tree', 'isolcpus', 'nohz_full', 'mlockall'],
          notes: (
            <Callout kind="research" title="Composable Data Stack & HFT Linux Execution Bridging">
              <p>
                Two complementary SOTA trends illustrate how deeply columnar vectorization has reshaped modern data
                systems:
              </p>
              <ul>
                <li>
                  <strong>The Composable Data Stack:</strong> Historically, every engine (Presto, Spark, Hive, Postgres)
                  reimplemented its own memory layout, expressions, and vectorized operators. Today,{' '}
                  <strong>Apache Arrow</strong> defines a standardized in-memory columnar format (with validity bitmaps,
                  offsets, and Arrow Flight / C Data Interface zero-copy sharing), <strong>Substrait</strong> defines a
                  portable Protobuf representation of relational algebra plans, and reusable vectorized engines like{' '}
                  <strong>Apache DataFusion</strong> (Rust) and <strong>Meta Velox</strong> (C++) plug beneath Spark
                  (Gluten), Presto (Prestissimo), Polars, and custom startups.
                </li>
                <li>
                  <strong>HFT Vectorization &amp; Real-Time Linux Hygiene (kdb+ / q, Matching Engines):</strong>{' '}
                  High-frequency trading engines store market trades and order-book quotes as contiguous column vectors
                  so <code>q</code> primitives (<code>aj</code> as-of joins, <code>select vwap by sym</code>) dispatch
                  per column rather than per tick. To guarantee sub-microsecond tail latency on Linux, HFT execution
                  threads isolate dedicated cores from the CFS scheduler (<code>isolcpus</code>), suppress kernel timer
                  interrupts (<code>nohz_full</code>), pin all memory against page faults (
                  <code>mlockall(MCL_CURRENT | MCL_FUTURE)</code>), and strictly decouple <code>fsync()</code>{' '}
                  durability from the pinned hot thread via a lock-free SPSC (Single-Producer, Single-Consumer) ring
                  buffer drained by a separate async <code>O_DIRECT</code> logger thread.
                </li>
              </ul>
            </Callout>
          ),
        },
        {
          id: 'yannakakis-acyclic-joins',
          title: 'Acyclic Multi-Way Joins: GYO Reduction & Yannakakis (VLDB 1981)',
          subtitle:
            'Before jumping to Worst-Case Optimal Joins for cycles, how do we solve acyclic multi-table joins in provably optimal O(|IN| + |OUT|) time?',
          tag: 'Join Theory',
          fragments: 2,
          takeaway:
            'GYO reduction tests join hypergraph acyclicity; for acyclic queries, Yannakakis’s 2-pass semijoin reduction (bottom-up then top-down) prunes every dangling tuple in O(|IN| + |OUT|) time!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.55rem 0.72rem', borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.82rem', marginBottom: '0.2rem' }}>
                      1. GYO Acyclicity Test (Graham / Yu–Ozsoyoğlu)
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', background: 'var(--bg-code)', padding: '0.35rem 0.48rem', borderRadius: 5, marginBottom: '0.28rem', lineHeight: 1.48 }}>
                      Acyclic: R(a,b) ⋈ S(b,c) ⋈ T(c,d)  → reduces to ∅ ✓<br />
                      Cyclic:  R(a,b) ⋈ S(b,c) ⋈ T(c,a)  → triangle remains ✗
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Repeatedly eliminate <em>ears</em>: (1) drop attributes appearing in only 1 relation, and (2)
                      delete any relation whose attributes are a subset of another. Reducible to <code>∅</code> ⇔ a{' '}
                      <strong>Join Tree</strong> exists!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.55rem 0.72rem', borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.82rem', marginBottom: '0.2rem' }}>
                      2. Yannakakis 2-Pass Semijoin Reduction (VLDB 1981)
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', background: 'var(--bg-code)', padding: '0.35rem 0.48rem', borderRadius: 5, marginBottom: '0.28rem', lineHeight: 1.48 }}>
                      1) Bottom-Up: P ← P ⋉ C  (leaves → root)<br />
                      2) Top-Down:  C ← C ⋉ P  (root → leaves)<br />
                      3) Join Tree: Every surviving row joins! ⇒ O(|IN| + |OUT|)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Even on an acyclic chain <MathFormula tex="R \bowtie S \bowtie T" />, naive binary joins can
                      materialize <MathFormula tex="\Theta(N^2)" /> doomed intermediates that fail at <MathFormula tex="T" />
                      . Yannakakis guarantees intermediate size never exceeds <MathFormula tex="|\text{OUT}|" />!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2} focusMode="highlight">
                <div className="lab-banner lab-banner--ok" style={{ padding: '0.45rem 0.68rem', fontSize: '0.76rem' }}>
                  <strong>Production Bridge:</strong> Exact Yannakakis semijoin sweeps inspire DuckDB/Umbra/Spark{' '}
                  <strong>Dynamic Bloom-Filter Semi-Join Pushdowns</strong> (§8.2.2) and{' '}
                  <strong>Predicate Transfer / full-reducer</strong> extensions for star-schema queries — whereas{' '}
                  <em>cyclic</em> queries that fail GYO require WCOJ (next slide)!
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Yannakakis algorithm', 'GYO reduction', 'acyclic query', 'join tree', 'semijoin reduction'],
          notes: (
            <>
              <p>
                A fundamental dichotomy in relational join theory separates <strong>acyclic</strong> queries (which
                admit a tree decomposition called a <em>Join Tree</em>) from <strong>cyclic</strong> queries (like
                triangles):
              </p>
              <ul>
                <li>
                  <strong>GYO Reduction (Graham 1979; Yu &amp; Ozsoyoğlu 1979):</strong> Given a query hypergraph (vertices
                  = attributes, hyperedges = relations), repeatedly (1) remove vertices belonging to only one hyperedge,
                  and (2) remove any hyperedge contained in another. The query is <em>α-acyclic</em> if and only if
                  GYO reduces the hypergraph to the empty set, and the elimination sequence constructs a{' '}
                  <strong>Join Tree</strong> (where for every attribute <MathFormula tex="x" />, the nodes containing{' '}
                  <MathFormula tex="x" /> form a connected subtree).
                </li>
                <li>
                  <strong>Yannakakis&apos;s Algorithm (VLDB 1981):</strong> On any acyclic join tree, a{' '}
                  <strong>bottom-up semijoin pass</strong> (<MathFormula tex="P \leftarrow P \ltimes C" />) followed by
                  a <strong>top-down semijoin pass</strong> (<MathFormula tex="C \leftarrow C \ltimes P" />) achieves a{' '}
                  <em>full reducer</em>: every remaining tuple in every table participates in at least one global output
                  tuple! Materializing the joins bottom-up afterward produces zero dead intermediates, bounding total
                  runtime at <MathFormula tex="O(|\text{IN}| + |\text{OUT}|)" /> — input-plus-output optimal!
                </li>
              </ul>
              <Callout kind="research" title="Why Don’t All SQL Engines Run Exact Yannakakis Everywhere?">
                Classic engines use Bloom-filter semijoin pushdown (approximate 1-pass semijoin) because exact
                2-pass semijoins double hash-table probes when selectivity is low. However, for multi-way star/snowflake
                joins with skewed fanouts (like TPC-H / JOB benchmarks), modern systems increasingly apply full or
                selective Yannakakis reductions to prevent <MathFormula tex="\Theta(N^2)" /> intermediate blowups!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Algorithms for Acyclic Database Schemes',
              authors: 'Mihalis Yannakakis',
              venue: 'VLDB',
              year: 1981,
              note: 'Proved O(|IN| + |OUT|) optimal evaluation for acyclic conjunctive queries via 2-pass semijoin reduction.',
            },
          ],
        },
        {
          id: 'worst-case-optimal-joins',
          title: 'Beyond Binary Joins: Worst-Case Optimal Joins (WCOJ)',
          subtitle:
            'On cyclic graph & fraud-ring queries, EVERY binary join tree can explode to Θ(N²) intermediates — even when the true output is bounded by O(N¹·⁵)!',
          tag: 'Frontier Research',
          fragments: 2,
          takeaway:
            'Worst-Case Optimal Joins join one variable at a time across all relations simultaneously, matching the AGM bound O(N¹·⁵) where every binary join hits Θ(N²).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.66rem' }}>
              <WcojTriangleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Binary Joins Fail Cyclic Queries
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      For the triangle query <MathFormula tex="R(a,b) \bowtie S(b,c) \bowtie T(c,a)" /> over{' '}
                      <MathFormula tex="N" /> edges, the densest clique has <MathFormula tex="V \approx \sqrt{2N}" />{' '}
                      vertices, yielding the <strong>Atserias–Grohe–Marx (AGM) bound</strong> of at most{' '}
                      <MathFormula tex="O(V^3) = O(N^{3/2})" /> triangles — yet any binary join first materializes up to{' '}
                      <MathFormula tex="\Theta(N^2)" /> doomed 2-hop paths!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Variable-at-a-Time Nested Trie Intersection
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Leapfrog Triejoin (LFTJ, Veldhuizen 2014)</strong> and <strong>Free Join</strong> (Wang
                      et al., SIGMOD 2023) index relations as nested attribute tries (e.g.,{' '}
                      <code>R[a] → sorted list of b</code>) and intersect one variable at a time across all tables,
                      matching <MathFormula tex="O(N^{3/2})" /> worst-case work!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Worst-Case Optimal Join', 'AGM bound', 'Leapfrog Triejoin'],
          notes: (
            <>
              <p>
                Every classical relational engine — PostgreSQL, MySQL, DuckDB, Spark — executes multi-table joins as a
                tree of <strong>binary joins</strong> (joining two relations at a time). For acyclic star/snowflake
                schemas (typical SQL business analytics), binary hash joins are optimal.
              </p>
              <p>
                However, in <strong>graph analytics, fraud detection, knowledge graphs, and social networks</strong>,
                queries frequently contain <strong>cycles</strong> — the canonical example being finding triangles (3
                accounts transferring money in a ring: <MathFormula tex="A \to B \to C \to A" />). Atserias, Grohe,
                and Marx (FOCS 2008) proved the tight worst-case output size bound (the <strong>AGM bound</strong>):
                a graph with <MathFormula tex="N" /> edges can contain at most <MathFormula tex="N^{3/2}" /> triangles.
                Yet any binary join plan must first join two edge tables, producing up to{' '}
                <MathFormula tex="\Theta(N^2)" /> 2-hop wedges before the third table filters them out.
              </p>
              <p>
                <strong>Worst-Case Optimal Join (WCOJ)</strong> algorithms break out of binary join trees by joining{' '}
                <strong>one attribute (variable) at a time</strong> across all relations simultaneously. Recent work
                like <strong>Free Join</strong> (Wang, Willsey &amp; Suciu, SIGMOD 2023) unifies classical binary hash
                joins and WCOJ into a single framework, letting modern engines like <strong>Umbra</strong> and{' '}
                <strong>KùzuDB</strong> get the best of both worlds!
              </p>
              <Callout kind="research" title="Bridge to Chapter 9: Query Optimization">
                Now that we know EVERY physical operator, execution engine, join cost formula, and parallel framework,
                one huge question remains: <strong>how does the DBMS automatically pick the winning plan</strong> out
                of millions of legal operator trees? That is the exact problem solved in Chapter 9 (Query Optimization
                &amp; Cost Models)!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Size Bounds and Query Plans for Relational Joins',
              authors: 'Albert Atserias, Martin Grohe, Dániel Marx',
              venue: 'FOCS / SIAM Journal on Computing',
              year: 2008,
            },
            {
              label: 'Triejoin: A Simple, Worst-Case Optimal Join Algorithm',
              authors: 'Todd L. Veldhuizen',
              venue: 'ICDT',
              year: 2014,
            },
            {
              label: 'Free Join: Unifying Worst-Case Optimal and Traditional Joins',
              authors: 'Yisu Remy Wang, Max Willsey, Dan Suciu',
              venue: 'ACM SIGMOD',
              year: 2023,
            },
          ],
        },
        {
          id: 'parallelism-sota-check',
          title: 'Retrieval Check: Defeating Skew with Morsel-Driven Parallelism',
          subtitle: 'Predict how a 64-core server behaves when matching rows are heavily skewed toward the first 10% of a table.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 64-core dual-socket NUMA server scans 1B rows (Scan → Filter → HashProbe).
80% of rows that pass the Filter live in the first 10% of pages (severe positional skew).
- Under static range partitioning (Volcano Exchange): 58 cores finish in 0.2 s; 6 cores stall for 4.5 s (query time = 4.5 s)."
              prompt="How does Morsel-Driven Parallelism eliminate this 22× tail slowdown?"
              options={[
                {
                  id: 'a',
                  label: 'It pre-sorts the entire 1B-row table before scanning so matching rows spread evenly',
                  detail: 'Pre-sorting 1B rows would cost far more than the scan itself.',
                },
                {
                  id: 'b',
                  label: 'It slices the table into ~100K-row morsels dynamically pulled by idle cores, so all 64 cores help chew through the dense region and finish together',
                  detail: 'Fine-grained dynamic work-stealing (preferring NUMA-local morsels first) automatically balances skewed work without static Exchange queues.',
                },
                {
                  id: 'c',
                  label: 'It executes the entire query on 1 single core with AVX-512 SIMD to avoid NUMA traffic',
                  detail: 'Using 1 of 64 cores leaves 98% of the server idle.',
                },
                {
                  id: 'd',
                  label: 'It replaces the Hash Join with a Worst-Case Optimal Join (WCOJ)',
                  detail: 'WCOJ solves cyclic multi-way join explosions, not positional scan skew.',
                },
              ]}
              correctId="b"
              explanation="With 1B rows split into ~10,000 tiny morsels of 100K rows each, the 58 cores that race through the sparse 90% of the table immediately keep pulling remaining morsels from the dense 10% region (stealing cross-NUMA only once their local socket runs dry). Instead of 58 cores sitting idle for 4.3 seconds waiting on 6 unlucky cores, all 64 cores stay busy until the very last morsel finishes (~0.5 s total)!"
            />
          ),
          notes: (
            <>
              <p>
                Contrast the two execution patterns on this 64-core NUMA server: under static range partitioning
                (Volcano <code>Exchange</code>), 58 cores finish the sparse 90% of the table in 0.2 s and sit idle at
                the pipeline barrier while 6 cores churn for 4.5 s through the dense 10%. Under{' '}
                <strong>Morsel-Driven Parallelism</strong>, splitting 1B rows into ~10,000 fine-grained morsels (~100K
                rows each) lets those 58 faster cores dynamically steal remaining dense morsels (preferring NUMA-local
                socket memory first, then cross-socket once local morsels drain) so all 64 cores finish together.
              </p>
              <p>
                Notice why the distractors fail: pre-sorting 1B rows (option a) costs far more I/O than the scan itself;
                running on 1 core (option c) abandons 98% of server compute; and WCOJ (option d) cures cyclic
                multi-way join explosions, not single-table positional scan skew. Dynamic morsel stealing also absorbs
                OS scheduler jitter and co-resident noisy-neighbor stalls seamlessly.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
