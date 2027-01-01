import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Fragment } from '@/primitives';

function IsaContractSvg() {
  return (
    <svg
      viewBox="0 0 780 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram showing the ISA as the hardware-software contract separating compiled software from multiple hardware CPU implementations"
    >
      {/* Top: Software Layer */}
      <rect
        x="90"
        y="8"
        width="600"
        height="54"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="390" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Software: C · Rust · Go · Operating System → Compiler
      </text>
      <text x="390" y="48" textAnchor="middle" fontSize="10.8" fill="var(--text-muted)">
        Produces one compiled binary targeting the ISA (never needs to know transistor details)
      </text>

      {/* Down arrow */}
      <line x1="390" y1="62" x2="390" y2="84" stroke="var(--accent)" strokeWidth="2.5" />
      <polygon points="384,80 396,80 390,88" fill="var(--accent)" />

      {/* Middle: ISA Contract */}
      <rect
        x="30"
        y="88"
        width="720"
        height="62"
        rx="10"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="2.5"
      />
      <text x="390" y="113" textAnchor="middle" fontSize="13.8" fontWeight="700" fill="var(--accent)">
        ISA — Instruction Set Architecture (The Hardware–Software Contract)
      </text>
      <text x="390" y="134" textAnchor="middle" fontSize="10.6" fill="var(--text-secondary)">
        Instructions · Registers &amp; Width · Memory Addressing · Data Types · Privilege Rings (User / Kernel)
      </text>

      {/* Branches down to implementations */}
      <line x1="210" y1="150" x2="155" y2="174" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="390" y1="150" x2="390" y2="174" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="570" y1="150" x2="625" y2="174" stroke="var(--border-strong)" strokeWidth="2" />

      {/* Implementation 1 */}
      <rect x="30" y="176" width="225" height="52" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="142" y="198" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        Low-Power Mobile Core
      </text>
      <text x="142" y="216" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Small silicon · 2 W battery budget
      </text>

      {/* Implementation 2 */}
      <rect x="278" y="176" width="225" height="52" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="390" y="198" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--purple)">
        Desktop Workstation Core
      </text>
      <text x="390" y="216" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        High single-thread speed · 100 W
      </text>

      {/* Implementation 3 */}
      <rect x="525" y="176" width="225" height="52" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="638" y="198" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        128-Core Cloud Server
      </text>
      <text x="638" y="216" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Throughput-optimized · 300 W
      </text>
    </svg>
  );
}

function RiscVsCiscUopsSvg() {
  return (
    <svg
      viewBox="0 0 780 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of *p += 5 compiled as three 4-byte RISC instructions versus one 4-byte x86-64 CISC instruction cracked into three internal micro-ops"
    >
      <defs>
        <marker
          id="uop-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Header goal */}
      <rect x="190" y="4" width="400" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="22" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Same C / Rust Operation: <tspan fontFamily="var(--font-mono)" fill="var(--accent)">*p += 5</tspan>  (add 5 to integer at RAM[p])
      </text>

      {/* LEFT: RISC */}
      <rect x="14" y="42" width="364" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="196" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        RISC (ARM64 / RISC-V): 3 Fixed 4-Byte Words (12 B)
      </text>

      {[
        { addr: '+0 (4B)', asm: 'LOAD  R1, [R0]', desc: 'Read RAM[p] → R1' },
        { addr: '+4 (4B)', asm: 'ADD   R1, R1, #5', desc: 'Add 5 in ALU' },
        { addr: '+8 (4B)', asm: 'STORE [R0], R1', desc: 'Write R1 → RAM[p]' },
      ].map((ins, i) => (
        <g key={ins.addr} transform={`translate(28, ${75 + i * 36})`}>
          <rect x="0" y="0" width="336" height="29" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
          <text x="10" y="18" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {ins.addr}
          </text>
          <text x="72" y="18" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {ins.asm}
          </text>
          <text x="326" y="18" textAnchor="end" fontSize="9.2" fill="var(--ok)">
            {ins.desc}
          </text>
        </g>
      ))}
      <rect x="28" y="186" width="336" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="196" y="204" textAnchor="middle" fontSize="9.6" fontWeight="650" fill="var(--ok)">
        Direct 1-to-1 decode · fixed +4 offsets → cheap 8-wide front-end!
      </text>

      {/* RIGHT: CISC */}
      <rect x="402" y="42" width="364" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="584" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        CISC (x86-64): 1 Variable-Length Instr → 3 μops
      </text>

      {/* Single x86-64 instruction */}
      <rect x="416" y="74" width="336" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="428" y="90" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ADD qword ptr [rax], 5
      </text>
      <text x="742" y="90" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)" fontWeight="700">
        4 bytes: 48 83 00 05
      </text>
      <text x="428" y="104" fontSize="8.8" fill="var(--text-muted)">
        (rax holds pointer p; x86 instructions vary from 1 to 15 bytes)
      </text>

      {/* Crack arrow */}
      <line x1="584" y1="110" x2="584" y2="128" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#uop-arrow)" />
      <text x="594" y="123" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Front-End Decoder cracks into 3 fixed μops
      </text>

      {/* 3 internal uops */}
      {[
        { label: 'μop 1', op: 'tmp ← LOAD [rax]', x: 416 },
        { label: 'μop 2', op: 'tmp ← tmp + 5', x: 530 },
        { label: 'μop 3', op: 'STORE [rax] ← tmp', x: 644 },
      ].map((u) => (
        <g key={u.label} transform={`translate(${u.x}, 132)`}>
          <rect x="0" y="0" width="108" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
          <text x="54" y="16" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
            {u.label}
          </text>
          <text x="54" y="34" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
            {u.op}
          </text>
        </g>
      ))}

      <rect x="416" y="186" width="336" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="584" y="204" textAnchor="middle" fontSize="9.6" fontWeight="650" fill="var(--accent)">
        Inside the Back-End core, x86-64 executes RISC-like fixed μops!
      </text>
    </svg>
  );
}

