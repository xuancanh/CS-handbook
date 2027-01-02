import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function PlaceValueSvg() {
  const bits = [
    { idx: 5, bit: '1', wt: '32', prod: '32', on: true },
    { idx: 4, bit: '0', wt: '16', prod: '0', on: false },
    { idx: 3, bit: '1', wt: '8', prod: '8', on: true },
    { idx: 2, bit: '1', wt: '4', prod: '4', on: true },
    { idx: 1, bit: '0', wt: '2', prod: '0', on: false },
    { idx: 0, bit: '1', wt: '1', prod: '1', on: true },
  ];
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Positional binary weights for 101101 summing to decimal 45"
    >
      <text x="380" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Positional Binary Weights: 101101₂ = 45₁₀ (Hex: 0x2D)
      </text>
      {bits.map((b, i) => {
        const x = 40 + i * 116;
        return (
          <g key={b.idx}>
            <rect
              x={x}
              y={48}
              width="98"
              height="96"
              rx="8"
              fill={b.on ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={b.on ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={b.on ? 2 : 1.2}
            />
            <text x={x + 49} y={68} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              2^{b.idx} = {b.wt}
            </text>
            <text
              x={x + 49}
              y={108}
              textAnchor="middle"
              fontSize="28"
              fontWeight="800"
              fontFamily="var(--font-mono)"
              fill={b.on ? 'var(--accent)' : 'var(--text-faint)'}
            >
              {b.bit}
            </text>
            <text x={x + 49} y={132} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill={b.on ? 'var(--ok)' : 'var(--text-faint)'}>
              +{b.prod}
            </text>
          </g>
        );
      })}
      <rect x="40" y="160" width="678" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="379" y="187" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sum = 32 + 0 + 8 + 4 + 0 + 1 = 45₁₀   |   Grouped nibbles: (0010)₂ = 2 , (1101)₂ = D → 0x2D
      </text>
    </svg>
  );
}

function TwosComplementWheelSvg() {
  const cx = 210;
  const cy = 148;
  const r = 104;
  const vals = Array.from({ length: 16 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 760 296"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="4-bit two's complement modular number wheel showing wraparound seam between +7 and -8"
    >
      {/* Left: Number Wheel */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border-strong)" strokeWidth="2" />
      {/* Seam line between 7 (0111) and -8 (1000) */}
      <line
        x1={cx}
        y1={cy + r - 24}
        x2={cx}
        y2={cy + r + 26}
        stroke="var(--danger)"
        strokeWidth="2.5"
        strokeDasharray="4 3"
      />
      <text x={cx} y={cy + r + 40} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Signed Overflow Seam (+7 ↔ -8)
      </text>
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        4-Bit Mod 16
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        One unique Zero!
      </text>
      {vals.map((u) => {
        const angle = (-Math.PI / 2) + (u / 16) * 2 * Math.PI;
        const tx = cx + Math.cos(angle) * r;
        const ty = cy + Math.sin(angle) * r;
        const lx = cx + Math.cos(angle) * (r + 22);
        const ly = cy + Math.sin(angle) * (r + 22);
        const signed = u >= 8 ? u - 16 : u;
        const isNeg = signed < 0;
        const isZero = signed === 0;
        return (
          <g key={u}>
            <circle
              cx={tx}
              cy={ty}
              r="5"
              fill={isZero ? 'var(--ok)' : isNeg ? 'var(--purple)' : 'var(--accent)'}
            />
            <text
              x={lx}
              y={ly + 4}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isZero ? 'var(--ok)' : isNeg ? 'var(--purple)' : 'var(--accent)'}
            >
              {signed >= 0 ? `+${signed}` : signed}
            </text>
          </g>
        );
      })}

      {/* Right: Key rules box */}
      <rect x="400" y="34" width="330" height="226" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="565" y="62" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Why Hardware Loves Two&apos;s Complement
      </text>
      <text x="420" y="94" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Single Zero (0000)
      </text>
      <text x="420" y="112" fontSize="11" fill="var(--text-secondary)">
        No +0 vs -0 comparator bug. Zero check is one NOR gate.
      </text>
      <text x="420" y="142" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Same Adder for Signed &amp; Unsigned
      </text>
      <text x="420" y="160" fontSize="11" fill="var(--text-secondary)">
        Addition walks clockwise on the mod-2^N wheel for both!
      </text>
      <text x="420" y="190" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Instant Negation: -x = (~x) + 1
      </text>
      <text x="420" y="208" fontSize="11" fill="var(--text-secondary)">
        Just XOR B with 1 and force C_in = 1 to compute A - B.
      </text>
      <text x="420" y="238" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        4. Asymmetric Range: [-8, +7] (in general [-2^(N-1), 2^(N-1)-1])
      </text>
    </svg>
  );
}

function GrayAndFixedPointSvg() {
  const rows = [
    { dec: 0, bin: '000', gray: '000', flip: 'start' },
    { dec: 1, bin: '001', gray: '001', flip: 'bit 0' },
    { dec: 2, bin: '010', gray: '011', flip: 'bit 1' },
    { dec: 3, bin: '011', gray: '010', flip: 'bit 0' },
    { dec: 4, bin: '100', gray: '110', flip: 'bit 2' },
    { dec: 5, bin: '101', gray: '111', flip: 'bit 0' },
    { dec: 6, bin: '110', gray: '101', flip: 'bit 1' },
    { dec: 7, bin: '111', gray: '100', flip: 'bit 0' },
  ];
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="3-bit Gray code single-bit adjacency table beside Q4.4 fixed-point binary layout"
    >
      {/* Left table */}
      <rect x="20" y="14" width="350" height="222" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="195" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        3-Bit Binary vs. Reflected Gray Code
      </text>
      <text x="58" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">Dec</text>
      <text x="132" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">Binary</text>
      <text x="218" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">Gray</text>
      <text x="310" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Flipped</text>
      {rows.map((r, i) => {
        const y = 80 + i * 19.5;
        const isWarn = r.dec === 4;
        return (
          <g key={r.dec}>
            {isWarn && (
              <rect x="28" y={y - 12} width="334" height="17" rx="3" fill="var(--warn-soft)" />
            )}
            <text x="58" y={y} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">{r.dec}</text>
            <text x="132" y={y} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill={isWarn ? 'var(--danger)' : 'var(--text-secondary)'}>{r.bin}</text>
            <text x="218" y={y} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">{r.gray}</text>
            <text x="310" y={y} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">{r.flip}</text>
          </g>
        );
      })}

      {/* Right Q4.4 fixed-point diagram */}
      <rect x="394" y="14" width="346" height="222" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="567" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Fixed-Point Q4.4 Binary Layout (8 bits)
      </text>
      {[
        { lbl: '0', wt: '8', frac: false },
        { lbl: '0', wt: '4', frac: false },
        { lbl: '1', wt: '2', frac: false },
        { lbl: '1', wt: '1', frac: false },
        { lbl: '1', wt: '1/2', frac: true },
        { lbl: '0', wt: '1/4', frac: true },
        { lbl: '1', wt: '1/8', frac: true },
        { lbl: '0', wt: '1/16', frac: true },
      ].map((b, i) => {
        const bx = 412 + i * 38 + (i >= 4 ? 10 : 0);
        return (
          <g key={i}>
            <rect
              x={bx}
              y={70}
              width="34"
              height="52"
              rx="5"
              fill={b.frac ? 'var(--teal-soft)' : 'var(--accent-soft)'}
              stroke={b.frac ? 'var(--teal)' : 'var(--accent)'}
              strokeWidth="1.4"
            />
            <text x={bx + 17} y={97} textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {b.lbl}
            </text>
            <text x={bx + 17} y={114} textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {b.wt}
            </text>
          </g>
        );
      })}
      <circle cx="567" cy="116" r="4" fill="var(--danger)" />
      <text x="488" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Integer (4 bits)</text>
      <text x="650" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">Fraction (4 bits)</text>
      <text x="567" y="148" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0011.1010 = 2 + 1 + 0.5 + 0.125 = 3.625
      </text>
      <rect x="414" y="166" width="306" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="567" y="187" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Resolution (LSB step): 2^-4 = 0.0625
      </text>
      <text x="567" y="205" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Signed Q4.4 range: -8.0000 to +7.9375
      </text>
    </svg>
  );
}

