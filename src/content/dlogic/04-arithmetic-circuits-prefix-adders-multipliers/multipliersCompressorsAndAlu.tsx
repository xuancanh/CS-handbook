import type { Topic } from '@/types/content';
import { CheckQuestion, MathFormula, StateTrace } from '@/primitives';
import { KoggeStoneBoothAluLab } from './labs/KoggeStoneBoothAluLab';

function WallaceCompressorSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="3-to-2 carry-save compressor and Wallace tree reducing 6 partial product rows down to 2 rows for one final fast prefix adder"
    >
      {/* Left: 3:2 Compressor */}
      <rect x="20" y="18" width="236" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="138" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">3:2 Carry-Save Adder (CSA)</text>
      <rect x="64" y="64" width="148" height="82" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="138" y="100" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Parallel FAs</text>
      <text x="138" y="118" textAnchor="middle" fontSize="10" fill="var(--text-muted)">NO horizontal carry!</text>
      <text x="56" y="80" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">X</text>
      <text x="56" y="106" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Y</text>
      <text x="56" y="132" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Z</text>
      <text x="138" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">3 rows → 2 rows in 1 FA delay!</text>
      <text x="138" y="184" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">S = X⊕Y⊕Z,  C = maj(X,Y,Z)&lt;&lt;1</text>

      {/* Right: Wallace Tree reduction pipeline */}
      <rect x="280" y="18" width="460" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="510" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Wallace Tree: 6 Partial Products → Product in O(log₁.₅ N)!</text>
      {[
        { x: 304, w: 66, rows: 6, lbl: '6 PPs', color: 'var(--purple)' },
        { x: 406, w: 66, rows: 4, lbl: '4 rows', color: 'var(--accent)' },
        { x: 508, w: 66, rows: 3, lbl: '3 rows', color: 'var(--accent)' },
        { x: 610, w: 66, rows: 2, lbl: '2 rows', color: 'var(--teal)' },
      ].map((st, idx) => (
        <g key={st.lbl}>
          {Array.from({ length: st.rows }).map((_, ri) => (
            <rect
              key={ri}
              x={st.x}
              y={70 + ri * 14}
              width={st.w}
              height="9"
              rx="3"
              fill={st.color}
              opacity={0.78}
            />
          ))}
          <text x={st.x + st.w / 2} y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={st.color}>{st.lbl}</text>
          {idx < 3 && (
            <g>
              <line x1={st.x + st.w + 4} y1="104" x2={st.x + st.w + 32} y2="104" stroke="var(--text-muted)" strokeWidth="2" />
              <polygon points={`${st.x + st.w + 32},104 ${st.x + st.w + 25},99 ${st.x + st.w + 25},109`} fill="var(--text-muted)" />
              <text x={st.x + st.w + 18} y="95" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">3:2</text>
            </g>
          )}
        </g>
      ))}
      <rect x="686" y="70" width="42" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="707" y="95" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--ok)">Fast</text>
      <text x="707" y="109" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--ok)">CPA</text>
      <text x="510" y="189" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Carry ripple happens ONLY ONCE at the very end! (4:2 compressors cut tree depth even further)
      </text>
    </svg>
  );
}

