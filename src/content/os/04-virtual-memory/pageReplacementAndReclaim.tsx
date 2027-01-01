import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

const REF_STRING = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5] as const;

interface TraceCol {
  frames: readonly (number | '—')[];
  fault: boolean;
  changedRow?: number;
  note?: string;
}

const MIN_3_TRACE: readonly TraceCol[] = [
  { frames: [1, '—', '—'], fault: true, changedRow: 0 },
  { frames: [1, 2, '—'], fault: true, changedRow: 1 },
  { frames: [1, 2, 3], fault: true, changedRow: 2 },
  { frames: [1, 2, 4], fault: true, changedRow: 2, note: 'evict 3 (t=9)' },
  { frames: [1, 2, 4], fault: false },
  { frames: [1, 2, 4], fault: false },
  { frames: [1, 2, 5], fault: true, changedRow: 2, note: 'evict 4 (t=10)' },
  { frames: [1, 2, 5], fault: false },
  { frames: [1, 2, 5], fault: false },
  { frames: [3, 2, 5], fault: true, changedRow: 0, note: 'evict 1 (∞)' },
  { frames: [3, 4, 5], fault: true, changedRow: 1, note: 'evict 2 (∞)' },
  { frames: [3, 4, 5], fault: false },
];

const FIFO_3_TRACE: readonly TraceCol[] = [
  { frames: [1, '—', '—'], fault: true, changedRow: 0 },
  { frames: [1, 2, '—'], fault: true, changedRow: 1 },
  { frames: [1, 2, 3], fault: true, changedRow: 2 },
  { frames: [4, 2, 3], fault: true, changedRow: 0 },
  { frames: [4, 1, 3], fault: true, changedRow: 1 },
  { frames: [4, 1, 2], fault: true, changedRow: 2 },
  { frames: [5, 1, 2], fault: true, changedRow: 0 },
  { frames: [5, 1, 2], fault: false },
  { frames: [5, 1, 2], fault: false },
  { frames: [5, 3, 2], fault: true, changedRow: 1 },
  { frames: [5, 3, 4], fault: true, changedRow: 2 },
  { frames: [5, 3, 4], fault: false },
];

const FIFO_4_TRACE: readonly TraceCol[] = [
  { frames: [1, '—', '—', '—'], fault: true, changedRow: 0 },
  { frames: [1, 2, '—', '—'], fault: true, changedRow: 1 },
  { frames: [1, 2, 3, '—'], fault: true, changedRow: 2 },
  { frames: [1, 2, 3, 4], fault: true, changedRow: 3 },
  { frames: [1, 2, 3, 4], fault: false },
  { frames: [1, 2, 3, 4], fault: false },
  { frames: [5, 2, 3, 4], fault: true, changedRow: 0 },
  { frames: [5, 1, 3, 4], fault: true, changedRow: 1 },
  { frames: [5, 1, 2, 4], fault: true, changedRow: 2 },
  { frames: [5, 1, 2, 3], fault: true, changedRow: 3 },
  { frames: [4, 1, 2, 3], fault: true, changedRow: 0 },
  { frames: [4, 5, 2, 3], fault: true, changedRow: 1 },
];