function CallStackFrameSvg() {
  return (
    <svg
      viewBox="0 0 380 248"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Call stack memory diagram showing main's stack frame, return address pushed by CALL, helper's saved registers and locals, and the Stack Pointer SP"
    >
      <defs>
        <marker
          id="sp-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <text x="190" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        The Call Stack in RAM (Grows Downward ↓)
      </text>
      <text x="95" y="30" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        High Addr
      </text>
      <text x="95" y="236" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Low Addr
      </text>

      {/* main() frame */}
      <rect x="104" y="26" width="212" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="210" y="45" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        main() Stack Frame
      </text>
      <text x="210" y="62" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        main’s locals + saved caller-saved regs
      </text>

      {/* Return Address slot */}
      <rect x="104" y="84" width="212" height="34" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="210" y="100" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Return Address (saved PC + 4)
      </text>
      <text x="210" y="112" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Pushed by CALL (or kept in LR / x30 on ARM64)
      </text>

      {/* helper() frame */}
      <rect x="104" y="124" width="212" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="210" y="142" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        helper() Stack Frame
      </text>
      <rect x="116" y="149" width="188" height="19" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="210" y="162" textAnchor="middle" fontSize="8.6" fill="var(--text)">
        Saved callee-saved regs (if used)
      </text>
      <rect x="116" y="172" width="188" height="19" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="210" y="185" textAnchor="middle" fontSize="8.6" fill="var(--text)">
        helper’s local variables
      </text>

      {/* Free stack space */}
      <rect x="104" y="202" width="212" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="4 3" />
      <text x="210" y="224" textAnchor="middle" fontSize="9" fill="var(--text-faint)">
        Unused stack space (next nested CALL)
      </text>

      {/* SP pointer arrow */}
      <line x1="20" y1="194" x2="98" y2="194" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#sp-arrow)" />
      <rect x="6" y="168" width="76" height="22" rx="5" fill="var(--accent)" />
      <text x="44" y="183" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">
        SP (Top)
      </text>

      {/* CALL / RET annotations on right */}
      <text x="324" y="96" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        CALL ↓
      </text>
      <text x="324" y="109" fontSize="8.2" fill="var(--text-muted)">
        saves PC
      </text>
      <text x="324" y="162" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        RET ↑
      </text>
      <text x="324" y="175" fontSize="8.2" fill="var(--text-muted)">
        pops PC
      </text>
      <text x="324" y="187" fontSize="8.2" fill="var(--text-muted)">
        &amp; SP
      </text>
    </svg>
  );
}

