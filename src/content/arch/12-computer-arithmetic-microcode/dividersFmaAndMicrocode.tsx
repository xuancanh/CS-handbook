import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';
import { ArithmeticMicrocodeLab } from './labs/ArithmeticMicrocodeLab';

function SrtPdPlotAndFmaSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="SRT Radix-4 division P-D overlap plot using redundant digit set {-2,-1,0,+1,+2} alongside hardware FMA datapath with alignment shifter, CSA, LZA, and single rounder"
    >
      <defs>
        <marker id="fmaArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: SRT Radix-4 P-D Plot */}
      <rect x="12" y="10" width="356" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="190" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--warn)">
        SRT Radix-4 Divider: P-D Plot &amp; Redundant Overlap
      </text>
      <text x="190" y="45" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Digit set q_j ∈ {'{−2, −1, 0, +1, +2}'} (2 bits/cycle!)
      </text>

      {/* Axes for P-D plot */}
      <line x1="56" y1="126" x2="346" y2="126" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="56" y1="58" x2="56" y2="196" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="342" y="139" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Divisor d ∈ [0.5, 1.0)
      </text>
      <text x="50" y="66" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        +8/3 d
      </text>
      <text x="50" y="194" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        −8/3 d
      </text>

      {/* Overlap bands */}
      <polygon points="70,84 336,64 336,88 70,100" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1" opacity="0.85" />
      <text x="200" y="84" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        q=+2 or +1 overlap!
      </text>

      <polygon points="70,104 336,92 336,118 70,122" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" opacity="0.85" />
      <text x="200" y="110" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        q=+1 / 0 overlap (coarse MSB look!)
      </text>

      <polygon points="70,130 336,134 336,162 70,152" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1" opacity="0.85" />
      <text x="200" y="148" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        q=0 / −1 overlap
      </text>

      <polygon points="70,158 336,166 336,190 70,174" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1" opacity="0.85" />
      <text x="200" y="176" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        q=−1 / −2 (Pentium 1994 bug zone!)
      </text>

      <text x="190" y="214" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Overlap lets PLA (Lookup Array) inspect ~7 MSBs of P &amp; ~4 MSBs of d!
      </text>

      {/* Right: Hardware FMA Datapath */}
      <rect x="382" y="10" width="426" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="595" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--accent)">
        Hardware Fused Multiply-Add (FMA): fma(a, b, c) — Single Rounding
      </text>

      <rect x="398" y="48" width="176" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="486" y="66" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Mantissa Multiplier (a × b)
      </text>
      <text x="486" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        53×53 Booth + CSA → (S_m, C_m)
      </text>

      <rect x="614" y="48" width="178" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="703" y="66" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        161-Bit Alignment Shifter (c)
      </text>
      <text x="703" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Runs IN PARALLEL with a × b!
      </text>

      <line x1="486" y1="92" x2="540" y2="114" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#fmaArrow)" />
      <line x1="703" y1="92" x2="646" y2="114" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#fmaArrow)" />

      <rect x="444" y="116" width="304" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="596" y="135" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3:2 CSA Merge (S_m, C_m, c_aligned) + 161-bit CPA
      </text>

      <line x1="520" y1="146" x2="490" y2="168" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#fmaArrow)" />
      <line x1="670" y1="146" x2="700" y2="168" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#fmaArrow)" />

      <rect x="398" y="170" width="184" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="490" y="188" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        Leading Zero Anticipator (LZA)
      </text>
      <text x="490" y="202" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Predicts shift before CPA finishes
      </text>

      <rect x="608" y="170" width="184" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="700" y="188" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Normalize + Single GRS Rounder
      </text>
      <text x="700" y="202" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Zero double-rounding error!
      </text>
    </svg>
  );
}

function HardwiredVsMicrocodeSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Modern hybrid decode frontend combining 4-to-6 wide hardwired fast-path decoders with an MSROM microcode sequencer for complex instructions and runtime assists"
    >
      <defs>
        <marker id="ucArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="64" width="128" height="90" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="78" y="96" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--text)">
        Instruction Queue
      </text>
      <text x="78" y="114" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Pre-decoded bytes
      </text>
      <text x="78" y="130" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">
        1–15 B (x86) / 4 B
      </text>

      {/* Top Path: Hardwired Fast Path */}
      <line x1="142" y1="86" x2="196" y2="56" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ucArrow)" />
      <rect x="200" y="14" width="380" height="84" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="390" y="34" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--ok)">
        Fast Path: Hardwired Combinational Decoders (1–4 µops)
      </text>
      <text x="390" y="52" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        4–6 parallel decoders emit µops in 1 cycle (~95%+ of dynamic instructions)
      </text>
      <text x="390" y="70" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        ADD, MOV, CMP, Jcc, FMA, SIMD → Zero ROM latency!
      </text>
      <text x="390" y="86" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        RISC-V / ARM64 use hardwired decoders for almost 100% of ISA
      </text>

      {/* Bottom Path: MSROM Microcode Sequencer */}
      <line x1="142" y1="132" x2="196" y2="162" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#ucArrow)" />
      <rect x="200" y="114" width="380" height="92" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="390" y="134" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--purple)">
        Slow Path: Microcode Sequencer &amp; MSROM (&gt;4 µops / Assists)
      </text>
      <text x="390" y="151" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Entry address → µPC (Micro-PC) steps MSROM + Patch SRAM (4 µops/cyc)
      </text>
      <text x="390" y="169" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        REP MOVSB, CPUID, WRMSR, FXSAVE, Subnormal FP Assist Traps
      </text>
      <text x="390" y="186" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Intercepted by Microcode Patch RAM on field-updated CPUs!
      </text>

      {/* Output Merge */}
      <line x1="580" y1="56" x2="634" y2="96" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ucArrow)" />
      <line x1="580" y1="160" x2="634" y2="122" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#ucArrow)" />

      <rect x="638" y="64" width="168" height="90" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="722" y="92" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--accent)">
        IDQ (Instr Decode Queue)
      </text>
      <text x="722" y="110" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Feeds Rename / ROB
      </text>
      <text x="722" y="128" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Reorder Buffer µop stream
      </text>
    </svg>
  );
}

