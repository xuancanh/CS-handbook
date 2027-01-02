import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function RippleCarrySvg() {
  return (
    <svg
      viewBox="0 0 760 195"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="4-bit Ripple-Carry Adder showing sequential red carry chain from LSB FA0 to MSB FA3"
    >
      <text x="380" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        4-Bit Ripple-Carry Adder (Worst-Case Carry Chain Shown in Red!)
      </text>
      {[3, 2, 1, 0].map((bit, col) => {
        const x = 110 + col * 155;
        return (
          <g key={bit}>
            <rect x={x} y="62" width="102" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
            <text x={x + 51} y="94" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--accent)">FA {bit}</text>
            <text x={x + 51} y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">g{bit}, p{bit}</text>
            {/* Inputs A, B */}
            <line x1={x + 32} y1="36" x2={x + 32} y2="62" stroke="var(--text)" strokeWidth="1.8" />
            <line x1={x + 70} y1="36" x2={x + 70} y2="62" stroke="var(--text)" strokeWidth="1.8" />
            <text x={x + 32} y="50" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">A{bit} </text>
            <text x={x + 74} y="50" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">B{bit}</text>
            {/* Sum output */}
            <line x1={x + 51} y1="134" x2={x + 51} y2="162" stroke="var(--ok)" strokeWidth="2.2" />
            <text x={x + 51} y="178" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">S{bit}</text>
            {/* Red carry wire leftwards */}
            {bit < 3 && (
              <g>
                <line x1={x} y1="98" x2={x - 53} y2="98" stroke="var(--danger)" strokeWidth="2.6" />
                <polygon points={`${x - 53},98 ${x - 45},93 ${x - 45},103`} fill="var(--danger)" />
                <text x={x - 26} y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">C{bit + 1}</text>
              </g>
            )}
          </g>
        );
      })}
      {/* C_in on right, C_out on left */}
      <line x1="718" y1="98" x2="677" y2="98" stroke="var(--danger)" strokeWidth="2.6" />
      <text x="724" y="102" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">C0</text>
      <line x1="110" y1="98" x2="62" y2="98" stroke="var(--danger)" strokeWidth="2.6" />
      <text x="56" y="102" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">C4</text>
    </svg>
  );
}

function PrefixCompareSvg() {
  const cols = [7, 6, 5, 4, 3, 2, 1, 0];
  const xL = (b: number) => 42 + (7 - b) * 39;
  const xR = (b: number) => 432 + (7 - b) * 39;
  return (
    <svg
      viewBox="0 0 760 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side 8-bit parallel-prefix networks comparing Kogge-Stone (3 stages, dense wiring) against Brent-Kung (5 stages, sparse minimal cells)"
    >
      {/* Left: Kogge-Stone */}
      <rect x="14" y="12" width="352" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="190" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Kogge–Stone (8-bit: Depth 3, 17 Cells)</text>
      {cols.map((b) => (
        <g key={`ks-${b}`}>
          <text x={xL(b)} y="54" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">{b}</text>
          <line x1={xL(b)} y1="62" x2={xL(b)} y2="176" stroke="var(--border)" strokeWidth="1.1" />
        </g>
      ))}
      {/* Stage 1 (stride 1), 2 (stride 2), 3 (stride 4) */}
      {[1, 2, 4].map((st, si) => {
        const y0 = 62 + si * 38;
        const y1 = y0 + 38;
        return cols
          .filter((b) => b >= st)
          .map((b) => (
            <g key={`kse-${st}-${b}`}>
              <line x1={xL(b - st)} y1={y0} x2={xL(b)} y2={y1} stroke="var(--accent)" strokeWidth="1.4" opacity="0.85" />
              <circle cx={xL(b)} cy={y1} r="4.5" fill="var(--accent)" />
            </g>
          ));
      })}
      <text x="190" y="203" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Fastest logic depth (log₂N) · Fan-out = 2 · Heavy wire congestion!
      </text>

      {/* Right: Brent-Kung */}
      <rect x="394" y="12" width="352" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="570" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Brent–Kung (8-bit: Depth 5, 11 Cells)</text>
      {cols.map((b) => (
        <g key={`bk-${b}`}>
          <text x={xR(b)} y="54" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">{b}</text>
          <line x1={xR(b)} y1="62" x2={xR(b)} y2="177" stroke="var(--border)" strokeWidth="1.1" />
        </g>
      ))}
      {[
        [[0, 1], [2, 3], [4, 5], [6, 7]],
        [[1, 3], [5, 7]],
        [[3, 7]],
        [[3, 5]],
        [[1, 2], [3, 4], [5, 6]],
      ].map((pairs, si) => {
        const y0 = 62 + si * 23;
        const y1 = y0 + 23;
        return pairs.map(([src, dst]) => (
          <g key={`bke-${si}-${src}-${dst}`}>
            <line x1={xR(src)} y1={y0} x2={xR(dst)} y2={y1} stroke="var(--ok)" strokeWidth="1.5" />
            <circle cx={xR(dst)} cy={y1} r="4.2" fill="var(--ok)" />
          </g>
        ));
      })}
      <text x="570" y="203" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Minimal cells (2N − 2 − log₂N) · Tiny area &amp; wiring · Depth ≈ 2log₂N
      </text>
    </svg>
  );
}

