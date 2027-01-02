import type { Topic } from '@/types/content';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { LinkerVmaLmaBootLab } from './labs/LinkerVmaLmaBootLab';

const ELF_VOCAB: { term: string; def: string }[] = [
  {
    term: 'ELF',
    def: 'Executable and Linkable Format — the output file produced by arm-none-eabi-gcc holding code, data sections, symbols, and debug info.',
  },
  {
    term: '.isr_vector',
    def: 'Mandatory table at the start of Flash: word 0 = initial MSP, word 1 = Reset_Handler, followed by fault and IRQ handler pointers.',
  },
  {
    term: '.text',
    def: 'Compiled machine instructions (execute-only or read+execute). Lives in Flash and runs in place (XIP) with zero copy cost.',
  },
  {
    term: '.rodata',
    def: 'Read-only constants (string literals, const lookup tables). Stays in Flash to conserve precious SRAM.',
  },
  {
    term: '.data',
    def: 'Initialized writable globals (e.g., int baud = 115200;). Stored in Flash at boot (LMA) and copied to SRAM (VMA) before main().',
  },
  {
    term: '.bss',
    def: 'Zero-initialized globals/statics (e.g., uint8_t buf[1024];). Occupies 0 bytes in Flash — crt0 simply writes zeros in SRAM.',
  },
  {
    term: '.noinit',
    def: 'SRAM section deliberately skipped by crt0 zeroing so crash breadcrumbs and watchdog counters survive a warm software reset.',
  },
  {
    term: 'LMA (Load Memory Address)',
    def: 'Where a section sits physically inside the Flash image programmed by the debugger (e.g., _sidata = 0x0800_2400).',
  },
  {
    term: 'VMA (Virtual/Runtime Address)',
    def: 'Where C pointers expect to read/write the section while executing (e.g., _sdata = 0x2000_0000 in SRAM).',
  },
  {
    term: 'crt0',
    def: 'C Runtime Zero — the tiny startup code (Reset_Handler) that copies .data, zeroes .bss, configures clocks/FPU, and calls main().',
  },
];

const LINKER_AND_CRT0_CODE = `/* link.ld — minimal Cortex-M4 memory & section layout */
ENTRY(Reset_Handler)

MEMORY {
  FLASH (rx)  : ORIGIN = 0x08000000, LENGTH = 256K
  RAM   (rwx) : ORIGIN = 0x20000000, LENGTH = 64K
}

_estack = ORIGIN(RAM) + LENGTH(RAM);  /* 0x20010000 (stack grows down) */

SECTIONS {
  .isr_vector : {
    . = ALIGN(4);
    KEEP(*(.isr_vector))   /* NEVER let --gc-sections discard this! */
    . = ALIGN(4);
  } > FLASH

  .text : {
    *(.text*)
    *(.rodata*)
    . = ALIGN(4);
  } > FLASH

  _sidata = LOADADDR(.data);          /* LMA inside Flash */
  .data : {
    _sdata = .;                       /* VMA start in SRAM */
    *(.data*)
    . = ALIGN(4);
    _edata = .;                       /* VMA end in SRAM */
  } > RAM AT > FLASH                  /* AT > FLASH separates VMA & LMA */

  .bss (NOLOAD) : {
    _sbss = .;
    *(.bss*)
    *(COMMON)
    . = ALIGN(4);
    _ebss = .;
  } > RAM
}`;

const RESET_HANDLER_AND_VECTORS_CODE = `/* startup.c — Cortex-M vector table, weak aliases & Reset_Handler */
extern uint32_t _estack, _sidata, _sdata, _edata, _sbss, _ebss;
extern void SystemInit(void);
extern int main(void);
void Reset_Handler(void);

void Default_Handler(void) { while (1) { /* trap unexpected IRQ */ } }
void NMI_Handler(void)       __attribute__((weak, alias("Default_Handler")));
void HardFault_Handler(void) __attribute__((weak, alias("Default_Handler")));
void SysTick_Handler(void)   __attribute__((weak, alias("Default_Handler")));

__attribute__((section(".isr_vector"), used))
const uint32_t vector_table[] = {
  (uint32_t)&_estack,            /* [0] Initial Main Stack Pointer */
  (uint32_t)&Reset_Handler,      /* [1] Entry PC (Thumb bit = 1) */
  (uint32_t)&NMI_Handler,        /* [2] NMI */
  (uint32_t)&HardFault_Handler,  /* [3] HardFault */
  0, 0, 0, 0, 0, 0, 0,           /* [4..10] Mem/Bus/Usage/Reserved */
  0, 0, 0, 0,
  (uint32_t)&SysTick_Handler,    /* [15] SysTick timer IRQ */
};

void Reset_Handler(void) {
  uint32_t *src = &_sidata;      /* Flash LMA */
  uint32_t *dst = &_sdata;       /* SRAM VMA */
  while (dst < &_edata) {
    *dst++ = *src++;             /* 1. Copy .data (LMA -> VMA) */
  }
  for (uint32_t *p = &_sbss; p < &_ebss; p++) {
    *p = 0U;                     /* 2. Zero-fill .bss */
  }
  SystemInit();                  /* 3. Flash WS, ART/PLL, FPU, VTOR */
  main();                        /* 4. Enter application */
  while (1) { }                  /* 5. Never return off the edge! */
}`;

