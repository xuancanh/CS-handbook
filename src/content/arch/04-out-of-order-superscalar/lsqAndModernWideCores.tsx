import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Fragment, MathFormula, MetricChart, SequenceDiagram } from '@/primitives';

function LsqBasicsSvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Why memory aliasing breaks register renaming, how stores split into STA address and STD data micro-ops, and concrete Store Queue and Load Queue table fields"
    >
      <defs>
        <marker id="lsqBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="lsqWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top Left: Why Register Renaming Fails for Memory */}
      <rect x="12" y="10" width="398" height="108" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        1. Why Register Renaming Cannot Solve Memory Aliasing
      </text>
      <rect x="26" y="39" width="176" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="114" y="55" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        I0: ST [R8], R9
      </text>
      <rect x="220" y="39" width="176" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="308" y="55" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        I1: LD R2, [R3]
      </text>
      <text x="26" y="81" fontSize="9" fill="var(--text-secondary)">
        • At Decode, R8 and R3 are DIFFERENT register names — RAT sees zero conflict!
      </text>
      <text x="26" y="96" fontSize="9" fill="var(--text-secondary)">
        • Yet at runtime, R8 and R3 might hold the <tspan fontWeight="700" fill="var(--danger)">same physical address (0x4040)</tspan>!
      </text>
      <text x="26" y="110" fontSize="8.8" fill="var(--text-muted)">
        → Hardware must track memory ordering dynamically via Store &amp; Load Queues.
      </text>

      {/* Top Right: STA / STD Store Splitting */}
      <rect x="430" y="10" width="398" height="108" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="444" y="29" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        2. Splitting Stores into STA (Address) + STD (Data) µops
      </text>
      <rect x="444" y="42" width="108" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="498" y="58" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        ST [R8], R9
      </text>
      <text x="498" y="71" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        1 ISA store
      </text>
      <path d="M 552 54 L 584 48" fill="none" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#lsqWarn)" />
      <path d="M 552 66 L 584 74" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#lsqBlue)" />

      <rect x="588" y="36" width="226" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="701" y="52" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        STA µop: AGU computes PA([R8]) early!
      </text>
      <rect x="588" y="64" width="226" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="701" y="80" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        STD µop: waits for R9 value independently
      </text>
      <text x="444" y="106" fontSize="8.7" fill="var(--text-secondary)">
        Decoupling lets STA prove non-aliasing to younger loads even while R9 is slow!
      </text>

      {/* Bottom Left: Store Queue Table */}
      <rect x="12" y="130" width="446" height="124" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="26" y="149" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        3. Store Queue (SQ) — Buffers Uncommitted Stores (FIFO)
      </text>
      <rect x="22" y="158" width="426" height="19" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="32" y="171" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">SQ#</text>
      <text x="74" y="171" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">Phys Addr (PA)</text>
      <text x="174" y="171" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">Data</text>
      <text x="236" y="171" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">AddrRdy</text>
      <text x="296" y="171" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">DataRdy</text>
      <text x="360" y="171" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">Committed?</text>

      <rect x="22" y="181" width="426" height="22" rx="3" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="32" y="195" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">SQ[0]</text>
      <text x="74" y="195" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">0x4010 (8B)</text>
      <text x="174" y="195" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">0x002A</text>
      <text x="252" y="195" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">1</text>
      <text x="312" y="195" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">1</text>
      <text x="360" y="195" fontSize="8.3" fontWeight="700" fill="var(--ok)">Yes → Drain L1D</text>

      <rect x="22" y="207" width="426" height="22" rx="3" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="32" y="221" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">SQ[1]</text>
      <text x="74" y="221" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">pending (R8)</text>
      <text x="174" y="221" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">0x0064</text>
      <text x="252" y="221" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">0</text>
      <text x="312" y="221" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">1</text>
      <text x="360" y="221" fontSize="8.3" fontWeight="700" fill="var(--warn)">No (Speculative)</text>

      <text x="26" y="245" fontSize="8.4" fill="var(--text-muted)">
        Stores NEVER touch L1D until Committed = Yes at ROB Head!
      </text>

      {/* Bottom Right: Load Queue Table */}
      <rect x="472" y="130" width="356" height="124" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="486" y="149" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        4. Load Queue (LQ) — Tracks In-Flight Loads
      </text>
      <rect x="482" y="158" width="336" height="19" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="492" y="171" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">LQ#</text>
      <text x="536" y="171" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">Phys Addr (PA)</text>
      <text x="634" y="171" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">Older SQ</text>
      <text x="700" y="171" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">Status</text>

      <rect x="482" y="181" width="336" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="492" y="195" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">LQ[4]</text>
      <text x="536" y="195" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">0x4040 (8B)</text>
      <text x="640" y="195" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">≤ SQ[1]</text>
      <text x="700" y="195" fontSize="8.3" fontWeight="700" fill="var(--accent)">Speculated early!</text>

      <rect x="482" y="207" width="336" height="22" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="492" y="221" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">LQ[5]</text>
      <text x="536" y="221" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0x4010 (8B)</text>
      <text x="640" y="221" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">≤ SQ[1]</text>
      <text x="700" y="221" fontSize="8.3" fontWeight="700" fill="var(--ok)">Forwards SQ[0]!</text>

      <text x="486" y="245" fontSize="8.4" fill="var(--text-muted)">
        Tracks exact age vs. SQ so loads forward or detect collisions!
      </text>
    </svg>
  );
}

function Stlf4kAliasingSvg() {
  return (
    <svg
      viewBox="0 0 900 208"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Side-by-side comparison of fast-path Store-to-Load Forwarding, Partial-Overlap STLF failure requiring L1D drain, and 4 KiB page-offset aliasing replay"
    >
      <defs>
        <marker id="stlfOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="stlfWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="stlfDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Column 1: Clean STLF */}
      <rect x="8" y="8" width="284" height="192" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="150" y="27" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        A. Clean STLF (~4–5 cycles)
      </text>
      <rect x="20" y="38" width="260" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="150" y="53" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        SQ[1]: ST [p+0..p+7] (64b packed)
      </text>
      <text x="150" y="67" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        1 Store Queue entry covers all 8 bytes!
      </text>
      <path d="M 150 74 L 150 96" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#stlfOk)" />
      <rect x="20" y="98" width="260" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="150" y="113" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        LQ[5]: LD [p+0..p+7] (64b)
      </text>
      <text x="150" y="127" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Direct SQ → Load forward (Zero L1D wait!)
      </text>
      <rect x="20" y="144" width="260" height="46" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="150" y="161" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        store.addr ≤ load.addr &amp;&amp; load.end ≤ store.end
      </text>
      <text x="150" y="178" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Pack narrow writes into 1 64-bit store for fast STLF!
      </text>

      {/* Column 2: Partial-Overlap STLF Failure */}
      <rect x="308" y="8" width="284" height="192" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="450" y="27" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        B. Partial-Overlap Fail (~12–20c!)
      </text>
      <rect x="320" y="38" width="124" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="382" y="53" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        SQ[1]: ST [p+0]
      </text>
      <text x="382" y="67" textAnchor="middle" fontSize="8" fill="var(--warn)">
        32-bit (bytes 0..3)
      </text>
      <rect x="456" y="38" width="124" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="518" y="53" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        SQ[2]: ST [p+4]
      </text>
      <text x="518" y="67" textAnchor="middle" fontSize="8" fill="var(--warn)">
        32-bit (bytes 4..7)
      </text>
      <path d="M 382 74 L 430 96" fill="none" stroke="var(--warn)" strokeWidth="2" strokeDasharray="3 2" markerEnd="url(#stlfWarn)" />
      <path d="M 518 74 L 470 96" fill="none" stroke="var(--warn)" strokeWidth="2" strokeDasharray="3 2" markerEnd="url(#stlfWarn)" />
      <rect x="320" y="98" width="260" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="450" y="113" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        LQ[5]: LD [p+0..p+7] (64b!)
      </text>
      <text x="450" y="127" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        Spans 2 SQ rows → STLF blocked!
      </text>
      <rect x="320" y="144" width="260" height="46" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="450" y="160" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">
        Must stall for ROB commit + L1D drain!
      </text>
      <text x="450" y="177" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        perf: LD_BLOCKS.STORE_FORWARD
      </text>

      {/* Column 3: 4 KiB Aliasing False Dependency */}
      <rect x="608" y="8" width="284" height="192" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="750" y="27" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        C. 4 KiB Aliasing (~5–10c Replay!)
      </text>
      <rect x="620" y="38" width="260" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="750" y="53" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        SQ[1]: ST [0x5555_2040] (dst[i])
      </text>
      <text x="750" y="67" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Low 12 bits VA[11:0] = 0x040 !!
      </text>
      <path d="M 750 74 L 750 96" fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="4 3" markerEnd="url(#stlfDanger)" />
      <rect x="620" y="98" width="260" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="750" y="113" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        LQ[5]: LD [0x5555_1040] (src[i])
      </text>
      <text x="750" y="127" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Same VA[11:0] = 0x040 (4096 B apart!)
      </text>
      <rect x="620" y="144" width="260" height="46" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="750" y="160" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">
        False SQ hit → stalls, checks PA, REPLAYS!
      </text>
      <text x="750" y="177" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        perf: LD_BLOCKS_PARTIAL.ADDRESS_ALIAS
      </text>
    </svg>
  );
}

