import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, MetricChart } from '@/primitives';

function MuxShannonSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="4-to-1 multiplexer implementing 3-variable function F(A,B,C) = Σm(1,2,6,7) by folding variable C into the data inputs"
    >
      {/* Left: folded truth table */}
      <rect x="20" y="18" width="290" height="214" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="165" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">F(A,B,C) = Σm(1, 2, 6, 7)</text>
      <text x="72" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">A B</text>
      <text x="136" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">C=0</text>
      <text x="190" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">C=1</text>
      <text x="260" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">MUX Input</text>
      {[
        { ab: '0 0', c0: '0 (m0)', c1: '1 (m1)', mux: 'I0 = C', tone: 'var(--accent)' },
        { ab: '0 1', c0: '1 (m2)', c1: '0 (m3)', mux: "I1 = C'", tone: 'var(--purple)' },
        { ab: '1 0', c0: '0 (m4)', c1: '0 (m5)', mux: 'I2 = 0', tone: 'var(--text-muted)' },
        { ab: '1 1', c0: '1 (m6)', c1: '1 (m7)', mux: 'I3 = 1', tone: 'var(--ok)' },
      ].map((r, i) => {
        const y = 100 + i * 33;
        return (
          <g key={r.ab}>
            <rect x="30" y={y - 18} width="270" height="27" rx="5" fill="var(--bg-subtle)" />
            <text x="72" y={y} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">{r.ab}</text>
            <text x="136" y={y} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{r.c0}</text>
            <text x="190" y={y} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{r.c1}</text>
            <text x="260" y={y} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>{r.mux}</text>
          </g>
        );
      })}

      {/* Right: 4:1 MUX trapezoid */}
      <polygon points="480,36 590,74 590,176 480,214" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="535" y="120" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--accent)">4 : 1</text>
      <text x="535" y="138" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">MUX</text>

      {[
        { lbl: 'C', port: 'I0', y: 66, color: 'var(--accent)' },
        { lbl: "C'", port: 'I1', y: 105, color: 'var(--purple)' },
        { lbl: '0 (GND)', port: 'I2', y: 145, color: 'var(--text-muted)' },
        { lbl: '1 (VDD)', port: 'I3', y: 184, color: 'var(--ok)' },
      ].map((p) => (
        <g key={p.port}>
          <line x1="420" y1={p.y} x2="480" y2={p.y} stroke={p.color} strokeWidth="2" />
          <text x="412" y={p.y + 4} textAnchor="end" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill={p.color}>{p.lbl}</text>
          <text x="490" y={p.y + 4} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">{p.port}</text>
        </g>
      ))}
      {/* Select lines */}
      <line x1="518" y1="201" x2="518" y2="232" stroke="var(--purple)" strokeWidth="2" />
      <line x1="552" y1="189" x2="552" y2="232" stroke="var(--purple)" strokeWidth="2" />
      <text x="518" y="246" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">A (S1)</text>
      <text x="558" y="246" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">B (S0)</text>
      {/* Output */}
      <line x1="590" y1="125" x2="670" y2="125" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="680" y="129" fontSize="12.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)">F(A,B,C)</text>
    </svg>
  );
}

function DecoderEncoderSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between 2-to-4 binary decoder (one-hot output) and 4-to-2 priority encoder (highest-index binary code + Valid bit)"
    >
      {/* Left: 2:4 Decoder */}
      <rect x="20" y="16" width="340" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="190" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">2 : 4 Decoder (Binary → One-Hot)</text>
      <rect x="130" y="62" width="110" height="118" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="185" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">2:4</text>
      <text x="185" y="131" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">DEC</text>
      <line x1="68" y1="90" x2="130" y2="90" stroke="var(--text)" strokeWidth="2" />
      <line x1="68" y1="120" x2="130" y2="120" stroke="var(--text)" strokeWidth="2" />
      <line x1="68" y1="158" x2="130" y2="158" stroke="var(--purple)" strokeWidth="2" />
      <text x="60" y="94" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">A1=1</text>
      <text x="60" y="124" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">A0=0</text>
      <text x="60" y="162" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">EN=1</text>
      {[
        { lbl: 'Y0 = 0', y: 78, on: false },
        { lbl: 'Y1 = 0', y: 106, on: false },
        { lbl: 'Y2 = 1', y: 134, on: true },
        { lbl: 'Y3 = 0', y: 162, on: false },
      ].map((o) => (
        <g key={o.lbl}>
          <line x1="240" y1={o.y} x2="278" y2={o.y} stroke={o.on ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth={o.on ? 2.6 : 1.6} />
          <text x="285" y={o.y + 4} fontSize="10.5" fontWeight={o.on ? 800 : 500} fontFamily="var(--font-mono)" fill={o.on ? 'var(--ok)' : 'var(--text-faint)'}>{o.lbl}</text>
        </g>
      ))}
      <text x="190" y="195" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Drives wordlines in SRAM/DRAM &amp; memory-mapped chip selects</text>

      {/* Right: 4:2 Priority Encoder */}
      <rect x="400" y="16" width="340" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="570" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">4 : 2 Priority Encoder (Highest 1 Wins)</text>
      <rect x="515" y="62" width="110" height="118" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="570" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">PRIO</text>
      <text x="570" y="131" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">ENC</text>
      {[
        { lbl: 'I3 = 0', y: 78, active: false },
        { lbl: 'I2 = 1 ★', y: 106, active: true },
        { lbl: 'I1 = 1', y: 134, active: false },
        { lbl: 'I0 = 0', y: 162, active: false },
      ].map((i) => (
        <g key={i.lbl}>
          <line x1="468" y1={i.y} x2="515" y2={i.y} stroke={i.active ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth={i.active ? 2.6 : 1.6} />
          <text x="462" y={i.y + 4} textAnchor="end" fontSize="10.2" fontWeight={i.active ? 800 : 500} fontFamily="var(--font-mono)" fill={i.active ? 'var(--ok)' : 'var(--text-muted)'}>{i.lbl}</text>
        </g>
      ))}
      <line x1="625" y1="88" x2="665" y2="88" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="625" y1="120" x2="665" y2="120" stroke="var(--text-muted)" strokeWidth="1.8" />
      <line x1="625" y1="154" x2="665" y2="154" stroke="var(--purple)" strokeWidth="2.2" />
      <text x="672" y="92" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Y1 = 1</text>
      <text x="672" y="124" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Y0 = 0</text>
      <text x="672" y="158" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Valid = 1</text>
      <text x="570" y="195" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Powers interrupt controllers (PLIC/APIC) &amp; CLZ / LZCNT</text>
    </svg>
  );
}

function BarrelShifterSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Logarithmic 4-bit right barrel shifter built from two stages of 2:1 multiplexers (shift by 2 and shift by 1)"
    >
      <text x="380" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Logarithmic Barrel Shifter (Logical Right Shift in log₂N Stages — Example: 1011 &gt;&gt; 3 = 0001)
      </text>
      {/* Stage headers */}
      <rect x="200" y="42" width="170" height="24" rx="5" fill="var(--accent-soft)" />
      <text x="285" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Stage 1: Shift by 2 (shamt[1]=1)</text>
      <rect x="440" y="42" width="170" height="24" rx="5" fill="var(--purple-soft)" />
      <text x="525" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">Stage 2: Shift by 1 (shamt[0]=1)</text>

      {/* Wires and values */}
      {[
        { lbl: 'x3 = 1', s1: '0', s2: '0', out: 'y3 = 0', y: 92 },
        { lbl: 'x2 = 0', s1: '0', s2: '0', out: 'y2 = 0', y: 128 },
        { lbl: 'x1 = 1', s1: '1 (x3)', s2: '0', out: 'y1 = 0', y: 164 },
        { lbl: 'x0 = 1', s1: '0 (x2)', s2: '1 (x3)', out: 'y0 = 1', y: 200 },
      ].map((row, idx) => (
        <g key={row.lbl}>
          <text x="110" y={row.y + 4} textAnchor="end" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{row.lbl}</text>
          <line x1="120" y1={row.y} x2="230" y2={row.y} stroke="var(--text-muted)" strokeWidth="1.8" />
          {/* Stage 1 MUX */}
          <rect x="230" y={row.y - 14} width="110" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="285" y={row.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">{row.s1}</text>
          <line x1="340" y1={row.y} x2="470" y2={row.y} stroke="var(--text-muted)" strokeWidth="1.8" />
          {/* Stage 2 MUX */}
          <rect x="470" y={row.y - 14} width="110" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
          <text x="525" y={row.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">{row.s2}</text>
          <line x1="580" y1={row.y} x2="646" y2={row.y} stroke={idx === 3 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth={idx === 3 ? 2.4 : 1.6} />
          <text x="656" y={row.y + 4} fontSize="11.5" fontWeight={idx === 3 ? 800 : 600} fontFamily="var(--font-mono)" fill={idx === 3 ? 'var(--ok)' : 'var(--text-secondary)'}>{row.out}</text>
        </g>
      ))}
      {/* Diagonal shift indicators */}
      <line x1="150" y1="92" x2="230" y2="164" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="390" y1="164" x2="470" y2="200" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 3" />
    </svg>
  );
}

const PRIO_ENC_CODE = `// 4:2 Priority Encoder equations (I3 highest priority, I0 lowest)
// Returns Y1, Y0 (index of highest asserted bit) and Valid (any bit set)
void priority_enc4(uint8_t I, uint8_t *Y1, uint8_t *Y0, uint8_t *Valid) {
    uint8_t i0 = (I >> 0) & 1;
    uint8_t i1 = (I >> 1) & 1;
    uint8_t i2 = (I >> 2) & 1;
    uint8_t i3 = (I >> 3) & 1;

    *Y1    = i3 | i2;              // High half wins if either bit 3 or 2 is 1
    *Y0    = i3 | ((~i2 & 1) & i1);// Bit 0 is 1 for I3, or for I1 only if I2==0
    *Valid = i3 | i2 | i1 | i0;    // Distinguishes "I0 active" from "all zeros"!
}`;

export const combinationalBlocksTopic: Topic = {
  id: 'combinational-building-blocks',
  number: '3.1',
  title: 'Combinational Building Blocks & Shannon Expansion',
  summary:
    'Multiplexers as universal logic blocks via Shannon expansion, decoders and priority encoders, logarithmic barrel shifters, and tree magnitude comparators.',
  status: 'ready',
  sections: [
    {
      id: 'mux-shannon-expansion',
      number: '3.1.1',
      title: 'MUXes & Shannon\'s Expansion Theorem',
      depth: 'concept',
      summary:
        'Using multiplexers not just as data selectors, but as programmable lookup tables that implement any Boolean function directly.',
      terms: ['MUX', 'select line', 'Shannon expansion', 'cofactor', 'FPGA LUT'],
      slides: [
        {
          id: 'dl03-mux-primer',
          title: 'The Swiss Army Knife of Hardware: Multiplexers',
          subtitle: 'One simple selector switch powers CPUs, routers, and every FPGA on Earth.',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner" style={{ fontSize: '0.88rem' }}>
                <strong>What is a MUX?</strong> A <strong>2^k : 1 Multiplexer</strong> has <span className="mono">2^k</span>{' '}
                data inputs, <span className="mono">k</span> select bits, and 1 output. The select bits act like an
                index choosing which data input flows straight to the output:{' '}
                <span className="mono">Y = S&apos;·I0 + S·I1</span> (for a 2:1 MUX).
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Shannon&apos;s Expansion Theorem (1949)</div>
                  <MathFormula
                    display
                    tex="F(x_1, x_2, \ldots, x_n) = \bar{x}_1 \cdot \underbrace{F(0, x_2, \ldots, x_n)}_{\text{cofactor } F|_{\bar{x}_1}} \;+\; x_1 \cdot \underbrace{F(1, x_2, \ldots, x_n)}_{\text{cofactor } F|_{x_1}}"
                  />
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                    Splitting on <span className="mono">x_1</span> creates a <strong>2:1 MUX</strong> whose select pin
                    is <span className="mono">x_1</span> and whose two inputs are smaller <span className="mono">(n−1)</span>-variable
                    sub-functions!
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Direct Link to Modern FPGAs (AMD/Xilinx & Intel Altera)">
                  An FPGA <strong>6-LUT</strong> is literally a <strong>64:1 MUX tree</strong> whose 64 data inputs come
                  from SRAM configuration bits! Shannon expansion guarantees it can realize <em>any</em> 6-variable
                  Boolean function without rewiring a single metal trace.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the beauty of Shannon&apos;s Expansion Theorem: you can implement <strong>any</strong>{' '}
                <span className="mono">n</span>-variable function using a smaller <span className="mono">2^(n−1) : 1</span>{' '}
                MUX — half the size of a full truth table! — by feeding <code>0</code>, <code>1</code>, <code>x_n</code>,
                or <code>x_n&apos;</code> into each data pin.
              </p>
            </>
          ),
        },
        {
          id: 'dl03-mux-visual',
          title: 'Worked Example: Implement F(A,B,C) = Σm(1,2,6,7) on One 4:1 MUX',
          subtitle: 'Folding the LSB variable C into the data pins saves half the multiplexer!',
          tag: 'Visual + Example',
          visual: <MuxShannonSvg />,
          notes: (
            <>
              <p>
                Pair the truth table rows by <code>(A,B)</code> so each pair compares <code>C=0</code> against{' '}
                <code>C=1</code>:
              </p>
              <ul>
                <li><code>AB=00</code>: output is <code>0</code> when <code>C=0</code>, <code>1</code> when <code>C=1</code> → matches <strong>C</strong>.</li>
                <li><code>AB=01</code>: output is <code>1</code> when <code>C=0</code>, <code>0</code> when <code>C=1</code> → matches <strong>C&apos;</strong>.</li>
                <li><code>AB=10</code>: output is <code>0</code> for both → wire straight to <strong>0 (GND)</strong>.</li>
                <li><code>AB=11</code>: output is <code>1</code> for both → wire straight to <strong>1 (V_DD)</strong>.</li>
              </ul>
              <p>
                Four trivial pins and zero extra AND/OR gates — just one inverter for <code>C&apos;</code>!
              </p>
            </>
          ),
        },
        {
          id: 'dl03-mux-check',
          title: 'Quick Check: Folding a Variable Into a MUX',
          subtitle: 'Test your speed applying Shannon folding.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You want to implement a 4-variable function F(A,B,C,D) using a single 8:1 MUX (select lines A, B, C) plus at most one inverter for D'. When (A,B,C) = 101, m10 = 1 and m11 = 1. What connects to data input I5?"
              options={[
                { id: 'a', label: 'D' },
                { id: 'b', label: "D'" },
                { id: 'c', label: '0 (GND)' },
                { id: 'd', label: '1 (V_DD)', detail: 'F is 1 whether D=0 (m10) or D=1 (m11)!' },
              ]}
              correctId="d"
              explanation="For (A,B,C) = 101, minterm m10 is 1010 (D=0) and minterm m11 is 1011 (D=1). Since F = 1 for both values of D, input I5 connects directly to logic 1 (V_DD)."
            />
          ),
          notes: (
            <>
              <p>
                And if neither m10 nor m11 were set, I5 would be <code>0</code>; only m11 → <code>D</code>; only m10 →{' '}
                <code>D&apos;</code>. Those four cases cover 100% of possibilities!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'decoders-priority-encoders',
      number: '3.1.2',
      title: 'Decoders, Priority Encoders & Active-Low Signaling',
      depth: 'mechanism',
      summary:
        'Converting between compact binary indices and one-hot control lines, cascading decoders with Enable pins, and breaking ties deterministically.',
      terms: ['decoder', 'one-hot', 'priority encoder', 'valid bit', 'active-low'],
      slides: [
        {
          id: 'dl03-dec-visual',
          title: 'Decoders vs. Priority Encoders: Inverse Partners',
          subtitle: 'One fans a binary address out to a single line; the other compresses requests back down.',
          tag: 'Visual',
          visual: <DecoderEncoderSvg />,
          notes: (
            <>
              <p>
                A <strong>k : 2^k Decoder</strong> asserts <em>exactly one</em> output line corresponding to the binary
                address (when <code>EN=1</code>). Notice that each output is literally one canonical minterm! In memory
                chips, a decoder selects which single row wordline wakes up.
              </p>
              <p>
                A <strong>Priority Encoder</strong> solves the reverse problem when multiple inputs may be <code>1</code>{' '}
                at the same time (like two devices firing interrupt requests together!). Here both <code>I2=1</code> and{' '}
                <code>I1=1</code>, so the encoder picks the <strong>highest-priority index (2 → binary 10)</strong> and
                sets <code>Valid = 1</code> so the CPU knows <code>00</code> means &ldquo;IRQ 0 firing&rdquo; rather than
                &ldquo;no interrupt at all!&rdquo;
              </p>
            </>
          ),
        },
        {
          id: 'dl03-enc-code',
          title: 'Worked Equations: 4:2 Priority Encoder in C-Style Gate Logic',
          subtitle: 'Why I0 never even appears in Y1 or Y0 — only in Valid!',
          tag: 'Equations',
          visual: (
            <CodeWalkthrough
              title="4:2 Priority Encoder Boolean Equations"
              filename="prio_enc4.c"
              language="c"
              code={PRIO_ENC_CODE}
              steps={[
                {
                  title: 'Highest bit wins unconditionally',
                  lines: [9],
                  tag: 'Y1',
                  explanation: 'If I3=1 or I2=1, the winning index is 3 (11) or 2 (10) — so Y1 is simply I3 | I2 regardless of I1 and I0.',
                },
                {
                  title: 'Masking lower bits for Y0',
                  lines: [10],
                  tag: 'Y0',
                  explanation: 'If I3=1, Y0=1. Otherwise I1 can only set Y0=1 if I2 is NOT asserted (~I2 & I1). That single gate enforces priority!',
                },
                {
                  title: 'Disambiguating all-zero input',
                  lines: [11],
                  tag: 'Valid',
                  explanation: 'Without Valid, I=0000 and I=0001 both produce Y1Y0=00! Valid=OR(all inputs) resolves that ambiguity.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly a decoder + OR gate can implement <em>any</em> Boolean function too: simply OR
                together the minterm pins of a k:2^k decoder! That is the exact mental model behind classic PLAs and
                ROM lookup tables.
              </p>
              <p>
                To expand a smaller decoder into a larger one (e.g. building a <strong>3:8 decoder</strong> from two{' '}
                <strong>2:4 decoders</strong>), feed the MSB <code>A2</code> straight to the upper decoder&apos;s{' '}
                <code>EN</code> and inverted <code>A2&apos;</code> to the lower decoder&apos;s <code>EN</code>!
              </p>
            </>
          ),
        },
        {
          id: 'dl03-enc-check',
          title: 'Quick Check: Expanding Decoders & Active-Low Outputs',
          subtitle: 'Check how Enable pins cascade cleanly.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does every real-world priority encoder include a dedicated Valid (or GS = Group Select) output pin?"
              options={[
                { id: 'a', label: 'To speed up the critical path by caching the MSB' },
                { id: 'b', label: 'To distinguish "only lowest input I0 is active (code 00)" from "no input is active at all"', detail: 'Both otherwise drive Y1Y0 = 00!' },
                { id: 'c', label: 'To eliminate Static-1 hazards on Y0' },
                { id: 'd', label: 'To convert the binary code into Gray code' },
              ]}
              correctId="b"
              explanation="When I = 0001, the encoded index is 00. When I = 0000 (idle), there is no winning index! The Valid bit (I3 + I2 + I1 + I0) goes 1 iff at least one request is active."
            />
          ),
          notes: (
            <>
              <p>
                In hardware, many decoders and chip-select pins are <strong>active-low</strong> (drawn with a bar or
                suffix <code>_n</code>, e.g. <code>CS_n</code>) because historically TTL/nMOS sank current more
                strongly toward 0 V than they sourced toward V_DD, and wired-OR / open-drain buses share active-low lines
                safely.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'barrel-shifters-comparators',
      number: '3.1.3',
      title: 'Barrel Shifters & Magnitude Comparators',
      depth: 'internals',
      summary:
        'Single-cycle O(log N) shifting via cascaded power-of-2 MUX stages and parallel magnitude comparison (A>B, A=B, A<B).',
      terms: ['barrel shifter', 'logarithmic shifter', 'magnitude comparator', 'tree comparator'],
      slides: [
        {
          id: 'dl03-barrel-visual',
          title: 'Logarithmic Barrel Shifter: Any Shift Distance in One Cycle',
          subtitle: 'Decomposing shift amount into binary powers of two (..., 8, 4, 2, 1).',
          tag: 'Visual',
          visual: <BarrelShifterSvg />,
          notes: (
            <>
              <p>
                Suppose you need to shift a 32-bit integer right by <strong>21 positions</strong>. A naive shift register
                takes 21 clock cycles! A <strong>logarithmic barrel shifter</strong> writes{' '}
                <code>21 = 16 + 4 + 1</code> (binary <code>10101₂</code>) and passes the word through just{' '}
                <strong>5 tiny stages</strong> of 2:1 MUXes (shift by 16, 8, 4, 2, 1) inside <strong>one single clock
                cycle</strong>!
              </p>
              <p>
                Notice the trade-off: a crossbar N:1 mux array is faster (depth 1) but takes <MathFormula tex="O(N^2)" />{' '}
                area/wiring; the logarithmic shifter takes only <MathFormula tex="N \log_2 N" /> 2:1 MUXes — the sweet
                spot used in ARM/RISC-V/x86 ALUs!
              </p>
            </>
          ),
        },
        {
          id: 'dl03-comp-chart',
          title: 'Magnitude Comparators & O(log N) Scaling Advantage',
          subtitle: 'Comparing two N-bit unsigned numbers via bit equality (XNOR) and tree reduction.',
          tag: 'Cost Model',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Bit-Slice Comparator Logic (A &gt; B, A = B)</div>
                <MathFormula
                  display
                  tex="eq_i = \overline{A_i \oplus B_i}, \qquad gt_i = A_i \bar{B}_i, \qquad (A = B) = \bigwedge_{i=0}^{N-1} eq_i"
                />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                  Pairwise tree merge: <span className="mono">GT_total = GT_H + EQ_H · GT_L</span> and{' '}
                  <span className="mono">EQ_total = EQ_H · EQ_L</span> — exact same associative pattern as prefix adders!
                </div>
              </div>
              <MetricChart
                title="64-Bit Shift / Compare Logic Stages (Linear vs. Logarithmic)"
                defaultScale="linear"
                items={[
                  { label: 'Serial Shift Register', sublabel: 'Worst-case 63 cycles / stages', value: 63, displayValue: '63 stages', tone: 'danger' },
                  { label: 'Ripple Comparator', sublabel: 'MSB-to-LSB chain O(N)', value: 64, displayValue: '64 stages', tone: 'danger' },
                  { label: 'Logarithmic Barrel Shifter', sublabel: 'Stages for 32, 16, 8, 4, 2, 1', value: 6, displayValue: '6 stages', tone: 'ok' },
                  { label: 'Tree Comparator', sublabel: 'Binary tree AND/OR reduction', value: 6, displayValue: '6 stages', tone: 'accent' },
                ]}
                footnote="Note: Equal-to (A == B) requires only a 64-bit XNOR + AND tree — much faster than A < B, which uses a subtractor borrow or prefix tree."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Here is a classic CPU microarchitecture insight: testing <code>a == b</code> in hardware is cheaper and
                faster than testing <code>a &lt; b</code> because equality is pure parallel XNOR + AND tree reduction
                with no carry propagation!
              </p>
            </>
          ),
        },
        {
          id: 'dl03-barrel-check',
          title: 'Quick Check: Sizing a 64-Bit Barrel Shifter',
          subtitle: 'Verify the exact MUX count of a logarithmic shifter.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How many 2:1 multiplexers are needed to build a 64-bit logarithmic right barrel shifter (capable of shifting 0 to 63 bits in a single cycle)?"
              options={[
                { id: 'a', label: '64 MUXes (1 stage)' },
                { id: 'b', label: '128 MUXes (2 stages)' },
                { id: 'c', label: '384 MUXes (6 stages × 64 bits)', detail: 'N · log2(N) = 64 × 6 = 384!' },
                { id: 'd', label: '4,096 MUXes (64 × 64 crossbar)' },
              ]}
              correctId="c"
              explanation="Since 64 = 2^6, the shift amount has 6 bits (32, 16, 8, 4, 2, 1). Each of the 6 stages needs 64 two-to-one MUXes, totaling 6 × 64 = 384 MUXes — over 10× smaller than a 4,096-mux crossbar!"
            />
          ),
          notes: (
            <>
              <p>
                In practice, CPUs support logical right (shift in <code>0</code>), arithmetic right (shift in sign bit{' '}
                <code>x[63]</code>), and rotate right (wrap bottom bits around) on the exact same barrel shifter just by
                wiring a tiny mux on the upper fill bits!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
