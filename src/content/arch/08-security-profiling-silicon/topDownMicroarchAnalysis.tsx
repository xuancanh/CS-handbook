import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { TopDownTmaLab } from './labs/TopDownTmaLab';

function PipelineBoundaryAndWorkedMathSvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 820 182"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="Horizontal out-of-order CPU pipeline diagram locating the Allocation and Rename chokepoint dividing Frontend from Backend"
      >
        <defs>
          <marker id="pipeArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
          </marker>
        </defs>

        {/* Frontend Region */}
        <rect x="12" y="10" width="322" height="158" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
        <text x="173" y="30" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--purple)">
          FRONTEND (Instruction Supply)
        </text>

        <rect x="24" y="42" width="90" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
        <text x="69" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Fetch</text>
        <text x="69" y="75" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">L1i · iTLB</text>
        <text x="69" y="88" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">BTB / TAGE</text>

        <path d="M 114 71 L 128 71" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#pipeArrow)" />

        <rect x="130" y="42" width="98" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
        <text x="179" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Decode / DSB</text>
        <text x="179" y="75" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">x86 Decoders</text>
        <text x="179" y="88" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">µop Cache</text>

        <path d="M 228 71 L 242 71" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#pipeArrow)" />

        <rect x="244" y="42" width="78" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
        <text x="283" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">IDQ</text>
        <text x="283" y="75" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Instruction</text>
        <text x="283" y="88" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Decode Queue</text>

        <text x="173" y="122" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
          Empty slot when Backend is ready →
        </text>
        <text x="173" y="138" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
          Frontend Bound (IDQ_UOPS_NOT_DELIVERED)
        </text>
        <text x="173" y="154" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
          L1i / iTLB / BTB misses or decode stalls
        </text>

        {/* Allocation / Rename Chokepoint */}
        <path d="M 334 71 L 352 71" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#pipeArrow)" />
        <rect x="354" y="10" width="114" height="158" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
        <text x="411" y="34" textAnchor="middle" fontSize="10.4" fontWeight="800" fill="var(--accent)">
          ALLOCATE /
        </text>
        <text x="411" y="48" textAnchor="middle" fontSize="10.4" fontWeight="800" fill="var(--accent)">
          RENAME
        </text>
        <text x="411" y="66" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
          W = 4 slots/cyc
        </text>
        <rect x="366" y="76" width="90" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="411" y="92" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">Slot 0: µop</text>
        <text x="411" y="104" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">Slot 1: µop</text>
        <text x="411" y="116" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">Slot 2–3: stall</text>
        <text x="411" y="144" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
          TMA Measures
        </text>
        <text x="411" y="157" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
          Every Slot Here!
        </text>
        <path d="M 468 71 L 486 71" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#pipeArrow)" />

        {/* Backend Region */}
        <rect x="488" y="10" width="320" height="158" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
        <text x="648" y="30" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--warn)">
          BACKEND (OOO Execution &amp; Memory)
        </text>

        <rect x="500" y="42" width="92" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
        <text x="546" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">ROB / RS</text>
        <text x="546" y="75" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Reorder Buf</text>
        <text x="546" y="88" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Scheduler / LSQ</text>

        <path d="M 592 71 L 606 71" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#pipeArrow)" />

        <rect x="608" y="42" width="90" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
        <text x="653" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Exec Ports</text>
        <text x="653" y="75" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">ALU / FMA</text>
        <text x="653" y="88" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">SIMD / Div</text>

        <path d="M 698 71 L 712 71" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#pipeArrow)" />

        <rect x="714" y="42" width="82" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
        <text x="755" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Memory</text>
        <text x="755" y="75" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">L1d / L2 / L3</text>
        <text x="755" y="88" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">dTLB / DRAM</text>

        <text x="648" y="122" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
          ROB/RS/LSQ full blocks Allocate →
        </text>
        <text x="648" y="138" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--warn)">
          Backend Bound = 100% − (Ret + Bad + FE)
        </text>
        <text x="648" y="154" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
          Complement captures overlapping OOO stalls
        </text>
      </svg>

      {/* Worked 4,000-slot numerical example */}
      <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.4rem' }}>
          <div className="panel-box-title" style={{ margin: 0 }}>
            Worked Numerical Example: 4-Wide Core × 1,000 Cycles = 4,000 Pipeline Slots
          </div>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Retiring + Bad Spec + Frontend + Backend = 100%
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '0.45rem',
          }}
        >
          {[
            {
              title: '1. Retiring = 25%',
              formula: '1,000 / 4,000',
              detail: 'UOPS_RETIRED = 1,000 committed µops',
              tone: 'var(--ok)',
            },
            {
              title: '2. Bad Spec = 10%',
              formula: '(1,240 − 1,000 + 4×40) / 4,000',
              detail: '240 squashed + 160 recovery slots (40 cyc)',
              tone: 'var(--danger)',
            },
            {
              title: '3. Frontend = 15%',
              formula: '600 / 4,000',
              detail: 'IDQ_UOPS_NOT_DELIVERED = 600 empty slots',
              tone: 'var(--purple)',
            },
            {
              title: '4. Backend = 50%',
              formula: '100% − (25 + 10 + 15)%',
              detail: '2,000 slots lost to ROB/RS/Memory stalls',
              tone: 'var(--warn)',
            },
          ].map((card) => (
            <div
              key={card.title}
              style={{
                padding: '0.42rem 0.55rem',
                borderRadius: 'var(--radius-xs)',
                border: '1px solid var(--border)',
                borderTop: `2.5px solid ${card.tone}`,
                background: 'var(--bg-subtle)',
              }}
            >
              <div style={{ fontSize: '0.76rem', fontWeight: 750, color: card.tone }}>{card.title}</div>
              <div className="mono" style={{ fontSize: '0.71rem', fontWeight: 650, color: 'var(--text)', marginTop: '0.15rem' }}>
                {card.formula}
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.12rem', lineHeight: 1.35 }}>
                {card.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TmaSlotDecisionTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 310"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Yasin Top-Down Microarchitecture Analysis decision tree classifying every pipeline issue slot into Retiring, Bad Speculation, Frontend Bound, or Backend Bound"
    >
      <defs>
        <marker id="tmaArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Root node */}
      <rect x="235" y="10" width="350" height="44" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="410" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Every Pipeline Issue Slot (Issue_Width × Cycles)
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e.g., 4–6 µop slots/cycle at Rename/Allocate boundary
      </text>

      {/* Level 1 Split */}
      <path d="M 330 54 L 210 88" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#tmaArrow)" />
      <path d="M 490 54 L 610 88" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#tmaArrow)" />

      <text x="235" y="72" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--ok)">
        µop Issued (Slot Filled)
      </text>
      <text x="585" y="72" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--warn)">
        No µop Issued (Bubble)
      </text>

      {/* Sub-decision Left */}
      <rect x="95" y="90" width="230" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="210" y="112" textAnchor="middle" fontSize="10.8" fontWeight="650" fill="var(--text)">
        Did the issued µop Retire?
      </text>

      {/* Sub-decision Right */}
      <rect x="495" y="90" width="230" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="610" y="112" textAnchor="middle" fontSize="10.8" fontWeight="650" fill="var(--text)">
        Was Backend Stalled (ROB/RS Full)?
      </text>

      {/* Arrows to 4 L1 Buckets */}
      <path d="M 150 126 L 105 162" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#tmaArrow)" />
      <path d="M 270 126 L 310 162" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#tmaArrow)" />
      <path d="M 550 126 L 510 162" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#tmaArrow)" />
      <path d="M 670 126 L 710 162" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#tmaArrow)" />

      <text x="108" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">YES</text>
      <text x="307" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">NO</text>
      <text x="513" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">NO</text>
      <text x="708" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">YES</text>

      {/* Bucket 1: Retiring */}
      <rect x="14" y="166" width="184" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="106" y="186" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--ok)">
        1. Retiring
      </text>
      <text x="106" y="203" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Useful work committed
      </text>
      <text x="106" y="216" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Light Ops vs. Heavy Ops
      </text>

      {/* Bucket 2: Bad Speculation */}
      <rect x="216" y="166" width="184" height="58" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="308" y="186" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--danger)">
        2. Bad Speculation
      </text>
      <text x="308" y="203" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Squashed + recovery slots
      </text>
      <text x="308" y="216" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Branch Miss / Mach. Clears
      </text>

      {/* Bucket 3: Frontend Bound */}
      <rect x="418" y="166" width="184" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="510" y="186" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--purple)">
        3. Frontend Bound
      </text>
      <text x="510" y="203" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Undersupply of µops
      </text>
      <text x="510" y="216" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fetch Latency vs. BW
      </text>

      {/* Bucket 4: Backend Bound */}
      <rect x="620" y="166" width="186" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="713" y="186" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--warn)">
        4. Backend Bound
      </text>
      <text x="713" y="203" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Execution / Memory stalls
      </text>
      <text x="713" y="216" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Memory Bound vs. Core
      </text>

      {/* Level 2 Drilldown Row */}
      <path d="M 510 224 L 510 246" fill="none" stroke="var(--purple)" strokeWidth="1.4" markerEnd="url(#tmaArrow)" />
      <path d="M 675 224 L 642 246" fill="none" stroke="var(--warn)" strokeWidth="1.4" markerEnd="url(#tmaArrow)" />
      <path d="M 750 224 L 764 246" fill="none" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#tmaArrow)" />

      <rect x="404" y="248" width="174" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="491" y="266" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        L1i / iTLB / BTB / DSB
      </text>
      <text x="491" y="282" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Fix: Code Layout / Huge .text
      </text>

      <rect x="588" y="248" width="110" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="643" y="266" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Memory Bound
      </text>
      <text x="643" y="282" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        L1/L2/L3/DRAM
      </text>

      <rect x="706" y="248" width="102" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="757" y="266" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Core Bound
      </text>
      <text x="757" y="282" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Ports / Div / ILP
      </text>

      {/* Bottom invariant note */}
      <rect x="14" y="248" width="376" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="202" y="268" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Exact Partition Invariant: Sum = 100% of Pipeline Slots
      </text>
      <text x="202" y="285" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Retiring + Bad_Spec + Frontend + Backend = 100%
      </text>
    </svg>
  );
}

