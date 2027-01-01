import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { LsmCompactionLab } from './labs/LsmCompactionLab';

function RumConjectureSvg() {
  return (
    <svg
      viewBox="0 0 430 296"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="The RUM Conjecture triangle showing the fundamental tradeoff between Read, Update (Write), and Memory (Space) overhead across B+Trees, Leveled LSMs, and Size-Tiered LSMs"
    >
      {/* Top On-Canvas Legend defining RUM, RA, WA, SA */}
      <rect x="8" y="4" width="414" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="215" y="18.5" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-secondary)">
        RUM: Read Amp (RA) · Update/Write Amp (WA) · Memory/Space Amp (SA)
      </text>

      <polygon
        points="215,52 62,258 368,258"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      <circle cx="215" cy="52" r="10" fill="var(--accent)" />
      <text x="215" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        LOW READ OVERHEAD (RA)
      </text>
      <circle cx="62" cy="258" r="10" fill="var(--ok)" />
      <text x="86" y="282" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        LOW WRITE OVERHEAD (WA)
      </text>
      <circle cx="368" cy="258" r="10" fill="var(--purple)" />
      <text x="342" y="282" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        LOW SPACE OVERHEAD (SA)
      </text>

      <rect x="236" y="106" width="166" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="319" y="125" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        B+Tree (InnoDB / PG)
      </text>
      <text x="319" y="141" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Low RA · ~1.4× SA · HIGH WA
      </text>

      <rect x="18" y="182" width="174" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="105" y="201" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Size-Tiered LSM (Cassandra)
      </text>
      <text x="105" y="217" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        LOW WA · Higher RA · ~2× SA
      </text>

      <rect x="212" y="194" width="178" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="301" y="213" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Leveled LSM (RocksDB)
      </text>
      <text x="301" y="229" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ~1.11× SA · Bounded RA · Mid WA
      </text>
    </svg>
  );
}

function SizeTieredCompactionSvg() {
  return (
    <svg
      viewBox="0 0 860 284"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Size-Tiered Compaction merging T equal-sized SSTables into one larger run showing low write amplification and 2x transient space amplification"
    >
      <defs>
        <marker id="stcsArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Tier 0: 4 small 64 MiB SSTables */}
      <rect x="16" y="18" width="530" height="62" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="30" y="38" fontSize="10" fontWeight="700" fill="var(--warn)">
        TIER 0 (T = 4 SSTables × 64 MiB each · Overlapping Keys)
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={30 + i * 126} y="46" width="114" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
          <text x={87 + i * 126} y="62" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            Run {i + 1} (64 MiB)
          </text>
        </g>
      ))}

      {/* Arrow down Tier 0 -> Tier 1 */}
      <path d="M 280 80 L 280 106" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#stcsArr)" />
      <text x="394" y="98" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Merge all 4 once → 1× 256 MiB run (written ONCE!)
      </text>

      {/* Tier 1: 4 medium 256 MiB SSTables */}
      <rect x="16" y="110" width="530" height="66" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="30" y="130" fontSize="10" fontWeight="700" fill="var(--purple)">
        TIER 1 (Wait until T = 4 × 256 MiB runs accumulate · Overlapping!)
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={30 + i * 126} y="138" width="114" height="26" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x={87 + i * 126} y="155" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            Run {i + 1} (256 M)
          </text>
        </g>
      ))}

      {/* Arrow down Tier 1 -> Tier 2 */}
      <path d="M 280 176 L 280 202" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#stcsArr)" />
      <text x="394" y="194" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Merge all 4 once → 1× 1 GiB run
      </text>

      {/* Tier 2: Giant 1 GiB Run */}
      <rect x="16" y="206" width="530" height="62" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="30" y="226" fontSize="10" fontWeight="700" fill="var(--teal)">
        TIER 2 (1 GiB Sorted Run)
      </text>
      <rect x="30" y="234" width="500" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="280" y="250" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Giant Monolithic Sorted Run [k_min .. k_max] (1 GiB)
      </text>

      {/* Right Column: 2x Transient Space Spike Warning */}
      <rect x="564" y="18" width="280" height="250" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="704" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        The 2× Space Amplification Cliff
      </text>

      {/* Visual disk bar during major compaction */}
      <text x="580" y="68" fontSize="9" fontWeight="700" fill="var(--text)">
        During largest-tier merge (500 GB):
      </text>
      <rect x="580" y="76" width="248" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="580" y="76" width="124" height="24" rx="4" fill="var(--purple)" />
      <rect x="704" y="76" width="124" height="24" rx="4" fill="var(--danger)" />
      <text x="642" y="92" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="#ffffff">
        Old 500 GB
      </text>
      <text x="766" y="92" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="#ffffff">
        New 500 GB
      </text>

      <text x="580" y="122" fontSize="9" fill="var(--text-secondary)">
        Old runs cannot be deleted until the
      </text>
      <text x="580" y="136" fontSize="9" fill="var(--text-secondary)">
        new merged file finishes &amp; fsyncs!
      </text>
      <text x="580" y="155" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        ⇒ Must keep ≥ 50% disk FREE!
      </text>

      <rect x="580" y="172" width="248" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="592" y="191" fontSize="9" fontWeight="700" fill="var(--ok)">
        + Low WA: O(log_T(N/M)) (~4–10×)
      </text>
      <text x="592" y="210" fontSize="9" fontWeight="700" fill="var(--warn)">
        − Higher RA: up to T overlapping runs/tier
      </text>
      <text x="592" y="229" fontSize="9" fontWeight="700" fill="var(--danger)">
        − High SA: ~2.0× (transient + stale)
      </text>
      <text x="592" y="246" fontSize="8" fill="var(--text-muted)">
        Cassandra Size-Tiered (STCS), ScyllaDB, RocksDB Universal
      </text>
    </svg>
  );
}

function LeveledCompactionSvg() {
  const l3Labels = ['a–c', 'd–e', 'f–h', 'i–k', 'l–n', 'o–p', 'q–s', 't–u', 'v–w', 'x–z'];
  return (
    <svg
      viewBox="0 0 860 326"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Leveled Compaction with 10x size ratio per level showing non-overlapping sorted runs in L1 through L3, 1.11x space amplification, and 10x merge rewrite cost"
    >
      <defs>
        <marker id="lcsArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* L0 */}
      <rect x="16" y="10" width="546" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="28" y="27" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        L0 (~256 MiB · Overlapping Flushed SSTables)
      </text>
      {[
        { x: 28, txt: 'L0-1 [a..z]' },
        { x: 204, txt: 'L0-2 [a..z]' },
        { x: 380, txt: 'L0-3 [a..z]' },
      ].map((s) => (
        <g key={s.txt}>
          <rect x={s.x} y="35" width="168" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
          <text x={s.x + 84} y="51" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
            {s.txt}
          </text>
        </g>
      ))}

      {/* L1 (256 MiB, Disjoint) */}
      <rect x="16" y="78" width="546" height="60" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="28" y="96" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        L1 (256 MiB · Disjoint Sorted Runs)
      </text>
      {[
        { x: 28, txt: '[a..f]', pick: false },
        { x: 162, txt: '[g..m]', pick: true },
        { x: 296, txt: '[n..s]', pick: false },
        { x: 430, txt: '[t..z]', pick: false },
      ].map((s) => (
        <g key={s.txt}>
          <rect
            x={s.x}
            y="104"
            width="120"
            height="25"
            rx="4"
            fill={s.pick ? 'var(--purple-soft)' : 'var(--bg-elevated)'}
            stroke={s.pick ? 'var(--purple)' : 'var(--accent)'}
            strokeWidth={s.pick ? '2' : '1.2'}
          />
          <text x={s.x + 60} y="120" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            {s.txt}
          </text>
        </g>
      ))}

      {/* Merge fanout arrows from 1 L1 file [g..m] to overlapping L2 files */}
      <path d="M 222 129 L 154 166" fill="none" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#lcsArr)" />
      <path d="M 222 129 L 238 166" fill="none" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#lcsArr)" />
      <path d="M 222 129 L 322 166" fill="none" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#lcsArr)" />
      <rect x="330" y="141" width="220" height="20" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="440" y="155" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        1 L1 file overlaps ~10 L2 files!
      </text>

      {/* L2 (2.56 GiB, Disjoint, 10x L1) */}
      <rect x="16" y="168" width="546" height="62" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="28" y="186" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        L2 (2.56 GiB · 10× L1 · Disjoint)
      </text>
      {[
        { x: 28, txt: '[a..d]', hi: false },
        { x: 114, txt: '[e..h]', hi: true },
        { x: 200, txt: '[i..k]', hi: true },
        { x: 286, txt: '[l..n]', hi: true },
        { x: 372, txt: '[o..t]', hi: false },
        { x: 458, txt: '[u..z]', hi: false },
      ].map((s) => (
        <g key={s.txt}>
          <rect
            x={s.x}
            y="194"
            width="78"
            height="26"
            rx="4"
            fill={s.hi ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
            stroke={s.hi ? 'var(--warn)' : 'var(--purple)'}
            strokeWidth={s.hi ? '1.8' : '1.1'}
          />
          <text x={s.x + 39} y="211" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            {s.txt}
          </text>
        </g>
      ))}

      {/* L3 (25.6 GiB, Disjoint, 10x L2) */}
      <rect x="16" y="242" width="546" height="72" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="28" y="262" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        L3 (25.6 GiB · 10× L2 — Holds ~90% of Entire Database!)
      </text>
      {l3Labels.map((lbl, idx) => (
        <g key={lbl}>
          <rect
            x={28 + idx * 52}
            y="271"
            width="46"
            height="20"
            rx="3"
            fill="var(--bg-elevated)"
            stroke="var(--teal)"
          />
          <text
            x={51 + idx * 52}
            y="284"
            textAnchor="middle"
            fontSize="7.4"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            fill="var(--text)"
          >
            {lbl}
          </text>
        </g>
      ))}
      <text x="289" y="306" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        Non-overlapping 64 MiB SSTables sorted across full keyspace
      </text>

      {/* Right Column: Geometric Series Math */}
      <rect x="578" y="10" width="266" height="304" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="711" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Why RocksDB Uses T = 10
      </text>

      <rect x="592" y="52" width="238" height="76" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="604" y="72" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Tiny Space Amplification (~1.11×)
      </text>
      <text x="604" y="92" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        SA ≤ 1 + 1/10 + 1/100 + … = 1.11×
      </text>
      <text x="604" y="112" fontSize="8.3" fill="var(--text-secondary)">
        All upper levels combined are ≤ 11% of Lmax!
      </text>

      <rect x="592" y="140" width="238" height="74" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="604" y="160" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Bounded Read Amplification
      </text>
      <text x="604" y="180" fontSize="8.5" fill="var(--text-secondary)">
        Disjoint ranges ⇒ at most 1 SSTable per
      </text>
      <text x="604" y="196" fontSize="8.5" fill="var(--text-secondary)">
        level L1..Lk (plus L0), pruned by Bloom!
      </text>

      <rect x="592" y="226" width="238" height="74" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="604" y="246" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        Higher Write Amp (~10–30×)
      </text>
      <text x="604" y="266" fontSize="8.5" fill="var(--text-secondary)">
        Promoting 1 file from Lᵢ → Lᵢ₊₁ rewrites
      </text>
      <text x="604" y="282" fontSize="8.5" fill="var(--text-secondary)">
        ~T = 10 overlapping files per level.
      </text>
    </svg>
  );
}

function L0WriteStallSvg() {
  return (
    <svg
      viewBox="0 0 860 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="L0 write stall feedback loop in RocksDB showing MemTable flushes outpacing L0 to L1 compaction and triggering slowdown and full stop write stalls"
    >
      <defs>
        <marker id="stallArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Fast Ingress */}
      <rect x="16" y="24" width="176" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="104" y="48" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Write Burst (Ingress)
      </text>
      <text x="104" y="72" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        400 MB/s
      </text>
      <text x="104" y="92" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Fills 64 MiB MemTable
      </text>
      <text x="104" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        every ~160 ms →
      </text>
      <text x="104" y="128" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Flushes pile up in L0!
      </text>

      <path d="M 192 85 L 236 85" fill="none" stroke="var(--danger)" strokeWidth="2.5" markerEnd="url(#stallArr)" />

      {/* Center: L0 Queue Crossing RocksDB Thresholds */}
      <rect x="242" y="16" width="368" height="156" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="426" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        RocksDB L0 File Count Backpressure Ladder
      </text>

      {/* Gauge bar */}
      <rect x="260" y="54" width="332" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="260" y="54" width="76" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <rect x="336" y="54" width="132" height="32" fill="var(--warn-soft)" stroke="var(--warn)" />
      <rect x="468" y="54" width="124" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />

      <text x="298" y="74" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        0..4 OK
      </text>
      <text x="402" y="74" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        20: SLOWDOWN
      </text>
      <text x="530" y="74" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        36: FULL STOP!
      </text>

      <text x="260" y="108" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        trigger = 4:   start background L0 → L1 compaction
      </text>
      <text x="260" y="126" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        slowdown = 20: throttle via delayed_write_rate (16 MB/s)
      </text>
      <text x="260" y="144" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        stop = 36:     BLOCK ALL WRITES until L0 drains!
      </text>
      <text x="260" y="161" fontSize="8.2" fill="var(--text-muted)">
        L0 → L1 is single-threaded by default because L0 files overlap!
      </text>

      {/* Right: Drain Rate Bottleneck */}
      <path d="M 610 85 L 650 85" fill="none" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="654" y="24" width="190" height="122" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="749" y="48" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        Compaction Drain
      </text>
      <text x="749" y="72" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        120 MB/s
      </text>
      <text x="749" y="94" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Ingress (400) &gt; Drain (120)
      </text>
      <text x="749" y="110" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        ⇒ Compaction debt grows
      </text>
      <text x="749" y="128" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        until stall halts ingress!
      </text>

      {/* Bottom Mitigation Bar */}
      <rect x="16" y="188" width="828" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="34" y="210" fontSize="10" fontWeight="700" fill="var(--ok)">
        PRODUCTION MITIGATIONS (RocksDB / Pebble):
      </text>
      <text x="34" y="228" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        1. max_subcompactions &gt; 1 (parallelize L0→L1 by key range)   2. max_background_jobs   3. RateLimiter (protect read p99)
      </text>
      <text x="34" y="243" fontSize="8.7" fill="var(--text-secondary)">
        4. Larger write_buffer_size (coalesce hot keys longer in RAM before flushing to L0).
      </text>
    </svg>
  );
}

function MonkeyLevelPyramidSvg() {
  return (
    <svg
      viewBox="0 0 820 114"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Monkey level-aware filter bit allocation across a 10x Leveled LSM pyramid showing 16 bits per entry on L0-L4 and 5 to 6 bits per entry on Lmax"
    >
      {[
        {
          y: 8,
          lvl: 'L0–L4 (~1% of keys · 10M)',
          barW: 48,
          bits: '16 BPE (bits/key) → ~0.01% FPR',
          ram: '~20 MiB RAM',
          tone: 'var(--ok)',
          bg: 'var(--ok-soft)',
          bd: 'var(--ok-border)',
        },
        {
          y: 42,
          lvl: 'L5 (~9% of keys · 90M)',
          barW: 112,
          bits: '10 BPE (or Ribbon) → ~1% FPR',
          ram: '~100 MiB RAM',
          tone: 'var(--purple)',
          bg: 'var(--purple-soft)',
          bd: 'var(--purple-border)',
        },
        {
          y: 76,
          lvl: 'L6 / Lmax (~90% · 900M)',
          barW: 236,
          bits: '5–6 BPE (0 if hit-heavy) → ~6% FPR',
          ram: '~530 MiB RAM',
          tone: 'var(--warn)',
          bg: 'var(--warn-soft)',
          bd: 'var(--warn-border)',
        },
      ].map((row) => (
        <g key={row.lvl}>
          <text x="8" y={row.y + 17} fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            {row.lvl}
          </text>
          <rect x="206" y={row.y + 4} width={row.barW} height="18" rx="4" fill={row.tone} opacity="0.85" />
          <rect x="462" y={row.y + 2} width="264" height="22" rx="4" fill={row.bg} stroke={row.bd} />
          <text x="594" y={row.y + 17} textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill={row.tone}>
            {row.bits}
          </text>
          <text x="812" y={row.y + 17} textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text-muted)">
            {row.ram}
          </text>
        </g>
      ))}
    </svg>
  );
}