function AluSliceSvg() {
  return (
    <svg
      viewBox="0 0 760 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Unified Add/Subtract ALU datapath with B XOR sub inverter, C_in=sub, prefix adder, and Z,N,C,V flags unit"
    >
      <rect x="20" y="16" width="720" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Inputs */}
      <text x="86" y="76" textAnchor="end" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">A[N-1:0]</text>
      <line x1="94" y1="72" x2="290" y2="72" stroke="var(--accent)" strokeWidth="2.4" />

      <text x="86" y="128" textAnchor="end" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B[N-1:0]</text>
      <line x1="94" y1="124" x2="152" y2="124" stroke="var(--purple)" strokeWidth="2.4" />

      {/* XOR inverter bank */}
      <rect x="152" y="106" width="76" height="42" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="190" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">XOR Bank</text>
      <text x="190" y="139" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">B ⊕ sub</text>
      <line x1="228" y1="127" x2="290" y2="127" stroke="var(--purple)" strokeWidth="2.4" />

      {/* sub control line */}
      <line x1="190" y1="176" x2="190" y2="148" stroke="var(--warn)" strokeWidth="2" />
      <line x1="190" y1="176" x2="360" y2="176" stroke="var(--warn)" strokeWidth="2" />
      <line x1="360" y1="176" x2="360" y2="150" stroke="var(--warn)" strokeWidth="2" />
      <text x="180" y="180" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">sub (0=ADD, 1=SUB)</text>
      <text x="368" y="167" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">C_in = sub</text>

      {/* Main Prefix Adder */}
      <rect x="290" y="50" width="150" height="100" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="365" y="92" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent)">Parallel-Prefix</text>
      <text x="365" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Adder (N-bit)</text>
      <text x="365" y="132" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">exports C_{'{N-1}'} &amp; C_N</text>

      {/* Result line */}
      <line x1="440" y1="86" x2="680" y2="86" stroke="var(--ok)" strokeWidth="2.6" />
      <text x="688" y="90" fontSize="12" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)">R</text>

      {/* Flags Unit */}
      <rect x="492" y="110" width="218" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="601" y="130" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Condition Flags Unit</text>
      <text x="506" y="149" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">Z = (R == 0)   NOR tree</text>
      <text x="506" y="163" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)">N = R[N-1]     MSB sign bit</text>
      <text x="506" y="176" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">C = C_N        V = C_{'{N-1}'} ⊕ C_N</text>
      <line x1="440" y1="128" x2="492" y2="128" stroke="var(--danger)" strokeWidth="1.8" />
    </svg>
  );
}