function TmaLevel2AndPmuVisual() {
  const buckets = [
    {
      l1: '1. Retiring',
      tone: 'var(--ok)',
      subA: 'Light Operations',
      descA: '1–2 µop normal instructions (ALU, load/store, SIMD). Goal: high Retiring + high work/instruction.',
      subB: 'Heavy Operations (Microcode Sequencer)',
      descB: 'Complex multi-µop instructions (string ops, xsave) or microcode assists (FP subnormals, unaligned splits).',
    },
    {
      l1: '2. Bad Speculation',
      tone: 'var(--danger)',
      subA: 'Branch Mispredicts',
      descA: 'Conditional or indirect branch mispredicted by TAGE/BTB → flushes 15–20 cycles of in-flight ROB µops.',
      subB: 'Machine Clears',
      descB: 'Non-branch pipeline nukes: Load-Store Queue memory-ordering violations, self-modifying code, FP assists.',
    },
    {
      l1: '3. Frontend Bound',
      tone: 'var(--purple)',
      subA: 'Fetch Latency (0 µops delivered)',
      descA: 'Complete Frontend stalls: L1i cache misses, iTLB page walks, BTB target misses, branch resteers, DSB switches.',
      subB: 'Fetch Bandwidth (1 to W−1 µops delivered)',
      descB: 'Partial delivery: legacy x86 decode bottlenecks, µop-cache (DSB) capacity/alignment limits, LSD stalls.',
    },
    {
      l1: '4. Backend Bound',
      tone: 'var(--warn)',
      subA: 'Memory Bound',
      descA: 'Data stalls across L1d, L2, L3, DRAM latency/bandwidth, Store Buffer saturation, or dTLB walks.',
      subB: 'Core Bound',
      descB: 'Execution port saturation (Ports 0/1/5), unpipelined integer dividers, or long loop-carried dependency chains.',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <div className="lab-grid-2">
        {buckets.map((b) => (
          <div
            key={b.l1}
            className="panel-box"
            style={{ borderTop: `3px solid ${b.tone}`, padding: '0.55rem 0.7rem', display: 'flex', flexDirection: 'column', gap: '0.38rem' }}
          >
            <div style={{ fontSize: '0.8rem', fontWeight: 750, color: b.tone }}>{b.l1} — Level-2 Split</div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
              <strong style={{ color: 'var(--text)' }}>{b.subA}:</strong> {b.descA}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
              <strong style={{ color: 'var(--text)' }}>{b.subB}:</strong> {b.descB}
            </div>
          </div>
        ))}
      </div>

      {/* PMU Hardware Gotchas Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: '0.45rem',
        }}
      >
        <div className="panel-box" style={{ padding: '0.45rem 0.6rem', borderLeft: '3px solid var(--accent)' }}>
          <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--accent)' }}>PMU Counter Multiplexing</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: 1.38 }}>
            Cores have only 4–8 programmable counters. Requesting too many events forces Linux <code>perf</code> to
            time-slice &amp; extrapolate — watch the <code>(xx.x%)</code> column!
          </div>
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.6rem', borderLeft: '3px solid var(--teal)' }}>
          <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--teal)' }}>PEBS (:pp) &amp; LBR (-j any,u)</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: 1.38 }}>
            Normal PMU interrupts suffer 20–50 inst OOO skid. <strong>PEBS</strong> records exact IP in hardware;{' '}
            <strong>LBR</strong> logs the last 16–32 taken branches at &lt;1% overhead.
          </div>
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.6rem', borderLeft: '3px solid var(--danger)' }}>
          <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--danger)' }}>Containers &amp; Cloud vPMU</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: 1.38 }}>
            Needs <code>CAP_PERFMON</code> (Linux 5.8+) &amp; <code>perf_event_paranoid ≤ 0</code>; shared cloud VMs
            often mask Topdown/uncore events vs. bare-metal Nitro.
          </div>
        </div>
      </div>
    </div>
  );
}

function BoltPropellerLayoutSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Before and after diagram showing scattered hot and cold basic blocks across 4 KiB pages versus AutoFDO plus BOLT or Propeller hot-cold splitting onto contiguous 2 MiB huge text pages"
    >
      <defs>
        <marker id="bpArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* BEFORE */}
      <rect x="14" y="12" width="372" height="240" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="200" y="34" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--danger)">
        BEFORE: Default Linker Layout (180 MiB .text)
      </text>
      <text x="200" y="50" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Hot RPC code interleaved with cold logging / exceptions across 4 KiB pages
      </text>

      {/* 4 KiB pages */}
      {[
        { y: 62, label: '4 KiB Page #12', blocks: ['HOT A', 'Cold Log', 'Cold Err', 'HOT B'] },
        { y: 108, label: '4 KiB Page #847', blocks: ['Cold Init', 'HOT C', 'Cold Excp', 'Cold Debug'] },
        { y: 154, label: '4 KiB Page #2911', blocks: ['Cold Rare', 'Cold Stat', 'HOT D', 'Cold Trace'] },
      ].map((page) => (
        <g key={page.label}>
          <text x="26" y={page.y + 18} fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {page.label}
          </text>
          {page.blocks.map((blk, i) => {
            const isHot = blk.startsWith('HOT');
            const x = 114 + i * 64;
            return (
              <g key={blk}>
                <rect
                  x={x}
                  y={page.y}
                  width="58"
                  height="28"
                  rx="4"
                  fill={isHot ? 'var(--danger)' : 'var(--bg-elevated)'}
                  stroke={isHot ? 'var(--danger)' : 'var(--border-strong)'}
                />
                <text
                  x={x + 29}
                  y={page.y + 17}
                  textAnchor="middle"
                  fontSize="8.3"
                  fontWeight={isHot ? '750' : '500'}
                  fill={isHot ? '#ffffff' : 'var(--text-muted)'}
                >
                  {blk}
                </text>
              </g>
            );
          })}
        </g>
      ))}

      <rect x="26" y="198" width="348" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="200" y="215" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">
        52% Frontend Bound · L1i MPKI = 34 · iTLB Walks = 12%
      </text>
      <text x="200" y="231" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Every 64 B cache line wastes 70% capacity on cold bytes; jumps thrash BTB &amp; DSB!
      </text>

      {/* Transform Arrow */}
      <path d="M 390 132 L 428 132" fill="none" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#bpArrow)" />
      <text x="409" y="114" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--ok)">LBR +</text>
      <text x="409" y="125" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--ok)">BOLT</text>

      {/* AFTER */}
      <rect x="434" y="12" width="372" height="240" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="620" y="34" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--ok)">
        AFTER: AutoFDO + BOLT / Propeller + 2 MiB .text
      </text>
      <text x="620" y="50" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        HFSort function clustering + Ext-TSP basic-block fall-through packing
      </text>

      {/* Single Contiguous 2 MiB Huge Page */}
      <rect x="448" y="64" width="344" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="620" y="81" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--ok)">
        Single 2 MiB Huge Text Page (.text.hot) — 1 iTLB Entry!
      </text>
      {['HOT A', 'HOT B', 'HOT C', 'HOT D'].map((blk, i) => {
        const x = 462 + i * 81;
        return (
          <g key={blk}>
            <rect x={x} y="90" width="74" height="26" rx="4" fill="var(--ok)" />
            <text x={x + 37} y="107" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="#ffffff">
              {blk}
            </text>
          </g>
        );
      })}

      {/* Cold Split Region */}
      <rect x="448" y="138" width="344" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="620" y="156" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
        Split Cold Section (.text.cold — Rarely Touched 4 KiB Pages)
      </text>
      <text x="620" y="173" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Cold Log · Cold Err · Cold Init · Cold Excp · Cold Debug · Cold Trace
      </text>

      <rect x="448" y="198" width="344" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="620" y="215" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Frontend Drops 52% → 22% · L1i −75% · iTLB −85%
      </text>
      <text x="620" y="231" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Contiguous fall-through blocks maximize µop-cache (DSB) hits &amp; save 8–15% fleet CPU!
      </text>
    </svg>
  );
}

