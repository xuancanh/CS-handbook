import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

const VOCAB_ITEMS: { term: string; def: string }[] = [
  {
    term: 'MCU (Microcontroller)',
    def: 'A single chip packing CPU core, Flash, SRAM, clock trees, and hardware peripherals (UART, SPI, ADC, timers) — no external DRAM or MMU required.',
  },
  {
    term: 'Von Neumann',
    def: 'Single unified bus and memory space shared by instructions and data. Simple wiring, but an instruction fetch and a data load contend for the same bus.',
  },
  {
    term: 'Harvard',
    def: 'Separate instruction and data buses (modified Harvard allows both to address one flat 4 GB space). Fetch and load/store happen in the same clock cycle.',
  },
  {
    term: 'Flash',
    def: 'Non-volatile NOR memory that keeps firmware bytes when power is cut. Fast to read linearly, slow per random access at high clock speeds (100–600 MHz).',
  },
  {
    term: 'SRAM',
    def: 'Volatile static RAM (6 transistors per bit). Zero wait-state random reads/writes at core speed, but loses all contents on power loss.',
  },
  {
    term: 'TCM (Tightly Coupled Memory)',
    def: 'Dedicated ITCM (code) and DTCM (data) SRAM wired straight to the CPU pipeline on chips like Cortex-M7/M85 for deterministic 0-wait-state latency.',
  },
  {
    term: 'Bus Matrix',
    def: 'Crossbar interconnect routing multiple masters (CPU ICode/DCode/System, DMA) to multiple slaves (Flash, SRAM, peripherals) simultaneously.',
  },
  {
    term: 'Wait-State (WS)',
    def: 'Extra stall cycles the CPU inserts while waiting for slower Flash or external memory to return data after an address is presented.',
  },
  {
    term: 'CPI (Cycles Per Instruction)',
    def: 'Average clock cycles retired per instruction. Ideal single-issue pipeline is ~1.0–1.2 CPI; stalls from Flash wait-states add directly on top.',
  },
];

