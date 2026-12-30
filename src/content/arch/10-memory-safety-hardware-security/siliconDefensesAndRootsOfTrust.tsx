import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Fragment, MathFormula, StateTrace } from '@/primitives';
import { HeartbleedMemorySafetyLab } from './labs/HeartbleedMemorySafetyLab';

function IntelCetArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 265"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Intel CET architecture showing hardware Shadow Stack (SHSTK) killing ROP and Indirect Branch Tracking (IBT ENDBR64) killing JOP and COP"
    >
      <defs>
        <marker
          id="cetArrowOk"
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
          id="cetArrowDanger"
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

      {/* Left: SHSTK (Shadow Stack) */}
      <rect x="14" y="12" width="446" height="242" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="237" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        1. Backward-Edge CFI: Hardware Shadow Stack (SHSTK)
      </text>

      {/* Normal Stack */}
      <rect x="30" y="48" width="174" height="106" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="117" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Normal Data Stack (%rsp)
      </text>
      <text x="117" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Writable by MOV / strcpy
      </text>
      <rect x="42" y="90" width="150" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="117" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        %rip = 0x7f1a_0420 (ROP!)
      </text>
      <rect x="42" y="120" width="150" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="117" y="136" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        char buf[16] (overflowed)
      </text>

      {/* Shadow Stack */}
      <rect x="266" y="48" width="178" height="106" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="355" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Shadow Stack (SSP reg)
      </text>
      <text x="355" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        PTE: Write=0, Dirty=1 (HW only!)
      </text>
      <rect x="278" y="90" width="154" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="355" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        %rip = 0x0040_12a4 (TRUE)
      </text>
      <rect x="278" y="120" width="154" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="355" y="136" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        MOV stores → #PF Fault!
      </text>

      {/* Comparator Box */}
      <rect x="76" y="172" width="322" height="68" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="237" y="192" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        RET compares: pop(%rsp) == pop(SSP)
      </text>
      <text x="237" y="210" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        0x7f1a_0420 ≠ 0x0040_12a4 → #CP Fault (Vector 21)!
      </text>
      <text x="237" y="228" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Hardware kills ROP deterministically — even if Stack Canary was leaked!
      </text>

      <path d="M 140 154 L 180 172" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#cetArrowDanger)" />
      <path d="M 334 154 L 294 172" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cetArrowOk)" />

      {/* Right: IBT (Indirect Branch Tracking) */}
      <rect x="474" y="12" width="352" height="242" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="650" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        2. Forward-Edge CFI: IBT (ENDBR64)
      </text>

      <rect x="492" y="48" width="316" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="650" y="66" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Indirect CALL *%rax / JMP *(%rbx)
      </text>
      <text x="650" y="83" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Arms CPU state: IDLE → WAIT_FOR_ENDBRANCH
      </text>

      {/* Valid Target */}
      <rect x="492" y="114" width="148" height="126" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="566" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Valid Function Entry
      </text>
      <text x="566" y="156" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        f3 0f 1e fa
      </text>
      <text x="566" y="174" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        ENDBR64
      </text>
      <text x="566" y="196" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Tracker resets → IDLE.
      </text>
      <text x="566" y="212" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        (NOP on pre-CET CPUs!)
      </text>

      {/* Invalid JOP Gadget */}
      <rect x="660" y="114" width="148" height="126" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="734" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Mid-Function JOP Gadget
      </text>
      <text x="734" y="156" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        5f ff e0
      </text>
      <text x="734" y="174" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
        pop %rdi; jmp *%rax
      </text>
      <text x="734" y="196" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Missing ENDBR64 → #CP!
      </text>
      <text x="734" y="212" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Kills JOP / COP gadgets
      </text>

      <path d="M 600 92 L 570 112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cetArrowOk)" />
      <path d="M 700 92 L 730 112" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#cetArrowDanger)" />
    </svg>
  );
}

function ArmMteGranuleSvg() {
  return (
    <svg
      viewBox="0 0 840 165"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="ARMv8.5 MTE comparing 4-bit pointer tag in bits 59 to 56 against 4-bit allocation tags stored per 16-byte DRAM granule"
    >
      <defs>
        <marker
          id="mteArrowOk"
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
          id="mteArrowDanger"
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

      {/* Pointer box on left */}
      <rect x="16" y="24" width="214" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="123" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Tagged Pointer (Key)
      </text>
      <rect x="30" y="58" width="186" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="123" y="76" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        0x03_0000_55a0_1000
      </text>
      <text x="123" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Pointer Tag [59:56] = 0x3
      </text>
      <text x="123" y="124" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Hardware compares tag on every LDR/STR
      </text>

      {/* Memory Granules on right */}
      {[
        { x: 280, tag: '0x3', addr: '0x55a0_1000', label: 'Granule 0 (16 B)', sub: 'Heartbeat buf', match: true },
        { x: 465, tag: '0x7', addr: '0x55a0_1010', label: 'Granule 1 (16 B)', sub: 'Session Cookie', match: false },
        { x: 650, tag: '0xB', addr: '0x55a0_1020', label: 'Granule 2 (16 B)', sub: 'User Password', match: false },
      ].map((g) => (
        <g key={g.addr}>
          <rect
            x={g.x}
            y="18"
            width="172"
            height="124"
            rx="8"
            fill={g.match ? 'var(--ok-soft)' : 'var(--danger-soft)'}
            stroke={g.match ? 'var(--ok)' : 'var(--danger)'}
            strokeWidth="1.5"
          />
          {/* Hidden Tag RAM strip */}
          <rect
            x={g.x + 10}
            y="28"
            width="152"
            height="24"
            rx="4"
            fill="var(--bg-elevated)"
            stroke={g.match ? 'var(--ok)' : 'var(--danger)'}
          />
          <text
            x={g.x + 86}
            y="44"
            textAnchor="middle"
            fontSize="9.8"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={g.match ? 'var(--ok)' : 'var(--danger)'}
          >
            Alloc Tag (Lock) = {g.tag}
          </text>
          <text x={g.x + 86} y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            {g.label}
          </text>
          <text x={g.x + 86} y="92" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {g.addr} · {g.sub}
          </text>
          <text
            x={g.x + 86}
            y="122"
            textAnchor="middle"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={g.match ? 'var(--ok)' : 'var(--danger)'}
          >
            {g.match ? '0x3 == 0x3 → ALLOW' : `0x3 ≠ ${g.tag} → SIGSEGV!`}
          </text>
        </g>
      ))}

      <path d="M 230 78 L 278 78" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#mteArrowOk)" />
      <path
        d="M 230 98 C 310 156, 400 156, 463 118"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2"
        strokeDasharray="4 3"
        markerEnd="url(#mteArrowDanger)"
      />
    </svg>
  );
}