function TombstoneStormsSvg() {
  return (
    <svg
      viewBox="0 0 860 132"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Tombstone storm where scanning 500,000 deleted queue keys causes 10 second timeouts"
    >
      <rect x="10" y="6" width="840" height="120" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="28" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. THE TOMBSTONE STORM ANTI-PATTERN (Queue / Time-Series Point Deletes)
      </text>
      <text x="26" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Query: Seek(&quot;queue:000000&quot;) LIMIT 1   —   500,000 processed items were point-deleted!
      </text>
      {[
        { x: 26, lbl: 'q:000001 †' },
        { x: 136, lbl: 'q:000002 †' },
        { x: 246, lbl: 'q:000003 †' },
        { x: 356, lbl: '… 499,996 † …' },
        { x: 494, lbl: 'q:500000 †' },
      ].map((b) => (
        <g key={b.lbl}>
          <rect x={b.x} y="58" width={b.lbl.includes('…') ? 128 : 102} height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
          <text
            x={b.x + (b.lbl.includes('…') ? 64 : 51)}
            y="77"
            textAnchor="middle"
            fontSize="8.8"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill="var(--danger)"
          >
            {b.lbl}
          </text>
        </g>
      ))}
      <rect x="608" y="58" width="124" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="670" y="77" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        q:500001 LIVE!
      </text>
      <text x="742" y="77" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        10s TIMEOUT!
      </text>
      <text x="26" y="110" fontSize="9" fill="var(--text-secondary)">
        Bloom filters CANNOT help range scans! The iterator decodes &amp; skips all 500,000 tombstones across SSTables to find 1 live row.
      </text>
    </svg>
  );
}

function WiscKeySvg() {
  return (
    <svg
      viewBox="0 0 860 282"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="WiscKey Key-Value Separation storing large values once in an append-only vLog while the LSM-tree compacts only tiny keys and offsets"
    >
      <defs>
        <marker id="wkArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Left: Standard LSM (Wasted Value Rewriting) */}
      <rect x="16" y="14" width="320" height="254" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="176" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Standard LSM-Tree (Coupled KV)
      </text>
      <text x="176" y="55" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        16 B Key + 4 KiB Value rewritten at EVERY level!
      </text>

      {['L0: [k12 | 4 KiB val]', 'L1: [k12 | 4 KiB val]', 'L2: [k12 | 4 KiB val]', 'L3: [k12 | 4 KiB val]'].map(
        (row, idx) => (
          <g key={row}>
            <rect x="34" y={70 + idx * 40} width="284" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
            <text x="176" y={88 + idx * 40} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
              {row}
            </text>
          </g>
        )
      )}

      <text x="176" y="242" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        30× compaction WA × 4 KiB = 120 KiB/write!
      </text>
      <text x="176" y="258" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Compaction spends 99.6% of I/O copying values!
      </text>

      {/* Right: WiscKey Separation */}
      <rect x="354" y="14" width="490" height="254" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="599" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        WiscKey / RocksDB BlobDB / TiKV Titan (KV Separation)
      </text>

      {/* Compact LSM (Keys + Pointers only) */}
      <rect x="372" y="54" width="218" height="148" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="481" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Tiny LSM-Tree (Keys Only)
      </text>
      <text x="481" y="90" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        ~24 B per entry (50–100× smaller!)
      </text>

      {[
        { y: 102, txt: 'k12 → (off: 0, 4 KiB)' },
        { y: 132, txt: 'k45 → (off: 4096, 4 KiB)' },
        { y: 162, txt: 'k89 → (off: 8192, 4 KiB)' },
      ].map((r) => (
        <g key={r.txt}>
          <rect x="384" y={r.y} width="194" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="481" y={r.y + 15} textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            {r.txt}
          </text>
        </g>
      ))}

      {/* Arrows LSM -> vLog */}
      <path d="M 590 113 L 628 113" fill="none" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#wkArr)" />
      <path d="M 590 143 L 628 143" fill="none" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#wkArr)" />
      <path d="M 590 173 L 628 173" fill="none" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#wkArr)" />

      {/* Append-Only vLog */}
      <rect x="634" y="54" width="194" height="148" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="731" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">
        Append-Only Value Log (vLog)
      </text>
      <text x="731" y="90" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Values written ONCE sequentially!
      </text>

      {[
        { y: 102, txt: 'off 0:    [k12, 4 KiB val]' },
        { y: 132, txt: 'off 4096: [k45, 4 KiB val]' },
        { y: 162, txt: 'off 8192: [k89, 4 KiB val]' },
      ].map((r) => (
        <g key={r.txt}>
          <rect x="646" y={r.y} width="170" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x="731" y={r.y + 15} textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            {r.txt}
          </text>
        </g>
      ))}

      {/* Bottom Summary inside WiscKey box */}
      <rect x="372" y="212" width="456" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="600" y="230" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Compaction only sorts 24 B pointers (up to 10× lower WA; LSM often fits in RAM!)
      </text>
      <text x="600" y="246" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Background vLog Garbage Collection (GC) scans tail, checks LSM for live pointers &amp; re-appends live values.
      </text>
    </svg>
  );
}

function ColumnarFileAnatomySvg() {
  return (
    <svg
      viewBox="0 0 860 286"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Apache Parquet and ClickHouse MergeTree hybrid columnar file layout with Row Groups, Column Chunks, Data Pages, and Metadata Footer"
    >
      {/* Left: Conceptual Table */}
      <rect x="16" y="16" width="188" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="110" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Logical Table (100M rows)
      </text>
      <rect x="28" y="48" width="164" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="110" y="63" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        date | region | price
      </text>
      {[
        { y: 76, label: 'Row Group #1', sub: 'Rows 0 .. 1M', tone: 'var(--ok-soft)', bd: 'var(--ok-border)' },
        { y: 120, label: 'Row Group #2', sub: 'Rows 1M .. 2M', tone: 'var(--purple-soft)', bd: 'var(--purple-border)' },
        { y: 164, label: 'Row Group #3', sub: 'Rows 2M .. 3M', tone: 'var(--teal-soft)', bd: 'var(--teal-border)' },
      ].map((rg) => (
        <g key={rg.label}>
          <rect x="28" y={rg.y} width="164" height="36" rx="5" fill={rg.tone} stroke={rg.bd} />
          <text x="110" y={rg.y + 15} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
            {rg.label}
          </text>
          <text x="110" y={rg.y + 29} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {rg.sub}
          </text>
        </g>
      ))}

      {/* Right: Physical Parquet / Columnar File */}
      <rect x="224" y="16" width="620" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="534" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Physical Columnar File (Apache Parquet / DuckDB Row Group / ClickHouse Part)
      </text>

      {/* Row Group 1 Expanded */}
      <rect x="240" y="48" width="388" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="66" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        ROW GROUP #1 (~128 MiB · 1M Rows Partitioned by Column)
      </text>

      {[
        { x: 252, col: 'Col: date', enc: 'Typed Pages (next →)', pages: ['Page 0', 'Page 1'], color: 'var(--accent)' },
        { x: 378, col: 'Col: region', enc: 'Typed Pages (next →)', pages: ['Page 0', 'Page 1'], color: 'var(--purple)' },
        { x: 504, col: 'Col: price', enc: 'Typed Pages (next →)', pages: ['Page 0', 'Page 1'], color: 'var(--teal)' },
      ].map((c) => (
        <g key={c.col}>
          <rect x={c.x} y="76" width="114" height="112" rx="6" fill="var(--bg-elevated)" stroke={c.color} strokeWidth="1.4" />
          <text x={c.x + 57} y="93" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill={c.color}>
            {c.col}
          </text>
          <text x={c.x + 57} y="107" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            {c.enc}
          </text>
          <rect x={c.x + 10} y="116" width="94" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x={c.x + 57} y="134" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
            Data {c.pages[0]}
          </text>
          <rect x={c.x + 10} y="150" width="94" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x={c.x + 57} y="168" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
            Data {c.pages[1]}
          </text>
        </g>
      ))}

      {/* File Footer */}
      <rect x="640" y="48" width="190" height="150" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="735" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        FILE FOOTER
      </text>
      <text x="652" y="88" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        • Table Schema
      </text>
      <text x="652" y="106" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        • Column Byte Offsets
      </text>
      <text x="652" y="124" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        • Zone Maps (Min/Max):
      </text>
      <text x="658" y="140" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        RG1 date: [Jan..Mar]
      </text>
      <text x="658" y="155" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        RG2 date: [Apr..May]
      </text>
      <text x="658" y="170" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        RG3 date: [Jun..Aug]
      </text>
      <text x="652" y="188" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • Null Counts &amp; Encodings
      </text>

      {/* Bottom Bridge to LSM-Trees (ClickHouse MergeTree) */}
      <rect x="16" y="224" width="828" height="48" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="430" y="244" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        LSM + COLUMNAR CONVERGENCE: CLICKHOUSE MERGETREE
      </text>
      <text x="430" y="261" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        ClickHouse writes immutable sorted columnar &quot;Parts&quot; (like SSTables!) and runs background LSM-style merges — combining fast append ingestion with columnar analytics!
      </text>
    </svg>
  );
}

function DictEncodingSvg() {
  return (
    <svg
      viewBox="0 0 410 132"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Dictionary Encoding mapping repeated country strings to 2-bit integer codes"
    >
      <text x="6" y="18" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. Dictionary Encoding (Low-Cardinality Strings)
      </text>
      <text x="6" y="37" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Raw (5 × 16 B = 80 B):
      </text>
      <rect x="136" y="26" width="268" height="16" rx="3" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="270" y="37" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;US&quot; | &quot;US&quot; | &quot;DE&quot; | &quot;US&quot; | &quot;JP&quot;
      </text>
      <text x="6" y="63" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        2-bit codes (10 bits!):
      </text>
      <rect x="136" y="52" width="102" height="16" rx="3" fill="var(--accent)" />
      <text x="187" y="63" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="#ffffff">
        [0, 0, 1, 0, 2]
      </text>
      <rect x="244" y="52" width="160" height="16" rx="3" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="324" y="63" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Dict: {'{0:"US", 1:"DE", 2:"JP"}'}
      </text>
      <text x="6" y="90" fontSize="8.6" fill="var(--text-secondary)">
        Maps repeated strings to compact integer IDs (2–8 bits/row).
      </text>
      <text x="6" y="106" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        Filter pushdown: region = &apos;JP&apos; becomes 1-cycle int compare (code == 2)!
      </text>
      <text x="6" y="123" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Typical shrinkage: 5×–16× · Zero string-byte touches on filters
      </text>
    </svg>
  );
}

function RleEncodingSvg() {
  return (
    <svg
      viewBox="0 0 410 132"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Run-Length Encoding collapsing sorted repeated values into value and count pairs"
    >
      <text x="6" y="18" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        2. Run-Length Encoding (RLE — Sorted / Clustered)
      </text>
      <text x="6" y="37" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Raw (10 entries):
      </text>
      <rect x="118" y="26" width="286" height="16" rx="3" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="261" y="37" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 2 | 2
      </text>
      <text x="6" y="63" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        RLE (3 runs!):
      </text>
      <rect x="118" y="52" width="88" height="16" rx="3" fill="var(--ok)" />
      <text x="162" y="63" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="#ffffff">
        (val=0, ×5)
      </text>
      <rect x="212" y="52" width="88" height="16" rx="3" fill="var(--ok)" />
      <text x="256" y="63" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="#ffffff">
        (val=1, ×3)
      </text>
      <rect x="306" y="52" width="88" height="16" rx="3" fill="var(--ok)" />
      <text x="350" y="63" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="#ffffff">
        (val=2, ×2)
      </text>
      <text x="6" y="90" fontSize="8.6" fill="var(--text-secondary)">
        Collapses consecutive identical values into (value, count) pairs.
      </text>
      <text x="6" y="106" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        On sorted partition keys (country, date), 1M rows shrink to ~bytes!
      </text>
      <text x="6" y="123" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Often cascaded right after Dictionary Encoding (Dict → RLE)
      </text>
    </svg>
  );
}

