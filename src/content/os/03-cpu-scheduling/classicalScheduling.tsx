import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function SchedulerLifecycleSvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="CPU scheduler lifecycle showing Ready Queue, Scheduler dispatch, Running CPU core, Timer Preemption or Yield, Blocking on I/O or locks, and Wakeup"
    >
      <defs>
        <marker id="schedAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="schedWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="schedDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="schedOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Return Path: Preempt / Yield */}
      <path
        d="M 538 42 L 538 22 L 108 22 L 108 38"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2"
        strokeDasharray="5 3"
        markerEnd="url(#schedWarn)"
      />
      <text x="323" y="15" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Timer Preempt (Preemptive Only) or Voluntary Yield
      </text>

      {/* Ready Queue */}
      <rect x="16" y="42" width="184" height="92" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.75" />
      <text x="108" y="62" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Ready Queue (Runqueue)
      </text>
      <rect x="28" y="72" width="48" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="52" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">P2</text>
      <rect x="84" y="72" width="48" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="108" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">P3</text>
      <rect x="140" y="72" width="48" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="164" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">P4</text>
      <text x="108" y="120" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Runnable threads awaiting CPU
      </text>

      {/* Arrow Ready -> Scheduler */}
      <line x1="200" y1="88" x2="254" y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#schedAccent)" />
      <text x="227" y="80" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        pick
      </text>

      {/* Scheduler / Dispatcher */}
      <rect x="258" y="54" width="136" height="68" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.75" />
      <text x="326" y="79" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        CPU Scheduler
      </text>
      <text x="326" y="96" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        pick_next_task()
      </text>
      <text x="326" y="111" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Policy + Dispatcher
      </text>

      {/* Arrow Scheduler -> Running */}
      <line x1="394" y1="88" x2="452" y2="88" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#schedOk)" />
      <text x="423" y="80" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        dispatch
      </text>

      {/* Running on CPU */}
      <rect x="456" y="42" width="164" height="92" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="538" y="63" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Running on CPU Core
      </text>
      <rect x="480" y="73" width="116" height="28" rx="5" fill="var(--ok)" />
      <text x="538" y="91" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
        P1 (Executing)
      </text>
      <text x="538" y="120" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Hardware timer tick armed
      </text>

      {/* Arrow Running -> Terminated */}
      <line x1="620" y1="88" x2="668" y2="88" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#schedAccent)" />
      <text x="644" y="80" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        exit
      </text>
      <rect x="672" y="66" width="94" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="719" y="92" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text-muted)">
        Terminated
      </text>

      {/* Bottom Path: Block on I/O or Lock */}
      <path
        d="M 538 134 L 538 180 L 464 180"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2"
        markerEnd="url(#schedDanger)"
      />
      <text x="548" y="162" fontSize="10" fontWeight="700" fill="var(--danger)">
        Block (I/O, Lock, Sleep)
      </text>

      {/* Blocked / Wait Queue */}
      <rect x="246" y="156" width="214" height="48" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.75" />
      <text x="353" y="176" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Blocked / Wait Queues
      </text>
      <text x="353" y="193" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Waiting on NVMe, NIC, Futex, or Timer
      </text>

      {/* Wakeup Return Path */}
      <path
        d="M 246 180 L 108 180 L 108 138"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2"
        markerEnd="url(#schedOk)"
      />
      <text x="176" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Wakeup (IRQ / unlock)
      </text>
    </svg>
  );
}

function CpuIoBurstAnatomySvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="CPU-burst versus I/O-burst execution cycle for interactive and batch threads alongside the heavy-tailed CPU burst duration distribution"
    >
      {/* Left: Alternating Burst Cycle */}
      <rect x="12" y="10" width="448" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="236" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Real Programs Alternate CPU Bursts &amp; I/O Waits
      </text>

      {/* Interactive Thread Lane */}
      <text x="24" y="54" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        I/O-Bound / Interactive (RPC, UI, DB query)
      </text>
      <rect x="24" y="62" width="38" height="24" rx="4" fill="var(--accent)" />
      <text x="43" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">CPU</text>
      <rect x="64" y="62" width="112" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 2" />
      <text x="120" y="78" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Wait (NIC / NVMe)</text>
      <rect x="178" y="62" width="30" height="24" rx="4" fill="var(--accent)" />
      <text x="193" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">CPU</text>
      <rect x="210" y="62" width="118" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 2" />
      <text x="269" y="78" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Wait (Socket / Disk)</text>
      <rect x="330" y="62" width="36" height="24" rx="4" fill="var(--accent)" />
      <text x="348" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">CPU</text>
      <rect x="368" y="62" width="80" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 2" />
      <text x="408" y="78" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Wait (I/O)</text>

      {/* CPU-Bound Batch Thread Lane */}
      <text x="24" y="112" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        CPU-Bound / Batch (Compiler, Video Encode, ML)
      </text>
      <rect x="24" y="120" width="218" height="24" rx="4" fill="var(--purple)" />
      <text x="133" y="136" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">Long CPU Burst (50–500 ms)</text>
      <rect x="244" y="120" width="44" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 2" />
      <text x="266" y="136" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Disk</text>
      <rect x="290" y="120" width="158" height="24" rx="4" fill="var(--purple)" />
      <text x="369" y="136" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">Long CPU Burst</text>

      {/* Makespan Span */}
      <line x1="24" y1="164" x2="448" y2="164" stroke="var(--ok)" strokeWidth="1.75" />
      <line x1="24" y1="159" x2="24" y2="169" stroke="var(--ok)" strokeWidth="1.75" />
      <line x1="448" y1="159" x2="448" y2="169" stroke="var(--ok)" strokeWidth="1.75" />
      <text x="236" y="182" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Makespan = total wall time from first arrival until last job finishes
      </text>
      <text x="236" y="197" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Keeping I/O devices busy requires dispatching short CPU bursts quickly!
      </text>

      {/* Right: Heavy-Tailed Burst Histogram */}
      <rect x="472" y="10" width="296" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="620" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Empirical CPU Burst Distribution
      </text>

      {/* Axes */}
      <line x1="512" y1="164" x2="512" y2="44" stroke="var(--text-muted)" strokeWidth="1.4" />
      <line x1="512" y1="164" x2="754" y2="164" stroke="var(--text-muted)" strokeWidth="1.4" />
      <text x="494" y="106" textAnchor="middle" fontSize="9" fill="var(--text-muted)" transform="rotate(-90 494 106)">
        Frequency
      </text>
      <text x="633" y="182" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CPU Burst Length (ms)
      </text>

      {/* Bars */}
      {[
        { x: 522, h: 106, label: '<1', color: 'var(--accent)' },
        { x: 556, h: 80, label: '2', color: 'var(--accent)' },
        { x: 590, h: 48, label: '5', color: 'var(--teal)' },
        { x: 624, h: 24, label: '15', color: 'var(--warn)' },
        { x: 658, h: 12, label: '50', color: 'var(--purple)' },
        { x: 692, h: 8, label: '100+', color: 'var(--danger)' },
      ].map((bar) => (
        <g key={bar.label}>
          <rect x={bar.x} y={164 - bar.h} width="26" height={bar.h} rx="3" fill={bar.color} opacity="0.88" />
          <text x={bar.x + 13} y="174" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            {bar.label}
          </text>
        </g>
      ))}

      <text x="620" y="58" textAnchor="start" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        Many tiny bursts
      </text>
      <text x="620" y="71" textAnchor="start" fontSize="8.8" fill="var(--text-muted)">
        (I/O-bound, &lt; 2 ms)
      </text>
      <text x="668" y="128" textAnchor="start" fontSize="9" fontWeight="700" fill="var(--danger)">
        Heavy tail
      </text>
      <text x="668" y="140" textAnchor="start" fontSize="8.5" fill="var(--text-muted)">
        (rare hogs)
      </text>
      <text x="620" y="198" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Heavy-tailed shape motivates favoring short bursts!
      </text>
    </svg>
  );
}

