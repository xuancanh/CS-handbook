import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function DramHierarchySvg() {
  return (
    <svg
      viewBox="0 0 840 295"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="DRAM physical hierarchy from Memory Controller to Channel, DIMM, Rank, Bank, 2D Cell Array, and Row Buffer Sense Amplifiers"
    >
      <defs>
        <marker
          id="dramArrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="dramArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: IMC + Channel + DIMM + Rank */}
      <text x="165" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        System Hierarchy (Channel → DIMM → Rank)
      </text>

      <rect x="16" y="28" width="118" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="75" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        CPU IMC
      </text>
      <text x="75" y="63" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Integrated Mem
      </text>
      <text x="75" y="76" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Controller
      </text>
      <text x="75" y="89" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        (Queues + PHY)
      </text>

      {/* Channel Bus */}
      <path d="M 134 61 L 176 61" fill="none" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#dramArrow)" />
      <text x="155" y="52" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Ch 0
      </text>

      {/* DIMM box */}
      <rect x="178" y="28" width="168" height="174" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="262" y="46" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        DDR5 DIMM (2×32b Sub-Ch)
      </text>

      {/* Rank 0 */}
      <rect x="190" y="54" width="144" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="262" y="70" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Rank 0 (8×8b Chips = 64b)
      </text>
      <rect x="198" y="78" width="38" height="32" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="217" y="97" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Bk 0
      </text>
      <rect x="242" y="78" width="38" height="32" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="261" y="97" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bk 1
      </text>
      <rect x="286" y="78" width="40" height="32" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="306" y="97" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ..Bk31
      </text>

      {/* Rank 1 */}
      <rect x="190" y="128" width="144" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="262" y="146" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text-muted)">
        Rank 1 (Back of DIMM)
      </text>
      <text x="262" y="164" textAnchor="middle" fontSize="8.5" fill="var(--text-faint)">
        32 independent banks
      </text>
      <text x="262" y="179" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        (Bank-Level Parallelism)
      </text>

      {/* Timing legend box under left side */}
      <rect x="16" y="208" width="330" height="80" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="26" y="224" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Three DRAM Row-Buffer Core Timing Cases:
      </text>
      <text x="26" y="239" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        1. Row HIT      : CAS           → tCAS (~15 ns)
      </text>
      <text x="26" y="253" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        2. Row EMPTY    : ACT + CAS     → tRCD + tCAS (~30 ns)
      </text>
      <text x="26" y="267" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        3. Row CONFLICT : PRE+ACT+CAS   → tRP+tRCD+tCAS (~45 ns)
      </text>
      <text x="26" y="282" fontSize="8" fontWeight="700" fill="var(--text-muted)">
        End-to-end ~75 ns = ~45 ns DRAM + ~30 ns L1/L2/L3 + mesh + IMC
      </text>

      {/* Zoom connector from Bank 0 to Right Panel */}
      <path
        d="M 334 94 C 362 94, 368 70, 392 70"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />

      {/* Right: Inside One DRAM Bank */}
      <text x="612" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Inside One DRAM Bank (2D 1T1C Cell Matrix + Row Buffer)
      </text>
      <rect
        x="394"
        y="28"
        width="430"
        height="256"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--warn)"
        strokeWidth="1.6"
      />

      {/* Row Decoder */}
      <rect x="410" y="46" width="84" height="128" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="452" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Row
      </text>
      <text x="452" y="103" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Decoder
      </text>
      <text x="452" y="122" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ACT(row)
      </text>
      <text x="452" y="136" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        tRCD ≈ 15 ns
      </text>

      {/* 2D 1T1C Subarray */}
      <rect x="514" y="46" width="294" height="128" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="661" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        2D Array of 1T1C Capacitor Cells (Rows × Columns)
      </text>

      {/* Horizontal wordlines */}
      <rect x="528" y="76" width="266" height="18" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="661" y="88" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Row 0x041F (Closed — precharged)
      </text>
      <rect x="528" y="100" width="266" height="22" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="661" y="114" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Row 0x0420 (ACTIVATED — wordline high, destructive read!)
      </text>
      <rect x="528" y="128" width="266" height="18" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="661" y="140" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Row 0x0421 (Closed — adjacent neighbor)
      </text>
      <text x="661" y="164" textAnchor="middle" fontSize="8.2" fill="var(--text-faint)">
        Vertical bitlines carry ~fF charge down to Sense Amplifiers ↓
      </text>

      {/* Wordline arrow */}
      <path d="M 494 111 L 526 111" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dramArrowOk)" />

      {/* Row Buffer (Sense Amplifiers) */}
      <rect x="514" y="190" width="294" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="661" y="209" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Row Buffer / Sense Amplifiers (~8 KiB Open Row!)
      </text>
      <text x="661" y="224" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Acts as a 1-entry SRAM cache per bank · restores charge on PRE
      </text>

      {/* Column Mux */}
      <rect x="514" y="246" width="294" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="661" y="263" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="650" fill="var(--accent)">
        Column Mux: CAS(col) → bursts 64 B cache line (tCAS ≈ 15 ns)
      </text>

      {/* Vertical bitlines connecting array -> row buffer -> col mux */}
      <path d="M 575 174 L 575 188" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <path d="M 661 174 L 661 188" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <path d="M 747 174 L 747 188" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <path d="M 661 234 L 661 244" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dramArrow)" />
    </svg>
  );
}

function RowhammerAttackSvg() {
  return (
    <svg
      viewBox="0 0 840 245"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Double-sided Rowhammer attack repeatedly activating aggressor rows N-1 and N+1 to flip bits in victim row N without accessing it"
    >
      <defs>
        <marker
          id="rhArrowRed"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Attacker Assembly Loop */}
      <text x="135" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Unprivileged User Loop (Ring 3)
      </text>
      <rect x="16" y="32" width="238" height="196" rx="8" fill="var(--bg-code)" stroke="var(--border-strong)" />
      <text x="30" y="56" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        hammer_loop:
      </text>
      <text x="42" y="76" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        mov rax, [addr_row_A]  ; ACT N-1
      </text>
      <text x="42" y="96" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        mov rbx, [addr_row_B]  ; ACT N+1
      </text>
      <text x="42" y="116" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        clflush [addr_row_A]   ; bypass L1-L3
      </text>
      <text x="42" y="136" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        clflush [addr_row_B]
      </text>
      <text x="42" y="156" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        mfence
      </text>
      <text x="42" y="176" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        jmp hammer_loop        ; &gt;50K×/32-64ms
      </text>
      <text x="135" y="210" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Zero access to Victim Row N!
      </text>

      {/* Right: Physical DRAM Subarray Rows */}
      <text x="565" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Physical DRAM Bank Subarray (Double-Sided Rowhammer)
      </text>
      <rect x="306" y="32" width="518" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Aggressor Row N-1 */}
      <rect x="324" y="48" width="482" height="38" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="340" y="71" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Row N−1 (AGGRESSOR — Attacker-owned)
      </text>
      <text x="790" y="71" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ACT/PRE toggled 100K×
      </text>

      {/* Victim Row N */}
      <rect x="324" y="110" width="482" height="44" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="340" y="129" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Row N (VICTIM — Kernel Page Table / Another VM!)
      </text>
      <text x="340" y="145" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Capacitor leaks below threshold before 32–64 ms refresh → BIT FLIP (1 → 0)!
      </text>

      {/* Aggressor Row N+1 */}
      <rect x="324" y="176" width="482" height="38" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="340" y="199" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Row N+1 (AGGRESSOR — Attacker-owned)
      </text>
      <text x="790" y="199" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ACT/PRE toggled 100K×
      </text>

      {/* Leakage coupling arrows from N-1 and N+1 into N */}
      {[420, 565, 710].map((x) => (
        <g key={x}>
          <path d={`M ${x} 87 L ${x} 108`} fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#rhArrowRed)" />
          <path d={`M ${x} 175 L ${x} 156`} fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#rhArrowRed)" />
        </g>
      ))}

      {/* Arrows from attacker loop to aggressors */}
      <path d="M 254 72 C 285 72, 290 67, 322 67" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#rhArrowRed)" />
      <path d="M 254 96 C 285 96, 290 195, 322 195" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#rhArrowRed)" />
    </svg>
  );
}