function DeltaForEncodingSvg() {
  return (
    <svg
      viewBox="0 0 410 132"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Delta and Frame-of-Reference bit-packing encoding 64-bit timestamps into 2-bit deltas"
    >
      <text x="6" y="18" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        3. Delta + Frame-of-Reference (FOR) Bit-Packing
      </text>
      <text x="6" y="37" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Raw 64-bit ints (192 bits):
      </text>
      <rect x="152" y="26" width="252" height="16" rx="3" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="278" y="37" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        1700000100 | 1700000102 | 1700000105
      </text>
      <text x="6" y="63" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        Base + 2-bit deltas:
      </text>
      <rect x="152" y="52" width="110" height="16" rx="3" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="207" y="63" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        base=1700000100
      </text>
      <rect x="268" y="52" width="88" height="16" rx="3" fill="var(--warn)" />
      <text x="312" y="63" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="#ffffff">
        [00][10][11]
      </text>
      <text x="362" y="63" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        6 bits!
      </text>
      <text x="6" y="90" fontSize="8.5" fill="var(--text-secondary)">
        Subtracts block base (FOR) or prior value (Delta) &amp; packs exact bit width.
      </text>
      <text x="6" y="106" fontSize="8.1" fontWeight="700" fill="var(--warn)">
        SIMD (Single Instruction, Multiple Data) unpacks &gt;10B ints/s per core!
      </text>
      <text x="6" y="123" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10×–30× shrinkage on timestamps, monotonic IDs &amp; narrow metrics
      </text>
    </svg>
  );
}

