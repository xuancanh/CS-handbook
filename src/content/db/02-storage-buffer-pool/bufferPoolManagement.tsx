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
import { SlottedPageBufferLab } from './labs/SlottedPageBufferLab';

function BufferPoolArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Buffer Pool Manager architecture with Page Table hash map mapping page_id to frame_id, RAM frames with metadata descriptors, and Disk Manager below"
    >
      <defs>
        <marker id="bpAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="bpOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="bpWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Query Execution Thread */}
      <rect x="16" y="16" width="194" height="60" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="113" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Query Execution Engine
      </text>
      <text x="113" y="57" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        FetchPage(page_id = 42)
      </text>

      {/* Arrow to Page Table */}
      <path d="M 113 76 L 113 108" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bpAcc)" />

      {/* Page Table (Hash Map) */}
      <rect x="16" y="112" width="194" height="136" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="113" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Page Table (Hash Map)
      </text>
      <text x="113" y="146" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        page_id → frame_id (in RAM)
      </text>

      {[
        { k: 'Page 14', v: 'Frame 0', hi: false },
        { k: 'Page 42', v: 'Frame 2 ✓', hi: true },
        { k: 'Page 87', v: 'Frame 1', hi: false },
      ].map((row, idx) => (
        <g key={row.k}>
          <rect
            x="28"
            y={156 + idx * 27}
            width="170"
            height="22"
            rx="4"
            fill={row.hi ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
            stroke={row.hi ? 'var(--ok)' : 'var(--border)'}
          />
          <text x="40" y={171 + idx * 27} fontSize="9" fontFamily="var(--font-mono)" fontWeight={row.hi ? 700 : 500} fill={row.hi ? 'var(--ok)' : 'var(--text)'}>
            {row.k} → {row.v}
          </text>
        </g>
      ))}

      {/* Arrow from Page Table to Frame 2 */}
      <path d="M 210 194 C 242 194, 244 102, 272 102" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#bpOk)" />
      <text x="239" y="138" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Hit (~50 ns)
      </text>

      {/* Right Top: Buffer Pool Frames Array */}
      <rect x="276" y="16" width="528" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="540" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Buffer Pool in DRAM (Fixed-Size Array of 8 KiB Frames)
      </text>

      {[
        { id: 'Frame 0', pg: 'Page 14', pin: '0', dirty: '0', ref: '1', hi: false },
        { id: 'Frame 1', pg: 'Page 87', pin: '0', dirty: '1', ref: '0', hi: false },
        { id: 'Frame 2', pg: 'Page 42', pin: '2', dirty: '1', ref: '1', hi: true },
        { id: 'Frame 3', pg: '(FREE)', pin: '0', dirty: '0', ref: '0', hi: false },
      ].map((f, idx) => {
        const x = 290 + idx * 127;
        return (
          <g key={f.id}>
            <rect
              x={x}
              y="48"
              width="119"
              height="104"
              rx="6"
              fill={f.hi ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={f.hi ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={f.hi ? 1.8 : 1.1}
            />
            <text x={x + 60} y="65" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {f.id}
            </text>
            <text x={x + 60} y="85" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={f.hi ? 'var(--ok)' : 'var(--text)'}>
              {f.pg}
            </text>
            <line x1={x + 8} y1="94" x2={x + 111} y2="94" stroke="var(--border)" />
            <text x={x + 12} y="110" fontSize="8.6" fontFamily="var(--font-mono)" fill={f.pin !== '0' ? 'var(--purple)' : 'var(--text-secondary)'}>
              pin_count = {f.pin}
            </text>
            <text x={x + 12} y="125" fontSize="8.6" fontFamily="var(--font-mono)" fill={f.dirty === '1' ? 'var(--danger)' : 'var(--text-secondary)'}>
              dirty     = {f.dirty}
            </text>
            <text x={x + 12} y="140" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
              ref_bit   = {f.ref}
            </text>
          </g>
        );
      })}

      {/* Disk I/O Arrows */}
      <path d="M 442 164 L 442 194" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#bpWarn)" />
      <text x="452" y="183" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        Dirty Flush (~100 µs NVMe)
      </text>
      <path d="M 632 194 L 632 166" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bpAcc)" />
      <text x="642" y="183" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        Cache Miss Read (~100 µs NVMe)
      </text>

      {/* Disk Manager / Persistent Storage */}
      <rect x="276" y="198" width="528" height="50" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="540" y="218" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Persistent Storage (NVMe SSD / HDD) — Millions of 8 KiB Pages
      </text>
      <text x="540" y="235" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Page 0 | Page 1 | ... | Page 14 | ... | Page 42 | ... | Page 87 | ... | Page 999,999
      </text>
    </svg>
  );
}

function ClockAndLru2TraceSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Worked 4-frame trace of Clock-Sweep clearing ref_bit from 1 to 0 on pass 1 and evicting on pass 2, alongside an LRU-2 backward 2-distance timestamp trace rejecting 1-hit scan pages"
    >
      <defs>
        <marker id="clkAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="clkOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Clock-Sweep 4-Frame Worked Trace */}
      <rect x="14" y="8" width="392" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="210" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Clock-Sweep (Second-Chance) — 4-Frame Rotation Trace
      </text>
      <text x="210" y="44" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Need victim for new Page P5 · Hand starts at Frame 0
      </text>

      {/* Circular Frame Ring */}
      <circle cx="122" cy="126" r="52" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="122" y="122" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
        Clock Hand
      </text>
      <text x="122" y="135" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        sweeps ↻
      </text>

      {/* 4 Frames around circle */}
      {[
        { label: 'F0: P1', ref: '1 → 0', x: 86, y: 56, tone: 'var(--accent)', bg: 'var(--accent-soft)' },
        { label: 'F1: P2', ref: '1 → 0', x: 164, y: 108, tone: 'var(--accent)', bg: 'var(--accent-soft)' },
        { label: 'F2: P3', ref: '0 EVICT!', x: 86, y: 162, tone: 'var(--danger)', bg: 'var(--danger-soft)' },
        { label: 'F3: P4', ref: '1 (kept)', x: 24, y: 108, tone: 'var(--ok)', bg: 'var(--ok-soft)' },
      ].map((f) => (
        <g key={f.label}>
          <rect x={f.x} y={f.y} width="72" height="32" rx="5" fill={f.bg} stroke={f.tone} strokeWidth="1.3" />
          <text x={f.x + 36} y={f.y + 13} textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {f.label}
          </text>
          <text x={f.x + 36} y={f.y + 26} textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={f.tone}>
            ref:{f.ref}
          </text>
        </g>
      ))}

      {/* Step breakdown box on right side of Clock panel */}
      <rect x="246" y="56" width="148" height="158" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="256" y="73" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Step-by-Step Sweep:
      </text>
      <text x="256" y="91" fontSize="8.1" fill="var(--text-secondary)">
        1. F0 has ref=1 → clear
      </text>
      <text x="264" y="103" fontSize="8" fill="var(--text-muted)">
        to 0 (2nd chance), advance.
      </text>
      <text x="256" y="121" fontSize="8.1" fill="var(--text-secondary)">
        2. F1 has ref=1 → clear
      </text>
      <text x="264" y="133" fontSize="8" fill="var(--text-muted)">
        to 0, advance to F2.
      </text>
      <text x="256" y="151" fontSize="8.1" fontWeight="700" fill="var(--danger)">
        3. F2 has ref=0 → EVICT!
      </text>
      <text x="264" y="163" fontSize="8" fill="var(--text-muted)">
        Load P5 into F2 (ref=1).
      </text>
      <line x1="254" y1="173" x2="386" y2="173" stroke="var(--border)" />
      <text x="256" y="188" fontSize="8" fontWeight="700" fill="var(--purple)">
        PostgreSQL extension:
      </text>
      <text x="256" y="201" fontSize="7.9" fill="var(--text-secondary)">
        usage_count (0–5) instead
      </text>
      <text x="256" y="211" fontSize="7.9" fill="var(--text-secondary)">
        of 1-bit ref_bit!
      </text>

      {/* Right: LRU vs LRU-2 Worked Trace */}
      <rect x="418" y="8" width="388" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="612" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        LRU vs. LRU-2 Trace (Hot OLTP + 1-Hit Scan)
      </text>
      <text x="612" y="44" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Access stream: t1:P1, t2:P2, t3:P1, t4:P2, t5:S1 (scan) → Evict for S2?
      </text>

      {/* Table Header */}
      <rect x="432" y="54" width="360" height="22" rx="4" fill="var(--bg-muted)" stroke="var(--border)" />
      <text x="442" y="69" fontSize="8.4" fontWeight="700" fill="var(--text)">Page</text>
      <text x="504" y="69" fontSize="8.4" fontWeight="700" fill="var(--text)">Access Times</text>
      <text x="606" y="69" fontSize="8.4" fontWeight="700" fill="var(--danger)">LRU Victim?</text>
      <text x="692" y="69" fontSize="8.4" fontWeight="700" fill="var(--ok)">LRU-2 (2nd-last)</text>

      {[
        { pg: 'P1 (Hot)', ts: 't=1, t=3', lru: 'EVICTS P1! ✗', lru2: 't=1 (KEEP ✓)', hot: true, y: 80 },
        { pg: 'P2 (Hot)', ts: 't=2, t=4', lru: 'keep', lru2: 't=2 (KEEP ✓)', hot: true, y: 108 },
        { pg: 'S1 (Scan)', ts: 't=5 (1×)', lru: 'MRU (kept!)', lru2: '−∞ EVICT! ✓', hot: false, y: 136 },
      ].map((r) => (
        <g key={r.pg}>
          <rect
            x="432"
            y={r.y}
            width="360"
            height="24"
            rx="4"
            fill={r.hot ? 'var(--bg-elevated)' : 'var(--ok-soft)'}
            stroke={r.hot ? 'var(--border)' : 'var(--ok)'}
          />
          <text x="442" y={r.y + 15} fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill={r.hot ? 'var(--accent)' : 'var(--warn)'}>
            {r.pg}
          </text>
          <text x="504" y={r.y + 15} fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {r.ts}
          </text>
          <text x="606" y={r.y + 15} fontSize="8.3" fontWeight={r.pg.startsWith('P1') ? 700 : 500} fill={r.pg.startsWith('P1') ? 'var(--danger)' : 'var(--text-muted)'}>
            {r.lru}
          </text>
          <text x="692" y={r.y + 15} fontSize="8.3" fontWeight="700" fill={r.hot ? 'var(--ok)' : 'var(--purple)'}>
            {r.lru2}
          </text>
        </g>
      ))}

      {/* Explanation footer */}
      <rect x="432" y="168" width="360" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="444" y="185" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Why LRU-2 &amp; 2Q Beat Pure LRU:
      </text>
      <text x="444" y="199" fontSize="8.0" fill="var(--text-secondary)">
        Pure LRU puts 1-hit S1 at MRU (Most Recently Used) and evicts hot P1!
      </text>
      <text x="444" y="211" fontSize="8.0" fill="var(--text-secondary)">
        LRU-2 gives S1 (−∞) so S1 evicts first; 2Q isolates S1 in FIFO.
      </text>
    </svg>
  );
}

function SequentialFloodingSvg() {
  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Sequential Flooding under naive LRU versus scan resistance using PostgreSQL 256 KiB Ring Buffer and InnoDB Midpoint LRU"
    >
      {/* Left: Naive LRU Sequential Flooding */}
      <rect x="14" y="10" width="386" height="228" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Naive LRU Trap: Sequential Flooding
      </text>
      <text x="207" y="48" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        One SELECT COUNT(*) FROM logs evicts the ENTIRE hot OLTP pool!
      </text>

      <rect x="30" y="62" width="354" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="42" y="79" fontSize="8.8" fontWeight="700" fill="var(--ok)">Before scan:</text>
      <text x="122" y="79" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        [Hot P1] [Hot P2] [Hot P3] [Hot P4]
      </text>
      <text x="42" y="95" fontSize="8.5" fill="var(--text-muted)">
        OLTP cache hit ratio = 99.8% (sub-millisecond queries)
      </text>

      <rect x="30" y="114" width="354" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="42" y="132" fontSize="8.8" fontWeight="700" fill="var(--danger)">After Seq Scan (S1..S1000):</text>
      <text x="42" y="150" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        [S997] [S998] [S999] [S1000]   ← 0 Hot Pages left!
      </text>

      <text x="34" y="182" fontSize="8.9" fontWeight="700" fill="var(--danger)">
        Wrap-Around Collapse (Looping 5 Pages on 4 Frames):
      </text>
      <text x="34" y="199" fontSize="8.5" fill="var(--text-secondary)">
        S5 evicts S1 right before the loop restarts at S1 → every access misses
      </text>
      <text x="34" y="214" fontSize="8.5" fill="var(--text-secondary)">
        (0% hit rate!) while 1-hit scan pages wipe out every hot OLTP index!
      </text>

      {/* Right: Scan-Resistant Solutions */}
      <rect x="420" y="10" width="386" height="228" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Scan-Resistant Production Policies
      </text>
      <text x="613" y="48" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Require a 2nd reference OR confine sequential scans to a tiny ring
      </text>

      <rect x="436" y="60" width="354" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="448" y="76" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        LRU-K (O&apos;Neil &apos;93) &amp; 2Q (Two-Queue, Johnson &apos;94)
      </text>
      <text x="448" y="92" fontSize="8.4" fill="var(--text-secondary)">
        Track K=2 access timestamps (or a FIFO probation queue);
      </text>
      <text x="448" y="105" fontSize="8.4" fill="var(--text-secondary)">
        1-hit sequential scan pages stay cold and evict first.
      </text>

      <rect x="436" y="120" width="354" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="448" y="136" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        PostgreSQL: Clock-Sweep + 256 KiB Ring Buffer
      </text>
      <text x="448" y="152" fontSize="8.4" fill="var(--text-secondary)">
        Large Seq Scan recycles just 32 frames (256 KiB total) —
      </text>
      <text x="448" y="165" fontSize="8.4" fill="var(--text-secondary)">
        leaving 99.9% of hot OLTP frames untouched in RAM!
      </text>

      <rect x="436" y="180" width="354" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="448" y="196" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        MySQL InnoDB: Midpoint Insertion LRU (37% old sublist)
      </text>
      <text x="448" y="211" fontSize="8.4" fill="var(--text-secondary)">
        New pages enter 37% cold sublist and must survive 1 s
      </text>
      <text x="448" y="224" fontSize="8.4" fill="var(--text-secondary)">
        (old_blocks_time) before promoting to the hot sublist.
      </text>
    </svg>
  );
}

function MmapArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="OS virtual memory architecture under mmap showing user-space DBMS threads mapping a file through CPU TLBs, Linux Kernel Page Table, and OS Page Cache to NVMe, highlighting the 4 failure points"
    >
      <defs>
        <marker id="mmRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="mmAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Title */}
      <text x="410" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        How OS Virtual Memory + mmap() Sits Between Your DBMS and NVMe SSD
      </text>

      {/* Row 1: User-space DBMS */}
      <rect x="16" y="26" width="788" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="30" y="45" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        User-Space DBMS (64 Worker Cores)
      </text>
      <text x="30" y="61" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        POSIX mmap() memory-maps 1 TiB db.heap → virtual RAM 0x7f00... (reads look like C pointers!)
      </text>
      <rect x="614" y="34" width="176" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="702" y="51" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        ③ Bad disk read → SIGBUS crash!
      </text>

      {/* Arrows User -> Kernel */}
      <path d="M 188 70 L 188 94" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mmAcc)" />
      <path d="M 540 70 L 540 94" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#mmRed)" />
      <text x="550" y="86" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        ② Uncached addr → Hardware Page Fault (thread stalls!)
      </text>

      {/* Row 2 Left: CPU MMU & Per-Core TLBs */}
      <rect x="16" y="96" width="356" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="28" y="114" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        CPU MMU (Memory Mgmt Unit) &amp; TLBs (Translation Caches)
      </text>
      <text x="28" y="129" fontSize="8.4" fill="var(--text-secondary)">
        Translates virtual addr → physical RAM frame. Evicting an mmap page
      </text>
      <text x="28" y="142" fontSize="8.4" fontWeight="700" fill="var(--danger)">
        ④ locks kernel page table &amp; fires cross-core TLB Shootdowns!
      </text>

      {/* Row 2 Right: Linux Kernel Page Cache */}
      <rect x="388" y="96" width="416" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="400" y="114" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        Linux Kernel Page Table + OS Page Cache (4 KiB RAM Frames)
      </text>
      <text x="400" y="129" fontSize="8.4" fill="var(--text-secondary)">
        Kernel owns eviction &amp; dirty writeback without knowing SQL transactions.
      </text>
      <text x="400" y="142" fontSize="8.4" fontWeight="700" fill="var(--danger)">
        ① Kernel can flush dirty pages BEFORE the recovery log (WAL)!
      </text>

      {/* Arrow Kernel -> NVMe */}
      <path d="M 596 150 L 596 172" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#mmRed)" />
      <text x="608" y="165" fontSize="8.1" fontWeight="700" fill="var(--danger)">
        Unordered writeback / blocking page-in
      </text>

      {/* Row 3: NVMe SSD */}
      <rect x="16" y="174" width="788" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="410" y="191" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Persistent Storage (NVMe SSD) — With explicit pread(), bad sectors return clean error EIO instead of crashing
      </text>
    </svg>
  );
}

function BufferedVsDirectIoSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Buffered OS Page Cache double buffering in PostgreSQL versus O_DIRECT DMA bypass in MySQL InnoDB"
    >
      <defs>
        <marker id="dioWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="dioOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Buffered I/O (PostgreSQL) */}
      <rect x="14" y="10" width="386" height="230" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="207" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Buffered I/O (PostgreSQL Default) — Double Buffering
      </text>

      <rect x="52" y="46" width="310" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="207" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        DBMS shared_buffers (~25% RAM) — Copy #2
      </text>

      <path d="M 207 108 L 207 84" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#dioWarn)" />
      <text x="218" y="100" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        CPU memcpy() on read()
      </text>

      <rect x="52" y="110" width="310" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="207" y="132" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Linux OS Page Cache (~75% RAM) — Copy #1
      </text>

      <path d="M 207 174 L 207 148" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#dioWarn)" />
      <text x="218" y="165" fontSize="8.5" fill="var(--text-muted)">
        DMA (direct NVMe→RAM) + OS read-ahead
      </text>

      <rect x="52" y="176" width="310" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="207" y="194" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        NVMe SSD / Disk Storage
      </text>

      <text x="207" y="226" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Same hot page lives in RAM TWICE, but benefits from OS prefetching.
      </text>

      {/* Right: Direct I/O (InnoDB / RocksDB / DuckDB) */}
      <rect x="420" y="10" width="386" height="230" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Direct I/O (O_DIRECT) — InnoDB / RocksDB
      </text>

      <rect x="458" y="46" width="310" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="613" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        DBMS Buffer Pool (~70–80% RAM) — Single Copy!
      </text>
      <text x="613" y="84" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Full control over eviction, prefetching &amp; dirty flush order
      </text>

      <rect x="458" y="114" width="310" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="4 3" />
      <text x="613" y="134" textAnchor="middle" fontSize="9" fill="var(--text-faint)">
        OS Page Cache BYPASSED (0 duplicate bytes)
      </text>

      <path d="M 442 188 L 442 70 L 456 70" fill="none" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#dioOk)" />
      <text x="454" y="164" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Direct Memory Access (DMA, 4 KiB aligned) + fdatasync()
      </text>

      <rect x="458" y="176" width="310" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="613" y="194" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        NVMe SSD / Disk Storage
      </text>

      <text x="613" y="226" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        Zero double buffering, zero kernel copy CPU cost, predictable tail latency.
      </text>
    </svg>
  );
}

function CheckpointerPacingSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of bursty synchronous eviction write stalls versus smooth background checkpointer dirty-page flushing"
    >
      {/* Left: Lazy Eviction Write Stalls */}
      <rect x="14" y="10" width="386" height="205" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="207" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Without Background Flusher: Eviction Stalls &amp; Write Storms
      </text>

      {/* Latency Graph Mockup */}
      <rect x="34" y="48" width="346" height="96" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <line x1="48" y1="130" x2="366" y2="130" stroke="var(--border-strong)" />
      <polyline
        points="48,124 90,123 115,122 128,62 145,124 210,123 245,56 266,124 325,123 360,124"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.4"
      />
      <text x="128" y="57" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        p99 Spike!
      </text>
      <text x="245" y="52" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        Checkpoint Storm
      </text>
      <text x="207" y="141" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Query latency over time (foreground threads wait for dirty writes!)
      </text>

      <text x="30" y="168" fontSize="9" fill="var(--text-secondary)">
        • Foreground query hits a dirty victim → blocks on{' '}
        <tspan fontWeight="700" fill="var(--text)">2 I/Os</tspan> (write + read).
      </text>
      <text x="30" y="185" fontSize="9" fill="var(--text-secondary)">
        • Dumping 20 GiB of dirty pages at once saturates SSD write queues.
      </text>
      <text x="30" y="202" fontSize="9" fill="var(--danger)" fontWeight="600">
        • Crash recovery takes minutes if old dirty pages never reach disk!
      </text>

      {/* Right: Smooth Background Writer / Checkpointer */}
      <rect x="420" y="10" width="386" height="205" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        With Background Checkpointer &amp; Dirty Flusher
      </text>

      <rect x="440" y="48" width="346" height="96" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <line x1="454" y1="130" x2="772" y2="130" stroke="var(--border-strong)" />
      <polyline
        points="454,122 500,120 550,121 600,119 650,121 700,120 770,121"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.4"
      />
      <rect x="448" y="86" width="330" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="101" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--ok)">
        checkpoint_completion_target = 0.9 (spreads over 90% of interval)
      </text>
      <text x="613" y="141" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Flat p99 query latency — clock hand always finds clean frames ready!
      </text>

      <text x="436" y="168" fontSize="9" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--text)">Background Writer:</tspan> Continuously cleans frames ahead of the clock hand.
      </text>
      <text x="436" y="185" fontSize="9" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--text)">Checkpointer:</tspan> Spreads dirty flushes evenly to bound crash recovery time.
      </text>
      <text x="436" y="202" fontSize="8.7" fill="var(--ok)" fontWeight="600">
        • Enforces Write-Ahead Log (WAL) rule: flush log BEFORE dirty data page.
      </text>
    </svg>
  );
}

function PointerSwizzlingSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Traditional hash-table buffer pool lookup versus LeanStore and Umbra 64-bit tagged pointer swizzling"
    >
      <defs>
        <marker id="swRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="swOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top: Traditional Buffer Pool Path */}
      <rect x="14" y="10" width="792" height="98" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="30" y="31" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        Traditional Buffer Pool (Every Tree-Page Hop Pays Hash + Latch + Pin Overhead)
      </text>

      {[
        { x: 30, w: 132, t: 'Tree Parent Page', s: 'child_pid = 42' },
        { x: 194, w: 146, t: 'Hash(42) Lookup', s: 'Acquire bucket latch' },
        { x: 372, w: 136, t: 'Atomic Pin++', s: 'L1 cache bounce!' },
        { x: 540, w: 120, t: 'Child Frame', s: 'Read tuple' },
        { x: 688, w: 102, t: 'Atomic Pin--', s: 'Release latch' },
      ].map((b, i) => (
        <g key={b.t}>
          <rect x={b.x} y="44" width={b.w} height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
          <text x={b.x + b.w / 2} y="64" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
            {b.t}
          </text>
          <text x={b.x + b.w / 2} y="80" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.s}
          </text>
          {i < 4 && (
            <line
              x1={b.x + b.w + 2}
              y1="68"
              x2={b.x + b.w + 26}
              y2="68"
              stroke="var(--danger)"
              strokeWidth="1.8"
              markerEnd="url(#swRed)"
            />
          )}
        </g>
      ))}

      {/* Bottom: LeanStore / Umbra Pointer Swizzling */}
      <rect x="14" y="122" width="792" height="118" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="30" y="143" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Pointer Swizzling — LeanStore (ICDE 2018) &amp; Umbra (CIDR 2020)
      </text>

      {/* 64-bit tagged pointer */}
      <rect x="30" y="156" width="56" height="36" rx="4" fill="var(--ok)" />
      <text x="58" y="171" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#ffffff">TAG</text>
      <text x="58" y="185" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">bit 63</text>

      <rect x="88" y="156" width="258" height="36" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="217" y="172" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        tag=0: Raw RAM Ptr (0x7f8a...4000)
      </text>
      <text x="217" y="185" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        tag=1: Disk page_id (63-bit unswizzled)
      </text>

      <path d="M 348 174 L 414 174" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#swOk)" />
      <text x="381" y="167" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        1 CPU load!
      </text>

      <rect x="418" y="154" width="154" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="495" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Child Frame in RAM
      </text>
      <text x="495" y="187" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        0 hash · 0 latch · 0 pin++
      </text>

      <rect x="590" y="154" width="204" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="692" y="172" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        Cooling Stage Eviction
      </text>
      <text x="602" y="189" fontSize="8.2" fill="var(--text-secondary)">
        1. Randomly pick hot page → cool.
      </text>
      <text x="602" y="203" fontSize="8.2" fill="var(--text-secondary)">
        2. Unswizzle parent ptr → page_id.
      </text>
      <text x="602" y="217" fontSize="8.2" fill="var(--text-secondary)">
        3. Evict if cold (0 hot-path locks).
      </text>

      <text x="30" y="220" fontSize="9.1" fontWeight="600" fill="var(--text-secondary)">
        Result: In-RAM speed matches pure C++ pointer chasing, yet gracefully spills to TB-scale NVMe!
      </text>
    </svg>
  );
}

function IoUringAsyncSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Blocking pread syscall per page versus Linux io_uring shared-memory Submission Queue and Completion Queue ring buffers"
    >
      <defs>
        <marker id="urAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="urOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Blocking pread() */}
      <rect x="14" y="10" width="318" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="173" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Legacy Blocking pread()
      </text>
      <rect x="30" y="48" width="286" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="173" y="66" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        1 page = 1 syscall + 2 context switches
      </text>
      <text x="173" y="82" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Thread sleeps ~80 µs waiting for NVMe interrupt
      </text>

      <rect x="30" y="104" width="286" height="92" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="44" y="124" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Why Modern NVMe Breaks Blocking I/O:
      </text>
      <text x="44" y="143" fontSize="8.9" fill="var(--text-secondary)">
        • A single Gen5 NVMe SSD delivers{' '}
        <tspan fontWeight="700" fill="var(--text)">&gt;2M IOPS</tspan>.
      </text>
      <text x="44" y="160" fontSize="8.9" fill="var(--text-secondary)">
        • Saturating deep hardware queues needs 64–256
      </text>
      <text x="44" y="174" fontSize="8.9" fill="var(--text-secondary)">
        in-flight I/Os per core — spawning 1,000 OS threads
      </text>
      <text x="44" y="188" fontSize="8.9" fill="var(--text-secondary)">
        wastes CPU on scheduler &amp; stack thrashing!
      </text>

      {/* Right: io_uring */}
      <rect x="350" y="10" width="456" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="578" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Linux io_uring — Shared-Memory Async I/O Ring Buffers
      </text>

      {/* User Space */}
      <rect x="366" y="46" width="136" height="148" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="434" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        DBMS Worker
      </text>
      <text x="434" y="83" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        (User Space)
      </text>
      <text x="434" y="106" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Pushes 32 page reads
      </text>
      <text x="434" y="120" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        into SQ ring without
      </text>
      <text x="434" y="134" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        blocking; switches to
      </text>
      <text x="434" y="148" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        other user coroutines
      </text>
      <text x="434" y="161" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        (lightweight tasks)
      </text>
      <text x="434" y="182" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        1 syscall / 32 I/Os
      </text>

      {/* SQ Ring */}
      <rect x="524" y="54" width="132" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="590" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Submission Queue
      </text>
      <text x="590" y="92" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [RD P4][RD P9][WR P2]
      </text>

      {/* CQ Ring */}
      <rect x="524" y="132" width="132" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="590" y="152" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Completion Queue
      </text>
      <text x="590" y="170" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [OK P4][OK P9][OK P2]
      </text>

      {/* Kernel + NVMe */}
      <rect x="678" y="46" width="114" height="148" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="735" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Linux Kernel
      </text>
      <text x="735" y="88" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        + NVMe Queues
      </text>
      <text x="735" y="116" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Batched O_DIRECT
      </text>
      <text x="735" y="131" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        DMA + Fixed Buffers
      </text>
      <text x="735" y="145" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        (pre-pinned once)
      </text>
      <text x="735" y="176" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        &gt;1M IOPS/core
      </text>

      {/* Arrows */}
      <path d="M 502 81 L 522 81" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#urAcc)" />
      <path d="M 656 81 L 676 81" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#urAcc)" />
      <path d="M 678 159 L 658 159" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#urOk)" />
      <path d="M 524 159 L 504 159" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#urOk)" />
    </svg>
  );
}

function ProductionTuningBudgetSvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Left: RAM allocation comparing PostgreSQL 25 percent shared_buffers plus OS Page Cache versus InnoDB 75 percent O_DIRECT pool and Linux dirty writeback walls. Right: 128 GiB Buffer Pool Page Table and L2 TLB reach with 4 KiB pages versus static 2 MiB HugePages."
    >
      {/* Left: RAM Split & Dirty Walls */}
      <rect x="10" y="6" width="396" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="208" y="25" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Server RAM Budget (256 GiB Host) &amp; Linux Dirty Walls
      </text>

      {/* PG bar */}
      <text x="24" y="45" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        PostgreSQL (Buffered I/O):
      </text>
      <rect x="24" y="51" width="90" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="69" y="65" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--accent)">
        25% shared_buf
      </text>
      <rect x="116" y="51" width="236" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="234" y="65" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--warn)">
        ~65% OS Page Cache (effective_cache_size hint)
      </text>
      <rect x="354" y="51" width="38" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="373" y="65" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        OS
      </text>

      {/* InnoDB bar */}
      <text x="24" y="90" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        MySQL InnoDB (O_DIRECT):
      </text>
      <rect x="24" y="96" width="278" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="163" y="110" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        75% innodb_buffer_pool_size (0 OS cache duplication)
      </text>
      <rect x="304" y="96" width="88" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="348" y="110" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        25% OS + conns
      </text>

      {/* Dirty writeback thresholds */}
      <rect x="24" y="128" width="368" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="34" y="142" fontSize="8.1" fontWeight="700" fill="var(--danger)">
        Linux Dirty Thresholds: vm.dirty_background_bytes (64 MB = async wake)
      </text>
      <text x="34" y="154" fontSize="8.1" fill="var(--text-secondary)">
        vs. vm.dirty_bytes (512 MB = hard stall wall — replaces 20% = 51.2 GiB freeze!)
      </text>

      {/* Right: TLB Reach & Page Tables */}
      <rect x="416" y="6" width="394" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="25" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        128 GiB Buffer Pool: 4 KiB Pages vs. Static 2 MiB HugePages
      </text>

      {/* 4 KiB */}
      <rect x="430" y="38" width="366" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="442" y="54" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Standard 4 KiB OS Pages (1,536-entry CPU L2 TLB):
      </text>
      <text x="442" y="71" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        33,554,432 PTEs (~256 MiB/proc) · TLB reach = ONLY 6 MiB!
      </text>

      {/* 2 MiB HugePages */}
      <rect x="430" y="90" width="366" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="442" y="106" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Static 2 MiB HugePages (huge_pages = on, THP = never):
      </text>
      <text x="442" y="123" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        65,536 PTEs (512× fewer!) · TLB reach = 3 GiB (512× wider!)
      </text>

      <text x="613" y="155" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Disable Transparent Huge Pages (THP) so kernel khugepaged never freezes queries.
      </text>
    </svg>
  );
}

const DIRECT_IO_C_CODE = `// Open database heap file bypassing the OS Page Cache
int fd = open("users.heap", O_RDWR | O_DIRECT);

// O_DIRECT requires user buffer address, offset, and length
// to be aligned to the disk logical block size (typically 4096 B).
void *frame = NULL;
posix_memalign(&frame, 4096, 8192);

// Read Page 42 (offset = 42 * 8192) directly via DMA into frame
ssize_t n = pread(fd, frame, 8192, (off_t)42 * 8192);
if (n != 8192) { /* handle short read or EIO cleanly! */ }

// ... modify tuple in RAM (frame is now marked dirty = 1) ...
// Ensure recovery log record is durable FIRST (WAL rule), then flush:
pwrite(fd, frame, 8192, (off_t)42 * 8192);

// Force drive volatile write cache to non-volatile NAND / platter
if (fdatasync(fd) != 0) { /* crash-safe panic / retry */ }`;

