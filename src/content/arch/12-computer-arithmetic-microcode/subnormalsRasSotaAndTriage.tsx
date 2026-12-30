import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { ArithmeticMicrocodeLab } from './labs/ArithmeticMicrocodeLab';

function AreaDelayAndSdcSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Multiplier area vs critical-path delay trade-off curve alongside ECC protection boundary showing SRAM protected by SECDED while combinational FMA/Booth trees risk Silent Data Corruption"
    >
      {/* Left: Multiplier Area vs Delay Cliff */}
      <rect x="12" y="10" width="388" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="206" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--accent)">
        Critical-Path Delay vs. Multiplier Silicon Area Cliff
      </text>

      {/* Axes */}
      <line x1="56" y1="176" x2="376" y2="176" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="56" y1="48" x2="56" y2="176" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="216" y="196" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Silicon Area (Normalized to Iterative 1-Adder) →
      </text>
      <text x="46" y="60" textAnchor="end" fontSize="7.8" fill="var(--text-muted)">
        64c
      </text>
      <text x="46" y="168" textAnchor="end" fontSize="7.8" fill="var(--text-muted)">
        3c
      </text>

      {/* Pareto curve */}
      <path
        d="M 76 62 C 110 132, 190 156, 352 164"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
      />

      {[
        { x: 76, y: 62, label: 'Iterative Shift-Add (1× area, 64 cyc)', col: 'var(--warn)', dx: 8, dy: 4 },
        { x: 158, y: 138, label: 'Array / Radix-2 (6×, 12 cyc)', col: 'var(--purple)', dx: 8, dy: -8 },
        { x: 256, y: 157, label: 'Radix-4 Booth + Dadda (12×, 3–4 cyc)', col: 'var(--ok)', dx: -20, dy: -16 },
        { x: 348, y: 164, label: '512-bit AVX FMA Bank', col: 'var(--danger)', dx: -94, dy: -18 },
      ].map((pt) => (
        <g key={pt.label}>
          <circle cx={pt.x} cy={pt.y} r="4.5" fill={pt.col} stroke="var(--bg-elevated)" strokeWidth="1.5" />
          <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="7.7" fontWeight="700" fill={pt.col}>
            {pt.label}
          </text>
        </g>
      ))}
      <text x="206" y="210" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        10×+ silicon area buys 15× speedup, but 512b FMA arrays burn huge dark-silicon capacitance!
      </text>

      {/* Right: ECC vs Unguarded Combinational Datapath (SDC) */}
      <rect x="414" y="10" width="394" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="611" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        ECC / MCA Boundary &amp; Silent Data Corruption (SDC) Gap
      </text>

      <rect x="430" y="48" width="166" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="513" y="67" textAnchor="middle" fontSize="9" fontWeight="750" fill="var(--ok)">
        SRAMs (Caches / PRF / MSROM)
      </text>
      <text x="513" y="83" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Protected by SECDED ECC
      </text>
      <text x="513" y="98" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        1-bit fixed · 2-bit → MCA trap!
      </text>

      <rect x="618" y="48" width="174" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="705" y="67" textAnchor="middle" fontSize="9" fontWeight="750" fill="var(--danger)">
        Combinational Booth / FMA
      </text>
      <text x="705" y="83" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Traditionally UNGUARDED!
      </text>
      <text x="705" y="98" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        V_min droop / wear → Silent SDC!
      </text>

      <rect x="430" y="124" width="362" height="78" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="611" y="143" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--text)">
        Hardware Mitigations Against Arithmetic SDC
      </text>
      <text x="611" y="160" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Mod-3 / Mod-15 Residue Checking: (A×B) mod 3 == (A mod 3 × B mod 3) mod 3
      </text>
      <text x="611" y="176" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        2. Dual-Core Lockstep (ARM Cortex-R) · 3. Fleet Scrubbing (Intel/Meta/Google)
      </text>
      <text x="611" y="192" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        ECC covers wires/SRAMs into MCA banks; residue/lockstep catches logic faults!
      </text>
    </svg>
  );
}

function MxfpAndMicrocodePatchSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="OCP Microscaling MXFP4 block format sharing one E8M0 scale factor across 32 E2M1 elements, and field-patchable microcode intercepting MSROM micro-PC via Patch RAM"
    >
      {/* Left: OCP MXFP8 / MXFP4 Block-FP */}
      <rect x="12" y="10" width="394" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="209" y="30" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">
        2024–2026 SOTA: OCP Microscaled Block-FP (MXFP8 / MXFP4)
      </text>
      <text x="209" y="45" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        32 narrow elements share ONE 8-bit E8M0 power-of-two scale factor!
      </text>

      <rect x="28" y="58" width="84" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="70" y="77" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--warn)">
        Scale E8M0
      </text>
      <text x="70" y="93" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2^(E−127) (8b)
      </text>

      <rect x="122" y="58" width="268" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="256" y="76" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--ok)">
        32 Elements × MXFP4 (E2M1) or MXFP8 (E4M3)
      </text>
      <text x="256" y="93" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [x₀][x₁][x₂] ... [x₃₁]  (4.25 bits/elem effective!)
      </text>

      <rect x="28" y="118" width="362" height="76" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="209" y="137" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--accent)">
        Hardware Tensor MAC Integration (Blackwell / Next-Gen NPUs)
      </text>
      <text x="209" y="154" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Dot(A, B) = 2^(E_A + E_B) × Σ_{'{i=0..31}'} (m_Ai · m_Bi) in 3:2 CSA!
      </text>
      <text x="209" y="172" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Zero software dequantization loop! E8M0 scale adds cleanly to exponent sum
      </text>
      <text x="209" y="186" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Doubles memory bandwidth &amp; 4× tensor throughput vs FP8 on 4-bit LLMs
      </text>

      {/* Right: Field-Patchable Microcode */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="614" y="30" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--purple)">
        Field-Patchable Microcode (intel-microcode / amd-ucode)
      </text>
      <text x="614" y="45" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Signed RSA/SHA patch blob loaded into on-die SRAM via MSR 0x79
      </text>

      <rect x="436" y="60" width="110" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="491" y="79" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">Current µPC</text>
      <text x="491" y="94" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0x1A40 (e.g. IBPB)</text>

      <rect x="568" y="60" width="224" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="680" y="78" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--warn)">
        Match &amp; Patch CAM Registers
      </text>
      <text x="680" y="94" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Hit? Redirect µPC → Patch SRAM!
      </text>

      <rect x="436" y="118" width="166" height="76" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="519" y="138" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Immutable Base MSROM
      </text>
      <text x="519" y="155" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Mask-ROM baked at fab
      </text>
      <text x="519" y="172" textAnchor="middle" fontSize="7.6" fill="var(--danger)">
        Cannot edit directly!
      </text>

      <rect x="616" y="118" width="176" height="76" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="704" y="138" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--purple)">
        Microcode Patch SRAM
      </text>
      <text x="704" y="155" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Fixes Spectre / Zenbleed
      </text>
      <text x="704" y="172" textAnchor="middle" fontSize="7.6" fontFamily="var(--text-muted)">
        Downfall / FP / MSR bugs
      </text>
    </svg>
  );
}