function EndiannessSvg() {
  const littleBytes = [
    { addr: '0x100', val: '0x78', tag: 'LSB', color: 'var(--ok)', soft: 'var(--ok-soft)' },
    { addr: '0x101', val: '0x56', tag: '', color: 'var(--border-strong)', soft: 'var(--bg-subtle)' },
    { addr: '0x102', val: '0x34', tag: '', color: 'var(--border-strong)', soft: 'var(--bg-subtle)' },
    { addr: '0x103', val: '0x12', tag: 'MSB', color: 'var(--accent)', soft: 'var(--accent-soft)' },
  ];
  const bigBytes = [
    { addr: '0x100', val: '0x12', tag: 'MSB', color: 'var(--accent)', soft: 'var(--accent-soft)' },
    { addr: '0x101', val: '0x34', tag: '', color: 'var(--border-strong)', soft: 'var(--bg-subtle)' },
    { addr: '0x102', val: '0x56', tag: '', color: 'var(--border-strong)', soft: 'var(--bg-subtle)' },
    { addr: '0x103', val: '0x78', tag: 'LSB', color: 'var(--ok)', soft: 'var(--ok-soft)' },
  ];

  return (
    <svg
      viewBox="0 0 380 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Little-Endian and Big-Endian byte storage of 0x12345678 across addresses 0x100 to 0x103"
    >
      <text x="0" y="14" fontSize="10.5" fontWeight="700" fill="var(--text)">
        32-bit integer: 0x12345678
      </text>
      <text x="0" y="30" fontSize="9.2" fill="var(--text-muted)">
        <tspan fill="var(--accent)" fontWeight="700">MSB</tspan> = Most Significant Byte (0x12) ·{' '}
        <tspan fill="var(--ok)" fontWeight="700">LSB</tspan> = Least Significant Byte (0x78)
      </text>

      {/* Little-Endian Row */}
      <text x="0" y="56" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Little-Endian (x86-64, ARM64 default, RISC-V) — LSB first
      </text>
      {littleBytes.map((b, i) => (
        <g key={`le-${b.addr}`} transform={`translate(${i * 94}, 64)`}>
          <rect x="0" y="0" width="86" height="46" rx="6" fill={b.soft} stroke={b.color} strokeWidth="1.5" />
          <text x="43" y="15" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.addr}
          </text>
          <text x="43" y="35" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.val}
          </text>
          {b.tag && (
            <text x="79" y="13" textAnchor="end" fontSize="8" fontWeight="700" fill={b.color}>
              {b.tag}
            </text>
          )}
        </g>
      ))}

      {/* Big-Endian Row */}
      <text x="0" y="134" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Big-Endian (Network Byte Order: IP / TCP headers) — MSB first
      </text>
      {bigBytes.map((b, i) => (
        <g key={`be-${b.addr}`} transform={`translate(${i * 94}, 142)`}>
          <rect x="0" y="0" width="86" height="46" rx="6" fill={b.soft} stroke={b.color} strokeWidth="1.5" />
          <text x="43" y="15" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.addr}
          </text>
          <text x="43" y="35" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.val}
          </text>
          {b.tag && (
            <text x="79" y="13" textAnchor="end" fontSize="8" fontWeight="700" fill={b.color}>
              {b.tag}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function StructAlignmentSvg() {
  return (
    <svg
      viewBox="0 0 380 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Struct padding comparison showing an unordered struct taking 24 bytes with 14 padding bytes versus a reordered struct taking 16 bytes"
    >
      <text x="0" y="14" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Natural Alignment Rule: k-byte field starts at addr % k == 0
      </text>
      <text x="0" y="30" fontSize="9.2" fill="var(--text-muted)">
        Prevents one 8-byte int64 from straddling two separate memory bus reads.
      </text>

      {/* Bad Struct */}
      <text x="0" y="56" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Unordered: {'{ uint8 a; uint64 b; uint8 c; }'} → 24 bytes (14 B wasted!)
      </text>
      {/* 24 bytes scaled: 1 byte = 15px, total 360px */}
      <g transform="translate(0, 64)">
        <rect x="0" y="0" width="15" height="36" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="7.5" y="22" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">a</text>

        <rect x="15" y="0" width="105" height="36" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
        <text x="67.5" y="22" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--danger)">7 B pad</text>

        <rect x="120" y="0" width="120" height="36" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
        <text x="180" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">b (uint64: 8 B)</text>

        <rect x="240" y="0" width="15" height="36" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
        <text x="247.5" y="22" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">c</text>

        <rect x="255" y="0" width="105" height="36" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
        <text x="307.5" y="22" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--danger)">7 B tail pad</text>

        <text x="0" y="49" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-faint)">0</text>
        <text x="120" y="49" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-faint)">8</text>
        <text x="240" y="49" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-faint)">16</text>
        <text x="352" y="49" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">24 B</text>
      </g>

      {/* Good Struct */}
      <text x="0" y="138" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Largest-First: {'{ uint64 b; uint8 a; uint8 c; }'} → 16 bytes (33% smaller!)
      </text>
      <g transform="translate(0, 146)">
        <rect x="0" y="0" width="120" height="36" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
        <text x="60" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">b (uint64: 8 B)</text>

        <rect x="120" y="0" width="15" height="36" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="127.5" y="22" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">a</text>

        <rect x="135" y="0" width="15" height="36" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
        <text x="142.5" y="22" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">c</text>

        <rect x="150" y="0" width="90" height="36" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
        <text x="195" y="22" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">6 B tail pad</text>

        <rect x="246" y="0" width="114" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
        <text x="303" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">8 B saved / item</text>
        <text x="303" y="29" textAnchor="middle" fontSize="8" fill="var(--text-muted)">More items fit in L1/L2!</text>

        <text x="0" y="49" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-faint)">0</text>
        <text x="120" y="49" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-faint)">8</text>
        <text x="236" y="49" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">16 B</text>
      </g>
    </svg>
  );
}

