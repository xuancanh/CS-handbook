import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';
import { SlottedPageBufferLab } from './labs/SlottedPageBufferLab';

function FixedSizePagesAndHeapSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Disk block hardware requires 4 to 16 KiB fixed-size page transfers, organized into an unordered Heap File tracked by a Free Space Map"
    >
      <defs>
        <marker id="pgArrowAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pgArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Hardware Block vs Page Size */}
      <rect x="14" y="12" width="356" height="242" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="192" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Pages (4–16 KiB), Not Single Bytes?
      </text>

      <rect x="28" y="48" width="328" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="42" y="66" fontSize="10" fontWeight="700" fill="var(--accent)">
        RAM: Byte-Addressable (~80 ns)
      </text>
      <text x="42" y="82" fontSize="9.3" fill="var(--text-secondary)">
        CPU reads a single 8-byte integer directly at any address.
      </text>

      <rect x="28" y="102" width="328" height="50" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="42" y="120" fontSize="10" fontWeight="700" fill="var(--warn)">
        SSD / HDD: Block-Addressable (~50 µs – 10 ms)
      </text>
      <text x="42" y="135" fontSize="9.3" fill="var(--text-secondary)">
        Hardware transfers whole 4 KiB sectors/flash pages at once.
      </text>
      <text x="42" y="147" fontSize="9" fill="var(--text-muted)">
        Reading 1 byte still pays the full 4 KiB transfer cost!
      </text>

      {/* Engine Page Sizes Table */}
      <rect x="28" y="162" width="328" height="80" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="42" y="180" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Production Database Page Sizes
      </text>
      <text x="42" y="198" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        SQLite:     4 KiB   (matches OS / SSD page)
      </text>
      <text x="42" y="214" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        PostgreSQL: 8 KiB   (default BLCKSZ)
      </text>
      <text x="42" y="230" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        InnoDB:    16 KiB   (MySQL table pages)
      </text>

      {/* Right: Heap File + Free Space Map */}
      <rect x="388" y="12" width="418" height="242" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="597" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Heap File (Unordered Pages) + Free Space Map (FSM)
      </text>

      {/* FSM Mini Max-Tree Box */}
      <rect x="406" y="42" width="382" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="418" y="57" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Free Space Map (FSM) — Max-Tree (1 byte / page)
      </text>
      <text x="778" y="57" textAnchor="end" fontSize="8.3" fill="var(--text-muted)">
        INSERT 600 B →
      </text>

      {/* Root node */}
      <rect x="551" y="62" width="92" height="17" rx="3" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="597" y="74" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        max: 8,168 B
      </text>
      {/* Tree branches */}
      <line x1="576" y1="79" x2="500" y2="90" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="618" y1="79" x2="686" y2="90" stroke="var(--ok)" strokeWidth="1.8" />

      {/* Left internal node (P0, P1) */}
      <rect x="449" y="90" width="102" height="17" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="500" y="102" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P0–1 max: 120 B
      </text>
      {/* Right internal node (P2, P3) */}
      <rect x="629" y="90" width="114" height="17" rx="3" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="686" y="102" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        P2–3 max: 8,168 B
      </text>

      {/* Arrow from FSM to Page 2 */}
      <path d="M 664 107 L 644 135" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#pgArrowOk)" />
      <text x="668" y="127" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        O(log P) for P pages
      </text>

      {/* Heap File Pages */}
      <text x="406" y="129" fontSize="9.3" fontWeight="700" fill="var(--text-muted)">
        users.heap (disk file):
      </text>

      {[
        { id: 'Page 0', free: '120 B free', fillPct: 0.92, tone: 'var(--accent)', bg: 'var(--accent-soft)' },
        { id: 'Page 1', free: '40 B free', fillPct: 0.96, tone: 'var(--accent)', bg: 'var(--accent-soft)' },
        { id: 'Page 2', free: '3,480 B free', fillPct: 0.56, tone: 'var(--ok)', bg: 'var(--ok-soft)' },
        { id: 'Page 3', free: '8,168 B free', fillPct: 0.08, tone: 'var(--border-strong)', bg: 'var(--bg-elevated)' },
      ].map((p, idx) => {
        const x = 406 + idx * 97;
        return (
          <g key={p.id}>
            <rect x={x} y="138" width="88" height="96" rx="6" fill="var(--bg-elevated)" stroke={p.tone} strokeWidth={idx === 2 ? 2 : 1.2} />
            <text x={x + 44} y="155" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {p.id}
            </text>
            <rect x={x + 8} y="162" width="72" height="44" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x={x + 8} y="162" width={Math.round(72 * p.fillPct)} height="44" rx="3" fill={p.bg} />
            <text x={x + 44} y="222" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill={idx === 2 ? 'var(--ok)' : 'var(--text-muted)'}>
              {p.free}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function SlottedPageAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="8 KiB Slotted Page diagram showing Page Header and Slot Directory growing downward from offset 0, Free Space in the middle, and Variable-Length Tuples growing upward from offset 8192"
    >
      <defs>
        <marker id="spDown" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="spUp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="spPtr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: External RID Callout */}
      <rect x="14" y="22" width="212" height="92" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="120" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        External Record ID (RID)
      </text>
      <text x="120" y="65" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        RID = (page_id: 7, slot: 2)
      </text>
      <text x="120" y="84" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Points ONLY to the slot index,
      </text>
      <text x="120" y="99" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        never to the raw byte offset!
      </text>
      <path
        d="M 226 75 L 705 75 L 705 97"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2"
        markerEnd="url(#spPtr)"
      />

      {/* Left Bottom: 3 Key Properties */}
      <rect x="14" y="130" width="212" height="134" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="151" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Why Two Opposing Ends?
      </text>
      <text x="28" y="171" fontSize="9.2" fill="var(--text-secondary)">
        1. Fixed 4 B slots grow forward
      </text>
      <text x="38" y="185" fontSize="9" fill="var(--text-muted)">
        from byte 24 (offset = lower).
      </text>
      <text x="28" y="205" fontSize="9.2" fill="var(--text-secondary)">
        2. Variable-length tuples grow
      </text>
      <text x="38" y="219" fontSize="9" fill="var(--text-muted)">
        backward from 8192 (upper).
      </text>
      <text x="28" y="239" fontSize="9.2" fill="var(--text-secondary)">
        3. Page is full when lower and
      </text>
      <text x="38" y="253" fontSize="9" fill="var(--text-muted)">
        upper meet in the middle!
      </text>

      {/* Main 8 KiB Slotted Page Box */}
      <text x="546" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Inside One 8 KiB (8,192 B) Slotted Page — Page #7
      </text>

      {/* Address labels on left edge of page */}
      <text x="278" y="42" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 B
      </text>
      <text x="278" y="128" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        lower
      </text>
      <text x="278" y="178" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        upper
      </text>
      <text x="278" y="264" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        8,192 B
      </text>

      {/* Page outer shell */}
      <rect x="288" y="30" width="514" height="236" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />

      {/* 1. Page Header */}
      <rect x="298" y="38" width="494" height="34" rx="5" fill="var(--bg-muted)" stroke="var(--border-strong)" />
      <text x="545" y="53" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Page Header (24 B)
      </text>
      <text x="545" y="66" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        checksum | page_lsn | lower=36 | upper=7100 | flags
      </text>

      {/* 2. Slot Directory (Line Pointers) */}
      <rect x="298" y="78" width="494" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="312" y="94" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        Slot Directory (grows ↓)
      </text>
      {[
        { id: 'Slot 0', ptr: 'off=7900, len=292', x: 307 },
        { id: 'Slot 1', ptr: 'off=7500, len=400', x: 468 },
        { id: 'Slot 2', ptr: 'off=7100, len=400', x: 629 },
      ].map((s, idx) => (
        <g key={s.id}>
          <rect
            x={s.x}
            y="99"
            width="154"
            height="18"
            rx="3"
            fill="var(--bg-elevated)"
            stroke={idx === 2 ? 'var(--purple)' : 'var(--accent-border)'}
            strokeWidth={idx === 2 ? 1.6 : 1}
          />
          <text x={s.x + 77} y="111" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
            {s.id}: {s.ptr}
          </text>
        </g>
      ))}

      {/* Growth Arrows into Free Space */}
      <line x1="430" y1="124" x2="430" y2="142" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#spDown)" />
      <line x1="660" y1="176" x2="660" y2="158" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#spUp)" />

      {/* 3. Contiguous Free Space */}
      <rect x="304" y="130" width="482" height="40" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="5 3" />
      <text x="545" y="149" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
        Contiguous Free Space (7,064 B)
      </text>
      <text x="545" y="162" textAnchor="middle" fontSize="8.8" fill="var(--text-faint)">
        Unallocated middle region — shrinks from both ends on INSERT
      </text>

      {/* 4. Variable-Length Tuples */}
      <rect x="298" y="178" width="494" height="80" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="312" y="194" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Tuple Data Region (grows ↑ from byte 8,192)
      </text>
      <rect x="310" y="201" width="150" height="48" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="385" y="220" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Tuple 2 (&quot;Charlie&quot;)
      </text>
      <text x="385" y="236" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        7100 .. 7499 (400 B)
      </text>

      <rect x="470" y="201" width="150" height="48" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="545" y="220" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Tuple 1 (&quot;Bob&quot;)
      </text>
      <text x="545" y="236" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        7500 .. 7899 (400 B)
      </text>

      <rect x="630" y="201" width="150" height="48" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="705" y="220" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Tuple 0 (&quot;Alice&quot;)
      </text>
      <text x="705" y="236" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        7900 .. 8191 (292 B)
      </text>
    </svg>
  );
}

function CompactionStep1Svg() {
  return (
    <svg
      viewBox="0 0 820 68"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Step 1 Initial state with Alice, Bob, and Charlie live on Page 7"
    >
      <rect x="6" y="3" width="808" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="20" y="21" fontSize="10" fontWeight="700" fill="var(--accent)">
        Step 1 · Initial State (3 Live Rows on Page 7)
      </text>
      <rect x="20" y="29" width="168" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="104" y="47" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        S0:7900 | S1:7500 | S2:7100
      </text>
      <rect x="194" y="29" width="210" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="4 2" />
      <text x="299" y="47" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Free Space (7,064 B)
      </text>
      <rect x="410" y="29" width="126" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="473" y="47" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Charlie @7100
      </text>
      <rect x="540" y="29" width="126" height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="603" y="47" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        Bob @7500
      </text>
      <rect x="670" y="29" width="128" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="734" y="47" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Alice @7900
      </text>
    </svg>
  );
}

function CompactionStep2Svg() {
  return (
    <svg
      viewBox="0 0 820 68"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Step 2 Delete Bob leaving Slot 1 as a DEAD tombstone and a 400 B fragmented hole"
    >
      <rect x="6" y="3" width="808" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="20" y="21" fontSize="10" fontWeight="700" fill="var(--danger)">
        Step 2 · DELETE Bob → Slot 1 becomes DEAD Tombstone, leaving a 400 B Fragmented Hole
      </text>
      <rect x="20" y="29" width="168" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="104" y="47" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        S0:7900 | S1:DEAD | S2:7100
      </text>
      <rect x="194" y="29" width="210" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="4 2" />
      <text x="299" y="47" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Contiguous Free (7,064 B)
      </text>
      <rect x="410" y="29" width="126" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="473" y="47" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Charlie @7100
      </text>
      <rect x="540" y="29" width="126" height="28" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="603" y="47" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        DEAD HOLE (400 B)
      </text>
      <rect x="670" y="29" width="128" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="734" y="47" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Alice @7900
      </text>
    </svg>
  );
}

function CompactionStep3Svg() {
  return (
    <svg
      viewBox="0 0 820 74"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Step 3 Compact Page sliding Charlie right to offset 7500 while updating only Slot 2 offset and keeping RID (7, 2) unchanged"
    >
      <defs>
        <marker id="cmpArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>
      <rect x="6" y="3" width="808" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="20" y="21" fontSize="10" fontWeight="700" fill="var(--ok)">
        Step 3 · Compact Page → Charlie slides right to @7500; ONLY S2.offset updates! RID stays (7, 2)
      </text>
      <rect x="20" y="31" width="168" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="104" y="49" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        S0:7900 | S1:DEAD | S2:7500
      </text>
      <rect x="194" y="31" width="218" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeDasharray="4 2" />
      <text x="303" y="49" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Reclaimed Free: 7,464 B (+400 B!)
      </text>
      {/* Clean inline slide indicator from old @7100 slot to new @7500 slot */}
      <rect x="418" y="31" width="114" height="28" rx="4" fill="none" stroke="var(--ok)" strokeDasharray="3 2" opacity="0.7" />
      <line x1="432" y1="45" x2="534" y2="45" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cmpArrow)" />
      <text x="475" y="41" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        slides right
      </text>
      <rect x="540" y="31" width="126" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="603" y="49" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Charlie @7500
      </text>
      <rect x="670" y="31" width="128" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="734" y="49" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Alice @7900
      </text>
    </svg>
  );
}