export const addersPrefixTopic: Topic = {
  id: 'adders-and-prefix-networks',
  number: '4.1',
  title: 'Adders & Parallel-Prefix Carry Networks',
  summary:
    'From Half/Full Adders and the O(N) Ripple-Carry bottleneck to Carry-Lookahead (CLA), associative prefix operators, Kogge–Stone, Brent–Kung, and modern Ling/Han–Carlson adders.',
  status: 'ready',
  sections: [
    {
      id: 'ripple-carry-bottleneck',
      number: '4.1.1',
      title: 'Half Adder, Full Adder & the Ripple-Carry Bottleneck',
      depth: 'concept',
      summary:
        'Why adding two 64-bit numbers naively takes 64 sequential carry hops — and introducing Generate (G) and Propagate (P).',
      terms: ['half adder', 'full adder', 'ripple-carry adder', 'generate', 'propagate'],
      slides: [
        {
          id: 'dl04-rca-primer',
          title: 'The Fundamental Speed Limit of Addition: Carry Propagation',
          subtitle: 'Every bit sum depends on the carry from the bit to its right — unless we look ahead!',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Half Adder (HA) — 2 inputs (A, B)</div>
                  <MathFormula display tex="S = A \oplus B, \qquad C_{out} = A \cdot B" />
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Adds two 1-bit numbers; no carry-in pin. Only usable at the LSB column.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Full Adder (FA) — 3 inputs (A, B, C_in)</div>
                  <MathFormula display tex="S = A \oplus B \oplus C_{in}, \quad C_{out} = AB + C_{in}(A \oplus B)" />
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Adds two bits plus carry-in from the previous column. Chain <span className="mono">N</span> FAs for an
                    N-bit Ripple-Carry Adder (RCA).
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Generate: G_i = A_i · B_i</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Both bits are <code>1</code> → this column <strong>creates a carry=1 unconditionally</strong>,
                      ignoring whatever came from the right!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Propagate: P_i = A_i ⊕ B_i</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Exactly one bit is <code>1</code> → this column <strong>forwards C_i straight through</strong> to
                      C_{'{i+1}'}. (<code>A_i + B_i</code> also works for carry!)
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Single Carry Recurrence Equation">
                  With <strong>G</strong> and <strong>P</strong>, every carry obeys one universal formula:{' '}
                  <MathFormula tex="C_{i+1} = G_i + P_i \cdot C_i" />, and every sum bit is just{' '}
                  <MathFormula tex="S_i = P_i \oplus C_i" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <code>G</code> and <code>P</code> separate addition into three clean phases: compute every
                bit&apos;s local <code>(G, P)</code> in parallel (1 gate delay), compute all carries{' '}
                <code>C_1..C_N</code> (the hard part!), then XOR <code>P_i ^ C_i</code> in parallel (1 gate delay).
              </p>
            </>
          ),
        },
        {
          id: 'dl04-rca-visual',
          title: 'Visualizing the O(N) Ripple-Carry Critical Path',
          subtitle: 'Think of adding 0xFFFFFFFFFFFFFFFF + 1: one carry must knock over all 64 dominoes!',
          tag: 'Visual',
          visual: <RippleCarrySvg />,
          notes: (
            <>
              <p>
                In a 64-bit Ripple-Carry Adder, the worst-case path starts at <code>C0</code> and walks through every
                single Full Adder leftwards to <code>C64</code>. Even if each FA carry takes just 25 ps, 64 hops cost{' '}
                <strong>1,600 ps</strong> — limiting your entire CPU clock to ~600 MHz!
              </p>
            </>
          ),
        },
        {
          id: 'dl04-rca-check',
          title: 'Quick Check: Worst-Case Carry Chain',
          subtitle: 'Identify which inputs trigger maximum delay.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which pair of 8-bit operands forces a carry to propagate through ALL 8 Full Adders in an 8-bit Ripple-Carry Adder with C_in = 1?"
              options={[
                { id: 'a', label: 'A = 1010 1010, B = 0101 0101', detail: 'Every bit has P_i = A_i ⊕ B_i = 1 (propagate) and G_i = 0!' },
                { id: 'b', label: 'A = 1111 1111, B = 1111 1111', detail: 'Every bit generates locally (G_i = 1) in 1 step!' },
                { id: 'c', label: 'A = 0000 0000, B = 0000 0000', detail: 'Every bit kills carry (G_i = P_i = 0) immediately' },
                { id: 'd', label: 'A = 1111 0000, B = 0000 0000', detail: 'Upper 4 bits stop carrying at bit 3' },
              ]}
              correctId="a"
              explanation="When A ⊕ B = 1111 1111 (every bit propagates) and A · B = 0000 0000 (none generate or kill early), C_in = 1 must ripple all the way from bit 0 to bit 8 — maximum O(N) delay."
            />
          ),
          notes: (
            <>
              <p>
                Every bit position is always in one of three states: <strong>Generate (G)</strong> (11),{' '}
                <strong>Propagate (P)</strong> (01 or 10), or <strong>Kill (K)</strong> (00). That insight leads
                directly to parallel-prefix adders!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cla-and-prefix-operator',
      number: '4.1.2',
      title: 'Carry-Lookahead (CLA) & the Associative Prefix Operator',
      depth: 'mechanism',
      summary:
        'Unrolling carries algebraically into 2-level gates, proving associativity of the black-cell dot operator, and computing carries in O(log N) depth.',
      terms: ['CLA', 'parallel prefix', 'associative operator', 'black cell', 'group generate'],
      slides: [
        {
          id: 'dl04-cla-derivation',
          title: 'Unrolling CLA & Proving the Prefix Operator Is Associative',
          subtitle: 'Because the ○ operator is associative, we can parenthesize carries into ANY binary tree!',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="From Sequential Carry to Parallel-Prefix Group Operator (G, P)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Unroll 2-bit carry equation',
                  tex: 'C_2 = G_1 + P_1(G_0 + P_0 C_0) = \\underbrace{(G_1 + P_1 G_0)}_{G_{1:0}} + \\underbrace{(P_1 P_0)}_{P_{1:0}} C_0',
                  note: 'A 2-bit block behaves identically to a single bit with group generate G_{1:0} and group propagate P_{1:0}!',
                },
                {
                  label: 'Define the prefix dot operator ○',
                  tex: '(G_H, P_H) \\circ (G_L, P_L) = (G_H + P_H G_L,\\; P_H P_L)',
                  note: 'Read right-to-left: high group generates, OR high group propagates low group\'s carry. Both must propagate for combined P.',
                },
                {
                  label: 'Associativity enables O(log₂ N) trees',
                  tex: '((a \\circ b) \\circ c) \\circ d \\;=\\; (a \\circ b) \\circ (c \\circ d)',
                  note: 'Note: ○ is associative (re-parenthesize freely!) but NOT commutative (order H before L matters!).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Pause and appreciate how general this is: <strong>classic 4-bit CLA</strong> simply computes all four
                carries directly in flat 2-level SOP gates — fast for 4 bits, but fan-in explodes for 64 bits (bit 63
                needs a 64-input OR gate!).
              </p>
              <p>
                By defining the <strong>associative prefix operator ○</strong>, any 64-bit addition becomes a 6-level
                binary tree of tiny 2-input cells!
              </p>
            </>
          ),
        },
        {
          id: 'dl04-cla-check',
          title: 'Quick Check: Evaluating a Black-Cell Prefix Node',
          subtitle: 'Hand-compute one group merge (G_H, P_H) ○ (G_L, P_L).',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Suppose high slice [7:4] has (G_H, P_H) = (0, 1) and low slice [3:0] has (G_L, P_L) = (1, 0). What does (G_H, P_H) ○ (G_L, P_L) output?"
              options={[
                { id: 'a', label: '(0, 0)' },
                { id: 'b', label: '(0, 1)' },
                { id: 'c', label: '(1, 0)', detail: 'G = 0 + 1·1 = 1, P = 1·0 = 0!' },
                { id: 'd', label: '(1, 1)' },
              ]}
              correctId="c"
              explanation="The low slice generates a carry (G_L=1) and the high slice propagates it straight through (P_H=1), so the combined slice [7:0] generates a carry (G = 0 + 1·1 = 1). Since the low slice does NOT propagate (P_L=0), the combined slice does not propagate an external C_in (P = 1·0 = 0)."
            />
          ),
          notes: (
            <>
              <p>
                Always sanity-check with English intuition: &ldquo;low generates, high forwards → whole block generates;
                low blocks external carry-in → whole block does not propagate.&rdquo;
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'kogge-stone-brent-kung-sota',
      number: '4.1.3',
      title: 'Kogge–Stone, Brent–Kung & Modern Prefix Trade-offs',
      depth: 'internals',
      summary:
        'Navigating the classic VLSI triangle of logic depth vs. cell count vs. fan-out/wiring tracks, plus Han–Carlson and sparse Ling adders.',
      terms: ['Kogge-Stone', 'Brent-Kung', 'Han-Carlson', 'Sklansky', 'Ling adder', 'fan-out'],
      slides: [
        {
          id: 'dl04-prefix-visual',
          title: 'Kogge–Stone vs. Brent–Kung: Speed vs. Silicon Area',
          subtitle: 'Exact same ○ operator — completely different wiring graphs!',
          tag: 'Visual',
          visual: <PrefixCompareSvg />,
          notes: (
            <>
              <p>
                Look at the two 8-bit graphs side by side. Both compute the exact same 8 carries!
              </p>
              <ul>
                <li><strong>Kogge–Stone (left):</strong> Duplicates prefix nodes everywhere so every bit finishes in minimum depth <MathFormula tex="\log_2 N = 3" /> stages with tiny fan-out = 2. Price: <strong>huge cell count</strong> (<MathFormula tex="N \log_2 N" />) and brutal diagonal wire congestion (which dominates RC delay on 3 nm silicon!).</li>
                <li><strong>Brent–Kung (right):</strong> First computes only the power-of-2 carries going down, then fills in odd gaps on the way back up. Cuts cell count to minimal <MathFormula tex="2N - 2 - \log_2 N" /> and slashes wiring in half — at the cost of nearly <MathFormula tex="2\log_2 N" /> depth.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'dl04-prefix-chart',
          title: '64-Bit Prefix Adder Comparison & Modern SOTA (Han–Carlson / Ling)',
          subtitle: 'Why real high-end CPUs rarely pick pure Kogge–Stone or pure Brent–Kung!',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="64-Bit Adder Prefix Cell Count (Area Proxy) — Lower Is Smaller"
                defaultScale="linear"
                items={[
                  { label: 'Brent–Kung', sublabel: 'Depth 10 · Wire tracks 2', value: 120, displayValue: '120 cells', tone: 'ok' },
                  { label: 'Han–Carlson (Hybrid)', sublabel: 'Depth 7 · Wire tracks 16 (CPU favorite!)', value: 193, displayValue: '193 cells', tone: 'teal' },
                  { label: 'Sklansky', sublabel: 'Depth 6 · Max fan-out 33!', value: 192, displayValue: '192 cells', tone: 'warn' },
                  { label: 'Kogge–Stone', sublabel: 'Depth 6 · Wire tracks 32 (congested!)', value: 321, displayValue: '321 cells', tone: 'danger' },
                ]}
                footnote="Hybrid Han–Carlson runs Brent–Kung for 1 stage (even bits only), Kogge–Stone across the middle, and 1 Brent–Kung fanout stage — nearly matching KS speed at ~40% lower area/power!"
              />
              <Callout kind="research" title="Production CPU Adders: Han–Carlson, Sparse Trees & Ling Pseudo-Carries">
                High-frequency x86/ARM/RISC-V ALUs commonly pair <strong>Han–Carlson</strong> or <strong>sparse-tree
                (every 2nd or 4th carry)</strong> prefix networks with tiny 4-bit ripple sub-blocks and <strong>Ling
                pseudo-carries</strong> (factoring out <MathFormula tex="P_i" /> from the first prefix stage to shave
                one full gate delay!).
              </Callout>
              <CheckQuestion
                prompt="Why is a pure 64-bit Sklansky adder rarely used in modern high-speed processors despite achieving the minimum logic depth of 6 stages?"
                options={[
                  { id: 'a', label: 'It cannot support subtraction' },
                  { id: 'b', label: 'Its output fan-out balloons to N/2 + 1 (33 loads on bit 31!), creating huge capacitive delay', detail: 'Buffering high fan-out ruins the theoretical depth advantage!' },
                  { id: 'c', label: 'It requires O(N²) logic stages' },
                  { id: 'd', label: 'It only works for unsigned integers' },
                ]}
                correctId="b"
                explanation="Sklansky minimizes both depth (log2 N) and cell count ((N/2) log2 N), but forces single prefix nodes at the center to drive up to N/2 outputs simultaneously. That massive capacitive fan-out slows the stage far more than Kogge–Stone's constant fan-out of 2."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the three classic designs occupy the corners of the VLSI triangle:{' '}
                <strong>Kogge–Stone</strong> (low depth, low fan-out, huge wiring), <strong>Sklansky</strong> (low depth,
                low wiring, huge fan-out), and <strong>Brent–Kung</strong> (low cells, low wiring, higher depth).
                Real chips blend them into <strong>Han–Carlson</strong> or <strong>Knowles</strong> hybrids!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
