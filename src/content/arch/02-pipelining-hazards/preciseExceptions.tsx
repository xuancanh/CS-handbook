import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, StateTrace } from '@/primitives';

function InFlightExceptionChaosSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Five uniform 5-stage instructions simultaneously in flight at Cycle 5 where I0 commits in WB, I1 faults in MEM, I2 is in EX, I3 faults in ID, and I4 fetches in IF"
    >
      <text x="16" y="19" fontSize="12" fontWeight="700" fill="var(--text)">
        Cycle 5 Snapshot: Five Instructions Simultaneously In Flight — Which Exception Wins?!
      </text>

      {/* Pipeline timeline box */}
      <rect x="16" y="29" width="788" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* I0 SUB committing cleanly in WB */}
      <rect x="28" y="40" width="222" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="139" y="58" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        I0: SUB R8, R9, R10 (oldest)
      </text>
      <rect x="262" y="40" width="388" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="456" y="58" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        IF · ID · EX · MEM (all clean)
      </text>
      <rect x="658" y="40" width="134" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="725" y="58" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        WB: Commits R8 ✓
      </text>

      {/* I1 LD faulting in MEM */}
      <rect x="28" y="75" width="222" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="139" y="93" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        I1: LD  R1, [R2]   (older)
      </text>
      <rect x="262" y="75" width="130" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="327" y="93" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">IF · ID · EX</text>
      <rect x="400" y="75" width="250" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="525" y="93" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        MEM: FAULT! (Unmapped / Align)
      </text>
      <rect x="658" y="75" width="134" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="3 3" />
      <text x="725" y="93" textAnchor="middle" fontSize="9.4" fill="var(--text-faint)">WB (next cycle)</text>

      {/* I2 ADD in EX */}
      <rect x="28" y="110" width="222" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="139" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        I2: ADD R3, R4, R5 (middle)
      </text>
      <rect x="262" y="110" width="130" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="327" y="128" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">IF · ID</text>
      <rect x="400" y="110" width="250" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="525" y="128" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text)">
        EX: Computing R3 (must NOT commit!)
      </text>

      {/* I3 Illegal Op in ID */}
      <rect x="28" y="145" width="222" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="139" y="163" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        I3: BAD_OP         (younger)
      </text>
      <rect x="262" y="145" width="130" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="327" y="163" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">IF</text>
      <rect x="400" y="145" width="250" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="525" y="163" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        ID: Illegal Opcode on SAME cycle!
      </text>

      {/* I4 ST in IF */}
      <rect x="28" y="180" width="222" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="139" y="198" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        I4: ST  [R6], R7   (youngest)
      </text>
      <rect x="262" y="180" width="250" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="387" y="198" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text)">
        IF: Fetching next instruction (must NOT touch RAM!)
      </text>

      {/* Footer Warning */}
      <text x="410" y="242" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--danger)">
        Naive immediate trap breaks causality: younger I3 faults in ID on the exact same tick older I1 faults in MEM!
      </text>
      <text x="410" y="257" textAnchor="middle" fontSize="9.7" fill="var(--text-muted)">
        Program order demands: let I0 finish WB → report ONLY I1’s data fault → discard I2, I3’s illegal-op fault, and I4 completely!
      </text>
    </svg>
  );
}

function MultiCycleRobMotivationSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison showing how variable-latency multi-cycle DIV completes after younger ADD, motivating the Reorder Buffer in Chapter 4"
    >
      <defs>
        <marker id="robArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="robArrDanger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left Panel: Why Simple WB Breaks */}
      <text x="16" y="19" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Variable-Latency Execution Breaks In-Order WB
      </text>
      <rect x="16" y="28" width="380" height="184" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />

      <text x="30" y="54" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        I0: DIV R8, R9, R0 (12-cycle EX)
      </text>
      <rect x="30" y="62" width="248" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="154" y="77" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        EX (C3 ───────────→ C14: Div-by-Zero #DE!)
      </text>
      <rect x="286" y="62" width="96" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="334" y="77" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Trap @ C15
      </text>

      <text x="30" y="109" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        I1: ADD R3, R4, R5 (1-cycle EX)
      </text>
      <rect x="30" y="117" width="120" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="90" y="132" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        EX (C4) → WB (C6)!
      </text>
      <path d="M 150 128 L 235 128" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#robArrDanger)" />
      <text x="242" y="132" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        R3 ALREADY CLOBBERED!
      </text>

      <rect x="30" y="152" width="352" height="46" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="170" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Imprecise Exception Violation!
      </text>
      <text x="206" y="186" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        By C15 when DIV traps, younger ADD already overwrote R3 in RF (C6).
      </text>

      {/* Right Panel: Solution -> Reorder Buffer (Ch 4) */}
      <text x="424" y="19" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Solution: Reorder Buffer (ROB) — Preview of Ch. 4
      </text>
      <rect x="424" y="28" width="380" height="184" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />

      {/* Execution units feeding ROB */}
      <rect x="440" y="46" width="110" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="495" y="64" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Fast ALU / Slow DIV</text>
      <text x="495" y="80" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Finish Out-of-Order</text>

      <path d="M 550 68 L 584 68" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#robArr)" />

      {/* ROB FIFO */}
      <rect x="588" y="42" width="202" height="104" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="689" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        ROB (Strict Program-Order FIFO)
      </text>
      <rect x="598" y="66" width="182" height="22" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="689" y="81" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        HEAD: I0 (DIV) · exc=#DE
      </text>
      <rect x="598" y="92" width="182" height="22" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="689" y="107" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        #2: I1 (ADD) · done, spec R3
      </text>
      <rect x="598" y="118" width="182" height="20" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="689" y="132" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        #3: I2 (ST)  · buffered
      </text>

      <rect x="440" y="156" width="350" height="42" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="615" y="173" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        In-Order Architectural Commit (Retire from ROB HEAD only)
      </text>
      <text x="615" y="188" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        I1 finishes early into ROB, never RF! When HEAD I0 traps, flush ROB → R3 untouched!
      </text>
    </svg>
  );
}

