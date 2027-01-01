import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { EevdfSchedulerLab } from './labs/EevdfSchedulerLab';

function StrideScheduleSvg() {
  const winners = ['A', 'B', 'C', 'C', 'C', 'A', 'C', 'C'] as const;
  const rows: Array<{
    id: 'A' | 'B' | 'C';
    label: string;
    stride: string;
    share: string;
    color: string;
    soft: string;
    vals: number[];
  }> = [
    {
      id: 'A',
      label: 'A (100 tix)',
      stride: 'S=100',
      share: '2/8 = 25.0%',
      color: 'var(--accent)',
      soft: 'var(--accent-soft)',
      vals: [0, 100, 100, 100, 100, 100, 200, 200, 200],
    },
    {
      id: 'B',
      label: 'B (50 tix)',
      stride: 'S=200',
      share: '1/8 = 12.5%',
      color: 'var(--purple)',
      soft: 'var(--purple-soft)',
      vals: [0, 0, 200, 200, 200, 200, 200, 200, 200],
    },
    {
      id: 'C',
      label: 'C (250 tix)',
      stride: 'S=40',
      share: '5/8 = 62.5%',
      color: 'var(--ok)',
      soft: 'var(--ok-soft)',
      vals: [0, 0, 0, 40, 80, 120, 120, 160, 200],
    },
  ];

  const colorMap = {
    A: { fill: 'var(--accent)', soft: 'var(--accent-soft)' },
    B: { fill: 'var(--purple)', soft: 'var(--purple-soft)' },
    C: { fill: 'var(--ok)', soft: 'var(--ok-soft)' },
  };

  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Deterministic Stride Scheduling 8-quantum worked trace showing pass counters converging at 200 with exact 25 percent, 12.5 percent, and 62.5 percent CPU shares"
    >
      {/* Header */}
      <text x="16" y="18" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Worked Stride Trace (L = 10,000 · Rule: run min pass, then pass += S)
      </text>
      <text x="764" y="18" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Total tickets = 400
      </text>

      {/* Dispatch timeline row */}
      <text x="16" y="47" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
        Dispatched
      </text>
      <text x="166" y="47" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Init
      </text>
      {winners.map((w, idx) => {
        const x = 196 + idx * 56;
        return (
          <g key={idx}>
            <rect x={x} y="28" width="52" height="26" rx="4" fill={colorMap[w].fill} />
            <text x={x + 26} y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">
              q{idx + 1}: {w}
            </text>
          </g>
        );
      })}
      <text x="706" y="47" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Exact Share
      </text>

      {/* Pass counter rows */}
      {rows.map((row, rIdx) => {
        const y = 64 + rIdx * 42;
        return (
          <g key={row.id}>
            {/* Row Label */}
            <rect x="16" y={y} width="118" height="34" rx="5" fill={row.soft} stroke={row.color} strokeWidth="1.2" />
            <text x="75" y={y + 15} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={row.color}>
              {row.label}
            </text>
            <text x="75" y={y + 28} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {row.stride}
            </text>

            {/* Cells: Init + q1..q8 */}
            {row.vals.map((val, cIdx) => {
              const x = cIdx === 0 ? 140 : 196 + (cIdx - 1) * 56;
              const isWinner = cIdx > 0 && winners[cIdx - 1] === row.id;
              return (
                <g key={cIdx}>
                  <rect
                    x={x}
                    y={y}
                    width="52"
                    height="34"
                    rx="4"
                    fill={isWinner ? row.soft : 'var(--bg-elevated)'}
                    stroke={isWinner ? row.color : 'var(--border)'}
                    strokeWidth={isWinner ? '1.6' : '1'}
                  />
                  <text
                    x={x + 26}
                    y={y + 21}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="var(--font-mono)"
                    fontWeight={isWinner ? '700' : '500'}
                    fill={isWinner ? row.color : 'var(--text-muted)'}
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Final Share */}
            <rect x="648" y={y} width="116" height="34" rx="5" fill={row.soft} stroke={row.color} strokeWidth="1.2" />
            <text x="706" y={y + 21} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill={row.color}>
              {row.share}
            </text>
          </g>
        );
      })}

      {/* Footer note */}
      <text x="390" y="206" textAnchor="middle" fontSize="10.3" fill="var(--text-muted)">
        After 8 quanta all pass counters tie at 200: observed CPU ratios (2 : 1 : 5) match ticket ratios (100 : 50 : 250) with ZERO variance!
      </text>
    </svg>
  );
}

function FluidToVirtualTimeSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Graph comparing ideal fluid-flow GPS virtual clock V(t) against discrete stair-stepped weighted virtual runtime curves for Task A and Task B"
    >
      <defs>
        <marker id="vtAxis" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left Plot Container */}
      <rect x="14" y="10" width="444" height="200" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="236" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Discrete CPU Steps Tracking Ideal Fluid GPS Clock V(t)
      </text>

      {/* Axes */}
      <line x1="68" y1="184" x2="68" y2="38" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#vtAxis)" />
      <line x1="68" y1="184" x2="442" y2="184" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#vtAxis)" />
      <text x="28" y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-muted)" transform="rotate(-90 28 114)">
        Virtual Time v(t)
      </text>
      <text x="255" y="203" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Wall-Clock Time t (ms)
      </text>

      {/* Grid ticks */}
      <line x1="64" y1="118" x2="428" y2="118" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="64" y1="52" x2="428" y2="52" stroke="var(--border)" strokeDasharray="3 3" />
      <text x="60" y="187" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">0</text>
      <text x="60" y="121" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">1.0</text>
      <text x="60" y="55" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">2.0</text>

      {[
        { t: '0', x: 68 },
        { t: '3', x: 203 },
        { t: '4', x: 248 },
        { t: '7', x: 383 },
        { t: '8', x: 428 },
      ].map((tk) => (
        <text key={tk.t} x={tk.x} y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
          {tk.t}
        </text>
      ))}

      {/* Ideal Fluid GPS Line V(t): (68,184) -> (428,52) */}
      <line x1="68" y1="184" x2="428" y2="52" stroke="var(--purple)" strokeWidth="2.2" strokeDasharray="6 4" />
      <text x="316" y="76" fontSize="10" fontWeight="700" fill="var(--purple)" transform="rotate(-20 316 76)">
        Ideal GPS V(t)
      </text>

      {/* Task A trajectory (w_A = 3 W0, slope 1/3 when running): runs 0..3 and 4..7 */}
      <polyline
        points="68,184 203,118 248,118 383,52 428,52"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.6"
      />
      <text x="128" y="138" fontSize="10" fontWeight="700" fill="var(--accent)">Task A (3× wt)</text>

      {/* Task B trajectory (w_B = W0, slope 1 when running): waits 0..3, runs 3..4, waits 4..7, runs 7..8 */}
      <polyline
        points="68,184 203,184 248,118 383,118 428,52"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.6"
      />
      <text x="308" y="134" fontSize="10" fontWeight="700" fill="var(--ok)">Task B (1× wt)</text>

      {/* Gap highlight at t=3 (x=203) */}
      <line x1="203" y1="118" x2="203" y2="184" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="203" cy="134.5" r="3.5" fill="var(--purple)" />
      <text x="197" y="108" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        A ahead (v_A &gt; V)
      </text>
      <text x="208" y="177" textAnchor="start" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        B behind → runs next!
      </text>

      {/* Exact GPS Convergence Dots */}
      <circle cx="248" cy="118" r="4.5" fill="var(--purple)" stroke="#fff" strokeWidth="1.2" />
      <circle cx="428" cy="52" r="4.5" fill="var(--purple)" stroke="#fff" strokeWidth="1.2" />
      <text x="255" y="113" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">GPS parity!</text>

      {/* Right Equations Card */}
      <rect x="470" y="10" width="296" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="618" y="32" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        Continuous Virtual Time Rules
      </text>

      <rect x="484" y="44" width="268" height="32" rx="5" fill="var(--purple-soft)" />
      <text x="494" y="64" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)" fontWeight="700">
        Ideal GPS: dV/dt = W₀ / Σ_(j∈𝒜) w_j
      </text>

      <rect x="484" y="84" width="268" height="32" rx="5" fill="var(--accent-soft)" />
      <text x="494" y="104" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        Running i: Δv_i = Δt · (W₀ / w_i)
      </text>

      <rect x="484" y="124" width="268" height="32" rx="5" fill="var(--ok-soft)" />
      <text x="494" y="144" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        Waiting i: Δv_i = 0 (waits to catch up)
      </text>

      <text x="618" y="175" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        W₀ = 1024 (nice 0) · 𝒜 = runnable tasks
      </text>
      <text x="618" y="193" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Works for any Δt — picking min v_i bounds lag!
      </text>
    </svg>
  );
}

function CfsRbTreeAndSleeperSvg() {
  return (
    <svg
      viewBox="0 0 780 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Linux CFS internals showing POSIX nice polarity and geometric weight curve, the vruntime-ordered red-black tree with cached rb_leftmost, and the waking-sleeper vruntime starvation trap"
    >
      {/* Left: POSIX nice polarity & 1.25x geometric weight curve */}
      <rect x="8" y="8" width="234" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.3" />
      <text x="125" y="27" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. POSIX nice Polarity
      </text>
      <text x="125" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Lower nice = HIGHER priority!
      </text>

      {[
        { nice: 'nice -20', w: '88,761', bar: 120, color: 'var(--danger)' },
        { nice: 'nice -5', w: '3,121', bar: 76, color: 'var(--warn)' },
        { nice: 'nice  0', w: '1,024', bar: 52, color: 'var(--accent)' },
        { nice: 'nice +5', w: '335', bar: 30, color: 'var(--purple)' },
        { nice: 'nice +19', w: '15', bar: 10, color: 'var(--text-muted)' },
      ].map((row, i) => {
        const y = 56 + i * 26;
        return (
          <g key={row.nice}>
            <text x="16" y={y + 13} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.nice}
            </text>
            <rect x="74" y={y + 2} width={row.bar} height="15" rx="3" fill={row.color} opacity="0.85" />
            <text x={78 + row.bar} y={y + 13} fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {row.w}
            </text>
          </g>
        );
      })}
      <text x="125" y="196" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Each +1 nice divides weight by ~1.25×
      </text>
      <text x="125" y="209" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        (+10 nice ≈ 10× less CPU share)
      </text>

      {/* Middle: CFS Red-Black Tree */}
      <rect x="252" y="8" width="248" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.3" />
      <text x="376" y="27" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. CFS Red-Black Tree (by vruntime)
      </text>

      {/* Edges */}
      <line x1="376" y1="62" x2="322" y2="102" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="376" y1="62" x2="430" y2="102" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="322" y1="102" x2="290" y2="148" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="322" y1="102" x2="354" y2="148" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="430" y1="102" x2="462" y2="148" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Root */}
      <circle cx="376" cy="62" r="18" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.6" />
      <text x="376" y="66" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">v=42</text>

      {/* Left child */}
      <circle cx="322" cy="102" r="17" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="322" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">v=34</text>

      {/* Right child */}
      <circle cx="430" cy="102" r="17" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="430" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">v=58</text>

      {/* Leftmost (cached!) */}
      <circle cx="290" cy="148" r="18" fill="var(--ok)" stroke="var(--ok)" strokeWidth="2" />
      <text x="290" y="152" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="#fff">v=28</text>

      {/* Other leaves */}
      <circle cx="354" cy="148" r="16" fill="var(--bg-elevated)" stroke="var(--text-muted)" strokeWidth="1.4" />
      <text x="354" y="152" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">v=39</text>
      <circle cx="462" cy="148" r="16" fill="var(--bg-elevated)" stroke="var(--text-muted)" strokeWidth="1.4" />
      <text x="462" y="152" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">v=71</text>

      <rect x="264" y="176" width="224" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1" />
      <text x="376" y="190" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        rb_leftmost cached → O(1) pick!
      </text>
      <text x="376" y="203" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Enqueue / dequeue rebalancing: O(log N)
      </text>

      {/* Right: Waking-Sleeper Trap */}
      <rect x="510" y="8" width="262" height="210" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="641" y="27" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        3. The Waking-Sleeper Trap
      </text>
      <text x="641" y="43" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Thread S slept 10 s while Batch B ran:
      </text>

      <rect x="524" y="54" width="234" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="641" y="68" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Thread S wakes: v_S = 50 ms
      </text>
      <text x="641" y="81" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Thread B running: v_B = 10,050 ms
      </text>

      <rect x="524" y="96" width="234" height="48" rx="5" fill="var(--danger)" opacity="0.92" />
      <text x="641" y="113" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fff">
        Without clamping to min_vruntime:
      </text>
      <text x="641" y="128" textAnchor="middle" fontSize="8.8" fill="#fff">
        S stays leftmost &amp; hogs CPU for 10 full s!
      </text>
      <text x="641" y="139" textAnchor="middle" fontSize="8.2" fill="#fff">
        (Starves B completely!)
      </text>

      <rect x="524" y="154" width="234" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="641" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        Clamping v_S ← min_vruntime fixes hogging…
      </text>
      <text x="641" y="185" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        …but then S loses wakeup urgency!
      </text>
      <text x="641" y="199" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        ⇒ Forced CFS’s ad-hoc sleeper hacks!
      </text>
    </svg>
  );
}