export const bufferPoolManagementTopic: Topic = {
  id: 'buffer-pool-management',
  number: '3.2',
  title: 'Buffer Pool Manager & Storage Bypass',
  summary:
    'How the Buffer Pool caches disk pages in RAM frames with pin_count and dirty tracking, how Clock/LRU-K/2Q/Ring Buffers stop sequential flooding, why mmap breaks DBMSs, O_DIRECT + checkpointer pacing, and SOTA pointer swizzling & io_uring.',
  status: 'ready',
  sections: [
    {
      id: 'buffer-pool-architecture-eviction',
      number: '3.2.1',
      title: 'Buffer Pool Frames, Lifecycle & Scan-Resistant Eviction',
      depth: 'mechanism',
      summary:
        'Understand how a DBMS manages its own RAM cache: Frames vs. Pages, Page Table hash maps, pin_count and dirty-bit invariants, sequential flooding, and Clock / LRU-K / 2Q / Ring-Buffer replacement.',
      prerequisites: ['Topic 3.1 (Fixed-size pages, heap files, slotted pages)'],
      terms: [
        'buffer pool',
        'buffer frame',
        'page table',
        'pin count',
        'dirty bit',
        'eviction policy',
        'sequential flooding',
        'Clock-Sweep',
        'LRU-K',
        '2Q',
        'ring buffer',
      ],
      slides: [
        {
          id: 'buffer-pool-frames-and-page-table',
          title: 'What Is a Buffer Pool? Frames, Pages & the Page Table',
          subtitle:
            'Query operators never touch disk directly — every page is fetched into an in-RAM Frame managed by the Buffer Pool Manager.',
          tag: 'Core Mechanism',
          fragments: 3,
          takeaway:
            'A Buffer Pool maps disk page_ids to fixed-size RAM Frames via a hash Page Table, protecting in-use pages with pin_count and tracking unsaved edits with a dirty bit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BufferPoolArchitectureSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Frame vs. Page
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>Page</strong> is a permanent 8 KiB block on disk; a <strong>Frame</strong> is
                      one 8 KiB RAM slot inside the pre-allocated Buffer Pool array.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Page Table (Hash Map)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Maps <code>page_id → frame_id</code> in <MathFormula tex="O(1)" /> time (software hash table inside the DBMS —
                      distinct from the CPU&apos;s virtual-memory page table!).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      pin_count, dirty &amp; ref_bit
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong><code>pin_count</code></strong> protects active frames from eviction;{' '}
                      <strong><code>dirty</code></strong> marks unsaved edits; <strong><code>ref_bit</code></strong>{' '}
                      records recent hits for the eviction policy.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['buffer pool', 'buffer frame', 'page table', 'pin count', 'dirty bit'],
          notes: (
            <>
              <p>
                A production database may store 10 TB of pages on SSD while the server has only 256 GB of RAM.
                The <strong>Buffer Pool Manager</strong> bridges this gap by reserving a large contiguous region
                of RAM at startup and slicing it into equal-sized slots called <strong>Frames</strong> (matching
                the database page size, e.g., 8 KiB or 16 KiB).
              </p>
              <p>
                Alongside the frame array, the Buffer Pool Manager maintains two critical in-memory structures:
              </p>
              <ul>
                <li>
                  <strong>Page Table:</strong> A concurrent hash map translating <code>page_id → frame_id</code>.
                  On a <em>buffer hit</em>, the query receives a direct memory pointer in ~50 nanoseconds with
                  zero disk I/O. On a <em>buffer miss</em>, the manager selects a free or victim frame, reads the
                  page from disk, and inserts the mapping.
                </li>
                <li>
                  <strong>Frame Descriptors (Buffer Headers):</strong> Per-frame metadata storing:
                  <ul>
                    <li>
                      <code>page_id</code>: Which disk page currently occupies this frame.
                    </li>
                    <li>
                      <code>pin_count</code> (integer): Incremented every time a worker thread starts accessing
                      the page, decremented when done. Why an integer instead of a boolean? Because 50 concurrent
                      queries might read the same hot root page simultaneously!
                    </li>
                    <li>
                      <code>dirty</code> (boolean): Set to <code>1</code> whenever a byte inside the frame is
                      modified in RAM. A dirty frame <em>must</em> be written back to disk before another disk
                      page can overwrite it.
                    </li>
                    <li>
                      <code>ref_bit</code> / usage counter: Recency/frequency hint used by the replacement
                      policy.
                    </li>
                  </ul>
                </li>
              </ul>
              <Callout kind="invariant" title="Two Absolute Buffer Pool Safety Rules">
                (1) A frame with <code>pin_count &gt; 0</code> is <strong>un-evictable</strong> — otherwise a
                running thread&apos;s pointer would suddenly read bytes from a completely different table! (2) A
                frame with <code>dirty = 1</code> may never be discarded until its changes are safely written to
                persistent storage.
              </Callout>
            </>
          ),
        },
        {
          id: 'buffer-frame-lifecycle-trace',
          title: 'Frame Lifecycle: Fetch → Pin → Edit → Unpin → Flush → Evict',
          subtitle:
            'Step through every metadata transition of Frame 2 as two concurrent queries read, modify, and eventually recycle a page.',
          tag: 'State Machine',
          takeaway:
            'Unpinning a page does NOT evict it — pages stay warm in RAM until memory pressure forces a victim to be flushed (if dirty) and replaced.',
          visual: (
            <StateTrace
              title="Buffer Pool Frame 2 Metadata Trace (Page 42 → Page 99)"
              columns={['Frame 2 Field', 'Current Value', 'State Change']}
              steps={[
                {
                  label: 'Free Frame',
                  summary:
                    'Frame 2 starts empty on the free list; no disk page is loaded and no threads reference it.',
                  state: {
                    page_id: '(empty)',
                    'Page Table Entry': 'none',
                    pin_count: '0',
                    dirty: '0 (clean)',
                    ref_bit: '0',
                    'Evictable?': 'YES (free list)',
                  },
                },
                {
                  label: 'Fetch & Pin (T1)',
                  summary:
                    'Thread T1 calls FetchPage(42). Miss! Disk Manager reads Page 42 into Frame 2, adds Page Table mapping, sets pin_count=1 and ref_bit=1.',
                  status: 'ok',
                  state: {
                    page_id: 'Page 42',
                    'Page Table Entry': '42 → Frame 2',
                    pin_count: '1 (T1)',
                    dirty: '0 (clean)',
                    ref_bit: '1',
                    'Evictable?': 'NO (pinned)',
                  },
                },
                {
                  label: 'Shared Pin (T2) + Edit (T1)',
                  summary:
                    'Thread T2 also reads Page 42 (pin_count increments to 2). Thread T1 updates a row in RAM, flipping dirty=1. RAM is now ahead of disk.',
                  state: {
                    page_id: 'Page 42',
                    'Page Table Entry': '42 → Frame 2',
                    pin_count: '2 (T1, T2)',
                    dirty: '1 (DIRTY)',
                    ref_bit: '1',
                    'Evictable?': 'NO (pinned)',
                  },
                },
                {
                  label: 'Both Unpin',
                  summary:
                    'T1 and T2 finish and call UnpinPage(42). pin_count drops to 0, but Page 42 stays cached in Frame 2 (dirty=1) for future cache hits.',
                  state: {
                    page_id: 'Page 42',
                    'Page Table Entry': '42 → Frame 2',
                    pin_count: '0',
                    dirty: '1 (DIRTY)',
                    ref_bit: '1',
                    'Evictable?': 'YES (after flush)',
                  },
                },
                {
                  label: 'Dirty Flush',
                  summary:
                    'The replacement policy clears ref_bit and picks Frame 2 as the eviction victim (we build Clock-Sweep next). Because dirty=1, Manager ensures the Write-Ahead Log (WAL) is durable, writes Page 42 to disk, and resets dirty=0.',
                  status: 'normal',
                  state: {
                    page_id: 'Page 42',
                    'Page Table Entry': '42 → Frame 2',
                    pin_count: '0',
                    dirty: '0 (flushed)',
                    ref_bit: '0',
                    'Evictable?': 'YES (clean victim)',
                  },
                },
                {
                  label: 'Evict & Load Page 99',
                  summary:
                    'Page Table removes 42→Frame 2, loads Page 99 from disk into Frame 2, inserts 99→Frame 2, and returns a pinned pointer to the requesting thread.',
                  status: 'ok',
                  state: {
                    page_id: 'Page 99',
                    'Page Table Entry': '99 → Frame 2',
                    pin_count: '1 (T3)',
                    dirty: '0 (clean)',
                    ref_bit: '1',
                    'Evictable?': 'NO (pinned)',
                  },
                },
              ]}
            />
          ),
          terms: ['pin count', 'dirty bit', 'eviction policy'],
          notes: (
            <>
              <p>
                Trace every transition of <strong>Frame 2</strong> across the 6 steps above:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Free):</strong> Frame 2 sits on the free list with <code>pin_count = 0</code>,{' '}
                  <code>dirty = 0</code>, and no Page Table entry.
                </li>
                <li>
                  <strong>Step 2 (Fetch &amp; Pin by T1):</strong> Thread T1 requests <code>Page 42</code>. Finding no
                  entry in the Page Table, the Buffer Pool Manager reads Page 42 from disk into Frame 2, adds{' '}
                  <code>42 → Frame 2</code>, and sets <code>pin_count = 1</code> and <code>ref_bit = 1</code>. Frame 2
                  is now <strong>un-evictable</strong>.
                </li>
                <li>
                  <strong>Step 3 (Shared Pin by T2 + Edit by T1):</strong> Thread T2 also reads Page 42, bumping{' '}
                  <code>pin_count</code> to <code>2</code>. When T1 modifies a row in RAM, <code>dirty</code> flips to{' '}
                  <code>1</code> (RAM is now newer than disk). Note that <code>pin_count</code> only blocks{' '}
                  <em>eviction</em> — coordinating concurrent readers/writers editing bytes inside the same pinned
                  page requires a lightweight per-page <strong>page latch</strong> (mutex), covered in Chapter 4.
                </li>
                <li>
                  <strong>Step 4 (Both Unpin):</strong> T1 and T2 finish and decrement <code>pin_count</code> back to{' '}
                  <code>0</code>. Notice a crucial invariant: <strong>unpinning a frame does not flush or evict
                  it!</strong> Writing back to disk on every unpin would destroy write coalescing — if 500 transactions
                  update different rows on the same hot page over 2 seconds, keeping it dirty in RAM turns 500 random
                  disk writes into <strong>1 single disk write</strong>.
                </li>
                <li>
                  <strong>Step 5 (Dirty Flush):</strong> When memory pressure rises, the replacement policy clears{' '}
                  <code>ref_bit</code> and later selects Frame 2 as its victim. Because <code>dirty = 1</code>, the
                  manager must first confirm the Write-Ahead Log (WAL) record for Page 42 is durable on disk, then
                  write Page 42 to disk and clear <code>dirty = 0</code>.
                </li>
                <li>
                  <strong>Step 6 (Evict &amp; Load Page 99):</strong> Only after Frame 2 is clean and unpinned does the
                  manager delete <code>42 → Frame 2</code>, read <code>Page 99</code> into Frame 2, insert{' '}
                  <code>99 → Frame 2</code>, and return a pinned pointer (<code>pin_count = 1</code>) to T3.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'worked-trace-clock-and-lru2',
          title: 'Worked Trace: How Clock-Sweep & LRU-2 Evict Pages',
          subtitle:
            'Step through a 4-frame Clock-Sweep rotation and an LRU-2 timestamp trace before tackling sequential flooding.',
          tag: 'Worked Trace',
          fragments: 3,
          takeaway:
            'LRU evicts the oldest-touched unpinned page; Clock-Sweep approximates LRU lock-free using ref_bit, while LRU-2 / 2Q require a second access so 1-hit scans never evict hot pages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ClockAndLru2TraceSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--text)' }}>
                      1. Baseline: LRU &amp; MRU
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>LRU</strong> (<em>Least Recently Used</em>) places every read at the{' '}
                      <strong>MRU</strong> (<em>Most Recently Used</em>) head and evicts from the tail — great
                      for temporal locality, but locks a global list on every hit.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Clock-Sweep (Second-Chance)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Arranges frames in a ring: if <code>ref_bit = 1</code>, clear to <code>0</code> and advance;
                      if <code>0</code>, evict! Zero global list re-linking on cache hits.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Why LRU-K (LRU-2) &amp; 2Q Win on Scans
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>LRU-K</strong> tracks the <em>K</em>th-to-last access (<code>K=2</code> = 2nd-last),
                      assigning 1-hit scan page <code>S1</code> timestamp <code>−∞</code> so it evicts before hot{' '}
                      <code>P1</code>! <strong>2Q</strong> (Two-Queue) isolates 1-hit reads in a FIFO queue.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Clock-Sweep', 'LRU-K', '2Q', 'eviction policy'],
          notes: (
            <>
              <p>
                Walk through both concrete traces above before seeing how large table scans defeat naive LRU:
              </p>
              <ul>
                <li>
                  <strong>Clock-Sweep (Corbato, 1968):</strong> Think of the Buffer Pool frames arranged like
                  hours on a clock face. When a cache hit occurs, the worker simply sets <code>ref_bit = 1</code>{' '}
                  (a single cheap byte write — no linked-list pointer surgery!). When a miss needs a victim frame,
                  the Clock hand sweeps clockwise: any unpinned frame with <code>ref_bit = 1</code> gets a{' '}
                  <em>second chance</em> (its bit flips <code>1 → 0</code> and the hand moves on); the first
                  unpinned frame found with <code>ref_bit = 0</code> is evicted. PostgreSQL extends this 1-bit
                  flag to a 0–5 <code>usage_count</code> so frequently hit index roots survive up to 5 clock
                  sweeps.
                </li>
                <li>
                  <strong>LRU-2 Worked Math:</strong> Suppose hot OLTP pages <code>P1</code> and <code>P2</code>{' '}
                  are hit at <code>t=1, 3</code> and <code>t=2, 4</code>, then a sequential scan reads{' '}
                  <code>S1</code> once at <code>t=5</code>. When <code>S2</code> arrives at <code>t=6</code>, pure
                  LRU sees <code>P1</code>&apos;s last access (<code>t=3</code>) is older than <code>S1</code>{' '}
                  (<code>t=5</code>, sitting at the MRU head) and mistakenly evicts hot <code>P1</code>!{' '}
                  <strong>LRU-2</strong> looks at each page&apos;s <em>second-to-last</em> access:{' '}
                  <code>P1 → t=1</code>, <code>P2 → t=2</code>, and <code>S1 → −∞</code> (never accessed twice) —
                  so LRU-2 immediately evicts <code>S1</code> and keeps both hot pages intact.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'sequential-flooding-and-replacement',
          title: 'Sequential Flooding & Scan-Resistant Production Policies',
          subtitle:
            'Why textbook LRU collapses on a single full-table scan — and how production databases isolate scan pages.',
          tag: 'Replacement Policies',
          fragments: 4,
          takeaway:
            'Naive LRU suffers from Sequential Flooding; real engines use LRU-K / 2Q, InnoDB midpoint, PG’s 256 KiB Ring Buffer, or SIEVE (NSDI 2024), while Sleator–Tarjan (1985) bounds worst-case online paging vs. Belady’s MIN.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequentialFloodingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Clock-Sweep (Low Lock Cost)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      PostgreSQL&apos;s Clock-Sweep uses a 0–5 <code>usage_count</code> per frame inside{' '}
                      <code>shared_buffers</code> — avoiding global LRU mutex contention!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      LRU-K, 2Q &amp; InnoDB Midpoint
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>2Q</strong> holds 1-hit pages in a FIFO probation queue; <strong>InnoDB</strong>{' '}
                      inserts new pages into a 37% cold sublist requiring 1 s (<code>old_blocks_time</code>)
                      before promoting to hot.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      PostgreSQL Ring Buffer
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Any <code>Seq Scan</code> larger than 25% of <code>shared_buffers</code> uses{' '}
                      <code>BAS_BULKREAD</code> confined to a <strong>256 KiB (32-frame) ring</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
              <Fragment index={4} focusMode="highlight">
                <div
                  className="panel-box"
                  style={{
                    padding: '0.45rem 0.75rem',
                    borderColor: 'var(--teal-border)',
                    background: 'var(--teal-soft)',
                    fontSize: '0.77rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <strong style={{ color: 'var(--teal)' }}>Theory &amp; 2024 SOTA:</strong>{' '}
                  <strong>Belady&apos;s MIN</strong> (offline OPT) sets the clairvoyant upper bound;{' '}
                  <strong>Sleator–Tarjan (1985)</strong> proves any deterministic <MathFormula tex="k" />-frame online
                  policy is at best <MathFormula tex="k" />-competitive;{' '}
                  <strong>SIEVE (NSDI 2024)</strong> delivers lock-free hits &amp; scan resistance via a single FIFO +
                  moving eviction hand.
                </div>
              </Fragment>
            </div>
          ),
          terms: [
            'sequential flooding',
            'Clock-Sweep',
            'LRU-K',
            '2Q',
            'ring buffer',
            'Belady MIN',
            'Sleator-Tarjan',
            'SIEVE',
          ],
          notes: (
            <>
              <p>
                In operating systems, LRU (Least Recently Used) works reasonably well for general processes. In
                databases, pure LRU has two major flaws:
              </p>
              <ol>
                <li>
                  <strong>Sequential Flooding:</strong> Suppose your Buffer Pool holds 1,000 frames and a query
                  sequentially scans a 1,001-page table twice in a loop. Under pure LRU, Page 1 is evicted just
                  before Page 1,001 arrives — then when the loop restarts at Page 1, it misses on{' '}
                  <strong>every single page (0% hit rate!)</strong> while simultaneously wiping out every hot
                  OLTP index page in the pool.
                </li>
                <li>
                  <strong>Global Mutex Contention:</strong> True LRU moves the accessed frame to the head of a
                  doubly-linked list on <em>every single read</em>, turning a read-only cache hit into a global
                  write lock bottleneck across 64 CPU cores!
                </li>
              </ol>
              <h4>Theoretical Bounds: Belady&apos;s MIN &amp; Sleator–Tarjan Competitive Ratio</h4>
              <ul>
                <li>
                  <strong>Belady&apos;s MIN / OPT (1966):</strong> The clairvoyant offline optimal algorithm evicts
                  the unpinned page whose <em>next</em> access lies farthest in the future. Because a DBMS cannot
                  see future SQL queries, MIN serves as the theoretical benchmark for hit-ratio optimality.
                </li>
                <li>
                  <strong>Sleator–Tarjan Lower Bound (CACM 1985):</strong> Using competitive analysis, Sleator and
                  Tarjan proved that <em>every</em> deterministic online paging algorithm given{' '}
                  <MathFormula tex="k" /> buffer frames incurs at least <MathFormula tex="k" /> times as many page
                  faults as Belady&apos;s OPT on worst-case request sequences (e.g., looping over{' '}
                  <MathFormula tex="k+1" /> pages yields 100% misses for LRU/FIFO vs. <MathFormula tex="1/k" /> misses
                  for OPT). Both LRU and FIFO achieve this tight <MathFormula tex="k" />-competitive ratio — explaining
                  why real engines must inject <em>workload structure</em> (scan rings, 2-hit promotion, or frequency
                  sketches) rather than chasing a single universal deterministic heuristic.
                </li>
              </ul>
              <h4>Scan-Resistant Production Policies &amp; SIEVE (NSDI 2024)</h4>
              <ul>
                <li>
                  <strong>LRU-K (O&apos;Neil, O&apos;Neil &amp; Weikum, SIGMOD 1993):</strong> Tracks the last{' '}
                  <MathFormula tex="K" /> reference timestamps per page (in practice <MathFormula tex="K = 2" />). A page read only once during a
                  sequential scan has backward 2-distance <MathFormula tex="\infty" />, so it is evicted before any genuinely hot
                  page touched twice!
                </li>
                <li>
                  <strong>2Q (Johnson &amp; Shasha, VLDB 1994):</strong> Achieves LRU-2&apos;s scan resistance in{' '}
                  <MathFormula tex="O(1)" /> time without priority-queue overhead by placing first-time reads into a small FIFO queue{' '}
                  <code>A1in</code> and only promoting a page to the main LRU queue <code>Am</code> upon a second
                  access.
                </li>
                <li>
                  <strong>PostgreSQL Clock-Sweep + Buffer Access Strategies:</strong> PostgreSQL avoids LRU
                  list locks with a circular Clock hand inspecting a 0–5 <code>usage_count</code> per buffer, and
                  assigns sequential scans (&gt; 25% of <code>shared_buffers</code>) a tiny{' '}
                  <strong>256 KiB (32-page) ring buffer</strong> (<code>BAS_BULKREAD</code>) so a 500 GB table
                  scan touches at most 32 frames.
                </li>
                <li>
                  <strong>SIEVE (Zhang et al., USENIX NSDI 2024):</strong> A modern SOTA replacement policy that
                  achieves both lock-free hits and strong scan resistance using a <em>single</em> FIFO queue plus one
                  moving <code>hand</code> pointer. On a cache hit, a thread only sets a 1-bit{' '}
                  <code>visited = 1</code> flag (no queue movement or global lock!). On eviction, the{' '}
                  <code>hand</code> scans from tail toward head: objects with <code>visited = 0</code> are evicted
                  immediately (rapidly shedding 1-hit scan pages near the tail), while objects with{' '}
                  <code>visited = 1</code> have their bit cleared and <em>stay in place</em> (lazy promotion without
                  re-insertion to the head), outperforming Clock, 2Q, and LRU on skewed production traces.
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
            },
            {
              label: 'Amortized Efficiency of List Update and Paging Rules',
              authors: 'Daniel D. Sleator, Robert E. Tarjan',
              venue: 'Communications of the ACM',
              year: 1985,
            },
            {
              label: 'The LRU-K Page Replacement Algorithm for Database Disk Buffering',
              authors: 'E. J. O’Neil, P. E. O’Neil, G. Weikum',
              venue: 'ACM SIGMOD',
              year: 1993,
            },
            {
              label: '2Q: A Low Overhead High Performance Buffer Management Replacement Algorithm',
              authors: 'T. Johnson, D. Shasha',
              venue: 'VLDB',
              year: 1994,
            },
            {
              label: 'SIEVE is Simpler than LRU: an Efficient Turnkey Eviction Algorithm for Web Caches',
              authors: 'Yazhuo Zhang, Juncheng Yang, Yao Yue, Ymir Vigfusson, K. V. Rashmi',
              venue: 'USENIX NSDI',
              year: 2024,
            },
          ],
        },
        {
          id: 'lab-buffer-pool-eviction',
          title: 'Interactive Lab: Clock-Sweep vs. Ring-Buffer Scan Protection',
          subtitle:
            'Run a 10-page Sequential Scan on a 4-frame OLTP Buffer Pool — compare Standard Clock-Sweep against Ring-Buffer protection.',
          tag: 'Interactive Lab',
          takeaway:
            'Click Sequential Scan (10 pages) under Standard Clock-Sweep (0/4 hot pages survive!) vs. Ring-Buffer Scan Protection (3/4 hot OLTP pages survive intact!).',
          visual: <SlottedPageBufferLab initialMode="buffer" />,
          terms: ['Clock-Sweep', 'ring buffer', 'sequential flooding', 'pin count', 'dirty bit'],
          notes: (
            <>
              <p>
                Try these three quick experiments in <strong>Mode B (Buffer Pool Eviction)</strong>:
              </p>
              <ol>
                <li>
                  With <strong>Standard Clock-Sweep</strong> selected, click <strong>Sequential Scan (10
                  pages)</strong>. Watch all 4 hot OLTP pages (<code>P101–P104</code>) get swept out and replaced
                  by useless one-time scan pages <code>S7–S10</code>, plus forcing a dirty flush on{' '}
                  <code>P102</code>!
                </li>
                <li>
                  Switch to <strong>Clock + Ring-Buffer Scan Protection</strong> (which resets the 4 hot OLTP
                  pages) and click <strong>Sequential Scan (10 pages)</strong> again. All 10 scan pages cycle
                  exclusively through <code>Frame 3 (RING SLOT)</code>, preserving <code>P101, P102, P103</code>{' '}
                  in RAM with zero dirty flush on <code>P102</code>!
                </li>
                <li>
                  Select any frame, click <strong>Pin</strong> (setting <code>pin_count = 1</code>), and fetch
                  new pages — notice the Clock hand skips over every pinned frame!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-buffer-pool-eviction',
          title: 'Retrieval Check: Diagnosing Sequential Flooding',
          subtitle: 'Identify why an analytical job destroys OLTP tail latency on a well-provisioned server.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="An OLTP database has a 64 GiB buffer pool and a 12 GiB hot working set (99.9% cache hit rate, 0.8 ms p99 latency). At 02:00 UTC, an analyst runs a single full-table scan over a 400 GiB audit log. Under a naive LRU buffer pool, OLTP p99 latency spikes to 45 ms and stays high even after the scan finishes."
              prompt="Why did OLTP latency collapse, and which mechanism directly prevents it?"
              options={[
                {
                  id: 'a',
                  label: 'The audit scan pinned all 64 GiB of frames simultaneously, blocking OLTP inserts',
                  detail: 'Sequential scans hold pins on every page of the table until the query commits.',
                },
                {
                  id: 'b',
                  label: 'Sequential Flooding evicted the 12 GiB hot set; a scan Ring Buffer or LRU-2 / Midpoint LRU isolates 1-hit scan pages',
                  detail: 'Naive LRU promotes 1-hit scan pages to MRU (Most Recently Used), pushing out repeatedly accessed OLTP pages.',
                },
                {
                  id: 'c',
                  label: 'The Page Table hash map overflowed 64 GiB of RAM',
                  detail: 'A 400 GiB scan creates too many hash table buckets for the buffer pool.',
                },
                {
                  id: 'd',
                  label: 'Increasing the database page size from 8 KiB to 16 KiB eliminates LRU scan eviction',
                  detail: 'Larger pages prevent sequential scans from filling the buffer pool.',
                },
              ]}
              correctId="b"
              explanation="A sequential scan only pins 1 page at a time (unpinning each page as it advances), so pinning is not the culprit. Under naive LRU, however, streaming 400 GiB of one-time audit pages pushes the entire 12 GiB OLTP working set out of the 64 GiB pool (Sequential Flooding). Isolating sequential scans into a bounded Ring Buffer (PostgreSQL 256 KiB), requiring a second access (LRU-2 / 2Q), or inserting at the LRU midpoint (InnoDB) keeps the 12 GiB hot set resident."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the failure step by step: the OLTP working set is only <strong>12 GiB</strong>, which
                easily fits inside the <strong>64 GiB</strong> buffer pool (hence the 99.9% hit rate and 0.8 ms p99
                latency before 02:00 UTC). Under naive <strong>LRU</strong>, every newly read page is placed at the{' '}
                <em>Most Recently Used (MRU)</em> head of the list. As the analyst&apos;s sequential scan streams 400
                GiB of one-time audit pages into the 64 GiB pool, those 1-hit scan pages fill the MRU end and push all
                12 GiB of genuinely hot OLTP index and table pages out the LRU tail — classic{' '}
                <strong>Sequential Flooding</strong>. Even after the scan finishes, OLTP queries must now fault their
                12 GiB working set back in from disk, keeping p99 latency at 45 ms until the cache warms up again.
              </p>
              <p>
                Notice why the distractors are wrong: <strong>(a)</strong> a sequential scan pins only 1 page at a time
                (unpinning each page as the cursor moves to the next), so it never pins all 64 GiB simultaneously;{' '}
                <strong>(c)</strong> the Page Table hash map holds only one entry per resident frame (sized to the 64
                GiB pool, not the 400 GiB table); and <strong>(d)</strong> doubling the page size from 8 KiB to 16 KiB
                still streams 400 GiB through a 64 GiB LRU queue and floods it completely. By contrast, PostgreSQL&apos;s{' '}
                <strong>256 KiB ring buffer</strong> confines the 400 GiB scan to just 32 frames (0.0004% of a 64 GiB
                pool), and <strong>LRU-2 / 2Q / InnoDB Midpoint LRU</strong> prevent 1-hit scan pages from displacing
                repeatedly accessed OLTP pages.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'os-storage-bypass-mmap-odirect',
      number: '3.2.2',
      title: 'Why Databases Reject mmap(), O_DIRECT & Checkpointer Pacing',
      depth: 'internals',
      summary:
        'Deep dive into the OS–DBMS boundary: why delegating page caching to mmap() breaks crash safety and multi-core scaling (Crotty et al., CIDR 2022), buffered vs. O_DIRECT I/O paths, and background dirty-page flushing.',
      prerequisites: ['Section 3.2.1 (Buffer Pool, frames, pin_count, dirty bit)'],
      terms: [
        'mmap',
        'OS page cache',
        'double buffering',
        'page fault',
        'TLB shootdown',
        'O_DIRECT',
        'fsync',
        'fdatasync',
        'checkpointer',
        'background writer',
      ],
      slides: [
        {
          id: 'why-databases-avoid-mmap',
          title: 'OS Virtual Memory & Why Databases Reject mmap() (CIDR 2022)',
          subtitle:
            'Why write 20,000 lines of custom Buffer Pool code when POSIX mmap() maps a database file straight into virtual memory?',
          tag: 'OS vs. DBMS Boundary',
          fragments: 4,
          takeaway:
            'Delegating caching to OS mmap() sacrifices WAL-before-data flush ordering, triggers synchronous page-fault stalls and SIGBUS crashes, and hits a multi-core TLB shootdown cliff.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <MmapArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--danger)' }}>① Broken Crash Durability:</strong> The OS
                      kernel can flush dirty <code>mmap</code> pages to disk <em>before</em> the DBMS writes its
                      Write-Ahead Log (WAL) record — corrupting crash recovery!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--warn)' }}>② Silent Page-Fault Stalls:</strong> Touching an
                      uncached address triggers a hardware <strong>Page Fault</strong> that freezes the worker
                      thread synchronously — blocking cooperative query scheduling.
                    </div>
                  </div>
                </Fragment>
              </div>
              <div className="lab-grid-2">
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--purple)' }}>③ Uncatchable SIGBUS Crashes:</strong> Whereas{' '}
                      <code>pread()</code> returns a clean <code>EIO</code> error on a bad disk sector,{' '}
                      <code>mmap()</code> raises asynchronous <code>SIGBUS</code>, killing the DB process!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={4} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--accent)' }}>④ Multi-Core TLB Shootdown Cliff:</strong>{' '}
                      Evicting pages locks kernel page tables and flushes every core&apos;s TLB — 10–20× slower
                      than explicit buffer-pool I/O when DB &gt; RAM (MongoDB &amp; InfluxDB abandoned{' '}
                      <code>mmap</code>!).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['mmap', 'page fault', 'TLB shootdown', 'OS page cache'],
          notes: (
            <>
              <p>
                First, how does OS virtual memory work under <code>mmap()</code>? Every process sees a private
                virtual address space; the CPU&apos;s <strong>MMU (Memory Management Unit)</strong> translates virtual
                addresses to physical RAM frames using kernel-managed <strong>page tables</strong>, caching recent
                translations in each core&apos;s tiny hardware <strong>TLB (Translation Lookaside Buffer)</strong>. When
                a thread reads a virtual address whose backing file page is not yet in RAM (the kernel&apos;s{' '}
                <strong>OS Page Cache</strong>), hardware traps into the kernel with a synchronous{' '}
                <strong>page fault</strong>, stalling that thread while the OS loads the 4 KiB page from disk.
              </p>
              <p>
                Every decade, a new database startup asks: &quot;Why build a custom Buffer Pool when POSIX{' '}
                <code>mmap()</code> maps our entire database file into virtual memory and lets the Linux kernel
                page it in and out automatically?&quot;
              </p>
              <p>
                Michael Stonebraker first warned against trusting OS virtual memory in 1981 (<em>Operating System
                Support for Database Management</em>, CACM). Four decades later, Andrew Crotty, Viktor Leis, and
                Andrew Pavlo empirically settled the debate in their landmark <strong>CIDR 2022</strong> paper,{' '}
                <em>&quot;Are You Sure You Want to Use MMAP in Your Database Management System?&quot;</em>:
              </p>
              <ul>
                <li>
                  <strong>Transactional Safety:</strong> Crash recovery (Chapter 7) requires the{' '}
                  <strong>Write-Ahead Logging (WAL)</strong> invariant: a modified data page must <em>never</em>{' '}
                  be written to disk before its corresponding log record is durable on disk. With{' '}
                  <code>mmap()</code>, the OS kernel can flush any dirty page whenever it pleases, silently
                  breaking crash recovery (forcing workarounds like copy-on-write shadow paging, as in LMDB).
                </li>
                <li>
                  <strong>I/O Stalls:</strong> On a cache miss, a normal pointer dereference traps into the
                  kernel via a synchronous <strong>page fault</strong>, stalling the worker thread completely.
                  With an explicit buffer pool, the DBMS can issue asynchronous prefetches and cooperatively
                  switch to another ready query!
                </li>
                <li>
                  <strong>Multi-Core Scalability Collapse:</strong> In Crotty et al.&apos;s experiments on a
                  100 GiB random-read benchmark over fast NVMe SSDs with a 32 GiB RAM budget, <code>mmap</code>{' '}
                  throughput collapsed by more than <strong>10–20×</strong> compared to explicit{' '}
                  <code>pread</code> / <code>O_DIRECT</code> due to Linux kernel page-table lock contention
                  (<code>mmap_lock</code>) and cross-core <strong>TLB shootdowns</strong>.
                </li>
              </ul>
              <Callout kind="research" title="When Is mmap() Actually Reasonable?">
                Crotty et al. note only narrow niches where <code>mmap()</code> works well: strictly{' '}
                <strong>read-only</strong> workloads whose working set fits entirely in RAM (zero evictions, zero
                dirty writes — e.g., embedded ML feature lookup tables or static SQLite read-only replicas).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Are You Sure You Want to Use MMAP in Your Database Management System?',
              authors: 'A. Crotty, V. Leis, A. Pavlo',
              venue: 'CIDR',
              year: 2022,
            },
            {
              label: 'Operating System Support for Database Management',
              authors: 'M. Stonebraker',
              venue: 'Communications of the ACM, 24(7)',
              year: 1981,
            },
          ],
        },
        {
          id: 'odirect-vs-buffered-page-cache',
          title: 'O_DIRECT + fsync vs. Buffered OS Page Cache (Double Buffering)',
          subtitle:
            'Should the DBMS read through the Linux OS Page Cache (PostgreSQL) or bypass it completely with O_DIRECT (InnoDB)?',
          tag: 'I/O Architecture',
          fragments: 2,
          takeaway:
            'Buffered I/O creates Double Buffering (requiring ~25% RAM for PostgreSQL shared_buffers); O_DIRECT hands 70–80% of RAM directly to the DBMS with zero extra copies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BufferedVsDirectIoSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      PostgreSQL Buffered Trade-Off
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      PostgreSQL relies on the OS Page Cache for sequential read-ahead and write coalescing —
                      which is why production sizing sets <code>shared_buffers ≈ 25%</code> of RAM (not 80%!) to
                      minimize duplicate caching.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      O_DIRECT DMA + fsync / fdatasync Durability
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Opening files with <strong><code>O_DIRECT</code></strong> (POSIX Direct I/O flag bypassing the
                      Linux OS Page Cache) lets <strong>DMA</strong> (Direct Memory Access) move NVMe bytes straight into
                      the DBMS pool (InnoDB ~75% RAM). Neither buffered writes nor <code>O_DIRECT</code> flush the
                      SSD&apos;s volatile DRAM cache — durability requires <code>fsync()</code> (data + metadata) or{' '}
                      <code>fdatasync()</code> (data + size).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['O_DIRECT', 'OS page cache', 'double buffering', 'fsync', 'fdatasync'],
          notes: (
            <>
              <p>
                By default on Linux, standard <code>read()</code> and <code>write()</code> system calls go
                through the kernel&apos;s <strong>OS Page Cache</strong> (unused RAM the OS repurposes as a file
                cache). When a DBMS maintains its own user-space Buffer Pool on top of buffered I/O,{' '}
                <strong>Double Buffering</strong> occurs:
              </p>
              <ul>
                <li>
                  Reading Page 42 copies 8 KiB from SSD into the OS Page Cache (Copy #1), then executes a CPU{' '}
                  <code>memcpy()</code> into the DBMS Buffer Pool (Copy #2).
                </li>
                <li>
                  If both caches hold the same hot pages, up to half of your expensive server RAM is wasted
                  storing identical copies — and evicting a page from the DBMS pool might still leave it sitting
                  in the OS cache.
                </li>
              </ul>
              <p>
                Opening database files with <code>O_DIRECT</code> instructs the kernel to bypass the OS Page
                Cache completely and DMA straight between the NVMe drive and user-space Buffer Pool memory.
                However, <code>O_DIRECT</code> does <em>not</em> guarantee durability by itself: the SSD drive
                itself contains a volatile DRAM write-back cache! Only calling <code>fsync(fd)</code> or{' '}
                <code>fdatasync(fd)</code> issues the NVMe <code>FLUSH</code> command that forces modified bytes
                onto persistent NAND flash.
              </p>
              <Callout kind="production" title="Why PostgreSQL Is Moving Toward Direct I/O — and “fsyncgate” (2018)">
                In 2018 (&ldquo;<strong>fsyncgate</strong>&rdquo;), PostgreSQL engineers discovered that when a
                Linux buffered writeback failed with an I/O error, the kernel cleared the OS Page Cache&apos;s
                dirty bit after reporting the error once — so a retry of <code>fsync()</code> returned{' '}
                <code>0</code> (success!) even though the dirty pages were silently lost! PostgreSQL responded by
                defaulting <code>data_sync_retry = off</code> (panic on <code>fsync</code> failure to force WAL
                recovery) and accelerating PostgreSQL 17/18&apos;s native asynchronous I/O (AIO) +{' '}
                <code>O_DIRECT</code> roadmap (<code>debug_io_direct</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'odirect-code-walkthrough',
          title: 'Direct Page I/O & Durability Contract in C (O_DIRECT + fdatasync)',
          subtitle:
            'Walk through the exact alignment, direct DMA transfer, and durability syscalls used by production storage engines.',
          tag: 'Systems Code',
          takeaway:
            'O_DIRECT requires 4 KiB-aligned buffers, offsets, and lengths — and still requires fdatasync() to flush the drive’s own volatile cache.',
          visual: (
            <CodeWalkthrough
              title="Direct Page Read, Modify & Durable Flush (Linux C)"
              filename="buffer_io.c"
              language="c"
              code={DIRECT_IO_C_CODE}
              steps={[
                {
                  title: 'Bypass OS Page Cache (O_DIRECT)',
                  lines: [1, 2],
                  tag: 'Open',
                  explanation:
                    'O_DIRECT tells the Linux VFS (Virtual File System layer) to skip the kernel Page Cache completely, preventing double buffering and avoiding kernel dirty-page writeback interference.',
                },
                {
                  title: '4 KiB Sector-Aligned Buffer Allocation',
                  lines: [4, 5, 6, 7],
                  tag: 'Alignment',
                  explanation:
                    'Because the storage controller DMAs directly into user RAM, Linux rejects unaligned O_DIRECT pointers with EINVAL. posix_memalign(&frame, 4096, 8192) guarantees 4 KiB alignment.',
                },
                {
                  title: 'Thread-Safe Direct Read (pread)',
                  lines: [9, 10, 11],
                  tag: 'DMA Read',
                  explanation:
                    'pread() specifies the byte offset explicitly (42 * 8192) without mutating a shared file seek cursor — making concurrent reads from 64 threads lock-free and returning clean EIO errors instead of SIGBUS.',
                },
                {
                  title: 'Write-Ahead Log (WAL) Write + Drive Flush (fdatasync)',
                  lines: [13, 14, 15, 17, 18],
                  tag: 'Durability',
                  explanation:
                    'After ensuring the Write-Ahead Log (WAL) record is already durable on disk, pwrite() pushes the 8 KiB page, and fdatasync() issues a hardware FLUSH barrier to persist the SSD’s volatile DRAM cache (skipping non-essential inode file-metadata updates like atime, the last-access timestamp).',
                },
              ]}
            />
          ),
          terms: ['O_DIRECT', 'fdatasync', 'fsync'],
          notes: (
            <>
              <p>
                Walk through the 4-part C durability contract shown above:
              </p>
              <ol>
                <li>
                  <strong><code>open(..., O_RDWR | O_DIRECT)</code>:</strong> Tells the Linux kernel to bypass the OS
                  Page Cache for this file descriptor, eliminating double buffering and preventing the kernel from
                  silently flushing dirty pages out of WAL order.
                </li>
                <li>
                  <strong><code>posix_memalign(&amp;frame, 4096, 8192)</code>:</strong> Because the storage controller
                  DMAs straight from the NVMe drive into your user-space buffer without a kernel copy, the memory
                  address, file offset, and transfer length must all be multiples of the device&apos;s <code>4 KiB</code>{' '}
                  sector size — otherwise Linux rejects the I/O with <code>EINVAL</code>.
                </li>
                <li>
                  <strong><code>pread()</code> / <code>pwrite()</code> vs. <code>lseek()</code> + <code>read()</code>:</strong>{' '}
                  A file descriptor shares a single seek cursor across threads, so two workers calling{' '}
                  <code>lseek</code> then <code>read</code> would race and corrupt each other&apos;s reads!{' '}
                  <code>pread()</code> supplies the exact byte offset (<code>42 * 8192</code>) atomically in one
                  syscall, and returns a catchable <code>EIO</code> error on bad disk sectors instead of crashing with{' '}
                  <code>SIGBUS</code>.
                </li>
                <li>
                  <strong>WAL-first <code>pwrite()</code> + <code>fdatasync()</code>:</strong> Only after the Write-Ahead
                  Log (WAL) record is already durable does the engine write the modified page and call{' '}
                  <code>fdatasync(fd)</code>, issuing the hardware <code>FLUSH</code> barrier that moves data from the
                  SSD&apos;s volatile DRAM cache onto non-volatile NAND (while skipping unnecessary inode metadata writes
                  such as access-time updates).
                </li>
              </ol>
              <Callout kind="pitfall" title="fsync() on Newly Created Files Requires Directory fsync()">
                On Linux filesystems (ext4, XFS), calling <code>fdatasync(fd)</code> persists the file&apos;s
                data blocks, but if the file was <em>newly created</em> (e.g., a new table segment or WAL
                segment), you must also call <code>fsync()</code> on its parent directory — otherwise a power
                failure can make the brand-new file vanish from the directory entry!
              </Callout>
            </>
          ),
        },
        {
          id: 'checkpointer-and-dirty-flusher',
          title: 'Background Checkpointer & Dirty-Page Flusher',
          subtitle:
            'Why waiting until eviction to flush dirty pages ruins tail latency — and how background pacing keeps clean frames ready.',
          tag: 'Write Pacing',
          takeaway:
            'Background writers and paced checkpointers continuously convert dirty frames into clean victims so foreground queries never stall behind a synchronous disk write.',
          visual: <CheckpointerPacingSvg />,
          terms: ['checkpointer', 'background writer', 'dirty bit'],
          notes: (
            <>
              <p>
                Imagine an OLTP server where 95% of buffer frames have become <code>dirty = 1</code> during a
                busy write burst. Now a user clicks checkout, triggering a cache miss on Page 999. If the Clock
                hand lands on a dirty victim frame, the <em>foreground checkout query</em> must synchronously
                write the old dirty page to SSD <strong>before</strong> it can even issue the read for Page 999 —
                doubling latency and turning a read into a write stall!
              </p>
              <p>
                Production engines run two dedicated background daemons to prevent this:
              </p>
              <ul>
                <li>
                  <strong>Background Writer (PostgreSQL <code>bgwriter</code> / InnoDB page cleaners):</strong>{' '}
                  Scans slightly ahead of the Clock hand (or LRU tail) and asynchronously flushes a small batch
                  of dirty pages so evictable frames are almost always <em>clean</em> (<code>dirty = 0</code>) by
                  the time a foreground query needs one.
                </li>
                <li>
                  <strong>Checkpointer:</strong> Periodically ensures every dirty page older than a recovery
                  horizon is persisted to disk so crash recovery (Chapter 7) doesn&apos;t have to replay hours of
                  logs. Critically, modern PostgreSQL spreads each checkpoint&apos;s writes evenly across 90% of
                  the checkpoint interval (<code>checkpoint_completion_target = 0.9</code>) instead of dumping
                  gigabytes in a sudden I/O storm.
                </li>
              </ul>
              <Callout kind="invariant" title="Preview of Chapter 7 — The WAL-Before-Data Rule">
                Neither the background writer nor the checkpointer may flush a dirty data page until the
                Write-Ahead Log (WAL) record describing that page&apos;s modification is already durable on disk
                (<code>page_lsn &lt;= flushed_wal_lsn</code>). We build this full recovery protocol in Chapter 7!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-odirect-fsync-checkpointer',
          title: 'Retrieval Check: Double Buffering, O_DIRECT & Checkpointers',
          subtitle: 'Verify the exact durability contract of O_DIRECT and why unpaced checkpoints cause tail-latency storms.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="An engineer switches a storage engine from buffered I/O to O_DIRECT (allocating 75% of RAM to the Buffer Pool), removes fdatasync() calls assuming O_DIRECT is already crash-durable, and disables background checkpoint pacing so dirty pages flush in one burst every 5 minutes."
              prompt="Which two production bugs did the engineer just introduce?"
              options={[
                {
                  id: 'a',
                  label: 'Double buffering in the OS Page Cache and SIGBUS process crashes',
                  detail: 'O_DIRECT duplicates pages in the Linux Page Cache and maps files into virtual memory.',
                },
                {
                  id: 'b',
                  label: 'Silent data loss on power cut (SSD volatile DRAM cache unflushed) + severe periodic p99 write-storm freezes',
                  detail: 'O_DIRECT bypasses the OS Page Cache, NOT the SSD’s own volatile write cache — fdatasync() is still required; unpaced bursts saturate NVMe queues.',
                },
                {
                  id: 'c',
                  label: 'Sequential flooding and broken secondary index RIDs',
                  detail: 'Bypassing the OS Page Cache disables Clock-Sweep and invalidates slotted-page offsets.',
                },
                {
                  id: 'd',
                  label: 'Only 25% of RAM can be used once O_DIRECT is enabled',
                  detail: 'Linux caps O_DIRECT buffers to a quarter of physical memory.',
                },
              ]}
              correctId="b"
              explanation="O_DIRECT eliminates OS Page Cache double buffering (freeing ~75% of RAM for the DBMS), but it does NOT guarantee crash durability on its own: consumer and enterprise SSDs buffer writes in an internal volatile DRAM cache until fdatasync() / fsync() issues a hardware FLUSH command. Simultaneously, removing checkpoint pacing dumps gigabytes of dirty pages at once, saturating SSD write queues and stalling foreground queries every 5 minutes."
            />
          ),
          notes: (
            <>
              <p>
                Always keep the two layers mentally separate: <strong><code>O_DIRECT</code></strong> controls{' '}
                <em>caching</em> (skipping the Linux OS Page Cache so the DBMS owns 75% of RAM without duplicate
                copies), whereas <strong><code>fdatasync()</code> / <code>fsync()</code></strong> controls{' '}
                <em>durability</em> (issuing a hardware flush barrier to drain the SSD&apos;s own volatile DRAM write
                cache onto persistent NAND flash). Removing <code>fdatasync()</code> means a committed WAL or
                checkpoint write can still evaporate on power loss!
              </p>
              <p>
                Meanwhile, disabling checkpoint pacing creates periodic <strong>p99 write storms</strong>: instead of
                a steady background drip, gigabytes of dirty frames hit the SSD simultaneously every 5 minutes,
                saturating NVMe queues and forcing foreground reads to wait behind massive writeback traffic. (And
                note why the distractors fail: <strong>(a)</strong> describes buffered I/O and <code>mmap()</code>, not{' '}
                <code>O_DIRECT</code>; <strong>(c)</strong> mixes up OS caching with buffer replacement and slotted
                pages; and <strong>(d)</strong> reverses PostgreSQL&apos;s 25% buffered sizing with{' '}
                <code>O_DIRECT</code>&apos;s 75% sizing.)
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-pointer-swizzling-iouring-tuning',
      number: '3.2.3',
      title: 'Pointer Swizzling (LeanStore/Umbra), io_uring & Fleet Tuning',
      depth: 'sota',
      summary:
        'Eliminating buffer pool hash/latch overhead with LeanStore/Umbra pointer swizzling, saturating Gen5 NVMe with Linux io_uring, and avoiding Linux vm.dirty_ratio & THP production cliffs.',
      prerequisites: ['Sections 3.2.1–3.2.2 (Buffer Pool, O_DIRECT, checkpointers)'],
      terms: [
        'latch',
        'pointer swizzling',
        'LeanStore',
        'Umbra',
        'io_uring',
        'NVMe ZNS',
        'FDP',
        'work_mem',
        'iostat',
        'memory.stat',
        'CXL',
        'shared_buffers',
        'innodb_buffer_pool_size',
        'vm.dirty_ratio',
        'Transparent Huge Pages',
        'HugePages',
      ],
      slides: [
        {
          id: 'pointer-swizzling-leanstore-umbra',
          title: 'Buffer Pool Contention & Pointer Swizzling (LeanStore & Umbra)',
          subtitle:
            'On 64-core servers with fast NVMe, hashing page_id and incrementing pin_count burns more CPU than the query itself!',
          tag: 'Modern Research',
          fragments: 3,
          takeaway:
            'LeanStore & Umbra replace hot in-RAM page_ids with direct 64-bit memory pointers (Pointer Swizzling), eliminating hash-table lookups and pin-count contention on RAM hits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <PointerSwizzlingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The Latch Bottleneck
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A <strong>latch</strong> is a short-lived internal mutex protecting in-memory structs.
                      Traditional pools hammer Page Table latches and cause <strong>cache-line bounces</strong>{' '}
                      (cores invalidating each other&apos;s L1 cache on atomic <code>pin_count</code> writes).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Tagged 64-Bit Swizzling (Trees)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For tree-structured pages (Ch 4 B+Trees, where each child has one owning parent), loading a
                      child swaps its 63-bit <code>page_id</code> for a raw RAM pointer (<code>tag = 0</code>) —
                      1 CPU load!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      LeanStore &amp; Umbra
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>LeanStore</strong> (ICDE 2018) uses a random <em>cooling stage</em> so hot reads
                      touch zero eviction metadata; <strong>Umbra</strong> (CIDR 2020) adds variable-size pages
                      (<code>64 KiB</code> to <code>GiB</code>).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['latch', 'pointer swizzling', 'LeanStore', 'Umbra'],
          notes: (
            <>
              <p>
                First, define a crucial database term: a <strong>latch</strong> is a short-lived, lightweight
                in-memory mutex protecting internal DBMS data structures (like a hash bucket or page header) for
                nanoseconds — distinct from a SQL transaction <em>lock</em> (Chapter 6) held for milliseconds.
              </p>
              <p>
                In a classic 1980s buffer pool, descending a 4-level index tree (Chapter 4) requires 4 separate
                hash lookups in the Page Table, 4 hash-bucket latch acquisitions, and 8 atomic{' '}
                <code>pin_count</code> increments/decrements — costing ~30–50% of total CPU time even when 100%
                of the database fits in RAM!
              </p>
              <p>
                <strong>LeanStore</strong> (Leis, Haubenschild, Kemper &amp; Neumann, <em>IEEE ICDE 2018</em>)
                eliminated this overhead with <strong>Pointer Swizzling</strong> and a{' '}
                <strong>Cooling Stage</strong>:
              </p>
              <ul>
                <li>
                  <strong>Direct Swizzled Pointers:</strong> Every child reference in an in-RAM page is a 64-bit
                  tagged word. If bit 63 is <code>0</code>, the remaining 63 bits are a direct RAM pointer to the
                  child frame (zero Page Table lookup, zero pin count!). If bit 63 is <code>1</code>, it is an
                  on-disk <code>page_id</code> that triggers a buffer fetch on demand.
                </li>
                <li>
                  <strong>Zero-Overhead Hot Eviction Tracking:</strong> Instead of updating an LRU list or clock
                  bit on every read, LeanStore maintains ~10% of frames in a <em>cooling</em> state (parent
                  pointer unswizzled back to a <code>page_id</code>, frame placed in a FIFO queue). If a cooling
                  page is accessed before reaching the tail, it immediately re-swizzles back to hot; if not, it
                  is evicted cleanly!
                </li>
                <li>
                  <strong>Umbra (Neumann &amp; Freitag, CIDR 2020):</strong> Extended LeanStore&apos;s swizzling
                  to support <strong>variable-size pages</strong> (from 64 KiB up to gigabytes) so large strings
                  or contiguous hash tables don&apos;t suffer from 8 KiB fragmentation.
                </li>
              </ul>
              <Callout kind="research" title="In-Memory Speed Without the In-Memory Cliff">
                LeanStore demonstrated that a disk-backed buffer pool with pointer swizzling matches pure
                in-memory database performance when the working set fits in RAM, yet degrades smoothly to NVMe
                speed when data exceeds RAM — without crashing OOM!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'LeanStore: In-Memory Data Management Beyond Main Memory',
              authors: 'V. Leis, M. Haubenschild, A. Kemper, T. Neumann',
              venue: 'IEEE ICDE',
              year: 2018,
            },
            {
              label: 'Umbra: A Disk-Based System with In-Memory Performance',
              authors: 'T. Neumann, M. J. Freitag',
              venue: 'CIDR',
              year: 2020,
            },
          ],
        },
        {
          id: 'iouring-async-storage-engines',
          title: 'Async I/O with io_uring, PG 18 AIO & NVMe ZNS/FDP + CXL Frontier',
          subtitle:
            'Modern Gen5 NVMe SSDs deliver >2M IOPS — far too fast for blocking 1-thread-per-I/O syscalls.',
          tag: 'Modern Kernel & Hardware',
          takeaway:
            'io_uring batches O_DIRECT reads via shared SQ/CQ rings (now native in PostgreSQL 18), while NVMe ZNS/FDP and CXL tiered pools reshape modern storage engines.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              <IoUringAsyncSvg />
              <MetricChart
                title="Random 4–8 KiB O_DIRECT Read Scalability (Single Core, Fast NVMe)"
                defaultScale="log"
                items={[
                  {
                    label: 'Blocking pread() (1 thread)',
                    sublabel: 'Queue depth = 1 (~80 µs/read)',
                    value: 12,
                    displayValue: '~12k IOPS',
                    tone: 'danger',
                  },
                  {
                    label: 'POSIX Thread Pool (32 threads)',
                    sublabel: 'High context-switch & scheduler overhead',
                    value: 280,
                    displayValue: '~280k IOPS',
                    tone: 'warn',
                  },
                  {
                    label: 'Linux io_uring (Batched + Fixed Bufs)',
                    sublabel: 'Pre-pinned pool RAM, async SQ/CQ rings (QD 64–128)',
                    value: 1400,
                    displayValue: '>1.4M IOPS',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative single-core scaling trend from Haas & Leis (PVLDB 2023) on multi-NVMe arrays."
              />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderColor: 'var(--ok-border)' }}>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--ok)' }}>PostgreSQL 18 Native AIO (io_uring):</strong> Ships{' '}
                    <code>io_method = io_uring</code> (Linux&apos;s shared-memory async I/O ring interface) for batched
                    streaming scans &amp; bitmap heap reads (up to 2–3× faster cold scans) — watch container Seccomp rules!
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderColor: 'var(--purple-border)' }}>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--purple)' }}>NVMe ZNS/FDP &amp; CXL Pools:</strong>{' '}
                    <strong>ZNS</strong> (Zoned Namespaces: append-only flash zones) &amp; <strong>FDP</strong>{' '}
                    (Flexible Data Placement hints) cut SSD write amplification; <strong>CXL</strong> (Compute Express
                    Link) adds sub-µs pooled DRAM tiers!
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['io_uring', 'O_DIRECT', 'NVMe ZNS', 'FDP', 'CXL'],
          notes: (
            <>
              <p>
                An NVMe SSD is massively parallel internally (dozens of flash channels and hardware submission
                queues). A single blocking <code>pread()</code> only keeps <strong>Queue Depth = 1</strong>,
                leaving &gt;95% of the SSD idle!
              </p>
              <p>
                Historically, Linux offered <code>libaio</code>, which had quirky silent blocking paths (e.g., on
                metadata updates or buffered writes). Introduced in Linux 5.1, <strong><code>io_uring</code></strong>{' '}
                replaces per-I/O syscalls with two lock-free ring buffers mapped into shared memory between the
                DBMS and the kernel:
              </p>
              <ul>
                <li>
                  <strong>Submission Queue (SQ):</strong> A worker thread appends 32 or 64{' '}
                  <code>IORING_OP_READ</code> descriptors into the ring and wakes the kernel with a single{' '}
                  <code>io_uring_enter()</code> syscall (or zero syscalls in <code>SQPOLL</code> mode).
                </li>
                <li>
                  <strong>Completion Queue (CQ):</strong> As NVMe DMAs finish, the kernel drops completion
                  entries into the CQ ring; the worker harvests them purely in user space and resumes the
                  corresponding query <strong>coroutine</strong> (a lightweight user-space task paused/resumed
                  without an OS thread context switch).
                </li>
                <li>
                  <strong>Registered Fixed Buffers (<code>IORING_REGISTER_BUFFERS</code>):</strong> Pre-pins the
                  entire Buffer Pool memory region in kernel page tables once at startup, eliminating per-I/O
                  memory pinning overhead.
                </li>
                <li>
                  <strong>PostgreSQL 18 Native <code>io_uring</code> AIO (2025):</strong> PostgreSQL 18
                  introduced a dedicated asynchronous I/O subsystem supporting <code>io_method = worker</code>{' '}
                  and <code>io_method = io_uring</code>, enabling sequential scans, bitmap heap scans, and{' '}
                  <code>VACUUM</code> to keep deep NVMe queues saturated without stalling on synchronous OS
                  read-ahead heuristics.
                </li>
                <li>
                  <strong>Storage &amp; Memory Frontier — NVMe ZNS/FDP &amp; CXL Buffer Pools:</strong>{' '}
                  Traditional SSDs hide flash erase blocks behind a Flash Translation Layer (FTL), causing severe
                  garbage-collection write amplification and p99 spikes. <strong>NVMe ZNS (Zoned Namespaces)</strong>{' '}
                  exposes append-only flash zones directly to log-structured engines (e.g., RocksDB ZenFS), while{' '}
                  <strong>NVMe FDP (Flexible Data Placement)</strong> lets page-based engines tag writes by
                  lifetime (WAL vs. hot pages vs. cold checkpoints) without changing random-read semantics. On
                  the memory side, <strong>CXL (Compute Express Link)</strong> connects byte-addressable pooled
                  DRAM over PCIe (~200–400 ns latency), enabling 2-tier Buffer Pools (local DRAM → CXL memory →
                  NVMe) that absorb terabyte working sets at far lower $/GiB!
                </li>
              </ul>
              <Callout kind="production" title="Staff+ Cloud & Container Traps (Seccomp & Disaggregated Storage)">
                <strong>1. Container Seccomp vs. <code>io_uring</code>:</strong> Default Docker and Kubernetes
                Seccomp security profiles block <code>io_uring_setup</code> / <code>io_uring_enter</code>{' '}
                syscalls (due to historical kernel CVEs), causing PostgreSQL 18 with{' '}
                <code>io_method = io_uring</code> to fail immediately at startup unless your pod Seccomp profile
                explicitly permits them (or you fall back to <code>io_method = worker</code>).{' '}
                <strong>2. Disaggregated Cloud Page Stores (Amazon Aurora &amp; Neon):</strong> Cloud-native
                engines avoid flushing dirty 8 KiB pages over the network altogether — compute nodes ship only
                compact <strong>WAL redo records</strong> to distributed storage nodes that materialize pages on
                demand, eliminating checkpoint write storms and doublewrite amplification!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'What Modern NVMe Storage Can Do, And How To Exploit It',
              authors: 'G. Haas, V. Leis',
              venue: 'PVLDB 16(9)',
              year: 2023,
            },
            {
              label: 'PostgreSQL 18 Release Notes — Asynchronous I/O Subsystem (io_method = io_uring)',
              venue: 'PostgreSQL Global Development Group',
              year: 2025,
            },
            {
              label: 'Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases',
              authors: 'A. Verbitski et al.',
              venue: 'ACM SIGMOD',
              year: 2017,
            },
          ],
        },
        {
          id: 'production-buffer-linux-tuning',
          title: 'Production Tuning: Buffer Pools, Linux Dirty Ratios & HugePages',
          subtitle:
            'The four configuration knobs that separate smooth sub-millisecond production databases from mysterious 15-second latency freezes.',
          tag: 'Production Playbook',
          fragments: 4,
          takeaway:
            'Size shared_buffers (~25%) vs. innodb_buffer_pool_size (~75%) for your I/O mode, cap Linux vm.dirty_bytes, disable THP, and enable static 2 MiB HugePages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              <ProductionTuningBudgetSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>
                      1. PostgreSQL: shared_buffers ≈ 25% RAM
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      Leaves ~70% RAM for the OS Page Cache + query <code>work_mem</code>. Set{' '}
                      <code>effective_cache_size ≈ 75%</code> RAM (a query-planner estimate only — allocates 0 B).
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.8rem' }}>
                      2. InnoDB: innodb_buffer_pool_size ≈ 70–80% RAM
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      With <code>O_DIRECT</code>, InnoDB owns RAM directly with zero OS cache copy. Shard pool
                      mutexes via <code>innodb_buffer_pool_instances = 8–64</code> on multi-core hosts.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>
                      3. Linux vm.dirty_ratio &amp; cgroup memory.high
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      Set fixed caps: <code>vm.dirty_background_bytes = 64MB</code> &amp;{' '}
                      <code>vm.dirty_bytes = 512MB</code> (never <code>20%</code>!). Watch cgroup v2{' '}
                      <code>memory.high</code>: page-cache charges throttle threads in direct reclaim before OOM.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={4} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.8rem' }}>
                      4. Static 2 MiB HugePages &amp; NUMA Interleave
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      Disable <strong>THP</strong> (Transparent Huge Pages), enable static{' '}
                      <strong>2 MiB HugePages</strong> (512× wider TLB reach), and for{' '}
                      <strong>NUMA</strong> (Non-Uniform Memory Access multi-socket hosts) run{' '}
                      <code>numactl --interleave=all</code> / <code>innodb_numa_interleave=ON</code> so{' '}
                      <code>first-touch</code> doesn&apos;t fill Socket 0!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'shared_buffers',
            'innodb_buffer_pool_size',
            'vm.dirty_ratio',
            'Transparent Huge Pages',
            'HugePages',
            'NUMA first-touch',
            'memory.high',
          ],
          notes: (
            <>
              <p>
                Why do static <strong>2 MiB HugePages</strong> matter so much for a 128 GiB Buffer Pool?
              </p>
              <ul>
                <li>
                  With standard <code>4 KiB</code> OS virtual memory pages, a 128 GiB Buffer Pool requires{' '}
                  <code>33,554,432</code> page table entries (~256 MiB of kernel page tables per process — in
                  PostgreSQL&apos;s multi-process architecture, 500 backend processes can waste gigabytes on
                  duplicate page tables!) and constantly misses the CPU&apos;s ~1,536-entry L2 TLB (only{' '}
                  <code>6 MiB</code> reach).
                </li>
                <li>
                  With <strong>static 2 MiB HugePages</strong>, the exact same 128 GiB Buffer Pool needs only{' '}
                  <code>65,536</code> entries — cutting page-table memory by <strong>512×</strong> and expanding
                  CPU TLB reach from <code>6 MiB</code> to <code>3 GiB</code>, commonly boosting OLTP throughput
                  by 5–15% with zero code changes!
                </li>
              </ul>
              <Callout kind="pitfall" title="NUMA First-Touch Imbalance & Linux cgroups v2 memory.high Throttling">
                <p>
                  <strong>Multi-Socket NUMA First-Touch Trap:</strong> On 2-socket or 4-socket hosts, Linux&apos;s
                  default <code>first-touch</code> allocator binds each physical 4 KiB / 2 MiB page to the NUMA
                  node of whichever CPU thread writes to it first. When PostgreSQL&apos;s postmaster or InnoDB
                  startup thread allocates and zeroes a 256 GiB buffer pool on Socket 0, Socket 0&apos;s local DRAM
                  fills 100% while Socket 1 sits idle — causing cross-socket interconnect stalls and even premature
                  local-node page reclaim (<code>zone_reclaim</code>) or OOM! Fix: start the engine with{' '}
                  <code>numactl --interleave=all</code> and set <code>innodb_numa_interleave=ON</code> in MySQL.
                </p>
                <p style={{ marginTop: '0.4rem' }}>
                  <strong>Linux cgroups v2 <code>memory.high</code> &amp; Page Cache Accounting:</strong> Unlike
                  bare-metal intuition, Linux cgroups v2 charges the <strong>OS Page Cache</strong> directly against
                  the container&apos;s memory cgroup! Crossing the soft <code>memory.high</code> threshold does not
                  fire an OOMKill — instead, the kernel silently throttles database threads in synchronous direct
                  reclaim (sleeping allocations and stalling I/O), producing mysterious p99 spikes long before
                  <code>memory.max</code> is reached. Always leave generous page-cache headroom below{' '}
                  <code>memory.high</code> and override default <code>vm.dirty_ratio = 20</code> with explicit{' '}
                  <code>vm.dirty_*_bytes</code> limits.
                </p>
              </Callout>
            </>
          ),
        },
        {
          id: 'buffer-pool-sizing-and-3am-triage',
          title: 'Apply Tomorrow: RAM Budget Formula & Live 3 AM Linux Storage Triage',
          subtitle:
            'Exact host/pod memory-sizing equations for PostgreSQL & InnoDB plus the live Linux CLI commands to diagnose dirty-writeback stalls, cgroup cache pressure, and NVMe saturation.',
          tag: 'Live SRE Playbook',
          fragments: 1,
          takeaway:
            'Budget RAM explicitly (shared_buffers + N_conn·k_ops·work_mem + autovacuum + OS cache + HugePages) and verify storage stalls live with iostat -xz 1, /proc/meminfo, and cgroup memory.stat.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.55rem 0.72rem', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.8rem', marginBottom: '0.28rem' }}>
                    1. Apply-Tomorrow RAM &amp; Connection Sizing Budget (PostgreSQL vs. InnoDB)
                  </div>
                  <div style={{ fontSize: '0.78rem', marginBottom: '0.32rem' }}>
                    <MathFormula
                      display
                      tex="\text{RAM}_{\text{PG}} \ge \underbrace{0.25\,R}_{\text{shared\_buffers}} + \underbrace{N_{\text{conn}}\!\left(10\text{ MiB} + k_{\text{ops}}\cdot\text{work\_mem}\right)}_{\text{backends + sort/hash ops}} + \underbrace{W_{\text{av}}\cdot\text{maint\_work\_mem}}_{\text{autovacuum}} + \text{OS Page Cache}"
                    />
                  </div>
                  <div className="lab-grid-2" style={{ gap: '0.5rem', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ color: 'var(--accent)' }}>64 GiB PostgreSQL Example:</strong>{' '}
                      <code>shared_buffers=16 GiB</code> · <code>N_conn=200</code> (via PgBouncer) ·{' '}
                      <code>work_mem=32 MiB</code> (<code>k_ops≈2</code> active nodes/conn → ~14.8 GiB peak) ·{' '}
                      <code>3×1 GiB</code> autovacuum → leaves <strong>~30 GiB</strong> for OS Page Cache + kernel.
                      Reserve <code>vm.nr_hugepages</code> ≥ <code>shared_buffers / 2 MiB</code> (+5%).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ color: 'var(--ok)' }}>64 GiB InnoDB (O_DIRECT) Example:</strong>{' '}
                      <code>innodb_buffer_pool_size=48 GiB</code> (75%) + <code>innodb_log_buffer_size</code> +{' '}
                      <code>N_conn×(thread_stack + sort/join_buffer)</code> (~2–4 GiB) → leaves{' '}
                      <strong>~12 GiB (20%)</strong> for Linux kernel, binlog OS buffers, and OOM headroom.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.8rem', marginBottom: '0.28rem' }}>
                    2. Live 3 AM Storage &amp; Memory Triage Playbook (Linux Host / Container)
                  </div>
                  <div className="mono" style={{ fontSize: '0.71rem', background: 'var(--bg-code)', padding: '0.45rem 0.58rem', borderRadius: 5, lineHeight: 1.52 }}>
                    <div><strong style={{ color: 'var(--accent)' }}># 1. NVMe queue saturation &amp; fsync/writeback latency (watch aqu-sz, w_await, %util)</strong></div>
                    <div>iostat -xz 1</div>
                    <div style={{ marginTop: '0.22rem' }}><strong style={{ color: 'var(--warn)' }}># 2. Dirty writeback pileup, HugePages usage &amp; page-table bloat (multi-process PG)</strong></div>
                    <div>vmstat 1 &amp;&amp; grep -E &quot;Dirty|Writeback|HugePages|PageTables&quot; /proc/meminfo</div>
                    <div style={{ marginTop: '0.22rem' }}><strong style={{ color: 'var(--purple)' }}># 3. K8s cgroups v2 page-cache accounting &amp; Linux PSI (Pressure Stall Information)</strong></div>
                    <div>cat /sys/fs/cgroup/memory.stat | grep -E &quot;anon|file|pgscan|oom&quot; &amp;&amp; cat /proc/pressure/memory</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['work_mem', 'HugePages', 'iostat', 'memory.stat', 'PSI'],
          notes: (
            <>
              <p>
                Why multiply <code>work_mem</code> by <code>k_ops</code> (commonly 2–4)? In PostgreSQL,{' '}
                <code>work_mem</code> is allocated <em>per sort or hash operator node</em> inside a query plan, not per
                connection! A single complex analytical query with 3 hash joins and 2 sorts running on 4 parallel
                workers can allocate <code>5 × 5 × work_mem</code> simultaneously — which is why uncapped{' '}
                <code>max_connections</code> without PgBouncer is the #1 cause of PostgreSQL OOMKills!
              </p>
              <Callout kind="production" title="Reading Your 3 AM Diagnostics">
                <ul>
                  <li>
                    In <code>iostat -xz 1</code>, rising <code>aqu-sz</code> (&gt; device queue depth) alongside high{' '}
                    <code>w_await</code> confirms disk writeback saturation during checkpoints or{' '}
                    <code>vm.dirty_bytes</code> flushes.
                  </li>
                  <li>
                    In <code>/proc/meminfo</code>, <code>Dirty</code> &gt; 1–2 GiB signals unpaced OS writeback;{' '}
                    <code>PageTables</code> growing to multiple GiB signals missing <code>huge_pages = on</code> under
                    high connection counts.
                  </li>
                  <li>
                    In <code>/sys/fs/cgroup/memory.stat</code>, <code>anon + file</code> approaching{' '}
                    <code>memory.max</code> alongside rising <code>pgscan_kswapd</code> / PSI{' '}
                    <code>some avg10 &gt; 5.0</code> proves cgroup page-cache thrashing even before an OOMKill fires.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'check-sota-storage-bypass',
          title: 'Retrieval Check: Production Storage & Buffer Triage',
          subtitle: 'Diagnose a multi-core scaling collapse and periodic latency freeze on a 256 GiB database host.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A custom C++ storage engine on a 64-core, 256 GiB RAM Linux server uses mmap() over a 1 TiB NVMe database file with default kernel settings (vm.dirty_ratio = 20, THP = always). Once the dataset grows past 256 GiB, throughput drops 12× on 64 threads and queries suffer periodic 6-second freezes."
              prompt="Which combination of root causes and architectural fixes addresses BOTH the 12× throughput cliff and the 6-second freezes?"
              options={[
                {
                  id: 'a',
                  label: 'Add more worker threads to mmap() and raise vm.dirty_ratio to 40%',
                  detail: 'Higher dirty ratios delay disk writes longer so queries stay fast.',
                },
                {
                  id: 'b',
                  label: 'Replace mmap() with an explicit O_DIRECT (+ io_uring) buffer pool, disable THP / use static HugePages, and pace dirty flushes',
                  detail: 'Eliminates kernel mmap_lock/TLB shootdowns, synchronous page-fault stalls, khugepaged freezes, and OS writeback storms.',
                },
                {
                  id: 'c',
                  label: 'Switch from 8 KiB slotted pages to 512 B unslotted pages while keeping mmap()',
                  detail: 'Smaller pages reduce the amount of data read on every mmap page fault.',
                },
                {
                  id: 'd',
                  label: 'Call fsync() after every single tuple UPDATE while keeping mmap()',
                  detail: 'Frequent fsync prevents dirty pages from accumulating in the OS page cache.',
                },
              ]}
              correctId="b"
              explanation="Once the working set exceeds RAM under mmap(), 64 cores collide on Linux page-table locks and cross-core TLB shootdowns (causing the 12× cliff documented by Crotty et al., CIDR 2022), while THP compaction and 51 GiB dirty writeback bursts (vm.dirty_ratio = 20%) cause 6-second freezes. Moving to an explicit O_DIRECT buffer pool (ideally with async io_uring and paced background flushing) plus static 2 MiB HugePages eliminates every one of these failure modes."
            />
          ),
          notes: (
            <>
              <p>
                Connect every symptom in the scenario to its exact root cause: (1) While the dataset fit inside the
                256 GiB server RAM, <code>mmap()</code> ran hot without kernel evictions. The moment it crossed 256
                GiB toward 1 TiB, 64 worker cores began continually faulting in pages and evicting old ones —
                colliding on Linux&apos;s kernel page-table lock (<code>mmap_lock</code>) and triggering cross-core{' '}
                <strong>TLB shootdowns</strong>, producing the 12× scaling cliff measured by Crotty et al. (CIDR 2022).
                (2) Default <code>vm.dirty_ratio = 20</code> on 256 GiB allows up to <code>~51.2 GiB</code> of dirty
                pages to accumulate before slamming all writer threads into synchronous writeback freezes, compounded
                by Transparent Huge Pages (<code>THP = always</code>) stalling allocations during background{' '}
                <code>khugepaged</code> compaction.
              </p>
              <p>
                Notice why the distractors make things worse: <strong>(a)</strong> adding threads and raising{' '}
                <code>vm.dirty_ratio</code> to 40% (~102 GiB) worsens lock contention and doubles freeze duration;{' '}
                <strong>(c)</strong> Linux manages virtual memory in fixed 4 KiB OS pages regardless of your DBMS
                page size, and unslotted 512 B pages break variable-length rows and SSD alignment; and{' '}
                <strong>(d)</strong> calling <code>fsync()</code> on every single tuple update destroys throughput
                without fixing <code>mmap_lock</code> or TLB shootdowns.
              </p>
              <p>
                With pages, slotted layouts, and buffer pool management mastered, we now know how a DBMS stores bytes
                on disk and caches them safely in RAM. Next, in <strong>Chapter 4</strong>, we solve the next
                bottleneck: how to locate one row among 100 million rows in 3–4 page reads using{' '}
                <strong>B+Trees, Hash Indexes, and Latch Crabbing</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