function BeladyMinTableSvg() {
  const x0 = 112;
  const colW = 56;
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Worked Bélády MIN optimal replacement table on reference string 1,2,3,4,1,2,5,1,2,3,4,5 with 3 frames yielding 7 page faults"
    >
      {/* Top conceptual banner */}
      <rect x="14" y="10" width="792" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="410" y="25" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Why Page Replacement Exists: Finite Physical RAM Frames Must Evict a Victim on Full Fault
      </text>
      <text x="410" y="40" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Bélády’s MIN (OPT) Oracle Rule: Always evict the resident page whose next future access is FARTHEST away (theoretical lower bound).
      </text>

      {/* Main Table Frame */}
      <rect x="14" y="56" width="792" height="184" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Row labels */}
      <text x="26" y="77" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">Time t</text>
      <text x="26" y="102" fontSize="10" fontWeight="700" fill="var(--text)">Page Ref</text>
      <text x="26" y="131" fontSize="9.8" fontWeight="600" fill="var(--text-secondary)">Frame 0</text>
      <text x="26" y="157" fontSize="9.8" fontWeight="600" fill="var(--text-secondary)">Frame 1</text>
      <text x="26" y="183" fontSize="9.8" fontWeight="600" fill="var(--text-secondary)">Frame 2</text>
      <text x="26" y="210" fontSize="9.8" fontWeight="700" fill="var(--text)">Outcome</text>
      <text x="26" y="230" fontSize="8.8" fontWeight="600" fill="var(--purple)">Evicted</text>

      {/* Columns */}
      {REF_STRING.map((page, i) => {
        const col = MIN_3_TRACE[i];
        const cx = x0 + i * colW + colW / 2;
        const rx = x0 + i * colW + 4;
        return (
          <g key={i}>
            <text x={cx} y="77" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              t={i}
            </text>
            <rect x={rx} y="85" width={colW - 8} height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x={cx} y="101" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
              {page}
            </text>

            {col.frames.map((val, r) => {
              const isNew = col.fault && col.changedRow === r;
              const isHit = !col.fault && val === page;
              const y = 115 + r * 26;
              return (
                <g key={r}>
                  <rect
                    x={rx}
                    y={y}
                    width={colW - 8}
                    height="22"
                    rx="4"
                    fill={isNew ? 'var(--accent-soft)' : isHit ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                    stroke={isNew ? 'var(--accent)' : isHit ? 'var(--ok)' : 'var(--border)'}
                    strokeWidth={isNew || isHit ? '1.4' : '1'}
                  />
                  <text
                    x={cx}
                    y={y + 15}
                    textAnchor="middle"
                    fontSize="10.2"
                    fontFamily="var(--font-mono)"
                    fontWeight={isNew || isHit ? '700' : '500'}
                    fill={isNew ? 'var(--accent)' : isHit ? 'var(--ok)' : val === '—' ? 'var(--text-faint)' : 'var(--text-secondary)'}
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            <rect
              x={rx}
              y="196"
              width={colW - 8}
              height="19"
              rx="4"
              fill={col.fault ? 'var(--danger-soft)' : 'var(--ok-soft)'}
              stroke={col.fault ? 'var(--danger-border)' : 'var(--ok-border)'}
            />
            <text
              x={cx}
              y="209"
              textAnchor="middle"
              fontSize="9.2"
              fontFamily="var(--font-mono)"
              fontWeight="700"
              fill={col.fault ? 'var(--danger)' : 'var(--ok)'}
            >
              {col.fault ? 'FAULT' : 'HIT'}
            </text>

            {col.note && (
              <text x={cx} y="231" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--purple)">
                {col.note}
              </text>
            )}
          </g>
        );
      })}

      {/* Bottom Summary */}
      <rect x="14" y="247" width="792" height="24" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="410" y="263" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Bélády’s MIN Result (3 Frames): 7 Page Faults · 5 Hits — Provable Optimal Lower Bound (Unimplementable Online)
      </text>
    </svg>
  );
}

function FifoBeladyAnomalySvg() {
  const x0 = 112;
  const colW = 56;
  return (
    <svg
      viewBox="0 0 820 318"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="FIFO page replacement on reference string 1,2,3,4,1,2,5,1,2,3,4,5 proving Bélády anomaly: 3 frames cause 9 faults whereas 4 frames cause 10 faults"
    >
      {/* Reference string header */}
      <text x="24" y="21" fontSize="10" fontWeight="700" fill="var(--text)">Ref Stream</text>
      {REF_STRING.map((page, i) => {
        const cx = x0 + i * colW + colW / 2;
        const rx = x0 + i * colW + 4;
        return (
          <g key={i}>
            <rect x={rx} y="6" width={colW - 8} height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x={cx} y="21" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
              {page}
            </text>
          </g>
        );
      })}

      {/* TOP BLOCK: FIFO with 3 Frames -> 9 Faults */}
      <rect x="14" y="36" width="792" height="116" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="26" y="54" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        FIFO (3 Frames) — 9 Faults · 3 Hits
      </text>
      <text x="794" y="54" textAnchor="end" fontSize="9.2" fill="var(--text-muted)">
        Pages 1 &amp; 2 reloaded at t=4,5 stay resident for hits at t=7,8!
      </text>

      <text x="26" y="75" fontSize="9.2" fill="var(--text-secondary)">Frame 0</text>
      <text x="26" y="96" fontSize="9.2" fill="var(--text-secondary)">Frame 1</text>
      <text x="26" y="117" fontSize="9.2" fill="var(--text-secondary)">Frame 2</text>
      <text x="26" y="140" fontSize="9.2" fontWeight="700" fill="var(--text)">Result</text>

      {REF_STRING.map((page, i) => {
        const col = FIFO_3_TRACE[i];
        const cx = x0 + i * colW + colW / 2;
        const rx = x0 + i * colW + 4;
        return (
          <g key={i}>
            {col.frames.map((val, r) => {
              const isNew = col.fault && col.changedRow === r;
              const isHit = !col.fault && val === page;
              const y = 62 + r * 21;
              return (
                <g key={r}>
                  <rect
                    x={rx}
                    y={y}
                    width={colW - 8}
                    height="18"
                    rx="3"
                    fill={isNew ? 'var(--accent-soft)' : isHit ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                    stroke={isNew ? 'var(--accent)' : isHit ? 'var(--ok)' : 'var(--border)'}
                  />
                  <text
                    x={cx}
                    y={y + 13}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="var(--font-mono)"
                    fontWeight={isNew || isHit ? '700' : '500'}
                    fill={isNew ? 'var(--accent)' : isHit ? 'var(--ok)' : val === '—' ? 'var(--text-faint)' : 'var(--text-secondary)'}
                  >
                    {val}
                  </text>
                </g>
              );
            })}
            <rect
              x={rx}
              y="128"
              width={colW - 8}
              height="17"
              rx="3"
              fill={col.fault ? 'var(--danger-soft)' : 'var(--ok-soft)'}
            />
            <text
              x={cx}
              y="140"
              textAnchor="middle"
              fontSize="8.8"
              fontFamily="var(--font-mono)"
              fontWeight="700"
              fill={col.fault ? 'var(--danger)' : 'var(--ok)'}
            >
              {col.fault ? 'F' : 'HIT'}
            </text>
          </g>
        );
      })}

      {/* BOTTOM BLOCK: FIFO with 4 Frames -> 10 Faults */}
      <rect x="14" y="162" width="792" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="26" y="180" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        FIFO (4 Frames) — 10 Faults · 2 Hits  (+1 MORE Fault Despite +33% More RAM!)
      </text>
      <text x="794" y="180" textAnchor="end" fontSize="9.2" fontWeight="600" fill="var(--danger)">
        Domino fault storm at t=6..11!
      </text>

      <text x="26" y="201" fontSize="9.2" fill="var(--text-secondary)">Frame 0</text>
      <text x="26" y="222" fontSize="9.2" fill="var(--text-secondary)">Frame 1</text>
      <text x="26" y="243" fontSize="9.2" fill="var(--text-secondary)">Frame 2</text>
      <text x="26" y="264" fontSize="9.2" fill="var(--text-secondary)">Frame 3</text>
      <text x="26" y="289" fontSize="9.2" fontWeight="700" fill="var(--text)">Result</text>

      {REF_STRING.map((page, i) => {
        const col = FIFO_4_TRACE[i];
        const cx = x0 + i * colW + colW / 2;
        const rx = x0 + i * colW + 4;
        const inStorm = i >= 6;
        return (
          <g key={i}>
            {col.frames.map((val, r) => {
              const isNew = col.fault && col.changedRow === r;
              const isHit = !col.fault && val === page;
              const y = 188 + r * 21;
              return (
                <g key={r}>
                  <rect
                    x={rx}
                    y={y}
                    width={colW - 8}
                    height="18"
                    rx="3"
                    fill={isNew ? (inStorm ? 'var(--danger-soft)' : 'var(--accent-soft)') : isHit ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                    stroke={isNew ? (inStorm ? 'var(--danger)' : 'var(--accent)') : isHit ? 'var(--ok)' : 'var(--border)'}
                  />
                  <text
                    x={cx}
                    y={y + 13}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="var(--font-mono)"
                    fontWeight={isNew || isHit ? '700' : '500'}
                    fill={isNew ? (inStorm ? 'var(--danger)' : 'var(--accent)') : isHit ? 'var(--ok)' : val === '—' ? 'var(--text-faint)' : 'var(--text-secondary)'}
                  >
                    {val}
                  </text>
                </g>
              );
            })}
            <rect
              x={rx}
              y="276"
              width={colW - 8}
              height="17"
              rx="3"
              fill={col.fault ? 'var(--danger-soft)' : 'var(--ok-soft)'}
              stroke={inStorm && col.fault ? 'var(--danger)' : 'none'}
            />
            <text
              x={cx}
              y="288"
              textAnchor="middle"
              fontSize="8.8"
              fontFamily="var(--font-mono)"
              fontWeight="700"
              fill={col.fault ? 'var(--danger)' : 'var(--ok)'}
            >
              {col.fault ? 'F' : 'HIT'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ClockAlgorithmSvg() {
  return (
    <svg
      viewBox="0 0 820 296"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Circular Clock second-chance algorithm sweeping clockwise through physical frames clearing PTE.A bits from 1 to 0 and evicting the first frame with A equals 0"
    >
      <defs>
        <marker id="clkArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="clkArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left panel: Circular Ring */}
      <rect x="12" y="10" width="398" height="276" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="211" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Circular Frame Ring &amp; Clock Hand Sweep
      </text>

      {/* Dashed ring circle connecting frames */}
      <circle cx="211" cy="156" r="96" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="5 4" />

      {/* Clockwise sweep arc from 12 o'clock to 4 o'clock */}
      <path
        d="M 218 60 A 96 96 0 0 1 297 196"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2.5"
        markerEnd="url(#clkArrowWarn)"
      />

      {/* Center Hub */}
      <circle cx="211" cy="156" r="22" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="211" y="153" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Clock
      </text>
      <text x="211" y="164" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        Hand
      </text>

      {/* Hand arrow pointing to Frame 2 (EVICT!) */}
      <line x1="230" y1="167" x2="263" y2="188" stroke="var(--danger)" strokeWidth="2.6" markerEnd="url(#clkArrowDanger)" />

      {/* Frame 0 (12 o'clock) */}
      <rect x="161" y="40" width="100" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="211" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        F0: Pg 4 · A: 1→0
      </text>
      <text x="211" y="70" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        1st: 2nd chance!
      </text>

      {/* Frame 1 (2 o'clock) */}
      <rect x="268" y="84" width="102" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="319" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        F1: Pg 7 · A: 1→0
      </text>
      <text x="319" y="114" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        2nd: 2nd chance!
      </text>

      {/* Frame 2 (4 o'clock - EVICT!) */}
      <rect x="268" y="186" width="102" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="319" y="203" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        F2: Pg 2 · A = 0
      </text>
      <text x="319" y="218" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        3rd: EVICT VICTIM!
      </text>

      {/* Frame 3 (6 o'clock) */}
      <rect x="161" y="236" width="100" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="211" y="252" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        F3: Pg 9 · A=1
      </text>
      <text x="211" y="265" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        next hand stop
      </text>

      {/* Frame 4 (8 o'clock) */}
      <rect x="52" y="188" width="100" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="102" y="204" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        F4: Pg 5 · A=0
      </text>
      <text x="102" y="217" textAnchor="middle" fontSize="8.2" fill="var(--text-faint)">
        cold candidate
      </text>

      {/* Frame 5 (10 o'clock) */}
      <rect x="52" y="84" width="100" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="102" y="100" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        F5: Pg 1 · A=1
      </text>
      <text x="102" y="113" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        recently used
      </text>

      {/* Right panel: Protocol Breakdown */}
      <rect x="424" y="10" width="384" height="78" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="440" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        1. On Normal Memory Hits: Zero OS Overhead!
      </text>
      <text x="440" y="50" fontSize="9.6" fill="var(--text-secondary)">
        CPU MMU hardware atomically sets PTE.A = 1 (Accessed bit) on
      </text>
      <text x="440" y="65" fontSize="9.6" fill="var(--text-secondary)">
        every read/write — NO linked-list updates, NO kernel locks!
      </text>

      <rect x="424" y="98" width="384" height="100" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="440" y="119" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. On Page Fault (Eviction Sweep): O(1) Amortized
      </text>
      <text x="440" y="139" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        while (true):
      </text>
      <text x="454" y="155" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        if (frame.A == 1): frame.A = 0; hand++   // 2nd chance
      </text>
      <text x="454" y="171" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        else: evict(frame); load_new(A=1); hand++; break
      </text>
      <text x="440" y="189" fontSize="9" fill="var(--text-muted)">
        Approximates LRU by sparing pages accessed since the last sweep.
      </text>

      <rect x="424" y="208" width="384" height="78" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="440" y="229" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. Dirty-Bit Optimization: Enhanced Clock (A, D)
      </text>
      <text x="440" y="248" fontSize="9.6" fill="var(--text-secondary)">
        Prefer evicting clean (A=0, D=0) over dirty (A=0, D=1) pages —
      </text>
      <text x="440" y="263" fontSize="9.6" fill="var(--text-secondary)">
        clean pages drop instantly; dirty pages require slow disk/swap I/O!
      </text>
    </svg>
  );
}

function WorkingSetThrashingSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Denning working set sliding window W(t, Delta) alongside Useful CPU utilization versus total working set size showing the vertical thrashing cliff past physical RAM"
    >
      {/* Left: Working Set Sliding Window */}
      <rect x="12" y="10" width="370" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="197" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        1. Denning’s Working Set W(t, Δ)
      </text>
      <text x="197" y="47" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Unique pages referenced during trailing window Δ
      </text>

      {/* Reference stream boxes */}
      <text x="26" y="72" fontSize="9" fontWeight="700" fill="var(--text-secondary)">Access Stream:</text>
      {[2, 6, 1, 5, 7, 7, 7, 5, 1, 6, 2].map((p, i) => {
        const x = 26 + i * 31;
        const inWin1 = i >= 1 && i <= 5;
        const inWin2 = i >= 6 && i <= 10;
        return (
          <g key={i}>
            <rect
              x={x}
              y="80"
              width="27"
              height="26"
              rx="4"
              fill={inWin1 ? 'var(--accent-soft)' : inWin2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={inWin1 ? 'var(--accent)' : inWin2 ? 'var(--ok)' : 'var(--border)'}
            />
            <text
              x={x + 13.5}
              y="97"
              textAnchor="middle"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fontWeight="700"
              fill={inWin1 ? 'var(--accent)' : inWin2 ? 'var(--ok)' : 'var(--text-secondary)'}
            >
              {p}
            </text>
          </g>
        );
      })}

      {/* Brackets */}
      <path d="M 57 110 L 57 120 L 208 120 L 208 110" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="132" y="135" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Δ=5 at t₁ → W = &#123;1,5,6,7&#125; (4 pgs)
      </text>

      <path d="M 212 110 L 212 120 L 363 120 L 363 110" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="287" y="150" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Δ=5 at t₂ → W = &#123;1,2,5,6,7&#125; (5 pgs)
      </text>

      {/* Principle box */}
      <rect x="26" y="166" width="342" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="197" y="185" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        The Fundamental Admission Rule
      </text>
      <text x="197" y="203" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Healthy: Σ WSSᵢ ≤ Physical RAM
      </text>
      <text x="197" y="220" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Thrashing: Σ WSSᵢ &gt; Physical RAM
      </text>
      <text x="197" y="234" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Every process evicts pages another runnable process needs NOW!
      </text>

      {/* Right: Thrashing Cliff Curve */}
      <rect x="396" y="10" width="412" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="602" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        2. The Non-Linear Thrashing Cliff
      </text>

      {/* Axes */}
      <line x1="444" y1="210" x2="788" y2="210" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="444" y1="54" x2="444" y2="210" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="616" y="232" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Σ Active Working Set Size (Multiprogramming Degree) →
      </text>
      <text
        x="418"
        y="134"
        textAnchor="middle"
        fontSize="9.5"
        fill="var(--text-muted)"
        transform="rotate(-90 418 134)"
      >
        Useful CPU %
      </text>

      {/* RAM Capacity vertical dashed line */}
      <line x1="654" y1="54" x2="654" y2="210" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="654" y="49" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Σ WSS = Physical RAM
      </text>

      {/* Thrashing zone shading */}
      <rect x="654" y="56" width="132" height="153" fill="var(--danger-soft)" opacity="0.65" />

      {/* Utilization Curve */}
      <path
        d="M 448 202 C 502 118, 568 74, 642 68 C 654 68, 664 78, 676 168 C 686 198, 728 204, 780 206"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3.2"
      />
      <circle cx="642" cy="68" r="5" fill="var(--ok)" />
      <text x="556" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Healthy Saturation (~95%)
      </text>
      <text x="720" y="122" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        THRASHING!
      </text>
      <text x="720" y="139" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Useful CPU → 0%
      </text>
      <text x="720" y="154" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        100% I/O wait &amp;
      </text>
      <text x="720" y="169" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        refault livelock
      </text>
    </svg>
  );
}

function LinuxWatermarksAndCgroupSvg() {
  return (
    <svg
      viewBox="0 0 820 260"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Linux zone watermarks WMARK_HIGH, WMARK_LOW waking async kswapd, WMARK_MIN triggering synchronous direct reclaim and OOM killer, alongside cgroup v2 memory.high throttling versus memory.max hard cap"
    >
      {/* Left: Linux Zone Watermark Ladder */}
      <rect x="12" y="10" width="438" height="240" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="231" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        1. Node/Zone Watermarks (Free Pages Dropping ↓)
      </text>

      <rect x="26" y="44" width="102" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="77" y="70" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">&gt; WMARK_HIGH</text>
      <text x="140" y="62" fontSize="9.8" fontWeight="700" fill="var(--ok)">Fast Path (kswapd sleeps)</text>
      <text x="140" y="78" fontSize="8.8" fill="var(--text-secondary)">Allocations succeed locklessly from PCP/buddy.</text>

      <rect x="26" y="94" width="102" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="77" y="120" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">&lt; WMARK_LOW</text>
      <text x="140" y="112" fontSize="9.8" fontWeight="700" fill="var(--warn)">Wake kswapd (Async Reclaim)</text>
      <text x="140" y="128" fontSize="8.8" fill="var(--text-secondary)">Background scan reclaims until free ≥ HIGH; zero app stall!</text>

      <rect x="26" y="144" width="102" height="44" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="77" y="170" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">&lt; WMARK_MIN</text>
      <text x="140" y="162" fontSize="9.8" fontWeight="700" fill="var(--danger)">DIRECT RECLAIM (Sync App Stall!)</text>
      <text x="140" y="178" fontSize="8.8" fill="var(--text-secondary)">Thread stalls in try_to_free_pages(); none freed → OOM!</text>

      <rect x="26" y="196" width="410" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="231" y="213" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Below WMARK_MIN: Emergency Reserve (PF_MEMALLOC)
      </text>
      <text x="231" y="229" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Reserved for reclaim/writeback (PF_MEMALLOC) so freeing RAM never deadlocks!
      </text>

      {/* Right: cgroup v2 Container Limits */}
      <rect x="464" y="10" width="344" height="240" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="636" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. Container Limits: cgroup v2 Controls
      </text>

      <rect x="480" y="44" width="312" height="46" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="494" y="63" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        memory.max  (Hard Cap · K8s limits.memory)
      </text>
      <text x="494" y="79" fontSize="8.6" fill="var(--text-secondary)">
        Cannot exceed: sync reclaim → cgroup OOMKill (exit 137)!
      </text>

      <rect x="480" y="100" width="312" height="54" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="494" y="119" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        memory.high (Soft Throttle &amp; Reclaim)
      </text>
      <text x="494" y="135" fontSize="8.6" fill="var(--text-secondary)">
        Exceeding triggers aggressive reclaim &amp; throttles task CPU,
      </text>
      <text x="494" y="147" fontSize="8.6" fill="var(--text-secondary)">
        protecting sibling pods without immediately OOM-killing!
      </text>

      <rect x="480" y="164" width="312" height="74" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="494" y="183" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        memory.low / memory.min (Protection)
      </text>
      <text x="494" y="200" fontSize="8.6" fill="var(--text-secondary)">
        Shields a critical service’s working set from host-wide
      </text>
      <text x="494" y="214" fontSize="8.6" fill="var(--text-secondary)">
        reclaim so a noisy batch container cannot evict its hot
      </text>
      <text x="494" y="228" fontSize="8.6" fill="var(--text-secondary)">
        database cache! (Maps to K8s QoS / Meta workload tiers.)
      </text>
    </svg>
  );
}

function SwapPteAndZramSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Reclaim paths contrasting clean file-backed pages dropped for free versus anonymous heap pages encoded into P=0 Swap PTEs and routed into zram or zswap writeback to NVMe"
    >
      <defs>
        <marker id="swArrAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="swArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="swArrPurp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: File-Backed vs Anonymous Reclaim */}
      <rect x="12" y="10" width="388" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        1. File-Backed vs. Anonymous Reclaim &amp; Swap PTE
      </text>

      {/* File-backed */}
      <rect x="24" y="40" width="364" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="36" y="58" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        File-Backed Page (.text / Page Cache, Ch 6)
      </text>
      <text x="36" y="75" fontSize="8.8" fill="var(--text-secondary)">
        Clean (D=0) → DROP FOR FREE! (Disk already holds a copy; 0 write I/O)
      </text>

      {/* Anonymous */}
      <rect x="24" y="98" width="364" height="106" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="36" y="116" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Anonymous Page (Heap / Stack — No Backing File!)
      </text>
      <text x="36" y="132" fontSize="8.7" fill="var(--text-secondary)">
        Must save to swap &amp; overwrite leaf PTE with P=0 Swap Entry (0 extra RAM!):
      </text>

      {/* Mini Swap PTE Bitfield */}
      <rect x="36" y="142" width="234" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="153" y="160" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        [63:8] Swap Offset + Swap Type
      </text>
      <rect x="274" y="142" width="52" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="300" y="160" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">[7:1]</text>
      <rect x="330" y="142" width="46" height="28" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="353" y="160" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">P=0</text>

      <text x="36" y="191" fontSize="8.5" fill="var(--text-muted)">
        Next access traps #PF(P=0) → do_swap_page() reads bits [63:1] to restore!
      </text>

      {/* Arrow into right panel */}
      <path d="M 402 145 L 424 145" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#swArrAcc)" />

      {/* Right: zram vs zswap Pipeline */}
      <rect x="428" y="10" width="380" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="618" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        2. Modern Compressed Swap: zram vs. zswap
      </text>

      {/* Path A: zram */}
      <rect x="442" y="42" width="352" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="454" y="59" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        zram (/dev/zram0 — In-RAM Compressed Block Device)
      </text>
      <rect x="454" y="68" width="96" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="502" y="89" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">4 KiB Anon</text>
      <path d="M 550 85 L 574 85" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#swArrOk)" />
      <rect x="576" y="68" width="206" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="679" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">zstd/lz4 (~1.4 KiB in RAM)</text>
      <text x="679" y="96" textAnchor="middle" fontSize="8" fill="var(--text-muted)">~2–6 µs · 0 flash wear (no disk)</text>

      {/* Path B: zswap */}
      <rect x="442" y="124" width="352" height="80" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="454" y="141" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        zswap (Compressed Write-Back Front Cache → NVMe)
      </text>
      <rect x="454" y="150" width="76" height="42" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="492" y="175" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">4K Anon</text>
      <path d="M 530 171 L 550 171" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#swArrPurp)" />
      <rect x="552" y="150" width="122" height="42" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="613" y="167" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">zsmalloc RAM Pool</text>
      <text x="613" y="182" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">~3× compress · LRU</text>
      <path d="M 674 171 L 696 171" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#swArrPurp)" />
      <rect x="698" y="150" width="84" height="42" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="740" y="167" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">NVMe Swap</text>
      <text x="740" y="182" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">Cold spill only</text>
    </svg>
  );
}

function MglruForwardWalkSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparing legacy Linux reverse-map rmap random pointer chasing against Linux 6.1+ MGLRU sequential forward PTE walks across 4 age generations"
    >
      <defs>
        <marker id="mgArrDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="mgArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Legacy rmap chasing */}
      <rect x="12" y="10" width="380" height="178" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="202" y="29" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Legacy (&lt; 6.1): Reverse-Map (rmap) Pointer Chasing
      </text>

      <rect x="26" y="42" width="102" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="77" y="58" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Inactive LRU</text>
      <text x="77" y="71" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">struct page</text>
      <path d="M 128 60 L 152 60" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#mgArrDanger)" />

      <rect x="154" y="42" width="96" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="202" y="58" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">anon_vma</text>
      <text x="202" y="71" textAnchor="middle" fontSize="8" fill="var(--text-muted)">lock + interval</text>
      <path d="M 250 60 L 274 60" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#mgArrDanger)" />

      <rect x="276" y="42" width="102" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="327" y="58" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Random PTEs</text>
      <text x="327" y="71" textAnchor="middle" fontSize="8" fill="var(--text-muted)">L3 cache misses!</text>

      <rect x="26" y="92" width="352" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="38" y="110" fontSize="8.9" fill="var(--text-secondary)">
        • Only <tspan fontWeight="700" fill="var(--danger)">2 buckets</tspan> (Active / Inactive) — coarse hot vs. warm split.
      </text>
      <text x="38" y="128" fontSize="8.9" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)">folio_referenced()</tspan> chases random pointers per page to poll PTE.A!
      </text>
      <text x="38" y="146" fontSize="8.9" fill="var(--text-secondary)">
        • kswapd burns CPU on L3/DRAM pointer-chase stalls under pressure.
      </text>
      <text x="38" y="164" fontSize="8.5" fill="var(--text-muted)">
        • Static swappiness heuristic struggles with shifting anon/file mixes.
      </text>

      {/* Right: MGLRU Forward PTE Walk + 4 Generations */}
      <rect x="408" y="10" width="400" height="178" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="608" y="29" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Linux 6.1+ MGLRU: Sequential Forward Walk + 4 Generations
      </text>

      <rect x="422" y="42" width="372" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="434" y="58" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        1. Forward Sweep of Active mm_struct Leaf PT (512 contiguous PTEs!):
      </text>
      <text x="434" y="73" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [PTE 0 | PTE 1 | PTE 2 | ... | PTE 511]  → Linear L1 prefetcher bliss!
      </text>

      {/* 4 Generation Boxes */}
      <text x="422" y="99" fontSize="8.6" fontWeight="700" fill="var(--text)">
        2. 4-Gen Aging (Proportional-Integral-Derivative PID controller):
      </text>
      {[
        { x: 422, label: 'Gen 3 (max_seq)', sub: 'Youngest / Hot', bg: 'var(--ok-soft)', border: 'var(--ok)', text: 'var(--ok)' },
        { x: 517, label: 'Gen 2', sub: 'Warm', bg: 'var(--accent-soft)', border: 'var(--accent)', text: 'var(--accent)' },
        { x: 612, label: 'Gen 1', sub: 'Cooling', bg: 'var(--warn-soft)', border: 'var(--warn)', text: 'var(--warn)' },
        { x: 707, label: 'Gen 0 (min_seq)', sub: 'EVICT FIRST', bg: 'var(--danger-soft)', border: 'var(--danger)', text: 'var(--danger)' },
      ].map((g, idx) => (
        <g key={g.label}>
          <rect x={g.x} y="107" width="86" height="44" rx="5" fill={g.bg} stroke={g.border} strokeWidth="1.3" />
          <text x={g.x + 43} y="125" textAnchor="middle" fontSize="8.3" fontWeight="700" fill={g.text}>{g.label}</text>
          <text x={g.x + 43} y="141" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">{g.sub}</text>
          {idx < 3 && <path d={`M ${g.x + 86} 129 L ${g.x + 95} 129`} stroke="var(--ok)" strokeWidth="1.4" markerEnd="url(#mgArrOk)" />}
        </g>
      ))}
      <text x="608" y="172" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Bloom filter skips cold PT subtrees; -40% kswapd CPU &amp; -85% OOM kills (Google fleet)!
      </text>
    </svg>
  );
}

function S3FifoQueuesSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="S3-FIFO eviction algorithm showing Small 10 percent FIFO queue filtering one-hit scans, Main 90 percent FIFO queue for reusable pages, and Ghost metadata queue routing refaults directly to Main"
    >
      <defs>
        <marker id="s3Acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="s3Ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="s3Warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="s3Danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top banner: Lock-free Hit Path */}
      <rect x="12" y="10" width="796" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="410" y="25" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Hit Fast Path (ZERO List Locks / ZERO Pointer Re-Linking!):  page.freq = min(page.freq + 1, 3)
      </text>
      <text x="410" y="39" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Just a 2-bit saturating counter → 6× higher multi-core throughput than mutex-locked LRU!
      </text>

      {/* Incoming Miss */}
      <rect x="12" y="96" width="114" height="66" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="69" y="117" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">New Miss</text>
      <text x="69" y="134" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">Check Ghost?</text>
      <text x="69" y="150" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">(miss insert)</text>

      {/* Path 1: Not in Ghost -> Small FIFO (10%) */}
      <path d="M 126 112 L 184 82" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#s3Warn)" />
      <text x="150" y="84" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--warn)">Not in Ghost</text>

      <rect x="186" y="58" width="234" height="66" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="303" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Small FIFO Queue (10% RAM)
      </text>
      <text x="303" y="93" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Tail → [S3 f=0] [H1 f=2] [S1 f=0] → Head
      </text>
      <text x="303" y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Filters one-hit scans before touching Main!
      </text>

      {/* Small Eviction Branch A: freq >= 1 -> Promote to Main */}
      <path d="M 303 124 L 303 156" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#s3Ok)" />
      <text x="364" y="144" fontSize="8.4" fontWeight="700" fill="var(--ok)">freq ≥ 1 → reset f=0, promote!</text>

      {/* Small Eviction Branch B: freq == 0 -> Evict & Record in Ghost */}
      <path d="M 420 91 L 520 91" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#s3Danger)" />
      <text x="470" y="83" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">freq == 0</text>
      <text x="470" y="106" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">Evict data!</text>

      {/* Ghost FIFO (Metadata Only) */}
      <rect x="522" y="58" width="286" height="66" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="665" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Ghost FIFO (Metadata / Keys Only · 0 Data)
      </text>
      <text x="665" y="93" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        [id_S1] [id_H9] [id_C4] ...
      </text>
      <text x="665" y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Tracks recently evicted Small keys to detect refaults!
      </text>

      {/* Ghost Hit bypass arrow */}
      <path d="M 126 146 L 184 186" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#s3Ok)" />
      <text x="148" y="182" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">In Ghost!</text>

      {/* Main FIFO (90% RAM) */}
      <rect x="186" y="158" width="464" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="418" y="177" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Main FIFO Queue (90% RAM · Protected Hot Working Set)
      </text>
      <text x="418" y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Tail → [H4 f=3] [H2 f=1] [H1 f=2] [C7 f=0] → Head (Clock-like Reinsertion)
      </text>
      <text x="418" y="216" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        On Main head eviction: if freq &gt; 0 → decrement freq &amp; re-insert at Tail; if freq == 0 → EVICT!
      </text>

      {/* Main Evict Output */}
      <path d="M 650 194 L 704 194" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#s3Danger)" />
      <rect x="706" y="168" width="102" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="757" y="191" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">Evict Victim</text>
      <text x="757" y="207" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">(freq == 0)</text>

      <text x="410" y="253" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Evaluated on 6,594 production traces (Yang et al., SOSP 2023): beats LRU, ARC, 2Q &amp; LIRS with simple lock-free FIFO arrays!
      </text>
    </svg>
  );
}