function DramSchedulingAndHbmSvg() {
  return (
    <svg
      viewBox="0 0 840 328"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Left: DRAM FR-FCFS scheduler reordering row hits ahead of row conflicts and XOR bank hashing preventing power-of-2 bank conflicts. Right: DDR5-6400 64-bit off-package DIMM versus HBM3e 1024-bit 2.5D TSV stacked memory"
    >
      <defs>
        <marker
          id="dsArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="dsArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: FR-FCFS + XOR Bank Interleaving */}
      <rect x="16" y="10" width="398" height="308" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. IMC Tricks: FR-FCFS Scheduling &amp; XOR Bank Hashing
      </text>

      {/* FR-FCFS Sub-box */}
      <rect x="28" y="42" width="374" height="126" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="60" fontSize="9.6" fontWeight="700" fill="var(--text)">
        FR-FCFS (First-Ready, First-Come-First-Served) Reordering
      </text>
      <text x="38" y="76" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bank 0 Open Row = 0x42. Queued MSHR misses arrive:
      </text>
      <rect x="38" y="84" width="110" height="30" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="93" y="98" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        #1 Row 0x99
      </text>
      <text x="93" y="109" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Conflict (45 ns)
      </text>

      <rect x="156" y="84" width="110" height="30" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="211" y="98" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        #2 Row 0x42 ★
      </text>
      <text x="211" y="109" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Row HIT (15 ns)
      </text>

      <rect x="274" y="84" width="116" height="30" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="332" y="98" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        #3 Row 0x42 ★
      </text>
      <text x="332" y="109" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Row HIT (15 ns)
      </text>

      <text x="38" y="134" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        → IMC dispatches #2 &amp; #3 FIRST (15 ns each), then PRE+ACT #1!
      </text>
      <text x="38" y="152" fontSize="8.2" fill="var(--text-muted)">
        (Caps consecutive hits to prevent starving #1 indefinitely.)
      </text>

      {/* XOR Bank Hashing Sub-box */}
      <rect x="28" y="178" width="374" height="128" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="196" fontSize="9.6" fontWeight="700" fill="var(--text)">
        XOR Bank Interleaving (Cures Power-of-2 Bank Conflicts!)
      </text>
      <text x="38" y="213" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Naive mapping: Bank = PA[17:13] → 256 KiB stride hits Bank 0 only!
      </text>
      <rect x="38" y="224" width="354" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="215" y="244" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Bank_ID = PA[17:13] ⊕ PA[22:18]  (XOR upper row bits!)
      </text>
      <text x="38" y="274" fontSize="8.6" fill="var(--text-secondary)">
        • Same trick as cache-set skewing: power-of-2 strided columns spread
      </text>
      <text x="38" y="290" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        {'  '}across all 32 DDR5 banks → full Bank-Level Parallelism (BLP)!
      </text>

      {/* Right Panel: DDR5 vs HBM3e Physics */}
      <rect x="426" y="10" width="398" height="308" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="440" y="31" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. Bandwidth Physics: DDR5 DIMMs vs. 2.5D HBM3e
      </text>

      {/* DDR5 Card */}
      <rect x="438" y="42" width="374" height="122" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="450" y="60" fontSize="10" fontWeight="700" fill="var(--warn)">
        DDR5-6400 (Server CPUs — Capacity Winner)
      </text>
      <rect x="450" y="70" width="84" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="492" y="91" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CPU Die
      </text>
      <line x1="534" y1="87" x2="650" y2="87" stroke="var(--warn)" strokeWidth="2.4" markerEnd="url(#dsArrowAccent)" />
      <text x="592" y="80" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        64-bit PCB (cm)
      </text>
      <text x="592" y="100" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        2×32b sub-ch
      </text>
      <rect x="654" y="70" width="146" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="727" y="85" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Socketed DIMMs
      </text>
      <text x="727" y="98" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        1–4 TiB/socket · low $/GB
      </text>
      <text x="450" y="126" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        51.2 GB/s per ch × 8–12 ch = 400–614 GB/s
      </text>
      <text x="450" y="146" fontSize="8.3" fill="var(--text-secondary)">
        Long PCB traces require high clock + high energy (~12–15 pJ/bit)
      </text>

      {/* HBM3e Card */}
      <rect x="438" y="174" width="374" height="132" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="450" y="192" fontSize="10" fontWeight="700" fill="var(--purple)">
        HBM3e (AI GPUs H200 / B200 — Bandwidth Winner)
      </text>
      {/* Compute Die */}
      <rect x="450" y="210" width="84" height="44" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="492" y="229" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        GPU / XPU
      </text>
      <text x="492" y="244" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Die
      </text>
      {/* Ultra-wide 1024-bit short wires */}
      <line x1="534" y1="224" x2="640" y2="224" stroke="var(--ok)" strokeWidth="3.2" markerEnd="url(#dsArrowOk)" />
      <line x1="534" y1="238" x2="640" y2="238" stroke="var(--ok)" strokeWidth="3.2" markerEnd="url(#dsArrowOk)" />
      <text x="587" y="216" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1,024-bit bus!
      </text>
      <text x="587" y="252" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        mm-short traces
      </text>
      {/* 3D Stacked DRAM dies + TSVs */}
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={`hbm-${i}`}
          x="646"
          y={204 + i * 12}
          width="154"
          height="10"
          rx="2"
          fill="var(--bg-elevated)"
          stroke="var(--purple)"
        />
      ))}
      <line x1="680" y1="204" x2="680" y2="250" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="2 1" />
      <line x1="766" y1="204" x2="766" y2="250" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="2 1" />
      <text x="723" y="232" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        8–12 Dies + TSVs
      </text>
      {/* 2.5D Silicon Interposer bar */}
      <rect x="450" y="256" width="350" height="14" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="625" y="266" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2.5D Silicon Interposer (micro-wires connecting GPU + HBM stacks)
      </text>
      <text x="450" y="286" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        ~1.2 TB/s/stack → 4.8–8.0 TB/s/GPU (~3× lower pJ/bit!)
      </text>
      <text x="450" y="299" fontSize="8.1" fill="var(--text-secondary)">
        Trade-off: Fixed on-package capacity (~141–192 GB), expensive packaging
      </text>
    </svg>
  );
}

function LoopTilingL1dSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of naive i-j-k matrix multiplication thrashing L1d versus cache-blocked i-k-j loop tiling keeping three 32 by 32 tiles inside a 32 KiB L1d cache for 32x reuse"
    >
      {/* Top Left: Naive i-j-k */}
      <rect x="16" y="8" width="380" height="178" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="28" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. Naive Matrix Multiply (i → j → k): DRAM-Bound!
      </text>
      <rect x="28" y="38" width="356" height="62" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="38" y="54" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        for (i = 0; i &lt; N; i++)
      </text>
      <text x="38" y="69" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        {'  '}for (j = 0; j &lt; N; j++)
      </text>
      <text x="38" y="84" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        {'    '}for (k = 0; k &lt; N; k++) C[i][j] += A[i][k] * B[k][j];
      </text>
      <text x="28" y="118" fontSize="8.9" fontWeight="700" fill="var(--danger)">
        • B[k][j] strides down a COLUMN (+8·N bytes per step!)
      </text>
      <text x="28" y="134" fontSize="8.8" fill="var(--text-secondary)">
        • For N=2048, B is 32 MiB → evicted before next j reuses it!
      </text>
      <text x="28" y="150" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        • 2N³ FLOPs / Θ(N³) DRAM bytes → O(1) FLOP/byte!
      </text>
      <text x="28" y="170" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        CPU SIMD units sit 95% idle waiting on DRAM misses.
      </text>

      {/* Top Right: Tiled i-k-j inside 32 KiB L1d */}
      <rect x="408" y="8" width="416" height="178" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="28" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Cache-Blocked Tiling (T = 32): 3 Tiles Fit in 32 KiB L1d!
      </text>

      {/* Visual L1d box holding 3 tiles */}
      <rect x="420" y="38" width="392" height="92" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeDasharray="4 2" />
      <text x="616" y="53" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        32 KiB L1d Working Set: 3 × (32 × 32 × 8 B) = 24 KiB ≤ 32 KiB!
      </text>
      {[
        { x: 432, title: 'Tile C (32×32)', sub: '8 KiB · unit stride j', bg: 'var(--ok-soft)', stroke: 'var(--ok)', fg: 'var(--ok)' },
        { x: 558, title: 'Tile A (32×32)', sub: '8 KiB · hoist a_ik', bg: 'var(--accent-soft)', stroke: 'var(--accent)', fg: 'var(--accent)' },
        { x: 684, title: 'Tile B (32×32)', sub: '8 KiB · unit stride j', bg: 'var(--purple-soft)', stroke: 'var(--purple)', fg: 'var(--purple)' },
      ].map((t) => (
        <g key={t.title}>
          <rect x={t.x} y="62" width="116" height="58" rx="5" fill={t.bg} stroke={t.stroke} strokeWidth="1.4" />
          <text x={t.x + 58} y="84" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={t.fg}>
            {t.title}
          </text>
          <text x={t.x + 58} y="103" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {t.sub}
          </text>
        </g>
      ))}
      <text x="420" y="148" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        • Each 64 B line reused T = 32 times before eviction (32× less DRAM!)
      </text>
      <text x="420" y="165" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Operational Intensity jumps T×: 2N³ / Θ(N³/T) = Θ(T) FLOP/byte!
      </text>

      {/* Bottom: Clean matmul_tiled with min(ii+T, N) boundary guard */}
      <rect x="16" y="198" width="808" height="132" rx="8" fill="var(--bg-code)" stroke="var(--border-strong)" />
      <text x="30" y="218" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        #define T 32  // Tiled i-k-j micro-kernel with safe N % T != 0 boundary guards
      </text>
      <text x="30" y="236" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        for (int ii = 0; ii &lt; N; ii += T)  for (int kk = 0; kk &lt; N; kk += T)  for (int jj = 0; jj &lt; N; jj += T) {'{'}
      </text>
      <text x="30" y="253" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        {'  '}int i_end = min(ii + T, N), k_end = min(kk + T, N), j_end = min(jj + T, N);
      </text>
      <text x="30" y="270" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        {'  '}for (int i = ii; i &lt; i_end; i++)  for (int k = kk; k &lt; k_end; k++) {'{'}
      </text>
      <text x="30" y="287" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'    '}double a_ik = A[i * N + k];  // hoisted scalar in register!
      </text>
      <text x="30" y="304" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'    '}for (int j = jj; j &lt; j_end; j++) C[i * N + j] += a_ik * B[k * N + j];  // unit-stride (+8 B) in L1d!
      </text>
      <text x="30" y="320" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        {'  } }'}
      </text>
    </svg>
  );
}

