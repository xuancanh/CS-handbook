import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

const SPSC_C_CODE = `#include <stdatomic.h>
#include <stdint.h>
#include <stdbool.h>

#define RING_SIZE 8U            /* must be a power of 2 */
#define RING_MASK (RING_SIZE - 1U)

typedef struct {
    uint8_t buf[RING_SIZE];
    _Atomic uint32_t head;      /* written ONLY by ISR producer */
    _Atomic uint32_t tail;      /* written ONLY by Thread consumer */
} spsc_ring_t;

bool spsc_isr_push(spsc_ring_t *r, uint8_t byte) {
    uint32_t head = atomic_load_explicit(&r->head, memory_order_relaxed);
    uint32_t tail = atomic_load_explicit(&r->tail, memory_order_acquire);
    if ((uint32_t)(head - tail) >= RING_SIZE) {
        return false;           /* full: drop or count overrun; NEVER block! */
    }
    r->buf[head & RING_MASK] = byte;
    atomic_store_explicit(&r->head, head + 1U, memory_order_release);
    return true;
}

bool spsc_thread_pop(spsc_ring_t *r, uint8_t *out) {
    uint32_t tail = atomic_load_explicit(&r->tail, memory_order_relaxed);
    uint32_t head = atomic_load_explicit(&r->head, memory_order_acquire);
    if (head == tail) {
        return false;           /* empty: nothing ready */
    }
    *out = r->buf[tail & RING_MASK];
    atomic_store_explicit(&r->tail, tail + 1U, memory_order_release);
    return true;
}`;

const SPSC_RUST_CODE = `use heapless::spsc::{Consumer, Producer, Queue};

// Static single-producer, single-consumer queue (no heap, no mutex!)
static mut UART_Q: Queue<u8, 8> = Queue::new();

fn init() -> (Producer<'static, u8, 8>, Consumer<'static, u8, 8>) {
    // split() enforces at compile time: ONE producer (ISR), ONE consumer (thread)
    unsafe { UART_Q.split() }
}

// Inside UART RX interrupt handler:
fn uart_rx_isr(prod: &mut Producer<'static, u8, 8>, byte: u8) {
    // Internally writes payload, then Release-stores head!
    let _ = prod.enqueue(byte); // Err(byte) if full — never blocks
}

// Inside foreground worker task:
fn worker_poll(cons: &mut Consumer<'static, u8, 8>) {
    // Internally Acquire-loads head, reads slot, Release-stores tail!
    while let Some(byte) = cons.dequeue() {
        handle_byte(byte);
    }
}`;