function FrontendDecodeSvg() {
  return (
    <svg
      viewBox="0 0 840 245"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="CISC micro-op cracking and macro-op fusion plus comparison of fixed-width ARM64 8-to-10-wide direct decode versus variable-length x86-64 decode accelerated by a micro-op cache"
    >
      <defs>
        <marker id="feOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="feBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top Strip: What are µops & Macro-Op Fusion? */}
      <rect x="12" y="8" width="816" height="82" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="26" y="27" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        1. Frontend Translation: Cracking Complex Instructions into µops &amp; Fusing Common Pairs
      </text>

      {/* Cracking */}
      <rect x="26" y="36" width="136" height="42" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="94" y="53" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        ADD [RDI], RAX
      </text>
      <text x="94" y="68" textAnchor="middle" fontSize="8" fill="var(--warn)">
        1 complex x86 instr
      </text>
      <path d="M 162 57 L 190 57" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#feBlue)" />
      <rect x="194" y="36" width="212" height="42" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="300" y="52" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        µop1: LD · µop2: ADD · µop3: ST
      </text>
      <text x="300" y="68" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Uniform RISC-like internal micro-ops!
      </text>

      {/* Macro-Op Fusion */}
      <rect x="434" y="36" width="150" height="42" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="509" y="53" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        CMP RAX, RBX + JNE
      </text>
      <text x="509" y="68" textAnchor="middle" fontSize="8" fill="var(--ok)">
        2 ISA loop instructions
      </text>
      <path d="M 584 57 L 612 57" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#feOk)" />
      <rect x="616" y="36" width="198" height="42" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="715" y="53" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        1 Fused CMP+JNE µop!
      </text>
      <text x="715" y="68" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Macro-Op Fusion saves ROB &amp; IQ slots
      </text>

      {/* Bottom Left: ARM64 */}
      <rect x="12" y="102" width="398" height="134" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="211" y="122" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2A. Fixed-Width 32-Bit ISA (Apple M-Series ARM64)
      </text>
      <rect x="26" y="134" width="370" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={i}>
          <rect x={31 + i * 45} y="138" width="41" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--ok)" />
          <text x={51 + i * 45} y="152" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
            4B #{i}
          </text>
        </g>
      ))}
      <text x="211" y="182" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Instruction k ALWAYS starts at byte offset 4 × k → trivial parallel slicing!
      </text>
      <text x="211" y="200" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--ok)">
        8–10-wide direct decode from 192 KiB L1I · Zero µop cache needed!
      </text>
      <text x="211" y="218" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Frees silicon &amp; power budget for ~630+ entry ROB and huge PRF
      </text>

      {/* Bottom Right: x86-64 */}
      <rect x="430" y="102" width="398" height="134" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="629" y="122" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        2B. Variable-Length 1–15B ISA (AMD Zen 5 / Intel Lion Cove)
      </text>
      <rect x="444" y="134" width="370" height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <rect x="448" y="138" width="22" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="459" y="151" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">1B</text>
      <rect x="474" y="138" width="76" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="512" y="151" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">7B (prefix+off)</text>
      <rect x="554" y="138" width="32" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="570" y="151" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">3B</text>
      <rect x="590" y="138" width="112" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="646" y="151" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">11B (vector SIMD)</text>
      <rect x="706" y="138" width="46" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="729" y="151" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">4B</text>
      <rect x="756" y="138" width="54" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="783" y="151" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">5B</text>

      <text x="629" y="182" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Boundaries unknown until decoded → serial length-decoder bottleneck!
      </text>
      <text x="629" y="200" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--accent)">
        Solution: µop Cache (DSB / Op Cache) feeds 6–12 decoded µops/cycle!
      </text>
      <text x="629" y="218" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        ~80–90% hot-loop hit rate · powers down legacy x86 decoders &amp; cuts latency
      </text>
    </svg>
  );
}

