import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function SamplingVsInstrumentationSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Compiler Instrumentation injecting entry and exit hooks on every call versus PMU Timer Sampling interrupting every 10 milliseconds at 99 Hertz"
    >
      {/* Left: Instrumentation */}
      <rect x="14" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Instrumentation (-pg / mcount) — Every Call Hooked
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Compiler injects enter/exit stubs on every function invocation
      </text>

      {[0, 1, 2, 3].map((i) => {
        const x = 32 + i * 88;
        return (
          <g key={`inst-${i}`}>
            <rect x={x} y="72" width="22" height="36" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
            <text x={x + 11} y="94" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
              in
            </text>
            <rect x={x + 24} y="72" width="34" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
            <text x={x + 41} y="94" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              fn()
            </text>
            <rect x={x + 60} y="72" width="22" height="36" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
            <text x={x + 71} y="94" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
              out
            </text>
          </g>
        );
      })}

      <rect x="30" y="128" width="354" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="148" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Observer Effect: 300%+ slowdown on 10 ns getters
      </text>
      <text x="207" y="165" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Blocks compiler inlining + thrash Instruction Cache (ICache)
      </text>
      <text x="207" y="179" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Hot tiny functions look artificially slow!
      </text>

      {/* Right: Statistical Sampling */}
      <rect x="420" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Statistical Sampling (perf -F 99) — 99 Hz NMI
      </text>
      <text x="436" y="50" fontSize="9.6" fill="var(--text-muted)">
        Performance Monitoring Unit (PMU) Non-Maskable Interrupt (NMI)
      </text>

      <rect x="438" y="72" width="348" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="612" y="94" textAnchor="middle" fontSize="9.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
        unmodified, fully inlined machine code (0 hook overhead)
      </text>

      {[486, 612, 738].map((sx, idx) => (
        <g key={`smp-${idx}`}>
          <line x1={sx} y1="60" x2={sx} y2="116" stroke="var(--warn)" strokeWidth="2.2" />
          <circle cx={sx} cy="60" r="4" fill="var(--warn)" />
          <text x={sx} y="125" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
            sample #{idx + 1}
          </text>
        </g>
      ))}

      <rect x="436" y="136" width="354" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="156" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        &lt; 1% CPU overhead · Safe for live production
      </text>
      <text x="613" y="173" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Prime 99 Hz avoids lockstep aliasing with 100 Hz (10 ms) OS ticks
      </text>
    </svg>
  );
}

function FlameGraphAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Conversion from collapsed stack samples on the left to a proportional Brendan Gregg Flame Graph on the right with alphabetical sibling sorting"
    >
      {/* Left: Folded stacks */}
      <rect x="14" y="10" width="278" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Folded Stack Counts (1,000 samples)
      </text>
      <text x="28" y="48" fontSize="9.5" fill="var(--text-muted)">
        One line per unique call path; count = hits
      </text>

      {[
        { y: 66, line: 'main;auth;sha256         220', tone: 'var(--teal)' },
        { y: 92, line: 'main;parse;decode_utf8   180', tone: 'var(--accent)' },
        { y: 118, line: 'main;parse;gzip_inflate  480', tone: 'var(--danger)' },
        { y: 144, line: 'main;write;memcpy        120', tone: 'var(--warn)' },
      ].map((row) => (
        <g key={row.line}>
          <rect x="26" y={row.y - 13} width="254" height="20" rx="4" fill="var(--bg-code)" stroke="var(--border)" />
          <text x="32" y={row.y} fontSize="9.6" fontWeight="600" fontFamily="var(--font-mono)" fill={row.tone}>
            {row.line}
          </text>
        </g>
      ))}

      <rect x="26" y="168" width="254" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="153" y="183" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        Sibling frames sorted A → Z
      </text>
      <text x="153" y="197" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        auth (22%) · parse (66%) · write (12%)
      </text>

      {/* Arrow */}
      <line x1="296" y1="112" x2="324" y2="112" stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="324,107 334,112 324,117" fill="var(--accent)" />

      {/* Right: Flame Graph */}
      <rect x="338" y="10" width="468" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="354" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2. On-CPU Flame Graph (Width = % of Samples)
      </text>
      <text x="354" y="48" fontSize="9.5" fill="var(--text-muted)">
        Top plateau = function on CPU when NMI fired (self time)
      </text>

      {/* Level 0: main (100% -> 436px) */}
      <rect x="354" y="150" width="436" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="572" y="166" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        main (100% — 1,000 samples)
      </text>

      {/* Level 1: auth 22% (96px), parse 66% (288px), write 12% (52px) */}
      <rect x="354" y="122" width="94" height="24" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
      <text x="401" y="138" textAnchor="middle" fontSize="9.6" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
        auth (22%)
      </text>

      <rect x="450" y="122" width="286" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="593" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        parse (66% inclusive)
      </text>

      <rect x="738" y="122" width="52" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="764" y="138" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
        write
      </text>

      {/* Level 2 leaves */}
      <rect x="354" y="94" width="94" height="24" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="401" y="110" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        sha256
      </text>

      <rect x="450" y="94" width="76" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="488" y="110" textAnchor="middle" fontSize="8.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
        decode_utf8
      </text>

      <rect x="528" y="94" width="208" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="632" y="110" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        gzip_inflate (48% self!)
      </text>

      <rect x="738" y="94" width="52" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="764" y="110" textAnchor="middle" fontSize="8.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
        memcpy
      </text>

      {/* X-axis warning */}
      <text x="572" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Wide top plateau = hottest CPU leaf (optimize here first!)
      </text>
      <line x1="354" y1="184" x2="790" y2="184" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="572" y="201" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        X-axis is ALPHABETICAL merge order — NOT chronological wall-clock time!
      </text>
    </svg>
  );
}

function OnCpuVsOffCpuSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Request timeline of 500 milliseconds showing 5 milliseconds On-CPU service time and 495 milliseconds Off-CPU futex and Input Output wait time"
    >
      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Why On-CPU Profilers Miss 99% of a 500 ms Request (Response Time R = Wait W + Service S)
      </text>

      {/* Timeline bar */}
      <rect x="30" y="54" width="60" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="60" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2ms CPU
      </text>

      <rect x="94" y="54" width="380" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="284" y="71" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        340 ms Off-CPU: futex_wait_queue()
      </text>
      <text x="284" y="84" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Thread descheduled (TASK_INTERRUPTIBLE) — 0 PMU cycles!
      </text>

      <rect x="478" y="54" width="230" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="593" y="71" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        155 ms Off-CPU: fsync() I/O
      </text>
      <text x="593" y="84" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Blocked waiting on NVMe storage queue
      </text>

      <rect x="712" y="54" width="76" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="750" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3ms CPU
      </text>

      {/* Two summary boxes */}
      <rect x="30" y="108" width="372" height="64" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="44" y="128" fontSize="10.1" fontWeight="700" fill="var(--ok)">
        On-CPU Flame Graph (5 ms = 100% of CPU samples)
      </text>
      <text x="44" y="145" fontSize="9" fill="var(--text-secondary)">
        Sees only the 2 ms + 3 ms green slices! Normalizes 5 ms to
      </text>
      <text x="44" y="160" fontSize="9" fill="var(--text-muted)">
        full width, inflating JSON serialization to 60% (actually 3 ms).
      </text>

      <rect x="416" y="108" width="372" height="64" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="430" y="128" fontSize="10.1" fontWeight="700" fill="var(--danger)">
        Off-CPU Flame Graph (495 ms = 99% of Wall Time)
      </text>
      <text x="430" y="145" fontSize="9" fill="var(--text-secondary)">
        Captures stack + ns delta on every sched_switch sleep event:
      </text>
      <text x="430" y="160" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        68% futex_wait_queue · 31% blk_mq_submit_bio (fsync)
      </text>
    </svg>
  );
}