export const dividersFmaAndMicrocodeTopic: Topic = {
  id: 'dividers-fma-and-microcode',
  number: '2.2',
  title: 'IEEE-754 Rounding, SRT Dividers, Hardware FMA & Microcode (MSROM)',
  summary:
    'Exact IEEE-754 rounding with Guard/Round/Sticky bits, non-restoring vs. SRT Radix-4 dividers (and the Pentium FDIV bug), single-rounding Hardware FMA with alignment shifter and LZA, and Hardwired FSM vs. Microcode ROM (MSROM) sequencers.',
  status: 'ready',
  sections: [
    {
      id: 'ieee754-rounding-srt-div-and-fma',
      number: '2.2.1',
      title: 'IEEE-754 Exact Rounding (G/R/S), SRT Radix-4 Dividers & Hardware FMA',
      depth: 'mechanism',
      summary:
        'Prove why 3 extra bits (Guard, Round, Sticky) suffice for exact Round-to-Nearest-Even, analyze redundant SRT Radix-4 division, and trace the parallel FMA pipeline.',
      prerequisites: ['Section 2.1.2 (Carry-Save Trees & Booth Multiplication)'],
      terms: [
        'Guard / Round / Sticky Bits (GRS)',
        'Round-to-Nearest-Ties-to-Even (RNE)',
        'Non-Restoring Division',
        'SRT Radix-4 Divider',
        'Fused Multiply-Add (FMA)',
        'Leading Zero Anticipator (LZA)',
      ],
      slides: [
        {
          id: 'ieee754-guard-round-sticky',
          title: 'IEEE-754 Exact Rounding Invariant: Guard, Round & Sticky Bits',
          subtitle: 'Why hardware never needs infinite intermediate precision — just 3 extra tracking bits.',
          tag: 'Formal Invariant',
          fragments: 1,
          takeaway:
            'Only three extra bits past the target mantissa LSB — Guard (G), Round (R), and Sticky (S = logical OR of all remaining shifted-out bits) — are required to guarantee exact IEEE-754 rounding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Exact Rounding Proof: Why (G, R, S) Collapses Infinite Alignment Tails to 3 Bits"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'The Alignment Problem',
                    tex: '2^{e_A} \\cdot (1.f_A) + 2^{e_B} \\cdot (1.f_B) \\quad \\text{with } \\Delta e = e_A - e_B = 100',
                    note: 'Shifting operand B right by 100 bits would push its mantissa far past a 53-bit FP64 (64-bit IEEE double) adder if we tracked every bit.',
                  },
                  {
                    label: 'Guard (G) & Round (R) Bits',
                    tex: '\\text{Mantissa}_{52..0} \\; | \\; \\underbrace{G}_{2^{-53}} \\; \\underbrace{R}_{2^{-54}} \\; | \\; \\underbrace{S = \\bigvee_{k \\ge 55} b_k}_{\\text{Sticky OR bit}}',
                    note: 'G sits right of LSB (Least Significant Bit) at 0.5 ULP (Unit in the Last Place); R handles a 1-bit left shift on subtraction; S collapses all bits below R via a single OR gate.',
                  },
                  {
                    label: 'Round-to-Nearest-Ties-to-Even (RNE) Decision Table',
                    tex: '\\text{RoundUp} = G \\land (R \\lor S \\lor \\text{LSB})',
                    note: 'If G=0 (<0.5 ULP): truncate. If G=1 and (R|S)=1 (>0.5 ULP): round up. If G=1, R=0, S=0 (exact 0.5 ULP tie): round up iff LSB=1 so final LSB becomes 0 (even)!',
                  },
                ]}
              />
              <Fragment index={1}>
                <BitField
                  title="IEEE-754 Extended FPU (Floating-Point Unit) Mantissa + GRS (Guard, Round, Sticky) Bits"
                  wordWidthLabel="Internal FPU Mantissa Datapath"
                  defaultSelectedId="sticky"
                  segments={[
                    {
                      id: 'mant',
                      bits: '52:1',
                      name: 'Mantissa Upper Bits',
                      value: '1.xxx...x',
                      widthWeight: 3.4,
                      tone: 'default',
                      description: 'Normalized significand bits (23+1 for FP32, 52+1 for FP64).',
                    },
                    {
                      id: 'lsb',
                      bits: '0 (LSB)',
                      name: 'Target LSB',
                      value: '0 or 1',
                      widthWeight: 0.9,
                      tone: 'accent',
                      description: 'Least significant retained bit; inspected only on an exact 0.5 ULP tie (G=1, R=0, S=0).',
                      hardwareEffect: 'Forces ties to round toward an even bit pattern, eliminating statistical bias.',
                    },
                    {
                      id: 'guard',
                      bits: 'G (-1)',
                      name: 'Guard',
                      value: '0.5 ULP',
                      widthWeight: 0.8,
                      tone: 'ok',
                      description: 'First bit past LSB; can shift into LSB if subtraction cancels 1 leading bit.',
                    },
                    {
                      id: 'round',
                      bits: 'R (-2)',
                      name: 'Round',
                      value: '0.25 ULP',
                      widthWeight: 0.8,
                      tone: 'purple',
                      description: 'Second bit past LSB; becomes the new Guard bit after a 1-bit normalization shift.',
                    },
                    {
                      id: 'sticky',
                      bits: 'S (-3..−∞)',
                      name: 'Sticky (OR)',
                      value: 'OR(tail)',
                      widthWeight: 1.0,
                      tone: 'warn',
                      description: '1 iff ANY shifted-out bit at weight ≤ 2⁻³ beyond LSB was 1.',
                      hardwareEffect: 'A single trailing 1 anywhere 100 bits right still breaks exact 0.5 ULP ties!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3-step <code>Derivation</code> above to see why IEEE-754 hardware never builds a
                2000-bit adder to align two floating-point numbers with wildly different exponents. In Step 1, suppose
                operand <code>B</code> has an exponent <code>100</code> smaller than operand <code>A</code>: shifting{' '}
                <code>B</code> right by 100 places pushes almost all of its bits past bit 0 (the target{' '}
                <strong>LSB</strong>, Least Significant Bit) of a 53-bit <code>FP64</code> (double-precision) mantissa.
              </p>
              <p>
                Step 2 reveals why just three extra bits — <strong>GRS</strong> (<strong>Guard</strong>,{' '}
                <strong>Round</strong>, and <strong>Sticky</strong>) — preserve infinite-precision rounding accuracy. Click
                each segment in the interactive <code>BitField</code>: <strong>G</strong> sits immediately right of the
                target LSB (weight <code>0.5 ULP</code>, Unit in the Last Place); <strong>R</strong> sits one bit further
                right (<code>0.25 ULP</code>, ready to step into <code>G</code> if subtraction cancels one leading bit
                and shifts left by 1); and <strong>S</strong> is the logical OR of every bit shifted beyond{' '}
                <code>R</code>.
              </p>
              <p>
                Step 3 encodes <strong>RNE</strong> (Round-to-Nearest-Ties-to-Even) in one gate:{' '}
                <code>RoundUp = G ∧ (R ∨ S ∨ LSB)</code>. If <code>G=0</code>, the tail is strictly under half an ULP
                (truncate). If <code>G=1</code> and either <code>R=1</code> or <code>S=1</code> (even a single{' '}
                <code>1</code> bit 200 places to the right!), the tail exceeds <code>0.5 ULP</code> and rounds up. Only
                when <code>G=1, R=0, S=0</code> (an exact midpoint tie) does hardware inspect <code>LSB</code>, rounding
                up when <code>LSB=1</code> so half of all ties round up and half round down — eliminating statistical
                drift across millions of sums!
              </p>
            </>
          ),
        },
        {
          id: 'srt-radix4-dividers-fma',
          title: 'SRT Radix-4 Dividers (P-D Plot) & Hardware Fused Multiply-Add (FMA)',
          subtitle: 'Doubling division speed with redundant quotient digits, and fusing a×b+c into one rounding.',
          tag: 'Core Mechanisms',
          fragments: 2,
          takeaway:
            'SRT Radix-4 emits 2 quotient bits/cycle by allowing redundant digits {−2..+2} so coarse remainder MSBs suffice; Hardware FMA aligns c in parallel with a×b and uses an LZA before single rounding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SrtPdPlotAndFmaSvg />
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '0 0.25rem' }} className="mono">
                Legend: <strong>SRT</strong> = Sweeney–Robertson–Tocher · <strong>P-D</strong> = Partial Remainder (P) vs. Divisor (D) ·{' '}
                <strong>PLA</strong> = Programmable Logic Array · <strong>FMA</strong> = Fused Multiply-Add ·{' '}
                <strong>LZA</strong> = Leading Zero Anticipator
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title">Non-Restoring vs. SRT Radix-4 Division</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Non-Restoring (1 bit/cyc):</strong> Uses digit set <code>{'{−1, +1}'}</code>. If{' '}
                        <code>R &lt; 0</code>, don’t restore — just add <code>+D</code> after the next shift! Still 53
                        cycles for FP64.
                      </li>
                      <li>
                        <strong>SRT Radix-4 (2 bits/cyc):</strong> Sweeney–Robertson–Tocher uses{' '}
                        <code>{'{−2, −1, 0, +1, +2}'}</code>. Overlapping regions in the <strong>P-D plot</strong>{' '}
                        mean a tiny lookup <code>PLA</code> (Programmable Logic Array) inspecting ~7 remainder bits + ~4
                        divisor bits picks a valid digit without waiting for full 53-bit carry propagation! (Converted
                        on-the-fly to normal binary.)
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title">Why Hardware FMA Beats Unfused MUL + ADD</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Parallel Alignment + LZA:</strong> Shifting <code>c</code> across 161 bits overlaps with
                        the 53×53 Booth + Carry-Save Adder (<code>CSA</code>) tree; the{' '}
                        <strong>Leading Zero Anticipator (LZA)</strong> scans <code>(a×b, c)</code> in parallel with the
                        final Carry-Propagate Adder (<code>CPA</code>) to predict normalization shift <code>±1</code> bit
                        immediately.
                      </li>
                      <li>
                        <strong>Single Rounding:</strong> Preserves exact dot products, prevents catastrophic cancellation
                        in polynomial/Horner eval (<code>x² − y² = fma(x, x, -y*y)</code>), and halves FPU port
                        pressure (4-cycle latency instead of 4+4=8).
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
                Walk through both halves of the diagram above. On the <strong>left (SRT Radix-4 Divider P-D Plot)</strong>,
                the horizontal axis is the normalized divisor <code>d ∈ [0.5, 1.0)</code> and the vertical axis is the
                shifted partial remainder <code>P ∈ [−8/3 d, +8/3 d]</code>. Because the Sweeney–Robertson–Tocher (
                <strong>SRT</strong>) algorithm allows redundant quotient digits{' '}
                <code>q_j ∈ {'{−2, −1, 0, +1, +2}'}</code> (emitting 2 bits per cycle), adjacent bands overlap! For
                example, inside the green band, choosing either <code>+2</code> or <code>+1</code> keeps the next
                remainder safely bounded. That overlap lets a tiny Programmable Logic Array (<strong>PLA</strong>)
                inspect only the top ~7 bits of <code>P</code> and ~4 bits of <code>d</code> — completely avoiding a
                53-bit subtraction before selecting <code>q_j</code>.
              </p>
              <Callout kind="pitfall" title="Historical Verification Lesson: The 1994 Intel Pentium FDIV Bug">
                In 1994, Intel’s P5 Pentium used an <strong>SRT Radix-4</strong> divider whose P-D lookup PLA relied on a
                script to download entries into silicon. Five entries near the boundary of the <code>q = −1 / −2</code>{' '}
                overlap region (the red zone in the diagram) were accidentally omitted (returning <code>0</code>), causing
                divisions like <code>4195835 / 3145727</code> to lose precision after 4–5 digits and triggering a{' '}
                <strong>$475M recall</strong> — birthing modern formal equivalence verification on arithmetic datapaths!
              </Callout>
              <p>
                On the <strong>right (Hardware FMA Datapath)</strong>, trace <code>fma(a, b, c)</code> top to bottom:
                while the <code>53×53</code> Booth + <code>CSA</code> tree multiplies <code>a × b</code> into redundant
                vectors <code>(S_m, C_m)</code>, a <code>161-bit Alignment Shifter</code> aligns <code>c</code>{' '}
                <em>in parallel</em>. A <code>3:2 CSA</code> merges all three vectors and feeds one 161-bit{' '}
                <code>CPA</code>, while the <strong>LZA</strong> (Leading Zero Anticipator) predicts the post-cancellation
                left shift concurrently so the single <strong>GRS</strong> rounder runs immediately. Note that compilers
                with <code>-ffp-contract=fast</code> (GCC default) fuse <code>a * b + c</code> into hardware{' '}
                <code>vfmadd</code> automatically — improving accuracy unless code expects identical unfused rounding.
              </p>
            </>
          ),
        },
        {
          id: 'check-2-2-1',
          title: 'Checkpoint: GRS Rounding, SRT Redundancy & Hardware FMA',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="Why can an SRT Radix-4 divider choose the next quotient digit q_j by inspecting only the top ~7 bits of the partial remainder and ~4 bits of the divisor, whereas a classic restoring divider must complete a full 53-bit subtraction?"
              options={[
                {
                  id: 'a',
                  label: 'SRT ignores the lower 46 bits of the quotient completely',
                  detail: 'Returns an approximate floating-point quotient with ±1% error',
                },
                {
                  id: 'b',
                  label: 'SRT multiplies by a cached reciprocal ROM in 1 cycle',
                  detail: 'Uses Newton-Raphson instead of remainder recurrence',
                },
                {
                  id: 'c',
                  label: 'Its redundant digit set {−2,−1,0,+1,+2} creates overlapping valid regions on the P-D plot',
                  detail: 'Small truncation error in the top MSBs still lands safely inside a valid quotient band, self-corrected in subsequent steps',
                },
                {
                  id: 'd',
                  label: 'SRT executes all 27 iterations in parallel inside a Carry-Save tree',
                  detail: 'Eliminates sequential remainder dependencies across iterations',
                },
              ]}
              correctId="c"
              explanation="Redundancy in {-2,-1,0,+1,+2} means multiple quotient choices keep the next partial remainder bounded within [-2d/3, +2d/3]. That overlap tolerance absorbs carry-save / truncation uncertainty in the lower bits, so a small PLA on the MSBs suffices!"
            />
          ),
          notes: (
            <>
              <p>
                Test your understanding before checking the answer. Option <strong>C</strong> gets to the mathematical
                heart of <strong>SRT Radix-4</strong> division: by allowing redundant digits{' '}
                <code>{'{−2, −1, 0, +1, +2}'}</code>, two adjacent quotient bands overlap on the P-D plot. Even if
                truncating the remainder to its top ~7 most significant bits (<code>MSBs</code>) and the divisor to its
                top ~4 bits leaves small uncertainty in the lower 46 bits, the lookup <code>PLA</code> still lands
                inside a valid overlap zone, and any slight over- or under-estimate is automatically absorbed in the next
                cycle.
              </p>
              <p>
                Eliminate the distractors: Option <strong>A</strong> is false because SRT produces an exact IEEE-754
                correctly rounded quotient, not an approximation. Option <strong>B</strong> describes multiplicative
                Newton-Raphson/Goldschmidt division rather than SRT. Option <strong>D</strong> is impossible because
                each step’s remainder still depends sequentially on the prior step.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'hardwired-fsm-vs-msrom',
      number: '2.2.2',
      title: 'Hardwired FSM vs. Microcode ROM (MSROM) Control Sequencers',
      depth: 'internals',
      summary:
        'Contrast hardwired PLA/FSM control with Wilkes microcoded sequencers (horizontal vs. vertical microinstructions) and trace how modern CPUs route >4-µop CISC ops and runtime assists through MSROM.',
      prerequisites: ['Section 2.1.1 (Single-Cycle Datapath Control)'],
      terms: [
        'Hardwired Control (FSM)',
        'Microcode ROM (MSROM)',
        'Horizontal vs. Vertical Microcode',
        'Micro-PC (µPC)',
        'Microcode Assist Trap',
      ],
      slides: [
        {
          id: 'hardwired-vs-msrom-anatomy',
          title: 'Hardwired FSM vs. Microcode ROM (MSROM) Control Sequencers',
          subtitle: 'Combinational speed for the 95% common case vs. table-driven flexibility for complex CISC & traps.',
          tag: 'Control Architecture',
          fragments: 2,
          takeaway:
            'Hardwired FSMs deliver 1-cycle zero-ROM decode for simple RISC/fast-path ops, while an MSROM sequencer steps a µPC through microinstructions to orchestrate multi-cycle CISC ops and runtime assists.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <HardwiredVsMicrocodeSvg />
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '0 0.25rem' }} className="mono">
                Legend: <strong>µop</strong> = micro-operation · <strong>MSROM</strong> = Microcode Sequencer ROM ·{' '}
                <strong>µPC</strong> = Micro-Program Counter · <strong>SRAM</strong> = Static RAM ·{' '}
                <strong>IDQ</strong> = Instruction Decode Queue · <strong>ROB</strong> = Reorder Buffer ·{' '}
                <strong>AGU</strong> = Address Generation Unit
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} style={{ minWidth: 0 }}>
                  <BitField
                    title="Classic Horizontal Microinstruction Format (Wide Control Word, e.g., 64–128 bits)"
                    wordWidthLabel="Direct control lines — minimal decode"
                    defaultSelectedId="next-upc"
                    segments={[
                      {
                        id: 'alu-ctrl',
                        bits: '63:56',
                        name: 'ALUOp',
                        value: 'FMA/ADD',
                        widthWeight: 1.1,
                        tone: 'accent',
                        description: 'Directly drives ALU/FPU muxes without extra decoder levels.',
                      },
                      {
                        id: 'src-dst',
                        bits: '55:40',
                        name: 'Src/Dst Enables',
                        value: 'RS1,RS2,RD',
                        widthWeight: 1.4,
                        tone: 'ok',
                        description: 'Controls register file / scratchpad temporary µ-registers.',
                      },
                      {
                        id: 'mem-bus',
                        bits: '39:28',
                        name: 'Mem / Bus',
                        value: 'Load/Store',
                        widthWeight: 1.1,
                        tone: 'warn',
                        description: 'Simultaneous AGU (Address Generation Unit) + Load/Store + Shifter control in one micro-cycle!',
                      },
                      {
                        id: 'cond-sel',
                        bits: '27:16',
                        name: 'Seq / Cond',
                        value: 'JNZ_µPC',
                        widthWeight: 1.1,
                        tone: 'purple',
                        description: 'Selects next µPC: µPC+1, branch on ECX==0, or exit MSROM.',
                      },
                      {
                        id: 'next-upc',
                        bits: '15:0',
                        name: 'Target µAddr',
                        value: '0x1A42',
                        widthWeight: 1.1,
                        tone: 'teal',
                        description: 'Target MSROM / Patch RAM row address for micro-loops.',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderLeft: '3px solid var(--purple)' }}>
                    <div className="panel-box-title">Horizontal vs. Vertical Microcode</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Horizontal (Wide, 64–200+ bits):</strong> One bit-group per datapath control wire — high
                        parallelism inside one micro-cycle, fast, large ROM footprint.
                      </li>
                      <li>
                        <strong>Vertical (Compact, 16–32 bits):</strong> Encoded like a tiny internal RISC ISA (which
                        modern x86 <code>MSROM</code> emits as standard internal <strong>µops</strong> into the shared
                        out-of-order <code>ROB</code>!).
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
                Follow the hybrid decode frontend in the diagram from left to right. Pre-decoded instructions enter from
                the <strong>Instruction Queue</strong> (1–15 bytes on x86, fixed 4 bytes on RISC-V/ARM64). Over 95% of
                dynamic instructions take the <strong>top green Fast Path</strong>: 4–6 parallel hardwired combinational
                decoders translate simple ops (<code>ADD</code>, <code>MOV</code>, <code>CMP</code>, <code>Jcc</code>,{' '}
                <code>FMA</code>) into 1–4 internal <strong>µops</strong> (micro-operations) in a single clock cycle with
                zero ROM lookup delay.
              </p>
              <p>
                Complex legacy CISC instructions (<code>REP MOVSB</code>, <code>CPUID</code>, <code>WRMSR</code>,{' '}
                <code>FXSAVE</code>) or runtime exception assists divert onto the <strong>bottom purple Slow Path</strong>:
                the opcode maps to an entry address in the <strong>MSROM</strong> (Microcode Sequencer Read-Only Memory),
                where a <strong>µPC</strong> (Micro-Program Counter) loops through MSROM (and field-loaded Patch{' '}
                <strong>SRAM</strong>) emitting 4 µops per cycle into the shared <strong>IDQ</strong> (Instruction Decode
                Queue) feeding Register Rename and the <strong>ROB</strong> (Reorder Buffer).
              </p>
              <p>
                Click the segments of the <code>BitField</code> below to inspect a classic{' '}
                <strong>Horizontal Microinstruction</strong> (64–200+ bits wide): separate bit-fields drive{' '}
                <code>ALUOp</code>, register enables, <code>AGU</code>/memory bus controls, and the next-<code>µPC</code>{' '}
                sequencer simultaneously in one micro-cycle, whereas <strong>Vertical Microcode</strong> packs compact
                RISC-like µops into smaller ROM rows.
              </p>
            </>
          ),
        },
        {
          id: 'fast-path-vs-msrom-sequence',
          title: 'Tracing Fast-Path Hardwired Decode vs. MSROM Assist Dispatch',
          subtitle: 'How a single runtime anomaly (like a subnormal float or split lock) diverts execution into MSROM.',
          tag: 'Pipeline Internals',
          fragments: 1,
          takeaway:
            'When an arithmetic unit detects a corner case it omits from fast-path hardware (e.g., subnormal mantissa), it signals a microcode assist that flushes younger instructions and invokes MSROM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="Execution Sequence: Hardwired Fast Path vs. MSROM Assist Trap"
                actors={[
                  { id: 'dec', label: 'Hardwired Decode', sublabel: '4–6 wide PLA' },
                  { id: 'idq', label: 'IDQ / ROB', sublabel: 'Decode Q / Reorder Buf' },
                  { id: 'fma', label: 'FMA / Exe Unit', sublabel: '4-cyc Pipeline' },
                  { id: 'msrom', label: 'MSROM Sequencer', sublabel: 'ROM + Patch RAM' },
                ]}
                steps={[
                  {
                    from: 'dec',
                    to: 'idq',
                    label: '1. Fast-Path Decode (vfmadd213ps)',
                    detail: 'Hardwired PLA (Programmable Logic Array) maps opcode to 1 µop in 1 cycle — MSROM stays idle.',
                    cost: '1 cyc',
                  },
                  {
                    from: 'idq',
                    to: 'fma',
                    label: '2. Dispatch to FMA Pipe',
                    detail: 'FMA (Fused Multiply-Add) checks exponents: if normal, Booth-CSA-LZA-GRS finishes in 4 cycles.',
                    cost: '4 cyc',
                  },
                  {
                    from: 'fma',
                    to: 'idq',
                    label: '3. Subnormal / Flag Edge Detected!',
                    detail: 'Input exponent == 0x00 (subnormal) and MXCSR.DAZ == 0 (Denormals-Are-Zeros off)! Fast-path FMA cannot normalize it — raises Assist Flag at retire.',
                    cost: 'Trap',
                    kind: 'fault',
                  },
                  {
                    from: 'idq',
                    to: 'msrom',
                    label: '4. Pipeline Flush + Invoke MSROM',
                    detail: 'ROB (Reorder Buffer) squashes younger speculative µops (~15–20 cyc) and redirects frontend to MSROM entry 0x3F10.',
                    cost: '~100+ cyc',
                    kind: 'fault',
                  },
                  {
                    from: 'msrom',
                    to: 'idq',
                    label: '5. MSROM Streams Safe Microcode Routine',
                    detail: 'MSROM emits integer/shift µops to normalize subnormal mantissa, computes exact GRS rounding, sets MXCSR flags, and resumes.',
                    cost: '4 µops/cyc',
                    kind: 'return',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Microcode Sequencer Bandwidth Bottleneck in TMA">
                  In Intel <strong>TMA</strong> (Top-Down Microarchitecture Analysis, Ch. 10), whenever instructions come
                  from <code>MSROM</code> rather than hardwired decoders or the µop cache (<code>DSB</code>, Decoded
                  Stream Buffer), performance counters attribute slots to{' '}
                  <strong>Retiring → Heavy Operations → Microcode Sequencer</strong> — immediately flagging complex CISC
                  ops (legacy unaligned <code>memcpy</code>, split-lock atomics, or FP assists).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all 5 phases of the <code>SequenceDiagram</code> above to see how a single rare operand
                turns a 4-cycle hardware multiply-add into a 100+ cycle pipeline storm. In Steps 1 and 2, the
                instruction (<code>vfmadd213ps</code>) sails through the 4–6 wide hardwired <code>PLA</code> decoder into
                the <strong>IDQ / ROB</strong> in 1 cycle and enters the 4-cycle <code>FMA</code> pipe.
              </p>
              <p>
                In Step 3, the FMA unit detects an input with exponent <code>0x00</code> (a subnormal float lacking the
                implicit leading <code>1</code>) while <code>MXCSR.DAZ</code> (Denormals-Are-Zeros) is disabled. Because
                the fast-path shifter omits extra subnormal pre-normalization hardware to keep normal ops at 4 cycles, it
                flags a microcode assist at retirement. In Step 4, the <code>ROB</code> squashes all younger speculative
                instructions (~15–20 cycles lost) and redirects the frontend to <code>MSROM</code> entry{' '}
                <code>0x3F10</code>. In Step 5, <code>MSROM</code> streams integer/shift <code>µops</code> at 4{' '}
                <code>µops/cycle</code> to normalize the mantissa and compute exact <code>GRS</code> rounding. That is
                why RISC architectures (ARM64, RISC-V) avoid almost all <code>MSROM</code> machinery, and why x86
                performance engineers monitor <strong>TMA Heavy Operations</strong> closely!
              </p>
            </>
          ),
        },
        {
          id: 'lab-fma-grs-msrom',
          title: 'Interactive Lab: Hardware FMA (GRS + LZA) & Subnormal FTZ/DAZ Cliff',
          subtitle: 'Compare double-rounded unfused math vs. single-rounded FMA, and measure the 100+ cycle subnormal assist penalty.',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway:
            'Hardware FMA eliminates catastrophic cancellation via single rounding, while enabling FTZ/DAZ bypasses 100+ cycle MSROM assist traps.',
          visual: <ArithmeticMicrocodeLab initialTab="fma" />,
          notes: (
            <>
              <p>
                Walk through both halves of Tab 2 in this interactive lab. At the top, start with{' '}
                <strong>Catastrophic Cancellation (a×b − c)</strong>: an unfused <code>FP32</code> multiply rounds{' '}
                <code>a × b</code> down to 24 significand bits and discards the <code>2⁻⁴⁶</code> tail before{' '}
                <code>−c</code> runs, collapsing the answer to <code>0.0</code>! Compare the right-hand green box:
                hardware <code>FMA</code> keeps the full 48-bit product, applies an <code>LZA</code> shift of 46 bits,
                and retains the exact non-zero tail before single rounding. Also click{' '}
                <strong>Double-Rounding Tie-Break</strong> and <strong>Exact Tie-to-Even</strong> to inspect the{' '}
                <code>G, R, S, LSB</code> bits.
              </p>
              <p>
                Below that, drag the <strong>Subnormal Rate</strong> slider from <code>0%</code> to <code>5%</code> with{' '}
                <code>MXCSR FTZ/DAZ</code> off: even 5% subnormals triggers enough 140-cycle <code>MSROM</code> assists
                to drag average latency from 4.0 to 10.8 cycles/op (~2.7× slower). Click the toggle button to enable{' '}
                <code>FTZ=1, DAZ=1</code> and watch latency snap back to 4.0 cycles/op!
              </p>
            </>
          ),
        },
        {
          id: 'check-2-2-2',
          title: 'Checkpoint: Hardware FMA & MSROM Microcode Assists',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="During a real-time DSP audio workload on x86-64, an engineer notices execution time spikes 8× whenever an IIR filter decays toward silence, accompanied by a jump in retired microcode-sequencer µops. What hardware mechanism caused this?"
              options={[
                {
                  id: 'a',
                  label: 'The L1d cache invalidated all audio buffers due to false sharing',
                  detail: 'Single-threaded audio triggers MESI RFO storms',
                },
                {
                  id: 'b',
                  label: 'The hardwired FMA decoded into a 4-cycle SRT Radix-4 divider',
                  detail: 'FMA falls back to division on small floats',
                },
                {
                  id: 'c',
                  label: 'The Leading Zero Anticipator (LZA) overflowed the 64-bit integer register file',
                  detail: 'Integer registers cannot hold 53-bit mantissas',
                },
                {
                  id: 'd',
                  label: 'Decaying floats entered the IEEE-754 subnormal range, triggering 100+ cycle MSROM microcode-assist traps',
                  detail: 'Each denormal input/underflow flushed younger µops and invoked the MSROM FP assist handler',
                },
              ]}
              correctId="d"
              explanation="When IIR filters decay exponentially toward zero without noise gating, values cross below FLT_MIN (1.175×10⁻³⁸) into IEEE-754 subnormals. Without MXCSR FTZ/DAZ enabled, many x86 FPU pipelines flush and trap into MSROM microcode assists (~100–170+ cycles each) to handle non-normalized mantissas!"
            />
          ),
          notes: (
            <>
              <p>
                Connect the symptoms in the prompt directly to the pipeline sequence you studied on Slide 2. Why does an
                Infinite Impulse Response (<code>IIR</code>) audio filter suddenly slow down by <code>8×</code> only when
                decaying toward silence, while retired microcode-sequencer <code>µops</code> surge? As feedback decays
                exponentially below <code>FLT_MIN</code> (<code>1.175 × 10⁻³⁸</code>), normal floats cross into{' '}
                <strong>IEEE-754 subnormals</strong>, forcing the x86 FPU to flush younger instructions and trap into
                100+ cycle <code>MSROM</code> assist routines (Option <strong>D</strong>).
              </p>
              <p>
                Rule out the distractors: Option <strong>A</strong> describes multi-threaded cache-line ping-ponging, not
                single-threaded decaying math; Option <strong>B</strong> confuses FMA with SRT division; Option{' '}
                <strong>C</strong> misstates what the LZA does. In production Digital Audio Workstations (<code>DAW</code>s)
                and ML runtimes, engineers fix this by enabling <code>FTZ/DAZ</code> in <code>MXCSR</code> (x86) or{' '}
                <code>FPCR</code> (ARM64) or injecting tiny anti-denormal dither.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
