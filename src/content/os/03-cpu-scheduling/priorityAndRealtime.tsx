import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, SequenceDiagram } from '@/primitives';

function FixedPriorityQueuesSvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Multi-level fixed-priority ready queues showing highest-priority runnable task always preempting lower tiers and starving low-priority queues without aging"
    >
      <defs>
        <marker id="fpDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="fpWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="fpPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* High Queue */}
      <text x="14" y="34" fontSize="11.5" fontWeight="700" fill="var(--danger)">Prio 99</text>
      <text x="14" y="48" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">High / RT</text>
      <rect x="86" y="14" width="368" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.75" />
      <rect x="98" y="22" width="102" height="30" rx="4" fill="var(--danger)" />
      <text x="149" y="41" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">H1 (Bus Ctrl)</text>
      <rect x="210" y="22" width="96" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="258" y="41" textAnchor="middle" fontSize="10.2" fill="var(--text)">H2 (Sensor)</text>
      <text x="380" y="41" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Always runs first!</text>

      {/* Medium Queue */}
      <text x="14" y="96" fontSize="11.5" fontWeight="700" fill="var(--warn)">Prio 50</text>
      <text x="14" y="110" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Medium</text>
      <rect x="86" y="76" width="368" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <rect x="98" y="84" width="102" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="149" y="103" textAnchor="middle" fontSize="10.2" fill="var(--text)">M1 (Comms)</text>
      <rect x="210" y="84" width="96" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="258" y="103" textAnchor="middle" fontSize="10.2" fill="var(--text)">M2 (Encode)</text>
      <text x="380" y="103" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Only if Prio 99 empty</text>

      {/* Low Queue */}
      <text x="14" y="158" fontSize="11.5" fontWeight="700" fill="var(--purple)">Prio 10</text>
      <text x="14" y="172" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Low / Batch</text>
      <rect x="86" y="138" width="368" height="46" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="5 3" />
      <rect x="98" y="146" width="114" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="155" y="165" textAnchor="middle" fontSize="10.2" fill="var(--text)">L1 (Telemetry)</text>
      <text x="336" y="165" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Starves while H or M stay ready!
      </text>

      {/* Arrows into CPU */}
      <path d="M 454 37 L 484 37 L 484 68 L 510 68" fill="none" stroke="var(--danger)" strokeWidth="2.5" markerEnd="url(#fpDanger)" />
      <path d="M 454 99 L 484 99 L 484 82 L 510 82" fill="none" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#fpWarn)" />
      <path d="M 454 161 L 484 161 L 484 96 L 510 96" fill="none" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="3 4" markerEnd="url(#fpPurple)" />

      {/* Strict Preemption CPU Box */}
      <rect x="514" y="22" width="252" height="96" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.75" />
      <text x="640" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Fixed-Priority Preemptive CPU
      </text>
      <text x="640" y="65" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        pick argmax P(t) among ready
      </text>
      <text x="640" y="85" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Higher-priority wakeup immediately
      </text>
      <text x="640" y="100" textAnchor="middle" fontSize="10" fill="var(--danger)" fontWeight="700">
        preempts lower-priority running task!
      </text>

      {/* Aging / Guardrail Box */}
      <rect x="514" y="132" width="252" height="54" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="640" y="153" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Anti-Starvation Mitigations
      </text>
      <text x="640" y="172" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Priority Aging (raise waiting P) or RT Cap
      </text>

      <text x="390" y="208" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Strict fixed-priority queues (SCHED_FIFO / SCHED_RR) guarantee zero fairness to lower tiers unless explicitly bounded.
      </text>
    </svg>
  );
}

function PriorityInversionGanttSvg() {
  return (
    <svg
      viewBox="0 0 780 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Step-by-step Gantt chart of H, M, and L tasks illustrating unbounded priority inversion when medium-priority M preempts low-priority lock holder L while high-priority H is blocked"
    >
      <defs>
        <marker id="invArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="invWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top Inversion Span Annotations */}
      <line x1="250" y1="22" x2="310" y2="22" stroke="var(--ok)" strokeWidth="2" />
      <line x1="250" y1="17" x2="250" y2="27" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="310" y1="17" x2="310" y2="27" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="280" y="14" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Bounded</text>

      <rect x="314" y="4" width="276" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="452" y="19" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        UNBOUNDED INVERSION (M delays H indefinitely!)
      </text>

      {/* Unbounded Shaded Backdrop */}
      <rect x="310" y="34" width="280" height="164" fill="var(--danger-soft)" opacity="0.32" />

      {/* Lane Labels */}
      <text x="14" y="57" fontSize="11.5" fontWeight="700" fill="var(--danger)">Task H</text>
      <text x="14" y="71" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">High (Prio 99)</text>

      <text x="14" y="117" fontSize="11.5" fontWeight="700" fill="var(--warn)">Task M</text>
      <text x="14" y="131" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Med (Unrelated)</text>

      <text x="14" y="177" fontSize="11.5" fontWeight="700" fill="var(--accent)">Task L</text>
      <text x="14" y="191" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Low (Prio 10)</text>

      {/* Lane Guide Lines */}
      <line x1="110" y1="60" x2="758" y2="60" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="110" y1="120" x2="758" y2="120" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="110" y1="180" x2="758" y2="180" stroke="var(--border)" strokeDasharray="3 3" />

      {/* L runs [110..190], acquires lock(K) at 150 */}
      <rect x="110" y="162" width="80" height="34" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="150" y="178" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">L runs</text>
      <text x="150" y="191" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">lock(K)</text>

      {/* Preempt arrow L -> H at x=190 */}
      <line x1="190" y1="162" x2="190" y2="82" stroke="var(--danger)" strokeWidth="1.75" strokeDasharray="4 2" markerEnd="url(#invArrow)" />

      {/* H runs [190..250], then calls lock(K) and blocks */}
      <rect x="190" y="43" width="60" height="34" rx="4" fill="var(--danger)" />
      <text x="220" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">H runs</text>

      {/* H blocked bar [250..650] */}
      <rect x="250" y="45" width="400" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="450" y="64" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        H BLOCKED waiting on lock(K) — owned by L!
      </text>

      {/* L resumes [250..310] holding K */}
      <rect x="250" y="162" width="60" height="34" rx="4" fill="var(--accent)" />
      <text x="280" y="183" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#fff">L (K)</text>

      {/* Preempt arrow L -> M at x=310 */}
      <line x1="310" y1="162" x2="310" y2="142" stroke="var(--warn)" strokeWidth="1.75" strokeDasharray="4 2" markerEnd="url(#invWarn)" />

      {/* M runs [310..590] arbitrarily long */}
      <rect x="310" y="103" width="280" height="34" rx="4" fill="var(--warn)" />
      <text x="450" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">
        M (and other Med tasks) run arbitrarily long!
      </text>

      {/* L preempted while holding K [310..590] */}
      <rect x="310" y="164" width="280" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 3" />
      <text x="450" y="183" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        L is runnable &amp; still holds lock(K), but P(M) &gt; P(L)
      </text>

      {/* L resumes [590..650] and unlocks K */}
      <rect x="590" y="162" width="60" height="34" rx="4" fill="var(--accent)" />
      <text x="620" y="178" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">L ends</text>
      <text x="620" y="191" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="#fff">unlock</text>

      {/* Unlock arrow L -> H at x=650 */}
      <line x1="650" y1="162" x2="650" y2="82" stroke="var(--danger)" strokeWidth="1.75" markerEnd="url(#invArrow)" />

      {/* H finally runs [650..754] */}
      <rect x="650" y="43" width="104" height="34" rx="4" fill="var(--danger)" />
      <text x="702" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">H resumes</text>
      <text x="702" y="71" textAnchor="middle" fontSize="8.8" fill="#fff">(Too late!)</text>

      {/* Bottom Time Axis */}
      <line x1="110" y1="212" x2="758" y2="212" stroke="var(--border-strong)" />
      <text x="110" y="227" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-faint)">t₀</text>
      <text x="190" y="227" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">t₁ H wakes</text>
      <text x="250" y="227" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">t₂ block(K)</text>
      <text x="315" y="227" textAnchor="start" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--warn)">t₃ M preempts L!</text>
      <text x="590" y="227" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-faint)">t₄ M done</text>
      <text x="656" y="227" textAnchor="start" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">t₅ unlock(K)</text>

      <text x="434" y="244" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
        Priority order inverted: Medium-priority M (which never touches lock K!) effectively runs at higher priority than H.
      </text>
    </svg>
  );
}

function PipVsNonOwnerSvg() {
  return (
    <svg
      viewBox="0 0 780 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of owner-tracked rt_mutex allowing priority inheritance versus non-ownership semaphore or condition variable where priority inheritance cannot identify who to boost"
    >
      <defs>
        <marker id="piArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="piArrowBad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Owner-Tracked Mutex */}
      <rect x="14" y="12" width="360" height="186" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="194" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Owner-Tracked Mutex (Linux rt_mutex / FUTEX_LOCK_PI)
      </text>

      <rect x="24" y="54" width="118" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="83" y="73" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Thread H</text>
      <text x="83" y="89" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Prio 99 (Blocked)</text>

      <rect x="156" y="54" width="84" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="198" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">rt_mutex</text>
      <text x="198" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">owner = L</text>

      <rect x="254" y="54" width="110" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="309" y="73" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Thread L</text>
      <text x="309" y="89" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">Boosted → 99!</text>

      <line x1="142" y1="76" x2="154" y2="76" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#piArrowOk)" />
      <line x1="240" y1="76" x2="252" y2="76" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#piArrowOk)" />

      <text x="194" y="128" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        Kernel follows lock→owner pointer directly
      </text>
      <text x="194" y="148" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Transitive chain walk: H → M → L boosts every
      </text>
      <text x="194" y="164" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        owner in the blocking chain to max(waiters).
      </text>
      <text x="194" y="185" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        ✓ Unbounded inversion eliminated
      </text>

      {/* Right: Non-Ownership Wait */}
      <rect x="406" y="12" width="360" height="186" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="586" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Non-Ownership Wait (Semaphore / CondVar / Pipe)
      </text>

      <rect x="416" y="54" width="118" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="475" y="73" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Thread H</text>
      <text x="475" y="89" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">sem_wait() / cond</text>

      <rect x="548" y="54" width="86" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="591" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">sem / cond</text>
      <text x="591" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">owner = NULL!</text>

      <rect x="648" y="54" width="108" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="702" y="73" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">Producer L?</text>
      <text x="702" y="89" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">Unknown to OS</text>

      <line x1="534" y1="76" x2="546" y2="76" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#piArrowBad)" />
      <line x1="634" y1="76" x2="646" y2="76" stroke="var(--danger)" strokeWidth="2" strokeDasharray="3 3" />

      <text x="586" y="128" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        No thread &quot;owns&quot; a semaphore or condition variable
      </text>
      <text x="586" y="148" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Any thread (or IRQ) might call sem_post() / cond_signal().
      </text>
      <text x="586" y="164" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Kernel cannot know who should inherit H’s priority!
      </text>
      <text x="586" y="185" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
        ✗ PIP cannot help — M can still starve L &amp; H
      </text>
    </svg>
  );
}