function FsstEncodingSvg() {
  return (
    <svg
      viewBox="0 0 410 132"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="FSST Fast Static Symbol Table replacing frequent URL substrings with 1-byte L1 symbols"
    >
      <text x="6" y="18" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        4. FSST (Fast Static Symbol Table — VLDB 2020)
      </text>
      <text x="6" y="37" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        High-card URL (32 B):
      </text>
      <rect x="132" y="26" width="272" height="16" rx="3" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="268" y="37" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;https://api.acme.io/v2/users/881&quot;
      </text>
      <text x="6" y="63" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        1-byte L1 symbols:
      </text>
      <rect x="132" y="52" width="120" height="16" rx="3" fill="var(--purple)" />
      <text x="192" y="63" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="#ffffff">
        [0x01][0x1A][&quot;881&quot;]
      </text>
      <rect x="258" y="52" width="146" height="16" rx="3" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="331" y="63" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        255-entry L1 table (1–8 B)
      </text>
      <text x="6" y="90" fontSize="8.6" fill="var(--text-secondary)">
        When Dictionary fails (URLs, JSON, emails), FSST replaces hot substrings.
      </text>
      <text x="6" y="106" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        O(1) single-string random access (no full 64 KiB block decompression)!
      </text>
      <text x="6" y="123" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Standard in DuckDB &amp; Umbra; proposed for Apache Parquet (#531)
      </text>
    </svg>
  );
}

// Helper SVG components for Section 5.2.3 live inline in slide visuals below.

export const compactionAndColumnarTopic: Topic = {
  id: 'compaction-and-columnar',
  number: '5.2',
  title: 'Compaction, RUM Conjecture & Columnar Storage',
  summary:
    'The RUM Conjecture (Read, Update, Memory/Space amplification), Size-Tiered vs. Leveled Compaction trade-offs, production LSM failure modes (L0 write stalls, tombstone storms, WiscKey KV separation), and modern columnar analytical engines (Parquet, ClickHouse MergeTree, DuckDB).',
  status: 'ready',
  sections: [
    {
      id: 'rum-and-compaction-strategies',
      number: '5.2.1',
      title: 'The RUM Conjecture & Compaction Strategies (Size-Tiered vs. Leveled)',
      depth: 'mechanism',
      summary:
        'Why every storage engine chooses at most two of Read, Write, and Space efficiency, comparing Size-Tiered (Universal) Compaction, Leveled Compaction (10× level ratios), and B+Trees quantitatively.',
      prerequisites: [
        'Topic 5.1 (MemTable, Immutable SSTables, Bloom Filters, Tombstones)',
      ],
      terms: [
        'RUM Conjecture',
        'Read Amplification',
        'Write Amplification',
        'Space Amplification',
        'Size-Tiered Compaction',
        'Universal Compaction',
        'Leveled Compaction',
        'Dynamic Level Sizing',
        'Lazy Leveling',
        'Dostoevsky',
        'Monkey filter allocation',
        'SQLite WAL',
      ],
      slides: [
        {
          id: 'rum-conjecture-triangle',
          title: 'The RUM Conjecture: Read, Update & Memory/Space Amplification',
          subtitle:
            'A fundamental conservation law of storage engine design: you can optimize at most two of Read, Write, and Space overhead.',
          tag: 'First Principles',
          fragments: 3,
          takeaway:
            'Under the External Memory (N, M, B) model, the RUM Conjecture & Brodal–Fagerberg (SODA 2003) Pareto bound prove every engine trades off Read, Update, and Space overhead—spanning B+Trees (ε=1) to B^ε-trees and LSMs (ε→0).',
          visual: (
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'stretch', flexWrap: 'wrap' }}>
              <Fragment index={0} focusMode="highlight" style={{ flex: '1 1 360px', minWidth: 0 }}>
                <div className="panel-box" style={{ height: '100%', padding: '0.45rem 0.6rem', minWidth: 0 }}>
                  <RumConjectureSvg />
                </div>
              </Fragment>

              <div style={{ flex: '1 1 360px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderColor: 'var(--accent-border)', background: 'var(--accent-soft)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.79rem', marginBottom: '0.15rem' }}>
                      R — Read Amplification (RA)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      Physical pages/bytes read per logical lookup. Adding Bloom filters &amp; compaction lowers RA at the cost of SA &amp; WA.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderColor: 'var(--ok-border)', background: 'var(--ok-soft)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.79rem', marginBottom: '0.15rem' }}>
                      U — Update / Write Amplification (WA)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      Physical bytes written per logical byte modified. Deferring sorting/merging lowers WA but increases RA and SA!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderColor: 'var(--purple-border)', background: 'var(--purple-soft)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.79rem', marginBottom: '0.15rem' }}>
                      M — Memory / Space Amplification (SA)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      Total on-disk bytes (stale versions, tombstones, fragmentation) / live bytes. Eager compaction lowers SA (~1.1×) via higher WA.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'RUM Conjecture',
            'External Memory model',
            'Brodal-Fagerberg lower bound',
            'B-epsilon tree',
            'Read Amplification',
            'Write Amplification',
            'Space Amplification',
          ],
          notes: (
            <>
              <p>
                Why doesn&apos;t one single storage engine beat B+Trees, Leveled LSMs, and Size-Tiered LSMs on every
                workload? In 2016, Manos Athanassoulis, Stratos Idreos, Mark Callaghan, and colleagues at Harvard &amp;
                Meta formalized the <strong>RUM Conjecture</strong>:
              </p>
              <ul>
                <li>
                  <strong>Read Overhead (RA):</strong> Minimizing reads requires keeping data strictly sorted,
                  deduplicated, and richly indexed (like a B+Tree or aggressively compacted Leveled LSM with Bloom
                  filters).
                </li>
                <li>
                  <strong>Update / Write Overhead (WA):</strong> Minimizing writes requires deferring work — appending
                  raw updates sequentially without touching old files (like Size-Tiered LSMs or an unsorted log).
                </li>
                <li>
                  <strong>Memory / Space Overhead (SA):</strong> Minimizing disk &amp; RAM footprint requires eagerly
                  purging duplicate versions, tombstones, auxiliary indexes, and page fragmentation.
                </li>
              </ul>
              <h4>External Memory (N, M, B) Model &amp; Brodal–Fagerberg (SODA 2003) Pareto Bound</h4>
              <p>
                In the classic <strong>External Memory (DAM / I/O) Model</strong> (Aggarwal &amp; Vitter, 1988), a
                database stores <MathFormula tex="N" /> records on disk in blocks (pages) of size{' '}
                <MathFormula tex="B" /> with an in-memory buffer of size <MathFormula tex="M" />.{' '}
                <strong>Brodal &amp; Fagerberg (SODA 2003)</strong> proved an exact{' '}
                <strong>update–query Pareto lower bound</strong> in the comparison-based external-memory model: for any
                tunable fanout parameter <MathFormula tex="B^\varepsilon" /> (<MathFormula tex="0 < \varepsilon \le 1" />
                ), achieving amortized insert/update cost{' '}
                <MathFormula tex="O\!\left(\frac{\log_B N}{\varepsilon\, B^{1-\varepsilon}}\right)" /> I/Os forces
                point-query cost <MathFormula tex="\Omega\!\left(\frac{\log_B N}{\varepsilon}\right)" /> I/Os (plus
                range-scan <MathFormula tex="O(K/B)" /> I/Os).
              </p>
              <ul>
                <li>
                  <strong><MathFormula tex="\varepsilon = 1" /> (Standard B+Tree):</strong> Optimal point queries{' '}
                  <MathFormula tex="O(\log_B N)" /> I/Os, but every random write pays{' '}
                  <MathFormula tex="O(\log_B N)" /> / 1 full page rewrite.
                </li>
                <li>
                  <strong><MathFormula tex="0 < \varepsilon < 1" /> (<MathFormula tex="B^\varepsilon" />-Tree — Percona TokuDB / BetrFS):</strong>{' '}
                  Devotes <MathFormula tex="B - B^\varepsilon" /> of every internal node to a write message buffer,
                  batching messages down the tree for <MathFormula tex="B^{1-\varepsilon}" />× cheaper writes!
                </li>
                <li>
                  <strong><MathFormula tex="\varepsilon \to 0" /> (LSM-Tree Continuum):</strong> Collapses fanout to a
                  small size ratio <MathFormula tex="T" />, yielding <MathFormula tex="O(\frac{1}{B}\log_T(N/M))" />{' '}
                  amortized write I/Os at the expense of checking multiple sorted runs on reads (mitigated by Bloom
                  filters).
                </li>
              </ul>
              <Callout kind="invariant" title="Pick At Most Two — Tune Compaction to Your Hardware & Workload">
                If you want low Write Amp AND low Read Amp (via lots of filters/indexes and lazy merges), Space Amp
                explodes. If you want low Space Amp AND low Read Amp (Leveled Compaction), you must constantly rewrite
                overlapping levels (higher Write Amp). Every storage engine is simply a point on the Brodal–Fagerberg
                Pareto frontier and RUM triangle!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Designing Access Methods: The RUM Conjecture',
              authors:
                'Manos Athanassoulis, Michael S. Kester, Lukas M. Maas, Radu Stoica, Stratos Idreos, Anastasia Ailamaki, Mark Callaghan',
              venue: 'EDBT',
              year: 2016,
            },
            {
              label: 'Lower Bounds for External Memory Dictionaries',
              authors: 'Gerth Stølting Brodal, Rolf Fagerberg',
              venue: 'ACM-SIAM SODA',
              year: 2003,
            },
          ],
        },
        {
          id: 'size-tiered-compaction',
          title: 'Size-Tiered (Universal) Compaction: Low Write Amp, High Space Amp',
          subtitle:
            'Wait until T similarly sized SSTables accumulate, then merge them into one T× larger run — great for write throughput, dangerous near full disk.',
          tag: 'Compaction Policy',
          fragments: 2,
          takeaway:
            'Size-Tiered Compaction minimizes Write Amplification (~4–10×) by writing each run only once per tier, but requires ~50% free disk headroom (~2× transient SA) during major merges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <SizeTieredCompactionSvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.78rem', marginBottom: '0.12rem' }}>
                      Logarithmic Write Amp: <MathFormula tex="O(\log_T(N/M))" />
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      Merges <MathFormula tex="T" /> peer runs without rewriting existing peers in the target tier (~4–10× WA).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.78rem', marginBottom: '0.12rem' }}>
                      50% Disk Headroom Rule (~2× Transient SA)
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      Must keep old runs intact until the merged giant SSTable <code>fsync()</code>s — risking <code>ENOSPC</code> (No Space Left) above 50% full!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Size-Tiered Compaction', 'Universal Compaction', 'transient space spike', 'Apache Cassandra STCS'],
          notes: (
            <>
              <p>
                <strong>Size-Tiered Compaction Strategy (STCS)</strong> — the historical default in{' '}
                <strong>Apache Cassandra</strong> and closely related to <strong>RocksDB Universal Compaction</strong> —
                is the simplest LSM compaction strategy:
              </p>
              <ol>
                <li>
                  Group SSTables into buckets of similar file sizes (e.g., 64 MiB, 256 MiB, 1 GiB, …) with size ratio{' '}
                  <MathFormula tex="T" /> (commonly <MathFormula tex="T = 4" />).
                </li>
                <li>
                  Whenever a tier collects <MathFormula tex="T" /> SSTables, merge-sort them sequentially into a{' '}
                  <strong>single larger SSTable</strong> in the next tier.
                </li>
                <li>
                  Crucially, Size-Tiered Compaction does <strong>not</strong> rewrite existing peers in the target tier!
                  Each byte is written only once per tier, giving logarithmic Write Amplification{' '}
                  <MathFormula tex="\text{WA} = O(\log_T(N / M))" /> (~4–10× in practice, where <MathFormula tex="M" /> is
                  MemTable capacity).
                </li>
              </ol>
              <Callout kind="pitfall" title="The 50% Disk Headroom Rule (2× Transient Space Amplification)">
                When the largest tier triggers a merge of four 125 GB runs into one 500 GB run, the old 500 GB cannot
                be deleted until the new 500 GB file is completely written and <code>fsync()</code>&apos;d for crash
                safety! Worse, stale overwritten versions in older tiers linger until those massive runs finally merge.
                Production Cassandra/ScyllaDB operators using STCS must provision <strong>2× SSD capacity</strong> (never
                exceeding ~50% disk utilization) or risk sudden <code>ENOSPC</code> outages.
              </Callout>
            </>
          ),
        },
        {
          id: 'leveled-compaction',
          title: 'Leveled Compaction (LevelDB & RocksDB): 10× Ratio, Disjoint Runs',
          subtitle:
            'Enforcing strictly non-overlapping SSTables in L1..Lk slashes Space Amplification to ~1.11× and bounds Read Amplification — at the price of 10–30× Write Amplification.',
          tag: 'Compaction Policy',
          fragments: 2,
          takeaway:
            'Leveled Compaction partitions L1..Lk into non-overlapping runs growing 10× per level: ~90% of data sits in Lmax (SA ≈ 1.11×), reads check ≤ 1 file per level, and WA is ~10–30×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <LeveledCompactionSvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', fontSize: '0.78rem', marginBottom: '0.12rem' }}>
                      ~90% in Lmax ⇒ ~1.11× Space Amp &amp; ≤1 File/Level
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      Disjoint runs in <MathFormula tex="L_1\dots L_k" /> bound point reads and cap stale versions at ~11% of <MathFormula tex="L_{\max}" />.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.78rem', marginBottom: '0.12rem' }}>
                      Meta MyRocks: ~50% Flash Savings vs. InnoDB
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      Dynamic Level Sizing + min-overlap pick keep WA ~15–25× while cutting SSD footprint in half (CIDR 2017).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Leveled Compaction', '10× level multiplier', 'non-overlapping runs', 'Dynamic Level Sizing'],
          notes: (
            <>
              <p>
                Introduced by Google&apos;s <strong>LevelDB</strong> and refined at massive scale by Meta&apos;s{' '}
                <strong>RocksDB</strong>, <strong>Leveled Compaction</strong> enforces a strict structural invariant:
                for every level <MathFormula tex="L_i \;(i \ge 1)" />, all SSTables at that level have{' '}
                <strong>strictly non-overlapping key ranges</strong>, and each level&apos;s total capacity is{' '}
                <MathFormula tex="T = 10\times" /> larger than the level above it.
              </p>
              <ul>
                <li>
                  <strong>Space Amplification (<MathFormula tex="\text{SA} \approx 1.11\times" />):</strong> Because{' '}
                  <MathFormula tex="L_1, L_2, \dots, L_{k-1}" /> together hold at most{' '}
                  <MathFormula tex="\frac{1}{10} + \frac{1}{100} + \dots = \frac{1}{9} \approx 11.1\%" /> of the bottom
                  level <MathFormula tex="L_{\max}" />, at most ~11% of disk space is ever occupied by stale versions!
                  And because compaction merges only 1 small 64 MiB file at a time (not an entire 500 GB tier),
                  transient space overhead is tiny!
                </li>
                <li>
                  <strong>Read Amplification:</strong> Because key ranges in <MathFormula tex="L_1 \dots L_k" /> are
                  disjoint, a point lookup checks at most <strong>1 SSTable per level</strong> (plus L0 files), and
                  Bloom filters skip ~99% of those.
                </li>
                <li>
                  <strong>Write Amplification (~10–30×):</strong> Promoting one 64 MiB SSTable from{' '}
                  <MathFormula tex="L_i" /> into <MathFormula tex="L_{i+1}" /> overlaps on average with{' '}
                  <MathFormula tex="T = 10" /> files in <MathFormula tex="L_{i+1}" />, rewriting ~10× bytes per level.
                  Across 3–4 levels, naive worst-case WA is <MathFormula tex="O(T \cdot L) \approx 30\text{–}40\times" />,
                  reduced to <strong>~10–25×</strong> in RocksDB by choosing the SSTable with the <em>fewest</em>{' '}
                  overlapping child files and using <strong>Dynamic Level Sizing</strong> (Dong et al., CIDR 2017) so
                  empty intermediate levels never waste space or WA.
                </li>
              </ul>
              <Callout kind="production" title="Meta MyRocks: Cutting Production Flash Footprint in Half">
                In Dong et al. (CIDR 2017), Meta documented replacing InnoDB (B+Tree) with MyRocks (RocksDB Leveled
                LSM) for their massive UDB social-graph MySQL fleet: eliminating B+Tree 69%-full page fragmentation plus
                compact block compression cut SSD storage footprint by <strong>~50%</strong> while dramatically reducing
                SSD write wear!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Optimizing Space Amplification in RocksDB',
              authors:
                'Siying Dong, Mark Callaghan, Leonidas Galanis, Dhruba Borthakur, Tony Savor, Michael Stumm',
              venue: 'CIDR',
              year: 2017,
            },
          ],
        },
        {
          id: 'compaction-math-derivation',
          title: 'Worked Compaction Math: Tracing 1 GiB of Writes & Lazy Leveling',
          subtitle:
            'Step-by-step byte-flow derivation of Size-Tiered vs. Leveled Write & Space Amplification — and how modern engines unify both with Lazy Leveling.',
          tag: 'Cost Model Derivation',
          takeaway:
            'Tracing 1 GiB of writes across 64 MiB flushes reveals why Leveled pays ~15–25× WA for 1.11× SA while Hybrid / Lazy Leveling (tiered upper levels + leveled Lmax) captures the best of both worlds.',
          visual: (
            <Derivation
              title="External Memory (N, M, B) Bounds & Tracing 1 GiB of Writes (M → L0 → L1 → L2 → L3)"
              steps={[
                {
                  label: 'External Memory (N, M, B) & Brodal–Fagerberg (SODA 2003) Pareto Frontier',
                  tex: '\\text{Update } I/O = O\\!\\left(\\frac{\\log_B N}{\\varepsilon\\, B^{1-\\varepsilon}}\\right) \\iff \\text{Query } I/O = \\Omega\\!\\left(\\frac{\\log_B N}{\\varepsilon}\\right),\\quad \\varepsilon \\in (0, 1]',
                  note: 'B+Trees sit at ε = 1 (fast point reads, unbuffered page rewrites); B^ε-trees (0 < ε < 1) buffer writes in internal nodes; LSM-trees approach ε → 0 (sequential block-amortized writes).',
                },
                {
                  label: 'Size-Tiered Byte Flow: Concrete 1 GiB Trace (16 × 64 MiB Flushes, T = 4)',
                  tex: '\\text{1 GiB (T0)} + \\text{1 GiB (T1: 4×256M)} + \\text{1 GiB (T2: 1×1G)} = \\mathbf{3\\text{ GiB}} \\implies \\text{WA}_{\\text{STCS}} = \\mathbf{3.0\\times}\\;\\Big(O\\!\\left(\\log_T\\tfrac{N}{M}\\right)\\Big)',
                  note: 'Flushing 1 GiB (16 × 64 MiB runs) with T = 4 writes each byte once per tier without rewriting existing peers. Across larger multi-tier datasets, STCS averages ~5–10× WA (at ~2× transient SA).',
                },
                {
                  label: 'Leveled Space Amplification Bound (Geometric Series, ratio T = 10)',
                  tex: '\\text{Total Disk} \\le L_{\\max}\\!\\left(1 + \\frac{1}{T} + \\frac{1}{T^2} + \\cdots\\right) = L_{\\max}\\left(1 + \\frac{1}{T-1}\\right) \\xrightarrow{T=10} \\mathbf{1.111\\times}',
                  note: 'With T = 10, all upper levels L0..L(k-1) combined never exceed 1/9 (11.1%) of bottommost Lmax — capping stale version overhead at ~11%.',
                },
                {
                  label: 'Leveled Write Amp: Concrete 1 GiB Trace (10× Rewrite per Level, T = 10)',
                  tex: '1\\text{ GiB} \\xrightarrow{\\text{L0}} 1\\text{ GiB} \\xrightarrow{\\text{L1 (2×)}} 2\\text{ GiB} \\xrightarrow{\\text{L2 (10×)}} 10\\text{ GiB} \\xrightarrow{\\text{L3 (10×)}} 10\\text{ GiB} \\implies \\text{WA} \\approx \\mathbf{23\\times} \\;(\\text{15–25× tuned})',
                  note: 'Each 64 MiB SSTable promoted from Lᵢ into Lᵢ₊₁ overlaps ~T = 10 child files (~640 MiB rewritten). Picking the Lᵢ file with fewest overlapping children + Dynamic Level Sizing keeps production WA ~15–25× (vs. ~32–41× naive).',
                },
                {
                  label: 'Hybrid / Lazy Leveling (Dostoevsky, SIGMOD 2018): Tiered Upper + Leveled Lmax',
                  tex: '\\text{Upper } L_0\\dots L_{k-1}\\text{: Tiered } \\!\\left(\\text{WA}=O(\\log_T(N/M))\\right) \\;+\\; \\text{Bottom } L_{\\max}\\text{: Leveled } (\\text{SA} \\approx 1.11\\times)',
                  note: 'Since ~90% of data sits in Lmax, only Lmax needs strict leveling for 1.11× SA! Keeping upper levels tiered captures the Brodal–Fagerberg write-amp scaling while bounding space.',
                },
              ]}
            />
          ),
          terms: ['Write Amplification', 'Space Amplification', 'Dynamic Level Sizing', 'Lazy Leveling', 'Dostoevsky'],
          notes: (
            <>
              <p>
                Real production storage engines rarely force a pure binary choice between Size-Tiered and Leveled
                compaction. In fact, <strong>RocksDB&apos;s default L0 + Leveled design</strong> is already a simple
                hybrid: <code>L0</code> is tiered (overlapping flushed runs absorb burst writes with 1× flush cost),
                while <code>L1..Lmax</code> are strictly leveled.
              </p>
              <p>
                <strong>Dostoevsky (Dayan &amp; Idreos, SIGMOD 2018)</strong> generalized this into{' '}
                <strong>Lazy Leveling</strong>: keep <em>all</em> smaller upper levels (<code>L0..L(k-1)</code>)
                tiered so hot writes pay <MathFormula tex="O(L)" /> write amplification instead of{' '}
                <MathFormula tex="O(T \cdot L)" />, and enforce strict leveling only on the giant bottommost level{' '}
                <code>Lmax</code> (where ~90% of data resides) to preserve <strong>~1.11× Space Amplification</strong>!
              </p>
              <Callout kind="production" title="Apache Cassandra 5.0 Unified Compaction Strategy (UCS)">
                Modern engines like <strong>Cassandra 5.0&apos;s Unified Compaction Strategy (UCS)</strong> parameterize
                compaction with a single continuous scaling factor <code>W</code>: negative <code>W</code> behaves like
                Size-Tiered (low WA), positive <code>W</code> behaves like Leveled (low SA/RA), and per-level scaling
                implements Lazy Leveling — letting operators smoothly slide along the RUM continuum instead of picking
                two rigid extremes!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Dostoevsky: Better Space-Time Trade-Offs for LSM-Tree Based Key-Value Stores via Adaptive Removal of Superfluous Merging',
              authors: 'Niv Dayan, Stratos Idreos',
              venue: 'ACM SIGMOD',
              year: 2018,
            },
          ],
        },
        {
          id: 'monkey-level-filter-allocation',
          title: 'Monkey Filter Allocation: Exploiting the 10× Leveled LSM Pyramid',
          subtitle:
            'Now that you know ~90% of keys sit in Lmax, stop wasting 90% of filter RAM on one level — allocate more bits/key to tiny upper levels!',
          tag: 'Filter Optimization',
          fragments: 2,
          takeaway:
            'Monkey (Dayan et al., SIGMOD 2017) allocates ~16 bits/key on tiny L0–L4 and fewer bits (or Ribbon filters) on 90%-sized Lmax, minimizing expected disk I/O per byte of RAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.55rem 0.72rem', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.82rem', marginBottom: '0.25rem' }}>
                    10× Leveled Pyramid: Why Flat 10 Bits/Entry (BPE) Wastes ~90% of Filter RAM (FPR = False-Positive Rate)
                  </div>
                  <MonkeyLevelPyramidSvg />
                </div>
              </Fragment>

              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.79rem', marginBottom: '0.18rem' }}>
                      Monkey Insight (Dayan et al., SIGMOD 2017)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Since <MathFormula tex="L_{\max}" /> holds <MathFormula tex="\approx 90\%" /> of keys (via the{' '}
                      <MathFormula tex="T=10" /> geometric series), giving <MathFormula tex="L_0\text{–}L_4" /> 16 bits/key costs
                      only ~20 MiB and zeroes upper-level wasted I/Os, cutting total cluster filter RAM ~50%!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.79rem', marginBottom: '0.18rem' }}>
                      RocksDB Hit-Heavy Trick: optimize_filters_for_hits
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      When most lookups hit existing keys, RocksDB&apos;s <code>optimize_filters_for_hits = true</code> skips
                      filters on <MathFormula tex="L_{\max}" /> entirely — slashing filter RAM by <strong>~90%</strong> with
                      near-zero read penalty on hits!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Monkey filter allocation', 'Ribbon Filter', 'Read Amplification'],
          notes: (
            <>
              <p>
                In a Leveled LSM where each level is <strong>10× larger than the level above it</strong>,{' '}
                <strong>~90% of all keys sit in the bottommost level</strong> (<code>Lmax</code>), while{' '}
                <code>L0–L4</code> combined hold less than 1% of all keys! Allocating a flat 10 bits/key everywhere
                spends 90% of your RAM protecting just <em>one</em> bottom level.
              </p>
              <p>
                <strong>Dayan et al. (SIGMOD 2017)</strong> proved via convex optimization that allocating{' '}
                <strong>more bits/key to tiny upper levels</strong> (e.g., 16 bits/key on <code>L0–L4</code>, ~0.01%
                FPR) and <strong>fewer bits/key (or Ribbon encoding) on the giant bottom level</strong> minimizes total
                expected disk I/O for any fixed RAM budget!
              </p>
            </>
          ),
          references: [
            {
              label: 'Monkey: Optimal Navigable Key-Value Store',
              authors: 'Niv Dayan, Manos Athanassoulis, Stratos Idreos',
              venue: 'ACM SIGMOD',
              year: 2017,
            },
          ],
        },
        {
          id: 'monkey-level-filter-check',
          title: 'Mechanism Check: Cutting Filter RAM by 50% in a 10× Leveled Cluster',
          subtitle: 'Reasoning about the 10× level size distribution, Monkey bit allocation, and Ribbon filters at 1B keys.',
          tag: 'Retrieval Check',
          takeaway:
            'Because ~90% of keys live in Lmax, trimming bits (or switching to Ribbon filters) on Lmax while keeping high bit budgets on tiny upper levels preserves read latency.',
          visual: (
            <CheckQuestion
              scenario="A Leveled RocksDB cluster (10× size ratio per level, L0–L6) holds 1 billion keys (~900M in L6, ~90M in L5, ~10M across L0–L4) with flat 10-bit/key Bloom filters (~1.25 GiB RAM, 1% FPR per level). You must cut filter RAM roughly in half (~650 MiB) while minimizing extra disk I/O on negative Point Gets."
              prompt="Which strategy minimizes expected wasted disk reads per negative Point Get under the ~650 MiB RAM cap?"
              options={[
                {
                  id: 'a',
                  label: 'Uniformly reduce every level L0–L6 from 10 bits/key to 5 bits/key (~9% FPR everywhere).',
                  detail: 'Spreads RAM equally per key across all 7 levels.',
                },
                {
                  id: 'b',
                  label: 'Disable Bloom filters on L0–L4 (saving RAM) and keep 10 bits/key on L6.',
                  detail: 'Only protects the bottommost level.',
                },
                {
                  id: 'c',
                  label: 'Keep high bits/key (e.g., 14–16 bits) on tiny L0–L4, use Ribbon filters on L5, and drop L6 to ~5 bits/key (or disable L6 filter if hit-heavy).',
                  detail: 'Monkey level-aware allocation exploits the exponential 10× size skew.',
                },
                {
                  id: 'd',
                  label: 'Keep 10 bits/key everywhere but increase hash count k from 7 to 20 to lower false positives.',
                  detail: 'Tries to lower FPR by saturating the bit array.',
                },
              ]}
              correctId="c"
              explanation="With 10× level ratios, L0–L4 hold only ~1% of all keys (~10M keys = ~20 MiB even at 16 bits/key!), yet they account for 5+ candidate SSTable checks per lookup! Uniformly cutting to 5 bits/key (A) raises FPR to ~9% across ~10 candidate files (~0.90 wasted I/Os). Putting high bit budgets on tiny L0–L4 (virtually 0% FPR there) and trimming/Ribbon-encoding the 900M-key bottom level L6 saves nearly half the RAM while keeping wasted I/Os far lower!"
            />
          ),
          terms: ['Monkey filter allocation', 'Ribbon Filter', 'Read Amplification'],
          notes: (
            <>
              <p>
                Walk through the 10× pyramid arithmetic: With 1 billion total keys across <code>L0–L6</code>,{' '}
                <code>L6</code> (<code>Lmax</code>) holds ~900M keys (90%), <code>L5</code> holds ~90M (9%), and{' '}
                <code>L0–L4</code> combined hold just ~10M keys (1%). Spending a flat 10 bits/key everywhere burns{' '}
                <code>1.125 GiB</code> just on <code>L6</code> while still leaving 5+ upper levels at a 1% false-positive
                rate. Under <strong>Monkey</strong>, keeping 14–16 bits/key on tiny <code>L0–L4</code> costs only ~20 MiB
                total and drives upper-level false positives near 0%, freeing you to switch <code>L5</code> to Ribbon
                filters (~7 BPE) and trim <code>L6</code> down to ~5 bits/key — hitting the ~650 MiB cap with the lowest
                possible expected wasted disk I/O.
              </p>
              <p>
                Why the distractors fail: <strong>(A)</strong> uniform 5 bits/key spikes every single upper level to ~9%
                FPR (~0.90 wasted reads across 10 candidate files!); <strong>(B)</strong> disables filters on tiny{' '}
                <code>L0–L4</code>, forcing unconditional disk reads on all upper-level files just to save ~12 MiB; and{' '}
                <strong>(D)</strong> pushes <MathFormula tex="k" /> from 7 to 20 at 10 bits/key, saturating the bit array
                to ~86% ones and making FPR 5× worse without saving any RAM. For hit-heavy workloads, RocksDB&apos;s{' '}
                <code>optimize_filters_for_hits = true</code> goes even further by omitting the <code>Lmax</code> filter
                entirely (~90% RAM savings).
              </p>
            </>
          ),
        },
        {
          id: 'lsm-compaction-interactive-lab',
          title: 'Interactive Lab: LSM-Tree, Bloom Filters & Compaction Engine',
          subtitle:
            'Now that you know Bloom filters, RUM amplifications, and Size-Tiered vs. Leveled compaction, run live writes, tombstones, range scans, and merges.',
          tag: 'Hands-On Lab',
          takeaway:
            'Watch how immutable flushes, Bloom filters, Merging Iterator range scans, tombstones, and Leveled vs. Size-Tiered compaction directly drive Write, Read, and Space Amplification.',
          visual: <LsmCompactionLab />,
          terms: ['MemTable', 'SSTable', 'Bloom Filter', 'Tombstone', 'Leveled Compaction', 'Size-Tiered Compaction'],
          notes: (
            <>
              <p>Try these five guided experiments in the live LSM engine:</p>
              <ol>
                <li>
                  <strong>Tombstone Shadowing:</strong> Click <strong>Point Get</strong> with the prefilled key{' '}
                  <code>k42</code>. Watch step-by-step as <code>L0/SST-6</code>&apos;s tombstone (<code>k42:†</code>)
                  stops the lookup and returns <em>DELETED</em> even though <code>L2/SST-1</code> still holds{' '}
                  <code>k42:old</code>.
                </li>
                <li>
                  <strong>Authentic Bloom False Positive:</strong> Click <strong>Bloom FP</strong> to probe an absent
                  key whose two hash positions <code>h₁, h₂</code> collide in an SSTable&apos;s 12-bit filter —
                  observing <code>+1 I/O</code> alongside clean <code>BLOOM SKIP (0 I/O)</code> saves on other files!
                </li>
                <li>
                  <strong>Merging Iterator Range Scan:</strong> Click <strong>Scan [k10..k50]</strong> to see why
                  range scans cannot use Bloom filters and must open iterators across every overlapping SSTable, merging
                  by <code>(key ASC, seq DESC)</code> to skip shadowed values (<code>k25:v1</code>) and tombstones.
                </li>
                <li>
                  <strong>Leveled Compaction &amp; Bottommost Tombstone Purge:</strong> Keep mode on{' '}
                  <strong>Leveled</strong>, click <strong>Compact</strong> once (<code>L0 → L1</code> preserves{' '}
                  <code>k42:†</code> because L2 is below!), then click <strong>Compact</strong> again (
                  <code>L1 → L2</code> physically reclaims both <code>k42:†</code> and <code>k42:old</code>!).
                </li>
                <li>
                  <strong>Size-Tiered Trade-off &amp; 2× Transient Cliff:</strong> Click <strong>Reset</strong>, switch
                  to <strong>Size-Tiered</strong>, and click <strong>Compact</strong> three times (<code>L0 → L1</code>,{' '}
                  <code>L1 → L2</code>, and bottommost <code>L2</code> major merge). Notice lower entry-level WA,
                  overlapping runs, and the transient Space Amp spike toward <code>~2×</code>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'btree-vs-lsm-metric-chart',
          title: 'Quantitative Showdown: B+Tree vs. Leveled LSM vs. Size-Tiered LSM',
          subtitle:
            'Comparing physical Write Amplification on 100-byte random updates alongside Read, Space, and Range Scan trade-offs.',
          tag: 'Quantitative Comparison',
          fragments: 3,
          takeaway:
            'LSM-trees slash random-update Write Amplification by 6–20× vs. B+Tree page rewrites and halve space via dense compression, while B+Trees retain lower Read Amp on uncached range scans.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Physical Write Amplification (Bytes Written to Storage per 100 B Random Key Update)"
                defaultScale="log"
                items={[
                  {
                    label: 'B+Tree (16 KiB Page Update)',
                    sublabel: 'InnoDB / PostgreSQL uncoalesced random leaf dirtying',
                    value: 164,
                    displayValue: '~164×',
                    tone: 'danger',
                  },
                  {
                    label: 'B+Tree (Buffer Pool Coalesced — 4×)',
                    sublabel: 'Hot 16 KiB leaf absorbs 4 random 100 B updates before flush',
                    value: 41,
                    displayValue: '~41×',
                    tone: 'warn',
                  },
                  {
                    label: 'Leveled LSM-Tree (RocksDB)',
                    sublabel: 'T=10, 4 levels, Dynamic Level Sizing + min-overlap pick',
                    value: 20,
                    displayValue: '~15–25×',
                    tone: 'purple',
                  },
                  {
                    label: 'Size-Tiered LSM (Cassandra)',
                    sublabel: 'T=4 tiers, single sequential write per tier merge',
                    value: 8,
                    displayValue: '~6–10×',
                    tone: 'ok',
                  },
                ]}
                footnote="Apples-to-apples magnitudes for 100 B random key updates (excluding SSD FTL GC, which also favors LSM sequential writes). Large 4 KiB+ value separation (WiscKey) is compared in §5.2.2."
              />
              <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', height: '100%', minWidth: 0 }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--danger)' }}>
                      B+Tree (PG / InnoDB)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      <strong>Best at:</strong> Point reads, short range scans, moderate writes fitting in Buffer Pool.{' '}
                      <strong>SA:</strong> ~1.3–1.5× (leaf fragmentation).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', height: '100%', minWidth: 0 }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--purple)' }}>
                      Leveled LSM (RocksDB)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      <strong>Best at:</strong> SSD-space-constrained fleets, balanced read/write OLTP, KV stores.{' '}
                      <strong>SA:</strong> ~1.11× + dense LZ4/Zstd!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', height: '100%', minWidth: 0 }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--ok)' }}>
                      Size-Tiered LSM (Cassandra)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      <strong>Best at:</strong> Extreme write ingestion / append-heavy telemetry with 50% disk headroom.{' '}
                      <strong>SA:</strong> ~2.0× transient peak.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['B+Tree vs LSM-Tree', 'Write Amplification', 'Space Amplification', 'MyRocks'],
          notes: (
            <>
              <p>
                A critical Staff-level nuance: <strong>B+Trees are NOT obsolete!</strong> If your working set fits in
                the Buffer Pool (so 50 random updates to the same hot leaf page coalesce in RAM before a single
                checkpoint flush), B+Tree effective write amplification drops sharply while offering simpler
                single-path point reads, zero background compaction jitter, and faster short range scans (scanning one
                contiguous leaf chain instead of merging iterators across L0..Lk).
              </p>
              <p>
                Conversely, when datasets are 10×–100× larger than RAM, keys arrive randomly, SSD space is expensive
                (cloud EBS/NVMe), or ingestion rates saturate random IOPS, LSM-trees win decisively.
              </p>
              <Callout kind="production" title="Embedded Engine Choice: SQLite Single-File WAL vs. Embedded RocksDB">
                When embedding a storage engine inside an application or edge service, the B+Tree vs. LSM choice shows
                up directly as <strong>SQLite (B+Tree + WAL mode)</strong> vs. <strong>RocksDB (Leveled LSM)</strong>:
                SQLite gives you full SQL, zero-ops ACID transactions in a single portable file, blazing point/range
                reads when the working set fits in page cache, and predictable latency with zero compaction stalls (one
                writer at a time). Embedded RocksDB wins when you need high-concurrency random key-value ingestion
                (&gt;100k writes/sec), dense block compression on multi-terabyte NVMe datasets, or custom prefix/TTL
                compaction filters inside distributed state stores (Kafka Streams, TiKV, CockroachDB).
              </Callout>
            </>
          ),
        },
        {
          id: 'compaction-rum-check',
          title: 'Mechanism Check: Sudden ENOSPC Outage Under Size-Tiered Compaction',
          subtitle: 'Diagnosing a classic RUM Conjecture failure in a high-utilization SSD cluster.',
          tag: 'Retrieval Check',
          takeaway:
            'Size-Tiered Compaction needs ~50% free disk headroom for transient 2× merges; high-utilization clusters (>75% full) require Leveled Compaction (~1.11× SA).',
          visual: (
            <CheckQuestion
              scenario="A telemetry storage cluster runs NVMe SSDs at 82% utilization. To minimize SSD write wear, the team configures Size-Tiered (Universal) Compaction. Two weeks later, despite logical dataset size growing only 4%, multiple nodes crash with ENOSPC (No Space Left on Device) right after background compaction starts."
              prompt="What caused the ENOSPC outage, and which architectural change fixes the root cause without doubling the SSD fleet?"
              options={[
                {
                  id: 'a',
                  label: 'Bloom filters leaked RAM onto disk; disabling Bloom filters frees 50% of SSD space.',
                  detail: 'Bloom filters are ~1% of key data, not 50% of SSD capacity.',
                },
                {
                  id: 'b',
                  label: 'Size-Tiered Compaction merges the largest tier into a brand-new file before unlinking old runs, requiring ~2× transient space (~164% of disk); switch to Leveled Compaction (~1.11× SA, small 64 MiB incremental merges).',
                  detail: 'Applies the RUM Conjecture: trade higher WA for drastically lower steady & transient SA.',
                },
                {
                  id: 'c',
                  label: 'Increase the MemTable write_buffer_size from 64 MiB to 4 GiB so compaction never runs.',
                  detail: 'Only delays flushing and increases crash-log replay time.',
                },
                {
                  id: 'd',
                  label: 'Delete older keys with point Delete(k) calls while the disk is at 82% to immediately shrink files.',
                  detail: 'Point deletes append tombstones and initially increase disk usage.',
                },
              ]}
              correctId="b"
              explanation="Size-Tiered Compaction must keep the input runs intact on disk until the merged output file finishes writing and fsyncs — causing up to a 2× transient Space Amplification spike! At 82% utilization, merging the largest tier immediately overflows the disk. Switching to Leveled Compaction (with 64 MiB SSTables and T=10) drops steady-state SA to ~1.11× and merges only small overlapping file groups at a time, eliminating the 2× cliff (at the RUM trade-off of higher Write Amplification)."
            />
          ),
          terms: ['Size-Tiered Compaction', 'Leveled Compaction', 'ENOSPC', 'Space Amplification'],
          notes: (
            <>
              <p>
                This exact outage pattern is famous in Apache Cassandra and RocksDB Universal Compaction operations:
                nodes running Size-Tiered Compaction Strategy (STCS) above 50% disk utilization appear healthy for weeks
                until the largest tier accumulates 4 multi-hundred-GB SSTables. Because crash-safe compaction{' '}
                <strong>cannot unlink</strong> the old input runs until the brand-new merged SSTable finishes streaming
                and <code>fsync()</code>ing, disk demand spikes temporarily to ~2× (at 82% utilization, ~164% of disk!)
                and immediately crashes with <code>ENOSPC</code>. Switching to <strong>Leveled Compaction</strong> caps
                steady-state Space Amp at ~1.11× and merges only small 64 MiB overlapping groups incrementally.
              </p>
              <p>
                Why the distractors fail: <strong>(A)</strong> misdiagnoses Bloom filters (~1% of key size) as taking 50%
                of SSD space; <strong>(C)</strong> increasing <code>write_buffer_size</code> to 4 GiB only delays
                flushing and balloons crash-log replay time without preventing the largest-tier 2× merge spike; and{' '}
                <strong>(D)</strong> running point <code>Delete(k)</code> appends new tombstone records to disk, pushing
                an already-82%-full drive even closer to 100% until bottommost compaction runs!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'production-lsm-internals-wisckey',
      number: '5.2.2',
      title: 'Production LSM Failure Modes & WiscKey Key-Value Separation',
      depth: 'internals',
      summary:
        'Debugging the three sharpest production LSM cliffs — L0 Write Stalls, Tombstone Storms (and Range Tombstones), and large-value compaction thrashing solved by WiscKey / RocksDB BlobDB.',
      prerequisites: [
        'Section 5.2.1 (RUM Conjecture, Size-Tiered vs. Leveled Compaction)',
      ],
      terms: [
        'Write Stall',
        'Compaction Debt',
        'Snapshot Pinning',
        'Tombstone Storm',
        'Range Tombstone',
        'DeleteRange',
        'Time-Window Compaction',
        'Column Family',
        'WiscKey',
        'Key-Value Separation',
        'vLog',
        'BlobDB',
      ],
      slides: [
        {
          id: 'l0-write-stalls',
          title: 'Production Failure Mode 1: L0 Write Stalls & Compaction Debt',
          subtitle:
            'When foreground MemTable flushes outpace L0 → L1 compaction, RocksDB deliberately throttles or halts all writes to prevent catastrophic read amplification.',
          tag: 'Tail Latency Cliff',
          fragments: 2,
          takeaway:
            'L0 write stalls occur when flush ingress outpaces L0→L1 compaction drain; parallelize L0→L1 with max_subcompactions, tune background jobs, and rate-limit compaction I/O.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <L0WriteStallSvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.78rem', marginBottom: '0.12rem' }}>
                      RocksDB L0 Trigger Ladder (4 / 20 / 36)
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                      4: start L0→L1 · 20: sleep writers · 36: HARD STOP writes!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.78rem', marginBottom: '0.12rem' }}>
                      Diagnostics &amp; Mitigations
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      Watch <code>rocksdb.l0.num.files</code> &amp; <code>actual.delayed.write.rate</code>; set{' '}
                      <code>max_subcompactions &gt; 1</code> + <code>RateLimiter</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Write Stall', 'Compaction Debt', 'level0_stop_writes_trigger', 'max_subcompactions', 'RateLimiter'],
          notes: (
            <>
              <p>
                A classic production surprise in LSM engines: p50 write latency is a silky-smooth{' '}
                <code>0.3 ms</code>, yet every 15 minutes <strong>p99.9 write latency spikes to 4–12 seconds</strong>!
                Nine times out of ten, the culprit is an <strong>L0 Write Stall</strong>.
              </p>
              <h4>Why Does RocksDB Stall Foreground Writers?</h4>
              <p>
                Because every <code>L0</code> SSTable covers the entire key range, <strong>every</strong> overlapping
                L0 file must be checked on reads — and normally only one compaction thread can merge <code>L0 → L1</code>{' '}
                at a time. If incoming writes fill and flush MemTables faster than <code>L0 → L1</code> drains them,
                <code>L0</code> accumulates unboundedly. To protect the database from read-amplification collapse and
                OOM, RocksDB enforces a three-step backpressure ladder:
              </p>
              <ul>
                <li>
                  <code>level0_file_num_compaction_trigger</code> (default <code>4</code>): kick off background L0→L1
                  compaction.
                </li>
                <li>
                  <code>level0_slowdown_writes_trigger</code> (default <code>20</code>): artificially sleep foreground
                  writers to cap ingress rate (delayed writes).
                </li>
                <li>
                  <code>level0_stop_writes_trigger</code> (default <code>36</code>): <strong>hard-block all writes</strong>{' '}
                  until background compaction reduces L0 file count!
                </li>
              </ul>
              <Callout kind="production" title="Subcompactions & I/O Rate Limiting">
                Setting <code>max_subcompactions &gt; 1</code> splits a single <code>L0 → L1</code> compaction into
                parallel key-range shards across multiple CPU cores! Simultaneously, attaching a RocksDB{' '}
                <code>RateLimiter</code> to background flushes/compactions prevents bursts of compaction writes from
                saturating NVMe queues and starving foreground user reads.
              </Callout>
              <Callout kind="pitfall" title="Long-Lived Snapshots & Leaked Iterators Pinning Compaction">
                Another silent production cliff in RocksDB, TiKV, and CockroachDB: holding a read{' '}
                <strong>Snapshot</strong> (or forgetting to close a <code>DB::NewIterator()</code> handle) pins the
                oldest active <code>snapshot_seq</code>! Compaction <em>cannot</em> discard any overwritten version or
                tombstone newer than that pinned sequence number — causing disk space to bloat unboundedly and reads to
                crawl through stale versions until the leaked iterator is killed!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Evolution of Development Priorities in Key-value Stores Serving Large-scale Applications: The RocksDB Experience',
              authors: 'Siying Dong, Andrew Kryczka, Yanqin Jin, Michael Stumm',
              venue: 'USENIX FAST',
              year: 2021,
            },
          ],
        },
        {
          id: 'tombstone-storms-and-range-deletes',
          title: 'Production Failure Mode 2: Tombstone Storms & Range Tombstones',
          subtitle:
            'Why using an LSM-tree as a FIFO work queue with point deletes causes 10-second scan timeouts — and how Range Tombstones and TWCS eliminate them.',
          tag: 'Range Scan Trap',
          fragments: 2,
          takeaway:
            'Millions of point tombstones force range iterators to scan dead keys (causing multi-second timeouts); replace bulk deletes with O(1) Range Tombstones or TTL Time-Window Compaction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <TombstoneStormsSvg />
              </Fragment>

              <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)', padding: '0.55rem 0.72rem', height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.82rem', marginBottom: '0.25rem' }}>
                      2. Fix A: Range Tombstones (DeleteRange)
                    </div>
                    <div className="mono" style={{ padding: '0.35rem 0.5rem', background: 'var(--bg-elevated)', border: '1px solid var(--ok)', borderRadius: 5, fontSize: '0.74rem', fontWeight: 700, color: 'var(--ok)', marginBottom: '0.35rem' }}>
                      DeleteRange([&quot;q:000000&quot;, &quot;q:500001&quot;)) → 1 record!
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Stored in a dedicated SSTable Range Deletion Block. Iterators jump directly to <code>q:500001</code> in{' '}
                      <MathFormula tex="O(1)" /> — zero point-tombstone scanning!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)', padding: '0.55rem 0.72rem', height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.82rem', marginBottom: '0.25rem' }}>
                      3. Fix B: First-In First-Out (FIFO) / Time-Window Compaction (TWCS)
                    </div>
                    <div className="mono" style={{ padding: '0.35rem 0.5rem', background: 'var(--bg-elevated)', border: '1px solid var(--purple)', borderRadius: 5, fontSize: '0.73rem', fontWeight: 700, color: 'var(--purple)', marginBottom: '0.35rem' }}>
                      [Day 1 SST] (expired → unlink!)  [Day 2 SST]  [Day 3 SST]
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Group SSTables by time window. When Time-to-Live (TTL) expires, <code>unlink()</code> the entire obsolete SSTable file —{' '}
                      <strong>0 tombstones and 0 compaction I/O</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Tombstone Storm', 'Range Tombstone', 'DeleteRange', 'TWCS', 'FIFO Compaction'],
          notes: (
            <>
              <p>
                One of the most infamous database production incidents — documented repeatedly across{' '}
                <strong>Apache Cassandra</strong>, <strong>RocksDB</strong>, and <strong>CockroachDB</strong> — is the{' '}
                <strong>Queue-in-an-LSM Tombstone Storm</strong>:
              </p>
              <ol>
                <li>
                  A service stores jobs under sequential keys <code>queue:000001, queue:000002, …</code> and calls{' '}
                  <code>Delete(k)</code> as workers finish each job.
                </li>
                <li>
                  After 500,000 jobs complete, workers run a range query <code>Seek(&quot;queue:000000&quot;) LIMIT 1</code>{' '}
                  to fetch the next pending job.
                </li>
                <li>
                  Because Bloom filters cannot accelerate unbounded range scans and the 500,000 tombstones haven&apos;t
                  yet been purged at the bottommost level, <strong>every single poll decodes and skips 500,000 tombstones</strong>{' '}
                  just to reach <code>queue:500001</code> — driving CPU to 100% and triggering 10-second timeouts!
                  (Cassandra even aborts queries by default via <code>tombstone_failure_threshold = 100000</code>.)
                </li>
              </ol>
              <h4>Production Solutions</h4>
              <ul>
                <li>
                  <strong>Range Tombstones (<code>DeleteRange(start, end)</code>):</strong> Emits a <em>single</em>{' '}
                  interval marker stored in a dedicated SSTable Range Deletion Block. Iterators consult this tiny block
                  and jump straight past the entire deleted interval in <MathFormula tex="O(1)" />!
                </li>
                <li>
                  <strong>FIFO / Time-Window Compaction (TWCS):</strong> For append-only logs, metrics, and TTL caches,
                  partition SSTables into fixed time windows (e.g., 1-hour or 1-day buckets) and never merge across
                  windows. When TTL expires, the engine simply <code>unlink()</code>s the entire obsolete SSTable file
                  with <strong>zero tombstones and zero compaction I/O</strong>!
                </li>
              </ul>
              <Callout kind="pitfall" title="Real-World Outage: Discord’s Cassandra → ScyllaDB Migration (2023)">
                At trillions of chat messages across 177 Apache Cassandra nodes, Discord suffered recurring latency
                cliffs driven by two compounding LSM/runtime traps: bulk message deletes/edits created massive{' '}
                <strong>tombstone storms</strong> on hot channel partitions, while Cassandra&apos;s{' '}
                <strong>JVM Stop-the-World Garbage Collection pauses</strong> stalled compaction and reads under load.
                Migrating to <strong>ScyllaDB</strong> (a C++/Seastar shared-nothing LSM engine with zero JVM GC pauses
                and per-core shard scheduling) cut cluster size from 177 to 72 nodes and slashed p99 read latency from
                40–125 ms down to a flat ~15 ms!
              </Callout>
            </>
          ),
        },
        {
          id: 'wisckey-kv-separation',
          title: 'WiscKey: Key-Value Separation (FAST 2016 → BlobDB & TiKV Titan)',
          subtitle:
            'When values are large (1 KiB–64 KiB), standard LSM compaction wastes 99% of disk bandwidth repeatedly copying value bytes.',
          tag: 'SSD-Conscious Design',
          fragments: 1,
          takeaway:
            'WiscKey writes values once into an append-only vLog and stores only tiny (key → offset, size) pointers in the LSM-tree — slashing compaction WA by ~10× for large 4 KiB+ values.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <WiscKeySvg />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Write Amplification for 4 KiB Random Value Updates (16 B Key + 4 KiB Value)"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'Standard Leveled LSM (Coupled KV)',
                      sublabel: 'Rewrites full 4 KiB value at every level L0 → L1 → L2 → L3',
                      value: 25,
                      displayValue: '~20–30×',
                      tone: 'danger',
                    },
                    {
                      label: 'WiscKey / RocksDB BlobDB (KV Separated)',
                      sublabel: 'Writes 4 KiB value once to vLog; LSM compacts only ~24 B pointers',
                      value: 2.2,
                      displayValue: '~1.5–3×',
                      tone: 'teal',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          terms: ['WiscKey', 'Key-Value Separation', 'vLog', 'BlobDB', 'TiKV Titan', 'Column Family'],
          notes: (
            <>
              <p>
                Suppose your application stores 16-byte keys paired with 4 KiB JSON blobs or images. In a standard Leveled
                LSM-tree with 30× Write Amplification, every 4 KiB value is read and rewritten{' '}
                <strong>120 KiB worth of times</strong> as it cascades from <code>L0 → L1 → L2 → L3</code> — even though
                compaction only needs the <strong>16-byte keys</strong> to keep the index sorted!
              </p>
              <p>
                In <strong>WiscKey (Lu et al., USENIX FAST 2016)</strong>, researchers at UW–Madison decoupled keys from
                values specifically for fast random-read SSDs:
              </p>
              <ul>
                <li>
                  <strong>Append-Only vLog (Value Log):</strong> Incoming <code>(key, value)</code> pairs are appended
                  sequentially to the vLog once (and double as the crash log!).
                </li>
                <li>
                  <strong>Featherweight LSM-Tree:</strong> Stores only <code>(key → vLog_offset, value_size)</code> (~24
                  bytes total). The entire LSM shrinks by <strong>50×–100×</strong>, often fitting completely in RAM
                  and making compaction nearly free!
                </li>
                <li>
                  <strong>Online vLog Garbage Collection:</strong> A background GC thread scans the oldest tail of the
                  vLog, queries the LSM-tree to check whether each entry&apos;s offset is still the live version,
                  re-appends surviving values to the head, and truncates the reclaimed tail.
                </li>
              </ul>
              <Callout kind="production" title="Thresholded BlobDB & RocksDB Column Families">
                Pure KV separation adds 1 extra random SSD read per key during range scans (following pointers into the
                vLog), which hurts tiny 50-byte values. Therefore, production implementations —{' '}
                <strong>RocksDB integrated BlobDB</strong>, <strong>PingCAP TiKV Titan</strong>, and{' '}
                <strong>BadgerDB</strong> — store small values inline in SSTables and separate only values exceeding{' '}
                <code>min_blob_size</code> (e.g., 1 KiB). Even better, RocksDB lets you isolate different workloads into
                separate <strong>Column Families</strong> — independent logical LSM namespaces that <em>share one WAL</em>{' '}
                (for atomic cross-table writes) while keeping separate MemTables, SSTables, and compaction/BlobDB
                settings! (Note: a RocksDB <em>Column Family</em> is a key-value namespace, NOT the columnar analytical
                storage layout we cover next in Section 5.2.3!)
              </Callout>
              <Callout kind="research" title="2024–2026 LSM Frontier: Object-Storage LSMs (SlateDB) & NVMe ZNS">
                Two hardware trends are reshaping modern LSM-trees: (1) <strong>Disaggregated cloud LSMs</strong> like{' '}
                <strong>SlateDB</strong> write immutable SSTables and WAL batches directly to S3-compatible object
                storage (zero local SSD replication cost, instant stateless failover); and (2) <strong>NVMe ZNS (Zoned
                Namespaces)</strong> exposes raw append-only flash erase zones directly to RocksDB/ZenFS so each SSTable
                maps cleanly to a zone, eliminating double garbage collection between LSM compaction and the SSD FTL!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'WiscKey: Separating Keys from Values in SSD-Conscious Storage',
              authors:
                'Lanyue Lu, Thanumalayan Sankaranarayana Pillai, Hariharan Gopalakrishnan, Andrea C. Arpaci-Dusseau, Remzi H. Arpaci-Dusseau',
              venue: 'USENIX FAST',
              year: 2016,
            },
          ],
        },
        {
          id: 'lsm-internals-check',
          title: 'Internals Check: Diagnosing Dual Production LSM Incidents',
          subtitle: 'Pinpointing KV-separation vs. tombstone-storm root causes in a live RocksDB cluster.',
          tag: 'Retrieval Check',
          takeaway:
            'Large-value compaction I/O collapse calls for KV Separation (BlobDB/WiscKey); post-delete range-scan latency spikes call for Range Tombstones or TWCS.',
          visual: (
            <CheckQuestion
              scenario="A RocksDB service runs two Column Families (isolated LSM table namespaces sharing one WAL) on NVMe: (1) 'payloads' stores 16-byte IDs with 16 KiB JSON documents under heavy updates, and NVMe write bandwidth is 95% saturated by L1→L4 compaction; (2) 'jobs' deletes 1M completed jobs/hour via point Delete(k), and SELECT * FROM jobs LIMIT 1 now takes 7 seconds."
              prompt="Which pair of fixes directly addresses BOTH root causes?"
              options={[
                {
                  id: 'a',
                  label: 'Enable RocksDB BlobDB (WiscKey KV separation, min_blob_size=1 KiB) for "payloads", and replace point deletes in "jobs" with DeleteRange() / FIFO-TWCS expiry.',
                  detail: 'Separates 16 KiB blobs out of compaction and eliminates tombstone scanning.',
                },
                {
                  id: 'b',
                  label: 'Increase Bloom filters to 20 bits/key on both column families.',
                  detail: 'Bloom filters neither stop compaction from copying 16 KiB blobs nor accelerate range scans.',
                },
                {
                  id: 'c',
                  label: 'Lower level0_stop_writes_trigger from 36 to 4 on both column families.',
                  detail: 'Would cause immediate constant write stalls without fixing either root cause.',
                },
                {
                  id: 'd',
                  label: 'Disable compaction completely so neither 16 KiB blobs nor tombstones are touched.',
                  detail: 'Unbounded L0 files and tombstones would crash read latency and exhaust storage.',
                },
              ]}
              correctId="a"
              explanation="In 'payloads', standard Leveled Compaction rewrites 16 KiB values ~20× across levels; RocksDB BlobDB (WiscKey) writes blobs once to append-only blob files and compacts only tiny ~24 B pointers! In 'jobs', point Delete(k) left millions of uncompacted tombstones at the start of the key range, forcing every LIMIT 1 scan to skip them; DeleteRange() collapses dead prefixes into a single O(1) range tombstone (and TWCS/FIFO drops expired files with zero tombstones)."
            />
          ),
          terms: ['BlobDB', 'WiscKey', 'DeleteRange', 'Tombstone Storm'],
          notes: (
            <>
              <p>
                Deconstruct both Column Families to see why only <strong>(A)</strong> solves both incidents: In{' '}
                <code>payloads</code>, each 16-byte key carries a 16 KiB JSON blob; under Leveled Compaction (~20–30×
                WA), compaction spends &gt;99% of NVMe write bandwidth copying immutable 16 KiB values across{' '}
                <code>L1–L4</code>. Enabling <strong>RocksDB BlobDB (WiscKey KV separation)</strong> writes blobs once
                to append-only blob files and compacts only tiny ~24 B <code>(key → offset, size)</code> pointers,
                cutting compaction bandwidth by ~10×. In <code>jobs</code>, point <code>Delete(k)</code> leaves millions
                of unpurged tombstones at the front of the key range, forcing every <code>LIMIT 1</code> scan to decode
                and skip them; <code>DeleteRange()</code> replaces millions of point markers with one{' '}
                <MathFormula tex="O(1)" /> range tombstone (or FIFO/TWCS drops expired files cleanly).
              </p>
              <p>
                Why the distractors fail: <strong>(B)</strong> is a classic trap — Bloom filters only accelerate point
                lookups (or exact prefixes) and do <em>nothing</em> to skip tombstones during range scans or reduce blob
                copying; <strong>(C)</strong> lowers <code>level0_stop_writes_trigger</code> to <code>4</code>, causing
                constant immediate write stalls without fixing either bottleneck; and <strong>(D)</strong> disables
                compaction altogether, letting <code>L0</code> files and tombstones accumulate until reads time out and
                disks fill up.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'columnar-analytical-engines',
      number: '5.2.3',
      title: 'Columnar Analytical Engines: Parquet, ClickHouse & DuckDB',
      depth: 'sota',
      summary:
        'How modern OLAP storage formats combine Row Groups, Column Chunks, SIMD-friendly columnar compression (Dictionary, RLE, Delta+Bit-Packing, FSST), Zone Map pruning, and Late Materialization.',
      prerequisites: [
        'Chapter 3 (Row vs. Column Storage Layout Intuition)',
        'Topic 5.1–5.2.2 (Immutable Sorted Files & Background Merging)',
      ],
      terms: [
        'Row Group',
        'Column Chunk',
        'Apache Parquet',
        'ClickHouse MergeTree',
        'Dictionary Encoding',
        'Run-Length Encoding',
        'Delta Bit-Packing',
        'FSST',
        'Zone Map',
        'Late Materialization',
      ],
      slides: [
        {
          id: 'columnar-row-groups-chunks',
          title: 'Columnar File Anatomy: Row Groups, Column Chunks & MergeTree',
          subtitle:
            'Why analytical formats (Apache Parquet, DuckDB, ClickHouse MergeTree) partition tables horizontally into Row Groups and vertically into Column Chunks.',
          tag: 'OLAP Storage Layout',
          fragments: 2,
          takeaway:
            'Hybrid columnar files partition data into ~128 MiB Row Groups, each storing contiguous compressed Column Chunks plus a Footer with min-max stats — and ClickHouse MergeTree merges immutable columnar parts just like an LSM-tree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <ColumnarFileAnatomySvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.78rem', marginBottom: '0.12rem' }}>
                      Row Groups + Column Chunks + Footer
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      ~128 MiB Row Groups bound memory &amp; parallelize workers; Column Chunks allow reading 1–3 columns out of 50.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.78rem', marginBottom: '0.12rem' }}>
                      ClickHouse MergeTree = LSM + Columnar
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      Ingests fast batches as immutable sorted columnar Parts, then asynchronously merges Parts in the background.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Row Group', 'Column Chunk', 'Apache Parquet', 'ClickHouse MergeTree', 'DuckDB'],
          notes: (
            <>
              <p>
                In Chapter 3, we introduced the basic trade-off between row-oriented storage (great for reading/updating
                all columns of 1 user row) and column-oriented storage (great for aggregating 3 columns out of 80 across
                100 million rows). Production analytical engines like <strong>Apache Parquet</strong>,{' '}
                <strong>DuckDB</strong>, and <strong>ClickHouse</strong> refine pure column storage into a two-level
                hybrid layout:
              </p>
              <ol>
                <li>
                  <strong>Horizontal Slicing into Row Groups:</strong> A table is split into horizontal batches of rows
                  (e.g., 128 MiB / ~1M rows in Parquet; 122,880-row Row Groups in DuckDB; 8,192-row index{' '}
                  <em>Granules</em> inside immutable Parts in ClickHouse). This bounds RAM buffering during writes and
                  gives parallel worker threads independent units of work.
                </li>
                <li>
                  <strong>Vertical Packing into Column Chunks &amp; Data Pages:</strong> Inside each Row Group, all
                  values for a single column (e.g., <code>price</code>) are stored contiguously in a{' '}
                  <strong>Column Chunk</strong>, subdivided into compressed <strong>Data Pages</strong>. A query reading
                  <code>SELECT SUM(price)</code> issues a single sequential byte-range read for <code>price</code> and
                  never touches the other 49 columns!
                </li>
                <li>
                  <strong>Self-Describing Metadata Footer:</strong> Stores schema, column byte offsets, and per-Row-Group
                  min/max statistics (Zone Maps) so engines can skip irrelevant chunks with zero data reads.
                </li>
              </ol>
              <Callout kind="production" title="ClickHouse MergeTree: LSM-Trees Meet Columnar Storage">
                Pure Parquet files on S3 are write-once; how does <strong>ClickHouse</strong> ingest millions of rows
                per second while staying columnar? Its <strong>MergeTree</strong> engine behaves just like an LSM-tree:
                every insert batch writes a small immutable sorted columnar <em>Part</em> sequentially to disk, and
                background threads asynchronously merge small Parts into larger sorted Parts!
              </Callout>
            </>
          ),
        },
        {
          id: 'columnar-compression-encodings',
          title: 'Columnar Compression That Beats Both Disk AND CPU Bottlenecks',
          subtitle:
            'Because every value in a Column Chunk shares the same data type and distribution, lightweight encodings achieve 5×–30× shrinkage with SIMD decompression.',
          tag: 'Encoding & Compression',
          fragments: 3,
          takeaway:
            'Type-homogeneous columns unlock Dictionary, RLE, Delta+Bit-Packing, FSST, and Gorilla time-series encodings that cut I/O 10× AND let analytical engines evaluate filters directly on compressed integers!',
          visual: (
            <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.45rem 0.6rem', minWidth: 0 }}>
                  <DictEncodingSvg />
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', padding: '0.45rem 0.6rem', minWidth: 0 }}>
                  <RleEncodingSvg />
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', padding: '0.45rem 0.6rem', minWidth: 0 }}>
                  <DeltaForEncodingSvg />
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', padding: '0.45rem 0.6rem', minWidth: 0 }}>
                  <FsstEncodingSvg />
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Dictionary Encoding', 'Run-Length Encoding', 'RLE', 'Delta Bit-Packing', 'FSST', 'Gorilla Compression'],
          notes: (
            <>
              <p>
                In row-oriented pages, adjacent bytes mix wildly different types (<code>int64 id</code>,{' '}
                <code>varchar url</code>, <code>float64 price</code>, <code>timestamp</code>), limiting general-purpose
                compressors like LZ4 or Zstd to ~2–3× compression. In a columnar engine, every byte inside a Column
                Chunk belongs to the <em>same column</em>, enabling specialized lightweight encodings (often cascaded
                together, e.g., Dictionary → RLE/Bit-Packing):
              </p>
              <ul>
                <li>
                  <strong>Dictionary Encoding:</strong> Maps distinct strings to compact integer IDs (<code>0..D-1</code>
                  ). Turning 16-byte country/status strings into 2–8 bit integers shrinks I/O and turns string equality
                  predicates into 1-cycle integer comparisons!
                </li>
                <li>
                  <strong>Run-Length Encoding (RLE):</strong> Encodes repeated consecutive values as{' '}
                  <code>(value, run_length)</code>. Enormously effective on sorted/clustered low-cardinality columns.
                </li>
                <li>
                  <strong>Delta + Frame-of-Reference (FOR) Bit-Packing:</strong> For monotonic timestamps, auto-increment
                  IDs, or narrow-range integers, store a base value plus tiny deltas packed tightly to exact bit widths
                  (e.g., 5 bits/int instead of 64 bits/int). Modern CPUs unpack bit-packed integers at{' '}
                  <strong>&gt;10 billion integers/sec per core</strong> using AVX2/NEON SIMD!
                </li>
                <li>
                  <strong>FSST (Fast Static Symbol Table — Boncz, Neumann &amp; Leis, VLDB 2020):</strong> Dictionary
                  encoding fails when strings are mostly unique (URLs, JSON keys, user agents). FSST constructs a
                  tiny 255-entry symbol table of frequent 1–8 byte substrings that fits inside CPU L1 cache and supports{' '}
                  <strong>random-access decompression of any single string</strong> without decompressing an entire 64
                  KiB block — standard in <strong>DuckDB</strong> and <strong>Umbra</strong>, and actively proposed for
                  Apache Parquet (<code>parquet-format #531</code>)!
                </li>
              </ul>
              <Callout kind="production" title="Time-Series Specialized Storage: Gorilla Delta-of-Delta & XOR Compression">
                Monitoring and observability engines (<strong>Meta Gorilla</strong>, <strong>Prometheus TSDB</strong>,{' '}
                <strong>VictoriaMetrics</strong>) push columnar encoding even further for metric streams of{' '}
                <code>(timestamp, float64)</code> pairs (Pelkonen et al., PVLDB 2015): regular 60-second scrape intervals
                yield <strong>delta-of-delta = 0</strong> encoded in a single <strong>1 bit</strong>, while consecutive
                floating-point readings share nearly identical sign/exponent/high-mantissa bits so{' '}
                <strong>XORing adjacent floats</strong> collapses a 16-byte sample down to{' '}
                <strong>~1.37 bytes (~12× compression)</strong>!
              </Callout>
              <Callout kind="research" title="2024–2026 Post-Parquet Frontier: ALP, BtrBlocks, FastLanes, Vortex & Lance">
                Because Apache Parquet (2013) predates modern 50 GB/s NVMe arrays and multimodal AI training, a new
                generation of columnar formats is emerging: <strong>DuckDB ALP</strong> (Afroozeh et al., SIGMOD 2024)
                losslessly converts decimal doubles into bit-packed integers for 3–5× faster float decoding;{' '}
                <strong>BtrBlocks</strong> (Kuschewski et al., SIGMOD 2023) recursively cascades lightweight encodings
                (RLE, FOR, Dictionary, FSST, Pseudodecimal) using fast sample-based selection to beat Parquet+Zstd in
                both size and decompression speed; <strong>FastLanes</strong> (Afroozeh &amp; Boncz, PVLDB 2023)
                reorders tuple layouts into SIMD-register-aligned virtual lanes so 1024-value bit-unpacking and RLE run
                at memory-bandwidth speed across AVX-512/NEON/GPU; <strong>Vortex</strong> enables zero-copy
                compressed compute; and <strong>Lance</strong> provides <MathFormula tex="O(1)" /> random row access
                for billion-row ML/vector datasets where Parquet&apos;s Row-Group seek overhead hurts!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'FSST: Fast Random Access String Compression',
              authors: 'Peter Boncz, Thomas Neumann, Viktor Leis',
              venue: 'PVLDB (VLDB)',
              year: 2020,
            },
            {
              label: 'Gorilla: A Fast, Scalable, In-Memory Time Series Database',
              authors:
                'Tuomas Pelkonen, Scott Franklin, Justin Teller, Paul Cavallaro, Qi Huang, Justin Meza, Kaushik Veeraraghavan',
              venue: 'PVLDB (VLDB)',
              year: 2015,
            },
            {
              label: 'BtrBlocks: Efficient Columnar Compression for Data Lakes',
              authors: 'Maximilian Kuschewski, David Sauerwein, Adnan Alhomssi, Viktor Leis',
              venue: 'ACM SIGMOD',
              year: 2023,
            },
            {
              label: 'The FastLanes Compression Layout: Decoding >100 Billion Integers per Second with Scalar Code',
              authors: 'Azim Afroozeh, Peter Boncz',
              venue: 'PVLDB (VLDB)',
              year: 2023,
            },
            {
              label: 'ALP: Adaptive Lossless floating-Point Compression',
              authors: 'Azim Afroozeh, Leonard Kuffo, Peter Boncz',
              venue: 'ACM SIGMOD',
              year: 2024,
            },
          ],
        },
        {
          id: 'zone-maps-late-materialization',
          title: 'Zone Maps (Min-Max Pruning) & Late Materialization',
          subtitle:
            'The fastest byte to process is the byte you never read from disk — and the second fastest is the row you never reconstruct in RAM.',
          tag: 'Query Pruning & Execution',
          fragments: 2,
          takeaway:
            'Zone Maps skip 95–99% of Row Groups using Footer min/max bounds (0 disk/S3 reads), while Late Materialization evaluates predicates on compressed columns and stitches only surviving positions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="mono" style={{ padding: '0.42rem 0.65rem', borderRadius: 6, background: 'var(--accent-soft)', border: '1px solid var(--accent-border)', textAlign: 'center', fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)' }}>
                SELECT SUM(price) FROM orders WHERE date &gt;= &apos;2026-06-01&apos; AND region = &apos;JP&apos;
              </div>

              <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'stretch', flexWrap: 'wrap' }}>
                <Fragment index={0} focusMode="highlight" style={{ flex: '1 1 320px', minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.68rem', borderColor: 'var(--border-strong)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ fontSize: '0.82rem', marginBottom: '0.15rem' }}>
                      Stage 1: Zone Map (Min-Max) Pruning
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                      Read ONLY tiny Footer metadata before touching disk/S3!
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      {[
                        { id: 'RG #1 (Row Group #1)', minMax: 'date: [Jan 01 .. Mar 31]', skip: true },
                        { id: 'RG #2 (Row Group #2)', minMax: 'date: [Apr 01 .. May 31]', skip: true },
                        { id: 'RG #3 (Row Group #3)', minMax: 'date: [Jun 01 .. Aug 31]', skip: false },
                      ].map((rg) => (
                        <div
                          key={rg.id}
                          className="mono"
                          style={{
                            padding: '0.34rem 0.5rem',
                            borderRadius: 6,
                            fontSize: '0.73rem',
                            background: rg.skip ? 'var(--bg-subtle)' : 'var(--ok-soft)',
                            border: rg.skip ? '1px solid var(--border)' : '1.6px solid var(--ok)',
                            opacity: rg.skip ? 0.72 : 1,
                          }}
                        >
                          <div style={{ fontWeight: 700, color: 'var(--text)' }}>
                            {rg.id} — {rg.minMax}
                          </div>
                          <div style={{ fontWeight: 700, color: rg.skip ? 'var(--danger)' : 'var(--ok)' }}>
                            {rg.skip ? 'SKIPPED (max < Jun 01 → 0 BYTES READ!)' : 'MATCHES → READ ONLY 3 OF 50 COLUMNS'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Fragment>

                <div style={{ flex: '1.35 1 410px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                    <div className="panel-box" style={{ padding: '0.52rem 0.68rem', borderColor: 'var(--purple-border)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.82rem', marginBottom: '0.28rem' }}>
                        Stage 2A: Filter Compressed Vectors → Selection Vector (Inside RG #3)
                      </div>
                      <div className="lab-grid-2" style={{ gap: '0.45rem' }}>
                        <div style={{ padding: '0.4rem 0.52rem', borderRadius: 6, background: 'var(--purple-soft)', border: '1px solid var(--purple-border)', minWidth: 0 }}>
                          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--purple)' }}>
                            1. Filter Compressed Columns
                          </div>
                          <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text)', marginTop: '0.18rem' }}>
                            region Dict: &apos;JP&apos; ⇒ code == 2<br />
                            date Delta: delta &gt;= 0
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                            Never decompress strings!
                          </div>
                        </div>
                        <div style={{ padding: '0.4rem 0.52rem', borderRadius: 6, background: 'var(--accent-soft)', border: '1px solid var(--accent-border)', minWidth: 0 }}>
                          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)' }}>
                            2. Selection Vector (Row IDs)
                          </div>
                          <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)', marginTop: '0.2rem' }}>
                            pos = [14, 892]
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                            Only 2 of 1,000,000 rows survived!
                          </div>
                        </div>
                      </div>
                    </div>
                  </Fragment>

                  <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                    <div className="panel-box" style={{ padding: '0.52rem 0.68rem', borderColor: 'var(--ok)', background: 'var(--ok-soft)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                        Stage 2B: Fetch ONLY Surviving Offsets from price Column (Late Stitch!)
                      </div>
                      <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text)' }}>
                        SUM(price[14], price[892]) — 47 unused cols &amp; 999,998 rows NEVER materialized!
                      </div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.18rem' }}>
                        Early Materialization would have stitched 1M tuples up front — blowing out L2/L3 cache &amp; memory bandwidth.
                      </div>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          terms: ['Zone Map', 'Min-Max Pruning', 'Late Materialization', 'Selection Vector', 'Early Materialization'],
          notes: (
            <>
              <h4>1. Zone Maps (Small Materialized Aggregates / Min-Max Pruning)</h4>
              <p>
                Every Parquet Row Group, DuckDB Row Group, and ClickHouse Granule stores tiny metadata in its header/footer:
                the <code>[min, max]</code> value (and <code>null_count</code>) of each column inside that block. When a
                query filters <code>WHERE date &gt;= &apos;2026-06-01&apos;</code>, any Row Group whose{' '}
                <code>max(date) &lt; &apos;2026-06-01&apos;</code> is <strong>pruned completely before a single data byte
                is fetched from NVMe or S3</strong>!
              </p>
              <p>
                <strong>Crucial Catch — Data Ordering:</strong> Zone Maps only prune effectively when data is{' '}
                <em>clustered or sorted</em> along the filtered column! If rows arrive randomly shuffled by date, every
                Row Group has <code>min = Jan 01, max = Dec 31</code> and <strong>0% of Row Groups get pruned</strong>!
                That is why ClickHouse requires a primary <code>ORDER BY</code> key and lakehouses (Iceberg, Delta
                Lake) run background sorting or <strong>Z-Order / Hilbert space-filling curves</strong> (interleaving
                bits of multiple columns into a 1D sort order so rows near each other in 2D/3D stay clustered in the
                same Row Groups).
              </p>
              <h4>2. Late Materialization (Abadi et al., ICDE 2007)</h4>
              <p>
                Once RG #3 passes Zone Map pruning, a naive <em>Early Materialization</em> engine would read{' '}
                <code>date</code>, <code>region</code>, and <code>price</code> together and stitch 1 million full row
                structs in memory before filtering. <strong>Late Materialization</strong> (used by DuckDB, ClickHouse,
                and <strong>Velox</strong> — Meta&apos;s open-source C++ vectorized execution library powering Presto
                and Spark) keeps columns strictly separate:
              </p>
              <ol>
                <li>Scan only compressed <code>date</code> and <code>region</code> vectors.</li>
                <li>Emit a tiny <strong>Selection Vector</strong> (list of surviving row offsets, e.g., <code>[14, 892]</code>).</li>
                <li>Fetch <em>only</em> offsets <code>14</code> and <code>892</code> from the <code>price</code> column!</li>
              </ol>
              <Callout kind="research" title="Bridge to Chapter 8: Vectorized Execution">
                Late Materialization pairs directly with <strong>Vectorized SIMD Execution</strong> (processing 1,024–2,048
                column values per batch inside CPU L1 cache), which we build from scratch in Chapter 8!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Materialization Strategies in a Column-Oriented DBMS',
              authors: 'Daniel J. Abadi, Daniel S. Myers, David J. DeWitt, Samuel R. Madden',
              venue: 'IEEE ICDE',
              year: 2007,
            },
          ],
        },
        {
          id: 'columnar-sota-check',
          title: 'SOTA Check: Why Did a Selective Parquet Query Scan 1.8 TB of a 10 TB Table?',
          subtitle: 'Applying Zone Maps, clustering order, and column projection to a real lakehouse incident.',
          tag: 'Retrieval Check',
          takeaway:
            'Zone Maps require physical sort/clustering order aligned with query predicates; unsorted columns span the full [min, max] range in every Row Group, defeating pruning.',
          visual: (
            <CheckQuestion
              scenario="A 10 TB Apache Parquet lakehouse table has 50 columns (including 3 giant JSON payload columns) and is physically sorted by customer_id. Analysts run SELECT COUNT(*), SUM(amount) FROM events WHERE event_date = '2026-06-15' AND status = 'FAILED' (matching 0.2% of rows). Yet the query reads 1.8 TB of column chunks across EVERY single Row Group — 0% Row Group pruning!"
              prompt="Why did Parquet Zone Maps prune 0% of Row Groups, and which change slashes bytes scanned by >99%?"
              options={[
                {
                  id: 'a',
                  label: 'Parquet does not store min/max statistics for date columns; switch from Parquet to CSV.',
                  detail: 'Parquet Footers natively store per-Row-Group min/max statistics for dates and numbers.',
                },
                {
                  id: 'b',
                  label: 'Because rows are sorted by customer_id, every Row Group contains events spanning all dates (min=Jan 1, max=Dec 31), defeating Zone Map pruning; re-sort/partition by (event_date, status) so Zone Maps prune >99% of Row Groups.',
                  detail: 'Aligning physical clustering with filter predicates unlocks Zone Map skipping + RLE compression!',
                },
                {
                  id: 'c',
                  label: 'Disable Dictionary Encoding and RLE so Parquet can read raw uncompressed bytes faster.',
                  detail: 'Disabling lightweight columnar encoding increases S3/NVMe I/O by 5–10×.',
                },
                {
                  id: 'd',
                  label: 'Replace Late Materialization with Early Materialization so all 50 columns (including JSON payloads) are stitched first.',
                  detail: 'Would explode I/O from 1.8 TB to the full 10 TB!',
                },
              ]}
              correctId="b"
              explanation="Column projection already saved the query from reading the 47 unused columns (1.8 TB instead of 10 TB), but because the table was sorted by customer_id, events from '2026-06-15' were scattered across every single Row Group! Thus every Row Group's Zone Map reported [min_date = Jan 01, max_date = Dec 31], preventing any skipping. Partitioning/sorting by (event_date, status) clusters matching rows into <1% of Row Groups, enabling Zone Maps to skip >99% of Row Groups with zero I/O AND making RLE/Delta compression dramatically tighter!"
            />
          ),
          terms: ['Zone Map', 'Parquet Row Group', 'clustering order', 'column projection'],
          notes: (
            <>
              <p>
                Notice what <strong>already</strong> worked vs. what failed in this 10 TB Parquet query: column
                projection skipped the 47 unused columns (including the 3 giant JSON payload columns), bringing the read
                surface down from 10 TB to 1.8 TB. However, because the table is physically sorted by{' '}
                <code>customer_id</code>, events from <code>2026-06-15</code> are scattered uniformly across{' '}
                <em>every single Row Group</em>! As a result, every Row Group&apos;s Footer Zone Map reports{' '}
                <code>[min = Jan 01, max = Dec 31]</code>, so <strong>0% of Row Groups can be skipped</strong>.
                Re-sorting or partitioning by <code>(event_date, status)</code> clusters matching rows into &lt;1% of Row
                Groups, unlocking &gt;99% Zone Map pruning AND dramatically tighter RLE/Delta compression.
              </p>
              <p>
                Why the distractors fail: <strong>(A)</strong> Parquet Footers natively track per-Row-Group min/max
                stats for dates and numbers, and CSV would eliminate both column projection and encodings;{' '}
                <strong>(C)</strong> disabling Dictionary and RLE encodings bloats S3/NVMe I/O by 5–10×; and{' '}
                <strong>(D)</strong> Early Materialization would read and reconstruct all 50 columns (including JSON
                blobs) up front, exploding I/O from 1.8 TB back to 10 TB! For queries that filter on multiple
                independent columns, lakehouses (Iceberg, Delta Lake) use <strong>Z-Order / Hilbert curves</strong> to
                preserve multi-dimensional locality.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
