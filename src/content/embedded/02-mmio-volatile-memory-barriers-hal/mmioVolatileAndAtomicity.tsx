import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

const VOLATILE_CODE = `// 1. Polling a peripheral status register
void wait_uart_ready(uint32_t *sr_plain,
                     volatile uint32_t *sr_vol) {
    // BUG: compiler assumes *sr_plain cannot change
    // Hoists LDR outside the loop -> infinite hang!
    while (!(*sr_plain & READY_BIT)) { }

    // OK: compiler emits a fresh LDR every iteration
    while (!(*sr_vol & READY_BIT)) { }
}

// 2. Setting PA5 via ODR is NOT atomic even with volatile!
// Lowers to 3 separate instructions: LDR, ORR, STR
void set_pa5_unsafe(volatile uint32_t *odr) {
    *odr |= (1u << 5);
    //   LDR r0, [r1]        <- snapshot of all 16 pins
    //   <-- ISR preempts here and edits PA6! -->
    //   ORR r0, r0, #0x20   <- modifies stale copy
    //   STR r0, [r1]        <- clobbers ISR's PA6 write!
}

// 3. Hardware-atomic single-write fix via BSRR
void set_pa5_atomic(volatile uint32_t *bsrr) {
    *bsrr = (1u << 5);   // single STR, 0 bits are no-op
}`;