function UpdateAndTornPageSvg() {
  return (
    <svg
      viewBox="0 0 820 270"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Left: Variable-length UPDATE relocation, forwarding pointers, and PostgreSQL HOT update chains. Right: Torn-Page partial write hazard across 4 KiB SSD sectors and Doublewrite / full_page_writes fixes."
    >
      {/* Left Panel: Variable-Length UPDATE Mechanics */}
      <rect x="14" y="10" width="388" height="250" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="208" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Variable-Length UPDATE: When a Row Grows
      </text>
      <text x="208" y="46" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        UPDATE bio = &apos;...500 chars...&apos; no longer fits in the old 120 B gap
      </text>

      {/* Case 1 */}
      <rect x="28" y="56" width="360" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="40" y="74" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        1. In-Page Relocation (Free Space Available)
      </text>
      <text x="40" y="90" fontSize="8.4" fill="var(--text-secondary)">
        Write larger row at upper; update Slot i.offset in place → RID unchanged!
      </text>
      <text x="40" y="103" fontSize="8.2" fill="var(--text-muted)">
        Old 120 B spot becomes a hole (reclaimed later by compaction).
      </text>

      {/* Case 2 */}
      <rect x="28" y="118" width="360" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="40" y="136" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        2. Page Full → Forwarding Pointer (SQL Server / Oracle)
      </text>
      <text x="40" y="152" fontSize="8.4" fill="var(--text-secondary)">
        Move row to Page 12; leave a tiny stub on Page 7: → (page 12, slot 4).
      </text>
      <text x="40" y="165" fontSize="8.2" fill="var(--text-muted)">
        Keeps original RID valid (0 index writes), at the cost of 1 extra page hop.
      </text>

      {/* Case 3 */}
      <rect x="28" y="180" width="360" height="68" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="40" y="198" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        3. PostgreSQL MVCC + HOT (Heap-Only Tuple) Update
      </text>
      <text x="40" y="214" fontSize="8.4" fill="var(--text-secondary)">
        MVCC (multi-version concurrency) appends a NEW row version. If it
      </text>
      <text x="40" y="228" fontSize="8.4" fill="var(--text-secondary)">
        fits on the same page &amp; no indexed column changed, old slot chains
      </text>
      <text x="40" y="241" fontSize="8.4" fill="var(--text-secondary)">
        to the new slot on-page (0 index updates!).
      </text>

      {/* Right Panel: Torn-Page Physics */}
      <rect x="418" y="10" width="388" height="250" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="612" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Torn-Page Hazard (8–16 KiB Page on 4 KiB Sectors)
      </text>
      <text x="612" y="46" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Disk hardware guarantees atomicity per 4 KiB sector — NOT per 16 KiB page!
      </text>

      {/* 4 Sectors visual */}
      <rect x="432" y="56" width="360" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="612" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Power Cut Mid-Write → Half-New / Half-Old Corrupt Page!
      </text>
      {[
        { label: '4 KiB #1', tag: 'NEW ✓', ok: true, x: 444 },
        { label: '4 KiB #2', tag: 'NEW ✓', ok: true, x: 530 },
        { label: '4 KiB #3', tag: 'OLD ✗', ok: false, x: 616 },
        { label: '4 KiB #4', tag: 'OLD ✗', ok: false, x: 702 },
      ].map((s) => (
        <g key={s.label}>
          <rect
            x={s.x}
            y="80"
            width="80"
            height="34"
            rx="4"
            fill={s.ok ? 'var(--ok-soft)' : 'var(--danger-soft)'}
            stroke={s.ok ? 'var(--ok)' : 'var(--danger)'}
            strokeDasharray={s.ok ? undefined : '3 2'}
          />
          <text x={s.x + 40} y="94" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
            {s.label}
          </text>
          <text x={s.x + 40} y="108" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={s.ok ? 'var(--ok)' : 'var(--danger)'}>
            {s.tag}
          </text>
        </g>
      ))}

      {/* Fixes */}
      <rect x="432" y="132" width="360" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="444" y="149" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        Fix A · InnoDB Doublewrite Buffer + File (FIL) Header/Trailer
      </text>
      <text x="444" y="165" fontSize="8.4" fill="var(--text-secondary)">
        Stages clean page copies sequentially in Doublewrite area first;
      </text>
      <text x="444" y="179" fontSize="8.4" fill="var(--text-secondary)">
        trailer LSN mismatch catches torn pages and restores the clean copy.
      </text>

      <rect x="432" y="196" width="360" height="56" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="444" y="213" fontSize="9.1" fontWeight="700" fill="var(--accent)">
        Fix B · PostgreSQL full_page_writes (WAL Page Image)
      </text>
      <text x="444" y="229" fontSize="8.4" fill="var(--text-secondary)">
        First edit after each checkpoint logs the entire 8 KiB page image
      </text>
      <text x="444" y="243" fontSize="8.4" fill="var(--text-secondary)">
        into the Write-Ahead Log (WAL) before small delta records.
      </text>
    </svg>
  );
}

function TupleInternalsAndToastSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Physical tuple byte layout showing header, NULL bitmap, fixed-length attributes with alignment padding, variable-length payload, and TOAST overflow pointer"
    >
      <defs>
        <marker id="toastArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Top: Physical Tuple Byte Stream */}
      <text x="410" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Physical Tuple Layout Inside a Page (PostgreSQL-style Row)
      </text>

      <rect x="18" y="34" width="142" height="62" rx="6" fill="var(--bg-muted)" stroke="var(--border-strong)" />
      <text x="89" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Tuple Header
      </text>
      <text x="89" y="72" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        23 B (tx metadata,
      </text>
      <text x="89" y="85" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        col count, flags)
      </text>

      <rect x="166" y="34" width="124" height="62" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="228" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        NULL Bitmap
      </text>
      <text x="228" y="72" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 bit / column
      </text>
      <text x="228" y="86" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [1, 0, 1, 1, ...]
      </text>

      <rect x="296" y="34" width="188" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="390" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Fixed-Size Columns
      </text>
      <text x="390" y="72" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        INT64 (8 B) | INT32 (4 B) | BOOL
      </text>
      <text x="390" y="86" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Aligned to natural CPU boundaries
      </text>

      <rect x="490" y="34" width="166" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="573" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Var-Len (VARCHAR)
      </text>
      <text x="573" y="72" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [len=5]&quot;Alice&quot;
      </text>
      <text x="573" y="86" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Length prefix + raw UTF-8 bytes
      </text>

      <rect x="662" y="34" width="140" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="732" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        TOAST Pointer
      </text>
      <text x="732" y="72" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        18 B out-of-line ref
      </text>
      <text x="732" y="86" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        for huge JSON / TEXT
      </text>

      {/* Bottom Left: Alignment Padding Tax */}
      <rect x="18" y="114" width="448" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="34" y="135" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Alignment Padding Trap (Why Column Order Matters!)
      </text>

      {/* Bad order */}
      <text x="34" y="156" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Bad Order: (BOOL, INT64, BOOL) → 24 B (14 B wasted padding!)
      </text>
      <rect x="34" y="163" width="22" height="24" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="45" y="179" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">B</text>
      <rect x="58" y="163" width="110" height="24" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="113" y="179" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">7 B pad</text>
      <rect x="170" y="163" width="128" height="24" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="234" y="179" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">INT64 (8 B)</text>
      <rect x="300" y="163" width="22" height="24" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="311" y="179" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">B</text>
      <rect x="324" y="163" width="110" height="24" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="379" y="179" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">7 B tail pad</text>

      {/* Good order */}
      <text x="34" y="209" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Packed Order: (INT64, BOOL, BOOL) → 16 B (saves 8 B/row = 800 MB / 100M rows!)
      </text>
      <rect x="34" y="216" width="128" height="24" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="98" y="232" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">INT64 (8 B)</text>
      <rect x="164" y="216" width="22" height="24" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="175" y="232" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">B</text>
      <rect x="188" y="216" width="22" height="24" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="199" y="232" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">B</text>
      <rect x="212" y="216" width="122" height="24" rx="3" fill="var(--bg-muted)" stroke="var(--border-strong)" />
      <text x="273" y="232" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">6 B MAXALIGN tail pad</text>

      {/* Bottom Right: Overflow / TOAST Pages */}
      <rect x="484" y="114" width="318" height="138" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="500" y="135" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        TOAST (The Oversized-Attribute Storage Technique)
      </text>
      <text x="500" y="154" fontSize="9.1" fill="var(--text-secondary)">
        PostgreSQL never splits a normal tuple across two 8 KiB
      </text>
      <text x="500" y="168" fontSize="9.1" fill="var(--text-secondary)">
        heap pages. Large JSON/TEXT columns (&gt; ~2 KiB) are:
      </text>
      <text x="500" y="188" fontSize="9.1" fontWeight="600" fill="var(--text)">
        1. Compressed in-place (fast lossless pglz / LZ4 codecs).
      </text>
      <text x="500" y="205" fontSize="9.1" fontWeight="600" fill="var(--text)">
        2. Split into ~2 KiB chunks in a side TOAST table.
      </text>
      <text x="500" y="222" fontSize="9.1" fontWeight="600" fill="var(--text)">
        3. Replaced by an 18-byte pointer in the main row!
      </text>
      <text x="500" y="240" fontSize="8.8" fill="var(--purple)">
        Bonus: SELECT id, name skips reading TOAST blobs completely.
      </text>
      <path d="M 732 96 L 732 112" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#toastArr)" />
    </svg>
  );
}

function NsmVsDsmSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of N-ary Storage Model (Row Store) packing whole rows per page versus Decomposition Storage Model (Column Store) packing single columns per page"
    >
      {/* Left: NSM (Row Store) */}
      <rect x="14" y="12" width="386" height="242" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="207" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Row Store — NSM (N-ary Storage Model)
      </text>
      <text x="207" y="50" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        PostgreSQL, MySQL InnoDB, SQLite · Optimized for OLTP
      </text>

      {[
        { label: 'Page 0', rows: ['(101, cust=7, $42, PAID)', '(102, cust=9, $18, OPEN)'] },
        { label: 'Page 1', rows: ['(103, cust=3, $95, PAID)', '(104, cust=7, $61, PAID)'] },
      ].map((pg, idx) => (
        <g key={pg.label}>
          <rect x="30" y={64 + idx * 66} width="354" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
          <text x="42" y={82 + idx * 66} fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            {pg.label}
          </text>
          <text x="108" y={82 + idx * 66} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
            {pg.rows[0]}
          </text>
          <text x="108" y={104 + idx * 66} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {pg.rows[1]}
          </text>
        </g>
      ))}

      <rect x="30" y="198" width="354" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="42" y="216" fontSize="8.7" fontWeight="700" fill="var(--accent)">
        ✓ Fast Point Read / Insert: 1 page holds ALL columns of row 101.
      </text>
      <text x="42" y="232" fontSize="8.6" fill="var(--danger)">
        ✗ Slow Analytics: SUM(amount) still drags cust_id &amp; status off disk!
      </text>

      {/* Right: DSM (Column Store) */}
      <rect x="420" y="12" width="386" height="242" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Column Store — DSM (Decomposition Storage Model)
      </text>
      <text x="613" y="50" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        ClickHouse, DuckDB, Snowflake · Optimized for OLAP
      </text>

      {[
        { name: 'id.col', vals: '101, 102, 103, 104', highlight: false },
        { name: 'cust.col', vals: '7, 9, 3, 7', highlight: false },
        { name: 'amount.col', vals: '$42, $18, $95, $61', highlight: true },
        { name: 'status.col', vals: 'PAID, OPEN, PAID, PAID', highlight: false },
      ].map((col, idx) => (
        <g key={col.name}>
          <rect
            x="436"
            y={64 + idx * 32}
            width="354"
            height="26"
            rx="5"
            fill={col.highlight ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
            stroke={col.highlight ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={col.highlight ? 1.6 : 1}
          />
          <text x="448" y={81 + idx * 32} fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill={col.highlight ? 'var(--ok)' : 'var(--text-muted)'}>
            {col.name}
          </text>
          <text x="546" y={81 + idx * 32} fontSize="9.3" fontFamily="var(--font-mono)" fill={col.highlight ? 'var(--text)' : 'var(--text-secondary)'}>
            [{col.vals}]
          </text>
        </g>
      ))}

      <rect x="436" y="198" width="354" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="448" y="216" fontSize="8.7" fontWeight="700" fill="var(--ok)">
        ✓ Fast Analytics: SUM(amount) reads ONLY amount.col (+ compression).
      </text>
      <text x="448" y="232" fontSize="8.6" fill="var(--danger)">
        ✗ Costly Single-Row Writes: INSERT 1 row updates K separate files!
      </text>
    </svg>
  );
}

function PaxParquetHybridSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="PAX and Apache Parquet hybrid layout partitioning rows into horizontal Row Groups and storing columns contiguously inside each group"
    >
      <rect x="14" y="10" width="792" height="184" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        PAX (Partition Attributes Across, VLDB 2001) &amp; Apache Parquet Layout
      </text>
      <text x="410" y="48" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Horizontal Row Groups (e.g., 64–128 MB) partitioned internally into Column Chunks (Minipages)
      </text>

      {/* Row Group 0 */}
      <rect x="30" y="62" width="368" height="116" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="214" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Row Group 0 (Rows 1 .. 1,000,000)
      </text>

      {[
        { label: 'id', sub: 'Delta (diffs)', x: 42, active: false },
        { label: 'cust_id', sub: 'Dict (str→int)', x: 130, active: false },
        { label: 'amount', sub: 'READ ✓', x: 218, active: true },
        { label: 'status', sub: 'RLE (runs)', x: 306, active: false },
      ].map((c) => (
        <g key={c.label}>
          <rect
            x={c.x}
            y="90"
            width="80"
            height="76"
            rx="5"
            fill={c.active ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={c.active ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={c.active ? 1.8 : 1}
          />
          <text x={c.x + 40} y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={c.active ? 'var(--ok)' : 'var(--text)'}>
            {c.label}
          </text>
          <text x={c.x + 40} y="134" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
            Column
          </text>
          <text x={c.x + 40} y="152" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={c.active ? 'var(--ok)' : 'var(--text-faint)'}>
            {c.sub}
          </text>
        </g>
      ))}

      {/* Row Group 1 */}
      <rect x="422" y="62" width="368" height="116" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="606" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
        Row Group 1 (Rows 1,000,001 .. 2,000,000)
      </text>

      {[
        { label: 'id', sub: 'min/max', x: 434, active: false },
        { label: 'cust_id', sub: 'skipped', x: 522, active: false },
        { label: 'amount', sub: 'READ ✓', x: 610, active: true },
        { label: 'status', sub: 'skipped', x: 698, active: false },
      ].map((c) => (
        <g key={`rg1-${c.label}`}>
          <rect
            x={c.x}
            y="90"
            width="80"
            height="76"
            rx="5"
            fill={c.active ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={c.active ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={c.active ? 1.8 : 1}
          />
          <text x={c.x + 40} y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={c.active ? 'var(--ok)' : 'var(--text)'}>
            {c.label}
          </text>
          <text x={c.x + 40} y="134" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
            Column
          </text>
          <text x={c.x + 40} y="152" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={c.active ? 'var(--ok)' : 'var(--text-faint)'}>
            {c.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PostgresVsInnoDbLookupSvg() {
  return (
    <svg
      viewBox="0 0 820 148"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of PostgreSQL 1-hop secondary index lookup directly to Heap Page via physical ctid versus MySQL InnoDB 2-hop lookup via Primary Key into the Clustered B+Tree"
    >
      <defs>
        <marker id="pgLkAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pgLkOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: PostgreSQL 1-Hop */}
      <rect x="10" y="6" width="394" height="136" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="207" y="25" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        PostgreSQL Secondary Lookup: 1 Hop via Physical Tuple ID (TID / ctid)
      </text>

      <rect x="24" y="42" width="150" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="99" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Secondary Index (email)
      </text>
      <text x="99" y="76" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        &quot;a@co&quot; → ctid=(7, 2)
      </text>
      <text x="99" y="91" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Direct page + slot address
      </text>

      <path d="M 176 71 L 230 71" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pgLkAcc)" />
      <text x="203" y="64" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        1 hop
      </text>

      <rect x="234" y="42" width="156" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="312" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        8 KiB Heap Page #7
      </text>
      <text x="312" y="76" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Slot 2 → Full Row
      </text>
      <text x="312" y="91" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Unordered · HOT chain if moved
      </text>

      <text x="207" y="126" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Fast direct jump; cross-page UPDATE must update secondary index entries.
      </text>

      {/* Right: InnoDB 2-Hop */}
      <rect x="416" y="6" width="394" height="136" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="613" y="25" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        MySQL InnoDB Secondary Lookup: 2 Tree Lookups via Clustered PK
      </text>

      <rect x="428" y="42" width="114" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="485" y="59" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--text)">
        Secondary Index
      </text>
      <text x="485" y="75" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        &quot;a@co&quot; → PK=42
      </text>
      <text x="485" y="90" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Logical PK only
      </text>

      <path d="M 544 71 L 566 71" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pgLkOk)" />

      <rect x="570" y="42" width="100" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="620" y="59" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--warn)">
        Clustered PK
      </text>
      <text x="620" y="75" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        B+Tree(42)
      </text>
      <text x="620" y="90" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        2nd lookup!
      </text>

      <path d="M 672 71 L 694 71" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pgLkOk)" />

      <rect x="698" y="42" width="100" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="748" y="59" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--ok)">
        16 KiB Leaf
      </text>
      <text x="748" y="75" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        PK=42 Full Row
      </text>
      <text x="748" y="90" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Sorted by PK
      </text>

      <text x="613" y="126" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Page splits never break secondary indexes; non-covering queries do 2 tree lookups.
      </text>
    </svg>
  );
}

export const pagesAndSlottedLayoutsTopic: Topic = {
  id: 'pages-and-slotted-layouts',
  number: '3.1',
  title: 'Disk Pages, Heap Files & Record Layouts',
  summary:
    'Why block storage forces fixed-size 4–16 KiB database pages, how Heap Files and Free Space Maps organize tables, how Slotted Pages keep external RIDs stable across compaction, physical tuple internals & TOAST overflow, and NSM vs. DSM vs. PAX/Parquet layouts.',
  status: 'ready',
  sections: [
    {
      id: 'disk-pages-slotted-layout',
      number: '3.1.1',
      title: 'Fixed-Size Pages, Heap Files & The Slotted Page',
      depth: 'concept',
      summary:
        'Build database disk storage from first principles: fixed-size 4–16 KiB pages, Heap Files & Free Space Maps, Slotted-Page indirection with stable RIDs, in-page compaction, tuple alignment, and TOAST overflow pages.',
      prerequisites: [
        'Chapter 1 (Tables, rows, columns, primary/foreign keys, RAM vs. disk latency gap)',
      ],
      terms: [
        'database page',
        'block',
        'heap file',
        'free space map',
        'tuple',
        'slotted page',
        'slot directory',
        'line pointer',
        'RID',
        'TID',
        'tombstone',
        'page compaction',
        'HOT update',
        'forwarding pointer',
        'torn page',
        'doublewrite buffer',
        'NULL bitmap',
        'alignment padding',
        'TOAST',
        'overflow page',
      ],
      slides: [
        {
          id: 'fixed-size-pages-heap-files',
          title: 'Fixed-Size Pages, Heap Files & Free Space Maps',
          subtitle:
            'Disks and SSDs transfer whole blocks, not individual bytes — so every DBMS divides its files into uniform 4–16 KiB pages.',
          tag: 'First Principles',
          fragments: 3,
          takeaway:
            'A Database Page (4–16 KiB) is the atomic unit of storage I/O; tables live in Heap Files of numbered pages indexed by a Free Space Map.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FixedSizePagesAndHeapSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Fixed-Size Page (DBMS I/O Unit)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every read or write by a <strong>DBMS</strong> (Database Management System) moves an entire{' '}
                      <strong>Page</strong> (SQLite <code>4 KiB</code>, PostgreSQL <code>8 KiB</code>, InnoDB{' '}
                      <code>16 KiB</code>) — matching SSD/HDD block hardware.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Heap File &amp; Tuples
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>Heap File</strong> is an unordered pile of numbered pages (<code>page_id</code>)
                      holding physical rows (<strong>tuples</strong>). (Not a binary heap!)
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Free Space Map (FSM)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of scanning every page on <code>INSERT</code>, an auxiliary <strong>FSM</strong>{' '}
                      tracks free bytes per page to jump straight to a page with room.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['database page', 'block', 'heap file', 'free space map', 'tuple'],
          notes: (
            <>
              <p>
                In Chapter 1 we saw the massive latency gap between DRAM (~80 ns) and persistent storage
                (~50–100 µs on NVMe SSDs, ~5–10 ms on spinning HDDs). Storage hardware also differs from RAM in
                <strong>transfer granularity</strong>: RAM is byte-addressable, whereas SSDs and HDDs are
                <strong>block-addressable</strong> devices whose minimum read/write transfer unit is a hardware
                sector or flash page (typically <code>4 KiB</code>).
              </p>
              <p>
                Therefore, a DBMS never asks the OS for &quot;bytes 412 through 468&quot;. Instead, it partitions
                every database file into fixed-size <strong>Database Pages</strong> (often called <em>blocks</em>
                in PostgreSQL):
              </p>
              <ul>
                <li>
                  <strong>Why not smaller (e.g., 512 B)?</strong> Issuing an I/O request smaller than the
                  hardware&apos;s <code>4 KiB</code> flash page wastes device bandwidth and forces read-modify-write
                  inside the SSD controller.
                </li>
                <li>
                  <strong>Why not huge (e.g., 1 MiB)?</strong> Updating a single 100-byte OLTP customer row would
                  force the engine to read and later flush an entire <code>1 MiB</code> page (10,000× write
                  amplification) and increase contention among concurrent queries accessing different rows on the
                  same page.
                </li>
              </ul>
              <p>
                The simplest way to store a relational table on disk is a <strong>Heap File</strong>: an unordered
                collection of fixed-size pages numbered <code>0, 1, 2, ...</code> (each identified by a{' '}
                <code>page_id</code>). Note the terminology trap: a database &quot;heap&quot; means an unordered
                pile of pages — it has nothing to do with a priority-queue binary heap or C&apos;s{' '}
                <code>malloc</code> heap.
              </p>
              <Callout kind="production" title="PostgreSQL Free Space Map (.fsm)">
                PostgreSQL stores a separate sidecar file (<code>relfilenode_fsm</code>) using just <strong>1 byte
                per 8 KiB heap page</strong> (encoding free space in 32-byte buckets) organized as a compact
                max-tree. On <code>INSERT</code>, PostgreSQL traverses this tree in a few CPU cache hits to find a
                page with enough free space without scanning full pages.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'PostgreSQL 16 Documentation — Database Physical Storage & Free Space Map',
              venue: 'PostgreSQL Global Development Group',
            },
          ],
        },
        {
          id: 'slotted-page-anatomy',
          title: 'The Slotted Page: Indirection Inside Every 8 KiB Page',
          subtitle:
            'How do you store, delete, and move variable-length rows inside a fixed-size page without breaking pointers to them?',
          tag: 'Core Abstraction',
          fragments: 3,
          takeaway:
            'A Slotted Page grows a fixed-size Slot Directory downward and variable-length tuples upward, giving every row a stable RID = (page_id, slot_num).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SlottedPageAnatomySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Header + Slot Directory ↓
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Starts at byte <code>0</code>. Header tracks <code>page_lsn</code> (<strong>LSN</strong> = Log
                      Sequence Number, a Write-Ahead Log crash-recovery stamp); each 4 B <strong>slot</strong>{' '}
                      (PostgreSQL <em>line pointer</em>) stores <code>(offset, length, status)</code>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Variable-Length Tuples ↑
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Tuples pack backward from byte <code>8,192</code>. Because strings (<code>VARCHAR</code>)
                      vary in length, rows cannot sit at fixed strides.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Stable Record ID (RID / TID)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Secondary indexes</strong> (lookup trees on non-PK columns like <code>email</code>)
                      address rows by <strong>RID</strong> (Record ID) — called <strong>TID</strong> (Tuple ID /{' '}
                      <code>ctid</code>) in PostgreSQL: <code>(page_id, slot_num)</code>, never raw byte offsets!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['slotted page', 'slot directory', 'line pointer', 'RID', 'TID'],
          notes: (
            <>
              <p>
                Suppose we naively packed rows end-to-end starting at byte 0 of an 8 KiB page, and stored each
                row&apos;s raw byte offset (e.g., <code>page 7, byte 312</code>) inside external lookup indexes.
                The moment we delete row 1 (leaving a 140-byte gap) and try to slide row 2 backward to reclaim
                space, row 2&apos;s byte offset changes — invalidating every index entry pointing to it!
              </p>
              <p>
                Nearly every relational storage engine (System R, PostgreSQL, SQLite, Oracle, SQL Server) solves
                this with one classic level of indirection: the <strong>Slotted Page</strong>:
              </p>
              <ul>
                <li>
                  <strong>Page Header (low bytes, e.g., 24 B at bytes 0–23 in PostgreSQL):</strong> Stores a page
                  checksum, <code>page_lsn</code> — the monotonically increasing <strong>Log Sequence Number
                  (LSN)</strong> of the newest Write-Ahead Log (WAL) record that modified this page (so crash
                  recovery can tell whether a page on disk already reflects a logged edit, detailed in Chapter 7),{' '}
                  <code>lower</code> (byte offset right after the slot array), and <code>upper</code> (byte
                  offset where tuple data begins).
                </li>
                <li>
                  <strong>Slot Directory (grows downward from Header):</strong> A dense array of fixed-size
                  entries (4 bytes in PostgreSQL, called <code>ItemIdData</code> or <em>line pointers</em>). In the
                  diagram above, 3 slots occupy bytes <code>24..35</code> (12 B), so <code>lower = 36</code>. Slot{' '}
                  <code>i</code> holds the physical byte offset and length of tuple <code>i</code>, plus status
                  flags (<code>NORMAL</code>, <code>DEAD</code>, <code>UNUSED</code>).
                </li>
                <li>
                  <strong>Free Space (middle):</strong> A single contiguous pool between <code>lower</code> and{' '}
                  <code>upper</code>. In Page 7 above, Alice (292 B at <code>7900..8191</code>), Bob (400 B at{' '}
                  <code>7500..7899</code>), and Charlie (400 B at <code>7100..7499</code>) sum to 1,092 B, placing{' '}
                  <code>upper = 8,192 - 1,092 = 7,100</code>. Contiguous free space is{' '}
                  <code>upper - lower = 7,100 - 36 = 7,064 B</code>.
                </li>
                <li>
                  <strong>Tuple Data (grows upward from byte 8,192):</strong> Actual serialized row bytes.
                </li>
              </ul>
              <Callout kind="invariant" title="Indirection Decouples Logical Identity from Physical Bytes">
                Every tuple is identified across the entire database by its <strong>Record ID (RID)</strong> —
                called <strong>Tuple ID (TID / <code>ctid</code>)</strong> in PostgreSQL:{' '}
                <code>(page_id, slot_num)</code>. Because <code>slot_num</code> never changes while the tuple
                lives on that page, the storage engine can freely relocate the tuple&apos;s raw bytes anywhere
                inside the page!
              </Callout>
            </>
          ),
        },
        {
          id: 'worked-compaction-stable-rids',
          title: 'Worked Example: Why Stable RIDs Make Compaction Free',
          subtitle:
            'Deleting a middle row fragments the tuple region — compacting slides live bytes together with ZERO external index writes.',
          tag: 'Worked Example',
          fragments: 3,
          takeaway:
            'During in-page compaction, live tuples slide toward byte 8192 and only their 4-byte slot offsets update — external RIDs stay 100% invariant.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.85rem',
                  background: 'var(--ok-soft)',
                  borderColor: 'var(--ok-border)',
                  textAlign: 'center',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: 'var(--ok)',
                }}
              >
                External Secondary Index (e.g., on <code className="mono">name</code>):{' '}
                <span className="mono">&quot;Charlie&quot; → RID (7, 2)</span> — NEVER UPDATED across Steps 1, 2, or 3!
              </div>
              <Fragment index={1} focusMode="highlight">
                <CompactionStep1Svg />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <CompactionStep2Svg />
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <CompactionStep3Svg />
              </Fragment>
            </div>
          ),
          terms: ['tombstone', 'page compaction', 'RID'],
          notes: (
            <>
              <p>
                Walk through the concrete byte-offset trace on <strong>Page 7 (8,192 B)</strong> with a 24 B header
                and 4 B slots:
              </p>
              <ol>
                <li>
                  <strong>Insert 3 rows (<code>lower = 24 + 3×4 = 36</code>):</strong> <code>Alice</code> (292 B →
                  bytes <code>7900..8191</code>, Slot 0 = <code>off 7900, len 292</code>), <code>Bob</code> (400 B →
                  bytes <code>7500..7899</code>, Slot 1 = <code>off 7500, len 400</code>), and{' '}
                  <code>Charlie</code> (400 B → bytes <code>7100..7499</code>, Slot 2 = <code>off 7100, len 400</code>).
                  Now <code>upper = 7,100</code>, so contiguous free space is{' '}
                  <code>upper - lower = 7,100 - 36 = 7,064 B</code>. All 5 secondary indexes store{' '}
                  <code>&quot;Charlie&quot; → RID (7, 2)</code>.
                </li>
                <li>
                  <strong>Delete Bob:</strong> We cannot shift Slot 2 down to Slot 1 (that would change Charlie&apos;s
                  slot number from 2 to 1 and break <code>RID (7, 2)</code> across all 5 indexes!). Instead, we mark
                  Slot 1 as a <strong>Tombstone</strong> (<code>DEAD</code>). Notice <code>lower</code> stays{' '}
                  <code>36</code> and <code>upper</code> stays <code>7,100</code>, so contiguous free space stays stuck
                  at <code>7,064 B</code> while Bob&apos;s 400 B at <code>7500..7899</code> sit trapped as a fragmented
                  hole between Charlie and Alice.
                </li>
                <li>
                  <strong>Compact (Defragment) Page 7:</strong> Suppose a new <code>7,200 B</code> row arrives.
                  <code>7,200 B &gt; 7,064 B</code> contiguous free space, so it cannot fit yet — even though total
                  unallocated space is <code>7,064 + 400 = 7,464 B</code>! The DBMS compacts Page 7 in RAM: it copies
                  Charlie&apos;s 400 bytes rightward from <code>7100..7499</code> to <code>7500..7899</code>, updates{' '}
                  <code>Slot 2.offset = 7500</code>, and advances <code>upper</code> from <code>7,100</code> to{' '}
                  <code>7,500</code>. Contiguous free space jumps to <code>7,500 - 36 = 7,464 B (+400 B)</code>, and
                  the <code>7,200 B</code> insert now succeeds!
                </li>
              </ol>
              <p>
                Notice what did <em>not</em> happen: none of the 5 secondary indexes were touched! When a query
                later looks up <code>&quot;Charlie&quot;</code>, the index returns <code>RID (7, 2)</code>, the
                engine reads Page 7, checks <code>Slot 2</code>, and immediately finds Charlie at the new offset{' '}
                <code>7500</code>.
              </p>
              <Callout kind="pitfall" title="Slot Reuse Requires Careful Synchronization">
                A <code>DEAD</code> slot entry (only 4 bytes) cannot be reused for a brand-new row until all
                external index entries pointing to the old deleted row have been cleaned up (e.g., via
                PostgreSQL&apos;s <code>VACUUM</code>). Otherwise, a stale index pointer for Bob would silently
                return a completely different user!
              </Callout>
            </>
          ),
        },
        {
          id: 'variable-length-updates-and-torn-pages',
          title: 'Variable-Length UPDATEs & Torn-Page Durability',
          subtitle:
            'Two physical realities every storage engine must handle: rows that outgrow their slot on UPDATE, and power cuts mid-page write.',
          tag: 'Storage Physics',
          fragments: 2,
          takeaway:
            'Enlarged UPDATEs use in-page moves, forwarding pointers, or PostgreSQL HOT chains; Torn Pages across 4 KiB sectors require InnoDB Doublewrite or PostgreSQL full_page_writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <UpdateAndTornPageSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Growing Rows &amp; HOT Updates
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In-page relocation updates only <code>Slot i.offset</code>. If the page is full, engines
                      leave a <strong>forwarding pointer</strong> or — under <strong>MVCC</strong> (Multi-Version
                      Concurrency Control) in PostgreSQL — write a new row version using a same-page{' '}
                      <strong>HOT (Heap-Only Tuple)</strong> chain to skip index writes.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Preventing Torn Pages on Power Loss
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because an 8–16 KiB page spans 2–4 hardware <code>4 KiB</code> sectors, a crash mid-write
                      can corrupt it. Engines stage a full copy first via InnoDB&apos;s{' '}
                      <strong>Doublewrite Buffer</strong> or PostgreSQL&apos;s <code>full_page_writes</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['HOT update', 'forwarding pointer', 'torn page', 'doublewrite buffer'],
          notes: (
            <>
              <p>
                <strong>1. What happens when an UPDATE enlarges a variable-length tuple?</strong> Suppose a
                user&apos;s <code>bio</code> grows from 50 bytes to 400 bytes, so the updated tuple no longer fits
                in its old gap:
              </p>
              <ul>
                <li>
                  <strong>In-Page Relocation:</strong> If the current page has 400 bytes of contiguous free space
                  (or after in-page compaction), the engine writes the larger tuple at <code>upper</code> and
                  updates <code>Slot i.offset</code>. External indexes never notice because the RID is unchanged!
                </li>
                <li>
                  <strong>Cross-Page Forwarding Pointer (SQL Server / Oracle Heap):</strong> If the page is full,
                  the engine moves the row to another page with space and replaces the original tuple bytes with a
                  tiny <em>forwarding pointer</em> stub <code>(new_page_id, new_slot)</code>. External indexes
                  keep the old RID, paying one extra hop until compaction or rebuild.
                </li>
                <li>
                  <strong>PostgreSQL MVCC &amp; HOT (Heap-Only Tuple) Updates:</strong> Because PostgreSQL keeps
                  old row versions alive for concurrent readers (Chapter 6 MVCC), <em>every</em>{' '}
                  <code>UPDATE</code> appends a brand-new tuple. Normally that would force every secondary index
                  to add a pointer to the new <code>ctid</code> (write amplification!). If the new version fits on
                  the <strong>same heap page</strong> and no indexed column changed, PostgreSQL performs a{' '}
                  <strong>HOT update</strong>: the old tuple chains directly to the new slot inside the same page,
                  so secondary indexes still point to the original slot with <strong>zero index writes</strong>!
                  (Tip: setting <code>fillfactor = 80</code> on update-heavy tables leaves 20% free headroom per
                  page specifically to maximize HOT updates.)
                </li>
              </ul>
              <p>
                <strong>2. Torn-Page (Partial Write) Physics:</strong> Storage hardware writes atomically in{' '}
                <code>512 B</code> or <code>4 KiB</code> sectors, whereas PostgreSQL writes <code>8 KiB</code>{' '}
                pages and InnoDB writes <code>16 KiB</code> pages. If power fails halfway through flushing a 16 KiB
                page, sectors 1–2 contain the new page while sectors 3–4 retain the old page — a{' '}
                <strong>torn page</strong> that redo log records alone cannot repair because the base page image
                is physically scrambled!
              </p>
              <Callout kind="invariant" title="Two Production Solutions to Torn Pages">
                <strong>MySQL InnoDB Doublewrite Buffer:</strong> Before overwriting a 16 KiB page in its home
                tablespace, InnoDB writes a contiguous batch of dirty pages to a sequential doublewrite area and
                flushes it. On crash recovery, if a page&apos;s <code>FIL Header</code> LSN/checksum disagrees
                with its <code>FIL Trailer</code> (at the very end of the 16 KiB page), InnoDB restores the intact
                copy from the doublewrite buffer. <strong>PostgreSQL <code>full_page_writes = on</code>:</strong>{' '}
                The first time a page is modified after a checkpoint, PostgreSQL writes the entire 8 KiB page
                image into the Write-Ahead Log (WAL) so recovery can overwrite any torn copy cleanly before
                replaying subsequent small deltas.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'PostgreSQL 16 Documentation — Heap-Only Tuples (HOT) & Full Page Writes',
              venue: 'PostgreSQL Global Development Group',
            },
            {
              label: 'MySQL 8.4 Reference Manual — InnoDB Doublewrite Buffer',
              venue: 'Oracle Corporation',
            },
          ],
        },
        {
          id: 'tuple-internals-alignment-toast',
          title: 'Inside a Tuple: Headers, NULL Bitmaps, Alignment & TOAST',
          subtitle:
            'How bytes of a single row are encoded — and how column ordering and oversized values affect storage footprint.',
          tag: 'Tuple Representation',
          fragments: 3,
          takeaway:
            'Order fixed-width columns largest-to-smallest (8B → 4B → 2B → 1B) to eliminate CPU alignment padding, and offload multi-kilobyte blobs to TOAST overflow pages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TupleInternalsAndToastSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      NULL Bitmap
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      1 bit per column marks <code>NULL</code> attributes so missing fields consume{' '}
                      <strong>0 payload bytes</strong> (no sentinel value needed).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      CPU Alignment &amp; MAXALIGN Tail Pad
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Engines align <code>INT64</code> to 8 B boundaries (<code>BOOL</code> before{' '}
                      <code>INT64</code> wastes 7 B) and round total tuple length to an 8 B multiple (
                      <code>MAXALIGN</code>) so the next tuple starts aligned.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      TOAST Overflow Pages
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>TOAST</strong> (<em>The Oversized-Attribute Storage Technique</em>) compresses
                      values &gt; ~<code>2 KiB</code> and offloads them to side pages behind an 18 B pointer.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['NULL bitmap', 'alignment padding', 'TOAST', 'overflow page'],
          notes: (
            <>
              <p>
                Inside the tuple data region, a DBMS serializes a row as a tight byte sequence rather than
                storing column names repeatedly (column names and types live once in the system catalog):
              </p>
              <ul>
                <li>
                  <strong>Tuple Header:</strong> Visibility metadata (recording which transaction created or deleted
                  this row version so concurrent readers under MVCC see a consistent snapshot), attribute count, and
                  flags indicating whether a NULL bitmap or variable-length columns are present. In PostgreSQL, every
                  heap tuple carries a <strong>23-byte</strong> header (padded to 24 bytes for 8-byte alignment).
                </li>
                <li>
                  <strong>NULL Bitmap:</strong> Present only if at least one column in the row is{' '}
                  <code>NULL</code>. Uses 1 bit per column, letting the engine skip storing any payload bytes for
                  NULL fields.
                </li>
                <li>
                  <strong>Alignment Padding (The Silent Tax):</strong> PostgreSQL stores columns in the exact
                  order declared in <code>CREATE TABLE</code> and aligns each attribute to its CPU type boundary
                  (<code>BIGINT</code>/<code>TIMESTAMPTZ</code>/<code>DOUBLE</code> to 8 bytes, <code>INT</code>{' '}
                  to 4 bytes, <code>SMALLINT</code> to 2 bytes). Interleaving 1-byte <code>BOOLEAN</code> and
                  8-byte <code>BIGINT</code> columns can bloat table size by 15–30%. Placing 8-byte fixed columns
                  first, then 4-byte, 2-byte, 1-byte, and variable-length <code>TEXT</code>/<code>JSONB</code>{' '}
                  last eliminates internal padding.
                </li>
                <li>
                  <strong>Overflow / TOAST Pages:</strong> PostgreSQL calls its oversized-attribute mechanism{' '}
                  <strong>TOAST</strong> (<em>The Oversized-Attribute Storage Technique</em>). When a tuple
                  exceeds <code>TOAST_TUPLE_THRESHOLD</code> (~<code>2,000 B</code>, ensuring at least 4 tuples
                  fit per 8 KiB page), PostgreSQL compresses large fields (LZ4 or pglz) and, if still too large,
                  splits them into ~2 KiB chunks in an auxiliary TOAST table, replacing the inline value with an
                  18-byte pointer. Queries that do not select the huge <code>JSONB</code> column never even read
                  the TOAST pages from disk!
                </li>
              </ul>
              <Callout kind="production" title="Real-World Schema Packing Win">
                On a 1-billion-row telemetry table, simply reordering <code>CREATE TABLE</code> columns from
                alternating <code>(SMALLINT, BIGINT, BOOLEAN, TIMESTAMPTZ)</code> to descending alignment order
                can shrink on-disk storage and buffer-pool footprint by 16–24 bytes per row — saving{' '}
                <strong>16–24 GB of RAM and SSD space</strong> for free.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-slotted-page-foundations',
          title: 'Retrieval Check: Slotted Pages & RID Stability',
          subtitle: 'Predict what happens when a page compacts under heavy secondary-index usage.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="Table accounts lives in 8 KiB slotted pages and has 6 secondary indexes. Row acct_id=99 sits on Page 42 at Slot 5 (byte offset 6,400). Earlier rows in Slots 1–4 are deleted, leaving 2,400 B of fragmented holes. An INSERT triggers in-page compaction on Page 42, sliding acct_id=99 to byte offset 7,800."
              prompt="How many secondary index pages must the DBMS modify to keep all 6 indexes pointing accurately to acct_id=99?"
              options={[
                {
                  id: 'a',
                  label: '6 index leaf pages (one per secondary index)',
                  detail: 'Every index must rewrite its stored byte offset from 6,400 to 7,800.',
                },
                {
                  id: 'b',
                  label: '0 index pages — only Slot 5 inside Page 42 changes',
                  detail: 'Indexes store RID = (42, 5), and Slot 5 still points to the tuple at its new offset 7,800.',
                },
                {
                  id: 'c',
                  label: '1 page — the Free Space Map must rewrite the RID',
                  detail: 'The FSM maps RIDs to byte offsets across all tables.',
                },
                {
                  id: 'd',
                  label: '6 index root pages plus Page 42',
                  detail: 'Compaction invalidates the entire page checksum and forces index rebuilds.',
                },
              ]}
              correctId="b"
              explanation="Zero index pages are modified! Because external indexes store the logical Record ID RID = (page_id=42, slot_num=5) instead of a raw byte offset, compaction only slides the tuple bytes inside Page 42 and updates the 4-byte offset field inside Slot 5 from 6,400 to 7,800."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why <strong>zero external index writes</strong> occur during compaction: every one of
                the 6 secondary indexes stores the logical pointer <code>RID = (42, 5)</code> — page 42, slot 5 —
                never the raw byte offset <code>6,400</code>. When Page 42 compacts in RAM, row{' '}
                <code>acct_id=99</code> slides rightward from offset <code>6,400</code> to <code>7,800</code>, and
                the storage engine rewrites only the 4-byte entry in <code>Slot 5</code> inside Page 42 itself.
              </p>
              <p>
                Notice why the distractors fail: <strong>(a)</strong> assumes indexes store physical byte offsets,
                which would trigger an <MathFormula tex="O(\text{rows} \times \text{indexes})" /> random write storm
                every time a page defragments; <strong>(c)</strong> confuses the Free Space Map (which only tracks
                free bytes per page for <code>INSERT</code>, never individual row RIDs); and <strong>(d)</strong>{' '}
                confuses routine page compaction with corruption (the page checksum is simply recomputed when the
                dirty page flushes to disk).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'storage-layouts-nsm-dsm-pax',
      number: '3.1.2',
      title: 'Interactive Slotted Page Lab & Row vs. Column vs. PAX Layouts',
      depth: 'mechanism',
      summary:
        'Experiment hands-on with slotted-page compaction, quantify byte-access differences between Row (NSM), Column (DSM), and PAX/Parquet hybrid layouts, and compare PostgreSQL vs. InnoDB physical pages.',
      prerequisites: ['Section 3.1.1 (Pages, Heap Files, Slotted Pages, Tuples)'],
      terms: [
        'NSM',
        'row store',
        'DSM',
        'column store',
        'PAX',
        'Parquet row group',
        'clustered index page',
        'ctid',
      ],
      slides: [
        {
          id: 'lab-slotted-page-compaction',
          title: 'Interactive Lab: Slotted Page Compaction (Page 7)',
          subtitle:
            'Insert rows, delete Bob to create a tombstone + fragmented hole, then click Compact Page and watch Charlie’s RID (7, 2) stay fixed.',
          tag: 'Interactive Lab',
          takeaway:
            'Try Delete Middle Tuple → Compact Page: dead bytes return to Contiguous Free Space while Charlie’s external RID (7, 2) never changes.',
          visual: <SlottedPageBufferLab initialMode="slotted" allowModeSwitch={false} />,
          terms: ['slotted page', 'tombstone', 'page compaction', 'RID'],
          notes: (
            <>
              <p>
                Use <strong>Mode A (Slotted Page)</strong> above to observe two real storage-engine invariants:
              </p>
              <ol>
                <li>
                  Click <strong>Delete Middle Tuple</strong> (Bob at Slot 1). Notice that{' '}
                  <code>contiguous free</code> does <em>not</em> immediately increase — Bob&apos;s 1,360 bytes
                  remain trapped as a fragmented hole between Charlie and Alice, while Slot 1 turns into a{' '}
                  <code>DEAD</code> tombstone.
                </li>
                <li>
                  Click <strong>Compact Page</strong>. Charlie&apos;s tuple slides cleanly toward offset{' '}
                  <code>8,192</code>, contiguous free space jumps by +1,360 B, and <code>Slot 2.offset</code>{' '}
                  updates in place — yet the External Secondary Index panel confirms{' '}
                  <code>&quot;Charlie&quot; → (page 7, slot 2)</code> required <strong>0 index writes</strong>.
                </li>
                <li>
                  In Topic 3.2, we&apos;ll unlock the companion <strong>Buffer Pool Eviction</strong> simulator
                  to test how these 8 KiB pages get cached and evicted in RAM!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'nsm-vs-dsm-layouts',
          title: 'Row-Oriented (NSM) vs. Columnar (DSM) Storage Layouts',
          subtitle:
            'How you arrange columns inside pages dictates whether point lookups or analytical scans win by 25×.',
          tag: 'Storage Models',
          fragments: 3,
          takeaway:
            'NSM (Row Store) minimizes I/O for whole-row OLTP operations; DSM (Column Store) minimizes I/O and maximizes compression for few-column OLAP scans.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <NsmVsDsmSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      NSM (Row Store): OLTP Champion
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For transactional single-row lookups (<strong>OLTP</strong>),{' '}
                      <code>SELECT * FROM users WHERE id = 42</code> or <code>INSERT</code> touches{' '}
                      <strong>1 single page</strong> because every attribute of row 42 sits side by side.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      DSM (Column Store): OLAP Champion
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For analytical scans (<strong>OLAP</strong>), <code>SELECT SUM(amount)</code> reads{' '}
                      <strong>only the amount column</strong>, enabling Run-Length (<strong>RLE</strong>) &amp;{' '}
                      <strong>Dictionary</strong> (string→ID) compression plus <strong>SIMD</strong> vector CPU scans
                      (4–8 values/instruction).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The DSM Write Penalty
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Inserting 1 single row into a 50-column DSM table dirties <strong>50 separate column
                      pages</strong> — so column stores batch writes in bulk!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['NSM', 'row store', 'DSM', 'column store'],
          notes: (
            <>
              <p>
                In Chapter 1 we contrasted <strong>OLTP</strong> (fast, concurrent single-row reads and writes)
                with <strong>OLAP</strong> (large analytical aggregations scanning millions of rows across 2–3
                columns). On disk, those two workloads pull page layout in opposite directions:
              </p>
              <ul>
                <li>
                  <strong>NSM (N-ary Storage Model / Row Store):</strong> Stores all <MathFormula tex="N" /> attributes of a single
                  tuple contiguously inside one slotted page. Great for point queries, updates, and inserts.
                  Terrible for wide-table analytics because the storage engine must pull unwanted columns off
                  disk and into CPU caches only to throw them away.
                </li>
                <li>
                  <strong>DSM (Decomposition Storage Model / Column Store):</strong> Stores all values of a
                  single attribute contiguously in its own column file/segment, matched across columns by
                  implicit row position (fixed-length offset) or explicit tuple ID. Because every byte in a page
                  belongs to the same column, homogeneous values compress 5–10× tighter using{' '}
                  <strong>Run-Length Encoding (RLE)</strong> (storing 500 consecutive <code>&apos;PAID&apos;</code>{' '}
                  values as <code>(&apos;PAID&apos;, 500)</code>) and <strong>Dictionary encoding</strong>{' '}
                  (mapping repeated strings to compact integer codes). Contiguous fixed-width arrays also let the
                  CPU run <strong>SIMD (Single Instruction, Multiple Data)</strong> vector instructions (AVX2 /
                  AVX-512) that sum or filter 4–8 column values per clock cycle!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'worked-io-math-pax-parquet',
          title: 'Worked Byte-Access Math & PAX / Apache Parquet Hybrid',
          subtitle:
            'Quantifying the 25× I/O gap on a 10M-row table — and how PAX/Parquet gets columnar speed without cross-file fragmentation.',
          tag: 'Cost Model & Hybrid',
          takeaway:
            'On a 200 B wide row, scanning one 8 B column reads 25× less data in DSM/PAX than NSM; PAX/Parquet keeps column chunks together inside horizontal row groups.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PaxParquetHybridSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0 }}>
                  <div className="panel-box-title">
                    Worked Query: SELECT SUM(amount) — 10M Rows × 200 B/Row
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <div>
                      <strong>Row Store (NSM):</strong> Must scan all 200 B/row:
                      <MathFormula
                        tex={`10^7 \\times 200\\text{ B} = 2{,}000\\text{ MB}\\;(\\approx 244{,}141 \\times 8\\text{ KiB pages})`}
                        display
                      />
                    </div>
                    <div>
                      <strong>Column / PAX (8 B <code>amount</code>):</strong> Reads only <code>amount</code>:
                      <MathFormula
                        tex={`10^7 \\times 8\\text{ B} = 80\\text{ MB}\\;(\\approx 9{,}766 \\times 8\\text{ KiB pages}) \\;\\Rightarrow\\; \\mathbf{25\\times\\text{ less I/O}}`}
                        display
                      />
                    </div>
                  </div>
                </div>
                <div style={{ minWidth: 0 }}>
                  <MetricChart
                    title="Disk Bytes Read for SUM(amount) (10M Rows)"
                    defaultScale="linear"
                    allowScaleToggle={false}
                    items={[
                      {
                        label: 'NSM (Row Store)',
                        sublabel: '96% wasted bytes (192 B/row ignored)',
                        value: 2000,
                        displayValue: '2,000 MB',
                        tone: 'danger',
                      },
                      {
                        label: 'DSM / PAX (Uncompressed)',
                        sublabel: 'Only 8 B amount column read',
                        value: 80,
                        displayValue: '80 MB',
                        tone: 'ok',
                      },
                      {
                        label: 'Parquet (PAX + Compression)',
                        sublabel: 'Delta (adjacent diffs) + bit-packed min-width ints (~3 B/val)',
                        value: 30,
                        displayValue: '~30 MB',
                        tone: 'purple',
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
          ),
          terms: ['PAX', 'Parquet row group', 'NSM', 'DSM'],
          notes: (
            <>
              <p>
                Pure DSM splits a 50-column table into 50 independent files. Reconstructing a full row (e.g.,{' '}
                <code>SELECT * FROM orders WHERE order_id = 55</code>) requires seeking into 50 different disk
                locations, and bulk-loading requires synchronizing 50 file appends.
              </p>
              <p>
                In 2001, Anastasia Ailamaki and colleagues introduced <strong>PAX (Partition Attributes
                Across)</strong> at VLDB: keep a horizontal group of rows together inside one page (or larger
                block), then partition <em>inside</em> that page into vertical column <strong>minipages</strong>.
              </p>
              <p>
                Modern analytical formats — <strong>Apache Parquet</strong>, <strong>Apache ORC</strong>, and{' '}
                <strong>DuckDB</strong>&apos;s storage engine — scale PAX up to <strong>Row Groups</strong>{' '}
                (typically 64–128 MB or ~100K–1M rows each):
              </p>
              <ul>
                <li>
                  <strong>Column Pruning:</strong> A query needing only <code>amount</code> seeks straight to the{' '}
                  <code>amount</code> column chunk inside each Row Group, skipping the other 49 columns.
                </li>
                <li>
                  <strong>Row-Group Pruning (Zone Maps):</strong> Each Row Group footer stores{' '}
                  <code>min</code>/<code>max</code> metadata per column so entire 128 MB chunks outside a{' '}
                  <code>WHERE date &gt;= &apos;2026-01-01&apos;</code> predicate are skipped with zero I/O!
                </li>
                <li>
                  <strong>Local Tuple Reconstruction:</strong> When a query needs 5 columns, all 5 column chunks
                  live inside the same Row Group — avoiding cross-file random seeks.
                </li>
              </ul>
              <Callout kind="research" title="Landmark Paper — PAX (VLDB 2001)">
                Ailamaki et al. originally designed PAX to fix <strong>CPU L2 cache pollution</strong>, not just
                disk I/O! Even when an entire database fits in RAM, scanning a 200-byte NSM row drags 192 wasted
                bytes into every 64-byte CPU cache line, whereas PAX fills every cache line exclusively with the
                queried column.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Weaving Relations for Cache Performance (PAX)',
              authors: 'A. Ailamaki, D. J. DeWitt, M. D. Hill, M. Skounakis',
              venue: 'VLDB',
              year: 2001,
            },
          ],
        },
        {
          id: 'postgres-vs-innodb-pages',
          title: 'Production Storage Pages: PostgreSQL vs. MySQL InnoDB',
          subtitle:
            'Two industry giants both use fixed-size pages — yet make fundamentally opposite bets on how rows are organized.',
          tag: 'Production Internals',
          fragments: 2,
          takeaway:
            'PostgreSQL stores unordered 8 KiB heap slotted pages addressed by physical TID (ctid); InnoDB stores rows ordered by Primary Key inside 16 KiB clustered pages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <PostgresVsInnoDbLookupSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      PostgreSQL — 8 KiB Heap Slotted Page
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                      <div className="kv-row">
                        <span>Page Size &amp; Header</span>
                        <strong className="mono">8 KiB · PageHeaderData (24 B)</strong>
                      </div>
                      <div className="kv-row">
                        <span>Slot &amp; Row Ordering</span>
                        <strong>4 B line ptr · Unordered Heap</strong>
                      </div>
                      <div className="kv-row">
                        <span>Row Address (RID)</span>
                        <strong className="mono">ctid = (block_no, offset_no)</strong>
                      </div>
                      <div className="kv-row">
                        <span>Secondary Index Target</span>
                        <strong>Direct physical TID (1 hop to heap)</strong>
                      </div>
                    </div>
                    <div
                      style={{
                        marginTop: '0.45rem',
                        padding: '0.38rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        background: 'var(--accent-soft)',
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <strong>Trade-off:</strong> 1-hop secondary lookup, but cross-page UPDATEs rewrite secondary
                      indexes (mitigated by same-page <strong>HOT</strong> chains).
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      MySQL InnoDB — 16 KiB Clustered Index Page
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                      <div className="kv-row">
                        <span>Page Size &amp; Envelope</span>
                        <strong className="mono">16 KiB · File Header (38 B) + Trailer (8 B)</strong>
                      </div>
                      <div className="kv-row">
                        <span>In-Page Search &amp; Order</span>
                        <strong>Sparse binary-search slots · Sorted by PK</strong>
                      </div>
                      <div className="kv-row">
                        <span>Row Address</span>
                        <strong className="mono">Logical Primary Key value</strong>
                      </div>
                      <div className="kv-row">
                        <span>Secondary Index Target</span>
                        <strong>Stores PK (2 tree lookups on non-covering queries)</strong>
                      </div>
                    </div>
                    <div
                      style={{
                        marginTop: '0.45rem',
                        padding: '0.38rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        background: 'var(--ok-soft)',
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <strong>Trade-off:</strong> Fast PK range scans &amp; safe <strong>page splits</strong>{' '}
                      (dividing a full sorted page into two, Ch 4) — but random UUID PKs fragment pages!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['clustered index page', 'ctid', 'line pointer'],
          notes: (
            <>
              <p>
                Comparing PostgreSQL and MySQL InnoDB makes physical storage design concrete:
              </p>
              <ul>
                <li>
                  <strong>PostgreSQL (Heap-Organized):</strong> Every table is an unordered heap of 8 KiB
                  slotted pages. Even the Primary Key is just a separate index whose leaves hold physical{' '}
                  <code>ctid = (block_no, offset_no)</code> pointers into the heap. Note an indexing quirk:{' '}
                  textbook RIDs are 0-indexed, whereas PostgreSQL&apos;s <code>ctid</code> uses 0-indexed{' '}
                  <code>block_no</code> and <strong>1-indexed</strong> <code>offset_no</code> (so{' '}
                  <code>(0,1)</code> is the very first slot on page 0). You can inspect any row&apos;s live
                  physical address with <code>SELECT ctid, * FROM users LIMIT 5;</code>!
                </li>
                <li>
                  <strong>MySQL InnoDB (Index-Organized / Clustered):</strong> There is no separate heap file!
                  The table rows themselves live directly inside the leaf pages of the Primary Key B+Tree (we
                  explore B+Trees in depth in Chapter 4), kept sorted by Primary Key. Each 16 KiB page begins with
                  a 38-byte <strong>FIL Header</strong> (file-level metadata: checksum, LSN, prev/next page links),
                  ends with an 8-byte <strong>FIL Trailer</strong> (torn-page check), and uses a sparse{' '}
                  <strong>Page Directory</strong> (pointing to every 4–8th sorted record) for fast in-page binary
                  search. Because inserting a row into a full sorted page triggers a <strong>page split</strong>{' '}
                  (dividing it into two half-full pages), InnoDB secondary indexes store the{' '}
                  <strong>Primary Key value</strong> instead of a physical page/slot pointer — so any non-covering
                  secondary-index query executes two B+Tree lookups (even when both trees are 100% cached in RAM!).
                </li>
              </ul>
              <Callout kind="pitfall" title="Wide Primary Keys Bloat Every InnoDB Secondary Index">
                Because InnoDB embeds the Primary Key inside every secondary index leaf entry, using a 36-byte
                string UUID as your Primary Key on a table with 5 secondary indexes duplicates those 36 bytes
                5 times per row and causes random page splits! Prefer a narrow monotonic key (e.g., 8-byte{' '}
                <code>BIGINT</code> or time-ordered UUIDv7).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'PostgreSQL 16 Documentation — Database Page Layout (PageHeaderData / ItemIdData)',
              venue: 'PostgreSQL Global Development Group',
            },
            {
              label: 'MySQL 8.4 Reference Manual — InnoDB Clustered and Secondary Indexes',
              venue: 'Oracle Corporation',
            },
          ],
        },
        {
          id: 'check-nsm-dsm-pax',
          title: 'Retrieval Check: Choosing Storage Layouts & Byte I/O',
          subtitle: 'Diagnose why an analytics query saturates disk bandwidth on a wide OLTP table.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="An events table has 80 columns averaging 400 B per row across 50M rows (20 GB total) stored in a PostgreSQL (NSM) heap table. A nightly dashboard runs SELECT AVG(latency_ms) FROM events where latency_ms is an 8-byte BIGINT (no index on latency_ms)."
              prompt="Approximately how much data must PostgreSQL read vs. an Apache Parquet (PAX) column store, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Both read ~400 MB because the DBMS skips the other 79 columns on disk',
                  detail: 'Fixed-size pages allow PostgreSQL to jump directly to byte offset of latency_ms.',
                },
                {
                  id: 'b',
                  label: 'PostgreSQL reads ~20 GB; Parquet reads ~400 MB (50× less I/O)',
                  detail: 'NSM interleaves all 80 columns on every 8 KiB page, so scanning 1 column reads every page of the table.',
                },
                {
                  id: 'c',
                  label: 'PostgreSQL reads ~400 MB; Parquet reads ~20 GB because of row-group overhead',
                  detail: 'Parquet must reconstruct full rows before computing AVG().',
                },
                {
                  id: 'd',
                  label: 'Both read ~20 GB because SSDs can only read entire files sequentially',
                  detail: 'Block storage prevents column stores from skipping unused column chunks.',
                },
              ]}
              correctId="b"
              explanation="In NSM (PostgreSQL), all 400 bytes of each row sit together inside every 8 KiB page — there is no way to read latency_ms without transferring all 20 GB of heap pages from disk into RAM. In Parquet (PAX), latency_ms values live contiguously in dedicated column chunks inside each Row Group, requiring only 50M × 8 B = 400 MB (and even less with integer compression) — a 50× I/O reduction."
            />
          ),
          notes: (
            <>
              <p>
                Check the exact arithmetic: in PostgreSQL&apos;s row-oriented <strong>NSM</strong> layout, every 8 KiB
                heap page packs complete 400-byte tuples side by side, so <code>50M × 400 B = 20 GB</code> (~2.44M
                pages) must be fetched through the buffer pool even though 392 of every 400 bytes belong to ignored
                columns. In Apache Parquet&apos;s <strong>PAX</strong> layout, each Row Group stores{' '}
                <code>latency_ms</code> in its own contiguous column chunk, so the engine reads only{' '}
                <code>50M × 8 B = 400 MB</code> (a <code>20,000 / 400 = 50×</code> raw I/O reduction before
                compression!).
              </p>
              <p>
                Notice why the other options fail: <strong>(a)</strong> misunderstands block I/O — disks transfer
                entire 8 KiB pages, so you cannot read byte offsets <code>+16..+24</code> of every row without
                transferring the whole page; <strong>(c)</strong> reverses row vs. column behavior (Parquet computes{' '}
                <code>AVG()</code> directly on the single column chunk without ever touching the other 79 columns);
                and <strong>(d)</strong> ignores that Parquet&apos;s footer stores exact byte offsets for each
                column chunk, allowing byte-range reads (<code>pread()</code> or S3 Range GET) to skip unused columns.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