function MicroarchVulnMapSvg() {
  const blocks = [
    {
      x: 20,
      y: 22,
      w: 185,
      h: 112,
      title: 'Branch Predictor / BTB',
      vulns: ['Spectre v1 / v2 (2018)', 'Retbleed (2022)', 'Branch History Injection'],
      tone: 'accent',
    },
    {
      x: 222,
      y: 22,
      w: 192,
      h: 112,
      title: 'VIPT L1D Cache & TLB',
      vulns: ['Meltdown (2018)', 'Foreshadow / L1TF (2018)', 'Leaks SGX & Host VMs'],
      tone: 'danger',
    },
    {
      x: 431,
      y: 22,
      w: 194,
      h: 112,
      title: 'Core Fill / Store Buffers',
      vulns: ['MDS: ZombieLoad (2019)', 'RIDL & Fallout (2019)', 'Cross-SMT Hyperthread!'],
      tone: 'warn',
    },
    {
      x: 642,
      y: 22,
      w: 178,
      h: 112,
      title: 'SIMD Vector Reg File',
      vulns: ['Downfall / GDS (2023)', 'Zenbleed (Zen 2, 2023)', '30 KB/core/s XMM leak'],
      tone: 'purple',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 245"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Modern CPU core microarchitectural vulnerability map from 2018 to 2025 mapping Spectre, Meltdown, Foreshadow, MDS, Downfall, Zenbleed, Hertzbleed, and Plundervolt to their hardware structures"
    >
      {/* Top Row: Pipeline & Execution Buffers */}
      {blocks.map((b) => (
        <g key={b.title}>
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx="8"
            fill={`var(--${b.tone}-soft)`}
            stroke={`var(--${b.tone})`}
            strokeWidth="1.5"
          />
          <text
            x={b.x + b.w / 2}
            y={b.y + 22}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill={`var(--${b.tone})`}
          >
            {b.title}
          </text>
          {b.vulns.map((v, i) => (
            <text
              key={v}
              x={b.x + b.w / 2}
              y={b.y + 48 + i * 21}
              textAnchor="middle"
              fontSize="9.4"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              • {v}
            </text>
          ))}
        </g>
      ))}

      {/* Bottom Row: Physical Power, Voltage & Shared Memory */}
      <rect x="20" y="152" width="394" height="80" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="217" y="173" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        DVFS Power / Frequency &amp; Voltage Regulator (Physical Layer)
      </text>
      <text x="217" y="195" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        • Hertzbleed (2022): Data power → DVFS freq → breaks constant-time crypto!
      </text>
      <text x="217" y="216" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        • Plundervolt (2020): Software voltage glitching corrupts SGX RSA/AES!
      </text>

      <rect x="431" y="152" width="389" height="80" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="625" y="173" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Shared LLC &amp; DRAM Physical Layer (Covered in Ch. 6 &amp; 10)
      </text>
      <text x="625" y="195" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Flush+Reload / Prime+Probe (shared L3 cache slices)
      </text>
      <text x="625" y="216" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Rowhammer / TRRespass (DRAM capacitor charge disturbance)
      </text>
    </svg>
  );
}

function TpmMeasuredBootSvg() {
  const stages = [
    { x: 18, label: '0. Immutable Boot ROM', sub: 'CRTM burned in silicon', pcr: 'Root of Trust', tone: 'ok' },
    { x: 222, label: '1. UEFI / Firmware', sub: 'Hashed before exec', pcr: 'Extend → PCR 0', tone: 'accent' },
    { x: 426, label: '2. Bootloader (GRUB)', sub: 'Hashed before exec', pcr: 'Extend → PCR 4', tone: 'purple' },
    { x: 630, label: '3. OS Kernel + initrd', sub: 'Hashed before exec', pcr: 'Extend → PCR 8/9', tone: 'teal' },
  ];

  return (
    <svg
      viewBox="0 0 840 160"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="TPM 2.0 Measured Boot chain extending SHA-256 measurements from immutable Boot ROM through UEFI, Bootloader, and OS Kernel into append-only PCR registers"
    >
      <defs>
        <marker
          id="tpmArrow"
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

      {stages.map((s, idx) => (
        <g key={s.label}>
          <rect
            x={s.x}
            y="18"
            width="184"
            height="86"
            rx="8"
            fill={`var(--${s.tone}-soft)`}
            stroke={`var(--${s.tone})`}
            strokeWidth="1.5"
          />
          <text
            x={s.x + 92}
            y="40"
            textAnchor="middle"
            fontSize="10.2"
            fontWeight="700"
            fill={`var(--${s.tone})`}
          >
            {s.label}
          </text>
          <text x={s.x + 92} y="60" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
            {s.sub}
          </text>
          <rect x={s.x + 16} y="72" width="152" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text
            x={s.x + 92}
            y="87"
            textAnchor="middle"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill="var(--text)"
          >
            {s.pcr}
          </text>
          {idx < stages.length - 1 && (
            <path
              d={`M ${s.x + 184} 61 L ${s.x + 202} 61`}
              stroke="var(--accent)"
              strokeWidth="2"
              markerEnd="url(#tpmArrow)"
            />
          )}
        </g>
      ))}

      {/* Bottom TPM Attestation bar */}
      <rect x="18" y="118" width="796" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="416" y="138" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Remote Attestation: TPM signs (PCR[0..9] + verifier_nonce) using hardware-fused Attestation Key (AK) → proves exact boot state!
      </text>
    </svg>
  );
}

function SevSnpRmpSvg() {
  return (
    <svg
      viewBox="0 0 840 185"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="AMD SEV-SNP memory encryption and Reverse Map Table preventing a malicious hypervisor from reading or remapping confidential VM DRAM pages"
    >
      <defs>
        <marker
          id="snpArrowOk"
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
          id="snpArrowDanger"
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

      {/* Untrusted Hypervisor */}
      <rect x="18" y="16" width="220" height="150" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="128" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Untrusted Host Hypervisor
      </text>
      <text x="128" y="56" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Controls Host Page Tables (NPT/EPT)
      </text>
      <rect x="30" y="68" width="196" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="128" y="85" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Attack 1: Read VM DRAM
      </text>
      <text x="128" y="100" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Sees AES-XTS ciphertext only!
      </text>
      <rect x="30" y="116" width="196" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="128" y="133" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Attack 2: Remap GPA → HPA₂
      </text>
      <text x="128" y="148" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Swap two encrypted VM pages
      </text>

      {/* Hardware RMP + AES Engine */}
      <rect x="288" y="16" width="276" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="426" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        CPU Silicon Enforcement (TCB)
      </text>
      <rect x="302" y="50" width="248" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="426" y="69" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Reverse Map Table (RMP)
      </text>
      <text x="426" y="86" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        HPA → &#123;owner_ASID, expected_GPA, valid&#125;
      </text>

      <rect x="302" y="108" width="248" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="426" y="127" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Inline AES-XTS Memory Controller
      </text>
      <text x="426" y="144" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Per-VM key inside AMD PSP (host never sees it!)
      </text>

      {/* Encrypted DRAM */}
      <rect x="614" y="16" width="206" height="150" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="717" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Confidential VM DRAM
      </text>
      <text x="717" y="58" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Page HPA₁ (ASID=7, GPA=0x4000)
      </text>
      <rect x="628" y="70" width="178" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="717" y="92" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        AES_K7(plaintext) in DIMM
      </text>
      <rect x="628" y="116" width="178" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="717" y="133" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        RMP Mismatch → #NPF Fault!
      </text>
      <text x="717" y="148" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Blocks remap, replay &amp; aliasing
      </text>

      <path d="M 238 136 L 286 78" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#snpArrowDanger)" />
      <path d="M 564 132 L 612 96" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#snpArrowOk)" />
    </svg>
  );
}

function ConfidentialAiGpuSvg() {
  return (
    <svg
      viewBox="0 0 840 170"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Confidential AI computing across CPU Confidential VM, SPDM encrypted PCIe or Blackwell TEE-IO, and GPU HBM3e"
    >
      <defs>
        <marker
          id="aiArrowOk"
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

      {/* CPU CVM */}
      <rect x="18" y="20" width="218" height="128" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="127" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        CPU Confidential VM
      </text>
      <text x="127" y="60" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        AMD SEV-SNP / Intel TDX
      </text>
      <rect x="32" y="72" width="190" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="127" y="92" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--text)">
        Model Weights + User Prompts
      </text>
      <text x="127" y="110" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Verifies GPU SPDM attestation quote
      </text>
      <text x="127" y="125" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        before releasing AES session keys
      </text>

      {/* Untrusted PCIe Bus */}
      <rect x="274" y="34" width="236" height="100" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="392" y="55" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Untrusted Host &amp; PCIe Gen5 Bus
      </text>
      <text x="392" y="76" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        AES-GCM Encrypted Transfers
      </text>
      <text x="392" y="96" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        • H100: SW bounce buffers (~5–15% IO hit)
      </text>
      <text x="392" y="114" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        • Blackwell: HW TEE-I/O line-rate PCIe/NVLink!
      </text>

      {/* GPU Trusted Boundary */}
      <rect x="548" y="20" width="274" height="128" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="685" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        NVIDIA Hopper / Blackwell GPU TEE
      </text>
      <text x="685" y="60" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        On-die Hardware RoT (SEC2 / GSP)
      </text>
      <rect x="562" y="72" width="246" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="685" y="92" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--text)">
        Decrypts ONLY inside GPU Silicon
      </text>
      <text x="685" y="110" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        HBM3/HBM3e firewalled from Host DMA
      </text>
      <text x="685" y="125" textAnchor="middle" fontSize="8.8" fill="var(--purple)">
        NVLink encrypted across 8–72 GPU pods!
      </text>

      <path d="M 236 84 L 272 84" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#aiArrowOk)" />
      <path d="M 510 84 L 546 84" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#aiArrowOk)" />
    </svg>
  );
}

function L1tfMdsBuffersSvg() {
  return (
    <svg
      viewBox="0 0 820 144"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Foreshadow L1TF indexing VIPT L1D cache from faulting PTEs versus MDS ZombieLoad RIDL and Fallout sampling shared core Line Fill Buffers and Store Buffers across SMT siblings"
    >
      <rect x="12" y="8" width="388" height="128" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--danger)">
        Foreshadow / L1TF (CVE-2018-3615 / 3620 / 3646)
      </text>
      <rect x="26" y="38" width="136" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="94" y="56" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Faulting PTE (P=0)
      </text>
      <text x="94" y="72" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Attacker HPA bits
      </text>
      <line x1="162" y1="60" x2="210" y2="60" stroke="var(--danger)" strokeWidth="2" />
      <rect x="210" y="38" width="174" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="297" y="56" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        VIPT L1D Cache Hit!
      </text>
      <text x="297" y="72" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        SGX / Host RAM leaked
      </text>
      <text x="206" y="106" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fix: IA32_FLUSH_CMD on VMENTER + invert swapped PTE bits
      </text>

      <rect x="420" y="8" width="388" height="128" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="614" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--warn)">
        MDS: ZombieLoad / RIDL / Fallout (2019)
      </text>
      <rect x="436" y="38" width="112" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="492" y="56" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">SMT Thread 0</text>
      <text x="492" y="72" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Victim loads/stores</text>
      <rect x="564" y="38" width="108" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="618" y="56" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">Shared LFB / SB</text>
      <text x="618" y="72" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">In-flight residue</text>
      <rect x="688" y="38" width="106" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="741" y="56" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">SMT Thread 1</text>
      <text x="741" y="72" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Samples bytes</text>
      <text x="614" y="106" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fix: VERW scrub on switch + nosmt / PR_SCHED_CORE
      </text>
    </svg>
  );
}

function VectorRegisterLeakSvg() {
  return (
    <svg
      viewBox="0 0 820 136"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="SIMD vector register file leakage mechanisms for Intel Downfall transient gather data buffer versus AMD Zenbleed architectural vzeroupper zero-bit corruption"
    >
      <rect x="12" y="8" width="388" height="120" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="206" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--accent)">
        Intel Downfall / GDS (CVE-2022-40982)
      </text>
      <rect x="28" y="40" width="160" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="108" y="58" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        VGATHERDPS / Gather Buf
      </text>
      <text x="108" y="73" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Stale XMM/ZMM vector data
      </text>
      <line x1="188" y1="62" x2="222" y2="62" stroke="var(--accent)" strokeWidth="2" />
      <rect x="222" y="40" width="162" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="303" y="58" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--warn)">
        Transient Forward + Cache
      </text>
      <text x="303" y="73" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Leaks AES-NI round keys
      </text>
      <text x="206" y="106" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        GDS ucode blocks gather forwarding (up to 30–50% gather tax)
      </text>

      <rect x="420" y="8" width="388" height="120" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="614" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--purple)">
        AMD Zenbleed (CVE-2023-20593 · Zen 2)
      </text>
      <rect x="436" y="40" width="160" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="516" y="58" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Speculative vzeroupper
      </text>
      <text x="516" y="73" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Mispredict corrupts Z-bit
      </text>
      <line x1="596" y1="62" x2="630" y2="62" stroke="var(--purple)" strokeWidth="2" />
      <rect x="630" y="40" width="162" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="711" y="58" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--danger)">
        Direct Architectural Leak
      </text>
      <text x="711" y="73" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        ~30 KB/core/s (no timing!)
      </text>
      <text x="614" y="106" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fix: AMD ucode patch or chicken bit MSR DE_CFG[9]
      </text>
    </svg>
  );
}