export const isaRiscVsCiscTopic: Topic = {
  id: 'isa-risc-vs-cisc',
  number: '1.3',
  title: 'ISA Design: RISC vs. CISC, Call Stack & ABI Foundations',
  summary:
    'Understand the ISA contract and privilege rings, compare fixed-width RISC against CISC cracked into internal μops, trace hardware call stacks and ABI calling conventions, and master endianness & struct alignment.',
  status: 'ready',
  sections: [
    {
      id: 'isa-risc-cisc-abi',
      number: '1.3.1',
      title: 'The Hardware–Software Contract, RISC vs. CISC, Call Stack & Data Layout',
      depth: 'concept',
      summary:
        'What an ISA specifies, fixed 32-bit RISC words vs. variable-length x86-64 decoded into μops, hardware call stacks & ABI calling conventions, and endianness + struct alignment.',
      prerequisites: [
        'Topic 1.1 (Registers, byte-addressable RAM, Fetch–Decode–Execute)',
        'Topic 1.2 (Iron Law: IC × CPI × Clock Period)',
      ],
      terms: [
        'Instruction Set Architecture (ISA)',
        'Microarchitecture',
        'Privilege Rings',
        'RISC',
        'CISC',
        'Load/Store Architecture',
        'Register File',
        'Front-End vs. Back-End',
        'Micro-ops (μops)',
        'Call Stack',
        'Stack Pointer (SP)',
        'ABI (Application Binary Interface)',
        'Caller-saved registers',
        'Callee-saved registers',
        'Little-Endian',
        'Big-Endian',
        'Data Alignment',
        'Struct Padding',
      ],
      slides: [
        {
          id: 'isa-hardware-software-contract',
          title: 'The ISA: The Hardware–Software Contract',
          subtitle:
            'How can a program compiled in 2012 still run unmodified on a brand-new processor built more than a decade later?',
          tag: 'Abstraction Boundary',
          takeaway:
            'The ISA defines WHAT instructions and privilege boundaries do (the stable contract); microarchitecture defines HOW silicon implements them (free to evolve every generation).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <IsaContractSvg />

              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                    ISA (The Spec)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    The formal rulebook of legal instructions, registers, addressing, and privilege modes
                    (e.g., <strong>x86-64</strong>, <strong>ARM64</strong>, <strong>RISC-V</strong>).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                    Machine Code (Raw Bytes)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    The actual binary/hex words stored in RAM and executed by silicon (e.g.,{' '}
                    <code>0x003100B3</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                    Assembly (Human Text)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Human-readable text mnemonics (e.g., <code>ADD R1, R2, R3</code>) that translate 1-to-1
                    into machine code via an assembler.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['ISA', 'Microarchitecture', 'machine code', 'assembly', 'Privilege Rings', 'binary compatibility'],
          notes: (
            <>
              <p>
                Keep three frequently conflated terms sharply distinct: the <strong>ISA</strong> is the formal
                specification (the contract), <strong>machine code</strong> is the raw binary bytes executing on
                silicon, and <strong>assembly</strong> is the human-readable text notation mapping 1-to-1 to
                those bytes.
              </p>
              <p>
                Crucially, an ISA defines <em>what</em> every instruction does — never <em>how</em> transistors
                are wired, how deep the pipeline is, or how many watts the chip burns. Those internal silicon
                implementation choices are the <strong>microarchitecture</strong>. That clean boundary is why
                the exact same ARM64 binary runs on a 2-watt phone core and a 300-watt 128-core server, and why
                a 15-year-old x86-64 executable still boots on brand-new hardware.
              </p>
              <Callout kind="invariant" title="Contract Stability vs. Implementation Freedom">
                Hardware teams can completely redesign a processor’s internal execution engine every two years
                (Chapters 3–5) while keeping software running unmodified — <em>as long as</em> the visible
                architectural results of every instruction still obey the ISA contract.
              </Callout>
              <Callout kind="production" title="Privileged ISA Rings: The Foundation of OS & Container Isolation">
                An ISA doesn’t just specify math instructions — it also defines <strong>hardware privilege
                levels</strong>: <code>Ring 3</code> (unprivileged user apps) vs. <code>Ring 0</code> (OS
                kernel) on x86-64, or <code>EL0</code> vs. <code>EL1</code> on ARM64. User code cannot touch
                page tables, disk controllers, or another container’s memory; to open a socket or read a file,
                user space executes a special hardware trap instruction (<code>syscall</code> on x86-64,{' '}
                <code>svc</code> on ARM64) that safely transfers control into the kernel!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Architecture of the IBM System/360',
              authors: 'Gene M. Amdahl, Gerrit A. Blaauw & Frederick P. Brooks Jr.',
              venue: 'IBM Journal of Research and Development',
              year: 1964,
              note: 'Pioneered the modern separation between a stable instruction-set architecture and diverse hardware implementations.',
            },
          ],
        },
        {
          id: 'risc-vs-cisc-design',
          title: 'Fixed-Width RISC vs. Variable-Length CISC',
          subtitle:
            'Inspect how a fixed 32-bit RISC instruction packs its bits — and contrast that against CISC’s variable-length encoding.',
          tag: 'ISA Design',
          fragments: 2,
          takeaway:
            'RISC places opcode and register indices at fixed bit slots in uniform 32-bit words for fast parallel decoding; CISC uses 1–15 byte instructions cracked into internal μops.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div
                style={{
                  padding: '0.45rem 0.72rem',
                  borderRadius: 8,
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-strong)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.45,
                }}
              >
                <strong style={{ color: 'var(--text)' }}>How to read a 32-bit RISC-V word:</strong> Bit indices
                run <strong>MSB-left (31) → LSB-right (0)</strong>.{' '}
                <code>opcode</code> + <code>funct3</code>/<code>funct7</code> specify the exact operation;{' '}
                <code>rs1</code>/<code>rs2</code> (sources) and <code>rd</code> (destination) are 5-bit indices
                selecting registers from the 32-entry <strong>register file</strong> (the CPU’s register bank).
              </div>

              <BitField
                title="Interactive 32-Bit RISC-V Instruction Encoding: ADD R1, R2, R3"
                wordWidthLabel="Uniform 32-bit (4-byte) word — next PC is ALWAYS PC + 4"
                defaultSelectedId="op"
                segments={[
                  {
                    id: 'func',
                    bits: '31:25',
                    name: 'funct7',
                    value: '0000000',
                    widthWeight: 2.2,
                    tone: 'purple',
                    description: '7-bit extended operation code distinguishing ADD (0000000) from SUB (0100000).',
                    hardwareEffect: 'Decoded in parallel with register indices at fixed wire positions.',
                  },
                  {
                    id: 'rs2',
                    bits: '24:20',
                    name: 'rs2 (R3)',
                    value: '00011',
                    widthWeight: 1.6,
                    tone: 'ok',
                    description: '5-bit index selecting source register #2 (R3) from the 32-entry register file.',
                    hardwareEffect: 'Hardware reads R3 from the register file while opcode is still decoding!',
                  },
                  {
                    id: 'rs1',
                    bits: '19:15',
                    name: 'rs1 (R2)',
                    value: '00010',
                    widthWeight: 1.6,
                    tone: 'ok',
                    description: '5-bit index selecting source register #1 (R2) from the register file.',
                    hardwareEffect: 'Fixed bit positions mean zero shifting or scanning to locate operands.',
                  },
                  {
                    id: 'f3',
                    bits: '14:12',
                    name: 'funct3',
                    value: '000',
                    widthWeight: 1.1,
                    tone: 'teal',
                    description: '3-bit sub-opcode selecting ADD/SUB vs. bitwise AND/OR/XOR.',
                  },
                  {
                    id: 'rd',
                    bits: '11:7',
                    name: 'rd (R1)',
                    value: '00001',
                    widthWeight: 1.6,
                    tone: 'warn',
                    description: '5-bit destination register index (R1) receiving the ALU output.',
                  },
                  {
                    id: 'op',
                    bits: '6:0',
                    name: 'opcode',
                    value: '0110011',
                    widthWeight: 2.2,
                    tone: 'accent',
                    description: 'Primary 7-bit opcode identifying a register-to-register ALU instruction.',
                    hardwareEffect: 'Always occupies bits [6:0] — Control Unit knows instruction class immediately.',
                  },
                ]}
              />

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      RISC (ARM64, RISC-V)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                      <li><strong>Fixed 32-bit (4-byte)</strong> instruction words.</li>
                      <li><strong>Load/Store:</strong> only explicit <code>LOAD</code>/<code>STORE</code> touch RAM; math uses registers only.</li>
                      <li>Instantly locates instructions #1–#8 in parallel (<code>+0, +4, +8, +12...</code>).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      CISC (x86-64)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                      <li><strong>Variable length: 1 to 15 bytes</strong> per instruction.</li>
                      <li><strong>Memory-Register ops:</strong> one instruction can load RAM, add, and store back (e.g., <code>ADD [rax], 5</code> where <code>rax</code> holds an address).</li>
                      <li>Compact binaries, but finding where the next instruction begins is hard!</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Front-End Convergence (<span style={{ textTransform: 'none' }}>μops</span>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                      Modern x86-64 CPUs split into a <strong>front-end</strong> (Fetch/Decode) that cracks
                      variable-length instructions into simple fixed-format <strong>micro-ops (μops)</strong>,
                      feeding a RISC-like <strong>back-end</strong> execution core!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['RISC', 'CISC', 'Load/Store', 'register file', 'ARM64', 'RISC-V', 'x86-64', 'micro-ops'],
          notes: (
            <>
              <p>
                Why did CISC exist in the 1970s? Memory was extraordinarily expensive and compilers were
                primitive, so engineers wanted a single compact machine instruction to do high-level work (low{' '}
                <code>IC</code> and small RAM footprint). By the 1980s, researchers (Patterson at Berkeley,
                Hennessy at Stanford) measured real programs and discovered that compilers mostly emitted simple
                instructions anyway — and complex instructions bloated decoding hardware and slowed the clock.
              </p>
              <p>
                Notice how every field in the RISC-V <code>BitField</code> sits at a fixed wire position: the
                hardware can start reading <code>rs1</code> and <code>rs2</code> from the{' '}
                <strong>register file</strong> (the CPU’s on-chip bank of general-purpose registers) in the exact
                same cycle it inspects <code>opcode</code>, <code>funct3</code>, and <code>funct7</code>!
              </p>
              <Callout kind="production" title="Front-End vs. Back-End: Why Decoding Width Matters">
                Every modern CPU core has two halves: the <strong>front-end</strong> (fetches bytes from memory
                and decodes them into executable operations) and the <strong>back-end</strong> (executes math,
                loads, and stores). When fetching <strong>6 to 8 instructions per cycle</strong>, ARM64 knows the
                exact start byte of all 8 instructions immediately (<code>0, 4, 8, 12, 16, 20, 24, 28</code>).
                On x86-64, instruction #2 could start at byte 1, 2, … or 15 depending on instruction #1 — making
                wide parallel decoding one of the hardest, most power-hungry circuits on an x86 die.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Case for the Reduced Instruction Set Computer',
              authors: 'David A. Patterson & David R. Ditzel',
              venue: 'ACM SIGARCH Computer Architecture News',
              year: 1980,
              note: 'Seminal paper introducing the RISC design philosophy.',
            },
            {
              label: 'The RISC-V Instruction Set Manual, Volume I: Unprivileged Architecture',
              authors: 'Andrew Waterman & Krste Asanović',
              note: 'Clean, open, fixed-32-bit ISA standard illustrating modern RISC encoding.',
            },
          ],
        },
        {
          id: 'risc-cisc-uops-comparison',
          title: 'Under the Hood: RISC Load/Store vs. CISC Decoding to μops',
          subtitle:
            'Trace the exact same C/Rust statement (*p += 5) through ARM64/RISC-V vs. x86-64 — and see what still separates them in cloud production.',
          tag: 'Worked Comparison',
          fragments: 1,
          takeaway:
            'x86-64 packs *p += 5 into one 4-byte instruction that cracks into 3 internal μops; ARM64/RISC-V emit those 3 fixed 4-byte instructions directly, simplifying wide front-end decode.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <RiscVsCiscUopsSvg />

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. CISC Exterior, RISC Interior (x86-64)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>ADD qword ptr [rax], 5</code> takes only <strong>4 bytes</strong> on disk, keeping
                      decades of PC/server binary compatibility — but the front-end spends transistors &amp;
                      watts decoding variable 1–15 B lengths and cracking it into <strong>3 μops</strong> (plus
                      a μop cache to avoid re-decoding hot loops).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why ARM64 Won Mobile &amp; Cloud Perf/Watt
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Fixed 4-byte words let ARM64 chips (Apple Silicon, AWS Graviton) build ultra-wide,
                      low-power front-ends — and ARM64 exposes <strong>31 general-purpose registers</strong> vs.
                      x86-64’s <strong>16</strong>, reducing costly register spills to the stack!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['micro-ops (μops)', 'Front-End', 'Back-End', 'AWS Graviton', 'ARM64 vs. x86-64'],
          notes: (
            <>
              <p>
                Notice the punchline of the side-by-side diagram above: even though the x86-64 compiler emitted{' '}
                <strong>1 machine instruction</strong> (<code>IC = 1</code>) while the RISC compiler emitted{' '}
                <strong>3 machine instructions</strong> (<code>IC = 3</code>), both CPUs perform the{' '}
                <strong>exact same three internal hardware operations</strong> (a memory load, an ALU add, and a
                memory store) inside the back-end!
              </p>
              <Callout kind="production" title="Staff+ Cloud Migration: x86-64 → ARM64 (AWS Graviton / Ampere)">
                Migrating stateless cloud microservices from x86-64 to ARM64 (such as AWS Graviton3/4) commonly
                delivers <strong>20–40% better price-performance and performance/watt</strong> thanks to wide
                fixed-width decoding, <strong>31 vs. 16 general-purpose registers</strong> (fewer stack spills),
                and energy-efficient core designs. Key engineering checks during migration:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>Multi-arch containers:</strong> Publish multi-architecture OCI/Docker manifest lists
                    (<code>linux/amd64</code> + <code>linux/arm64</code>) in CI so fleets can roll out smoothly.
                  </li>
                  <li>
                    <strong>Hand-tuned SIMD &amp; native deps:</strong> Audit C/C++/Rust/Go libraries with
                    x86-specific intrinsics (<code>AVX2</code>/<code>AVX-512</code>) and ensure equivalent{' '}
                    <code>NEON</code>/<code>SVE</code> paths exist.
                  </li>
                  <li>
                    <strong>Memory ordering:</strong> ARM64 has a weaker hardware memory model than x86-64 —
                    buggy lock-free C++/Rust code missing proper atomic barriers often hides on x86-64 and
                    crashes on ARM64 (covered in depth in Chapter 7!).
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'abi-calling-conventions-and-endianness',
          title: 'How Function Calls Work in Hardware: The Call Stack, SP & Calling Conventions',
          subtitle:
            'All functions share the exact same physical CPU registers — the Call Stack and ABI calling conventions coordinate return addresses and register ownership.',
          tag: 'Call Stack & ABI',
          fragments: 1,
          takeaway:
            'CALL saves the return address and grows a stack frame via the Stack Pointer (SP); the ABI splits registers into caller-saved (scratch) vs. callee-saved (preserved) to minimize stack traffic.',
          visual: (
            <div className="lab-grid-2">
              {/* Left: Call Stack SVG */}
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <CallStackFrameSvg />
                </div>
              </Fragment>

              {/* Right: Register Overview + Calling Conventions */}
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: 0, color: 'var(--purple)' }}>
                    ABI Calling Convention (Who Saves Which Register?)
                  </div>

                  <div style={{ padding: '0.45rem 0.65rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <strong>Register Banks:</strong> x86-64 exposes <strong>16</strong> 64-bit registers (
                    <code>rax, rbx, rcx, rdx, rsi, rdi, rbp, rsp, r8–r15</code>); ARM64 exposes{' '}
                    <strong>31</strong> (<code>x0–x30</code>) plus stack pointer <code>sp</code>.
                  </div>

                  <div style={{ padding: '0.5rem 0.65rem', borderRadius: 6, background: 'var(--warn-soft)', border: '1px solid var(--warn-border)' }}>
                    <div style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--warn)' }}>
                      Caller-Saved (Volatile / Scratch)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.12rem' }}>
                      Includes argument &amp; return registers (x86-64 <code>rax, rdi, rsi...</code> / ARM64{' '}
                      <code>x0–x15</code>). <code>helper()</code> may freely overwrite them; if{' '}
                      <code>main()</code> still needs a value afterward, <strong>main() saves it on the
                      stack first</strong>.
                    </div>
                  </div>

                  <div style={{ padding: '0.5rem 0.65rem', borderRadius: 6, background: 'var(--ok-soft)', border: '1px solid var(--ok-border)' }}>
                    <div style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--ok)' }}>
                      Callee-Saved (Non-Volatile / Preserved)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.12rem' }}>
                      Guaranteed unchanged when <code>helper()</code> returns (x86-64{' '}
                      <code>rbx, rbp, r12–r15</code> / ARM64 <code>x19–x28</code>). If <code>helper()</code>{' '}
                      uses one, <strong>helper() pushes it onto the stack and restores it before RET</strong>.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Call Stack', 'Stack Pointer (SP)', 'CALL', 'RET', 'ABI', 'caller-saved', 'callee-saved'],
          notes: (
            <>
              <p>
                <strong>How <code>CALL</code> and <code>RET</code> work in hardware:</strong> Because a function
                like <code>helper()</code> can be called from 50 different call sites, it cannot hard-code where
                to jump back! When <code>main()</code> executes <code>CALL helper</code>, hardware saves the next
                instruction’s address (<code>PC + 4</code>, the <strong>return address</strong>) onto the{' '}
                <strong>Call Stack</strong> (decrementing the dedicated <strong>Stack Pointer</strong> register{' '}
                <code>SP</code> — or placing it in the Link Register <code>LR</code>/<code>x30</code> on ARM64
                for leaf calls) and sets <code>PC</code> to <code>helper</code>. When <code>helper()</code>{' '}
                finishes, <code>RET</code> restores <code>SP</code> and loads that saved return address back into{' '}
                <code>PC</code>!
              </p>
              <p>
                <strong>Why split registers into caller-saved and callee-saved instead of picking just one?</strong>{' '}
                It is a classic compiler optimization:
              </p>
              <ul>
                <li>
                  Small <strong>“leaf” functions</strong> (functions that call no other functions) simply use{' '}
                  <strong>caller-saved</strong> scratch registers and return immediately —{' '}
                  <strong>zero stack pushes or pops</strong>!
                </li>
                <li>
                  Variables that must stay alive across a loop full of function calls are placed in{' '}
                  <strong>callee-saved</strong> registers so the caller doesn’t have to save and reload them
                  around every single call.
                </li>
              </ul>
              <Callout kind="invariant" title="ABI = ISA + Operating System Convention">
                An <strong>ABI (Application Binary Interface)</strong> depends on <em>both</em> the CPU ISA and
                the OS: Linux and macOS on x86-64 follow the <strong>System V AMD64 ABI</strong> (first 6 integer
                args in <code>rdi, rsi, rdx, rcx, r8, r9</code>), whereas Windows x86-64 uses the{' '}
                <strong>Microsoft x64 ABI</strong> (first 4 integer args in <code>rcx, rdx, r8, r9</code>). That
                is one reason you cannot link a Windows DLL directly into a Linux binary even on the exact same
                x86-64 processor!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'System V Application Binary Interface — AMD64 Architecture Processor Supplement',
              note: 'Defines register usage, stack alignment, and calling conventions on Linux/BSD/macOS x86-64.',
            },
          ],
        },
        {
          id: 'memory-layout-endianness-alignment',
          title: 'Memory Data Layout: Endianness & Struct Alignment',
          subtitle:
            'Storing multi-byte numbers and structs in byte-addressed RAM requires two rules: byte order (endianness) and address boundaries (alignment).',
          tag: 'Memory Layout',
          fragments: 1,
          takeaway:
            'Modern CPUs store multi-byte values Little-Endian (LSB first) while networks use Big-Endian (MSB first), and compilers insert padding bytes so fields sit on natural address multiples.',
          visual: (
            <div className="lab-grid-2">
              {/* Left: Endianness */}
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: 0, color: 'var(--accent)' }}>
                    1. Little-Endian vs. Big-Endian Byte Order
                  </div>
                  <EndiannessSvg />
                </div>
              </Fragment>

              {/* Right: Data Alignment & Struct Padding */}
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: 0, color: 'var(--teal)' }}>
                    2. Data Alignment &amp; Hidden Struct Padding
                  </div>
                  <StructAlignmentSvg />
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Little-Endian', 'Big-Endian', 'MSB', 'LSB', 'htons()', 'Data Alignment', 'Struct Padding'],
          notes: (
            <>
              <p>
                <strong>Byte Order (Endianness):</strong> Because RAM is addressed 1 byte at a time, storing a
                4-byte integer like <code>0x12345678</code> requires deciding whether the{' '}
                <strong>Least Significant Byte (LSB = <code>0x78</code>)</strong> or the{' '}
                <strong>Most Significant Byte (MSB = <code>0x12</code>)</strong> sits at the lowest memory
                address. Virtually all modern CPUs (x86-64, ARM64 default, RISC-V) use{' '}
                <strong>Little-Endian</strong> (LSB first), whereas Internet headers (IPv4, TCP, UDP) specify{' '}
                <strong>Big-Endian (“network byte order”)</strong>.
              </p>
              <Callout kind="pitfall" title="Endianness Bugs on the Wire & Zero-Copy Serialization">
                <p style={{ margin: '0 0 0.4rem' }}>
                  If you copy a 16-bit TCP port number <code>80</code> (<code>0x0050</code>) directly from
                  Little-Endian RAM into a packet without calling <code>htons()</code>{' '}
                  (<strong>host-to-network-short</strong>; 32-bit companion is <code>htonl()</code> ={' '}
                  <em>host-to-network-long</em>), routers read the bytes reversed as <code>0x5000</code> (port{' '}
                  <strong>20480</strong>)!
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Production formats:</strong> On-disk <strong>database page headers</strong>{' '}
                  (PostgreSQL, SQLite) and wire protocols explicitly fix byte order so backups migrate safely
                  across architectures. Modern <strong>zero-copy serialization</strong> libraries like{' '}
                  <strong>FlatBuffers</strong> and <strong>Cap’n Proto</strong> intentionally standardize on
                  Little-Endian + strict alignment on the wire so x86-64/ARM64 servers can cast a received buffer
                  straight into a struct with zero parsing or copying (whereas <strong>Protobuf</strong> uses
                  compact variable-length varints and explicit Little-Endian <code>fixed32</code>/<code>fixed64</code>).
                </p>
              </Callout>
              <p>
                <strong>Why compilers pad structs:</strong> Hardware memory buses and CPU caches fetch aligned
                4- or 8-byte chunks cleanly in one cycle; an unaligned 8-byte integer straddling a cache-line or
                bus boundary forces two memory reads (or even traps with a hardware fault on strict-alignment
                architectures). Sorting struct fields from <strong>largest to smallest</strong> in C, Go, or Rust
                can shrink hot in-memory arrays by 25–50% — immediately packing more records into L1/L2 caches
                (Chapter 6)!
              </p>
              <Callout kind="production" title="Inspect Real ELF Padding & ABI Layout: pahole, objdump & readelf">
                Never guess struct padding from source declarations — inspect the compiled binary directly:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <code>pahole -C &lt;StructName&gt; &lt;binary&gt;</code> (from <code>dwarves</code>, built with <code>-g</code>) — prints exact byte offsets, hidden compiler holes, and 64-byte cache-line boundaries inside every C/C++/Rust struct.
                  </li>
                  <li>
                    <code>objdump -d &lt;binary&gt;</code> &amp; <code>readelf -A &lt;binary&gt;</code> — verify emitted machine encodings (CISC vs. RISC instructions) and ELF architecture/ABI attributes.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On Holy Wars and a Plea for Peace (IEN 137)',
              authors: 'Danny Cohen',
              year: 1980,
              note: 'Coined the terms “Big-Endian” and “Little-Endian” (borrowed from Gulliver’s Travels).',
            },
          ],
        },
        {
          id: 'risc-cisc-uops-check',
          title: 'Quick Check: ISA vs. Microarchitecture & CISC μops',
          subtitle: 'Verify how modern x86-64 and ARM64 CPUs separate external ISA contracts from internal execution.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A compiler emits a single 4-byte x86-64 instruction (ADD qword ptr [rax], 5) to increment an integer in memory, whereas an ARM64 compiler emits three 4-byte instructions (LOAD, ADD, STORE) for the exact same C line (*p += 5)."
              prompt="Which statement best explains what happens inside modern x86-64 and ARM64 processors?"
              options={[
                {
                  id: 'a',
                  label: 'x86-64 is always 3× faster because its smaller IC lets every instruction finish in 1 cycle',
                  detail: 'Complex memory-register instructions ignore DRAM latency and execute in 1 cycle',
                },
                {
                  id: 'b',
                  label: 'x86-64 cracks its CISC instruction into 3 fixed μops; ARM64 decodes its 3 4-B instructions directly',
                  detail: 'External ISA encoding differs, but both execute similar fixed internal operations in the back-end',
                },
                {
                  id: 'c',
                  label: 'Changing the internal microarchitecture (e.g., wider decode) requires recompiling all existing binaries',
                  detail: 'Binaries hard-code internal transistor pipelines rather than the ISA',
                },
                {
                  id: 'd',
                  label: 'ARM64 variable-length instructions (1–15 B) make ARM64 front-end decoders more power-hungry than x86-64',
                  detail: 'RISC uses variable-length encoding while CISC uses fixed 32-bit words',
                },
              ]}
              correctId="b"
              explanation="Modern x86-64 CPUs preserve backward binary compatibility at the ISA boundary by cracking variable-length (1–15 B) CISC instructions into fixed-format internal micro-ops (μops) in the front-end — so ADD [rax], 5 still runs load, add, and store μops in the back-end. Meanwhile, ARM64’s fixed 4-byte words let the front-end locate and decode many instructions in parallel with far less power, and the ISA contract lets microarchitectures evolve without recompiling binaries."
            />
          ),
          terms: ['ISA', 'Microarchitecture', 'RISC', 'CISC', 'micro-ops (μops)'],
          notes: (
            <p>
              Remember the Iron Law connection from Topic 1.2: fewer instructions (<code>IC</code>) on CISC does
              not automatically beat RISC if each CISC instruction expands into multiple μops (higher{' '}
              <code>CPI</code>) or burns front-end power!
            </p>
          ),
        },
        {
          id: 'isa-abi-check',
          title: 'Quick Check: Call Stack, Calling Conventions & Byte Order',
          subtitle: 'Verify your grasp of how hardware contracts, stacks, and byte layouts behave in practice.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A little-endian ARM64 server stores the 32-bit hexadecimal integer 0x01020304 starting at RAM address 0x2000. Meanwhile, a compiler compiles a tiny leaf function add_one(x) that calls no other functions."
              prompt="Which pair of statements is TRUE?"
              options={[
                {
                  id: 'a',
                  label: 'RAM[0x2000] holds 0x01 (MSB), and add_one(x) must dump every register to the stack before returning',
                  detail: 'ARM64 stores MSB first and requires full register dumps on every call',
                },
                {
                  id: 'b',
                  label: 'RAM[0x2000] holds 0x04 (LSB), and ARM64 instructions vary from 1 to 15 bytes just like x86-64',
                  detail: 'All 64-bit CPUs use variable-length instruction encoding',
                },
                {
                  id: 'c',
                  label: 'RAM[0x2000] holds 0x04 (LSB), and add_one(x) uses caller-saved scratch registers to skip stack saves',
                  detail: 'Little-endian puts LSB at the lowest address; leaf functions use volatile registers for free',
                },
                {
                  id: 'd',
                  label: 'RAM[0x2000] holds 0x01 (MSB), because all 64-bit server processors enforce Big-Endian byte order',
                  detail: 'Only 8-bit microcontrollers use Little-Endian',
                },
              ]}
              correctId="c"
              explanation="In Little-Endian memory (the default on x86-64, ARM64, and RISC-V), the Least Significant Byte (0x04) sits at the lowest address (0x2000), followed by 0x03, 0x02, and 0x01 (MSB) at 0x2003. And in ABI calling conventions, a leaf function like add_one(x) can freely use caller-saved (volatile) registers without pushing or popping anything on the call stack — saving cycles on every call."
            />
          ),
          terms: ['Little-Endian', 'LSB', 'MSB', 'Call Stack', 'caller-saved', 'ARM64', 'ABI'],
          notes: (
            <p>
              With the stored-program cycle (1.1), quantitative performance &amp; power laws (1.2), and the
              ISA/ABI contract (1.3) firmly in place, we are ready for <strong>Chapter 2</strong> (Computer
              Arithmetic Hardware &amp; Microcoded Control Datapaths) and <strong>Chapter 3</strong>: opening up
              the processor core to see how <strong>pipelining</strong> overlaps Fetch, Decode, and Execute!
            </p>
          ),
        },
      ],
    },
  ],
};