function LinuxSchedClassHierarchySvg() {
  const classes = [
    {
      name: '1. stop_sched_class',
      policy: 'Kernel internal (migration / CPU hotplug)',
      where: 'Highest',
      color: 'var(--text-muted)',
      soft: 'var(--bg-subtle)',
    },
    {
      name: '2. dl_sched_class',
      policy: 'SCHED_DEADLINE — EDF + CBS temporal budgets (§3.2.3)',
      where: 'Hard/Firm RT',
      color: 'var(--danger)',
      soft: 'var(--danger-soft)',
    },
    {
      name: '3. rt_sched_class',
      policy: 'SCHED_FIFO / SCHED_RR — Fixed priority 1..99 (§3.2.1)',
      where: 'Static RT',
      color: 'var(--warn)',
      soft: 'var(--warn-soft)',
    },
    {
      name: '4. fair_sched_class',
      policy: 'SCHED_OTHER — Proportional-share CFS → EEVDF (§3.3.1–3.3.2)',
      where: 'Normal Apps',
      color: 'var(--accent)',
      soft: 'var(--accent-soft)',
    },
    {
      name: '5. ext_sched_class',
      policy: 'SCHED_EXT — Hot-swappable BPF policy, Linux 6.12 (§3.3.3)',
      where: 'Extensible',
      color: 'var(--purple)',
      soft: 'var(--purple-soft)',
    },
    {
      name: '6. idle_sched_class',
      policy: 'Per-CPU idle loop (halt / C-states when no task runnable)',
      where: 'Lowest',
      color: 'var(--ok)',
      soft: 'var(--ok-soft)',
    },
  ];

  return (
    <svg
      viewBox="0 0 780 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Linux scheduling class priority ladder walked top-down by pick_next_task from stop_sched_class through SCHED_DEADLINE, SCHED_FIFO/RR, fair CFS/EEVDF, sched_ext, to idle"
    >
      <defs>
        <marker id="clsDown" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Priority Arrow */}
      <line x1="34" y1="22" x2="34" y2="210" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#clsDown)" />
      <text x="18" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)" transform="rotate(-90 18 118)">
        pick_next_task() walk order
      </text>

      {classes.map((c, idx) => {
        const y = 14 + idx * 35;
        return (
          <g key={c.name}>
            <rect x="52" y={y} width="546" height="29" rx="5" fill={c.soft} stroke={c.color} strokeWidth="1.4" />
            <text x="64" y={y + 19} fontSize="10.8" fontFamily="var(--font-mono)" fontWeight="700" fill={c.color}>
              {c.name}
            </text>
            <text x="234" y={y + 19} fontSize="10.2" fill="var(--text)">
              {c.policy}
            </text>
            <rect x="610" y={y + 2} width="156" height="25" rx="4" fill="var(--bg-elevated)" stroke={c.color} strokeWidth="1" />
            <text x="688" y={y + 18} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={c.color}>
              {c.where}
            </text>
          </g>
        );
      })}

      <text x="390" y="232" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Strict class hierarchy: any runnable task in a higher class preempts every lower class (unless throttled by RT/DL guardrails).
      </text>
    </svg>
  );
}

function PipVsPcpGanttSvg() {
  return (
    <svg
      viewBox="0 0 780 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side Gantt charts showing Dynamic PIP versus Immediate PCP resolving the Mars Pathfinder priority inversion, plus a 2-lock diagram contrasting PIP chained blocking and AB-BA deadlock against ICPP single-block guarantees"
    >
      {/* Top Left: PIP */}
      <rect x="8" y="8" width="376" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="196" y="26" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Dynamic PIP (Boosts L When H Blocks)
      </text>

      <text x="16" y="54" fontSize="9.5" fontWeight="700" fill="var(--danger)">H (99)</text>
      <text x="16" y="88" fontSize="9.5" fontWeight="700" fill="var(--warn)">M (50)</text>
      <text x="16" y="122" fontSize="9.5" fontWeight="700" fill="var(--accent)">L (10)</text>

      <line x1="60" y1="51" x2="372" y2="51" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="60" y1="85" x2="372" y2="85" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="60" y1="119" x2="372" y2="119" stroke="var(--border)" strokeDasharray="3 3" />

      {/* L acquires K */}
      <rect x="60" y="106" width="54" height="24" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="87" y="122" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">L lock(K)</text>
      {/* H preempts & blocks */}
      <rect x="114" y="39" width="38" height="24" rx="3" fill="var(--danger)" />
      <text x="133" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">H→blk</text>
      {/* L boosted to 99! */}
      <rect x="152" y="106" width="96" height="24" rx="3" fill="var(--danger)" />
      <text x="200" y="122" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">L boosted=99!</text>
      {/* M wakes at 184 but CANNOT preempt */}
      <rect x="186" y="74" width="62" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--warn)" strokeDasharray="3 2" />
      <text x="217" y="87" textAnchor="middle" fontSize="8" fill="var(--warn)">M blocked</text>
      {/* H finishes */}
      <rect x="248" y="39" width="68" height="24" rx="3" fill="var(--danger)" />
      <text x="282" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">H runs ✓</text>
      {/* M runs after H */}
      <rect x="316" y="73" width="54" height="24" rx="3" fill="var(--warn)" />
      <text x="343" y="89" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">M runs</text>
      <text x="196" y="143" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Extra switch: L → H (blocks) → L (boosted) → H
      </text>

      {/* Top Right: Immediate PCP (ICPP) */}
      <rect x="396" y="8" width="376" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="584" y="26" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. Immediate PCP / ICPP (Boosts Eagerly to Ceiling 99)
      </text>

      <text x="404" y="54" fontSize="9.5" fontWeight="700" fill="var(--danger)">H (99)</text>
      <text x="404" y="88" fontSize="9.5" fontWeight="700" fill="var(--warn)">M (50)</text>
      <text x="404" y="122" fontSize="9.5" fontWeight="700" fill="var(--accent)">L (10)</text>

      <line x1="448" y1="51" x2="760" y2="51" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="448" y1="85" x2="760" y2="85" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="448" y1="119" x2="760" y2="119" stroke="var(--border)" strokeDasharray="3 3" />

      {/* L immediately runs at ceiling 99 */}
      <rect x="448" y="106" width="146" height="24" rx="3" fill="var(--purple)" />
      <text x="521" y="122" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">L at C(K)=99 (unlocks K)</text>
      {/* H wakes at 502, waits without wasted switch */}
      <rect x="502" y="40" width="92" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="548" y="53" textAnchor="middle" fontSize="8" fill="var(--danger)">H waits (no switch)</text>
      {/* M wakes at 540, waits */}
      <rect x="540" y="74" width="54" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--warn)" strokeDasharray="3 2" />
      <text x="567" y="87" textAnchor="middle" fontSize="8" fill="var(--warn)">M waits</text>
      {/* H runs immediately on unlock */}
      <rect x="594" y="39" width="106" height="24" rx="3" fill="var(--danger)" />
      <text x="647" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">H runs (lock free!) ✓</text>
      {/* M runs */}
      <rect x="700" y="73" width="58" height="24" rx="3" fill="var(--warn)" />
      <text x="729" y="89" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">M runs</text>
      <text x="584" y="143" textAnchor="middle" fontSize="8.8" fill="var(--ok)" fontWeight="600">
        1 fewer context switch — neither H nor M preempts L mid-lock!
      </text>

      {/* Bottom: 2-Lock Comparison */}
      <rect x="8" y="160" width="376" height="96" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="196" y="178" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        PIP Two-Lock Flaws: Chained Blocking &amp; AB-BA Deadlock
      </text>
      <text x="20" y="198" fontSize="9.2" fill="var(--text)">
        • <tspan fontWeight="700">Chained Blocking:</tspan> H needs K1 (held by L1) then K2 (held by L2)
      </text>
      <text x="28" y="212" fontSize="8.9" fill="var(--text-muted)">
        → H blocks TWICE (up to k blocks for k locks!).
      </text>
      <text x="20" y="231" fontSize="9.2" fill="var(--text)">
        • <tspan fontWeight="700">AB-BA Deadlock:</tspan> L holds A, H preempts &amp; locks B, wants A;
      </text>
      <text x="28" y="245" fontSize="8.9" fill="var(--text-muted)">
        L boosted to 99, wants B → circular wait (Ch. 5)!
      </text>

      <rect x="396" y="160" width="376" height="96" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.3" />
      <text x="584" y="178" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        ICPP Single-Block &amp; Deadlock-Free Guarantee (1 CPU)
      </text>
      <text x="408" y="198" fontSize="9.2" fill="var(--text)">
        • <tspan fontWeight="700">At most 1 block:</tspan> Once L locks A at ceiling C(A)=P(H), H cannot
      </text>
      <text x="416" y="212" fontSize="8.9" fill="var(--text-muted)">
        preempt L — when L unlocks A, BOTH A and B are free!
      </text>
      <text x="408" y="231" fontSize="9.2" fill="var(--text)">
        • <tspan fontWeight="700">Zero deadlocks:</tspan> No task needing A can run while L holds A,
      </text>
      <text x="416" y="245" fontSize="8.9" fill="var(--text-muted)">
        so a cyclic lock wait can never form on a single core.
      </text>
    </svg>
  );
}

function PeriodicTaskModelSvg() {
  return (
    <svg
      viewBox="0 0 780 180"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Periodic real-time task model showing release period T_i, worst-case execution time C_i, implicit deadline D_i equals T_i, and the critical instant at t equals zero"
    >
      <defs>
        <marker id="rtAxis" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="rtUp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="rtDown" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="760" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Periodic Task Model: τᵢ = (Cᵢ, Tᵢ, Dᵢ) with Implicit Deadline Dᵢ = Tᵢ and Utilization uᵢ = Cᵢ / Tᵢ
      </text>

      {/* Main Axis */}
      <line x1="60" y1="120" x2="736" y2="120" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#rtAxis)" />

      {/* Critical Instant Highlight */}
      <rect x="50" y="40" width="120" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1" />
      <text x="110" y="55" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Critical Instant (t = 0)
      </text>

      {/* Release arrows */}
      <line x1="80" y1="120" x2="80" y2="70" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#rtUp)" />
      <line x1="360" y1="120" x2="360" y2="70" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#rtUp)" />
      <line x1="640" y1="120" x2="640" y2="70" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#rtUp)" />

      {/* Deadline down arrows */}
      <line x1="360" y1="42" x2="360" y2="66" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#rtDown)" />
      <line x1="640" y1="42" x2="640" y2="66" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#rtDown)" />
      <text x="360" y="38" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Deadline d₁ = Tᵢ</text>
      <text x="640" y="38" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Deadline d₂ = 2Tᵢ</text>

      {/* Job 1 Execution Block */}
      <rect x="80" y="84" width="118" height="34" rx="4" fill="var(--accent)" />
      <text x="139" y="105" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#fff">
        WCET Cᵢ (Job 1)
      </text>

      {/* Slack 1 */}
      <rect x="200" y="86" width="158" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="279" y="99" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-muted)">
        Slack / Preemptions
      </text>
      <text x="279" y="111" textAnchor="middle" fontSize="8.4" fill="var(--text-faint)">
        (by other tasks)
      </text>

      {/* Job 2 Execution Block */}
      <rect x="360" y="84" width="118" height="34" rx="4" fill="var(--accent)" />
      <text x="419" y="105" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#fff">
        WCET Cᵢ (Job 2)
      </text>

      <rect x="480" y="86" width="158" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="559" y="104" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Must complete before 2Tᵢ
      </text>

      {/* Period bracket */}
      <line x1="80" y1="142" x2="360" y2="142" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="80" y1="137" x2="80" y2="147" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="360" y1="137" x2="360" y2="147" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="220" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Period Tᵢ (release interval) · Harmonic periods: T₂ = k · T₁
      </text>

      {/* Ticks */}
      <text x="80" y="134" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">t = 0</text>
      <text x="360" y="134" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">t = Tᵢ</text>
      <text x="640" y="134" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">t = 2Tᵢ</text>
    </svg>
  );
}