function CgroupThrottlingTimelineSvg() {
  return (
    <svg
      viewBox="0 0 780 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Container cgroup v2 cpu.max throttling timeline showing a 16-thread service exhausting its 200 ms CPU quota in 12.5 ms and freezing for 87.5 ms on a 40 percent idle host"
    >
      <rect x="8" y="8" width="764" height="190" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        cgroup v2 cpu.max = &quot;200000 100000&quot; (200 ms Quota / 100 ms Period = K8s 2000m Limit)
      </text>
      <text x="390" y="43" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        16-thread Go / JVM container running on a 32-core host (40% idle!)
      </text>

      {/* 100 ms window from x=76 to x=716 (6.4 px/ms). 12.5 ms = 80 px! */}
      {/* 4 representative thread lanes */}
      {['T1..T4', 'T5..T8', 'T9..T12', 'T13..T16'].map((lbl, idx) => {
        const y = 56 + idx * 24;
        return (
          <g key={lbl}>
            <text x="18" y={y + 15} fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-secondary)">
              {lbl}
            </text>
            {/* Active 0..12.5ms */}
            <rect x="76" y={y} width="80" height="19" rx="3" fill="var(--accent)" />
            <text x="116" y={y + 13} textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#fff">
              RUN (12.5 ms)
            </text>
            {/* Frozen 12.5..100ms */}
            <rect x="158" y={y} width="556" height="19" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.1" strokeDasharray="4 3" />
            {idx === 1 && (
              <text x="436" y={y + 14} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
                HARD-THROTTLED FOR 87.5 ms — ALL 16 THREADS FROZEN! (Host 40% idle!)
              </text>
            )}
            {idx === 2 && (
              <text x="436" y={y + 13} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Quota consumed: 16 threads × 12.5 ms = 200 ms CPU time in just 12.5 ms wall time!
              </text>
            )}
          </g>
        );
      })}

      {/* Next period start */}
      <line x1="716" y1="52" x2="716" y2="156" stroke="var(--ok)" strokeWidth="2" />
      <rect x="719" y="56" width="44" height="91" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="741" y="105" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)" transform="rotate(-90 741 105)">
        Refill!
      </text>

      {/* Axis labels */}
      <text x="76" y="168" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">t = 0 ms</text>
      <text x="156" y="168" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        t = 12.5 ms (quota = 0!)
      </text>
      <text x="716" y="168" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        t = 100 ms (next period)
      </text>

      <text x="390" y="188" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Non-work-conserving cap: inflates RPC p99 from 3 ms to 90+ ms while Grafana average CPU looks like a harmless 35%!
      </text>
    </svg>
  );
}

function EevdfIntervalAndTreeSvg() {
  return (
    <svg
      viewBox="0 0 780 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="EEVDF intuition showing tasks as virtual-time intervals straddling the V(t) eligibility line alongside Linux's deadline-ordered augmented red-black tree with subtree min_vruntime pruning"
    >
      {/* Left: [v_e, v_d] Interval Line */}
      <rect x="8" y="8" width="386" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.3" />
      <text x="201" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Intuition: [v_e, v_d] Intervals vs. V(t)
      </text>
      <text x="201" y="40" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Left edge = v_e (eligible if ≤ V) · Right edge = v_d (pick leftmost!)
      </text>

      {/* Vertical V(t) line at x = 186 */}
      <line x1="186" y1="50" x2="186" y2="186" stroke="var(--purple)" strokeWidth="2.2" strokeDasharray="5 3" />
      <rect x="148" y="46" width="76" height="16" rx="3" fill="var(--purple)" />
      <text x="186" y="57" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="#fff">
        V(t) = 10.0
      </text>

      {/* Task A: INELIGIBLE (10.8 -> 11.8) */}
      <text x="16" y="86" fontSize="9" fontWeight="700" fill="var(--danger)">A (RPC)</text>
      <rect x="210" y="72" width="44" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="262" y="86" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        [10.8, 11.8] ✗ Borrowed (lag&lt;0)
      </text>

      {/* Task B: ELIGIBLE WINNER (9.4 -> 13.4) */}
      <text x="16" y="118" fontSize="9" fontWeight="700" fill="var(--ok)">B (Web)</text>
      <rect x="150" y="104" width="128" height="20" rx="4" fill="var(--ok)" />
      <text x="214" y="118" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="#fff">
        [9.4, 13.4] ★ WINNER!
      </text>

      {/* Task C: ELIGIBLE later deadline (8.8 -> 16.8) */}
      <text x="16" y="150" fontSize="9" fontWeight="700" fill="var(--accent)">C (Batch)</text>
      <rect x="122" y="136" width="218" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="231" y="150" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        [8.8, 16.8] ✓ Owed (later v_d)
      </text>

      {/* Axis labels */}
      <line x1="76" y1="176" x2="380" y2="176" stroke="var(--border-strong)" />
      <text x="130" y="192" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        ← Owed CPU (lag ≥ 0)
      </text>
      <text x="276" y="192" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Borrowed CPU (lag &lt; 0) →
      </text>
      <text x="201" y="209" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        A’s v_d (11.8) is earliest, yet A is skipped because v_e &gt; V!
      </text>

      {/* Right: Augmented Red-Black Tree */}
      <rect x="404" y="8" width="368" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.3" />
      <text x="588" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Linux pick_eevdf(): Augmented RB-Tree (O(log N))
      </text>
      <text x="588" y="40" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Ordered by virtual deadline v_d · Each node stores subtree min_v
      </text>

      {/* Edges */}
      <line x1="588" y1="74" x2="500" y2="122" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 2" />
      <line x1="588" y1="74" x2="676" y2="122" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Root: B (winner!) */}
      <rect x="524" y="52" width="128" height="38" rx="6" fill="var(--ok)" />
      <text x="588" y="67" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="#fff">
        B: v_d=13.4 (v_e=9.4)
      </text>
      <text x="588" y="82" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="#fff">
        subtree min_v = 8.8 ≤ V
      </text>

      {/* Left Subtree: A (pruned in O(1)!) */}
      <rect x="424" y="114" width="150" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="499" y="129" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        A: v_d=11.8 (v_e=10.8)
      </text>
      <text x="499" y="144" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        min_v = 10.8 &gt; V → PRUNE!
      </text>

      {/* Right Subtree: C */}
      <rect x="602" y="114" width="150" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="677" y="129" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        C: v_d=16.8 (v_e=8.8)
      </text>
      <text x="677" y="144" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        min_v = 8.8 ≤ V (later v_d)
      </text>

      {/* Algorithm summary box */}
      <rect x="420" y="164" width="336" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.1" />
      <text x="588" y="180" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        1. Left subtree has min_v &gt; V ⇒ skip ENTIRE left subtree in O(1)!
      </text>
      <text x="588" y="196" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        2. Root B has v_e=9.4 ≤ V ⇒ return B immediately (no need to visit C)!
      </text>
    </svg>
  );
}

function SqmsVsMqmsSvg() {
  return (
    <svg
      viewBox="0 0 780 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Single-Queue Multiprocessor Scheduling (SQMS) global lock contention and cache bouncing versus Multi-Queue Multiprocessor Scheduling (MQMS) per-CPU runqueues with pull-based work stealing"
    >
      <defs>
        <marker id="mqOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="mqWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: SQMS */}
      <rect x="8" y="8" width="372" height="196" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="194" y="27" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        1. Single-Queue (SQMS) — Fails Beyond ~8 Cores
      </text>

      <rect x="74" y="38" width="240" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="194" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Global Runqueue + 1 Spinlock!
      </text>
      <text x="194" y="69" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [ T1 | T2 | T3 | T4 | T5 ]
      </text>

      {[0, 1, 2, 3].map((c) => {
        const cx = 30 + c * 86;
        return (
          <g key={c}>
            <line x1={cx + 34} y1="108" x2="194" y2="76" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
            <rect x={cx} y="108" width="68" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x={cx + 34} y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Core {c}</text>
            <text x={cx + 34} y="139" textAnchor="middle" fontSize="8.2" fill="var(--danger)">cold L1/L2</text>
          </g>
        );
      })}

      <text x="194" y="168" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">
        ✗ Severe spinlock &amp; cache-line contention across cores
      </text>
      <text x="194" y="184" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        ✗ Threads ping-pong across cores (destroying L1/L2 cache affinity)
      </text>
      <text x="194" y="198" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        ✓ Only pro: automatic load balance
      </text>

      {/* Right: MQMS */}
      <rect x="396" y="8" width="376" height="196" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.3" />
      <text x="584" y="27" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. Multi-Queue (MQMS) — Linux Standard + Work Stealing
      </text>

      {[
        { c: 0, q: 'T1, T2, T3', status: 'Overloaded!', stroke: 'var(--warn)' },
        { c: 1, q: 'T4', status: 'Warm L1', stroke: 'var(--ok)' },
        { c: 2, q: 'T5', status: 'Warm L1', stroke: 'var(--ok)' },
        { c: 3, q: '(empty)', status: 'Idle → Steal!', stroke: 'var(--accent)' },
      ].map((core, idx) => {
        const cx = 412 + idx * 88;
        return (
          <g key={core.c}>
            <rect x={cx} y="42" width="76" height="36" rx="5" fill="var(--bg-elevated)" stroke={core.stroke} strokeWidth="1.4" />
            <text x={cx + 38} y="56" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill={core.stroke}>
              rq[{core.c}]
            </text>
            <text x={cx + 38} y="70" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
              {core.q}
            </text>
            <line x1={cx + 38} y1="78" x2={cx + 38} y2="104" stroke={core.stroke} strokeWidth="1.6" markerEnd="url(#mqOk)" />
            <rect x={cx} y="106" width="76" height="38" rx="5" fill="var(--bg-elevated)" stroke={core.stroke} strokeWidth="1.4" />
            <text x={cx + 38} y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Core {core.c}</text>
            <text x={cx + 38} y="137" textAnchor="middle" fontSize="8.2" fontWeight="600" fill={core.stroke}>{core.status}</text>
          </g>
        );
      })}

      {/* Pull-based work stealing arc from rq[0] to rq[3] */}
      <path d="M 450 42 C 510 18, 650 18, 714 40" fill="none" stroke="var(--warn)" strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#mqWarn)" />
      <text x="584" y="39" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
        Pull-based work stealing (migrate T3 → rq[3])
      </text>

      <text x="584" y="168" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        ✓ Private per-CPU lock &amp; hot L1/L2 cache affinity!
      </text>
      <text x="584" y="184" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        ✓ Periodic + idle pull-based load_balance() cures skew
      </text>
      <text x="584" y="198" textAnchor="middle" fontSize="8.8" fill="var(--warn)">
        Tension: migrate too eagerly = cold cache; too slowly = tail stall!
      </text>
    </svg>
  );
}

function SmpSchedDomainsSvg() {
  return (
    <svg
      viewBox="0 0 780 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Linux SMP scheduling domains hierarchy from SMT Hyper-Threading siblings to shared L3 Last-Level Cache to multi-socket NUMA nodes with PELT 32 ms decay"
    >
      {/* NUMA Node 0 */}
      <rect x="12" y="10" width="370" height="182" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="197" y="29" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        NUMA Node 0 (Local DRAM · ~80 ns)
      </text>

      {/* L3 / MC Domain */}
      <rect x="24" y="38" width="346" height="142" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="197" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        MC / LLC (Multi-Core Shared L3 Last-Level Cache · ~15 ns)
      </text>

      {/* Core 0 SMT */}
      <rect x="34" y="65" width="158" height="104" rx="5" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="113" y="81" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Core 0 · SMT (Hyper-Threads)
      </text>
      <text x="113" y="93" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Shared L1/L2 Cache (~1–4 ns)
      </text>
      <rect x="44" y="101" width="64" height="58" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="76" y="120" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">CPU 0</text>
      <text x="76" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">rq[0]</text>
      <text x="76" y="150" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">u=0.85</text>

      <rect x="118" y="101" width="64" height="58" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="150" y="120" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">CPU 1</text>
      <text x="150" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">rq[1]</text>
      <text x="150" y="150" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">idle</text>

      {/* Core 1 SMT */}
      <rect x="202" y="65" width="158" height="104" rx="5" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="281" y="81" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Core 1 · SMT (Hyper-Threads)
      </text>
      <text x="281" y="93" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Shared L1/L2 Cache (~1–4 ns)
      </text>
      <rect x="212" y="101" width="64" height="58" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="244" y="120" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">CPU 2</text>
      <text x="244" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">rq[2]</text>
      <text x="244" y="150" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">u=0.92</text>

      <rect x="286" y="101" width="64" height="58" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="318" y="120" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">CPU 3</text>
      <text x="318" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">rq[3]</text>
      <text x="318" y="150" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">u=0.60</text>

      {/* Interconnect */}
      <line x1="382" y1="100" x2="408" y2="100" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="4 2" />
      <text x="395" y="86" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">UPI</text>
      <text x="395" y="114" textAnchor="middle" fontSize="7.4" fill="var(--danger)">Link</text>

      {/* NUMA Node 1 */}
      <rect x="408" y="10" width="360" height="182" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="588" y="29" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        NUMA Node 1 (Remote Socket DRAM · ~140–220 ns!)
      </text>

      <rect x="420" y="38" width="336" height="142" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="588" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Linux Topology &amp; PELT (Per-Entity Load Tracking)
      </text>

      <text x="432" y="80" fontSize="9.8" fontWeight="700" fill="var(--accent)">1. Wakeup fast path (select_idle_sibling):</text>
      <text x="442" y="95" fontSize="9.2" fill="var(--text-muted)">Prefer idle core inside same L3 LLC first — keep cache warm!</text>

      <text x="432" y="118" fontSize="9.8" fontWeight="700" fill="var(--ok)">2. PELT Load Signal (32 ms half-life, y³² = 0.5):</text>
      <text x="442" y="133" fontSize="9.2" fill="var(--text-muted)">Tracks utilization per task so load moves cleanly on migration.</text>

      <text x="432" y="156" fontSize="9.8" fontWeight="700" fill="var(--danger)">3. Cross-NUMA migration (via UPI / Infinity Fabric):</text>
      <text x="442" y="170" fontSize="9.2" fill="var(--text-muted)">Last resort — remote memory hops cost 2–3× DRAM latency!</text>
    </svg>
  );
}