export const samplingAndFlameGraphsTopic: Topic = {
  id: 'sampling-and-flame-graphs',
  number: '3.1',
  title: 'Sampling Profilers, Stack Unwinding & Flame Graphs',
  summary:
    'Why instrumentation distorts hot paths, how statistical sampling works without aliasing, frame-pointer (-fno-omit-frame-pointer) vs. DWARF stack walking, and reading Brendan Gregg’s On-CPU vs. Off-CPU Flame Graphs.',
  status: 'ready',
  sections: [
    {
      id: 'sampling-vs-instrumentation-unwinding',
      number: '3.1.1',
      title: 'Sampling vs. Instrumentation & Frame-Pointer vs. DWARF Unwinding',
      depth: 'concept',
      summary:
        'Separate statistical PMU sampling from compiler instrumentation, understand prime-frequency 99 Hz sampling, and compare Frame Pointers against DWARF, ORC, and Intel LBR unwinding.',
      terms: [
        'Performance Monitoring Unit (PMU)',
        'Non-Maskable Interrupt (NMI)',
        'Frame Pointer (RBP)',
        'Debugging With Attributed Record Formats (DWARF)',
        'Oops Rewind Capability (ORC)',
        'Last Branch Record (LBR)',
      ],
      slides: [
        {
          id: 'sampling-vs-instrumentation-observer',
          title: 'Sampling vs. Instrumentation: The Observer Effect on Hot Paths',
          subtitle:
            'Why compiler-injected entry/exit hooks distort microsecond code, and how Performance Monitoring Unit (PMU) timer sampling at 99 Hertz (Hz) avoids aliasing',
          tag: 'Concept · Profiler Overhead',
          fragments: 2,
          takeaway:
            'Instrumentation scales overhead with call count (crushing tiny hot functions); statistical sampling scales overhead strictly with sample rate (<1% at 99 Hz).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SamplingVsInstrumentationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Why Instrumentation Lies on Tiny Functions
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Compiler instrumentation (<code>gcc -pg</code> / <code>mcount</code>) inserts entry/exit hooks on
                      every call, adding <code>~15–40 ns</code> and blocking function inlining + thrashing Instruction
                      Cache (<strong>ICache</strong>). A <code>5 ns</code> getter slows down <code>6×</code> and falsely
                      claims <code>80%</code> of runtime!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Why 99 Hz Instead of 100 Hz? (Beat Aliasing)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Hardware <strong>Performance Monitoring Unit (PMU)</strong> counters fire a{' '}
                      <strong>Non-Maskable Interrupt (NMI)</strong> (cannot be ignored by normal locks) at a fixed
                      period. Operating System (OS) ticks often run at <code>100 Hz</code> (<code>10 ms</code>);
                      sampling at coprime <code>99 Hz</code> (<code>10.10 ms</code>) drifts cleanly across phases without
                      aliasing.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A statistical profiler programs the Central Processing Unit (CPU) Performance Monitoring Unit (PMU)
                overflow counter (for example, every <code>10,101,010 ns</code> for <code>99 Hz</code> or every{' '}
                <code>N</code> unhalted clock cycles). When the counter overflows, the hardware raises a Non-Maskable
                Interrupt (NMI) that captures the Instruction Pointer (<code>RIP</code>) and stack trace in kernel
                space.
              </p>
              <Callout kind="pitfall" title="Safepoint Bias in Managed Runtimes">
                In Java Virtual Machine (JVM) profilers before <code>AsyncGetCallTrace</code> (such as{' '}
                <code>async-profiler</code>), profilers that wait for JVM Global Safepoints suffer{' '}
                <strong>safepoint bias</strong> (Mytkowicz et al., PLDI 2010): tight uncounted loops without safepoint
                polls never appear in the profile, attributing 100% of CPU time to the allocation or method call right
                after the loop. Hardware PMU NMI sampling bypasses safepoint polls entirely.
              </Callout>
            </>
          ),
          terms: ['Performance Monitoring Unit (PMU)', 'Non-Maskable Interrupt (NMI)', 'Observer Effect'],
          references: [
            {
              label: 'gprof: A Call Graph Execution Profiler',
              authors: 'Graham, S. L., Kessler, P. B., & McKusick, M. K.',
              venue: 'ACM SIGPLAN Notices, 17(6), pp. 120–126',
              year: 1982,
            },
            {
              label: 'Evaluating the Accuracy of Java Profilers',
              authors: 'Mytkowicz, T., Diwan, A., Hauswirth, M., & Sweeney, P. F.',
              venue: 'Proceedings of ACM SIGPLAN PLDI, pp. 187–197',
              year: 2010,
            },
          ],
        },
        {
          id: 'frame-pointers-vs-dwarf-unwinding',
          title: 'Stack Walking: Frame Pointers (-fno-omit-frame-pointer) vs. DWARF',
          subtitle:
            'How the Linux kernel walks the Application Binary Interface (ABI) Base Pointer (RBP) chain in nanoseconds vs. copying 8 KiB stacks for Debugging With Attributed Record Formats (DWARF) Call Frame Information (CFI)',
          tag: 'Concept · ABI & Stack Unwinding',
          fragments: 0,
          takeaway:
            'Compiling with -fno-omit-frame-pointer preserves a 2-load-per-frame RBP linked list so the kernel can unwind 30 frames in ~150 ns without copying raw user stacks.',
          visual: (
            <CodeWalkthrough
              title="x86-64 System V ABI Stack Frame & Kernel Unwinder"
              filename="stack_walk.asm"
              language="nasm"
              code={`; Compiled WITH -fno-omit-frame-pointer (System V AMD64 ABI):
parse_record:
    push    rbp                 ; 1. Save caller's Base Pointer (RBP) on stack
    mov     rbp, rsp            ; 2. Link RBP -> [caller_RBP | return_RIP]
    sub     rsp, 32             ; 3. Allocate 32 bytes of local stack variables
    call    decode_varint       ; 4. Pushes return RIP, jumps to callee

; Kernel NMI Unwinder (perf record -F 99 -g):
;   frame[0] = regs->rip
;   rbp = regs->rbp
;   while (rbp && depth < 127):
;       ret_rip = *(uint64_t *)(rbp + 8)   ; 1 pointer load!
;       rbp     = *(uint64_t *)(rbp + 0)   ; walk linked list

; Compiled WITHOUT frame pointers (-O2 default on old x86-64 distros):
;   RBP used as general-purpose register -> linked list is BROKEN!
;   Fallback: perf record --call-graph dwarf
;     1. Kernel copies 8,192 bytes (8 KiB) of user stack per NMI sample!
;     2. Offline decoder parses .eh_frame DWARF CFI tables in user space.`}
              steps={[
                {
                  title: 'Prologue Links the Frame Chain',
                  lines: [2, 3, 4],
                  tag: 'PROLOGUE',
                  explanation:
                    'Under -fno-omit-frame-pointer, every non-leaf function pushes the caller’s Base Pointer (RBP) right below the return Instruction Pointer (RIP) and points RBP to that pair. Stack frames form an intrusive singly linked list in memory.',
                },
                {
                  title: 'Call Pushes Return Address',
                  lines: [5],
                  tag: 'CALL',
                  explanation:
                    'Executing call pushes the next RIP onto the Stack Pointer (RSP), so inside decode_varint, [RBP + 8] always holds the caller’s return RIP and [RBP + 0] holds the previous RBP.',
                },
                {
                  title: 'Kernel Pointer-Chasing Unwind',
                  lines: [7, 8, 9, 10, 11, 12],
                  tag: 'KERNEL NMI',
                  explanation:
                    'Inside an NMI handler, Linux cannot safely parse complex Executable and Linkable Format (ELF) metadata. With frame pointers intact, the kernel walks the entire call stack via safe copy_from_user_nmi() pointer reads in ~150 ns.',
                },
                {
                  title: 'Why Omitting RBP Forces Heavy DWARF Copies',
                  lines: [14, 15, 16, 17, 18],
                  tag: 'DWARF FALLBACK',
                  explanation:
                    'GCC/Clang -O2 historically omitted frame pointers on x86-64 to free RBP as a 15th general-purpose register. Without RBP, perf --call-graph dwarf must copy 8 KiB of raw user stack per sample into perf.data and decode .eh_frame tables offline—raising overhead 10–30× and breaking deep (>8 KiB) call stacks.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the trade-off that drove Meta, Google, Fedora (F38+), and Ubuntu (24.04+) to enable{' '}
                <code>-fno-omit-frame-pointer</code> system-wide: sacrificing 1 general-purpose register (<code>RBP</code>
                ) costs roughly <code>0.5–1.5%</code> baseline throughput on register-starved x86-64 loops, while
                unlocking zero-copy, always-on fleet profiling at <code>&lt;1%</code> overhead. On ARM64 (AArch64),
                register <code>x29</code> is dedicated as the Frame Pointer by the Application Binary Interface (ABI),
                so frame-pointer unwinding is practically free.
              </p>
              <Callout kind="production" title="Kernel ORC & Intel LBR Alternatives">
                Inside the Linux kernel itself, <code>Oops Rewind Capability (ORC)</code> replaces DWARF with flat
                sorted tables keyed by instruction address (<code>objtool</code> generates them at kernel build time),
                giving exact unwinding without frame pointers. In user space, Intel <code>Last Branch Record (LBR)</code>{' '}
                records the last 32 taken call/return branches in hardware registers (<code>perf record --call-graph lbr</code>),
                adding near-zero CPU overhead—though depth is capped at 32 frames.
              </Callout>
            </>
          ),
          terms: [
            'Application Binary Interface (ABI)',
            'Base Pointer (RBP)',
            'Instruction Pointer (RIP)',
            'Executable and Linkable Format (ELF)',
            'Oops Rewind Capability (ORC)',
            'Last Branch Record (LBR)',
          ],
          references: [
            {
              label: 'System V Application Binary Interface: AMD64 Architecture Processor Supplement',
              authors: 'Matz, M., Hubička, J., Jaeger, A., & Mitchell, M.',
              venue: 'x86-64 psABI Specification',
              year: 2013,
            },
            {
              label: 'The Linux Kernel ORC Unwinder Documentation',
              authors: 'Poimboeuf, J. & Linux Kernel Contributors',
              venue: 'Linux Kernel Documentation (Documentation/x86/orc-unwinder.rst)',
              year: 2017,
            },
          ],
        },
        {
          id: 'unwinding-cost-comparison',
          title: 'Stack Unwinding Cost Model: FP vs. LBR vs. DWARF',
          subtitle:
            'Comparing per-sample byte footprint and profiler latency across Frame Pointers (FP), Intel Last Branch Record (LBR), and Debugging With Attributed Record Formats (DWARF)',
          tag: 'Concept · Cost Model',
          fragments: 2,
          takeaway:
            'DWARF unwinding transfers ~64× more bytes per sample than Frame Pointers; use FP or LBR for continuous production profiling and DWARF only for short debugging captures.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Data Captured Per Sample (Bytes written to perf ring buffer)"
                defaultScale="log"
                items={[
                  {
                    label: 'Instruction Pointer only (no stacks)',
                    sublabel: 'perf record -F 99 (flat function histogram)',
                    value: 32,
                    displayValue: '32 B / sample',
                    tone: 'ok',
                  },
                  {
                    label: 'Frame Pointer Walk (-fno-omit-frame-pointer)',
                    sublabel: 'Kernel reads ~20 RBP pointers -> 160 B stack IDs',
                    value: 192,
                    displayValue: '~192 B / sample',
                    tone: 'accent',
                  },
                  {
                    label: 'Intel LBR Hardware Call Stack',
                    sublabel: '32 hardware branch-from/to pairs (no stack copy)',
                    value: 544,
                    displayValue: '~544 B / sample',
                    tone: 'teal',
                  },
                  {
                    label: 'DWARF User-Stack Snapshot (--call-graph dwarf)',
                    sublabel: 'Copies 8,192 B raw user stack per sample for offline .eh_frame unwind',
                    value: 8256,
                    displayValue: '8,256 B / sample',
                    tone: 'danger',
                  },
                ]}
                footnote="At 99 Hz across 64 cores (6,336 samples/s), DWARF generates ~52 MB/s of perf.data vs ~1.2 MB/s for Frame Pointers."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Just-In-Time (JIT) &amp; Stripped Binaries</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      JIT runtimes (V8, HotSpot, LuaJIT) emit machine code at runtime with no ELF{' '}
                      <code>.eh_frame</code>! Enabling frame pointers plus a <code>/tmp/perf-&lt;pid&gt;.map</code>{' '}
                      symbol file lets <code>perf</code> and Extended Berkeley Packet Filter (eBPF) profilers symbolize
                      mixed C++/JIT stacks cleanly.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Broken Stacks = Orphaned Top Leaves
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If even one shared library (like <code>libc.so</code> or <code>libz.so</code>) lacks frame
                      pointers while your binary has them, stack walking breaks at that library boundary—creating
                      disconnected <code>[unknown]</code> stubs in your Flame Graph.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In addition to memory bandwidth, <code>DWARF</code> unwinding suffers a depth ceiling: if a deep
                recursive parser or C++ template stack exceeds the default <code>8,192 B</code> snapshot window, the
                bottom of the call stack (near <code>main()</code>) is truncated and cannot be merged into the root
                Flame Graph tree. Increasing <code>--call-graph dwarf,32768</code> fixes truncation at the cost of{' '}
                <code>&gt;200 MB/s</code> ring-buffer traffic on 64-core servers!
              </p>
            </>
          ),
          terms: ['Just-In-Time (JIT)', 'perf.map'],
        },
        {
          id: 'check-sampling-and-unwinding',
          title: 'Diagnostic Check: Sampling Aliasing & Stack Unwinding',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          takeaway:
            'Always pair statistical NMI sampling at a non-harmonic rate (99 Hz) with -fno-omit-frame-pointer across both application and shared libraries.',
          visual: (
            <CheckQuestion
              scenario="An engineer compiles a tight C++ parser with -O2 (omitting frame pointers on x86-64) and profiles it in production. First they try gcc -pg instrumentation, which cuts throughput by 4× and flags a 4 ns helper is_digit() as 65% of runtime. Next they switch to perf record -F 99 -g, which has <1% overhead but displays flat, disconnected unknown call stacks."
              prompt="Which diagnosis and fix correctly resolves BOTH profiling failures?"
              options={[
                {
                  id: 'a',
                  label: '-pg suffered call-count observer effect on is_digit(); recompile with -O2 -fno-omit-frame-pointer for perf -F 99 -g',
                  detail: 'Removes per-call instrumentation bias while restoring the RBP linked list for <1% kernel unwinding.',
                },
                {
                  id: 'b',
                  label: 'perf -F 99 aliases with 100 Hz kernel ticks; raise sampling to -F 1000 with -pg enabled',
                  detail: 'Higher sampling frequency cancels instrumentation overhead and repairs missing RBP frames.',
                },
                {
                  id: 'c',
                  label: 'gcc -pg is unbiased because every call is counted; perf dropped frames due to NMI safepoint bias',
                  detail: 'Hardware PMU NMIs skip leaf functions unless safepoint polling is inserted by GCC.',
                },
                {
                  id: 'd',
                  label: 'Use --call-graph dwarf in production at 9,999 Hz because DWARF copies only 32 bytes per sample',
                  detail: 'DWARF unwinding runs inside the NMI handler with zero stack copying.',
                },
              ]}
              correctId="a"
              explanation="Instrumentation (-pg) injects enter/exit hooks on every call, artificially inflating tiny functions like is_digit() and blocking inlining. perf record -F 99 -g eliminates instrumentation bias (and 99 Hz avoids 100 Hz aliasing), but -O2 omitted frame pointers (RBP), breaking the kernel’s frame-pointer walk. Recompiling with -O2 -fno-omit-frame-pointer restores full call stacks at <1% overhead."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the reasoning:</strong> First, why did <code>is_digit()</code> jump to 65%? Because
                instrumentation overhead scales with <em>call count</em>, penalizing 4 ns helpers disproportionately.
                Second, why did <code>perf -F 99 -g</code> show <code>[unknown]</code> stacks? Because <code>-O2</code>{' '}
                repurposed register <code>RBP</code> as a scratch register, breaking the frame-pointer chain.
              </p>
              <p>
                Notice why the distractors fail: (B) combining <code>-pg</code> with <code>perf</code> keeps the 4×
                instrumentation slowdown; (C) hardware PMU NMIs do NOT have safepoint bias (JVM safepoint profilers do);
                and (D) <code>DWARF</code> copies <code>8,192 B</code> of user stack per sample rather than decoding in
                NMI context.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'on-cpu-vs-off-cpu-flame-graphs',
      number: '3.1.2',
      title: 'On-CPU vs. Off-CPU Flame Graphs (Brendan Gregg)',
      depth: 'mechanism',
      summary:
        'Decode folded stack aggregation, avoid the X-axis chronological-time trap, and combine On-CPU PMU profiles with Off-CPU sched_switch tracing to expose futex and I/O waits.',
      prerequisites: ['Section 3.1.1 (PMU Sampling & Frame Pointers)'],
      terms: [
        'On-CPU Flame Graph',
        'Off-CPU Flame Graph',
        'Fast Userspace Mutex (futex)',
        'sched_switch Tracepoint',
      ],
      slides: [
        {
          id: 'flame-graph-anatomy-x-axis',
          title: 'Anatomy of a Flame Graph: Folding Stacks into Icicles of CPU Time',
          subtitle:
            'How Brendan Gregg’s Flame Graph merges identical call prefixes alphabetically—and why the X-axis is NEVER wall-clock time',
          tag: 'Mechanism · Flame Graphs',
          fragments: 2,
          takeaway:
            'In a Flame Graph, Y is stack depth, width is sample share (inclusive time), top plateaus are active leaf self-time, and X is alphabetical merge order—never chronological time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FlameGraphAnatomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Inclusive Width vs. Self Plateau</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>parse()</code> spans <code>66%</code> width (inclusive time of itself plus callees). Look
                      upward for wide unoccluded <strong>top plateaus</strong>: <code>gzip_inflate()</code> has a{' '}
                      <code>48%</code> exposed roof, meaning <code>48%</code> of all samples interrupted directly inside{' '}
                      <code>gzip_inflate()</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Avoid the #1 Misreading: X-Axis ≠ Time
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Seeing <code>auth</code> on the left and <code>write</code> on the right does{' '}
                      <strong>not</strong> mean <code>auth</code> ran before <code>write</code>! Sibling frames are
                      sorted alphabetically (<code>a &lt; p &lt; w</code>) purely so identical subtrees merge into wide,
                      readable spans.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before Flame Graphs (Gregg, 2011 / CACM 2016), profiling hundreds of threads produced multi-megabyte text
                trees where the same <code>gzip_inflate</code> bottleneck was split across 20 slightly different call
                depths. Sorting siblings alphabetically and aggregating identical stack prefixes collapses 100,000 raw
                samples into a single visual where any bottleneck &gt;5% jumps out immediately.
              </p>
              <Callout kind="invariant" title="Flame Chart vs. Flame Graph">
                If you genuinely need chronological X-axis order (for example, to see a single request’s phases over
                time), you want a <strong>Flame Chart</strong> (like Chrome DevTools Performance or Perfetto timelines),
                not a <strong>Flame Graph</strong>. Flame Graphs intentionally discard timestamps to maximize
                statistical aggregation across thousands of requests.
              </Callout>
            </>
          ),
          terms: ['On-CPU Flame Graph', 'Inclusive Time', 'Self Time', 'Flame Chart'],
          references: [
            {
              label: 'The Flame Graph',
              authors: 'Gregg, B.',
              venue: 'Communications of the ACM, 59(6), pp. 48–57',
              year: 2016,
            },
          ],
        },
        {
          id: 'on-cpu-vs-off-cpu-blind-spot',
          title: 'The Blind Spot of On-CPU Profiling: Why Idle Threads Vanish',
          subtitle:
            'Connecting Chapter 2’s Response Time equation (R = W + S) to On-CPU Service Time (S) versus Off-CPU Fast Userspace Mutex (futex) and Input/Output (I/O) Wait Time (W)',
          tag: 'Mechanism · On-CPU vs. Off-CPU',
          fragments: 2,
          takeaway:
            'Timer-based On-CPU profilers capture zero samples while a thread sleeps on futex, epoll, or disk I/O; normalized 100% On-CPU graphs make trivial CPU work look huge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <OnCpuVsOffCpuSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. The Normalization Trap (5 ms = 100%)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If a request takes <code>500 ms</code> wall time with only <code>5 ms</code> <strong>On-CPU</strong>{' '}
                      (actively executing instructions on a core), an On-CPU Flame Graph still stretches those{' '}
                      <code>5 ms</code> of samples across <code>100%</code> of image width! Optimizing a 60%-wide frame
                      saves at most <code>3 ms</code> (<code>0.6%</code> of total latency).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. What Off-CPU Flame Graphs Capture
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      An <strong>Off-CPU Flame Graph</strong> weights each call stack by{' '}
                      <strong>nanoseconds spent descheduled</strong> (<code>TASK_INTERRUPTIBLE</code> /{' '}
                      <code>TASK_UNINTERRUPTIBLE</code> sleep, traced at kernel <code>sched_switch</code> events)—exposing{' '}
                      <strong>Fast Userspace Mutex (futex)</strong> lock waits, <code>fsync()</code> NVMe stalls, and
                      blocking RPCs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <code>500 ms</code> timeline at the top of the slide from left to right: the thread runs{' '}
                <strong>On-CPU</strong> for just <code>2 ms</code> (green), sleeps <code>340 ms</code> waiting on a
                contended mutex (<code>futex_wait_queue</code>, red), sleeps another <code>155 ms</code> waiting on{' '}
                <code>fsync()</code> disk flush (purple), and finishes with <code>3 ms</code> of JSON encoding On-CPU.
              </p>
              <p>
                Always ask two questions before opening any Flame Graph: <em>“How busy were the CPUs during this capture?”</em>{' '}
                and <em>“Did our target latency come from CPU service time S or blocked wait time W?”</em> Whenever CPU
                utilization is low (e.g., 10–30%) while tail latency is high, an On-CPU Flame Graph hides 90%+ of the
                latency off-screen—you must capture an Off-CPU Flame Graph instead.
              </p>
            </>
          ),
          terms: ['Off-CPU Flame Graph', 'Fast Userspace Mutex (futex)', 'Non-Volatile Memory Express (NVMe)'],
        },
        {
          id: 'off-cpu-sched-switch-sequence',
          title: 'Measuring Off-CPU Time: sched_switch Tracepoints & Wait Aggregation',
          subtitle:
            'How kernel scheduler tracepoints pair context-switch-out and context-switch-in timestamps to build Off-CPU Flame Graphs without user-space event floods',
          tag: 'Mechanism · Scheduler Tracing',
          fragments: 0,
          takeaway:
            'Instrumenting sched:sched_switch in kernel space tracks exact per-thread descheduled duration (t_on − t_off) and folds the blocking call stack directly in an eBPF map.',
          visual: (
            <SequenceDiagram
              title="Off-CPU Latency Attribution via Kernel sched:sched_switch"
              actors={[
                { id: 't1', label: 'Thread T1', sublabel: 'Worker calling mutex_lock()' },
                { id: 'sched', label: 'Kernel Scheduler', sublabel: 'sched:sched_switch' },
                { id: 'map', label: 'eBPF Kernel Map', sublabel: 'start[tid] & counts[stack]' },
                { id: 't2', label: 'Thread T2', sublabel: 'Lock Holder' },
              ]}
              steps={[
                {
                  from: 't1',
                  to: 'sched',
                  label: 'futex(FUTEX_WAIT) blocks T1',
                  detail:
                    'T1 fails userspace atomic lock acquisition and enters the kernel futex syscall, transitioning to TASK_INTERRUPTIBLE.',
                  cost: 't = 10.0 ms',
                },
                {
                  from: 'sched',
                  to: 'map',
                  label: 'sched_switch(prev=T1): store start[T1]',
                  detail:
                    'On context switch out, the probe saves ktime_get_ns() in start[T1] and captures T1’s kernel + user stack ID.',
                  cost: '~120 ns',
                },
                {
                  from: 't2',
                  to: 'sched',
                  label: 'T2 holds lock, then calls futex(WAKE)',
                  detail:
                    'While T1 sleeps off-CPU, T2 runs critical section work for 45 ms and finally issues FUTEX_WAKE to ready T1.',
                  cost: '45.0 ms wait',
                  kind: 'fault',
                },
                {
                  from: 'sched',
                  to: 'map',
                  label: 'sched_switch(next=T1): delta = t_on − start[T1]',
                  detail:
                    'When T1 is scheduled back onto a CPU, the probe computes delta = 45.0 ms and adds 45,000,000 ns to counts[stack_id] inside the kernel!',
                  cost: '+45 ms attributed',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice a subtle distinction in Off-CPU profiling: what happens to a thread that is{' '}
                <code>TASK_RUNNING</code> (preempted and waiting in the scheduler run-queue) versus{' '}
                <code>TASK_INTERRUPTIBLE</code> / <code>TASK_UNINTERRUPTIBLE</code> (sleeping on a futex or disk I/O)?
                The kernel <code>sched_switch</code> tracepoint captures <code>prev_state</code>! By filtering or
                splitting on <code>prev_state</code>, tools like <code>offcputime-bpfcc</code> and{' '}
                <code>offwaketime-bpfcc</code> can distinguish <em>sleeping off-CPU</em> from <em>run-queue
                starvation</em>—and <code>offwaketime</code> even links the sleeping stack of <code>T1</code> to the
                waker stack of <code>T2</code> (who held the lock or sent the packet!).
              </p>
              <Callout kind="production" title="perf sched vs. eBPF Aggregation">
                Legacy <code>perf record -e sched:sched_switch</code> writes every context switch on a busy 64-core box
                to disk—easily hundreds of thousands of events per second! In-kernel eBPF aggregation (Section 3.2.2)
                keeps only the summed nanosecond histogram per unique stack ID in RAM, reducing overhead by 100×.
              </Callout>
            </>
          ),
          terms: ['sched_switch Tracepoint', 'offwaketime'],
          references: [
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd ed., Ch. 6 & Ch. 15)',
              authors: 'Gregg, B.',
              venue: 'Addison-Wesley Professional',
              year: 2020,
            },
          ],
        },
        {
          id: 'check-on-cpu-vs-off-cpu',
          title: 'Diagnostic Check: Interpreting On-CPU vs. Off-CPU Flame Graphs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          takeaway:
            'Always multiply On-CPU Flame Graph width by actual CPU utilization; low CPU + high latency points to Off-CPU waits.',
          visual: (
            <CheckQuestion
              scenario="A Go/Rust RPC service exhibits P₉₉ latency = 320 ms while aggregate CPU utilization sits at only 12% across all cores. An engineer opens an On-CPU Flame Graph from perf record -F 99 -g and sees encode_protobuf() occupying 65% of the graph width on the far right."
              prompt="What is the right engineering interpretation of encode_protobuf() at 65% width on the right?"
              options={[
                {
                  id: 'a',
                  label: 'encode_protobuf() runs last in every request and consumes 208 ms (65% of 320 ms), so rewrite it in SIMD',
                  detail: 'Right-hand frames represent the final phase of wall-clock request execution.',
                },
                {
                  id: 'b',
                  label: 'encode_protobuf() is only ~7.8% of wall time (65% × 12% CPU); capture an Off-CPU Flame Graph to find the 88% sleep/wait',
                  detail: 'On-CPU graphs normalize active CPU samples to 100% width and sort siblings alphabetically, hiding Off-CPU blocks.',
                },
                {
                  id: 'c',
                  label: 'On-CPU Flame Graphs drop samples below 10 ms, so 12% CPU means perf overflowed its ring buffer',
                  detail: 'Raising perf -F from 99 Hz to 49,999 Hz will reveal the missing 88% latency.',
                },
                {
                  id: 'd',
                  label: 'Switch from Frame Pointers to DWARF because RBP unwinding misses futex_wait frames inside On-CPU profiles',
                  detail: 'DWARF captures sleeping threads during PMU NMI timer ticks.',
                },
              ]}
              correctId="b"
              explanation="Two traps are combined here: (1) Right-side placement in a Flame Graph is alphabetical (e > a..d), NOT chronological end-of-request; and (2) encode_protobuf() accounts for 65% of the 12% active CPU budget (~7.8% of wall time, ~25 ms at most), while 88% of request wall time is spent Off-CPU! An Off-CPU Flame Graph (sched_switch delta) is needed to expose whether threads are blocked in futex, epoll_wait, or disk I/O."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the trap cleanly:</strong> On-CPU Flame Graphs always normalize active CPU samples
                to 100% width, so <code>65%</code> of <code>12%</code> CPU equals only <code>7.8%</code> of wall time.
                Meanwhile, right-hand placement means nothing chronologically—siblings are sorted A–Z.
              </p>
              <p>
                Notice also why Option D is wrong: whether you unwind with Frame Pointers or DWARF, a hardware PMU{' '}
                <code>cpu-clock</code> / <code>cycles</code> NMI only fires on a running CPU core—it can never sample a
                thread that is descheduled and asleep Off-CPU.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
