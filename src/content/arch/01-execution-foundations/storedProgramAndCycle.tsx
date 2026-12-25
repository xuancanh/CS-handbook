import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';
import { FetchDecodeLab } from './labs/FetchDecodeLab';

function VonNeumannSvg() {
  return (
    <svg
      viewBox="0 0 780 274"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Von Neumann stored-program architecture connecting CPU Control Unit, ALU, and Registers across a System Bus to Main Memory RAM holding both instructions and data"
    >
      <defs>
        <marker
          id="arch-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* CPU Container */}
      <rect
        x="20"
        y="14"
        width="330"
        height="246"
        rx="12"
        fill="var(--bg-subtle)"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <text x="185" y="38" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent)">
        CPU (Processor Core)
      </text>

      {/* Control Unit */}
      <rect
        x="36"
        y="52"
        width="144"
        height="92"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--purple)"
        strokeWidth="1.5"
      />
      <text x="108" y="73" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        Control Unit
      </text>
      <text x="108" y="93" textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">
        PC (Next Address)
      </text>
      <text x="108" y="110" textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">
        IR (Current Instr)
      </text>
      <text x="108" y="130" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Orchestrates Fetch &amp; Decode
      </text>

      {/* Registers */}
      <rect
        x="192"
        y="52"
        width="142"
        height="92"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.5"
      />
      <text x="263" y="73" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Registers (~0.3 ns)
      </text>
      <text x="263" y="94" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        R0, R1, R2 ... R15
      </text>
      <text x="263" y="114" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Tiny on-chip scratchpad
      </text>
      <text x="263" y="130" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        ~300× faster than RAM
      </text>

      {/* ALU */}
      <rect
        x="36"
        y="160"
        width="298"
        height="82"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--warn)"
        strokeWidth="1.5"
      />
      <text x="185" y="185" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--warn)">
        ALU (Arithmetic Logic Unit)
      </text>
      <text x="185" y="205" textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">
        Add · Subtract · Multiply · Bitwise AND/OR · Compare
      </text>
      <text x="185" y="224" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Reads inputs from Registers, writes result back to Registers
      </text>

      {/* Internal links inside CPU */}
      <line x1="180" y1="98" x2="192" y2="98" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="263" y1="144" x2="263" y2="160" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="108" y1="144" x2="108" y2="160" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* System Bus */}
      <line
        x1="354"
        y1="96"
        x2="454"
        y2="96"
        stroke="var(--accent)"
        strokeWidth="2.5"
        markerEnd="url(#arch-arrow)"
      />
      <text x="404" y="86" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--accent)">
        Address Bus
      </text>

      <line
        x1="354"
        y1="142"
        x2="454"
        y2="142"
        stroke="var(--accent)"
        strokeWidth="2.5"
        markerStart="url(#arch-arrow)"
        markerEnd="url(#arch-arrow)"
      />
      <text x="404" y="132" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--accent)">
        Data Bus
      </text>

      <line
        x1="354"
        y1="188"
        x2="454"
        y2="188"
        stroke="var(--border-strong)"
        strokeWidth="2"
        strokeDasharray="4 3"
        markerEnd="url(#arch-arrow)"
      />
      <text x="404" y="178" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-muted)">
        Read / Write
      </text>

      {/* Main Memory (RAM) */}
      <rect
        x="460"
        y="14"
        width="302"
        height="246"
        rx="12"
        fill="var(--bg-subtle)"
        stroke="var(--teal)"
        strokeWidth="2"
      />
      <text x="611" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--teal)">
        Main Memory / RAM (~100 ns)
      </text>
      <text x="611" y="53" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        One numbered array of bytes (4-byte words step by +4)
      </text>

      {/* Code section in RAM */}
      <rect
        x="476"
        y="64"
        width="270"
        height="88"
        rx="8"
        fill="var(--accent-soft)"
        stroke="var(--accent-border)"
      />
      <text x="611" y="82" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Program Instructions (Stored as 32-bit Hex)
      </text>
      <text x="488" y="102" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        0x00: 0x10010100  (load x → R1)
      </text>
      <text x="488" y="119" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        0x04: 0x20210005  (R2 = R1 + 5)
      </text>
      <text x="488" y="136" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        0x08: 0x30020104  (store R2 → y)
      </text>

      {/* Data section in RAM */}
      <rect
        x="476"
        y="164"
        width="270"
        height="80"
        rx="8"
        fill="var(--teal-soft)"
        stroke="var(--teal-border)"
      />
      <text x="611" y="183" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        Program Variables (4-Byte Integers)
      </text>
      <text x="488" y="204" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        0x100: 0x0000000A  (x = 10)
      </text>
      <text x="488" y="224" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        0x104: 0x0000000F  (y = 15)
      </text>
    </svg>
  );
}

