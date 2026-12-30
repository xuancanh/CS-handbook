import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { CacheSimulatorLab } from './labs/CacheSimulatorLab';

function LocalityRowColSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Temporal Locality and Spatial Locality with C row-major versus column-major array traversal fetching 64-byte cache lines"
    >
      <defs>
        <marker
          id="locArrowOk"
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
          id="locArrowDanger"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top Two Locality Pills */}
      <rect x="16" y="10" width="398" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        Temporal Locality (Reuse in Time)
      </text>
      <text x="30" y="48" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        sum, i, j, hot table entry → touched every iteration
      </text>
      <text x="30" y="61" fontSize="9.3" fill="var(--text-muted)">
        Stays pinned in Registers / L1d (1.2 ns hits)
      </text>

      <rect x="426" y="10" width="398" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="440" y="30" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Spatial Locality (Reuse in Space)
      </text>
      <text x="440" y="48" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        1 cache miss loads 64 B = 16 consecutive int32_t!
      </text>
      <text x="440" y="61" fontSize="9.3" fill="var(--text-muted)">
        Neighbors a[i][j+1..j+15] arrive &ldquo;for free&rdquo; in L1d
      </text>

      {/* Left Panel: Row-Major */}
      <rect x="16" y="80" width="398" height="248" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="30" y="102" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Row-Major: a[i][j] (Sequential +4 B Stride)
      </text>

      <rect x="28" y="112" width="374" height="54" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="38" y="128" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        for (int i = 0; i &lt; N; ++i)
      </text>
      <text x="38" y="143" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'  '}for (int j = 0; j &lt; N; ++j)
      </text>
      <text x="38" y="158" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'    '}sum += a[i][j];  // walks across 64 B line!
      </text>

      {/* 64 B cache line visual (Row 0) */}
      <text x="30" y="185" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 Fetched 64-Byte Cache Line (16 × int32_t):
      </text>
      {[
        { label: '[0][0]', sub: 'MISS', miss: true },
        { label: '[0][1]', sub: 'HIT', miss: false },
        { label: '[0][2]', sub: 'HIT', miss: false },
        { label: '[0][3]', sub: 'HIT', miss: false },
        { label: '...', sub: 'HIT', miss: false },
        { label: '[0][14]', sub: 'HIT', miss: false },
        { label: '[0][15]', sub: 'HIT', miss: false },
      ].map((cell, idx) => {
        const cx = 28 + idx * 53.5;
        return (
          <g key={`rm-${idx}`}>
            <rect
              x={cx}
              y="194"
              width="50"
              height="40"
              rx="4"
              fill={cell.miss ? 'var(--warn-soft)' : 'var(--ok-soft)'}
              stroke={cell.miss ? 'var(--warn)' : 'var(--ok)'}
              strokeWidth="1.3"
            />
            <text x={cx + 25} y="211" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {cell.label}
            </text>
            <text
              x={cx + 25}
              y="226"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={cell.miss ? 'var(--warn)' : 'var(--ok)'}
            >
              {cell.sub}
            </text>
          </g>
        );
      })}
      <line x1="42" y1="248" x2="386" y2="248" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#locArrowOk)" />
      <text x="214" y="263" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Access order: 1 → 2 → 3 → ... → 16 (contiguous)
      </text>

      <rect x="28" y="274" width="374" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="215" y="292" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        15 / 16 Spatial L1 Hits (93.75% Hit Rate)
      </text>
      <text x="215" y="308" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        100% of every fetched 64-byte line is consumed + HW prefetcher locks on
      </text>

      {/* Right Panel: Column-Major */}
      <rect x="426" y="80" width="398" height="248" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="440" y="102" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Column-Major: a[j][i] (Strided +4·N Bytes!)
      </text>

      <rect x="438" y="112" width="374" height="54" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="448" y="128" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        for (int i = 0; i &lt; N; ++i)
      </text>
      <text x="448" y="143" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'  '}for (int j = 0; j &lt; N; ++j)
      </text>
      <text x="448" y="158" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        {'    '}sum += a[j][i];  // jumps to a new line each step!
      </text>

      {/* Three separate 64B lines wasted */}
      {[
        { y: 180, cell: '[0][0]', row: 'Row 0 Line (64 B)' },
        { y: 210, cell: '[1][0]', row: 'Row 1 Line (64 B)' },
        { y: 240, cell: '[2][0]', row: 'Row 2 Line (64 B)' },
      ].map((r, idx) => (
        <g key={r.cell}>
          <rect x="438" y={r.y} width="62" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
          <text x="469" y={r.y + 15} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            {r.cell} ✕
          </text>
          <rect x="504" y={r.y} width="308" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 2" />
          <text x="658" y={r.y + 15} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            {r.row}: 60 unused bytes evicted before reuse!
          </text>
          {idx < 2 && (
            <line
              x1="469"
              y1={r.y + 24}
              x2="469"
              y2={r.y + 30}
              stroke="var(--danger)"
              strokeWidth="1.6"
              markerEnd="url(#locArrowDanger)"
            />
          )}
        </g>
      ))}

      <rect x="438" y="274" width="374" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="625" y="292" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        100% Cache Misses per Step (16× More DRAM Traffic!)
      </text>
      <text x="625" y="308" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Fetches 64 B, reads 4 B, discards 60 B → 93.75% bandwidth wasted
      </text>
    </svg>
  );
}