export const elfSectionsLinkerScriptsAndCrt0Topic: Topic = {
  id: 'elf-sections-linker-scripts-crt0',
  number: '1.2',
  title: 'ELF Sections, Linker Scripts & crt0 Startup',
  summary:
    'Why initialized globals require both an LMA in Flash and a VMA in SRAM, GNU ld linker scripts, Reset_Handler and vector tables, an interactive VMA/LMA boot simulator, MPU guards vs. flip-link, CHERIoT, and staff boot-triage checklists.',
  status: 'ready',
  sections: [
    /* =====================================================================
       SECTION 1.2.1 — ELF Sections, VMA vs. LMA & Cold-Boot Reality
       ===================================================================== */
    {
      id: 'elf-sections-vma-lma',
      number: '1.2.1',
      title: 'ELF Sections, VMA vs. LMA & Cold-Boot Reality',
      depth: 'concept',
      summary:
        'Solving the cold-boot paradox for mutable initialized globals, plain-English ELF section roles, Flash-to-SRAM relocation geometry, and hand-computed linker layout math.',
      terms: [
        'ELF',
        '.isr_vector',
        '.text',
        '.rodata',
        '.data',
        '.bss',
        '.noinit',
        'VMA',
        'LMA',
        'crt0',
      ],
      slides: [
        {
          id: 'emb-1-2-1-problem-vocab',
          title: 'The Cold-Boot Paradox: Writable Globals Must Start at 42',
          subtitle: 'Why firmware needs both Flash storage (LMA) and SRAM runtime addresses (VMA)',
          tag: 'Concept',
          takeaway:
            'Every mutable initialized global has two homes: its permanent initial value in Flash (LMA) and its live writable slot in SRAM (VMA).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner lab-banner--warn">
                <div style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
                  <strong>The paradox:</strong> Suppose your C file declares{' '}
                  <code className="mono">int g_threshold = 42;</code>. You unplug power, then plug
                  it back in. <strong>SRAM wakes up full of random garbage</strong>, so{' '}
                  <code>42</code> cannot only live in SRAM. Yet <code>main()</code> expects to{' '}
                  <em>modify</em> <code>g_threshold = 99;</code> — so it cannot live in read-only
                  Flash either! The linker solves this with two addresses for <code>.data</code>:
                  one in Flash (<strong>LMA</strong>) and one in SRAM (<strong>VMA</strong>).
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.55rem',
                }}
              >
                {ELF_VOCAB.map((item) => (
                  <div
                    key={item.term}
                    className="panel-box"
                    style={{
                      minWidth: 0,
                      padding: '0.55rem 0.75rem',
                      display: 'flex',
                      gap: '0.55rem',
                      alignItems: 'baseline',
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: 'var(--accent)',
                        flexShrink: 0,
                        minWidth: '108px',
                      }}
                    >
                      {item.term}
                    </span>
                    <span style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      {item.def}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ),
          notes: (
            <p>
              Desktop OS loaders (<code>execve</code>) do this work for you when launching a Linux
              process — mapping ELF segments from disk into virtual RAM and zero-filling anonymous
              pages for <code>.bss</code>. On a bare-metal MCU, <strong>there is no OS</strong>. The
              first ~20 instructions of your own <code>Reset_Handler</code> play the role of the
              entire ELF loader!
            </p>
          ),
        },
        {
          id: 'emb-1-2-1-relocation-svg',
          title: 'Flash-to-SRAM Boot Relocation Diagram',
          subtitle: 'What stays in Flash forever, what gets copied once, and what takes 0 Flash bytes',
          tag: 'Mechanism',
          takeaway:
            'Only .data is duplicated across Flash (LMA) and SRAM (VMA). .bss exists exclusively in SRAM and consumes zero bytes of your firmware image.',
          visual: (
            <div className="panel-box">
              <svg
                viewBox="0 0 760 270"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Flash LMA to SRAM VMA boot relocation diagram"
              >
                <defs>
                  <marker id="arrowAccent" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="var(--accent)" />
                  </marker>
                  <marker id="arrowOk" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="var(--ok)" />
                  </marker>
                </defs>

                {/* FLASH column */}
                <text x="150" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">
                  FLASH (Non-Volatile · 0x0800_0000)
                </text>
                <rect x="24" y="34" width="252" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
                <text x="40" y="54" fontSize="11" fontWeight="700" fill="var(--purple)">.isr_vector</text>
                <text x="260" y="54" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">[0] MSP, [1] Reset</text>
                <text x="40" y="69" fontSize="9" fill="var(--text-secondary)">Runs/read in place — HW fetches at reset</text>

                <rect x="24" y="84" width="252" height="60" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
                <text x="40" y="106" fontSize="11" fontWeight="700" fill="var(--text)">.text + .rodata</text>
                <text x="260" y="106" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">RX / R only</text>
                <text x="40" y="124" fontSize="9" fill="var(--text-secondary)">Code &amp; const tables stay in Flash (XIP)</text>
                <text x="40" y="137" fontSize="8.8" fill="var(--text-muted)">Never copied to SRAM (saves scarce RAM)</text>

                <rect x="24" y="150" width="252" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                <text x="40" y="172" fontSize="11" fontWeight="700" fill="var(--accent)">.data initial image (LMA)</text>
                <text x="260" y="172" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">_sidata</text>
                <text x="40" y="190" fontSize="9" fill="var(--text-secondary)">Stores 42, 115200, &quot;ok&quot; across power loss</text>

                <rect x="24" y="208" width="252" height="44" rx="6" fill="var(--bg-code)" stroke="var(--border)" strokeDasharray="5 4" />
                <text x="150" y="234" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
                  Free Flash (0xFF) · .bss = 0 bytes
                </text>

                {/* Center relocation arrows */}
                <path
                  d="M276,176 C360,176 368,62 478,62"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  markerEnd="url(#arrowAccent)"
                />
                <rect x="312" y="96" width="136" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
                <text x="380" y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
                  crt0 memcpy loop
                </text>
                <text x="380" y="125" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  _sidata → _sdata.._edata
                </text>

                <path
                  d="M350,152 L478,128"
                  fill="none"
                  stroke="var(--ok)"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  markerEnd="url(#arrowOk)"
                />
                <rect x="312" y="150" width="136" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                <text x="380" y="165" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
                  crt0 memset(0)
                </text>
                <text x="380" y="178" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  0 → _sbss.._ebss
                </text>

                {/* SRAM column */}
                <text x="608" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
                  SRAM (Volatile · 0x2000_0000)
                </text>
                <rect x="482" y="34" width="254" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                <text x="498" y="55" fontSize="11" fontWeight="700" fill="var(--accent)">.data runtime (VMA)</text>
                <text x="720" y="55" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">_sdata.._edata</text>
                <text x="498" y="73" fontSize="9" fill="var(--text-secondary)">Now writable! C pointers point here</text>

                <rect x="482" y="94" width="254" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
                <text x="498" y="115" fontSize="11" fontWeight="700" fill="var(--ok)">.bss (zero-filled)</text>
                <text x="720" y="115" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">_sbss.._ebss</text>
                <text x="498" y="133" fontSize="9" fill="var(--text-secondary)">Uninitialized buffers/flags start at 0</text>

                <rect x="482" y="154" width="254" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeDasharray="4 3" />
                <text x="498" y="178" fontSize="10" fontWeight="700" fill="var(--warn)">.noinit (optional)</text>
                <text x="720" y="178" textAnchor="end" fontSize="8.8" fill="var(--text-muted)">Untouched by crt0</text>

                <rect x="482" y="200" width="254" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
                <text x="498" y="222" fontSize="11" fontWeight="700" fill="var(--purple)">Heap ↑  ···  ← Stack ↓</text>
                <text x="720" y="222" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">_estack</text>
                <text x="498" y="239" fontSize="9" fill="var(--text-secondary)">Stack grows downward from top of SRAM</text>
              </svg>
            </div>
          ),
          notes: (
            <p>
              Think of <code>objcopy -O binary firmware.elf firmware.bin</code>: the raw binary
              contains <code>.isr_vector</code>, <code>.text</code>, <code>.rodata</code>, and the{' '}
              <code>.data</code> LMA image packed back-to-back. It contains <strong>zero</strong>{' '}
              bytes for <code>.bss</code> or the stack. You can verify this immediately in any
              project with <code>arm-none-eabi-size firmware.elf</code>: Flash size ={' '}
              <code>text + data</code>, SRAM size = <code>data + bss</code>!
            </p>
          ),
        },
        {
          id: 'emb-1-2-1-worked-map',
          title: 'Worked Example: Hand-Computing a Firmware Memory Map',
          subtitle: 'Given exact section sizes, derive Flash end, LMA/VMA, .bss bounds, and stack headroom',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'arm-none-eabi-size rule of thumb: Flash = text + data, SRAM static = data + bss, Stack headroom = RAM_LEN − (data + bss + heap).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <h4 className="panel-box-title" style={{ textTransform: 'none' }}>
                  Given: 64 KB Flash (0x0800_0000), 16 KB SRAM (0x2000_0000), No Heap
                </h4>
                <div className="kv-list mono" style={{ fontSize: '0.81rem' }}>
                  <div className="kv-row"><span>.isr_vector</span><strong>0x0000_0100 (256 B)</strong></div>
                  <div className="kv-row"><span>.text + .rodata</span><strong>0x0000_2F00 (12,032 B)</strong></div>
                  <div className="kv-row"><span>.data (initialized globals)</span><strong>0x0000_0400 (1,024 B = 1 KB)</strong></div>
                  <div className="kv-row"><span>.bss (ring buffers, state)</span><strong>0x0000_1800 (6,144 B = 6 KB)</strong></div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2 mono" style={{ fontSize: '0.79rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      Flash Placement (LMA)
                    </div>
                    <div className="kv-list">
                      <div className="kv-row"><span>.isr_vector</span><span>0x0800_0000 .. 0x0800_00FF</span></div>
                      <div className="kv-row"><span>.text/.rodata</span><span>0x0800_0100 .. 0x0800_2FFF</span></div>
                      <div className="kv-row"><span>.data LMA (_sidata)</span><strong>0x0800_3000 .. 0x0800_33FF</strong></div>
                      <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.25rem', color: 'var(--purple)' }}>
                        <span>Total Flash used</span><strong>0x3400 = 13 KB / 64 KB</strong>
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      SRAM Placement (VMA)
                    </div>
                    <div className="kv-list">
                      <div className="kv-row"><span>.data VMA (_sdata.._edata)</span><strong>0x2000_0000 .. 0x2000_03FF</strong></div>
                      <div className="kv-row"><span>.bss (_sbss.._ebss)</span><strong>0x2000_0400 .. 0x2000_1BFF</strong></div>
                      <div className="kv-row"><span>_estack (top of 16 KB)</span><span>0x2000_4000</span></div>
                      <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.25rem', color: 'var(--ok)' }}>
                        <span>Stack headroom</span><strong>0x2400 = 9 KB free</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <div style={{ fontSize: '0.83rem' }}>
                    <strong>Sanity check:</strong> Notice Flash stops at <code>0x0800_3400</code>{' '}
                    (13 KB) — <code>.bss</code> added <strong>0 bytes</strong> to Flash! Meanwhile
                    SRAM static usage is 1 KB + 6 KB = 7 KB, leaving exactly{' '}
                    <code>0x4000 − 0x1C00 = 0x2400</code> = <strong>9 KB</strong> for the stack.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Real-world bonus catch: if you accidentally forget <code>const</code> on a 10 KB sine
              lookup table (<code>float sin_lut[2560] = {'{...}'};</code>), it lands in{' '}
              <code>.data</code> instead of <code>.rodata</code> — paying <strong>10 KB in Flash
              AND 10 KB in SRAM</strong>, immediately starving the stack!
            </p>
          ),
        },
        {
          id: 'emb-1-2-1-check',
          title: 'Retrieval Check: Flash vs. SRAM Footprint',
          subtitle: 'Spot how changing one keyword shifts both Flash and SRAM usage',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A firmware engineer adds two globals to a Cortex-M4 project: static uint8_t frame_buf[8192]; and static const uint8_t font[4096] = {1, 2, ...};."
              prompt="How much does each array add to the programmed Flash binary (.bin) and to runtime SRAM?"
              options={[
                {
                  id: 'a',
                  label: 'Flash +12 KB, SRAM +12 KB',
                  detail: 'Both arrays are copied from Flash into SRAM at boot.',
                },
                {
                  id: 'b',
                  label: 'Flash +8 KB, SRAM +4 KB',
                  detail: 'Uninitialized buffers must be padded with zeros inside Flash.',
                },
                {
                  id: 'c',
                  label: 'Flash +4 KB, SRAM +8 KB',
                  detail: 'font goes to .rodata (Flash only); frame_buf goes to .bss (SRAM only, 0 B Flash).',
                },
                {
                  id: 'd',
                  label: 'Flash +0 KB, SRAM +12 KB',
                  detail: 'Static variables never reside in Flash memory.',
                },
              ]}
              correctId="c"
              explanation="frame_buf is uninitialized static storage, so it lands in .bss: 0 bytes in Flash, 8 KB in SRAM (zeroed by crt0). font is const with an initializer, so it lands in .rodata: 4 KB in Flash (read in place via DCode), 0 bytes in SRAM. Total delta: Flash +4 KB, SRAM +8 KB."
            />
          ),
          notes: (
            <p>
              If <code>const</code> were accidentally omitted from <code>font</code>, it would move
              into <code>.data</code> — costing <strong>Flash +4 KB AND SRAM +4 KB</strong> (total
              SRAM +12 KB).
            </p>
          ),
        },
      ],
    },

    /* =====================================================================
       SECTION 1.2.2 — GNU Linker Scripts (ld) & crt0 Startup (Reset_Handler)
       ===================================================================== */
    {
      id: 'linker-scripts-and-crt0',
      number: '1.2.2',
      title: 'GNU Linker Scripts (ld) & crt0 Startup (Reset_Handler)',
      depth: 'mechanism',
      summary:
        'Line-by-line walkthrough of GNU ld MEMORY/SECTIONS and AT > FLASH, a minimal Cortex-M vector table with weak IRQ aliases and Reset_Handler, and a full SRAM state trace from POR to main().',
      terms: [
        'GNU ld',
        'MEMORY',
        'SECTIONS',
        'KEEP()',
        'LOADADDR',
        'AT > FLASH',
        'Reset_Handler',
        'Weak Alias',
      ],
      slides: [
        {
          id: 'emb-1-2-2-ld-walkthrough',
          title: 'Anatomy of a Minimal GNU Linker Script (link.ld)',
          subtitle: 'Exporting _sidata, _sdata, _edata, _sbss, _ebss, and _estack for crt0',
          tag: 'Code',
          takeaway:
            'A linker script does not allocate values at runtime — it computes symbol addresses (symbol = .) that Reset_Handler treats as pointers.',
          visual: (
            <CodeWalkthrough
              title="GNU Linker Script — Separating Flash LMA from SRAM VMA"
              filename="link.ld"
              language="bash"
              code={LINKER_AND_CRT0_CODE}
              steps={[
                {
                  title: 'Declare entry point & physical memory banks',
                  lines: [2, 4, 5, 6, 7],
                  tag: 'MEMORY',
                  explanation:
                    'MEMORY defines the valid physical address bounds and permissions (rwx) for Flash and SRAM. If your code or RAM overflows LENGTH, ld fails immediately at link time instead of silently writing past silicon.',
                },
                {
                  title: 'Compute initial top-of-stack symbol _estack',
                  lines: [9],
                  tag: 'STACK',
                  explanation:
                    'On Cortex-M, the stack is full-descending, so initial MSP starts one word past the last byte of SRAM (0x2001_0000). The first PUSH decrements SP to 0x2000_FFFC before writing.',
                },
                {
                  title: 'Pin .isr_vector at 0x0800_0000 with KEEP()',
                  lines: [12, 13, 14, 15, 16],
                  tag: 'CRITICAL',
                  explanation:
                    'Nothing in C ever directly calls vector_table[]. When compiling with --gc-sections, omitting KEEP(*(.isr_vector)) lets the linker throw away the entire vector table — instant brick on boot!',
                },
                {
                  title: 'Place .text & .rodata directly in Flash',
                  lines: [18, 19, 20, 21, 22],
                  tag: 'XIP',
                  explanation:
                    'Code and read-only constants execute/read directly from Flash. ALIGN(4) guarantees word-aligned boundaries so Reset_Handler can safely copy 32-bit words without unaligned traps.',
                },
                {
                  title: 'Separate .data LMA (Flash) and VMA (SRAM)',
                  lines: [24, 25, 26, 27, 28, 29, 30],
                  tag: 'LMA / VMA',
                  explanation:
                    '> RAM AT > FLASH is the magic syntax: runtime addresses (VMA) start at 0x2000_0000, while load bytes (LMA) are appended right after .rodata in Flash. LOADADDR(.data) exports _sidata.',
                },
                {
                  title: 'Reserve .bss with (NOLOAD)',
                  lines: [32, 33, 34, 35, 36, 37, 38],
                  tag: 'ZERO FLASH',
                  explanation:
                    '(NOLOAD) tells the linker not to emit Flash bytes for .bss. Note COMMON catches tentative uninitialized globals under older C standards.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Classic C gotcha with linker symbols:</strong> A linker script symbol like{' '}
              <code>_sdata</code> has no storage behind it — its <em>address</em> (
              <code>&amp;_sdata</code>) <strong>is</strong> the value! Always write{' '}
              <code>uint32_t *dst = &amp;_sdata;</code>, never <code>uint32_t dst = _sdata;</code>{' '}
              (which dereferences the first word of your globals!).
            </p>
          ),
        },
        {
          id: 'emb-1-2-2-crt0-walkthrough',
          title: 'Vector Table, Weak IRQ Aliases & Reset_Handler in C',
          subtitle: 'The exact ~30 lines that bridge raw silicon reset to main()',
          tag: 'Code',
          takeaway:
            'Weak aliases let drivers override only the IRQs they use, while Reset_Handler establishes every C invariant before calling main().',
          visual: (
            <CodeWalkthrough
              title="Minimal Cortex-M Vector Table & crt0 Reset_Handler"
              filename="startup.c"
              language="c"
              code={RESET_HANDLER_AND_VECTORS_CODE}
              steps={[
                {
                  title: 'Import linker script symbols as extern',
                  lines: [2, 3, 4, 5],
                  tag: 'ABI',
                  explanation:
                    'Each symbol (_estack, _sidata, _sdata, _edata, _sbss, _ebss) is resolved by GNU ld. Always take its address with & to read the linker-computed address.',
                },
                {
                  title: 'Default_Handler & weak IRQ aliases',
                  lines: [7, 8, 9, 10],
                  tag: 'WEAK',
                  explanation:
                    'Every unimplemented interrupt safely points to Default_Handler (an infinite loop you can break into with SWD). If your app defines void SysTick_Handler(void), the strong symbol overrides the weak alias automatically.',
                },
                {
                  title: 'Place .isr_vector at word 0 of Flash',
                  lines: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
                  tag: 'VECTORS',
                  explanation:
                    'used prevents LTO/compiler removal; section(".isr_vector") matches KEEP() in link.ld. Because Reset_Handler is compiled as Thumb code, the linker automatically sets bit 0 = 1 in entry [1].',
                },
                {
                  title: 'Copy .data from Flash LMA to SRAM VMA',
                  lines: [24, 25, 26, 27, 28],
                  tag: 'LMA -> VMA',
                  explanation:
                    'Copies 32-bit words from _sidata (Flash) to _sdata.._edata (SRAM). Relies on 4-byte alignment in link.ld.',
                },
                {
                  title: 'Zero-fill .bss, initialize silicon, call main()',
                  lines: [29, 30, 31, 32, 33, 34],
                  tag: 'BOOT',
                  explanation:
                    'Zeroing .bss satisfies the C standard. SystemInit() enables Flash wait-states, ART/caches, FPU (CPACR), and VTOR before raising the clock. The trailing while(1) traps a stray return from main().',
                },
              ]}
            />
          ),
          notes: (
            <p>
              If you use <strong>C++</strong> on bare metal, there is one extra step between zeroing{' '}
              <code>.bss</code> and calling <code>main()</code>: calling{' '}
              <code>__libc_init_array()</code> to iterate over function pointers in{' '}
              <code>.init_array</code> and run global constructors.
            </p>
          ),
        },
        {
          id: 'emb-1-2-2-state-trace',
          title: 'State Trace: SRAM & Register Evolution from Power-On to main()',
          subtitle: 'Watch every word in SRAM transition from random noise to valid C state',
          tag: 'Trace',
          takeaway:
            'Every single C guarantee — valid stack, initialized globals, zeroed statics — is manually constructed between Reset and the first line of main().',
          visual: (
            <StateTrace
              title="Cortex-M Cold Boot Register & SRAM Trace"
              columns={['Register / SRAM Slot', 'Value', 'Transition']}
              steps={[
                {
                  label: 'POR',
                  status: 'fault',
                  summary: 'Power rails up; SRAM contains random uninitialized bits, no instructions executed yet.',
                  state: {
                    'PC': '0x0000_0000 (hw)',
                    'MSP': '0xDEAD_BEEF (junk)',
                    '.data g_baud (0x2000_0000)': '0xA73C_19F4 (junk)',
                    '.bss g_err_cnt (0x2000_0010)': '0x0000_03E7 (junk)',
                    'Flash _sidata (0x0800_0400)': '0x0001_C200 (115200)',
                  },
                },
                {
                  label: 'Vector Fetch',
                  status: 'normal',
                  summary: 'Hardware reads word 0 into MSP and word 1 (LSB=1 Thumb) into PC.',
                  state: {
                    'PC': '0x0800_0141 (Reset_Handler)',
                    'MSP': '0x2001_0000 (_estack)',
                    '.data g_baud (0x2000_0000)': '0xA73C_19F4 (junk)',
                    '.bss g_err_cnt (0x2000_0010)': '0x0000_03E7 (junk)',
                    'Flash _sidata (0x0800_0400)': '0x0001_C200 (115200)',
                  },
                },
                {
                  label: 'Copy .data',
                  status: 'normal',
                  summary: 'Reset_Handler loops from _sidata (Flash LMA) into _sdata.._edata (SRAM VMA).',
                  state: {
                    'PC': '0x0800_0158 (copy loop)',
                    'MSP': '0x2001_0000 (_estack)',
                    '.data g_baud (0x2000_0000)': '0x0001_C200 (115200)',
                    '.bss g_err_cnt (0x2000_0010)': '0x0000_03E7 (junk)',
                    'Flash _sidata (0x0800_0400)': '0x0001_C200 (115200)',
                  },
                },
                {
                  label: 'Zero .bss',
                  status: 'normal',
                  summary: 'Reset_Handler clears _sbss.._ebss in SRAM to 0x0000_0000.',
                  state: {
                    'PC': '0x0800_0172 (zero loop)',
                    'MSP': '0x2001_0000 (_estack)',
                    '.data g_baud (0x2000_0000)': '0x0001_C200 (115200)',
                    '.bss g_err_cnt (0x2000_0010)': '0x0000_0000 (zeroed)',
                    'Flash _sidata (0x0800_0400)': '0x0001_C200 (115200)',
                  },
                },
                {
                  label: 'Enter main()',
                  status: 'ok',
                  summary: 'SystemInit() completes (clocks, Flash WS, ART, FPU) and main() begins safely.',
                  state: {
                    'PC': '0x0800_0201 (main)',
                    'MSP': '0x2000_FFE8 (main frame)',
                    '.data g_baud (0x2000_0000)': '0x0001_C200 (115200)',
                    '.bss g_err_cnt (0x2000_0010)': '0x0000_0000 (zeroed)',
                    'Flash _sidata (0x0800_0400)': '0x0001_C200 (115200)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              If you set a hardware breakpoint at <code>Reset_Handler</code> in GDB and inspect{' '}
              <code>g_baud</code>, it will look like total garbage — that is completely normal until
              after the <code>.data</code> copy loop finishes!
            </p>
          ),
        },
        {
          id: 'emb-1-2-2-check',
          title: 'Retrieval Check: Linker Scripts & Garbage Collection',
          subtitle: 'Predict what happens when --gc-sections meets a missing KEEP()',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An engineer enables -ffunction-sections -fdata-sections -Wl,--gc-sections to shrink firmware size, but writes *(.isr_vector) in link.ld WITHOUT KEEP(). The build succeeds with zero errors."
              prompt="What happens immediately when the board powers on?"
              options={[
                {
                  id: 'a',
                  label: 'The linker automatically preserves .isr_vector because it starts with a dot',
                  detail: 'Dot-prefixed sections are immune to garbage collection.',
                },
                {
                  id: 'b',
                  label: 'ld drops .isr_vector as unreferenced; .text lands at 0x0800_0000 so CPU loads garbage opcodes as MSP & PC and faults/loops',
                  detail: 'Without KEEP(), nothing references vector_table[] directly from C code.',
                },
                {
                  id: 'c',
                  label: 'crt0 regenerates the vector table in SRAM during Reset_Handler',
                  detail: 'The runtime rebuilds exception vectors from ELF metadata.',
                },
                {
                  id: 'd',
                  label: 'Only SysTick_Handler breaks; Reset_Handler still runs because of ENTRY()',
                  detail: 'Hardware inspects the ELF header to find Reset_Handler.',
                },
              ]}
              correctId="b"
              explanation="Hardware does NOT read ELF headers — it blindly reads word 0 (MSP) and word 1 (Reset_Handler) from address 0x0000_0000 (aliased to 0x0800_0000). Without KEEP(*(.isr_vector)), --gc-sections sees no code calling vector_table[] and deletes it, shifting machine code bytes into 0x0800_0000 and causing an instant reset loop or HardFault."
            />
          ),
          notes: (
            <p>
              Always inspect the first 8 bytes of your flashed binary with{' '}
              <code>xxd -l 16 firmware.bin</code> (or <code>arm-none-eabi-objdump -s -j .isr_vector</code>)
              after touching a linker script: word 0 must look like SRAM (<code>0x200x_xxxx</code>)
              and word 1 must be an odd Flash address (<code>0x080x_xxx1</code>)!
            </p>
          ),
        },
      ],
    },

    /* =====================================================================
       SECTION 1.2.3 — Interactive Linker VMA/LMA & Boot Lab
       ===================================================================== */
    {
      id: 'linker-vma-lma-boot-lab',
      number: '1.2.3',
      title: 'Interactive Lab: Linker VMA/LMA & Cold-Boot Simulator',
      depth: 'internals',
      summary:
        'Step through Power-On Reset, vector fetch, .data LMA-to-VMA copy, .bss zeroing, and MPU/MSPLIM arming. Inject skipped init steps or stack overflows and compare classic vs. flip-link layouts.',
      terms: ['VMA', 'LMA', 'Reset_Handler', 'flip-link', 'MPU Guard', 'MSPLIM'],
      slides: [
        {
          id: 'emb-1-2-3-lab-slide',
          title: 'Hands-On: Step Through Boot & Break Runtime Invariants',
          subtitle: 'Toggle Skip .data copy, Skip .bss zero, flip-link, and Stack Overflow',
          tag: 'Lab',
          visual: <LinkerVmaLmaBootLab />,
          notes: (
            <>
              <p>
                <strong>Try these 3 experiments:</strong>
              </p>
              <ol>
                <li>
                  Click <strong>Skip .data copy</strong> and step to <code>main()</code>: notice{' '}
                  <code>g_baud</code> and <code>g_magic</code> stay full of random SRAM garbage.
                </li>
                <li>
                  Turn off <strong>MPU / MSPLIM</strong>, keep <strong>Classic stack-at-top</strong>
                  , and click <strong>Trigger Stack Overflow</strong>: watch the stack smash{' '}
                  <code>g_auth_ok</code> and <code>g_rx_head</code> silently with zero fault!
                </li>
                <li>
                  Now switch to <strong>flip-link stack-at-bottom</strong> and trigger overflow
                  again: even with MPU off, hitting <code>0x1FFF_FFFC</code> raises an immediate
                  fault while <code>.data</code> and <code>.bss</code> remain untouched.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },

    /* =====================================================================
       SECTION 1.2.4 — MPU Stack Guards, flip-link, CHERIoT & Staff Boot Triage
       ===================================================================== */
    {
      id: 'mpu-guards-fliplink-cheriot-triage',
      number: '1.2.4',
      title: 'MPU Stack Guards, flip-link, CHERIoT & Staff Boot Triage',
      depth: 'sota',
      summary:
        'ARMv7-M vs. ARMv8-M PMSAv8 MPU descriptors, why flip-link flips SRAM layout, 2024–2026 Rust embedded and CHERIoT hardware capability safety, and a production boot-failure triage matrix.',
      terms: [
        'PMSAv7',
        'PMSAv8',
        'RBAR',
        'RLAR',
        'flip-link',
        'cortex-m-rt',
        'defmt',
        'probe-rs',
        'TrustZone-M',
        'CHERIoT',
        'VTOR',
      ],
      slides: [
        {
          id: 'emb-1-2-4-mpu-fliplink',
          title: 'MPU Guard Regions: ARMv7-M vs. ARMv8-M PMSAv8 & flip-link',
          subtitle: 'Why PMSAv8 ends power-of-2 alignment waste and how flip-link catches overflows for free',
          tag: 'Hardening',
          fragments: 1,
          takeaway:
            'PMSAv8 encodes arbitrary 32-byte-aligned [Base, Limit] ranges directly; flip-link puts the stack at the bottom of SRAM so overflow faults against unmapped memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BitField
                title="ARMv8-M PMSAv8 MPU_RBAR (Base) + MPU_RLAR (Limit) Descriptor Pair"
                wordWidthLabel="PMSAv8 32-byte granularity (Cortex-M33/M55/M85)"
                defaultSelectedId="base"
                segments={[
                  {
                    id: 'base',
                    bits: 'RBAR 31:5',
                    name: 'BASE[31:5]',
                    value: '0x2000_0000',
                    widthWeight: 3.5,
                    tone: 'accent',
                    description:
                      'Inclusive 32-byte-aligned start address of the region. Unlike ARMv7-M PMSAv7 (which forced power-of-2 size AND natural size alignment), ANY multiple of 32 bytes works!',
                    hardwareEffect:
                      'Comparator matches access_addr >= (RBAR & ~0x1F).',
                  },
                  {
                    id: 'sh',
                    bits: 'RBAR 4:3',
                    name: 'SH',
                    value: '0b00',
                    widthWeight: 1.2,
                    tone: 'purple',
                    description: 'Shareability (Non-shareable, Outer, Inner) for DMA/multi-core coherence.',
                  },
                  {
                    id: 'ap',
                    bits: 'RBAR 2:1',
                    name: 'AP',
                    value: '0b00',
                    widthWeight: 1.2,
                    tone: 'warn',
                    description:
                      'Access Permissions: 00 = RW priv only, 01 = RW any, 10 = RO priv, 11 = RO any. For a pure no-access guard, mark region XN + unmapped/attr fault or disable access.',
                  },
                  {
                    id: 'xn',
                    bits: 'RBAR 0',
                    name: 'XN',
                    value: '1',
                    widthWeight: 0.9,
                    tone: 'danger',
                    description:
                      'Execute-Never bit. Always set XN=1 on SRAM/stack/heap regions to block return-to-stack shellcode.',
                  },
                  {
                    id: 'limit',
                    bits: 'RLAR 31:5',
                    name: 'LIMIT[31:5]',
                    value: '0x2000_001F',
                    widthWeight: 3.2,
                    tone: 'ok',
                    description:
                      'Inclusive upper bound (bits [4:0] implicitly 0b11111), giving exact 32-byte-granularity guard strips like a single 32 B stack guard instead of wasting KB on power-of-2 padding.',
                    hardwareEffect:
                      'Comparator matches access_addr <= (RLAR | 0x1F).',
                  },
                  {
                    id: 'en',
                    bits: 'RLAR 0',
                    name: 'EN',
                    value: '1',
                    widthWeight: 0.9,
                    tone: 'teal',
                    description: 'Region Enable bit (RLAR bits [3:1] select memory attribute index in MAIR0/MAIR1).',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                      ARMv7-M (Cortex-M4) PMSAv7 Limitation
                    </h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Regions must be <strong>power-of-2 sized</strong> (32 B, 64 B, 128 B, …, 4 KB)
                      and aligned to their own size. Protecting a 10 KB task stack cleanly requires
                      either wasting SRAM padding or chaining multiple sub-region disable (
                      <code>SRD</code>) bits.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Why flip-link Solves Overflow Without MPU Waste
                    </h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      Classic layout: <code>[ .data | .bss | free | ← Stack ]</code> — overflow
                      silently clobbers globals! <strong>flip-link</strong> reorders to{' '}
                      <code>[ ← Stack | .data | .bss | free ]</code> so pushing past{' '}
                      <code>0x2000_0000</code> hits unmapped space and faults <em>immediately</em>.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Combining <code>flip-link</code> with a 32-byte PMSAv8 guard (or hardware{' '}
              <code>MSPLIM</code>) gives defense in depth: single-task bare-metal firmware cannot
              silently corrupt static state, and RTOS threads get per-thread <code>PSPLIM</code>{' '}
              checking with zero MPU region pressure.
            </p>
          ),
        },
        {
          id: 'emb-1-2-4-sota-2026',
          title: '2024–2026 SOTA: Rust Embedded, TrustZone-M & CHERIoT',
          subtitle: 'Modern memory safety and developer tooling replacing fragile handwritten ld + printf bring-up',
          tag: 'SOTA',
          takeaway:
            'Embedded safety is shifting from post-mortem debugging toward compile-time linker checks (cortex-m-rt + flip-link), hardware world splits (TrustZone-M), and capability pointers (CHERIoT).',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Rust Embedded Stack
                </div>
                <ul style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                  <li>
                    <strong>cortex-m-rt:</strong> Declarative <code>memory.x</code> + type-safe{' '}
                    <code>#[entry]</code> &amp; <code>#[exception]</code> vectors; auto-runs{' '}
                    <code>.data</code>/<code>.bss</code> init.
                  </li>
                  <li>
                    <strong>flip-link:</strong> Drop-in linker wrapper preventing silent stack
                    smashing of globals.
                  </li>
                  <li>
                    <strong>defmt + probe-rs:</strong> Deferred formatting sends compact format IDs
                    over SWD RTT instead of bloated Flash strings &amp; slow UART <code>printf</code>.
                  </li>
                </ul>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                  ARMv8.1-M &amp; TrustZone-M
                </div>
                <ul style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                  <li>
                    Hardware partitions Flash, SRAM, and peripherals into <strong>Secure</strong>,{' '}
                    <strong>Non-Secure Callable (NSC)</strong>, and <strong>Non-Secure</strong>{' '}
                    worlds.
                  </li>
                  <li>
                    Configured via <strong>SAU</strong> (Security Attribution Unit) + SoC{' '}
                    <strong>IDAU</strong> — cryptographic keys &amp; bootloader never readable by
                    app bugs or radio stacks.
                  </li>
                  <li>
                    Cortex-M85/M52 add Helium MVE DSP + PACBTI branch-target security.
                  </li>
                </ul>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                  CHERIoT (Capability MCUs)
                </div>
                <ul style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                  <li>
                    Microsoft Research / lowRISC <strong>RV32E + CHERI</strong> (Sonata FPGA board
                    and emerging silicon).
                  </li>
                  <li>
                    Every pointer is a tagged <strong>64-bit hardware capability</strong> carrying
                    exact base, length bounds, permissions, and sealing.
                  </li>
                  <li>
                    Enforces fine-grained spatial &amp; temporal memory safety and compartment
                    isolation <em>with no MMU and no page tables</em>!
                  </li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the arc from 1990s MCUs to 2026: first we separated buses (Harvard), then we
              added non-overlapping stack guards (<code>MPU</code>/<code>MSPLIM</code>/
              <code>flip-link</code>), then coarse world isolation (TrustZone-M), and now CHERIoT
              shrinks hardware enforcement all the way down to individual C array pointers and
              firmware compartments.
            </p>
          ),
        },
        {
          id: 'emb-1-2-4-staff-triage',
          title: 'Staff Production Boot-Triage Playbook',
          subtitle: 'Fastest symptom-to-root-cause map when a board refuses to hit main()',
          tag: 'Production',
          takeaway:
            'Always inspect VTOR, initial MSP/PC words at Flash base, SCB->CFSR, and map file section addresses before changing a single line of app code.',
          visual: (
            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Observed Symptom</th>
                    <th>Most Likely Root Cause</th>
                    <th>First Check / Fix</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: 600 }}>Immediate reset loop / never hits Reset_Handler</td>
                    <td>Missing <code>KEEP(*(.isr_vector))</code>, wrong <code>BOOT0</code> pin, or watch-dog timeout in slow copy loop</td>
                    <td>Dump first 8 bytes of Flash: word 0 in SRAM, word 1 odd Flash addr</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 600 }}>HardFault jumping to <code>0x0000_0000</code></td>
                    <td>NULL function pointer call, corrupted saved <code>LR</code> on stack, or unpopulated IRQ slot</td>
                    <td>Inspect stacked <code>PC</code>/<code>LR</code> &amp; <code>SCB-&gt;CFSR</code> (<code>INVSTATE</code> / <code>IACCVIOL</code>)</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 600 }}>Bootloader jumps to app, crashes on first IRQ</td>
                    <td>Forgot to update <code>SCB-&gt;VTOR</code> or app vector table not aligned to required power-of-2 boundary</td>
                    <td>Set <code>SCB-&gt;VTOR = APP_BASE</code> (typically 128 B / 256 B / 512 B aligned!)</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 600 }}>RAM unexpectedly full (tiny app overflows SRAM)</td>
                    <td>Large lookup table missing <code>const</code> (landed in <code>.data</code> instead of <code>.rodata</code>)</td>
                    <td>Run <code>arm-none-eabi-nm --size-sort -r app.elf | head</code></td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 600 }}>Globals hold junk or non-zero flags at <code>main()</code></td>
                    <td><code>crt0</code> skipped <code>.data</code> copy / <code>.bss</code> zero, or symbol copied as value not <code>&amp;_sdata</code></td>
                    <td>Verify <code>_sidata/_sdata/_edata/_sbss/_ebss</code> in <code>.map</code> file</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 600 }}>Crash breadcrumb lost on watchdog reboot</td>
                    <td>Diagnostic struct placed in <code>.bss</code> instead of <code>.noinit (NOLOAD)</code></td>
                    <td>Tag <code>__attribute__((section(&quot;.noinit&quot;)))</code> + validate CRC magic</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Pro interview tip: when asked &quot;a Cortex-M board crashes after the bootloader jumps
              to the application at <code>0x0801_0000</code>,&quot; mentioning all <strong>four</strong>{' '}
              checks — (1) disable IRQs before jump, (2) update <code>MSP</code> from app word 0,
              (3) set <code>SCB-&gt;VTOR = 0x0801_0000</code> (aligned!), and (4) branch to app word 1
              — immediately signals staff-level embedded experience.
            </p>
          ),
        },
        {
          id: 'emb-1-2-4-check',
          title: 'Retrieval Check: Bootloader Jump & VTOR Alignment',
          subtitle: 'Diagnose a subtle field bug when adding a firmware bootloader',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A product ships a bootloader at 0x0800_0000 and an application at 0x0800_8000. The bootloader loads MSP from 0x0800_8000, branches to Reset_Handler at 0x0800_8004, and the app runs fine — until SysTick fires 1 ms later, immediately jumping back into the bootloader's SysTick_Handler and hanging."
              prompt="Which single missing step explains why the app ran for 1 ms and then died?"
              options={[
                {
                  id: 'a',
                  label: 'The app forgot to run crt0 .data copy before enabling SysTick',
                  detail: 'Uninitialized .data always vectors interrupts to address 0x0800_0000.',
                },
                {
                  id: 'b',
                  label: 'flip-link was not enabled in the bootloader build',
                  detail: 'Stack layout controls which vector table hardware fetches.',
                },
                {
                  id: 'c',
                  label: 'Flash wait-states must be reset to 0 before every SysTick interrupt',
                  detail: 'Wrong wait-states reroute NVIC lookups to the bootloader bank.',
                },
                {
                  id: 'd',
                  label: 'SCB->VTOR was never updated to 0x0800_8000, so NVIC still fetched vectors from 0x0800_0000',
                  detail: 'VTOR defaults to 0x0000_0000 (bootloader alias) after reset until firmware updates it.',
                },
              ]}
              correctId="d"
              explanation="Even after jumping to the application's Reset_Handler, the Cortex-M NVIC keeps looking up interrupt handler addresses relative to SCB->VTOR (which resets to 0x0000_0000, pointing to the bootloader's table). Setting SCB->VTOR = 0x0800_8000 (properly aligned to the vector table's power-of-2 size) fixes the interrupt dispatch immediately."
            />
          ),
          notes: (
            <p>
              Always execute <code>__DSB(); __ISB();</code> after writing <code>SCB-&gt;VTOR</code>{' '}
              (and re-enable interrupts with <code>__enable_irq()</code>) so no pending IRQ uses a
              stale table base from the CPU write buffer.
            </p>
          ),
        },
      ],
    },
  ],
};