function HftAndCacheDataStructuresSvg() {
  return (
    <svg
      viewBox="0 0 840 338"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Top: HFT synthetic dummy-order cache warming path suppressing only the NIC doorbell write. Bottom: Pointer-chasing linked lists compared against SwissTable flat open-addressed hash maps and cache-line-aligned B+Trees"
    >
      <defs>
        <marker
          id="hftArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="hftArrowDanger"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top Panel: HFT Dummy-Order Cache Warming */}
      <rect x="16" y="8" width="808" height="128" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="28" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Ultra-Low-Latency HFT Cache Warming (Eliminating 200–800 ns Cold-Path Misses)
      </text>

      {[
        { x: 28, w: 132, title: 'Synthetic Tick', sub: 'Every ~5–20 µs', tone: 'var(--purple-soft)', stroke: 'var(--purple)', fg: 'var(--purple)' },
        { x: 184, w: 138, title: 'UDP Decode', sub: 'Warms L1i + BTB', tone: 'var(--ok-soft)', stroke: 'var(--ok)', fg: 'var(--ok)' },
        { x: 346, w: 148, title: 'Order Book + Risk', sub: 'Warms L1d + dTLB', tone: 'var(--ok-soft)', stroke: 'var(--ok)', fg: 'var(--ok)' },
        { x: 518, w: 138, title: 'Order Encode', sub: 'Same hot path!', tone: 'var(--ok-soft)', stroke: 'var(--ok)', fg: 'var(--ok)' },
        { x: 680, w: 132, title: 'NIC Doorbell ✕', sub: 'Branchless drop!', tone: 'var(--warn-soft)', stroke: 'var(--warn)', fg: 'var(--warn)' },
      ].map((s, idx) => (
        <g key={s.title}>
          <rect x={s.x} y="42" width={s.w} height="48" rx="6" fill={s.tone} stroke={s.stroke} strokeWidth="1.4" />
          <text x={s.x + s.w / 2} y="62" textAnchor="middle" fontSize="9.4" fontWeight="700" fill={s.fg}>
            {s.title}
          </text>
          <text x={s.x + s.w / 2} y="79" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {s.sub}
          </text>
          {idx < 4 && (
            <line
              x1={s.x + s.w}
              y1="66"
              x2={s.x + s.w + 22}
              y2="66"
              stroke="var(--ok)"
              strokeWidth="1.8"
              markerEnd="url(#hftArrowOk)"
            />
          )}
        </g>
      ))}
      <text x="30" y="110" fontSize="8.7" fill="var(--text-secondary)">
        <tspan fontWeight="700">Kernel-bypass</tspan> polls NIC ring buffers in user space; dummy orders suppress only the final{' '}
        <tspan fontWeight="700">NIC hardware doorbell</tspan> (PCIe TX trigger) via masked pointer!
      </text>
      <text x="30" y="125" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Result: Real exchange packet hits 100% warm L1i, L1d, L2, dTLB &amp; branch predictors → sub-µs p99.99 latency.
      </text>

      {/* Bottom Panel: Cache-Conscious Data Structures */}
      <text x="16" y="160" fontSize="11" fontWeight="700" fill="var(--text)">
        2. Cache-Conscious Data Structures: Defeating Pointer Chasing (MLP = 1 → Contiguous Lines)
      </text>

      {/* Card 1: Linked List / RB-Tree */}
      <rect x="16" y="170" width="256" height="156" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="190" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Linked List / std::map (Anti-Pattern)
      </text>
      {[0, 1, 2].map((i) => (
        <g key={`ll-${i}`}>
          <rect x={28 + i * 80} y="202" width="58" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
          <text x={57 + i * 80} y="216" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
            Node {i}
          </text>
          <text x={57 + i * 80} y="229" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--danger)">
            75 ns!
          </text>
          {i < 2 && (
            <line
              x1={86 + i * 80}
              y1="218"
              x2={106 + i * 80}
              y2="218"
              stroke="var(--danger)"
              strokeWidth="1.6"
              markerEnd="url(#hftArrowDanger)"
            />
          )}
        </g>
      ))}
      <text x="28" y="256" fontSize="8.6" fill="var(--text)">
        • <tspan fontFamily="var(--font-mono)">p = p-&gt;next</tspan> serializes loads: MLP = 1
      </text>
      <text x="28" y="274" fontSize="8.6" fill="var(--text-secondary)">
        • 1 DRAM miss per hop (random heap pages)
      </text>
      <text x="28" y="292" fontSize="8.6" fill="var(--text-secondary)">
        • RB-tree (1M keys): ~20 pointer-chase hops
      </text>
      <text x="28" y="313" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Leaves 15 of 16 MSHRs completely idle!
      </text>

      {/* Card 2: SwissTable / hashbrown */}
      <rect x="292" y="170" width="256" height="156" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="304" y="190" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        SwissTable / Rust hashbrown
      </text>
      <rect x="304" y="202" width="232" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="420" y="216" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        16 B Control Group (16 × 1-byte H2 tags)
      </text>
      <text x="420" y="229" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 SSE2/NEON op probes 16 slots in 1 line!
      </text>
      <text x="304" y="256" fontSize="8.6" fill="var(--text)">
        • Flat open addressing (zero bucket lists)
      </text>
      <text x="304" y="274" fontSize="8.6" fill="var(--text-secondary)">
        • 7-bit hash fingerprint filters mismatches
      </text>
      <text x="304" y="292" fontSize="8.6" fill="var(--text-secondary)">
        • Usually 1 cache miss for control + 1 for K/V
      </text>
      <text x="304" y="313" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        2–4× faster than chained std::unordered_map!
      </text>

      {/* Card 3: Cache-Line B+Tree */}
      <rect x="568" y="170" width="256" height="156" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="580" y="190" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Cache-Line-Aligned B+Tree
      </text>
      <rect x="580" y="202" width="232" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="696" y="216" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        [K0 | K1 | K2 | K3 | K4 | K5 | K6]
      </text>
      <text x="696" y="229" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        64–256 B packed node (high fanout B)
      </text>
      <text x="580" y="256" fontSize="8.6" fill="var(--text)">
        • Packs 7–31 keys inside 1–4 cache lines
      </text>
      <text x="580" y="274" fontSize="8.6" fill="var(--text-secondary)">
        • Slashes 1M-key depth from ~20 → ~4–5 hops
      </text>
      <text x="580" y="292" fontSize="8.6" fill="var(--text-secondary)">
        • Contiguous leaves enable sequential scans
      </text>
      <text x="580" y="313" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        Used by Abseil btree_map, Rust BTreeMap &amp; DBs!
      </text>
    </svg>
  );
}