export const subnormalsRasSotaAndTriageTopic: Topic = {
  id: 'subnormals-ras-sota-and-triage',
  number: '2.3',
  title: 'Subnormal Traps, ECC/RAS & SDC, MXFP8/MXFP4 SOTA & Production Triage',
  summary:
    'Subnormal microcode assists (100+ cycles) vs. MXCSR FTZ/DAZ, multiplier area-delay cliffs, ECC/Machine-Check RAS & Silent Data Corruption (SDC), 2024–2026 OCP MXFP8/MXFP4 block-FP and field-patchable microcode, plus perf assists.fp and FTZ/DAZ tuning.',
  status: 'ready',
  sections: [
    {
      id: 'subnormals-area-cliffs-and-ras-sdc',
      number: '2.3.1',
      title: 'Subnormal Assist Traps (FTZ/DAZ), Area Cliffs & ECC/MCA/SDC RAS',
      depth: 'internals',
      summary:
        'Understand why subnormals trigger 100+ cycle MSROM assists, quantify multiplier area-delay cliffs, and analyze how Machine-Check ECC leaves combinational multipliers exposed to Silent Data Corruption.',
      prerequisites: ['Section 2.2.1 (IEEE-754 Rounding)', 'Section 2.2.2 (MSROM Assist Traps)'],
      terms: [
        'Subnormal (Denormal) Float',
        'FTZ (Flush-To-Zero)',
        'DAZ (Denormals-Are-Zeros)',
        'MXCSR',
        'SECDED ECC / MCA',
        'Silent Data Corruption (SDC)',
      ],
      slides: [
        {
          id: 'subnormals-vs-ftz-daz',
          title: 'Subnormal Microcode-Assist Traps (100+ Cycles) vs. FTZ / DAZ',
          subtitle: 'Gradual underflow precision vs. real-time DSP and ML latency cliffs.',
          tag: 'Pipeline Trap',
          fragments: 2,
          takeaway:
            'Subnormal floats require extra pre-normalization shifts omitted from fast-path x86 FPU pipelines, causing 100–170+ cycle MSROM assists unless MXCSR FTZ (output) and DAZ (input) are enabled.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <BitField
                  title="x86-64 MXCSR Control & Status Register (32-Bit SSE/AVX Control)"
                  wordWidthLabel="32-bit MXCSR (stmxcsr / ldmxcsr)"
                  defaultSelectedId="ftz"
                  segments={[
                    {
                      id: 'rsvd',
                      bits: '31:16',
                      name: 'Reserved',
                      value: '0',
                      widthWeight: 1.3,
                      tone: 'default',
                      description: 'Must be zero on ldmxcsr (raises #GP if non-zero reserved bit written).',
                    },
                    {
                      id: 'ftz',
                      bits: '15',
                      name: 'FTZ',
                      value: 'Flush-To-Zero',
                      widthWeight: 1.2,
                      tone: 'ok',
                      description:
                        'When 1 (and underflow masked), tiny underflow results are flushed directly to signed ±0.0 instead of encoding a subnormal.',
                      hardwareEffect: 'Prevents downstream operations from ever receiving subnormal outputs!',
                    },
                    {
                      id: 'rc',
                      bits: '14:13',
                      name: 'RC',
                      value: '00 (RNE)',
                      widthWeight: 0.9,
                      tone: 'accent',
                      description: 'Rounding Control: 00=Nearest-Even, 01=−∞, 10=+∞, 11=Truncate.',
                    },
                    {
                      id: 'masks',
                      bits: '12:7',
                      name: 'Exc Masks',
                      value: '111111',
                      widthWeight: 1.1,
                      tone: 'purple',
                      description: 'Masks PM, UM, OM, ZM, DM, IM FP exceptions.',
                    },
                    {
                      id: 'daz',
                      bits: '6',
                      name: 'DAZ',
                      value: 'Denorm=0',
                      widthWeight: 1.1,
                      tone: 'warn',
                      description:
                        'When 1, incoming subnormal operands are treated identically to ±0.0 at FPU input.',
                      hardwareEffect: 'Eliminates 100+ cycle MSROM assist traps on externally loaded subnormals!',
                    },
                    {
                      id: 'flags',
                      bits: '5:0',
                      name: 'Sticky Flags',
                      value: 'PE..IE',
                      widthWeight: 1.1,
                      tone: 'teal',
                      description: 'Sticky IEEE-754 exception status flags (Denormal, Overflow, Underflow, etc.).',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <MetricChart
                  title="Floating-Point Operation Latency: Normal vs. Subnormal MSROM Assist"
                  defaultScale="linear"
                  allowScaleToggle={true}
                  items={[
                    {
                      label: 'Normal Hardware FMA (AVX2/512)',
                      sublabel: 'Fast-path Booth + CSA + LZA + GRS',
                      value: 4,
                      displayValue: '4 cyc (1/cyc tput)',
                      tone: 'ok',
                    },
                    {
                      label: 'Subnormal with FTZ=1, DAZ=1',
                      sublabel: 'Flushed to ±0.0 at mux boundary',
                      value: 4,
                      displayValue: '4 cyc (0 assists!)',
                      tone: 'accent',
                    },
                    {
                      label: 'Apple M-series / Modern ARM64 Hardware Subnormal',
                      sublabel: 'Extra normalizer stage (no microcode flush)',
                      value: 6,
                      displayValue: '~4–8 cyc',
                      tone: 'teal',
                    },
                    {
                      label: 'x86 Subnormal MSROM Assist Trap',
                      sublabel: 'ROB squash + MSROM sequence (assists.fp)',
                      value: 145,
                      displayValue: '~110–170 cyc',
                      tone: 'danger',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="GCC/Clang -ffast-math Shared-Library Footgun">
                  Compiling a single C++ binary with <code>-ffast-math</code> links <code>crtfastmath.o</code>, which
                  silently executes a global constructor setting <code>FTZ=1</code> and <code>DAZ=1</code> on{' '}
                  <strong>the entire process</strong>! Even if one Python wheel or shared <code>.so</code> was built
                  with <code>-ffast-math</code>, loading it via <code>dlopen()</code> mutates <code>MXCSR</code> for
                  scientific code in the same process that expected strict IEEE-754 gradual underflow!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did IEEE-754 invent <strong>subnormal numbers</strong> (exponent field <code>E = 0</code>, fraction{' '}
                <code>M ≠ 0</code>, implicit leading bit <code>0</code> instead of <code>1</code>)? To guarantee{' '}
                <em>gradual underflow</em>: so <code>x − y == 0</code> if and only if <code>x == y</code>! Without
                subnormals, two distinct tiny normal numbers could subtract to zero.
              </p>
              <p>
                However, because a subnormal lacks the implicit leading <code>1</code>, the FPU multiplier/FMA cannot
                assume a fixed normalization range — forcing older and mainstream x86 FPU pipelines to take a pipeline
                flush and run a 110–170+ cycle <code>MSROM</code> assist routine. Enabling <code>FTZ</code> (outputs)
                and <code>DAZ</code> (inputs) avoids the trap whenever gradual underflow near <code>10⁻³⁸</code> is
                unneeded (real-time audio, graphics, neural inference).
              </p>
            </>
          ),
        },
        {
          id: 'area-cliffs-and-ecc-sdc',
          title: 'Area–Delay Cliffs & ECC/MCA RAS vs. Silent Data Corruption (SDC)',
          subtitle: 'Why SRAMs have SECDED ECC while combinational multipliers expose fleets to Silent Data Corruption.',
          tag: 'RAS & Reliability',
          fragments: 2,
          takeaway:
            'SECDED ECC and Machine-Check Architecture (MCA) protect SRAMs and caches, whereas unguarded combinational multipliers/FMAs under marginal V_min or aging can silently corrupt arithmetic (SDC).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <AreaDelayAndSdcSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title">Where Silicon ECC &amp; MCA Work</div>
                    <ul className="compact-list">
                      <li>
                        <strong>SECDED Hamming on Storage:</strong> L1/L2/LLC tag/data arrays, DRAM, Register Files
                        (PRF), and <code>MSROM</code> carry parity or 8-bit SECDED ECC per 64 bits.
                      </li>
                      <li>
                        <strong>Machine Check Architecture (MCA):</strong> Corrected errors increment{' '}
                        <code>IA32_MCi_STATUS</code>; uncorrectable 2-bit errors raise an immediate{' '}
                        <code>#MC</code> Machine Check Exception so corrupt data never commits silently!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title">The Combinational Datapath Gap (SDC)</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Empirical Fleet Reality:</strong> Google (<em>HotOS 2021</em>) and Meta (<em>2021</em>)
                        reported ~1 in 1,000 servers exhibiting <strong>mercurial / corrupt cores</strong> where a
                        marginal transistor or <code>V_min</code> droop flips a single gate inside a 64-bit Booth tree
                        or AVX FMA — passing ECC completely because the corrupt result gets written cleanly with fresh
                        valid ECC!
                      </li>
                      <li>
                        <strong>Defenses:</strong> Residue arithmetic checks (<code>mod 3</code>), dual-modular lockstep
                        (safety/automotive), and periodic fleet diagnostic scrubbing (running known-answer arithmetic
                        vectors across idle cores).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="research" title="Google & Meta Fleet SDC Studies (2021)">
                Both hyperscalers documented real production incidents — from corrupted database indexes to invalid
                cryptographic signatures and silent ML weight NaNs — traced to single aging/marginal CPU cores whose
                combinational multipliers or SIMD vector pipes failed intermittently only under specific temperature,
                voltage, and bit-pattern combinations. Because standard server CPUs do not duplicate every 512-bit FMA
                pipe in lockstep, continuous fleet-level CPU arithmetic verification suites (such as Meta’s{' '}
                <em>RIP</em> / Google’s <em>SiliFuzz</em>) became mandatory datacenter RAS infrastructure.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-2-3-1',
          title: 'Checkpoint: Subnormal Traps & Silent Data Corruption (SDC)',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="Why does standard server SECDED ECC on L1/L2/L3 caches and DRAM fail to prevent Silent Data Corruption (SDC) caused by a timing fault inside a CPU's Radix-4 Booth multiplier or FMA pipeline?"
              options={[
                {
                  id: 'a',
                  label: 'SECDED ECC only detects 1-bit errors and ignores multi-bit errors in DRAM',
                  detail: 'SECDED stands for Single-Error-Detect',
                },
                {
                  id: 'b',
                  label: 'The corrupt result is computed in unguarded combinational logic and then freshly encoded with valid ECC when written to the register file/cache',
                  detail: 'Storage ECC verifies bits did not flip after computation — it cannot verify that A × B was mathematically correct',
                },
                {
                  id: 'c',
                  label: 'ECC is disabled whenever MXCSR FTZ/DAZ is turned on',
                  detail: 'Flush-to-zero turns off Machine Check Architecture',
                },
                {
                  id: 'd',
                  label: 'Multipliers execute inside MSROM, which bypasses cache lines completely',
                  detail: 'MSROM writes directly to PCIe BARs',
                },
              ]}
              correctId="b"
              explanation="SECDED ECC protects storage and buses against bit flips after a value is produced. If a timing fault or marginal transistor inside the combinational Booth/CSA/FMA tree computes the wrong product, that wrong value receives a valid ECC code on writeback — passing every memory check silently (SDC) unless residue checking, lockstep, or fleet arithmetic scrubbing catches it."
            />
          ),
          notes: (
            <p>
              Understanding the boundary between <strong>storage RAS (ECC/MCA)</strong> and{' '}
              <strong>execution RAS (residue checks / lockstep / SiliFuzz scrubbing)</strong> is essential at Staff/Principal
              scale.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-mxfp-ucode-and-triage',
      number: '2.3.2',
      title: '2024–2026 SOTA (MXFP8/MXFP4 & Microcode Patches) & perf Triage',
      depth: 'sota',
      summary:
        'Explore 2024–2026 OCP Microscaling block-FP (MXFP8/MXFP4) tensor datapaths, cryptographically signed field-patchable microcode (intel-microcode/amd-ucode), and Staff production forensics for perf assists.fp and FTZ/DAZ tuning.',
      prerequisites: ['Section 2.3.1 (Subnormal Traps, Area Cliffs & SDC)'],
      terms: [
        'OCP Microscaling (MXFP8 / MXFP4)',
        'E8M0 Shared Scale',
        'Microcode Patch RAM',
        'intel-microcode / amd-ucode',
        'assists.fp',
        'Heavy Operations (MSROM)',
      ],
      slides: [
        {
          id: 'sota-mxfp-and-patchable-ucode',
          title: '2024–2026 SOTA: OCP Microscaled Block-FP (MXFP8/MXFP4) & Patchable Microcode',
          subtitle: 'Hardware-fused block exponents for 4-bit AI inference, and Match-and-Patch SRAM inside the CPU frontend.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'OCP MXFP8/MXFP4 shares one E8M0 scale factor across 32 elements directly inside tensor CSA trees, while signed microcode updates intercept MSROM µPCs via on-die Patch SRAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MxfpAndMicrocodePatchSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title">Why OCP MXFP4 (E2M1 + E8M0) Beat Scalar FP4</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Outlier Problem in Scalar FP4:</strong> A single 4-bit <code>E2M1</code> value can only
                        represent 16 discrete magnitudes (<code>0, ±0.5, ±1, ±1.5, ±2, ±3, ±4, ±6</code>) — unusable
                        across a full LLM weight matrix with outlier channels!
                      </li>
                      <li>
                        <strong>Fine-Grained Hardware Scaling:</strong> Grouping <code>k=32</code> elements per shared{' '}
                        <code>E8M0</code> byte cuts outlier dynamic-range waste while keeping effective storage at{' '}
                        <code>4.25 bits/element</code>. Tensor Cores multiply 32 pairs in integer/CSA trees and add{' '}
                        <code>E_A + E_B</code> once per block!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title">Field-Patchable Security Microcode Internals</div>
                    <ul className="compact-list">
                      <li>
                        <strong>How Silicon Patches Itself:</strong> Base <code>MSROM</code> is immutable mask ROM, so
                        CPUs include SRAM <strong>Patch RAM</strong> + <strong>Match Registers</strong>. When{' '}
                        <code>µPC</code> matches a buggy <code>MSROM</code> row, control jumps into Patch RAM!
                      </li>
                      <li>
                        <strong>Cryptographic Verification:</strong> Packages like Linux <code>intel-microcode</code> and{' '}
                        <code>amd-ucode</code> are loaded early in boot (or live via <code>MSR 0x79</code> /{' '}
                        <code>/sys/devices/system/cpu/microcode/reload</code>) and checked via RSA/SHA signatures by the
                        on-die ACM/PSP before enabling. (Note: Patch SRAM is volatile and reloads on every boot!)
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two major advances define computer arithmetic and microcoded control in 2024–2026 silicon:
              </p>
              <ul>
                <li>
                  <strong>Microscaled Block Floating Point (OCP MX v1.0):</strong> Standardized by AMD, Arm, Intel, Meta,
                  Microsoft, NVIDIA, and Qualcomm, <code>MXFP8</code> (<code>E4M3</code>/<code>E5M2</code> +{' '}
                  <code>E8M0</code>) and <code>MXFP4</code> (<code>E2M1</code> + <code>E8M0</code>) move block scaling
                  from slow CUDA/kernel software loops directly into hardware FMA/CSA reduction trees (such as NVIDIA
                  Blackwell Tensor Cores).
                </li>
                <li>
                  <strong>Security Microcode Patching:</strong> Microcode updates are not merely for exotic CPU errata —
                  mitigations for Spectre v2 (<code>IBRS</code>/<code>IBPB</code>), MDS (<code>VERW</code> buffer clear),
                  Downfall (Gather Data Sampling), and Zenbleed (Zen 2 register-file leak) all shipped globally as{' '}
                  <code>intel-microcode</code> / <code>amd-ucode</code> blobs!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'production-perf-assists-ftz',
          title: 'Staff Production Diagnostics: perf assists.fp, Heavy Operations & FTZ/DAZ',
          subtitle: 'End-to-end runbook for spotting microcode-assist cliffs in Linux perf and fixing them cleanly.',
          tag: 'Production Triage',
          fragments: 1,
          takeaway:
            'Use perf stat to measure assists.fp and TMA Heavy Operations (MSROM stalls), then apply scoped MXCSR FTZ/DAZ (preserving restoration on exit) or vectorization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Diagnosing Subnormal Traps & MSROM Stalls in Linux perf + C/PyTorch"
                filename="triage_fp_assists.sh"
                language="bash"
                code={`# 1. Measure cycles, instructions, FP assists & TMA Heavy Operations
perf stat -e cycles,instructions,assists.fp,idq.ms_uops,fp_arith_inst_retired.scalar_single -- ./audio_dsp

# Sample output BEFORE fix (subnormal decay tail!):
#   12,400,000,000  cycles
#    1,850,000,000  instructions        # 0.15 IPC (collapsed!)
#       74,200,000  assists.fp          # 74M x 140 cycles = ~10.4B cycles burned!
#   11,100,000,000  idq.ms_uops         # MSROM sequencer flooding IDQ!

# 2. Scoped C/C++ fix (avoids global -ffast-math / crtfastmath.o pollution):
#    _MM_SET_FLUSH_ZERO_MODE(_MM_FLUSH_ZERO_ON);
#    _MM_SET_DENORMALS_ZERO_MODE(_MM_DENORMALS_ZERO_ON);
#    (Restore original _mm_getcsr() on function exit!)

# 3. PyTorch / ML inference equivalent:
python3 -c "import torch; torch.set_flush_denormal(True); print('DAZ/FTZ active')"

# 4. Verify live microcode patch level against Spectre/Downfall/Zenbleed errata:
grep -m1 microcode /proc/cpuinfo && dmesg | grep -i microcode`}
                steps={[
                  {
                    title: 'Spot assists.fp & idq.ms_uops Spike',
                    lines: [1, 2, 4, 5, 6, 7, 8],
                    tag: 'perf stat',
                    explanation:
                      'When IPC collapses to ~0.15 on an FP loop and assists.fp + idq.ms_uops climb into the billions, the FPU is trapping into MSROM on subnormals (or split locks/AVX transitions).',
                  },
                  {
                    title: 'Scoped MXCSR FTZ + DAZ in C/C++',
                    lines: [10, 11, 12, 13],
                    tag: 'Safe Fix',
                    explanation:
                      'Save _mm_getcsr(), enable FTZ (bit 15) + DAZ (bit 6) during the DSP/inference kernel, and restore MXCSR afterward so unrelated code in the process keeps strict IEEE-754 semantics.',
                  },
                  {
                    title: 'PyTorch Denormal Flush',
                    lines: [15, 16],
                    tag: 'ML Inference',
                    explanation:
                      'torch.set_flush_denormal(True) configures FTZ/DAZ on CPU inference threads, preventing sparse/pruned or near-zero weights from triggering 10x CPU latency spikes.',
                  },
                  {
                    title: 'Verify Field Microcode Revision',
                    lines: [18, 19],
                    tag: 'Security RAS',
                    explanation:
                      'Check /proc/cpuinfo and kernel dmesg early-initramfs load status to confirm intel-microcode / amd-ucode Patch SRAM is active on every boot.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Watch for Non-FP Microcode Sequencer Heavy Ops Too">
                  If <code>idq.ms_uops</code> is high while <code>assists.fp == 0</code>, check unaligned{' '}
                  <strong>split-cache-line atomic locks</strong> (<code>sq_misc.split_lock</code>), string ops (
                  <code>rep movsb</code> on small lengths), or frequent kernel <code>WRMSR</code> calls — all of which
                  route through the same <code>MSROM</code> sequencer!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              In production incident forensics, pairing <code>assists.fp</code> with <code>idq.ms_uops</code> (TMA{' '}
              <em>Heavy Operations → Microcode Sequencer</em>) separates true combinational compute saturation from
              microcode-assist stalls in seconds.
            </p>
          ),
        },
        {
          id: 'lab-control-msrom-synthesis',
          title: 'Interactive Lab: Datapath Control, MSROM Sequencer & Patch RAM',
          subtitle: 'Inspect control signal lines, cycle budgets, and PMU counters across hardwired and MSROM paths.',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway:
            'Comparing fast-path hardwired instructions against SRT dividers, MSROM REP MOVSB, and subnormal traps unifies datapath control with production perf observability.',
          visual: <ArithmeticMicrocodeLab initialTab="control" />,
          notes: (
            <p>
              Toggle through all four instruction presets in Tab 3 to compare how control signals, <code>MSROM_PC</code>,
              and <code>perf</code> signatures respond across the hardware–software boundary.
            </p>
          ),
        },
        {
          id: 'check-2-3-2',
          title: 'Checkpoint: OCP MXFP4, Patchable Microcode & perf Triage',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="An ML team runs CPU inference on a pruned FP32 neural network and sees p99 latency jump from 4 ms to 42 ms, with `perf stat` reporting 18% of pipeline slots in TMA Heavy Operations (idq.ms_uops) and high `assists.fp`. What is the cleanest, safest production fix?"
              options={[
                {
                  id: 'a',
                  label: 'Compile the entire Python interpreter with -ffast-math to link crtfastmath.o globally',
                  detail: 'Mutates MXCSR permanently for every library in the process',
                },
                {
                  id: 'b',
                  label: 'Disable ECC in BIOS so Machine-Check traps stop pausing the FPU',
                  detail: 'ECC causes floating-point stalls',
                },
                {
                  id: 'c',
                  label: 'Reinstall intel-microcode to rewrite the immutable base MSROM permanently',
                  detail: 'Microcode updates modify mask ROM permanently on disk',
                },
                {
                  id: 'd',
                  label: 'Enable scoped FTZ/DAZ (e.g., torch.set_flush_denormal(True) or scoped _mm_setcsr) around inference kernels',
                  detail: 'Flushes near-zero pruned weights in hardware at 4-cycle FMA speed without breaking unrelated libraries',
                },
              ]}
              correctId="d"
              explanation="Pruned neural networks contain tiny near-zero weights/activations that fall into the subnormal range and trigger 100+ cycle MSROM assists (`assists.fp`). Scoped FTZ/DAZ (such as `torch.set_flush_denormal(True)` or saving/restoring `MXCSR`) eliminates the traps cleanly without silently polluting global IEEE-754 behavior across unrelated shared libraries (the `-ffast-math` trap)."
            />
          ),
          notes: (
            <p>
              With Chapter 2 complete, you now understand every arithmetic datapath and control unit inside the CPU
              execution core — setting up **Chapter 3 (Pipelining and Hazards)**!
            </p>
          ),
        },
      ],
    },
  ],
};