function ExecutionCyclePrimerSvg() {
  return (
    <svg
      viewBox="0 0 780 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram showing byte-addressable RAM with 4-byte instruction words, assembly syntax anatomy, and the 3-beat Fetch-Decode-Execute loop"
    >
      <defs>
        <marker
          id="cycle-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="branch-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left panel: Byte-addressable RAM + Assembly anatomy */}
      <rect
        x="12"
        y="10"
        width="370"
        height="212"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="197" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Byte-Addressable RAM &amp; Assembly Syntax
      </text>

      {/* 4 consecutive bytes forming 1 instruction word */}
      {[
        { addr: '0x00', byte: '0x10' },
        { addr: '0x01', byte: '0x01' },
        { addr: '0x02', byte: '0x01' },
        { addr: '0x03', byte: '0x00' },
      ].map((b, i) => (
        <g key={b.addr} transform={`translate(${26 + i * 62}, 44)`}>
          <rect
            x="0"
            y="0"
            width="58"
            height="42"
            rx="5"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.4"
          />
          <text x="29" y="15" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.addr}
          </text>
          <text x="29" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.byte}
          </text>
        </g>
      ))}
      {/* Next instruction box at 0x04 */}
      <g transform="translate(278, 44)">
        <rect x="0" y="0" width="90" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
        <text x="45" y="16" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          0x04..0x07
        </text>
        <text x="45" y="33" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--accent)">
          Next (PC + 4)
        </text>
      </g>
      <text x="148" y="101" textAnchor="middle" fontSize="9.2" fill="var(--accent)" fontWeight="650">
        1 instruction word = 4 bytes (32 bits) → 0x10010100
      </text>

      {/* Assembly syntax anatomy */}
      <rect x="26" y="114" width="342" height="96" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="197" y="133" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        Human-Readable Assembly Mnemonic
      </text>

      {/* Token chips */}
      <rect x="40" y="144" width="60" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="70" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        LOAD
      </text>
      <text x="70" y="182" textAnchor="middle" fontSize="8.8" fill="var(--purple)" fontWeight="650">
        opcode
      </text>
      <text x="70" y="195" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        (action)
      </text>

      <rect x="112" y="144" width="52" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="138" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        R1
      </text>
      <text x="138" y="182" textAnchor="middle" fontSize="8.8" fill="var(--ok)" fontWeight="650">
        register
      </text>
      <text x="138" y="195" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        (dest slot)
      </text>

      <rect x="176" y="144" width="84" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="218" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        [0x100]
      </text>
      <text x="218" y="182" textAnchor="middle" fontSize="8.8" fill="var(--teal)" fontWeight="650">
        [addr] = deref
      </text>
      <text x="218" y="195" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        RAM at 0x100
      </text>

      <rect x="272" y="144" width="84" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="314" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        #5
      </text>
      <text x="314" y="182" textAnchor="middle" fontSize="8.8" fill="var(--warn)" fontWeight="650">
        # = literal
      </text>
      <text x="314" y="195" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        constant 5
      </text>

      {/* Right panel: 3-Beat Fetch -> Decode -> Execute Cycle */}
      <rect
        x="398"
        y="10"
        width="370"
        height="212"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="583" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        The 3-Beat Fetch → Decode → Execute Loop
      </text>

      {/* Step 1: FETCH */}
      <rect x="418" y="44" width="330" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="432" y="61" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. FETCH
      </text>
      <text x="432" y="77" fontSize="9.3" fill="var(--text-secondary)">
        Read 4 bytes at RAM[PC] → IR; tentatively set PC ← PC + 4
      </text>

      <line x1="583" y1="86" x2="583" y2="100" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cycle-arrow)" />

      {/* Step 2: DECODE */}
      <rect x="418" y="102" width="330" height="42" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="432" y="119" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        2. DECODE
      </text>
      <text x="432" y="135" fontSize="9.3" fill="var(--text-secondary)">
        Control Unit reads opcode &amp; operand fields inside IR
      </text>

      <line x1="583" y1="144" x2="583" y2="158" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cycle-arrow)" />

      {/* Step 3: EXECUTE */}
      <rect x="418" y="160" width="330" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="432" y="177" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        3. EXECUTE
      </text>
      <text x="432" y="193" fontSize="9.3" fill="var(--text-secondary)">
        Run ALU math, LOAD/STORE RAM, or overwrite PC on JMP / BEQ
      </text>

      {/* Loop-back arrow on right margin */}
      <path
        d="M 748 184 L 760 184 L 760 65 L 751 65"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2"
        markerEnd="url(#branch-arrow)"
      />
    </svg>
  );
}