function ProductionMemoryPlaybookSvg() {
  return (
    <svg
      viewBox="0 0 840 342"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Three production memory engineering pillars: perf Top-Down memory-bound diagnosis, Linux NUMA first-touch cross-socket trap and numactl fixes, and Kubernetes shared L3 noisy-neighbor isolation with Intel RDT CAT and resctrl"
    >
      {/* Pillar 1: perf Top-Down */}
      <rect x="16" y="10" width="260" height="320" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        1. perf Top-Down Memory Triage
      </text>
      <text x="28" y="46" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        perf stat --topdown -e LLC-load-misses
      </text>

      {[
        { y: 58, title: 'L1 Bound', metric: 'L1-dcache-load-misses', diag: '4K set conflict / AoS waste / store forwarding', tone: 'var(--ok-soft)', stroke: 'var(--ok)', fg: 'var(--ok)' },
        { y: 122, title: 'L3 / LLC Bound', metric: 'LLC MPKI > 10–15', diag: 'Working set spills L2; check tile size & LLC sharing', tone: 'var(--purple-soft)', stroke: 'var(--purple)', fg: 'var(--purple)' },
        { y: 186, title: 'DRAM Latency Bound', metric: 'High MPKI, low FB_FULL', diag: 'Pointer chasing (MLP=1) or remote NUMA (135 ns)', tone: 'var(--warn-soft)', stroke: 'var(--warn)', fg: 'var(--warn)' },
        { y: 250, title: 'DRAM Bandwidth Bound', metric: 'L1D_PEND_MISS.FB_FULL', diag: 'All 16 MSHRs saturated → switch to SoA / NT stores', tone: 'var(--danger-soft)', stroke: 'var(--danger)', fg: 'var(--danger)' },
      ].map((p) => (
        <g key={p.title}>
          <rect x="28" y={p.y} width="236" height="56" rx="5" fill={p.tone} stroke={p.stroke} strokeWidth="1.2" />
          <text x="38" y={p.y + 16} fontSize="9.2" fontWeight="700" fill={p.fg}>
            {p.title}
          </text>
          <text x="38" y={p.y + 31} fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
            {p.metric}
          </text>
          <text x="38" y={p.y + 46} fontSize="7.8" fill="var(--text-secondary)">
            {p.diag}
          </text>
        </g>
      ))}

      {/* Pillar 2: NUMA First-Touch Cliff */}
      <rect x="290" y="10" width="260" height="320" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="302" y="31" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        2. NUMA First-Touch Trap (135 ns!)
      </text>
      <text x="302" y="46" fontSize="8.3" fill="var(--text-muted)">
        Closes the loop on Slide 1’s cross-socket bar
      </text>

      {/* Dual socket diagram */}
      <rect x="302" y="58" width="110" height="74" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="357" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Socket 0
      </text>
      <text x="357" y="89" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Main thread
      </text>
      <text x="357" y="103" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        memset(buf,0)
      </text>
      <text x="357" y="120" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--ok)">
        100% RAM here!
      </text>

      <rect x="428" y="58" width="110" height="74" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="483" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Socket 1
      </text>
      <text x="483" y="89" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Workers 16..31
      </text>
      <text x="483" y="103" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        UPI/xGMI hop
      </text>
      <text x="483" y="120" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--danger)">
        135 ns remote!
      </text>

      <line x1="428" y1="95" x2="414" y2="95" stroke="var(--danger)" strokeWidth="2.4" />

      <rect x="302" y="144" width="236" height="84" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="312" y="162" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Why Linux First-Touch Bites:
      </text>
      <text x="312" y="178" fontSize="8.1" fill="var(--text-secondary)">
        Linux assigns physical RAM on the socket
      </text>
      <text x="312" y="192" fontSize="8.1" fill="var(--text-secondary)">
        that FIRST writes (page-faults) each 4 KiB
      </text>
      <text x="312" y="206" fontSize="8.1" fill="var(--text-secondary)">
        page — single-threaded init pins everything
      </text>
      <text x="312" y="220" fontSize="8.1" fill="var(--danger)">
        on Socket 0, cutting bandwidth in half!
      </text>

      <rect x="302" y="238" width="236" height="80" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="312" y="255" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Production Fixes:
      </text>
      <text x="312" y="272" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Parallel first-touch per worker thread
      </text>
      <text x="312" y="288" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • numactl --cpunodebind=0 --membind=0
      </text>
      <text x="312" y="304" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        • numactl --interleave=all (shared DBs)
      </text>

      {/* Pillar 3: Cloud / K8s Shared-L3 Noisy Neighbors */}
      <rect x="564" y="10" width="260" height="320" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="576" y="31" fontSize="10.6" fontWeight="700" fill="var(--purple)">
        3. Cloud / K8s L3 Noisy Neighbors
      </text>
      <text x="576" y="46" fontSize="8.3" fill="var(--text-muted)">
        Isolating shared LLC ways via Intel RDT/CAT
      </text>

      {/* Unisolated L3 */}
      <rect x="576" y="58" width="236" height="66" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="586" y="75" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Default: Unpartitioned Shared L3
      </text>
      <text x="586" y="91" fontSize="8.1" fill="var(--text-secondary)">
        Pod B (batch ETL / video) streams 100 MiB →
      </text>
      <text x="586" y="106" fontSize="8.1" fontWeight="700" fill="var(--danger)">
        evicts Pod A’s hot RPC/DB index → p99 3×!
      </text>

      {/* Partitioned L3 with Intel CAT bitmasks */}
      <rect x="576" y="136" width="236" height="104" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="586" y="153" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Intel RDT / CAT (Way Bitmask Partitioning)
      </text>
      <text x="586" y="169" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        12-Way Shared LLC (Way 0 .. Way 11):
      </text>
      {/* 12 way boxes: 0..8 Pod A, 9..11 Pod B */}
      {Array.from({ length: 12 }, (_, w) => (
        <rect
          key={`cat-${w}`}
          x={586 + w * 18}
          y="178"
          width="15"
          height="24"
          rx="2"
          fill={w < 9 ? 'var(--ok-soft)' : 'var(--warn-soft)'}
          stroke={w < 9 ? 'var(--ok)' : 'var(--warn)'}
          strokeWidth="1.2"
        />
      ))}
      <text x="665" y="216" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Pod A (API): 0x1FF (9 ways)
      </text>
      <text x="665" y="230" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Pod B (Batch): 0xE00 (3 ways)
      </text>

      <rect x="576" y="250" width="236" height="68" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="586" y="267" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Linux Control Plane (/sys/fs/resctrl):
      </text>
      <text x="586" y="284" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        echo &quot;L3:0=1ff&quot; &gt; .../api/schemata
      </text>
      <text x="586" y="300" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--warn)">
        echo &quot;L3:0=e00&quot; &gt; .../batch/schemata
      </text>
      <text x="586" y="313" fontSize="7.7" fill="var(--text-muted)">
        Hardware enforces zero cross-tenant eviction!
      </text>
    </svg>
  );
}

const AOS_SOA_CODE = `/* 1. Array of Structs (AoS): 64 B per Order — only 8 B used! */
struct OrderAoS {
    double price;        // 8 B (hot field we scan)
    uint64_t order_id;   // 8 B (cold during price sum)
    char symbol[16];     // 16 B (cold)
    double qty;          // 8 B (cold)
    uint64_t ts_ns;      // 8 B (cold)
    char pad[16];        // 16 B → total = 64 B (1 full cache line!)
};

double sum_prices_aos(const struct OrderAoS *orders, size_t n) {
    double acc = 0.0;
    for (size_t i = 0; i < n; i++)
        acc += orders[i].price; // 12.5% line utilization (56 B wasted/line!)
    return acc;
}

/* 2. Struct of Arrays (SoA): 8 prices packed per 64 B cache line! */
struct OrdersSoA {
    double *price;       // Contiguous: 100% cache-line utilization + AVX-512!
    uint64_t *order_id;
    double *qty;
};

double sum_prices_soa(const struct OrdersSoA *o, size_t n) {
    double acc = 0.0;
    for (size_t i = 0; i < n; i++)
        acc += o->price[i];     // 8× fewer cache lines fetched → 4–8× faster!
    return acc;
}

/* 3. Hot/Cold Struct Splitting (when objects still need per-record identity) */
struct OrderHot  { double price; double qty; uint32_t cold_idx; }; // 24 B hot!
struct OrderCold { uint64_t order_id; char symbol[16]; uint64_t ts_ns; };`;