function RmsVsEdfGanttSvg() {
  return (
    <svg
      viewBox="0 0 780 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Concrete Gantt charts comparing RMS missing a deadline at t=7 while EDF succeeds on tasks (2,5) and (4,7), plus EDF domino effect under overload U greater than 1"
    >
      {/* Header */}
      <text x="16" y="18" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Task Set: τ₁ = (C₁=2, T₁=5) [u=0.40] · τ₂ = (C₂=4, T₂=7) [u=0.571]  ⇒  Total U = 0.971 &gt; 0.828 (RMS bound)
      </text>

      {/* 1. RMS Timeline (t=0..10, 68px/unit, x0=76, end=756) */}
      <text x="16" y="42" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        1. RMS (Static: τ₁ always preempts τ₂ since T₁=5 &lt; T₂=7) → DEADLINE MISS!
      </text>
      <rect x="76" y="50" width="134" height="30" rx="4" fill="var(--accent)" />
      <text x="143" y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#fff">τ₁ (0→2 ✓)</text>

      <rect x="212" y="50" width="202" height="30" rx="4" fill="var(--purple)" />
      <text x="313" y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#fff">τ₂ (3 of 4 units done)</text>

      <rect x="416" y="50" width="134" height="30" rx="4" fill="var(--accent)" />
      <text x="483" y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#fff">τ₁ preempts! (5→7)</text>

      {/* Deadline Miss Marker at t=7 (x = 76 + 7*68 = 552) */}
      <line x1="552" y1="45" x2="552" y2="88" stroke="var(--danger)" strokeWidth="2.5" />
      <rect x="558" y="50" width="198" height="30" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="657" y="69" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        ✗ τ₂ MISSES d=7 (1 unit left!)
      </text>

      {/* 2. EDF Timeline */}
      <text x="16" y="108" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. EDF (Dynamic: earliest absolute deadline wins) → ZERO MISSES!
      </text>
      <rect x="76" y="116" width="134" height="30" rx="4" fill="var(--accent)" />
      <text x="143" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">τ₁ (d=5 ✓)</text>

      <rect x="212" y="116" width="202" height="30" rx="4" fill="var(--purple)" />
      <text x="313" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">τ₂ (d=7 &lt; d=10!)</text>

      <rect x="414" y="116" width="68" height="30" rx="4" fill="var(--ok)" />
      <text x="448" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">τ₂ ✓</text>

      <rect x="484" y="116" width="134" height="30" rx="4" fill="var(--accent)" />
      <text x="551" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">τ₁ (6→8, d=10 ✓)</text>

      <rect x="620" y="116" width="134" height="30" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="687" y="135" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">τ₂ next job (d=14)</text>

      {/* Ticks */}
      {[0, 2, 5, 6, 7, 8, 10].map((t) => (
        <text
          key={t}
          x={76 + t * 68}
          y="160"
          textAnchor="middle"
          fontSize="9.2"
          fontFamily="var(--font-mono)"
          fill={t === 7 ? 'var(--danger)' : 'var(--text-faint)'}
          fontWeight={t === 7 ? '700' : '400'}
        >
          t={t}
        </text>
      ))}

      <line x1="16" y1="173" x2="764" y2="173" stroke="var(--border)" strokeDasharray="4 4" />

      {/* 3. Overload Domino Effect */}
      <rect x="16" y="182" width="748" height="74" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="28" y="200" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        3. The EDF Overload Trap (U &gt; 1) — Domino Cascade: J1(C=3, d=2.5), J2(C=2, d=4.5), J3(C=2, d=6.5)
      </text>

      <rect x="28" y="210" width="210" height="24" rx="4" fill="var(--danger)" />
      <text x="133" y="226" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fff">J1 (0→3) ✗ MISS d=2.5</text>

      <rect x="242" y="210" width="150" height="24" rx="4" fill="var(--danger)" opacity="0.88" />
      <text x="317" y="226" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fff">J2 (3→5) ✗ MISS d=4.5</text>

      <rect x="396" y="210" width="150" height="24" rx="4" fill="var(--danger)" opacity="0.78" />
      <text x="471" y="226" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fff">J3 (5→7) ✗ MISS d=6.5</text>

      <text x="558" y="220" fontSize="9.2" fontWeight="700" fill="var(--danger)">0 / 3 succeed!</text>
      <text x="558" y="233" fontSize="8.8" fill="var(--text-secondary)">RMS drops only lowest prio.</text>

      <text x="390" y="249" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Under transient overload, EDF chases already-doomed deadlines and knocks over every later job — solved in Linux via CBS throttling!
      </text>
    </svg>
  );
}

function DhallEffectGanttSvg() {
  return (
    <svg
      viewBox="0 0 780 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Two-core Gantt chart illustrating the Dhall effect where Global EDF lets two light tasks stall one heavy task into a deadline miss while Partitioned EDF succeeds"
    >
      {/* Left: Global EDF Fails */}
      <rect x="8" y="8" width="376" height="196" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="196" y="28" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Global EDF (m = 2 Cores, ε = 0.1) → DEADLINE MISS!
      </text>
      <text x="196" y="43" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L₁, L₂: (C=0.2, T=1.0) · H: (C=1.0, T=1.1)
      </text>

      {/* Core 0 & Core 1 lanes: t=0..1.2 => 240 px/unit, x0=64 */}
      <text x="18" y="80" fontSize="10" fontWeight="700" fill="var(--text)">Core 0</text>
      <rect x="64" y="60" width="48" height="30" rx="4" fill="var(--accent)" />
      <text x="88" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">L₁</text>
      <rect x="114" y="60" width="240" height="30" rx="4" fill="var(--danger)" />
      <text x="234" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">H (0.2 → 1.2) ✗ MISS d=1.1!</text>

      <text x="18" y="124" fontSize="10" fontWeight="700" fill="var(--text)">Core 1</text>
      <rect x="64" y="104" width="48" height="30" rx="4" fill="var(--purple)" />
      <text x="88" y="123" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">L₂</text>
      <rect x="114" y="104" width="240" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="234" y="123" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">Idle (H cannot split across 2 cores!)</text>

      {/* Deadline line at t=1.1 -> x = 64 + 1.1*240 = 328 */}
      <line x1="328" y1="54" x2="328" y2="144" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="64" y="156" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=0</text>
      <text x="112" y="156" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">0.2</text>
      <text x="328" y="156" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">d=1.1</text>
      <text x="358" y="156" textAnchor="start" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">1.2</text>

      <text x="196" y="178" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        As ε → 0, total U → 1.0 across m cores — fails at just 1/m capacity!
      </text>
      <text x="196" y="194" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        (Only 12.5% utilization on an 8-core machine!)
      </text>

      {/* Right: Partitioned EDF Succeeds */}
      <rect x="396" y="8" width="376" height="196" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="584" y="28" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Partitioned EDF (Pin via Linux cpusets) → 100% SAFE!
      </text>
      <text x="584" y="43" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Core 0: L₁ + L₂ (u=0.40 ≤ 1) · Core 1: H (u=0.91 ≤ 1)
      </text>

      <text x="406" y="80" fontSize="10" fontWeight="700" fill="var(--text)">Core 0</text>
      <rect x="452" y="60" width="48" height="30" rx="4" fill="var(--accent)" />
      <text x="476" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">L₁ ✓</text>
      <rect x="502" y="60" width="48" height="30" rx="4" fill="var(--purple)" />
      <text x="526" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">L₂ ✓</text>
      <rect x="552" y="60" width="190" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="647" y="79" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">Spare capacity (0.60)</text>

      <text x="406" y="124" fontSize="10" fontWeight="700" fill="var(--text)">Core 1</text>
      <rect x="452" y="104" width="240" height="30" rx="4" fill="var(--ok)" />
      <text x="572" y="123" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#fff">H runs immediately (0.0 → 1.0 ✓)</text>

      <line x1="716" y1="54" x2="716" y2="144" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="452" y="156" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">t=0</text>
      <text x="550" y="156" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">0.4</text>
      <text x="692" y="156" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">1.0✓</text>
      <text x="720" y="156" textAnchor="start" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">d=1.1</text>

      <text x="584" y="178" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Single-CPU EDF per core ⇒ zero migration cost &amp; exact U ≤ 1 test!
      </text>
      <text x="584" y="194" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Or EDF-US: boost any heavy task (uᵢ &gt; 0.5) to highest priority.
      </text>
    </svg>
  );
}

function CbsMechanismSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Linux SCHED_DEADLINE Constant Bandwidth Server timeline showing a runaway task throttled when its budget reaches zero and its deadline postponed by period P so a peer real-time task meets its deadline"
    >
      <rect x="8" y="8" width="764" height="182" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="27" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Constant Bandwidth Server (CBS): Hard Temporal Isolation via Budget Throttling &amp; Deadline Postponement
      </text>
      <text x="390" y="42" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Task A (Runaway loop!): (Q=2 ms, D=5 ms, P=5 ms) · Peer Task B: (Q=2 ms, D=5 ms, P=5 ms)
      </text>

      {/* Lanes: t=0..8 ms => 78 px/ms, x0=96, end=720 */}
      <text x="18" y="79" fontSize="10" fontWeight="700" fill="var(--danger)">Task A</text>
      <text x="18" y="92" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">Runaway</text>

      <text x="18" y="131" fontSize="10" fontWeight="700" fill="var(--ok)">Task B</text>
      <text x="18" y="144" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">Peer RT</text>

      <line x1="96" y1="80" x2="732" y2="80" stroke="var(--border)" strokeDasharray="3 3" />
      <line x1="96" y1="132" x2="732" y2="132" stroke="var(--border)" strokeDasharray="3 3" />

      {/* Task A runs 0..2 */}
      <rect x="96" y="65" width="154" height="28" rx="4" fill="var(--danger)" />
      <text x="173" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">A runs (q: 2→0 ms)</text>

      {/* Task A throttled 2..5 */}
      <rect x="252" y="67" width="232" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="368" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        THROTTLED! d ← d + P (5→10 ms)
      </text>

      {/* Task A replenished at t=5, runs 5..7 */}
      <rect x="486" y="65" width="154" height="28" rx="4" fill="var(--accent)" />
      <text x="563" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">Replenished! (5→7 ms)</text>

      <rect x="642" y="67" width="90" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" />
      <text x="687" y="83" textAnchor="middle" fontSize="8.8" fill="var(--danger)">Throttled</text>

      {/* Task B runs 2..4 */}
      <rect x="252" y="117" width="154" height="28" rx="4" fill="var(--ok)" />
      <text x="329" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">B runs safely (2→4 ms ✓)</text>

      {/* Idle/Normal 4..5 */}
      <rect x="408" y="119" width="76" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="446" y="135" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Normal tasks</text>

      {/* Period boundary line at t=5 (x = 96 + 5*78 = 486) */}
      <line x1="486" y1="54" x2="486" y2="152" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 2" />

      {[0, 2, 4, 5, 7].map((t) => (
        <text
          key={t}
          x={96 + t * 78}
          y="164"
          textAnchor="middle"
          fontSize="9"
          fontFamily="var(--font-mono)"
          fill={t === 5 ? 'var(--purple)' : 'var(--text-faint)'}
          fontWeight={t === 5 ? '700' : '400'}
        >
          {t === 5 ? 't=5 (Replenish)' : `t=${t}`}
        </text>
      ))}

      <text x="390" y="182" textAnchor="middle" fontSize="9.3" fill="var(--ok)" fontWeight="600">
        CBS rule (q == 0 ⇒ throttle &amp; d ← d + P) guarantees a runaway thread can NEVER trigger an EDF domino cascade!
      </text>
    </svg>
  );
}

