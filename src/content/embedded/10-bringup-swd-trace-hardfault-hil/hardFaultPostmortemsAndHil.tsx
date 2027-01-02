import type { Topic } from '@/types/content';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
} from '@/primitives';
import { HardFaultCfsrHilLab } from './labs/HardFaultCfsrHilLab';

function CortexMExceptionFrameSvg() {
  return (
    <svg
      viewBox="0 0 820 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="ARM Cortex-M 8-word hardware-stacked exception frame pushed automatically on HardFault entry"
    >
      {[
        { off: '+0x1C', reg: 'xPSR', note: 'Flags + T-bit', color: 'var(--purple)' },
        { off: '+0x18', reg: 'PC', note: 'Faulting instr!', color: 'var(--danger)' },
        { off: '+0x14', reg: 'LR', note: 'Caller return', color: 'var(--accent)' },
        { off: '+0x10', reg: 'R12', note: 'Scratch', color: 'var(--text-muted)' },
        { off: '+0x0C', reg: 'R3', note: 'Arg 4', color: 'var(--text-muted)' },
        { off: '+0x08', reg: 'R2', note: 'Arg 3', color: 'var(--text-muted)' },
        { off: '+0x04', reg: 'R1', note: 'Arg 2', color: 'var(--text-muted)' },
        { off: '+0x00', reg: 'R0', note: 'SP -> Arg 1', color: 'var(--ok)' },
      ].map((slot, i) => {
        const x = 22 + i * 97;
        return (
          <g key={slot.reg}>
            <text x={x + 44} y="34" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              {slot.off}
            </text>
            <rect
              x={x}
              y="44"
              width="89"
              height="88"
              rx="7"
              fill={slot.reg === 'PC' ? 'var(--danger-soft)' : slot.reg === 'LR' ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={slot.color}
              strokeWidth={slot.reg === 'PC' || slot.reg === 'R0' ? 2 : 1.3}
            />
            <text x={x + 44} y="82" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill={slot.color}>
              {slot.reg}
            </text>
            <text x={x + 44} y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              {slot.note}
            </text>
          </g>
        );
      })}
      <text x="410" y="162" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        On HardFault entry, LR holds EXC_RETURN (bit 2 = 0 → frame is on MSP; bit 2 = 1 → frame is on PSP!)
      </text>
      <text x="410" y="182" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Low address (left, new SP) ← Hardware pushes downward from high address (right) in ~12 CPU cycles
      </text>
    </svg>
  );
}

export const hardFaultPostmortemsAndHilTopic: Topic = {
  id: 'hardfault-postmortems-and-hil',
  number: '10.2',
  title: 'HardFault Postmortems (CFSR/HFSR/MMFAR) & Renode/QEMU HIL CI',
  summary:
    'Decoding ARM Cortex-M crash registers into exact C/Rust source lines in seconds, inspecting the hardware-stacked frame, and preventing regressions forever with automated Renode/QEMU Hardware-in-the-Loop CI rigs.',
  status: 'ready',
  sections: [
    {
      id: 'emb-10-sec-02',
      number: '10.2.1',
      title: 'Decoding ARM Cortex-M HardFault Registers',
      depth: 'internals',
      summary:
        'A step-by-step playbook turning cryptic 32-bit hex registers into exact root causes and source lines.',
      terms: ['HardFault', 'HFSR', 'CFSR', 'MMFAR', 'BFAR', 'EXC_RETURN', 'addr2line', 'HIL', 'Renode'],
      slides: [
        {
          id: 'emb-10-s05',
          title: 'First 10 Seconds of a HardFault Postmortem',
          subtitle: 'The Cortex-M CPU automatically saves the exact crime-scene snapshot onto the stack',
          tag: 'Exception Frame',
          visual: <CortexMExceptionFrameSvg />,
          notes: (
            <div>
              <p>
                Every Cortex-M HardFault looks terrifying until you realize the silicon hands you a free core dump!
                Test bit 2 of <code>LR</code> (<code>tst lr, #4</code>): if 0, the crashed code used <code>MSP</code>
                (an ISR or bare-metal main); if 1, it used <code>PSP</code> (an RTOS task). Read offset{' '}
                <code>+0x18</code> from that stack pointer to get the exact faulting <code>PC</code>!
              </p>
            </div>
          ),
        },
        {
          id: 'emb-10-s06',
          title: 'Anatomy of CFSR (Configurable Fault Status Register, 0xE000ED28)',
          subtitle: 'Click any bitfield to see whether the crash was memory, bus, or illegal instruction',
          tag: 'Bitfield Explorer',
          visual: (
            <BitField
              title="ARM Cortex-M CFSR (32-bit Packed Fault Status Register)"
              wordWidthLabel="32-bit register @ 0xE000ED28"
              defaultSelectedId="bfsr"
              segments={[
                {
                  id: 'ufsr',
                  bits: '31:16',
                  name: 'UFSR (Usage)',
                  value: 'DIV0 / UNALIGN / UNDEF',
                  widthWeight: 4,
                  tone: 'purple',
                  description:
                    'UsageFault Status: bit 25 DIVBYZERO, bit 24 UNALIGNED, bit 19 NOCP (FPU disabled), bit 16 UNDEFINSTR.',
                  hardwareEffect: 'Escalates to HardFault (HFSR.FORCED=1) if UsageFault handler not enabled.',
                },
                {
                  id: 'bfsr',
                  bits: '15:8',
                  name: 'BFSR (Bus)',
                  value: 'BFARVALID / PRECISERR',
                  widthWeight: 3,
                  tone: 'danger',
                  description:
                    'BusFault Status: bit 15 BFARVALID (check 0xE000ED38!), bit 9 PRECISERR (PC is exact), bit 10 IMPRECISERR (buffered write — check nearby code).',
                  hardwareEffect: 'Commonly triggered by NULL deref, bad peripheral clock gate, or invalid DMA address.',
                },
                {
                  id: 'mmfsr',
                  bits: '7:0',
                  name: 'MMFSR (MPU)',
                  value: 'MMARVALID / DACCVIOL',
                  widthWeight: 3,
                  tone: 'warn',
                  description:
                    'MemManage Status: bit 7 MMARVALID (check 0xE000ED34!), bit 1 DACCVIOL (data violation), bit 0 IACCVIOL (exec violation / XN page).',
                  hardwareEffect: 'Fires instantaneously when a stack hits the 32-byte MPU NO-ACCESS guard region!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                <strong>Golden Rule:</strong> Always check the <code>*VALID</code> bits first (<code>MMARVALID</code>{' '}
                bit 7 or <code>BFARVALID</code> bit 15) before trusting the address inside <code>MMFAR</code> or{' '}
                <code>BFAR</code> — if the valid bit is 0, that register holds stale garbage from an earlier fault!
              </p>
            </div>
          ),
        },
        {
          id: 'emb-10-s07',
          title: 'Minimal HardFault Trampoline & Persistent Crash Dump',
          subtitle: 'Saving registers to a no-init SRAM section so field devices upload crash reports after reboot',
          tag: 'Production Pattern',
          visual: (
            <CodeWalkthrough
              title="Cortex-M HardFault Handler Trampoline (C + Inline ASM)"
              filename="hardfault.c"
              language="c"
              code={`__attribute__((naked)) void HardFault_Handler(void) {
    __asm volatile(
        "tst lr, #4       \\n" // bit 2 of EXC_RETURN: 0=MSP, 1=PSP
        "ite eq           \\n"
        "mrseq r0, msp    \\n"
        "mrsne r0, psp    \\n"
        "b hardfault_dump \\n" // tail-call C handler with frame in r0
    );
}

void hardfault_dump(uint32_t *frame) {
    crash_log.pc    = frame[6]; // +0x18 stacked PC
    crash_log.lr    = frame[5]; // +0x14 stacked LR
    crash_log.cfsr  = SCB->CFSR;
    crash_log.hfsr  = SCB->HFSR;
    crash_log.mmfar = SCB->MMFAR;
    crash_log.bfar  = SCB->BFAR;
    crash_log.magic = 0xDEADC0DE; // persists in .noinit SRAM across reset
    NVIC_SystemReset();
}`}
              steps={[
                {
                  title: 'Determine MSP vs. PSP without touching stack',
                  lines: [1, 2, 3, 4, 5, 6, 7, 8],
                  explanation:
                    'Using __attribute__((naked)) avoids allocating a local prologue that would corrupt the faulting stack pointer if the stack just overflowed!',
                  tag: 'ASM',
                },
                {
                  title: 'Capture crime-scene registers into .noinit SRAM',
                  lines: [11, 12, 13, 14, 15, 16, 17, 18],
                  explanation:
                    'Stashing frame[6] (PC), CFSR, HFSR, MMFAR, and BFAR into a linker .noinit section preserves the crash report across NVIC_SystemReset() — just like Memfault in production fleets!',
                  tag: 'CRASH DUMP',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                <strong>2024–2026 Fleet Observability SOTA:</strong> Teams integrate tools like <strong>Memfault</strong>{' '}
                or custom compact coredumps to capture these exact registers from thousands of field units, automatically
                symbolicating <code>frame[6]</code> against archived ELF files in the cloud.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-10-s08',
          title: 'Interactive Lab: Triage Real HardFaults & Run HIL CI',
          subtitle: 'Inspect HFSR/CFSR/MMFAR/BFAR dumps across 4 real bugs and step through a Renode CI pipeline',
          tag: 'Interactive Lab',
          visual: <HardFaultCfsrHilLab />,
          notes: (
            <div>
              <p>
                Click through all four presets — pay close attention to which faults set <code>BFARVALID</code> vs.{' '}
                <code>MMARVALID</code> vs. <code>UFSR</code>! Then advance the <strong>Renode / QEMU HIL</strong>{' '}
                runner to see how automated regression tests execute real unmodified ARM ELF binaries on every pull
                request without physical hardware queues.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-10-s09',
          title: 'Renode/QEMU HIL CI Rigs & Final Retrieval Check',
          subtitle: 'Running full multi-node firmware regression suites in GitHub Actions on every PR',
          tag: 'HIL & Check',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Virtual HIL: Renode &amp; QEMU</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                    <strong>Renode</strong> emulates full microcontroller SoCs (STM32, nRF52, RISC-V), virtual I2C/SPI
                    sensors, and multi-node BLE/802.15.4 wireless meshes deterministically inside Docker CI.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Physical HIL Rig (Last Mile)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                    For analog timing, RF sensitivity, and real power rails, nightly CI flashes physical boards via
                    USB-controlled power switches, SWD probes, and current meters (pytest + Saleae/PPK2).
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A Cortex-M4 HardFault dump reports HFSR=0x40000000, CFSR=0x00008200, and BFAR=0x00000018. What is the single most accurate diagnosis?"
                  options={[
                    { id: 'a', label: 'A MemManage MPU stack overflow at address 0x00000018' },
                    { id: 'b', label: 'A divide-by-zero UsageFault inside the UART driver' },
                    { id: 'c', label: 'An imprecise buffered write where BFAR is invalid' },
                    { id: 'd', label: 'A precise BusFault (BFARVALID=1, PRECISERR=1) escalated to HardFault — classic NULL pointer struct dereference at offset +0x18' },
                  ]}
                  correctId="d"
                  explanation="0x00008200 has bit 15 (BFARVALID) and bit 9 (PRECISERR) set. Combined with HFSR.FORCED (bit 30), the stacked PC points directly at the instruction accessing NULL+0x18."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Combining <strong>virtual HIL</strong> (Renode/QEMU on every PR for fast logic/protocol/crash checks)
                with a small <strong>physical HIL bench</strong> (nightly power, RF, and peripheral timing checks) gives
                embedded teams the same CI confidence web engineers take for granted.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