export const dramAndCacheOptimizationTopic: Topic = {
  id: 'dram-and-cache-optimization',
  number: '5.3',
  title: 'DRAM Internals, Cache-Aware Code & Rowhammer',
  summary:
    'Inside physical DRAM banks and sense-amplifier row buffers (tRP/tRCD/tCAS), DDR5 vs. HBM3e bandwidth trade-offs, the Rowhammer hardware security attack and defenses, and production AoS/SoA, loop tiling, and HFT cache-warming techniques.',
  status: 'ready',
  sections: [
    {
      id: 'dram-internals-and-rowhammer',
      number: '5.3.1',
      title: 'DRAM Banks, Row Buffers, DDR5 vs. HBM3e & Rowhammer Security',
      depth: 'internals',
      summary:
        'Why DRAM is NOT uniform random-access memory: open-row locality vs. row-buffer conflicts, 2.5D HBM3e vs. DDR5 bandwidth physics, and how Rowhammer breaks OS isolation from Ring 3.',
      prerequisites: [
        'Section 5.1 (Cache Lines & DRAM Latency)',
        'Section 5.2 (MSHRs & Bank-Level MLP)',
      ],
      terms: [
        'DIMM',
        'Rank',
        'Bank',
        'Row Buffer',
        'Sense Amplifiers',
        'tRP',
        'tRCD',
        'tCAS',
        'tREFI',
        'FR-FCFS',
        'DDR5',
        'HBM3e',
        'Rowhammer',
        'TRR',
        'RFM',
        'PRAC',
      ],
      slides: [
        {
          id: 'dram-physical-architecture',
          title: 'Inside DRAM: Channels, Ranks, Banks & Row-Buffer Timing (tRP / tRCD / tCAS)',
          subtitle:
            'Every DRAM bank contains an ~8 KiB Row Buffer (sense amplifiers). A Row-Buffer Hit takes ~15 ns; a Row-Buffer Conflict stalls 3× longer (~45 ns) inside the DRAM chip alone.',
          tag: 'DRAM Microarchitecture',
          takeaway:
            'DRAM is a 2D destructive-read capacitor array with per-bank row caches — spatial locality saves cycles in DRAM just as dramatically as in L1 SRAM.',
          visual: <DramHierarchySvg />,
          terms: [
            'IMC',
            'Channel',
            'DIMM',
            'Rank',
            'Bank',
            'Row Buffer',
            'Sense Amplifiers',
            'tRP',
            'tRCD',
            'tCAS',
            'tRAS',
            'tREFI',
          ],
          notes: (
            <>
              <p>
                Walk down the physical hierarchy from the CPU’s{' '}
                <strong>Integrated Memory Controller (IMC)</strong> to a single capacitor cell:
              </p>
              <ul>
                <li>
                  <strong>Channel → DIMM → Rank:</strong> A server CPU connects to 8–12 independent
                  memory <strong>Channels</strong>, each holding 1–2 plug-in{' '}
                  <strong>DIMMs (Dual In-line Memory Modules)</strong>. A DIMM is organized into{' '}
                  <strong>Ranks</strong> — groups of DRAM chips operated in lockstep to match the
                  channel’s data width (for example, eight <code>×8</code>-bit chips gang together
                  to form one 64-bit DDR4 channel, or four <code>×8</code> chips per 32-bit DDR5
                  sub-channel). Each Rank contains 16–32 independent <strong>Banks</strong> that can
                  service requests in parallel.
                </li>
                <li>
                  <strong>Destructive Read &amp; Sense Amplifiers:</strong> Each bit lives as tiny
                  charge (~10–25 fF) on a 1-transistor/1-capacitor (<strong>1T1C</strong>) cell.
                  Activating a row discharges its capacitors onto vertical bitlines (a{' '}
                  <strong>destructive read</strong>!), where <strong>Sense Amplifiers</strong>{' '}
                  amplify the tiny voltage swing and latch the entire <strong>~8 KiB row</strong>{' '}
                  into the bank’s <strong>Row Buffer</strong> (which also restores charge to the
                  capacitors):
                </li>
              </ul>
              <ul>
                <li>
                  <strong>Row-Buffer Hit (~15 ns):</strong> Target row is already open in the sense
                  amplifiers. The IMC sends only a Column Address Strobe (<code>CAS</code>), paying{' '}
                  <MathFormula tex="t_{\text{CAS}}" /> (also written <MathFormula tex="t_{\text{CL}}" />,
                  CAS Latency).
                </li>
                <li>
                  <strong>Row-Buffer Empty / Closed (~30 ns):</strong> Bank is precharged. The IMC
                  sends Activate (<code>ACT</code>, paying <strong>Row-to-Column Delay</strong>{' '}
                  <MathFormula tex="t_{\text{RCD}}" />), then <code>CAS</code> (
                  <MathFormula tex="t_{\text{CAS}}" />).
                </li>
                <li>
                  <strong>Row-Buffer Conflict (~45 ns):</strong> A <em>different</em> row is open in
                  that bank! The IMC must first Precharge (<code>PRE</code>, paying{' '}
                  <strong>Row Precharge</strong> <MathFormula tex="t_{\text{RP}}" />, after the
                  minimum <strong>Row Active Time</strong> <MathFormula tex="t_{\text{RAS}}" />),
                  then <code>ACT</code> (<MathFormula tex="t_{\text{RCD}}" />), then{' '}
                  <code>CAS</code> (<MathFormula tex="t_{\text{CAS}}" />)!
                </li>
              </ul>
              <p>
                Because capacitors leak continuously, DRAM also requires periodic{' '}
                <strong>Auto-Refresh</strong> every <strong>Refresh Interval</strong> (
                <code>tREFI</code> = 3.9 µs in DDR5 / 7.8 µs in DDR4, refreshing every row within a
                32 ms DDR5 or 64 ms DDR4 retention window), consuming ~3–8% of effective bandwidth.
              </p>
              <Callout kind="invariant" title="Reconciling ~45 ns DRAM Core Time vs. ~75 ns CPU-to-DRAM Latency">
                Why did Slide 1 report <strong>~75 ns</strong> for local DDR5 DRAM while a DRAM Row
                Conflict here is <strong>~45 ns</strong>? Because <code>tRP + tRCD + tCAS</code>{' '}
                measures only the <em>DRAM array core</em>! End-to-end CPU load latency adds ~30 ns
                of on-die overhead: L1d + L2 + L3 miss probes (~15 ns), on-die mesh traversal to the
                IMC, IMC queue &amp; DDR PHY serialization, and returning the 64 B burst to the core.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Memory Systems: Cache, DRAM, Disk',
              authors: 'Bruce Jacob, Spencer Ng, David Wang',
              year: 2007,
              note: 'Definitive deep reference on DRAM timing constraints (tRP, tRCD, tCAS, tRAS) and memory controllers.',
            },
          ],
        },
        {
          id: 'dram-scheduling-interleaving-hbm',
          title: 'DRAM Scheduling, XOR Bank Interleaving & Bandwidth Physics (DDR5 vs. HBM3e)',
          subtitle:
            'How memory controllers reorder requests to maximize open-row hits, hash addresses across 32 banks, and why AI GPUs trade DDR5 DIMMs for 1,024-bit 2.5D HBM3e stacks.',
          tag: 'Bandwidth & Packaging',
          fragments: 1,
          takeaway:
            'FR-FCFS harvests row-buffer hits while XOR bank hashing prevents power-of-2 bank conflicts; verify channel balance with dmidecode -t memory and unc_m_cas_count.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0}>
                <DramSchedulingAndHbmSvg />
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', padding: '0.45rem 0.7rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Production Channel &amp; Bandwidth Audit:</strong>{' '}
                  Check symmetric DIMM slot population with <code className="mono">dmidecode -t memory</code> (unbalanced channels cut peak bandwidth 50%!) and measure live IMC CAS traffic via{' '}
                  <code className="mono">perf stat -e unc_m_cas_count.rd,unc_m_cas_count.wr</code>.
                </div>
              </Fragment>
            </div>
          ),
          terms: [
            'FR-FCFS',
            'XOR bank hashing',
            'Bank-Level Parallelism',
            'DDR5',
            'HBM3e',
            'TSV',
            '2.5D silicon interposer',
            'pJ/bit',
          ],
          notes: (
            <>
              <p>
                A raw DRAM array is slow and conflict-prone; two memory-controller mechanisms turn
                it into a high-throughput engine:
              </p>
              <ul>
                <li>
                  <strong>FR-FCFS Scheduling (Rixner et al., ISCA 2000):</strong> When
                  multiple MSHR misses queue at the IMC, First-Ready First-Come-First-Served prioritizes any request that{' '}
                  <strong>hits an already-open row buffer</strong> (~15 ns) ahead of older requests
                  requiring a 45 ns row conflict — while capping consecutive hit bypasses so older
                  requests never starve.
                </li>
                <li>
                  <strong>Open-Page vs. Closed-Page Policy &amp; <code>tFAW</code>/<code>tRFC</code>:</strong>{' '}
                  <em>Open-Page</em> keeps rows open for spatial streams (ideal for sequential/single-thread workloads), whereas{' '}
                  <em>Closed-Page</em> immediately auto-precharges after a burst (cutting latency from 45 ns to 30 ns on chaotic multi-core random traffic). Meanwhile, the Four-Activate Window (<code>tFAW</code>) limits current spikes across banks, and periodic refresh stalls (<code>tRFC</code>) pause bank access!
                </li>
                <li>
                  <strong>XOR Bank Interleaving:</strong> Just like power-of-2 array strides can
                  thrash a single L1d cache set (Sec 5.1.2), naive address-to-bank mapping causes
                  power-of-2 strides to hammer a single DRAM bank with relentless row conflicts!
                  Modern IMCs XOR upper physical row bits with the bank-index bits so strided
                  accesses spread uniformly across all 32 DDR5 banks, unlocking full{' '}
                  <strong>Bank-Level Parallelism (BLP)</strong>.
                </li>
              </ul>
              <Callout kind="production" title="DDR5 vs. HBM3e: Capacity vs. Bandwidth Physics">
                <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem' }}>
                  <li>
                    <strong>DDR5-6400 (Server CPUs):</strong> Off-package socketed DIMMs over a
                    64-bit PCB channel (split into two independent 32-bit sub-channels for finer
                    64 B burst efficiency), delivering ~<strong>51.2 GB/s per channel</strong>{' '}
                    (~400–614 GB/s across 8–12 channels) and scaling to <strong>1–4 TiB/socket</strong>{' '}
                    at low $/GB — but driving centimeter-long motherboard traces costs ~12–15{' '}
                    <strong>pJ/bit</strong> (picojoules per bit).
                  </li>
                  <li>
                    <strong>HBM3e (AI GPUs &amp; Accelerators):</strong> Stacks 8–12 DRAM dies
                    vertically using microscopic copper vertical wires called{' '}
                    <strong>Through-Silicon Vias (TSVs)</strong>, placed millimeters from the
                    compute die on a <strong>2.5D silicon interposer</strong> (a passive silicon
                    substrate carrying thousands of ultra-dense micro-wires). Each stack exposes a
                    massive <strong>1,024-bit bus</strong> at lower per-pin clock for ~
                    <strong>1.2 TB/s per stack</strong> — giving GPUs like NVIDIA H200/B200{' '}
                    <strong>4.8–8.0 TB/s</strong> at ~3× lower energy (~4 pJ/bit), trading away
                    socketed upgradability and multi-terabyte capacity!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Memory Access Scheduling',
              authors: 'Scott Rixner, William J. Dally, Ujval J. Kapasi, Peter Mattson & John D. Owens',
              venue: 'ISCA',
              year: 2000,
              note: 'Introduced FR-FCFS scheduling to exploit open DRAM row buffers without starving older misses.',
            },
          ],
        },
        {
          id: 'rowhammer-hardware-security',
          title: 'Hardware Security: Rowhammer (Kim et al., ISCA 2014)',
          subtitle:
            'Repeatedly activating adjacent DRAM rows induces charge leakage across nanometer-spaced wordlines — flipping bits in kernel/VM memory without ever writing to it.',
          tag: 'Hardware Security',
          fragments: 1,
          takeaway:
            'Process isolation assumes bits in DRAM stay put unless written; Rowhammer breaks that boundary via bank crosstalk — monitor ECC corrected-error spikes live via edac-util -v.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0}>
                <RowhammerAttackSvg />
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)', padding: '0.45rem 0.7rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--danger)' }}>Fleet ECC / Rowhammer Telemetry:</strong>{' '}
                  Audit DIMM corrected-error (CE) and uncorrectable-error (UE) counters via{' '}
                  <code className="mono">edac-util -v</code> or{' '}
                  <code className="mono">cat /sys/devices/system/edac/mc/mc*/ce_count</code> — sudden CE bursts on one rank signal either a failing DIMM or active disturbance hammering.
                </div>
              </Fragment>
            </div>
          ),
          terms: [
            'Rowhammer',
            'disturbance error',
            'clflush',
            'mfence',
            'PTE',
            'ECC',
            'SEC-DED',
            'TRR',
            'TRRespass',
            'RFM',
            'PRAC',
          ],
          notes: (
            <>
              <p>
                As DRAM manufacturing shrank below ~20 nm, adjacent wordlines and 1T1C capacitors
                packed so tightly that toggling a wordline’s voltage rapidly (<code>ACT</code> →{' '}
                <code>PRE</code>) couples electromagnetic noise and sub-threshold leakage into
                physically neighboring rows. In <strong>Kim et al. (ISCA 2014)</strong>, researchers
                tested 129 commercial DDR3 modules from all three major DRAM manufacturers and
                discovered that <strong>over 85% exhibited disturbance bit flips</strong> when an
                adjacent row was activated ~139,000 times within a 64 ms refresh interval (in modern
                sub-15 nm DDR4/DDR5 nodes, the threshold has dropped below 5,000–10,000 activations
                inside DDR5’s 32 ms / DDR4’s 64 ms refresh window!).
              </p>
              <p>
                Why did this shatter computer security? Because <code>clflush</code> (cache-line
                flush) and <code>mfence</code> (an x86 memory fence instruction that forces the
                cache flushes to finish before the next load executes) are{' '}
                <strong>unprivileged Ring-3 instructions</strong> — and even without{' '}
                <code>clflush</code>, conflict-miss eviction sets from Section 5.1.2 bypass the
                cache!
              </p>
              <ul>
                <li>
                  <strong>Double-Sided Rowhammer:</strong> An attacker places two attacker-owned
                  rows at physical <code>Row N−1</code> and <code>Row N+1</code> in the{' '}
                  <em>same DRAM bank</em> sandwiching a victim <code>Row N</code>, then alternates
                  reading and flushing both rows so every read forces a DRAM row-buffer conflict (
                  <code>PRE + ACT</code>).
                </li>
                <li>
                  <strong>Kernel &amp; Cloud Compromise (Seaborn &amp; Dullien, Project Zero 2015):</strong>{' '}
                  By spraying Linux page tables across physical RAM and hammering adjacent rows, an
                  unprivileged process flipped a single Physical Frame Number bit inside one of its
                  own <strong>PTEs (Page Table Entries</strong> — the OS kernel records mapping
                  virtual pages to physical frames) so the PTE pointed to the{' '}
                  <em>page table itself</em> — granting arbitrary physical read/write and instant{' '}
                  <strong>Ring-0 root privilege escalation</strong>!
                </li>
              </ul>
              <Callout kind="research" title="The Rowhammer Defense Arms Race: TRR → TRRespass → DDR5 RFM & PRAC">
                <ul>
                  <li>
                    <strong>TRR (Target Row Refresh):</strong> DDR4 vendors added undisclosed
                    in-DRAM sampler circuits to detect hot rows and refresh their neighbors.
                    However, <strong>TRRespass (Frigo et al., IEEE S&amp;P 2020)</strong> defeated
                    TRR on modern DDR4 DIMMs using <em>many-sided</em> patterns (hammering 4–20
                    aggressor rows in a bank to overflow TRR’s tiny internal counter table!).
                  </li>
                  <li>
                    <strong>ECC DRAM (Error-Correcting Code, typically SEC-DED — Single-Error
                    Correction, Double-Error Detection):</strong> Corrects 1-bit flips and halts on
                    2-bit flips, raising attack difficulty — yet <em>ECCploit</em> (Cojocar et al.,
                    IEEE S&amp;P 2019) showed timing side channels can still find exploitable 3-bit
                    flips.
                  </li>
                  <li>
                    <strong>DDR5 RFM (Refresh Management) &amp; PRAC (JEDEC 2024):</strong> DDR5
                    standardized explicit host-to-DRAM <code>RFM</code> commands and{' '}
                    <strong>Per-Row Activation Counting (PRAC)</strong> — storing exact activation
                    counters directly inside every DRAM row so the chip deterministically pauses and
                    refreshes neighbors before any row ever reaches the bit-flip threshold.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Flipping Bits in Memory Without Accessing Them: An Experimental Study of DRAM Disturbance Errors',
              authors: 'Yoongu Kim, Ross Daly, Jeremie Kim, Chris Fallin, Ji Hye Lee, Donghyuk Lee, Chris Wilkerson, Konrad Lai, Onur Mutlu',
              venue: 'ISCA',
              year: 2014,
              note: 'Original discovery and characterization of the Rowhammer vulnerability.',
            },
            {
              label: 'Exploiting the DRAM Rowhammer Bug to Gain Kernel Privileges',
              authors: 'Mark Seaborn, Thomas Dullien',
              venue: 'Google Project Zero / Black Hat USA',
              year: 2015,
            },
            {
              label: 'TRRespass: Exploiting the Many Sides of Target Row Refresh',
              authors: 'Pietro Frigo, Emanuele Vannacci, Hasan Hassan, Victor van der Veen, Onur Mutlu, Cristiano Giuffrida, Herbert Bos, Kaveh Razavi',
              venue: 'IEEE Symposium on Security and Privacy (S&P)',
              year: 2020,
            },
          ],
        },
        {
          id: 'dram-rowbuffer-check',
          title: 'Retrieval Check: DRAM Row-Buffer Timing & Same-Bank Rowhammer Mechanics',
          subtitle:
            'Connect tRP / tRCD / tCAS row-buffer mechanics directly to both streaming latency and double-sided Rowhammer exploits.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A DRAM bank has timing parameters tRP = 15 ns, tRCD = 15 ns, and tCAS = 15 ns. An attacker wants to run a double-sided Rowhammer loop (alternating loads to Row A and Row B after flushing them from CPU caches) to maximize wordline activations (ACT) before the refresh interval expires."
              prompt="What DRAM core latency does each alternating read pay — and why MUST Row A and Row B reside in the SAME DRAM bank rather than two different banks?"
              options={[
                {
                  id: 'a',
                  label: '45 ns (tRP+tRCD+tCAS); same bank forces PRE+ACT whereas two banks hit at 15 ns (0 toggles)',
                  detail: 'Each bank has only one ~8 KiB Row Buffer, so alternating rows in one bank forces repeated Precharge + Activate',
                },
                {
                  id: 'b',
                  label: '15 ns (tCAS only); placing both rows in one bank keeps both open in sense amplifiers',
                  detail: 'A single bank holds two rows in its row buffer at once',
                },
                {
                  id: 'c',
                  label: '30 ns (tRCD+tCAS); DRAM auto-precharges rows after every read across all banks',
                  detail: 'Row buffers never hold data across consecutive reads',
                },
                {
                  id: 'd',
                  label: '45 ns regardless of bank — the IMC issues PRE+ACT+CAS whenever clflush executes',
                  detail: 'clflush directly closes all DRAM row buffers across all banks',
                },
              ]}
              correctId="a"
              explanation="Each DRAM bank has exactly one ~8 KiB Row Buffer (sense amplifiers). If Row A and Row B sat in different banks, Bank 0 would keep Row A open and Bank 1 would keep Row B open — every alternating load would be a 15 ns Row-Buffer Hit (CAS only) with ZERO wordline ACT/PRE toggling and ZERO disturbance leakage! Placing both aggressors in the SAME bank forces a 45 ns Row-Buffer Conflict (PRE + ACT + CAS) on every single access, rapidly toggling the adjacent wordlines to leak charge out of Victim Row N."
            />
          ),
          terms: ['Row-Buffer Conflict', 'tRP', 'tRCD', 'tCAS', 'same-bank Rowhammer'],
          notes: (
            <p>
              This is also why Rowhammer attacks must first reverse-engineer the IMC’s{' '}
              <strong>XOR bank-hashing function</strong> (e.g., via timing differences between 15 ns
              row hits vs. 45 ns row conflicts, as in Pessl et al., <em>DRAMA</em>, USENIX Security
              2016): without knowing which physical addresses map to the <em>same bank</em>, an
              attacker cannot reliably force <code>PRE + ACT</code> toggling!
            </p>
          ),
        },
      ],
    },
    {
      id: 'cache-aware-code-and-hft',
      number: '5.3.2',
      title: 'Cache-Aware Code, Loop Tiling, HFT & Production Memory Debugging',
      depth: 'sota',
      summary:
        'Turning hardware cache geometry into 5–10× real-world speedups: 100% cache-line utilization with SoA, L1-blocked matrix loop tiling, HFT cache warming & flat data structures, and Staff+ perf/NUMA/RDT production triage.',
      prerequisites: [
        'Section 5.1 (64-Byte Cache Lines & Capacity Misses)',
        'Section 5.2 (MSHRs & Stream Prefetchers)',
      ],
      terms: [
        'AoS',
        'SoA',
        'hot/cold splitting',
        'false sharing',
        'loop tiling',
        'operational intensity',
        'HFT cache warming',
        'SwissTable',
        'B+Tree',
        'NUMA first-touch',
        'Intel RDT CAT',
        'perf Top-Down',
      ],
      slides: [
        {
          id: 'aos-soa-and-loop-tiling-walkthrough',
          title: 'Cache-Line Utilization: AoS vs. SoA & Hot/Cold Struct Splitting',
          subtitle:
            'Never fetch 56 bytes of cold metadata just to read an 8-byte hot field — pack hot fields contiguously to slash DRAM traffic by 8× and unlock SIMD vectorization.',
          tag: 'Code Walkthrough',
          takeaway:
            'Converting hot scans from Array of Structs (AoS) to Struct of Arrays (SoA) lifts cache-line utilization from 12.5% to 100%, cutting DRAM traffic 8× and enabling 8-wide SIMD.',
          visual: (
            <CodeWalkthrough
              title="Cache-Line Utilization: AoS → SoA → Hot/Cold Struct Splitting"
              filename="data_layout.c"
              language="c"
              code={AOS_SOA_CODE}
              steps={[
                {
                  title: 'AoS Layout: 87.5% of Every 64 B Cache Line Is Wasted!',
                  tag: 'Anti-Pattern',
                  lines: [2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16],
                  explanation:
                    'Each OrderAoS struct occupies an entire 64-byte cache line. When sum_prices_aos() scans orders[i].price, the CPU must fetch all 64 bytes from DRAM/L3 just to consume 8 bytes — throwing away 56/64 (87.5%) of cache capacity and memory bandwidth! For 10M orders, it streams 640 MB instead of 80 MB.',
                },
                {
                  title: 'SoA Layout: 100% Cache-Line Utilization & AVX-512 Vectorization',
                  tag: '4–8× Speedup',
                  lines: [19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30],
                  explanation:
                    'Struct of Arrays packs 8 contiguous 8-byte doubles into every single 64-byte cache line (100% utilization!). The L2 stream prefetcher runs at peak speed, 8× fewer lines cross the bus, and compilers auto-vectorize 8 additions per instruction using AVX-512 SIMD (vaddpd, Ch. 7). This is why DuckDB, ClickHouse, Apache Arrow, and ECS (Entity Component System) game engines store columns, not rows!',
                },
                {
                  title: 'Hot/Cold Struct Splitting: Best of Both Worlds for OLTP Objects',
                  tag: 'Production Pattern',
                  lines: [32, 33, 34],
                  explanation:
                    'When full SoA complicates object ownership, split structs into a compact Hot array (fields touched on every tick/query) and a separate Cold array (rarely accessed strings/timestamps referenced by index). Packing 2–3 hot records per 64 B line cuts LLC footprint dramatically without rewriting the entire API.',
                },
              ]}
            />
          ),
          terms: ['AoS', 'SoA', 'hot/cold splitting', 'AVX-512', 'ECS', 'false sharing', 'alignas(64)'],
          notes: (
            <>
              <p>
                Notice two key terms bridged to upcoming chapters: <strong>AVX-512</strong> is
                x86-64’s 512-bit SIMD vector extension (covered in Chapter 7) whose{' '}
                <code>vaddpd</code> instruction adds 8 packed <code>double</code>s in a single
                clock — impossible without contiguous SoA arrays! And{' '}
                <strong>ECS (Entity Component System)</strong> is the dominant high-performance game
                and simulation architecture that stores each entity attribute (position, velocity,
                health) in its own contiguous SoA array for 100% cache-line density.
              </p>
              <Callout kind="pitfall" title="Forward Bridge (Ch. 6): When Packing Too Tight Causes False Sharing">
                Packing <em>read-only</em> or single-thread hot fields into the same 64 B line is a
                massive win — but packing <em>independently written per-thread counters</em> into
                the same 64 B line triggers <strong>False Sharing</strong>! Two CPU cores writing
                distinct variables inside the same cache line bounce exclusive ownership back and
                forth under MESI coherence (Chapter 6), stalling 10–50×; isolate per-core write
                counters with <code>alignas(64)</code> padding.
              </Callout>
            </>
          ),
        },
        {
          id: 'loop-tiling-and-operational-intensity',
          title: 'Cache-Blocked Loop Tiling & Operational Intensity (FLOP/Byte)',
          subtitle:
            'Comparing naive i-j-k matrix multiplication against cache-blocked i-k-j tiling — keeping three 32×32 tiles (24 KiB) resident inside L1d to slash DRAM traffic 32×.',
          tag: 'Cache Blocking',
          takeaway:
            'Blocking a 2D loop into T×T tiles sized to fit inside L1d reuses every fetched 64 B line T times — raising operational intensity from O(1) to Θ(T) FLOP/byte.',
          visual: <LoopTilingL1dSvg />,
          terms: [
            'loop tiling',
            'cache blocking',
            'FLOP',
            'operational intensity',
            'arithmetic intensity',
            'i-k-j loop order',
            'boundary guard',
          ],
          notes: (
            <>
              <p>
                Two definitions bridge cache optimization directly to the{' '}
                <strong>Roofline performance model</strong> (Chapter 7): a{' '}
                <strong>FLOP</strong> is one Floating-Point Operation (multiply or add), and{' '}
                <strong>Operational Intensity</strong> (also called <em>Arithmetic Intensity</em>)
                is the ratio of compute work to off-chip memory traffic:{' '}
                <MathFormula tex="I = \text{FLOPs} / \text{Bytes transferred from DRAM}" />. A kernel
                with low <MathFormula tex="I" /> is <em>memory-bandwidth-bound</em>; raising{' '}
                <MathFormula tex="I" /> unlocks full CPU/GPU compute throughput!
              </p>
              <p>
                Multiplying two <MathFormula tex="N \times N" /> matrices performs{' '}
                <MathFormula tex="2N^3" /> FLOPs:
              </p>
              <ul>
                <li>
                  <strong>Naive <code>i-j-k</code> loop:</strong> Accessing <code>B[k][j]</code>{' '}
                  strides across rows by <MathFormula tex="8N" /> bytes. For{' '}
                  <MathFormula tex="N = 2048" />, matrix <MathFormula tex="B" /> (32 MiB) spills out
                  of L1/L2 before the next <code>j</code> reuses it — streaming{' '}
                  <MathFormula tex="\Theta(N^3)" /> bytes from DRAM for an operational intensity of
                  only <MathFormula tex="O(1)" /> FLOP/byte!
                </li>
                <li>
                  <strong>Tiled <code>i-k-j</code> micro-kernel:</strong> Choosing block size{' '}
                  <MathFormula tex="T \approx \sqrt{C_{\text{L1}} / (3 \cdot 8)}" /> (for a 32 KiB
                  L1d, <MathFormula tex="T = 32 \implies 3 \times 32^2 \times 8\text{ B} = 24\text{ KiB}" />)
                  keeps tiles of <code>A</code>, <code>B</code>, and <code>C</code> simultaneously
                  resident in L1d. Reordering inner loops to <code>i → k → j</code> hoists{' '}
                  <code>A[i][k]</code> into a register while sweeping both <code>B[k][j]</code> and{' '}
                  <code>C[i][j]</code> at unit stride (+8 B). Every fetched line is reused{' '}
                  <MathFormula tex="T = 32" /> times, slashing DRAM traffic to{' '}
                  <MathFormula tex="\Theta(N^3 / T)" /> bytes and boosting operational intensity by{' '}
                  <MathFormula tex="T\times" />!
                </li>
              </ul>
              <Callout kind="pitfall" title="Always Guard Tile Boundaries When N % T != 0">
                Real-world matrices rarely have dimensions divisible by <code>T = 32</code>. Always
                clamp inner loop upper bounds with <code>min(ii + T, N)</code>,{' '}
                <code>min(kk + T, N)</code>, and <code>min(jj + T, N)</code> (as shown above) so
                edge tiles never read or corrupt out-of-bounds memory!
              </Callout>
            </>
          ),
        },
        {
          id: 'hft-cache-warming-and-data-structures',
          title: 'HFT Cache Warming & Cache-Conscious Data Structures',
          subtitle:
            'How ultra-low-latency trading gateways keep L1i/L1d/dTLB hot between market bursts — and how SwissTable and cache-aligned B+Trees defeat pointer chasing.',
          tag: 'Systems Craft',
          takeaway:
            'Eliminate cold-path misses with synthetic dummy ticks (HFT) and eliminate serial pointer chasing (MLP=1) by packing keys/metadata into contiguous 64 B cache lines.',
          visual: <HftAndCacheDataStructuresSvg />,
          terms: [
            'HFT cache warming',
            'kernel-bypass',
            'NIC doorbell',
            'SwissTable',
            'hashbrown',
            'B+Tree',
            'pointer chasing',
          ],
          notes: (
            <>
              <p>
                <strong>1. HFT Synthetic Cache Warming:</strong> Ultra-low-latency High-Frequency
                Trading (HFT) gateways use <strong>kernel-bypass</strong> networking (polling
                Solarflare/Mellanox NIC ring buffers directly from user space, skipping OS syscalls
                and interrupts). Yet between market bursts, the hot path can sit idle for tens of
                milliseconds while background noise evicts L1i code, L1d order-book lines, dTLB
                entries, and branch-predictor history — adding <strong>200–800 ns</strong> of cold
                misses on the first real tick! Production engines continuously pump synthetic{' '}
                <strong>dummy ticks</strong> through the <em>exact same</em> functions every few
                microseconds, suppressing only the final <strong>NIC hardware doorbell write</strong>{' '}
                (the memory-mapped PCIe register write that triggers physical packet transmission)
                via branchless pointer masking so the branch predictor is never mis-trained.
              </p>
              <p>
                <strong>2. Cache-Conscious Data Structures:</strong> Classic textbook structures
                (linked lists, chained <code>std::unordered_map</code>, red-black{' '}
                <code>std::map</code>) scatter small nodes across the heap, causing a 75 ns DRAM
                miss per pointer hop at MLP = 1. Modern production libraries redesign around 64 B
                cache lines:
              </p>
              <ul>
                <li>
                  <strong>Google SwissTable / Rust <code>hashbrown</code>:</strong> Stores a flat
                  open-addressed array paired with a dense 16-byte control-byte metadata array (7-bit
                  hash fingerprints). A single 16-byte SSE2/NEON SIMD instruction checks 16 slots
                  simultaneously inside <em>one</em> cache line — running 2–4× faster than chained
                  buckets!
                </li>
                <li>
                  <strong>Cache-Line-Aligned B+Trees (Abseil <code>btree_map</code>, Rust{' '}
                  <code>BTreeMap</code>, database indexes):</strong> Packing 7–31 sorted keys into
                  64–256 B nodes slashes a 1M-key tree’s height from ~20 pointer hops (RB-tree) to
                  just 4–5 cache-friendly steps!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'production-memory-debugging-numa-rdt',
          title: 'Production Memory Debugging: perf Top-Down, NUMA First-Touch & Cloud L3 Noisy Neighbors',
          subtitle:
            'A Staff+ production playbook for triaging memory stalls with hardware performance counters, avoiding the 135 ns NUMA cliff, and isolating multi-tenant Kubernetes L3 caches.',
          tag: 'Staff+ Production',
          takeaway:
            'Use perf Top-Down + MPKI/FB_FULL to pinpoint L1 vs. L3 vs. DRAM stalls, fix NUMA first-touch with parallel init or numactl, and isolate shared L3 ways via Intel RDT/CAT.',
          visual: <ProductionMemoryPlaybookSvg />,
          terms: [
            'perf Top-Down',
            'LLC MPKI',
            'L1D_PEND_MISS.FB_FULL',
            'NUMA first-touch',
            'numactl',
            'noisy neighbor',
            'Intel RDT',
            'CAT',
            'resctrl',
          ],
          notes: (
            <>
              <p>
                When a production service burns high CPU yet achieves low IPC, run this three-step
                hardware memory playbook:
              </p>
              <ol>
                <li>
                  <strong>Triage with <code>perf</code> Top-Down (Yasin, ISPASS 2014):</strong>{' '}
                  Start with <code>perf stat --topdown</code> and{' '}
                  <code>perf stat -e instructions,L1-dcache-load-misses,LLC-load-misses,l1d_pend_miss.fb_full</code>.
                  High <strong>L1 Bound</strong> points to AoS waste, 4K set conflicts, or Ch. 4
                  store-forwarding stalls. High <strong>LLC MPKI</strong> (&gt;10–15) with low{' '}
                  <code>FB_FULL</code> means <strong>DRAM Latency Bound</strong> (serial pointer
                  chasing or cross-socket NUMA). High <code>L1D_PEND_MISS.FB_FULL</code> means all
                  16 L1d MSHRs are saturated — you are <strong>DRAM Bandwidth Bound</strong> (fix
                  with SoA, loop tiling, or non-temporal stores).
                </li>
                <li>
                  <strong>Close the Loop on Slide 1’s 135 ns NUMA Cliff:</strong> On dual-socket
                  servers, Linux uses a <strong>First-Touch</strong> page-allocation policy: physical
                  RAM is allocated on whichever CPU socket <em>first writes</em> (page-faults) each
                  4 KiB page. If Thread 0 on Socket 0 calls <code>calloc()</code> or zeroes a 64 GiB
                  matrix before spawning worker threads, 100% of the data lands on Socket 0 — forcing
                  Socket 1 cores across the UPI/xGMI interconnect at <strong>~135 ns</strong> and
                  halving effective memory bandwidth! Fix via <strong>parallel first-touch</strong>{' '}
                  (each thread initializes its own slice), or pin processes with{' '}
                  <code>numactl --cpunodebind=0 --membind=0</code> (or{' '}
                  <code>--interleave=all</code> for globally shared read-heavy caches/databases).
                </li>
                <li>
                  <strong>Cloud / Kubernetes Shared-L3 Noisy Neighbors (Intel RDT / CAT):</strong>{' '}
                  Even with strict Linux cgroup CPU/RAM limits, co-located containers share the
                  socket’s L3 Last-Level Cache. A noisy neighbor running backup compression or batch
                  ETL can evict a latency-critical API’s hot working set and spike p99 latency 2–3×!
                  Modern Intel Xeon (<strong>RDT / CAT — Cache Allocation Technology</strong>) and
                  AMD EPYC (<strong>PQOS</strong>) expose hardware L3 way bitmasks via Linux{' '}
                  <code>/sys/fs/resctrl</code>, pinning dedicated LLC ways to p99-sensitive pods so
                  batch workloads can never evict them.
                </li>
              </ol>
              <Callout kind="production" title="Huge Pages (THP Cliffs) & Live ECC / EDAC / TLB Telemetry">
                <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem' }}>
                  <li>
                    <strong>THP Decision Matrix:</strong> Prefer explicit <code>hugetlbfs</code> for static DB/DPDK arenas;{' '}
                    <code>THP=madvise</code> for opt-in JVM/ML tensors; <code>THP=never</code> for Redis/fork-heavy OLTP (avoids{' '}
                    <code>khugepaged</code> compaction stalls &amp; 512× <code>fork()</code> 2 MiB COW memory spikes). Check{' '}
                    <code>cat /sys/kernel/mm/transparent_hugepage/enabled</code> &amp;{' '}
                    <code>grep -E &quot;AnonHugePages|HugePages&quot; /proc/meminfo</code>; profile walks via{' '}
                    <code>perf stat -e dTLB-load-misses,dtlb_load_misses.walk_active</code>.
                  </li>
                  <li>
                    <strong>DIMM Population &amp; ECC/EDAC Health:</strong> Run <code>dmidecode -t memory</code> to catch half-populated DDR5 channels silently halving bandwidth; inspect{' '}
                    <code>edac-util -v</code> or <code>/sys/devices/system/edac/mc/mc*/ce_count</code> for corrected-error spikes (Rowhammer or failing DIMMs), and measure IMC traffic via{' '}
                    <code>perf stat -e unc_m_cas_count.rd,unc_m_cas_count.wr</code>.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Top-Down Method for Performance Analysis and Counters Architecture',
              authors: 'Ahmad Yasin',
              venue: 'IEEE ISPASS',
              year: 2014,
              note: 'Foundation of Intel VTune and Linux perf --topdown memory-bound bottleneck triage.',
            },
          ],
        },
        {
          id: 'aos-soa-tiling-check',
          title: 'Retrieval Check: Quantifying AoS vs. SoA Cache-Line Utilization',
          subtitle:
            'Compute exact memory-bus savings from converting a hot analytical scan from AoS to SoA.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An in-memory analytics engine stores 16 million trade records in an Array of Structs (AoS), where each struct is 128 bytes (two 64 B cache lines). A hot query sums a single 8-byte double field (price) across all 16M records, saturating a 50 GB/s DRAM channel."
              prompt="Assuming no other fields are touched, what fraction of fetched DRAM bytes is wasted in AoS — and how much less DRAM traffic does converting the hot column to Struct of Arrays (SoA) generate?"
              options={[
                {
                  id: 'a',
                  label: '50% wasted (64 B of 128 B) → SoA cuts DRAM traffic by 2× (512 MB vs. 1,024 MB)',
                  detail: 'Only the first 64 B cache line of each 128 B struct is fetched',
                },
                {
                  id: 'b',
                  label: '93.75% wasted (120 B of 128 B) → SoA cuts DRAM traffic by 16× (64 MB vs. 1,024 MB)',
                  detail: 'Hardware must always fetch both 64 B lines of every 128 B struct',
                },
                {
                  id: 'c',
                  label: '0% wasted — hardware MSHRs fetch only the exact 8-byte double from DRAM on reads',
                  detail: 'DRAM transfers single 8-byte words on demand',
                },
                {
                  id: 'd',
                  label: '87.5% wasted per 64 B line (56 B cold) → SoA cuts DRAM traffic 8× (128 vs. 1,024 MB)',
                  detail: 'AoS fetches 1 cache line (64 B) per record for 8 B; SoA packs 8 doubles per 64 B line',
                },
              ]}
              correctId="d"
              explanation="Caches fetch aligned 64-byte lines (never 8-byte words, and never the untouched second 64 B line of a 128 B struct unless the spatial prefetcher pulls it). For each 128 B AoS record, reading the 8 B price loads 1 full 64 B line (56/64 = 87.5% wasted → 16M × 64 B = 1,024 MB from DRAM). In SoA, 8 contiguous doubles pack into every 64 B line (100% utilization → 16M × 8 B = 128 MB), cutting DRAM traffic by exactly 8× — and delivering an ~8× speedup on a DRAM-bandwidth-bound scan!"
            />
          ),
          terms: ['AoS vs SoA', '64-byte cache line', 'DRAM bandwidth', '87.5% waste', 'columnar scan'],
          notes: (
            <>
              <p>
                Note an even subtler production detail: if the CPU’s <strong>adjacent-cache-line
                spatial prefetcher</strong> (which pulls 128-byte aligned pairs on many x86 servers!)
                is enabled, the 128-byte AoS struct actually pulls <em>both</em> 64 B lines — pushing
                real DRAM waste all the way to 93.75% (16× bloat vs. SoA)! Either way, separating hot
                scanned columns from cold metadata is one of the highest-leverage optimizations in
                systems engineering.
              </p>
              <Callout kind="invariant" title="Bonus Tile-Sizing Check (48 KiB L1d)">
                For tiled matrix multiplication of 8-byte <code>double</code>s on a modern{' '}
                <strong>48 KiB L1d</strong> (Intel Sapphire Rapids / Zen 5), three{' '}
                <MathFormula tex="T \times T" /> tiles require{' '}
                <MathFormula tex="3 \cdot T^2 \cdot 8\text{ B} \le 48\text{ KiB} \implies T \le \sqrt{2048} \approx 45" />{' '}
                — so engineers pick <MathFormula tex="T = 32" /> or <MathFormula tex="T = 40" />{' '}
                (leaving headroom for stack variables and L1d set conflicts).
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