export const priorityAndRealtimeTopic: Topic = {
  id: 'priority-and-realtime',
  number: '3.2',
  title: 'Priority Inversion & Real-Time Scheduling',
  summary:
    'Unbounded priority inversion (Mars Pathfinder 1997), Priority Inheritance vs. Priority Ceiling protocols, non-ownership limits, Liu & Layland RMS/EDF bounds, the Dhall effect, and Linux SCHED_DEADLINE.',
  status: 'ready',
  sections: [
    {
      id: 'priority-inversion-mars-pathfinder',
      number: '3.2.1',
      title: 'Fixed-Priority Scheduling & Unbounded Priority Inversion',
      depth: 'concept',
      summary:
        'Why mixing strict fixed-priority preemption with shared locks creates unbounded priority inversion — traced through the famous 1997 Mars Pathfinder watchdog reset bug.',
      prerequisites: [
        'Topic 3.1 (Classical Scheduling)',
        'Chapter 2 (Blocking & Kernel Synchronization Basics)',
      ],
      terms: [
        'fixed-priority scheduling',
        'starvation',
        'priority aging',
        'SCHED_FIFO',
        'SCHED_RR',
        'priority inversion',
        'bounded priority inversion',
        'unbounded priority inversion',
        'Mars Pathfinder',
        'watchdog timer',
      ],
      slides: [
        {
          id: 'fixed-priority-preemptive-starvation',
          title: 'Fixed-Priority Preemptive Scheduling & Starvation',
          subtitle: 'When critical work cannot wait behind batch jobs, schedulers assign static priority bands — introducing immediate preemption and the risk of indefinite starvation.',
          tag: 'Foundational Model',
          fragments: 1,
          takeaway: 'Strict fixed-priority queues guarantee instant dispatch for the highest-priority runnable task, but lower-priority tasks can starve forever without aging or RT bandwidth limits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FixedPriorityQueuesSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Strict Preemption (POSIX SCHED_FIFO / SCHED_RR)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every thread has a fixed integer priority. The scheduler always runs the head of the{' '}
                      <strong>highest non-empty queue</strong>. Under <code>SCHED_FIFO</code>, a task runs until it
                      blocks, yields, or is preempted by a strictly higher priority; <code>SCHED_RR</code> time-slices
                      only among equal-priority peers.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Starvation &amp; Aging / RT (Real-Time) Guardrails
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A continuous stream of high- or medium-priority tasks keeps lower queues waiting forever (
                      <strong>starvation</strong>). General-purpose OSes apply <strong>aging</strong> (gradually raising
                      waiting priorities); Linux also enforces an <strong>RT (Real-Time — strict-deadline task)</strong>{' '}
                      cap (<code>sched_rt_runtime_us = 950 ms</code> per <code>1000 ms</code>) so normal tasks keep at
                      least 5% CPU.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['fixed-priority scheduling', 'SCHED_FIFO', 'SCHED_RR', 'starvation', 'priority aging', 'RT'],
          notes: (
            <>
              <p>
                Fairness is not always the goal. In flight-control loops, audio <strong>DSP</strong> (Digital Signal
                Processing) pipelines, industrial robotics, and kernel interrupt threads, a 10 ms scheduling delay can
                crash hardware or drop frames. <strong>Fixed-priority preemptive scheduling</strong> solves this with a
                ruthless invariant: if any task in priority tier <MathFormula tex="P_{\text{high}}" /> is runnable,{' '}
                <em>no</em> task in any lower tier <MathFormula tex="P_{\text{low}} < P_{\text{high}}" /> may occupy
                the CPU.
              </p>
              <p>
                Walk the three ready queues in the diagram above:
              </p>
              <ul>
                <li>
                  <strong><code>Prio 99</code> (High / RT):</strong> Holds critical control tasks{' '}
                  <code>H1 (Bus Ctrl)</code> and <code>H2 (Sensor)</code>. The dispatcher (<code>argmax P(t)</code>)
                  always drains <code>Prio 99</code> first, and a wakeup in <code>Prio 99</code> immediately preempts
                  any lower-tier task mid-burst.
                </li>
                <li>
                  <strong><code>Prio 50</code> (Medium):</strong> Holds <code>M1 (Comms)</code> and{' '}
                  <code>M2 (Encode)</code> — dispatched only when <code>Prio 99</code> is completely empty.
                </li>
                <li>
                  <strong><code>Prio 10</code> (Low / Batch):</strong> Holds <code>L1 (Telemetry)</code> — starves
                  indefinitely while <code>H</code> or <code>M</code> stay ready unless mitigated by{' '}
                  <strong>Priority Aging</strong> or Linux’s <strong>RT Cap</strong> (<code>950 ms / 1000 ms</code>,
                  which sits above <code>SCHED_OTHER</code> as mapped on the next slide).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'linux-sched-class-hierarchy',
          title: 'Big-Picture Map: Linux Scheduling-Class Hierarchy',
          subtitle: 'Before diving into locks and real-time deadlines, see how Linux unifies every scheduler in Chapter 3 into a single top-down dispatch ladder.',
          tag: 'Architecture Map',
          takeaway: 'Linux chains modular sched_class implementations in strict priority order: pick_next_task() dispatches the first non-empty class from SCHED_DEADLINE → SCHED_FIFO/RR → fair (CFS/EEVDF) → sched_ext → idle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LinuxSchedClassHierarchySvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Real-Time Tiers (Topic 3.2)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <code>SCHED_DEADLINE</code> (§3.2.3) preempts <code>SCHED_FIFO/RR</code> (§3.2.1), which preempt
                    every normal app. Guardrails (admission control &amp; 95% RT throttling) keep normal tasks alive.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Fair &amp; Extensible Tiers (Topic 3.3)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    99% of user-space processes run in <code>fair_sched_class</code> (CFS → Linux 6.6+ EEVDF) or opt
                    into Linux 6.12’s hot-swappable BPF class <code>ext_sched_class</code> (§3.3.3).
                  </p>
                </div>
              </div>
              <div
                className="panel-box"
                style={{
                  padding: '0.5rem 0.75rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong>Forward-Reference Glosses:</strong>{' '}
                <strong>SCHED_DEADLINE / EDF / CBS</strong> = Earliest Deadline First (runs soonest deadline) + Constant
                Bandwidth Server (caps per-period CPU budgets); <strong>CFS / EEVDF</strong> = Completely Fair Scheduler /
                Earliest Eligible Virtual Deadline First (weighted proportional sharing); <strong>sched_ext / BPF</strong>{' '}
                = Berkeley Packet Filter (sandboxed, verifier-checked kernel bytecode); <strong>C-states</strong> = CPU
                hardware low-power sleep states entered when idle.
              </div>
            </div>
          ),
          terms: ['sched_class', 'pick_next_task', 'SCHED_DEADLINE', 'SCHED_FIFO', 'SCHED_OTHER', 'SCHED_EXT'],
          notes: (
            <>
              <p>
                Keep this 6-rung ladder in your mental model for the rest of Chapter 3! Inside{' '}
                <code>kernel/sched/core.c</code>, Linux does not hard-code one monolithic scheduling policy. Instead,
                <code>pick_next_task()</code> iterates through a linked list of <code>struct sched_class</code> vtables
                from highest priority to lowest and runs the first runnable task it finds.
              </p>
              <p>
                Because <code>rt_sched_class</code> sits strictly above <code>fair_sched_class</code>, a runaway{' '}
                <code>SCHED_FIFO</code> thread would normally lock up SSH and monitoring daemons forever — which is
                why Linux enforces <code>sched_rt_runtime_us = 950,000</code> (950 ms) out of{' '}
                <code>sched_rt_period_us = 1,000,000</code> (1 s), reserving at least 5% of CPU time for normal tasks
                (upgraded to Deadline Servers in Linux 6.12, covered in §3.2.3).
              </p>
            </>
          ),
        },
        {
          id: 'what-is-priority-inversion-mechanics',
          title: 'What Is Priority Inversion? (Step-by-Step H / M / L Mechanics)',
          subtitle: 'When a high-priority task blocks on a mutex held by a low-priority task, any unrelated medium-priority task can invert the entire priority hierarchy.',
          tag: 'Core Mechanism',
          takeaway: 'Priority inversion turns unbounded the moment an unrelated medium-priority task M preempts low-priority lock holder L — delaying high-priority H by arbitrarily much medium-priority work.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PriorityInversionGanttSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Bounded Priority Inversion (t₂ → t₃)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <code>H</code> waits for <code>L</code> to finish its critical section on lock <code>K</code>.
                    Unavoidable whenever threads share a mutex, and safely bounded by{' '}
                    <code>L</code>’s remaining critical-section length.
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Unbounded Priority Inversion (t₃ → t₄)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Unrelated task <code>M</code> never touches <code>K</code>, yet because{' '}
                    <MathFormula tex="P(M) > P(L)" />, the scheduler preempts <code>L</code>! Now <code>H</code> is
                    effectively blocked behind <em>every</em> medium-priority task in the system.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['priority inversion', 'bounded priority inversion', 'unbounded priority inversion', 'mutual exclusion'],
          notes: (
            <>
              <p>
                Trace the three-task failure step by step:
              </p>
              <ol>
                <li>
                  <strong><code>t₀ → t₁</code>:</strong> Low-priority <code>L</code> acquires shared mutex{' '}
                  <code>K</code> and enters a short critical section.
                </li>
                <li>
                  <strong><code>t₁ → t₂</code>:</strong> High-priority <code>H</code> wakes, preempts <code>L</code>,
                  attempts <code>lock(K)</code>, and <strong>blocks</strong> because <code>L</code> owns{' '}
                  <code>K</code>.
                </li>
                <li>
                  <strong><code>t₂ → t₃</code>:</strong> With <code>H</code> sleeping, <code>L</code> resumes
                  working toward <code>unlock(K)</code>. So far, inversion is <em>bounded</em>.
                </li>
                <li>
                  <strong><code>t₃ → t₄</code>:</strong> Unrelated medium-priority <code>M</code> becomes runnable.
                  The fixed-priority scheduler sees only <code>M</code> and <code>L</code> in the ready queues,
                  checks <MathFormula tex="P(M) > P(L)" />, and preempts <code>L</code>! Because <code>L</code>{' '}
                  cannot run, <code>L</code> cannot release <code>K</code>, and <code>H</code> remains frozen until
                  every medium-priority burst finishes!
                </li>
              </ol>
              <p>
                This exact H / M / L interleaving is not a theoretical curiosity — on the next slide, we trace how it
                repeatedly rebooted NASA’s Mars Pathfinder spacecraft in 1997.
              </p>
            </>
          ),
        },
        {
          id: 'mars-pathfinder-sequence',
          title: 'Unbounded Priority Inversion: The 1997 Mars Pathfinder Bug',
          subtitle: 'Step through the exact H / M / L interleaving that repeatedly crashed NASA’s Mars Pathfinder rover on the surface of Mars.',
          tag: 'Production Postmortem',
          takeaway: 'Priority inversion becomes unbounded when unrelated medium-priority tasks preempt the low-priority lock holder, starving the high-priority waiter indefinitely.',
          visual: (
            <SequenceDiagram
              title="Mars Pathfinder (July 1997, VxWorks RTOS) — Unbounded Priority Inversion"
              actors={[
                { id: 'L', label: 'Task L (Low)', sublabel: 'Meteorological Data' },
                { id: 'M', label: 'Task M (Med)', sublabel: 'Communications (Unrelated)' },
                { id: 'H', label: 'Task H (High)', sublabel: '1553 Bus Management' },
                { id: 'bus', label: 'Bus Mutex & Watchdog', sublabel: 'PI Disabled (Default)' },
              ]}
              steps={[
                {
                  from: 'L',
                  to: 'bus',
                  label: 'Acquire 1553 Information Bus Mutex',
                  detail:
                    'Low-priority meteorological task L acquires the shared information-bus mutex (created via VxWorks semMCreate with priority inheritance disabled) to publish weather readings.',
                  cost: 'L holds lock',
                },
                {
                  from: 'H',
                  to: 'bus',
                  label: 'H preempts L → lock(Bus Mutex) → BLOCKS',
                  detail:
                    'High-priority bus management task H wakes on its strict 125 ms cycle, preempts L, and tries to acquire the bus mutex. Because L owns it, H sleeps. So far this is normal, bounded blocking.',
                  cost: 'H blocked on L',
                },
                {
                  from: 'M',
                  to: 'L',
                  label: 'M wakes → preempts L (P(M) > P(L))!',
                  detail:
                    'An unrelated medium-priority communications task M becomes runnable. Fixed-priority scheduling sees P(M) > P(L) and runs M instead of L — even though L is the ONLY thread that can unblock H!',
                  cost: 'Inversion begins',
                  kind: 'fault',
                },
                {
                  from: 'M',
                  to: 'M',
                  label: 'Medium-priority tasks run arbitrarily long',
                  detail:
                    'Because M (and other medium-priority tasks) keep preempting L, L cannot reach unlock(). High-priority task H is now effectively delayed by EVERY medium-priority task in the system — unbounded priority inversion.',
                  cost: 'Unbounded delay',
                  kind: 'fault',
                },
                {
                  from: 'bus',
                  to: 'H',
                  label: 'Watchdog detects H missed cycle → SYSTEM RESET!',
                  detail:
                    'The bus-distribution watchdog observes that H has not completed its scheduled bus transaction in time and triggers a total spacecraft reset to recover, discarding science data.',
                  cost: 'Rover reboot!',
                  kind: 'fault',
                },
                {
                  from: 'bus',
                  to: 'L',
                  label: 'JPL Patch: Enable SEM_INVERSION_SAFE (Priority Inheritance)',
                  detail:
                    'Using a VxWorks debug shell trace on an Earth replica, JPL engineers diagnosed the inversion and uploaded a tiny C patch toggling the mutex creation flag so L inherits H’s priority whenever H blocks.',
                  cost: 'Zero resets after',
                  kind: 'return',
                },
              ]}
            />
          ),
          terms: ['priority inversion', 'unbounded priority inversion', 'Mars Pathfinder', 'VxWorks', 'SEM_INVERSION_SAFE'],
          notes: (
            <>
              <p>
                Walk steps 1–6 of the Mars Pathfinder sequence diagram above to see how a real spacecraft hit unbounded
                inversion under VxWorks:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (<code>L → bus</code>):</strong> Low-priority meteorological task <code>L</code>{' '}
                  acquires the shared 1553 information-bus mutex (created via <code>semMCreate</code> with priority
                  inheritance off).
                </li>
                <li>
                  <strong>Step 2 (<code>H → bus</code>):</strong> High-priority bus management task <code>H</code>{' '}
                  wakes on its 125 ms cycle, preempts <code>L</code>, calls <code>lock()</code>, and blocks — normal,{' '}
                  <strong>bounded</strong> priority inversion limited to <code>L</code>’s critical section.
                </li>
                <li>
                  <strong>Step 3 (<code>M → L</code>):</strong> Unrelated medium-priority communications task{' '}
                  <code>M</code> wakes; seeing <MathFormula tex="P(M) > P(L)" />, VxWorks preempts <code>L</code>.
                </li>
                <li>
                  <strong>Step 4 (<code>M → M</code>):</strong> Medium-priority tasks run arbitrarily long while{' '}
                  <code>L</code> never reaches <code>unlock()</code>, turning <code>H</code>’s stall into{' '}
                  <strong>unbounded priority inversion</strong>.
                </li>
                <li>
                  <strong>Step 5 (<code>bus → H</code>):</strong> The bus watchdog sees <code>H</code> missed its
                  125 ms cycle and fires a total spacecraft system reset.
                </li>
                <li>
                  <strong>Step 6 (<code>bus → L</code>):</strong> Reproducing the trace on Earth via VxWorks’s debug
                  shell, JPL engineers uploaded a tiny C patch enabling <code>SEM_INVERSION_SAFE</code> (Priority
                  Inheritance) so <code>L</code> inherits <code>H</code>’s priority while holding the bus mutex.
                </li>
              </ol>
              <Callout kind="production" title="A Single Boolean Saved a Mission">
                JPL flight software architect Glenn Reeves later noted that the VxWorks binary mutex had a
                built-in priority-inheritance option, left off out of concern for overhead during early
                integration. Because VxWorks shipped a live C interpreter over the radio link, JPL patched the
                global boolean in RAM on Mars — 190 million kilometers away — and Pathfinder completed its mission
                with zero subsequent resets.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'What Really Happened on Mars?',
              authors: 'Mike Jones (with firsthand account by Glenn E. Reeves, JPL)',
              venue: 'IEEE Real-Time Systems Symposium (RTSS) Keynote / Research Note',
              year: 1997,
              note: 'Authoritative postmortem of the Mars Pathfinder VxWorks priority inversion.',
            },
          ],
        },
      ],
    },
    {
      id: 'pip-pcp-and-limits',
      number: '3.2.2',
      title: 'Priority Inheritance (PIP), Priority Ceiling (PCP) & Non-Ownership Limits',
      depth: 'mechanism',
      summary:
        'Compare dynamic Priority Inheritance (Linux rt_mutex) with static Priority Ceiling protocols, and understand the exact boundary where priority inheritance fundamentally fails.',
      prerequisites: ['Section 3.2.1 (Unbounded Priority Inversion)'],
      terms: [
        'Priority Inheritance Protocol',
        'PIP',
        'rt_mutex',
        'FUTEX_LOCK_PI',
        'Priority Ceiling Protocol',
        'PCP',
        'ICPP',
        'chained blocking',
        'non-ownership wait',
      ],
      slides: [
        {
          id: 'pip-vs-pcp-gantt-traces',
          title: 'Visualizing PIP vs. Immediate PCP & Two-Lock Failure Modes',
          subtitle: 'Watch both protocols fix the Mars Pathfinder H / M / L timeline — and see why Immediate PCP eliminates chained blocking and single-CPU deadlocks.',
          tag: 'Visual Trace',
          takeaway: 'Dynamic PIP waits until H blocks before boosting L (incurring an extra switch and allowing chained blocking); Immediate PCP boosts L eagerly at lock(K) to ceiling C(K), eliminating chained blocks and single-CPU AB-BA deadlocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PipVsPcpGanttSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    PIP — Priority Inheritance Protocol
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Reactive boost:</strong> Low-priority lock holder <code>L</code> runs at its base priority
                    until high-priority <code>H</code> actually blocks on lock <code>K</code>, then temporarily inherits{' '}
                    <code>P(H)</code> until <code>unlock(K)</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    PCP / ICPP — Immediate Priority Ceiling Protocol
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Eager boost:</strong> Each lock <code>K</code> is pre-assigned a static ceiling{' '}
                    <MathFormula tex="C(K)" /> equal to its highest-priority user; <code>L</code> jumps to{' '}
                    <MathFormula tex="C(K)" /> immediately upon <code>lock(K)</code>.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['PIP', 'ICPP', 'Immediate PCP', 'chained blocking', 'AB-BA deadlock', 'priority ceiling'],
          notes: (
            <>
              <p>
                Compare the top two timelines carefully: both protocols stop unrelated medium-priority task{' '}
                <code>M</code> from preempting <code>L</code>, completely curing Mars Pathfinder’s unbounded inversion!
                The subtle operational difference is <strong>when</strong> the boost happens:
              </p>
              <ul>
                <li>
                  <strong>Dynamic PIP:</strong> <code>L</code> runs at Prio 10 until <code>H</code> wakes, preempts{' '}
                  <code>L</code>, calls <code>lock(K)</code>, and blocks — triggering a boost to Prio 99 and a switch
                  back to <code>L</code>.
                </li>
                <li>
                  <strong>Immediate PCP (ICPP):</strong> Every lock <code>K</code> has a pre-declared static{' '}
                  <strong>priority ceiling</strong> <MathFormula tex="C(K)" /> equal to the highest priority of any
                  task that may ever acquire <code>K</code>. The instant <code>L</code> calls <code>lock(K)</code>, its
                  priority jumps to <code>99</code> — so neither <code>M</code> nor <code>H</code> can preempt it
                  mid-critical-section, saving a full context switch!
                </li>
              </ul>
              <p>
                The bottom panels show why avionics systems favor ICPP: an <strong>AB-BA deadlock</strong> (a circular
                wait where two threads acquire locks <code>A</code> and <code>B</code> in opposite orders — formalized
                in Chapter 5) can still occur under PIP, and a task needing <MathFormula tex="k" /> locks can suffer{' '}
                <MathFormula tex="k" /> separate blocking delays (<strong>chained blocking</strong>). On a single core,
                ICPP makes both impossible!
              </p>
            </>
          ),
        },
        {
          id: 'pip-vs-pcp-comparison',
          title: 'Two Protocols to Bound Inversion: PIP vs. PCP',
          subtitle: 'Compare the engineering trade-offs between dynamic Priority Inheritance (Linux rt_mutex) and static Priority Ceiling (avionics / POSIX Priority Protect).',
          tag: 'Protocol Comparison',
          fragments: 1,
          takeaway: 'PIP is dynamic and works without global lock-usage graphs (used in Linux rt_mutex); PCP needs static lock ceilings up front but prevents both deadlocks and chained blocking.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Priority Inheritance Protocol (PIP)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.82rem', color: 'var(--text)' }}>
                    <strong>Rule:</strong> When high-priority <code>H</code> blocks on mutex <code>M</code> owned by{' '}
                    <code>L</code>, raise <code>L</code>’s effective priority to{' '}
                    <MathFormula tex="\max(P(L), P(H))" /> until <code>L</code> unlocks <code>M</code>.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Transitive chain boosting:</strong> If <code>H</code> waits on <code>M1</code> (owned by{' '}
                      <code>T2</code>) and <code>T2</code> waits on <code>M2</code> (owned by <code>L</code>), boost
                      both <code>T2</code> and <code>L</code> to <code>P(H)</code>!
                    </li>
                    <li>
                      <strong>Production adoption:</strong> Linux kernel <code>rt_mutex</code>, user-space Linux
                      priority-inheriting futex (<code>FUTEX_LOCK_PI</code>) and POSIX mutex attribute{' '}
                      <code>PTHREAD_PRIO_INHERIT</code>.
                    </li>
                    <li>
                      <strong>Two remaining flaws:</strong> Does <em>not</em> prevent circular AB-BA deadlocks (Ch. 5),
                      and suffers <strong>chained blocking</strong> (<code>H</code> can block up to{' '}
                      <MathFormula tex="k" /> times across <MathFormula tex="k" /> locks).
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Priority Ceiling Protocol (PCP / Immediate PCP)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.82rem', color: 'var(--text)' }}>
                    <strong>Rule (ICPP / Priority Protect):</strong> Assign every mutex <code>M</code> a static{' '}
                    <strong>ceiling</strong> <MathFormula tex="C(M) = \max\{P(T) \mid T \text{ may lock } M\}" />.
                    Immediately boost any acquirer to <MathFormula tex="C(M)" /> upon <code>lock(M)</code>!
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Single-block guarantee:</strong> A high-priority job can be blocked by at most{' '}
                      <strong>one</strong> lower-priority critical section for its entire execution (eliminates
                      chained blocking!).
                    </li>
                    <li>
                      <strong>Deadlock-free (single CPU):</strong> A task running at <MathFormula tex="C(M)" />{' '}
                      cannot be preempted by any other task that shares <code>M</code> — cycles cannot form!
                    </li>
                    <li>
                      <strong>Trade-off:</strong> Requires knowing the static set of locks per thread ahead of time
                      (great for avionics / POSIX mutex attribute <code>PTHREAD_PRIO_PROTECT</code>; impractical for
                      dynamic plugins).
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['PIP', 'PCP', 'ICPP', 'rt_mutex', 'FUTEX_LOCK_PI', 'chained blocking', 'PTHREAD_PRIO_PROTECT'],
          notes: (
            <>
              <p>
                Sha, Rajkumar, and Lehoczky (1990) formalized both PIP and PCP. In Linux,{' '}
                <code>kernel/locking/rtmutex.c</code> implements transitive PIP using two self-balancing{' '}
                <strong>red-black trees</strong> (<code>rb-tree</code>, <MathFormula tex="O(\log N)" /> insert/delete):
              </p>
              <ul>
                <li>
                  Each <code>rt_mutex</code> keeps a priority-ordered rb-tree (<code>waiters</code>) of threads
                  blocked on that lock.
                </li>
                <li>
                  Each <code>task_struct</code> keeps a priority-ordered rb-tree (<code>pi_waiters</code>) of the
                  highest-priority waiter across <em>all</em> <code>rt_mutex</code>es currently owned by that task.
                </li>
              </ul>
              <p>
                When a thread acquires, blocks on, or releases an <code>rt_mutex</code>, Linux walks the lock-owner
                chain (<code>rt_mutex_adjust_prio_chain()</code>) with bounded lock nesting to propagate priority
                updates and optionally detect circular AB-BA deadlocks (returning Linux’s deadlock error code{' '}
                <code>-EDEADLK</code>).
              </p>
              <Callout kind="invariant" title="Why Immediate PCP (Priority Protect) Is So Elegant">
                Under Immediate PCP (also called POSIX Priority Protect, and generalized by T. P. Baker’s{' '}
                <strong>Stack Resource Policy (SRP)</strong> to multi-unit resources and EDF), if <code>L</code>{' '}
                acquires a lock whose ceiling is <code>P(H)</code>, <code>L</code> immediately runs at{' '}
                <code>P(H)</code>. Consequently, neither <code>M</code> nor <code>H</code> can preempt <code>L</code>{' '}
                mid-critical-section on a uniprocessor — saving an entire context switch compared to PIP!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Priority Inheritance Protocols: An Approach to Real-Time Synchronization',
              authors: 'Lui Sha, Ragunathan Rajkumar & John P. Lehoczky',
              venue: 'IEEE Transactions on Computers',
              year: 1990,
            },
          ],
        },
        {
          id: 'pip-non-ownership-failure',
          title: 'Where Priority Inheritance Breaks: Non-Ownership Waits',
          subtitle: 'Priority inheritance is NOT a universal silver bullet — it requires the kernel to know exactly which thread holds the resource.',
          tag: 'Critical Limitation',
          takeaway: 'PIP only works on owner-tracked mutexes; semaphores, condition variables, IPC queues, and multi-reader locks have no single owner to receive the priority donation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.5rem 0.75rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong>Quick Synchronization Primer (Formalized in Ch. 5):</strong> A <strong>mutex</strong> is an
                exclusive lock with a single recorded <em>owner thread</em> (whoever locks it must unlock it). By
                contrast, <strong>counting semaphores</strong> (an atomic counter incremented/decremented by different
                threads), <strong>condition variables</strong> (sleep until another thread signals an event), and{' '}
                <strong>reader-writer locks</strong> (allowing many concurrent readers) have <em>no single owner</em> —
                so the kernel has no owner pointer to boost!
              </div>
              <PipVsNonOwnerSvg />
            </div>
          ),
          terms: ['non-ownership wait', 'semaphore', 'condition variable', 'rwlock', 'PREEMPT_RT'],
          notes: (
            <>
              <p>
                This is one of the most common production bugs in real-time and low-latency C/C++/Rust services:
                engineers enable <code>PTHREAD_PRIO_INHERIT</code> on a mutex and assume priority inversion is
                solved — yet still hit 50 ms tail-latency spikes!
              </p>
              <p>Why? Because <strong>PIP requires explicit ownership</strong>:</p>
              <ul>
                <li>
                  <strong>Counting Semaphores (<code>sem_wait</code> / <code>sem_post</code>):</strong> A semaphore
                  is an integer counter signaling resource availability. The thread that decrements it is often{' '}
                  <em>not</em> the thread that will increment it. There is no <code>owner</code> field.
                </li>
                <li>
                  <strong>Condition Variables (<code>pthread_cond_wait</code>):</strong> While waiting inside{' '}
                  <code>cond_wait(&amp;cv, &amp;mtx)</code>, the waiter atomically <em>releases</em> <code>mtx</code>{' '}
                  until another thread signals <code>cv</code>! Even if <code>mtx</code> has{' '}
                  <code>PTHREAD_PRIO_INHERIT</code>, the kernel has zero idea which producer thread will eventually
                  produce data and call <code>pthread_cond_signal(&amp;cv)</code>.
                </li>
                <li>
                  <strong>Pipes, Sockets &amp; Ring Buffers:</strong> A high-priority consumer blocked in{' '}
                  <code>read(fd)</code> cannot donate priority to a low-priority producer writing to the other end.
                </li>
                <li>
                  <strong>Reader-Writer Locks (<code>rwlock</code>):</strong> Multiple readers can hold the lock
                  concurrently. Tracking and boosting an unbounded list of readers destroys fast-path scalability —
                  which is why Linux <strong><code>PREEMPT_RT</code></strong> (Linux’s real-time kernel patchset,
                  mainlined in Linux 6.12, that makes nearly all kernel locks preemptible) converts kernel{' '}
                  <code>rwlock_t</code> into a sleeping lock backed by <code>rt_mutex</code> (restricting concurrency
                  to preserve bounded PI!).
                </li>
              </ul>
              <Callout kind="production" title="Real-Time Engineering Rule of Thumb">
                In hard/soft real-time pipelines (audio DSP, robotics, trading engines), never block a high-priority
                thread on a low-priority producer via a condition variable or semaphore. Use{' '}
                <strong>wait-free / lock-free SPSC ring buffers</strong> (a Single-Producer Single-Consumer circular
                array coordinated solely via atomic head/tail indices so the real-time consumer never sleeps on a lock),
                or raise the producer’s priority / assign it its own <code>SCHED_DEADLINE</code> reservation (covered
                next in §3.2.3).
              </Callout>
            </>
          ),
        },
        {
          id: 'priority-inversion-check',
          title: 'Retrieval Check: Why Did PTHREAD_PRIO_INHERIT Fail?',
          subtitle: 'Spot the exact synchronization boundary where priority inheritance stops working.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A real-time audio thread H (SCHED_FIFO prio 90) consumes audio frames from a bounded queue shared with a low-priority disk decoder thread L (SCHED_OTHER). The queue is protected by a mutex configured with PTHREAD_PRIO_INHERIT and a POSIX condition variable cv. When the queue is empty, H calls pthread_cond_wait(&cv, &mtx). Meanwhile, several SCHED_FIFO prio 50 worker threads saturate the CPU."
              prompt="Why does H still experience unbounded audio dropouts even though mtx has PTHREAD_PRIO_INHERIT enabled?"
              options={[
                {
                  id: 'a',
                  label: 'pthread_cond_wait() releases mtx and sleeps on cv (no owner thread), so PI cannot boost L above prio 50',
                  detail: 'Condition variables are non-ownership signaling primitives',
                },
                {
                  id: 'b',
                  label: 'PTHREAD_PRIO_INHERIT only boosts priorities within SCHED_OTHER and ignores SCHED_FIFO threads',
                  detail: 'Linux FUTEX_LOCK_PI boosts across scheduling classes (SCHED_OTHER owners inherit SCHED_FIFO priority)',
                },
                {
                  id: 'c',
                  label: 'Priority inheritance only activates when two contending threads share identical static priorities',
                  detail: 'PIP is specifically designed for differing priorities',
                },
                {
                  id: 'd',
                  label: 'Linux mutexes disable hardware interrupts while locked, starving the disk decoder’s I/O completions',
                  detail: 'User-space futex/pthread mutexes never disable hardware interrupts',
                },
              ]}
              correctId="a"
              explanation="When H enters pthread_cond_wait(&cv, &mtx), it atomically releases mtx and sleeps on the condition variable's wait queue. At that instant, L does not hold mtx — L is trying to read from disk and produce a frame before calling pthread_cond_signal(&cv). Because a condition variable has no owner, Linux cannot know that L is the thread responsible for waking H, so the prio 50 workers preempt L indefinitely and H misses its audio deadline!"
            />
          ),
          terms: ['pthread_cond_wait', 'PTHREAD_PRIO_INHERIT', 'non-ownership wait'],
          notes: (
            <p>
              Note that Linux <code>FUTEX_LOCK_PI</code> <em>does</em> support cross-class priority inheritance
              (a <code>SCHED_OTHER</code> owner holding a PI mutex <em>will</em> temporarily inherit a blocked{' '}
              <code>SCHED_FIFO</code> waiter’s priority). The failure here is purely architectural: waiting for{' '}
              <em>data</em> via a condition variable has no ownership edge for the kernel to traverse.
            </p>
          ),
        },
      ],
    },
    {
      id: 'rms-edf-dhall-deadline',
      number: '3.2.3',
      title: 'Real-Time Theory: RMS (ln 2), EDF (U ≤ 1), Dhall Effect & SCHED_DEADLINE',
      depth: 'mechanism',
      summary:
        'Master the formal Liu & Layland schedulability bounds for RMS and EDF, see why multiprocessor Global EDF collapses under the Dhall effect, and inspect Linux SCHED_DEADLINE with CBS.',
      prerequisites: ['Section 3.2.2 (Priority Protocols)'],
      terms: [
        'periodic task',
        'WCET',
        'RMS',
        'Rate-Monotonic Scheduling',
        'Liu & Layland bound',
        'EDF',
        'Earliest Deadline First',
        'domino effect',
        'Dhall effect',
        'SCHED_DEADLINE',
        'CBS',
        'Constant Bandwidth Server',
      ],
      slides: [
        {
          id: 'rt-taxonomy-and-periodic-model',
          title: 'Hard vs. Firm vs. Soft Real-Time & The Periodic Task Model',
          subtitle: 'Real-time computing is NOT about being "fast" — it is about proving mathematically that every job finishes before its deadline.',
          tag: 'Foundational Model',
          takeaway: 'Real-time guarantees rest on characterizing every periodic task by its Worst-Case Execution Time C_i, period T_i, and deadline D_i — then proving schedulability from the critical instant.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PeriodicTaskModelSvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Hard Real-Time</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Zero misses tolerated:</strong> a single late result is a total system failure (e.g.,
                    flight-control loops, airbags, pacemaker actuation). Requires deterministic{' '}
                    <strong>WCET</strong> (Worst-Case Execution Time) proofs.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Firm Real-Time</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Late result = zero value:</strong> occasional misses are survivable, but stale work is
                    discarded immediately (e.g., live video frames, <strong>HFT</strong> [High-Frequency Trading]
                    market-data quotes).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Soft Real-Time</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Degraded quality:</strong> utility decays smoothly after the deadline (e.g., interactive UI,
                    audio <strong>DSP</strong> [Digital Signal Processing] buffering, web RPC{' '}
                    <strong>SLOs</strong> [Service Level Objectives]).
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['hard real-time', 'firm real-time', 'soft real-time', 'periodic task', 'WCET', 'implicit deadline', 'critical instant', 'harmonic periods'],
          notes: (
            <>
              <p>
                Before deriving real-time bounds, nail down five canonical terms:
              </p>
              <ul>
                <li>
                  <strong>Worst-Case Execution Time (WCET, <MathFormula tex="C_i" />):</strong> The upper bound on how
                  long one job of task <MathFormula tex="\tau_i" /> can execute on a dedicated core (accounting for
                  worst-case cache misses and branches).
                </li>
                <li>
                  <strong>Period (<MathFormula tex="T_i" />) &amp; Implicit Deadline (<MathFormula tex="D_i = T_i" />):</strong>{' '}
                  A new job arrives every <MathFormula tex="T_i" /> time units and must finish before the next release
                  at <MathFormula tex="T_i" />. Its CPU utilization is <MathFormula tex="u_i = C_i / T_i" />.
                </li>
                <li>
                  <strong>Critical Instant:</strong> Releasing task <MathFormula tex="\tau_i" /> simultaneously with all
                  higher-priority tasks (typically modeled at <MathFormula tex="t = 0" />) — proved by Liu &amp;
                  Layland (1973) to produce the worst-case response time under fixed-priority scheduling.
                </li>
                <li>
                  <strong>Harmonic Periods:</strong> Every period is an integer multiple of shorter periods (e.g.,{' '}
                  <code>5 ms, 10 ms, 20 ms</code>) — letting tasks pack cleanly with zero wasted slack.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'rms-vs-edf-worked-gantt',
          title: 'Worked Gantt: RMS vs. EDF & The Overload Domino Effect',
          subtitle: 'Watch static Rate-Monotonic Scheduling miss a deadline at 97.1% utilization while dynamic Earliest Deadline First succeeds — and see how EDF collapses when U > 1.',
          tag: 'Worked Example',
          takeaway: 'EDF reaches 100% single-CPU utilization by dynamically prioritizing whichever job is closest to its deadline, but transient overload (U > 1) can trigger an EDF domino cascade across every task.',
          visual: <RmsVsEdfGanttSvg />,
          terms: ['RMS', 'EDF', 'deadline miss', 'domino effect', 'overload'],
          notes: (
            <>
              <p>
                Trace the critical decision at <MathFormula tex="t = 5" /> in the top two timelines for{' '}
                <MathFormula tex="\tau_1 = (2, 5)" /> and <MathFormula tex="\tau_2 = (4, 7)" /> (total utilization{' '}
                <MathFormula tex="U = 2/5 + 4/7 \approx 0.971" />):
              </p>
              <ul>
                <li>
                  <strong>Under RMS (Static Priority):</strong> Because <MathFormula tex="T_1 = 5 < T_2 = 7" />,{' '}
                  <MathFormula tex="\tau_1" /> <em>always</em> preempts <MathFormula tex="\tau_2" />. When{' '}
                  <MathFormula tex="\tau_1" />’s second job arrives at <MathFormula tex="t=5" /> (even though its
                  deadline isn’t until <MathFormula tex="t=10" />!), it kicks <MathFormula tex="\tau_2" /> off the CPU
                  with 1 unit left — causing <MathFormula tex="\tau_2" /> to miss its <MathFormula tex="t=7" /> deadline!
                </li>
                <li>
                  <strong>Under EDF (Dynamic Priority):</strong> At <MathFormula tex="t=5" />, EDF compares absolute
                  deadlines: <MathFormula tex="\tau_2" />’s deadline (<MathFormula tex="d=7" />) is earlier than{' '}
                  <MathFormula tex="\tau_1" />’s new job (<MathFormula tex="d=10" />). So <MathFormula tex="\tau_2" />{' '}
                  finishes at <MathFormula tex="t=6" />, and <MathFormula tex="\tau_1" /> still finishes comfortably at{' '}
                  <MathFormula tex="t=8 < 10" />!
                </li>
              </ul>
              <p>
                <strong>The dark side of pure EDF (bottom panel):</strong> If an unexpected burst pushes{' '}
                <MathFormula tex="U > 1" />, pure EDF keeps spending CPU on a job whose deadline is already doomed,
                causing every subsequent job to miss in a <strong>domino cascade</strong>. Static RMS degrades
                predictably: high-rate critical tasks still meet every deadline while only the lowest-priority task drops.
              </p>
            </>
          ),
        },
        {
          id: 'rms-edf-derivation',
          title: 'Worked Derivation: Liu & Layland RMS (ln 2) vs. EDF (U ≤ 1)',
          subtitle: 'Formalize implicit-deadline (D_i = T_i) schedulability bounds for RMS vs. EDF — and see what changes for constrained deadlines (D_i < T_i).',
          tag: 'Hard Real-Time Math',
          takeaway: 'For implicit deadlines (D_i = T_i) on one CPU, RMS guarantees U ≤ n(2^(1/n)−1) → ln 2 ≈ 69.3% while EDF reaches U ≤ 100%; for constrained deadlines (D_i < T_i), DMS is static-optimal and EDF needs Baruah’s dbf(t) ≤ t.',
          visual: (
            <Derivation
              title="Liu & Layland (1973) Implicit-Deadline Bounds & Constrained-Deadline Extensions"
              steps={[
                {
                  label: 'Necessary utilization condition for n periodic tasks τ_i = (C_i, T_i) on 1 CPU',
                  tex: 'U = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le 1 \\quad (\\text{assuming implicit deadlines } D_i = T_i)',
                  note: 'If total demand U exceeds 1.0, no single-CPU scheduler can meet all deadlines over time.',
                },
                {
                  label: 'Rate-Monotonic Scheduling (RMS): optimal static priority when D_i = T_i',
                  tex: 'T_1 < T_2 < \\dots < T_n \\implies P(\\tau_1) > P(\\tau_2) > \\dots > P(\\tau_n) \\quad (D_i = T_i)',
                  note: 'Liu & Layland proved RMS is optimal among ALL static-priority policies for implicit deadlines (D_i = T_i): if any fixed priority assignment can schedule a task set from the critical instant, RMS can.',
                },
                {
                  label: 'Liu & Layland RMS sufficient utilization bound (D_i = T_i, as n → ∞)',
                  tex: 'U = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n\\left(2^{1/n} - 1\\right) \\xrightarrow{n \\to \\infty} \\ln 2 \\approx 0.6931',
                  note: 'For n=1: 1.000; n=2: 0.828; n=3: 0.780; n→∞: 69.3%. This bound is SUFFICIENT, not necessary: harmonic periods (e.g., T₂ = 2T₁) reach U = 100% under RMS! Exact testing uses Response-Time Analysis (RTA — iterative fixed-point calculation of worst-case job completion time, in notes).',
                },
                {
                  label: 'Earliest Deadline First (EDF): optimal dynamic priority (U ≤ 1 iff D_i = T_i)',
                  tex: '\\text{For } D_i = T_i: \\quad \\text{EDF schedulable} \\iff U = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le 1',
                  note: 'Always run the ready job with the earliest absolute deadline d_i. Necessary AND sufficient ONLY when D_i = T_i — reaching 100% CPU utilization (as in our (2,5) + (4,7) Gantt!).',
                },
                {
                  label: 'Constrained deadlines (D_i < T_i): DMS (static) & EDF Processor Demand Criterion',
                  tex: '\\text{DMS: } D_i < D_j \\implies P_i > P_j \\qquad \\text{EDF: } \\text{dbf}(t) = \\sum_{i=1}^{n} \\max\\!\\left(0, \\left\\lfloor \\frac{t + T_i - D_i}{T_i} \\right\\rfloor\\right) C_i \\le t \\;\\; \\forall t > 0',
                  note: 'When D_i < T_i, RMS is no longer static-optimal — Deadline-Monotonic Scheduling (DMS, Leung & Whitehead 1982) is optimal (verified via Response-Time Analysis [RTA]: R_i ≤ D_i). For EDF, U ≤ 1 is insufficient: Baruah et al. (1990) prove exact schedulability iff cumulative demand dbf(t) ≤ t at all deadlines up to the busy period.',
                },
              ]}
            />
          ),
          terms: ['Liu & Layland', 'RMS', 'ln 2', 'EDF', 'implicit deadline', 'constrained deadline', 'DMS', 'Processor Demand Criterion', 'Response-Time Analysis', 'hp(i)', 'fixed-point iteration'],
          notes: (
            <>
              <p>
                A classic interview and grad-exam trap: engineers often claim <em>“RMS fails whenever U &gt; 69.3%.”</em>{' '}
                <strong>False!</strong> <MathFormula tex="U \le n(2^{1/n} - 1)" /> is a <strong>sufficient</strong>{' '}
                (worst-case non-harmonic) bound. Consider two harmonic tasks: <MathFormula tex="\tau_1 = (1, 2)" />{' '}
                and <MathFormula tex="\tau_2 = (2, 4)" />. Total utilization is{' '}
                <MathFormula tex="0.5 + 0.5 = 1.00 > 0.828" />, yet RMS schedules both cleanly with zero missed
                deadlines!
              </p>
              <p>
                To test <strong>exact</strong> RMS schedulability when <MathFormula tex="n(2^{1/n}-1) < U \le 1" />, let{' '}
                <MathFormula tex="hp(i) = \{j \mid P(\tau_j) > P(\tau_i)\}" /> denote the set of tasks with{' '}
                <strong>strictly higher static priority</strong> than task <MathFormula tex="\tau_i" />. Compute task{' '}
                <MathFormula tex="i" />’s worst-case response time <MathFormula tex="R_i" /> from the critical instant
                by <strong>fixed-point iteration</strong> (repeatedly plugging the previous estimate back into the
                right-hand side until it converges; Joseph &amp; Pandya 1986):
              </p>
              <MathFormula
                tex="R_i^{(k+1)} = C_i + \sum_{j \in hp(i)} \left\lceil \frac{R_i^{(k)}}{T_j} \right\rceil C_j"
                display
              />
              <p>
                Start at <MathFormula tex="R_i^{(0)} = C_i" /> and iterate until{' '}
                <MathFormula tex="R_i^{(k+1)} = R_i^{(k)}" /> (or <MathFormula tex="R_i^{(k+1)} > D_i" />). Task{' '}
                <MathFormula tex="i" /> is schedulable iff its converged response time satisfies{' '}
                <MathFormula tex="R_i \le D_i" />! For our previous Gantt <MathFormula tex="\tau_1=(2,5), \tau_2=(4,7)" />:
                <MathFormula tex="R_2^{(0)}=4 \to 4 + \lceil 4/5 \rceil \cdot 2 = 6 \to 4 + \lceil 6/5 \rceil \cdot 2 = 8 > 7" />{' '}
                — algebraically predicting the exact miss at <MathFormula tex="t=7" />!
              </p>
            </>
          ),
          references: [
            {
              label: 'Scheduling Algorithms for Multiprogramming in a Hard-Real-Time Environment',
              authors: 'C. L. Liu & James W. Layland',
              venue: 'Journal of the ACM (JACM)',
              year: 1973,
            },
            {
              label: 'Finding Response Times in a Real-Time System',
              authors: 'Mathai Joseph & Paritosh Pandya',
              venue: 'The Computer Journal',
              year: 1986,
            },
            {
              label: 'On the Complexity of Fixed-Priority Scheduling of Periodic, Real-Time Tasks',
              authors: 'Joseph Y.-T. Leung & Jennifer Whitehead',
              venue: 'Performance Evaluation',
              year: 1982,
              note: 'Proves Deadline-Monotonic Scheduling (DMS) optimality when D_i ≤ T_i.',
            },
            {
              label: 'Preemptively Scheduling Hard-Real-Time Sporadic Tasks on One Processor',
              authors: 'Sanjoy K. Baruah, Aloysius K. Mok & Louis E. Rosier',
              venue: 'IEEE RTSS',
              year: 1990,
              note: 'Establishes the EDF Processor Demand Criterion dbf(t) ≤ t for D_i < T_i.',
            },
          ],
        },
        {
          id: 'dhall-effect-multiprocessor-edf',
          title: 'The Multiprocessor Dhall Effect: Global vs. Partitioned EDF',
          subtitle: 'Single-CPU EDF optimality shatters on multi-core hardware — two tiny light tasks can gang up on one heavy task and trigger a miss at barely 1/m capacity.',
          tag: 'Multiprocessor Real-Time',
          takeaway: 'Global EDF can miss deadlines on m cores at total utilization barely above 1.0 (the Dhall effect); Partitioned EDF (via Linux cpusets) or heavy-task boosting (EDF-US) restores high utilization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DhallEffectGanttSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Global EDF Collapses (Dhall &amp; Liu, 1978)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    On <MathFormula tex="m" /> cores, <MathFormula tex="m" /> light tasks <MathFormula tex="(2\varepsilon, 1)" />{' '}
                    have earlier deadlines than 1 heavy task <MathFormula tex="(1, 1+\varepsilon)" />, occupying every
                    core until <MathFormula tex="2\varepsilon" /> so the heavy task finishes late at{' '}
                    <MathFormula tex="1+2\varepsilon" /> — even as total <MathFormula tex="U \to 1.0" />!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Two Production Fixes: Partitioning &amp; EDF-US
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Partitioned EDF:</strong> pin tasks to disjoint CPU sets (Linux <code>cpusets</code>) and
                    run single-core EDF per core (zero migration cost). <strong>EDF-US</strong> (Utilization
                    Separation): boost any heavy task with <MathFormula tex="u_i > 0.5" /> to highest priority.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['Dhall effect', 'Global EDF', 'Partitioned EDF', 'cpusets', 'EDF-US'],
          notes: (
            <>
              <p>
                The <strong>Dhall effect</strong> teaches a profound systems lesson: <em>an optimal single-core
                algorithm is NOT optimal on multi-core</em>! Under Global EDF, zero missed deadlines are guaranteed
                only if total utilization stays below <MathFormula tex="m - (m - 1) u_{\max}" /> (Goossens, Funk &amp;
                Baruah 2003), where <MathFormula tex="u_{\max} = \max_i (C_i / T_i)" />. Whenever any single task has{' '}
                <MathFormula tex="u_{\max} \to 1" />, that safe bound collapses all the way down to{' '}
                <MathFormula tex="1.0" /> regardless of how many cores you buy!
              </p>
              <p>
                In Linux, <strong><code>cpusets</code></strong> (a cgroup mechanism that binds groups of processes to
                dedicated subsets of physical cores) let operators switch from Global EDF to{' '}
                <strong>Partitioned EDF</strong> — eliminating both Dhall anomalies and cross-core L1/L2 cache
                migrations, while achieving exact <MathFormula tex="U \le 1" /> schedulability on every core (subject
                only to bin-packing tasks onto cores, which guarantees at least 50% worst-case and typically 80–95%+
                real-world utilization).
              </p>
            </>
          ),
          references: [
            {
              label: 'On a Real-Time Scheduling Problem',
              authors: 'Sudarshan K. Dhall & C. L. Liu',
              venue: 'Operations Research',
              year: 1978,
            },
            {
              label: 'Priority-Driven Scheduling of Periodic Task Systems on Multiprocessors',
              authors: 'Joël Goossens, Shelby Funk & Sanjoy Baruah',
              venue: 'Real-Time Systems',
              year: 2003,
            },
          ],
        },
        {
          id: 'dhall-effect-and-sched-deadline',
          title: 'Linux SCHED_DEADLINE & Constant Bandwidth Server (CBS)',
          subtitle: 'How Linux combines EDF with hard budget enforcement and deadline postponement to cure EDF’s overload domino effect.',
          tag: 'Linux RT Internals',
          fragments: 1,
          takeaway: 'Linux SCHED_DEADLINE pairs admission control (∑Q/P ≤ 0.95m) with CBS throttling (q=0 ⇒ throttle & d ← d + P) so a runaway thread can never break another real-time task’s deadline.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CbsMechanismSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Reservation API &amp; Admission Control
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Configured via <code>sched_setattr()</code> with tuple{' '}
                      <code>(runtime Q, deadline D, period P)</code> (<MathFormula tex="Q \le D \le P" />). Kernel
                      rejects admission if <MathFormula tex="\sum Q_i / P_i > 0.95 m" />, guaranteeing headroom for
                      housekeeping and preventing overload.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      CBS Rule, GRUB Reclamation &amp; DL Servers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When remaining budget <MathFormula tex="q" /> hits 0, CBS throttles the task and postpones its
                      deadline <MathFormula tex="d \leftarrow d + P" />. <strong>GRUB</strong> (Greedy Reclamation of
                      Unused Bandwidth) safely lends spare budget from tasks finishing early; Linux 6.12{' '}
                      <strong>DL Servers</strong> reserve a tiny deadline slice for normal fair-class tasks (§3.3) so{' '}
                      <code>SCHED_FIFO</code> can never starve them!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['SCHED_DEADLINE', 'CBS', 'Constant Bandwidth Server', 'admission control', 'temporal isolation', 'GRUB', 'DL Servers'],
          notes: (
            <>
              <p>
                Merged in <strong>Linux 3.14</strong>, <code>SCHED_DEADLINE</code> sits at the top of Linux’s
                user-facing scheduling-class hierarchy (above both <code>SCHED_FIFO/RR</code> and fair-class{' '}
                <code>SCHED_OTHER</code>). Walk the CBS timeline in the diagram above step by step:
              </p>
              <ol>
                <li>
                  <strong><code>0 → 2 ms</code> (<code>Task A</code> runs):</strong> Runaway <code>Task A</code>{' '}
                  (<MathFormula tex="Q=2, D=5, P=5" />) executes in an infinite loop, draining its budget from{' '}
                  <code>q = 2 ms</code> down to <code>0 ms</code>.
                </li>
                <li>
                  <strong><code>2 → 5 ms</code> (<code>Task A</code> throttled; <code>Task B</code> runs):</strong>{' '}
                  The instant <MathFormula tex="q = 0" />, CBS <strong>throttles</strong> <code>Task A</code> and
                  postpones its virtual deadline (<MathFormula tex="d \leftarrow d + P" />, from <code>5 → 10 ms</code>).
                  Peer <code>Task B</code> (<MathFormula tex="Q=2, D=5, P=5" />) now runs uninterrupted from{' '}
                  <code>t = 2 → 4 ms</code> and completes safely ahead of <code>t = 5 ms</code>, leaving{' '}
                  <code>4 → 5 ms</code> for normal tasks.
                </li>
                <li>
                  <strong><code>t = 5 ms</code> (Replenishment):</strong> At the period boundary, <code>Task A</code>{' '}
                  receives a fresh <code>2 ms</code> budget, runs <code>5 → 7 ms</code>, and is throttled again —
                  enforcing strict <strong>temporal isolation</strong> without ever triggering an EDF domino cascade!
                </li>
              </ol>
              <Callout kind="production" title="Bypassing the Scheduler: HFT & Ultra-Low-Latency Kernel Isolation">
                High-frequency trading (HFT) engines, telecom packet processors, and industrial robotics cannot
                tolerate even a 15 µs timer-tick interrupt or stray kernel daemon preemption. Production latency
                engineering strips the OS scheduler out of dedicated cores completely:
                <ul>
                  <li>
                    <code>isolcpus=managed_irq,domain,2-7</code> — removes cores 2–7 from normal SMP load balancing and
                    steers <strong>managed IRQs</strong> (kernel-managed hardware device interrupts) onto housekeeping
                    cores 0–1.
                  </li>
                  <li>
                    <code>nohz_full=2-7</code> — enables adaptive-ticks mode, suppressing periodic scheduler timer
                    interrupts whenever only one runnable thread occupies an isolated core.
                  </li>
                  <li>
                    <code>rcu_nocbs=2-7</code> — offloads <strong>RCU</strong> (Read-Copy-Update, Linux’s lock-free
                    deferred memory-reclamation mechanism) callbacks onto housekeeping cores so isolated cores never
                    pause for garbage collection.
                  </li>
                </ul>
                Pinning each busy-polling engine thread to its dedicated core with <code>sched_setaffinity()</code>{' '}
                (under <code>SCHED_FIFO</code> or <code>SCHED_DEADLINE</code>) yields sub-microsecond p99.99 jitter.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Integrating Multimedia Applications in Hard Real-Time Systems (CBS)',
              authors: 'Luca Abeni & Giorgio Buttazzo',
              venue: 'IEEE Real-Time Systems Symposium (RTSS)',
              year: 1998,
            },
            {
              label: 'Deadline Scheduling in the Linux Kernel',
              authors: 'Juri Lelli, Claudio Scordino, Luca Abeni & Dario Faggioli',
              venue: 'Software: Practice and Experience',
              year: 2016,
            },
          ],
        },
        {
          id: 'realtime-scheduling-check',
          title: 'Retrieval Check: RMS vs. EDF & SCHED_DEADLINE CBS Isolation',
          subtitle: 'Verify your mastery of real-time schedulability bounds and Constant Bandwidth Server throttling.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="On a single Linux core running SCHED_DEADLINE with Constant Bandwidth Server (CBS), two tasks are admitted: Task A (Q=2 ms, D=5 ms, P=5 ms) and Task B (Q=2 ms, D=5 ms, P=5 ms) — total U = 0.80. Suddenly, a software bug causes Task A to enter an infinite loop consuming 100% CPU."
              prompt="What happens to Task A and peer Task B under Linux SCHED_DEADLINE (CBS), and why does this differ from pure unthrottled EDF?"
              options={[
                {
                  id: 'a',
                  label: 'After 2 ms Task A’s budget hits 0, so CBS throttles Task A and postpones its deadline d ← d + 5 ms until the next period — Task B runs cleanly and meets every deadline',
                  detail: 'CBS enforces strict temporal isolation and eliminates EDF’s overload domino effect',
                },
                {
                  id: 'b',
                  label: 'Task A triggers an EDF domino cascade causing both Task A and Task B to miss all subsequent deadlines until the watchdog reboots the host',
                  detail: 'That is the failure mode of unthrottled EDF, which CBS specifically prevents',
                },
                {
                  id: 'c',
                  label: 'Because U = 0.80 exceeds ln 2 ≈ 0.693, SCHED_DEADLINE rejects admission of Task B before either task can start',
                  detail: 'ln 2 is the sufficient bound for static RMS, not EDF/SCHED_DEADLINE (which admits up to 95% per core)',
                },
                {
                  id: 'd',
                  label: 'Task A automatically drops down into SCHED_OTHER permanently and loses its real-time reservation forever',
                  detail: 'CBS replenishes Task A’s 2 ms budget at every period boundary P = 5 ms',
                },
              ]}
              correctId="a"
              explanation="Linux SCHED_DEADLINE wraps EDF inside a Constant Bandwidth Server (CBS). The instant Task A consumes its 2 ms runtime budget Q, the kernel throttles Task A and postpones its virtual deadline by one period (d ← d + P) until replenishment at t = 5 ms. Peer Task B therefore still receives its guaranteed 2 ms slice before t = 5 ms — completely neutralizing pure EDF's overload domino cascade!"
            />
          ),
          terms: ['SCHED_DEADLINE', 'CBS', 'temporal isolation', 'EDF', 'domino effect'],
          notes: (
            <p>
              Notice how this question tests three real-time invariants simultaneously: (1) EDF admits tasks up to{' '}
              <MathFormula tex="U \le 1" /> (Linux caps at 0.95 for safety), not RMS’s <MathFormula tex="\ln 2" />;
              (2) CBS throttling + deadline postponement bounds misbehaving tasks cleanly; and (3) replenishment at
              period boundaries lets recovered tasks continue running without starving peers.
            </p>
          ),
        },
      ],
    },
  ],
};