function SchedExtArchSvg() {
  return (
    <svg
      viewBox="0 0 780 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Linux 6.12 sched_ext architecture with BPF struct_ops callbacks, Dispatch Queues, and watchdog fallback to EEVDF"
    >
      <defs>
        <marker id="scxArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="scxDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* User Space */}
      <rect x="14" y="12" width="215" height="180" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="121" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        User Space (Hot-Swappable)
      </text>
      <rect x="28" y="48" width="187" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="121" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Custom Policy Loader</text>
      <text x="121" y="82" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">scx_layered / scx_lavd</text>

      <rect x="28" y="106" width="187" height="72" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="121" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">BPF Verifier Gate</text>
      <text x="121" y="141" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Proves memory safety &amp;</text>
      <text x="121" y="155" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">bounded loops before attach;</text>
      <text x="121" y="169" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">JIT compiles to native x86/ARM</text>

      {/* Arrow User -> Kernel */}
      <line x1="229" y1="100" x2="262" y2="100" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#scxArrow)" />

      {/* Kernel Space */}
      <rect x="266" y="12" width="500" height="180" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="516" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Linux 6.12 Kernel — ext_sched_class (BPF struct_ops)
      </text>

      {/* struct_ops hooks */}
      <rect x="282" y="46" width="196" height="78" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="380" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">BPF sched_ext_ops</text>
      <text x="294" y="82" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">• select_cpu(p, prev)</text>
      <text x="294" y="97" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">• enqueue(p, flags)</text>
      <text x="294" y="112" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">• dispatch(cpu, prev)</text>

      {/* Arrow ops -> DSQs */}
      <line x1="478" y1="85" x2="508" y2="85" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#scxArrow)" />

      {/* Dispatch Queues */}
      <rect x="512" y="46" width="238" height="78" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="631" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Dispatch Queues (DSQs)</text>
      <text x="524" y="82" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">• Per-CPU Local DSQs</text>
      <text x="524" y="97" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">• SCX_DSQ_GLOBAL (shared)</text>
      <text x="524" y="112" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">• Custom FIFO / vtime DSQs</text>

      {/* Watchdog fallback */}
      <rect x="282" y="136" width="468" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="516" y="155" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Kernel Watchdog Guardrail (Default 30 s) + SysRq-S Kill Switch
      </text>
      <text x="516" y="171" textAnchor="middle" fontSize="9.8" fill="var(--text)">
        Any stalled runnable task or BPF error → cleanly ejects BPF scheduler &amp; restores EEVDF live!
      </text>
    </svg>
  );
}

function DoubleSchedulingLhpSvg() {
  return (
    <svg
      viewBox="0 0 780 224"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Two-panel diagram showing Lock-Holder Preemption across physical cores and vCPU Double Scheduling when a host hypervisor pauses a guest virtual CPU holding a spinlock"
    >
      {/* Left Panel: Lock-Holder Preemption (LHP) */}
      <rect x="8" y="8" width="376" height="208" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="196" y="28" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. Lock-Holder Preemption (LHP) in M:N / DB Threads
      </text>
      <text x="196" y="42" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        OS preempts user-space spinlock holder T1 → siblings burn 100% CPU
      </text>

      {/* Core 0 */}
      <text x="18" y="75" fontSize="9.5" fontWeight="700" fill="var(--text)">Core 0</text>
      <rect x="68" y="56" width="90" height="28" rx="4" fill="var(--accent)" />
      <text x="113" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">T1 (Lock A)</text>
      <rect x="162" y="56" width="210" height="28" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="267" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        OS Preempts T1 → Runs Batch X!
      </text>

      {/* Core 1 */}
      <text x="18" y="115" fontSize="9.5" fontWeight="700" fill="var(--text)">Core 1</text>
      <rect x="68" y="96" width="304" height="28" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="4 2" />
      <text x="220" y="114" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--danger)">
        T2 spins at 100% CPU waiting on Lock A (wasted ms!)
      </text>

      {/* Core 2 */}
      <text x="18" y="155" fontSize="9.5" fontWeight="700" fill="var(--text)">Core 2</text>
      <rect x="68" y="136" width="304" height="28" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="4 2" />
      <text x="220" y="154" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--danger)">
        T3 spins at 100% CPU waiting on Lock A (wasted ms!)
      </text>

      <rect x="20" y="174" width="352" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="196" y="194" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        OS kernel cannot see user-space spinlocks or database B-tree latches!
      </text>

      {/* Right Panel: vCPU Double Scheduling */}
      <rect x="396" y="8" width="376" height="208" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="584" y="28" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        2. vCPU Double Scheduling (VM Hypervisor Layer)
      </text>
      <text x="584" y="42" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        3 stacked schedulers: M:N Runtime → Guest OS → Host Hypervisor
      </text>

      {/* Layer pill */}
      <rect x="410" y="52" width="348" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="584" y="68" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Go/Tokio M:N  →  Guest Linux (EEVDF)  →  Host KVM / Hypervisor
      </text>

      {/* vCPU 0 */}
      <text x="408" y="106" fontSize="9.2" fontWeight="700" fill="var(--text)">vCPU 0</text>
      <rect x="462" y="87" width="82" height="28" rx="4" fill="var(--ok)" />
      <text x="503" y="105" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#fff">Lock Owner</text>
      <rect x="548" y="87" width="210" height="28" rx="4" fill="var(--danger)" />
      <text x="653" y="105" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#fff">
        HOST PAUSED vCPU 0 (Descheduled!)
      </text>

      {/* vCPU 1 */}
      <text x="408" y="144" fontSize="9.2" fontWeight="700" fill="var(--text)">vCPU 1</text>
      <rect x="462" y="125" width="296" height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" strokeDasharray="4 2" />
      <text x="610" y="143" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        Guest thinks vCPU 0 is active → spins &amp; stalls work-stealing!
      </text>

      {/* Fix box */}
      <rect x="410" y="164" width="348" height="42" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="584" y="181" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--ok)">
        Fixes: Sleeping OS locks (futex), pvspinlocks / Pause-Loop Exiting (PLE),
      </text>
      <text x="584" y="196" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        or dedicated-CPU VM pinning (isolcpus / exclusive physical cores).
      </text>
    </svg>
  );
}