export const topDownMicroarchAnalysisTopic: Topic = {
  id: 'top-down-microarch-analysis',
  number: '10.2',
  title: 'Top-Down Microarchitecture Analysis (TMA)',
  summary:
    'Why raw IPC misleads performance engineers, pipeline-slot anatomy and worked TMA math, Yasin’s 4-bucket hierarchy (ISPASS 2014), PMU mechanics, interactive wrong-bucket triage, and warehouse-scale BOLT/Propeller optimization.',
  status: 'ready',
  sections: [
    {
      id: 'tma-methodology-and-triage',
      number: '10.2.1',
      title: 'TMA Theory, Pipeline Slot Math & Hardware PMUs',
      depth: 'mechanism',
      summary:
        'A first-principles build-up of Top-Down Microarchitecture Analysis: why raw IPC is ambiguous, where Frontend meets Backend at Allocation/Rename, worked 4,000-slot arithmetic, Level-2 sub-buckets, and real-world Linux PMU mechanics.',
      prerequisites: [
        'Arch Ch. 4 (Branch Prediction & Speculative Flush Penalties)',
        'Arch Ch. 5 (Superscalar Issue Width, OOO/ROB & Execution Ports)',
        'Arch Ch. 6 (Caches, Hardware Prefetchers & TLB Reach)',
        'Arch Ch. 9 (SIMD Vectorization & Execution Throughput)',
      ],
      terms: [
        'Top-Down Microarchitecture Analysis',
        'TMA',
        'IPC',
        'pipeline slot',
        'IDQ',
        'Retiring',
        'Bad Speculation',
        'Frontend Bound',
        'Backend Bound',
        'Memory Bound',
        'Core Bound',
        'PEBS',
        'LBR',
        'CAP_PERFMON',
      ],
      slides: [
        {
          id: 'why-raw-ipc-lies',
          title: 'Why Raw IPC Is Ambiguous: The Four Faces of IPC ≈ 0.7',
          subtitle: 'An IPC of 0.7 on a 5-wide superscalar core tells you the CPU is ~85% wasted — but gives ZERO clue which half of the chip is broken.',
          tag: 'First Principles',
          fragments: 3,
          takeaway: 'Identical raw IPC (~0.7) can stem from four completely disjoint hardware bottlenecks; optimizing the wrong one yields near-zero speedup.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span className="panel-box-title" style={{ margin: 0 }}>Service A: Hash Join / Graph</span>
                    <span className="mono" style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--warn)' }}>IPC = 0.62</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>True cause: Backend Memory Bound (DRAM).</strong> Every pointer chase stalls the ROB head
                    for ~250 cycles. Adding AVX-512 or compiler Profile-Guided Optimization (PGO) accomplishes nothing.
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span className="panel-box-title" style={{ margin: 0 }}>Service B: HFT Order Matcher</span>
                    <span className="mono" style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--danger)' }}>IPC = 0.71</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>True cause: Bad Speculation (Branch Flushes).</strong> Cache misses are tiny (L3 MPKI 2.1),
                    but 50/50 branches nuke 150 in-flight µops every ~40 instructions.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span className="panel-box-title" style={{ margin: 0 }}>Service C: Giant C++ Microservice</span>
                    <span className="mono" style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--purple)' }}>IPC = 0.68</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>True cause: Frontend Bound (L1i / iTLB / BTB).</strong> A 200 MiB binary thrashes the
                    32 KiB L1i and µop cache — starving idle execution ports!
                  </p>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span className="panel-box-title" style={{ margin: 0 }}>Service D: Serial Divider / Lock Spin</span>
                    <span className="mono" style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent)' }}>IPC = 0.69</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>True cause: Backend Core Bound (Latency Chain).</strong> 100% L1d/L1i hit rate, yet
                    unpipelined integer division or loop-carried FP dependencies block dispatch.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['IPC', 'MPKI', 'PGO', 'ROB stall', 'superscalar'],
          notes: (
            <>
              <p>
                Junior engineers often run <code>perf stat</code>, see <strong>IPC = 0.7</strong>, and immediately
                jump to a favorite hunch (“let’s turn on huge pages” or “let’s vectorize the inner loop”). On modern
                out-of-order superscalar CPUs (4-wide to 8-wide issue, 300–600-entry ROB, deep speculative pipelines),{' '}
                <strong>raw IPC is an aggregate symptom, never a diagnosis</strong>.
              </p>
              <p>
                Worse still, even isolated miss counters (like L3 MPKI or branch MPKI) mislead because an OOO core
                actively <strong>hides</strong> latency through overlap! A workload with L3 MPKI = 10 might suffer
                zero DRAM stall if hardware prefetching and independent ILP completely overlap the misses — whereas a
                dependent pointer chase with L3 MPKI = 10 stalls the ROB head for 70% of execution time.
              </p>
              <Callout kind="invariant" title="Why Only Cycle/Slot-Level Accounting Works on OOO Cores">
                To identify the true bottleneck on an Out-of-Order processor, hardware Performance Monitoring Units
                (PMUs) must measure <strong>pipeline slots actually lost</strong> at the narrow Allocation/Rename
                chokepoint between the Frontend and Backend — which is precisely what Ahmad Yasin’s TMA formalizes.
              </Callout>
            </>
          ),
        },
        {
          id: 'pipeline-boundary-and-slot-math',
          title: 'Pipeline Anatomy & Worked 4,000-Slot TMA Calculation',
          subtitle: 'Locating the physical Allocation/Rename chokepoint between Frontend and Backend — and walking through exact slot arithmetic.',
          tag: 'Pipeline Slot Math',
          takeaway: 'Every clock cycle exposes W pipeline slots at Allocation/Rename; measuring Retiring, Bad Speculation, and Frontend directly yields Backend Bound as the exact complement.',
          visual: <PipelineBoundaryAndWorkedMathSvg />,
          terms: ['Allocation/Rename', 'IDQ', 'DSB', 'Recovery_Cycles', 'pipeline slot', 'Backend complement'],
          notes: (
            <>
              <p>
                To make TMA concrete, picture a 4-wide Out-of-Order CPU (<MathFormula tex="W = 4" />) running for{' '}
                <MathFormula tex="C = 1{,}000" /> clock cycles. At the <strong>Allocation/Rename</strong> chokepoint
                — where decoded µops exit the Frontend’s <strong>Instruction Decode Queue (IDQ)</strong> and enter the
                Backend’s Reorder Buffer (ROB) and Reservation Station (RS) — there are exactly{' '}
                <MathFormula tex="N_{\text{slots}} = W \times C = 4{,}000" /> issue slots.
              </p>
              <ol>
                <li>
                  <strong>Retiring (25%):</strong> Suppose hardware commits <code>UOPS_RETIRED.SLOTS = 1,000</code>.
                  That accounts for <MathFormula tex="1{,}000 / 4{,}000 = 25\%" /> of total slots.
                </li>
                <li>
                  <strong>Bad Speculation (10%):</strong> Suppose <code>UOPS_ISSUED.ANY = 1,240</code> and the core
                  spent <code>Recovery_Cycles = 40</code> cycles rolling back the Register Alias Table (RAT) after
                  branch mispredicts. Why does Bad Speculation add <MathFormula tex="W \cdot \text{Recovery\_Cycles}" />?
                  Because <code>1,240 − 1,000 = 240</code> slots were wasted issuing wrong-path µops that were later
                  squashed, <em>and</em> during the 40 recovery cycles the Rename stage was completely blocked from
                  issuing any new µops — wasting another <MathFormula tex="4 \times 40 = 160" /> slots! Total:{' '}
                  <MathFormula tex="(240 + 160) / 4{,}000 = 10\%" />.
                </li>
                <li>
                  <strong>Frontend Bound (15%):</strong> Whenever the Backend was <em>not</em> stalled yet the IDQ
                  failed to supply a µop, the PMU increments <code>IDQ_UOPS_NOT_DELIVERED = 600</code> →{' '}
                  <MathFormula tex="600 / 4{,}000 = 15\%" />.
                </li>
                <li>
                  <strong>Backend Bound (50%):</strong> Computed as the exact complement:{' '}
                  <MathFormula tex="100\% - (25\% + 10\% + 15\%) = 50\%" /> (2,000 slots).
                </li>
              </ol>
              <Callout kind="invariant" title="Why Is Backend Bound Computed as the Complement?">
                Inside an OOO Backend, dozens of hazards overlap simultaneously (an L3 miss stalling the ROB head
                while the Store Buffer is full and an FMA port is busy). Counting every individual Backend stall
                directly double-counts overlapping stalls and breaks the 100% invariant. Measuring the three exact
                quantities at Allocation/Rename and subtracting from 100% guarantees a mathematically exact
                partition!
              </Callout>
            </>
          ),
        },
        {
          id: 'yasin-tma-hierarchy',
          title: 'Yasin’s Top-Down Pipeline Slot Hierarchy (ISPASS 2014)',
          subtitle: 'Partitioning 100% of hardware issue slots at the Rename/Allocate boundary into four mutually exclusive Level-1 buckets.',
          tag: 'TMA Architecture',
          takeaway: 'TMA classifies every hardware pipeline slot (Issue_Width × Cycles) into Retiring, Bad Speculation, Frontend Bound, or Backend Bound — then drills down iteratively.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <TmaSlotDecisionTreeSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.45rem' }}>
                {[
                  {
                    title: '1. Retiring',
                    tex: '\\frac{\\text{UOPS\\_RETIRED.SLOTS}}{W \\cdot C}',
                    tone: 'var(--ok)',
                  },
                  {
                    title: '2. Bad Speculation',
                    tex: '\\frac{\\text{ISSUED} - \\text{RET} + W\\cdot\\text{Rec}}{W \\cdot C}',
                    tone: 'var(--danger)',
                  },
                  {
                    title: '3. Frontend Bound',
                    tex: '\\frac{\\text{IDQ\\_NOT\\_DELIVERED}}{W \\cdot C}',
                    tone: 'var(--purple)',
                  },
                  {
                    title: '4. Backend Bound',
                    tex: '1 - (\\text{Ret} + \\text{Bad} + \\text{FE})',
                    tone: 'var(--warn)',
                  },
                ].map((eq) => (
                  <div
                    key={eq.title}
                    className="panel-box"
                    style={{
                      padding: '0.42rem 0.5rem',
                      borderTop: `2.5px solid ${eq.tone}`,
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: '0.72rem', fontWeight: 750, color: eq.tone, marginBottom: '0.18rem' }}>
                      {eq.title}
                    </div>
                    <div style={{ fontSize: '0.75rem' }}>
                      <MathFormula tex={eq.tex} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ),
          terms: ['TOPDOWN.SLOTS', 'Retiring', 'Bad Speculation', 'Frontend Bound', 'Backend Bound', 'ISPASS 2014'],
          notes: (
            <>
              <p>
                In 2014, Intel architect Ahmad Yasin introduced <strong>Top-Down Microarchitecture Analysis (TMA)</strong>{' '}
                (IEEE ISPASS 2014), now natively supported by Intel Sapphire Rapids/Emerald Rapids (dedicated hardware
                TMA registers via <code>perf stat --topdown</code>), AMD Zen 4/5, and ARM Neoverse V2/N2.
              </p>
              <p>
                With pipeline width <MathFormula tex="W" /> and elapsed cycles <MathFormula tex="C" /> (total slots{' '}
                <MathFormula tex="N_{\text{slots}} = W \cdot C" />), Level-1 TMA formalizes the exact equations we
                just worked through:
              </p>
              <MathFormula
                display
                tex={`\\text{Retiring} = \\frac{\\text{UOPS\\_RETIRED.SLOTS}}{N_{\\text{slots}}}, \\quad \\text{Frontend} = \\frac{\\text{IDQ\\_UOPS\\_NOT\\_DELIVERED}}{N_{\\text{slots}}}`}
              />
              <MathFormula
                display
                tex={`\\text{Bad Spec} = \\frac{\\text{UOPS\\_ISSUED} - \\text{UOPS\\_RETIRED} + W \\cdot \\text{Recovery\\_Cycles}}{N_{\\text{slots}}}, \\quad \\text{Backend} = 1 - (\\text{Ret} + \\text{Bad} + \\text{FE})`}
              />
              <Callout kind="production" title="Subtle Principal-Level Nuance: High Retiring ≠ Optimal Code!">
                Even <strong>80% Retiring</strong> does not mean your program is fast! A scalar loop executing 10×
                redundant instructions, microcode-assisted traps (<code>Heavy Operations</code>), or 32-bit scalar
                math instead of AVX-512 SIMD can show very high Retiring while leaving 8× throughput on the table.
                Always inspect Level-2 <code>Retiring → Heavy Operations</code> and instructions-per-business-request
                alongside TMA!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Top-Down Method for Performance Analysis and Counters Architecture',
              authors: 'Ahmad Yasin',
              venue: 'IEEE International Symposium on Performance Analysis of Systems and Software (ISPASS)',
              year: 2014,
            },
          ],
        },
        {
          id: 'tma-level2-and-pmu-mechanics',
          title: 'Drilling to Level 2/3 & Hardware PMU Mechanics in Production',
          subtitle: 'What Fetch Latency vs. Bandwidth, Heavy Ops, and Machine Clears actually mean — plus counter multiplexing, PEBS/LBR, and cloud vPMU limits.',
          tag: 'Level-2 & PMU Internals',
          takeaway: 'Only drill into Level-2 buckets exceeding ~20%, and verify PMU multiplexing percentages, PEBS/LBR accuracy, and container CAP_PERFMON permissions before trusting numbers.',
          visual: <TmaLevel2AndPmuVisual />,
          terms: ['Fetch Latency', 'Fetch Bandwidth', 'Heavy Operations', 'Machine Clears', 'PMU multiplexing', 'PEBS', 'LBR', 'CAP_PERFMON'],
          notes: (
            <>
              <p>
                Level-1 TMA tells you <em>which quadrant</em> of the core is broken; Level-2 separates actionable
                root causes inside that quadrant:
              </p>
              <ul>
                <li>
                  <strong>Fetch Latency vs. Fetch Bandwidth:</strong> Fetch Latency counts cycles where the IDQ
                  delivered <strong>zero</strong> µops (total bubble: L1i miss, iTLB walk, BTB miss, or DSB µop-cache
                  switch penalty). Fetch Bandwidth counts cycles delivering 1 to <MathFormula tex="W-1" /> µops
                  (partial supply due to legacy x86 decode throughput or poor code alignment).
                </li>
                <li>
                  <strong>Light Ops vs. Heavy Ops:</strong> Light Ops are standard 1–2 µop instructions; Heavy Ops
                  come from the Microcode Sequencer (complex instructions or microcode assists such as floating-point
                  subnormals and page-table dirty-bit assists).
                </li>
                <li>
                  <strong>Branch Mispredicts vs. Machine Clears:</strong> Machine Clears are full pipeline flushes
                  caused by non-branch hazards — most commonly Load-Store Queue memory-ordering violations (a
                  speculative load read stale data before an older overlapping store resolved) or self-modifying
                  JIT code.
                </li>
              </ul>
              <h4>Hardware PMU Mechanics Every Staff Engineer Must Know</h4>
              <p>
                Each physical core provides a handful of <strong>fixed counters</strong> (unhalted cycles, retired
                instructions, reference cycles, plus Intel’s dedicated <code>TOPDOWN.SLOTS</code> &amp;{' '}
                <code>PERF_METRICS</code> MSRs on Ice Lake / Sapphire Rapids+) and only{' '}
                <strong>4 to 8 programmable counters</strong> per hardware thread. If your <code>perf stat</code>{' '}
                command asks for 15 events simultaneously, the Linux kernel time-slices (~1 ms) and linearly scales
                each count — introducing sampling distortion on bursty workloads! Always check the trailing{' '}
                <code>(66.7%)</code> multiplexing column in <code>perf stat</code> output and group related events
                into fewer passes.
              </p>
              <Callout kind="production" title="Running TMA in Docker, Kubernetes & Cloud VMs">
                <ul>
                  <li>
                    <strong>Linux 5.8+ Least Privilege:</strong> Grant containers <code>CAP_PERFMON</code> (instead
                    of full <code>CAP_SYS_ADMIN</code>) and configure <code>sysctl kernel.perf_event_paranoid=0</code>{' '}
                    (or <code>-1</code>) on dedicated profiling nodes.
                  </li>
                  <li>
                    <strong>Cloud vPMU Limits:</strong> Bare-metal instances (e.g., AWS Nitro <code>.metal</code>)
                    expose full Topdown, PEBS, LBR, and uncore DRAM counters; many shared multi-tenant cloud VMs
                    virtualize only basic cycles/instructions and hide <code>PERF_METRICS</code> or LBR to prevent
                    timing leaks — verify with <code>perf list</code> before building dashboards!
                  </li>
                  <li>
                    <strong>Fleet Continuous Profiling:</strong> Production fleets automate low-overhead (&lt;1%)
                    PMU/LBR sampling continuously using <strong>Google-Wide Profiling (GWP)</strong>,{' '}
                    <strong>Meta Strobelight</strong>, or open-source <strong>Pyroscope / Parca</strong>.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Google-Wide Profiling: A Continuous Profiling Infrastructure for Data Centers',
              authors: 'Gang Ren, Eric Tune, Tipp Moseley, Yixin Shi, Silvius Rus, Robert Hundt',
              venue: 'IEEE Micro',
              year: 2010,
            },
          ],
        },
        {
          id: 'tma-slot-math-check',
          title: 'Retrieval Check: TMA Slot Math & The "High Retiring" Trap',
          subtitle: 'Verify your understanding of pipeline slot accounting and why Retiring % alone does not guarantee optimal code.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Staff engineer profiles a scalar image-blending kernel on a 4-wide core. perf stat --topdown reports: Retiring = 82% (Light Ops = 80%, Heavy Ops = 2%) | Bad Speculation = 1% | Frontend Bound = 5% | Backend Bound = 12% | IPC = 3.28. The engineer declares the kernel 'hardware-optimal' and closes the performance ticket."
              prompt="Why might this 82%-Retiring kernel still be 6–10× slower than optimal?"
              options={[
                {
                  id: 'a',
                  label: 'Because Backend Bound is 12%, turning on 2 MiB huge pages will give an 8× speedup',
                  detail: 'By Amdahl’s Law, eliminating a 12% stall gives at most a 1.14× speedup',
                },
                {
                  id: 'b',
                  label: 'High Retiring only proves pipeline slots are filled with retiring µops — NOT that each instruction does maximum useful work (e.g., scalar loops instead of AVX-512 SIMD or redundant algorithmic work)',
                  detail: 'Replacing 1-lane scalar ops with 8–16 lane SIMD cuts total retired instructions 8–16× while keeping Retiring high',
                },
                {
                  id: 'c',
                  label: 'Counter multiplexing always inflates Retiring % by 4× when using perf stat --topdown',
                  detail: 'Topdown metrics use dedicated hardware fixed/metric registers on modern cores and do not systematically inflate Retiring 4×',
                },
                {
                  id: 'd',
                  label: 'Any workload with IPC > 3.0 is strictly limited by L1i Fetch Latency',
                  detail: 'Frontend Bound is only 5% here — instruction supply is healthy',
                },
              ]}
              correctId="b"
              explanation="TMA measures pipeline slot utilization, not algorithmic or SIMD efficiency! A scalar loop processing 1 pixel per retired instruction can achieve 82% Retiring and IPC = 3.28 while leaving an 8–16× speedup on the table from AVX2/AVX-512/NEON vectorization (or from eliminating redundant instructions per pixel). Always pair TMA with instructions-per-business-unit and SIMD width audits."
            />
          ),
          terms: ['Retiring', 'IPC', 'SIMD', 'Amdahl’s Law', 'TMA'],
          notes: (
            <p>
              This is one of the highest-signal Staff+ performance distinctions: <strong>TMA tells you how efficiently
              the CPU retires the instructions you gave it</strong> — it cannot tell you that you gave it 10× too
              many scalar instructions!
            </p>
          ),
        },
      ],
    },
    {
      id: 'tma-triage-and-binary-optimization',
      number: '10.2.2',
      title: 'Interactive Triage & Fleet Binary Optimization (AutoFDO, BOLT & Propeller)',
      depth: 'sota',
      summary:
        'Hands-on multi-workload TMA triage (including wrong-bucket Amdahl experiments and a live counter calculator) plus how Meta BOLT and Google Propeller reclaim 8–15% of warehouse-scale datacenter CPUs.',
      prerequisites: [
        'Arch Ch. 10.2.1 (TMA Pipeline Slot Math, Level-2 Sub-Buckets & PMU Mechanics)',
      ],
      terms: [
        'TMA triage',
        'perf stat --topdown',
        'AutoFDO',
        'BOLT',
        'Propeller',
        'HFSort',
        'Ext-TSP',
        'LBR',
        '2 MiB text huge pages',
      ],
      slides: [
        {
          id: 'interactive-tma-triage-lab',
          title: 'Interactive Lab: Top-Down Microarchitecture Analysis (TMA) Triage Console',
          subtitle: 'Switch across 4 production workloads, test BOTH matching and wrong-bucket fixes, or enter your own raw perf stat counters.',
          tag: 'Flagship Interactive Lab',
          takeaway: 'Start at Level-1 TMA, drill down only into the dominant bucket (>20–30%), apply the targeted fix, and verify — wrong-bucket fixes hit an immediate Amdahl ceiling (<2% gain).',
          visual: <TopDownTmaLab />,
          terms: ['TMA triage', 'SoA', 'CMOV', 'AVX-512', 'huge pages', 'perf stat'],
          notes: (
            <>
              <p>
                Experiment with <strong>both matching and wrong-bucket optimizations</strong> across the four
                production workloads above! Notice how Workloads 1, 2, and 3 all begin near{' '}
                <code>IPC ≈ 0.62–0.71</code>, yet applying AVX-512 to the Graph Join or Huge Pages to Vector Crypto
                yields <strong>&lt;2% speedup</strong> because Amdahl’s Law caps gains at the fraction of slots lost
                to that bucket.
              </p>
              <p>
                Click <strong>“Try Your Own perf stat”</strong> in the lab header to plug in raw{' '}
                <code>UOPS_RETIRED</code>, <code>UOPS_ISSUED</code>, <code>Recovery_Cycles</code>, and{' '}
                <code>IDQ_UOPS_NOT_DELIVERED</code> counters and watch live Level-1 slot percentages update.
              </p>
            </>
          ),
        },
        {
          id: 'warehouse-scale-bolt-propeller',
          title: 'Warehouse-Scale Frontend Optimization: AutoFDO, BOLT & Propeller',
          subtitle: 'Why Google and Meta datacenter binaries are 30–50% Frontend Bound — and how LBR-guided post-link layout reclaims millions of CPU cores.',
          tag: 'Hyperscale SOTA',
          takeaway: 'AutoFDO + BOLT/Propeller split cold code out of hot paths and pack hot basic blocks onto 2 MiB text huge pages, reclaiming 8–15% of fleet CPU without touching source code.',
          visual: <BoltPropellerLayoutSvg />,
          terms: ['AutoFDO', 'BOLT', 'Propeller', 'HFSort', 'Ext-TSP', 'LBR', '2 MiB text huge pages'],
          notes: (
            <>
              <p>
                In 2015, Google’s landmark study <em>“Profiling a Warehouse-Scale Computer”</em> (Kanev et al., ISCA
                2015) shocked textbook computer architecture: across Google’s entire datacenter fleet,{' '}
                <strong>Frontend Bound stalls (L1i, iTLB, BTB) rivaled or exceeded DRAM stalls</strong> because
                monolithic C++ microservices compile to 100–300+ MiB binaries filled with deeply layered RPC,
                protobuf, logging, and error-handling code!
              </p>
              <h4>The 3-Stage Hyperscale Frontend Optimization Pipeline</h4>
              <ol>
                <li>
                  <strong>AutoFDO (Automatic Feedback-Directed Optimization):</strong> Instead of maintaining slow
                  instrumented test binaries (traditional PGO), fleet daemons sample hardware{' '}
                  <strong>LBR (Last Branch Record)</strong> taken-branch traces from live production traffic at
                  &lt;1% overhead and feed them back to the compiler (<code>-fprofile-sample-use</code>) for accurate
                  hot-function inlining.
                </li>
                <li>
                  <strong>Post-Link Binary / Relink Layout (BOLT vs. Propeller):</strong>
                  <ul>
                    <li>
                      <strong>Meta BOLT (Panchenko et al., CGO 2019):</strong> Rewrites the final linked ELF binary
                      using exact LBR edge counts — running <strong>HFSort</strong> (call-graph function clustering)
                      and <strong>Ext-TSP</strong> (Extended Traveling Salesman Problem basic-block reordering to
                      maximize sequential fall-throughs and split cold exception blocks into <code>.text.cold</code>).
                      Real-world wins: <strong>+8% to +15% speedup</strong> on HHVM, Clang, and Meta services.
                    </li>
                    <li>
                      <strong>Google Propeller (Shen et al., ASPLOS 2023):</strong> Performs equivalent basic-block
                      reordering directly inside the LLD linker across distributed build clusters — avoiding BOLT’s
                      massive single-machine disassembly memory footprint on multi-gigabyte Google binaries.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>2 MiB Huge Text Pages:</strong> Once hot functions are compacted into a contiguous few
                  megabytes (<code>.text.hot</code>), mapping that segment onto 2 MiB huge pages shrinks iTLB demand
                  by 512×, eliminating iTLB misses and page-table walks!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Profiling a Warehouse-Scale Computer',
              authors: 'Svilen Kanev, Juan Pablo Darago, Kim Hazelwood, Parthasarathy Ranganathan, Tipp Moseley, Gu-Yeon Wei, David Brooks',
              venue: 'ISCA',
              year: 2015,
            },
            {
              label: 'BOLT: A Practical Binary Optimizer for Data Centers and Beyond',
              authors: 'Maksim Panchenko, Rafael Auler, Bill Nell, Guilherme Ottoni',
              venue: 'CGO',
              year: 2019,
            },
            {
              label: 'Propeller: A Profile Guided, Relinking Optimizer for Warehouse-Scale Applications',
              authors: 'Han Shen, Krzysztof Pszeniczny, Rahman Lavaee, Snehasish Kumar, Sriraman Tallam, Xinliang David Li',
              venue: 'ASPLOS',
              year: 2023,
            },
          ],
        },
        {
          id: 'tma-triage-check',
          title: 'Retrieval Check: Fleet-Wide perf --topdown Triage',
          subtitle: 'Diagnose a live datacenter PMU report and choose the highest-leverage Staff engineering fix.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="perf stat --topdown on a 180 MiB C++ gRPC service reports: IPC = 0.68 | Retiring = 20% | Bad Speculation = 11% | Frontend Bound = 52% (Fetch Latency = 41%) | Backend Bound = 17% (DRAM Bound = 6%) | L1i MPKI = 34.0 | iTLB Walk = 12% | L3 Data MPKI = 2.9."
              prompt="Which engineering intervention will deliver the largest fleet-wide CPU reduction?"
              options={[
                {
                  id: 'a',
                  label: 'Rewrite hot data structs from AoS to SoA + add software __builtin_prefetch',
                  detail: 'Targets Backend Memory Bound (only 6% DRAM bound here)',
                },
                {
                  id: 'b',
                  label: 'Enable AutoFDO/PGO + BOLT or Propeller post-link layout + 2 MiB huge pages for .text',
                  detail: 'Compacts hot basic blocks to slash L1i misses, iTLB walks, and BTB thrash',
                },
                {
                  id: 'c',
                  label: 'Vectorize protobuf serialization loops with AVX-512 intrinsics',
                  detail: 'Targets Backend Core Bound / execution port throughput',
                },
                {
                  id: 'd',
                  label: 'Convert conditional branches to branchless CMOV instructions',
                  detail: 'Targets Bad Speculation (only 11% of slots here)',
                },
              ]}
              correctId="b"
              explanation="With 52% of all pipeline slots lost to Frontend Bound (41% Fetch Latency, L1i MPKI = 34, iTLB walks = 12%), the Backend execution units and memory controllers are mostly idle waiting for instructions. Profile-guided post-link layout (BOLT / Propeller) packs hot basic blocks contiguously into L1i/µop cache and splits cold blocks away, while 2 MiB text huge pages eliminate iTLB misses and page-table walks — directly attacking the 52% dominant bucket."
            />
          ),
          terms: ['Frontend Bound', 'Fetch Latency', 'BOLT', 'Propeller', 'iTLB', 'L1i MPKI'],
          notes: (
            <p>
              By Amdahl’s Law, even completely eliminating DRAM stalls (6%) or Bad Speculation (11%) could at best
              save a few percent of cycles. Always attack the dominant Level-1 → Level-2 TMA bucket first!
            </p>
          ),
        },
      ],
    },
  ],
};