export const siliconMemorySafetyTopic: Topic = {
  id: 'silicon-memory-safety-defenses',
  number: '13.2',
  title: 'Silicon Memory-Safety & Control-Flow Defenses',
  summary:
    'How modern x86-64, ARM64, and capability processors enforce control-flow integrity and sub-page spatial/temporal memory safety directly in silicon: Intel CET, ARM PAC & BTI, ARM MTE, and 129-bit CHERI capabilities.',
  status: 'ready',
  sections: [
    {
      id: 'hardware-cfi-mte-cheri',
      number: '13.2.1',
      title: 'Intel CET, ARM PAC/BTI, ARM MTE & 129-Bit CHERI Capabilities',
      depth: 'internals',
      summary:
        'Register- and bit-level internals of hardware Shadow Stacks, cryptographic pointer signing, 4-bit memory tagging, and deterministic 129-bit hardware capabilities.',
      prerequisites: ['Topic 13.1 (Heartbleed, Stack Overflows, ROP/JOP & Info-Leaks)'],
      terms: [
        'Intel CET (SHSTK / IBT)',
        'ENDBR64',
        'ARM Pointer Authentication (PAC)',
        'ARM BTI',
        'ARM MTE (Memory Tagging Extension)',
        'CHERI / ARM Morello',
      ],
      slides: [
        {
          id: 'intel-cet-shadow-stack-and-ibt',
          title: 'Intel CET: Hardware Shadow Stack (SHSTK) & Indirect Branch Tracking (IBT)',
          subtitle:
            'Closing both backward-edge (ROP) and forward-edge (JOP/COP) control-flow hijacking directly in x86-64 silicon',
          tag: 'x86-64 Silicon CFI',
          fragments: 2,
          takeaway:
            'Intel CET’s hardware-protected Shadow Stack kills ROP on RET even after a canary leak, while IBT (ENDBR64 landing pads) eliminates mid-instruction JOP/COP gadgets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <IntelCetArchitectureSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      Why Attackers Cannot Corrupt the Shadow Stack
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Shadow stack pages use a special x86-64 PTE bit encoding (
                      <code className="mono">Write=0, Dirty=1</code> — previously invalid). Any
                      ordinary <code className="mono">MOV</code>/<code className="mono">memcpy</code>{' '}
                      store triggers a hardware <code className="mono">#PF</code>; only{' '}
                      <code className="mono">CALL</code>/<code className="mono">RET</code> and
                      privileged <code className="mono">WRSS</code> can update it.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      Deployment &amp; Remaining Gap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Shipped in Intel 11th Gen+ / Xeon Sapphire Rapids+ and AMD Zen 3+ (Shadow
                      Stack), enabled in Linux 6.6+ &amp; Windows 11. <strong>Honest gap:</strong>{' '}
                      CET guards control flow, NOT pure data reads/writes (Heartbleed or data-only
                      privilege flag overwrites).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Intel CET (Control-Flow Enforcement Technology)</strong> attacks code-reuse
                exploits from both directions of the control-flow graph:
              </p>
              <ul>
                <li>
                  <strong>Backward-Edge CFI (<code>SHSTK</code>):</strong> Every <code>CALL</code>{' '}
                  pushes the return address to both the normal data stack (<code>%rsp</code>) and
                  the hardware-isolated Shadow Stack (<code>SSP</code>). Every <code>RET</code> pops
                  both and compares them in silicon; a mismatch fires{' '}
                  <code>#CP</code> (Control Protection Fault, interrupt vector 21).
                </li>
                <li>
                  <strong>Forward-Edge CFI (<code>IBT</code>):</strong> Indirect calls/jumps (such
                  as C++ virtual method calls or function pointers) arm a hardware state machine
                  requiring the very first target instruction to be <code>ENDBR64</code> (
                  <code>f3 0f 1e fa</code>). Because <code>f3 0f 1e fa</code> decodes as a multi-byte{' '}
                  <code>NOP</code> on older pre-CET x86 CPUs, distros can compile binaries with{' '}
                  <code>-fcf-protection=full</code> without breaking backward compatibility!
                </li>
              </ul>
              <Callout kind="production" title="Linux Kernel & Userspace CET Auditing + The glibc Legacy-.so Fallback Cliff">
                Linux enabled kernel-mode IBT (<code>CONFIG_X86_KERNEL_IBT</code>) and userspace Shadow Stack in Linux
                6.6 via <code>arch_prctl(ARCH_SHSTK_ENABLE, ARCH_SHSTK_SHSTK)</code> (matched by AMD Zen 3+ SHSTK).
                Audit ELF binaries in CI with <code>readelf -n &lt;binary&gt;</code> (look for{' '}
                <code>x86 feature: IBT, SHSTK</code>) or <code>checksec --file=&lt;binary&gt;</code>.{' '}
                <strong>Watch the glibc CET fallback cliff:</strong> if a CET-enabled process calls{' '}
                <code>dlopen()</code> on even one legacy shared library lacking{' '}
                <code>GNU_PROPERTY_X86_FEATURE_1_SHSTK</code>, glibc silently disables Shadow Stack for the entire
                process unless hardened with{' '}
                <code>GLIBC_TUNABLES=glibc.cpu.hwcaps=SHSTK:glibc.cpu.x86_shstk=on</code> (confirm via{' '}
                <code>dmesg | grep -iE &quot;cet|shstk&quot;</code>).
              </Callout>
            </>
          ),
          terms: ['Intel CET (SHSTK / IBT)', 'ENDBR64', 'Shadow Stack', '#CP Fault'],
        },
        {
          id: 'arm-pac-and-bti',
          title: 'ARMv8.3 Pointer Authentication (PAC) & BTI',
          subtitle:
            'Cryptographically signing return addresses and pointers inside unused upper address bits — deployed fleet-wide on Apple Silicon',
          tag: 'ARM64 Silicon CFI',
          fragments: 2,
          takeaway:
            'ARM PAC turns unused upper bits of every 64-bit pointer into a hardware-computed cryptographic MAC keyed by secret silicon registers, turning forged pointers into guaranteed faulting addresses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BitField
                title="ARMv8.3-A Signed Pointer Format (48-bit VA + PAC Signature)"
                wordWidthLabel="64-bit ARM64 pointer (TBI disabled)"
                defaultSelectedId="pac-hi"
                segments={[
                  {
                    id: 'pac-hi',
                    bits: '63:56',
                    name: 'PAC Signature (Hi)',
                    value: '0x9A',
                    widthWeight: 2,
                    tone: 'purple',
                    description:
                      'Cryptographic Pointer Authentication Code computed by hardware QARMA64 / QARMA3 (or implementation-defined) cipher over (Pointer Address, 64-bit Context Modifier like SP, Secret Key APIAKey).',
                    hardwareEffect:
                      'PACIASP writes these bits in function prologue; AUTIASP recomputes and strips them in epilogue.',
                  },
                  {
                    id: 'pac-lo',
                    bits: '55:48',
                    name: 'PAC / Sign Ext',
                    value: '0x3F',
                    widthWeight: 2,
                    tone: 'accent',
                    description:
                      'Additional PAC signature bits (up to 15–16 bits total with 48-bit VA; bit 55 selects TTBR0 user vs. TTBR1 kernel space).',
                    hardwareEffect:
                      'If AUTIASP detects tampering with TBI disabled, hardware injects a 2-bit error code into bits [62:61] (or [54:53] when TBI is enabled) so any subsequent branch/load triggers an immediate translation fault!',
                  },
                  {
                    id: 'va',
                    bits: '47:0',
                    name: '48-bit Virtual Address (Target PC / Data Ptr)',
                    value: '0x0000_4012_A400',
                    widthWeight: 6,
                    tone: 'ok',
                    description:
                      'Standard 48-bit ARM64 virtual address pointing to the return instruction, C++ vtable, or function pointer.',
                    hardwareEffect:
                      'Cannot be altered by an attacker without invalidating the cryptographic PAC tag in bits [63:48].',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      Prologue / Epilogue Hardware Flow (Zero Extra RAM!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Unlike Intel&apos;s Shadow Stack, PAC needs <strong>no second stack</strong>:
                      prologue executes <code className="mono">PACIASP</code> (signs{' '}
                      <code className="mono">x30/LR</code> bound to current{' '}
                      <code className="mono">SP</code>); epilogue executes{' '}
                      <code className="mono">AUTIASP</code> + <code className="mono">RET</code> (or
                      combined <code className="mono">RETAA</code>). Binding to{' '}
                      <code className="mono">SP</code> stops attackers from replaying a signed
                      return address copied from another stack frame!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      Apple Silicon (arm64e) &amp; ARM BTI
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Apple&apos;s <code className="mono">arm64e</code> ABI signs return addresses,
                      C++ vtables, and Objective-C ISA pointers across every iPhone &amp; Mac M-series
                      core. Paired with <strong>ARMv8.5 BTI</strong> (<code className="mono">BTI c</code>{' '}
                      / <code className="mono">BTI j</code> landing pads), ARM64 matches Intel IBT
                      for forward-edge CFI.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                ARMv8.3-A <strong>Pointer Authentication (PAC)</strong> exploits the fact that 64-bit
                processors only use 48 (or 52) bits for virtual addresses, leaving up to 16 top bits
                unused. Hardware registers inaccessible to user space (<code>APIAKey</code>,{' '}
                <code>APIBKey</code>, <code>APDAKey</code>, <code>APDBKey</code>) hold per-process
                128-bit secret keys managed by the OS kernel.
              </p>
              <Callout kind="research" title="PACMAN (Ravichandran et al., ISCA 2022)">
                Because a 16-bit PAC tag has <code>2¹⁶ = 65,536</code> possible values, brute-forcing
                a tag architecturally crashes the process on the very first wrong guess. In 2022,
                MIT researchers demonstrated <strong>PACMAN</strong> on Apple M1: by executing{' '}
                <code>AUTIA</code> + a dependent load <em>speculatively</em> inside a mispredicted
                branch, an attacker with an existing read/write primitive could probe whether a
                guessed PAC succeeded via a cache side channel without triggering an architectural
                crash! Hardened OS kernels and newer ARMv8.6+ <code>FPAC</code> (Faulting PAC)
                harden authentication failure paths.
              </Callout>
            </>
          ),
          terms: ['ARM Pointer Authentication (PAC)', 'PACIASP / AUTIASP', 'ARM BTI', 'PACMAN'],
          references: [
            {
              label: 'PACMAN: Attacking ARM Pointer Authentication with Speculative Execution',
              authors: 'Joseph Ravichandran, Weon Taek Na, Jay Lang, Mengjia Yan',
              venue: 'ISCA',
              year: 2022,
              note: 'Showed how speculative execution can construct a crash-free oracle for ARM PAC tags.',
            },
          ],
        },
        {
          id: 'arm-mte-memory-tagging',
          title: 'ARMv8.5 MTE (Memory Tagging Extension): Hardware Lock-and-Key',
          subtitle:
            'Stopping Heartbleed-style OOB reads and Use-After-Free in production Android & Linux using 4-bit granule tags',
          tag: 'Sub-Page Memory Safety',
          fragments: 2,
          takeaway:
            'ARM MTE pairs a 4-bit pointer tag in bits [59:56] with a hidden 4-bit allocation tag on every 16-byte DRAM granule — catching multi-granule Heartbleed at ~100% and UAF on retag at ~2–5% CPU cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BitField
                title="ARMv8.5-A MTE Tagged Pointer (TBI Enabled)"
                wordWidthLabel="64-bit ARM64 pointer with 4-bit MTE Tag"
                defaultSelectedId="mte-tag"
                segments={[
                  {
                    id: 'tbi-hi',
                    bits: '63:60',
                    name: 'TBI / Reserved',
                    value: '0x0',
                    widthWeight: 1.4,
                    tone: 'default',
                    description: 'Top Byte Ignore (TBI) upper nibble ignored by MMU address translation.',
                  },
                  {
                    id: 'mte-tag',
                    bits: '59:56',
                    name: '4-bit Pointer Tag',
                    value: '0x3',
                    widthWeight: 2.2,
                    tone: 'accent',
                    description:
                      'The 4-bit "Key" assigned by malloc() (via IRG instruction). Must match the 4-bit Allocation Tag ("Lock") stored in hidden tag RAM for the addressed 16-byte memory granule!',
                    hardwareEffect:
                      'Checked in hardware on every load/store; mismatch raises SEGV_MTESERR (Sync) or logs TFSR_EL1 (Async).',
                  },
                  {
                    id: 'va-ext',
                    bits: '55:48',
                    name: 'VA Sign Ext',
                    value: '0x00',
                    widthWeight: 1.6,
                    tone: 'default',
                    description: 'Canonical user/kernel extension bits.',
                  },
                  {
                    id: 'va-addr',
                    bits: '47:0',
                    name: '48-bit Virtual Address (Granule = Addr >> 4)',
                    value: '0x55a0_1000',
                    widthWeight: 5.5,
                    tone: 'ok',
                    description:
                      'Every aligned 16-byte memory granule maps to one 4-bit Allocation Tag in hidden DRAM (~3.1% RAM overhead = 4 bits / 128 bits).',
                  },
                ]}
              />

              <ArmMteGranuleSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.18rem' }}>
                      Probabilistic Catch Rate (Heartbleed vs. Single OOB)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <MathFormula
                        tex="P_{\text{detect}}(k) = 1 - \left(\tfrac{1}{16}\right)^k"
                      />
                      <span style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                        <strong>93.75%</strong> per <em>distinct</em> adjacent heap allocation (<code className="mono">k</code> = separate
                        heap chunks, since granules within one buffer share one tag!); over dozens of adjacent chunks in 64 KiB
                        Heartbleed → <strong>~100%</strong>! On <code className="mono">free()</code>, re-tagging catches UAF too.
                      </span>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.18rem' }}>
                      Production Deployment &amp; Honest Trade-Offs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Deployed on <strong>Google Pixel 8/9 (Android MTE)</strong> &amp; Linux 5.10+
                      (Scudo allocator). Trade-offs: <strong>3.1% DRAM</strong> for tags, 16 B
                      alignment blind spot (sub-granule overflow), 1-in-16 single-granule collision,
                      and <strong>Sync vs. Async vs. Asymmetric</strong> (Sync reads, Async writes)
                      performance tuning.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>ARMv8.5-A Memory Tagging Extension (MTE)</strong> is the first sub-page
                spatial <em>and</em> temporal memory-safety defense shipped in billions of consumer
                smartphones and servers. Because it fits the 4-bit tag inside existing unused upper
                pointer bits (<code>TBI</code>), it preserves 64-bit pointer ABI compatibility with
                unmodified C/C++ data structures!
              </p>
              <Callout kind="production" title="Sync vs. Async vs. Asymmetric MTE Modes">
                <ul>
                  <li>
                    <strong>Synchronous (<code>PR_MTE_TCF_SYNC</code>):</strong> Traps immediately
                    on the exact faulting load/store instruction with <code>SIGSEGV</code> (
                    <code>SEGV_MTESERR</code>) — strongest security (~2–5% overhead), ideal for
                    hardened services and debugging.
                  </li>
                  <li>
                    <strong>Asynchronous (<code>PR_MTE_TCF_ASYNC</code>):</strong> Records tag
                    mismatch in <code>TFSR_EL1</code> and delivers the fault lazily on next kernel
                    entry (~1% overhead) — great for fleet crash telemetry, weaker against active
                    exploits that act before the next syscall.
                  </li>
                  <li>
                    <strong>Asymmetric (ARMv8.7 <code>PR_MTE_TCF_ASYMM</code>):</strong> Synchronous
                    on <em>loads</em> (stopping Heartbleed / info-leaks immediately!), asynchronous
                    on stores — the practical production sweet spot!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['ARM MTE (Memory Tagging Extension)', '16-byte Tag Granule', 'Allocation Tag', 'Pointer Tag'],
        },
        {
          id: 'cheri-morello-129-bit-capabilities',
          title: 'CHERI & ARM Morello: Deterministic 129-Bit Hardware Capabilities',
          subtitle:
            'Watson et al. (IEEE S&P 2015): replacing blind 64-bit integer pointers with unforgeable bounded capabilities',
          tag: 'Deterministic Safety',
          fragments: 2,
          takeaway:
            'CHERI attaches compressed [base, limit] bounds, permissions, and an unforgeable 1-bit hardware tag directly to every pointer — trapping on the VERY FIRST out-of-bounds byte of Heartbleed with 0% false negatives.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BitField
                title="CHERI 129-Bit Hardware Capability (64-bit ISA — e.g., ARM Morello / CHERI-RISC-V)"
                wordWidthLabel="128 bits in-memory + 1 out-of-band hardware Tag bit"
                defaultSelectedId="tag"
                segments={[
                  {
                    id: 'tag',
                    bits: '128',
                    name: 'Tag',
                    value: '1',
                    widthWeight: 1.1,
                    tone: 'danger',
                    description:
                      'Unforgeable out-of-band validity bit stored in hidden DRAM/cache tag memory (never addressable by software!). Hardware automatically CLEARS tag → 0 if software overwrites any byte of the capability with raw integer data.',
                    hardwareEffect:
                      'Prevents forging pointers out of integers or partial overwrites (Provenance invariant).',
                  },
                  {
                    id: 'perms',
                    bits: '127:112',
                    name: 'Perms (16b)',
                    value: 'R | W',
                    widthWeight: 1.5,
                    tone: 'purple',
                    description:
                      '16-bit architectural and software permissions (Load, Store, Execute, LoadCap, StoreCap, Seal, System).',
                    hardwareEffect:
                      'Enforces Monotonicity: permissions can ONLY be cleared (shrunk), never escalated.',
                  },
                  {
                    id: 'flags',
                    bits: '111:108',
                    name: 'Flags/Res (4b)',
                    value: '0x0',
                    widthWeight: 1.0,
                    tone: 'default',
                    description:
                      '4-bit execution mode flags and reserved metadata bits (e.g., Executive vs. Restricted compartment mode on ARM Morello).',
                  },
                  {
                    id: 'otype',
                    bits: '107:90',
                    name: 'OType (18b)',
                    value: 'Unsealed',
                    widthWeight: 1.6,
                    tone: 'teal',
                    description:
                      '18-bit Object Type used to cryptographically/architecturally seal opaque cross-compartment capabilities (zero-syscall sandboxing).',
                  },
                  {
                    id: 'bounds',
                    bits: '89:64',
                    name: 'Compressed Bounds (26b)',
                    value: '[base, +1B)',
                    widthWeight: 2.3,
                    tone: 'ok',
                    description:
                      '26-bit floating-point-like CHERI Concentrate bounds (exponent E + base/top mantissa) representing exact byte-granular bounds for small objects and aligned bounds for large allocations.',
                    hardwareEffect:
                      'Every load/store checks (tag == 1 && base <= addr && addr + width <= limit) in parallel with L1D lookup!',
                  },
                  {
                    id: 'addr',
                    bits: '63:0',
                    name: '64-bit Virtual Address',
                    value: '0x55a0_1000',
                    widthWeight: 3.6,
                    tone: 'accent',
                    description:
                      'The ordinary 64-bit memory address. Pointer arithmetic modifies this field, but dereferencing outside [Base, Limit) raises an immediate hardware Capability Bounds Fault (SIGPROT)!',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', overflowX: 'auto' }}>
                  <table className="state-trace-table" style={{ fontSize: '0.72rem' }}>
                    <thead>
                      <tr>
                        <th>Silicon Defense Matrix</th>
                        <th>Stops Heap OOB (Heartbleed)?</th>
                        <th>Stops UAF?</th>
                        <th>Stops ROP / JOP?</th>
                        <th>ABI / HW Overhead</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>NX/DEP + Stack Canary</td>
                        <td style={{ color: 'var(--danger)' }}>No</td>
                        <td style={{ color: 'var(--danger)' }}>No</td>
                        <td style={{ color: 'var(--warn)' }}>No (info-leak bypass)</td>
                        <td>~0–1% · Universal</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>Intel CET / ARM PAC+BTI</td>
                        <td style={{ color: 'var(--danger)' }}>No (data read)</td>
                        <td style={{ color: 'var(--danger)' }}>No (data)</td>
                        <td style={{ color: 'var(--ok)', fontWeight: 700 }}>Yes (Hardware CFI)</td>
                        <td>~1% · Legacy 64-bit ABI</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>ARMv8.5 MTE</td>
                        <td style={{ color: 'var(--ok)' }}>93.75%/chunk (16 B blind spot)</td>
                        <td style={{ color: 'var(--ok)' }}>93.75% (re-tag free)</td>
                        <td style={{ color: 'var(--warn)' }}>Partial (stack MTE)</td>
                        <td>~2–5% CPU · 3.1% DRAM</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>CHERI 129-bit Cap</td>
                        <td style={{ color: 'var(--ok)', fontWeight: 700 }}>Yes (byte +1 exact!)</td>
                        <td style={{ color: 'var(--ok)' }}>Yes (+ Cornucopia)</td>
                        <td style={{ color: 'var(--ok)', fontWeight: 700 }}>Yes (Sealed / Sentry)</td>
                        <td>~5–15% · 128 b pointer ABI</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.5rem 0.75rem', borderLeft: '3px solid var(--ok)', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong style={{ color: 'var(--ok)' }}>Three CHERI Silicon Invariants (ARM Morello &amp; CHERIoT):</strong>{' '}
                  <strong>Provenance</strong> (cannot forge capabilities from integers), <strong>Monotonicity</strong>{' '}
                  (bounds/permissions only narrow), and <strong>Exact Spatial Trap</strong> (0% false negatives — catching
                  Heartbleed at byte +1 when narrowed via <code className="mono">cheri_bounds_set</code>).
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Developed at the University of Cambridge and SRI International (Watson et al., IEEE
                S&amp;P 2015), <strong>CHERI (Capability Hardware Enhanced RISC Instructions)</strong>{' '}
                is the cleanest architectural answer to the Von Neumann pointer gap. Rather than
                bolting probabilistic tags or separate shadow stacks onto raw integer pointers, CHERI
                makes <em>every pointer in the CPU register file and DRAM</em> a fat 129-bit
                unforgeable capability.
              </p>
              <Callout kind="research" title="Empirical Impact on Real CVEs (Microsoft MSRC Study)">
                In a 2019 empirical study of Microsoft MSRC security vulnerabilities, CHERI spatial
                safety + capability provenance deterministically mitigated over{' '}
                <strong>two-thirds of all spatial memory-safety CVEs</strong> outright, and pairing
                CHERI with hardware temporal capability revocation (e.g., <strong>Cornucopia</strong> — background
                DRAM sweep invalidating pointers to freed regions) closes Use-After-Free
                as well — turning Heartbleed, stack overflows, and arbitrary pointer forging into
                deterministic hardware traps.
              </Callout>
            </>
          ),
          terms: ['CHERI / ARM Morello', '129-bit Capability', 'Provenance', 'Monotonicity', 'CHERIoT'],
          references: [
            {
              label: 'CHERI: A Hybrid Capability-System Architecture for Scalable Software Compartmentalization',
              authors: 'Robert N. M. Watson, Jonathan Woodruff, Peter G. Neumann, Simon W. Moore, Jonathan Anderson, David Chisnall, Nirav Dave, Brooks Davis, Khilan Gudka, Ben Laurie, Steven J. Murdoch, Robert Norton, Michael Roe, Stacey Son, Munraj Vadera',
              venue: 'IEEE S&P',
              year: 2015,
              note: 'Foundational CHERI architecture paper introducing 129-bit tagged hardware capabilities.',
            },
          ],
        },
        {
          id: 'lab-heartbleed-rop-hardware-defenses',
          title: 'Interactive Lab: Heartbleed, Stack ROP & Silicon Mitigations',
          subtitle:
            'Test NX, Stack Canaries, Intel CET / ARM PAC, ARM MTE, and CHERI 129-bit Capabilities side by side after learning how each works in silicon',
          tag: 'Interactive Lab',
          takeaway:
            'Control-flow defenses (CET/PAC) stop ROP even after a canary leak, but ONLY spatial memory hardware (ARM MTE or CHERI capabilities) stops a pure data over-read like Heartbleed.',
          visual: <HeartbleedMemorySafetyLab />,
          notes: (
            <>
              <p>
                Now that you have studied CET, PAC, MTE, and CHERI at the bit and pipeline level, use the simulator to
                verify two fundamental architectural boundaries:
              </p>
              <ul>
                <li>
                  <strong>Control-Flow Integrity ≠ Data Memory Safety:</strong> In Scenario 1 (Heartbleed), enabling{' '}
                  <code>NX/DEP</code>, <code>Stack Canary</code>, and <code>Intel CET / ARM PAC</code> simultaneously
                  still leaks all 64 KiB of heap secrets! Only <strong>ARM MTE</strong> (trapping across adjacent tagged
                  allocations) or <strong>CHERI</strong> (trapping deterministically at byte +1 when the capability slice
                  is narrowed) stops a spatial over-read.
                </li>
                <li>
                  <strong>Hardware Shadow Stack Beats Info-Leaks:</strong> In Scenario 2 (<code>Info-Leak Canary + ROP</code>),
                  the attacker defeats both <code>NX/DEP</code> (via ROP) and <code>Stack Canary</code> (by rewriting the
                  leaked canary). Enabling <strong>Intel CET / ARM PAC</strong> still kills the exploit in silicon at{' '}
                  <code>ret</code> because the attacker cannot write to the hardware Shadow Stack or forge PAC tags.
                </li>
              </ul>
            </>
          ),
          terms: ['Heartbleed', 'ROP', 'Intel CET', 'ARM PAC', 'ARM MTE', 'CHERI'],
        },
        {
          id: 'check-silicon-mitigations-comparison',
          title: 'Retrieval Check: Choosing the Right Silicon Defense',
          subtitle: 'Predict → Observe → Explain exact coverage boundaries of CET, PAC, MTE, and CHERI',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A C++ TLS proxy runs on a modern server CPU. Security architects want a single hardware feature that stops BOTH (1) a Heartbleed-style 1-byte spatial heap over-read AND (2) a single-byte OOB write into an adjacent struct field — with ZERO probabilistic collision rate."
              prompt="Which hardware defense satisfies BOTH requirements deterministically?"
              options={[
                {
                  id: 'a',
                  label: 'Intel CET (Shadow Stack + IBT)',
                  detail: 'Hardware CFI checking RET and indirect jump targets',
                },
                {
                  id: 'b',
                  label: 'ARMv8.3 Pointer Authentication (PAC)',
                  detail: 'Cryptographic MAC in upper pointer bits',
                },
                {
                  id: 'c',
                  label: 'ARMv8.5 MTE (4-bit Memory Tagging Extension)',
                  detail: '4-bit pointer tag matched against 16-byte DRAM granule tags',
                },
                {
                  id: 'd',
                  label: 'CHERI 129-bit Hardware Capabilities',
                  detail: 'Unforgeable [base, limit] bounds + 1-bit hardware validity tag per pointer',
                },
              ]}
              correctId="d"
              explanation="Only CHERI enforces exact byte-granular [base, limit] bounds deterministically on every load and store (0% false negatives). Intel CET and ARM PAC protect control-flow pointers (killing ROP/JOP), NOT pure data OOB reads like Heartbleed. ARM MTE catches multi-granule Heartbleed at ~100%, but has both a 16-byte granule alignment blind spot (cannot catch a 1-byte overflow inside the same 16 B granule) and a 1-in-16 (6.25%) probabilistic tag collision rate per adjacent granule."
            />
          ),
          notes: (
            <p>
              Real-world silicon engineering is a trade-off spectrum: <strong>CET/PAC</strong> give
              near-zero overhead CFI with full legacy ABI compatibility; <strong>ARM MTE</strong>{' '}
              gives practical probabilistic spatial+temporal protection on existing 64-bit pointers;{' '}
              <strong>CHERI</strong> gives mathematical, deterministic spatial safety at the cost of
              128-bit pointers and ABI migration.
            </p>
          ),
        },
      ],
    },
  ],
};

export const microarchVulnsAndRootsOfTrustTopic: Topic = {
  id: 'microarch-vulns-roots-of-trust',
  number: '13.3',
  title: 'Modern Microarchitectural Vulnerabilities & Hardware Roots of Trust',
  summary:
    'The complete 2018–2025 CPU silicon vulnerability map (Foreshadow, MDS/ZombieLoad, Downfall, Zenbleed, Hertzbleed, Plundervolt), TPM 2.0 & Measured Boot, and Confidential Computing across AMD SEV-SNP, Intel TDX, ARM CCA, and NVIDIA Blackwell GPUs.',
  status: 'ready',
  sections: [
    {
      id: 'modern-cpu-microarch-vulnerability-map',
      number: '13.3.1',
      title: 'Modern CPU Vulnerability Map (2018–2025): L1TF, MDS, Downfall, Zenbleed & Hertzbleed',
      depth: 'internals',
      summary:
        'Mapping how transient execution, shared SMT buffers, SIMD vector register files, and physical DVFS power/voltage loops bypass every software privilege boundary.',
      prerequisites: [
        'Arch Ch. 4 (Speculative Execution, Spectre/Meltdown)',
        'Arch Ch. 6 & 10 (VIPT L1D Cache, Flush+Reload, Constant-Time Crypto)',
        'Arch Ch. 11 (DVFS & Power/Thermal Control Loops)',
      ],
      terms: [
        'Foreshadow (L1TF)',
        'MDS (ZombieLoad / RIDL / Fallout)',
        'Downfall (CVE-2022-40982)',
        'Zenbleed (CVE-2023-20593)',
        'Hertzbleed (DVFS Side Channel)',
        'Plundervolt',
      ],
      slides: [
        {
          id: 'complete-microarch-vuln-map',
          title: 'The Complete Modern CPU Microarchitectural Vulnerability Map (2018–2025)',
          subtitle:
            'Every shared performance structure inside an out-of-order core eventually became a cross-domain leak channel',
          tag: 'Silicon Taxonomy',
          fragments: 1,
          takeaway:
            'From L1TF/MDS (2018–19) and Downfall/Zenbleed (2023) through RFDS, Native BHI, GhostRace & AMD Sinkclose (2024–25): shared buffers, predictors, vector files, and SMM/DVFS all leak secrets across privilege domains.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MicroarchVulnMapSvg />

              <Fragment index={1}>
                <div className="panel-box" style={{ overflowX: 'auto', padding: '0.5rem 0.7rem' }}>
                  <table className="state-trace-table" style={{ fontSize: '0.72rem' }}>
                    <thead>
                      <tr>
                        <th>2018–2025 Frontier Addition</th>
                        <th>Target Silicon &amp; Shared Structure</th>
                        <th>Core Mechanism &amp; Production Fix</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>RFDS (CVE-2023-28746, 2024)</td>
                        <td>Intel Atom / E-cores (Integer &amp; Vector Reg File)</td>
                        <td>Speculative reads sample stale architectural registers across domains → <code className="mono">VERW</code> buffer scrub</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>Native BHI / Indirector (2024)</td>
                        <td>Intel Golden/Raptor Cove (BHB / eIBRS &amp; IBPB)</td>
                        <td>In-domain branch history injects cross-privilege indirect targets → fine-grained <code className="mono">BHI_DIS_S</code></td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>GhostRace (USENIX Sec ’24)</td>
                        <td>x86/ARM/RISC-V (Speculative Cond. Branches)</td>
                        <td>Concurrent transient execution bypasses lock-protected branches (speculative TOCTOU race)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>AMD Sinkclose (CVE-2023-31315)</td>
                        <td>AMD EPYC / Ryzen SMM (<code className="mono">TClose</code> MSR)</td>
                        <td>Ring-0 writes remap SMI handler into writable SMRAM hole → OEM BIOS SPI/ucode lock</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In Arch Chapters 4 and 10, we established Spectre v1/v2, Meltdown, Flush+Reload, and
                Prime+Probe. Between 2018 and 2025, researchers uncovered successive waves of hardware
                vulnerabilities across Intel, AMD, and ARM CPUs: L1TF/MDS (fill/store buffers), Downfall/Zenbleed
                (AVX/XMM vector files), Hertzbleed (<strong>DVFS</strong> = Dynamic Voltage and Frequency Scaling power throttling),
                and 2024–2025 disclosures including <strong>RFDS</strong> (Intel E-core register file sampling),{' '}
                <strong>Native BHI / Indirector</strong> (defeating eIBRS/IBPB hardware isolation),{' '}
                <strong>GhostRace</strong> (speculative race conditions bypassing lock branches), and{' '}
                <strong>AMD Sinkclose</strong> (Ring-0 SMM privilege escalation).
              </p>
              <Callout kind="invariant" title="The Fundamental Hardware-Security Tension">
                Performance comes from <strong>sharing and speculating</strong> (SMT, shared buffers,
                aggressive frequency boosting); security comes from <strong>isolation and
                determinism</strong>. Every major vulnerability on this map lives directly at the
                collision of those two imperatives.
              </Callout>
            </>
          ),
          terms: ['Microarchitectural Vulnerability Map', 'RFDS', 'Native BHI', 'GhostRace', 'AMD Sinkclose', 'SMT Isolation'],
        },
        {
          id: 'foreshadow-and-mds-zombieload',
          title: 'Foreshadow (L1TF), MDS (ZombieLoad/RIDL) & Zenbleed State Trace',
          subtitle:
            'Stepping cycle-by-cycle through how terminal L1D faults, shared SMT fill buffers, and vector renamer bugs leak cross-domain secrets',
          tag: 'L1D & Core Buffers',
          fragments: 1,
          takeaway:
            'Foreshadow leaked L1D lines via faulting PTEs, MDS sampled shared Fill/Store Buffers across SMT siblings, and Zenbleed leaked YMM strings architecturally — forcing VERW scrubbing and nosmt/Core Scheduling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <L1tfMdsBuffersSvg />
              <Fragment index={1}>
                <StateTrace
                  title="Microarchitectural Leak Trace: Foreshadow (L1TF) vs. MDS (ZombieLoad) vs. Zenbleed"
                  columns={['Pipeline Stage / Buffer', 'Architectural vs. Microarch State', 'Change']}
                  steps={[
                    {
                      label: '1. Foreshadow / L1TF (PTE Present=0 Fault)',
                      summary: 'Unprivileged guest marks PTE Present=0 while placing target Host/SGX PFN in bits [47:12].',
                      status: 'fault',
                      state: {
                        'MMU / L1D Lookup': 'VIPT L1D indexes on unmasked PFN bits BEFORE Present=0 fault traps!',
                        'ROB / Cache Effect': 'ROB later squashes architectural load, yet dependent Flush+Reload line stays in L1D/L3',
                        'Mitigation': 'IA32_FLUSH_CMD on VMENTER (clears L1D across VM boundary)',
                      },
                    },
                    {
                      label: '2. MDS / ZombieLoad & RIDL (CVE-2018-12130)',
                      summary: 'Sibling SMT core issues microcode-assisting load that hits a faulting/zero-address condition.',
                      status: 'fault',
                      state: {
                        'Shared LFB / StoreBuf': 'In-flight victim loads/stores sit unmasked inside shared core Line Fill Buffers',
                        'Cross-SMT Leakage': 'Attacker transient load speculatively forwards random victim LFB bytes → cache covert channel',
                        'Mitigation': 'VERW instruction scrubs core buffers + nosmt / Linux PR_SCHED_CORE',
                      },
                    },
                    {
                      label: '3. AMD Zenbleed (CVE-2023-20593, Zen 2)',
                      summary: 'Speculative vzeroupper triggers a branch misprediction and gets rolled back.',
                      status: 'fault',
                      state: {
                        'Vector Register File': 'Zero-bit Z=1 is wrongly cleared in physical YMM renamer map on squash!',
                        'Architectural Exposure': 'Subsequent unprivileged YMM reads get stale cross-process strlen/AES bytes (~30 KB/core/s)',
                        'Mitigation': 'AMD microcode update or MSR DE_CFG[9] chicken bit',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>MDS</strong> differs from Meltdown and Foreshadow: the attacker
                does <em>not</em> even pick a target memory address! Instead, ZombieLoad/RIDL
                creates a stream of microcode-assisted loads that scoop up whatever values are
                currently transiting through the core&apos;s 10–12 Line Fill Buffers (LFBs) from the
                kernel, another VM, or the sibling hyperthread running on the exact same physical
                core.
              </p>
              <Callout kind="production" title="Core Scheduling & Disabling SMT in Cloud Fleets">
                Because a single <code>VERW</code> instruction can only scrub buffers during a
                context switch — never while two untrusted VMs execute concurrently on sibling
                hyperthreads of the same physical core — cloud providers either disable SMT (
                <code>nosmt</code>), dedicate whole physical cores per tenant, or use Linux{' '}
                <strong>Core Scheduling (<code>PR_SCHED_CORE</code>)</strong> so sibling
                hyperthreads only co-schedule threads from the same security cookie!
              </Callout>
            </>
          ),
          terms: ['Foreshadow (L1TF)', 'MDS (ZombieLoad / RIDL / Fallout)', 'Line Fill Buffer (LFB)', 'VERW', 'Core Scheduling'],
          references: [
            {
              label: 'Foreshadow: Extracting the Keys to the Intel SGX Kingdom with Transient Out-of-Order Execution',
              authors: 'Jo Van Bulck, Marina Minkin, Ofir Weisse, Daniel Genkin, Baris Kasikci, Frank Piessens, Mark Silberstein, Thomas F. Wenisch, Yuval Yarom, Raoul Strackx',
              venue: 'USENIX Security',
              year: 2018,
            },
            {
              label: 'ZombieLoad: Cross-Privilege-Boundary Data Sampling',
              authors: 'Michael Schwarz, Moritz Lipp, Daniel Moghimi, Jo Van Bulck, Julian Stecklina, Thomas Prescher, Daniel Gruss',
              venue: 'ACM CCS',
              year: 2019,
            },
            {
              label: 'RIDL: Rogue In-Flight Data Load',
              authors: 'Stephan van Schaik, Alyssa Milburn, Sebastian Österlund, Pietro Frigo, Giorgi Maisuradze, Kaveh Razavi, Herbert Bos, Cristiano Giuffrida',
              venue: 'IEEE S&P',
              year: 2019,
            },
          ],
        },
        {
          id: 'downfall-and-zenbleed-vector-leaks',
          title: 'SIMD Vector Register Leaks: Downfall (Intel) & Zenbleed (AMD Zen 2)',
          subtitle:
            'Two devastating 2023 silicon bugs leaking AES keys and cross-process secrets straight out of AVX/XMM register files',
          tag: '2023 Vector Silicon Bugs',
          fragments: 2,
          takeaway:
            'Wide 256/512-bit SIMD register files hold high-value secrets (AES-NI keys, memcpy strings, passwords): Downfall leaked them transiently via AVX GATHER, while Zenbleed leaked them architecturally at 30 KB/core/sec!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <VectorRegisterLeakSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      Intel Downfall / GDS (Moghimi, Sec ’23)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <code className="mono">VGATHERDPS</code> shares an internal gather data buffer that transiently
                      forwards stale XMM/ZMM values (e.g., <code className="mono">AES-NI</code> keys) across VMs/SGX.
                      Microcode <code className="mono">GDS</code> serialization imposes up to{' '}
                      <strong>30–50% tax</strong> on gather-heavy kernels.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      AMD Zenbleed (Ormandy, Zen 2 · 2023)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Mispredicted speculative <code className="mono">vzeroupper</code> corrupts the register renamer’s
                      vector zero-bit, leaking raw <code className="mono">strlen</code>/<code className="mono">memcpy</code>{' '}
                      strings &amp; keys <em>architecturally</em> into YMM registers at <strong>~30 KB/core/s</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why are SIMD vector registers (<code>XMM0–15</code>, <code>YMM0–15</code>,{' '}
                <code>ZMM0–31</code>) such a goldmine for attackers? Because glibc&apos;s optimized{' '}
                <code>memcpy</code>, <code>strlen</code>, <code>strcmp</code>, and OpenSSL&apos;s{' '}
                <code>AES-NI</code> / <code>SHA-NI</code> implementations stream nearly all
                high-value plaintext strings, JSON tokens, passwords, and cryptographic round keys
                directly through vector registers!
              </p>
              <Callout kind="production" title="Chicken Bits & Microcode Patches">
                Zenbleed was immediately patchable in the field via AMD microcode — or as an
                emergency workaround by setting the undocumented Zen 2 MSR &ldquo;chicken bit&rdquo;{' '}
                <code>DE_CFG[9]</code> (which disables the buggy speculative <code>vzeroupper</code>{' '}
                optimization). Both Downfall and Zenbleed demonstrate why keeping server BIOS /{' '}
                <code>intel-microcode</code> / <code>amd-ucode</code> current in production fleets
                is as urgent as patching Linux kernel CVEs.
              </Callout>
            </>
          ),
          terms: ['Downfall (CVE-2022-40982)', 'Zenbleed (CVE-2023-20593)', 'vzeroupper', 'AVX GATHER'],
          references: [
            {
              label: 'Downfall: Exploiting Speculative Data Gathering',
              authors: 'Daniel Moghimi',
              venue: 'USENIX Security',
              year: 2023,
              note: 'CVE-2022-40982: transient AVX GATHER vector register file leak affecting Intel Skylake through Tiger Lake.',
            },
            {
              label: 'Zenbleed (CVE-2023-20593): Cross-Process XMM/YMM Register File Leak on AMD Zen 2',
              authors: 'Tavis Ormandy (Google Project Zero)',
              venue: 'Google Project Zero Advisory',
              year: 2023,
              note: 'Speculative vzeroupper misprediction bug leaking ~30 KB/core/sec directly into architectural vector registers.',
            },
          ],
        },
        {
          id: 'hertzbleed-and-plundervolt',
          title: 'Power & Voltage Attacks: Hertzbleed (DVFS) & Plundervolt',
          subtitle:
            'When physical CMOS power physics breaks mathematically verified constant-time cryptography and SGX enclaves',
          tag: 'Physical-Layer Attacks',
          fragments: 2,
          takeaway:
            'Hertzbleed turns data-dependent CMOS switching power into DVFS clock-frequency throttling — breaking constant-time crypto remotely — while Plundervolt glitches SGX enclaves via software voltage MSRs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 650, color: 'var(--text)' }}>
                  Dynamic CMOS Switching Power Links Data Values Directly to Clock Frequency:
                </span>
                <MathFormula tex="P_{\text{dyn}} = C \cdot V^2 \cdot f \cdot \alpha(\text{data}) \;\Longrightarrow\; P_{\text{dyn}} \ge P_{\text{TDP}} \implies f \downarrow" />
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.45rem', padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', margin: 0 }}>
                      Hertzbleed (CVE-2022-23823 / 24436 · Sec ’22)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Secret Hamming weights change CMOS switching activity <code className="mono">α(data)</code>. At
                      TDP power limits, DVFS throttles clock <code className="mono">f</code> slightly lower — turning
                      constant-cycle crypto into a <strong>remote network timing leak</strong> (SIKE &amp; ECDSA).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.45rem', padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', margin: 0 }}>
                      Plundervolt (CVE-2019-11157 · S&amp;P ’20)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Untrusted Ring 0 writes undervolting MSR <code className="mono">0x150</code> mid-SGX multiply,
                      inducing bit faults for <strong>Bellcore RSA-CRT key factorization</strong> (
                      <code className="mono">gcd(sig − sig&apos;, N) = p</code>). Fixed by BIOS/ucode MSR lockout.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Hertzbleed</strong> shattered a 25-year assumption in cryptographic
                engineering: that writing branchless, cache-invariant <em>constant-time</em> code
                guarantees constant wall-clock execution time. Even if two executions retire the
                exact same 1,000,000 instructions in the exact same number of clock cycles, if one
                execution causes DVFS to drop from 3.80 GHz to 3.74 GHz due to higher Hamming-weight
                power dissipation, wall-clock latency diverges measurably over the network!
              </p>
              <Callout kind="research" title="Defending Crypto Against Hertzbleed">
                Disabling Turbo Boost / DVFS globally carries massive energy and performance costs.
                Instead, cryptographic libraries defend against Hertzbleed via{' '}
                <strong>cryptographic blinding / masking</strong> (randomizing internal intermediate
                values on every invocation so Hamming weight is uncorrelated with the long-term
                secret key) and strict validation of invalid-curve / malformed ciphertexts.
              </Callout>
            </>
          ),
          terms: ['Hertzbleed (DVFS Side Channel)', 'DVFS', 'Plundervolt', 'Bellcore Fault Attack'],
          references: [
            {
              label: 'Hertzbleed: Turning Power Side-Channel Attacks Into Remote Timing Attacks on x86',
              authors: 'Yingchen Wang, Riccardo Paccagnella, Elizabeth Tang He, Hovav Shacham, Christopher W. Fletcher, David Kohlbrenner',
              venue: 'USENIX Security',
              year: 2022,
              note: 'Demonstrated remote key extraction against constant-time cryptography via DVFS frequency throttling.',
            },
            {
              label: 'Plundervolt: Software-based Fault Injection Attacks against Intel SGX',
              authors: 'Kit Murdock, David Oswald, Flavio D. Garcia, Jo Van Bulck, Daniel Gruss, Frank Piessens',
              venue: 'IEEE S&P',
              year: 2020,
              note: 'Injected undervoltage faults via MSR 0x150 to extract RSA-CRT and AES keys from Intel SGX enclaves.',
            },
          ],
        },
        {
          id: 'check-modern-microarch-vulns',
          title: 'Retrieval Check: Diagnosing Hertzbleed vs. MDS & Zenbleed',
          subtitle: 'Predict → Observe → Explain why constant-time software still leaked remotely',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A cryptographic service implements mathematically verified constant-time code: zero secret-dependent branches, zero secret-dependent memory accesses, and runs on dedicated single-tenant cores with SMT disabled (nosmt). Yet a remote attacker over the network still recovers key bits by measuring tiny server response-time differences under heavy load."
              prompt="Which microarchitectural mechanism explains how constant-time code can still exhibit secret-dependent wall-clock latency?"
              options={[
                {
                  id: 'a',
                  label: 'ZombieLoad (MDS) leaking Line Fill Buffers across sibling hyperthreads',
                  detail: 'Cross-SMT buffer sampling over TCP',
                },
                {
                  id: 'b',
                  label: 'Hertzbleed: secret-dependent CMOS switching power triggers DVFS clock frequency throttling at TDP',
                  detail: 'Identical cycle count × slower GHz frequency = measurable wall-clock latency difference',
                },
                {
                  id: 'c',
                  label: 'Foreshadow (L1TF) indexing VIPT L1D cache via unmapped PTEs',
                  detail: 'Requires local attacker code on the same core',
                },
                {
                  id: 'd',
                  label: 'Stack Canary epilogue checking taking longer on high-entropy keys',
                  detail: 'Canary XOR instruction has variable cycle latency',
                },
              ]}
              correctId="b"
              explanation="Hertzbleed (Wang et al., USENIX Security 2022) exploits the physical coupling P = C·V²·f·α: different secret intermediate values produce different CMOS bit-switching power, pushing a TDP-constrained CPU to throttle its DVFS clock frequency slightly. Even when instruction count and cycle count are strictly constant, dividing constant cycles by a slightly lower clock frequency changes wall-clock response time measurably over a remote network!"
            />
          ),
          notes: (
            <p>
              Note also why Options A and C cannot explain the scenario: both ZombieLoad (MDS) and
              Foreshadow (L1TF) require attacker-controlled code executing locally on the victim
              physical CPU, and SMT was already disabled.
            </p>
          ),
        },
      ],
    },
    {
      id: 'roots-of-trust-and-confidential-compute',
      number: '13.3.2',
      title: 'Hardware Roots of Trust (TPM 2.0) & Confidential Computing (SEV-SNP, TDX, CCA, GPU TEE)',
      depth: 'sota',
      summary:
        'Establishing silicon-backed boot integrity via TPM 2.0 PCR chains and dedicated security coprocessors, the shift from Intel SGX to Confidential VMs (AMD SEV-SNP, Intel TDX, ARM CCA), and Confidential AI on NVIDIA Hopper/Blackwell GPUs.',
      prerequisites: ['Section 13.3.1 (Microarchitectural Threats & SGX Limitations)'],
      terms: [
        'TPM 2.0 & PCR Hash-Extend',
        'Measured Boot vs. Secure Boot',
        'Remote Attestation',
        'Apple Secure Enclave / Google Titan / Microsoft Pluton',
        'AMD SEV-SNP (RMP)',
        'Intel TDX & ARM CCA (Realms)',
        'NVIDIA Confidential Computing (TEE-I/O)',
      ],
      slides: [
        {
          id: 'tpm-measured-boot-and-coprocessors',
          title: 'Hardware Roots of Trust: TPM 2.0, Measured Boot & Security Coprocessors',
          subtitle:
            'How silicon proves to a remote server that firmware, bootloader, and OS kernel have not been tampered with',
          tag: 'Root of Trust',
          fragments: 2,
          takeaway:
            'Secure Boot enforces signatures locally; Measured Boot records an unforgeable append-only SHA-256 PCR chain inside TPM 2.0 so remote verifiers can cryptographically attest exact host state before releasing secrets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <TpmMeasuredBootSvg />

              <div className="panel-box" style={{ padding: '0.5rem 0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 650, color: 'var(--text)' }}>
                  Append-Only TPM 2.0 PCR Extend Operation (Cannot Overwrite Without Hardware Reset):
                </span>
                <MathFormula tex="\text{PCR}_{\text{new}} = \text{SHA256}\big(\text{PCR}_{\text{old}} \;\|\; \text{SHA256}(\text{component})\big)" />
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      Secure Boot vs. Measured Boot
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>Secure Boot</strong> (enforcement): UEFI checks each stage&apos;s RSA/ECDSA
                      signature against fused keys and <em>halts</em> on tampering.{' '}
                      <strong>Measured Boot</strong> (evidence): hashes every binary + config into
                      PCRs without halting, enabling <strong>Remote Attestation</strong> (a KMS
                      releases disk/TLS keys ONLY if the TPM-signed quote matches golden PCRs!).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      Dedicated Security Coprocessors (Beyond Discrete TPMs)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Discrete TPM chips sit on an external motherboard SPI/LPC bus (vulnerable to
                      $20 logic-analyzer sniffing!). Modern silicon integrates the Root of Trust
                      on-die or in a hardened coprocessor: <strong>Apple Secure Enclave (SEP)</strong>{' '}
                      (UID fused in silicon, hardware passcode rate-limiting),{' '}
                      <strong>Google Titan</strong> (cloud &amp; Pixel), and{' '}
                      <strong>Microsoft Pluton</strong> (integrated directly into AMD/Intel/Qualcomm
                      CPU dies!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every software security boundary eventually bottoms out in a{' '}
                <strong>Hardware Root of Trust (RoT)</strong>: immutable silicon ROM code (the{' '}
                <em>Core Root of Trust for Measurement</em>, CRTM) and hardware-fused cryptographic
                keys that cannot be overwritten by malware, rootkits, or a compromised OS.
              </p>
              <Callout kind="pitfall" title="Discrete TPM Sniffing & Live Platform Inspection">
                Security researchers extracted BitLocker keys in under 60 s by clipping a $15 logic analyzer onto the
                exposed SPI/LPC traces between CPU and discrete TPM — driving on-die roots of trust (
                <strong>Microsoft Pluton</strong>, <strong>Apple SEP</strong>, <strong>AMD PSP</strong>). Audit live
                boot PCRs and hardware features on Linux with <code>tpm2_pcrread sha256:0,7</code> and{' '}
                <code>dmesg | grep -iE &quot;sev|tdx|cet|mte&quot;</code>.
              </Callout>
            </>
          ),
          terms: ['TPM 2.0 & PCR Hash-Extend', 'Measured Boot vs. Secure Boot', 'Remote Attestation', 'Apple Secure Enclave / Google Titan / Microsoft Pluton'],
        },
        {
          id: 'confidential-compute-sgx-to-cvms',
          title: 'Confidential Computing Evolution: From Intel SGX to Confidential VMs',
          subtitle:
            'Protecting data in-use (DRAM & registers) from a compromised cloud host — and why process enclaves lost to VM-level TEEs',
          tag: 'Architecture Shift',
          fragments: 2,
          takeaway:
            'Process-level Intel SGX suffered from tiny EPC RAM, expensive syscall transitions, app rewrites, and side-channel breaks — driving cloud fleets to VM-level Confidential VMs (CVMs) running unmodified Linux.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
                <div className="panel-box-title">
                  Architectural Shift in Trusted Execution Environments (TEEs)
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Gen 1: Process Enclaves (Intel SGX, 2015)</th>
                        <th>Gen 2: Confidential VMs (SEV-SNP / TDX / CCA, 2020+)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 650 }}>TCB</td>
                        <td>CPU Silicon + Tiny Enclave App</td>
                        <td>CPU Silicon + Guest OS (<strong>Host VMM untrusted</strong>)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 650 }}>Encrypted RAM</td>
                        <td style={{ color: 'var(--danger)' }}>128–256 MiB EPC (costly paging)</td>
                        <td style={{ color: 'var(--ok)', fontWeight: 650 }}>Full VM DRAM (hundreds of GiB–TiB)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 650 }}>Syscalls &amp; Apps</td>
                        <td style={{ color: 'var(--danger)' }}>No direct syscalls; app rewrite</td>
                        <td style={{ color: 'var(--ok)', fontWeight: 650 }}>Unmodified Linux/Docker (~1–5% tax)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 650 }}>Attack Surface</td>
                        <td>Host controls faults/IRQs (SGX-Step)</td>
                        <td>Guest owns page tables &amp; scheduling</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.18rem' }}>
                      Closing the Data-in-Use Gap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      TLS protects <strong>in transit</strong> and LUKS protects <strong>at rest</strong>; Confidential
                      Computing encrypts live RAM and registers against root hypervisors and cold-boot DIMM reads.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.18rem' }}>
                      Why CVMs Won Cloud Fleets
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      After Foreshadow/Plundervolt/Downfall, Intel deprecated client SGX and pivoted cloud TEEs to{' '}
                      <strong>Intel TDX</strong> alongside <strong>AMD SEV-SNP</strong> &amp; <strong>ARM CCA</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Intel SGX&apos;s ambition — minimizing the TCB to a few thousand lines of enclave
                code by distrusting even the local OS kernel — proved both an engineering
                bottleneck and an unexpected security weakness. Because the untrusted OS kernel still
                scheduled the enclave&apos;s threads and managed its page tables, an attacker could
                single-step the enclave one instruction at a time using page-fault traps (
                <em>Controlled-Channel Attacks</em> / <em>SGX-Step</em>).
              </p>
              <Callout kind="production" title="Confidential VMs in Public Cloud Fleets">
                AWS Nitro Enclaves / SEV-SNP instances, Google Cloud Confidential VMs (AMD SEV-SNP
                &amp; Intel TDX), and Azure Confidential VMs all converged on VM-level Confidential
                Computing: customers boot standard container images while hardware attestation proves
                the cloud provider&apos;s own hypervisor cannot inspect VM memory or CPU state.
              </Callout>
            </>
          ),
          terms: ['Confidential Computing', 'Intel SGX', 'EPC RAM', 'Confidential VM (CVM)'],
        },
        {
          id: 'amd-sev-snp-intel-tdx-arm-cca',
          title: 'AMD SEV-SNP, Intel TDX & ARM CCA: Locking Out a Malicious Hypervisor',
          subtitle:
            'Why encryption alone is NOT enough — and how hardware Reverse Map Tables (RMP / SEPT / GPT) enforce memory integrity',
          tag: 'CVM Silicon Internals',
          fragments: 1,
          takeaway:
            'Encrypting VM RAM blocks passive reads, but a malicious hypervisor can still remap or replay ciphertext pages — which is why SEV-SNP (RMP), Intel TDX (Secure EPT), ARM CCA (GPT), and Blackwell TEE-I/O enforce hardware ownership.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SevSnpRmpSvg />

              <Fragment index={1}>
                <div className="panel-box" style={{ overflowX: 'auto', padding: '0.5rem 0.7rem' }}>
                  <table className="state-trace-table" style={{ fontSize: '0.72rem' }}>
                    <thead>
                      <tr>
                        <th>Confidential Compute Architecture</th>
                        <th>Memory Encryption</th>
                        <th>Anti-Remap Integrity Table</th>
                        <th>TCB / Attestation Root</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>AMD SEV-SNP (Milan/Genoa/Turin)</td>
                        <td>Inline AES-XTS per VM (<code className="mono">ASID</code>)</td>
                        <td><strong>Reverse Map Table (RMP)</strong>: HPA → (ASID, GPA)</td>
                        <td>AMD ASP (<code className="mono">snpguest report</code>)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>Intel TDX (Sapphire/Granite)</td>
                        <td>Multi-Key TME (MKTME AES-XTS)</td>
                        <td><strong>Secure EPT (SEPT)</strong> via SEAM-mode TDX Module</td>
                        <td>CPU-signed TDX Module + Quote Enclave</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>ARMv9 CCA (Confidential Compute)</td>
                        <td>Realm physical address space keys</td>
                        <td><strong>Granule Protection Table (GPT)</strong></td>
                        <td>Open <strong>RMM</strong> (Realm Management Monitor)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>NVIDIA Blackwell TEE-I/O</td>
                        <td>Inline AES-GCM PCIe/NVLink 5</td>
                        <td><strong>PCIe TDISP</strong> + GPU HBM hardware firewall</td>
                        <td><strong>SPDM</strong> device cert + GSP/SEC2 RoT</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Early <strong>AMD SEV</strong> (2016) and <strong>SEV-ES</strong> (Encrypted State,
                encrypting CPU registers on <code>VMEXIT</code>) suffered from a famous architectural
                flaw: because the untrusted hypervisor still owned the Nested Page Table (NPT), it
                could silently swap two encrypted guest pages (ciphertext remapping) or point two
                guest addresses at the same physical page to break guest authentication and decrypt
                chosen blocks via guest code gadgets!
              </p>
              <Callout kind="invariant" title="Confidentiality Without Integrity Is Broken">
                <strong>AMD SEV-SNP (Secure Nested Paging)</strong> closed that gap permanently with
                the <strong>Reverse Map Table (RMP)</strong>: on every guest memory translation, the
                hardware MMU checks the RMP in reverse (<code>HPA → owner ASID + expected GPA</code>).
                If the hypervisor tries to remap <code>GPA₁</code> to <code>HPA₂</code>, the RMP
                check fails and raises a hardware Nested Page Fault before a single byte is decoded!
              </Callout>
              <Callout kind="production" title="End-to-End CVM Attestation Flow & Security Deployment Matrix">
                <strong>Live Attestation Flow:</strong> (1) Inside the SEV-SNP guest, fetch a hardware-signed report
                via <code>snpguest report</code> (or TDX Quote Enclave) containing the VM’s initial launch digest +
                TCB version; (2) send the quote to a remote Relying Party / KMS verifier; (3) KMS validates the
                AMD/Intel/ARM root certificate chain and policy measurements, then releases disk/TLS decryption keys
                over an attested TLS channel.{' '}
                <strong>Apply-Tomorrow Decision Matrix:</strong>{' '}
                <code>Intel CET / ARM PAC+BTI</code> → zero-ABI-break CFI for all fleet binaries;{' '}
                <code>ARM MTE (Asymm/Sync)</code> → probabilistic C/C++ heap OOB/UAF protection on ARM64;{' '}
                <code>SEV-SNP / TDX / CCA</code> → untrusted-host multi-tenant cloud confidentiality;{' '}
                <code>mitigations=off</code> → strictly isolated, single-tenant HFT/bare-metal nodes only!
              </Callout>
            </>
          ),
          terms: ['AMD SEV-SNP (RMP)', 'Reverse Map Table (RMP)', 'Intel TDX (SEAM / SEPT)', 'ARM CCA (Realm World / GPT)'],
        },
        {
          id: 'confidential-ai-nvidia-hopper-blackwell',
          title: 'Confidential AI Silicon: NVIDIA Hopper (H100) & Blackwell TEE-I/O',
          subtitle:
            'Extending the hardware trust boundary across PCIe & NVLink to protect trillion-parameter AI weights and prompts in GPU HBM',
          tag: 'Frontier AI Security',
          fragments: 2,
          takeaway:
            'Confidential GPUs verify attestation over SPDM and decrypt model weights & prompts ONLY inside GPU silicon — with Blackwell TEE-I/O upgrading H100’s encrypted bounce buffers to full line-rate inline PCIe/NVLink encryption.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ConfidentialAiGpuSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      Why Confidential AI Needs Both CPU + GPU TEEs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Frontier foundation model weights cost hundreds of millions of dollars to
                      train, and enterprise healthcare/financial prompts are strictly regulated. A
                      CPU-only CVM fails the moment tensors cross PCIe in plaintext to a GPU whose
                      HBM is readable by a compromised cloud host!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      Hopper (H100) → Blackwell (B200) Breakthrough
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      On <strong>NVIDIA H100</strong>, host↔GPU transfers pass through AES-GCM
                      encrypted bounce buffers (fast for compute-bound LLM decoding, ~5–15% overhead
                      on I/O-heavy loads). <strong>NVIDIA Blackwell</strong> introduces hardware{' '}
                      <strong>TEE-I/O</strong> (<strong>PCIe TDISP</strong> [TEE Device Interface Security Protocol] + inline link encryption across NVLink
                      5.0), enabling multi-GPU 72-GPU rack confidential training &amp; inference at{' '}
                      <strong>near-native line rate</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Confidential AI represents the convergence of Chapter 12 (AI accelerator silicon) and
                Chapter 13 (hardware security). When a confidential inference server boots inside an
                AMD SEV-SNP or Intel TDX VM, the guest OS runs the standard{' '}
                <strong>SPDM (Security Protocol and Data Model)</strong> handshake with the GPU&apos;s
                on-die Hardware Root of Trust (SEC2 / GSP), verifies its cryptographic certificate
                chain back to NVIDIA&apos;s root CA, confirms the GPU is locked in Confidential
                Compute mode (blocking host JTAG/MMIO/DMA inspection of HBM), and only then streams
                encrypted model weights into the GPU.
              </p>
              <Callout kind="production" title="Near-Zero Compute Overhead Inside GPU HBM">
                Because HBM3/HBM3e stacks sit physically inside the GPU package behind GPU-enforced
                hardware firewalls (not on exposed motherboard DIMM slots), Tensor Cores execute
                FP8/FP4 matrix multiplies at <strong>100% native FLOP/s</strong> once weights and
                activations reside inside GPU HBM! The primary overhead is strictly on PCIe/NVLink
                boundary crossings — which Blackwell TEE-I/O eliminates via dedicated inline link
                encryption engines.
              </Callout>
            </>
          ),
          terms: ['NVIDIA Confidential Computing', 'SPDM Attestation', 'PCIe TDISP / TEE-I/O', 'Confidential AI'],
        },
        {
          id: 'check-confidential-compute-capstone',
          title: 'Capstone Retrieval Check: Confidential VM Integrity & Hardware Security',
          subtitle: 'Predict → Observe → Explain why memory encryption alone cannot defeat a malicious hypervisor',
          tag: 'Capstone Check',
          visual: (
            <CheckQuestion
              scenario="A cloud provider runs a customer's sensitive database inside a Confidential VM where every DRAM cache line is encrypted with an AES-XTS key inaccessible to the host hypervisor. However, the hardware uses encryption-only SEV (WITHOUT AMD SEV-SNP’s Reverse Map Table / Intel TDX’s Secure EPT)."
              prompt="How can a malicious host hypervisor STILL compromise the Confidential VM despite never knowing the AES memory-encryption key?"
              options={[
                {
                  id: 'a',
                  label: 'It can decrypt AES-XTS directly in software by running Flush+Reload on the DIMM controller',
                  detail: 'AES-XTS keys are stored in L3 cache lines readable by the host',
                },
                {
                  id: 'b',
                  label: 'It still controls the Nested Page Tables (NPT/EPT) and can remap, swap, or replay encrypted VM pages to manipulate guest execution',
                  detail: 'Encryption gives confidentiality, NOT page-mapping integrity — which is why RMP / SEPT is required',
                },
                {
                  id: 'c',
                  label: 'It can execute a Heartbleed attack against the hardware AES-XTS memory controller',
                  detail: 'Memory controllers run OpenSSL 1.0.1f in firmware',
                },
                {
                  id: 'd',
                  label: 'It cannot compromise the VM at all; AES-XTS encryption alone is sufficient against a malicious hypervisor',
                  detail: 'RMP is purely a TLB performance optimization',
                },
              ]}
              correctId="b"
              explanation="Confidentiality without integrity fails against a privileged adversary who controls address translation! Without AMD SEV-SNP’s hardware Reverse Map Table (RMP) — or Intel TDX’s Secure EPT / ARM CCA’s GPT — a malicious hypervisor can modify the Nested Page Table to swap two encrypted guest pages, alias two virtual pages to one physical page, or replay a stale ciphertext page. RMP enforces a 1-to-1 hardware-checked binding between each physical page (HPA) and its owning (ASID, GPA), faulting immediately on any hypervisor remapping."
            />
          ),
          notes: (
            <p>
              This capstone ties the entire Chapter 13 arc together: from single-byte spatial pointer
              corruption (Heartbleed &amp; stack overflows) → hardware CFI &amp; capabilities (CET,
              PAC, MTE, CHERI) → microarchitectural &amp; physical-layer side channels (L1TF, MDS,
              Downfall, Zenbleed, Hertzbleed) → silicon Roots of Trust and integrity-protected
              Confidential Computing (TPM 2.0, SEV-SNP, TDX, ARM CCA, and Blackwell Confidential AI).
            </p>
          ),
        },
      ],
    },
  ],
};