export const modernSchedulersTopic: Topic = {
  id: 'modern-schedulers',
  number: '3.3',
  title: 'Modern Fair & Extensible Schedulers',
  summary:
    'From ideal GPS and Linux CFS to Linux 6.6+ EEVDF (with an interactive kernel simulator), SMP PELT/NUMA balancing, Linux 6.12 sched_ext BPF schedulers, and microsecond datacenter schedulers.',
  status: 'ready',
  sections: [
    {
      id: 'gps-and-cfs-limitations',
      number: '3.3.1',
      title: 'Generalized Processor Sharing (GPS), Weighted vruntime & Why CFS Struggled',
      depth: 'mechanism',
      summary:
        'Understand how proportional-share scheduling approximates ideal fluid-flow GPS via weighted virtual time — and why Linux CFS needed fragile heuristics for latency-sensitive tasks.',
      prerequisites: [
        'Topic 3.1 (Classical Scheduling)',
        'Section 3.2.3 (Real-Time Basics)',
      ],
      terms: [
        'proportional-share scheduling',
        'lottery scheduling',
        'stride scheduling',
        'tickets',
        'pass counter',
        'GPS',
        'Generalized Processor Sharing',
        'virtual time',
        'vruntime',
        'nice value',
        'CFS',
        'Completely Fair Scheduler',
        'sleeper bonus',
        'red-black tree',
      ],
      slides: [
        {
          id: 'lottery-and-stride-scheduling',
          title: 'Proportional-Share Intuition: Lottery & Stride Scheduling',
          subtitle: 'Instead of guessing priorities with MLFQ heuristics, assign every task explicit tickets representing its exact fraction of the CPU.',
          tag: 'Proportional Share',
          fragments: 1,
          takeaway: 'Lottery scheduling achieves proportional shares probabilistically with zero per-task state; Stride scheduling makes it deterministic via stride S = L / tickets and a pass counter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Lottery Scheduling (Waldspurger &amp; Weihl, OSDI ’94)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Give each task <MathFormula tex="t_i" /> tickets. On every quantum, draw a random winning ticket{' '}
                      <MathFormula tex="r \in [0, \sum t_j)" />. Stateless and trivial for dynamic joins/leaves (plus
                      ticket transfers across locks!), but short-term fairness suffers{' '}
                      <MathFormula tex="O(\sqrt{N})" /> random variance.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Stride Scheduling (Deterministic, 1995)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Give each task an inverse-weight <strong>stride</strong>{' '}
                      <MathFormula tex="S_i = L / t_i" /> (for large constant <MathFormula tex="L" />) and a{' '}
                      <strong>pass counter</strong> <MathFormula tex="p_i" />. Always pick the task with the{' '}
                      <strong>smallest pass</strong> and advance <MathFormula tex="p_i \leftarrow p_i + S_i" /> —
                      bounding fairness error to <MathFormula tex="O(1)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <StrideScheduleSvg />
            </div>
          ),
          terms: ['proportional-share scheduling', 'lottery scheduling', 'stride scheduling', 'tickets', 'stride', 'pass counter'],
          notes: (
            <>
              <p>
                Waldspurger and Weihl’s landmark <strong>OSDI 1994</strong> paper reframed CPU scheduling around a
                clean economic contract: instead of tuning opaque priority queues (MLFQ’s “voodoo constants”), simply
                grant each task <MathFormula tex="t_i" /> <strong>tickets</strong> so it deserves fraction{' '}
                <MathFormula tex="t_i / \sum_j t_j" /> of the processor.
              </p>
              <p>
                In the worked trace above (<MathFormula tex="L = 10{,}000" />), Task <code>C</code> holds 5× as many
                tickets as <code>B</code> (250 vs. 50), so <code>C</code>’s stride is 5× smaller (<code>40</code> vs.{' '}
                <code>200</code>). Because the scheduler always dispatches the minimum pass counter, <code>C</code>{' '}
                takes five tiny steps of <code>40</code> while <code>B</code> takes one giant step of <code>200</code>{' '}
                and <code>A</code> takes two steps of <code>100</code>. After exactly 8 quanta, all three pass counters
                meet at <code>200</code> with exact shares <code>25.0% / 12.5% / 62.5%</code>!
              </p>
              <Callout kind="invariant" title="The One Flaw That Pushed Us Toward Virtual Time">
                Stride scheduling looks almost perfect — until a brand-new task arrives (or a sleeping task wakes up)
                mid-run! If a joining task initializes <code>pass = 0</code> while active tasks are already at{' '}
                <code>pass = 50,000</code>, the newcomer would monopolize the CPU for 50,000 pass units! Furthermore,
                real threads often block after partial quanta (e.g., 200 µs instead of a full 4 ms tick). Generalizing
                discrete strides into a continuous <strong>global virtual clock</strong> solves both problems at once.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Lottery Scheduling: Flexible Proportional-Share Resource Management',
              authors: 'Carl A. Waldspurger & William E. Weihl',
              venue: 'USENIX OSDI',
              year: 1994,
            },
            {
              label: 'Stride Scheduling: Deterministic Proportional-Share Resource Management',
              authors: 'Carl A. Waldspurger & William E. Weihl',
              venue: 'MIT LCS Technical Memo MIT/LCS/TM-528',
              year: 1995,
            },
          ],
        },
        {
          id: 'from-fluid-gps-to-vruntime',
          title: 'From Ideal Fluid GPS to Weighted Virtual Time (vruntime)',
          subtitle: 'Generalize discrete pass counters to continuous execution: charge every task in proportion to actual nanoseconds executed divided by its weight.',
          tag: 'Core Abstraction',
          takeaway: 'Tracking continuous weighted virtual runtime Δv_i = Δt · (W₀ / w_i) lets a single discrete CPU hug the ideal fluid-flow GPS reference clock V(t) for arbitrary burst lengths.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FluidToVirtualTimeSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Continuous Virtual Runtime (<MathFormula tex="W_0 = 1024" />)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Let <MathFormula tex="\mathcal{A}" /> be the set of active runnable tasks and{' '}
                    <MathFormula tex="W_0 = \text{NICE\_0\_LOAD} = 1024" /> be the default baseline weight. Charging{' '}
                    <MathFormula tex="\Delta v_i = \Delta t_{\text{exec}} \cdot \frac{W_0}{w_i}" /> bills exact
                    nanoseconds — so higher-weight tasks climb slower and short I/O bursts pay only what they used!
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Solving Dynamic Joins With a Global Virtual Clock
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    By tracking a monotonic virtual floor — <code>min_vruntime</code> (the smallest runnable{' '}
                    <code>vruntime</code> on the core) in CFS, or the weighted mean <MathFormula tex="V(t)" /> in
                    EEVDF — newly spawned tasks join at the current virtual frontier instead of <code>0</code>!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['GPS', 'virtual time', 'vruntime', 'min_vruntime', 'NICE_0_LOAD', 'weighted fair queueing'],
          notes: (
            <>
              <p>
                In 1993, Parekh and Gallager defined <strong>Generalized Processor Sharing (GPS)</strong> as an
                idealized fluid model: if active tasks <MathFormula tex="\mathcal{A}" /> have positive weights{' '}
                <MathFormula tex="w_1, \dots, w_k" />, task <MathFormula tex="i" /> receives instantaneous CPU rate{' '}
                <MathFormula tex="\frac{w_i}{\sum_{j \in \mathcal{A}} w_j}" /> continuously, advancing every task
                along the ideal diagonal <MathFormula tex="V(t)" /> at rate{' '}
                <MathFormula tex="\frac{dV}{dt} = \frac{W_0}{\sum_{j \in \mathcal{A}} w_j}" /> (where{' '}
                <MathFormula tex="W_0 = \text{NICE\_0\_LOAD} = 1024" />).
              </p>
              <p>
                A real physical core cannot execute two threads in the same clock cycle — it can only run{' '}
                <em>one</em> thread at a time. When Task <code>A</code> (<MathFormula tex="w_A = 3 W_0" />) runs for
                3 ms, its virtual clock climbs at a gentle slope of <MathFormula tex="1/3" /> (advancing{' '}
                <code>+1.0</code> virtual ms), while waiting Task <code>B</code> stays flat at <code>0</code>. At{' '}
                <code>t = 3 ms</code>, <code>A</code> has pulled <em>ahead</em> of ideal <MathFormula tex="V(3) = 0.75" />{' '}
                while <code>B</code> sits <em>behind</em> — so the scheduler switches to <code>B</code> for 1 ms (slope
                1), bringing both tasks into exact GPS parity at <code>(t = 4 ms, v = 1.0)</code>!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Generalized Processor Sharing Approach to Flow Control in Integrated Services Networks',
              authors: 'Abhay K. Parekh & Robert G. Gallager',
              venue: 'IEEE/ACM Transactions on Networking',
              year: 1993,
            },
          ],
        },
        {
          id: 'gps-and-cfs-vruntime',
          title: 'Linux CFS Internals: Red-Black Tree, Nice Weights & The Waking-Sleeper Trap',
          subtitle: 'How Linux’s Completely Fair Scheduler (2007–2023) mapped POSIX nice values onto a vruntime-ordered red-black tree — and where pure vruntime broke down on sleep/wake.',
          tag: 'Kernel Data Structures',
          takeaway: 'CFS picks the leftmost node (rb_leftmost) of a vruntime-ordered red-black tree in O(1), with lower POSIX nice yielding geometrically larger weight — yet clamping waking sleepers exposes pure vruntime’s blind spot.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CfsRbTreeAndSleeperSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    O(1) Dispatch via Cached Leftmost Node
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Authored by Ingo Molnár (Linux 2.6.23), CFS stored runnable tasks in a self-balancing{' '}
                    <strong>red-black tree</strong> keyed by <code>vruntime</code> and cached the minimum pointer (
                    <code>rb_leftmost</code>) for <MathFormula tex="O(1)" /> next-task lookup and{' '}
                    <MathFormula tex="O(\log N)" /> enqueue/dequeue.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Sleepers Break Pure Minimum-vruntime
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    A thread waking after a 10 s I/O sleep has a stale <code>vruntime</code> far below active tasks.
                    Without clamping to <code>min_vruntime</code> it hogs the CPU for 10 s; <em>with</em> strict
                    clamping it waits behind batch tasks — motivating ad-hoc sleeper bonuses!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['nice value', 'CFS', 'red-black tree', 'rb_leftmost', 'min_vruntime', 'waking sleeper'],
          notes: (
            <>
              <p>
                <strong>Watch POSIX <code>nice</code> polarity carefully!</strong> A lower <code>nice</code> integer
                means <em>higher</em> CPU priority (“less nice” to other processes): Linux maps{' '}
                <code>nice -20</code> (weight 88,761) through <code>nice 0</code> (weight 1,024 ={' '}
                <code>NICE_0_LOAD</code>) down to <code>nice +19</code> (weight 15) in{' '}
                <code>sched_prio_to_weight[40]</code>. Every +1 step divides weight by <MathFormula tex="\approx 1.25" />,
                so a +1 nice difference always shifts relative CPU share by ~10% regardless of the absolute levels!
              </p>
              <p>
                Notice why the <strong>waking-sleeper trap</strong> is fundamental, not a mere bug: pure{' '}
                <code>vruntime</code> only measures <em>historical CPU consumed</em>. It has no built-in way to
                distinguish a thread that voluntarily slept for 10 seconds waiting on a network socket from a brand-new
                batch thread — forcing CFS into the brittle heuristics we examine next.
              </p>
            </>
          ),
        },
        {
          id: 'why-cfs-heuristics-struggled',
          title: 'Why CFS Heuristics Struggled With Latency-Sensitive Tasks',
          subtitle: 'CFS ran Linux for 16 years — yet its single-dimensional vruntime forced fragile ad-hoc patches whenever low-latency and batch workloads collided.',
          tag: 'Architectural Diagnosis',
          fragments: 2,
          takeaway: 'CFS had no principled separation between bandwidth share (weight) and latency sensitivity (slice), forcing brittle sleeper-bonus and wakeup-granularity hacks.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. One Knob for Two Goals
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In CFS, <code>nice</code> controlled <em>bandwidth share</em>, not <em>dispatch latency</em>. An
                    interactive RPC or audio thread needing only 5% CPU — but sub-millisecond wakeup — had no clean
                    way to request early dispatch without distorting CPU weights.
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Ad-Hoc Sleeper Bonus Abuse
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    To give waking I/O threads urgency after clamping to <code>min_vruntime</code>, CFS subtracted half
                    a scheduling period as a “sleeper bonus” (<code>PLACE_SLEEPER</code>). Periodic sleepers could game
                    this bonus to starve CPU-bound neighbors!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Magic Preemption Thresholds
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    To stop waking tasks from thrashing caches on every packet, CFS bolted on minimum lead thresholds
                    before allowing wakeup preemption (<code>sched_wakeup_granularity_ns</code>) and years of
                    contentious <code>latency_nice</code> patches — proving the model lacked a true deadline concept.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['PLACE_SLEEPER', 'sched_wakeup_granularity_ns', 'latency_nice', 'sleeper bonus'],
          notes: (
            <>
              <p>
                Notice the striking parallel to MLFQ: CFS replaced MLFQ’s queue constants with clean GPS math for{' '}
                <em>bandwidth fairness</em>, but because pure minimum-<code>vruntime</code> scheduling says nothing
                about <em>how soon</em> a waking thread should run relative to a long-running batch thread, kernel
                developers layered tunable heuristics on top of the red-black tree:
              </p>
              <ul>
                <li>
                  <strong>Sleeper credit &amp; clamping:</strong> <code>PLACE_SLEEPER</code> and{' '}
                  <code>GENTLE_FAIR_SLEEPERS</code> subtracted half of the target scheduling period (
                  <code>sysctl_sched_latency</code>) from a waking task’s clamped <code>vruntime</code>.
                </li>
                <li>
                  <strong>New-task &amp; wakeup nudges:</strong> <code>START_DEBIT</code> penalized newly forked tasks
                  to prevent fork bombs; <code>NEXT_BUDDY</code> / <code>LAST_BUDDY</code> biased the picker toward
                  recently woken or preempted cache-warm threads; <code>sched_wakeup_granularity_ns</code> required a
                  waker to trail by a fixed threshold before preempting the running task.
                </li>
              </ul>
              <p>
                Before seeing how Linux 6.6+ <strong>EEVDF</strong> deleted all of these heuristics, let’s examine one
                massive production trap shared by both CFS and EEVDF in cloud containers: <strong>cgroup v2 CPU
                throttling</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'cgroup-v2-cpu-throttling',
          title: 'Production Deep Dive: Container CPU Throttling (cgroup v2 cpu.max)',
          subtitle: 'Linux Control Groups (cgroups) enforce container CPU limits — and are the #1 hidden cause of 80+ ms p99 latency cliffs in Kubernetes microservices.',
          tag: 'Cloud & Kubernetes',
          takeaway: 'A 16-thread container with a 2-core cgroup v2 cpu.max limit burns its 200 ms quota in just 12.5 ms and freezes ALL threads for 87.5 ms — even on a 40% idle host!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CgroupThrottlingTimelineSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Exact Diagnostics (cgroup v2 cpu.stat)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Inspect <code>/sys/fs/cgroup/&lt;pod&gt;/cpu.stat</code>: rising <code>nr_throttled</code> (count
                    of throttled periods) and <code>throttled_usec</code> (total frozen µs) prove quota stalls! (Note:
                    cgroup v2 uses <code>cpu.max = &quot;$QUOTA $PERIOD&quot;</code>; legacy cgroup v1 split these into{' '}
                    <code>cpu.cfs_quota_us</code> and <code>cpu.cfs_period_us</code>.)
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Production Mitigations
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>Match runtime threads to quota (<code>GOMAXPROCS</code> / JVM <code>ActiveProcessorCount</code>).</li>
                    <li>Prefer soft <code>cpu.weight</code> (K8s <em>requests</em>) over hard <code>cpu.max</code> limits on latency-critical pods.</li>
                    <li>Enable <code>cpu.max.burst</code> (Linux 5.14+) or shorten the <code>cpu.max</code> period (e.g., 10–20 ms).</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          terms: ['cgroups', 'cgroup v2', 'cpu.max', 'cpu.max.burst', 'cpu.weight', 'nr_throttled', 'throttled_usec', 'GOMAXPROCS'],
          notes: (
            <>
              <p>
                <strong>What are Linux cgroups?</strong> Control Groups (<code>cgroups v2</code>) organize processes
                into a hierarchy to meter and cap CPU, memory, and I/O resources per container. In Kubernetes, CPU
                resources are expressed in <strong>millicores</strong> (<code>1000m = 1.0 CPU core</code>):
              </p>
              <ul>
                <li>
                  <strong>CPU Requests → <code>cpu.weight</code> (Work-Conserving):</strong> Translates into
                  proportional scheduling weight (just like <code>nice</code>). Only kicks in during contention — if the
                  host has idle cores, pods burst freely with zero artificial freezes!
                </li>
                <li>
                  <strong>CPU Limits → <code>cpu.max</code> (Non-Work-Conserving):</strong> Sets a hard{' '}
                  <code>&quot;quota period&quot;</code> pair in microseconds (default period <code>100000</code> = 100
                  ms; e.g. a <code>2000m</code> limit writes <code>200000 100000</code>). Once the sum of CPU time
                  across all container threads hits 200 ms, Linux’s bandwidth controller suspends the entire cgroup until
                  the next 100 ms boundary!
                </li>
              </ul>
              <p>
                Walk the cgroup v2 throttling timeline in the diagram above step by step:
              </p>
              <ol>
                <li>
                  <strong><code>0 → 12.5 ms</code> (Quota Burn):</strong> A 16-thread Go/JVM container (lanes{' '}
                  <code>T1..T16</code>) runs on a 32-core host that is <strong>40% idle</strong>, under a Kubernetes{' '}
                  <code>2000m</code> limit (<code>cpu.max = &quot;200000 100000&quot;</code> = 200 ms quota per 100 ms
                  period). Running 16 threads in parallel burns <MathFormula tex="16 \times 12.5\text{ ms} = 200\text{ ms}" />{' '}
                  of aggregate CPU time in just <strong>12.5 ms</strong> of wall time (<code>quota = 0!</code>).
                </li>
                <li>
                  <strong><code>12.5 → 100 ms</code> (Hard Freeze):</strong> Because <code>cpu.max</code> is
                  non-work-conserving, the kernel <strong>hard-throttles all 16 threads for 87.5 ms</strong> until{' '}
                  <code>Refill!</code> at <code>t = 100 ms</code> — inflating a 3 ms RPC p99 into 90+ ms stalls while
                  host Grafana average CPU looks like a harmless 35%.
                </li>
              </ol>
              <Callout kind="production" title="Why GOMAXPROCS / Thread-Pool Sizing Matters">
                Go’s runtime and JVM GC threads inspect the <em>host</em> core count (e.g., 32 cores) by default unless
                configured with container-aware flags (e.g., <code>automaxprocs</code> or JVM cgroup awareness). If 16
                goroutine workers wake simultaneously on a <code>2000m</code> pod, they consume 16 ms of quota per 1 ms
                of wall time — guaranteeing an 87.5 ms freeze every single 100 ms period!
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'eevdf-internals-and-smp',
      number: '3.3.2',
      title: 'Linux 6.6+ EEVDF Internals, Interactive Lab, SMP & Observability',
      depth: 'internals',
      summary:
        'Build visual intuition for EEVDF’s lag and augmented rb-tree, derive its equations, experiment in the live simulator, unpack SQMS→MQMS & NUMA/PELT, and master Linux scheduling observability.',
      prerequisites: ['Section 3.3.1 (GPS, Linux CFS & cgroups)'],
      terms: [
        'EEVDF',
        'virtual lag',
        'eligibility',
        'virtual deadline',
        'avg_vruntime',
        'augmented red-black tree',
        'SQMS',
        'MQMS',
        'work stealing',
        'PELT',
        'sched_domain',
        'NUMA',
        'PSI',
        'runqlat',
      ],
      slides: [
        {
          id: 'eevdf-intuition-and-augmented-tree',
          title: 'EEVDF Intuition: Owed vs. Borrowed CPU & Augmented RB-Tree',
          subtitle: 'See EEVDF (Earliest Eligible Virtual Deadline First) geometrically as [v_e, v_d] bars straddling the virtual clock V(t) — and how Linux finds the winner in O(log N).',
          tag: 'Visual Intuition',
          takeaway: 'Positive lag means the scheduler owes you CPU (eligible); negative lag means you borrowed ahead (wait). Linux orders its per-CPU cfs_rq rb-tree by virtual deadline and prunes ineligible subtrees in O(1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <EevdfIntervalAndTreeSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Plain-English Lag: Owed vs. Borrowed CPU
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Every runnable task is represented by a kernel <strong><code>sched_entity</code> (<code>se</code>)</strong>{' '}
                    inside its core’s fair runqueue (<strong><code>cfs_rq</code></strong>). If its virtual eligible
                    time <MathFormula tex="v_e \le V(t)" />, the CPU <em>owes</em> it time (<strong>eligible</strong>).
                    If <MathFormula tex="v_e > V(t)" />, it already <em>borrowed</em> ahead — so it must wait!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Why Separate Weight (wᵢ) From Slice (rᵢ)?
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Weight</strong> (<MathFormula tex="w_i" />) controls <em>how much CPU</em> you earn over
                    time; <strong>slice</strong> (<MathFormula tex="r_i" />, bar width) controls{' '}
                    <em>how soon</em> your virtual deadline <MathFormula tex="v_d" /> falls once eligible. Short-slice
                    RPC threads win fast dispatch without stealing bandwidth!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['EEVDF', 'sched_entity', 'cfs_rq', 'virtual eligible time', 'virtual deadline', 'augmented red-black tree', 'pick_eevdf'],
          notes: (
            <>
              <p>
                Look at the two panels side by side — together they explain the entire Linux 6.6+ scheduler in one glance:
              </p>
              <ol>
                <li>
                  <strong>Left (Policy):</strong> Filter to tasks whose bar starts on or left of the purple{' '}
                  <MathFormula tex="V(t)" /> line (<code>Owed CPU</code>). Among those eligible tasks, dispatch the one
                  whose right endpoint (<MathFormula tex="v_d" />) is leftmost! Task <code>A</code> has the earliest{' '}
                  <code>v_d = 11.8</code>, yet sits entirely right of <code>V = 10.0</code> (it just ran and borrowed
                  ahead), so <code>B</code> wins cleanly — preventing short-slice tasks from ever starving batch jobs!
                </li>
                <li>
                  <strong>Right (Mechanism — <code>pick_eevdf()</code>):</strong> Linux sorts each core’s{' '}
                  <code>cfs_rq</code> red-black tree by <strong>virtual deadline</strong> (<code>se-&gt;deadline</code>),
                  and augments every node with <code>min_vruntime</code> (the smallest <code>v_e</code> anywhere in its
                  subtree). If a left subtree’s <code>min_vruntime &gt; V</code>, <em>zero</em> tasks in that entire
                  subtree can be eligible — so Linux prunes it in <MathFormula tex="O(1)" /> and finds the exact
                  earliest eligible deadline in <MathFormula tex="O(\log N)" />!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'eevdf-math-derivation',
          title: 'Worked Example & Derivation: Linux 6.6+ EEVDF (Lag, Eligibility & Deadlines)',
          subtitle: 'Trace two tasks tick-by-tick first, then lock in Stoica & Abdel-Wahab’s exact invariants implemented in Linux 6.6.',
          tag: 'Kernel Internals Math',
          takeaway: 'EEVDF decouples bandwidth (weight w_i) from latency (slice r_i): eligibility (lag ≥ 0) enforces fairness, while earliest virtual deadline v_d grants low latency cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                  Warm-Up Trace: 2 Equal-Weight Tasks (w_A = w_B = 1, W₀ = 1) · Short Slice A (r_A = 2 ms) vs. Batch B (r_B = 6 ms)
                </div>
                <table className="cmp-table" style={{ fontSize: '0.73rem' }}>
                  <thead>
                    <tr>
                      <th>Time t</th>
                      <th>Clock V(t)</th>
                      <th>A (v_e, v_d, lag)</th>
                      <th>B (v_e, v_d, lag)</th>
                      <th>Pick &amp; Why</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">t = 0 ms</td>
                      <td className="mono">0.0</td>
                      <td className="mono">(0, 2, 0) · Elig</td>
                      <td className="mono">(0, 6, 0) · Elig</td>
                      <td><strong>Pick A</strong>: both eligible (lag ≥ 0), v_d,A = 2 &lt; 6</td>
                    </tr>
                    <tr>
                      <td className="mono">t = 2 ms</td>
                      <td className="mono">1.0</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>(2, 4, -1) · Inelig</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>(0, 6, +1) · Elig</td>
                      <td><strong>Pick B</strong>: A borrowed ahead (lag = -1 &lt; 0); zero-sum (-1 + 1 = 0)</td>
                    </tr>
                    <tr>
                      <td className="mono">t = 4 ms</td>
                      <td className="mono">2.0</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>(2, 4, 0) · Elig</td>
                      <td className="mono">(2, 6, 0) · Elig</td>
                      <td><strong>Pick A</strong>: B repaid A’s lag; both eligible, v_d,A = 4 &lt; 6</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Derivation
                title="Earliest Eligible Virtual Deadline First (EEVDF) — Formal Kernel Equations"
                steps={[
                  {
                    label: 'Define system virtual clock V(t) and task service lag over runnable tasks 𝒜',
                    tex: '\\frac{dV}{dt} = \\frac{W_0}{\\sum_{j \\in \\mathcal{A}} w_j}, \\qquad \\text{lag}_i(t) = S_i(t) - s_i(t) = \\frac{w_i}{W_0}\\big(V(t) - v_{e,i}\\big)',
                    note: 'Here v_{e,i} is task i’s virtual eligible time (se->vruntime in Linux), S_i(t) is ideal GPS service owed, and s_i(t) is real CPU received. Positive lag = CPU owed; negative lag = borrowed ahead.',
                  },
                  {
                    label: 'Zero-sum weighted lag invariant ⇒ V is the weight-averaged vruntime',
                    tex: '\\sum_{i \\in \\mathcal{A}} w_i \\big(V - v_{e,i}\\big) = 0 \\iff V = \\frac{\\sum_{i \\in \\mathcal{A}} w_i\\, v_{e,i}}{\\sum_{i \\in \\mathcal{A}} w_i}',
                    note: 'Because V is a convex combination of all v_{e,i}, at least one runnable task ALWAYS satisfies v_{e,i} ≤ V! Linux tracks this overflow-safely on each per-CPU cfs_rq via cfs_rq->avg_vruntime relative to min_vruntime.',
                  },
                  {
                    label: 'Eligibility condition (guarantees zero starvation)',
                    tex: '\\text{Eligible}(i) \\iff \\text{lag}_i \\ge 0 \\iff v_{e,i} \\le V(t)',
                    note: 'A task may ONLY be dispatched if it has non-negative lag. The instant a short-slice task runs and overshoots V, its lag turns negative — making it ineligible so it can NEVER starve batch tasks!',
                  },
                  {
                    label: 'Virtual deadline rule (principled latency control via slice r_i)',
                    tex: 'v_{d,i} = v_{e,i} + r_i \\cdot \\frac{W_0}{w_i}, \\qquad \\text{pick } \\arg\\min_{i \\text{ eligible}} v_{d,i}',
                    note: 'Every sched_entity requests a service slice r_i (se->slice, default ~3 ms). Shorter r_i yields an earlier virtual deadline v_{d,i} — winning immediate dispatch whenever eligible — without touching weight w_i!',
                  },
                ]}
              />
            </div>
          ),
          terms: ['EEVDF', 'virtual lag', 'avg_vruntime', 'vruntime', 'virtual deadline', 'augmented red-black tree'],
          notes: (
            <>
              <p>
                Peter Zijlstra merged <strong>EEVDF</strong> (Earliest Eligible Virtual Deadline First) into{' '}
                <strong>Linux 6.6</strong> (October 2023), replacing the 16-year-old CFS selection logic in{' '}
                <code>kernel/sched/fair.c</code> while preserving exact POSIX <code>nice</code> weights. Walk the
                Warm-Up Trace table tick by tick first (<MathFormula tex="w_A = w_B = 1, W_0 = 1, r_A = 2, r_B = 6" />):
              </p>
              <ol>
                <li>
                  <strong><code>t = 0 ms</code>:</strong> <MathFormula tex="V(0) = 0.0" />. Both <code>A</code>{' '}
                  <code>(0, 2, 0)</code> and <code>B</code> <code>(0, 6, 0)</code> have <MathFormula tex="\text{lag} = 0 \ge 0" />{' '}
                  (Eligible). EEVDF picks <strong>A</strong> because <MathFormula tex="v_{d,A} = 2 < 6" />.
                </li>
                <li>
                  <strong><code>t = 2 ms</code>:</strong> After <code>A</code> runs 2 ms, <MathFormula tex="v_{e,A}" />{' '}
                  advances to <code>2</code> (next request deadline <MathFormula tex="v_{d,A} = 4" />), while{' '}
                  <MathFormula tex="V(2) = 0 + 2 \cdot \frac{1}{1+1} = 1.0" />. Now{' '}
                  <MathFormula tex="\text{lag}_A = 1.0 - 2 = -1" /> (<strong>Ineligible</strong> — borrowed ahead) and{' '}
                  <MathFormula tex="\text{lag}_B = 1.0 - 0 = +1" /> (<strong>Eligible</strong> — owed CPU; zero-sum{' '}
                  <code>-1 + 1 = 0</code>). Even though <MathFormula tex="v_{d,A} = 4 < 6" />, EEVDF skips <code>A</code>{' '}
                  and picks <strong>B</strong>!
                </li>
                <li>
                  <strong><code>t = 4 ms</code>:</strong> <code>B</code> runs 2 ms (<MathFormula tex="v_{e,B} = 2" />),
                  advancing <MathFormula tex="V(4) = 2.0" />. Both tasks now sit at <MathFormula tex="\text{lag} = 0" />{' '}
                  (Eligible again), and <MathFormula tex="v_{d,A} = 4 < 6" />, so EEVDF cleanly dispatches{' '}
                  <strong>A</strong>!
                </li>
              </ol>
              <p>
                Now connect those three ticks to the <strong>4 derivation steps</strong>: <strong>Step 1</strong>{' '}
                defines the fluid clock <MathFormula tex="dV/dt" /> and service lag{' '}
                <MathFormula tex="\text{lag}_i = (w_i/W_0)(V - v_{e,i})" />; <strong>Step 2</strong> proves the
                zero-sum weighted lag invariant (<MathFormula tex="V" /> is the weight-averaged <code>vruntime</code>,
                stored overflow-safely on <code>cfs_rq-&gt;avg_vruntime</code> so at least one task is always eligible);{' '}
                <strong>Step 3</strong> enforces eligibility (<MathFormula tex="v_{e,i} \le V" />) to block starvation;
                and <strong>Step 4</strong> computes <MathFormula tex="v_{d,i} = v_{e,i} + r_i (W_0/w_i)" />, cleanly
                decoupling latency slice <MathFormula tex="r_i" /> from bandwidth weight <MathFormula tex="w_i" />.
              </p>
              <Callout kind="invariant" title="No More Sleeper-Bonus Hacks">
                When a task blocks on I/O and later wakes up in EEVDF, Linux preserves its clamped lag (
                <code>se-&gt;vlag</code>) relative to the current virtual clock <MathFormula tex="V(t)" />. A thread
                that slept with positive lag wakes up immediately eligible — and with a short slice{' '}
                <code>r_i</code>, gets an early virtual deadline naturally. Every brittle CFS heuristic (
                <code>PLACE_SLEEPER</code>, <code>sched_wakeup_granularity_ns</code>) was deleted!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Earliest Eligible Virtual Deadline First: A Flexible and Accurate Mechanism for Proportional Share Resource Allocation',
              authors: 'Ion Stoica & Hussein Abdel-Wahab',
              venue: 'Old Dominion University Technical Report TR-95-22 (and IEEE RTSS 1996)',
              year: 1995,
            },
            {
              label: 'Linux Kernel EEVDF Scheduler (kernel/sched/fair.c)',
              authors: 'Peter Zijlstra',
              venue: 'Linux 6.6 Mainline Merge',
              year: 2023,
            },
          ],
        },
        {
          id: 'eevdf-interactive-lab',
          title: 'Interactive Linux 6.6+ EEVDF Scheduler Lab',
          subtitle: 'Step ticks forward, watch the [v_e, v_d] intervals cross V(t), tweak nice/slices, and Sleep/Wake tasks to test preserved lag live.',
          tag: 'Flagship Interactive Lab',
          takeaway: 'A short-slice task gets picked immediately whenever lag ≥ 0, automatically turns INELIGIBLE when lag < 0, and preserves clamped se->vlag cleanly across sleep/wake cycles.',
          visual: <EevdfSchedulerLab />,
          terms: ['EEVDF simulator', 'virtual clock', 'lag', 'eligibility', 'virtual deadline', 'slice', 'vlag'],
          notes: (
            <>
              <p>Try four concrete experiments in the live EEVDF simulator above:</p>
              <ol>
                <li>
                  <strong>Watch Eligibility Prevent Starvation:</strong> Using the default <em>Latency vs. Batch</em>{' '}
                  preset, click <strong>Step Tick</strong> twice and watch the <code>[v_e, v_d]</code> interval bars.
                  On Tick 1→2, <code>A</code>’s bar moves entirely right of the dashed purple <code>V(t)</code> line (
                  <code>INELIGIBLE</code>) — so EEVDF skips <code>A</code> even though <code>v_d(A) = 2.00</code> is
                  leftmost, and dispatches <code>B</code>!
                </li>
                <li>
                  <strong>Watch Deadline Preemption Recover Low Latency:</strong> Keep stepping to Tick 3→4: as{' '}
                  <code>B</code> runs, the purple <code>V(t)</code> line sweeps past <code>A</code>’s left edge,
                  flipping <code>A</code> back to <code>ELIGIBLE</code> and preempting <code>B</code> immediately!
                </li>
                <li>
                  <strong>Test Sleep / Wake Preserved Lag (<code>se-&gt;vlag</code>):</strong> Step a few ticks until{' '}
                  <code>A</code> has positive lag, click <strong>Sleep</strong> on <code>A</code>, click{' '}
                  <strong>+5 Ticks</strong> while <code>B/C/D</code> advance <code>V(t)</code>, then click{' '}
                  <strong>Wake</strong> on <code>A</code>. Watch <code>A</code> land just left of the new{' '}
                  <code>V(t)</code> with its exact clamped lag preserved — earning instant wakeup dispatch with zero
                  sleeper-bonus abuse!
                </li>
                <li>
                  <strong>Decouple Latency From Bandwidth:</strong> Click{' '}
                  <strong>Task A: Switch to Batch (8 ms)</strong> and step 10 ticks: Task A’s ideal CPU share stays
                  identical while its execution shifts from 1 ms interleaving to contiguous 8 ms bursts!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'multicore-sqms-vs-mqms',
          title: 'Multi-Core Scheduling: SQMS vs. MQMS, Cache Affinity & Work Stealing',
          subtitle: 'Before diving into Linux’s multi-socket topology, understand the core multi-core design tension: lock contention and cache locality versus load balance.',
          tag: 'Multi-Core Foundations',
          takeaway: 'Single-Queue scheduling (SQMS) collapses under global spinlock contention and cold caches; Multi-Queue scheduling (MQMS) keeps caches warm via per-CPU queues and fixes skew with pull-based work stealing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SqmsVsMqmsSvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Global Lock Wall (SQMS)</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Every core acquiring one global runqueue lock causes constant cross-core cache-line bouncing —
                    destroying scalability beyond ~8 cores.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Cache Affinity (MQMS)</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Keeping a thread on the same core’s private <code>rq[c]</code> preserves hot L1/L2 cache lines,
                    TLB entries, and branch predictors — often worth 20–50% throughput!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Work Stealing Balance</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    When Core 3 goes idle while Core 0 has 3 runnable tasks, <strong>pull-based work stealing</strong>{' '}
                    migrates a cache-cold task from Core 0 to Core 3 to restore work conservation.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['SQMS', 'MQMS', 'per-CPU runqueue', 'cache affinity', 'load imbalance', 'work stealing'],
          notes: (
            <>
              <p>
                Every modern operating system (Linux, Windows, macOS, FreeBSD) uses <strong>Multi-Queue Multiprocessor
                Scheduling (MQMS)</strong>: each logical CPU owns a private runqueue (<code>struct rq</code> in Linux)
                protected by its own per-CPU spinlock.
              </p>
              <p>
                The enduring engineering challenge of MQMS is balancing two opposing forces:
              </p>
              <ul>
                <li>
                  <strong>Migrate too rarely → Load Imbalance:</strong> One core builds a 5-thread backlog while another
                  core sits completely idle (violating work conservation — famously documented by Lozi et al., EuroSys
                  2016, in <em>“The Linux Scheduler: A Decade of Wasted Cores”</em>).
                </li>
                <li>
                  <strong>Migrate too eagerly → Cold Cache Thrashing:</strong> Moving a thread every millisecond flushes
                  its private L1/L2 working set and forces expensive cross-socket memory fetches.
                </li>
              </ul>
              <p>
                Next, we see how Linux solves this tension using hardware-aware <strong>scheduling domains</strong> and
                <strong>Per-Entity Load Tracking (PELT)</strong>.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Linux Scheduler: A Decade of Wasted Cores',
              authors: 'Jean-Pierre Lozi, Baptiste Lepers, Justin Funston, Fabien Gaud, Vivien Quéma & Alexandra Fedorova',
              venue: 'ACM EuroSys',
              year: 2016,
              note: 'Exposed subtle MQMS work-conservation bugs in Linux load balancing across NUMA topologies.',
            },
          ],
        },
        {
          id: 'smp-pelt-numa-balancing',
          title: 'Linux SMP Topology: SMT, LLC, NUMA & PELT Load Tracking',
          subtitle: 'On 64–256 core servers, Linux models hardware memory hierarchy in concentric sched_domains so migrations stay inside the cheapest cache ring.',
          tag: 'SMP & NUMA Internals',
          takeaway: 'Linux balances per-CPU runqueues across SMT → Shared L3 (MC/LLC) → Cross-Socket NUMA rings using 32 ms half-life Per-Entity Load Tracking (PELT).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SmpSchedDomainsSvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>SMT &amp; MC / LLC Rings</div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    <strong>SMT</strong> (Simultaneous Multithreading / Hyper-Threading) shares L1/L2 on 1 physical core;{' '}
                    <strong>MC/LLC</strong> (Multi-Core / Last-Level Cache) shares L3 (~15 ns). Wakeups prefer an idle
                    core inside the same LLC first!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>NUMA &amp; UPI Interconnect</div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    <strong>NUMA</strong> (Non-Uniform Memory Access) connects sockets over <strong>UPI</strong> (Intel
                    Ultra Path Interconnect) or AMD Infinity Fabric. Remote DRAM hops cost 2–3× local latency, so
                    cross-NUMA moves are a last resort.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>PELT (32 ms Half-Life)</div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    <strong>Per-Entity Load Tracking</strong> tracks each task’s exponentially decayed utilization (
                    <MathFormula tex="y^{32}=0.5" /> per 1024 µs) so when a task migrates, its exact load moves with it
                    instantly!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['SMT', 'MC', 'LLC', 'NUMA', 'UPI', 'PELT', 'sched_domain', 'select_idle_sibling', 'PR_SCHED_CORE'],
          notes: (
            <>
              <p>
                <strong>How PELT works mathematically (Paul Turner et al., Linux 3.8):</strong> PELT slices time into
                1024 µs (~1 ms) periods and accumulates each task’s runnable/running time as a geometric decay series
                with a <strong>32 ms half-life</strong> (<MathFormula tex="y^{32} = 0.5 \Rightarrow y \approx 0.97857" />):
              </p>
              <MathFormula tex="L_n = l_0 + l_1 y + l_2 y^2 + \dots" display />
              <p>
                Because PELT is attached to the <em>task</em> rather than just the CPU, it also drives two power/frequency
                subsystems:
              </p>
              <ul>
                <li>
                  <strong><code>schedutil</code> DVFS (Dynamic Voltage &amp; Frequency Scaling):</strong> Feeds per-CPU
                  PELT utilization directly into CPU P-states so clock frequency scales up within milliseconds of a
                  burst instead of polling lazily.
                </li>
                <li>
                  <strong>EAS (Energy-Aware Scheduling):</strong> On heterogeneous ARM <code>big.LITTLE</code> and
                  hybrid x86 P-core/E-core chips, EAS uses PELT utilization to place light background tasks on efficient
                  small cores and heavy bursts on big performance cores.
                </li>
              </ul>
              <Callout kind="production" title="Multi-Tenant Security: Core Scheduling (PR_SCHED_CORE) & CAP_SYS_NICE">
                Two hyperthreads sharing a physical <strong>SMT</strong> core share L1 data caches, store buffers, and
                branch predictors — exposing untrusted cloud tenants to cross-thread side-channel attacks (L1TF, MDS,
                Spectre). <strong>Linux Core Scheduling (<code>prctl(PR_SCHED_CORE)</code>)</strong> tags containers
                with security cookies so two threads with different cookies <em>never</em> co-execute on sibling
                hyperthreads of the same core (forcing the sibling idle if no matching cookie is ready — trading
                ~10–30% peak throughput for hardware isolation). Equally critical: <strong>never grant{' '}
                <code>CAP_SYS_NICE</code></strong> to untrusted containers, or a malicious pod can promote itself to{' '}
                <code>SCHED_FIFO</code> priority 99 and DoS the host!
              </Callout>
              <Callout kind="pitfall" title="Kubernetes Static CPU Manager & Noisy Neighbors">
                On dense multi-tenant hosts (128+ vCPUs), sudden batch bursts fill per-CPU runqueues faster than
                periodic 1–4 ms load-balance ticks can react. Latency-critical Kubernetes pods with{' '}
                <strong>Guaranteed QoS</strong> (requests == limits, integer cores) can enable kubelet’s{' '}
                <code>static</code> CPU Manager + Topology Manager to pin pods to exclusive physical cores aligned to a
                single NUMA node and L3 LLC.
              </Callout>
            </>
          ),
        },
        {
          id: 'staff-scheduling-observability',
          title: 'Production Debugging: The 4 Canonical Linux CPU-Scheduling Signals',
          subtitle: 'Average CPU% in top/Grafana hides microsecond runqueue stalls and cgroup freezes — Staff engineers diagnose scheduling incidents with these four exact signals.',
          tag: 'Staff Observability',
          fragments: 1,
          takeaway: 'Combine PSI (/proc/pressure/cpu), eBPF runqlat histograms, cgroup v2 cpu.stat throttling, and voluntary vs. non-voluntary context switches (pidstat -w) to isolate any CPU scheduling incident in minutes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. PSI — Pressure Stall Information (<code>/proc/pressure/cpu</code>)
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 4, marginBottom: '0.4rem' }}>
                      some avg10=18.40 avg60=12.10 total=9412830<br />
                      full avg10=4.20  avg60=2.85  total=1830210
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Measures % of wall time where at least one runnable thread (<code>some</code>) — or <em>all</em>{' '}
                      non-idle threads in a cgroup (<code>full</code>) — waited for CPU. Leading indicator of saturation!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. eBPF <code>runqlat</code> — Runqueue Wait Latency Histogram
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 4, marginBottom: '0.4rem' }}>
                      [  8us,  16us) |██████████  4120<br />
                      [ 16ms,  32ms) |███          618  ← Tail cliff!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Uses <strong>eBPF</strong> (Extended Berkeley Packet Filter — verifier-checked in-kernel bytecode)
                      to trace <code>sched_wakeup</code> → <code>sched_switch</code> per thread, exposing queue stalls
                      and SMP imbalance in µs/ms.
                    </p>
                  </div>
                </Fragment>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. cgroup v2 <code>cpu.stat</code> — Quota Throttling Counters
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 4, marginBottom: '0.4rem' }}>
                      nr_periods 8420 · nr_throttled 3190 (38%!)<br />
                      throttled_usec 279125000
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Always check first in Kubernetes! High <code>nr_throttled / nr_periods</code> proves container{' '}
                      <code>cpu.max</code> freezes even when host CPU utilization looks low.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      4. Context Switches (<code>pidstat -w</code> / <code>/proc/pid/status</code>)
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 4, marginBottom: '0.4rem' }}>
                      cswch/s  (voluntary)     → I/O or lock waits<br />
                      nvcswch/s (non-voluntary) → CPU preemption!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Spiking <strong>voluntary</strong> switches signal mutex contention or tiny I/O; spiking{' '}
                      <strong>non-voluntary</strong> switches prove threads are being forcibly evicted by CPU contention!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['PSI', 'runqlat', 'cpu.stat', 'pidstat', 'voluntary context switch', 'non-voluntary context switch'],
          notes: (
            <>
              <p>
                When a p99 latency alert fires on a service whose average CPU utilization is only 45%, follow this
                4-step Staff triage checklist:
              </p>
              <ol>
                <li>
                  Check <strong><code>cpu.stat</code></strong>: if <code>nr_throttled</code> is climbing, you have a
                  container <code>cpu.max</code> throttling cliff (not raw host saturation).
                </li>
                <li>
                  Check <strong>PSI (<code>/proc/pressure/cpu</code>)</strong>: introduced by Johannes Weiner (Meta,
                  Linux 4.20), PSI directly quantifies lost productive CPU time due to runqueue waiting (
                  <code>full</code> is populated per cgroup when throttled or all tasks stalled).
                </li>
                <li>
                  Run <strong><code>runqlat</code></strong> (from BCC / <code>bpftrace</code>): inspect the latency
                  distribution between wakeup and actual execution on a core. A bimodal spike at 10–100 ms confirms
                  runqueue queueing or cgroup period stalls.
                </li>
                <li>
                  Inspect <strong><code>pidstat -w 1</code></strong>: distinguish lock/I/O-bound thrashing (high{' '}
                  <code>cswch/s</code>) from CPU-starvation preemption (high <code>nvcswch/s</code>).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'modern-schedulers-check',
          title: 'Retrieval Check: EEVDF Eligibility & Virtual Deadlines',
          subtitle: 'Verify how EEVDF simultaneously gives short-slice tasks low latency AND guarantees zero starvation.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="On a single Linux 6.6+ EEVDF core with system virtual clock V = 10.0, two nice-0 tasks (w = 1024) are runnable: Task A (RPC, r = 1 ms) has v_e = 10.8 and v_d = 11.8; Task B (Batch, r = 8 ms) has v_e = 9.2 and v_d = 17.2."
              prompt="Which task does EEVDF select to run next, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Task B — Task A has a smaller virtual deadline (11.8 < 17.2), but Task A’s lag (V − v_e = −0.8) is negative so Task A is INELIGIBLE',
                  detail: 'Eligibility (v_e ≤ V) is checked before comparing virtual deadlines',
                },
                {
                  id: 'b',
                  label: 'Task A — EEVDF always picks the task with the globally smallest virtual deadline regardless of lag',
                  detail: 'Ignoring eligibility would allow short-slice tasks to starve batch tasks',
                },
                {
                  id: 'c',
                  label: 'Task A — because nice-0 tasks with r = 1 ms automatically get higher weight than r = 8 ms tasks',
                  detail: 'EEVDF decouples slice r_i from weight w_i',
                },
                {
                  id: 'd',
                  label: 'Neither — Linux falls back to Round-Robin whenever V lies between two tasks’ vruntimes',
                  detail: 'By the zero-sum weighted lag invariant, at least one task always satisfies v_e ≤ V',
                },
              ]}
              correctId="a"
              explanation="EEVDF enforces a strict two-step rule: first filter to eligible tasks with non-negative lag (lag = V − v_e ≥ 0, i.e., v_e ≤ V), then choose the minimum virtual deadline among eligible tasks. Here Task A just ran ahead of its fair share (v_e = 10.8 > V = 10.0 ⇒ lag = −0.8), so it is ineligible despite having the earlier deadline 11.8. Task B has positive lag (+0.8) and is eligible, so B runs until V advances past 10.8 — preventing short-slice tasks from ever starving batch tasks!"
            />
          ),
          terms: ['EEVDF', 'eligibility', 'virtual lag', 'virtual deadline'],
          notes: (
            <p>
              Remember the zero-sum weighted lag invariant: <MathFormula tex="\sum w_i (V - v_{e,i}) = 0" />.
              Because <MathFormula tex="V" /> is the weighted mean of all runnable tasks’{' '}
              <code>vruntime</code>s, whenever one task has negative lag (<MathFormula tex="v_e > V" />), at least
              one other task is mathematically guaranteed to have positive lag (<MathFormula tex="v_e < V" />) and
              be eligible!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sched-ext-and-dataplane-sota',
      number: '3.3.3',
      title: 'State of the Art: Linux 6.12 sched_ext & Microsecond Dataplane Schedulers',
      depth: 'sota',
      summary:
        'Explore programmable kernel scheduling with Linux 6.12 sched_ext (BPF struct_ops + DSQ dispatch trace), microsecond datacenter schedulers (Shenango, Caladan, ghOSt, Shinjuku), and stacked M:N / vCPU double scheduling.',
      prerequisites: ['Section 3.3.2 (Linux 6.6+ EEVDF, SMP & Observability)'],
      terms: [
        'sched_ext',
        'BPF struct_ops',
        'JIT',
        'Dispatch Queue',
        'DSQ',
        'scx_layered',
        'scx_lavd',
        'Shenango',
        'Caladan',
        'ghOSt',
        'Shinjuku',
        'IOKernel',
        'Lock-Holder Preemption',
        'vCPU double scheduling',
      ],
      slides: [
        {
          id: 'linux-sched-ext',
          title: 'Linux 6.12 sched_ext: BPF struct_ops & DSQ Dispatch Trace',
          subtitle: 'One general-purpose scheduler cannot be optimal for every fleet — Linux 6.12 lets operators hot-swap verified BPF scheduling policies live without rebooting.',
          tag: 'Linux 6.12 SOTA',
          takeaway: 'sched_ext separates kernel dispatch mechanism from workload policy via JIT-compiled eBPF struct_ops callbacks and Dispatch Queues (DSQs), with a watchdog guaranteeing live fallback to EEVDF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SchedExtArchSvg />
              <div className="panel-box" style={{ padding: '0.5rem 0.75rem', borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                  Worked DSQ Dispatch Trace: Waking RPC Thread p Arrives on Busy Multi-Core Host
                </div>
                <table className="cmp-table" style={{ fontSize: '0.72rem' }}>
                  <thead>
                    <tr>
                      <th>Step &amp; Hook</th>
                      <th>Action Inside BPF <code>sched_ext_ops</code></th>
                      <th>Target Queue (DSQ)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">1. select_cpu(p, prev)</td>
                      <td>Checks if <code>prev</code> core (or L3 LLC sibling) is idle.</td>
                      <td>If idle → fast-path <code>SCX_DSQ_LOCAL</code> (skip global lock).</td>
                    </tr>
                    <tr>
                      <td className="mono">2. enqueue(p, flags)</td>
                      <td>All cores busy → classifies RPC layer &amp; assigns virtual time.</td>
                      <td>Inserts <code>p</code> into custom <code>DSQ_LATENCY</code> (or <code>SCX_DSQ_GLOBAL</code>).</td>
                    </tr>
                    <tr>
                      <td className="mono">3. dispatch(cpu, prev)</td>
                      <td>Core drains local DSQ, then pops earliest RPC from custom DSQ.</td>
                      <td>Moves <code>p</code> to <code>cpu</code> local DSQ → kernel switches to <code>p</code>.</td>
                    </tr>
                    <tr>
                      <td className="mono">4. Watchdog / SysRq-S</td>
                      <td>If any runnable task stalls &gt; 30 s (or operator presses <code>SysRq-S</code>):</td>
                      <td>Kernel atomically ejects BPF policy → live fallback to <strong>EEVDF</strong>!</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    eBPF, struct_ops &amp; JIT Compiler
                  </div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    <strong>eBPF</strong> (Extended Berkeley Packet Filter) lets user space attach C policy hooks via{' '}
                    <code>struct_ops</code> (a kernel callback table). The verifier proves bounded loops &amp; memory
                    safety, and the <strong>JIT (Just-In-Time) compiler</strong> translates bytecode to native x86/ARM
                    machine instructions at load time.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    DSQs &amp; Production Policies (scx_layered / scx_lavd)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    A <strong>DSQ (Dispatch Queue)</strong> is a kernel-managed FIFO or virtual-time ready queue.
                    Meta’s <code>scx_layered</code> separates web/DB threads from batch compaction; Valve SteamOS’s{' '}
                    <code>scx_lavd</code> prioritizes latency-critical game/audio threads.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['sched_ext', 'BPF struct_ops', 'JIT', 'Dispatch Queue', 'DSQ', 'watchdog', 'SysRq-S', 'scx_layered', 'scx_lavd'],
          notes: (
            <>
              <p>
                Merged in <strong>Linux 6.12</strong> (November 2024; led by Tejun Heo, David Vernet, and Andrea
                Righi), <strong><code>sched_ext</code> (SCX)</strong> adds a hot-swappable scheduling class
                (<code>ext_sched_class</code>) whose policy is implemented as a sandboxed eBPF <code>struct_ops</code>{' '}
                program (eBPF internals are covered in Chapter 11). Walk both the architecture diagram and the 4-step DSQ
                worked trace above:
              </p>
              <ol>
                <li>
                  <strong>Load &amp; Verify (Left of Diagram):</strong> A user-space loader (e.g.,{' '}
                  <code>scx_layered</code>) pushes eBPF bytecode through the <strong>BPF Verifier Gate</strong>, which
                  proves memory safety and bounded loops, then the kernel <strong>JIT compiler</strong> emits native
                  machine code with zero context-switch overhead on dispatch.
                </li>
                <li>
                  <strong><code>select_cpu</code> → <code>enqueue</code> → <code>dispatch</code> (Worked Trace):</strong>{' '}
                  When an RPC thread <code>p</code> wakes, <code>select_cpu()</code> looks for an idle L3-local core;
                  if found, it bypasses global queues and inserts <code>p</code> directly into that CPU’s local DSQ (
                  <code>SCX_DSQ_LOCAL</code>). When cores are busy, <code>enqueue()</code> routes <code>p</code> into a
                  custom virtual-time DSQ (<code>DSQ_LATENCY</code>) or <code>SCX_DSQ_GLOBAL</code>. Whenever a core
                  goes idle, <code>dispatch()</code> consumes from the highest-priority custom DSQ into the core’s local
                  DSQ.
                </li>
                <li>
                  <strong>Ironclad Fallback (Bottom Banner):</strong> If a buggy policy stalls any runnable task past
                  the 30 s <strong>kernel watchdog</strong> — or an operator triggers the emergency Magic{' '}
                  <strong><code>SysRq-S</code></strong> kill switch — Linux atomically unloads <code>sched_ext</code>{' '}
                  and hands every task straight back to <strong>EEVDF</strong> with zero reboots!
                </li>
              </ol>
              <Callout kind="production" title="Production Fleet Policies: Meta scx_layered & SteamOS scx_lavd">
                General-purpose fair schedulers cannot distinguish a front-end web request (e.g., Meta’s{' '}
                <strong>HHVM</strong> — HipHop Virtual Machine web runtime) from a background garbage-collection or
                logging daemon inside the same host. In production at <strong>Meta</strong>,{' '}
                <code>scx_layered</code> partitions workloads into explicit layers with custom core affinity and LLC
                pinning — cutting p99 tail latency while iterating on scheduler rollouts in minutes instead of
                multi-year kernel upgrades. Meanwhile, <code>scx_lavd</code> (Latency-Criticality Aware Virtual
                Deadline) powers gaming/desktop workloads (such as Valve’s SteamOS).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'sched_ext: BPF Extensible Scheduler Class (Linux 6.12 Documentation)',
              authors: 'Tejun Heo, David Vernet & Andrea Righi',
              venue: 'Linux Kernel Documentation (Documentation/scheduler/sched-ext.rst)',
              year: 2024,
            },
          ],
        },
        {
          id: 'microsecond-dataplane-schedulers',
          title: 'Microsecond Datacenter Schedulers: Shenango, Caladan, ghOSt & Shinjuku',
          subtitle: 'When NVMe reads take 10 µs and RPCs take 5 µs, millisecond OS rebalancing is 100× too slow — forcing microsecond core reallocation and user-space delegation.',
          tag: 'Systems Research SOTA',
          takeaway: 'Microsecond-scale services outpace millisecond OS ticks: Shenango and Caladan reallocate cores every ~5–10 µs, while ghOSt delegates Linux thread scheduling (including Shinjuku-style 5 µs preemption) to user space.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Scheduling Decision / Core-Reallocation Timescale Across Architectures"
                defaultScale="log"
                items={[
                  { label: 'Linux SMP Periodic Rebalance', sublabel: 'Cross-core load_balance() tick', value: 2000, displayValue: '~1,000–4,000 µs', tone: 'danger' },
                  { label: 'Google ghOSt (SOSP 2021)', sublabel: 'User-space delegated Linux policy', value: 10, displayValue: '~5–15 µs', tone: 'purple' },
                  { label: 'Shenango / Caladan (NSDI ’19 / OSDI ’20)', sublabel: 'Dedicated IOKernel core reallocation', value: 5, displayValue: '~5–10 µs', tone: 'accent' },
                  { label: 'User-Space M:N Switch (M coroutines → N OS threads)', sublabel: 'Go / Rust Tokio / JVM virtual thread', value: 0.1, displayValue: '~0.05–0.2 µs', tone: 'ok' },
                ]}
                footnote="Log₁₀ scale highlights the 200–400× timescale gap between classic millisecond kernel load balancing and modern microsecond dataplane schedulers."
              />

              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Shenango (NSDI 2019)</div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    Dedicates one busy-spinning <strong>IOKernel</strong> core that polls NIC queues &amp; thread
                    runqueues every <strong>5 µs</strong>, revoking cores from batch apps and handing them to
                    latency-critical apps to meet sub-100 µs p99.9 <strong>SLOs</strong> (Service Level Objectives).
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Caladan (OSDI 2020)</div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    Extends Shenango to detect <strong>LLC</strong> (Last-Level Cache) &amp; DRAM bandwidth
                    interference every ~10 µs — throttling noisy neighbors via <strong>Intel CAT</strong> (Cache
                    Allocation Technology — hardware L3 cache-way partitioning) and core reallocation.
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>ghOSt &amp; Shinjuku (SOSP ’21 / NSDI ’19)</div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    <strong>ghOSt</strong> delegates native Linux thread scheduling to user-space agents over shared
                    memory (~5–15 µs), running centralized policies like <strong>Shinjuku</strong> (a 5 µs
                    hardware-timer preemptive scheduler) without bypassing the OS kernel!
                  </p>
                </div>
              </div>

              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.75rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong>Dataplane Glossary:</strong> <strong>RDMA</strong> (Remote Direct Memory Access — zero-copy
                kernel-bypass networking delivering 2–5 µs messages); <strong>M:N Switch</strong> (multiplexing M
                lightweight coroutines onto N OS threads in ~50–200 ns without a kernel syscall).
              </div>
            </div>
          ),
          terms: ['Shenango', 'IOKernel', 'Caladan', 'Intel CAT', 'ghOSt', 'Shinjuku', 'RDMA', 'SLO'],
          notes: (
            <>
              <p>
                Barroso et al. famously called the modern datacenter challenge the <strong>“Attack of the Killer
                Microseconds”</strong> (CACM 2017): 100 Gbps <strong>RDMA</strong> NICs and NVMe flash deliver I/O in
                2–15 µs — too slow to waste cycles busy-spinning blindly, yet 100× too fast for millisecond OS ticks.
              </p>
              <p>
                Walk the log₁₀ timescale chart above from slowest to fastest:
              </p>
              <ul>
                <li>
                  <strong>Linux SMP Periodic Rebalance (<code>~1,000–4,000 µs</code>):</strong> Classic{' '}
                  <code>load_balance()</code> runs on millisecond timer intervals — 200–400× slower than a 5 µs RPC!
                </li>
                <li>
                  <strong>Google ghOSt (<code>~5–15 µs</code>):</strong> Keeps unmodified Linux processes, syscalls, and
                  cgroups, delegating thread decisions via lock-free shared-memory queues to user-space agents (able to
                  express centralized policies such as <strong>Shinjuku</strong>’s 5 µs preemption).
                </li>
                <li>
                  <strong>Shenango / Caladan (<code>~5–10 µs</code>):</strong> Kernel-bypass dataplanes using a
                  dedicated <strong>IOKernel</strong> core to reallocate physical cores every 5 µs (plus{' '}
                  <strong>Intel CAT</strong> L3 partitioning in Caladan) — trading arbitrary POSIX compatibility for
                  peak microsecond efficiency.
                </li>
                <li>
                  <strong>User-Space M:N Switch (<code>~0.05–0.2 µs</code>):</strong> Coroutine swaps inside Go, Tokio,
                  or JVM virtual threads — fast, yet vulnerable to the multi-layer preemption cliffs on the next slide!
                </li>
              </ul>
              <Callout kind="research" title="Comparing ghOSt vs. sched_ext">
                <code>ghOSt</code> runs policy code in user space (full C++/Rust libraries, arbitrary global state,
                easy debugging) at the cost of a ~5–15 µs kernel↔user delegation hop. <code>sched_ext</code> runs
                verified BPF directly <em>inside</em> the kernel (zero context-switch hop, sub-microsecond fast path),
                and can still talk to a user-space companion process via BPF ring buffers for heavy global analytics.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Shenango: Achieving High CPU Efficiency for Latency-sensitive Datacenter Workloads',
              authors: 'Amy Ousterhout, Joshua Fried, Jonathan Behrens, Adam Belay & Hari Balakrishnan',
              venue: 'USENIX NSDI',
              year: 2019,
            },
            {
              label: 'Caladan: Mitigating Interference at Microsecond Timescales',
              authors: 'Joshua Fried, Zhenyuan Ruan, Amy Ousterhout & Adam Belay',
              venue: 'USENIX OSDI',
              year: 2020,
            },
            {
              label: 'ghOSt: Fast & Flexible User-Space Delegation of Linux Scheduling',
              authors: 'Jack Tigar Humphries, Neel Natu, Ashwin Chaugule, Ofir Weisse, Barret Rhoden, Josh Don, Luigi Rizzo, Oleg Rombakh, Paul Turner & Christos Kozyrakis',
              venue: 'ACM SOSP',
              year: 2021,
            },
            {
              label: 'Attack of the Killer Microseconds',
              authors: 'Luiz Barroso, Mike Marty, David Patterson & Parthasarathy Ranganathan',
              venue: 'Communications of the ACM',
              year: 2017,
            },
          ],
        },
        {
          id: 'double-scheduling-lhp-vcpu',
          title: 'Stacked Schedulers: Lock-Holder Preemption & vCPU Double Scheduling',
          subtitle: 'Modern cloud services stack M:N runtimes, OS kernels, and hypervisors — creating hidden millisecond stalls whenever a lower layer preempts a lock holder or virtual CPU.',
          tag: 'Cloud & Runtime SOTA',
          takeaway: 'When an OS preempts a user-space lock holder (LHP) or a hypervisor pauses a guest vCPU (double scheduling), sibling threads spin away milliseconds until the paused layer resumes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DoubleSchedulingLhpSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    M:N Runtimes &amp; Lock-Holder Preemption (LHP)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Cooperative <strong>M:N runtimes</strong> (multiplexing M coroutines onto N OS threads — Go M:P:G,
                    Rust Tokio, JVM virtual threads) run atop a preemptive OS. If the OS preempts a thread holding a
                    user-space spinlock or database latch (<strong>LHP</strong>), sibling cores burn 100% CPU spinning
                    until the holder resumes!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    vCPU Double Scheduling &amp; Cloud Fixes
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    In VMs, the host hypervisor schedules guest <strong>vCPUs</strong> (virtual CPUs) onto physical
                    cores. Pausing <code>vCPU 0</code> causes <strong>double scheduling</strong> stalls on{' '}
                    <code>vCPU 1</code>. Fixes: OS-assisted sleeping locks (<code>futex</code>),{' '}
                    <strong>pvspinlocks / PLE</strong> (Pause-Loop Exiting — traps spinning vCPUs to yield), and
                    dedicated-CPU VM pinning.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['Lock-Holder Preemption', 'M:N runtime', 'vCPU', 'double scheduling', 'pvspinlocks', 'Pause-Loop Exiting'],
          notes: (
            <>
              <p>
                Walk both panels of the stacked-scheduler diagram above — together they explain why pure spinlocks and
                naive busy-polling collapse on shared cloud hosts:
              </p>
              <ul>
                <li>
                  <strong>Left — Lock-Holder Preemption (LHP):</strong> Thread <code>T1</code> on <code>Core 0</code>{' '}
                  acquires a user-space spinlock (or database B-tree latch). The OS timer interrupt fires and preempts{' '}
                  <code>T1</code> to run <code>Batch X</code>. Because the OS has zero visibility into user-space locks,{' '}
                  <code>T2</code> (<code>Core 1</code>) and <code>T3</code> (<code>Core 2</code>) spin at 100% CPU for
                  entire milliseconds waiting on paused <code>T1</code>! Fix: replace raw spinlocks with OS-aware
                  sleeping locks (<code>futex</code>) or adaptive spin-then-park.
                </li>
                <li>
                  <strong>Right — vCPU Double Scheduling:</strong> Three schedulers now sit in series: Go/Tokio{' '}
                  <code>M:N</code> → Guest Linux (<code>EEVDF</code>) → Host KVM Hypervisor. When the host hypervisor
                  deschedules <code>vCPU 0</code> (<code>HOST PAUSED vCPU 0</code>), the guest kernel on{' '}
                  <code>vCPU 1</code> still believes <code>vCPU 0</code> is executing and spins blindly on guest
                  kernel locks or runtime work-stealing queues! Fix: enable <strong>paravirtualized spinlocks</strong>{' '}
                  (<code>pvspinlocks</code>) and hardware <strong>Pause-Loop Exiting (PLE)</strong> so spinning vCPUs
                  trap and yield to the holder, or pin latency-critical VMs to dedicated physical cores.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Paravirtualized Spinlocks & Pause-Loop Exiting (Linux KVM Documentation)',
              authors: 'Linux Kernel KVM Maintainers',
              venue: 'Linux Kernel Documentation (Documentation/virt/kvm/)',
            },
          ],
        },
        {
          id: 'smp-and-extensible-sched-check',
          title: 'Retrieval Check: Container Throttling, NUMA & sched_ext vs. ghOSt',
          subtitle: 'Apply your production systems judgment to diagnose a multi-tenant Kubernetes latency incident and choose the right extensible scheduling architecture.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 16-thread Go API pod runs on a 64-core Kubernetes node (average host CPU is only 45%) with a hard CPU limit of 2000m (cgroup v2 cpu.max = '200000 100000'). Every 100 ms, p99 RPC latency spikes from 3 ms to 90 ms, and /sys/fs/cgroup/.../cpu.stat shows nr_throttled increasing rapidly. Separately, the platform team wants to deploy a custom fleet-wide scheduling policy in Linux 6.12 with sub-microsecond dispatch fast path and automatic kernel fallback if the policy has a bug."
              prompt="What is causing the 90 ms spikes, and which extensible scheduler mechanism best fits the platform team’s requirements?"
              options={[
                {
                  id: 'a',
                  label: '16 Go threads exhaust the 200 ms quota in ~12.5 ms and stall for 87.5 ms; use sched_ext for sub-µs BPF dispatch + fallback',
                  detail: 'Matches both the cgroup v2 throttling root cause and sched_ext’s in-kernel verifier + watchdog guarantees',
                },
                {
                  id: 'b',
                  label: 'The host hits SQMS global spinlock contention; use Shenango so unmodified Kubernetes pods bypass the Linux kernel',
                  detail: 'Linux uses MQMS per-CPU runqueues, and Shenango requires linking a specialized user-space runtime rather than unmodified POSIX binaries',
                },
                {
                  id: 'c',
                  label: 'PELT’s 32 ms half-life throttles the pod; use ghOSt so policies run inside kernel space without boundary hops',
                  detail: 'PELT tracks utilization rather than hard-throttling containers, and ghOSt delegates to user-space agents (~5–15 µs hop) rather than running in-kernel',
                },
                {
                  id: 'd',
                  label: 'EEVDF starves Go behind SCHED_IDLE tasks; grant CAP_SYS_NICE to the container and switch to SCHED_FIFO prio 99',
                  detail: 'SCHED_IDLE is strictly below fair-class tasks, and granting CAP_SYS_NICE to containers is a severe DoS security anti-pattern',
                },
              ]}
              correctId="a"
              explanation="When 16 threads run concurrently inside a 2-core cgroup v2 cpu.max limit (200 ms quota per 100 ms period), they consume 200 ms of aggregate CPU time in just 12.5 ms of wall time, causing the kernel to hard-freeze the entire cgroup for the remaining 87.5 ms — visible directly in cpu.stat (nr_throttled / throttled_usec) even on a 45% utilized host. For custom fleet scheduling on Linux 6.12 with sub-microsecond dispatch overhead and zero-reboot bug recovery, sched_ext runs verifier-checked eBPF struct_ops directly inside the kernel with an automatic watchdog fallback to EEVDF."
            />
          ),
          terms: ['cgroup v2', 'cpu.max', 'nr_throttled', 'sched_ext', 'ghOSt', 'EEVDF'],
          notes: (
            <p>
              Notice how this question synthesizes every layer of Topic 3.3: container bandwidth control (
              <code>cpu.max</code> + <code>cpu.stat</code>), runtime concurrency alignment (<code>GOMAXPROCS</code>),
              container security hygiene (never granting <code>CAP_SYS_NICE</code>), and the architectural trade-off
              between in-kernel <code>sched_ext</code> (sub-µs fast path + watchdog) and user-space <code>ghOSt</code>{' '}
              (~5–15 µs delegation hop).
            </p>
          ),
        },
      ],
    },
  ],
};
