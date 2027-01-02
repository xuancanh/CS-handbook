import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';
import { MmioVolatileBarrierLab } from './labs/MmioVolatileBarrierLab';

const RUST_TYPESTATE_CODE = `use cortex_m::Peripherals;
use stm32f4xx_hal::{pac, prelude::*};

fn blink_safe() -> ! {
    // 1. Ownership singleton: can only succeed ONCE!
    let dp = pac::Peripherals::take().unwrap();
    let gpioa = dp.GPIOA.split();

    // 2. pa5 starts as Pin<'A', 5, Input<Floating>> (zero bytes!)
    let pa5_input = gpioa.pa5;
    // pa5_input.set_high(); // COMPILE ERROR: method not on Input!

    // 3. Moves ownership & consumes Input state forever
    let mut led = pa5_input.into_push_pull_output();

    // 4. Internally writes BSRR = 1 << 5 via write_volatile
    //    No C bit-field UB, no RMW race!
    loop {
        led.set_high();
        // pa5_input.is_high(); // COMPILE ERROR: value moved!
        led.set_low();
    }
}`;

export const safeHalTypeStateAndTriageTopic: Topic = {
  id: 'safe-hal-typestate-and-triage',
  number: '2.2',
  title: 'Interactive Fault Lab, Safe Rust HALs & Production Triage',
  summary:
    'Simulate RMW races and posted write-buffer bugs live, enforce pin modes at compile time with zero-cost Rust type-state, and master the top MMIO production failure modes.',
  status: 'ready',
  sections: [
    {
      id: 'mmio-interactive-lab',
      number: '2.2.1',
      title: 'Interactive MMIO, volatile and Barrier Fault Lab',
      depth: 'mechanism',
      summary:
        'Hands-on silicon simulator comparing unsafe ODR RMW against BSRR and PRIMASK critical sections, posted write-buffer double-IRQs, and compiler polling hoisting.',
      terms: ['ODR', 'BSRR', 'PRIMASK', 'DSB', 'ISB', 'volatile'],
      slides: [
        {
          id: 'mmio-lab-slide',
          title: 'MMIO Atomicity, Volatile and Barrier Fault Lab',
          subtitle:
            'Inject an ISR between LDR and STR, run 200 races, and watch spurious double-IRQs vanish under DSB',
          tag: 'Interactive Lab',
          visual: <MmioVolatileBarrierLab />,
          notes: (
            <>
              <p>
                Use <strong>Tab 1</strong> first: leave the strategy on <em>ODR |= (Unsafe RMW)</em> with ISR Injection ON and step cycle-by-cycle to watch <code>PA6</code> get silently reverted. Then click <em>Run 200 Races</em> across all three strategies to compare their lost-update rates.
              </p>
              <p>
                Switch to <strong>Tab 2</strong>: step <em>Scenario A</em> under <em>No Barrier</em> and <em>DMB</em> to see why both fail to stop the spurious double-IRQ before <code>BX LR</code>, then switch to <em>DSB</em>. Finally test <em>Scenario B</em> to watch the optimizer hoist a non-volatile status poll into an infinite loop.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'rust-pac-hal-typestate',
      number: '2.2.2',
      title: 'Rust PAC, HAL and Zero-Cost Type-State Safety',
      depth: 'internals',
      summary:
        'How SVD XML descriptions, ownership singletons, and phantom zero-sized types make misconfigured GPIO pins a compile-time error with zero runtime RAM or CPU overhead.',
      terms: [
        'SVD',
        'PAC',
        'HAL',
        'ZST',
        'PhantomData',
        'Ownership Singleton',
        'Type-State Pattern',
        'VolatileCell',
      ],
      slides: [
        {
          id: 'rust-typestate-primer',
          title: 'How Can Calling set_high() on an Input Pin Be a Compile Error?',
          subtitle:
            'Eliminating entire classes of bare-metal bugs with zero bytes of runtime overhead',
          tag: 'Motivation & Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.9rem' }}>
                  <strong>Goal:</strong> In C, calling <span className="mono">gpio_write(PA5, 1)</span> while <span className="mono">PA5</span> is configured as an input — or having two drivers secretly share the same pin — compiles silently and fails on the bench. How does embedded Rust catch both at <em>compile time</em> with zero extra bytes of SRAM or Flash?
                </div>
              </div>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.7rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">SVD, PAC &amp; HAL</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>SVD (System View Description):</strong> Vendor XML listing every register address and bit field. <strong>PAC (Peripheral Access Crate):</strong> Auto-generated thin register wrappers (<span className="mono">svd2rust</span> / <span className="mono">chiptool</span>). <strong>HAL (Hardware Abstraction Layer):</strong> Ergonomic safe drivers implementing portable traits like <span className="mono">embedded-hal</span>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Ownership Singleton</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <span className="mono">Peripherals::take()</span> checks an atomic flag once at boot and returns <span className="mono">Option&lt;Peripherals&gt;</span>. Moving <span className="mono">gpioa.pa5</span> to Driver A makes it statically impossible for Driver B to touch <span className="mono">PA5</span> concurrently.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.7rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">ZST &amp; Phantom Type</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A <strong>Zero-Sized Type (ZST)</strong> like <span className="mono">struct Pin&lt;const P: char, const N: u8, MODE&gt;(PhantomData&lt;MODE&gt;)</span> occupies literally <strong>0 bytes</strong> at runtime — <span className="mono">size_of</span> is 0! The mode exists purely inside the compiler&rsquo;s type checker.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Type-State Pattern</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      State transitions <em>consume</em> <span className="mono">self</span> by value and return a new type: <span className="mono">into_push_pull_output(self) -&gt; Pin&lt;..., Output&lt;PushPull&gt;&gt;</span>. The old <span className="mono">Input</span> handle ceases to exist, so stale calls fail to compile.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast this with a runtime flag in C (<code>if (pin-&gt;mode != OUTPUT) return ERR_INVALID;</code>): runtime checks cost Flash, RAM, CPU cycles, and still only fail when that branch actually executes. Type-state moves the entire state machine into compilation so illegal transitions cannot even link into the firmware image.
              </p>
            </>
          ),
        },
        {
          id: 'rust-stack-architecture-svg',
          title: 'Embedded Rust Stack: From Silicon to Zero-Cost Application',
          subtitle:
            'How each layer progressively narrows raw unsafe MMIO into safe, portable abstractions',
          tag: 'Architecture',
          visual: (
            <div className="panel-box" style={{ padding: '0.85rem' }}>
              <svg
                viewBox="0 0 820 210"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Embedded Rust architecture from silicon registers to SVD XML, PAC, HAL, and application code"
              >
                {[
                  { x: 14, w: 136, title: 'SILICON', sub1: 'MMIO regs', sub2: '0x4002_0018', fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', fg: 'var(--text)' },
                  { x: 178, w: 136, title: 'SVD XML', sub1: 'Vendor spec', sub2: 'Offsets & bits', fill: 'var(--warn-soft)', stroke: 'var(--warn)', fg: 'var(--warn)' },
                  { x: 342, w: 142, title: 'PAC CRATE', sub1: 'svd2rust/chiptool', sub2: 'Volatile r/w', fill: 'var(--teal-soft)', stroke: 'var(--teal)', fg: 'var(--teal)' },
                  { x: 512, w: 148, title: 'HAL CRATE', sub1: 'embedded-hal 1.0', sub2: 'Type-state Pin<M>', fill: 'var(--accent-soft)', stroke: 'var(--accent)', fg: 'var(--accent)' },
                  { x: 688, w: 118, title: 'APP', sub1: 'Safe logic', sub2: '0-byte overhead', fill: 'var(--ok-soft)', stroke: 'var(--ok)', fg: 'var(--ok)' },
                ].map((box, i, arr) => (
                  <g key={box.title}>
                    <rect
                      x={box.x}
                      y="38"
                      width={box.w}
                      height="112"
                      rx="10"
                      fill={box.fill}
                      stroke={box.stroke}
                      strokeWidth="2"
                    />
                    <text x={box.x + box.w / 2} y="70" textAnchor="middle" fill={box.fg} fontSize="11.5" fontWeight="700">
                      {box.title}
                    </text>
                    <text x={box.x + box.w / 2} y="98" textAnchor="middle" fill="var(--text)" fontSize="10" fontFamily="var(--font-mono)">
                      {box.sub1}
                    </text>
                    <text x={box.x + box.w / 2} y="120" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
                      {box.sub2}
                    </text>
                    {i < arr.length - 1 && (
                      <line
                        x1={box.x + box.w}
                        y1="94"
                        x2={arr[i + 1].x}
                        y2="94"
                        stroke="var(--text-muted)"
                        strokeWidth="2.5"
                      />
                    )}
                  </g>
                ))}
                {/* Safety boundary bar */}
                <rect x="342" y="166" width="464" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="574" y="184" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">
                  unsafe encapsulated inside PAC/HAL -&gt; application stays 100% safe Rust
                </text>
                <rect x="14" y="166" width="300" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="164" y="184" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
                  Hardware &amp; codegen inputs (build time)
                </text>
              </svg>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the trust boundary works: vendor errata and raw <code>unsafe</code> pointer casts stay quarantined inside the PAC and HAL layers. Application engineers build portable drivers against <code>embedded_hal::digital::OutputPin</code> and never touch raw hex offsets or manual bitmasks.
              </p>
            </>
          ),
        },
        {
          id: 'rust-typestate-walkthrough',
          title: 'Walking Through Ownership & VolatileCell in Embedded Rust',
          subtitle:
            'Why Rust avoids C struct bit-field UB and erases mode types completely before linking',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Zero-cost GPIO ownership and type-state transitions"
              filename="blink_typestate.rs"
              language="rust"
              code={RUST_TYPESTATE_CODE}
              steps={[
                {
                  title: 'Take the singleton peripheral handle',
                  lines: [5, 6, 7],
                  tag: 'OWNERSHIP',
                  explanation:
                    'Peripherals::take() succeeds exactly once. Splitting GPIOA breaks the port into 16 independent pin tokens so two tasks cannot accidentally alias PA5.',
                },
                {
                  title: 'Zero-sized Input mode rejects output calls',
                  lines: [9, 10, 11],
                  tag: 'ZST',
                  explanation:
                    'pa5_input has type Pin<\'A\', 5, Input<Floating>>. Calling set_high() does not even exist in its impl block, so the compiler rejects it immediately.',
                },
                {
                  title: 'Move-by-value transition consumes old state',
                  lines: [13, 14],
                  tag: 'TYPE-STATE',
                  explanation:
                    'into_push_pull_output(self) writes MODER bits once via write_volatile/modify and moves ownership into led. The original pa5_input binding is invalidated forever (see line 20).',
                },
                {
                  title: 'BSRR write via core::ptr::write_volatile',
                  lines: [16, 17, 18, 19, 20, 21],
                  tag: 'NO UB',
                  explanation:
                    'Unlike C struct bit-fields (whose access width and padding are implementation-defined), Rust PACs perform explicit typed read_volatile/write_volatile on the exact 32-bit word width — compiling down to a single STR to BSRR.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A great bonus point for senior interviews: Rust intentionally has <strong>no C-style <code>volatile</code> struct qualifier</strong>. Instead, volatility is a property of the <em>operation</em> (<code>ptr::read_volatile</code> / <code>ptr::write_volatile</code> or <code>vcell::VolatileCell</code>), which makes accidental non-volatile reads or hidden RMW sequences far harder to write.
              </p>
            </>
          ),
        },
        {
          id: 'rust-typestate-check',
          title: 'Retrieval Check: Rust Type-State & Memory Footprint',
          subtitle:
            'Testing ownership transfer and zero-cost abstraction guarantees',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A firmware engineer replaces 16 C gpio_pin_t structs (each holding port pointer, pin mask, and mode enum — 12 bytes each = 192 bytes RAM) with 16 embedded Rust Pin<'A', N, MODE> ZST values."
              prompt="How much SRAM do those 16 Rust Pin<'A', N, MODE> handles occupy in the compiled Cortex-M binary?"
              options={[
                { id: 'a', label: '192 bytes (same layout as the C structs)' },
                { id: 'b', label: '64 bytes (one 32-bit port address per pin)' },
                { id: 'c', label: '16 bytes (one 8-bit mode tag per pin for runtime checks)' },
                { id: 'd', label: '0 bytes (port, pin, and mode exist only as compile-time types and const generics)' },
              ]}
              correctId="d"
              explanation="Both the port/pin identity (const generics 'A', N) and the mode (PhantomData<MODE>) are zero-sized types (ZSTs). After monomorphization, LLVM compiles led.set_high() straight down to a constant-address single-cycle STR to GPIOA_BSRR with zero bytes of SRAM overhead."
            />
          ),
          notes: (
            <>
              <p>
                That is the exact meaning of &ldquo;zero-cost abstraction&rdquo; in systems programming: the generated machine code is literally identical to hand-written C writing <code>*(volatile uint32_t *)0x40020018 = 0x20;</code> — yet with compile-time proof of exclusive pin ownership and valid pin mode.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-and-production-triage',
      number: '2.2.3',
      title: '2024–2026 SOTA and Staff Production Triage',
      depth: 'sota',
      summary:
        'Modern embedded Rust ecosystems, ARMv8-M and C23 stdatomic.h caveats over MMIO, and the four nastiest MMIO bugs that break real production hardware.',
      terms: [
        'embedded-hal 1.0',
        'embassy-stm32',
        'chiptool',
        'defmt',
        'probe-rs',
        'C23 stdatomic.h',
        'BusFault',
        'UsageFault',
      ],
      slides: [
        {
          id: 'sota-modern-stack',
          title: 'Modern Embedded Ecosystem (2024–2026)',
          subtitle:
            'Async HALs, cleaner PAC codegen, structured RTT logging, and C23/ARMv8-M realities',
          tag: 'SOTA 2024–2026',
          visual: (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.8rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Modern Embedded Rust</div>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', lineHeight: 1.65, color: 'var(--text-secondary)' }}>
                  <li><strong>embedded-hal 1.0 &amp; async:</strong> Stable blocking and async traits decoupled from MCU vendors.</li>
                  <li><strong>embassy-stm32 / embassy-rp / embassy-nrf:</strong> Zero-heap async executors turning IRQ flags directly into <span className="mono">.await</span> wakers (with strict <span className="mono">W1C</span> / barrier hygiene).</li>
                  <li><strong>chiptool &amp; ral:</strong> Leaner, deduplicated register metadata across chip families vs. monolithic <span className="mono">svd2rust</span> crates.</li>
                  <li><strong>defmt + probe-rs:</strong> Deferred string formatting over RTT — tiny Flash footprint and fast SWD flashing/tracing without stalling ISRs.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>C23 stdatomic.h &amp; ARMv8-M Caveats</div>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', lineHeight: 1.65, color: 'var(--text-secondary)' }}>
                  <li><strong>C23 _Atomic on MMIO is a trap:</strong> The C standard does <em>not</em> guarantee lock-free atomics work on Device MMIO — compilers may emit <span className="mono">LDREX/STREX</span> or libcalls (<span className="mono">__atomic_fetch_or</span>) that fault on peripheral buses!</li>
                  <li><strong>Use explicit volatile + barriers:</strong> For MMIO, stick to explicit <span className="mono">volatile</span> accesses, atomic set/reset registers, or vendor-safe spinlocks + <span className="mono">__DMB()/__DSB()</span>.</li>
                  <li><strong>ARMv8-M (M33/M55/M85):</strong> Introduces <span className="mono">LDA/STL</span> acquire-release instructions and TrustZone-aware MPU attributes (<span className="mono">MAIRx</span>), making Device vs. Normal tagging even stricter.</li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Staff-level judgment means knowing when shiny new abstractions apply and when they break. <code>stdatomic.h</code> is awesome for shared Normal SRAM flags and lock-free ring buffers between threads/cores — just do <em>not</em> slap <code>_Atomic</code> onto a peripheral register struct and assume the bus fabric supports exclusive monitors!
              </p>
            </>
          ),
        },
        {
          id: 'triage-catalog-4-bugs',
          title: 'Staff Production Triage: Four Classic MMIO Disasters',
          subtitle:
            'Exact symptom, root cause, and one-line fix for the failures that haunt bring-up labs',
          tag: 'Triage Playbook',
          visual: (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.75rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>1. W1C |= Disaster</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Bug:</strong> <span className="mono">ISR_W1C |= FLAG_A;</span> reads all pending 1s and writes them back — <strong>clearing FLAG_B and FLAG_C too!</strong> (Reverse bug on STM32 rc_w0 <span className="mono">TIM2-&gt;SR</span>: <span className="mono">|=</span> leaves UIF stuck or <span className="mono">&amp;= ~UIF</span> races!)<br />
                  <strong>Fix:</strong> Pure assignment: <span className="mono">= FLAG_A</span> for W1C; <span className="mono">= ~TIM_SR_UIF</span> for rc_w0.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>2. C Bit-Field UB Over MMIO</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Bug:</strong> Compiler may legally narrow a 32-bit bit-field write into an 8-bit <span className="mono">STRB</span> or widen it, or reorder/tear accesses — triggering a <strong>BusFault</strong> on peripherals that only decode 32-bit bus strobes.<br />
                  <strong>Fix:</strong> Explicit <span className="mono">uint32_t</span> read/mask/write helpers using CMSIS bitmasks.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>3. Unaligned Access on Device Memory</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Bug:</strong> Casting a packed struct or byte buffer over MMIO and reading a <span className="mono">uint32_t</span> at offset +2 causes <strong>UsageFault / BusFault even when UNALIGN_TRP = 0</strong> (hardware never splits unaligned Device transactions!).<br />
                  <strong>Fix:</strong> Natural alignment always; never use <span className="mono">memcpy</span> directly onto MMIO registers.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>4. Missing DSB Before WFI / Reset</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Bug:</strong> Calling <span className="mono">__WFI()</span> or <span className="mono">NVIC_SystemReset()</span> while a wake-enable or peripheral-disable store still sits in the write buffer causes missed wakeups or corrupted brownout transitions.<br />
                  <strong>Fix:</strong> Always emit <span className="mono">__DSB()</span> before <span className="mono">__WFI()</span>, <span className="mono">__WFE()</span>, and system reset.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Memorize #1 especially because it catches even senior engineers switching MCU families: STM32 timer <code>TIM2-&gt;SR</code> is <strong>rc_w0</strong> (write 0 to clear, write 1 = no-op), while STM32 EXTI <code>PR</code> and almost all Nordic/NXP/ARM GIC status registers are <strong>W1C</strong> (write 1 to clear, write 0 = no-op). Always check the register legend column in the datasheet before typing <code>|=</code> or <code>&amp;=</code>!
              </p>
            </>
          ),
        },
        {
          id: 'triage-final-check',
          title: 'Final Triage Check: Hunting Lost Interrupt Flags',
          subtitle:
            'Diagnosing a real-world W1C bug that drops UART RX interrupts under burst traffic',
          tag: 'Final Check',
          visual: (
            <CheckQuestion
              scenario="A peripheral interrupt status register INT_FLAG is documented as W1C (write-1-to-clear, write-0-no-op). Inside the ISR, firmware clears the TX flag with: DEV->INT_FLAG |= TX_DONE_BIT;"
              prompt="Under heavy full-duplex traffic, RX_READY interrupts silently disappear. Why?"
              options={[
                { id: 'a', label: 'Because W1C registers require __ISB() before every read' },
                { id: 'b', label: '|= reads RX_READY=1 as well and writes 1 back to BOTH bits, accidentally clearing the pending RX interrupt before software services it', detail: 'Fix: DEV->INT_FLAG = TX_DONE_BIT; (pure store, never RMW)' },
                { id: 'c', label: 'Because TX_DONE_BIT should be cleared with &= ~TX_DONE_BIT' },
                { id: 'd', label: 'Because volatile caused the compiler to optimize out the read' },
              ]}
              correctId="b"
              explanation="Using |= on a W1C register performs a read-modify-write that echoes back every currently-asserted 1-bit — wiping out unrelated pending interrupt flags like RX_READY in the same cycle! Always use a pure assignment DEV->INT_FLAG = TX_DONE_BIT; so only the intended bit receives a 1."
            />
          ),
          notes: (
            <>
              <p>
                Notice why option C is also wrong on W1C registers: <code>&amp;= ~TX_DONE_BIT</code> still writes <code>1</code> to every <em>other</em> pending flag (clearing RX_READY) and writes <code>0</code> to <code>TX_DONE_BIT</code> (leaving TX_DONE stuck HIGH forever — instant infinite interrupt storm!). Pure assignment is the only safe pattern.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