export const preciseExceptionsTopic: Topic = {
  id: 'precise-exceptions',
  number: '2.3',
  title: 'Precise Exceptions in Pipelined CPUs',
  summary:
    'Why overlapping instructions break naive exception traps, the three strict invariants of precise exceptions, propagating exception status vectors down pipeline registers until in-order WB commit, and why variable-latency execution directly motivates the Reorder Buffer (Chapter 4).',
  status: 'ready',
  sections: [
    {
      id: 'precise-exception-semantics',
      number: '2.3.1',
      title: 'In-Flight Exception Chaos, Commit-Order Traps & the Road to the ROB',
      depth: 'internals',
      summary:
        'Hardware exception semantics when multiple instructions fault simultaneously across different pipeline stages, and how commit-point exception checking preserves the sequential execution illusion.',
      prerequisites: ['Section 2.2.1 (Hazards & Forwarding)'],
      terms: [
        'precise exception',
        'imprecise exception',
        'EPC',
        'exception status vector',
        'pipeline flush',
        'commit point',
        'synchronous fault',
        'asynchronous interrupt',
        'Reorder Buffer',
        'ROB',
      ],
      slides: [
        {
          id: 'why-pipelining-breaks-exceptions',
          title: 'Why Overlapping Instructions Shatter Naive Exception Handling',
          subtitle:
            'In a single-cycle CPU, only one instruction exists at a time. In a pipelined CPU, five instructions at different stages can fault out of program order on the exact same clock tick.',
          tag: 'Hardware Semantics',
          takeaway:
            'Exceptions can be detected out of program order across pipeline stages — trapping immediately corrupts architectural state and breaks fault restartability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <InFlightExceptionChaosSvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.7rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Fault (Recoverable)</div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Detected <em>before</em> commit (e.g., unmapped virtual page). OS fixes it (demand-paging from
                    disk) and <strong>restarts</strong> the same instruction (<code className="mono">PC</code>).
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.55rem 0.7rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Trap (Intentional)</div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Deliberate kernel call (e.g., <code className="mono">SYSCALL</code> or debugger breakpoint).
                    After kernel handling, execution resumes at the <strong>next</strong> instruction (
                    <code className="mono">PC + 4</code>).
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.55rem 0.7rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Abort (Unrecoverable)</div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Fatal hardware failure (e.g., ECC RAM parity / machine-check error). Program state cannot be
                    safely restarted; OS terminates the process.
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['synchronous exception', 'asynchronous interrupt', 'fault vs trap vs abort', 'EPC', 'Cause', 'ERET', 'restartable fault'],
          notes: (
            <>
              <p>
                In Chapter 1’s single-cycle processor, handling an exception (e.g., an unmapped virtual address, a
                misaligned memory access, or an illegal opcode) was trivial: stop the current instruction before
                it writes registers or RAM, save its address into the hardware{' '}
                <strong>Exception Program Counter (<code>EPC</code>)</strong> and record why it failed in the{' '}
                <strong>Exception Cause (<code>Cause</code>)</strong> control/status register, then jump to the{' '}
                <strong>OS trap handler</strong> (a privileged kernel routine). Once handled, the kernel executes{' '}
                <strong><code>ERET</code> (Exception Return)</strong> to jump back to <code>EPC</code>. Because
                only one instruction ran at a time, architectural state was automatically clean.
              </p>
              <p>
                Pipelining shatters that simplicity. Look at all 5 uniform instructions in flight on Cycle 5 above:
              </p>
              <ul>
                <li>
                  <strong>Different pipeline stages raise different exceptions:</strong> <code>IF</code> detects
                  instruction-fetch faults; <code>ID</code> detects illegal opcodes or privileged instructions;{' '}
                  <code>EX</code> detects arithmetic overflow; <code>MEM</code> detects{' '}
                  <strong>unmapped memory</strong> (page faults) or <strong>data alignment faults</strong> (e.g.,
                  reading an 8-byte word from an address not divisible by 8).
                </li>
                <li>
                  <strong>Out-of-order fault detection:</strong> A <em>younger</em> instruction (<code>I3</code>)
                  entering <code>ID</code> on Cycle 5 detects an illegal opcode on the <em>exact same cycle</em>{' '}
                  (or even earlier!) than an <em>older</em> instruction (<code>I1: LD</code>) reaches{' '}
                  <code>MEM</code> and triggers a data memory fault!
                </li>
                <li>
                  <strong>In-flight older &amp; younger neighbors:</strong> Meanwhile, older <code>I0: SUB</code>{' '}
                  must still finish committing in <code>WB</code>, while younger <code>I2: ADD</code> (in{' '}
                  <code>EX</code>) and <code>I4: ST</code> (in <code>IF</code>) must never commit any side effects.
                </li>
              </ul>
              <p>
                If hardware naively jumps to the OS trap handler the instant <code>I3</code> faults in{' '}
                <code>ID</code>, the kernel sees the wrong exception cause and half-committed neighbors — making it{' '}
                <strong>impossible</strong> to service recoverable faults (such as <strong>demand-paging</strong>,
                where the OS loads a missing page from disk into RAM) and cleanly restart <code>I1</code>!
              </p>
              <Callout kind="invariant" title="Synchronous Exceptions (Fault / Trap / Abort) vs. Asynchronous Interrupts">
                <strong>Synchronous exceptions</strong> are directly caused by executing a specific instruction
                (<strong>faults</strong> restart at <code>EPC</code>; <strong>traps</strong> like{' '}
                <code>SYSCALL</code> resume at <code>EPC + 4</code>; <strong>aborts</strong> terminate the
                process) and must be reported at that exact instruction’s boundary.{' '}
                <strong>Asynchronous interrupts</strong> (timer tick, NIC packet arrival) arrive from external
                hardware; the CPU may pick any clean instruction boundary, drain older instructions, flush younger
                ones, and enter the interrupt handler.
              </Callout>
            </>
          ),
        },
        {
          id: 'three-invariants-and-exception-vector',
          title: 'The Three Invariants of Precise Exceptions & Exception-Status Propagation',
          subtitle:
            'Hardware never traps eagerly in IF, ID, EX, or MEM — instead, every pipeline register carries an exception status vector down to the single in-order commit point (WB).',
          tag: 'Pipeline Internals',
          fragments: 2,
          takeaway:
            'Tag faults as they occur, suppress write-enable signals, and trap ONLY at the single in-order commit stage (WB) so exceptions are strictly delivered in program order.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.65rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>Invariant 1: Complete Prefix</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every instruction <strong>older</strong> than faulting <code className="mono">I_k</code>{' '}
                      has completely executed and committed all register &amp; memory updates.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.65rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>Invariant 2: Clean Suffix</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code className="mono">I_k</code> and every instruction <strong>younger</strong> than{' '}
                      <code className="mono">I_k</code> have <strong>zero visible effect</strong> on registers,
                      memory, or status flags.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.65rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>Invariant 3: Exact Restartable PC</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Hardware latches Exception PC (<code className="mono">EPC = PC(I_k)</code>) &amp;{' '}
                      <code className="mono">Cause</code>, flushes younger stages, and jumps to the OS handler so{' '}
                      Exception Return (<code className="mono">ERET</code>) restarts <code className="mono">I_k</code>.
                    </div>
                  </div>
                </Fragment>
              </div>

              <StateTrace
                title="End-of-Cycle Pipeline Register Contents (Exception Vector Checked Only at WB Commit)"
                columns={['Pipeline Register (Latched at Cycle End)', 'Hardware State', 'Transition']}
                steps={[
                  {
                    label: 'End of Cycle 4 (Pre-Fault)',
                    status: 'normal',
                    summary:
                      'During C4: I0 (SUB) ran MEM → latched into MEM/WB; I1 (LD @ 0x1004) ran EX → latched into EX/MEM; I2 (ADD @ 0x1008) ran ID → ID/EX; I3 (BAD_OP @ 0x100C) ran IF → IF/ID.',
                    state: {
                      'MEM/WB (Enters WB in C5)': 'I0: SUB | exc=NONE | RegWrite=1',
                      'EX/MEM (Enters MEM in C5)': 'I1: LD  | exc=NONE | MemRead=1',
                      'ID/EX (Enters EX in C5)': 'I2: ADD | exc=NONE | RegWrite=1',
                      'IF/ID (Enters ID in C5)': 'I3: BAD_OP | exc=NONE',
                      'EPC / Cause / PC': 'EPC=— | Cause=NONE | PC=0x1010',
                    },
                  },
                  {
                    label: 'End of Cycle 5 (Matches Slide 1 Snapshot — 2 Faults Tagged!)',
                    status: 'fault',
                    summary:
                      'During C5: I0 commits cleanly in WB! Meanwhile I1 faults in MEM (DATA_FAULT) AND younger I3 faults in ID (ILLEGAL_OP). Hardware does NOT trap yet — it tags both latches and masks I1’s RegWrite=0.',
                    state: {
                      'MEM/WB (Enters WB in C6)': 'I1: LD  | exc=DATA_FAULT | RegWrite=0 (masked!)',
                      'EX/MEM (Enters MEM in C6)': 'I2: ADD | exc=NONE | RegWrite=1',
                      'ID/EX (Enters EX in C6)': 'I3: BAD_OP | exc=ILLEGAL_OP | RegWrite=0',
                      'IF/ID (Enters ID in C6)': 'I4: ST  | exc=NONE',
                      'EPC / Cause / PC': 'EPC=— | Cause=NONE (deferred to WB!) | PC=0x1014',
                    },
                  },
                  {
                    label: 'Cycle 6 (WB Commit Point Traps & Flushes!)',
                    status: 'ok',
                    summary:
                      'I1 reaches WB with exc=DATA_FAULT! Because I1 is now the oldest unretired instruction (I0 committed in C5!), hardware raises DATA_FAULT, latches EPC=0x1004, FLUSHES EX/MEM, ID/EX, IF/ID (killing I2, I3’s premature ILLEGAL_OP & I4!), and jumps PC to TRAP_HANDLER.',
                    state: {
                      'MEM/WB (Commit Point)': 'TRAP FIRED → I1: LD (DATA_FAULT)',
                      'EX/MEM': 'FLUSHED (NOP) — I2 annihilated before WB!',
                      'ID/EX': 'FLUSHED (NOP) — I3 ILLEGAL_OP discarded!',
                      'IF/ID': 'FLUSHED (NOP) — I4 ST never reaches MEM!',
                      'EPC / Cause / PC': 'EPC=0x1004 | Cause=DATA_FAULT | PC=0xFFFF0000 (TRAP)',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['Complete Prefix', 'Clean Suffix', 'EPC', 'Cause', 'ERET', 'Exception Status Vector', 'Flush', 'Commit Point'],
          notes: (
            <>
              <p>
                Notice the elegance of the <strong>Exception-Status Vector</strong> mechanism in a uniform
                5-stage RISC pipeline (matching the exact 5 instructions from Slide 1):
              </p>
              <ol>
                <li>
                  Every pipeline register (<code>IF/ID</code>, <code>ID/EX</code>, <code>EX/MEM</code>,{' '}
                  <code>MEM/WB</code>) carries an extra few bits holding that instruction’s earliest detected
                  exception code (plus its <code>PC</code>), alongside its standard 1-bit write/read control
                  signals (<code>RegWrite</code> = enable register writeback, <code>MemWrite</code> = enable RAM
                  write, <code>MemRead</code> = enable RAM read).
                </li>
                <li>
                  When a stage detects a fault (e.g., <code>I3</code> decodes an illegal opcode in{' '}
                  <code>ID</code>, or <code>I1</code> faults in <code>MEM</code>), it does <em>not</em> alter{' '}
                  <code>PC</code> yet! It merely records the fault code into its outgoing pipeline register and
                  turns off its own write-enable signals (<code>RegWrite = 0</code>, <code>MemWrite = 0</code>).
                </li>
                <li>
                  <strong>Single Commit Point (<code>WB</code>):</strong> Only when an instruction reaches{' '}
                  <code>WB</code> (making it guaranteed to be the <em>oldest</em> in-flight instruction) does
                  hardware inspect <code>MEM/WB.exc</code>. If non-zero, hardware saves{' '}
                  <code>EPC = MEM/WB.PC</code> (Exception Program Counter) and <code>Cause = MEM/WB.exc</code>{' '}
                  (Exception Cause register), converts all younger pipeline registers (<code>IF/ID</code>,{' '}
                  <code>ID/EX</code>, <code>EX/MEM</code>) into <code>NOP</code> bubbles, and redirects{' '}
                  <code>PC</code> to the kernel’s trap handler. After handling, <code>ERET</code> (Exception
                  Return) restores <code>PC ← EPC</code>.
                </li>
              </ol>
              <Callout kind="invariant" title="Why Younger Stores Never Corrupt Memory Before Commit">
                Wait: a Store (<code>ST</code>) writes RAM in <code>MEM</code> — one stage <em>earlier</em> than{' '}
                <code>WB</code>! Doesn’t that violate Invariant 2 if the instruction immediately older than{' '}
                <code>ST</code> faults? Check the exact cycle alignment: when a younger <code>ST</code> enters{' '}
                <code>MEM</code>, its immediately older neighbor is simultaneously in <code>WB</code> (checking
                its exception vector!). If <code>WB</code> fires a trap, hardware immediately{' '}
                <strong>cancels the younger store’s write-enable signal (forcing <code>MemWrite = 0</code>)
                before the rising clock edge commits anything to RAM</strong> — keeping memory 100% clean!
              </Callout>
            </>
          ),
        },
        {
          id: 'multi-cycle-ops-and-rob-motivation',
          title: 'When Multi-Cycle Ops Break In-Order WB — Directly Motivating the Reorder Buffer',
          subtitle:
            'Fixed-latency 5-stage instructions reach WB strictly in program order. Add a 12-cycle divider or out-of-order ALU, and naive WB collapses into imprecise exceptions.',
          tag: 'Bridge to Chapter 4',
          takeaway:
            'To run variable-latency or out-of-order execution while preserving all 3 Precise Exception invariants, modern CPUs commit strictly in program order from a Reorder Buffer (ROB) + Store Buffer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MultiCycleRobMotivationSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>Partner to the ROB: The Store Buffer</div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                    <li>
                      <strong>Speculative write holding pen:</strong> Queues pending memory writes in FIFO order
                      and drains them to cache/RAM <em>only after</em> the store commits at the ROB head.
                    </li>
                    <li>
                      <strong>Store-to-load forwarding:</strong> Supplies pending store data directly to younger
                      loads matching the same address so execution never stalls waiting for commit.
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>Production Cost vs. Zero-Overhead JIT Null Checks</div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    Taking a real hardware exception costs <strong>thousands of cycles</strong> (full ROB flush +
                    privilege-ring switch to kernel + OS signal handler) — yet costs <strong>0 cycles when never
                    triggered</strong>! That is why Java HotSpot and V8 omit explicit <code className="mono">ptr == null</code>{' '}
                    branches on hot paths and rely on OS <code className="mono">SIGSEGV</code> traps for rare nulls.
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['variable-latency execution', 'imprecise exception', 'Reorder Buffer', 'ROB', 'in-order commit', 'Store Buffer', '#DE', 'FMA'],
          notes: (
            <>
              <p>
                Our clean Exception-Status Vector trick on Slide 2 relied on one hidden assumption: <strong>every
                instruction takes the exact same number of stages (5) to reach <code>WB</code></strong>, so
                instructions automatically arrive at <code>WB</code> in strict program order.
              </p>
              <p>
                The moment a real processor adds <strong>variable-latency functional units</strong> — such as a
                12–40 cycle integer/floating-point divider (<code>DIV</code>), a 4-cycle floating-point{' '}
                <strong>FMA</strong> (<em>Fused Multiply-Add</em>, computing <MathFormula tex="a \times b + c" />{' '}
                in a single instruction), or a cache miss taking 200 cycles — that assumption breaks:
              </p>
              <ul>
                <li>
                  An older <code>I0: DIV R8, R9, R0</code> sits in the divider for 12 cycles before discovering
                  a divide-by-zero fault (called <strong><code>#DE</code></strong>, Divide-by-Zero Error, on x86)
                  on Cycle 14.
                </li>
                <li>
                  Meanwhile, a younger <code>I1: ADD R3, R4, R5</code> sails through the 1-cycle integer ALU and
                  writes <code>R3</code> into the register file on Cycle 6 — <strong>8 cycles before</strong>{' '}
                  <code>I0</code> faults!
                </li>
                <li>
                  When <code>I0</code> finally raises <code>#DE</code>, the old value of <code>R3</code> is gone
                  forever. The CPU has violated Invariant 2 (Clean Suffix), producing an{' '}
                  <strong>imprecise exception</strong>!
                </li>
              </ul>
              <Callout kind="production" title="History & Modern Silicon: Why Imprecise Exceptions Died">
                Early high-speed supercomputers and RISC chips (IBM 360/91, Cray-1, DEC Alpha 21064/21164)
                actually exposed <strong>imprecise floating-point exceptions</strong> to software — forcing Alpha
                compilers to insert expensive <strong><code>TRAPB</code> (Trap Barrier)</strong> instructions that
                stalled the pipeline whenever precise IEEE 754 exception handling was requested! Modern
                general-purpose ISAs (x86-64, ARM64, RISC-V) forbid imprecise exceptions because virtual memory
                demand paging, OS signals, hardware debuggers, and JIT runtimes (Java HotSpot / V8 implicit null
                checks via <code>SIGSEGV</code>) all depend on exact, restartable architectural state.
              </Callout>
              <p>
                <strong>Forward Link to Chapter 4 (Out-of-Order Execution):</strong> How do modern CPUs let{' '}
                <code>I1: ADD</code> execute immediately without stalling behind <code>I0: DIV</code>,{' '}
                <em>and</em> still guarantee all 3 Precise Exception invariants? They decouple{' '}
                <strong>execution completion</strong> from <strong>architectural commit</strong> using a
                circular FIFO queue called the <strong>Reorder Buffer (ROB)</strong> paired with a{' '}
                <strong>Store Buffer</strong> (which buffers speculative memory writes until ROB-head commit while
                forwarding their values to younger loads). Younger instructions write speculative results into the
                ROB — never directly into the architectural register file or RAM — and only commit permanently at
                the <strong>HEAD</strong> of the ROB in strict program order. If the HEAD faults, hardware drops
                the tail of the ROB and discards uncommitted Store Buffer entries in 1 cycle! (Just as with branch
                flushes in Section 2.2.2, discarding speculative ROB entries keeps <em>architectural</em> state
                pristine, though speculative cache accesses performed before the fault can leave cache-timing
                traces exploited by Spectre/Meltdown — Chapters 3 &amp; 4.)
              </p>
            </>
          ),
          references: [
            {
              label: 'Implementing Precise Interrupts in Pipelined Processors',
              authors: 'James E. Smith & Andrew R. Pleszkun',
              venue: 'IEEE Transactions on Computers (originally ISCA 1985)',
              year: 1988,
              note: 'Seminal paper introducing the Reorder Buffer (ROB), History Buffer, and Future File to guarantee precise exceptions across variable-latency and out-of-order pipelines.',
            },
          ],
        },
        {
          id: 'precise-exceptions-check',
          title: 'Retrieval Check: Resolving Simultaneous Out-of-Order Pipeline Exceptions',
          subtitle:
            'Apply the 3 Precise Exception invariants when three instructions fault on the same clock tick in three different pipeline stages.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario={`5-stage pipeline with precise exceptions checked at WB. On Cycle 5, three instructions fault simultaneously:\n• I1 (older,   PC=0x1004) in MEM → Data Alignment Fault\n• I2 (middle,  PC=0x1008) in EX  → Integer Overflow\n• I3 (younger, PC=0x100C) in ID  → Illegal Opcode`}
              prompt="Which exception must the hardware deliver to the OS trap handler, and what happens to I2 and I3?"
              options={[
                {
                  id: 'a',
                  label: 'Deliver Illegal Opcode at EPC=0x100C (I3) because ID is earliest in pipeline',
                  detail: 'Traps on the earliest pipeline stage rather than oldest program-order instruction',
                },
                {
                  id: 'b',
                  label: 'Deliver all three exceptions sequentially before flushing the pipeline',
                  detail: 'Allows younger I2 and I3 to trap even though older I1 faulted',
                },
                {
                  id: 'c',
                  label: 'Trap Data Alignment at EPC=0x1004 (I1) at WB; squash I2 & I3 cleanly',
                  detail: 'Program order (I1 < I2 < I3) strictly overrides pipeline stage order; I2 & I3 are completely annihilated',
                },
                {
                  id: 'd',
                  label: 'Commit I1 register writeback first, then trap at EPC=0x1008 (I2)',
                  detail: 'Violates Invariant 2 by letting faulting I1 mutate registers',
                },
              ]}
              correctId="c"
              explanation="Precise exceptions strictly follow program order, never pipeline-stage order. On Cycle 5, hardware records all three fault tags in their respective pipeline registers without trapping yet. On Cycle 6, I1 (oldest, PC=0x1004) reaches the WB commit point first: hardware suppresses I1’s writeback, sets EPC=0x1004 and Cause=Data Alignment Fault, and flushes I2 and I3 out of the pipeline — discarding their overflow and illegal-opcode tags completely with zero register or memory side effects."
            />
          ),
          terms: ['program order', 'EPC', 'WB commit', 'pipeline flush', 'Data Alignment Fault'],
          notes: (
            <p>
              Think about <em>why</em> discarding <code>I3</code>’s illegal-opcode fault is semantically
              mandatory: if the OS handler for <code>I1</code>’s fault terminates the process (or redirects
              execution to a signal handler), <code>I3</code> was <em>never supposed to execute</em> in the
              sequential architectural model! Delivering <code>I3</code>’s trap first would expose an
              impossible ghost exception from speculative pipelining.
            </p>
          ),
        },
      ],
    },
  ],
};
