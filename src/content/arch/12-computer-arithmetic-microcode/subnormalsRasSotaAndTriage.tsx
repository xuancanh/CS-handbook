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
      <text x="206" y="210" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        10×+ area buys 15× speedup, but 512b FMA arrays hit dark-silicon power limits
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
      <text x="611" y="160" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Mod-3 Residue Check: (A×B) mod 3 == ((A mod 3)×(B mod 3)) mod 3
      </text>
      <text x="611" y="176" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        2. Dual-Core Lockstep (Cortex-R) · 3. Fleet Scrubbing (Meta/Google)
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
                  title="x86-64 MXCSR (Multimedia Extensions Control & Status Register, 32-Bit)"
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
                      description: 'Must be zero on ldmxcsr (raises #GP General Protection fault if non-zero reserved bit written).',
                    },
                    {
                      id: 'ftz',
                      bits: '15',
                      name: 'FTZ (Flush-To-Zero)',
                      value: 'Output → ±0',
                      widthWeight: 1.3,
                      tone: 'ok',
                      description:
                        'When 1 (and underflow masked), tiny underflow results are flushed directly to signed ±0.0 instead of encoding a subnormal.',
                      hardwareEffect: 'Prevents downstream operations from ever receiving subnormal outputs!',
                    },
                    {
                      id: 'rc',
                      bits: '14:13',
                      name: 'RC (Round Ctrl)',
                      value: '00 (RNE)',
                      widthWeight: 0.9,
                      tone: 'accent',
                      description: 'Rounding Control: 00=RNE (Nearest-Even), 01=−∞, 10=+∞, 11=Truncate.',
                    },
                    {
                      id: 'masks',
                      bits: '12:7',
                      name: 'Exc Masks',
                      value: '111111',
                      widthWeight: 1.1,
                      tone: 'purple',
                      description: 'Masks PM (Precision), UM (Underflow), OM (Overflow), ZM (Zero-Div), DM (Denormal), IM (Invalid) exceptions.',
                    },
                    {
                      id: 'daz',
                      bits: '6',
                      name: 'DAZ (Denorm=0)',
                      value: 'Input → ±0',
                      widthWeight: 1.2,
                      tone: 'warn',
                      description:
                        'Denormals-Are-Zeros: when 1, incoming subnormal operands are treated identically to ±0.0 at FPU input.',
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
                First understand why IEEE-754 defines <strong>subnormal (denormal) numbers</strong>: when an exponent
                field equals <code>0</code> with a non-zero fraction <code>M ≠ 0</code>, the implicit leading bit becomes{' '}
                <code>0</code> instead of <code>1</code>, bridging the gap down to zero evenly (<em>gradual underflow</em>)
                so that <code>x − y == 0</code> holds if and only if <code>x == y</code>.
              </p>
              <p>
                Now inspect the 32-bit <strong>MXCSR</strong> (Multimedia Extensions Control and Status Register) in the{' '}
                <code>BitField</code> above. Bit <code>15</code> is <strong>FTZ</strong> (Flush-To-Zero), which converts
                tiny underflowing <em>outputs</em> directly to signed <code>±0.0</code>. Bit <code>6</code> is{' '}
                <strong>DAZ</strong> (Denormals-Are-Zeros), which treats incoming subnormal <em>inputs</em> as{' '}
                <code>±0.0</code>. Bits <code>14:13</code> select Rounding Control (<code>00 = RNE</code>,
                Round-to-Nearest-Even), bits <code>12:7</code> mask floating-point exceptions, and bits <code>5:0</code>{' '}
                record sticky status flags.
              </p>
              <p>
                Look at the <code>MetricChart</code> below it: while normal x86 FMA runs in 4 cycles (and Apple M-series /
                newer ARM64 cores include dedicated hardware normalizer stages taking ~4–8 cycles), mainstream x86
                pipelines omit subnormal pre-normalization and instead flush the Reorder Buffer (<code>ROB</code>) to run
                a ~110–170 cycle <code>MSROM</code> assist! Enabling <code>FTZ=1, DAZ=1</code> restores 4-cycle speed in
                DSP and ML inference — just beware <code>-ffast-math</code>’s global <code>crtfastmath.o</code> trap
                explained in the callout.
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
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '0 0.25rem' }} className="mono">
                Legend: <strong>ECC</strong> = Error-Correcting Code · <strong>SECDED</strong> = Single-Error Correction, Double-Error Detection ·{' '}
                <strong>MCA</strong> = Machine-Check Architecture · <strong>SDC</strong> = Silent Data Corruption ·{' '}
                <strong>RAS</strong> = Reliability, Availability &amp; Serviceability · <strong>PRF</strong> = Physical Register File
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title">Where Silicon ECC &amp; MCA Work</div>
                    <ul className="compact-list">
                      <li>
                        <strong>SECDED Hamming on Storage:</strong> L1/L2/Last-Level Cache (<code>LLC</code>) tag/data
                        arrays, DRAM, Physical Register Files (<code>PRF</code>), and <code>MSROM</code> carry parity or
                        8-bit <code>SECDED ECC</code> per 64 bits.
                      </li>
                      <li>
                        <strong>Machine-Check Architecture (MCA):</strong> Corrected errors increment{' '}
                        <code>IA32_MCi_STATUS</code>; uncorrectable 2-bit errors raise an immediate{' '}
                        <code>#MC</code> Machine Check Exception so corrupt data never commits silently!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title">The Combinational Datapath Gap (SDC)</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Empirical Fleet Reality:</strong> Google (<em>HotOS 2021</em>) and Meta (<em>2021</em>)
                        reported ~1 in 1,000 servers exhibiting <strong>mercurial / corrupt cores</strong> where a
                        marginal transistor or minimum voltage (<code>V_min</code>) droop flips a gate inside a 64-bit
                        Booth tree or AVX FMA — bypassing ECC completely because the corrupt result gets written cleanly
                        with fresh valid ECC!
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
              <p>
                Examine both halves of the diagram above. On the <strong>left (Area–Delay Cliff)</strong>, follow the
                Pareto curve from top-left to bottom-right: an iterative 1-adder shift-and-add multiplier uses{' '}
                <code>1×</code> silicon area at 64 cycles; an array/Radix-2 multiplier buys 12 cycles at{' '}
                <code>6×</code> area; and a Radix-4 Booth + Dadda tree achieves 3–4 cycle latency at <code>12×</code>{' '}
                area. Beyond that knee, duplicating 512-bit AVX <code>FMA</code> banks hits the dark-silicon power and
                capacitance ceiling.
              </p>
              <p>
                On the <strong>right (ECC/MCA Boundary vs. SDC)</strong>, trace where hardware protection stops. Storage
                arrays (caches, Physical Register File <code>PRF</code>, <code>MSROM</code>) are guarded by{' '}
                <strong>SECDED ECC</strong> (Single-Error Correction, Double-Error Detection) wired into{' '}
                <strong>MCA</strong> (Machine-Check Architecture): 1-bit flips are healed silently and logged, while
                2-bit flips trap with <code>#MC</code>. However, combinational Booth/FMA logic between latches has{' '}
                <em>no</em> ECC! If a marginal transistor or <code>V_min</code> voltage droop flips an intermediate gate,
                the wrong product is freshly stamped with valid ECC on writeback — creating{' '}
                <strong>Silent Data Corruption (SDC)</strong>.
              </p>
              <Callout kind="research" title="Google & Meta Fleet SDC Studies (2021)">
                Both hyperscalers documented real production incidents — corrupted database indexes, invalid cryptographic
                signatures, and silent ML NaNs — traced to ~1 in 1,000 aging/marginal CPU cores whose combinational
                multipliers failed under specific temperature, voltage, and bit-pattern combinations. Mitigations include
                mod-3 residue checks, dual-core lockstep (ARM Cortex-R), and continuous fleet diagnostic scrubbing (Meta
                RIP / Google SiliFuzz).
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
            <>
              <p>
                Verify the exact storage-vs-compute boundary tested here. Option <strong>B</strong> identifies the core
                blind spot: <strong>SECDED ECC</strong> computes parity checkbits <em>when a value is written</em> into
                a register file, cache line, or DRAM, and verifies those checkbits when the value is read back. If a
                timing fault inside the unguarded combinational Booth/CSA/FMA tree produces an incorrect product, the
                writeback stage generates a mathematically valid ECC syndrome for that <em>wrong</em> number — so every
                downstream storage check reports 100% healthy!
              </p>
              <p>
                Rule out the distractors: Option <strong>A</strong> misdefines SECDED (it corrects 1-bit and detects
                2-bit errors); Option <strong>C</strong> invents a link between <code>FTZ/DAZ</code> and ECC; Option{' '}
                <strong>D</strong> falsely claims multipliers execute in MSROM and bypass cache. Catching compute SDC
                requires residue checking, lockstep, or fleet arithmetic scrubbing.
              </p>
            </>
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
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '0 0.25rem' }} className="mono">
                Legend: <strong>OCP</strong> = Open Compute Project · <strong>MXFP</strong> = Microscaling Floating-Point ·{' '}
                <strong>E8M0/E2M1/E4M3</strong> = Exp/Mantissa bit splits · <strong>MAC</strong> = Multiply-Accumulate ·{' '}
                <strong>CAM</strong> = Content-Addressable Memory · <strong>MSR</strong> = Model-Specific Register ·{' '}
                <strong>ACM/PSP</strong> = Authenticated Code Module / Platform Security Processor
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title">Why OCP MXFP4 (E2M1 + E8M0) Beat Scalar FP4</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Outlier Problem in Scalar FP4:</strong> A single 4-bit <code>E2M1</code> (1 sign, 2 exp,
                        1 mantissa bit) value can only represent 16 discrete magnitudes (<code>0, ±0.5, ±1, ±1.5, ±2, ±3, ±4, ±6</code>)
                        — unusable across a full LLM weight matrix with outlier channels!
                      </li>
                      <li>
                        <strong>Fine-Grained Hardware Scaling:</strong> Grouping <code>k=32</code> elements per shared{' '}
                        <code>E8M0</code> (8 exp, 0 mantissa bits) byte cuts outlier dynamic-range waste while keeping
                        effective storage at <code>4.25 bits/element</code>. Tensor <code>MAC</code> (Multiply-Accumulate)
                        units multiply 32 pairs in integer/<code>CSA</code> trees and add <code>E_A + E_B</code> once per
                        block!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title">Field-Patchable Security Microcode Internals</div>
                    <ul className="compact-list">
                      <li>
                        <strong>How Silicon Patches Itself:</strong> Base <code>MSROM</code> is immutable mask ROM, so
                        CPUs include SRAM <strong>Patch RAM</strong> + <strong>CAM</strong> (Content-Addressable Memory)
                        Match Registers. When <code>µPC</code> matches a buggy <code>MSROM</code> row, control jumps into
                        Patch RAM!
                      </li>
                      <li>
                        <strong>Cryptographic Verification:</strong> Packages like Linux <code>intel-microcode</code> and{' '}
                        <code>amd-ucode</code> are loaded early in boot (or live via <code>MSR 0x79</code> /{' '}
                        <code>/sys/devices/system/cpu/microcode/reload</code>) and verified via RSA/SHA signatures by the
                        on-die <strong>ACM</strong> (Authenticated Code Module) / <strong>PSP</strong> (Platform
                        Security Processor) before enabling. (Patch SRAM is volatile and reloads on every boot!)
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
                Walk through both 2024–2026 silicon architectures side by side. On the <strong>left (OCP Microscaled
                Block-FP: MXFP8 / MXFP4)</strong>, standardized by the Open Compute Project (AMD, Arm, Intel, Meta,
                Microsoft, NVIDIA, Qualcomm), 32 narrow 4-bit <code>E2M1</code> (or 8-bit <code>E4M3</code>) elements
                share a single 8-bit power-of-two scale factor <code>E8M0 = 2^(E−127)</code>. Storing 8 scale bits across
                32 elements costs only <code>8/32 = 0.25</code> extra bits per element (<code>4.25 bits/element</code>{' '}
                total), yet prevents outlier weights from crushing small neighbors. Inside tensor <code>MAC</code> units
                (e.g., NVIDIA Blackwell), all 32 mantissa pairs multiply and sum inside a single <code>3:2 CSA</code>{' '}
                tree, and the shared block exponents <code>E_A + E_B</code> add once per block — eliminating software
                dequantization loops!
              </p>
              <p>
                On the <strong>right (Field-Patchable Microcode)</strong>, trace how CPUs fix hardware and security bugs
                like Spectre (<code>IBPB</code>, Indirect Branch Prediction Barrier), Downfall, and Zenbleed after
                tape-out. Because mask-programmed <strong>Base MSROM</strong> cannot be rewritten, every fetch compares
                the current <code>µPC</code> against <strong>Match &amp; Patch CAM</strong> (Content-Addressable Memory)
                registers; on a hit, control redirects to volatile on-die <strong>Microcode Patch SRAM</strong>. OS/BIOS
                updates write signed blobs via <code>MSR 0x79</code> (Model-Specific Register), verified via RSA/SHA by
                the CPU’s <strong>ACM</strong> / <strong>PSP</strong> security engine on every boot.
              </p>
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
            <>
              <p>
                Step through all four stages of this production triage runbook using the interactive{' '}
                <code>CodeWalkthrough</code> above. In <strong>Step 1</strong>, <code>perf stat</code> pairs{' '}
                <code>cycles</code> and <code>instructions</code> with <code>assists.fp</code> (floating-point
                microcode assists) and <code>idq.ms_uops</code> (<strong>IDQ</strong> Instruction Decode Queue micro-ops
                coming from <code>MSROM</code>, the <strong>TMA</strong> Heavy Operations metric). Seeing{' '}
                <strong>IPC</strong> (Instructions Per Cycle) collapse to <code>0.15</code> alongside{' '}
                <code>74.2M assists.fp</code> (~10.4B cycles burned at ~140 cycles/assist) and{' '}
                <code>11.1B idq.ms_uops</code> is an unmistakable fingerprint of subnormal FPU traps!
              </p>
              <p>
                In <strong>Step 2</strong> and <strong>Step 3</strong>, apply the safe fix: save{' '}
                <code>_mm_getcsr()</code>, enable <code>MXCSR</code> <code>FTZ</code> + <code>DAZ</code> inside the
                DSP/inference kernel, and restore <code>MXCSR</code> on exit (or call{' '}
                <code>torch.set_flush_denormal(True)</code> in PyTorch), avoiding global <code>-ffast-math</code>{' '}
                pollution. In <strong>Step 4</strong>, inspect <code>/proc/cpuinfo</code> and <code>dmesg</code> to
                verify microcode Patch SRAM revision. And as the callout notes, if <code>idq.ms_uops</code> spikes while{' '}
                <code>assists.fp == 0</code>, check split-cache-line locks, <code>rep movsb</code>, or{' '}
                <code>WRMSR</code>!
              </p>
            </>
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
            <>
              <p>
                Use Tab 3 of the interactive lab to tie together datapath control signals, microcode sequencing, and
                production <code>perf</code> telemetry. Click through all four presets in order:
              </p>
              <p>
                <strong>1) RISC ADD / FMA</strong> shows <code>MicroSeqEn = 0</code> and <code>MSROM_PC = —</code>: the
                hardwired PLA drives the ALU/FMA directly with zero assists. <strong>2) SRT Radix-4 FDIV</strong> stays
                on its own dedicated hardware finite-state machine (14–16 cycles, 0 MSROM assists), reminding us that
                missing P-D PLA entries caused the 1994 Pentium FDIV recall. <strong>3) x86 REP MOVSB / CPUID</strong>{' '}
                flips <code>MicroSeqEn = 1</code>, steps <code>MSROM_PC</code> (<code>0x1A40 → 0x1A47</code>), lights
                up TMA Heavy Operations, and lets you toggle <strong>Patch RAM Active</strong> vs.{' '}
                <strong>Base MSROM</strong>. <strong>4) Subnormal FP Assist</strong> triggers a pipeline flush into{' '}
                <code>MSROM_PC 0x3F10</code> (~110–170 cycles) and spikes <code>assists.fp</code> until{' '}
                <code>MXCSR FTZ/DAZ</code> is enabled!
              </p>
            </>
          ),
        },
        {
          id: 'check-2-3-2',
          title: 'Checkpoint: OCP MXFP4, Patchable Microcode & perf Triage',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="An ML team runs CPU inference on a pruned FP32 neural network and sees p99 latency jump from 4 ms to 42 ms, with perf stat reporting 18% of pipeline slots in TMA Heavy Operations (idq.ms_uops) and high assists.fp. What is the cleanest, safest production fix?"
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
              explanation="Pruned neural networks contain tiny near-zero weights/activations that fall into the subnormal range and trigger 100+ cycle MSROM assists (assists.fp). Scoped FTZ/DAZ (such as torch.set_flush_denormal(True) or saving/restoring MXCSR) eliminates the traps cleanly without silently polluting global IEEE-754 behavior across unrelated shared libraries (the -ffast-math trap)."
            />
          ),
          notes: (
            <>
              <p>
                Connect the pruned neural-network symptoms to the full stack from this chapter: near-zero weights fall
                below <code>FLT_MIN</code> into IEEE-754 subnormals, forcing the x86 FPU to flush the pipeline and trap
                into 100+ cycle <code>MSROM</code> assists (visible in <code>perf stat</code> as high{' '}
                <code>assists.fp</code> and <code>idq.ms_uops</code>). Enabling scoped <code>FTZ/DAZ</code> (Option{' '}
                <strong>D</strong>) restores 4-cycle hardware throughput while preserving strict IEEE-754 gradual
                underflow for any other libraries in the process — unlike global <code>-ffast-math</code> (Option{' '}
                <strong>A</strong>). Option <strong>B</strong> confuses SRAM ECC with FPU normalization, and Option{' '}
                <strong>C</strong> forgets that base <code>MSROM</code> is immutable mask ROM (microcode patches live in
                volatile Patch SRAM reloaded on boot).
              </p>
              <p>
                With Chapter 2 complete, you now understand every arithmetic datapath and control unit inside the CPU
                execution core — setting up <strong>Chapter 3 (Pipelining and Hazards)</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