export const mcuArchitectureAndMemoryMapsTopic: Topic = {
  id: 'mcu-architecture-memory-maps',
  number: '1.1',
  title: 'MCU Architecture & 4 GB Memory Maps',
  summary:
    'Harvard vs. Von Neumann bus matrices, the fixed Cortex-M 4 GB address map versus vendor-defined RISC-V SoCs, Flash wait-states and ART prefetch accelerators, TCM placement, and dual stack pointers with ARMv8-M MSPLIM/PSPLIM.',
  status: 'ready',
  sections: [
    /* =====================================================================
       SECTION 1.1.1 — Harvard vs. Von Neumann MCUs & Bus Matrix
       ===================================================================== */
    {
      id: 'harvard-vs-von-neumann',
      number: '1.1.1',
      title: 'Harvard vs. Von Neumann MCUs & Bus Matrix',
      depth: 'concept',
      summary:
        'Why microcontrollers use modified Harvard bus matrices instead of a single shared bus, how a 4-instruction loop executes cycle-by-cycle, and how Cortex-M compares to RISC-V RV32IMAC.',
      terms: [
        'MCU',
        'Harvard Architecture',
        'Von Neumann Architecture',
        'Bus Matrix',
        'ICode',
        'DCode',
        'System Bus',
        'Wait-State',
        'CPI',
        'TCM',
      ],
      slides: [
        {
          id: 'emb-1-1-1-problem-vocab',
          title: 'Why a Single Memory Bus Stalls Real-Time Firmware',
          subtitle: 'Motivating problem and plain-English microcontroller vocabulary primer',
          tag: 'Concept',
          takeaway:
            'Microcontrollers split instruction and data paths so the core can fetch the next opcode and load/store data on the very same clock edge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div className="lab-banner lab-banner--warn">
                <div style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
                  <strong>The problem:</strong> A motor-control interrupt runs at 20 kHz (a{' '}
                  <span className="mono">50 μs</span> budget). On a 168 MHz chip, your CPU needs to
                  fetch an instruction every 6 ns <em>while</em> reading sensor values and DMA
                  buffers from SRAM. Put both on one shared wire and every load/store forces the
                  instruction fetcher to sit idle — doubling loop latency during worst-case bursts.
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                {VOCAB_ITEMS.map((item) => (
                  <div
                    key={item.term}
                    className="panel-box"
                    style={{ minWidth: 0, padding: '0.65rem 0.8rem' }}
                  >
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.77rem',
                        fontWeight: 700,
                        color: 'var(--accent)',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {item.term}
                    </div>
                    <div
                      style={{
                        fontSize: '0.79rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.45,
                      }}
                    >
                      {item.def}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Unlike a laptop CPU that boots Linux off gigabytes of DDR5 behind three levels of
                cache and an MMU, a microcontroller (MCU) runs directly from on-chip NOR Flash and
                tens or hundreds of kilobytes of SRAM. That simplicity is a superpower for
                determinism — if you can keep instructions, data, and DMA traffic from colliding on
                the same bus.
              </p>
              <p>
                Note the distinction between <strong>pure Harvard</strong> (two totally separate
                address spaces where pointer arithmetic cannot read code) and{' '}
                <strong>modified Harvard</strong> (what ARM Cortex-M uses): one unified 4 GB
                address space for C pointers, backed by separate physical buses (
                <code>ICode</code>, <code>DCode</code>, <code>System</code>) so the CPU still
                fetches and accesses data in parallel.
              </p>
            </>
          ),
        },
        {
          id: 'emb-1-1-1-bus-matrix-svg',
          title: 'Von Neumann Shared Bus vs. Cortex-M Harvard Bus Matrix',
          subtitle: 'How ICode, DCode, System, and DMA masters share slaves without global stalls',
          tag: 'Architecture',
          takeaway:
            'A crossbar bus matrix only stalls when two masters target the exact same slave in the exact same cycle.',
          visual: (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.9rem',
              }}
            >
              {/* Von Neumann SVG */}
              <div className="panel-box" style={{ minWidth: 0 }}>
                <h4 className="panel-box-title" style={{ textTransform: 'none' }}>
                  Von Neumann — Single Shared Bus
                </h4>
                <svg
                  viewBox="0 0 380 230"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  role="img"
                  aria-label="Von Neumann single shared bus diagram"
                >
                  <rect
                    x="110"
                    y="14"
                    width="160"
                    height="50"
                    rx="8"
                    fill="var(--accent-soft)"
                    stroke="var(--accent-border)"
                    strokeWidth="1.5"
                  />
                  <text x="190" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                    CPU Core
                  </text>
                  <text x="190" y="52" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                    Fetch + Load/Store
                  </text>

                  <line x1="190" y1="64" x2="190" y2="112" stroke="var(--danger)" strokeWidth="4" />
                  <rect
                    x="60"
                    y="102"
                    width="260"
                    height="24"
                    rx="5"
                    fill="var(--danger-soft)"
                    stroke="var(--danger-border)"
                  />
                  <text x="190" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
                    SINGLE SHARED BUS (Bottleneck!)
                  </text>

                  <line x1="78" y1="126" x2="78" y2="156" stroke="var(--border-strong)" strokeWidth="2" />
                  <line x1="190" y1="126" x2="190" y2="156" stroke="var(--border-strong)" strokeWidth="2" />
                  <line x1="302" y1="126" x2="302" y2="156" stroke="var(--border-strong)" strokeWidth="2" />

                  <rect x="20" y="156" width="116" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
                  <text x="78" y="179" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
                    Flash
                  </text>
                  <text x="78" y="195" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
                    Code + .rodata
                  </text>

                  <rect x="142" y="156" width="96" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="190" y="179" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
                    SRAM
                  </text>
                  <text x="190" y="195" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
                    Data + Stack
                  </text>

                  <rect x="248" y="156" width="112" height="52" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                  <text x="304" y="179" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
                    Peripherals
                  </text>
                  <text x="304" y="195" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
                    UART / SPI / ADC
                  </text>
                </svg>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                  CPU instruction fetch, SRAM read, and DMA transfer serialize strictly one after
                  another on the shared bus.
                </div>
              </div>

              {/* Cortex-M Modified Harvard Bus Matrix SVG */}
              <div className="panel-box" style={{ minWidth: 0 }}>
                <h4 className="panel-box-title" style={{ textTransform: 'none' }}>
                  Cortex-M3/M4/M33 — Harvard Bus Matrix
                </h4>
                <svg
                  viewBox="0 0 380 230"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  role="img"
                  aria-label="Cortex-M Harvard bus matrix diagram"
                >
                  <rect
                    x="18"
                    y="14"
                    width="244"
                    height="50"
                    rx="8"
                    fill="var(--accent-soft)"
                    stroke="var(--accent-border)"
                    strokeWidth="1.5"
                  />
                  <text x="140" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
                    Cortex-M Core
                  </text>
                  <text x="64" y="53" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
                    ICode
                  </text>
                  <text x="140" y="53" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
                    DCode
                  </text>
                  <text x="218" y="53" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
                    System
                  </text>

                  <rect
                    x="278"
                    y="14"
                    width="84"
                    height="50"
                    rx="8"
                    fill="var(--teal-soft)"
                    stroke="var(--teal-border)"
                    strokeWidth="1.5"
                  />
                  <text x="320" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
                    DMA
                  </text>
                  <text x="320" y="52" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
                    Master 4
                  </text>

                  <line x1="64" y1="64" x2="64" y2="98" stroke="var(--purple)" strokeWidth="2.5" />
                  <line x1="140" y1="64" x2="140" y2="98" stroke="var(--ok)" strokeWidth="2.5" />
                  <line x1="218" y1="64" x2="218" y2="98" stroke="var(--warn)" strokeWidth="2.5" />
                  <line x1="320" y1="64" x2="320" y2="98" stroke="var(--teal)" strokeWidth="2.5" />

                  <rect
                    x="18"
                    y="98"
                    width="344"
                    height="32"
                    rx="6"
                    fill="var(--bg-subtle)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.5"
                  />
                  <text x="190" y="118" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                    AHB-Lite Crossbar Bus Matrix (parallel paths!)
                  </text>

                  {/* Parallel vertical links */}
                  <line x1="64" y1="130" x2="64" y2="156" stroke="var(--purple)" strokeWidth="2.2" />
                  <line x1="140" y1="130" x2="140" y2="156" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="3 2" />
                  <line x1="218" y1="130" x2="218" y2="156" stroke="var(--ok)" strokeWidth="2.2" />
                  <line x1="320" y1="130" x2="320" y2="156" stroke="var(--warn)" strokeWidth="2.2" />

                  <rect x="18" y="156" width="136" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
                  <text x="86" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
                    Flash (0x0800...)
                  </text>
                  <text x="86" y="194" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                    ICode + DCode (.rodata)
                  </text>

                  <rect x="166" y="156" width="98" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="215" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
                    SRAM1 / 2
                  </text>
                  <text x="215" y="194" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                    System + DMA
                  </text>

                  <rect x="276" y="156" width="86" height="52" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                  <text x="319" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
                    APB/AHB
                  </text>
                  <text x="319" y="194" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                    Peripherals
                  </text>
                </svg>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                  CPU fetches code from Flash (ICode) <em>while</em> reading variables from SRAM
                  (System) <em>while</em> DMA writes ADC samples into SRAM2!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right on the Cortex-M core outputs:
              </p>
              <ul>
                <li>
                  <strong>ICode bus</strong> fetches instructions exclusively from the Code region (
                  <code>0x0000_0000 – 0x1FFF_FFFF</code>).
                </li>
                <li>
                  <strong>DCode bus</strong> fetches literal pools and <code>const</code> data from
                  the Code region (e.g., lookup tables in Flash). Notice DCode and ICode can collide
                  if a literal pool load hits Flash in the same cycle as an instruction fetch.
                </li>
                <li>
                  <strong>System bus</strong> accesses SRAM (<code>0x2000_0000+</code>),
                  peripherals (<code>0x4000_0000+</code>), and external RAM. It can even fetch
                  instructions from SRAM, though usually slower than ICode.
                </li>
              </ul>
              <p>
                <strong>Real chip trick:</strong> On STM32F4, splitting DMA ring buffers into{' '}
                <code>SRAM2</code> (or CCM/DTCM for the CPU stack) guarantees zero bus-matrix
                arbitration jitter between the CPU and high-speed SPI/ADC DMA streams.
              </p>
            </>
          ),
        },
        {
          id: 'emb-1-1-1-worked-loop',
          title: 'Worked Example: 4-Instruction Loop Cycle Count by Hand',
          subtitle: 'Exact cycle math comparing Von Neumann vs. Harvard with 0 and 2 wait-states',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Harvard hides data loads behind fetches at 0 WS, but uncached Flash wait-states punish every fetch line miss equally on the instruction path.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <h4 className="panel-box-title" style={{ textTransform: 'none' }}>
                  Tiny Loop (1 iteration = 4 instructions, 2 SRAM data accesses)
                </h4>
                <div
                  className="mono"
                  style={{
                    fontSize: '0.82rem',
                    lineHeight: 1.7,
                    background: 'var(--bg-code)',
                    padding: '0.6rem 0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div>1. LDR  r0, [r1], #4   <span style={{ color: 'var(--text-muted)' }}>// fetch instr + load word from SRAM</span></div>
                  <div>2. ADD  r2, r2, r0     <span style={{ color: 'var(--text-muted)' }}>// fetch instr + ALU</span></div>
                  <div>3. STR  r2, [r3], #4   <span style={{ color: 'var(--text-muted)' }}>// fetch instr + store word to SRAM</span></div>
                  <div>4. BNE  loop           <span style={{ color: 'var(--text-muted)' }}>// fetch instr + taken branch (refill)</span></div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      Case A: Von Neumann (0 WS)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row"><span>4 instr fetches</span><strong>4 cyc</strong></div>
                      <div className="kv-row"><span>LDR + STR serialize</span><strong>+2 cyc</strong></div>
                      <div className="kv-row"><span>Branch refill</span><strong>+1 cyc</strong></div>
                      <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.25rem', color: 'var(--danger)' }}>
                        <span>Total / iter</span><strong>7 cycles</strong>
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Case B: Harvard (0 WS SRAM/TCM)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row"><span>4 instr fetches (ICode)</span><strong>4 cyc</strong></div>
                      <div className="kv-row"><span>LDR + STR (System, parallel)</span><strong>+0 cyc</strong></div>
                      <div className="kv-row"><span>Branch refill (1 cyc)</span><strong>+1 cyc</strong></div>
                      <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.25rem', color: 'var(--ok)' }}>
                        <span>Total / iter</span><strong>5 cycles</strong>
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                      Case C: Harvard (Flash 2 WS, no cache)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row"><span>1× 16B line fetch (1+2 WS)</span><strong>3 cyc</strong></div>
                      <div className="kv-row"><span>Remaining 3 instr (buffered)</span><strong>3 cyc</strong></div>
                      <div className="kv-row"><span>Branch miss (1+2 WS refill)</span><strong>+3 cyc</strong></div>
                      <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.25rem', color: 'var(--warn)' }}>
                        <span>Total / iter</span><strong>9 cycles</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.84rem' }}>
                    <strong>Takeaway:</strong> Moving from Von Neumann (7 cyc) to Harvard (5 cyc)
                    saves <strong>28.6%</strong> by overlapping LDR/STR with fetches. Turning on a
                    2-wait-state Flash <em>without</em> prefetch/branch-cache jumps to{' '}
                    <strong>9 cycles (+80% slower!)</strong> — almost wiping out a clock-speed
                    upgrade. (Putting those 4 instructions in 0-WS ITCM restores 5 cycles.)
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the arithmetic separates two effects: <strong>structural
                hazards</strong> (fixed by Harvard buses) versus <strong>memory latency</strong>
                (wait-states on Flash fetches).
              </p>
              <p>
                In Case C, a single 128-bit (16-byte) Flash fetch line holds all four 32-bit
                instructions, so the body pays 2 wait-states once on line entry, then streams the
                other 3 instructions from the line buffer. Because <code>BNE</code> jumps backward
                and flushes the pipeline, the next iteration pays the 2 wait-state stall again —
                which is why Cortex-M vendors invented branch caches (ST ART Accelerator, NXP
                Flash prefetch) and TCMs.
              </p>
            </>
          ),
        },
        {
          id: 'emb-1-1-1-riscv-vs-cortexm',
          title: 'Architectural Contrast: ARM Cortex-M vs. RISC-V RV32IMAC',
          subtitle: 'Same embedded constraints, notably different memory maps, interrupts, and startup',
          tag: 'Comparison',
          takeaway:
            'Cortex-M standardizes memory maps, NVIC, and MSP vector boot across vendors; RISC-V gives vendors clean ISA freedom with PMP and software-managed trap stacks.',
          visual: (
            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>ARM Cortex-M4 / M33</th>
                    <th>RISC-V RV32IMAC (e.g., ESP32-C3, RP2350 Hazard3)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: 600 }}>4 GB Memory Map</td>
                    <td>Architecturally fixed (Code/SRAM/Periph/PPB)</td>
                    <td>Vendor-defined per SoC (e.g., Flash XIP 0x4200_0000 on ESP32-C3)</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 600 }}>Interrupt Controller</td>
                    <td>Built-in NVIC (tail-chaining, auto HW register stacking)</td>
                    <td>PLIC (external IRQs) + CLINT/CLIC (timer/SW); SW saves regs</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 600 }}>Boot Reset Behavior</td>
                    <td>HW reads MSP from [0] and Reset_Handler from [1]</td>
                    <td>CPU jumps directly to reset PC; <code>_start</code> loads <code>sp</code></td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 600 }}>Stack Pointers</td>
                    <td>Dual HW pointers: <code>MSP</code> &amp; <code>PSP</code> (+ <code>MSPLIM</code> on M33)</td>
                    <td>Single <code>sp</code> (<code>x2</code>); swaps via <code>mscratch</code> CSR on trap</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 600 }}>Memory Protection</td>
                    <td>MPU (PMSAv7 pow-of-2 on M4, PMSAv8 32 B on M33)</td>
                    <td>PMP (Physical Memory Protection) CSRs, NAPOT/TOR regions</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 600 }}>Compressed Code</td>
                    <td>Thumb-2 (mixed 16/32-bit, LSB=1 in PC targets)</td>
                    <td>RVC <code>C</code> extension (mixed 16/32-bit, 2-byte aligned PC)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                Dual-core chips like the Raspberry Pi <strong>RP2350</strong> literally ship both
                pairs side-by-side on the same die (Cortex-M33 and Hazard3 RV32IMAC), letting you
                select the ISA at boot. Knowing both mental models makes you dangerous across the
                entire MCU industry.
              </p>
              <p>
                The biggest practical surprise when porting startup code from Cortex-M to RISC-V:
                RISC-V does <em>not</em> load the stack pointer from a vector table in hardware, so
                your assembly <code>_start</code> must initialize <code>gp</code> (global pointer
                relaxation) and <code>sp</code> before calling any C function.
              </p>
            </>
          ),
        },
        {
          id: 'emb-1-1-1-check',
          title: 'Retrieval Check: Bus Matrix & Simultaneous Access',
          subtitle: 'Predict the stall behavior before revealing the answer',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A Cortex-M4 executes a tight loop from internal Flash (0x0800_1000) that sums integers stored in SRAM1 (0x2000_0400). At the exact same cycle, a DMA channel copies ADC samples into SRAM2 (0x2001_0000)."
              prompt="Which bus-matrix contention stalls the CPU loop in this cycle?"
              options={[
                {
                  id: 'a',
                  label: 'ICode and System collide on the same bus wire',
                  detail: 'Instruction fetches and SRAM reads share a single Von Neumann bus.',
                },
                {
                  id: 'b',
                  label: 'Zero bus-matrix stalls — all three hit different slaves',
                  detail: 'ICode -> Flash, System -> SRAM1, DMA -> SRAM2 run simultaneously.',
                },
                {
                  id: 'c',
                  label: 'DCode stalls DMA because both access SRAM',
                  detail: 'DCode routes to the SRAM address range on Cortex-M4.',
                },
                {
                  id: 'd',
                  label: 'DMA always holds higher priority and freezes Flash fetches',
                  detail: 'Active DMA blocks ICode across the entire crossbar.',
                },
              ]}
              correctId="b"
              explanation="Because the Cortex-M4 uses a modified Harvard crossbar bus matrix, ICode accesses Flash (0x0800_1000), the CPU System bus accesses SRAM1 (0x2000_0400), and DMA accesses SRAM2 (0x2001_0000). Three different masters hitting three different slaves complete in parallel with zero arbitration stall."
            />
          ),
          notes: (
            <p>
              If the DMA were writing to <code>SRAM1</code> in the same cycle as the CPU load/store,
              only then would the AHB bus-matrix arbiter serialize one master behind the other.
              (Flash ICode fetches would still proceed unaffected!)
            </p>
          ),
        },
      ],
    },

    /* =====================================================================
       SECTION 1.1.2 — The 4 GB Memory Map, Flash, SRAM, TCM & Peripherals
       ===================================================================== */
    {
      id: 'four-gb-memory-map',
      number: '1.1.2',
      title: 'The 4 GB Memory Map, Flash, SRAM, TCM & Peripherals',
      depth: 'mechanism',
      summary:
        'Fixed ARM Cortex-M address regions, why peripheral MMIO is Device/Strongly-Ordered memory, access-latency orders of magnitude, hex sizing math, and hardware address-region decoding.',
      terms: [
        '4 GB Memory Map',
        'MMIO',
        'PPB',
        'NVIC',
        'SCB',
        'ITCM',
        'DTCM',
        'QSPI XIP',
        'Strongly Ordered',
      ],
      slides: [
        {
          id: 'emb-1-1-2-map-svg',
          title: 'The Fixed ARM Cortex-M 4 GB Address Space',
          subtitle: 'Every pointer is a 32-bit address routed to a region with built-in caching & ordering rules',
          tag: 'Memory Map',
          takeaway:
            'Hardware infers bus routing, buffering, and speculative-read rules directly from the top bits of the 32-bit address.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <h4 className="panel-box-title" style={{ textTransform: 'none' }}>
                  Cortex-M 4 GB Fixed Map (32-bit)
                </h4>
                <svg
                  viewBox="0 0 380 286"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  role="img"
                  aria-label="Cortex-M 4 GB memory map"
                >
                  {[
                    {
                      y: 8,
                      h: 44,
                      range: '0xE000_0000 – 0xFFFF_FFFF',
                      name: 'Private Peripheral Bus (PPB · 512 MB)',
                      sub: 'NVIC, SCB, SysTick, MPU, ITM, DWT, SAU',
                      bg: 'var(--danger-soft)',
                      bd: 'var(--danger-border)',
                      fg: 'var(--danger)',
                    },
                    {
                      y: 58,
                      h: 36,
                      range: '0xA000_0000 – 0xDFFF_FFFF',
                      name: 'External Device (1 GB)',
                      sub: 'QSPI / OctoSPI XIP, NAND (Device, XN)',
                      bg: 'var(--bg-subtle)',
                      bd: 'var(--border-strong)',
                      fg: 'var(--text-secondary)',
                    },
                    {
                      y: 100,
                      h: 36,
                      range: '0x6000_0000 – 0x9FFF_FFFF',
                      name: 'External RAM (1 GB)',
                      sub: 'SDRAM / PSRAM / FMC (Write-back cacheable)',
                      bg: 'var(--teal-soft)',
                      bd: 'var(--teal-border)',
                      fg: 'var(--teal)',
                    },
                    {
                      y: 142,
                      h: 44,
                      range: '0x4000_0000 – 0x5FFF_FFFF',
                      name: 'Peripherals (512 MB · MMIO)',
                      sub: 'APB/AHB regs · Device, Never Speculative (XN)',
                      bg: 'var(--warn-soft)',
                      bd: 'var(--warn-border)',
                      fg: 'var(--warn)',
                    },
                    {
                      y: 192,
                      h: 44,
                      range: '0x2000_0000 – 0x3FFF_FFFF',
                      name: 'SRAM (512 MB)',
                      sub: 'Internal SRAM · DTCM @ 0x2000_0000 (M7)',
                      bg: 'var(--ok-soft)',
                      bd: 'var(--ok-border)',
                      fg: 'var(--ok)',
                    },
                    {
                      y: 242,
                      h: 40,
                      range: '0x0000_0000 – 0x1FFF_FFFF',
                      name: 'Code (512 MB)',
                      sub: 'Boot alias · Flash @ 0x0800_0000 · ITCM (M7)',
                      bg: 'var(--purple-soft)',
                      bd: 'var(--purple-border)',
                      fg: 'var(--purple)',
                    },
                  ].map((r) => (
                    <g key={r.range}>
                      <rect
                        x="6"
                        y={r.y}
                        width="368"
                        height={r.h}
                        rx="6"
                        fill={r.bg}
                        stroke={r.bd}
                        strokeWidth="1.2"
                      />
                      <text
                        x="18"
                        y={r.y + 16}
                        fontSize="10"
                        fontWeight="700"
                        fill={r.fg}
                      >
                        {r.name}
                      </text>
                      <text
                        x="362"
                        y={r.y + 16}
                        textAnchor="end"
                        fontSize="8.5"
                        fontFamily="var(--font-mono)"
                        fill="var(--text-muted)"
                      >
                        {r.range}
                      </text>
                      <text
                        x="18"
                        y={r.y + (r.h > 40 ? 32 : 29)}
                        fontSize="8.8"
                        fill="var(--text-secondary)"
                      >
                        {r.sub}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                <Callout kind="invariant" title="Key PPB Control Block Addresses">
                  <div className="kv-list mono" style={{ fontSize: '0.79rem' }}>
                    <div className="kv-row"><span>SysTick</span><strong>0xE000_E010</strong></div>
                    <div className="kv-row"><span>NVIC (ISER/ICER)</span><strong>0xE000_E100</strong></div>
                    <div className="kv-row"><span>SCB (VTOR/CFSR)</span><strong>0xE000_ED00</strong></div>
                    <div className="kv-row"><span>MPU (RBAR/RLAR)</span><strong>0xE000_ED90</strong></div>
                    <div className="kv-row"><span>SAU (TrustZone-M)</span><strong>0xE000_EDD0</strong></div>
                  </div>
                </Callout>

                <Callout kind="production" title="RISC-V Has No Fixed 4 GB Map">
                  <p style={{ fontSize: '0.82rem', margin: 0 }}>
                    On RISC-V MCUs, every vendor places Flash, SRAM, CLINT, PLIC, and UART
                    wherever its crossbar likes — e.g., <strong>ESP32-C3</strong> maps SRAM at{' '}
                    <code>0x3FC8_0000</code> and XIP Flash at <code>0x4200_0000</code>, while{' '}
                    <strong>GD32VF103</strong> mimics STM32 with Flash at <code>0x0800_0000</code>{' '}
                    and SRAM at <code>0x2000_0000</code>. Always check the SoC reference manual and
                    vendor <code>.ld</code> script.
                  </p>
                </Callout>

                <div className="panel-box" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Why Flash sits at 0x0800_0000 yet boots at 0x0000_0000:</strong> On
                  STM32, hardware pins (<code>BOOT0</code>) alias either user Flash (
                  <code>0x0800_0000</code>) or the factory ROM bootloader (
                  <code>0x1FFF_0000</code>) into address <code>0x0000_0000</code> at reset so the
                  Cortex-M core always fetches vectors from address 0.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Because peripheral MMIO registers have side effects (reading a UART RX data register
                pops a byte from the FIFO!), Cortex-M hard-wires <code>0x4000_0000+</code> as{' '}
                <strong>Device</strong> and <strong>Execute-Never (XN)</strong>. The CPU will
                never cache, reorder, or speculatively prefetch a peripheral address.
              </p>
              <p>
                Conversely, trying to jump to a buffer in the Peripheral or PPB region immediately
                raises a <code>MemManage</code> fault (or <code>HardFault</code>), stopping simple
                code-injection payloads cold.
              </p>
            </>
          ),
        },
        {
          id: 'emb-1-1-2-latency-chart',
          title: 'Memory Tier Latency: TCM vs. SRAM vs. Flash vs. QSPI XIP',
          subtitle: 'Access cycles on a modern 240–480 MHz MCU core (e.g., Cortex-M7)',
          tag: 'Latency',
          takeaway:
            'Every step away from the CPU pipeline costs an order of magnitude on a cache miss — QSPI XIP cold misses can exceed 100 CPU cycles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical Read Latency in CPU Cycles (400 MHz Cortex-M7 Reference)"
                defaultScale="log"
                items={[
                  {
                    label: 'ITCM / DTCM',
                    sublabel: '0 wait-state direct pipeline RAM',
                    value: 1,
                    displayValue: '1 cycle (0 WS)',
                    tone: 'ok',
                  },
                  {
                    label: 'Internal SRAM (AXI/AHB)',
                    sublabel: 'L1 hit or 0–1 WS bus fabric',
                    value: 2,
                    displayValue: '1–3 cycles',
                    tone: 'teal',
                  },
                  {
                    label: 'Internal Flash (ART / I-Cache hit)',
                    sublabel: 'Prefetch buffer or branch cache hit',
                    value: 1,
                    displayValue: '1 cycle (eff.)',
                    tone: 'accent',
                  },
                  {
                    label: 'Internal Flash (cold miss)',
                    sublabel: 'Random jump @ 400 MHz (4–6 WS)',
                    value: 6,
                    displayValue: '5–7 cycles',
                    tone: 'warn',
                  },
                  {
                    label: 'External SDRAM (FMC miss)',
                    sublabel: 'Row/CAS latency across bus bridge',
                    value: 28,
                    displayValue: '20–40 cycles',
                    tone: 'purple',
                  },
                  {
                    label: 'QSPI Flash XIP (cold miss)',
                    sublabel: 'Serial cmd + dummy + 32 B cache line',
                    value: 120,
                    displayValue: '80–160 cycles',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: Log₁₀ scale highlights the 100× spread between 0-WS TCM and cold QSPI XIP misses. Toggle Linear scale to see how dramatically QSPI dominates worst-case execution time (WCET)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                In soft UI code, an I-cache smooths over QSPI XIP nicely so average throughput feels
                fast. In <strong>hard real-time ISRs</strong> (motor FOC, digital power, audio DSP),
                you care about <strong>WCET (Worst-Case Execution Time)</strong>, not average speed.
              </p>
              <p>
                That is why Cortex-M7/M85 firmware places the interrupt vector table, critical ISR
                handlers, and real-time control state into ITCM/DTCM — eliminating cache-miss
                non-determinism completely.
              </p>
            </>
          ),
        },
        {
          id: 'emb-1-1-2-sizing-bitfield',
          title: 'Worked Hex Address Sizing & 32-Bit Region Decode',
          subtitle: 'Compute exact region sizes without off-by-one bugs and inspect top-bit routing',
          tag: 'Internals',
          takeaway:
            'Inclusive range size = (end − start) + 1. Cortex-M decodes major bus regions straight from bits [31:29].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <h4 className="panel-box-title" style={{ textTransform: 'none' }}>
                  Worked Hex Range Sizing Example
                </h4>
                <div className="lab-grid-3 mono" style={{ fontSize: '0.79rem' }}>
                  <div style={{ padding: '0.55rem', background: 'var(--purple-soft)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--purple-border)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--purple)' }}>512 KB Flash</div>
                    <div>Start: 0x0800_0000</div>
                    <div>Size:  512 × 1024 = 0x0008_0000</div>
                    <div>End:   <strong>0x0807_FFFF</strong></div>
                  </div>
                  <div style={{ padding: '0.55rem', background: 'var(--ok-soft)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--ok-border)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--ok)' }}>128 KB SRAM</div>
                    <div>Start: 0x2000_0000</div>
                    <div>Size:  128 × 1024 = 0x0002_0000</div>
                    <div>End:   <strong>0x2001_FFFF</strong></div>
                  </div>
                  <div style={{ padding: '0.55rem', background: 'var(--warn-soft)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--warn-border)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--warn)' }}>How Big Is 0x4002_0000–0x4002_03FF?</div>
                    <div>Diff:  0x3FF + 1 = 0x400</div>
                    <div>Bytes: 4 × 256 = <strong>1024 B (1 KB)</strong></div>
                    <div>Typical single GPIO port bank!</div>
                  </div>
                </div>
              </div>

              <BitField
                title="32-Bit Cortex-M Address Decode Example: 0x2000_1A4C (SRAM Word)"
                wordWidthLabel="32-bit physical address"
                defaultSelectedId="region"
                segments={[
                  {
                    id: 'region',
                    bits: '31:29',
                    name: 'Region',
                    value: '0b001',
                    widthWeight: 2,
                    tone: 'accent',
                    description:
                      'Top 3 bits divide the 4 GB space into eight 512 MB architectural regions. 0b000 = Code, 0b001 = SRAM, 0b010 = Peripheral, 0b011–0b100 = Ext RAM, 0b101–0b110 = Ext Device, 0b111 = PPB/System.',
                    hardwareEffect:
                      'Routes 0x2000_1A4C onto the System bus as Normal, Shareable, Non-XIP SRAM access.',
                  },
                  {
                    id: 'bank',
                    bits: '28:17',
                    name: 'Sub-region / Bank',
                    value: '0x000',
                    widthWeight: 3,
                    tone: 'purple',
                    description:
                      'Selects which on-chip SRAM bank, Flash block, or APB/AHB peripheral instance decodes this transaction (e.g., SRAM1 vs SRAM2 or bit-band alias window on M3/M4).',
                    hardwareEffect:
                      'Chip-select logic enables SRAM1 matrix port while leaving SRAM2 free for DMA.',
                  },
                  {
                    id: 'offset',
                    bits: '16:2',
                    name: 'Word Index',
                    value: '0x0693',
                    widthWeight: 3.5,
                    tone: 'ok',
                    description:
                      'Selects the 32-bit aligned word inside the 128 KB SRAM bank (0x1A4C >> 2 = 0x0693, word offset 1683).',
                    hardwareEffect:
                      'Drives the SRAM row/column decoders to fetch bytes 0x1A4C..0x1A4F together.',
                  },
                  {
                    id: 'byte',
                    bits: '1:0',
                    name: 'Byte Lane',
                    value: '0b00',
                    widthWeight: 1.5,
                    tone: 'warn',
                    description:
                      'Sub-word byte offset for LDRB/STRB/LDRH/STRH. 0b00 means 4-byte aligned (required for strict instructions like LDM/STM and exclusive LDREX/STREX).',
                    hardwareEffect:
                      'Controls byte-enable strobes HSIZE/BE[3:0] on the AHB-Lite bus.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Quick mental shortcut for interviews and linker scripts: <code>0x400</code> = 1 KB,{' '}
              <code>0x1000</code> = 4 KB, <code>0x1_0000</code> = 64 KB, <code>0x10_0000</code> = 1
              MB. Memorizing those four powers saves you from silly off-by-16× mistakes when sizing
              stack or Flash partitions at 2 AM.
            </p>
          ),
        },
        {
          id: 'emb-1-1-2-check',
          title: 'Retrieval Check: Region Sizing & Execution Safety',
          subtitle: 'Verify hex range arithmetic and Cortex-M architectural rules',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An MCU datasheet lists SRAM starting at 0x2000_0000 and ending at 0x2002_FFFF (inclusive). A firmware bug accidentally corrupts a function pointer to 0x4001_3801 and executes BLX r0."
              prompt="How large is SRAM, and what happens when the core jumps to 0x4001_3801?"
              options={[
                {
                  id: 'a',
                  label: '128 KB SRAM; executes USART1 register bytes as Thumb-2 code',
                  detail: 'Peripheral memory supports execute-in-place for boot ROMs.',
                },
                {
                  id: 'b',
                  label: '192 KB SRAM; triggers a silent NOP slide to 0x4001_4000',
                  detail: 'Device memory ignores instruction fetches and advances PC.',
                },
                {
                  id: 'c',
                  label: '256 KB SRAM; triggers BusFault on unaligned address',
                  detail: 'Odd PC values are illegal on Thumb-2 CPUs.',
                },
                {
                  id: 'd',
                  label: '192 KB SRAM; immediate MemManage/HardFault because 0x4000_0000+ is XN',
                  detail: '(0x2002_FFFF - 0x2000_0000 + 1) = 0x3_0000 = 192 KB; Peripheral region is Execute-Never.',
                },
              ]}
              correctId="d"
              explanation="First, SRAM size = 0x2002_FFFF - 0x2000_0000 + 1 = 0x3_0000 = 3 × 64 KB = 192 KB. Second, 0x4001_3801 sits in the Peripheral region (0x4000_0000–0x5FFF_FFFF), which is architecturally marked Execute-Never (XN). Note that LSB=1 is legal (it selects Thumb state); the fault is the XN violation."
            />
          ),
          notes: (
            <p>
              If <code>MemManage</code> is not enabled in <code>SCB-&gt;SHCSR</code>, Cortex-M
              escalates that XN violation directly to <code>HardFault</code> — setting{' '}
              <code>IACCVIOL</code> in <code>MMFSR</code>.
            </p>
          ),
        },
      ],
    },

    /* =====================================================================
       SECTION 1.1.3 — Flash Wait-States, ART/Prefetch & MSP vs. PSP / MSPLIM
       ===================================================================== */
    {
      id: 'wait-states-art-msp-psp',
      number: '1.1.3',
      title: 'Flash Wait-States, ART/Prefetch Accelerators & MSP vs. PSP / MSPLIM',
      depth: 'internals',
      summary:
        'Derive the exact CPI cost of Flash wait-states, learn how ST ART and prefetch buffers hide them, and master dual stack pointers plus ARMv8-M hardware stack-limit checking.',
      terms: [
        'Flash Wait-State',
        'ART Accelerator',
        'Prefetch Buffer',
        'Effective CPI',
        'MSP',
        'PSP',
        'CONTROL.SPSEL',
        'MSPLIM',
        'PSPLIM',
        'STKOF',
      ],
      slides: [
        {
          id: 'emb-1-1-3-cpi-derivation',
          title: 'Deriving Effective CPI from Flash Wait-States',
          subtitle: 'Every variable defined inline — step through to see why ART matters at 168 MHz',
          tag: 'Derivation',
          takeaway:
            'Wide Flash lines amortize sequential wait-states, so taken branches — not straight-line math — dominate Flash stall CPI.',
          visual: (
            <Derivation
              title="Effective CPI Penalty from Flash Wait-States"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Start from ideal 0-wait-state CPI',
                  tex: '\\text{CPI}_{\\text{eff}} = \\text{CPI}_{\\text{base}} + \\text{Stall}_{\\text{seq}} + \\text{Stall}_{\\text{branch}}',
                  note: 'Variables: CPI_base = baseline cycles/instruction at 0 WS (e.g., 1.15 on Cortex-M4); Stall_seq = sequential line-cross penalty; Stall_branch = taken-branch miss penalty.',
                },
                {
                  label: 'Amortize Flash width over sequential instructions',
                  tex: '\\text{Stall}_{\\text{seq}} = \\frac{W}{k} \\cdot (1 - h_{\\text{pf}})',
                  note: 'W = Flash wait-states per read (e.g., 5 WS on STM32F4 at 168 MHz); k = avg instructions per 128-bit (16 B) Flash line (~5.3 Thumb-2 instrs); h_pf = prefetch-buffer hit rate (0..1).',
                },
                {
                  label: 'Add unpredicted taken-branch line misses',
                  tex: '\\text{Stall}_{\\text{branch}} = f_{\\text{br}} \\cdot (1 - h_{\\text{bcache}}) \\cdot W',
                  note: 'f_br = fraction of instructions that are taken branches (e.g., 0.16); h_bcache = branch-cache hit rate (0 without ART, ~0.85–0.92 with 64-entry ART Accelerator).',
                },
                {
                  label: 'Plug in STM32F4 @ 168 MHz (W = 5 WS, k = 5, f_br = 0.16) — NO ART',
                  tex: '\\text{CPI}_{\\text{no ART}} = 1.15 + \\frac{5}{5}(1-0) + 0.16(1-0)(5) = 1.15 + 1.00 + 0.80 = 2.95',
                  note: 'With prefetch and branch cache OFF, throughput collapses to 168 / 2.95 ≈ 57 MIPS — slower than a 72 MHz chip!',
                },
                {
                  label: 'Plug in WITH ART Accelerator (h_pf = 0.90, h_bcache = 0.88)',
                  tex: '\\text{CPI}_{\\text{ART}} = 1.15 + \\frac{5}{5}(0.10) + 0.16(0.12)(5) = 1.15 + 0.10 + 0.096 \\approx 1.35',
                  note: 'Speedup = 2.95 / 1.35 ≈ 2.19× simply by setting FLASH_ACR bits PRFTEN | ICEN | DCEN in SystemInit()!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Forgetting to enable Flash prefetch / ART / I-cache before raising the PLL clock is
                one of the most common bring-up mistakes in embedded systems. Your chip runs at 168
                MHz on the oscilloscope, yet executes loops 2× slower than expected.
              </p>
              <p>
                Even worse: changing <code>FLASH_ACR.LATENCY</code> to too <em>few</em> wait-states
                for your voltage and clock frequency causes intermittent bit-flips during instruction
                fetch — random <code>HardFault</code> crashes that vanish when you cool the board
                with freeze spray!
              </p>
            </>
          ),
        },
        {
          id: 'emb-1-1-3-msp-psp',
          title: 'Dual Stack Pointers (MSP vs. PSP) & ARMv8-M MSPLIM/PSPLIM',
          subtitle: 'Separating interrupt stack from RTOS task stacks with zero-cost hardware bounds checking',
          tag: 'Internals',
          fragments: 2,
          takeaway:
            'MSP owns boot and every ISR; PSP isolates each RTOS task — and ARMv8-M MSPLIM/PSPLIM catch overflows on the very instruction that pushes past the limit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <h4 className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    MSP — Main Stack Pointer
                  </h4>
                  <ul style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                    <li>Always active at <strong>Reset</strong> (loaded from vector table word 0).</li>
                    <li>Always active in <strong>Handler Mode</strong> (all IRQs, SysTick, PendSV, HardFault).</li>
                    <li>Single shared interrupt stack — you size it once for worst-case ISR nesting, not inside every task!</li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <h4 className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                    PSP — Process Stack Pointer
                  </h4>
                  <ul style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                    <li>Used in <strong>Thread Mode</strong> when <code>CONTROL.SPSEL = 1</code>.</li>
                    <li>RTOS kernel (FreeRTOS/Zephyr) swaps <code>PSP</code> on every context switch in <code>PendSV</code>.</li>
                    <li>Keeps a misbehaving task from scribbling over interrupt return frames.</li>
                  </ul>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <h4 className="panel-box-title" style={{ textTransform: 'none' }}>
                    ARMv8-M Hardware Stack Limit Checking (MSPLIM / PSPLIM)
                  </h4>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 1fr)',
                      gap: '0.85rem',
                      alignItems: 'center',
                    }}
                  >
                    <svg
                      viewBox="0 0 380 120"
                      style={{ width: '100%', height: 'auto', display: 'block' }}
                      role="img"
                      aria-label="MSPLIM and PSPLIM hardware check diagram"
                    >
                      <rect x="14" y="18" width="110" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" />
                      <text x="69" y="45" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
                        FORBIDDEN
                      </text>
                      <text x="69" y="60" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
                        UsageFault (STKOF)
                      </text>

                      <line x1="124" y1="8" x2="124" y2="96" stroke="var(--warn)" strokeWidth="3" />
                      <text x="124" y="110" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
                        MSPLIM / PSPLIM
                      </text>

                      <rect x="126" y="18" width="238" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                      <text x="245" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
                        Valid Descending Stack Frames
                      </text>
                      <text x="245" y="59" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        PUSH checks: (new_SP &lt; LIMIT) → fault!
                      </text>
                      <line x1="340" y1="68" x2="155" y2="68" stroke="var(--purple)" strokeWidth="2" />
                      <polygon points="155,68 164,63 164,73" fill="var(--purple)" />
                      <text x="364" y="110" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                        Initial Top (SP)
                      </text>
                    </svg>

                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <p style={{ margin: '0 0 0.45rem' }}>
                        Every stack push, subtraction, or exception-entry auto-stacking compares{' '}
                        <MathFormula tex="\text{new\_SP} < \text{LIMIT}" /> in silicon —{' '}
                        <strong>zero MPU region consumed</strong> and zero software canary overhead!
                      </p>
                      <p style={{ margin: 0 }}>
                        On violation, the core raises <code>UsageFault</code> with{' '}
                        <code>UFSR.STKOF = 1</code> (bit 4) — or escalates to{' '}
                        <code>HardFault</code> if UsageFault is masked.
                      </p>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <Callout kind="production" title="Cortex-M7 I/D-TCM for Motor-Control ISRs">
                    <p style={{ fontSize: '0.8rem', margin: 0 }}>
                      Production FOC motor drives tag the 20 kHz ADC/PWM ISR with{' '}
                      <code>__attribute__((section(&quot;.itcm_text&quot;)))</code> and its PI/Clark/Park
                      state in <code>.dtcm_data</code>. Both execute in deterministic 0-WS cycles —
                      completely immune to background Ethernet/USB DMA or Flash erase stalls.
                    </p>
                  </Callout>
                  <Callout kind="pitfall" title="Fault Handler Paradox with MSPLIM">
                    <p style={{ fontSize: '0.8rem', margin: 0 }}>
                      If your <strong>interrupt</strong> stack (MSP) overflows, the CPU tries to
                      push an exception frame onto MSP to enter <code>UsageFault</code> — which
                      fails the limit check again! In ARMv8-M, it escalates to <code>HardFault</code>{' '}
                      with <code>HFSR.FORCED</code> and leaves a valid diagnostic clue only if you
                      check <code>MSP</code> in a bare-metal reset handler or backup register.
                    </p>
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note that <code>MSPLIM</code> and <code>PSPLIM</code> are banked across TrustZone-M
              Secure/Non-Secure worlds on Cortex-M33, and are <strong>8-byte aligned</strong>
              (bits <code>[2:0]</code> are reserved as zero).
            </p>
          ),
        },
        {
          id: 'emb-1-1-3-check',
          title: 'Retrieval Check: MSPLIM & Flash Wait-States',
          subtitle: 'Diagnose an ARMv8-M stack overflow fault before revealing the explanation',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="On a Cortex-M33 running FreeRTOS, each thread runs with CONTROL.SPSEL = 1 (using PSP) and the scheduler loads PSPLIM = task->stack_base before returning from PendSV. One task allocates a 2 KB local array on the stack and immediately faults."
              prompt="Which register & behavior accurately explains what hardware does?"
              options={[
                {
                  id: 'a',
                  label: 'UsageFault fires with UFSR.STKOF = 1 before the local array corrupts adjacent RAM',
                  detail: 'ARMv8-M checks stack updates against PSPLIM in hardware.',
                },
                {
                  id: 'b',
                  label: 'PendSV silently switches the task back to MSP to finish the function',
                  detail: 'Hardware automatically falls back to the Main Stack Pointer.',
                },
                {
                  id: 'c',
                  label: 'MSPLIM catches it because all Thread Mode code is bounded by MSPLIM',
                  detail: 'PSPLIM is ignored whenever an RTOS is active.',
                },
                {
                  id: 'd',
                  label: 'No fault occurs until the function returns and pops a corrupted LR',
                  detail: 'PSPLIM only checks BX LR return instructions.',
                },
              ]}
              correctId="a"
              explanation="When CONTROL.SPSEL = 1, the active stack pointer is PSP, so hardware compares every stack update against PSPLIM (not MSPLIM). Pushing past PSPLIM raises a synchronous UsageFault with UFSR.STKOF (bit 4) set — stopping corruption immediately, before any adjacent task stack or global variable is touched."
            />
          ),
          notes: (
            <p>
              Note that the compiler must adjust <code>SP</code> via a checked instruction (like{' '}
              <code>SUB sp, sp, #2048</code>) — if a task never writes to the frame it can still
              fault right on the <code>SUB</code>, unlike guard-page/MPU traps which only fault on an
              actual memory read/write!
            </p>
          ),
        },
      ],
    },
  ],
};