export const mmioVolatileAndAtomicityTopic: Topic = {
  id: 'mmio-volatile-and-atomicity',
  number: '2.1',
  title: 'MMIO, Volatile, Atomicity & Hardware Barriers',
  summary:
    'How C pointers drive physical copper pins, why volatile is never atomicity or thread safety, and why DMB, DSB, and ISB close the posted write-buffer race window.',
  status: 'ready',
  sections: [
    {
      id: 'mmio-bsrr-registers',
      number: '2.1.1',
      title: 'Memory-Mapped I/O (MMIO) and Atomic BSRR Registers',
      depth: 'concept',
      summary:
        'Memory-mapped registers wire CPU load/store addresses directly to flip-flops and analog pin drivers — and dedicated BSRR set/reset latches eliminate read-modify-write races in silicon.',
      terms: [
        'MMIO',
        'Bus Fabric',
        'Register Side-Effect',
        'RMW',
        'ODR',
        'BSRR',
        'W1C',
        'Idempotence',
      ],
      slides: [
        {
          id: 'mmio-motivating-primer',
          title: 'How Do C Pointers Flip Physical Copper Pins?',
          subtitle:
            'Motivating question and core vocabulary for talking directly to silicon registers',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'MMIO looks like ordinary RAM in C, but reads and writes hit peripheral flip-flops with physical side-effects — never treat them like cacheable bytes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.9rem', color: 'var(--text)' }}>
                  <strong>Question:</strong> On a Cortex-M MCU with no OS and no system calls, writing{' '}
                  <span className="mono">*(uint32_t *)0x40020018 = (1u &lt;&lt; 5)</span> lights up an LED soldered to pin PA5. Where did the &ldquo;memory write&rdquo; actually go?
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
                    <div className="panel-box-title">MMIO &amp; Bus Fabric</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>MMIO (Memory-Mapped I/O):</strong> Peripherals occupy fixed physical addresses (e.g., <span className="mono">0x4000_0000–0x5FFF_FFFF</span>) alongside RAM. The <strong>bus fabric</strong> (AHB/APB matrix) decodes the address and routes the transaction to silicon registers instead of DRAM/SRAM.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Side-Effects &amp; Idempotence</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Register side-effects:</strong> A read can pop a UART FIFO byte or clear an IRQ flag; a write can start DMA. <strong>Idempotence:</strong> repeating a normal RAM read returns the same value with no effect, whereas MMIO reads are often <em>non-idempotent</em>.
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
                    <div className="panel-box-title">RMW, ODR &amp; BSRR</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>RMW (Read-Modify-Write):</strong> Updating one bit inside a shared register (<span className="mono">ODR</span>, Output Data Register) takes separate load, bit-op, and store steps — creating a race window. <strong>BSRR</strong> (Bit Set/Reset Register) is a write-only latch where 1-bits act and 0-bits do nothing.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">W1C (Write-1-to-Clear)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Many status/interrupt registers clear a latched flag only when software writes <span className="mono">1</span> to that bit (and leave <span className="mono">0</span> bits alone). Using <span className="mono">|=</span> on a W1C register accidentally wipes <em>every other</em> pending flag!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                New firmware engineers often wonder how plain C pointer dereferences control LEDs, timers, and radios. The answer is physical wiring inside the SoC: the CPU issues normal load/store transactions, and the address decoder routes ranges like <span className="mono">0x4002_0000</span> to peripheral control registers instead of SRAM arrays.
              </p>
              <p>
                Keep the key vocabulary right at your fingertips: MMIO is non-idempotent when reads consume hardware state, RMW creates preemption races on shared registers like <code>ODR</code>, and hardware provides write-only <code>BSRR</code> and <code>W1C</code> registers specifically so single stores stay atomic.
              </p>
            </>
          ),
        },
        {
          id: 'mmio-hardware-schematic',
          title: 'Inside the Address Decoder: From LDR/STR to GPIO Pins',
          subtitle:
            'Hardware path routing 0x4002_0014 (ODR) and 0x4002_0018 (BSRR) into one output flip-flop bank',
          tag: 'Schematic',
          visual: (
            <div className="panel-box" style={{ padding: '0.85rem' }}>
              <svg
                viewBox="0 0 820 260"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="MMIO address decoder routing ODR and BSRR writes to GPIO flip-flops and physical pins"
              >
                {/* CPU Core */}
                <rect x="20" y="75" width="145" height="110" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
                <text x="92" y="106" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="700">CORTEX-M CORE</text>
                <text x="92" y="128" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontFamily="var(--font-mono)">STR r0, [addr]</text>
                <text x="92" y="148" textAnchor="middle" fill="var(--text-muted)" fontSize="10">32-bit addr &amp; data</text>
                <text x="92" y="168" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">AHB-Lite master</text>

                {/* Bus Matrix / Address Decoder */}
                <rect x="210" y="40" width="170" height="180" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
                <text x="295" y="66" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700">ADDRESS DECODER</text>
                <rect x="226" y="80" width="138" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="295" y="102" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">0x2000_0000: SRAM</text>
                <rect x="226" y="124" width="138" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
                <text x="295" y="146" textAnchor="middle" fill="var(--warn)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">0x4002_0014: ODR</text>
                <rect x="226" y="168" width="138" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
                <text x="295" y="190" textAnchor="middle" fill="var(--ok)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">0x4002_0018: BSRR</text>

                {/* Lines from CPU to Decoder */}
                <line x1="165" y1="130" x2="210" y2="130" stroke="var(--accent)" strokeWidth="3" />
                <text x="187" y="120" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">AHB</text>

                {/* GPIO Peripheral Block */}
                <rect x="430" y="25" width="215" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
                <text x="537" y="50" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontWeight="700">GPIOA PERIPHERAL</text>

                {/* Combinational BSRR / ODR Mux */}
                <rect x="448" y="68" width="180" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
                <text x="538" y="90" textAnchor="middle" fill="var(--warn)" fontSize="10.5" fontWeight="700">ODR Full-Word Write</text>
                <text x="538" y="110" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Replaces all 16 bits at once</text>

                <rect x="448" y="140" width="180" height="76" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
                <text x="538" y="162" textAnchor="middle" fill="var(--ok)" fontSize="10.5" fontWeight="700">BSRR S/R Latch Logic</text>
                <text x="538" y="182" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">BS[i]=1 -&gt; set Q[i]=1</text>
                <text x="538" y="198" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">BR[i]=1 -&gt; reset Q[i]=0</text>

                {/* Decoder to GPIO lines */}
                <line x1="364" y1="142" x2="448" y2="97" stroke="var(--warn)" strokeWidth="2.2" />
                <line x1="364" y1="186" x2="448" y2="178" stroke="var(--ok)" strokeWidth="2.2" />

                {/* Output Driver & Physical Pin */}
                <rect x="684" y="65" width="118" height="130" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
                <text x="743" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="700">D-FLIP-FLOP</text>
                <text x="743" y="112" textAnchor="middle" fill="var(--text)" fontSize="10" fontFamily="var(--font-mono)">Q[15:0]</text>
                <line x1="698" y1="126" x2="788" y2="126" stroke="var(--border-strong)" />
                <text x="743" y="148" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="700">CMOS DRIVER</text>
                <text x="743" y="170" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">PA5 -&gt; 3.3V / 0V</text>

                <line x1="628" y1="97" x2="684" y2="112" stroke="var(--warn)" strokeWidth="2" />
                <line x1="628" y1="178" x2="684" y2="148" stroke="var(--ok)" strokeWidth="2" />
              </svg>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left to right across the schematic. First, the Cortex-M core emits an address and data word on the AHB-Lite bus — it has no special &ldquo;GPIO instruction.&rdquo;
              </p>
              <p>
                Second, the address decoder compares the upper address bits: <code>0x2000_xxxx</code> selects SRAM arrays, while <code>0x4002_0014</code> routes a full-word overwrite into <code>GPIOA-&gt;ODR</code> and <code>0x4002_0018</code> strobes the dedicated set/reset latch inputs on the exact same bank of 16 output D-flip-flops.
              </p>
              <p>
                Finally, each flip-flop drives a push-pull or open-drain CMOS transistor stage bonded to a copper pad on the package — turning a single bit transition into 3.3&nbsp;V or 0&nbsp;V on pin PA5.
              </p>
            </>
          ),
        },
        {
          id: 'mmio-worked-example',
          title: 'Worked 8-Bit Example: ODR |= 0x20 vs. BSRR Writes',
          subtitle:
            'Exact bit patterns showing why writing 0 bits to BSRR is a hardware no-op',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.8rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Unsafe: ODR |= 0x20 (3 Bus Steps)</div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.79rem',
                      lineHeight: 1.75,
                      background: 'var(--bg-code)',
                      padding: '0.7rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div>Initial ODR : <strong style={{ color: 'var(--text)' }}>0b0100_0001</strong> (PA6=1, PA0=1)</div>
                    <div>1. LDR r0   : 0b0100_0001</div>
                    <div style={{ color: 'var(--danger)' }}>   [ISR clears PA6 -&gt; ODR is now 0b0000_0001]</div>
                    <div>2. ORR #0x20: 0b0110_0001 (stale PA6=1!)</div>
                    <div style={{ color: 'var(--danger)' }}>3. STR r0   : writes 0b0110_0001 -&gt; PA6 REVIVED!</div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Atomic: BSRR Single Write (1 Bus Step)</div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.79rem',
                      lineHeight: 1.75,
                      background: 'var(--bg-code)',
                      padding: '0.7rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div>Set PA5   : <strong style={{ color: 'var(--ok)' }}>BSRR = (1u &lt;&lt; 5)  = 0x0000_0020</strong></div>
                    <div>  BS bits : 0b0010_0000 (only bit 5 acts!)</div>
                    <div>  BR bits : 0b0000_0000 (all 0 = no-op)</div>
                    <div style={{ marginTop: '0.3rem' }}>Reset PA5 : <strong style={{ color: 'var(--accent)' }}>BSRR = (1u &lt;&lt; 21) = 0x0020_0000</strong></div>
                    <div>  BR bits : 0b0010_0000 (bit 5+16 clears PA5)</div>
                  </div>
                </div>
              </div>
              <Callout kind="invariant" title="Why 0-Bits Are Ignored">
                Every 1-bit written to <span className="mono">BSRR[15:0]</span> pulses the flip-flop <strong>Set</strong> input; every 1-bit written to <span className="mono">BSRR[31:16]</span> pulses <strong>Reset</strong>. Every 0-bit leaves the latch clock-disabled, so an ISR writing <span className="mono">PA6</span> and a main loop writing <span className="mono">PA5</span> can interleave in <em>any</em> cycle order without ever overwriting each other.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the crucial bit-position arithmetic on STM32: pin <code>PA5</code> lives at bit <code>5</code> in <code>BS[15:0]</code> (set) and bit <code>5 + 16 = 21</code> in <code>BR[31:16]</code> (reset).
              </p>
              <p>
                Writing <code>BSRR = (1u &lt;&lt; 21)</code> resets only <code>PA5</code> — even if <code>PA6</code> changed one nanosecond earlier inside an interrupt handler, bit <code>6</code> and bit <code>22</code> are both <code>0</code>, so the flip-flop for <code>PA6</code> is untouched.
              </p>
            </>
          ),
        },
        {
          id: 'mmio-bsrr-bitfield-check',
          title: '32-Bit GPIOx_BSRR Layout and Precedence',
          subtitle:
            'Inspecting reset-wins precedence and verifying atomic pin manipulation',
          tag: 'Register & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <BitField
                title="STM32 GPIOx_BSRR (offset 0x18, write-only, reads return 0x0000_0000)"
                wordWidthLabel="32-bit MMIO register"
                defaultSelectedId="br5"
                segments={[
                  {
                    id: 'br_hi',
                    bits: '31:22',
                    name: 'BR[15:6]',
                    value: '0',
                    widthWeight: 3,
                    tone: 'danger',
                    description: 'Reset bits for pins Px15 down to Px6. Writing 1 forces ODR[i] = 0; writing 0 has no effect.',
                    hardwareEffect: 'Gated into the async/sync clear input of flip-flops Q[15:6].',
                  },
                  {
                    id: 'br5',
                    bits: '21',
                    name: 'BR5',
                    value: '1 (clear PA5)',
                    widthWeight: 1.5,
                    tone: 'danger',
                    description: 'Reset bit for pin PA5 (index 5 + 16). Writing 1 forces ODR[5] = 0. When both BR5=1 and BS5=1 are written simultaneously, follow your vendor RM precedence (reset-wins on many SoCs; BSx-wins on STM32F4 RM0090).',
                    hardwareEffect: 'Drives PA5 output latch to 0 in a single AHB write cycle.',
                  },
                  {
                    id: 'br_lo',
                    bits: '20:16',
                    name: 'BR[4:0]',
                    value: '0',
                    widthWeight: 1.8,
                    tone: 'warn',
                    description: 'Reset bits for pins Px4 down to Px0. Zero bits do not alter existing pin states.',
                  },
                  {
                    id: 'bs_hi',
                    bits: '15:6',
                    name: 'BS[15:6]',
                    value: '0',
                    widthWeight: 3,
                    tone: 'ok',
                    description: 'Set bits for pins Px15 down to Px6. Writing 1 forces ODR[i] = 1; writing 0 has no effect.',
                  },
                  {
                    id: 'bs5',
                    bits: '5',
                    name: 'BS5',
                    value: '0',
                    widthWeight: 1.5,
                    tone: 'accent',
                    description: 'Set bit for pin PA5. Writing 1 sets PA5 HIGH without reading ODR first.',
                    hardwareEffect: 'Drives PA5 output latch to 1 unless BR5 is also 1 in the same write.',
                  },
                  {
                    id: 'bs_lo',
                    bits: '4:0',
                    name: 'BS[4:0]',
                    value: '0',
                    widthWeight: 1.8,
                    tone: 'teal',
                    description: 'Set bits for pins Px4 down to Px0. Zero bits are strict no-ops.',
                  },
                ]}
              />

              <CheckQuestion
                scenario="On a GPIO peripheral whose BSRR specifies reset-wins precedence (BR[i] beats BS[i]), PA5 starts 1 and PA6 starts 0. Firmware executes one store: GPIOA->BSRR = (1u << 21) | (1u << 5) | (1u << 6);"
                prompt="After that single 32-bit store completes, what are the pin states of PA5 and PA6?"
                options={[
                  { id: 'a', label: 'PA5 = 1, PA6 = 1', detail: 'Set bits BS override reset bits BR' },
                  { id: 'b', label: 'PA5 = 0, PA6 = 1', detail: 'BR5 (bit 21) beats BS5 (bit 5) on PA5; BS6 sets PA6' },
                  { id: 'c', label: 'PA5 toggles, PA6 = 1', detail: 'Setting both BS5 and BR5 XOR-toggles the latch' },
                  { id: 'd', label: 'BusFault — illegal simultaneous set/reset write' },
                ]}
                correctId="b"
                explanation="Because this BSRR uses reset-wins precedence, BR5 (bit 21) overrides BS5 (bit 5) and clears PA5 to 0, while BS6 (bit 6) sets PA6 to 1 — all in one atomic write without toggling or faulting. Always check your exact vendor reference manual (for instance, STM32F4 RM0090 actually gives BSx priority over BRx)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Always highlight two datasheet invariants for <code>BSRR</code>: first, it is write-only (reads return 0); second, writing <code>1</code> to both <code>BSi</code> and <code>BRi</code> follows a deterministic hardware precedence rule rather than toggling or faulting. Some controllers implement reset-wins while STM32F4 (RM0090) specifies <code>BSx</code>-wins — always verify the exact silicon reference manual before relying on simultaneous set/reset bits.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'volatile-vs-atomicity',
      number: '2.1.2',
      title: 'Why volatile Is Neither Atomicity Nor Thread Safety',
      depth: 'mechanism',
      summary:
        'A precise contract separating compiler access-preservation guarantees from CPU atomicity, non-volatile ordering, write-buffer drains, and multi-core cache coherency.',
      terms: [
        'volatile',
        'Hoisting',
        'CSE',
        'PRIMASK',
        'BASEPRI',
        'LDREX/STREX',
        'LR.W/SC.W',
      ],
      slides: [
        {
          id: 'volatile-four-quadrant',
          title: 'The Exact Contract of volatile in C and C++',
          subtitle:
            'What volatile actually guarantees to the optimizer vs. the four things it never provides',
          tag: '4-Quadrant Contract',
          visual: (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.8rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>What volatile Guarantees</div>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', lineHeight: 1.65, color: 'var(--text)' }}>
                  <li><strong>No hoisting / caching in registers:</strong> every source read emits a real load instruction; every write emits a real store.</li>
                  <li><strong>No elision / dead-store removal:</strong> repeated writes to the same MMIO address (e.g., UART TX FIFO) are all preserved.</li>
                  <li><strong>No CSE / merging:</strong> compiler will not collapse two reads or merge two byte stores without permission.</li>
                  <li><strong>Abstract-machine ordering:</strong> sequence order is preserved <em>strictly among volatile accesses</em>.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>What volatile Does NOT Guarantee</div>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', lineHeight: 1.65, color: 'var(--text)' }}>
                  <li><strong>No atomicity:</strong> <span className="mono">(*odr) |= bit</span> still compiles to separate <span className="mono">LDR / ORR / STR</span> instructions!</li>
                  <li><strong>No ordering vs. non-volatile RAM:</strong> compiler may freely hoist/sink plain buffer writes across a <span className="mono">volatile</span> DMA doorbell write.</li>
                  <li><strong>No CPU write-buffer drain:</strong> hardware can still hold the store in a posted buffer after the instruction retires.</li>
                  <li><strong>No cross-core cache coherency:</strong> SMP cores see stale L1 cache lines without atomics/barriers/cache maintenance.</li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This is one of the highest-signal embedded interview questions because almost everyone overestimates <code>volatile</code>. Memorize the crisp 1-sentence boundary: <strong><code>volatile</code> constrains the compiler&rsquo;s optimizer for that object&rsquo;s loads and stores — it emits zero synchronization or fence instructions on the CPU.</strong>
              </p>
              <p>
                Notice the subtle DMA bug implied by bullet 2 on the right: if you fill a non-volatile TX descriptor array and then write a <code>volatile</code> doorbell register without a compiler/hardware barrier, the compiler can legally sink your RAM writes <em>after</em> the doorbell write!
              </p>
            </>
          ),
        },
        {
          id: 'volatile-code-walkthrough',
          title: 'Compiler Lowering: Polling Hoist vs. Non-Atomic RMW',
          subtitle:
            'Stepping through exact C code and the ARM instructions emitted by GCC/Clang',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Why volatile fixes polling but fails RMW"
              filename="gpio_volatile.c"
              language="c"
              code={VOLATILE_CODE}
              steps={[
                {
                  title: 'Non-volatile polling gets hoisted',
                  lines: [2, 3, 4, 5, 6],
                  tag: 'BUG',
                  explanation:
                    'At -O2, the compiler proves nothing inside the empty while-loop writes to *sr_plain. It moves the LDR before the loop and branches back to TST/BEQ forever — hanging even after hardware sets READY_BIT.',
                },
                {
                  title: 'Volatile forces fresh bus reads',
                  lines: [8, 9],
                  tag: 'OK',
                  explanation:
                    'Qualifying the pointer as volatile uint32_t * tells the optimizer that *sr_vol has external side-effects. Every loop iteration emits a fresh LDR hitting the peripheral bus.',
                },
                {
                  title: 'Volatile |= still compiles to RMW',
                  lines: [14, 15, 16, 17, 18, 19],
                  tag: 'RACE',
                  explanation:
                    'volatile forces the compiler to read *odr once and write *odr once, which it faithfully lowers to LDR, ORR, STR. An ISR firing between lines 16 and 19 corrupts any other bit modified by the ISR.',
                },
                {
                  title: 'Single-store BSRR removes the window',
                  lines: [23, 24],
                  tag: 'ATOMIC',
                  explanation:
                    'A single STR to the write-only BSRR register never reads ODR at all. Even if an ISR preempts immediately before or after the STR, hardware latches only bit 5.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Ask candidates: &ldquo;If <code>GPIOA-&gt;ODR</code> is already declared <code>volatile uint32_t</code> in the vendor CMSIS header, is <code>GPIOA-&gt;ODR |= (1u &lt;&lt; 5)</code> thread-safe?&rdquo; The answer is an immediate <strong>no</strong> — CMSIS headers mark registers <code>__IO</code> (<code>volatile</code>) only so the optimizer preserves every read and write.
              </p>
            </>
          ),
        },
        {
          id: 'volatile-rmw-state-trace',
          title: 'Trace of a Lost Update Between LDR and STR',
          subtitle:
            'Cycle-by-cycle register state when an ISR preempts Main mid-update on GPIOA->ODR',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="ODR Read-Modify-Write Lost-Update Race"
              columns={['Core / Peripheral State', 'Value', 'Change']}
              steps={[
                {
                  label: 'Initial state',
                  summary: 'PA6=0 (ISR owns it), PA5=0 (Main owns it), PA0=1 (unrelated).',
                  status: 'normal',
                  state: {
                    'Active Context': 'Main thread',
                    'CPU r0': '—',
                    'Main stacked r0': '—',
                    'GPIOA->ODR': '0x01 (0b0000_0001)',
                    'Expected (PA6, PA5)': '(0, 0)',
                  },
                },
                {
                  label: 'Main: LDR r0, [ODR]',
                  summary: 'Main snapshots ODR into r0. From this moment until STR, r0 can go stale.',
                  status: 'normal',
                  state: {
                    'Active Context': 'Main thread',
                    'CPU r0': '0x01',
                    'Main stacked r0': '—',
                    'GPIOA->ODR': '0x01 (0b0000_0001)',
                    'Expected (PA6, PA5)': '(0, 1)',
                  },
                },
                {
                  label: 'ISR preempts & sets PA6',
                  summary: 'Hardware saves Main r0=0x01 on stack. ISR reads 0x01, sets bit 6, writes 0x41.',
                  status: 'ok',
                  state: {
                    'Active Context': 'Timer ISR -> returns',
                    'CPU r0': '0x01 (restored!)',
                    'Main stacked r0': '0x01 (stale snapshot)',
                    'GPIOA->ODR': '0x41 (0b0100_0001)',
                    'Expected (PA6, PA5)': '(1, 1)',
                  },
                },
                {
                  label: 'Main: ORR r0, #0x20',
                  summary: 'Main blindly ORs bit 5 into its stale r0=0x01, unaware PA6 is now 1.',
                  status: 'normal',
                  state: {
                    'Active Context': 'Main thread',
                    'CPU r0': '0x21',
                    'Main stacked r0': '—',
                    'GPIOA->ODR': '0x41 (0b0100_0001)',
                    'Expected (PA6, PA5)': '(1, 1)',
                  },
                },
                {
                  label: 'Main: STR r0, [ODR]',
                  summary: 'LOST UPDATE! Writing 0x21 silently clears PA6 back to 0. Zero faults raised.',
                  status: 'fault',
                  state: {
                    'Active Context': 'Main thread',
                    'CPU r0': '0x21',
                    'Main stacked r0': '—',
                    'GPIOA->ODR': '0x21 (PA6 CLOBBERED!)',
                    'Expected (PA6, PA5)': '(1, 1) != actual (0, 1)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                What makes this bug brutal in production is that it passes 99.9% of bench tests: the preemption window is only 2–4 CPU cycles (~20&nbsp;ns at 168&nbsp;MHz). Once deployed with heavy interrupt load, it manifests once every few hours as a mystery glitch on an unrelated pin in the same port.
              </p>
            </>
          ),
        },
        {
          id: 'volatile-fixes-and-check',
          title: 'Choosing the Right Fix: BSRR vs. Critical Sections vs. Exclusives',
          subtitle:
            'Hardware constraints on PRIMASK, BASEPRI, LDREX/STREX, and RISC-V LR.W/SC.W',
          tag: 'Fixes & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.7rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>1. BSRR / Hardware Atomic</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Best option when silicon offers it. Zero IRQ masking, zero jitter, single-cycle store, safe across cores <em>and</em> DMA/ISRs.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>2. PRIMASK / BASEPRI</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Save &amp; restore interrupt mask (<span className="mono">CPSID i</span>) on single-core MCUs. Use <span className="mono">BASEPRI</span> to avoid stalling ultra-low-latency motor/RF ISRs. <em>Not sufficient for dual-core!</em>
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>3. LDREX/STREX &amp; LR.W/SC.W</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Lock-free RMW for <strong>Normal SRAM</strong> counters/lists. <strong>Caveat:</strong> exclusive monitors are often <em>unsupported</em> on Device MMIO (can fault or silently fail).
                  </p>
                </div>
              </div>

              <CheckQuestion
                scenario="A dual-core Cortex-M7/M4 MCU shares a non-BSRR peripheral control register RCC->AHB1ENR. Core 0 disables PRIMASK before doing RCC->AHB1ENR |= bit."
                prompt="Why can this code still lose an update from Core 1?"
                options={[
                  { id: 'a', label: 'Because GCC ignores volatile inside critical sections' },
                  { id: 'b', label: 'Because LDREX/STREX automatically locks every APB register' },
                  { id: 'c', label: 'PRIMASK only masks Core 0 interrupts and never stops Core 1 from racing on the bus', detail: 'Use a hardware semaphore/spinlock (e.g., STM32 HSEM) across cores' },
                  { id: 'd', label: 'Because PRIMASK powers down Core 1 clocks on ARMv7E-M' },
                ]}
                correctId="c"
                explanation="PRIMASK is strictly core-local: it pauses configurable-priority IRQs on Core 0 only. Core 1 can still interleave its own LDR/ORR/STR straight between Core 0's load and store, silently dropping an update. Cross-core protection on non-atomic MMIO requires a hardware semaphore/spinlock (such as STM32 HSEM or RP2040 SIO spinlocks)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Always verify whether a primitive protects against <em>preemption on one core</em> vs. <em>true concurrency across multiple cores or DMA masters</em>. <code>PRIMASK</code> and <code>BASEPRI</code> are core-local registers. On multi-core MCUs (STM32H7, RP2040, nRF5340), shared non-atomic MMIO requires a hardware spinlock/semaphore (e.g., STM32 <code>HSEM</code>, RP2040 <code>SIO</code> spinlocks).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'hardware-memory-barriers',
      number: '2.1.3',
      title: 'Hardware Memory Barriers (DMB, DSB, ISB) and ARM Memory Attributes',
      depth: 'internals',
      summary:
        'Why posted write buffers and slow APB bridges trigger spurious double-interrupts on Cortex-M, exact semantics and cycle costs of DMB/DSB/ISB, and the double-IRQ timing window.',
      terms: [
        'Write Buffer',
        'APB Bridge',
        'Device-nGnRnE',
        'Normal WB/WT',
        'DMB',
        'DSB',
        'ISB',
        'RISC-V fence',
      ],
      slides: [
        {
          id: 'barriers-primer',
          title: 'Why Can Clearing an IRQ Flag Still Fire the ISR Twice?',
          subtitle:
            'Posted write buffers, APB bridge delay, and ARM memory attribute rules',
          tag: 'Motivation & Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.9rem' }}>
                  <strong>Surprise:</strong> Your timer ISR executes <span className="mono">TIM2-&gt;SR = ~TIM_SR_UIF;</span> as its <em>last</em> line, exits with <span className="mono">BX LR</span> — and immediately re-enters the exact same ISR with no new timer overflow!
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
                    <div className="panel-box-title">Store Buffer &amp; APB Bridge</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Fast CPU cores (e.g., 168–480 MHz) talk to slow peripherals across an <strong>APB bridge</strong> (often 42–84 MHz). A <strong>posted write buffer</strong> accepts the store in 1 cycle so the CPU doesn&rsquo;t stall — letting <span className="mono">BX LR</span> race ahead before the peripheral sees the clear.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Device-nGnRnE vs. Normal WB/WT</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      ARM maps MMIO as <strong>Device-nGnRnE</strong> (non-Gathering, non-Reordering, no Early write ack; historically <em>Strongly-Ordered</em>) so transactions keep exact size and order. <strong>Normal</strong> RAM allows Write-Back (WB) or Write-Through (WT) caching and aggressive reordering.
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
                    <div className="panel-box-title">ARM Barriers: DMB, DSB, ISB</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>DMB</strong> orders memory vs. memory. <strong>DSB</strong> stalls <em>every</em> following instruction until prior memory accesses complete. <strong>ISB</strong> flushes the instruction pipeline and refetches after system-register changes (<span className="mono">VTOR</span>, <span className="mono">MPU</span>, <span className="mono">CONTROL</span>).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">RISC-V Equivalent: fence</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      RISC-V separates I/O and memory explicitly: <span className="mono">fence iorw, iorw</span> orders both MMIO (<span className="mono">i/o</span>) and RAM (<span className="mono">r/w</span>) accesses. Instruction-stream sync uses <span className="mono">fence.i</span> (analogous to part of <span className="mono">ISB</span>).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle ARM architectural fact: even <code>Device-nGnRnE</code> forbids early write ack from the <em>bus fabric</em> on newer definitions, yet ARM Cortex-M reference manuals still warn that a peripheral&rsquo;s own internal bus bridge or clocked register latch can leave the NVIC IRQ signal asserted for several cycles after the store instruction retires — which is why Arm explicitly recommends ending an IRQ-clearing sequence with <code>__DSB()</code> (or reading back the status register on some vendors&rsquo; silicon).
              </p>
            </>
          ),
        },
        {
          id: 'barriers-sequence-diagram',
          title: 'Sequence of a Spurious Double-Interrupt Without DSB',
          subtitle:
            'Watching the posted write race against exception unstacking and NVIC sampling',
          tag: 'Sequence',
          visual: (
            <SequenceDiagram
              title="Clearing TIM2->SR Without DSB Before BX LR"
              actors={[
                { id: 'cpu', label: 'Cortex-M CPU', sublabel: '168 MHz core' },
                { id: 'buf', label: 'Write Buffer', sublabel: 'AHB posted store' },
                { id: 'apb', label: 'TIM2 (APB1)', sublabel: '42 MHz peripheral' },
                { id: 'nvic', label: 'NVIC', sublabel: 'IRQ sampler' },
              ]}
              steps={[
                {
                  from: 'apb',
                  to: 'nvic',
                  label: 'UIF=1 asserts IRQ line',
                  detail: 'Timer overflow sets TIM2->SR[UIF] = 1. NVIC latches the level-sensitive IRQ and vectors CPU to TIM2_IRQHandler.',
                  kind: 'normal',
                },
                {
                  from: 'cpu',
                  to: 'buf',
                  label: 'STR r0, [TIM2_SR] (UIF=0)',
                  cost: '1 cyc',
                  detail: 'CPU posts the clear store into the write buffer and immediately retires the instruction without waiting for APB1.',
                  kind: 'normal',
                },
                {
                  from: 'buf',
                  to: 'apb',
                  label: 'Store crawls across APB bridge...',
                  cost: '12–20 cyc',
                  detail: 'Because APB1 runs 4× slower than the CPU, the write sits in-flight while the CPU moves on.',
                  kind: 'normal',
                },
                {
                  from: 'cpu',
                  to: 'nvic',
                  label: 'BX LR (no DSB!) -> unstack',
                  cost: '6–12 cyc',
                  detail: 'CPU executes exception return right away. With tail-chaining, unstacking can even be shorter than the APB bridge delay!',
                  kind: 'fault',
                },
                {
                  from: 'nvic',
                  to: 'cpu',
                  label: 'IRQ still HIGH -> RE-ENTER ISR!',
                  cost: 'SPURIOUS!',
                  detail: 'NVIC samples the still-asserted IRQ line and immediately vectors into TIM2_IRQHandler a second time for the SAME event.',
                  kind: 'fault',
                },
                {
                  from: 'buf',
                  to: 'apb',
                  label: 'UIF=0 finally lands (too late)',
                  detail: 'Hardware finally clears UIF, but the phantom second ISR is already running (often counting double ticks or hitting an assert).',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Real-world ARM Application Note AN321 documents this exact bug: on fast Cortex-M3/M4/M7 cores with slow APB peripherals, placing <code>__DSB()</code> after clearing the peripheral flag (or performing a dummy readback of the peripheral register) guarantees the store has completed and the NVIC line is deasserted before exception return.
              </p>
            </>
          ),
        },
        {
          id: 'barriers-comparison-chart',
          title: 'DMB vs. DSB vs. ISB Semantics and Cycle Cost',
          subtitle:
            'Choosing the weakest barrier that is provably sufficient — without stalling unnecessarily',
          tag: 'Barriers & Costs',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.7rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>DMB (Memory Order)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Prevents <strong>memory accesses</strong> after DMB from reordering before accesses before DMB. Does <em>not</em> wait for drain before <span className="mono">BX LR</span> or <span className="mono">WFI</span>. Use for lock-free rings &amp; DMA descriptors.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>DSB (Sync &amp; Drain)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Blocks <strong>any</strong> subsequent instruction until prior loads/stores (and cache/TLB ops) complete. Mandatory before <span className="mono">BX LR</span> (IRQ clear), <span className="mono">WFI</span>/<span className="mono">WFE</span>, and <span className="mono">NVIC_SystemReset()</span>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>ISB (Pipeline Flush)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Flushes fetched/decoded instructions so later instructions see new context. Pair as <span className="mono">DSB; ISB</span> after updating <span className="mono">VTOR</span>, <span className="mono">MPU</span>, <span className="mono">CONTROL</span>, <span className="mono">PRIMASK</span> (context switch), or MMU tables.
                  </p>
                </div>
              </div>

              <MetricChart
                title="Approximate Cortex-M Barrier Latency (CPU Cycles, Unloaded Bus)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Plain STR (posted)',
                    sublabel: 'Retires to write buffer',
                    value: 1,
                    displayValue: '~1 cyc',
                    tone: 'ok',
                  },
                  {
                    label: 'DMB SY',
                    sublabel: 'Orders subsequent mem ops',
                    value: 6,
                    displayValue: '~3–8 cyc',
                    tone: 'teal',
                  },
                  {
                    label: 'DSB SY (SRAM)',
                    sublabel: 'Drains core write buffer',
                    value: 12,
                    displayValue: '~8–16 cyc',
                    tone: 'accent',
                  },
                  {
                    label: 'DSB + ISB',
                    sublabel: 'Drain + full pipeline flush',
                    value: 20,
                    displayValue: '~15–28 cyc',
                    tone: 'purple',
                  },
                  {
                    label: 'DSB (slow APB1 MMIO)',
                    sublabel: 'Waits for 4:1 bridge ack',
                    value: 34,
                    displayValue: '~24–48 cyc',
                    tone: 'warn',
                  },
                ]}
                footnote="Exact cycle counts depend on core microarchitecture (M0+ vs M4 vs M7/M55), AHB-to-APB clock divider, and bus contention."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cheap <code>DMB</code> and <code>DSB</code> are compared to debugging a phantom double-interrupt or corrupted DMA descriptor in the field! A single <code>__DSB()</code> at the end of a timer ISR costs tens of nanoseconds — less than 0.1% of a typical interrupt period.
              </p>
            </>
          ),
        },
        {
          id: 'barriers-derivation-check',
          title: 'Deriving the Spurious Double-Interrupt Window',
          subtitle:
            'Quantifying exactly when an ISR races its own flag-clear across an APB bridge',
          tag: 'Derivation & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Spurious Double-IRQ Race Window"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Time for the flag clear to reach the peripheral',
                    tex: 'T_{\\text{clear}} = T_{\\text{buf}} + T_{\\text{apb}}',
                    note: 'Where T_buf is time spent in the CPU posted write buffer and T_apb is synchronization + write cycles across the slower APB bridge.',
                  },
                  {
                    label: 'Time until NVIC re-samples the IRQ line on exit',
                    tex: 'T_{\\text{exit}} = T_{\\text{tail}} + T_{\\text{unstack}}',
                    note: 'Where T_unstack is cycles between STR and NVIC sampling after BX LR (typically 6–12 cycles on Cortex-M; even shorter if tail-chaining skips full unstacking).',
                  },
                  {
                    label: 'Spurious double-interrupt window',
                    tex: 'W_{\\text{spurious}} = T_{\\text{buf}} + T_{\\text{apb}} - T_{\\text{unstack}} > 0',
                    note: 'Whenever W_spurious > 0, the NVIC observes the stale asserted IRQ line and fires the ISR a second time. Adding __DSB() forces T_exit >= T_clear so W_spurious <= 0.',
                  },
                  {
                    label: 'Concrete 168 MHz / 42 MHz example (4:1 APB1)',
                    tex: 'W_{\\text{spurious}} = 2 + 16 - 12 = +6\\text{ CPU cycles } (\\approx 35.7\\text{ ns})',
                    note: 'Any ISR that writes SR = 0 as its very last instruction lands straight inside this 6-cycle window — a deterministic double-IRQ whenever the bridge is idle!',
                  },
                ]}
              />

              <Callout kind="pitfall" title="Some Vendor Bridges Ack Early Too">
                If an asynchronous bridge or peripheral resynchronizer latches the clear one peripheral clock <em>after</em> sending the bus ack, even <span className="mono">DSB</span> can finish slightly early. Perform a <strong>read-back</strong> of <span className="mono">TIM2-&gt;SR</span> (forces the write to retire before the read returns) followed by <span className="mono">__DSB()</span> when the vendor errata calls for it.
              </Callout>

              <CheckQuestion
                scenario="You just updated SCB->VTOR to relocate the interrupt vector table from Flash (0x0800_0000) to SRAM (0x2000_0000) right before enabling a new peripheral IRQ."
                prompt="Which barrier sequence guarantees the very next instruction and IRQ fetch use the new vector table?"
                options={[
                  { id: 'a', label: '__DSB(); __ISB();', detail: 'Complete the VTOR store, then flush/refetch the pipeline' },
                  { id: 'b', label: '__DMB(); only', detail: 'Orders SRAM copies but does not synchronize context' },
                  { id: 'c', label: 'Cast SCB->VTOR to volatile', detail: 'Prevents compiler reordering without CPU barriers' },
                  { id: 'd', label: '__NOP(); __NOP();', detail: 'Two no-ops always outlast every Cortex-M write buffer' },
                ]}
                correctId="a"
                explanation="Updating system control registers like SCB->VTOR, MPU regions, or CONTROL requires DSB (ensure the write completes to the system block) followed by ISB (flush the instruction pipeline and refetch context so subsequent instructions and exception vectors observe the new configuration)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the inequality explains why a bug can stay invisible on a 48&nbsp;MHz Cortex-M0+ (1:1 APB, short bridge) and suddenly erupt after porting the exact same firmware to a 216&nbsp;MHz Cortex-M7 (4:1 APB + deeper write buffer).
              </p>
              <p>
                Formula summary inline: <MathFormula tex="W_{\text{spurious}} = T_{\text{buf}} + T_{\text{apb}} - T_{\text{unstack}}" />. Whenever you increase core clock relative to peripheral clock, you widen <MathFormula tex="W_{\text{spurious}}" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