export const numberSystemsCodesTopic: Topic = {
  id: 'number-systems-and-codes',
  number: '1.1',
  title: 'Number Systems, Binary Codes & Fixed-Point',
  summary:
    'Positional radix-r numbers, unsigned vs. two\'s complement modular wraparound, BCD decimal packing, unit-distance Gray codes, and Qm.n fixed-point arithmetic.',
  status: 'ready',
  sections: [
    {
      id: 'positional-radix-unsigned',
      number: '1.1.1',
      title: 'Positional Radix & Unsigned Binary',
      depth: 'concept',
      summary:
        'Why computers represent everything in base 2, how place weights turn bit strings into integers, and why hexadecimal groups 4 bits cleanly.',
      terms: ['bit', 'byte', 'nibble', 'LSB', 'MSB', 'radix', 'hexadecimal'],
      slides: [
        {
          id: 'dl01-radix-vocab',
          title: 'Why Base 2? Problem & Core Vocabulary Primer',
          subtitle: 'Before touching gates or adders, every symbol in digital arithmetic gets a plain-English meaning.',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner" style={{ fontSize: '0.88rem' }}>
                <strong>The engineering problem:</strong> Real wires carry noisy voltages (for example, 0.87 V or 0.11 V).
                If you tried to encode ten decimal digits 0–9 as ten voltage levels inside a 1.0 V chip, each digit would
                only get a 0.1 V slice — thermal noise and IR drop would constantly corrupt data. Using just two wide
                rails (<strong>0</strong> near ground, <strong>1</strong> near supply) maximizes noise immunity.
              </div>
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Bit &amp; Radix</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      A <strong>bit</strong> (binary digit) holds either 0 or 1. The <strong>radix</strong> (base{' '}
                      <span className="mono">r</span>) is how many digit symbols exist: base 2 uses {'{0,1}'}, base 10
                      uses {'{0..9}'}, base 16 (hex) uses {'{0..9, A..F}'}.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">LSB vs. MSB</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      The rightmost bit is the <strong>Least Significant Bit (LSB)</strong> (weight{' '}
                      <MathFormula tex="2^0 = 1" />). The leftmost bit is the <strong>Most Significant Bit (MSB)</strong>{' '}
                      (weight <MathFormula tex="2^{N-1}" /> for an <MathFormula tex="N" />-bit word).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Nibble, Byte &amp; Word</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      4 bits = 1 <strong>nibble</strong> (exactly 1 hex digit). 8 bits = 1 <strong>byte</strong>.
                      Modern CPUs process 32-bit or 64-bit <strong>words</strong> in a single ALU cycle.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Positional Invariant">
                  Every digit&apos;s true value equals <strong>digit × radix^(position)</strong>, counting positions right-to-left starting at 0.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to Digital Logic! Everything inside a laptop, GPU, or microcontroller starts with one physical
                compromise: voltage wires are noisy, so engineers split the supply range into just two reliable states
                called <strong>0</strong> and <strong>1</strong>.
              </p>
              <p>
                From that choice, <strong>binary (base 2)</strong> falls out naturally. Humans still prefer writing{' '}
                <strong>hexadecimal (base 16)</strong> because <MathFormula tex="16 = 2^4" />, so every single hex digit
                maps cleanly onto exactly 4 binary bits with zero leftover remainder.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-radix-visual',
          title: 'Visualizing Place Value: Bit Weights to Hexadecimal',
          subtitle: 'Reading 101101₂ left-to-right as active switches adding powers of two.',
          tag: 'Visual',
          visual: <PlaceValueSvg />,
          notes: (
            <>
              <p>
                Walk across the diagram from right to left. Position 0 holds weight <strong>1</strong>, position 1 holds{' '}
                <strong>2</strong>, position 2 holds <strong>4</strong>, and each step left doubles the previous weight.
              </p>
              <p>
                Every bit acts like an enable switch for its weight box: blue boxes contain a <code>1</code> and
                contribute their value to the green total bar below, while gray boxes contain a <code>0</code> and stay
                muted. Adding the four active weights gives <code>32 + 8 + 4 + 1 = 45</code>.
              </p>
              <p>
                Notice the bottom-right shortcut: pad the 6-bit pattern with two leading zeros to get{' '}
                <code>0010 1101</code>. The left nibble <code>0010</code> is <code>2</code>; the right nibble{' '}
                <code>1101</code> is <code>8 + 4 + 1 = 13 = D</code>, giving <code>0x2D</code> immediately.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-radix-worked',
          title: 'Worked Example: Convert 197₁₀ to Binary by Repeated Division',
          subtitle: 'Hand-computing an 8-bit unsigned value and double-checking via hex.',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Step-by-Step Division by 2</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Step</th>
                      <th>Division</th>
                      <th>Quotient</th>
                      <th>Remainder (bit)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['1', '197 ÷ 2', '98', '1 (b0 LSB)'],
                      ['2', '98 ÷ 2', '49', '0 (b1)'],
                      ['3', '49 ÷ 2', '24', '1 (b2)'],
                      ['4', '24 ÷ 2', '12', '0 (b3)'],
                      ['5', '12 ÷ 2', '6', '0 (b4)'],
                      ['6', '6 ÷ 2', '3', '0 (b5)'],
                      ['7', '3 ÷ 2', '1', '1 (b6)'],
                      ['8', '1 ÷ 2', '0', '1 (b7 MSB)'],
                    ].map((row) => (
                      <tr key={row[0]}>
                        <td className="mono">{row[0]}</td>
                        <td className="mono">{row[1]}</td>
                        <td className="mono">{row[2]}</td>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <div className="panel-box-title">Read Remainders Bottom-to-Top</div>
                <div className="lab-banner lab-banner--ok" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', justifyContent: 'center' }}>
                  <strong>197₁₀ = 1100 0101₂ = 0xC5</strong>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  <p style={{ margin: '0 0 0.5rem' }}>
                    <strong>Check 1 (Place weights):</strong>{' '}
                    <span className="mono">128 + 64 + 4 + 1 = 197</span> ✓
                  </p>
                  <p style={{ margin: '0 0 0.5rem' }}>
                    <strong>Check 2 (Hex nibbles):</strong>{' '}
                    <span className="mono">1100₂ = 12 = C</span>, <span className="mono">0101₂ = 5</span> →{' '}
                    <span className="mono">12 × 16 + 5 = 192 + 5 = 197</span> ✓
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Why bottom-to-top?</strong> The very first division by 2 peels off the odd/even bit (
                    <MathFormula tex="2^0" />). Each later division shifts the remaining integer right by one position.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever you divide an integer by 2, the remainder is literally its LSB (<span className="mono">b0</span>),
                and the quotient is everything to the left shifted down by one bit. Repeating until the quotient hits 0
                extracts every bit in LSB-to-MSB order — which is why you read the remainder column from the bottom up.
              </p>
              <p>
                Always verify your hand conversion two independent ways: sum the active powers of two, and pack into
                4-bit hex nibbles. In interviews and hardware debugging, checking hex is fast and catches dropped zeros.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-radix-theory-check',
          title: 'Formal Radix Formula, 8-Bit Inspector & Quick Check',
          subtitle: 'General base-r polynomial and unsigned range bounds.',
          tag: 'Formal + Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <MathFormula
                  display
                  tex="V = \sum_{i=0}^{N-1} d_i \, r^i, \quad 0 \le d_i < r, \qquad \text{Unsigned range: } [0,\, 2^N - 1]"
                />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  Where <MathFormula tex="N" /> = bit width, <MathFormula tex="r" /> = radix (base), and{' '}
                  <MathFormula tex="d_i" /> = digit at position <MathFormula tex="i" />.
                </div>
              </div>
              <BitField
                title="8-Bit Unsigned Word (0xC5 = 197₁₀)"
                wordWidthLabel="8-bit byte"
                segments={[
                  { id: 'b7', bits: '7', name: 'b7', value: '1', tone: 'accent', description: 'MSB: contributes 2^7 = 128.', hardwareEffect: 'In signed two\'s complement this bit carries negative weight -128.' },
                  { id: 'b6', bits: '6', name: 'b6', value: '1', tone: 'accent', description: 'Contributes 2^6 = 64.' },
                  { id: 'b5', bits: '5', name: 'b5', value: '0', tone: 'default', description: 'Contributes 0 (weight 32).' },
                  { id: 'b4', bits: '4', name: 'b4', value: '0', tone: 'default', description: 'Contributes 0 (weight 16).' },
                  { id: 'b3', bits: '3', name: 'b3', value: '0', tone: 'default', description: 'Contributes 0 (weight 8).' },
                  { id: 'b2', bits: '2', name: 'b2', value: '1', tone: 'teal', description: 'Contributes 2^2 = 4.' },
                  { id: 'b1', bits: '1', name: 'b1', value: '0', tone: 'default', description: 'Contributes 0 (weight 2).' },
                  { id: 'b0', bits: '0', name: 'b0', value: '1', tone: 'ok', description: 'LSB: contributes 2^0 = 1 (parity / oddness flag).' },
                ]}
              />
              <CheckQuestion
                prompt="How many bits are needed to represent the unsigned integer 1,000,000 (one million)?"
                options={[
                  { id: 'a', label: '19 bits', detail: '2^19 - 1 = 524,287' },
                  { id: 'b', label: '20 bits', detail: '2^20 - 1 = 1,048,575' },
                  { id: 'c', label: '16 bits', detail: '2^16 - 1 = 65,535' },
                  { id: 'd', label: '24 bits', detail: '2^24 - 1 = 16,777,215 (more than minimum)' },
                ]}
                correctId="b"
                explanation="The minimum width is ceil(log2(1,000,000 + 1)) = 20 bits because 2^19 = 524,288 falls short while 2^20 - 1 = 1,048,575 covers 1,000,000."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the quick rule of thumb every systems engineer memorizes: <MathFormula tex="2^{10} = 1024 \approx 10^3" />,{' '}
                <MathFormula tex="2^{20} \approx 10^6" />, and <MathFormula tex="2^{30} \approx 10^9" />. That mental map
                lets you size address buses, counters, and FIFO pointers in seconds without a calculator.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'twos-complement-modular-arithmetic',
      number: '1.1.2',
      title: 'Two\'s Complement & Modular Arithmetic',
      depth: 'mechanism',
      summary:
        'Why naive sign-magnitude complicates hardware, how two\'s complement uses mod-2^N wraparound for unified signed/unsigned addition, and exact negation proofs.',
      terms: ['two\'s complement', 'sign-magnitude', 'one\'s complement', 'sign extension', 'modular arithmetic'],
      slides: [
        {
          id: 'dl01-tc-problem',
          title: 'Why Naive Negative Numbers Break Simple Adders',
          subtitle: 'Comparing Sign-Magnitude, One\'s Complement, and Two\'s Complement.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="panel-box-title">Sign-Magnitude</div>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Reserve the MSB as a sign flag (<code>0 = +</code>, <code>1 = −</code>) and keep the remaining bits as
                  positive magnitude.
                </p>
                <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.78rem' }}>
                  <strong>Fatal flaws:</strong> Two zeros (<code>0000</code> and <code>1000</code>), plus add/sub needs a
                  magnitude comparator and sign-routing muxes.
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">One&apos;s Complement</div>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Negate a number by flipping every bit (<code>~x</code>). Used historically in PDP-1 and Internet
                  checksums.
                </p>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.78rem' }}>
                  <strong>Still awkward:</strong> Two zeros (<code>0000</code> and <code>1111</code>) and an
                  end-around carry wire must loop back into the adder.
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Two&apos;s Complement</div>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Give the MSB a <strong>negative weight</strong> <MathFormula tex="-2^{N-1}" />. All other bits keep
                  positive weights <MathFormula tex="+2^i" />.
                </p>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.78rem' }}>
                  <strong>Winner in silicon:</strong> Exactly one zero, zero end-around carry, and identical adder
                  hardware for signed &amp; unsigned!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                If you invent negative binary numbers from scratch, sign-magnitude feels obvious — just put a minus
                sign in the top bit! But hardware designers pay dearly for it: <code>+5 + (-3)</code> becomes a
                comparison and subtraction instead of a single addition, and testing <code>x == 0</code> must check two
                bit patterns.
              </p>
              <p>
                Two&apos;s complement solves both problems cleanly with a single twist: the MSB carries weight{' '}
                <MathFormula tex="-2^{N-1}" /> instead of <MathFormula tex="+2^{N-1}" />. (Note: IEEE 754 floating-point
                significands still use sign-magnitude because they multiply/compare magnitudes separately.)
              </p>
            </>
          ),
        },
        {
          id: 'dl01-tc-wheel',
          title: 'The Mod-2^N Number Wheel',
          subtitle: 'Every addition simply walks clockwise around a circle of 2^N states.',
          tag: 'Visual',
          visual: <TwosComplementWheelSvg />,
          notes: (
            <>
              <p>
                Think of an <code>N</code>-bit register like a car odometer that wraps around at <MathFormula tex="2^N" />.
                The left wheel shows all 16 values of a 4-bit register. Blue dots are non-negative (<code>0..+7</code>),
                purple dots are negative (<code>-8..-1</code>), and the green dot at 12 o&apos;clock is the unique zero.
              </p>
              <p>
                Try adding <code>+3</code> and <code>-5</code>: start at <code>+3</code> (0011) and walk clockwise by{' '}
                <code>11</code> steps (since <code>-5 ≡ 11 mod 16</code>, pattern <code>1011</code>). You land on{' '}
                <code>14 = 1110₂ = -2</code>! The adder does not even know the inputs are signed.
              </p>
              <p>
                The only danger is crossing the red dashed seam between <code>+7</code> and <code>-8</code> (signed
                overflow, detected by flag <code>V</code> in Chapter 4).
              </p>
            </>
          ),
        },
        {
          id: 'dl01-tc-worked',
          title: 'Worked Example: Negate 13 and Compute (-13) + 21 in 8 Bits',
          subtitle: 'Two methods that always agree: flip-and-add-1, and MSB negative weight.',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Step 1: Encode -13 in 8-Bit Two&apos;s Complement</div>
                <table className="state-trace-table">
                  <tbody>
                    <tr>
                      <td className="mono">+13</td>
                      <td className="mono">0000 1101</td>
                      <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>8 + 4 + 1</td>
                    </tr>
                    <tr>
                      <td className="mono">~(+13)</td>
                      <td className="mono">1111 0010</td>
                      <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Invert every bit</td>
                    </tr>
                    <tr className="state-trace-row changed">
                      <td className="mono">~(+13) + 1</td>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>1111 0011</td>
                      <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>-128 + 64 + 32 + 16 + 2 + 1 = -13 ✓</td>
                    </tr>
                  </tbody>
                </table>
                <div style={{ marginTop: '0.55rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>Shortcut:</strong> Copy from right up to and including the first <code>1</code> (here just{' '}
                  <code>1</code>), then invert every bit to its left!
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Step 2: Add (-13) + (+21) and Drop Carry-Out</div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '0.75rem',
                    borderRadius: 6,
                    background: 'var(--bg-code)',
                    border: '1px solid var(--border)',
                    fontSize: '0.84rem',
                    lineHeight: 1.7,
                  }}
                >
{`  carry:  1111 0010
   -13 :  1111 0011   (0xF3)
 + +21 :  0001 0101   (0x15)
 --------------------
 sum   : [1] 0000 1000  (0x08 = +8)
          ^
          discarded mod-256 carry (C = 1, V = 0)`}
                </pre>
                <div style={{ marginTop: '0.55rem', fontSize: '0.8rem', color: 'var(--ok)', fontWeight: 600 }}>
                  Result is +8 with NO signed overflow (inputs had opposite signs!).
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the 9th bit (the carry-out <code>1</code>) is discarded in two&apos;s complement
                arithmetic. Because we added a negative number (<code>-13</code>) and a positive number (<code>+21</code>),
                it is mathematically impossible for the result to leave the <code>[-128, +127]</code> range, so{' '}
                <code>C = 1</code> is completely harmless — it just means the wraparound crossed zero going clockwise.
              </p>
              <p>
                Also remember <strong>sign extension</strong> when widening a value: to turn 8-bit <code>-13</code>{' '}
                (<code>1111 0011</code>) into 16 bits, copy the MSB (<code>1</code>) into all upper bits →{' '}
                <code>1111 1111 1111 0011</code> (<code>0xFFF3</code>). Zero-extending it would falsely turn{' '}
                <code>-13</code> into <code>+243</code>!
              </p>
            </>
          ),
        },
        {
          id: 'dl01-tc-derivation-check',
          title: 'Formal Proof of ~x + 1 = -x & Asymmetric Edge Case',
          subtitle: 'Why negating -128 in 8 bits returns -128 (overflow!).',
          tag: 'Proof + Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Why Bitwise NOT Plus One Equals Arithmetic Negation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Complement identity',
                    tex: 'x + \\bar{x} = \\underbrace{111\\ldots 1_2}_{N\\text{ bits}} = 2^N - 1',
                    note: 'Every bit position has exactly one 1 and one 0, so x + ~x sums to all 1s.',
                  },
                  {
                    label: 'Add 1 to both sides',
                    tex: 'x + (\\bar{x} + 1) = 2^N \\equiv 0 \\pmod{2^N}',
                    note: 'Mod 2^N drops the carry out of bit N-1, turning the RHS into 0.',
                  },
                  {
                    label: 'Additive inverse',
                    tex: '-x \\equiv \\bar{x} + 1 \\pmod{2^N}',
                    note: 'Therefore ~x + 1 is the unique N-bit additive inverse of x, except at INT_MIN where -INT_MIN overflows!',
                  },
                ]}
              />
              <CheckQuestion
                prompt="What is the 8-bit two's complement result of negating INT8_MIN (1000 0000 = -128) via (~x) + 1?"
                options={[
                  { id: 'a', label: '+128 (fits cleanly in 8 bits)' },
                  { id: 'b', label: '+127 (saturates automatically)' },
                  { id: 'c', label: '0000 0000 (0)' },
                  { id: 'd', label: '1000 0000 (-128 again, with signed overflow V=1)', detail: '~(1000 0000) + 1 = 0111 1111 + 1 = 1000 0000' },
                ]}
                correctId="d"
                explanation="Because +128 is outside [-128, +127], 0111 1111 + 1 wraps back to 1000 0000 (-128) and raises signed overflow. This is the classic abs(INT_MIN) bug in C!"
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the three lines of the derivation: it is one of the cleanest proofs in computer engineering.
                Adding any bit vector to its bitwise inverse fills every column with <code>1</code>, giving{' '}
                <MathFormula tex="2^N - 1" />. Adding 1 rolls the odometer back to zero.
              </p>
              <p>
                Because zero takes one slot out of the non-negative half, the range is asymmetric:{' '}
                <MathFormula tex="[-2^{N-1},\; 2^{N-1}-1]" />. Negating <code>INT_MIN</code> yields{' '}
                <code>INT_MIN</code> itself — which is why safe C/Rust code checks for <code>INT_MIN</code> before
                calling <code>abs()</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bcd-gray-fixed-point',
      number: '1.1.3',
      title: 'BCD, Gray Codes & Fixed-Point Representation',
      depth: 'mechanism',
      summary:
        'Packing decimal digits cleanly for finance/displays, guaranteeing single-bit rotary transitions with Gray codes, and representing fractional numbers without an FPU.',
      terms: ['BCD', 'Gray code', 'Hamming distance', 'fixed-point', 'Qm.n', 'clock-domain crossing'],
      slides: [
        {
          id: 'dl01-codes-primer',
          title: 'When Pure Binary Is the Wrong Code',
          subtitle: 'Three real engineering problems solved by specialized bit encodings.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="panel-box-title">BCD (Binary-Coded Decimal)</div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Encodes each decimal digit <code>0–9</code> in its own 4-bit nibble. Codes <code>1010–1111</code>{' '}
                  (10–15) are <strong>unused (don&apos;t-cares)</strong>. Eliminates binary rounding errors like{' '}
                  <code>0.1 + 0.2 = 0.30000000000000004</code> in financial ledgers and drives 7-segment displays directly.
                </p>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Gray Code (Unit-Distance)</div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Consecutive numbers differ in <strong>exactly 1 bit</strong> (Hamming distance 1), including wrap-around
                  from max back to 0. Critical for optical rotary encoders and asynchronous <strong>FIFO pointers</strong>{' '}
                  crossing clock domains!
                </p>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Fixed-Point (Qm.n)</div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  A standard integer whose binary point is frozen <span className="mono">n</span> bits from the right.
                  Uses ordinary cheap integer adders/multipliers in DSPs, audio codecs, and quantized AI accelerators
                  without paying for floating-point exponent logic.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pure binary is optimal for storage density and ALU arithmetic, but it has three blind spots: base-10
                fractions like <code>$0.10</code> repeat forever in base 2, counting from <code>0111 → 1000</code> flips
                four bits at once (dangerous across async clock edges), and integers alone cannot hold <code>3.625</code>.
              </p>
              <p>
                BCD, Gray code, and Qm.n fixed-point are the three workhorse encodings that bridge those gaps.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-codes-visual',
          title: 'Gray Code Adjacency & Q4.4 Fixed-Point Anatomy',
          subtitle: 'Notice row 3 → 4 where binary flips 3 bits while Gray flips just 1.',
          tag: 'Visual',
          visual: <GrayAndFixedPointSvg />,
          notes: (
            <>
              <p>
                Look at the highlighted amber row (decimal 3 to 4) in the left table. Pure binary transitions from{' '}
                <code>011</code> to <code>100</code> — all three bits change simultaneously! If one sensor or flip-flop
                wire is 10 ps slower than another, the receiver briefly samples garbage like <code>000</code> or{' '}
                <code>111</code>. Gray code transitions from <code>010</code> to <code>110</code>: only bit 2 changes,
                so a skewed sample can only read the old value (3) or the new value (4) — never garbage.
              </p>
              <p>
                On the right, <strong>Q4.4</strong> places an imaginary binary point (red dot) between bits 4 and 3.
                The chip stores the plain 8-bit integer <code>00111010₂ = 58</code>; software and hardware simply agree
                the value is scaled by <MathFormula tex="2^{-4} = 1/16" />, giving <code>58 / 16 = 3.625</code>.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-codes-worked',
          title: 'Worked Example: Convert 1101₂ Between Binary & Gray, and Add BCD 58 + 27',
          subtitle: 'Hand calculations showing XOR conversion and BCD "+6" decimal correction.',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Binary ↔ Gray (b = 1101₂ = 13)</div>
                <div style={{ fontSize: '0.83rem', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                  <div><strong>Binary → Gray:</strong> <span className="mono">g = b ^ (b &gt;&gt; 1)</span></div>
                  <pre className="mono" style={{ margin: '0.35rem 0', padding: '0.55rem', background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)' }}>
{`    b      = 1 1 0 1
  b >> 1   = 0 1 1 0
  ------------------ XOR
    g      = 1 0 1 1  (Gray code for 13)`}
                  </pre>
                  <div><strong>Gray → Binary:</strong> MSB stays, chain XOR downward</div>
                  <div className="mono" style={{ marginTop: '0.25rem', fontSize: '0.8rem' }}>
                    b3 = g3 = <strong>1</strong><br />
                    b2 = b3 ⊕ g2 = 1 ⊕ 0 = <strong>1</strong><br />
                    b1 = b2 ⊕ g1 = 1 ⊕ 1 = <strong>0</strong><br />
                    b0 = b1 ⊕ g0 = 0 ⊕ 1 = <strong>1</strong> → <strong>1101₂</strong> ✓
                  </div>
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Packed BCD Addition: 58 + 27 = 85</div>
                <pre className="mono" style={{ margin: 0, padding: '0.65rem', background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)', fontSize: '0.81rem', lineHeight: 1.7 }}>
{`     58  =  0101  1000
  +  27  =  0010  0111
  --------------------
  raw    =  0111  1111   (right nibble = 15 > 9!)
  +6 fix =  0000  0110   (skip 6 illegal codes 10..15)
  --------------------
  carry  =        (1)→ to tens nibble
  result =  1000  0101   = 8  5  (BCD 85!) ✓`}
                </pre>
                <div style={{ marginTop: '0.45rem', fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                  Whenever a nibble sum exceeds <code>9</code> (or produces a carry-out), add <code>0110₂ (+6)</code> to
                  skip the 6 unused hex codes (<code>A–F</code>) and forward the decimal carry to the next digit.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the hardware asymmetry of Gray codes: <strong>Binary-to-Gray</strong> is fast and parallel (a
                single row of XOR gates with depth 1!), whereas <strong>Gray-to-Binary</strong> is a prefix-XOR chain
                with depth <MathFormula tex="O(\log N)" /> using a tree (or <MathFormula tex="O(N)" /> naively).
              </p>
              <p>
                In BCD addition, why add <code>6</code>? Because a 4-bit nibble counts modulo 16, not modulo 10.
                Adding <code>16 − 10 = 6</code> jumps cleanly over the six forbidden states (<code>1010..1111</code>) and
                forces a carry into the next decimal place.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-codes-check',
          title: 'Key Formulas, Async FIFO Invariant & Retrieval Check',
          subtitle: 'Verify Gray code intuition before moving to CMOS transistors.',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="production" title="Real-World Silicon Rule: Multi-Bit Clock Domain Crossing">
                Never synchronize a raw binary counter across two asynchronous clock domains with two-stage flip-flops.
                Convert the pointer to <strong>Gray code</strong> in the source clock domain first, register it, cross the
                2-FF synchronizer, and decode back to binary only in the destination clock domain.
              </Callout>
              <CheckQuestion
                prompt="A 3-bit asynchronous FIFO pointer transitions from count 3 (binary 011) to count 4 (binary 100) using Gray code. If the destination clock samples mid-transition, which values can it possibly capture?"
                options={[
                  { id: 'a', label: 'Only 010 (3) or 110 (4)', detail: 'Only bit 2 flips, so either the old or new valid count is read' },
                  { id: 'b', label: '000 (0), 011 (3), 100 (4), or 111 (7)', detail: 'That happens with raw binary, not Gray code' },
                  { id: 'c', label: 'Only 000 (0) due to metastability clearing' },
                  { id: 'd', label: 'Any of the 8 states with equal probability' },
                ]}
                correctId="a"
                explanation="In 3-bit Gray code, 3 is 010 and 4 is 110. Because only one bit changes, even if that single bit resolves late (metastability resolved to 0 or 1), the sampled vector can only be 010 (old) or 110 (new) — never a bogus jump."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                That single property — a worst-case timing race can only yield the <strong>old</strong> pointer or the{' '}
                <strong>new</strong> pointer — makes asynchronous FIFOs provably safe against catastrophic pointer
                corruption (and conservative by at most 1 entry on full/empty flags).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