export const storedProgramAndCycleTopic: Topic = {
  id: 'stored-program-and-cycle',
  number: '1.1',
  title: 'The Stored-Program Computer & Fetch–Decode–Execute',
  summary:
    'See how a computer stores both program code and variables as numbers in the same RAM, why tiny CPU registers are ~300× faster than RAM, and trace the Fetch–Decode–Execute heartbeat step by step.',
  status: 'ready',
  sections: [
    {
      id: 'von-neumann-and-cycle',
      number: '1.1.1',
      title: 'Stored-Program Architecture, Registers & the Execution Cycle',
      depth: 'concept',
      summary:
        'The Von Neumann mental model (CPU Control + ALU + Registers ↔ Bus ↔ RAM), clock cycles & the register–RAM speed gap, byte-addressable machine code, and an interactive CPU stepper.',
      prerequisites: [
        'Basic programming (variables, assignments, loops)',
        'Comfort reading simple binary and hexadecimal numbers (e.g., 0x100)',
      ],
      terms: [
        'Von Neumann architecture',
        'stored-program computer',
        'CPU',
        'ALU',
        'Control Unit',
        'Register',
        'Program Counter (PC)',
        'Instruction Register (IR)',
        'clock cycle',
        'byte-addressable RAM',
        'opcode',
        'Fetch-Decode-Execute',
        'RAM',
      ],
      slides: [
        {
          id: 'von-neumann-stored-program',
          title: 'The Stored-Program Idea (Von Neumann Architecture)',
          subtitle:
            'A computer does not physically rewire itself to run a new app — it stores your program’s instructions as plain numbers right inside RAM alongside your data.',
          tag: 'Mental Model',
          takeaway:
            'Instructions and data are both just bytes in the same RAM; the CPU treats bytes as code solely because the Program Counter (PC) points to them.',
          visual: <VonNeumannSvg />,
          terms: ['Von Neumann architecture', 'stored-program computer', 'Control Unit', 'ALU', 'PC', 'IR'],
          notes: (
            <>
              <p>
                Early 1940s calculating machines like ENIAC had to be <strong>physically rewired</strong> with
                patch cables and switches every time engineers wanted to solve a different equation. The
                breakthrough described in the 1945 EDVAC report — known today as the{' '}
                <strong>Von Neumann (stored-program) architecture</strong> — was to encode program instructions
                as ordinary binary numbers and place them in the <strong>exact same read/write memory (RAM)</strong>{' '}
                as program variables.
              </p>
              <p>
                Every modern laptop, phone, and cloud server still uses this fundamental blueprint, split into
                three collaborating parts:
              </p>
              <ul>
                <li>
                  <strong>Control Unit:</strong> Holds the <code>PC</code> (Program Counter — the RAM address
                  of the next instruction) and <code>IR</code> (Instruction Register — the instruction currently
                  being decoded). It directs traffic across the chip.
                </li>
                <li>
                  <strong>Registers &amp; ALU:</strong> Registers are a tiny bank of ultra-fast storage slots
                  built right next to the <strong>ALU</strong> (Arithmetic Logic Unit), which executes math and
                  logic operations like addition and comparisons.
                </li>
                <li>
                  <strong>Main Memory (RAM) &amp; Bus:</strong> A massive numbered array of bytes connected to
                  the CPU over a shared set of wires (the <strong>system bus</strong>) carrying addresses,
                  data, and read/write signals.
                </li>
              </ul>
              <Callout kind="invariant" title="Why “Code Is Just Data” Changes Everything">
                Because instructions live in ordinary RAM, one program can generate, inspect, or load another
                program! That single property makes <strong>compilers</strong>, <strong>operating systems</strong>,
                <strong>debuggers</strong>, and <strong>just-in-time (JIT) runtimes</strong> possible. The
                flip side is the classic <strong>von Neumann bottleneck</strong>: because instructions and data
                share the path to RAM, the CPU spends huge effort avoiding unnecessary trips across that slow
                bus (which motivates on-chip memory hierarchies in <strong>Chapter 5</strong>).
              </Callout>
              <Callout kind="production" title="Von Neumann vs. Modified Harvard & Hardware NX / W^X Security">
                <p style={{ margin: '0 0 0.45rem' }}>
                  <strong>Modified Harvard inside the core:</strong> A classic <em>Harvard architecture</em>{' '}
                  physically separates instruction and data memory buses. Modern CPUs keep unified Von Neumann
                  RAM externally, but use a <strong>modified Harvard</strong> split inside the core — separate
                  on-chip <code>L1i</code> (instruction) and <code>L1d</code> (data) caches (Chapter 5) so the
                  CPU can fetch instructions and load data simultaneously.
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Security consequence (<code>NX</code> / <code>W^X</code>):</strong> Because RAM cannot
                  inherently tell code from user data, classic <strong>buffer-overflow attacks</strong> overwrote
                  data buffers with malicious machine-code bytes and hijacked <code>PC</code> to jump there.
                  Modern CPUs and OS kernels enforce <strong>NX (No-Execute)</strong> page permissions and{' '}
                  <strong>W^X (Write XOR Execute)</strong>: a memory page may be writable (data) OR executable
                  (code), never both — causing a hardware fault if <code>PC</code> ever enters a data buffer.
                </p>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'First Draft of a Report on the EDVAC',
              authors: 'John von Neumann',
              year: 1945,
              note: 'Articulated the stored-program design unifying instructions and data in memory.',
            },
            {
              label: 'Computer Organization and Design: The Hardware/Software Interface',
              authors: 'David A. Patterson & John L. Hennessy',
              note: 'Chapter 1–2 foundation on stored-program execution and hardware components.',
            },
          ],
        },
        {
          id: 'registers-vs-ram-speed-gap',
          title: 'CPU Clocks & Why Registers Exist: The ~300× Gap to RAM',
          subtitle:
            'Every CPU steps to a synchronous clock metronome — and waiting on off-chip RAM burns hundreds of wasted ticks.',
          tag: 'Physics & Latency',
          fragments: 2,
          takeaway:
            'At 3 GHz, one clock cycle is 0.33 ns: registers sit micrometers from the ALU (1 cyc), whereas off-chip DRAM takes ~100 ns (~300 wasted cycles).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: 8,
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--accent-border)',
                  fontSize: '0.8rem',
                  color: 'var(--text)',
                  lineHeight: 1.45,
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>What is a CPU Clock &amp; Cycle?</strong> A quartz
                oscillator pulses a rhythmic electrical heartbeat at frequency <code>f</code>. One pulse is{' '}
                <strong>1 clock cycle</strong> (duration <code>T_clk = 1 / f</code>). At{' '}
                <strong>3 GHz</strong> (3 billion ticks/sec), <strong>1 cycle = 0.33 ns</strong>.
              </div>

              <MetricChart
                title="Typical Access Latency Across Storage Tiers (Log₁₀ vs. Linear)"
                defaultScale="log"
                items={[
                  {
                    label: 'CPU Registers',
                    sublabel: '16–32 slots right next to ALU on CPU die',
                    value: 0.3,
                    displayValue: '~0.3 ns (1 cyc)',
                    tone: 'ok',
                  },
                  {
                    label: 'Small On-Chip Cache (SRAM)',
                    sublabel: 'Fast on-chip transistor cells (previewed in Ch. 5)',
                    value: 1.0,
                    displayValue: '~1 ns (~3 cyc)',
                    tone: 'teal',
                  },
                  {
                    label: 'Main Memory / RAM (DRAM)',
                    sublabel: 'Dense off-chip capacitor arrays (gigabytes)',
                    value: 100,
                    displayValue: '~100 ns (~300 cyc)',
                    tone: 'warn',
                  },
                  {
                    label: 'NVMe SSD Storage',
                    sublabel: 'Persistent flash storage over PCIe',
                    value: 50000,
                    displayValue: '~50,000 ns (50 µs)',
                    tone: 'danger',
                  },
                ]}
                footnote="Toggle to Linear scale above: Registers (~0.3 ns) and RAM (~100 ns) look tiny next to SSD — yet 100 ns still stalls a 3 GHz CPU for ~300 wasted clock ticks!"
              />

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Tiny = Fast (Registers &amp; SRAM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A CPU has only <strong>16–32 general-purpose registers</strong> right beside the ALU,
                      backed by fast on-chip <strong>SRAM</strong> (transistor memory). Short wires mean
                      signals arrive in ~0.3–1 ns.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Huge = Far Away (DRAM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Main RAM uses dense off-chip <strong>DRAM</strong> (tiny charge capacitors on separate
                      chips centimeters away). Reaching DRAM takes ~100 ns — roughly{' '}
                      <strong>300 clock ticks</strong> at 3 GHz!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. The Compiler’s Job
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      To avoid paying 300-cycle penalties, compilers keep hot loop counters and active
                      variables parked in registers, touching DRAM only when loading new data or saving results.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Register', 'RAM latency', 'clock cycle', 'clock frequency', 'SRAM', 'DRAM'],
          notes: (
            <>
              <p>
                <strong>Why does a CPU need a clock at all?</strong> Digital logic gates take a tiny but finite
                amount of time for voltage to settle after inputs change. A synchronous{' '}
                <strong>clock signal</strong> acts like a global metronome: every storage element (register)
                updates cleanly on the rising edge of the clock tick, guaranteeing that the slower signal paths
                finish computing before the next step reads them. At <code>3 GHz</code> (3 × 10⁹ cycles/sec),
                each tick is <code>T_clk = 1 / 3 GHz = 0.333 ns</code>.
              </p>
              <p>
                A common question follows: <em>“If registers are 300× faster than RAM, why don’t we build a
                computer with 64 GB of registers?”</em> Three physical laws forbid it:
              </p>
              <ol>
                <li>
                  <strong>Transistor area &amp; cost:</strong> A <em>multi-ported</em> register bit (wired so
                  the ALU can read two source registers and write one destination simultaneously in a single
                  tick) takes dozens of transistors. Fast on-chip <strong>SRAM</strong> (Static RAM, used for
                  caches in Chapter 5) takes ~6 transistors per bit, whereas off-chip <strong>DRAM</strong>{' '}
                  (Dynamic RAM, main memory) uses just 1 transistor + 1 microscopic capacitor. 64 GB of
                  register cells would cover a dining-room table in silicon.
                </li>
                <li>
                  <strong>Speed of light &amp; wire delay:</strong> Light in a vacuum travels only 10 cm in
                  0.33 ns — and signals on silicon wires travel much slower. Larger memory arrays physically
                  require longer wires, forcing slower access times.
                </li>
                <li>
                  <strong>Address encoding:</strong> Naming 1 of 32 registers takes just <code>5 bits</code>{' '}
                  inside a compact 32-bit binary instruction (an <em>instruction word</em>). Naming 1 byte
                  inside 64 GB of RAM requires <code>36 bits</code> — far too wide to fit three operands in one
                  instruction.
                </li>
              </ol>
              <Callout kind="production" title="Human-Scale Analogy">
                If reading a CPU register takes <strong>1 second</strong> (grabbing a pen on your desk), then
                reading main RAM takes <strong>5 minutes</strong> (walking down the block to a storage locker),
                and reading an NVMe SSD takes <strong>nearly 2 days</strong>! Every performance optimization in
                this handbook ultimately exists to bridge these order-of-magnitude latency gaps.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Latency Numbers Every Programmer Should Know',
              authors: 'Jeff Dean & Peter Norvig',
              note: 'Classic order-of-magnitude timing reference across CPU, memory, SSD, and network.',
            },
          ],
        },
        {
          id: 'machine-code-and-execution-cycle',
          title: 'Machine Code, Byte-Addressable RAM & the 3-Beat Execution Cycle',
          subtitle:
            'Before stepping through a live CPU, decode how bytes in RAM map to 4-byte instructions, assembly operands, and the Fetch → Decode → Execute loop.',
          tag: 'Execution Primer',
          fragments: 2,
          takeaway:
            'Every byte in RAM has its own address; fixed 4-byte instructions make PC advance by +4, while conditional branches steer PC to build if-statements and loops.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ExecutionCyclePrimerSvg />

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Byte-Addressable RAM &amp; Words
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      RAM numbers every <strong>single byte</strong> (<code>0x00, 0x01, 0x02...</code>). A
                      32-bit <strong>word</strong> spans <strong>4 consecutive bytes</strong>, which is why
                      sequential instructions (<code>0x00, 0x04, 0x08</code>) and 4-byte ints (
                      <code>0x100, 0x104</code>) step by <code>+4</code>.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Reading Assembly Operands
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The <strong>opcode</strong> names the action (<code>LOAD</code>, <code>ADD</code>,{' '}
                      <code>STORE</code>). Brackets <code>[0x100]</code> mean <em>“dereference RAM at address
                      0x100”</em>; a hash <code>#5</code> means the literal constant <strong>5</strong>.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Loops &amp; <code>if</code> via Branches
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>JMP 0x00</code> unconditionally overwrites <code>PC</code>. To build{' '}
                      <code>if</code> statements and <code>while</code> loops, CPUs pair a compare (
                      <code>CMP</code>) with a <strong>conditional branch</strong> (<code>BEQ</code> /{' '}
                      <code>BNE</code>) that changes <code>PC</code> only if the condition holds.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['byte-addressable RAM', 'word', 'opcode', 'immediate', 'conditional branch', 'Fetch-Decode-Execute'],
          notes: (
            <>
              <p>
                Before we step through an interactive CPU, make sure four small conventions feel completely
                natural:
              </p>
              <ul>
                <li>
                  <strong>Byte-addressable RAM &amp; 4-byte words:</strong> Just like houses on a street each
                  have their own number, every <strong>byte (8 bits)</strong> in RAM has a unique address. Because
                  our teaching machine uses 32-bit (4-byte) instructions and 32-bit integers, instruction #0
                  occupies bytes <code>0x00..0x03</code>, instruction #1 starts at <code>0x04</code>, and{' '}
                  <code>PC</code> advances by <code>+4</code> on every sequential Fetch.
                </li>
                <li>
                  <strong>Machine code vs. Assembly:</strong> RAM stores raw binary numbers like{' '}
                  <code>0x10010100</code>. Humans write readable shorthand called <strong>assembly</strong>{' '}
                  (<code>LOAD R1, [0x100]</code>): <code>LOAD</code> is the <strong>opcode</strong> (operation
                  code), <code>R1</code> is the destination register, <code>[0x100]</code> dereferences RAM
                  address <code>0x100</code>, and <code>#5</code> embeds the constant <code>5</code> right
                  inside the instruction bits.
                </li>
                <li>
                  <strong>How <code>if</code> and loops work in hardware:</strong> Our upcoming lab uses an
                  unconditional jump (<code>JMP 0x00</code>) so the 4-instruction loop repeats forever. Real
                  programs implement <code>if (x == 0)</code> or <code>while (i &lt; n)</code> with a two-step
                  pair: <code>CMP R1, R2</code> (subtracts in the ALU to set status flags like <em>Zero</em> or{' '}
                  <em>Negative</em>) followed by a conditional branch such as <code>BEQ target</code> (Branch
                  if Equal) or <code>BNE target</code> (Branch if Not Equal), which overwrites <code>PC</code>{' '}
                  only when the flag matches — otherwise execution simply continues at <code>PC + 4</code>!
                </li>
              </ul>
              <Callout kind="invariant" title="One Mechanical Heartbeat">
                Fetch → Decode → Execute is completely blind to high-level languages. Whether your source code
                was Rust, Go, C++, or JIT-compiled JavaScript, the CPU only ever sees 4-byte words at{' '}
                <code>RAM[PC]</code> and runs this exact 3-beat loop billions of times per second.
              </Callout>
            </>
          ),
        },
        {
          id: 'fetch-decode-execute-lab',
          title: 'Inside the Machine: The Fetch–Decode–Execute Cycle',
          subtitle:
            'Step through a 4-instruction loop — see both the 32-bit hex bytes and assembly as PC, IR, R1, R2, ALU, and RAM mutate phase by phase.',
          tag: 'Interactive Lab',
          takeaway:
            'Every program ever written — from adding 5 in a loop to serving HTTP — boils down to repeating Fetch → Decode → Execute billions of times per second.',
          visual: <FetchDecodeLab />,
          terms: ['Fetch', 'Decode', 'Execute', 'Program Counter (PC)', 'Instruction Register (IR)', 'JMP'],
          notes: (
            <>
              <p>
                Step through all 12 phases (4 instructions × 3 beats) and pay attention to three details:
              </p>
              <ol>
                <li>
                  <strong>Instructions really are numbers in RAM:</strong> Notice the 32-bit hex value (e.g.,{' '}
                  <code>0x10010100</code>, <code>0x20210005</code>) shown beneath each assembly line and loaded
                  into <code>IR</code> during Fetch.
                </li>
                <li>
                  <strong>Source vs. destination registers:</strong> <code>LOAD R1, [0x100]</code> brings the
                  4-byte input into <code>R1</code>; then <code>ADD R2, R1, #5</code> computes the sum into{' '}
                  <code>R2</code> without touching RAM or overwriting <code>R1</code>! Try changing{' '}
                  <code>RAM[0x100]</code> mid-loop: notice that <code>R1</code> keeps its latched copy until
                  the next loop’s <code>LOAD</code> executes.
                </li>
                <li>
                  <strong>Tentative <code>PC + 4</code> on jumps:</strong> On <code>0x0C: JMP 0x00</code>, the
                  CPU first advances <code>PC</code> from <code>0x0C</code> to <code>0x10</code> during Fetch
                  because it has not decoded the instruction yet — only during <strong>Execute</strong> does{' '}
                  <code>JMP</code> overwrite <code>PC</code> back to <code>0x00</code>.
                </li>
              </ol>
              <p>
                In <strong>Chapter 2</strong>, we will see how processors speed this up by overlapping Fetch,
                Decode, and Execute across consecutive instructions like an assembly line — without breaking
                the programmer’s illusion that instructions run cleanly one by one.
              </p>
            </>
          ),
        },
        {
          id: 'stored-program-check',
          title: 'Quick Check: Tracing the Fetch–Decode–Execute Cycle',
          subtitle: 'Predict what changes inside the CPU during our 4-instruction loop.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Our CPU just finished fetching and executing 0x00: LOAD R1, [0x100] (which loaded 10 into R1) and 0x04: ADD R2, R1, #5 (which set R2 to 15). It has NOT executed 0x08: STORE [0x104], R2 yet."
              prompt="Which statement accurately describes the state of the machine right after ADD finishes, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Both R2 and RAM[0x104] immediately become 15 during ADD’s Execute phase',
                  detail: 'The ALU automatically mirrors every register change into RAM',
                },
                {
                  id: 'b',
                  label: 'PC resets back to 0x00 automatically after every ALU math operation',
                  detail: 'Only LOAD advances the Program Counter',
                },
                {
                  id: 'c',
                  label: 'RAM[0x100] changes from 10 to 15 because R1 remains linked to address 0x100',
                  detail: 'Registers remain live pointers to their source RAM slot',
                },
                {
                  id: 'd',
                  label: 'R1=10, R2=15, PC=0x08, while RAM[0x104] retains its old value until STORE',
                  detail: 'ADD operates purely on registers; RAM is only updated by explicit STORE instructions',
                },
              ]}
              correctId="d"
              explanation="Registers are independent on-chip copies, not live links to RAM. ADD reads R1 (10), adds 5 in the ALU, and writes 15 into R2 without touching RAM or altering R1 — which is why ADD takes ~0.3 ns instead of ~100 ns. Meanwhile, PC was already incremented by +4 from 0x04 to 0x08 during ADD’s Fetch phase, ready to fetch STORE [0x104], R2 next."
            />
          ),
          terms: ['Fetch-Decode-Execute', 'Register', 'Program Counter (PC)'],
          notes: (
            <p>
              Separating fast on-chip register arithmetic from explicit memory transfers (<code>LOAD</code> /{' '}
              <code>STORE</code>) is one of the defining design principles of modern processors — and sets up
              both performance modeling (Topic 1.2) and ISA design (Topic 1.3).
            </p>
          ),
        },
      ],
    },
  ],
};