export const multipliersAluTopic: Topic = {
  id: 'multipliers-compressors-and-alu',
  number: '4.2',
  title: 'Compressors, Booth Multipliers & ALU Flags',
  summary:
    'Fast parallel multiplication using 3:2 carry-save compressors, Wallace/Dadda trees, Radix-4 Booth recoding, and unified ADD/SUB ALU condition flags (Z, N, C, V).',
  status: 'ready',
  sections: [
    {
      id: 'csa-and-wallace-trees',
      number: '4.2.1',
      title: 'Carry-Save Adders (3:2 Compressors) & Wallace Trees',
      depth: 'mechanism',
      summary:
        'Why chaining full adders to sum N partial products stalls — and how deferring carry propagation reduces N rows in O(log₁.₅ N) stages.',
      terms: ['carry-save adder', '3:2 compressor', 'Wallace tree', 'Dadda tree', 'partial product'],
      slides: [
        {
          id: 'dl04-wallace-visual',
          title: 'Carry-Save Reduction: Don\'t Propagate Carries Until the Very End!',
          subtitle: '3:2 compressors turn 3 rows into 2 rows with ZERO horizontal carry ripple.',
          tag: 'Visual',
          visual: <WallaceCompressorSvg />,
          notes: (
            <>
              <p>
                When you multiply two 64-bit numbers, you get <strong>64 partial product rows</strong> to sum. If you
                add them one by one with regular adders, you pay for carry propagation 63 times!
              </p>
              <p>
                A <strong>3:2 Compressor (Carry-Save Adder)</strong> is just a row of independent Full Adders whose
                carry-out wires shift left by 1 bit into a separate <em>Carry vector</em> instead of rippling sideways.
                Every stage shrinks the height by a factor of <MathFormula tex="2/3" />, so 64 rows collapse down to
                just <strong>2 rows</strong> in roughly 10 tiny FA delays — then a single Kogge–Stone/Han–Carlson adder
                produces the final 128-bit product!
              </p>
            </>
          ),
        },
        {
          id: 'dl04-wallace-check',
          title: 'Quick Check: Wallace vs. Dadda Trees',
          subtitle: 'Compare reduction strategies in real ASIC multipliers.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How many Carry-Save reduction levels (3:2 compressors) are needed to reduce 16 partial-product rows down to 2 rows in a Wallace tree (roughly log_{1.5}(16/2))?"
              options={[
                { id: 'a', label: '14 stages (one per row)' },
                { id: 'b', label: '8 stages (N / 2)' },
                { id: 'c', label: '2 stages' },
                { id: 'd', label: '6 stages (16 → 11 → 8 → 6 → 4 → 3 → 2)', detail: 'Each stage reduces groups of 3 rows to 2!' },
              ]}
              correctId="d"
              explanation="Track the exact row count: 16 (5 groups + 1 leftover) → 11 → 8 → 6 → 4 → 3 → 2 = exactly 6 stages of 3:2 compressors! Modern multipliers often use 4:2 compressors (which reduce 4 rows to 2 in a tree-friendly binary layout) to simplify physical routing."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Dadda trees</strong> achieve the exact same minimum stage count as Wallace trees while placing
                fewer Full/Half Adders in the early stages — saving area and power while keeping identical speed.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'radix4-booth-recoding',
      number: '4.2.2',
      title: 'Signed Booth & Radix-4 Recoding',
      depth: 'internals',
      summary:
        'Halving the number of partial products cleanly for signed two\'s complement multiplication using overlapping 3-bit windows.',
      terms: ['Booth recoding', 'Radix-4 Booth', 'partial product halving', 'sign extension'],
      slides: [
        {
          id: 'dl04-booth-worked',
          title: 'The Telescoping Insight & Radix-4 Recoding Table',
          subtitle: 'Replacing a run of 1s (like 011110 = 30) with one add and one subtract (32 − 2)!',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Radix-4 Booth Table (q_{'{2i+1}'}, q_{'{2i}'}, q_{'{2i-1}'})</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>3-Bit Window</th>
                      <th>Multiple of M</th>
                      <th>Meaning</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['000 / 111', '0 × M', 'Middle of 0-run / 1-run'],
                      ['001 / 010', '+1 × M', 'End of 1-run / isolated 1'],
                      ['011', '+2 × M', 'Shift M left by 1'],
                      ['100', '−2 × M', 'Invert, shift left, +1'],
                      ['101 / 110', '−1 × M', 'Start of 1-run'],
                    ].map((r) => (
                      <tr key={r[0]}>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>{r[0]}</td>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>{r[1]}</td>
                        <td style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Worked: (−13) × (+11) in 6-Bit Radix-4</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  <div><span className="mono">M = -13</span>, <span className="mono">Q = +11 = 001011₂</span> (append q₋₁ = 0)</div>
                  <div className="mono" style={{ margin: '0.45rem 0', padding: '0.55rem', background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)', lineHeight: 1.7 }}>
                    i=0: window (11<strong>0</strong>) → <strong>−1×M</strong> = +13 &lt;&lt; 0 = <strong>+13</strong><br />
                    i=1: window (10<strong>1</strong>) → <strong>−1×M</strong> = +13 &lt;&lt; 2 = <strong>+52</strong><br />
                    i=2: window (00<strong>1</strong>) → <strong>+1×M</strong> = −13 &lt;&lt; 4 = <strong>−208</strong><br />
                    ----------------------------------------<br />
                    Total = 13 + 52 − 208 = <strong>−143</strong> ✓
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ok)', fontWeight: 600 }}>
                    Only 3 partial products instead of 6 — and handles negative numbers natively with zero fix-up!
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Radix-4 Booth</strong> is the universal standard in real CPUs and AI tensor cores:
                it cuts a 64×64 multiplier from 64 partial products down to <strong>32</strong> using only trivial
                hardwired multiples (<MathFormula tex="0, \pm M, \pm 2M" /> — just shifts and XOR inversion!).
                Higher-radix Booth (Radix-8) would need <MathFormula tex="\pm 3M" />, which requires a slow adder up
                front, erasing most of the win unless you are designing specialized DSP macros.
              </p>
            </>
          ),
        },
        {
          id: 'dl04-booth-check',
          title: 'Quick Check: Decoding a Radix-4 Booth Window',
          subtitle: 'Verify the exact action without peeking at the table.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Using the exact Radix-4 Booth formula (−2·q_{2i+1} + q_{2i} + q_{2i−1}) · M, what partial product is emitted for the 3-bit window (1, 0, 0)?"
              options={[
                { id: 'a', label: '−2 × M (shift M left by 1 and negate)', detail: '−2(1) + 1(0) + 1(0) = −2!' },
                { id: 'b', label: '+2 × M' },
                { id: 'c', label: '−1 × M' },
                { id: 'd', label: '0 × M' },
              ]}
              correctId="a"
              explanation="The Booth digit formula is directly d_i = -2·q_{2i+1} + q_{2i} + q_{2i-1}. Plugging in (1, 0, 0) yields -2 + 0 + 0 = -2, so the hardware emits -2M (invert bits of M, shift left by 1, and inject a +1 hot bit into the CSA tree!)."
            />
          ),
          notes: (
            <>
              <p>
                Memorizing that one-line weight formula <span className="mono">(−2, +1, +1)</span> means you never have
                to memorize the 8-row Booth table!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'alu-flags-and-lab',
      number: '4.2.3',
      title: 'ALU Architecture, Flags (Z, N, C, V) & Interactive Lab',
      depth: 'internals',
      summary:
        'Unifying ADD/SUB in one datapath, separating unsigned carry (C) from signed overflow (V), and hands-on prefix-adder + Booth lab.',
      terms: ['ALU', 'Z flag', 'N flag', 'C flag', 'V flag', 'signed overflow'],
      slides: [
        {
          id: 'dl04-alu-visual',
          title: 'One Adder, Two Operations, Four Flags: Z, N, C, V',
          subtitle: 'How every ARM, x86, and RISC-V branch instruction decides <, >, ==, and overflow.',
          tag: 'Visual',
          visual: <AluSliceSvg />,
          notes: (
            <>
              <p>
                Setting <code>sub = 1</code> flips every bit of <code>B</code> via the purple XOR bank and injects{' '}
                <code>C_in = 1</code>, turning the adder into <MathFormula tex="A + \bar{B} + 1 = A - B" /> for free!
              </p>
              <p>
                Now memorize the difference between the two most confused flags in all of computer architecture:
              </p>
              <ul>
                <li><strong>C (Unsigned Carry):</strong> Did the <em>unsigned</em> sum exceed <MathFormula tex="2^N - 1" />? Simply <code>C_N</code>!</li>
                <li><strong>V (Signed Overflow):</strong> Did two <em>same-sign</em> numbers wrap across the +max / −min seam? Detected cleanly by <code>V = C_{'{N-1}'} ⊕ C_N</code>!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'dl04-alu-trace',
          title: 'Worked Flag Comparison Across Four 8-Bit Operations',
          subtitle: 'Notice how C and V disagree completely on signed vs. unsigned edge cases!',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="8-Bit ALU Flag Matrix (Z, N, C, V)"
              columns={['Signal / Flag', 'Value', 'Transition']}
              steps={[
                {
                  label: '127 + 1 (0x7F + 0x01)',
                  summary: 'Unsigned 128 fits fine (C=0), but signed +127 + 1 wrapped to −128 (V=1!).',
                  status: 'fault',
                  state: {
                    'Result (hex / bin)': '0x80 (1000 0000)',
                    'Z (Zero)': '0',
                    'N (Negative)': '1',
                    'C (Unsigned Carry)': '0  (128 ≤ 255, valid unsigned!)',
                    'V (Signed Overflow)': '1  (C7=1 ⊕ C8=0 → SIGNED OVERFLOW!)',
                  },
                },
                {
                  label: '−1 + 1 (0xFF + 0x01)',
                  summary: 'Signed −1 + 1 = 0 is totally valid (V=0), while unsigned 255 + 1 wrapped past 255 (C=1!).',
                  status: 'ok',
                  state: {
                    'Result (hex / bin)': '0x00 (0000 0000)',
                    'Z (Zero)': '1',
                    'N (Negative)': '0',
                    'C (Unsigned Carry)': '1  (256 wrapped → unsigned overflow!)',
                    'V (Signed Overflow)': '0  (C7=1 ⊕ C8=1 → valid signed 0!)',
                  },
                },
                {
                  label: '5 − 9 (0x05 + ~0x09 + 1)',
                  summary: 'Signed 5 − 9 = −4 (valid, V=0, N=1). On ARM/x86 notice C=0 means unsigned borrow occurred (on ARM)!',
                  status: 'normal',
                  state: {
                    'Result (hex / bin)': '0xFC (1111 1100 = −4)',
                    'Z (Zero)': '0',
                    'N (Negative)': '1',
                    'C (Unsigned Carry)': '0  (no carry-out → borrow in ARM style)',
                    'V (Signed Overflow)': '0  (C7=0 ⊕ C8=0 → valid signed −4!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how compilers check signed <code>a &lt; b</code> after subtracting <code>a − b</code>: they test{' '}
                <strong><code>N ⊕ V</code></strong> — <em>not</em> just <code>N</code>! Why? Because when{' '}
                <code>+127 − (−1)</code> overflows to <code>−128</code>, <code>N=1</code> and <code>V=1</code>, so{' '}
                <code>N ⊕ V = 0</code> (correctly reporting 127 is NOT less than −1!).
              </p>
            </>
          ),
        },
        {
          id: 'dl04-alu-check',
          title: 'Quick Check: Signed Comparison Using N and V Flags',
          subtitle: 'Verify the classic branch-if-less-than (BLT) hardware equation.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="After an 8-bit ALU computes A - B = (-120) - (+20), it wraps to +116 (0111 0100) with flags Z=0, N=0, V=1. Which flag condition correctly reports whether signed A < B?"
              options={[
                { id: 'a', label: 'N == 1 (incorrectly gives False)' },
                { id: 'b', label: 'C == 0 (unsigned only)' },
                { id: 'c', label: 'N ⊕ V == 1 (0 ⊕ 1 = 1 → True!)', detail: 'Overflow flipped the sign bit, so XOR with V restores truth!' },
                { id: 'd', label: 'Z == 0 && N == 0' },
              ]}
              correctId="c"
              explanation="When subtraction overflows (V=1), the MSB sign bit N is inverted from the true mathematical sign. XORing N with V corrects that flip: 0 ⊕ 1 = 1, correctly proving -120 < +20!"
            />
          ),
          notes: (
            <>
              <p>
                Try computing <code>-120 - (+20)</code> (<code>0x88 - 0x14</code>) directly in the interactive Prefix
                Adder lab on the next slide and watch <code>N=0, V=1</code> light up!
              </p>
            </>
          ),
        },
        {
          id: 'dl04-alu-lab',
          title: 'Interactive Lab: Kogge–Stone / Brent–Kung Prefix Adder & Radix-4 Booth',
          subtitle: 'Compare logic depth, cell count, and wire congestion live — then step through signed Booth multiplication.',
          tag: 'Lab',
          visual: <KoggeStoneBoothAluLab />,
          notes: (
            <>
              <p>
                In the <strong>Prefix Adder</strong> tab, click <strong>Full Ripple 0xFF+1</strong> and toggle between{' '}
                <strong>RCA</strong> (7 sequential stages!), <strong>Brent–Kung</strong> (5 stages, sparse cells), and{' '}
                <strong>Kogge–Stone</strong> (3 stages, heavy diagonal wires!). Notice how the computed sum and ALU
                flags stay identical across all three topologies.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