function PortContentionSvg() {
  return (
    <svg
      viewBox="0 0 840 120"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Execution port balance showing how port contention on specialized Multiply or Load AGU ports limits IPC even when ALU ports are idle"
    >
      <rect x="8" y="6" width="824" height="108" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="25" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Execution Port Balance: Why Wide ROBs Still Hit Port Contention (Example: 100% Multiply / Load-Heavy Loop)
      </text>

      {[
        { x: 24, w: 185, name: 'ALU Ports (4–6 ports)', util: '22% busy (idle!)', pct: 0.22, color: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' },
        { x: 224, w: 185, name: 'Load AGU Ports (2–3 ports)', util: '98% SATURATED!', pct: 0.98, color: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' },
        { x: 424, w: 185, name: 'MUL / DIV Port (1–2 ports)', util: '95% SATURATED!', pct: 0.95, color: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' },
        { x: 624, w: 192, name: 'FP / Vector FMA (2–4 ports)', util: '35% busy', pct: 0.35, color: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
      ].map((p) => (
        <g key={p.name}>
          <rect x={p.x} y="36" width={p.w} height="64" rx="6" fill={p.bg} stroke={p.bd} />
          <text x={p.x + 10} y="53" fontSize="8.8" fontWeight="700" fill={p.color}>
            {p.name}
          </text>
          <rect x={p.x + 10} y="62" width={p.w - 20} height="12" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
          <rect x={p.x + 10} y="62" width={(p.w - 20) * p.pct} height="12" rx="3" fill={p.color} />
          <text x={p.x + 10} y="90" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill={p.color}>
            {p.util}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SmtResourceSharingSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Simultaneous Multithreading (SMT) core showing replicated per-thread state, statically partitioned queues, and dynamically shared execution ports and caches causing noisy-neighbor contention"
    >
      {/* Thread Headers */}
      <rect x="12" y="10" width="398" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="211" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Hardware Thread 0 (vCPU A — Latency-Sensitive Service)
      </text>

      <rect x="430" y="10" width="398" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="629" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Hardware Thread 1 (vCPU B — Noisy-Neighbor Batch Job)
      </text>

      {/* Tier 1: Replicated per Thread */}
      <rect x="12" y="48" width="816" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.3" />
      <text x="26" y="65" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        1. Replicated per Thread (Zero Contention)
      </text>
      <rect x="26" y="72" width="374" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="213" y="86" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        PC · Arch State · Front-End RAT · R-RAT · Return Stack (T0)
      </text>
      <rect x="440" y="72" width="374" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="627" y="86" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        PC · Arch State · Front-End RAT · R-RAT · Return Stack (T1)
      </text>

      {/* Tier 2: Statically Partitioned / Watermarked */}
      <rect x="12" y="110" width="816" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.3" />
      <text x="26" y="127" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        2. Statically Partitioned or Watermarked (50% Window Capacity When Both Active!)
      </text>
      <rect x="26" y="135" width="388" height="21" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="220" y="149" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
        T0 Half: ROB (½) · Load Queue (½) · Store Queue (½)
      </text>
      <rect x="426" y="135" width="388" height="21" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="620" y="149" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
        T1 Half: ROB (½) · Load Queue (½) · Store Queue (½)
      </text>

      {/* Tier 3: Dynamically Shared (Noisy Neighbor!) */}
      <rect x="12" y="174" width="816" height="64" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="26" y="192" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        3. Dynamically Shared Competitive Pool (Primary Source of Cloud p99 Tail-Latency Spikes &amp; MDS Leaks!)
      </text>
      {[
        { x: 26, w: 186, title: 'Execution Ports', sub: 'ALUs · FMA · AGUs' },
        { x: 224, w: 186, title: 'Issue Queues & PRF', sub: 'Dynamic slot theft' },
        { x: 422, w: 186, title: 'L1I / L1D & µop Cache', sub: 'Cross-thread eviction' },
        { x: 620, w: 194, title: 'L1D MSHRs (Fill Buffers)', sub: 'MLP starvation + MDS' },
      ].map((box) => (
        <g key={box.title}>
          <rect x={box.x} y="200" width={box.w} height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
          <text x={box.x + box.w / 2} y="213" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
            {box.title}
          </text>
          <text x={box.x + box.w / 2} y="225" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {box.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const lsqAndModernWideCoresTopic: Topic = {
  id: 'lsq-and-modern-wide-cores',
  number: '5.3',
  title: 'Load/Store Queues & Modern Wide Superscalar Silicon',
  summary:
    'Out-of-order memory execution via Load/Store Queues, speculative memory disambiguation, Store-to-Load Forwarding, partial-overlap & 4 KiB aliasing stalls, µop caches, flagship wide cores, Memory-Level Parallelism, SMT contention, and Top-Down perf diagnostics.',
  status: 'ready',
  sections: [
    {
      id: 'lsq-and-store-forwarding',
      number: '5.3.1',
      title: 'Load/Store Queues, Memory Disambiguation & Store-to-Load Forwarding',
      depth: 'internals',
      summary:
        'Why memory dependencies cannot be renamed at Decode like registers, concrete Store Queue / Load Queue mechanics, Store Sets, and how partial-overlap STLF failures and 4 KiB aliasing silently throttle HFT and serialization loops.',
      prerequisites: [
        'Section 5.2.1 (Tomasulo + Reorder Buffer)',
        'Chapter 1 & 3 (Cache Basics & Pipeline Memory Access)',
      ],
      terms: [
        'Load Queue',
        'Store Queue',
        'LSQ',
        'STA',
        'STD',
        'memory disambiguation',
        'Store Sets',
        'memory-order machine clear',
        'Store-to-Load Forwarding',
        'STLF',
        '4K aliasing',
        'partial overlap',
      ],
      slides: [
        {
          id: 'memory-renaming-and-lsq-basics',
          title: 'Why Memory Breaks Register Renaming: Store Queue & Load Queue Basics',
          subtitle:
            'Register indices (R1) are fixed in instruction bits at Decode, whereas memory addresses ([R8], [R3]) are unknown until execution. The Load/Store Queue tracks memory ordering dynamically.',
          tag: 'Memory Foundations',
          takeaway:
            'Stores split into STA (address) + STD (data) µops and sit in the Store Queue until ROB commit; younger loads check older SQ entries for forwarding or collisions.',
          visual: <LsqBasicsSvg />,
          terms: ['Load Queue', 'Store Queue', 'LSQ', 'STA', 'STD', 'AGU', 'Physical Address'],
          notes: (
            <>
              <p>
                Hardware register renaming (Section 5.1) completely eliminates false register dependencies at
                Decode because register IDs (<code>R0..R15</code>) are constants inside the instruction encoding.
                Memory operations break that guarantee:
              </p>
              <ul>
                <li>
                  <strong>Runtime Pointer Aliasing:</strong> Look at <code>I0: ST [R8], R9</code> followed by{' '}
                  <code>I1: LD R2, [R3]</code>. At Decode, hardware has no idea whether <code>R8</code> and{' '}
                  <code>R3</code> evaluate to different addresses (independent!) or the exact same{' '}
                  <strong>Physical Address (PA)</strong> (a true memory RAW dependency!).
                </li>
                <li>
                  <strong>STA + STD µop Splitting:</strong> Modern cores crack every store instruction into two
                  micro-operations: <strong>STA (Store Address)</strong>, which runs on an{' '}
                  <strong>Address Generation Unit (AGU)</strong> as soon as base register <code>R8</code> is
                  ready, and <strong>STD (Store Data)</strong>, which delivers <code>R9</code>’s value into the
                  Store Queue entry independently. That way, even if <code>R9</code> comes from a slow divide,
                  the store’s address resolves early and proves to younger loads that they do not alias!
                </li>
                <li>
                  <strong>Why Stores Wait in the Store Queue Until Commit:</strong> Speculative stores{' '}
                  <strong>never</strong> write into the <strong>Level-1 Data Cache (L1D)</strong>. If an older
                  branch later mispredicted or an older load faulted, another CPU core might already have read
                  that speculative cache line over multi-core cache coherence (covered in Ch. 7) — making
                  rollback impossible! Instead, every uncommitted store sits safely in the{' '}
                  <strong>Store Queue (SQ)</strong> until it retires at the ROB head.
                </li>
                <li>
                  <strong>Store-to-Load Forwarding (STLF) Preview:</strong> Because uncommitted stores sit in the
                  SQ instead of L1D, any younger load that reads an address recently written by an older
                  in-flight store must pull its data directly from the SQ — a mechanism called{' '}
                  <strong>Store-to-Load Forwarding (STLF)</strong>!
                </li>
              </ul>
              <Callout kind="pitfall" title="x86 Split-Lock Detection Cliff (split_lock_detect) on Multi-Tenant Hosts">
                An unaligned x86 <code>LOCK</code> instruction crossing a 64-byte cache-line boundary forces the CPU to
                issue a <strong>bus lock</strong> — stalling the entire memory controller for <strong>~1,000+ cycles
                across every core on the socket</strong>! Since Linux 5.19+, default{' '}
                <code>split_lock_detect=warn</code> detects split locks and injects artificial{' '}
                <strong>10 ms sleeps</strong> (plus <code>dmesg</code> warnings) to protect noisy-neighbor tenants
                (or kills/ratelimits under <code>fatal</code> / <code>ratelimit:N</code>). Audit offending binaries
                with <code>perf stat -e sq_misc.split_lock</code> and fix packed-struct atomics!
              </Callout>
            </>
          ),
        },
        {
          id: 'lsq-and-memory-disambiguation',
          title: 'The Load/Store Queue (LSQ) & Speculative Memory Disambiguation',
          subtitle:
            'Waiting for every older store address to resolve would cripple IPC. Instead, hardware speculatively executes younger loads early and replays only on a rare address collision.',
          tag: 'Memory Internals',
          takeaway:
            'Loads speculatively leapfrog unknown-address older stores using Store-Set prediction, snooping the Load Queue when store addresses resolve and replaying only on a true collision.',
          visual: (
            <SequenceDiagram
              title="Speculative Load Execution & Memory-Order Violation Detection in the LSQ"
              actors={[
                { id: 'disp', label: 'Dispatch', sublabel: 'In-Order Allocation' },
                { id: 'sq', label: 'Store Queue (SQ)', sublabel: 'Holds Uncommitted Stores' },
                { id: 'lq', label: 'Load Queue (LQ)', sublabel: 'Tracks Speculative Loads' },
                { id: 'l1d', label: 'L1D Cache', sublabel: 'Committed Memory Only' },
              ]}
              steps={[
                {
                  from: 'disp',
                  to: 'sq',
                  label: 'Allocate SQ[1] for older ST [R8], R9 (R8 not ready!)',
                  detail:
                    'At Dispatch, hardware allocates SQ[1] in program order so the core remembers its exact age relative to all younger loads, even though base register R8 is still waiting on an older load.',
                  cost: 'In-order age tag',
                },
                {
                  from: 'disp',
                  to: 'lq',
                  label: 'Allocate LQ[4] for younger LD R2, [R3] (R3 ready!)',
                  detail:
                    'Younger load allocates LQ[4] with a pointer to its youngest older store (SQ[1]). Waiting conservatively for R8 would stall the load for 20+ cycles!',
                  cost: 'Store-Set check',
                },
                {
                  from: 'lq',
                  to: 'l1d',
                  label: 'Speculative Disambiguation: fire LD [R3] early!',
                  detail:
                    'Because the Store-Set predictor has no conflict history for this PC pair, LQ[4] speculatively issues LD [R3] to L1D ahead of unresolved SQ[1], returning data in 4 cycles!',
                  cost: '~4 cycles L1 hit',
                },
                {
                  from: 'sq',
                  to: 'lq',
                  label: 'Later: ST [R8] AGU resolves → parallel CAM search on LQ',
                  detail:
                    'When R8 finally arrives, SQ[1]’s Address Generation Unit (AGU) computes its Physical Address (PA) and runs an associative Content-Addressable Memory (CAM) snoop across ALL younger Load Queue entries.',
                  cost: '1-cycle LQ CAM',
                },
                {
                  from: 'lq',
                  to: 'disp',
                  label: 'If PA(R8) == PA(R3): Memory-Order Machine Clear!',
                  detail:
                    '99%+ of the time addresses differ (massive speedup!). In the rare case PA(R8) == PA(R3), LQ[4] read stale data — hardware flushes the load and everything younger (~15–20 cycle nuke) and trains the Store-Set predictor so next iteration waits cleanly!',
                  kind: 'fault',
                  cost: '~15–20c if hit',
                },
                {
                  from: 'sq',
                  to: 'l1d',
                  label: 'At ROB Commit: SQ[1] drains committed store to L1D',
                  detail:
                    'Only AFTER SQ[1] retires at the ROB head is it marked committed and drained asynchronously from the Store Buffer into L1D cache.',
                  kind: 'return',
                  cost: 'Post-commit drain',
                },
              ]}
            />
          ),
          terms: ['Load Queue', 'Store Queue', 'LSQ', 'memory disambiguation', 'Store Sets', 'machine clear'],
          notes: (
            <>
              <p>
                Once stores and loads sit in the Store Queue and Load Queue, hardware faces a classic tradeoff:
                stalling every younger load behind every unresolved older store destroys IPC, yet speculating
                blindly causes expensive ~15–20 cycle <strong>memory-order machine clears</strong> (measured on
                Linux via hardware counter <code>perf stat -e machine_clears.memory_ordering</code>) whenever
                stack-spill or pointer-aliasing collisions really occur!
              </p>
              <ul>
                <li>
                  <strong>Store Sets (Chrysos &amp; Emer, ISCA 1998):</strong> Modern Intel, AMD, and Apple cores
                  solve this with a tiny hardware memory-dependence predictor derived from{' '}
                  <strong>Store Sets</strong>: indexed by load/store PCs, it learns which specific load–store
                  pairs actually collide at runtime. Non-aliasing loads fly out of order with zero stall, while
                  known-colliding pairs receive a dynamic scheduling edge so the load waits cleanly for the store!
                </li>
                <li>
                  <strong>Associative Age-Ordered SQ Search:</strong> Every executing load searches all{' '}
                  <strong>older</strong> Store Queue entries via CAM (for Store-to-Load Forwarding); if multiple
                  older stores wrote the same address, an age-ordered priority encoder selects the{' '}
                  <strong>youngest older</strong> match. Conversely, every resolving store searches all{' '}
                  <strong>younger</strong> Load Queue entries for memory-order violations!
                </li>
              </ul>
              <Callout kind="invariant" title="From Store Queue to Weak Memory Ordering — Preview of Ch. 7">
                Notice the final step in the diagram: even <em>after</em> a store commits at the ROB head, it
                stays briefly in the post-commit Store Queue (often called the <strong>Store Buffer</strong>)
                while draining asynchronously into L1D. Meanwhile, younger loads to <em>different</em> addresses
                can already read L1D immediately! That asynchronous drain is the <strong>exact hardware cause</strong>{' '}
                of <strong>x86-TSO Store–Load reordering</strong> — why another core can see a younger load
                happen before an older committed store, and why atomic instructions (<code>LOCK</code>) or{' '}
                <code>MFENCE</code> must stall the core until the Store Buffer drains completely (detailed in Ch. 7)!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Memory Dependence Prediction Using Store Sets',
              authors: 'George Z. Chrysos & Joel S. Emer',
              venue: 'ISCA 25',
              year: 1998,
              note: 'Foundation of modern hardware memory-disambiguation predictors in out-of-order cores.',
            },
          ],
        },
        {
          id: 'store-to-load-forwarding-and-4k-aliasing',
          title: 'Store-to-Load Forwarding, Partial-Overlap & Intel 4 KiB Aliasing',
          subtitle:
            'Two infamous LSQ hazards that quietly burn 5–20 cycles per load in HFT engines, binary serializers, and page-aligned memcpy loops.',
          tag: 'Production Internals',
          takeaway:
            'Fast STLF requires a single older store to cover the load’s byte range; on Intel LSQs, early VA[11:0] matching also triggers 4 KiB aliasing replays!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Stlf4kAliasingSvg />
              <div
                style={{
                  padding: '0.45rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--purple-border)',
                  background: 'var(--purple-soft)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.45,
                }}
              >
                <strong style={{ color: 'var(--purple)' }}>Paging Refresher (Preview of Ch. 6):</strong> OS virtual
                memory translates addresses in <strong>4 KiB (4096 = 2¹² byte) pages</strong> using a fast
                hardware translation cache (<strong>Data TLB / dTLB</strong>). Translation rewrites the upper
                Virtual Page Number bits <code>[47:12]</code> into a Physical Frame Number, while leaving the
                low 12-bit byte offset inside the page <strong>100% unchanged</strong>:{' '}
                <code>VA[11:0] == PA[11:0]</code>!
              </div>
              <BitField
                title="Why 4 KiB Aliasing Happens: Virtual Address Bits Checked by Early Store-Queue Lookup"
                wordWidthLabel="64-bit Virtual Address"
                defaultSelectedId="va-offset"
                segments={[
                  {
                    id: 'va-canon',
                    bits: '63:48',
                    name: 'Sign-Ext (Unused Upper Bits)',
                    value: '16 bits',
                    widthWeight: 1.2,
                    tone: 'default',
                    description: 'Copies bit 47 (canonical sign-extension) because modern x86-64 / ARM64 cores use 48-bit virtual addresses.',
                  },
                  {
                    id: 'va-vpn',
                    bits: '47:12',
                    name: 'Virtual Page Number (Translated by dTLB)',
                    value: '36 bits',
                    widthWeight: 3.4,
                    tone: 'purple',
                    description:
                      'Translated by the dTLB into the Physical Frame Number (PFN). Two distinct virtual pages (0x5555_1040 vs. 0x5555_2040) might even point to the same physical RAM page if mapped twice via mmap() — so hardware cannot trust VPN bits before translation completes!',
                    hardwareEffect: 'Verified ONLY after dTLB returns full PA[51:12].',
                  },
                  {
                    id: 'va-offset',
                    bits: '11:0',
                    name: '4 KiB Page Offset (VA[11:0] == PA[11:0]!)',
                    value: '12 bits (0..4095)',
                    widthWeight: 2.2,
                    tone: 'danger',
                    description:
                      'Identical before and after virtual-to-physical translation! To keep L1 load latency at 4 cycles, the LSQ compares ONLY bits [11:0] immediately upon AGU completion to guess whether an older store matches this load.',
                    hardwareEffect:
                      'If (load_addr - store_addr) % 4096 == 0, bits [11:0] match identically → false STLF stall & ~5–10 cycle replay!',
                  },
                ]}
              />
            </div>
          ),
          terms: [
            'Store-to-Load Forwarding',
            'STLF',
            '4K aliasing',
            'LD_BLOCKS_PARTIAL.ADDRESS_ALIAS',
            'LD_BLOCKS.STORE_FORWARD',
            'partial overlap',
            'MDS',
          ],
          notes: (
            <>
              <p>
                Because uncommitted stores sit in the Store Queue rather than L1D, any younger load reading a
                recently written stack slot, loop accumulator, or ring-buffer header must obtain its value via{' '}
                <strong>Store-to-Load Forwarding (STLF)</strong>. Two subtle hardware rules make STLF a classic
                Staff/Principal performance-debugging frontier:
              </p>
              <ol>
                <li>
                  <strong>4 KiB Address Aliasing (Intel <code>LD_BLOCKS_PARTIAL.ADDRESS_ALIAS</code>):</strong> Because
                  virtual page-offset bits <code>VA[11:0]</code> always equal physical bits <code>PA[11:0]</code>,
                  many Intel x86 LSQs optimize early disambiguation by comparing only the low 12 bits (<code>mod 4096</code>)
                  before full physical tag verification finishes (an Intel microarchitectural trade-off rather than a universal
                  LSQ law across all CPU vendors). Whenever a hot loop writes to{' '}
                  <code>dst[i]</code> and reads from <code>src[i]</code> where{' '}
                  <code>(dst - src) % 4096 == 0</code> — extremely common when both buffers come from{' '}
                  <code>mmap()</code>, <code>posix_memalign(4096, ...)</code>, or 4 KiB-strided columns in a
                  matrix! — every single load suffers a false 4K aliasing hit and replays for{' '}
                  <strong>5–10 wasted cycles</strong>!
                </li>
                <li>
                  <strong>Partial-Overlap STLF Failure (<code>LD_BLOCKS.STORE_FORWARD</code>):</strong> Fast STLF
                  requires a <em>single</em> older store entry in the SQ to <strong>completely contain</strong>{' '}
                  the younger load’s byte range. Suppose a low-latency <strong>FIX binary encoder</strong>{' '}
                  (Financial Information eXchange — a standard market-data / order-entry wire protocol) writes
                  two 32-bit fields (<code>uint32_t</code> at <code>p+0</code> and <code>p+4</code>) and
                  immediately reads back a 64-bit <code>uint64_t</code> at <code>p+0</code> to compute a checksum
                  or push onto a ring buffer. Because the 64-bit load spans <em>two separate</em> SQ entries,
                  STLF fails completely! The load must stall <strong>12–20+ cycles</strong> waiting for both
                  stores to commit at the ROB head and drain all the way into L1D before reloading!
                </li>
              </ol>
              <Callout kind="production" title="Diagnosing & Fixing STLF / 4K Aliasing in Production">
                On Linux x86-64, run{' '}
                <code>perf stat -e ld_blocks_partial.address_alias,ld_blocks.store_forward ./bench</code>. Fixes:
                (1) for 4K aliasing, stagger page-aligned buffer start offsets by 64–256 bytes (or unroll/prefetch
                so loads lead stores cleanly); (2) for STLF failures, pack narrow fields into a single 64-bit
                register write (<code>uint64_t</code>) before storing to memory so subsequent 64-bit loads forward
                in 4–5 cycles!
              </Callout>
              <Callout kind="pitfall" title="Security Side-Channels in Store Queues & Line Fill Buffers (MDS CVEs)">
                Speculative forwarding isn’t just a performance topic — it is a cloud security surface! In the
                2019 <strong>MDS (Microarchitectural Data Sampling)</strong> vulnerabilities, transient
                speculative loads leaked stale bytes across privilege boundaries straight out of the{' '}
                <strong>Store Queue (Fallout)</strong> and <strong>L1D Line Fill Buffers / MSHRs (RIDL,
                ZombieLoad)</strong> before faulting! That is why modern hypervisors and OS kernels execute a
                microcode-patched <code>VERW</code> instruction on kernel/VM transitions to scrub Store Buffers
                and Fill Buffers — and why high-security multi-tenant cloud hosts often disable SMT!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Intel 64 and IA-32 Architectures Optimization Reference Manual',
              authors: 'Intel Corporation',
              note: 'Detailed specification of Store-to-Load Forwarding rules, 4K aliasing (LD_BLOCKS_PARTIAL.ADDRESS_ALIAS), and partial-overlap stalls (LD_BLOCKS.STORE_FORWARD).',
            },
            {
              label: 'ZombieLoad: Cross-Privilege-Boundary Data Sampling',
              authors: 'Michael Schwarz, Moritz Lipp, Daniel Moghimi et al.',
              venue: 'ACM CCS',
              year: 2019,
              note: 'Demonstrates transient data leakage from L1D Line Fill Buffers (MDS) and motivates VERW buffer scrubbing.',
            },
          ],
        },
        {
          id: 'lsq-stlf-check',
          title: 'Retrieval Check: Diagnosing Partial-Overlap STLF vs. 4 KiB Aliasing',
          subtitle: 'Apply your LSQ mental model to distinguish and fix two real production perf-counter regressions.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A high-frequency binary serializer packs two 32-bit header fields (msg_len at buf+0, msg_type at buf+4) and immediately loads a 64-bit word *(uint64_t*)(buf+0) to hash the header. Meanwhile, an image-processing loop copies 4096-byte-aligned src[i] into 4096-byte-aligned dst[i]. Both loops run 3× slower than expected."
              prompt="Which hardware hazard hits each workload, and what is the correct microarchitectural fix?"
              options={[
                {
                  id: 'a',
                  label: 'Both loops suffer Free List exhaustion in Rename → fix with -O3 to cut register pressure',
                  detail: 'Misdiagnoses LSQ forwarding hazards as register-file pressure',
                },
                {
                  id: 'b',
                  label: 'Serializer hits 4K aliasing on buf; copy loop hits Partial-Overlap STLF across pages',
                  detail: 'Swaps the two mechanisms: 4K aliasing requires identical VA[11:0] across pages, while partial overlap is same-address width mismatch',
                },
                {
                  id: 'c',
                  label: 'Serializer hits Partial-Overlap STLF (pack one 64b store); copy hits 4K Aliasing (stagger)',
                  detail: 'Matches exact SQ byte-coverage rules and VA[11:0] early disambiguation hardware',
                },
                {
                  id: 'd',
                  label: 'Insert an MFENCE between every store and load so the Store Queue drains cleanly',
                  detail: 'Draining the Store Buffer on every iteration would make both loops dramatically slower!',
                },
              ]}
              correctId="c"
              explanation="In the serializer, the 64-bit load at buf+0 spans two separate 32-bit Store Queue entries (buf+0 and buf+4), blocking fast STLF and forcing a 12–20 cycle stall until both stores commit and drain to L1D — fixed by combining both 32-bit fields in a register and issuing one 64-bit store! In the copy loop, src[i] and dst[i] are separated by a multiple of 4096 bytes so VA[11:0] collides identically on every iteration, triggering 4 KiB aliasing replays — fixed by offsetting one buffer by 64–256 bytes (or unrolling loads ahead of stores)."
            />
          ),
          terms: ['STLF', 'partial overlap', '4K aliasing', 'LD_BLOCKS.STORE_FORWARD', 'LD_BLOCKS_PARTIAL.ADDRESS_ALIAS'],
          notes: (
            <p>
              Both stalls are completely invisible in high-level C/Rust source code and even in standard CPU flame
              graphs (which just show high time on a single harmless-looking load instruction!). Knowing to run{' '}
              <code>perf stat -e ld_blocks.store_forward,ld_blocks_partial.address_alias</code> immediately exposes
              the exact LSQ bottleneck in seconds.
            </p>
          ),
        },
      ],
    },
    {
      id: 'modern-wide-superscalar-sota',
      number: '5.3.2',
      title: 'Modern Wide Cores, µop Caches, MLP, SMT & Top-Down Diagnostics',
      depth: 'sota',
      summary:
        'Why x86 relies on µop caches while ARM64 decodes 8–10 wide directly, flagship wide silicon & execution port balance, Little’s Law for Memory-Level Parallelism (MLP), SMT cloud contention, and perf stat --topdown production diagnostics.',
      prerequisites: [
        'Section 5.3.1 (Load/Store Queues & STLF)',
        'Section 5.2.1 (ROB & Wakeup-Select)',
      ],
      terms: [
        'µop cache',
        'macro-op fusion',
        'DSB',
        'Op Cache',
        'Apple M-series',
        'AMD Zen 5',
        'Intel Lion Cove',
        'Memory-Level Parallelism',
        'MLP',
        'MSHR',
        "Little's Law",
        'SMT',
        'Top-Down Microarchitecture Analysis',
      ],
      slides: [
        {
          id: 'modern-wide-cores-and-uop-caches',
          title: 'Frontend Decode, µops, Macro-Op Fusion & µop Caches (x86-64 vs. ARM64)',
          subtitle:
            'How the frontend cracks complex instructions into internal µops, fuses common loop pairs, and why variable-length x86-64 needs a µop cache while fixed-width ARM64 decodes 8–10 wide directly.',
          tag: 'Frontend Silicon',
          takeaway:
            'x86 cores use µop caches (DSB/Op Cache) to escape serial 1–15 byte length decoding; fixed-width 4-byte ARM64 decodes 8–10 wide directly and pours saved silicon into giant ROBs.',
          visual: <FrontendDecodeSvg />,
          terms: ['µop', 'macro-op fusion', 'µop cache', 'DSB', 'Op Cache', 'variable-length decode', 'JCC Erratum'],
          notes: (
            <>
              <p>
                Before any instruction enters Rename or the ROB, the <strong>Frontend</strong> must fetch raw
                bytes from L1I cache and translate them into uniform internal <strong>micro-operations (µops)</strong>:
              </p>
              <ul>
                <li>
                  <strong>Cracking &amp; Macro-Op Fusion:</strong> Complex CISC memory-modify instructions like{' '}
                  <code>ADD [RDI], RAX</code> crack into separate Load, ALU, and Store µops so the OoO backend
                  schedules simple RISC-like operations. Conversely, <strong>Macro-Op Fusion</strong> combines
                  ultra-common adjacent pairs (like <code>CMP + JNE</code> at the end of every loop) into{' '}
                  <strong>one fused µop</strong>, effectively widening decode, ROB, and Issue Queue capacity for
                  free!
                </li>
                <li>
                  <strong>The x86 Decode Wall &amp; µop Caches:</strong> Because x86 instructions vary from{' '}
                  <strong>1 to 15 bytes</strong> (optional legacy prefixes, register/vector extension prefixes
                  like <code>REX/VEX/EVEX</code>, addressing-mode bytes <code>ModR/M</code> and <code>SIB</code>,
                  address displacements, and immediates), hardware cannot tell where instruction{' '}
                  <code>i + 1</code> starts until it decodes the length of instruction <code>i</code>! Scaling
                  raw x86 decode to 8-wide requires massive parallel length-decoding logic (Intel Lion Cove uses
                  8-wide length decoders; AMD Zen 5 uses <em>two independent 4-wide decoders</em> fed by two
                  branch-predicted streams). To bypass this bottleneck on hot loops, Intel’s{' '}
                  <strong>Decoded Stream Buffer (DSB)</strong> and AMD’s <strong>Op Cache</strong> cache
                  post-decode µops directly — delivering 6–12 µops/cycle at ~80–90% hit rates while{' '}
                  <strong>clock-gating</strong> (turning off the clock signal to save power in) the legacy x86
                  decoders!
                </li>
                <li>
                  <strong>Apple’s Fixed-Width Advantage:</strong> Every ARM64 (AArch64) instruction is exactly{' '}
                  <strong>4 bytes</strong> on a 4-byte boundary. Fetching 32–40 bytes from a 192 KiB L1I cache
                  trivially slices 8–10 instructions in parallel with zero length discovery and zero µop cache
                  overhead!
                </li>
              </ul>
              <Callout kind="production" title="µop Cache Thrashing, Intel’s JCC Erratum & BOLT / Propeller">
                Huge datacenter binaries (databases, monolith RPC servers) frequently overflow the ~4K–6K µop
                cache or suffer <strong>DSB way conflicts</strong> (too many hot µops mapping to the same µop
                cache set), dropping back to slower legacy x86 decode for a 10–15% IPC cliff! A famous real-world
                example was <strong>Intel’s JCC Erratum (2019)</strong>: on Skylake–Cascade Lake CPUs,
                conditional jump instructions (<code>Jcc</code>) crossing or ending on a 32-byte boundary could
                behave erratically; Intel’s microcode fix prevented any 32-byte block containing such a jump from
                entering the µop cache (DSB), silently costing 2–6% performance until LLVM/GCC added{' '}
                <code>-mbranches-within-32B-boundaries</code>! Today, Meta’s <strong>BOLT</strong> and Google’s{' '}
                <strong>Propeller</strong> post-link optimizers re-layout hot basic blocks specifically to
                maximize L1I and µop cache density.
              </Callout>
            </>
          ),
        },
        {
          id: 'modern-wide-silicon-port-balance',
          title: 'Modern Wide Silicon & Execution Port Balance (Apple M4 vs. Zen 5 vs. Lion Cove)',
          subtitle:
            'Comparing flagship 2024 out-of-order cores — and why Execution Port contention can throttle IPC even when the ROB and Issue Queues have plenty of room.',
          tag: 'Production Silicon',
          fragments: 1,
          takeaway:
            'Modern wide cores pair 448–630+ entry ROBs with 8–12-wide pipelines, yet actual IPC still caps whenever a hot loop saturates one specialized execution port (such as MUL or Load AGU).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title">Apple M-Series P-Core</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span>Decode Width</span>
                        <strong className="mono">8-wide (M1–M3) / 10 (M4)</strong>
                      </div>
                      <div className="kv-row">
                        <span>µop Cache</span>
                        <strong className="mono" style={{ color: 'var(--ok)' }}>None needed (32b ISA)</strong>
                      </div>
                      <div className="kv-row">
                        <span>ROB Depth</span>
                        <strong className="mono">~630+ entries (M1+)</strong>
                      </div>
                      <div className="kv-row">
                        <span>L1I / L1D</span>
                        <strong className="mono">192 KiB / 128 KiB</strong>
                      </div>
                      <div className="kv-row">
                        <span>Design Thesis</span>
                        <span style={{ fontSize: '0.75rem', textAlign: 'right', color: 'var(--text-secondary)' }}>
                          Max ILP &amp; MLP at moderate clock (~3.5–4.5 GHz) for unmatched perf/watt
                        </span>
                      </div>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title">AMD Zen 5 (2024)</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span>Decode Width</span>
                        <strong className="mono">Dual 4-wide (up to 8)</strong>
                      </div>
                      <div className="kv-row">
                        <span>Op Cache (µop)</span>
                        <strong className="mono">6-wide (~6K µops)</strong>
                      </div>
                      <div className="kv-row">
                        <span>ROB / INT PRF</span>
                        <strong className="mono">448 ROB / 240 INT</strong>
                      </div>
                      <div className="kv-row">
                        <span>Dispatch / Retire</span>
                        <strong className="mono">8-wide / 8-wide</strong>
                      </div>
                      <div className="kv-row">
                        <span>Design Thesis</span>
                        <span style={{ fontSize: '0.75rem', textAlign: 'right', color: 'var(--text-secondary)' }}>
                          Dual-stream fetch + 6 ALU + 4 AGU + full 512-bit AVX-512 datapath
                        </span>
                      </div>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title">Intel Lion Cove (2024)</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span>Decode Width</span>
                        <strong className="mono">8-wide x86</strong>
                      </div>
                      <div className="kv-row">
                        <span>µop Cache (DSB)</span>
                        <strong className="mono">Up to 12 µops/cycle</strong>
                      </div>
                      <div className="kv-row">
                        <span>ROB Depth</span>
                        <strong className="mono">576 entries</strong>
                      </div>
                      <div className="kv-row">
                        <span>Alloc / Retire</span>
                        <strong className="mono">8-wide / 12-wide</strong>
                      </div>
                      <div className="kv-row">
                        <span>Design Thesis</span>
                        <span style={{ fontSize: '0.75rem', textAlign: 'right', color: 'var(--text-secondary)' }}>
                          Deep 576-entry ROB, decoupled INT/VEC schedulers, high-freq P-core
                        </span>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <Fragment index={1}>
                <PortContentionSvg />
              </Fragment>
            </div>
          ),
          terms: ['Apple M-series', 'AMD Zen 5', 'Intel Lion Cove', 'execution port contention', 'AGU', 'ALU'],
          notes: (
            <>
              <p>
                Comparing these three flagship 2024 cores reveals two competing philosophies —{' '}
                <strong>ultra-wide lower-clock (Apple M4)</strong> vs.{' '}
                <strong>wide high-clock x86 (Zen 5 / Lion Cove)</strong> — plus a crucial limit called{' '}
                <strong>Execution Port Contention</strong>:
              </p>
              <ul>
                <li>
                  <strong>Why “8-Wide” Does Not Mean 8 Loads or 8 Multiplies per Cycle:</strong> Every execution
                  port is specialized to save silicon area. A core might have <strong>6 integer ALU ports</strong>,
                  but only <strong>2–3 Load AGU ports</strong>, <strong>1–2 integer Multiply ports</strong>, and{' '}
                  <strong>1 integer Divider</strong>. If a hot cryptographic or hashing loop consists solely of
                  64-bit multiplies (or back-to-back pointer loads), it saturates that single port at 100% —
                  capping throughput at 1–2 instructions/cycle even though the ROB is 576 entries deep and 4 ALU
                  ports sit completely idle!
                </li>
                <li>
                  <strong>Practical Tuning (llvm-mca):</strong> Tools like <code>llvm-mca</code> (Machine Code
                  Analyzer) simulate your exact loop’s port pressure per cycle on Zen 5 or Lion Cove, showing
                  immediately whether shifting work from a saturated port (e.g., replacing multiply-by-constant
                  with shift+add on idle ALU ports) boosts IPC.
                </li>
              </ul>
              <Callout kind="pitfall" title="x86 Split-Lock Detection Cliff (split_lock_detect) on Multi-Tenant Hosts">
                An unaligned x86 <code>LOCK</code> instruction crossing a 64-byte cache-line boundary forces the CPU to
                issue a <strong>bus lock</strong> — stalling the entire memory controller for <strong>~1,000+ cycles
                across every core on the socket</strong>! Since Linux 5.19+, default{' '}
                <code>split_lock_detect=warn</code> detects split locks and injects artificial{' '}
                <strong>10 ms sleeps</strong> (plus <code>dmesg</code> warnings) to protect noisy-neighbor tenants
                (or kills/ratelimits under <code>fatal</code> / <code>ratelimit:N</code>). Audit offending binaries
                with <code>perf stat -e sq_misc.split_lock</code> and fix packed-struct atomics!
              </Callout>
            </>
          ),
        },
        {
          id: 'rob-growth-and-mlp',
          title: 'ROB Growth & Why Memory-Level Parallelism (MLP) Beats Clock Speed',
          subtitle:
            'A 600-entry ROB is rarely about finding 600 independent adds — it is about running far enough ahead to fire 10–20 DRAM cache misses simultaneously!',
          tag: 'Systems Performance',
          fragments: 1,
          takeaway:
            'By Little’s Law (L = λW), memory-bound throughput equals MLP / DRAM_Latency — bounded directly by ROB depth, Load Queue size, and non-blocking cache MSHRs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'stretch' }}>
                <Fragment index={0} focusMode="highlight">
                  <MetricChart
                    title="ROB Window Growth Across 30 Years (Entries)"
                    defaultScale="linear"
                    items={[
                      { label: 'Intel Pentium Pro (1995)', sublabel: '3-wide', value: 40, displayValue: '40', tone: 'teal' },
                      { label: 'Intel Nehalem (2008)', sublabel: '4-wide', value: 128, displayValue: '128', tone: 'teal' },
                      { label: 'Intel Skylake (2015)', sublabel: '4-wide', value: 224, displayValue: '224', tone: 'accent' },
                      { label: 'AMD Zen 3 (2020)', sublabel: '4-wide', value: 256, displayValue: '256', tone: 'accent' },
                      { label: 'AMD Zen 5 (2024)', sublabel: 'Dual 4-wide', value: 448, displayValue: '448', tone: 'warn' },
                      { label: 'Intel Lion Cove (2024)', sublabel: '8-wide', value: 576, displayValue: '576', tone: 'purple' },
                      { label: 'Apple M1 Firestorm (2020)', sublabel: '8-wide (~meas)', value: 630, displayValue: '~630', tone: 'ok' },
                    ]}
                    footnote="Note: ROB counts can include macro-op compression (packing multiple fused µops into a single ROB entry)."
                  />
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', height: '100%' }}>
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                      <div className="panel-box-title">
                        Little’s Law (<span style={{ textTransform: 'none' }}>L = λW</span>) → Out-of-Order MLP
                      </div>
                      <MathFormula
                        tex="L = \lambda W \;\Longrightarrow\; \lambda_{\text{miss}} = \frac{\text{MLP}}{L_{\text{DRAM}}}, \quad \text{MLP} \le \min\!\left(N_{\text{MSHR}},\; \frac{N_{\text{ROB}}}{\text{Instrs / LLC Miss}}\right)"
                        display
                      />
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                        With 1 Last-Level Cache (LLC) miss every 40 instrs &amp; <MathFormula tex="L_{\text{DRAM}} = 280\text{c}" />:
                        a 128-ROB caps at <strong>MLP ≈ 3.2</strong>, while a 600-ROB + 16+ MSHRs hits{' '}
                        <strong>MLP ≈ 15</strong> (<strong>4.7× speedup at identical GHz!</strong>).
                      </div>
                    </div>
                    <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', flex: 1, minWidth: 0 }}>
                      <div className="panel-box-title">Code Contrast: Serial Chase (MLP=1) vs. AMAC (MLP=8+)</div>
                      <pre
                        className="mono"
                        style={{
                          margin: 0,
                          fontSize: '0.71rem',
                          lineHeight: 1.45,
                          color: 'var(--text-secondary)',
                          overflowX: 'auto',
                        }}
                      >
{`// Serial Pointer Chase: MLP pinned at 1 (RAW address chain!)
for (int i = 0; i < N; i++)
  while (p[i]) p[i] = p[i]->next; // stalls 280c per hop!

// AMAC Batched Prefetching: 8 independent hops overlap in MSHRs!
for (int k = 0; k < 8; k++) { // interleave 8 walks round-robin
  if (cur[k]) { cur[k] = cur[k]->next; prefetch(cur[k]); }
}`}
                      </pre>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['ROB', 'Memory-Level Parallelism', 'MLP', 'MSHR', 'Line Fill Buffer', "Little's Law", 'LLC', 'AMAC'],
          notes: (
            <>
              <p>
                Why did CPU architects spend 30 years scaling the ROB from <strong>40 entries (1995)</strong> to{' '}
                <strong>576–630+ entries (2024)</strong> even though average basic blocks are still only 5
                instructions long? The answer is <strong>Little’s Law</strong> (<MathFormula tex="L = \lambda W" />,
                i.e. <em>Average In-Flight Concurrency = Throughput × Latency</em>) applied to DRAM misses:
              </p>
              <ul>
                <li>
                  <strong>Deriving MLP Throughput:</strong> Here concurrency <MathFormula tex="L = \text{MLP}" />{' '}
                  (the number of overlapping misses to main memory) and latency{' '}
                  <MathFormula tex="W = L_{\text{DRAM}} \approx 250\text{–}350\text{ cycles}" />. Rearranging gives
                  miss throughput <MathFormula tex="\lambda = \text{MLP} / L_{\text{DRAM}}" />. Since DRAM latency
                  stayed ~60–80 ns for decades, the <em>only</em> way to boost memory-bound single-thread speed is
                  increasing <strong>MLP</strong>!
                </li>
                <li>
                  <strong>What Is an MSHR / Line Fill Buffer?</strong> A <strong>non-blocking cache</strong> (covered
                  in depth in Ch. 6) cannot stall the entire cache on the first miss. Instead, it allocates a
                  hardware tracking slot called an <strong>MSHR (Miss Status Holding Register)</strong> — Intel
                  calls these <strong>Line Fill Buffers (LFBs)</strong> — storing: (1) the missing 64-byte cache
                  line’s physical address, (2) which Load Queue / PRF tags are waiting on it, and (3) a 64-byte
                  buffer to assemble returning DRAM data. Modern cores implement ~16–32 L1D MSHRs so a 600-entry
                  ROB can fire 15+ misses to the <strong>Last-Level Cache (LLC, typically L3)</strong> and DRAM in
                  parallel!
                </li>
              </ul>
              <Callout kind="research" title="When Hardware MLP Fails: Pointer Chasing & Software AMAC (VLDB 2015)">
                A 630-entry ROB <strong>cannot</strong> create MLP across a single serial dependency chain like a
                linked-list or B-tree walk (<code>node = node-&gt;child[idx]</code>): miss #2’s address literally
                does not exist until miss #1 returns from DRAM, pinning <code>MLP = 1</code>! High-performance
                databases (DuckDB, ClickHouse, PostgreSQL vectorized joins) and Kocberber et al.’s{' '}
                <strong>AMAC (Asynchronous Memory Access Chaining, VLDB 2015)</strong> interleave 8–16 independent
                index lookups in a single thread (using explicit software prefetches + tiny state machines or
                C++20 coroutines) specifically to fill the core’s ROB and MSHRs with parallel misses!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Computer Architecture: A Quantitative Approach (6th Edition, Chapter 3)',
              authors: 'John L. Hennessy & David A. Patterson',
              venue: 'Morgan Kaufmann',
              year: 2017,
              note: 'Quantitative analysis of superscalar issue width, ROB sizing, and MLP.',
            },
            {
              label: 'Asynchronous Memory Access Chaining (AMAC)',
              authors: 'Onur Kocberber, Babak Falsafi & Boris Grot',
              venue: 'PVLDB, Vol. 9, No. 4',
              year: 2015,
              note: 'Restoring hardware MLP on pointer-chasing database index probes via intra-thread interleaving.',
            },
          ],
        },
        {
          id: 'smt-cloud-contention',
          title: 'SMT / Hyper-Threading & Multi-Tenant Cloud Contention',
          subtitle:
            'How Simultaneous Multithreading splits one physical OoO core across two OS vCPUs — boosting aggregate throughput ~20–30% while creating noisy-neighbor p99 tail-latency cliffs.',
          tag: 'Staff+ Production Lens',
          takeaway:
            'SMT replicates RATs, halves ROB/LSQ capacity, and shares execution ports, L1/µop caches, and MSHRs — great for batch throughput, dangerous for latency-critical p99 SLOs.',
          visual: <SmtResourceSharingSvg />,
          terms: ['SMT', 'Hyper-Threading', 'vCPU', 'noisy neighbor', 'p99 latency', 'VERW', 'MDS'],
          notes: (
            <>
              <p>
                Even a wide 8-issue core frequently leaves 40–60% of its execution ports idle while waiting on
                DRAM misses or branch mispredictions. <strong>Simultaneous Multithreading (SMT)</strong> — branded{' '}
                <strong>Hyper-Threading</strong> on Intel x86 — feeds <em>two independent instruction streams</em>{' '}
                into the same physical OoO core every cycle (Tullsen et al., ISCA 1995):
              </p>
              <ul>
                <li>
                  <strong>Why Batch Throughput Rises (~20–30%):</strong> Whenever Thread 0 stalls on an LLC miss,
                  Thread 1 seamlessly issues µops into the otherwise idle ALUs, FMAs, and AGUs — extracting extra
                  work from the same silicon die.
                </li>
                <li>
                  <strong>Why Multi-Tenant Cloud p99 Latency Spikes:</strong> In Kubernetes or public cloud VMs,
                  two separate containers/tenants frequently land on sibling vCPUs of the <em>same</em> physical
                  core! Because the ROB and Load/Store Queues shrink by 50% when both siblings are active — and
                  both siblings aggressively compete for shared <strong>Execution Ports, Issue Queues, L1I/L1D,
                  µop Cache, and L1D MSHRs</strong> — a noisy-neighbor batch job (e.g., zstd compression or AVX
                  matrix math) on Thread 1 can suddenly slow a latency-sensitive HFT or database service on Thread
                  0 by <strong>30–50% at p99</strong>!
                </li>
                <li>
                  <strong>Production Mitigations:</strong> (1) Pin latency-critical services to dedicated physical
                  cores (or rent SMT-disabled instances / Apple Silicon / Intel Lion Cove P-cores, where Intel
                  removed Hyper-Threading on client Lion Cove to reclaim area and power!); (2) on multi-tenant
                  cloud hosts with SMT enabled, hypervisors use core-scheduling (Linux <code>SCHED_CORE</code>)
                  so untrusted tenants never share a physical core simultaneously, mitigating cross-thread{' '}
                  <strong>MDS (Fallout / RIDL / ZombieLoad)</strong> leaks from shared Store Buffers and Fill
                  Buffers alongside <code>VERW</code> scrubbing!
                </li>
              </ul>
              <Callout kind="pitfall" title="x86 Split-Lock Detection Cliff (split_lock_detect) on Multi-Tenant Hosts">
                An unaligned x86 <code>LOCK</code> instruction crossing a 64-byte cache-line boundary forces the CPU to
                issue a <strong>bus lock</strong> — stalling the entire memory controller for <strong>~1,000+ cycles
                across every core on the socket</strong>! Since Linux 5.19+, default{' '}
                <code>split_lock_detect=warn</code> detects split locks and injects artificial{' '}
                <strong>10 ms sleeps</strong> (plus <code>dmesg</code> warnings) to protect noisy-neighbor tenants
                (or kills/ratelimits under <code>fatal</code> / <code>ratelimit:N</code>). Audit offending binaries
                with <code>perf stat -e sq_misc.split_lock</code> and fix packed-struct atomics!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Simultaneous Multithreading: Maximizing On-Chip Parallelism',
              authors: 'Dean M. Tullsen, Susan J. Eggers & Henry M. Levy',
              venue: 'ISCA 22',
              year: 1995,
              note: 'Foundational paper introducing SMT resource sharing across wide superscalar execution ports.',
            },
          ],
        },
        {
          id: 'topdown-perf-diagnostics',
          title: 'Production Diagnostics Cheat Sheet: Mapping OoO Bottlenecks to perf stat --topdown',
          subtitle:
            'Every clock cycle, a wide OoO core has W pipeline slots. Top-Down Microarchitecture Analysis (TMA) attributes every unretired slot to one of four root causes.',
          tag: 'Production Playbook',
          fragments: 1,
          takeaway:
            'Run perf stat --topdown first: it splits wasted pipeline slots cleanly into Frontend Bound, Bad Speculation, Core Bound, or Memory Bound — pointing straight at the exact Ch. 5 structure to fix.',
          visual: (
            <div className="lab-grid-2" style={{ gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title">
                    1. Frontend Bound (Starved of <span style={{ textTransform: 'none' }}>µops</span>)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div className="kv-row">
                      <span>Ch. 5 Hardware</span>
                      <strong>L1I Cache · x86 Decoder · µop Cache (DSB)</strong>
                    </div>
                    <div className="kv-row">
                      <span>Linux perf Events</span>
                      <code style={{ fontSize: '0.72rem' }}>idq.mite_uops · icache_64b.iftag_miss</code>
                    </div>
                    <div className="kv-row">
                      <span>Staff Fix</span>
                      <span style={{ textAlign: 'right', color: 'var(--text-secondary)' }}>
                        PGO + BOLT/Propeller code layout, shrink hot loop footprint
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title">2. Bad Speculation (Flushed ROB Work)</div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div className="kv-row">
                      <span>Ch. 5 Hardware</span>
                      <strong>Branch Predictor (Ch 4) · LSQ Disambiguation</strong>
                    </div>
                    <div className="kv-row">
                      <span>Linux perf Events</span>
                      <code style={{ fontSize: '0.72rem' }}>br_misp_retired · machine_clears.memory_ordering</code>
                    </div>
                    <div className="kv-row">
                      <span>Staff Fix</span>
                      <span style={{ textAlign: 'right', color: 'var(--text-secondary)' }}>
                        Branchless cmov/SIMD, remove unpredictable pointer aliasing
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title">3. Backend: Core Bound (Compute / Ports)</div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div className="kv-row">
                      <span>Ch. 5 Hardware</span>
                      <strong>Execution Ports · Dividers · RAW Latency Chains</strong>
                    </div>
                    <div className="kv-row">
                      <span>Linux perf Events</span>
                      <code style={{ fontSize: '0.72rem' }}>uops_executed.core · arith.divider_active</code>
                    </div>
                    <div className="kv-row">
                      <span>Staff Fix</span>
                      <span style={{ textAlign: 'right', color: 'var(--text-secondary)' }}>
                        Unroll accumulators (4× ILP), replace integer div with mul-shift
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title">4. Backend: Memory Bound (LSQ / MLP)</div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div className="kv-row">
                      <span>Ch. 5 Hardware</span>
                      <strong>ROB / SQ Full · STLF · 4K Aliasing · L1D MSHRs</strong>
                    </div>
                    <div className="kv-row">
                      <span>Linux perf Events</span>
                      <code style={{ fontSize: '0.72rem' }}>ld_blocks.store_forward · address_alias · fb_full</code>
                    </div>
                    <div className="kv-row">
                      <span>Staff Fix</span>
                      <span style={{ textAlign: 'right', color: 'var(--text-secondary)' }}>
                        Pack 64b stores, stagger 4K buffers, AMAC prefetch batching
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Top-Down Microarchitecture Analysis', 'perf stat --topdown', 'Frontend Bound', 'Bad Speculation', 'Core Bound', 'Memory Bound'],
          notes: (
            <>
              <p>
                When investigating a slow service on Linux, never guess blindly! Start with{' '}
                <strong>Top-Down Microarchitecture Analysis (TMA)</strong> (Ahmad Yasin, ISPASS 2014), built
                directly into modern Linux via <code>perf stat --topdown -a -- sleep 10</code> (or Intel VTune /
                AMD µProf):
              </p>
              <ol>
                <li>
                  <strong>Measure Level-1 Slot Breakdown:</strong> Every cycle, an 8-wide core has 8 allocation
                  slots. Every slot is classified into exactly one of four buckets:{' '}
                  <strong>Retiring</strong> (useful work!), <strong>Frontend Bound</strong>,{' '}
                  <strong>Bad Speculation</strong>, or <strong>Backend Bound</strong> (split into Core vs.
                  Memory).
                </li>
                <li>
                  <strong>Drill Down to the Exact Ch. 5 Structure:</strong> Only after TMA tells you 45% of slots
                  are <em>Memory Bound</em> do you drill into <code>ld_blocks_partial.address_alias</code>,{' '}
                  <code>ld_blocks.store_forward</code>, and <code>l1d_pend_miss.fb_full</code> (MSHR saturation).
                  If TMA reports 50% <em>Core Bound</em>, skip cache tuning completely and inspect loop-carried
                  RAW chains and port pressure with <code>llvm-mca</code>!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'A Top-Down Method for Performance Analysis and Counters Architecture',
              authors: 'Ahmad Yasin',
              venue: 'IEEE ISPASS',
              year: 2014,
              note: 'Defines the Top-Down Microarchitecture Analysis (TMA) hierarchy implemented in Linux perf stat --topdown.',
            },
          ],
        },
        {
          id: 'wide-core-mlp-check',
          title: 'Retrieval Check: ROB Size, MLP & Pointer Chasing',
          subtitle: 'Connect true RAW chains (5.1) to ROB execution windows (5.2) and MLP (5.3).',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Moving from a 224-ROB (10 MSHR) core to a 600-ROB (20+ MSHR) core at fixed GHz: Workload A probes random keys in an array; Workload B walks a linked list (p = p->next)."
              prompt="Which speedup pattern occurs?"
              options={[
                {
                  id: 'a',
                  label: 'Workload A speeds up (higher MLP); Workload B stays at MLP ≈ 1 (serial RAW)',
                  detail: 'Distinguishes independent memory probes from serial pointer-chasing dataflow chains',
                },
                {
                  id: 'b',
                  label: 'Both Workload A and B speed up ~2× from deeper ROB DRAM miss overlap',
                  detail: 'Assumes ROB size automatically doubles MLP for every memory-bound loop',
                },
                {
                  id: 'c',
                  label: 'Workload B speeds up via WAR/WAW renaming; Workload A stalls on 4K alias',
                  detail: 'Confuses false name dependencies with true address dataflow dependencies',
                },
                {
                  id: 'd',
                  label: 'Neither speeds up because ~70 ns DRAM latency caps every core to 1 miss',
                  detail: 'Ignores non-blocking caches (MSHRs) and out-of-order Memory-Level Parallelism',
                },
              ]}
              correctId="a"
              explanation="In Workload A, loop iterations compute independent addresses from keys[i], so the 600-entry ROB + deep Load Queue + 20+ MSHRs run hundreds of instructions ahead and overlap ~15–20 DRAM misses simultaneously (massive MLP!). In Workload B (p = p->next), register renaming eliminates the false WAR/WAW on register p, but the TRUE RAW dataflow dependency remains: the CPU cannot even compute the address of node k+1 until node k returns from DRAM (~70 ns later). Thus MLP stays pinned at 1.0 no matter how big the ROB is — unless software interleaves multiple independent traversals (e.g., AMAC / coroutines)!"
            />
          ),
          terms: ['MLP', 'ROB depth', 'MSHR', 'pointer chasing', 'RAW dependency', 'AMAC'],
          notes: (
            <p>
              This single mental model explains decades of systems engineering: <strong>hardware OoO + wide ROBs
              can hide DRAM latency ONLY when software exposes independent memory operations</strong> (arrays,
              batched probes, vectorized hash joins, coroutine-interleaved tree walks). A single serial
              pointer-chase defeats even the widest 10-wide 630-entry ROB silicon on Earth!
            </p>
          ),
        },
      ],
    },
  ],
};