const PSI_OOMD_CODE = `# 1. Live Kernel Pressure Stall Information (/proc/pressure/memory)
some avg10=18.42 avg60=12.10 avg300=4.55 total=91840211   # >=1 runnable task stalled on RAM
full avg10=11.80 avg60=6.95  avg300=2.10 total=48291004   # ALL runnable tasks stalled! (thrashing)

# 2. Per-Container PSI Inside cgroup v2 (/sys/fs/cgroup/app.service/memory.pressure)
some avg10=42.15 avg60=35.80 avg300=12.40 total=184029100
full avg10=31.60 avg60=24.10 avg300=8.90  total=112049821

# 3. Meta's systemd-oomd Policy (/etc/systemd/oomd.conf & unit drop-in)
[OOM]
DefaultMemoryPressureDurationSec=20s
# Per-unit cgroup v2 policy:
#   ManagedOOMMemoryPressure=kill
#   ManagedOOMMemoryPressureLimit=60%
# -> Kills offending cgroup cleanly in seconds BEFORE host livelocks for 10+ minutes!`;

export const pageReplacementAndReclaimTopic: Topic = {
  id: 'page-replacement-and-reclaim',
  number: '4.4',
  title: 'Page Replacement, Swapping, and Memory Pressure',
  summary:
    'Bélády’s MIN, FIFO anomaly, LRU scan pollution & Clock, Denning’s Working Set & thrashing cliff, Linux zone watermarks & direct reclaim, swap PTEs / zram / zswap, Linux 6.1+ MGLRU, PSI + systemd-oomd, and S3-FIFO (SOSP 2023).',
  status: 'ready',
  sections: [
    {
      id: 'classical-page-replacement-concept',
      number: '4.4.1',
      title: 'Bélády’s MIN, FIFO Anomaly, LRU Scan Pollution & Clock',
      depth: 'concept',
      summary:
        'Why optimal replacement is unimplementable, why FIFO fails non-monotonically, why pure LRU collapses under sequential scans, and how Clock approximates recency using one hardware PTE bit.',
      prerequisites: ['Section 4.1.3 (PTE Accessed & Dirty Bits)'],
      terms: ['Bélády MIN', 'FIFO', 'Bélády anomaly', 'LRU', 'scan pollution', 'Clock algorithm', 'Second-Chance', 'PTE.A'],
      slides: [
        {
          id: 'why-replacement-and-belady-min',
          title: 'Why Page Replacement Exists, Bélády’s MIN & Sleator–Tarjan Competitive Bound',
          subtitle: 'When DRAM is full, the OS picks a victim frame — Bélády’s MIN sets the offline optimum, and Sleator & Tarjan (1985) prove how close online LRU gets.',
          tag: 'Optimal & Competitive Bounds',
          fragments: 1,
          takeaway: 'Bélády’s MIN minimizes faults offline; Sleator & Tarjan (1985) proved k-frame LRU is k-competitive vs. k-frame OPT — and ≤ k/(k−h+1) competitive with h < k frames.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0} focusMode="highlight">
                <BeladyMinTableSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', borderLeft: '3px solid var(--purple)' }}>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong style={{ color: 'var(--purple)' }}>Sleator &amp; Tarjan (1985) Competitive Paging Proof Sketch:</strong>{' '}
                    Partition any request stream into phases with <span className="mono">k</span> distinct pages. Online LRU
                    suffers <span className="mono">≤ k</span> faults per phase while offline OPT (with <span className="mono">h ≤ k</span>{' '}
                    frames) suffers <span className="mono">≥ k − h + 1</span> faults ⇒{' '}
                    <strong className="mono">Faults_LRU(k) ≤ [k / (k − h + 1)] · Faults_OPT(h) + c</strong>. For <span className="mono">h = k</span>,
                    LRU is <strong>k-competitive</strong> (worst-case tight for any deterministic online policy); with 2× RAM (<span className="mono">k = 2h</span>), LRU is{' '}
                    <strong>≤ 2× OPT</strong>!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['page replacement', 'victim frame', 'Bélády MIN', 'OPT', 'Sleator-Tarjan', 'k-competitive'],
          notes: (
            <>
              <p>
                Virtual memory lets processes map far more address space than fits in physical DRAM. While free
                physical frames remain, every page fault simply grabs a free frame. Once physical RAM fills up,
                however, every new fault forces the kernel to run a <strong>page replacement policy</strong> to
                select a <strong>victim frame</strong>:
              </p>
              <ul>
                <li>
                  <strong>If the victim is clean (<code>PTE.D = 0</code>):</strong> Its contents already match
                  disk (or a read-only binary), so the OS can drop and reuse the frame immediately with zero
                  write I/O.
                </li>
                <li>
                  <strong>If the victim is dirty (<code>PTE.D = 1</code>):</strong> The OS must first write its
                  modified 4 KiB contents back to disk or swap before handing the frame to the incoming page.
                </li>
              </ul>
              <p>
                In 1966, Laszlo Bélády proved the <strong>MIN (OPT)</strong> algorithm: always evict the
                resident page that will not be referenced again for the <em>longest time in the future</em>. On
                the 12-access stream <code>1,2,3,4,1,2,5,1,2,3,4,5</code> with 3 frames, MIN suffers only{' '}
                <strong>7 faults</strong> (5 unavoidable cold misses + 2 capacity misses). Sleator &amp; Tarjan
                (1985) formalized online paging via <strong>competitive analysis</strong>: any deterministic online
                algorithm with <code>k</code> frames can be forced to incur <code>k×</code> OPT’s faults on a
                worst-case cyclic loop of <code>k+1</code> pages, and LRU achieves this exact optimal{' '}
                <code>k</code>-competitive ratio — plus <strong>resource augmentation</strong> proves <code>2×</code>{' '}
                RAM makes LRU within <code>2×</code> of an omniscient oracle!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Study of Replacement Algorithms for Virtual-Storage Computer',
              authors: 'Laszlo A. Bélády',
              venue: 'IBM Systems Journal',
              year: 1966,
            },
            {
              label: 'Amortized Efficiency of List Update and Paging Rules',
              authors: 'Daniel D. Sleator & Robert E. Tarjan',
              venue: 'Communications of the ACM (CACM)',
              year: 1985,
            },
            {
              label: 'The Working Set Model for Program Behavior',
              authors: 'Peter J. Denning',
              venue: 'Communications of the ACM (CACM)',
              year: 1968,
            },
          ],
        },
        {
          id: 'fifo-and-belady-anomaly',
          title: 'FIFO & Bélády’s Anomaly: When More RAM Causes More Faults',
          subtitle: 'First-In First-Out ignores page popularity completely — and on 1,2,3,4,1,2,5,1,2,3,4,5, expanding from 3 frames to 4 frames paradoxically increases faults from 9 to 10.',
          tag: 'Worked Counterexample',
          fragments: 1,
          takeaway: 'FIFO violates Mattson’s Inclusion (Stack) Property, so adding more physical frames can paradoxically cause MORE page faults (Bélády’s Anomaly).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Fragment index={0} focusMode="highlight">
                <FifoBeladyAnomalySvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box mono" style={{ padding: '0.45rem 0.75rem', background: 'var(--bg-subtle)', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--danger)' }}>Why FIFO Breaks Inclusion:</strong> at t=7, 3-frame FIFO holds{' '}
                  <code>&#123;5,1,2&#125;</code> while 4-frame FIFO holds <code>&#123;5,1,3,4&#125;</code> — page <code>2</code> is missing from the larger cache!
                </div>
              </Fragment>
            </div>
          ),
          terms: ['FIFO', 'Bélády anomaly', 'stack property', 'inclusion property'],
          notes: (
            <>
              <p>
                The simplest online replacement policy is <strong>FIFO (First-In, First-Out)</strong>: keep
                resident pages in a queue and always evict the page that entered RAM earliest, completely
                ignoring how frequently or recently it has been used.
              </p>
              <p>
                Inspect the worked comparison above on <code>1,2,3,4,1,2,5,1,2,3,4,5</code>:
              </p>
              <ul>
                <li>
                  <strong>With 3 frames (9 faults):</strong> Pages <code>1</code> and <code>2</code> get evicted
                  early and freshly reloaded at <code>t=4,5</code>, so when <code>5</code> arrives at{' '}
                  <code>t=6</code>, <code>1</code> and <code>2</code> survive in RAM — scoring hits at{' '}
                  <code>t=7,8</code> and keeping <code>5</code> alive for a hit at <code>t=11</code>.
                </li>
                <li>
                  <strong>With 4 frames (10 faults!):</strong> Pages <code>1</code> and <code>2</code> stay in
                  RAM from <code>t=0,1</code> (scoring hits at <code>t=4,5</code>), which leaves them as the{' '}
                  <em>oldest</em> entries right when <code>5</code> arrives at <code>t=6</code>. Evicting{' '}
                  <code>1</code> right before <code>t=7</code> triggers a 6-fault domino storm from{' '}
                  <code>t=6</code> through <code>t=11</code>!
                </li>
              </ul>
              <Callout kind="invariant" title="Why MIN & LRU Never Suffer Bélády’s Anomaly">
                MIN and LRU satisfy Mattson’s <strong>Inclusion (Stack) Property</strong>: at every step, the
                set of pages resident in a cache of size <code>k</code> is always a strict subset of the pages
                resident in a cache of size <code>k + 1</code>. Therefore more frames can <em>never</em> cause
                more faults. FIFO breaks the inclusion property (at <code>t=7</code>, 3-frame FIFO holds{' '}
                <code>&#123;5,1,2&#125;</code> while 4-frame FIFO holds <code>&#123;5,1,3,4&#125;</code> — page{' '}
                <code>2</code> is missing from the larger cache!).
              </Callout>
            </>
          ),
        },
        {
          id: 'lru-and-scan-pollution',
          title: 'LRU & Why Sequential Scans Destroy Pure LRU',
          subtitle: 'Least Recently Used exploits temporal locality and obeys the Stack Property — yet a single sequential backup scan wipes out an entire hot database working set.',
          tag: 'Trace Comparison',
          takeaway: 'Pure LRU suffers catastrophic scan pollution and unscalable hit-time locking; never promote a page to the protected hot tier on its first touch.',
          visual: (
            <StateTrace
              title="Sequential Scan [S1, S2, S3] Hitting a Hot Working Set [H1, H2]"
              columns={['Cache Structure', 'Resident Pages (Hot → Cold)', 'Event']}
              steps={[
                {
                  label: '1. Steady state',
                  summary: 'Hot database index pages H1 and H2 are repeatedly accessed; cold page C0 sits at the LRU tail.',
                  status: 'ok',
                  state: {
                    'Pure LRU (3 frames)': '[H1, H2, C0]',
                    '2-Tier Scan-Resistant (Hot=2, Probation=1)': 'Hot=[H1, H2] | Prob=[C0]',
                    'Next Access': 'Backup starts reading sequential S1',
                  },
                },
                {
                  label: '2. Scan reads S1',
                  summary: 'S1 enters pure LRU at the MRU head (pushing H1/H2 toward eviction!). In 2-tier, S1 enters Probation only.',
                  status: 'normal',
                  state: {
                    'Pure LRU (3 frames)': '[S1, H1, H2]  (evicted C0)',
                    '2-Tier Scan-Resistant (Hot=2, Probation=1)': 'Hot=[H1, H2] | Prob=[S1]  (evicted C0)',
                    'Next Access': 'Backup reads sequential S2',
                  },
                },
                {
                  label: '3. Scan reads S2',
                  summary: 'Pure LRU evicts hot index page H2! 2-tier evicts one-hit S1 from Probation — Hot=[H1, H2] is UNTOUCHED!',
                  status: 'fault',
                  state: {
                    'Pure LRU (3 frames)': '[S2, S1, H1]  (EVICTED HOT H2!)',
                    '2-Tier Scan-Resistant (Hot=2, Probation=1)': 'Hot=[H1, H2] | Prob=[S2]  (evicted S1)',
                    'Next Access': 'Backup reads sequential S3',
                  },
                },
                {
                  label: '4. Scan reads S3',
                  summary: 'Pure LRU has now wiped BOTH H1 and H2 (100% database cache miss storm next query!). 2-tier kept 100% of the hot working set!',
                  status: 'fault',
                  state: {
                    'Pure LRU (3 frames)': '[S3, S2, S1]  (WIPED H1 & H2!)',
                    '2-Tier Scan-Resistant (Hot=2, Probation=1)': 'Hot=[H1, H2] | Prob=[S3]  (0 hot evictions!)',
                    'Next Access': 'Query hits H1, H2 → LRU suffers 2 major faults; 2-Tier gets 2 hits!',
                  },
                },
              ]}
            />
          ),
          terms: ['LRU', 'temporal locality', 'scan pollution', 'scan resistance', 'probation queue', 'Active/Inactive LRU'],
          notes: (
            <>
              <p>
                <strong>LRU (Least Recently Used)</strong> uses the past to predict the future via{' '}
                <strong>temporal locality</strong>: evict whichever page has gone untouched the longest. Unlike
                FIFO, LRU obeys the Stack Property (zero Bélády anomaly). However, pure LRU fails in production
                OS kernels for <strong>two fundamental reasons</strong>:
              </p>
              <ol>
                <li>
                  <strong>Catastrophic Scan Pollution:</strong> As traced above, a single sequential{' '}
                  <code>tar</code> backup or <code>pg_dump</code> streaming 100 GiB of cold once-read pages
                  through the MRU head flushes out the entire hot working set! Modern caches (2Q, ARC, Linux
                  2-list Active/Inactive LRU, MGLRU, S3-FIFO) treat newly faulted pages as{' '}
                  <em>guilty until proven reusable</em>, requiring a second reference before promoting them to
                  the protected hot tier.
                </li>
                <li>
                  <strong>Impossible Hit-Time Overhead:</strong> Exact LRU would require recording a timestamp
                  or relinking a doubly-linked list node on <em>every single 1 ns CPU memory access</em> — both
                  impossible in software and a brutal global lock bottleneck on multi-core CPUs.
                </li>
              </ol>
              <Callout kind="production" title="Why Databases Bypass or Hint OS Page Cache">
                Because sequential table scans pollute naive LRU page caches, Linux lets applications pass{' '}
                <code>posix_fadvise(fd, 0, 0, POSIX_FADV_DONTNEED)</code> or open files with{' '}
                <code>O_DIRECT</code> (bypassing the OS page cache, Ch 6 — used by PostgreSQL/InnoDB/RocksDB
                with their own scan-resistant buffer pool managers).
              </Callout>
            </>
          ),
        },
        {
          id: 'clock-second-chance-algorithm',
          title: 'The Clock (Second-Chance) Algorithm',
          subtitle: 'Approximate LRU in O(1) amortized work using a single hardware PTE.A (Accessed) bit — zero linked-list updates on normal memory reads and writes.',
          tag: 'Hardware-Assisted Policy',
          fragments: 1,
          takeaway: 'Clock lets the MMU set PTE.A=1 on hits for free and sweeps a circular hand lazily on eviction — sparing recently used pages once before evicting cold frames.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Fragment index={0} focusMode="highlight">
                <ClockAlgorithmSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.45rem 0.75rem', background: 'var(--bg-subtle)', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Enhanced Clock Priority:</strong>{' '}
                  <code>(A=0, D=0)</code> clean cold → evict immediately · <code>(A=0, D=1)</code> dirty cold → queue writeback · <code>A=1</code> → clear <code>A←0</code> &amp; advance.
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Clock algorithm', 'Second-Chance', 'PTE.A', 'PTE.D', 'WSClock', 'Enhanced Clock'],
          notes: (
            <>
              <p>
                Since an OS cannot run software on every memory access to maintain an exact LRU list, operating
                systems delegate tracking to the CPU’s MMU via a single bit in every Page-Table Entry:{' '}
                <strong><code>PTE.A</code> (Accessed / Reference bit)</strong>.
              </p>
              <ul>
                <li>
                  <strong>On every memory hit (fast path):</strong> Hardware automatically sets{' '}
                  <code>PTE.A = 1</code> without trapping to the OS or acquiring any lock.
                </li>
                <li>
                  <strong>On a page fault needing eviction (slow path):</strong> The OS arranges physical frames
                  in a conceptual ring and advances a <strong>Clock Hand</strong> pointer: if the frame under the
                  hand has <code>A = 1</code>, the OS clears <code>A ← 0</code> (granting it a{' '}
                  <em>second chance</em>) and advances; the first frame encountered with <code>A = 0</code> has
                  gone untouched since the hand’s previous sweep and is immediately evicted!
                </li>
              </ul>
              <p>
                In the worst case (every frame in RAM has <code>A = 1</code>), the hand makes one full sweep
                clearing all bits and evicts the starting frame — degrading gracefully to FIFO. Production
                variants like <strong>Enhanced Clock / WSClock</strong> also check the hardware{' '}
                <strong>Dirty bit (<code>PTE.D</code>)</strong>, strongly preferring clean{' '}
                <code>(A=0, D=0)</code> victims over dirty <code>(A=0, D=1)</code> victims so eviction doesn’t
                stall waiting on disk or swap writeback.
              </p>
            </>
          ),
        },
        {
          id: 'classical-replacement-check',
          title: 'Retrieval Check: Stepping the Clock Hand & Bélády’s Inclusion Property',
          subtitle: 'Trace a 3-frame Clock eviction sweep by hand and verify why LRU avoids Bélády’s Anomaly.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 3-frame circular Clock ring holds Frame 0 = Page A (A=1), Frame 1 = Page B (A=1), and Frame 2 = Page C (A=0). The Clock hand currently points at Frame 0 when a page fault arrives for Page D."
              prompt="Which page does the Clock hand evict, what are the A-bits of the surviving frames afterward, and why can pure LRU (unlike FIFO) never suffer Bélády’s Anomaly?"
              options={[
                {
                  id: 'a',
                  label: 'Evicts Page A at the hand immediately; LRU avoids anomalies via randomized tie-breaking',
                  detail: 'Clock grants Frame 0 a second chance because A=1 rather than evicting it immediately',
                },
                {
                  id: 'b',
                  label: 'Clears A→0 on A & B, evicts Page C (hand→F0); LRU obeys Mattson’s Inclusion Property',
                  detail: 'Hand sweeps F0 (1→0), F1 (1→0), evicts F2 (A=0); Inclusion guarantees adding RAM never increases faults',
                },
                {
                  id: 'c',
                  label: 'Clears A→0 on all frames and evicts Page A; LRU avoids anomalies by keeping dirty pages',
                  detail: 'Frame 2 already has A=0 so the hand stops at Frame 2 without completing a full circle',
                },
                {
                  id: 'd',
                  label: 'Evicts Page C leaving A=1 on Frames 0–1; FIFO fails only when RAM exceeds 8 frames',
                  detail: 'Clock must clear A=1→0 on every frame it passes so recently used frames age toward eviction; FIFO’s classic anomaly occurs at 3 vs. 4 frames',
                },
              ]}
              correctId="b"
              explanation="Starting at Frame 0: Page A has A=1 → clear A=0 (second chance) and advance to Frame 1. Page B has A=1 → clear A=0 (second chance) and advance to Frame 2. Page C has A=0 → EVICT Page C, load Page D into Frame 2 with A=1, and advance the hand to Frame 0! Meanwhile, LRU and MIN obey Mattson’s Inclusion (Stack) Property: at every timestamp, the pages held in a k-frame cache are always a strict subset of a (k+1)-frame cache, so adding frames can never cause more faults."
            />
          ),
          terms: ['Clock algorithm', 'PTE.A', 'Inclusion Property', 'Bélády anomaly', 'LRU'],
          notes: (
            <p>
              Notice how stepping the Clock hand naturally ages frames 0 and 1 to <code>A=0</code>: if neither
              Page A nor Page B is referenced before the next fault arrives, Page A will be evicted first on the
              next sweep — closely approximating LRU using just 1 hardware bit per PTE!
            </p>
          ),
        },
      ],
    },
    {
      id: 'watermarks-reclaim-swap-mechanism',
      number: '4.4.2',
      title: 'Working Set, Thrashing Cliff, Linux Watermarks & Swap / zram',
      depth: 'mechanism',
      summary:
        'Why memory over-subscription causes a non-linear thrashing collapse, how Linux’s high/low/min zone watermarks and cgroup v2 control reclaim, and how swap PTEs, zram, and zswap work.',
      prerequisites: ['Section 4.4.1 (Classical Replacement & Clock)', 'Section 4.1.3 (PTE Present=0 Bit Trick)'],
      terms: ['Working Set', 'thrashing', 'WMARK_HIGH', 'WMARK_LOW', 'WMARK_MIN', 'kswapd', 'direct reclaim', 'cgroup v2', 'OOM killer', 'swap PTE', 'zram', 'zswap'],
      slides: [
        {
          id: 'working-set-and-watermarks',
          title: 'Denning’s Working Set Model & The Thrashing Cliff',
          subtitle: 'When the sum of active working sets crosses physical DRAM capacity, useful CPU throughput collapses vertically into page-fault livelock.',
          tag: 'Systems Law',
          fragments: 1,
          takeaway: 'Keep Σ Working Set Size ≤ Physical RAM; crossing the boundary triggers a sharp non-linear thrashing cliff where useful CPU collapses toward 0%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Fragment index={0} focusMode="highlight">
                <WorkingSetThrashingSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box mono" style={{ padding: '0.45rem 0.75rem', background: 'var(--bg-subtle)', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--text)' }}>Measure Live WSS ≠ RSS:</strong>{' '}
                  <code>/proc/&lt;pid&gt;/clear_refs</code> + <code>smaps_rollup</code> (<code>Referenced:</code>) or Linux <code>/sys/kernel/mm/damon</code>.
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Working Set', 'W(t, Δ)', 'thrashing', 'multiprogramming degree'],
          notes: (
            <>
              <p>
                Peter Denning (1968) defined a process’s <strong>Working Set</strong>{' '}
                <code>W(t, Δ)</code> as the set of unique virtual pages referenced over the trailing window{' '}
                <code>Δ</code>. As long as <code>Σ W(t, Δ) ≤ Physical RAM</code>, adding runnable processes
                improves CPU utilization.
              </p>
              <p>
                The instant <code>Σ W(t, Δ) &gt; Physical RAM</code>, however, the system falls off a{' '}
                <strong>vertical cliff (thrashing)</strong>: every process’s page fault evicts a hot page that
                another runnable process needs milliseconds later. The scheduler sees idle CPUs waiting on I/O,
                admits even more work (in naive systems), and useful throughput collapses toward 0% while storage
                I/O saturates 100%!
              </p>
              <Callout kind="production" title="Estimating Working Set Size (WSS) on Linux">
                Do not confuse RSS with WSS! A process with 32 GiB of RSS might only actively touch 4 GiB inside
                a 60-second window (its true WSS). SREs estimate live WSS via Linux’s{' '}
                <code>/proc/&lt;pid&gt;/clear_refs</code> (clearing <code>PTE.A</code> bits and re-reading{' '}
                <code>Referenced:</code> in <code>smaps_rollup</code> after Δ seconds) or eBPF/DAMON{' '}
                (<code>/sys/kernel/mm/damon</code>, Data Access Monitor).
              </Callout>
            </>
          ),
        },
        {
          id: 'linux-zone-watermarks-and-cgroup',
          title: 'Linux Memory Reclaim: Zone Watermarks, kswapd, Direct Reclaim & cgroup v2',
          subtitle: 'How Linux’s three watermark thresholds separate invisible background reclaim from latency-destroying direct reclaim and container OOM kills.',
          tag: 'Reclaim Mechanics',
          fragments: 1,
          takeaway: 'Keep free RAM above WMARK_LOW so async kswapd reclaims silently; dropping below WMARK_MIN forces synchronous direct reclaim; cgroup v2 memory.high throttles before memory.max OOM-kills.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Fragment index={0} focusMode="highlight">
                <LinuxWatermarksAndCgroupSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.45rem 0.75rem', background: 'var(--bg-subtle)', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--warn)' }}>Rule:</strong> Keep <code>free &gt; WMARK_LOW</code> (async <code>kswapd</code>); below <code>WMARK_MIN</code> stalls app threads in <code>try_to_free_pages()</code>. In K8s/systemd, set <code>memory.high</code> &lt; <code>memory.max</code>.
                </div>
              </Fragment>
            </div>
          ),
          terms: ['WMARK_HIGH', 'WMARK_LOW', 'WMARK_MIN', 'kswapd', 'direct reclaim', 'PF_MEMALLOC', 'cgroup v2', 'memory.high', 'memory.max', 'vm.min_free_kbytes'],
          notes: (
            <>
              <h4>How Linux’s Three Zone Watermarks Manage Host Pressure</h4>
              <ul>
                <li>
                  <strong><code>WMARK_LOW</code> → Async <code>kswapd</code>:</strong> When free pages in a zone
                  (§4.3.2) dip below <code>low</code>, the allocator returns a page immediately to the caller{' '}
                  <em>without blocking</em> and wakes the per-NUMA-node <code>kswapd</code> daemon to reclaim
                  clean/cold pages in the background until free pages recover to <code>WMARK_HIGH</code>.
                </li>
                <li>
                  <strong><code>WMARK_MIN</code> → Synchronous Direct Reclaim:</strong> If allocation rate
                  outpaces <code>kswapd</code> and free pages drop below <code>min</code> (tuned via{' '}
                  <code>vm.min_free_kbytes</code>), the <em>allocating application thread itself</em> blocks
                  inside <code>try_to_free_pages()</code> — stalling request handling for milliseconds while
                  scanning LRUs and waiting on writeback! Pages below <code>min</code> are strictly reserved for
                  emergency kernel reclaim/writeback threads marked <code>PF_MEMALLOC</code> so freeing RAM
                  never deadlocks waiting for RAM.
                </li>
                <li>
                  <strong>OOM Killer (<code>mm/oom_kill.c</code>):</strong> Triggered only when direct reclaim
                  makes zero forward progress. Scores processes via <code>oom_badness()</code> (RSS + swap +
                  page-tables + <code>oom_score_adj</code>) and delivers uncatchable <code>SIGKILL</code>.
                </li>
                <li>
                  <strong>Container Isolation via <code>cgroup v2</code>:</strong> In Kubernetes/container fleets,
                  setting <code>memory.high</code> slightly below <code>memory.max</code> applies progressive
                  reclaim throttling to a leaking container (letting SRE alerts or graceful shedding react) before
                  hitting <code>memory.max</code> triggers an abrupt cgroup OOMKill (exit code 137).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'swap-ptes-zram-zswap',
          title: 'Swap PTEs, vm.swappiness & Compressed Memory (zram vs. zswap)',
          subtitle: 'Why clean file-backed pages drop for free while anonymous heap pages need Swap PTEs — and how zram/zswap compress RAM at microsecond speed.',
          tag: 'Swapping & Compression',
          fragments: 1,
          takeaway: 'Clean file pages drop for free; anonymous pages require swap encoded in P=0 PTE bits [63:1]; zram/zswap compress cold anon pages ~3× in RAM at ~2–6 µs instead of ms disk I/O.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0} focusMode="highlight">
                <SwapPteAndZramSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', borderLeft: '3px solid var(--accent)' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong style={{ color: 'var(--text)' }}>Tuning <code>vm.swappiness</code> (0..200):</strong>{' '}
                    Controls relative reclaim preference between anonymous heap and file page cache (default <code>60</code>;{' '}
                    <code>100</code> = equal; <code>&gt;100</code> favors compressing cold anonymous pages into fast{' '}
                    <strong>zram/zswap</strong> rather than evicting hot executable <code>.text</code> or DB page cache!).
                    In <code>zswap</code>, odd-sized compressed blobs are packed by <strong><code>zsmalloc</code></strong>{' '}
                    (a specialized slab allocator for variable-size compressed pages) and trimmed under pressure by a Linux 6.8+{' '}
                    <strong>shrinker</strong> (kernel cache-trimming callback).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['swap PTE', 'do_swap_page', 'vm.swappiness', 'zram', 'zswap', 'zsmalloc', 'shrinker', 'zstd'],
          notes: (
            <>
              <p>
                Walk through the diagram above: clean file-backed pages (<code>D=0</code>) are dropped for free with
                zero write I/O because disk already holds a copy, whereas evicted anonymous pages must be saved and
                their leaf PTE overwritten with <code>P=0</code>, encoding the swap offset and swap type inside bits{' '}
                <code>[63:8]</code> so the next access traps <code>#PF</code> and <code>do_swap_page()</code> locates
                the data. On the right, <strong><code>zram</code></strong> compresses 4 KiB pages via{' '}
                <code>zstd</code>/<code>lz4</code> (~1.4 KiB) in a RAM-backed block device in ~2–6 µs with zero disk
                wear, whereas <strong><code>zswap</code></strong> acts as a compressed <code>zsmalloc</code> write-back
                front cache in RAM that spills only cold pages to NVMe swap.
              </p>
              <p>
                <strong>Myth Buster — “Always set <code>swapoff</code> on production servers!”:</strong> Historically
                true when spinning HDDs turned a single swap-in into a 15 ms stall. On modern Linux with{' '}
                <strong>zram</strong> or <strong>zswap</strong>, disabling swap entirely is often{' '}
                <em>worse</em> for latency: without swap, the kernel is forbidden from reclaiming cold, never-used
                anonymous heap pages (e.g., startup initialization buffers) and is forced to thrash your hot
                executable code (<code>.text</code>) and hot file page cache instead!
              </p>
              <Callout kind="production" title="Meta’s Fleet Finding on zswap + swappiness">
                Meta’s production kernel team (Johannes Weiner et al.) showed that enabling <code>zswap</code> with
                <code>cgroup v2</code> memory limits allows cold anonymous pages to compress ~3× in RAM at
                microsecond latency — reclaiming 15–25% effective server capacity without hurting P99 request
                latency.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'mglru-psi-s3fifo-sota',
      number: '4.4.3',
      title: 'Linux 6.1+ MGLRU, PSI + systemd-oomd & S3-FIFO (SOSP 2023)',
      depth: 'sota',
      summary:
        'How Linux 6.1+ Multi-Gen LRU redesigns kernel page aging around forward page-table walks, how PSI + systemd-oomd prevent thrashing livelock, and why S3-FIFO outperforms LRU/ARC with three simple FIFO queues.',
      prerequisites: ['Section 4.4.2 (Zone Watermarks, Direct Reclaim & Swapping)'],
      terms: ['MGLRU', 'forward PTE walk', 'refault feedback', 'PSI', '/proc/pressure/memory', 'systemd-oomd', 'S3-FIFO'],
      slides: [
        {
          id: 'mglru-vs-legacy-lru',
          title: 'Linux 6.1+ Multi-Gen LRU (MGLRU) vs. Legacy 2-List Split LRU',
          subtitle: 'Replacing 20 years of expensive reverse-map (rmap) pointer chasing with sequential forward PTE walks, 4 age generations, and feedback control.',
          tag: 'Linux 6.1+ SOTA',
          fragments: 1,
          takeaway: 'MGLRU walks active process page tables forward (high spatial locality) across 4+ age generations, slashing kswapd CPU by ~40% and cutting low-memory OOM kills by ~85%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0} focusMode="highlight">
                <MglruForwardWalkSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Google Fleet Production Impact of MGLRU (Android / ChromeOS / Cloud, Linux 6.1)"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'kswapd CPU Overhead Reduction',
                      sublabel: 'Sequential forward PTE walks vs. random rmap pointer chasing',
                      value: 40,
                      displayValue: '-40% kswapd CPU',
                      tone: 'ok',
                    },
                    {
                      label: 'Low-Memory OOM Kills Reduction (ChromeOS)',
                      sublabel: 'Far better working-set discrimination across 4 generations',
                      value: 85,
                      displayValue: '-85% OOM kills',
                      tone: 'accent',
                    },
                    {
                      label: 'Cold App Launch Latency Reduction (Android)',
                      sublabel: 'Fewer hot executable/library pages wrongly evicted',
                      value: 18,
                      displayValue: '-18% launch latency',
                      tone: 'purple',
                    },
                  ]}
                  footnote="Enabled via /sys/kernel/mm/lru_gen/enabled (default enabled across Android, ChromeOS, Ubuntu, Fedora, and Google Cloud kernels)."
                />
              </Fragment>
            </div>
          ),
          terms: ['MGLRU', 'lru_gen', 'forward PTE walk', 'rmap', 'anon_vma', 'Bloom filter', 'refault distance', 'PID feedback controller'],
          notes: (
            <>
              <p>
                <strong>Why MGLRU’s forward page-table scan is an architectural breakthrough:</strong> Suppose a
                server has 256 GiB of RAM (67 million 4 KiB pages), of which 40 processes are actively running.
                Legacy Linux LRU popped candidate pages off a physical list and called{' '}
                <code>folio_referenced()</code> using <strong><code>rmap</code> (reverse mapping — locating every
                user PTE pointing to a physical frame via <code>anon_vma</code> interval-tree links)</strong>.
                Chasing those random pointers into scattered VMA and page-table frames caused severe L3 cache
                misses — often pinning 100% of a CPU core in <code>kswapd</code> just to check <code>PTE.A</code>!
              </p>
              <p>
                MGLRU (Yu Zhao, Google — merged Linux 6.1) flips the traversal direction: it iterates over the
                small set of <em>currently scheduled</em> <code>mm_struct</code>s and sweeps their leaf
                page-table pages sequentially (512 contiguous PTEs per 4 KiB page = linear hardware prefetcher
                bliss!). It uses a compact <strong>Bloom filter</strong> (a probabilistic bitset recording which
                page-table subtrees had recent accesses) so it skips cold page-table subtrees entirely, classifying
                each folio from <code>max_seq</code> (youngest) down to <code>min_seq</code> (eviction target).
                Finally, a <strong>PID (Proportional-Integral-Derivative — control-theory feedback, NOT Process
                ID!)</strong> loop monitors <strong>refault distance</strong> (how quickly evicted pages fault
                back in) to dynamically protect hot tiers from sequential scans.
              </p>
            </>
          ),
          references: [
            {
              label: 'Multi-Gen LRU (MGLRU) Design & Documentation',
              authors: 'Yu Zhao',
              venue: 'Linux Kernel 6.1 (Documentation/mm/multigen_lru.rst)',
              year: 2022,
            },
          ],
        },
        {
          id: 'psi-oomd-and-s3fifo',
          title: 'PSI (/proc/pressure/memory) & systemd-oomd Anti-Livelock',
          subtitle: 'Why the kernel OOM killer fires far too late during thrashing — and how Pressure Stall Information lets userspace kill runaway cgroups in seconds.',
          tag: 'Production SRE SOTA',
          takeaway: 'Free RAM % is meaningless on Linux; PSI tracks actual task stall percentages (some vs. full) so systemd-oomd kills thrashing cgroups before a 10-minute host freeze.',
          visual: (
            <CodeWalkthrough
              title="Linux PSI Memory Stall Telemetry & Meta’s systemd-oomd Policy"
              filename="psi_and_oomd.conf"
              language="bash"
              code={PSI_OOMD_CODE}
              steps={[
                {
                  title: 'Host PSI (/proc/pressure/memory): some vs. full stall percentages',
                  lines: [1, 2, 3],
                  tag: 'Linux 4.20+ PSI',
                  explanation:
                    'Free RAM % is a terrible health signal because Linux intentionally fills free RAM with page cache! PSI measures exact % of wall time over 10s/60s/300s where at least one ("some") or ALL ("full") runnable tasks are stalled waiting on memory reclaim, swap-in, or refaults.',
                },
                {
                  title: 'Per-container PSI inside cgroup v2 (memory.pressure)',
                  lines: [5, 6, 7],
                  tag: 'cgroup v2 Telemetry',
                  explanation:
                    'Every Kubernetes pod / systemd slice exposes its own memory.pressure file, isolating which exact cgroup is thrashing instead of guessing from host-wide averages.',
                },
                {
                  title: 'systemd-oomd: Killing thrashing cgroups BEFORE kernel livelock',
                  lines: [9, 10, 11, 12, 13, 14, 15],
                  tag: 'Meta Production',
                  explanation:
                    'The kernel OOM killer waits until literally ZERO pages can be reclaimed — so a thrashing host can hang in 99% refault livelock for 10+ minutes without ever triggering OOM! systemd-oomd watches cgroup v2 PSI and kills the offending cgroup cleanly within seconds.',
                },
              ]}
            />
          ),
          terms: ['PSI', 'some', 'full', 'memory.pressure', 'systemd-oomd', 'thrashing livelock'],
          notes: (
            <>
              <p>
                <strong>Why PSI + <code>systemd-oomd</code> changed fleet reliability at Meta, Google, and
                Kubernetes:</strong> Before PSI (Johannes Weiner, Linux 4.20), engineers struggled with{' '}
                <strong>thrashing livelock</strong>: a buggy microservice leaks memory slowly, pushing the host
                into continuous refaulting of its own <code>.text</code> pages off SSD. Because the kernel
                technically keeps reclaiming and re-reading pages forever, <code>try_to_free_pages()</code> never
                returns 0 — so the kernel OOM killer <em>never fires</em>, while SSH, healthchecks, and every
                co-located container freeze solid!
              </p>
              <p>
                PSI quantifies productivity loss directly: sustained <code>some &gt; 20%</code> signals direct
                reclaim hurting tail latency, while sustained <code>full &gt; 50%</code> means the machine is
                actively thrashing. Pairing PSI with <code>systemd-oomd</code> (or Kubernetes memory-QoS agents)
                sacrifices the single leaking cgroup cleanly in seconds, restoring host responsiveness.
              </p>
            </>
          ),
          references: [
            {
              label: 'PSI — Pressure Stall Information',
              authors: 'Johannes Weiner',
              venue: 'Linux Kernel 4.20+ (Documentation/accounting/psi.rst)',
              year: 2018,
            },
          ],
        },
        {
          id: 's3-fifo-eviction-sosp23',
          title: 'Modern Eviction Research: S3-FIFO (SOSP 2023) vs. OS Kernel Reclaim',
          subtitle: 'Transitioning from OS page reclaim (MGLRU) to user-space object caches: three static FIFOs beat LRU/ARC with zero hit-time list locks.',
          tag: 'SOSP 2023 Research',
          fragments: 1,
          takeaway: 'OS kernels use hardware PTE.A bits + MGLRU because memory hits cannot trap to software; user-space caches (explicit get/put) exploit S3-FIFO’s lock-free 2-bit counters for 6× multicore throughput.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.45rem 0.75rem', background: 'var(--bg-subtle)', borderLeft: '3px solid var(--teal)' }}>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                    <strong style={{ color: 'var(--teal)' }}>Kernel Reclaim (MGLRU/PSI) vs. User-Space Cache Eviction (S3-FIFO):</strong>{' '}
                    An OS kernel cannot intercept 1 ns RAM loads, so MGLRU polls hardware <code>PTE.A</code> bits asynchronously.
                    User-space caches (CDN, Redis, CacheLib) see every explicit <code>get(k)</code> call — making lock-free
                    2-bit hit counters on static FIFOs ideal!
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <S3FifoQueuesSvg />
              </Fragment>
            </div>
          ),
          terms: ['S3-FIFO', 'Small queue', 'Main queue', 'Ghost queue', 'scan resistance', 'SOSP 2023'],
          notes: (
            <>
              <p>
                <strong>S3-FIFO (Yang et al., ACM SOSP 2023):</strong> Evaluated across 6,594 real-world
                web, block, and key-value cache traces (Twitter, Meta, Alibaba, Microsoft Research), S3-FIFO
                challenged decades of wisdom around complex LRU/ARC/LIRS eviction policies by proving two key
                observations:
              </p>
              <ol>
                <li>
                  <strong>Most cached items are one-hit wonders:</strong> Placing new inserts into a small{' '}
                  <strong>10% Small FIFO</strong> lets sequential scans and single-use items evict quickly
                  without ever touching the protected <strong>90% Main FIFO</strong>! Only items hit at least
                  once (<code>freq ≥ 1</code>) promote to Main; cold evictions leave lightweight key-only entries
                  in the <strong>Ghost FIFO</strong> so items that refault shortly afterward bypass Small
                  straight into Main.
                </li>
                <li>
                  <strong>Zero hit-time list mutations = 6× multicore scalability:</strong> On a cache hit,
                  S3-FIFO never acquires a mutex or relinks doubly-linked list pointers — it only saturates a
                  2-bit frequency counter (<code>min(freq + 1, 3)</code>). On eviction from Main, items with{' '}
                  <code>freq &gt; 0</code> decrement and re-enter at the tail (just like a multi-bit Clock!).
                </li>
              </ol>
              <p>
                S3-FIFO has already seen rapid production adoption in systems including Meta’s CacheLib, Redpanda,
                and modern Rust/Go caching libraries.
              </p>
            </>
          ),
          references: [
            {
              label: 'FIFO queues are all you need for cache eviction (S3-FIFO)',
              authors: 'Juncheng Yang, Yazhuo Zhang, Ziyue Qiu, Yao Yue, K. V. Rashmi',
              venue: 'ACM SOSP',
              year: 2023,
            },
          ],
        },
        {
          id: 'reclaim-psi-check',
          title: 'Retrieval Check: Diagnosing Thrashing Livelock vs. Kernel OOM Killer',
          subtitle: 'Connect zone watermarks, direct reclaim, PSI full stalls, and systemd-oomd in a real outage.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 64 GiB Kubernetes node suddenly becomes completely unresponsive (SSH times out, p99 latency > 10 s, disk reads at 100%), yet dmesg shows ZERO kernel OOM killer messages. Checking telemetry right before freeze reveals: free RAM hovered at WMARK_MIN, direct reclaim spiked, and /proc/pressure/memory reported full avg10=78.5%."
              prompt="Why did the Linux kernel OOM killer NOT fire to save the node, and what mechanism prevents this failure mode?"
              options={[
                {
                  id: 'a',
                  label: 'The kernel OOM killer is disabled whenever kswapd runs in the background',
                  detail: 'kswapd runs continuously under pressure and does not disable OOM',
                },
                {
                  id: 'b',
                  label: 'Thrashing livelock makes tiny reclaim progress; PSI + systemd-oomd prevents it',
                  detail: 'Kernel OOM only fires on zero reclaim progress; systemd-oomd kills based on sustained PSI full stalls',
                },
                {
                  id: 'c',
                  label: 'MGLRU disables the OOM killer permanently in favor of zswap compression',
                  detail: 'MGLRU still invokes OOM when reclaim fails',
                },
                {
                  id: 'd',
                  label: 'Swap PTEs overflowed the 48-bit virtual address space across NUMA nodes',
                  detail: 'Non-present PTEs have 63 available bits and cannot overflow VA space',
                },
              ]}
              correctId="b"
              explanation="The kernel OOM killer is intentionally conservative: it only fires when direct reclaim fails to free ANY pages. Under thrashing livelock, the kernel repeatedly drops hot executable/file pages below WMARK_MIN only for tasks to immediately major-fault them back from disk — technically making reclaim progress while freezing the machine (PSI full = 78.5%). Deploying systemd-oomd monitoring cgroup v2 PSI memory.pressure kills the offending cgroup within seconds before the node hangs."
            />
          ),
          terms: ['thrashing livelock', 'direct reclaim', 'PSI full', 'systemd-oomd', 'OOM killer'],
          notes: (
            <p>
              In SRE dashboards, alert on <strong>PSI <code>memory.pressure</code> (<code>full avg60</code>)</strong>{' '}
              and <strong><code>pgsteal_direct</code> / <code>allocstall</code></strong> from{' '}
              <code>/proc/vmstat</code> — NOT raw “free memory %” (which is normally near 0% on a healthy Linux
              box utilizing page cache!).
            </p>
          ),
        },
      ],
    },
  ],
};