export const nvicExceptionsAndSpscRingsTopic: Topic = {
  id: 'nvic-exceptions-and-spsc-rings',
  number: '4.1',
  title: 'NVIC Exceptions, Preemption & Lock-Free SPSC Rings',
  summary:
    'How ARM Cortex-M hardware handles interrupts with 12-cycle stacking, 6-cycle tail-chaining, priority masking via BASEPRI, and zero-lock ISR-to-thread handoff using C11 acquire-release ring buffers.',
  status: 'ready',
  sections: [
    /* ───────────────────────────────────────────────────────────────────
     * 4.1.1 CONCEPT: Exception Vectors, Automatic Stacking & NVIC
     * ─────────────────────────────────────────────────────────────────── */
    {
      id: 'exception-vectors-stacking-nvic',
      number: '4.1.1',
      title: 'Exception Vectors, Automatic Stacking & NVIC',
      depth: 'concept',
      summary:
        'Why polling wastes CPU and misses narrow pulses, the vocabulary of Cortex-M interrupt hardware, automatic 8-word stacking, and a worked priority resolution trace.',
      terms: [
        'IRQ',
        'ISR',
        'NVIC',
        'vector table',
        'VTOR',
        'EXC_RETURN',
        'PRIMASK',
        'BASEPRI',
        'tail-chaining',
        'late arrival',
      ],
      slides: [
        {
          id: 'nvic-problem-vocab',
          title: 'Why Polling Fails — And the Interrupt Vocabulary Primer',
          subtitle: 'Burning 100% CPU in a spin loop still misses a 50 μs hardware pulse',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Hardware interrupts invert control: peripherals tap the CPU on the shoulder only when work arrives, preserving deterministic μs-scale response.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <div className="lab-banner lab-banner--warn">
                  <strong style={{ textTransform: 'none' }}>The problem:</strong> A motor encoder
                  emits a <strong>50 μs</strong> index pulse while your main loop runs a 2 ms PID
                  telemetry update. A polling loop (<code className="mono">while (!pin);</code>)
                  either burns 100% CPU waiting or misses pulses completely whenever another task
                  takes longer than 50 μs.
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.6rem',
                  }}
                >
                  {[
                    ['IRQ (Interrupt Request)', 'Hardware signal line raised by a peripheral (timer, UART, GPIO, DMA) asking the CPU to pause.'],
                    ['ISR (Handler)', 'Plain C function executed when its IRQ wins arbitration. Runs in Handler Mode (always uses MSP).'],
                    ['NVIC', 'Nested Vectored Interrupt Controller built into ARM Cortex-M; arbitrates priority, pending flags, and nesting in hardware.'],
                    ['Vector Table & VTOR', 'Array of 32-bit ISR function pointers in Flash (or RAM). VTOR register relocates it (crucial for bootloaders).'],
                    ['Hardware Stacking', 'CPU automatically pushes 8 words (R0–R3, R12, LR, PC, xPSR) on IRQ entry — zero assembly prologue required.'],
                    ['EXC_RETURN', 'Magic sentinel placed in LR (e.g., 0xFFFF_FFF9) telling hardware how to unstack and which mode/stack to return to.'],
                  ].map(([term, def]) => (
                    <div key={term} className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent)' }}>
                        {term}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        {def}
                      </div>
                    </div>
                  ))}
                </div>
              </Fragment>

              <Fragment index={2}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.6rem',
                  }}
                >
                  {[
                    ['Preemption vs Subpriority', 'Lower numeric priority wins. Only preemption priority lets a new IRQ interrupt an active ISR; subpriority breaks ties among pending IRQs.'],
                    ['PRIMASK vs BASEPRI', 'PRIMASK=1 masks ALL configurable IRQs globally. BASEPRI=N masks only IRQs with priority ≥ N, keeping urgent hardware ISRs alive.'],
                    ['Tail-Chaining', 'Skip unstack+restack (24 cyc) between back-to-back IRQs; jump directly to the next ISR in 6 cycles.'],
                    ['Late Arrival', 'If a higher-priority IRQ arrives during stacking of a lower one, reuse the same stacking and serve the urgent ISR first.'],
                  ].map(([term, def]) => (
                    <div key={term} className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.7rem' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--purple)' }}>
                        {term}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        {def}
                      </div>
                    </div>
                  ))}
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how ARM Cortex-M was explicitly designed for C firmware authors. On older
                architectures (AVR, 8051, ARM7TDMI), every interrupt needed compiler-specific{' '}
                <code className="mono">__interrupt</code> attributes or handwritten assembly stubs
                to save registers and clear the pipeline. Cortex-M moves that entire dance into the
                silicon NVIC state machine.
              </p>
              <p>
                Keep the polarity rule tattooed in your brain: <strong>lower numeric priority
                means higher urgency</strong>. Priority <code className="mono">0</code> preempts
                priority <code className="mono">3</code>, never the reverse.
              </p>
            </>
          ),
        },
        {
          id: 'hardware-stack-frame-svg',
          title: 'Automatic 8-Word Exception Stack Frame',
          subtitle: 'Why Cortex-M ISRs are plain C functions with zero assembly prologue',
          tag: 'Hardware ABI',
          takeaway:
            'Because the hardware saves exactly the AAPCS caller-saved registers (R0–R3, R12, LR, PC, xPSR), any C function signature void Foo_IRQHandler(void) is a valid ISR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.75rem',
                }}
              >
                <svg
                  viewBox="0 0 760 278"
                  width="100%"
                  style={{ display: 'block', maxHeight: 285 }}
                  role="img"
                  aria-label="ARM Cortex-M 8-word exception stack frame and optional lazy FPU frame"
                >
                  {/* Column 1: Core 8-word frame */}
                  <text x="195" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)" fontFamily="var(--font-sans)">
                    Mandatory Core Frame (8 words = 32 B)
                  </text>
                  {[
                    ['SP + 0x1C', 'xPSR', 'T-bit, flags, active ISR#', 'var(--purple-soft)', 'var(--purple-border)', 'var(--purple)'],
                    ['SP + 0x18', 'PC', 'Interrupted instruction', 'var(--accent-soft)', 'var(--accent-border)', 'var(--accent)'],
                    ['SP + 0x14', 'LR (R14)', 'Caller return address', 'var(--bg-subtle)', 'var(--border-strong)', 'var(--text)'],
                    ['SP + 0x10', 'R12', 'Intra-procedure scratch', 'var(--bg-subtle)', 'var(--border-strong)', 'var(--text)'],
                    ['SP + 0x0C', 'R3', 'AAPCS arg 4 / scratch', 'var(--bg-subtle)', 'var(--border-strong)', 'var(--text)'],
                    ['SP + 0x08', 'R2', 'AAPCS arg 3 / scratch', 'var(--bg-subtle)', 'var(--border-strong)', 'var(--text)'],
                    ['SP + 0x04', 'R1', 'AAPCS arg 2 / scratch', 'var(--bg-subtle)', 'var(--border-strong)', 'var(--text)'],
                    ['SP + 0x00', 'R0  ← new SP', 'AAPCS arg 1 / return val', 'var(--ok-soft)', 'var(--ok-border)', 'var(--ok)'],
                  ].map(([off, name, desc, bg, stroke, fg], idx) => {
                    const y = 32 + idx * 29;
                    return (
                      <g key={off}>
                        <rect x={30} y={y} width={330} height={25} rx={5} fill={bg} stroke={stroke} strokeWidth={1.3} />
                        <text x={44} y={y + 16} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          {off}
                        </text>
                        <text x={135} y={y + 16} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={fg}>
                          {name}
                        </text>
                        <text x={346} y={y + 16} textAnchor="end" fontSize="9.5" fontFamily="var(--font-sans)" fill="var(--text-muted)">
                          {desc}
                        </text>
                      </g>
                    );
                  })}

                  {/* Stack growth arrow */}
                  <text x="16" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)" fontFamily="var(--font-mono)" transform="rotate(-90 16 150)">
                    Stack grows downward ↓
                  </text>

                  {/* Column 2: Optional Lazy FPU Frame + EXC_RETURN */}
                  <text x="565" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)" fontFamily="var(--font-sans)">
                    Extended Lazy FPU Frame (Cortex-M4F/M7)
                  </text>
                  <rect x={400} y={32} width={330} height={112} rx={7} fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth={1.4} strokeDasharray="5 3" />
                  <text x={565} y={55} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)" fontFamily="var(--font-mono)">
                    +18 words reserved (S0–S15, FPSCR, pad)
                  </text>
                  <text x={565} y={76} textAnchor="middle" fontSize="10" fill="var(--text-secondary)" fontFamily="var(--font-sans)">
                    With Lazy Stacking (FPCCR.LSPEN = 1):
                  </text>
                  <text x={565} y={94} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)" fontFamily="var(--font-sans)">
                    Space is reserved in 1 cycle, NOT written!
                  </text>
                  <text x={565} y={112} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)" fontFamily="var(--font-sans)">
                    Hardware pushes S0–S15 ONLY if the ISR
                  </text>
                  <text x={565} y={128} textAnchor="middle" fontSize="9.8" fill="var(--text-muted)" fontFamily="var(--font-sans)">
                    actually executes a floating-point instruction.
                  </text>

                  {/* EXC_RETURN box */}
                  <rect x={400} y={160} width={330} height={104} rx={7} fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth={1.4} />
                  <text x={416} y={182} fontSize="10.5" fontWeight="700" fill="var(--teal)" fontFamily="var(--font-mono)">
                    LR = EXC_RETURN on ISR entry
                  </text>
                  <text x={416} y={202} fontSize="9.8" fill="var(--text-secondary)" fontFamily="var(--font-mono)">
                    0xFFFF_FFF1 → Handler mode, MSP
                  </text>
                  <text x={416} y={220} fontSize="9.8" fill="var(--text-secondary)" fontFamily="var(--font-mono)">
                    0xFFFF_FFF9 → Thread mode, MSP
                  </text>
                  <text x={416} y={238} fontSize="9.8" fill="var(--text-secondary)" fontFamily="var(--font-mono)">
                    0xFFFF_FFFD → Thread mode, PSP (RTOS task!)
                  </text>
                  <text x={416} y={254} fontSize="9.2" fill="var(--text-muted)" fontFamily="var(--font-sans)">
                    Bit 4 == 0 signals an extended FPU frame to restore.
                  </text>
                </svg>
              </div>
              <Callout kind="production" title="Why AAPCS Alignment Makes C ISRs Free">
                When your C compiler compiles <code className="mono">void TIM2_IRQHandler(void)</code>,
                it already assumes it must preserve <code className="mono">R4–R11</code> if it uses
                them, while <code className="mono">R0–R3, R12, LR</code> are free to clobber. Because
                Cortex-M hardware stacked those exact caller-saved registers in parallel with fetching
                the vector from Flash, the ISR can jump straight into C logic in 12 cycles.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Two subtleties trip up senior engineers during HardFault debugging:
              </p>
              <ul>
                <li>
                  <strong>Double-word alignment:</strong> On entry, Cortex-M forces the stacked
                  frame to be 8-byte aligned (recording the pad bit in <code className="mono">xPSR[9]</code>)
                  so AAPCS calls using <code className="mono">uint64_t</code> or <code className="mono">double</code>{' '}
                  inside the ISR never misalign.
                </li>
                <li>
                  <strong>Lazy FPU stacking saves huge latency:</strong> Saving 17 extra FPU words
                  unconditionally would add ~17 cycles to every single interrupt. With lazy stacking
                  enabled by default on Cortex-M4F/M7/M33, integer-only ISRs pay zero FPU save cost.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'worked-priority-prigroup',
          title: 'Worked Example: Priority Arbitration with PRIGROUP = 5',
          subtitle: 'Three simultaneous IRQs competing with 2 preemption bits and 2 subpriority bits',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Preemption priority controls nesting; subpriority ONLY breaks ties when two pending IRQs wait for the CPU at the same instant.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div className="panel-box">
                  <div className="panel-box-title">
                    Setup: 4 Implemented Priority Bits · AIRCR.PRIGROUP = 5 (binary split XX.YY)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                    With <code className="mono">PRIGROUP = 5</code> on a 4-bit MCU (bits [7:4]
                    implemented), the binary point sits between bit 6 and bit 5, splitting bits
                    [7:4] into <strong>2 preemption bits [7:6]</strong> (0..3) and{' '}
                    <strong>2 subpriority bits [5:4]</strong> (0..3). (Lower number = higher
                    urgency!)
                  </div>
                  <table className="state-trace-table" style={{ marginTop: '0.55rem' }}>
                    <thead>
                      <tr>
                        <th>IRQ</th>
                        <th>IPR[7:4]</th>
                        <th>Preempt [7:6]</th>
                        <th>Subprio [5:4]</th>
                        <th>Arrival Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono"><strong>TIM1_PWM</strong> (motor fault)</td>
                        <td className="mono">0b0100 (0x40)</td>
                        <td className="mono"><strong>1</strong></td>
                        <td className="mono">0</td>
                        <td>t = 4 cyc (mid-stacking!)</td>
                      </tr>
                      <tr>
                        <td className="mono"><strong>SPI1_RX</strong></td>
                        <td className="mono">0b0110 (0x60)</td>
                        <td className="mono"><strong>1</strong></td>
                        <td className="mono">2</td>
                        <td>t = 0 cyc</td>
                      </tr>
                      <tr>
                        <td className="mono"><strong>UART2_TX</strong></td>
                        <td className="mono">0b1000 (0x80)</td>
                        <td className="mono"><strong>2</strong></td>
                        <td className="mono">0</td>
                        <td>t = 0 cyc</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.6rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: t = 0 cyc (SPI1 vs UART2)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                      Both arrive together. Compare preemption first:{' '}
                      <code className="mono">SPI1 (1) &lt; UART2 (2)</code>. NVIC begins the 12-cycle
                      hardware stacking targeting <strong>SPI1_RX</strong>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: t = 4 cyc (TIM1 arrives mid-stack)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                      TIM1 has <strong>same</strong> preemption (1) as SPI1, but better subpriority{' '}
                      <code className="mono">0 &lt; 2</code>! During initial stacking (Late Arrival
                      window), NVIC redirects vector fetch to <strong>TIM1_PWM</strong> — entering at{' '}
                      <strong className="mono">t = 12 cyc</strong> instead of waiting!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <strong>Exact execution order &amp; overhead:</strong>{' '}
                  Stack (12 cyc) → <strong>TIM1_PWM</strong> → Tail-chain (6 cyc) →{' '}
                  <strong>SPI1_RX</strong> → Tail-chain (6 cyc) → <strong>UART2_TX</strong> →
                  Unstack (12 cyc). Total entry/exit overhead = <strong>36 cycles</strong> (vs 72
                  cycles naive full stack/unstack). Note: if TIM1 had arrived <em>after</em> SPI1
                  started executing, same preemption (1 == 1) would <strong>prevent</strong> TIM1
                  from preempting SPI1!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This worked example highlights one of the most frequently misunderstood NVIC rules in
              interviews: <strong>subpriority never causes nesting</strong>. Two ISRs with the same
              preemption group will never preempt each other once one has started running — subpriority
              only orders them while both are pending before entry (including late-arrival tie breaks
              during stacking).
            </p>
          ),
        },
        {
          id: 'nvic-concept-check',
          title: 'Retrieval Check: NVIC Priority & Stacking',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An ISR for UART1 (preemption = 2, subpriority = 0) is currently executing. While it runs, a timer IRQ (preemption = 2, subpriority = 0) and a DMA IRQ (preemption = 1, subpriority = 3) both assert. What happens next?"
              options={[
                {
                  id: 'a',
                  label: 'Timer IRQ preempts UART1 because it has subpriority 0',
                  detail: 'Subpriority is checked before preemption priority.',
                },
                {
                  id: 'b',
                  label: 'DMA IRQ preempts UART1 immediately; Timer IRQ waits until UART1 exits',
                  detail: 'Lower numeric preemption priority (1 < 2) preempts; equal preemption never nests.',
                },
                {
                  id: 'c',
                  label: 'Both wait because UART1 cannot be nested on ARM Cortex-M',
                  detail: 'Cortex-M allows nesting up to 256 levels.',
                },
                {
                  id: 'd',
                  label: 'Timer IRQ preempts DMA IRQ because 0 < 3',
                  detail: 'Only subpriority matters inside active handlers.',
                },
              ]}
              correctId="b"
              explanation="Only preemption priority governs whether a new IRQ interrupts an active handler, and numerically lower means higher urgency. DMA (preempt 1) beats UART1 (preempt 2) so it nests immediately, while Timer (preempt 2) matches UART1 so it stays pending and runs via 6-cycle tail-chaining when UART1 finishes."
            />
          ),
          notes: (
            <p>
              When reviewing NVIC priorities in a safety review, always verify whether the RTOS port
              explicitly sets <code className="mono">NVIC_SetPriorityGrouping(3)</code> (STM32{' '}
              <code className="mono">NVIC_PRIORITYGROUP_4</code>: all 4 bits allocated to preemption
              priority, zero subpriority bits) — FreeRTOS strongly recommends this so priority math
              has zero surprises.
            </p>
          ),
        },
      ],
    },

    /* ───────────────────────────────────────────────────────────────────
     * 4.1.2 MECHANISM: Tail-Chaining, Late Arrival, PRIMASK vs BASEPRI
     * ─────────────────────────────────────────────────────────────────── */
    {
      id: 'tail-chaining-late-arrival-basepri',
      number: '4.1.2',
      title: 'Tail-Chaining, Late Arrival, PRIMASK vs BASEPRI & Priority Masking',
      depth: 'mechanism',
      summary:
        'How Cortex-M shaves 18 cycles off back-to-back interrupts, the 8-bit NVIC_IPR register layout, and why RTOS kernels mask via BASEPRI instead of PRIMASK.',
      terms: ['tail-chaining', 'late arrival', 'NVIC_IPR', 'PRIMASK', 'BASEPRI', 'FromISR'],
      slides: [
        {
          id: 'tail-chain-sequence',
          title: 'Back-to-Back IRQs: Naive vs Tail-Chaining vs Late Arrival',
          subtitle: 'Reusing the already-stacked frame turns 24 transition cycles into 6',
          tag: 'Pipeline Mechanism',
          visual: (
            <SequenceDiagram
              title="Cortex-M Exception Entry & Transition Cost Comparison"
              actors={[
                { id: 'thread', label: 'Thread Mode', sublabel: 'main() / task' },
                { id: 'nvic', label: 'NVIC Hardware', sublabel: 'stack & arbiter' },
                { id: 'isr1', label: 'ISR1 (Low)', sublabel: 'e.g. Prio 3' },
                { id: 'isr2', label: 'ISR2 (High/Eq)', sublabel: 'Prio 1 or 3' },
              ]}
              steps={[
                {
                  from: 'thread',
                  to: 'nvic',
                  label: 'IRQ1 asserts → automatic 8-word stacking',
                  detail: 'Hardware pushes R0–R3, R12, LR, PC, xPSR while simultaneously fetching ISR1 vector from Flash/ITCM.',
                  cost: '12 cyc',
                },
                {
                  from: 'nvic',
                  to: 'isr2',
                  label: 'Late Arrival: IRQ2 (Prio 1) asserts mid-stacking',
                  detail: 'Instead of aborting stacking, NVIC finishes the SAME 12-cycle push, swaps only the vector fetch to ISR2, and runs urgent work first!',
                  cost: '0 extra',
                  kind: 'normal',
                },
                {
                  from: 'isr2',
                  to: 'nvic',
                  label: 'ISR2 returns via BX LR (EXC_RETURN); IRQ1 still pending',
                  detail: 'Naive CPUs would unstack 8 words (12 cyc) and immediately re-stack the exact same 8 words (12 cyc) = 24 cyc wasted.',
                  cost: '6 cyc vs 24 cyc',
                  kind: 'return',
                },
                {
                  from: 'nvic',
                  to: 'isr1',
                  label: 'Tail-Chain directly into ISR1 (no unstack/restack!)',
                  detail: 'Processor stays in Handler Mode, keeps the original Thread frame untouched on the stack, and enters ISR1 in 6 cycles.',
                  cost: 'saves 18 cyc',
                },
                {
                  from: 'isr1',
                  to: 'thread',
                  label: 'No IRQs pending → unstack 8 words & resume Thread',
                  detail: 'EXC_RETURN pops the untouched R0–R3, R12, LR, PC, xPSR frame and resumes main() exactly where it paused.',
                  cost: '12 cyc',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Note that the classic <strong>12 / 6 / 12 cycle</strong> figures assume zero-wait-state
              memory (TCM or cached/ART-accelerated Flash). On STM32 boards running from slow Flash
              without prefetch/ITCM, add Flash wait states to the vector fetch. If ISR latency jitter
              must be strictly sub-100 ns, place your vector table and hot ISR code in{' '}
              <code className="mono">ITCM</code> RAM.
            </p>
          ),
        },
        {
          id: 'nvic-ipr-bitfield',
          title: 'Inside the 8-Bit NVIC_IPR Priority Register',
          subtitle: 'Implemented bits are always LEFT-aligned in the upper MSBs!',
          tag: 'Register Anatomy',
          visual: (
            <BitField
              title="NVIC_IPRn (1 byte per IRQ — example: STM32 with 4 implemented bits)"
              wordWidthLabel="8-bit priority byte"
              defaultSelectedId="preempt"
              segments={[
                {
                  id: 'preempt',
                  bits: '7:6',
                  name: 'Preemption',
                  value: '00..11',
                  widthWeight: 2,
                  tone: 'accent',
                  description:
                    'Upper implemented bits control nesting when PRIGROUP = 5. Lower numeric value = higher urgency (0b00 beats 0b11).',
                  hardwareEffect:
                    'Hardware compares active vs pending preemption bits to decide whether to preempt or wait for tail-chaining.',
                },
                {
                  id: 'sub',
                  bits: '5:4',
                  name: 'Subpriority',
                  value: '00..11',
                  widthWeight: 2,
                  tone: 'purple',
                  description:
                    'Breaks ties ONLY between two pending IRQs awaiting entry at the same instant. Never triggers nesting of an active ISR.',
                  hardwareEffect:
                    'Combined with preemption in late-arrival checks; ignored if the other IRQ is already active.',
                },
                {
                  id: 'res',
                  bits: '3:0',
                  name: 'RAZ / WI',
                  value: '0000',
                  widthWeight: 4,
                  tone: 'default',
                  description:
                    'Unimplemented lower bits always Read-As-Zero and Writes are Ignored! This is why writing priority 5 directly instead of shifting (5 << 4) silently maps to priority 0!',
                  hardwareEffect:
                    'Left-alignment lets silicon vendors shrink NVIC gate count (e.g., 2, 3, 4, or 8 bits) without breaking binary ordering — CMSIS NVIC_SetPriority() shifts automatically.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Classic firmware bug:</strong> Writing raw <code className="mono">3</code>{' '}
                into <code className="mono">NVIC-&gt;IP[irq]</code> on an MCU with 4 implemented bits
                actually writes <code className="mono">0x03</code> — whose upper 4 bits are{' '}
                <code className="mono">0b0000</code> (highest urgency!). Always use CMSIS{' '}
                <code className="mono">NVIC_SetPriority()</code> or shift by{' '}
                <code className="mono">(8 - __NVIC_PRIO_BITS)</code>.
              </p>
              <p>
                Note the same left-alignment rule applies to <code className="mono">BASEPRI</code>:
                if you mask priorities ≥ 5 on a 4-bit MCU, you load{' '}
                <code className="mono">5 &lt;&lt; 4 = 0x50</code> into <code className="mono">BASEPRI</code>.
              </p>
            </>
          ),
        },
        {
          id: 'primask-vs-basepri',
          title: 'Why FreeRTOS Uses BASEPRI Instead of PRIMASK',
          subtitle: 'Keeping 20 kHz motor-control FOC ISRs jitter-free during kernel critical sections',
          tag: 'RTOS Integration',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">PRIMASK = 1 (Global Hammer)</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.35rem', lineHeight: 1.5 }}>
                    <p style={{ margin: '0 0 0.4rem' }}>
                      Masks <strong>every</strong> configurable exception (priorities 0..255). Only
                      NMI and HardFault survive.
                    </p>
                    <p style={{ margin: 0, color: 'var(--danger)' }}>
                      <strong>Problem:</strong> Every time the RTOS executes{' '}
                      <code className="mono">taskENTER_CRITICAL()</code>, your 20 kHz PWM / FOC
                      motor-current loop stalls and picks up μs of jitter!
                    </p>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">BASEPRI = configMAX_SYSCALL (Surgical)</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.35rem', lineHeight: 1.5 }}>
                    <p style={{ margin: '0 0 0.4rem' }}>
                      Suppose <code className="mono">configMAX_SYSCALL_INTERRUPT_PRIORITY = 5</code>.
                      Kernel sets <code className="mono">BASEPRI = 0x50</code>, masking priorities{' '}
                      <strong>5..15</strong> while leaving priorities <strong>0..4</strong> wide
                      open!
                    </p>
                    <p style={{ margin: 0, color: 'var(--ok)' }}>
                      <strong>Win:</strong> Hard real-time motor, encoder, or over-current ISRs at
                      priority 0–4 experience <strong>zero kernel jitter</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <Callout kind="pitfall" title="The Golden BASEPRI Contract (Silent List Corruption!)">
                An ISR running at priority <strong>0..4</strong> (numerically lower than{' '}
                <code className="mono">BASEPRI</code>) can fire right in the middle of FreeRTOS
                updating its ready-list pointers! Therefore it must <strong>NEVER</strong> call any{' '}
                <code className="mono">xQueueSendFromISR()</code> or other <code className="mono">FromISR</code>{' '}
                kernel API. To notify a task from a zero-jitter ISR, write to a lock-free SPSC ring
                or trigger a lower-priority software IRQ (<code className="mono">NVIC_SetPendingIRQ</code>)
                at priority ≥ 5. (Cortex-M0/M0+ lacks <code className="mono">BASEPRI</code> and must
                use <code className="mono">PRIMASK</code>.)
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Enable <code className="mono">configASSERT()</code> in FreeRTOS bring-up builds!
              FreeRTOS literally reads <code className="mono">NVIC_GetPriority()</code> of the
              executing IRQ inside every <code className="mono">FromISR</code> API and halts if a
              developer accidentally left a UART or DMA IRQ at default priority <code className="mono">0</code>.
            </p>
          ),
        },
        {
          id: 'basepri-check',
          title: 'Retrieval Check: BASEPRI & Zero-Jitter ISRs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="STM32F4 (4 priority bits), FreeRTOS configMAX_SYSCALL_INTERRUPT_PRIORITY = 5"
              prompt="Your motor over-current protection ISR is placed at priority 2 so kernel critical sections never delay it. One day it needs to log a fault message to a FreeRTOS logging task. Which approach is safe?"
              options={[
                {
                  id: 'a',
                  label: 'Call xQueueSendFromISR() directly — FromISR APIs work at all priorities',
                  detail: 'Safe because FreeRTOS handles priority 2 automatically.',
                },
                {
                  id: 'b',
                  label: 'Temporarily lower BASEPRI to 0 inside the ISR and call xQueueSend()',
                  detail: 'Prevents nesting during the queue push.',
                },
                {
                  id: 'c',
                  label: 'Call printf() directly inside the ISR to avoid touching the queue',
                  detail: 'Standard library I/O bypasses RTOS data structures.',
                },
                {
                  id: 'd',
                  label: 'Push the fault code into a lock-free ring buffer (or pend a low-priority IRQ ≥ 5) that calls FromISR',
                  detail: 'Never touches FreeRTOS internal lists from above the BASEPRI ceiling.',
                },
              ]}
              correctId="d"
              explanation="ISRs at numeric priority 2 bypass FreeRTOS BASEPRI masking (0x50), so calling FromISR APIs races directly against kernel scheduler critical sections and corrupts ready lists. Instead, record the event in a lock-free SPSC ring or pend a deferred software IRQ at priority ≥ 5 to safely invoke xQueueSendFromISR()."
            />
          ),
          notes: (
            <p>
              Also notice how option (c) fails catastrophically: <code className="mono">printf()</code>{' '}
              is typically non-reentrant, uses internal heap/static buffers, and has unbounded execution
              latency inside an interrupt context.
            </p>
          ),
        },
      ],
    },

    /* ───────────────────────────────────────────────────────────────────
     * 4.1.3 INTERNALS: Lock-Free ISR-to-Thread SPSC Ring Buffers
     * ─────────────────────────────────────────────────────────────────── */
    {
      id: 'lock-free-spsc-rings',
      number: '4.1.3',
      title: 'Lock-Free ISR-to-Thread SPSC Ring Buffers',
      depth: 'internals',
      summary:
        'Why mutexes, malloc, and printf are forbidden in ISRs, production C11 acquire-release SPSC ring code, Rust heapless comparison, and wrap-around state trace.',
      terms: ['SPSC ring buffer', 'memory_order_acquire', 'memory_order_release', 'happens-before', 'reentrancy'],
      slides: [
        {
          id: 'isr-forbidden-rules',
          title: 'Why Mutexes, malloc, and printf Are Forbidden Inside ISRs',
          subtitle: 'Hand off bytes fast in Handler Mode; do real work in Thread Mode',
          tag: 'Hard Rules',
          takeaway:
            'An ISR has no task control block to sleep on — anything that can block, allocate, or contend deadlocks the entire system immediately.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.6rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    No Mutexes / Blocking
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                    Suppose Thread holds mutex <code className="mono">M</code>. An IRQ preempts it
                    and tries to lock <code className="mono">M</code>. Thread cannot run until the
                    ISR returns — classic single-core instant deadlock!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    No malloc / free
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                    Standard heap allocators use global free-lists (non-reentrant unless locked),
                    fragment RAM over months, and have unbounded worst-case latency.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    No printf / Floating Bloat
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                    Formatting strings over UART takes milliseconds, holds internal stdio locks, and
                    triggers hidden lazy FPU stacking on Cortex-M4F/M7.
                  </div>
                </div>
              </div>

              <Callout kind="invariant" title="Acquire-Release Happens-Before Contract">
                In a single-producer, single-consumer (SPSC) ring buffer, <strong>only the ISR writes{' '}
                <code className="mono">head</code></strong> and <strong>only the Thread writes{' '}
                <code className="mono">tail</code></strong>. The producer writes the payload slot{' '}
                <em>before</em> executing <code className="mono">atomic_store_explicit(&amp;head, h+1, memory_order_release)</code>.
                The consumer executes <code className="mono">atomic_load_explicit(&amp;head, memory_order_acquire)</code>{' '}
                <em>before</em> reading the slot. That release→acquire pair establishes a strict
                <strong> happens-before</strong> edge forbidding both compiler and CPU reordering —
                with zero locks!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Why isn&apos;t <code className="mono">volatile</code> enough? In C11,{' '}
              <code className="mono">volatile</code> only tells the compiler not to cache a variable
              in a register; it does <strong>not</strong> prevent the compiler from reordering a
              non-volatile buffer write after the <code className="mono">head++</code> store, nor
              does it emit a hardware <code className="mono">DMB</code> barrier on weakly-ordered
              multi-core chips (like Cortex-A or ESP32 dual-core). Always use C11 atomics!
            </p>
          ),
        },
        {
          id: 'spsc-c11-walkthrough',
          title: 'Production Lock-Free SPSC Ring Buffer in C11',
          subtitle: 'Free-running unsigned indices use all 8 slots cleanly with bitmask wrap-around',
          tag: 'C11 Code',
          visual: (
            <CodeWalkthrough
              title="Power-of-Two Lock-Free SPSC Ring (ISR Producer → Thread Consumer)"
              filename="spsc_ring.h"
              language="c"
              code={SPSC_C_CODE}
              steps={[
                {
                  title: 'Power-of-two capacity & ownership split',
                  lines: [5, 6, 8, 9, 10, 11, 12],
                  tag: 'INVARIANT',
                  explanation:
                    'Keeping RING_SIZE a power of 2 lets us wrap with a single-cycle bitwise AND (RING_MASK) instead of slow integer modulo (%). Ownership is strictly partitioned: ISR exclusively writes head; Thread exclusively writes tail.',
                },
                {
                  title: 'Full check via modular unsigned subtraction',
                  lines: [15, 16, 17, 18, 19],
                  tag: 'PRODUCER',
                  explanation:
                    'head is loaded relaxed (we own it!). tail is loaded acquire so we see consumer releases. Unsigned (uint32_t)(head - tail) works accurately even when head wraps past 0xFFFFFFFF back to 0 — using all 8 slots with no wasted sentinel slot!',
                },
                {
                  title: 'Write payload BEFORE Release-storing head',
                  lines: [20, 21, 22],
                  tag: 'BARRIER',
                  explanation:
                    'The critical ordering line! memory_order_release guarantees the write to r->buf[head & RING_MASK] is completely visible before the incremented head becomes observable to the thread (on Cortex-M/ARMv7-M, emits DMB or prevents compiler reordering).',
                },
                {
                  title: 'Consumer Acquire-loads head, reads, Releases tail',
                  lines: [26, 27, 28, 29, 30, 31, 32, 33],
                  tag: 'CONSUMER',
                  explanation:
                    'Mirror symmetry: memory_order_acquire on head guarantees we observe the freshly written byte, never stale garbage. Only after copying *out do we store_release the new tail so the ISR knows the slot is safe to reuse.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Watch out for one subtle portability point: on an 8-bit MCU (AVR), a{' '}
              <code className="mono">uint32_t</code> load/store is NOT naturally atomic — use{' '}
              <code className="mono">uint8_t</code> indices there! On 32-bit ARM Cortex-M, aligned
              32-bit loads/stores are single-cycle atomic. Also note this pattern is strictly{' '}
              <strong>SPSC</strong> (one producer, one consumer); multiple producers need a CAS loop
              or brief critical section.
            </p>
          ),
        },
        {
          id: 'spsc-rust-heapless',
          title: 'Rust Comparison: Compile-Time SPSC via heapless::spsc',
          subtitle: 'Encoding the single-producer, single-consumer invariant in the type system',
          tag: 'Rust Comparison',
          visual: (
            <CodeWalkthrough
              title="Zero-Allocation Lock-Free SPSC in Embedded Rust"
              filename="uart_ring.rs"
              language="rust"
              code={SPSC_RUST_CODE}
              steps={[
                {
                  title: 'Static allocation with compile-time capacity',
                  lines: [1, 4],
                  tag: 'NO HEAP',
                  explanation:
                    'Queue<u8, 8> reserves the ring inline in BSS/SRAM at compile time — zero heap, zero dynamic allocation, identical memory footprint to our C struct.',
                },
                {
                  title: 'Type-safe split() enforces SPSC statically',
                  lines: [6, 9],
                  tag: 'OWNERSHIP',
                  explanation:
                    'Unlike C where discipline keeps two ISRs from both writing head, Rust returns two distinct move-only handles: Producer and Consumer. Trying to share &mut Producer across two interrupts fails to compile!',
                },
                {
                  title: 'Release/Acquire baked into enqueue() / dequeue()',
                  lines: [13, 15, 19, 22],
                  tag: 'BARRIER',
                  explanation:
                    'enqueue() writes the slot and executes an atomic Release store on head, returning Err(byte) if full. dequeue() performs an Acquire load on head, reads the slot, and Release-stores tail.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This is a huge reason embedded Rust gained traction in 2024–2026: bugs that only show
              up under rare multi-ISR preemption races (like accidentally turning an SPSC queue into
              MPSC) become compile errors rather than Friday-night field failures.
            </p>
          ),
        },
        {
          id: 'spsc-wrap-trace',
          title: 'State Trace: Wrapping Slot 7 → 0 Without Confusing Empty vs Full',
          subtitle: 'Tracking free-running head and tail across a wrap boundary in an 8-slot ring',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="8-Slot SPSC Ring Wrap-Around (RING_SIZE = 8, RING_MASK = 7)"
              columns={['State Field', 'Value', 'Change']}
              steps={[
                {
                  label: 'Initial Empty',
                  status: 'normal',
                  summary: 'Both monotonic counters start at 0. head == tail means empty (count = 0).',
                  state: {
                    'head (uint32)': '0',
                    'tail (uint32)': '0',
                    'head & 7 (write slot)': '0',
                    'tail & 7 (read slot)': '0',
                    'count = head - tail': '0 (EMPTY)',
                    'last action': 'init()',
                  },
                },
                {
                  label: 'Push 6 Bytes',
                  status: 'normal',
                  summary: 'ISR pushes bytes into slots 0..5 with store_release(head).',
                  state: {
                    'head (uint32)': '6',
                    'tail (uint32)': '0',
                    'head & 7 (write slot)': '6',
                    'tail & 7 (read slot)': '0',
                    'count = head - tail': '6',
                    'last action': 'ISR pushed slots 0..5',
                  },
                },
                {
                  label: 'Pop 4 Bytes',
                  status: 'normal',
                  summary: 'Thread pops slots 0..3 with load_acquire(head) and releases tail = 4.',
                  state: {
                    'head (uint32)': '6',
                    'tail (uint32)': '4',
                    'head & 7 (write slot)': '6',
                    'tail & 7 (read slot)': '4',
                    'count = head - tail': '2',
                    'last action': 'Thread popped slots 0..3',
                  },
                },
                {
                  label: 'Push 2 (hits slot 7)',
                  status: 'normal',
                  summary: 'ISR fills slots 6 and 7. head reaches 8, whose physical slot wraps cleanly to 8 & 7 == 0!',
                  state: {
                    'head (uint32)': '8',
                    'tail (uint32)': '4',
                    'head & 7 (write slot)': '0 (wrapped!)',
                    'tail & 7 (read slot)': '4',
                    'count = head - tail': '4',
                    'last action': 'ISR wrote slots 6, 7',
                  },
                },
                {
                  label: 'Push 4 (FULL at wrap!)',
                  status: 'ok',
                  summary: 'ISR writes wrapped slots 0..3. head == 12, tail == 4. Both point to slot 4 — yet head - tail == 8 clearly signals FULL!',
                  state: {
                    'head (uint32)': '12',
                    'tail (uint32)': '4',
                    'head & 7 (write slot)': '4',
                    'tail & 7 (read slot)': '4',
                    'count = head - tail': '8 (FULL)',
                    'last action': 'ISR wrote slots 0..3',
                  },
                },
                {
                  label: 'Burst Overrun',
                  status: 'fault',
                  summary: 'Another byte arrives while count == 8. Producer drops it and returns false — never blocks inside the ISR or overwrites unread slot 4!',
                  state: {
                    'head (uint32)': '12',
                    'tail (uint32)': '4',
                    'head & 7 (write slot)': '4',
                    'tail & 7 (read slot)': '4',
                    'count = head - tail': '8 (DROPPED +1)',
                    'last action': 'spsc_isr_push() -> false',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look at Step 5: both <code className="mono">head &amp; 7</code> and{' '}
              <code className="mono">tail &amp; 7</code> equal <code className="mono">4</code>!
              If you stored indices modulo 8 directly, you couldn&apos;t tell full from empty without
              wasting one slot. Free-running unsigned counters solve it cleanly with zero wasted
              memory and still wrap cleanly across the <code className="mono">UINT32_MAX → 0</code>{' '}
              boundary thanks to two&apos;s-complement unsigned subtraction.
            </p>
          ),
        },
        {
          id: 'spsc-check',
          title: 'Retrieval Check: Memory Ordering in SPSC Rings',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In the C11 SPSC ring buffer, suppose an engineer replaces memory_order_release on head with memory_order_relaxed (leaving everything else unchanged). What failure mode can occur?"
              options={[
                {
                  id: 'a',
                  label: 'The compiler or CPU may make the incremented head visible BEFORE the new byte in buf[], causing the thread to read stale or torn data',
                  detail: 'Without release semantics, no happens-before edge protects the payload store.',
                },
                {
                  id: 'b',
                  label: 'The ring immediately deadlocks because relaxed atomics acquire a hidden spinlock',
                  detail: 'Relaxed operations always block on ARM Cortex-M.',
                },
                {
                  id: 'c',
                  label: 'It is completely safe as long as buf[] is marked volatile',
                  detail: 'volatile provides full cross-thread happens-before ordering in C11.',
                },
                {
                  id: 'd',
                  label: 'The ring capacity shrinks from 8 slots to 7 slots',
                  detail: 'Relaxed stores change modulo arithmetic.',
                },
              ]}
              correctId="a"
              explanation="memory_order_release on the producer's head store is what prevents the compiler (and weakly ordered hardware) from reordering the payload write after the index publish. Removing it breaks the happens-before edge so the consumer can observe head != tail and read stale bytes from buf[]."
            />
          ),
          notes: (
            <p>
              Note that on single-core Cortex-M, the reordering bug is almost always introduced by
              the <em>optimizing compiler</em> (<code className="mono">-O2</code>/<code className="mono">-O3</code>),
              and on Cortex-M7 or multi-core MCUs the store buffer / write-through pipeline can also
              reorder it in hardware. C11 acquire-release atomics fix both simultaneously.
            </p>
          ),
        },
      ],
    },
  ],
};