function TurnaroundVsResponseSvg() {
  return (
    <svg
      viewBox="0 0 780 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Worked 3-job Gantt timeline comparing Run-to-Completion versus preemptive time-slicing turnaround time and response time"
    >
      {/* Workload header */}
      <text x="20" y="18" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Workload: J1 (arr=0, burst=6 ms) · J2 (arr=1, burst=6 ms) · J3 (arr=2, burst=6 ms)
      </text>

      {/* Policy 1: Run-to-Completion */}
      <text x="20" y="42" fontSize="12" fontWeight="700" fill="var(--ok)">
        1. Run-to-Completion (Optimal Turnaround &amp; Zero Mid-Burst Switches)
      </text>
      <text x="740" y="42" textAnchor="end" fontSize="11" fontFamily="var(--font-mono)" fill="var(--ok)">
        Avg Turn = 11.0 ms · Avg Resp = 5.0 ms
      </text>

      <rect x="20" y="52" width="238" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="139" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">J1 (0 → 6 ms)</text>

      <rect x="260" y="52" width="238" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="379" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">J2 (6 → 12 ms)</text>

      <rect x="500" y="52" width="238" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="619" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">J3 (12 → 18 ms)</text>

      {/* Arrival ticks */}
      <line x1="60" y1="88" x2="60" y2="95" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="100" y1="88" x2="100" y2="95" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="20" y="104" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=0</text>
      <text x="60" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">↑J2(1)</text>
      <text x="108" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">↑J3(2)</text>
      <text x="260" y="104" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=6</text>
      <text x="500" y="104" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=12</text>
      <text x="740" y="104" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=18</text>

      <text x="20" y="122" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        J1: Resp=0−0=0, Turn=6−0=6  │  J2: Resp=6−1=5, Turn=12−1=11  │  J3: Resp=12−2=10, Turn=18−2=16
      </text>

      {/* Divider */}
      <line x1="20" y1="135" x2="740" y2="135" stroke="var(--border)" strokeDasharray="4 4" />

      {/* Policy 2: Preemptive Time-Slicing (2 ms slice) */}
      <text x="20" y="158" fontSize="12" fontWeight="700" fill="var(--accent)">
        2. Preemptive Time-Slicing (2 ms slices · Interactive)
      </text>
      <text x="740" y="158" textAnchor="end" fontSize="11" fontFamily="var(--font-mono)" fill="var(--danger)">
        Avg Resp = 1.0 ms (−80%) · Avg Turn = 15.0 ms (+36%!)
      </text>

      {/* 9 slices of 2 ms (80px each) */}
      {[
        { x: 20, label: 'J1', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { x: 100, label: 'J2', fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
        { x: 180, label: 'J3', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
        { x: 260, label: 'J1', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { x: 340, label: 'J2', fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
        { x: 420, label: 'J3', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
        { x: 500, label: 'J1 ✓', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { x: 580, label: 'J2 ✓', fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
        { x: 660, label: 'J3 ✓', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
      ].map((seg, i) => (
        <g key={i}>
          <rect x={seg.x} y="168" width="78" height="36" rx="4" fill={seg.fill} stroke={seg.stroke} strokeWidth="1.5" />
          <text x={seg.x + 39} y="190" textAnchor="middle" fontSize="11" fontWeight="700" fill={seg.stroke}>
            {seg.label}
          </text>
        </g>
      ))}

      {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map((t) => (
        <text
          key={t}
          x={20 + t * 40}
          y="219"
          textAnchor={t === 0 ? 'start' : t === 18 ? 'end' : 'middle'}
          fontSize="9.5"
          fontFamily="var(--font-mono)"
          fill="var(--text-faint)"
        >
          {t}
        </text>
      ))}

      <text x="20" y="238" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        J1: Resp=0−0=0, Turn=14−0=14  │  J2: Resp=2−1=1, Turn=16−1=15  │  J3: Resp=4−2=2, Turn=18−2=16
      </text>
      <text x="390" y="257" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Same 18 ms makespan — cutting response time by 5× inflated turnaround time by 36% and added 6 preemptions!
      </text>
    </svg>
  );
}

function FcfsConvoySvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of FCFS Convoy Effect versus Short-First scheduling timelines"
    >
      {/* Top: FCFS */}
      <text x="16" y="22" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        1. FCFS (Non-Preemptive) — The Convoy Effect
      </text>
      <text x="784" y="22" textAnchor="end" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Avg Turnaround = 105.0 ms · Avg Response = 68.3 ms
      </text>

      {/* Axis */}
      <rect x="16" y="34" width="636" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="334" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        P1 (CPU-bound batch job · 100 ms)
      </text>
      <text x="334" y="70" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 → 100 ms (arrived at t = 0)
      </text>

      <rect x="656" y="34" width="60" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="686" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        P2
      </text>
      <text x="686" y="69" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        5 ms
      </text>

      <rect x="720" y="34" width="60" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="750" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        P3
      </text>
      <text x="750" y="69" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        5 ms
      </text>

      {/* Ticks */}
      <text x="16" y="94" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=0</text>
      <text x="654" y="94" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">t=100 (P2 wakes!)</text>
      <text x="780" y="94" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=110</text>

      {/* Divider */}
      <line x1="16" y1="116" x2="784" y2="116" stroke="var(--border)" strokeDasharray="4 4" />

      {/* Bottom: Short-First */}
      <text x="16" y="142" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        2. Short-First Ordering (Formalized in §3.1.2) — Convoy Eliminated
      </text>
      <text x="784" y="142" textAnchor="end" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Avg Turnaround = 41.7 ms (−60%) · Avg Response = 5.0 ms (−93%)
      </text>

      <rect x="16" y="154" width="60" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="46" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        P2
      </text>
      <text x="46" y="189" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        5 ms
      </text>

      <rect x="80" y="154" width="60" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="110" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        P3
      </text>
      <text x="110" y="189" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        5 ms
      </text>

      <rect x="144" y="154" width="636" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="462" y="174" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        P1 (CPU-bound batch job · 100 ms)
      </text>
      <text x="462" y="190" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        10 → 110 ms (still completes at t = 110 ms!)
      </text>

      <text x="16" y="215" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=0</text>
      <text x="78" y="215" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">t=5</text>
      <text x="142" y="215" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">t=10</text>
      <text x="780" y="215" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=110</text>

      <text x="400" y="238" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        All three jobs arrive at t ≈ 0. Total makespan (110 ms) is identical — only ordering changed!
      </text>
    </svg>
  );
}

function SjfVsSrtfGanttSvg() {
  return (
    <svg
      viewBox="0 0 780 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Staggered-arrival Gantt chart comparing non-preemptive SJF versus preemptive SRTF when two short 2 ms jobs arrive after a 10 ms job has already started"
    >
      <text x="18" y="18" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Staggered Workload: J1 (arr=0, burst=10 ms) · J2 (arr=1, burst=2 ms) · J3 (arr=2, burst=2 ms)
      </text>

      {/* Non-Preemptive SJF */}
      <text x="18" y="42" fontSize="12" fontWeight="700" fill="var(--danger)">
        1. Non-Preemptive SJF — Cannot Interrupt J1 Once Started!
      </text>
      <text x="762" y="42" textAnchor="end" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Avg Turn = 11.0 ms · Avg Resp = 6.33 ms
      </text>

      {/* 14 ms total => 52 px/ms, x0=20, end=748 */}
      <rect x="20" y="52" width="518" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="279" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        J1 runs uninterrupted (0 → 10 ms)
      </text>
      <rect x="540" y="52" width="102" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="591" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">J2 (10→12)</text>
      <rect x="644" y="52" width="102" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="695" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">J3 (12→14)</text>

      {/* Arrival markers */}
      <line x1="72" y1="88" x2="72" y2="96" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="124" y1="88" x2="124" y2="96" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="20" y="106" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=0</text>
      <text x="72" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">↑J2(1)</text>
      <text x="128" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">↑J3(2)</text>
      <text x="540" y="106" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">t=10 (J2 stalled 9 ms!)</text>
      <text x="746" y="106" textAnchor="end" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=14</text>

      <line x1="18" y1="120" x2="762" y2="120" stroke="var(--border)" strokeDasharray="4 4" />

      {/* Preemptive SRTF */}
      <text x="18" y="143" fontSize="12" fontWeight="700" fill="var(--ok)">
        2. Preemptive SRTF (Shortest Remaining Time First) — Preempts When r_new &lt; r_curr
      </text>
      <text x="762" y="143" textAnchor="end" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Avg Turn = 6.33 ms (−42%) · Avg Resp = 0.33 ms (−95%)
      </text>

      <rect x="20" y="153" width="50" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="45" y="175" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">J1</text>

      <rect x="72" y="153" width="102" height="36" rx="5" fill="var(--accent)" />
      <text x="123" y="175" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#fff">J2 (1→3 ✓)</text>

      <rect x="176" y="153" width="102" height="36" rx="5" fill="var(--ok)" />
      <text x="227" y="175" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#fff">J3 (3→5 ✓)</text>

      <rect x="280" y="153" width="466" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="513" y="175" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        J1 resumes remaining 9 ms (5 → 14 ms ✓)
      </text>

      <text x="20" y="205" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=0</text>
      <text x="72" y="205" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">t=1 (2&lt;9)</text>
      <text x="176" y="205" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">t=3 (2&lt;9)</text>
      <text x="280" y="205" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">t=5</text>
      <text x="746" y="205" textAnchor="end" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=14</text>

      <text x="20" y="224" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SJF Turn: J1=10, J2=11, J3=12 (11.0) · Resp: 0, 9, 10 (6.33)  │  SRTF Turn: J2=2, J3=3, J1=14 (6.33) · Resp: 0, 0, 1 (0.33)
      </text>
      <text x="390" y="242" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Non-preemptive SJF still suffers mini-convoys on staggered arrivals; preemptive SRTF eliminates them completely.
      </text>
    </svg>
  );
}

function MlfqDiagramSvg() {
  return (
    <svg
      viewBox="0 0 780 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Multi-Level Feedback Queue priority levels alongside a timeline comparing the 99 percent yield gaming attack versus Rule 4 cumulative allotment demotion"
    >
      <defs>
        <marker id="mlfqWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="mlfqOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: 3-Queue Structure */}
      <rect x="8" y="8" width="424" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="220" y="26" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        MLFQ Structure (Rules 1–5)
      </text>

      {/* Queue 2 (High) */}
      <text x="18" y="54" fontSize="10.5" fontWeight="700" fill="var(--accent)">Q2 High</text>
      <text x="18" y="67" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">q=2 ms</text>
      <rect x="76" y="38" width="246" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <rect x="84" y="44" width="96" height="24" rx="4" fill="var(--accent)" />
      <text x="132" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">New / I/O (R3)</text>
      <text x="250" y="60" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">RR in Q2 (R2)</text>

      {/* Queue 1 (Med) */}
      <text x="18" y="114" fontSize="10.5" fontWeight="700" fill="var(--warn)">Q1 Med</text>
      <text x="18" y="127" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">q=8 ms</text>
      <rect x="76" y="98" width="246" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <rect x="84" y="104" width="96" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="132" y="120" textAnchor="middle" fontSize="9.5" fill="var(--text)">Mixed Job</text>
      <text x="250" y="120" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">If Q2 empty (R1)</text>

      {/* Queue 0 (Low) */}
      <text x="18" y="174" fontSize="10.5" fontWeight="700" fill="var(--purple)">Q0 Low</text>
      <text x="18" y="187" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">q=32 ms</text>
      <rect x="76" y="158" width="246" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <rect x="84" y="164" width="96" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="132" y="180" textAnchor="middle" fontSize="9.5" fill="var(--text)">Batch Job</text>
      <text x="250" y="180" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">High cache locality</text>

      {/* Demotion arrows */}
      <path d="M 326 56 C 350 56, 350 116, 326 116" fill="none" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#mlfqWarn)" />
      <path d="M 326 116 C 350 116, 350 176, 326 176" fill="none" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#mlfqWarn)" />
      <text x="358" y="114" fontSize="9.2" fontWeight="700" fill="var(--warn)">Demote</text>
      <text x="358" y="126" fontSize="8.8" fill="var(--text-muted)">(Rule 4)</text>

      {/* Boost arrow */}
      <path d="M 412 178 L 412 56 L 328 56" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#mlfqOk)" />
      <text x="421" y="118" fontSize="9.2" fontWeight="700" fill="var(--ok)" transform="rotate(-90 421 118)" textAnchor="middle">
        Boost every S (Rule 5)
      </text>

      {/* Right: Gaming Attack vs Rule 4 Fix */}
      <rect x="444" y="8" width="328" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="608" y="26" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        99%-Yield Gaming Attack vs. Rule 4 Fix
      </text>

      {/* Naive MLFQ */}
      <text x="456" y="48" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Naive MLFQ (resets slice on yield → EXPLOITED!)
      </text>
      {[0, 1, 2, 3].map((k) => {
        const bx = 456 + k * 76;
        return (
          <g key={k}>
            <rect x={bx} y="56" width="62" height="26" rx="3" fill="var(--danger)" />
            <text x={bx + 31} y="73" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">
              Q2: 99%
            </text>
            <rect x={bx + 63} y="56" width="10" height="26" rx="2" fill="var(--warn)" />
          </g>
        );
      })}
      <text x="608" y="96" textAnchor="middle" fontSize="9" fill="var(--danger)">
        Dummy I/O (yellow) resets timer → hogs Q2 forever!
      </text>

      <line x1="456" y1="108" x2="760" y2="108" stroke="var(--border)" strokeDasharray="3 3" />

      {/* Rule 4 Cumulative Allotment */}
      <text x="456" y="128" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Rule 4 (Cumulative Allotment = 2 quanta at Q2)
      </text>
      <rect x="456" y="136" width="62" height="26" rx="3" fill="var(--accent)" />
      <text x="487" y="153" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">Q2: 0.99</text>
      <rect x="519" y="136" width="10" height="26" rx="2" fill="var(--warn)" />

      <rect x="532" y="136" width="62" height="26" rx="3" fill="var(--accent)" />
      <text x="563" y="153" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fff">Q2: 1.98</text>
      <rect x="595" y="136" width="10" height="26" rx="2" fill="var(--warn)" />

      <rect x="608" y="136" width="70" height="26" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="643" y="153" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">→ Q1!</text>

      <rect x="682" y="136" width="76" height="26" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="720" y="153" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">→ Q0!</text>

      <text x="608" y="180" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--ok)">
        Allotment summed across yields → demoted to Q1/Q0!
      </text>
      <text x="608" y="196" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        True interactive tasks burn tiny CPU &amp; stay safely in Q2.
      </text>
    </svg>
  );
}

export const classicalSchedulingTopic: Topic = {
  id: 'classical-scheduling',
  number: '3.1',
  title: 'Scheduling Principles & Classical Policies',
  summary:
    'Formal scheduling metrics, the FCFS convoy effect, exchange-argument optimality proofs for SJF/SRTF, Round-Robin quantum trade-offs, and anti-gaming MLFQ design.',
  status: 'ready',
  sections: [
    {
      id: 'scheduling-metrics-and-convoy',
      number: '3.1.1',
      title: 'Scheduling Objectives, Core Metrics & The Convoy Effect',
      depth: 'concept',
      summary:
        'Define the exact metrics every CPU scheduler optimizes — and why naive First-Come, First-Served (FCFS) scheduling collapses interactive latency via the convoy effect.',
      prerequisites: [
        'Chapter 1 (OS Foundations: Virtual CPU & Timer Interrupts)',
        'Chapter 2 (Processes, Ready Queue & Context Switching)',
      ],
      terms: [
        'preemptive scheduling',
        'non-preemptive scheduling',
        'ready queue',
        'dispatcher',
        'response time',
        'turnaround time',
        'throughput',
        'fairness',
        'tail latency',
        'work conservation',
        'FCFS',
        'convoy effect',
        'Little’s Law',
      ],
      slides: [
        {
          id: 'what-does-cpu-scheduler-do',
          title: 'What Does a CPU Scheduler Actually Do?',
          subtitle: 'Every time a core becomes free or a timer fires, the scheduler picks the next runnable thread from the ready queue and hands it to the dispatcher.',
          tag: 'Foundational Model',
          fragments: 1,
          takeaway: 'A scheduler maps runnable threads onto physical cores across four state transitions; preemption via hardware timer interrupts is what separates modern interactive OSes from cooperative runtimes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.5rem 0.75rem',
                  background: 'var(--accent-soft)',
                  fontSize: '0.8rem',
                  color: 'var(--text)',
                }}
              >
                <strong>1 CPU Core, 3 Ready Programs:</strong> Imagine one CPU core with three programs ready at the
                exact same millisecond — a video call decoding audio, an editor handling your keystroke, and a background
                compiler. Because one core runs only <strong>one</strong> instruction stream at a time, the OS scheduler
                picks <em>who runs next</em> and <em>when to switch</em>.
              </div>
              <SchedulerLifecycleSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Non-Preemptive (Cooperative) Scheduling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A running thread keeps the CPU until it <strong>voluntarily yields</strong>,{' '}
                      <strong>blocks</strong> on I/O or a lock, or <strong>terminates</strong>. Simple and
                      low-overhead (used inside user-space async executors like Tokio/Go coroutines), but a single
                      infinite loop freezes the entire core.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Preemptive Scheduling (Modern OS Standard)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A periodic <strong>hardware timer interrupt</strong> (or a higher-priority wakeup) forcibly
                      traps into the kernel and can evict the running thread back to the ready queue mid-burst.
                      Guarantees isolation and responsiveness, requiring kernel synchronization and context switches.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.75rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong>Wait-Queue Hardware &amp; Lock Terms:</strong> <strong>NVMe</strong> (Non-Volatile Memory Express
                — high-speed solid-state drive storage), <strong>NIC</strong> (Network Interface Card — Ethernet/Wi-Fi
                network adapter), and <strong>Futex</strong> (Fast Userspace Mutex — Linux’s sleep-and-wake thread lock).
              </div>
            </div>
          ),
          terms: ['ready queue', 'dispatcher', 'preemptive scheduling', 'non-preemptive scheduling', 'timer interrupt', 'NVMe', 'NIC', 'Futex'],
          notes: (
            <>
              <p>
                Think of the <strong>1 CPU core, 3 ready programs</strong> scenario in the lifecycle diagram above:
                <code>P1</code> is currently executing on the core while <code>P2</code>, <code>P3</code>, and{' '}
                <code>P4</code> sit waiting in the <strong>Ready Queue (Runqueue)</strong>. Notice the clean separation
                between <strong>scheduling policy</strong> (<code>pick_next_task()</code> — <em>which</em> runnable
                thread runs next) and the <strong>dispatcher mechanism</strong> (saving old registers, switching page
                tables if crossing processes, and restoring the new thread’s registers — the{' '}
                <code>context_switch()</code> built in Chapter 2).
              </p>
              <p>
                A CPU scheduler can be invoked at exactly <strong>four state transitions</strong>:
              </p>
              <ol>
                <li><strong>Running → Blocked</strong> (thread waits for disk, socket, mutex, or sleep timer).</li>
                <li><strong>Running → Terminated</strong> (thread exits).</li>
                <li><strong>Running → Ready</strong> (timer interrupt expires slice, or thread yields).</li>
                <li><strong>Blocked → Ready</strong> (I/O completes or lock releases, waking a higher-priority task).</li>
              </ol>
              <p>
                A <strong>non-preemptive</strong> scheduler only switches threads at transitions <strong>1 and 2</strong>{' '}
                (when the running thread voluntarily gives up the core). A <strong>preemptive</strong> scheduler can
                also switch at transitions <strong>3 and 4</strong> — enabling strict latency guarantees and
                preventing runaway compute threads from monopolizing the machine.
              </p>
            </>
          ),
        },
        {
          id: 'workload-cpu-vs-io-bursts',
          title: 'Workload Anatomy: CPU Bursts vs. I/O Bursts & Makespan',
          subtitle: 'Before comparing scheduling policies, understand what real threads actually look like on the wire: an alternating cycle of CPU bursts and I/O waits.',
          tag: 'Workload Model',
          takeaway: 'Most real CPU bursts are tiny (<2 ms) with a heavy tail of long compute hogs — so policies that quickly dispatch short bursts keep both users responsive and I/O devices saturated.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CpuIoBurstAnatomySvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>CPU Burst vs. I/O Burst</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Every thread alternates between a <strong>CPU burst</strong> (active instructions on a core) and an{' '}
                    <strong>I/O burst</strong> (blocked waiting for a socket, <strong>RPC</strong> [Remote Procedure
                    Call — network request/response], NVMe disk read, or timer).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Heavy-Tailed Distribution</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Interactive &amp; I/O-bound threads execute <em>many tiny</em> CPU bursts (&lt;2 ms); rare batch
                    threads execute <em>huge</em> bursts (50–500+ ms) that dominate total CPU cycles.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Makespan (Schedule Length)</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Makespan</strong> is the total wall time from the first job’s arrival until the very last
                    job completes. On one core without idle gaps, makespan equals{' '}
                    <MathFormula tex="\sum \text{burst}_i" /> regardless of ordering!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['CPU burst', 'I/O burst', 'I/O-bound', 'CPU-bound', 'makespan'],
          notes: (
            <>
              <p>
                Why do schedulers obsess over dispatching short bursts quickly? Consider an I/O-bound database or web
                thread that needs just <strong>0.5 ms</strong> of CPU to parse a packet and issue the next NVMe read.
                If it gets the core immediately, the disk starts working in parallel while a CPU-bound batch job runs.
                If it sits queued behind a 200 ms compute job, the NVMe drive sits completely idle for 200 ms!
              </p>
              <p>
                Keep <strong>makespan</strong> distinct from <strong>turnaround time</strong>: on a single work-conserving
                core, reordering jobs cannot shrink the makespan (all work still takes <MathFormula tex="\sum p_i" />),
                yet reordering can slash <em>average turnaround time</em> and <em>response time</em> dramatically.
              </p>
            </>
          ),
        },
        {
          id: 'worked-gantt-turnaround-vs-response',
          title: 'Worked Gantt Example: Turnaround Time vs. Response Time',
          subtitle: 'Compute exact turnaround and response times on the same 3-job workload to see why throughput-optimal policies deliver poor interactive responsiveness.',
          tag: 'Worked Example',
          takeaway: 'Running jobs to completion minimizes average turnaround time (11.0 ms) and context switches, yet leaves interactive jobs waiting 5× longer for first response than preemptive time-slicing (1.0 ms).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TurnaroundVsResponseSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Turnaround Formula (Batch Completion)
                  </div>
                  <div style={{ margin: '0.15rem 0 0.35rem' }}>
                    <MathFormula tex="T_{\text{turnaround}} = T_{\text{completion}} - T_{\text{arrival}}" />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                    Run-to-Completion finishes <code>J1</code> at <code>6 ms</code> and <code>J2</code> at{' '}
                    <code>12 ms</code> (avg <strong>11.0 ms</strong>). Preemptive time-slicing (2 ms slices, formalized
                    as Round-Robin in §3.1.2) stretches every job until the end (<code>14, 15, 16 ms</code> → avg{' '}
                    <strong>15.0 ms</strong>).
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Response Formula (Interactive First-Run)
                  </div>
                  <div style={{ margin: '0.15rem 0 0.35rem' }}>
                    <MathFormula tex="T_{\text{response}} = T_{\text{first run}} - T_{\text{arrival}}" />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                    Under Run-to-Completion, <code>J3</code> arrives at <code>t=2</code> and sits untouched until{' '}
                    <code>t=12</code> (<strong>10 ms</strong> stall!). Preemptive time-slicing dispatches{' '}
                    <code>J3</code> at <code>t=4</code> (<strong>2 ms</strong> wait; avg <strong>1.0 ms</strong>).
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['turnaround time', 'response time', 'Gantt chart', 'makespan', 'time-slicing'],
          notes: (
            <>
              <p>
                This concrete 3-job trace exposes the <strong>fundamental tension of CPU scheduling</strong>:
                optimizing for <strong>turnaround time / throughput</strong> directly conflicts with optimizing for{' '}
                <strong>response time</strong>!
              </p>
              <p>
                Notice why Policy 1 is provably turnaround-optimal on this workload: at <MathFormula tex="t=1" />,{' '}
                <code>J1</code> has 5 ms remaining versus <code>J2</code>’s 6 ms; at <MathFormula tex="t=2" />,{' '}
                <code>J1</code> has 4 ms remaining versus 6 ms each for <code>J2</code> and <code>J3</code>. Because the
                running job always has the shortest remaining work (a property we formalize as Shortest Remaining Time
                First in §3.1.2), Policy 1 achieves the theoretical minimum mean turnaround time (<strong>11.0 ms</strong>)
                and minimal context switches (only 2 switches total).
              </p>
              <p>
                Yet for an interactive user typing into <code>J3</code>, waiting <strong>10 ms</strong> before{' '}
                <code>J3</code> executes its very first instruction feels sluggish — and scales linearly with queue
                depth. Preemptive time-slicing (Policy 2, giving each runnable job a 2 ms slice in turn — formalized as
                Round-Robin in §3.1.2 — where newly arrived jobs enqueue ahead of an expiring slice) slashes average
                response time from <strong>5.0 ms</strong> down to <strong>1.0 ms</strong>, at the price of pushing mean
                turnaround time up by 36% (from <strong>11.0 ms</strong> to <strong>15.0 ms</strong>) — even before
                counting real context-switch and cache-miss costs.
              </p>
            </>
          ),
        },
        {
          id: 'scheduling-metrics-tradeoffs',
          title: 'What Is a CPU Scheduler Actually Optimizing?',
          subtitle: 'When N runnable threads compete for M CPU cores, every scheduling policy encodes a trade-off among six formal metrics.',
          tag: 'Core Metrics',
          fragments: 2,
          takeaway: 'Responsiveness favors frequent preemption of long jobs; throughput favors letting jobs run uninterrupted to preserve cache state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>1. Response Time</div>
                    <div style={{ marginBottom: '0.35rem' }}>
                      <MathFormula tex="T_{\text{resp}} = T_{\text{first run}} - T_{\text{arrival}}" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Time from becoming runnable until first CPU execution. Governs UI, audio, and RPC wakeup latency.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>2. Turnaround Time</div>
                    <div style={{ marginBottom: '0.35rem' }}>
                      <MathFormula tex="T_{\text{turn}} = T_{\text{complete}} - T_{\text{arrival}}" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Total wall-clock time spent waiting plus executing. Primary metric for batch builds and analytics queries.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>3. Throughput &amp; Utilization</div>
                    <div style={{ marginBottom: '0.35rem' }}>
                      <MathFormula tex="X = \frac{\text{jobs completed}}{\Delta t}" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Useful work completed per second. Penalized by context switches, <strong>TLB</strong>{' '}
                      (Translation Lookaside Buffer — virtual-to-physical address cache) and CPU cache misses, and lock
                      contention.
                    </p>
                  </div>
                </Fragment>
              </div>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>4. Fairness &amp; Starvation Freedom</div>
                    <div style={{ marginBottom: '0.35rem', fontSize: '0.8rem' }}>
                      <MathFormula tex="s_i(\Delta t) \propto \frac{w_i}{\sum_j w_j}" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Every runnable thread receives its proportional share of CPU time; no thread waits indefinitely.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>5. Tail Latency (p99 / p99.9)</div>
                    <div style={{ marginBottom: '0.35rem', fontSize: '0.8rem' }}>
                      <MathFormula tex="P(\text{user slow}) = 1 - (1 - p_{\text{tail}})^k" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      In fan-out microservices (<MathFormula tex="k=100" /> RPCs), a 1% tail stall hits 63% of user requests!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>6. Work Conservation</div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text)' }}>
                      Never idle a core while a task is runnable.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Deliberately relaxed only for hard container CPU caps or real-time bandwidth reservations (Topics 3.2–3.3).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['response time', 'turnaround time', 'throughput', 'fairness', 'tail latency', 'work conservation'],
          notes: (
            <>
              <p>
                In Chapter 2, we built the <em>mechanism</em> of CPU virtualization: the ready queue, timer
                interrupts, and <code>context_switch()</code>. Chapter 3 studies the <em>policy</em>: given a set of
                runnable threads in the ready queue, <strong>which thread runs next, on which core, and for how
                long?</strong>
              </p>
              <p>
                Under steady-state arrival rate <MathFormula tex="\lambda" /> and service rate{' '}
                <MathFormula tex="\mu" />, define CPU utilization as{' '}
                <MathFormula tex="\rho = \lambda / \mu \in [0, 1)" />. Queueing theory links average queue depth{' '}
                <MathFormula tex="L" /> and average waiting/turnaround time <MathFormula tex="W" /> via{' '}
                <strong>Little’s Law</strong> (<MathFormula tex="L = \lambda W" />). In the baseline single-server
                queueing model — Kendall notation <strong>M/M/1</strong> (Markovian/Poisson arrivals, exponentially
                distributed service times, 1 server) — queueing delay explodes hyperbolically as{' '}
                <MathFormula tex="\rho \to 1" /> (<MathFormula tex="W_q \propto \frac{\rho}{1 - \rho}" />), which is why
                production latency-sensitive clusters run far below 100% CPU unless backed by strict preemption or
                microsecond reallocation.
              </p>
              <Callout kind="production" title="Why Averages Lie at Scale">
                In a distributed fan-out request touching 100 backend shards in parallel, the end-to-end latency is
                the <em>maximum</em> across all 100 shards. Even if each server has a 99th-percentile scheduler
                stall of 1%, the probability that a user hits at least one slow shard is{' '}
                <MathFormula tex="1 - 0.99^{100} \approx 63.4\%" />. Modern datacenter schedulers therefore optimize
                for bounded <strong>tail latency</strong> (p99/p99.9), not just mean turnaround time.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'Jeffrey Dean & Luiz André Barroso',
              venue: 'Communications of the ACM',
              year: 2013,
              note: 'Explains why rare scheduling and queueing stalls dominate user-visible latency in large fan-out services.',
            },
            {
              label: 'Operating Systems: Three Easy Pieces (Ch. 7–9)',
              authors: 'Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau',
              note: 'Canonical formulation of turnaround vs. response time and MLFQ rules.',
            },
          ],
        },
        {
          id: 'fcfs-convoy-effect',
          title: 'First-Come, First-Served (FCFS) & The Convoy Effect',
          subtitle: 'The simplest work-conserving policy — a single FIFO queue — fails dramatically whenever CPU-bound and short interactive tasks coexist.',
          tag: 'Failure Mode',
          takeaway: 'Under non-preemptive FCFS, one long CPU burst traps every short I/O-bound and interactive thread behind it, inflating response time by orders of magnitude.',
          visual: <FcfsConvoySvg />,
          terms: ['FCFS', 'FIFO', 'convoy effect', 'CPU burst', 'I/O burst'],
          notes: (
            <>
              <p>
                <strong>First-Come, First-Served (FCFS / FIFO)</strong> runs threads strictly in arrival order until
                they block or terminate. It is trivial to implement, starvation-free, and incurs minimal context
                switches — yet it exhibits a catastrophic failure mode known as the <strong>Convoy Effect</strong>.
              </p>
              <p>
                In the timeline above, batch job <code>P1</code> (100 ms burst) arrives a hair before two short
                interactive tasks <code>P2</code> and <code>P3</code> (5 ms each):
              </p>
              <ul>
                <li>
                  <strong>FCFS:</strong> Turnaround times are <code>100, 105, 110 ms</code> (mean{' '}
                  <strong>105.0 ms</strong>); response times are <code>0, 100, 105 ms</code> (mean{' '}
                  <strong>68.3 ms</strong>). Worse, if <code>P2</code> and <code>P3</code> were driving an NVMe SSD
                  or NIC, those I/O devices sit completely idle for 100 ms waiting for <code>P1</code> to finish!
                </li>
                <li>
                  <strong>Short-First:</strong> Turnaround times drop to <code>5, 10, 110 ms</code> (mean{' '}
                  <strong>41.7 ms</strong>); response times plummet to <code>0, 5, 10 ms</code> (mean{' '}
                  <strong>5.0 ms</strong>) — while total makespan stays <strong>110 ms</strong>.
                </li>
              </ul>
              <Callout kind="pitfall" title="Lock Convoys Too">
                The convoy phenomenon generalizes beyond raw CPU queues: in 1979, Blasgen et al. documented{' '}
                <em>lock convoys</em> in System R where a thread preempted while holding a hot mutex forced every
                other thread in the system to pile up behind the lock, serializing an entire multiprocessor even
                after the lock holder resumed.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Convoy Phenomenon',
              authors: 'Mike Blasgen, Jim Gray, Mike Mitoma & Tom Price',
              venue: 'ACM SIGOPS Operating Systems Review',
              year: 1979,
            },
          ],
        },
      ],
    },
    {
      id: 'sjf-rr-mlfq-mechanisms',
      number: '3.1.2',
      title: 'SJF/SRTF Optimality Proof, Round-Robin Sizing & MLFQ',
      depth: 'mechanism',
      summary:
        'Prove why SJF/SRTF minimizes average turnaround time via an exchange argument, size Round-Robin quanta quantitatively, and see how MLFQ approximates SJF without knowing future bursts.',
      prerequisites: ['Section 3.1.1 (Scheduling Metrics & Convoy Effect)'],
      terms: [
        'SJF',
        'SRTF',
        'SRPT',
        'exchange argument',
        'Round-Robin',
        'time quantum',
        'context-switch overhead',
        'MLFQ',
        'allotment',
        'priority boost',
      ],
      slides: [
        {
          id: 'sjf-vs-srtf-staggered-gantt',
          title: 'Worked Gantt: Non-Preemptive SJF vs. Preemptive SRTF',
          subtitle: 'Shortest Job First beats FCFS when jobs arrive together — but staggered arrivals still stall short jobs unless the scheduler preempts mid-burst (SRTF).',
          tag: 'Worked Example',
          takeaway: 'Non-preemptive SJF still suffers mini-convoys when short jobs arrive mid-burst; preemptive SRTF immediately preempts whenever a newcomer has strictly smaller remaining time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SjfVsSrtfGanttSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Shortest Job First (SJF · Non-Preemptive)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Picks the runnable job with the smallest total burst — but only when the core becomes free. Because{' '}
                    <code>J1</code> started at <code>t=0</code>, newly arrived <code>J2</code> and <code>J3</code> (2 ms
                    each) sit trapped until <code>t=10</code>!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Shortest Remaining Time First (SRTF · Preemptive)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Re-evaluates on every arrival: at <code>t=1</code>, <code>J2</code> needs <code>2 ms</code> vs.{' '}
                    <code>J1</code>’s remaining <code>9 ms</code> (<MathFormula tex="2 < 9" />), so <code>J2</code>{' '}
                    preempts immediately — slashing mean turnaround by <strong>42%</strong>!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['SJF', 'SRTF', 'SRPT', 'staggered arrivals', 'preemption'],
          notes: (
            <>
              <p>
                Always test scheduling algorithms with <strong>staggered arrivals</strong>, not just simultaneous{' '}
                <MathFormula tex="t=0" /> arrivals! When all jobs arrive at <MathFormula tex="t=0" />, non-preemptive
                SJF and preemptive SRTF produce the exact same schedule. Once jobs arrive dynamically over time,
                non-preemptive SJF inherits FCFS’s convoy vulnerability whenever a long burst starts just before short
                requests arrive.
              </p>
              <p>
                Walk the exact completion, turnaround, and response numbers in the Gantt chart above (<code>J1: arr=0,
                burst=10</code>; <code>J2: arr=1, burst=2</code>; <code>J3: arr=2, burst=2</code>):
              </p>
              <ul>
                <li>
                  <strong>Non-Preemptive SJF:</strong> <code>J1</code> starts at <code>t=0</code> and runs{' '}
                  <code>0 → 10</code> (Response = <code>0</code>, Turnaround = <code>10 − 0 = 10 ms</code>).{' '}
                  <code>J2</code> arrives at <code>t=1</code> but stalls <code>9 ms</code> until <code>t=10</code>,
                  finishing <code>10 → 12</code> (Response = <code>10 − 1 = 9 ms</code>, Turnaround ={' '}
                  <code>12 − 1 = 11 ms</code>). <code>J3</code> arrives at <code>t=2</code> and runs{' '}
                  <code>12 → 14</code> (Response = <code>12 − 2 = 10 ms</code>, Turnaround ={' '}
                  <code>14 − 2 = 12 ms</code>). Mean turnaround = <code>(10 + 11 + 12)/3 = 11.0 ms</code>; mean
                  response = <code>(0 + 9 + 10)/3 = 19/3 = 6.33 ms</code>.
                </li>
                <li>
                  <strong>Preemptive SRTF (SRPT — Shortest Remaining Processing Time):</strong> <code>J1</code> runs{' '}
                  <code>0 → 1</code> (leaving <code>9 ms</code>). At <code>t=1</code>, <code>J2</code> arrives with{' '}
                  <MathFormula tex="2 < 9" />, preempts <code>J1</code>, and finishes <code>1 → 3</code> (Response ={' '}
                  <code>0 ms</code>, Turnaround = <code>3 − 1 = 2 ms</code>). When <code>J3</code> arrives at{' '}
                  <code>t=2</code>, <code>J2</code> has only <code>1 ms &lt; 2 ms</code> left, so <code>J2</code>{' '}
                  completes first; at <code>t=3</code>, <code>J3</code> (<MathFormula tex="2 < 9" />) runs{' '}
                  <code>3 → 5</code> (Response = <code>3 − 2 = 1 ms</code>, Turnaround = <code>5 − 2 = 3 ms</code>).
                  Finally <code>J1</code> resumes its remaining <code>9 ms</code> over <code>5 → 14</code> (Response ={' '}
                  <code>0 ms</code>, Turnaround = <code>14 ms</code>). Mean turnaround plunges to{' '}
                  <code>(2 + 3 + 14)/3 = 6.33 ms</code> (<strong>−42%</strong>) and mean response drops to{' '}
                  <code>(0 + 0 + 1)/3 = 0.33 ms</code> (<strong>−95%</strong>)!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'sjf-srtf-exchange-derivation',
          title: 'Proof: SJF & SRTF Minimize Mean Turnaround Time',
          subtitle: 'Step through the classical adjacent-pair exchange argument proving no schedule can beat Shortest Job First.',
          tag: 'Formal Proof',
          takeaway: 'Swapping any adjacent pair where p_i > p_j strictly lowers total completion time by (p_i − p_j); preemptive SRTF extends this optimality to arbitrary arrivals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.5rem 0.75rem',
                  background: 'var(--ok-soft)',
                  fontSize: '0.8rem',
                  color: 'var(--text)',
                }}
              >
                <strong>Numeric Intuition Before the Algebra:</strong> Swapping <code>P1 (100 ms)</code> ahead of{' '}
                <code>P2 (5 ms)</code> changes total completion time from <code>100 + 105 = 205 ms</code> to{' '}
                <code>5 + 105 = 110 ms</code> — saving <strong>100 − 5 = 95 ms</strong> immediately!
              </div>
              <Derivation
                title="Exchange-Argument Optimality Proof for SJF (and Preemptive SRTF)"
                steps={[
                  {
                    label: 'Write total completion time for any permutation π = (J₁, …, Jₙ) arriving at t = 0',
                    tex: '\\sum_{k=1}^{n} C_{\\pi(k)} = \\sum_{k=1}^{n} (n - k + 1)\\, p_{\\pi(k)}',
                    note: 'Job π(1) delays all n jobs (including itself); job π(2) delays the remaining n−1 jobs; and so on. Minimizing mean turnaround is equivalent to minimizing total completion time.',
                  },
                  {
                    label: 'Assume an arbitrary schedule π is NOT sorted by processing time p',
                    tex: '\\exists\\, k : \\quad p_i > p_j \\quad \\text{where } J_i = \\pi(k) \\text{ runs immediately before } J_j = \\pi(k+1)',
                    note: 'Any non-SJF ordering must contain at least one adjacent inverted pair (J_i, J_j) where the longer job precedes the shorter job.',
                  },
                  {
                    label: 'Swap J_i and J_j to produce schedule π′ and measure Δ in total completion time',
                    tex: '\\Delta = (C′_j + C′_i) - (C_i + C_j) = \\big((S + p_j) + (S + p_j + p_i)\\big) - \\big((S + p_i) + (S + p_i + p_j)\\big) = p_j - p_i < 0',
                    note: 'Here S is the start time of the pair. Every job before k and every job after k+1 finishes at the exact same timestamp, yet total completion time strictly decreases by p_i − p_j > 0!',
                  },
                  {
                    label: 'Conclude SJF optimality and extend to arbitrary arrivals (SRTF / SRPT)',
                    tex: '\\text{Zero inversions} \\iff p_{\\pi(1)} \\le p_{\\pi(2)} \\le \\dots \\le p_{\\pi(n)} \\quad\\text{(SJF)}',
                    note: 'Repeating adjacent swaps eliminates every inversion. With dynamic arrivals (a_i ≥ 0), preempting the current job whenever a newly arrived job has strictly smaller remaining time r_new < r_curr yields SRTF (SRPT), proved optimal by Schrage (1968).',
                  },
                ]}
              />
            </div>
          ),
          terms: ['SJF', 'SRTF', 'SRPT', 'exchange argument', 'starvation'],
          notes: (
            <>
              <p>
                This exchange argument is one of the cleanest optimality proofs in computer science, and it reveals
                exactly <em>why</em> short-first policies slash turnaround time: the processing time of the first
                job is counted <MathFormula tex="n" /> times in the sum of turnaround times, while the last job is
                counted only once.
              </p>
              <p>
                Why can’t a general-purpose OS simply deploy pure SRTF? Two fundamental barriers:
              </p>
              <ol>
                <li>
                  <strong>No oracle for future CPU bursts:</strong> An OS cannot know in advance whether a waking
                  thread will run for 40 µs and issue a socket read, or spin for 10 seconds in a matrix multiply
                  (classical predictors use an exponential moving average{' '}
                  <MathFormula tex="\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n" />, which fails on phase changes).
                </li>
                <li>
                  <strong>Starvation of long jobs:</strong> A steady stream of short arrivals can delay a long batch
                  job forever — violating fairness and tail-latency bounds for large requests.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'A Proof of the Optimality of the Shortest Remaining Processing Time Discipline',
              authors: 'Linus E. Schrage',
              venue: 'Operations Research',
              year: 1968,
            },
          ],
        },
        {
          id: 'round-robin-quantum-sizing',
          title: 'Round-Robin (RR) & The Quantum Sizing Trade-Off',
          subtitle: 'Time-slicing bounds worst-case response time without knowing burst lengths — but shrinking the quantum amplifies switch and cache-refill overhead.',
          tag: 'Cost Model',
          takeaway: 'Choosing quantum q balances linear response latency (n−1)q against hyperbolic context-switch + cache-refill overhead s / (q + s).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Worst-Case Response Bound</div>
                  <div style={{ margin: '0.25rem 0 0.4rem' }}>
                    <MathFormula tex="T_{\text{resp}}^{\max} = (n - 1)(q + s) \approx (n - 1)q" display />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    With <MathFormula tex="n" /> runnable threads, a newly arrived thread waits at most{' '}
                    <MathFormula tex="n - 1" /> quanta. Smaller <MathFormula tex="q" /> makes interactive feel crisp —
                    but worsens average turnaround time on equal-length jobs!
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Effective Switch Overhead Fraction</div>
                  <div style={{ margin: '0.25rem 0 0.4rem' }}>
                    <MathFormula tex="\text{Overhead}(q) = \frac{s_{\text{eff}}}{q + s_{\text{eff}}}, \quad s_{\text{eff}} = s_{\text{direct}} + s_{\text{cache}}" display />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Direct switch (<MathFormula tex="s_{\text{direct}} \approx 1\text{–}3\;\mu\text{s}" />) is tiny;
                    the hidden killer is cold L1/L2/TLB &amp; branch-predictor refill (<MathFormula tex="s_{\text{cache}} \approx 20\text{–}100+\;\mu\text{s}" />).
                  </p>
                </div>
              </div>

              <MetricChart
                title="CPU Time Lost to Context Switch + Cache Refill Overhead (s_eff = 50 µs)"
                defaultScale="linear"
                items={[
                  { label: 'q = 100 µs (ultra-fine)', sublabel: '10,000 switches/s', value: 33.3, displayValue: '33.3% lost', tone: 'danger' },
                  { label: 'q = 500 µs', sublabel: '2,000 switches/s', value: 9.1, displayValue: '9.1% lost', tone: 'warn' },
                  { label: 'q = 1 ms (1,000 µs)', sublabel: '1,000 switches/s', value: 4.8, displayValue: '4.8% lost', tone: 'accent' },
                  { label: 'q = 3 ms (modern Linux base slice)', sublabel: '333 switches/s', value: 1.6, displayValue: '1.6% lost', tone: 'ok' },
                  { label: 'q = 10 ms (coarse batch)', sublabel: '100 switches/s', value: 0.5, displayValue: '0.5% lost', tone: 'teal' },
                ]}
                footnote="Effective switch cost s_eff = 50 µs models ~2 µs direct register/stack switch plus ~48 µs indirect L1/L2/dTLB working-set refill (Li et al., ExpCS 2007)."
              />
            </div>
          ),
          terms: ['Round-Robin', 'time quantum', 'context-switch overhead', 'cache pollution'],
          notes: (
            <>
              <p>
                Notice a surprising consequence of Round-Robin on <strong>turnaround time</strong>: suppose three
                10 ms jobs arrive at <MathFormula tex="t = 0" />. Under FCFS, they finish at{' '}
                <code>10, 20, 30 ms</code> (mean turnaround <strong>20.0 ms</strong>). Under Round-Robin with{' '}
                <MathFormula tex="q = 1\text{ ms}" />, all three interleave and finish at{' '}
                <code>28, 29, 30 ms</code> (mean turnaround <strong>29.0 ms</strong> — nearly 50% worse!), even
                though average response time improved from <code>10 ms</code> to <code>1 ms</code>!
              </p>
              <Callout kind="invariant" title="Direct vs. Indirect Context-Switch Cost">
                Engineers routinely underestimate context-switch cost by measuring only the kernel{' '}
                <code>__switch_to()</code> microbenchmark (~1–3 µs). In reality, Li et al. (2007) demonstrated that
                indirect costs — evicting the outgoing thread’s L1/L2 cache lines, L1 TLB entries, and branch target
                buffers — dominate by <strong>10× to 50×</strong>, easily costing 30–200 µs per switch on
                memory-intensive workloads. That is why Linux’s default base slice sits around <strong>3–4 ms</strong>,
                not 50 µs.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Quantifying the Cost of Context Switch',
              authors: 'Chuanpeng Li, Chen Ding & Kai Shen',
              venue: 'ACM ExpCS Workshop',
              year: 2007,
            },
          ],
        },
        {
          id: 'mlfq-rules-and-gaming',
          title: 'Multi-Level Feedback Queue (MLFQ): Approximating SJF Without an Oracle',
          subtitle: 'Observe past behavior to separate short interactive jobs from long CPU-bound jobs — while defending against gaming and starvation.',
          tag: 'Classical Synthesis',
          fragments: 2,
          takeaway: 'MLFQ uses cumulative per-level CPU allotment (not per-yield resets) to defeat scheduler gaming, plus periodic priority boosts to prevent starvation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MlfqDiagramSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Rules 1, 2 &amp; 3: Priority &amp; Entry</div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Rule 1:</strong> If <MathFormula tex="P(A) > P(B)" />, <code>A</code> runs.</li>
                      <li><strong>Rule 2:</strong> If <MathFormula tex="P(A) = P(B)" />, run Round-Robin.</li>
                      <li><strong>Rule 3:</strong> New jobs enter the <strong>top queue</strong> (assumed short until proven otherwise).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Rule 4: Cumulative Allotment</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Track <strong>total CPU time used at level k</strong> across yields. Demote once allotment is
                      exhausted — defeating the 99%-yield attack (right timeline above)!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Rule 5: Priority Boost (S)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Every boost interval <MathFormula tex="S" />, promote all jobs back to top queue: guarantees{' '}
                      <strong>zero starvation</strong> and lets CPU-bound jobs that turn interactive recover fast.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['MLFQ', 'CTSS', 'allotment', 'scheduler gaming', 'priority boost'],
          notes: (
            <>
              <p>
                Pioneered by Fernando Corbató in MIT’s Compatible Time-Sharing System (CTSS, 1962) and later refined
                in BSD, Solaris, and Windows NT thread schedulers, the <strong>Multi-Level Feedback Queue
                (MLFQ)</strong> solves SJF’s oracle problem by learning from history. Walk both panels of the diagram
                above:
              </p>
              <ul>
                <li>
                  <strong>Left — 3 Priority Tiers (<code>Q2 → Q1 → Q0</code>):</strong> New and waking I/O tasks enter{' '}
                  <code>Q2 High (q = 2 ms)</code> (Rule 3) and share it Round-Robin (Rule 2). <code>Q1 Med (q = 8 ms)</code>{' '}
                  only runs when <code>Q2</code> is empty (Rule 1), and <code>Q0 Low (q = 32 ms)</code> lets batch jobs
                  run longer quanta with better cache locality and fewer switches. Rule 4 demotes CPU-heavy jobs down{' '}
                  <code>Q2 → Q1 → Q0</code>, while Rule 5 boosts all jobs back to <code>Q2</code> every{' '}
                  <MathFormula tex="S" /> ms so batch jobs never starve.
                </li>
                <li>
                  <strong>Right — Defeating the 99%-Yield Exploit (<code>0.99 → 1.98 → Q1 → Q0</code>):</strong> Under
                  naive MLFQ, a malicious job burns <code>99%</code> of its <code>Q2</code> slice, issues a dummy I/O
                  yield (yellow sliver) to reset its slice timer, and hogs <code>Q2</code> forever. Under{' '}
                  <strong>Rule 4 (cumulative allotment = 2 quanta at Q2)</strong>, the first yield leaves{' '}
                  <code>0.99</code> charged on the ledger; the second run reaches <code>1.98</code>, and the very next
                  tick crosses the <code>2.0</code> allotment — forcing immediate demotion <code>→ Q1!</code> and
                  eventually <code>→ Q0!</code>, while genuine interactive tasks burn tiny total CPU and stay in{' '}
                  <code>Q2</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="Voodoo Constants Still Motivate Fair Virtual-Time Schedulers">
                Even with Rule 4 and Rule 5, MLFQ depends on hand-tuned <em>voodoo constants</em> (how many queues?
                exact quantum and allotment per level? exact boost period <MathFormula tex="S" />?). That fragility is
                precisely what motivated the proportional-share and virtual-time schedulers in Topic 3.3.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'An Experimental Time-Sharing System (CTSS)',
              authors: 'Fernando J. Corbató, Marjorie Merwin-Daggett & Robert C. Daley',
              venue: 'AFIPS Spring Joint Computer Conference',
              year: 1962,
            },
          ],
        },
        {
          id: 'classical-scheduling-check',
          title: 'Retrieval Check: Defeating MLFQ Scheduler Gaming',
          subtitle: 'Diagnose why naive voluntary-yield accounting fails and how modern MLFQ fixes it.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A naive MLFQ scheduler keeps any thread at the highest priority queue Q2 (quantum q = 10 ms) if it voluntarily yields for I/O before its 10 ms quantum expires. A CPU-heavy process inserts a non-blocking dummy I/O syscall after every 9.5 ms of compute."
              prompt="What happens under the naive rule, and which MLFQ change closes the exploit without hurting legitimate interactive tasks?"
              options={[
                {
                  id: 'a',
                  label: 'The process stays pinned in Q2 indefinitely and monopolizes ~95% of CPU; fix by tracking cumulative CPU allotment at Q2 across yields and demoting once exceeded',
                  detail: 'Cumulative accounting charges total CPU consumed at level k regardless of voluntary yields',
                },
                {
                  id: 'b',
                  label: 'The process gets starved in Q0 immediately; fix by shrinking the priority boost interval S to 1 ms',
                  detail: 'Voluntary yields do not cause immediate demotion in the naive rule',
                },
                {
                  id: 'c',
                  label: 'The process cannot run because Round-Robin prevents high-priority tasks from preempting Q0; fix by switching to FCFS',
                  detail: 'Higher queues strictly preempt lower queues in MLFQ',
                },
                {
                  id: 'd',
                  label: 'The process only consumes 50% CPU; fix by doubling the Q2 quantum from 10 ms to 20 ms',
                  detail: 'Doubling the quantum makes the exploit even worse',
                },
              ]}
              correctId="a"
              explanation="Because the naive scheduler resets the job's time-slice counter on every voluntary yield, burning 9.5 ms and issuing a tiny I/O call keeps the job permanently in Q2, starving every other runnable thread. Tracking cumulative CPU allotment spent at level Q2 (Rule 4) guarantees that after total CPU usage at Q2 crosses the allotment threshold, the job is demoted to Q1 regardless of how many short yields it performed — while genuinely sparse interactive tasks consume tiny total CPU and naturally remain in Q2."
            />
          ),
          terms: ['MLFQ gaming', 'allotment', 'voluntary yield'],
          notes: (
            <>
              <p>
                Separating <strong>quantum</strong> (maximum continuous run before preemption) from{' '}
                <strong>allotment</strong> (total CPU budget allowed at a priority tier before demotion) is the key
                invariant that makes MLFQ robust against adversarial workloads (<strong>Option A</strong>).
              </p>
              <ul>
                <li>
                  <strong>Why B fails:</strong> Under the naive rule, voluntary yields <em>reset</em> the job’s slice in{' '}
                  <code>Q2</code> instead of demoting it — and shrinking boost period <MathFormula tex="S" /> to{' '}
                  <code>1 ms</code> would promote CPU hogs right back up every millisecond!
                </li>
                <li>
                  <strong>Why C fails:</strong> MLFQ Rule 1 strictly runs <code>Q2</code> ahead of <code>Q0</code>{' '}
                  (Round-Robin applies only among peers in the <em>same</em> queue, Rule 2), and switching to FCFS would
                  reintroduce the convoy effect.
                </li>
                <li>
                  <strong>Why D fails:</strong> Doubling the <code>Q2</code> quantum from <code>10 ms</code> to{' '}
                  <code>20 ms</code> merely lets the gaming process burn even more continuous CPU before yielding.
                </li>
              </ul>
              <p>
                Once Rule 4 demotes the CPU hog into <code>Q1</code> and <code>Q0</code>, Rule 5’s periodic{' '}
                <strong>priority boost</strong> (<MathFormula tex="S" />) ensures that honest batch jobs cannot starve
                forever and can still recover responsiveness if their behavior turns interactive.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
