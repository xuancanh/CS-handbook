import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Bug,
  Cpu,
  History,
  RotateCcw,
  StepForward,
  Target,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'int3_dr' | 'rr_replay';
type BreakKind = 'int3' | 'watchpoint';

interface Int3Step {
  title: string;
  rip: string;
  opcodeBytes: string;
  rflagsTf: string;
  signal: string;
  status: 'normal' | 'fault' | 'ok';
  detail: string;
}

const INT3_STEPS: Int3Step[] = [
  {
    title: '1. Original `.text` Before Breakpoint',
    rip: '0x40113c',
    opcodeBytes: '55 48 89 e5  (push rbp; mov rbp, rsp)',
    rflagsTf: '0',
    signal: 'None (running)',
    status: 'normal',
    detail: 'Target executes normally; address 0x401140 holds prologue opcode 0x55 (push rbp).',
  },
  {
    title: '2. Debugger Inserts `INT3` via PTRACE_POKETEXT',
    rip: '0x40113c',
    opcodeBytes: 'cc 48 89 e5  (0xCC = INT3!)',
    rflagsTf: '0',
    signal: 'Tracer saved orig byte 0x55',
    status: 'normal',
    detail: 'Debugger overwrites ONLY the first byte (0x55 → 0xCC) so adjacent instructions remain intact.',
  },
  {
    title: '3. CPU Executes `0xCC` → Traps to Kernel (#BP)',
    rip: '0x401141  (past 0xCC!)',
    opcodeBytes: 'cc 48 89 e5',
    rflagsTf: '0',
    signal: 'SIGTRAP (tracee stopped)',
    status: 'fault',
    detail: 'INT3 advances RIP by 1 byte to 0x401141 before trapping! Kernel suspends tracee and wakes debugger via waitpid().',
  },
  {
    title: '4. Rewind RIP, Restore 0x55 & PTRACE_SINGLESTEP',
    rip: '0x401140 → 0x401141',
    opcodeBytes: '55 48 89 e5  (restored)',
    rflagsTf: '1 (Trap Flag set!)',
    signal: 'SIGTRAP (#DB after 1 insn)',
    status: 'normal',
    detail: 'Debugger decrements RIP back to 0x401140, restores 0x55, and single-steps one instruction (RFLAGS.TF=1) to execute `push rbp`.',
  },
  {
    title: '5. Re-Patch `0xCC` & PTRACE_CONT',
    rip: '0x401141',
    opcodeBytes: 'cc 48 89 e5  (re-armed)',
    rflagsTf: '0',
    signal: 'Running (breakpoint intact)',
    status: 'ok',
    detail: 'Debugger writes 0xCC back at 0x401140 and resumes tracee. (Race risk: another thread running 0x401140 during step 4 misses the breakpoint unless threads are stopped!)',
  },
];

interface RrEvent {
  tick: number;
  rcb: number;
  label: string;
  memVal: string;
  note: string;
}

const RR_TIMELINE: RrEvent[] = [
  { tick: 0, rcb: 0, label: 'main() start', memVal: '0x00000001', note: 'rr pins process to 1 core; logs initial memory map' },
  { tick: 100, rcb: 14200, label: 'Checkpoint #1 (COW fork)', memVal: '0x00000001', note: 'Replay-time fork() snapshot keeps backward jumps fast' },
  { tick: 142, rcb: 19840, label: 'worker_buf[idx] = 0xdeadbeef (OOB!)', memVal: '0xdeadbeef', note: 'Root-cause heap corruption writes past buffer end!' },
  { tick: 500, rcb: 68100, label: 'Checkpoint #2 (COW fork)', memVal: '0xdeadbeef', note: 'Pointer already poisoned; no crash yet' },
  { tick: 980, rcb: 131400, label: 'SIGSEGV in parse_pkt() (crash)', memVal: '0xdeadbeef', note: 'Symptom occurs 838 ticks after original memory corruption' },
];

export function DebuggerPtraceRrReplayLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('int3_dr');
  const [breakKind, setBreakKind] = useState<BreakKind>('int3');
  const [int3Step, setInt3Step] = useState(0);
  const [wpAccess, setWpAccess] = useState<'write' | 'rw'>('write');
  const [rrPhase, setRrPhase] = useState<'recorded' | 'crashed' | 'rewound'>('recorded');
  const boxRef = useRef<HTMLDivElement>(null);

  const curInt3 = INT3_STEPS[int3Step] ?? INT3_STEPS[0];

  useEffect(() => {
    if (reducedMotion || !boxRef.current) return;
    gsap.fromTo(
      boxRef.current,
      { opacity: 0.74, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [tab, breakKind, int3Step, rrPhase, wpAccess, reducedMotion]);

  return (
    <CustomLab
      title="Debugger Control (INT3 / DR0–DR3) & Mozilla rr Time-Travel Lab"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'int3_dr' ? 'active' : ''}`}
            onClick={() => setTab('int3_dr')}
          >
            <Cpu size={13} /> INT3 vs. DR0–DR3
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'rr_replay' ? 'active' : ''}`}
            onClick={() => setTab('rr_replay')}
          >
            <History size={13} /> rr Reverse-Watchpoint
          </button>
        </div>
      }
    >
      {tab === 'int3_dr' ? (
        <div ref={boxRef} className="lab-card">
          <div className="step-pills">
            <button
              type="button"
              className={`step-pill ${breakKind === 'int3' ? 'active' : ''}`}
              onClick={() => setBreakKind('int3')}
            >
              Software Breakpoint (INT3 / 0xCC)
            </button>
            <button
              type="button"
              className={`step-pill ${breakKind === 'watchpoint' ? 'active' : ''}`}
              onClick={() => setBreakKind('watchpoint')}
            >
              Hardware Watchpoint (x86 DR0–DR3 + DR7)
            </button>
          </div>

          {breakKind === 'int3' ? (
            <>
              <div
                className={`lab-banner ${
                  curInt3.status === 'fault'
                    ? 'lab-banner--danger'
                    : curInt3.status === 'ok'
                    ? 'lab-banner--ok'
                    : ''
                }`}
              >
                <div style={{ fontSize: '0.82rem' }}>
                  <strong>{curInt3.title}</strong>
                  <div style={{ color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    {curInt3.detail}
                  </div>
                </div>
                <div className="prim-controls">
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => setInt3Step(0)}
                    disabled={int3Step === 0}
                  >
                    <RotateCcw size={13} /> Reset
                  </button>
                  <button
                    type="button"
                    className="step-btn primary"
                    onClick={() =>
                      setInt3Step((s) => Math.min(INT3_STEPS.length - 1, s + 1))
                    }
                    disabled={int3Step >= INT3_STEPS.length - 1}
                  >
                    <StepForward size={13} /> Next Step
                  </button>
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box kv-list">
                  <div className="panel-box-title">Tracee Registers &amp; Signal</div>
                  <div className="kv-row">
                    <span>RIP</span>
                    <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                      {curInt3.rip}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span>RFLAGS.TF (bit 8)</span>
                    <span className="mono">{curInt3.rflagsTf}</span>
                  </div>
                  <div className="kv-row">
                    <span>Kernel Event</span>
                    <span className="mono">{curInt3.signal}</span>
                  </div>
                </div>
                <div className="panel-box kv-list">
                  <div className="panel-box-title">Memory @ 0x401140 (.text)</div>
                  <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 650, color: 'var(--text)' }}>
                    {curInt3.opcodeBytes}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    Why 1 byte? Patching a multi-byte trap could corrupt a jump target at <code>0x401141</code>!
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="lab-banner lab-banner--ok">
                <div style={{ fontSize: '0.82rem' }}>
                  <strong>Hardware Data Watchpoint (`watch *(int*)0x604010`):</strong> Zero `.text` byte patching—CPU MMU/debug comparator traps whenever a store touches `0x604010..0x604013`!
                </div>
                <div className="prim-controls">
                  <button
                    type="button"
                    className={`step-btn ${wpAccess === 'write' ? 'active' : ''}`}
                    onClick={() => setWpAccess('write')}
                  >
                    Write-Only (RW0=01)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${wpAccess === 'rw' ? 'active' : ''}`}
                    onClick={() => setWpAccess('rw')}
                  >
                    Read/Write (RW0=11)
                  </button>
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box kv-list">
                  <div className="panel-box-title">x86-64 Debug Registers (Max 4 Slots!)</div>
                  <div className="kv-row">
                    <span className="mono">DR0</span>
                    <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                      0x0000_0000_0060_4010 (armed)
                    </span>
                  </div>
                  <div className="kv-row">
                    <span className="mono">DR1 – DR3</span>
                    <span className="mono" style={{ color: 'var(--text-muted)' }}>
                      0x0 (3 hardware slots left)
                    </span>
                  </div>
                  <div className="kv-row">
                    <span className="mono">DR7 Control</span>
                    <span className="mono">
                      L0=1, RW0={wpAccess === 'write' ? '01 (W)' : '11 (R/W)'}, LEN0=11 (4B)
                    </span>
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Software vs. Hardware Trade-Off</div>
                  <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>Unlimited software <code>INT3</code> breakpoints, but only for code execution.</li>
                    <li>Hardware watchpoints catch data writes at native speed, capped at 4 addresses (<code>DR0–DR3</code>); a 5th watchpoint forces slow single-step emulation!</li>
                  </ul>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <div ref={boxRef} className="lab-card">
          <div
            className={`lab-banner ${
              rrPhase === 'crashed'
                ? 'lab-banner--danger'
                : rrPhase === 'rewound'
                ? 'lab-banner--ok'
                : ''
            }`}
          >
            <div style={{ fontSize: '0.82rem' }}>
              {rrPhase === 'recorded' && (
                <>
                  <strong>Phase 1 — Recorded Once (`rr record ./worker`):</strong> Trace captured on 1 pinned core with syscall buffers, <code>RDTSC</code>, and PMU Retired Conditional Branches (<code>RCB</code>).
                </>
              )}
              {rrPhase === 'crashed' && (
                <>
                  <strong>Phase 2 — Crash @ tick 980 (SIGSEGV):</strong> Heap pointer at <code>0x604010</code> is already <code>0xdeadbeef</code>. Set <code>watch -l *(int*)0x604010</code> and run <code>reverse-continue</code>!
                </>
              )}
              {rrPhase === 'rewound' && (
                <>
                  <strong>Phase 3 — Rewound Directly to Tick 142:</strong> <code>rr</code> restored Checkpoint #1 (tick 100), armed <code>DR0=0x604010</code>, replayed deterministically forward to <code>RCB=19840</code>, and stopped at the exact corrupting write!
                </>
              )}
            </div>
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${rrPhase === 'crashed' ? 'active' : ''}`}
                onClick={() => setRrPhase('crashed')}
              >
                <Bug size={13} /> Continue to SIGSEGV (980)
              </button>
              <button
                type="button"
                className={`step-btn primary`}
                onClick={() => setRrPhase('rewound')}
              >
                <Target size={13} /> reverse-continue (watchpoint)
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => setRrPhase('recorded')}
              >
                <RotateCcw size={13} />
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '0.5rem' }}>
            {RR_TIMELINE.map((ev) => {
              const isHighlighted =
                (rrPhase === 'crashed' && ev.tick === 980) ||
                (rrPhase === 'rewound' && (ev.tick === 100 || ev.tick === 142));
              const isOrigin = ev.tick === 142;
              const isCrash = ev.tick === 980;
              return (
                <div
                  key={ev.tick}
                  className="panel-box"
                  style={{
                    minWidth: 0,
                    padding: '0.6rem',
                    borderColor: isHighlighted
                      ? isCrash
                        ? 'var(--danger)'
                        : 'var(--ok)'
                      : 'var(--border)',
                    background: isHighlighted
                      ? isCrash
                        ? 'var(--danger-soft)'
                        : 'var(--ok-soft)'
                      : 'var(--bg-elevated)',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 700 }}>
                    tick {ev.tick} · RCB {ev.rcb}
                  </div>
                  <div style={{ fontSize: '0.77rem', fontWeight: 650, marginTop: '0.2rem', color: 'var(--text)' }}>
                    {ev.label}
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.71rem',
                      marginTop: '0.25rem',
                      color: isOrigin || isCrash ? 'var(--danger)' : 'var(--text-muted)',
                    }}
                  >
                    *0x604010 = {ev.memVal}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    {ev.note}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </CustomLab>
  );
}