function WorkedCacheLookupSvg() {
  return (
    <svg
      viewBox="0 0 840 362"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Step-by-step worked cache lookup of concrete address 0x1A4C in a 1 KiB 2-way set-associative cache, followed by comparison against direct-mapped and fully-associative organizations"
    >
      <defs>
        <marker
          id="lkArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="lkArrowWarn"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker
          id="lkArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Address Breakdown Banner */}
      <rect x="16" y="8" width="808" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="30" y="27" fontSize="11" fontWeight="700" fill="var(--text)">
        Worked Lookup: Address{' '}
        <tspan fontFamily="var(--font-mono)" fill="var(--accent)">
          0x1A4C
        </tspan>{' '}
        (
        <tspan fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          0001 1010 0100 1100₂
        </tspan>
        ) in a 1 KiB, 2-Way Set-Associative Cache (8 Sets × 2 Ways × 64 B)
      </text>

      {/* Sliced fields */}
      <rect x="30" y="36" width="290" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="175" y="55" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Tag [15:9] = 0001101 (0x0D)
      </text>

      <rect x="328" y="36" width="194" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="425" y="55" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Index [8:6] = 001 (Set 1)
      </text>

      <rect x="530" y="36" width="280" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="670" y="55" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Offset [5:0] = 001100 (12 → Word 3)
      </text>

      {/* Routing wires from Address to 3 Steps */}
      <path d="M 425 66 L 425 82 L 154 82 L 154 96" fill="none" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#lkArrowWarn)" />
      <path d="M 175 66 L 175 78 L 444 78 L 444 96" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lkArrowAccent)" />
      <path d="M 670 66 L 670 96" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#lkArrowOk)" />

      {/* Step 1: Set Decoder & SRAM Array */}
      <rect x="16" y="100" width="286" height="142" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="28" y="119" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Step 1: Index Picks Set 1
      </text>

      {/* Set 0 */}
      <rect x="26" y="128" width="266" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="34" y="143" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Set 0:  W0[V=1, 0x02]  |  W1[V=0, —]
      </text>

      {/* Set 1 (Highlighted) */}
      <rect x="26" y="154" width="266" height="48" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="34" y="170" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Set 1 ► W0: V=1 · Tag=0x14 · [64 B]
      </text>
      <text x="34" y="191" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'        '}W1: V=1 · Tag=0x0D · [64 B] ★
      </text>

      {/* Set 2..7 */}
      <rect x="26" y="208" width="266" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="34" y="224" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        V=1: valid line (V=0 after reset/flush → ignore)
      </text>

      {/* Arrow Step 1 -> Step 2 */}
      <line x1="302" y1="178" x2="326" y2="178" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lkArrowAccent)" />

      {/* Step 2: Parallel Tag Comparators */}
      <rect x="330" y="100" width="234" height="142" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="342" y="119" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Step 2: Parallel Tag Check
      </text>

      <rect x="342" y="130" width="210" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="447" y="146" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Way 0: (0x14 == 0x0D) &amp;&amp; V
      </text>
      <text x="447" y="160" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        → 0 (Mismatch)
      </text>

      <rect x="342" y="172" width="210" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="447" y="188" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Way 1: (0x0D == 0x0D) &amp;&amp; V
      </text>
      <text x="447" y="202" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        → 1 (MATCH! Select Way 1)
      </text>

      <text x="447" y="229" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        OR Gate → CACHE HIT!
      </text>

      {/* Arrow Step 2 -> Step 3 */}
      <line x1="564" y1="178" x2="588" y2="178" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#lkArrowOk)" />

      {/* Step 3: Offset Mux & Word Extraction */}
      <rect x="592" y="100" width="232" height="142" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="604" y="119" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Step 3: Offset Extracts Word
      </text>
      <text x="604" y="138" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Way 1 Data Line (64 Bytes):
      </text>

      {/* Mini byte blocks */}
      {[
        { label: '0..3', hit: false },
        { label: '4..7', hit: false },
        { label: '8..11', hit: false },
        { label: '12..15', hit: true },
        { label: '16..63', hit: false },
      ].map((blk, i) => {
        const bx = 602 + i * 42.5;
        return (
          <g key={blk.label}>
            <rect
              x={bx}
              y="148"
              width="39"
              height="34"
              rx="4"
              fill={blk.hit ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={blk.hit ? 'var(--ok)' : 'var(--border)'}
              strokeWidth={blk.hit ? 1.8 : 1}
            />
            <text
              x={bx + 19.5}
              y="169"
              textAnchor="middle"
              fontSize="8.3"
              fontWeight={blk.hit ? '700' : '400'}
              fontFamily="var(--font-mono)"
              fill={blk.hit ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {blk.label}
            </text>
          </g>
        );
      })}

      <rect x="604" y="196" width="208" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="708" y="211" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Offset 12 (0x0C) → Word 3
      </text>
      <text x="708" y="224" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Delivered to Load Unit in ~4–5 cyc
      </text>

      {/* Bottom 3-Way Organization Comparison */}
      <text x="16" y="264" fontSize="11" fontWeight="700" fill="var(--text)">
        Same 1 KiB Capacity (16 × 64 B Lines) — Comparing All Three Organizations on Address 0x1A4C:
      </text>

      {[
        {
          x: 16,
          title: 'Direct-Mapped (1-Way)',
          meta: '16 sets × 1 way · 1 comparator',
          slice: 'Tag 0x06 | Set 9 | Off 12',
          note: 'Fastest & lowest power, worst conflicts',
          tone: 'var(--warn-soft)',
          stroke: 'var(--warn)',
          fg: 'var(--warn)',
        },
        {
          x: 292,
          title: '2-Way Set-Associative',
          meta: '8 sets × 2 ways · 2 comparators',
          slice: 'Tag 0x0D | Set 1 | Off 12',
          note: 'L1/L2/L3 sweet spot (4–16 ways)',
          tone: 'var(--ok-soft)',
          stroke: 'var(--ok)',
          fg: 'var(--ok)',
        },
        {
          x: 568,
          title: 'Fully-Associative (16-Way)',
          meta: '1 set × 16 ways · 16 CAM comps',
          slice: 'Tag 0x069 | no idx | Off 12',
          note: 'Zero conflicts, high power (tiny TLBs, Sec 6.2)',
          tone: 'var(--purple-soft)',
          stroke: 'var(--purple)',
          fg: 'var(--purple)',
        },
      ].map((org) => (
        <g key={org.title}>
          <rect x={org.x} y="272" width="256" height="82" rx="8" fill={org.tone} stroke={org.stroke} strokeWidth="1.5" />
          <text x={org.x + 12} y="291" fontSize="10.8" fontWeight="700" fill={org.fg}>
            {org.title}
          </text>
          <text x={org.x + 12} y="307" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {org.meta}
          </text>
          <text x={org.x + 12} y="324" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {org.slice}
          </text>
          <text x={org.x + 12} y="342" fontSize="9.2" fill="var(--text-muted)">
            {org.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

function WritePoliciesSvg() {
  return (
    <svg
      viewBox="0 0 840 326"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of cache write policies: Write-Through versus Write-Back with Dirty Bit on write hits, and Write-Allocate versus No-Write-Allocate on write misses"
    >
      <defs>
        <marker
          id="wpArrowWarn"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker
          id="wpArrowOk"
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
          id="wpArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="wpArrowPurple"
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

      {/* Section 1 Header: Write Hit */}
      <text x="16" y="18" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. On a WRITE HIT — When Does Modified Data Reach Lower Memory?
      </text>

      {/* Write-Through */}
      <rect x="16" y="28" width="398" height="132" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="30" y="48" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Write-Through (WT)
      </text>
      <rect x="28" y="60" width="76" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="66" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CPU Store
      </text>
      <line x1="104" y1="76" x2="128" y2="76" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#wpArrowWarn)" />
      <rect x="132" y="60" width="74" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="169" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L1 Cache
      </text>
      <line x1="206" y1="76" x2="230" y2="76" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#wpArrowWarn)" />
      <rect x="234" y="60" width="74" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="271" y="75" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Write Buf
      </text>
      <text x="271" y="87" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        (FIFO)
      </text>
      <line x1="308" y1="76" x2="332" y2="76" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#wpArrowWarn)" />
      <rect x="336" y="60" width="66" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="369" y="80" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L2/DRAM
      </text>
      <text x="30" y="114" fontSize="9.6" fill="var(--text)">
        • Simple recovery (no Dirty bit; L2 always holds fresh copy)
      </text>
      <text x="30" y="132" fontSize="9.6" fontWeight="600" fill="var(--danger)">
        • Cost: EVERY store consumes L2/bus write bandwidth!
      </text>
      <text x="30" y="149" fontSize="9.2" fill="var(--text-muted)">
        1,000 updates to sum++ → 1,000 downstream writes
      </text>

      {/* Write-Back */}
      <rect x="426" y="28" width="398" height="132" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="440" y="48" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Write-Back (WB) + Dirty Bit — Modern L1/L2/L3 Standard
      </text>
      <rect x="438" y="60" width="76" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="476" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CPU Store
      </text>
      <line x1="514" y1="76" x2="540" y2="76" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#wpArrowOk)" />
      <rect x="544" y="60" width="114" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="601" y="74" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L1 (Set D = 1)
      </text>
      <text x="601" y="87" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        0 bus traffic!
      </text>
      <line x1="658" y1="76" x2="728" y2="76" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#wpArrowOk)" />
      <text x="693" y="69" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        evict D=1
      </text>
      <rect x="732" y="60" width="80" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="772" y="75" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        WB Buffer
      </text>
      <text x="772" y="87" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        → L2/DRAM
      </text>
      <text x="440" y="114" fontSize="9.6" fill="var(--text)">
        • Coalesces 1,000 stores to same line into ONE eviction writeback
      </text>
      <text x="440" y="132" fontSize="9.6" fontWeight="600" fill="var(--ok)">
        • Clean evictions (D = 0) are silently discarded (zero bus cost!)
      </text>
      <text x="440" y="149" fontSize="9.2" fill="var(--text-muted)">
        Requires Dirty bit + coherence protocol (MESI/MOESI, Ch. 7)
      </text>

      {/* Section 2 Header: Write Miss */}
      <text x="16" y="184" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2. On a WRITE MISS — Should We Load the 64 B Line Into L1 First?
      </text>

      {/* Write-Allocate */}
      <rect x="16" y="194" width="398" height="120" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="214" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Write-Allocate (Read-For-Ownership, RFO)
      </text>
      <rect x="28" y="224" width="174" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="115" y="243" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Fetch 64 B Line (RFO)
      </text>
      <line x1="202" y1="239" x2="226" y2="239" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#wpArrowAccent)" />
      <rect x="230" y="224" width="172" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="316" y="243" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Write Word in L1 (D=1)
      </text>
      <text x="30" y="274" fontSize="9.6" fill="var(--text)">
        • Natural partner of <tspan fontWeight="700">Write-Back</tspan>: next 15 stores hit L1!
      </text>
      <text x="30" y="292" fontSize="9.4" fill="var(--text-muted)">
        • RFO pitfall: full-line overwrites (memset) waste a read unless bypassed
      </text>

      {/* No-Write-Allocate */}
      <rect x="426" y="194" width="398" height="120" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="440" y="214" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        No-Write-Allocate (Write-Around / Non-Temporal)
      </text>
      <rect x="438" y="224" width="128" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="502" y="243" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        CPU Store (Miss)
      </text>
      <line x1="566" y1="239" x2="652" y2="239" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#wpArrowPurple)" />
      <text x="609" y="232" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        bypass L1!
      </text>
      <rect x="656" y="224" width="156" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="734" y="243" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Write Directly to L2/DRAM
      </text>
      <text x="440" y="274" fontSize="9.6" fill="var(--text)">
        • Natural partner of <tspan fontWeight="700">Write-Through</tspan>; avoids polluting L1
      </text>
      <text x="440" y="292" fontSize="9.4" fill="var(--text-muted)">
        • Modern x86/ARM: <tspan fontFamily="var(--font-mono)">MOVNTI / VMOVNTDQ</tspan> streaming stores!
      </text>
    </svg>
  );
}

function ThreeCsAndReplacementSvg() {
  return (
    <svg
      viewBox="0 0 840 356"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Hill and Smith 3Cs cache miss taxonomy comparing Compulsory, Capacity, and Conflict misses, plus Tree-PLRU decision tree and SRRIP scan-resistant replacement versus LRU thrashing"
    >
      {/* Top Section: 3Cs Miss Taxonomy */}
      <text x="16" y="18" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. The 3Cs Miss Taxonomy (Hill &amp; Smith, 1989) — Diagnosing Why a Miss Happened
      </text>

      {[
        {
          x: 16,
          title: 'Compulsory (Cold) Miss',
          cause: 'Very first touch to a 64 B line',
          test: 'Misses even in an ∞-size cache',
          fix: 'Fix: HW Prefetchers / larger lines',
          bg: 'var(--accent-soft)',
          stroke: 'var(--accent)',
          fg: 'var(--accent)',
        },
        {
          x: 292,
          title: 'Capacity Miss',
          cause: 'Working set > total cache size',
          test: 'Still misses in same-size FA-LRU',
          fix: 'Fix: Loop tiling / larger cache',
          bg: 'var(--purple-soft)',
          stroke: 'var(--purple)',
          fg: 'var(--purple)',
        },
        {
          x: 568,
          title: 'Conflict (Collision) Miss',
          cause: '> W active lines hash to 1 set',
          test: 'Would HIT in same-size FA-LRU!',
          fix: 'Fix: More ways / pad array stride',
          bg: 'var(--danger-soft)',
          stroke: 'var(--danger)',
          fg: 'var(--danger)',
        },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="28" width="256" height="84" rx="8" fill={c.bg} stroke={c.stroke} strokeWidth="1.5" />
          <text x={c.x + 12} y="48" fontSize="10.8" fontWeight="700" fill={c.fg}>
            {c.title}
          </text>
          <text x={c.x + 12} y="66" fontSize="9.3" fill="var(--text)">
            • {c.cause}
          </text>
          <text x={c.x + 12} y="82" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            • {c.test}
          </text>
          <text x={c.x + 12} y="100" fontSize="9.2" fontWeight="700" fill={c.fg}>
            {c.fix}
          </text>
        </g>
      ))}

      {/* Bottom Left: Tree-PLRU (4-way) */}
      <text x="16" y="136" fontSize="11.2" fontWeight="700" fill="var(--text)">
        2. L1/L2 Replacement: Tree-PLRU (W−1 Bits/Set)
      </text>
      <rect x="16" y="146" width="320" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />

      <text x="176" y="166" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        True 16-way LRU = 16! states (45b) → Tree-PLRU = 15b!
      </text>

      {/* Root node b0 */}
      <circle cx="176" cy="196" r="16" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="176" y="200" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        b0=1
      </text>
      {/* Edges from b0 to b1, b2 */}
      <line x1="162" y1="206" x2="104" y2="238" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="190" y1="206" x2="248" y2="238" stroke="var(--warn)" strokeWidth="2.2" />
      <text x="122" y="220" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0 (L)
      </text>
      <text x="230" y="220" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1 (R)
      </text>

      {/* Child nodes b1, b2 */}
      <circle cx="96" cy="252" r="15" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="96" y="256" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        b1=0
      </text>
      <circle cx="256" cy="252" r="15" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="256" y="256" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        b2=0
      </text>

      {/* Leaves W0..W3 */}
      <line x1="86" y1="264" x2="58" y2="288" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="106" y1="264" x2="134" y2="288" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="246" y1="264" x2="218" y2="288" stroke="var(--danger)" strokeWidth="2.2" />
      <line x1="266" y1="264" x2="294" y2="288" stroke="var(--border-strong)" strokeWidth="1.2" />

      {[
        { x: 34, label: 'W0', sub: 'hot', victim: false },
        { x: 110, label: 'W1', sub: 'MRU', victim: false },
        { x: 194, label: 'W2', sub: 'EVICT!', victim: true },
        { x: 270, label: 'W3', sub: 'recent', victim: false },
      ].map((w) => (
        <g key={w.label}>
          <rect
            x={w.x}
            y="290"
            width="48"
            height="34"
            rx="5"
            fill={w.victim ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={w.victim ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth={w.victim ? 1.8 : 1.2}
          />
          <text
            x={w.x + 24}
            y="305"
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={w.victim ? 'var(--danger)' : 'var(--text)'}
          >
            {w.label}
          </text>
          <text
            x={w.x + 24}
            y="318"
            textAnchor="middle"
            fontSize="7.8"
            fontFamily="var(--font-mono)"
            fill={w.victim ? 'var(--danger)' : 'var(--text-muted)'}
          >
            {w.sub}
          </text>
        </g>
      ))}
      <text x="176" y="339" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Access flips path bits away; eviction follows arrows → W2
      </text>

      {/* Bottom Right: LRU Scan Thrashing vs SRRIP (2-bit RRPV) */}
      <text x="354" y="136" fontSize="11.2" fontWeight="700" fill="var(--text)">
        3. L3 Scan Resistance: LRU Thrash vs. 2-Bit SRRIP (Jaleel et al., ISCA 2010)
      </text>
      <rect x="354" y="146" width="470" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Top sub-row: LRU fails on streaming scan */}
      <rect x="368" y="158" width="442" height="78" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="380" y="175" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        True LRU / PLRU — Streaming Scan S1..S4 Wipes Out Hot Index H1..H4!
      </text>
      <text x="380" y="191" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Before scan: [H1, H2, H3, H4]  →  Scan inserts S1..S4 at MRU (rank 0):
      </text>
      {['S4 (MRU)', 'S3', 'S2', 'S1 (LRU)'].map((lbl, idx) => (
        <g key={`lru-${lbl}`}>
          <rect x={380 + idx * 105} y="199" width="96" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
          <text x={428 + idx * 105} y="216" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            {lbl}
          </text>
        </g>
      ))}

      {/* Bottom sub-row: SRRIP survives streaming scan */}
      <rect x="368" y="246" width="442" height="88" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="380" y="263" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        SRRIP (2-bit RRPV: 0=near, 3=evict) — Insert New Lines at RRPV=2, Promote on Hit!
      </text>
      <text x="380" y="279" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Reused H1..H3 stay at RRPV=0; one-shot S1..S4 enter at RRPV=2 → evict each other!
      </text>
      {[
        { lbl: 'H1 · R=0', hot: true },
        { lbl: 'H2 · R=0', hot: true },
        { lbl: 'H3 · R=0', hot: true },
        { lbl: 'S4 · R=2', hot: false },
      ].map((slot, idx) => (
        <g key={`srrip-${slot.lbl}`}>
          <rect
            x={380 + idx * 105}
            y="288"
            width="96"
            height="26"
            rx="4"
            fill={slot.hot ? 'var(--bg-elevated)' : 'var(--warn-soft)'}
            stroke={slot.hot ? 'var(--ok)' : 'var(--warn)'}
            strokeWidth="1.4"
          />
          <text
            x={428 + idx * 105}
            y="305"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={slot.hot ? 'var(--ok)' : 'var(--warn)'}
          >
            {slot.lbl}
          </text>
        </g>
      ))}
      <text x="589" y="328" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        DRRIP dynamically chooses between SRRIP and bimodal insertion (RRPV=3) per workload!
      </text>
    </svg>
  );
}

export const localityAndCacheGeometryTopic: Topic = {
  id: 'locality-and-cache-geometry',
  number: '6.1',
  title: 'Locality & Set-Associative Cache Geometry',
  summary:
    'Bridging the CPU–DRAM Memory Wall via temporal and spatial locality, 64-byte cache lines, Tag | Index | Offset physical address slicing, interactive 3Cs miss simulation, write policies, and scan-resistant replacement.',
  status: 'ready',
  sections: [
    {
      id: 'locality-and-address-slicing',
      number: '6.1.1',
      title: 'Locality, Memory Hierarchy Latencies & Tag | Index | Offset',
      depth: 'concept',
      summary:
        'Why modern CPUs surround fast execution pipelines with a three-level SRAM hierarchy, how 64-byte cache lines exploit spatial locality, and how hardware slices a 64-bit physical address into Tag, Set Index, and Offset.',
      prerequisites: [
        'Chapter 1 (Binary Representation & Byte Addressing)',
        'Chapter 5 (Out-of-Order Execution & Memory Latency)',
      ],
      terms: [
        'memory wall',
        'temporal locality',
        'spatial locality',
        'cache line',
        'L1d',
        'L2',
        'L3 LLC',
        'AMAT',
        'tag',
        'set index',
        'line offset',
        'row-major',
        'column-major',
        'direct-mapped',
        'set-associative',
        'fully-associative',
      ],
      slides: [
        {
          id: 'what-is-a-cpu-cache-and-locality',
          title: 'What Is a CPU Cache & Why Locality Works',
          subtitle:
            'A small, fast on-die SRAM buffer transparently caches 64-byte DRAM blocks — turning contiguous row-major loops into 93.75% spatial hits while punishing strided column-major scans.',
          tag: 'Core Concept',
          takeaway:
            'Temporal locality reuses hot variables (loop counters, accumulators); spatial locality consumes all 16 consecutive int32_t elements fetched in a single 64-byte cache line.',
          visual: <LocalityRowColSvg />,
          terms: [
            'CPU cache',
            'SRAM',
            'DRAM',
            'temporal locality',
            'spatial locality',
            'row-major',
            'column-major',
            '64-byte cache line',
          ],
          notes: (
            <>
              <p>
                <strong>What is a CPU cache?</strong> Physics forbids building a single memory that
                is simultaneously <em>terabyte-scale</em> and <em>sub-nanosecond</em>. Main memory
                uses dense, inexpensive 1-transistor/1-capacitor (<strong>1T1C</strong>){' '}
                <strong>DRAM</strong> sitting centimeters away on off-package memory modules, so a
                single read stalls a 4 GHz core for ~250–320 cycles. A CPU cache is a small,
                ultra-fast, <strong>hardware-managed SRAM</strong> (6-transistor CMOS static RAM)
                array placed microns from the execution units that holds temporary copies of recently
                accessed <strong>64-byte blocks</strong> (<em>cache lines</em>; 128 bytes on Apple
                M-series). Unlike registers, CPU caches are <em>architecturally transparent</em>:
                your instructions simply execute <code>MOV eax, [addr]</code>, and the hardware cache
                controller automatically checks fast caches before ever touching DRAM.
              </p>
              <p>
                Two statistical regularities in real programs (the{' '}
                <strong>Principle of Locality</strong>) allow a tiny 32–48 KiB L1 data cache (L1d)
                to satisfy &gt;95% of accesses to a multi-gigabyte heap:
              </p>
              <ul>
                <li>
                  <strong>Temporal locality (reuse in time):</strong> If address <code>A</code> is
                  referenced now, it will likely be referenced again soon. In the C loop above,{' '}
                  <code>i</code>, <code>j</code>, and <code>sum</code> are read/written every
                  iteration — staying hot in registers or L1d (~1.2 ns hits).
                </li>
                <li>
                  <strong>Spatial locality (reuse in space — Row-Major vs. Column-Major):</strong>{' '}
                  C/C++/Rust store 2D arrays in <strong>row-major order</strong>, so{' '}
                  <code>a[0][0]..a[0][15]</code> sit side-by-side in one 64-byte cache line. Reading{' '}
                  <code>a[i][j]</code> suffers 1 miss on <code>a[0][0]</code> and then scores{' '}
                  <strong>15 consecutive L1 hits</strong> (93.75% hit rate!). Flipping just two
                  letters to <code>a[j][i]</code> jumps by <code>4 × N</code> bytes per step: every
                  load misses L1, fetches 64 bytes from DRAM, consumes 4 bytes, and discards 60 bytes
                  — running <strong>5×–20× slower</strong> on large matrices!
                </li>
              </ul>
              <Callout kind="invariant" title="Always Think in 64-Byte Cache Lines, Not Individual Bytes">
                DRAM bursts and cache transfers never move 4 bytes in isolation — they always transfer
                an entire aligned <strong>64-byte cache line</strong>. Writing cache-friendly data
                structures (Struct of Arrays, B+Trees over linked lists, flat hash probing) is
                fundamentally about packing data touched together into the same 64-byte line.
              </Callout>
            </>
          ),
        },
        {
          id: 'memory-hierarchy-latency-chart',
          title: 'The Memory Wall: Hierarchy Latencies, AMAT & MPKI',
          subtitle:
            'A 4 GHz core executes 4–8 instructions every 0.25 ns, while off-package DRAM takes ~75 ns (~300 cycles). Multi-level SRAM caches bridge this 200× chasm.',
          tag: 'Quantitative Scale',
          fragments: 1,
          takeaway:
            'Each tier trades ~3–5× latency for ~10–64× capacity; blocking AMAT hinges on global miss rate (m_L1·m_L2·m_L3), while OoO cores amortize miss penalties across MLP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Typical Modern Server CPU Memory Hierarchy (x86-64 / ARM64 @ ~3.5–4.0 GHz)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Architectural Registers',
                      sublabel: '~1 KiB physical reg file · 0–1 cyc',
                      value: 0.3,
                      displayValue: '~0.3 ns',
                      tone: 'ok',
                    },
                    {
                      label: 'L1 Data Cache (L1d)',
                      sublabel: '32–48 KiB/core (SRAM) · 4–5 cyc',
                      value: 1.2,
                      displayValue: '~1.2 ns',
                      tone: 'teal',
                    },
                    {
                      label: 'L2 Private Cache',
                      sublabel: '1–2 MiB/core (SRAM) · 12–14 cyc',
                      value: 4.0,
                      displayValue: '~4 ns',
                      tone: 'accent',
                    },
                    {
                      label: 'L3 Shared Last-Level Cache (LLC)',
                      sublabel: '32–256 MiB/socket (SRAM) · 40–55 cyc',
                      value: 15,
                      displayValue: '~15 ns',
                      tone: 'purple',
                    },
                    {
                      label: 'Local DDR5 DRAM (DIMMs)',
                      sublabel: '64 GiB–2 TiB (1T1C) · ~250–320 cyc',
                      value: 75,
                      displayValue: '~75 ns',
                      tone: 'warn',
                    },
                    {
                      label: 'Remote Socket (NUMA) DRAM',
                      sublabel: 'Cross-socket UPI/xGMI hop · ~450–550 cyc',
                      value: 135,
                      displayValue: '~135 ns',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Log₁₀ scale reveals geometric jumps from 6T SRAM caches to 1T1C DRAM and NUMA. Toggle Linear scale to feel DRAM dominance."
                />
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', padding: '0.55rem 0.75rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <MathFormula tex={String.raw`\text{AMAT}_{\text{blk}} = t_{\text{L1}} + m_{\text{L1}}\!\big(t_{\text{L2}} + m_{\text{L2}}(t_{\text{L3}} + m_{\text{L3}} t_{\text{DRAM}})\big) = 1.2 + 0.04(4 + 0.25(15 + 0.20\cdot 75)) = \mathbf{1.66\text{ ns}}`} />
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      <strong>Global LLC:</strong> <MathFormula tex="M_{\text{LLC}} = m_1 m_2 m_3 = 0.2\%" /> · <strong>Metric:</strong> LLC MPKI (&lt;5 healthy, &gt;15 DRAM-bound)
                    </span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    <strong>Model Hypotheses:</strong> Assumes blocking serial accesses (OoO cores with <MathFormula tex="\text{MLP} > 1" /> amortize stall latency by <MathFormula tex="\approx 1/\text{MLP}" />), incremental miss penalties (<MathFormula tex="t_{\text{L2}}, t_{\text{L3}}, t_{\text{DRAM}}" /> above prior tier), and ignores asymmetric write-buffer drains.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Memory Wall', 'L1d', 'L2', 'L3 LLC', 'DIMM', 'NUMA', 'AMAT', 'MPKI'],
          notes: (
            <>
              <p>
                From 1980 to today, CPU throughput scaled by orders of magnitude while raw DRAM
                latency improved only modestly — the famous <strong>Memory Wall</strong> (Wulf &amp;
                McKee, 1995). Modern server CPUs therefore stack three on-die SRAM tiers: tiny,
                private <strong>L1d</strong> (32–48 KiB/core), larger private <strong>L2</strong>{' '}
                (1–2 MiB/core), and a massive shared <strong>L3 Last-Level Cache (LLC)</strong>{' '}
                (32–256 MiB/socket) sitting in front of off-package DRAM{' '}
                <strong>DIMMs (Dual In-line Memory Modules)</strong>. On dual-socket servers,
                accessing DRAM attached to the <em>other</em> CPU socket crosses a chip-to-chip
                interconnect (Intel <strong>UPI</strong> / AMD <strong>xGMI</strong>) — a{' '}
                <strong>NUMA (Non-Uniform Memory Access)</strong> penalty (~135 ns) we debug in
                Section 6.3.2.
              </p>
              <p>
                We quantify multi-level hierarchy latency via{' '}
                <strong>Average Memory Access Time (AMAT)</strong> using{' '}
                <strong>local miss rates</strong> (<MathFormula tex="m_{\text{L1}}, m_{\text{L2}}, m_{\text{L3}}" />{' '}
                = misses at level <MathFormula tex="k" /> divided by accesses <em>reaching</em> level{' '}
                <MathFormula tex="k" />):
              </p>
              <MathFormula
                display
                tex="\text{AMAT} = t_{\text{L1}} + m_{\text{L1}}\Big(t_{\text{L2}} + m_{\text{L2}}\big(t_{\text{L3}} + m_{\text{L3}} \cdot t_{\text{DRAM}}\big)\Big)"
              />
              <p>
                Expanding this product exposes the <strong>global LLC miss rate</strong>{' '}
                <MathFormula tex="M_{\text{LLC}} = m_{\text{L1}} \cdot m_{\text{L2}} \cdot m_{\text{L3}}" />{' '}
                (misses escaping to DRAM divided by <em>all</em> CPU memory accesses).{' '}
                <strong>Worked example:</strong> Suppose <MathFormula tex="m_{\text{L1}} = 4\%" />,{' '}
                <MathFormula tex="m_{\text{L2}} = 25\%" />, and <MathFormula tex="m_{\text{L3}} = 20\%" />.
                Then <MathFormula tex="M_{\text{LLC}} = 0.04 \times 0.25 \times 0.20 = 0.2\%" />, and:
              </p>
              <MathFormula
                display
                tex="\text{AMAT} = 1.2 + 0.04\big(4 + 0.25(15 + 0.20 \times 75)\big) = 1.2 + 0.04(4 + 7.5) = 1.66\text{ ns}"
              />
              <Callout kind="invariant" title="Local vs. Global Miss Rate & Why Architects Use MPKI">
                Never confuse <em>local</em> and <em>global</em> miss rates! In the example above,
                L3’s <em>local</em> miss rate is 20%, yet DRAM contributes only{' '}
                <MathFormula tex="0.002 \times 75 = 0.15\text{ ns}" /> because L1/L2 filtered out
                99% of accesses first. Conversely, on a pointer-chasing workload with a{' '}
                <strong>5% global LLC miss rate</strong> (<MathFormula tex="M_{\text{LLC}} = 0.05" />),
                DRAM alone adds <MathFormula tex="0.05 \times 75 = 3.75\text{ ns}" /> — quadrupling
                AMAT unless the out-of-order engine overlaps misses (Sec 6.2)! Because a strong L1/L2
                makes L3’s local miss rate look artificially high, performance engineers measure{' '}
                <strong>LLC MPKI (Misses Per Kilo-Instructions)</strong>: healthy web/DB services
                run at &lt;2–5 LLC MPKI, whereas &gt;15–20 MPKI screams DRAM-bound.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Hitting the Memory Wall: Implications of the Obvious',
              authors: 'Wm. A. Wulf, Sally A. McKee',
              venue: 'ACM SIGARCH Computer Architecture News',
              year: 1995,
            },
            {
              label: 'Computer Architecture: A Quantitative Approach (6th ed., Ch. 2)',
              authors: 'John L. Hennessy, David A. Patterson',
              year: 2017,
            },
          ],
        },
        {
          id: 'worked-cache-lookup-associativity',
          title: 'Cache Placement: Direct-Mapped vs. Set-Associative vs. Fully-Associative',
          subtitle:
            'Tracing concrete address 0x1A4C step-by-step through Set Index decoding, parallel Tag comparators, and byte-offset muxing across all three cache organizations.',
          tag: 'Worked Example',
          takeaway:
            'Index selects one Set, parallel Tag comparators check every Way in that Set simultaneously (gating on Valid bit V=1), and Offset extracts the requested word.',
          visual: <WorkedCacheLookupSvg />,
          terms: [
            'worked cache lookup',
            'valid bit',
            'set',
            'way',
            'direct-mapped',
            'set-associative',
            'fully-associative',
            'parallel tag comparator',
            'CAM',
          ],
          notes: (
            <>
              <p>
                How does a cache know <em>where</em> inside its SRAM array a 64-byte line might
                live? Hardware divides the cache into <strong>Sets</strong> (rows of the SRAM array),
                and each Set holds <MathFormula tex="W" /> slots called <strong>Ways</strong>. Every
                slot stores three things: a 1-bit <strong>Valid bit (<code>V</code>)</strong>{' '}
                (initialized to <code>V=0</code> on power-up or cache flush so stale/random SRAM bits
                can never trigger a false hit!), a <strong>Tag</strong> (upper address bits proving
                which memory block sits there), and the <strong>64-byte Data Line</strong>.
              </p>
              <p>
                Walk through the hardware lookup of 16-bit address{' '}
                <code>0x1A4C = 0001 1010 0100 1100₂</code> in a <strong>1 KiB, 2-Way Set-Associative cache</strong>{' '}
                (64 B lines → 16 total lines = 8 sets × 2 ways):
              </p>
              <ol>
                <li>
                  <strong>Slice the address wires:</strong> Offset is bits <code>[5:0] = 001100₂ = 12</code>{' '}
                  (<code>0x0C</code>); Set Index is bits <code>[8:6] = 001₂ = Set 1</code>; Tag is bits{' '}
                  <code>[15:9] = 0001101₂ = 0x0D</code>.
                </li>
                <li>
                  <strong>Decode Set &amp; compare Tags in parallel:</strong> The Set Index activates row{' '}
                  <code>Set 1</code> in both Way 0 and Way 1 SRAM arrays simultaneously. Two hardware{' '}
                  <strong>Tag comparators</strong> test{' '}
                  <code>(Way.V == 1) &amp;&amp; (Way.Tag == 0x0D)</code> in parallel. Way 0 (
                  <code>0x14</code>) mismatches; Way 1 (<code>0x0D</code>, <code>V=1</code>) matches →{' '}
                  <strong>CACHE HIT!</strong>
                </li>
                <li>
                  <strong>Mux the matching Way &amp; extract Offset:</strong> Way 1’s match signal
                  steers its 64-byte line through a hardware <strong>multiplexer (mux)</strong>, and
                  Offset <code>12</code> extracts bytes <code>12..15</code> (32-bit{' '}
                  <strong>Word 3</strong>) back to the CPU’s Load Unit.
                </li>
              </ol>
              <p>
                All three classic cache organizations are simply special cases of{' '}
                <MathFormula tex="W" />-way set-associativity for the exact same 1 KiB (16-line) capacity:
              </p>
              <ul>
                <li>
                  <strong>Direct-Mapped (<MathFormula tex="W=1" />, 16 sets):</strong>{' '}
                  <code>0x1A4C</code> slices to <code>Tag=0x06 | Set=9 | Off=12</code>. Needs only{' '}
                  <strong>1 comparator</strong> (lowest latency &amp; power), but any two active lines sharing
                  Set 9 evict each other relentlessly.
                </li>
                <li>
                  <strong>Set-Associative (<MathFormula tex="W=2..16" />):</strong> Hardware checks{' '}
                  <MathFormula tex="W" /> ways in parallel. Real L1/L2/L3 caches choose 4–16 ways — capturing
                  almost all the conflict-miss reduction of full associativity at a fraction of the power!
                </li>
                <li>
                  <strong>Fully-Associative (<MathFormula tex="W=16" />, 1 set, 0 index bits):</strong>{' '}
                  <code>0x1A4C</code> slices to <code>Tag=0x069 | Off=12</code> and searches all 16 tags via a
                  power-hungry <strong>Content-Addressable Memory (CAM)</strong>. Zero conflict
                  misses — practical only for tiny structures like 32–64 entry{' '}
                  <strong>L1 TLBs</strong> (Translation Lookaside Buffers, address-translation caches
                  covered in Sec 6.2).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'tag-index-offset-bitfield',
          title: '64-Bit Physical Address Slicing & Set-Stride Math',
          subtitle:
            'Scaling up from our 1 KiB toy example to a real 32 KiB, 8-way x86-64 L1d cache: fixed bit ranges pick 1 of 64 sets and 1 of 64 bytes with zero search.',
          tag: 'Address Geometry',
          fragments: 1,
          takeaway:
            'Low bits [5:0] pick the byte inside a 64 B line; middle bits [11:6] pick 1 of 64 Sets (spreading contiguous arrays evenly); upper bits form the Tag checked across all 8 ways.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <Fragment index={0}>
                <BitField
                  title="64-Bit Physical Address Sliced for a Classic 32 KiB, 8-Way, 64 B-Line L1d Cache"
                  wordWidthLabel="64-bit architectural word (52-bit MAXPHYADDR physical bus)"
                  defaultSelectedId="index"
                  segments={[
                    {
                      id: 'unimpl',
                      bits: '63:52',
                      name: 'Zero / Unused',
                      value: '12 bits',
                      widthWeight: 1.0,
                      tone: 'default',
                      description:
                        'Upper architectural bits beyond MAXPHYADDR (the maximum implemented physical address width, typically 46–52 bits on modern x86-64 servers). Always zero for valid physical addresses.',
                    },
                    {
                      id: 'tag',
                      bits: '51:12',
                      name: 'Tag',
                      value: '40 bits',
                      widthWeight: 3.4,
                      tone: 'accent',
                      description:
                        'Uniquely identifies which 4 KiB-aligned memory block currently occupies a way inside the indexed set. Compared in parallel against all 8 ways’ Tag SRAM entries.',
                      hardwareEffect:
                        'Forward pointer (Sec 6.2): bits [51:12] align exactly with the 4 KiB physical page number — letting L1d index before virtual-to-physical translation finishes!',
                    },
                    {
                      id: 'index',
                      bits: '11:6',
                      name: 'Set Index',
                      value: '6 bits (64 sets)',
                      widthWeight: 1.6,
                      tone: 'warn',
                      description:
                        'Selects exactly 1 of the 64 cache sets (2^6 = 64). Because 32 KiB / (8 ways × 64 B) = 64 sets, bits [11:6] decode the SRAM row directly.',
                      hardwareEffect:
                        'Placed in the MIDDLE (not MSB) so consecutive 64 B lines map to Sets 0, 1, 2, ..., 63 instead of colliding in Set 0!',
                    },
                    {
                      id: 'offset',
                      bits: '5:0',
                      name: 'Line Offset',
                      value: '6 bits (64 B)',
                      widthWeight: 1.4,
                      tone: 'ok',
                      description:
                        'Selects the exact starting byte (0..63) inside the 64-byte cache line via the data-array output multiplexer.',
                      hardwareEffect:
                        '64 B = 2^6 bytes. Every load to addresses sharing bits [51:6] hits the exact same cache line.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Derivation
                  title="Exact Cache Geometry Derivation (32 KiB, 8-Way, 64 B Lines)"
                  steps={[
                    {
                      label: 'Compute byte-offset width from cache-line size B = 64 B',
                      tex: 'b = \\log_2(64) = 6\\text{ bits} \\implies \\text{Offset} = \\text{PA}[5:0]',
                      note: 'All 64 bytes in [base, base + 63] are fetched, tagged, and evicted as one atomic unit.',
                    },
                    {
                      label: 'Compute number of sets S and index width s',
                      tex: 'S = \\frac{C}{W \\cdot B} = \\frac{32{,}768\\text{ B}}{8 \\times 64\\text{ B}} = 64\\text{ sets} \\implies s = \\log_2(64) = 6\\text{ bits} = \\text{PA}[11:6]',
                      note: 'Notice S × B = 64 × 64 B = 4,096 B = 4 KiB: addresses separated by 4 KiB map to the EXACT same L1d set!',
                    },
                    {
                      label: 'Compute Tag width and per-line metadata overhead',
                      tex: 't = 52 - (6 + 6) = 40\\text{ tag bits/line} \\quad (+\\text{Valid bit; Dirty/replacement/coherence in Sec 6.1.2 \\& Ch 7})',
                      note: 'Every lookup reads 8 tags + 8 data ways in Set Index simultaneously, runs 8 parallel 40-bit comparators, and muxes out the matching way.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          terms: ['Tag', 'Set Index', 'Line Offset', 'MAXPHYADDR', '64-byte cache line', 'set stride'],
          notes: (
            <>
              <p>
                A classic interview and systems-design question is:{' '}
                <strong>Why does hardware use the middle bits for the Set Index instead of the top bits?</strong>{' '}
                If you used the top bits as the Set Index, then an entire contiguous 64 MiB array
                would share identical top bits and map to <em>Set 0 alone</em>, leaving Sets 1–63
                completely unused! Placing the Set Index immediately above the 6-bit Line Offset
                ensures that a contiguous 4 KiB array spreads evenly across all 64 sets with zero
                conflicts.
              </p>
              <Callout kind="pitfall" title="The Hidden Danger of Set Stride (S × B = 4 KiB)">
                Because bits <code>[11:6]</code> choose the set, any two addresses separated by a
                multiple of <code>4096 B</code> (<code>0x1000</code>) have <strong>identical</strong>{' '}
                Set Index bits! Striding through memory by a power-of-2 multiple of 4 KiB (for
                example, columns of a <code>1024 × 1024</code> array of 4-byte floats, where each
                row is 4,096 bytes) hammers a single L1d set while leaving 63/64ths of your L1 cache
                sitting idle!
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'set-associative-simulator-and-3cs',
      number: '6.1.2',
      title: 'Set-Associative Lookup, 3Cs Misses, Write & Replacement Policies',
      depth: 'mechanism',
      summary:
        'Hands-on exploration of Direct-Mapped vs. 2-way vs. 4-way LRU caches, Hennessy & Patterson’s 3Cs miss taxonomy, write-back vs. write-through, and modern scan-resistant SRRIP/DRRIP replacement.',
      prerequisites: ['Section 6.1.1 (Locality & Tag | Index | Offset)'],
      terms: [
        'direct-mapped',
        'set-associative',
        'fully-associative',
        '3Cs',
        'compulsory miss',
        'capacity miss',
        'conflict miss',
        'write-back',
        'write-through',
        'dirty bit',
        'write-allocate',
        'no-write-allocate',
        'write buffer',
        'RFO',
        'LRU',
        'Tree-PLRU',
        'SRRIP',
        'DRRIP',
      ],
      slides: [
        {
          id: 'cache-write-policies-hit-and-miss',
          title: 'Write Policies: Write-Through vs. Write-Back & Write-Allocate vs. No-Write-Allocate',
          subtitle:
            'Reads simply fetch and cache data, but stores force two orthogonal hardware design choices: when to update lower memory on a hit, and whether to load the line on a miss.',
          tag: 'Core Mechanism',
          takeaway:
            'Modern L1/L2/L3 caches use Write-Back + Write-Allocate (coalescing repeated stores via a Dirty bit), while Write-Through + No-Write-Allocate avoids dirty state or cache pollution.',
          visual: <WritePoliciesSvg />,
          terms: ['write-through', 'write-back', 'dirty bit', 'write-allocate', 'no-write-allocate', 'RFO', 'write buffer', 'MOVNTI'],
          notes: (
            <>
              <p>
                Every cache controller must specify two independent policies for <strong>store</strong> instructions:
              </p>
              <ol>
                <li>
                  <strong>On a Write Hit — Write-Through vs. Write-Back:</strong>
                  <ul>
                    <li>
                      <strong>Write-Through (WT):</strong> Updates L1 <em>and</em> immediately forwards every store
                      down to L2/DRAM through a small FIFO <strong>Write Buffer</strong> (so the CPU doesn’t stall
                      unless the buffer fills). Hardware is simple — no <code>Dirty</code> bit is needed, and
                      single-bit SRAM <strong>parity errors</strong> (radiation-induced soft bit flips) can be
                      recovered by simply re-reading L2 — but a tight loop incrementing a counter blasts every
                      single write down the memory bus!
                    </li>
                    <li>
                      <strong>Write-Back (WB) + Dirty Bit:</strong> Updates only the L1 line and sets a 1-bit{' '}
                      <code>Dirty (D=1)</code> flag in its tag metadata. All subsequent stores to that 64-byte line
                      absorb silently at L1 speed with <strong>zero downstream bus traffic</strong>! Only when a
                      dirty line is eventually evicted does an asynchronous <strong>Write-Back Buffer</strong>{' '}
                      flush the modified 64 bytes to L2 (clean evictions with <code>D=0</code> are dropped for
                      free).
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>On a Write Miss — Write-Allocate vs. No-Write-Allocate:</strong>
                  <ul>
                    <li>
                      <strong>Write-Allocate (Fetch-on-Write / RFO):</strong> First issues a{' '}
                      <strong>Read-For-Ownership (RFO)</strong> to pull the missing 64-byte line into L1, then
                      merges the store inside L1. Pairs naturally with <strong>Write-Back</strong> because writing
                      element <code>a[0]</code> means you are almost certainly about to write{' '}
                      <code>a[1..15]</code> right next to it!
                    </li>
                    <li>
                      <strong>No-Write-Allocate (Write-Around):</strong> Sends the store straight to L2/DRAM
                      without allocating a line in L1. Pairs naturally with <strong>Write-Through</strong>, and
                      modern x86/ARM ISAs expose this explicitly via{' '}
                      <strong>non-temporal streaming stores</strong> (<code>MOVNTI</code>, <code>VMOVNTDQ</code>)
                      so huge <code>memset</code>/<code>memcpy</code> buffers don’t waste RFO read bandwidth or
                      evict hot working sets!
                    </li>
                  </ul>
                </li>
              </ol>
              <Callout kind="pitfall" title="The Hidden RFO Bandwidth Tax of memset() / Large Array Writes">
                Under standard Write-Back + Write-Allocate, writing sequentially across a 100 MiB buffer that is
                not in cache actually triggers <strong>200 MiB of DRAM traffic</strong> (100 MiB of RFO reads to
                load each 64 B line before overwriting it + 100 MiB of dirty writebacks!). High-performance
                allocators and <code>glibc memcpy</code> switch to non-temporal stores (<code>VMOVNTDQ</code>)
                above half of Last-Level Cache (LLC) size to cut DRAM traffic in half!
              </Callout>
            </>
          ),
        },
        {
          id: 'three-cs-and-replacement-policies',
          title: 'The 3Cs Miss Taxonomy & Replacement Policies (LRU, Tree-PLRU & SRRIP/DRRIP)',
          subtitle:
            'Before launching the live simulator, classify every cache miss into Compulsory, Capacity, or Conflict — and see how modern CPUs pick which way to evict without scan thrashing.',
          tag: 'Core Mechanism',
          takeaway:
            'Associativity fixes Conflict misses, never Capacity misses; L1/L2 approximate LRU with W−1 bit Tree-PLRU, while L3 uses 2-bit SRRIP/DRRIP so streaming scans cannot wipe out hot data.',
          visual: <ThreeCsAndReplacementSvg />,
          terms: [
            '3Cs',
            'Compulsory miss',
            'Capacity miss',
            'Conflict miss',
            'LRU',
            'Tree-PLRU',
            'SRRIP',
            'DRRIP',
            'RRPV',
            'Prime+Probe',
          ],
          notes: (
            <>
              <p>
                When a program suffers high cache misses, you cannot fix the bottleneck until you
                know <em>which</em> of Hill &amp; Smith’s (1989) <strong>3Cs</strong> caused them:
              </p>
              <ul>
                <li>
                  <strong>Compulsory (Cold) miss:</strong> The very first reference to a 64 B line.
                  Unavoidable even in an infinite cache — mitigated by larger cache lines or{' '}
                  <strong>hardware prefetching</strong> (Sec 6.2).
                </li>
                <li>
                  <strong>Capacity miss:</strong> A miss that <em>still</em> occurs in a
                  fully-associative LRU cache of identical total capacity because the active working
                  set exceeds total cache size. Mitigated only by larger caches or{' '}
                  <strong>loop tiling / cache blocking</strong> (Sec 6.3.2).
                </li>
                <li>
                  <strong>Conflict (Collision) miss:</strong> A miss in a <MathFormula tex="W" />-way
                  cache that would have <em>hit</em> in a same-size fully-associative cache because
                  more than <MathFormula tex="W" /> active lines hashed into the same set. Mitigated
                  by higher associativity, hash-indexed LLCs, or array stride padding.
                </li>
              </ul>
              <p>
                Once a set’s <MathFormula tex="W" /> ways are full, the replacement policy chooses
                which line to evict:
              </p>
              <ul>
                <li>
                  <strong>Why real L1/L2 don’t use True LRU:</strong> Exact Least Recently Used
                  tracking across <MathFormula tex="W" /> ways requires storing one of{' '}
                  <MathFormula tex="W!" /> permutations (<MathFormula tex="\lceil \log_2(16!)\rceil = 45" />{' '}
                  bits/set plus complex update logic at 16-way). L1/L2 instead use{' '}
                  <strong>Tree-PLRU</strong> (Pseudo-LRU): a binary decision tree needing only{' '}
                  <MathFormula tex="W - 1" /> bits per set. Each access flips the path bits away
                  from the hit way; eviction simply follows the arrows to an old victim.
                </li>
                <li>
                  <strong>Scan-Resistant L3 — SRRIP / DRRIP (Jaleel et al., ISCA 2010):</strong>{' '}
                  True LRU and PLRU suffer catastrophic <em>thrashing</em> when a one-shot streaming
                  scan (<code>memcpy</code>, backup, video frame) sweeps through L3, evicting every
                  hot database index line! Modern Intel/AMD LLCs use{' '}
                  <strong>SRRIP / DRRIP</strong> (Static/Dynamic Re-Reference Interval Prediction):
                  each line carries a 2-bit Re-Reference Prediction Value (<code>RRPV</code>, 0–3).
                  New lines are inserted at <code>RRPV = 2</code> (<em>long</em> re-reference
                  interval, NOT MRU 0!) and promoted to <code>0</code> only upon actual reuse — so
                  one-shot streaming lines evict themselves without destroying hot data.
                </li>
              </ul>
              <Callout kind="research" title="Security Bridge: From Set Geometry to Prime+Probe Eviction Sets">
                Deterministic Set Index mapping is also the foundation of{' '}
                <strong>Prime+Probe</strong> cache-timing side channels (Ch. 10): an attacker primes
                all <MathFormula tex="W" /> ways of a target set with <MathFormula tex="W" />{' '}
                carefully strided addresses (an <em>eviction set</em>) and times re-accesses to
                detect whether a victim touched that set. The exact same conflict-miss eviction sets
                let attackers flush DRAM lines without the <code>clflush</code> instruction in
                Rowhammer attacks (Sec 6.3.1)!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Evaluating Associativity in CPU Caches',
              authors: 'Mark D. Hill, Alan Jay Smith',
              venue: 'IEEE Transactions on Computers',
              year: 1989,
              note: 'Formalized the 3Cs (Compulsory, Capacity, Conflict) miss classification model.',
            },
            {
              label: 'High Performance Cache Replacement Using Re-Reference Interval Prediction (RRIP)',
              authors: 'Aamer Jaleel, Kevin B. Theobald, Simon C. Steely Jr., Joel Emer',
              venue: 'ISCA',
              year: 2010,
              note: 'Introduced scan-resistant SRRIP and DRRIP adopted across modern multi-core LLCs.',
            },
          ],
        },
        {
          id: 'belady-min-mattson-inclusion',
          title: 'Replacement Theory: Belady’s MIN (OPT), Mattson Inclusion & Belady’s Anomaly',
          subtitle:
            'Why furthest-in-the-future eviction is provably optimal, why stack algorithms never regress when cache size grows, and why FIFO/PLRU can violate monotonicity.',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway:
            'OPT (Belady 1966) minimizes misses offline; stack algorithms (LRU, OPT) obey Mattson inclusion C_k(t) ⊆ C_{k+1}(t) (immune to Belady’s Anomaly) and LRU is k-competitive against OPT.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <Derivation
                  title="Belady’s MIN (OPT) & Mattson’s Stack Inclusion"
                  revealAllByDefault
                  steps={[
                    {
                      label: '1. Belady’s MIN / OPT (1966) Offline Lower Bound',
                      tex: String.raw`\text{Victim}(t) = \arg\max_{x \in C(t)} \text{NextUse}(x, t)`,
                      note: 'By an exchange argument, evicting any block needed sooner than the furthest-in-future block can be swapped at no extra miss cost — proving MIN minimizes total misses offline.',
                    },
                    {
                      label: '2. Mattson Stack Inclusion Property (1970)',
                      tex: String.raw`\forall t,\;\forall k:\quad C_k(t) \subseteq C_{k+1}(t)`,
                      note: 'True for priority-ordered stack algorithms (LRU, OPT): increasing cache capacity k → k+1 can NEVER increase misses, and one stack-distance pass simulates all capacities at once!',
                    },
                    {
                      label: '3. Online Competitive Bound (Sleator–Tarjan 1985)',
                      tex: String.raw`\text{Misses}_{\text{LRU}}(k) \le k \cdot \text{Misses}_{\text{OPT}}(k) + c`,
                      note: 'LRU is k-competitive vs. OPT in worst-case adversarial traces, and (k / (k − h + 1))-competitive against an OPT cache of size h ≤ k.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', display: 'flex', flexDirection: 'column', gap: '0.5rem', height: '100%' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: 0 }}>
                  Belady’s Anomaly: Non-Stack Policies (FIFO, Tree-PLRU)
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  Because <strong>FIFO</strong> and <strong>Tree-PLRU</strong> do not maintain a strict capacity-independent stack order, they violate inclusion (<MathFormula tex="C_k \not\subseteq C_{k+1}" />) — meaning adding cache lines can paradoxically cause <strong>more</strong> misses!
                </p>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.5rem 0.65rem', fontSize: '0.75rem' }}>
                  <div className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                    Canonical FIFO Trace: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5
                  </div>
                  <div style={{ marginTop: '0.25rem', color: 'var(--ok)' }}>
                    • <strong>k = 3 frames (FIFO):</strong> <strong>9 misses</strong> (3 hits)
                  </div>
                  <div style={{ color: 'var(--danger)' }}>
                    • <strong>k = 4 frames (FIFO):</strong> <strong>10 misses</strong> (only 2 hits — +1 miss with MORE RAM!)
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                  <strong>Hardware takeaway:</strong> L1/L2 Tree-PLRU trades strict stack inclusion for <MathFormula tex="W - 1" /> bit area, while true LRU and SRRIP/Hawkeye benchmark against Belady’s OPT oracle!
                </p>
              </div>
              </Fragment>
            </div>
          ),
          terms: ['Belady MIN', 'OPT', 'Mattson stack inclusion', 'Belady anomaly', 'k-competitive', 'Tree-PLRU'],
          notes: (
            <>
              <p>
                Understanding <strong>Belady’s MIN (1966)</strong> and <strong>Mattson et al.’s Stack Inclusion
                Theorem (1970)</strong> bridges practical replacement policies to theoretical optimality:
              </p>
              <ul>
                <li>
                  <strong>Why Mattson’s Theorem powers cache profilers:</strong> Because LRU obeys{' '}
                  <MathFormula tex="C_k(t) \subseteq C_{k+1}(t)" />, every cache hit at stack depth{' '}
                  <MathFormula tex="d" /> hits for <em>all</em> capacities <MathFormula tex="k \ge d" />.
                  A single pass over an address trace builds the entire <strong>Miss-Ratio Curve (MRC)</strong>{' '}
                  from 1 KiB to 1 GiB in <MathFormula tex="O(N \log M)" /> time!
                </li>
                <li>
                  <strong>OPT-guided modern hardware (Hawkeye / Mockingjay):</strong> While CPU hardware cannot
                  see the future directly, modern academic/industrial predictors (e.g., Jain &amp; Lin’s{' '}
                  <em>Hawkeye</em>, ISCA 2016) reconstruct Belady’s MIN retroactively on past sampled sets and
                  train a PC-indexed predictor to mimic OPT on future allocations!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Study of Replacement Algorithms for a Virtual-Storage Computer',
              authors: 'Laszlo A. Belady',
              venue: 'IBM Systems Journal',
              year: 1966,
              note: 'Introduced the offline MIN (OPT) optimal replacement algorithm and Belady’s Anomaly.',
            },
            {
              label: 'Evaluation Techniques for Storage Hierarchies',
              authors: 'R. L. Mattson, J. Gecsei, D. R. Slutz & I. L. Traiger',
              venue: 'IBM Systems Journal',
              year: 1970,
              note: 'Proved the Stack Inclusion Property enabling single-pass miss-ratio curve evaluation.',
            },
          ],
        },
        {
          id: 'interactive-cache-simulator-lab',
          title: 'Interactive Set-Associative Cache Simulator & 3Cs Lab',
          subtitle:
            'Switch between 1-way, 2-way, and 4-way LRU across three diagnostic traces — watch power-of-2 stride thrashing jump from 0% to 100% steady-state hit rate!',
          tag: 'Flagship Interactive Lab',
          takeaway:
            'Associativity eliminates Conflict misses, never Capacity misses; watch the live Tag | Index | Offset slicer and shadow FA-LRU classifier prove it step by step.',
          visual: <CacheSimulatorLab />,
          terms: [
            'Compulsory miss',
            'Capacity miss',
            'Conflict miss',
            'LRU',
            'direct-mapped',
            'set-associative',
          ],
          notes: (
            <>
              <p>
                The simulator runs a 512 B (8-line × 64 B) set-associative LRU cache alongside an
                invisible 8-line fully-associative shadow cache to classify every miss under Hill
                &amp; Smith’s exact 3Cs definition from the previous slide. Run these three targeted
                experiments:
              </p>
              <ol>
                <li>
                  <strong>Power-of-2 Stride Conflict Thrash (default):</strong> In{' '}
                  <strong>1-Way Direct-Mapped</strong>, click <em>Run All</em>. Addresses{' '}
                  <code>0x1000</code> and <code>0x1200</code> differ by 512 B (the full cache size),
                  so both slice to <code>Set 0</code> (<code>INDEX = 000</code>). Every single reuse
                  evicts the other line → <strong>0% steady-state hit rate</strong> (8 Conflict
                  misses) while Sets 1–7 sit completely empty! Now click{' '}
                  <strong>2-Way LRU (4 sets)</strong>: both lines coexist in Set 0, and steady-state
                  hit rate leaps immediately from <strong>0% → 100%</strong>!
                </li>
                <li>
                  <strong>Working Set Overflow (Capacity Miss):</strong> Switch to the{' '}
                  <em>Working Set Overflow</em> preset and click <em>Run All</em>. Toggle{' '}
                  <strong>1-Way → 2-Way → 4-Way</strong>. Even in 4-way LRU, the 12-line working
                  set (768 B) exceeds the 512 B total cache size, yielding{' '}
                  <strong>0% steady-state hit rate</strong> and 4 pure <strong>Capacity misses</strong>.
                  Associativity cannot cure a Capacity miss!
                </li>
                <li>
                  <strong>Sequential Scan (Spatial Locality):</strong> Select{' '}
                  <em>Sequential Scan</em>. Striding by 16 bytes touches 4 offsets (
                  <code>0x00, 0x10, 0x20, 0x30</code>) per 64-byte line: 1 Compulsory miss followed
                  by 3 spatial hits = <strong>75% overall hit rate</strong> (100% steady-state) even
                  in 1-way Direct-Mapped!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'power-of-2-stride-check',
          title: 'Retrieval Check: Diagnosing Power-of-2 Stride Conflict Thrashing',
          subtitle:
            'Apply your Tag | Index | Offset math to a classic HPC / quantitative-finance L1d performance cliff.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A hot inner loop reads element [k][0] across 9 distinct rows of a matrix stored in row-major order. Each row is exactly 4,096 bytes (1,024 × 4-byte floats). The CPU has a 32 KiB, 8-way set-associative L1d cache with 64-byte cache lines (64 sets, set stride = 64 × 64 B = 4,096 B)."
              prompt="Why does L1d miss rate collapse to ~100% despite the 9 accessed cache lines totaling only 576 bytes — and what is the cleanest software fix?"
              options={[
                {
                  id: 'a',
                  label: 'Capacity miss — 9 rows exceed L1d total capacity; expand L1d via madvise()',
                  detail: 'Working set is too large for 32 KiB L1d',
                },
                {
                  id: 'b',
                  label: 'Compulsory miss — hardware prefetchers cannot cross 64-byte line boundaries',
                  detail: 'Prefetching is disabled on 4-byte float arrays',
                },
                {
                  id: 'c',
                  label: 'Conflict thrash — all 9 rows hash to Set 0 [11:6]; pad row stride by +64 B',
                  detail: 'Non-power-of-2 cache-line skewing spreads rows across Sets 0..8',
                },
                {
                  id: 'd',
                  label: 'Write-through stall — reading floats forces dirty writebacks down to L2',
                  detail: 'L1d uses write-through for floating-point loads',
                },
              ]}
              correctId="c"
              explanation="With 64 sets and 64 B lines, Set Index is PA[11:6], which repeats every 4,096 B (2^12). Nine rows striding by exactly 4,096 B all hash to Set 0, overflowing its 8 ways (9 > 8) and thrashing every iteration while Sets 1–63 remain completely empty! Padding the row stride from 4,096 B to 4,160 B (+1 cache line, or +64 B) increments Set Index by +1 per row, spreading the 9 lines across 9 distinct sets with 100% L1d hits."
            />
          ),
          terms: ['conflict miss', 'power-of-2 stride', 'set stride', 'array padding', '4K set conflict'],
          notes: (
            <>
              <p>
                This exact <strong>L1d set-index conflict thrashing</strong> shows up routinely in
                FFTs, image processing (power-of-2 image widths like 1024 or 2048 pixels), and
                multi-stream financial time-series tables. Profiling with{' '}
                <code>perf stat -e L1-dcache-load-misses</code> immediately exposes a sudden 5–10×
                miss spike at matrix width <code>1024</code> that vanishes completely at width{' '}
                <code>1040</code>!
              </p>
              <Callout kind="pitfall" title="Disambiguation: L1d Set Conflict Thrashing vs. Ch. 5 LSQ 4K Aliasing">
                Don’t confuse two distinct 4 KiB hardware cliffs! Here, <strong>L1d set-index conflict
                thrashing</strong> occurs because &gt;8 loads share the same <code>PA[11:6]</code>{' '}
                and overflow the 8 ways of Set 0; by contrast, <strong>Chapter 5’s LSQ 4K aliasing
                stall</strong> occurs when a load and an older in-flight store share{' '}
                <code>VA[11:0]</code>, triggering a false store-to-load forwarding wait in the
                Load/Store Queue even when L1d has plenty of free ways.
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
