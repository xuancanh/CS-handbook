import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function DmcModelsSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Binary Symmetric Channel with hidden bit flips at probability p versus Binary Erasure Channel with visible erasure symbol at probability epsilon"
    >
      <defs>
        <marker id="dmc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="dmc-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dmc-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: BSC */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.6" fontWeight="700" fill="var(--danger)">
        A. Binary Symmetric Channel (BSC)
      </text>
      <text x="30" y="49" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Silent flips: P(Y≠X) = p · flip positions are hidden
      </text>

      <circle cx="92" cy="88" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="92" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X=0</text>
      <circle cx="92" cy="148" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="92" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X=1</text>

      <circle cx="310" cy="88" r="18" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.7" />
      <text x="310" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=0</text>
      <circle cx="310" cy="148" r="18" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.7" />
      <text x="310" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=1</text>

      <line x1="112" y1="88" x2="288" y2="88" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dmc-arr-ok)" />
      <line x1="112" y1="148" x2="288" y2="148" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dmc-arr-ok)" />
      <line x1="110" y1="95" x2="290" y2="141" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#dmc-arr-danger)" />
      <line x1="110" y1="141" x2="290" y2="95" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#dmc-arr-danger)" />

      <text x="200" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">1 − p</text>
      <text x="200" y="164" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">1 − p</text>
      <rect x="179" y="109" width="42" height="18" rx="4" fill="var(--danger-soft)" />
      <text x="200" y="121" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">p</text>

      <text x="206" y="185" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        C_BSC(p) = 1 − H₂(p) · hard-decision bit errors (DRAM / raw RF)
      </text>

      {/* Right: BEC */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. Binary Erasure Channel (BEC)
      </text>
      <text x="436" y="49" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Located erasures: P(Y=?) = ε · missing indices are known
      </text>

      <circle cx="496" cy="88" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="496" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X=0</text>
      <circle cx="496" cy="148" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="496" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">X=1</text>

      <circle cx="716" cy="76" r="16" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="716" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=0</text>
      <circle cx="716" cy="118" r="16" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="716" y="122" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">?</text>
      <circle cx="716" cy="160" r="16" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="716" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Y=1</text>

      <line x1="516" y1="85" x2="696" y2="77" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dmc-arr-ok)" />
      <line x1="516" y1="151" x2="696" y2="159" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dmc-arr-ok)" />
      <line x1="515" y1="92" x2="696" y2="115" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#dmc-arr-warn)" />
      <line x1="515" y1="144" x2="696" y2="121" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#dmc-arr-warn)" />

      <text x="606" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">1 − ε</text>
      <text x="606" y="169" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">1 − ε</text>
      <rect x="588" y="109" width="38" height="18" rx="4" fill="var(--warn-soft)" />
      <text x="607" y="121" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">ε</text>

      <text x="613" y="185" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        C_BEC(ε) = 1 − ε · CRC-dropped packets &amp; offline storage shards
      </text>
    </svg>
  );
}

function SpherePackingSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Channel coding sphere packing showing 2 to the nR transmitted codewords each mapping to a typical noise sphere of size 2 to the nH(Y|X) packed disjointly inside 2 to the nH(Y) typical outputs"
    >
      <defs>
        <marker id="sp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Geometric Proof Idea: Sphere Packing in Typical Output Space (Block Length n → ∞)
      </text>

      {/* Input Space Box */}
      <rect x="30" y="48" width="230" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="145" y="68" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Typical Inputs (~2
        <tspan baselineShift="super" fontSize="7.4">nH(X)</tspan>
        )
      </text>
      <circle cx="90" cy="100" r="8" fill="var(--accent)" />
      <text x="106" y="104" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">codeword x(1)</text>
      <circle cx="90" cy="128" r="8" fill="var(--teal)" />
      <text x="106" y="132" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--teal)" fontWeight="700">codeword x(2)</text>
      <circle cx="90" cy="156" r="8" fill="var(--purple)" />
      <text x="106" y="160" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--purple)" fontWeight="700">
        ... 2
        <tspan baselineShift="super" fontSize="7">nR</tspan>
        {' '}total
      </text>

      {/* Channel Noise Arrows */}
      <line x1="266" y1="100" x2="352" y2="90" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sp-arr)" />
      <line x1="266" y1="128" x2="352" y2="128" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sp-arr)" />
      <line x1="266" y1="156" x2="352" y2="158" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sp-arr)" />
      <text x="309" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Channel
      </text>
      <text x="309" y="86" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        P(Yⁿ|Xⁿ)
      </text>

      {/* Output Space Box */}
      <rect x="360" y="48" width="430" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="575" y="68" textAnchor="middle" fontSize="9.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Typical Outputs (~2
        <tspan baselineShift="super" fontSize="7">nH(Y)</tspan>
        ) — Disjoint Balls When R &lt; I(X;Y)
      </text>

      {/* Noise Sphere 1 */}
      <ellipse cx="445" cy="112" rx="64" ry="36" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <circle cx="445" cy="112" r="4" fill="var(--accent)" />
      <text x="445" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2
        <tspan baselineShift="super" fontSize="6.6">nH(Y|X)</tspan>
        {' '}yⁿ
      </text>

      {/* Noise Sphere 2 */}
      <ellipse cx="585" cy="112" rx="64" ry="36" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <circle cx="585" cy="112" r="4" fill="var(--teal)" />
      <text x="585" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2
        <tspan baselineShift="super" fontSize="6.6">nH(Y|X)</tspan>
        {' '}yⁿ
      </text>

      {/* Noise Sphere 3 */}
      <ellipse cx="718" cy="112" rx="56" ry="36" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <circle cx="718" cy="112" r="4" fill="var(--purple)" />
      <text x="718" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        ball M
      </text>

      <text x="575" y="165" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        M·2
        <tspan baselineShift="super" fontSize="6.4">nH(Y|X)</tspan>
        {' '}≤ 2
        <tspan baselineShift="super" fontSize="6.4">nH(Y)</tspan>
        {' '}⇒ R = (log₂ M)/n ≤ H(Y) − H(Y|X) = I(X;Y) ≤ C
      </text>
    </svg>
  );
}

function NyquistIsiSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of zero Inter-Symbol Interference sinc pulses spaced at Nyquist interval 1/(2B) versus faster signaling rate causing tail overlap and Inter-Symbol Interference"
    >
      {/* Left: Zero ISI */}
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Nyquist Rate f_s = 2B (Zero Inter-Symbol Interference)
      </text>
      <text x="30" y="49" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Period T_s = 1/(2B): neighbor tails hit zero at each tick
      </text>

      <line x1="36" y1="138" x2="380" y2="138" stroke="var(--border-strong)" strokeWidth="1.3" />
      {/* Pulse 1 centered at x=140, zeros at 208, 276, 72 */}
      <path
        d="M 42 138 Q 58 148 72 138 Q 106 112 140 68 Q 174 112 208 138 Q 242 152 276 138 Q 310 130 344 138"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
      />
      {/* Pulse 2 centered at x=208, zero at 140 and 276 */}
      <path
        d="M 72 138 Q 106 150 140 138 Q 174 110 208 78 Q 242 110 276 138 Q 310 150 344 138"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2.2"
        strokeDasharray="4 2"
      />
      {[140, 208, 276].map((x, idx) => (
        <g key={`nyq-tick-${idx}`}>
          <line x1={x} y1="62" x2={x} y2="152" stroke="var(--border)" strokeDasharray="2 2" />
          <circle cx={x} cy={idx === 0 ? 68 : idx === 1 ? 78 : 138} r="4.2" fill={idx === 0 ? 'var(--accent)' : idx === 1 ? 'var(--teal)' : 'var(--ok)'} />
          <circle cx={x} cy="138" r="3.5" fill="var(--ok)" />
        </g>
      ))}
      <text x="140" y="166" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">t=0</text>
      <text x="208" y="166" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">t=T_s</text>
      <text x="276" y="166" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">t=2T_s</text>

      {/* Right: ISI Violation */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Exceeding 2B (f_s &gt; 2B ⇒ Inter-Symbol Interference)
      </text>
      <text x="436" y="49" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bandwidth B smears pulses past T_s: tails corrupt neighbors
      </text>

      <line x1="442" y1="138" x2="786" y2="138" stroke="var(--border-strong)" strokeWidth="1.3" />
      <path
        d="M 452 138 Q 486 148 520 120 Q 556 68 590 100 Q 624 138 660 150 Q 700 138 746 138"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.1"
      />
      <path
        d="M 488 138 Q 524 114 556 98 Q 590 74 624 118 Q 658 148 700 138"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.1"
        strokeDasharray="4 2"
      />
      <line x1="590" y1="62" x2="590" y2="152" stroke="var(--danger)" strokeDasharray="3 2" />
      <circle cx="590" cy="100" r="4.5" fill="var(--danger)" />
      <circle cx="590" cy="74" r="4.5" fill="var(--accent)" />
      <rect x="618" y="64" width="164" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="700" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Non-zero tail sums!
      </text>
      <text x="700" y="93" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        ISI closes the eye diagram
      </text>
      <text x="613" y="168" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Noiseless capacity with M levels: R_max = 2B log₂(M) bits/s
      </text>
    </svg>
  );
}

export const noisyChannelsAndShannonLimitTopic: Topic = {
  id: 'infotheory-03-noisy-channels',
  number: '6.1',
  title: 'Noisy Channels, Channel Capacity & Physical Limits',
  summary:
    'Formalize Discrete Memoryless Channels (BSC & BEC), derive Channel Capacity C = max I(X;Y) and Shannon’s Noisy-Channel Coding Theorem (R < C), and connect Nyquist’s 2B Inter-Symbol Interference ceiling to the Shannon–Hartley AWGN bound.',
  status: 'ready',
  sections: [
    {
      id: 'dmc-and-channel-coding-theorem',
      number: '6.1.1',
      title: 'Discrete Memoryless Channels (DMC) & Channel Coding Theorem',
      depth: 'concept',
      summary:
        'Model noisy links as transition matrices P(Y|X), contrast silent bit flips (BSC) against located erasures (BEC), derive capacity C = max I(X;Y), and understand sphere-packing achievability for any rate R < C.',
      prerequisites: [
        'Chapter 2 (Shannon Entropy H(X), Conditional Entropy H(Y|X), and Mutual Information I(X;Y))',
      ],
      terms: [
        'Discrete Memoryless Channel (DMC)',
        'Binary Symmetric Channel (BSC)',
        'Binary Erasure Channel (BEC)',
        'Channel Capacity',
        'Noisy-Channel Coding Theorem',
      ],
      slides: [
        {
          id: 'dmc-bsc-bec-models',
          title: 'Discrete Memoryless Channels (DMC): Binary Symmetric (BSC) vs. Erasure (BEC)',
          subtitle: 'Memoryless transition kernels P(Y | X): why knowing WHERE corruption occurred changes everything',
          tag: 'Concept · Channel Models',
          fragments: 2,
          takeaway:
            'A Discrete Memoryless Channel (DMC) maps each input independently via P(Y|X); silent flips (BSC) destroy far more capacity per corrupted bit than visible erasures (BEC).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DmcModelsSvg />
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.6rem 0.85rem' }}>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong>On-Canvas Primer:</strong> A noisy link carries an input bit <MathFormula tex="X" /> to a
                  received symbol <MathFormula tex="Y" />. Its <strong>binary entropy</strong>{' '}
                  <MathFormula tex="H_2(p) = -p\log_2 p - (1-p)\log_2(1-p)" /> measures the surprise (in bits) of a
                  single coin flip with probability <MathFormula tex="p" />—for example,{' '}
                  <MathFormula tex="H_2(0.11) = 0.350 + 0.150 \approx 0.500\text{ bits}" />. <strong>Channel capacity</strong>{' '}
                  <MathFormula tex="C" /> is the maximum reliable bits per channel use: for BSC(<MathFormula tex="p=0.11" />),{' '}
                  <MathFormula tex="C \approx 1 - 0.500 = 0.500\text{ bits/use}" />; for BEC(<MathFormula tex="\epsilon=0.25" />),{' '}
                  <MathFormula tex="C = 1 - 0.25 = 0.750\text{ bits/use}" /> (versus just{' '}
                  <MathFormula tex="1 - H_2(0.25) \approx 0.189\text{ bits/use}" /> on BSC at the same 25% corruption rate!).
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Binary Symmetric Channel (BSC)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Transmits bits <MathFormula tex="X \in \{0, 1\}" /> and flips each bit independently with
                      crossover probability <MathFormula tex="p \in [0, 1]" />. Because flips leave no marker, the
                      decoder must locate <em>which</em> positions inverted—matching Dynamic Random-Access Memory
                      (DRAM) bit flips and hard-sliced radio links.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Binary Erasure Channel (BEC)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Either delivers <MathFormula tex="Y = X" /> faithfully (probability <MathFormula tex="1 - \epsilon" />)
                      or emits a visible erasure symbol <MathFormula tex="Y = \text{?}" /> (probability{' '}
                      <MathFormula tex="\epsilon" />). A failed Cyclic Redundancy Check (CRC) packet drop or an offline
                      storage disk acts like an erasure channel: you know the missing shard’s exact index!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every real communication link or storage medium corrupts data, whether through thermal noise on a radio
                wave, cosmic-ray bit flips in memory, or a dead disk in a rack. To reason about the ultimate speed limit
                of any noisy medium without tying ourselves to one circuit, we model the link as a{' '}
                <strong>Discrete Memoryless Channel (DMC)</strong>: an input alphabet <MathFormula tex="\mathcal{X}" />,
                an output alphabet <MathFormula tex="\mathcal{Y}" />, and a conditional transition rule{' '}
                <MathFormula tex="P(Y \mid X)" /> that acts independently on every symbol, so{' '}
                <MathFormula tex="P(y^n \mid x^n) = \prod_{i=1}^n P(y_i \mid x_i)" />.
              </p>
              <p>
                Look at the two transition diagrams side by side above. Both corrupt individual bits, yet the{' '}
                <strong>Binary Erasure Channel (BEC)</strong> is dramatically friendlier than the{' '}
                <strong>Binary Symmetric Channel (BSC)</strong>. On a BSC with <MathFormula tex="p = 0.11" />, a flipped
                bit looks identical to a valid one, forcing any decoder to spend extra redundancy discovering{' '}
                <em>where</em> the errors hid; on a BEC with <MathFormula tex="\epsilon = 0.25" />, the receiver sees an
                explicit <code>?</code> marker at every missing position and keeps 75% of the link’s capacity intact.
              </p>
              <Callout kind="invariant" title="Memoryless ≠ Uncorrelated Errors in Reality">
                Real Wi-Fi fading and Solid-State Drive (SSD) burst interference correlate across neighboring symbols.
                Systems restore the memoryless assumption by <strong>interleaving</strong> symbols across time or
                packets before encoding so bursts look like isolated random errors to the decoder.
              </Callout>
              <p>
                Next, we turn this transition-matrix picture into Shannon’s exact capacity formula and see why
                reliability does not require driving the transmission rate down to zero.
              </p>
            </>
          ),
          terms: [
            'Discrete Memoryless Channel (DMC)',
            'Binary Symmetric Channel (BSC)',
            'Binary Erasure Channel (BEC)',
          ],
          references: [
            {
              label: 'A Mathematical Theory of Communication',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, 27(3), pp. 379–423',
              year: 1948,
            },
            {
              label: 'Elements of Information Theory (Chapter 7: Channel Capacity)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'channel-capacity-shannon-limit',
          title: 'Channel Capacity C = max I(X; Y) & Noisy-Channel Coding Theorem',
          subtitle: 'Exact closed-form capacities for BSC and BEC—and Shannon’s 1948 separation of noise from reliability',
          tag: 'Concept · Shannon Theorem',
          fragments: 0,
          takeaway:
            'Channel capacity C = max I(X; Y) over input distributions p(x) is the sharp operational threshold: reliable transmission at rate R is achievable for any R < C and impossible for any R > C.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Deriving Channel Capacity for BSC(p) and BEC(ε)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Shannon Channel Capacity Definition',
                    tex: 'C = \\max_{p(x)} I(X; Y) = \\max_{p(x)} \\bigl[H(Y) - H(Y \\mid X)\\bigr]',
                    note: 'Mutual Information I(X; Y) measures how many bits observing Y reveals about X. It equals output entropy H(Y) minus conditional noise entropy H(Y | X) (equivalently H(X) minus equivocation H(X | Y)). Capacity maximizes this over all input distributions p(x).',
                  },
                  {
                    label: 'BSC(p): Noise Entropy Independent of Input',
                    tex: 'H(Y \\mid X) = \\sum_x p(x)\\,H(Y \\mid X=x) = H_2(p) = -p\\log_2 p - (1-p)\\log_2(1-p)',
                    note: 'Whether X = 0 or X = 1, Y equals X with probability 1 − p and flips with probability p, so conditional noise entropy is always H₂(p).',
                  },
                  {
                    label: 'BSC(p) Maximization via Uniform Input',
                    tex: 'C_{\\text{BSC}}(p) = \\max_{p(x)} H(Y) - H_2(p) = 1 - H_2(p) \\quad\\bigl(\\text{bits / channel use}\\bigr)',
                    note: 'Uniform input P(X=0) = P(X=1) = 0.5 forces Y ~ Bernoulli(0.5), maximizing H(Y) at 1 bit. Plugging in p = 0.11 gives H₂(0.11) ≈ 0.500 so C_BSC = 0.500; at p = 0.5, the output is pure coin flips and C_BSC = 0.',
                  },
                  {
                    label: 'BEC(ε): Known Erasure Positions',
                    tex: 'I(X; Y) = (1 - \\epsilon)\\,H(X) + \\epsilon\\cdot 0 = (1 - \\epsilon)\\,H(X) \\implies C_{\\text{BEC}}(\\epsilon) = 1 - \\epsilon',
                    note: 'When Y ≠ ?, X is completely determined (100% of H(X) survives); when Y = ?, X is totally hidden (0 bits survive). Setting uniform input H(X) = 1 yields C_BEC = 1 − ε (e.g., 0.750 bits/use at ε = 0.25).',
                  },
                ]}
              />
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  <strong>Shannon’s Noisy-Channel Coding Theorem (1948):</strong> For any Discrete Memoryless Channel
                  with capacity <MathFormula tex="C" /> and any target rate <MathFormula tex="R &lt; C" />, there
                  exists a sequence of <MathFormula tex="(n, \lceil 2^{nR} \rceil)" /> block codes whose block error
                  probability <MathFormula tex="P_e^{(n)} \to 0" /> as block length <MathFormula tex="n \to \infty" />.
                  Conversely, for <MathFormula tex="R &gt; C" />, <MathFormula tex="P_e^{(n)}" /> cannot approach zero.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before Claude Shannon’s 1948 paper, engineers assumed that driving bit errors toward zero required
                driving the data rate toward zero—for instance, repeating every bit <MathFormula tex="k" /> times and
                accepting rate <MathFormula tex="R = 1/k \to 0" />. Shannon overturned that intuition by proving that{' '}
                <strong>repetition throws away structure</strong>. When we encode long blocks of{' '}
                <MathFormula tex="k = nR" /> message bits jointly into <MathFormula tex="n" /> channel uses, we can
                hold <MathFormula tex="R" /> strictly positive—arbitrarily close to capacity <MathFormula tex="C" />—and
                still push block error probability exponentially toward zero as <MathFormula tex="n" /> grows.
              </p>
              <p>
                Walk through the four-step derivation above to see why mutual information{' '}
                <MathFormula tex="I(X; Y) = H(Y) - H(Y \mid X)" /> governs the exact ceiling. Output entropy{' '}
                <MathFormula tex="H(Y)" /> counts the total variety of received symbols, while conditional noise entropy{' '}
                <MathFormula tex="H(Y \mid X)" /> subtracts the randomness injected by the channel itself. For a BSC,
                uniform inputs maximize <MathFormula tex="H(Y) = 1" /> while leaving noise entropy{' '}
                <MathFormula tex="H_2(p)" /> untouched, yielding <MathFormula tex="1 - H_2(p)" />. For a BEC, erasing
                a fraction <MathFormula tex="\epsilon" /> leaves the remaining <MathFormula tex="1 - \epsilon" />{' '}
                fraction completely noiseless, giving <MathFormula tex="1 - \epsilon" /> directly.
              </p>
              <Callout kind="production" title="Source–Channel Separation Theorem">
                Shannon also proved that first compressing a source down to its average information rate (entropy{' '}
                <MathFormula tex="H(S)" /> bits/symbol, via prefix-free codes like Huffman or Asymmetric Numeral
                Systems (ANS)) and then protecting it with a channel code at rate <MathFormula tex="R &lt; C" /> is
                asymptotically optimal whenever <MathFormula tex="H(S) &lt; C" />—justifying separate compression (
                <code>zstd</code>) and Forward Error Correction (FEC) layers in modern networks and storage.
              </Callout>
            </>
          ),
          terms: ['Channel Capacity', 'Noisy-Channel Coding Theorem'],
          references: [
            {
              label: 'A Mathematical Theory of Communication',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, 27(3–4)',
              year: 1948,
            },
            {
              label: 'Information Theory, Inference, and Learning Algorithms (Chapters 9–10)',
              authors: 'MacKay, D. J. C.',
              venue: 'Cambridge University Press',
              year: 2003,
            },
          ],
        },
        {
          id: 'typical-sets-sphere-packing',
          title: 'Why R < C Works: Typical Sets, Noise Spheres & Fano’s Converse',
          subtitle: 'Counting typical output volumes explains both random-coding achievability and the hard converse wall',
          tag: 'Concept · Geometry',
          fragments: 2,
          takeaway:
            'Each codeword spreads across ~2^(nH(Y|X)) typical outputs; packing 2^(nR) codewords inside 2^(nH(Y)) total typical outputs succeeds cleanly whenever R < H(Y) − H(Y|X) = I(X;Y).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SpherePackingSvg />
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.85rem' }}>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong>Quick Reminder — Asymptotic Equipartition Property (AEP):</strong> For large{' '}
                  <MathFormula tex="n" />, almost all random sequences drawn from a source fall into a compact{' '}
                  <em>typical set</em> of roughly <MathFormula tex="2^{nH}" /> nearly equally likely strings—so a BSC(
                  <MathFormula tex="p" />) almost always flips close to <MathFormula tex="np" /> bits out of{' '}
                  <MathFormula tex="n" />, placing <MathFormula tex="y^n" /> inside a ball of size{' '}
                  <MathFormula tex="\binom{n}{np} \approx 2^{nH_2(p)}" />.
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Achievability (R &lt; C) via Random Coding</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Draw <MathFormula tex="M = 2^{nR}" /> codewords i.i.d. from the capacity-achieving input{' '}
                      <MathFormula tex="p^*(x)" />. The probability that any <em>wrong</em> codeword happens to be
                      jointly typical with the received <MathFormula tex="y^n" /> is roughly{' '}
                      <MathFormula tex="2^{-n I(X;Y)}" />. By union bound across <MathFormula tex="2^{nR}" />{' '}
                      competitors, collision probability is <MathFormula tex="\le 2^{-n(I(X;Y) - R)} \to 0" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Converse (R &gt; C) via Fano’s Inequality
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="R &gt; C" />, the <MathFormula tex="2^{nR}" /> noise balls exceed total
                      output volume <MathFormula tex="2^{nH(Y)}" /> and <em>must</em> overlap. Fano’s inequality bounds
                      remaining message uncertainty <MathFormula tex="H(W \mid Y^n) \ge n(R - C)" />, forcing bit error
                      rate strictly bounded away from zero for <em>every</em> possible code.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                The sphere-packing diagram above turns Shannon’s theorem into pure geometry. Because of the{' '}
                <strong>Asymptotic Equipartition Property (AEP)</strong>—the law of large numbers applied to
                probabilities—almost every noise realization produces a received string <MathFormula tex="y^n" /> lying
                inside a predictable typical ball of volume roughly <MathFormula tex="2^{nH(Y \mid X)}" /> around the
                transmitted codeword. Meanwhile, all valid typical outputs taken together occupy a larger box of volume
                roughly <MathFormula tex="2^{nH(Y)}" />.
              </p>
              <p>
                Dividing the total output volume by the volume of one noise ball immediately reveals how many disjoint
                messages can fit without colliding:{' '}
                <MathFormula tex="M \le 2^{nH(Y)} / 2^{nH(Y \mid X)} = 2^{n[H(Y)-H(Y\mid X)]} = 2^{nI(X;Y)}" />. Taking
                logarithms and dividing by block length <MathFormula tex="n" /> gives the exact rate bound{' '}
                <MathFormula tex="R \le I(X; Y) \le C" />. On a BSC(<MathFormula tex="p" />), there are{' '}
                <MathFormula tex="2^n" /> possible binary outputs and each noise ball flips roughly{' '}
                <MathFormula tex="np" /> bits, holding about <MathFormula tex="2^{nH_2(p)}" /> strings—leaving room for{' '}
                <MathFormula tex="2^{n(1 - H_2(p))}" /> disjoint balls.
              </p>
              <p>
                Notice the remarkable irony of Shannon’s achievability proof: picking codewords completely at random
                works as <MathFormula tex="n \to \infty" />, proving good codes <em>exist</em>, even though searching a
                huge random codebook is computationally intractable. The second half of this chapter explores practical
                structured codes—Hamming, Reed–Solomon, and LDPC—that decoders can run in real silicon.
              </p>
            </>
          ),
          terms: ['Channel Capacity', 'Noisy-Channel Coding Theorem'],
          references: [
            {
              label: 'Elements of Information Theory (Chapter 7.7–7.9: Joint Typicality & Converse)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-dmc-capacity',
          title: 'Diagnostic Check: BSC vs. BEC Capacity & Coding Rate',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Because BEC reveals erasure indices, its capacity 1 − ε exceeds BSC capacity 1 − H₂(p) at any non-trivial noise rate—and reliable coding requires rate R < C.',
          visual: (
            <CheckQuestion
              scenario="A satellite telemetry link operates as a Binary Symmetric Channel (BSC) with bit-flip probability p = 0.11 (where binary entropy H₂(0.11) ≈ 0.500 bits), while a packet-switched terrestrial link acts as a Binary Erasure Channel (BEC) with packet-drop probability ε = 0.25."
              prompt="Which statement accurately describes the Shannon capacity and reliable transmission limits of these two channels?"
              options={[
                {
                  id: 'a',
                  label: 'The BSC supports R = 0.89 bits/use, while the BEC supports R = 0.75 bits/use',
                  detail: 'Confuses BSC capacity 1 − H₂(p) with linear 1 − p.',
                },
                {
                  id: 'b',
                  label: 'The BSC capacity is 0.50 bits/use and the BEC capacity is 0.75 bits/use',
                  detail: 'BSC loses H₂(0.11) ≈ 0.500 bits to unknown flip locations; BEC loses ε = 0.25 bits.',
                },
                {
                  id: 'c',
                  label: 'Neither channel can reach error probability below 10⁻⁶ without Automatic Repeat reQuest (ARQ)',
                  detail: 'Forward Error Correction (FEC) with rate R < C drives error probability → 0 as block length n → ∞.',
                },
                {
                  id: 'd',
                  label: 'Both channels achieve zero error at R = 0.80 bits/use by doubling repetition factor',
                  detail: 'Repetition lowers rate below 0.50, and R = 0.80 exceeds both capacities.',
                },
              ]}
              correctId="b"
              explanation="For the BSC with p = 0.11, C_BSC = 1 − H₂(0.11) = 1 − 0.500 = 0.50 bits/use. For the BEC with ε = 0.25, C_BEC = 1 − ε = 0.75 bits/use. By Shannon’s Noisy-Channel Coding Theorem, one-way Forward Error Correction (FEC) drives error probability arbitrarily close to zero for any rate R < C without requiring feedback."
            />
          ),
          notes: (
            <>
              <p>
                Compare the two channel formulas side by side: the BSC penalizes silent flips by the nonlinear binary
                entropy <MathFormula tex="H_2(p)" />, so even an 11% flip rate wipes out half of the channel’s usable
                capacity (<MathFormula tex="1 - H_2(0.11) \approx 0.500" /> bits/use). In contrast, the BEC marks every
                dropped packet as an erasure, so losing 25% of packets costs only 25% of capacity (
                <MathFormula tex="1 - 0.25 = 0.750" /> bits/use).
              </p>
              <p>
                Also notice why naive repetition fails so badly: repeating every bit 3 times cuts throughput to{' '}
                <MathFormula tex="R = 1/3 \approx 0.333" />, yet majority voting still fails whenever 2 or 3 copies
                flip—leaving error probability <MathFormula tex="3p^2 - 2p^3 \approx 3.36\%" /> at{' '}
                <MathFormula tex="p = 0.11" />. Joint block coding below <MathFormula tex="C = 0.50" /> delivers both
                higher speed and vanishing error.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'nyquist-isi-and-shannon-hartley',
      number: '6.1.2',
      title: 'Nyquist ISI Ceiling, Shannon–Hartley & Bandwidth–Power Trade-Off',
      depth: 'mechanism',
      summary:
        'Connect Nyquist’s noiseless 2B Inter-Symbol Interference (ISI) symbol limit to the Additive White Gaussian Noise (AWGN) Shannon–Hartley capacity C = B log₂(1 + SNR), and analyze bandwidth-limited vs. power-limited systems.',
      prerequisites: ['Section 6.1.1 (Channel Capacity C = max I(X;Y))'],
      terms: [
        'Inter-Symbol Interference (ISI)',
        'Nyquist Rate',
        'Additive White Gaussian Noise (AWGN)',
        'Signal-to-Noise Ratio (SNR)',
        'Shannon–Hartley Theorem',
        'Shannon Limit (Eb/N0)',
      ],
      slides: [
        {
          id: 'nyquist-isi-baud-limit',
          title: 'Nyquist Theorem & Inter-Symbol Interference (ISI): The 2B Baud Ceiling',
          subtitle: 'Why an ideal low-pass channel of bandwidth B Hz carries at most 2B independent symbols per second',
          tag: 'Mechanism · Nyquist ISI',
          fragments: 2,
          takeaway:
            'Band-limiting a channel to B Hz enforces a maximum zero-ISI symbol rate of 2B baud; pushing bits/sec higher requires M-level modulation (2B log₂ M), which noise eventually caps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NyquistIsiSvg />
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.85rem' }}>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong>Worked Example:</strong> On a channel with bandwidth <MathFormula tex="B = 10\text{ MHz}" />,
                  the Nyquist ceiling is <MathFormula tex="2B = 20\text{ Mbaud}" /> (20 million <em>symbols</em>/s).
                  Sending binary levels (<MathFormula tex="M = 2" />, 1 bit/symbol) gives 20 Mbps; switching to 4-level
                  PAM-4 (<MathFormula tex="M = 4" />, <MathFormula tex="\log_2 4 = 2" /> bits/symbol) doubles that to{' '}
                  <strong>40 Mbps</strong> noiseless—before noise sets an upper limit on <MathFormula tex="M" />.
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Orthogonal Sinc Basis (2B Degrees/sec)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An ideal brick-wall low-pass filter of bandwidth <MathFormula tex="B" /> Hz has impulse response{' '}
                      <MathFormula tex="h(t) = 2B\,\text{sinc}(2Bt)" />. Spacing symbols at{' '}
                      <MathFormula tex="T_s = 1/(2B)" /> makes every neighbor pass through{' '}
                      <MathFormula tex="0" /> at sampling instants <MathFormula tex="k T_s" />—giving{' '}
                      <strong>zero Inter-Symbol Interference (ISI)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Multi-Level Symbols (PAM &amp; QAM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a noiseless world, Pulse-Amplitude Modulation (PAM) or Quadrature Amplitude Modulation (QAM)
                      with <MathFormula tex="M" /> constellation points packs <MathFormula tex="\log_2 M" /> bits per
                      symbol for <MathFormula tex="R_{\max} = 2B \log_2 M" /> bps. Real Ethernet/PCIe links use PAM-4
                      (<MathFormula tex="M=4" />) and Wi-Fi uses 4096-QAM—until thermal noise merges adjacent levels!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Discrete channels tell us how many bits survive flips and erasures, yet real copper traces, fiber
                links, and radio waves carry continuous voltage waveforms restricted to a finite frequency band of{' '}
                <MathFormula tex="B" /> Hertz. Whenever you send a sharp digital pulse through a band-limited channel,
                high frequencies are stripped off, causing the pulse to smear out in time. If pulses are transmitted too
                closely together, the smeared tail of one symbol bleeds into the sampling instant of its neighbors—a
                distortion called <strong>Inter-Symbol Interference (ISI)</strong>.
              </p>
              <p>
                In Panel A above, Harry Nyquist showed the exact geometric escape hatch: using a{' '}
                <MathFormula tex="\text{sinc}" /> pulse spaced at period <MathFormula tex="T_s = 1/(2B)" /> guarantees
                every neighboring pulse crosses exactly zero whenever you sample the current symbol. That caps the
                symbol rate (<strong>baud rate</strong>) at <MathFormula tex="2B" /> symbols per second. Trying to push
                faster than <MathFormula tex="2B" /> baud (Panel B) causes tails to add up destructively and closes the
                receiver’s eye diagram.
              </p>
              <p>
                Practical transceivers cannot build an infinitely sharp brick-wall filter, because pure sinc tails decay
                slowly as <MathFormula tex="1/t" /> and turn tiny clock jitter into large errors. Instead, Ethernet,
                PCIe, and cellular PHYs shape pulses with a <strong>raised-cosine filter</strong> (roll-off factor{' '}
                <MathFormula tex="\alpha \in [0, 1]" />), spending slightly wider bandwidth{' '}
                <MathFormula tex="(1+\alpha)B" /> to gain fast <MathFormula tex="1/t^3" /> tail decay. Next, we add
                thermal noise to discover the ultimate limit on how many voltage levels <MathFormula tex="M" /> fit
                inside each Nyquist symbol.
              </p>
            </>
          ),
          terms: ['Inter-Symbol Interference (ISI)', 'Nyquist Rate'],
          references: [
            {
              label: 'Certain Topics in Telegraph Transmission Theory',
              authors: 'Nyquist, H.',
              venue: 'Transactions of the American Institute of Electrical Engineers, 47(2), pp. 617–644',
              year: 1928,
            },
            {
              label: 'Digital Communications (Chapter 9: Bandlimited Channels & ISI)',
              authors: 'Proakis, J. G. & Salehi, M.',
              venue: 'McGraw-Hill (5th ed.)',
              year: 2008,
            },
          ],
        },
        {
          id: 'shannon-hartley-awgn',
          title: 'Shannon–Hartley Theorem: Capacity over Additive White Gaussian Noise (AWGN)',
          subtitle: 'Combining Nyquist’s 2BT dimensions with Gaussian noise spheres to bound Signal-to-Noise Ratio (SNR)',
          tag: 'Mechanism · Shannon–Hartley',
          fragments: 0,
          takeaway:
            'Over an AWGN channel of bandwidth B and power ratio SNR = P/(N₀B), capacity is C = B log₂(1 + SNR), saturating as B → ∞ at C_∞ = P/(N₀ ln 2) ≈ 1.44 P/N₀.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Deriving Shannon–Hartley C = B log₂(1 + SNR) & Power Limit"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Nyquist Packing of Real Dimensions in Duration T',
                    tex: 'D = 2BT \\quad\\text{independent real coordinates per block of duration } T',
                    note: 'A signal band-limited to B Hz over duration T lives in an R^{2BT} Euclidean space—each coordinate is one Nyquist symbol.',
                  },
                  {
                    label: 'Gaussian Sphere Packing in D = 2BT Dimensions',
                    tex: 'Y = X + Z, \\quad \\|X\\|^2 \\le D P, \\quad \\|Z\\|^2 \\approx D N \\implies \\text{Vol Ratio} = \\left(\\frac{\\sqrt{D(P+N)}}{\\sqrt{D N}}\\right)^D',
                    note: 'Signal power P (watts) and Additive White Gaussian Noise (AWGN) power N = N₀B (where N₀ is noise density in W/Hz) concentrate onto thin shells of radius √(D(P+N)) and √(DN).',
                  },
                  {
                    label: 'Shannon–Hartley Capacity Formula',
                    tex: 'C = \\frac{\\log_2 M}{T} = \\frac{2BT}{T} \\cdot \\frac{1}{2}\\log_2\\!\\left(1 + \\frac{P}{N}\\right) = B\\log_2\\!\\left(1 + \\text{SNR}\\right)',
                    note: 'Linear Signal-to-Noise Ratio SNR = P/(N₀B) is often written in decibels as 10 log₁₀(SNR). Each real dimension carries ½ log₂(1 + SNR) bits; 2B dimensions/sec yield C = B log₂(1 + SNR) bits/sec.',
                  },
                  {
                    label: 'Infinite-Bandwidth Power Limit & Minimum Eb/N0',
                    tex: '\\lim_{B\\to\\infty} B\\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right) = \\frac{P}{N_0 \\ln 2} \\approx 1.4427\\,\\frac{P}{N_0} \\implies \\frac{E_b}{N_0} \\ge \\ln 2 \\approx -1.59\\text{ dB}',
                    note: 'Here E_b = P/C is energy per transmitted bit. Because noise N = N₀B grows with B, spreading fixed power P across infinite spectrum still hits a hard power ceiling requiring E_b/N₀ ≥ −1.59 dB.',
                  },
                ]}
              />
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.85rem' }}>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <strong>Worked Example:</strong> Take a Wi-Fi-width channel with <MathFormula tex="B = 20\text{ MHz}" />{' '}
                  and linear <MathFormula tex="\text{SNR} = 15" /> (<MathFormula tex="10\log_{10} 15 \approx 11.8\text{ dB}" />).
                  Shannon–Hartley caps reliable throughput at{' '}
                  <MathFormula tex="C = 20\log_2(1 + 15) = 20 \times 4 = \mathbf{80.0\text{ Mbps}}" />—no modulation or
                  error-correcting code in the universe can push reliably past 80 Mbps under those link conditions.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Nyquist told us how many independent pulses fit per second (<MathFormula tex="2B" />), and in a noiseless
                world you could pack arbitrarily many voltage levels <MathFormula tex="M" /> into each pulse. Real
                receivers always face thermal motion of electrons, modeled as{' '}
                <strong>Additive White Gaussian Noise (AWGN)</strong>: independent Gaussian jitter whose total power{' '}
                <MathFormula tex="N = N_0 B" /> scales linearly with receiver bandwidth. Combining Nyquist’s{' '}
                <MathFormula tex="2BT" /> dimensions with high-dimensional sphere packing turns the problem into a
                ratio of sphere volumes: received signals fill a sphere of radius{' '}
                <MathFormula tex="\sqrt{D(P+N)}" />, while noise smears each codeword into a tiny ball of radius{' '}
                <MathFormula tex="\sqrt{DN}" />.
              </p>
              <p>
                Watch out for one of the most common engineering misreadings of{' '}
                <MathFormula tex="C = B\log_2(1 + \text{SNR})" />. It looks linear in <MathFormula tex="B" />, so
                engineers often assume doubling bandwidth doubles capacity forever. That only holds if you{' '}
                <em>also</em> double transmit power <MathFormula tex="P" /> to keep SNR fixed. With fixed power{' '}
                <MathFormula tex="P" />, widening <MathFormula tex="B" /> admits more thermal noise{' '}
                <MathFormula tex="N = N_0 B" />, driving SNR toward zero and bending the capacity curve flat onto the
                horizontal power limit <MathFormula tex="C_\infty = P/(N_0 \ln 2) \approx 1.4427\,P/N_0" />.
              </p>
              <p>
                In the next slide, we divide both sides by <MathFormula tex="B" /> to compare spectral efficiency{' '}
                <MathFormula tex="C/B" /> across real-world links—from deep-space probes near the{' '}
                <MathFormula tex="-1.59\text{ dB}" /> wall to short-range Wi-Fi 7 radios.
              </p>
            </>
          ),
          terms: [
            'Additive White Gaussian Noise (AWGN)',
            'Signal-to-Noise Ratio (SNR)',
            'Shannon–Hartley Theorem',
            'Shannon Limit (Eb/N0)',
          ],
          references: [
            {
              label: 'Communication in the Presence of Noise',
              authors: 'Shannon, C. E.',
              venue: 'Proceedings of the IRE, 37(1), pp. 10–21',
              year: 1949,
            },
            {
              label: 'Elements of Information Theory (Chapter 9: The Gaussian Channel)',
              authors: 'Cover, T. M. & Thomas, J. A.',
              venue: 'Wiley (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'bandwidth-vs-power-regimes',
          title: 'Bandwidth-Limited vs. Power-Limited Regimes in Production Links',
          subtitle: 'Spectral efficiency C/B = log₂(1 + SNR) across deep-space probes, cellular 5G, Wi-Fi 7, and optical fiber',
          tag: 'Mechanism · Link Trade-Offs',
          fragments: 2,
          takeaway:
            'High-SNR links (fiber, Wi-Fi 7) are bandwidth-limited and climb log₂(1+SNR) via dense QAM; low-SNR links (deep space, GPS) are power-limited and spread signals across wide bandwidth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Shannon Spectral Efficiency Ceiling C/B = log₂(1 + SNR) by Regime"
                defaultScale="linear"
                items={[
                  {
                    label: 'Deep-Space Probe (SNR ≈ −1 dB / 0.79)',
                    sublabel: 'Power-limited: near −1.59 dB Shannon limit',
                    value: 0.84,
                    displayValue: '0.84 bps/Hz',
                    tone: 'purple',
                  },
                  {
                    label: '5G NR Mid-Band Cell Edge (SNR = 10 dB / 10)',
                    sublabel: 'Modest SNR; heavy LDPC protection',
                    value: 3.46,
                    displayValue: '3.46 bps/Hz',
                    tone: 'teal',
                  },
                  {
                    label: 'Coherent DWDM Fiber (SNR = 20 dB / 100)',
                    sublabel: 'Kerr nonlinearity caps optical launch power',
                    value: 6.66,
                    displayValue: '6.66 bps/Hz',
                    tone: 'accent',
                  },
                  {
                    label: 'Wi-Fi 7 Short-Range 4096-QAM (SNR = 38 dB / 6310)',
                    sublabel: 'Bandwidth-limited: 12 raw bits/symbol × 5/6 LDPC = 10 bps/Hz',
                    value: 12.62,
                    displayValue: '12.62 bps/Hz',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: Spectral efficiency C/B grows only logarithmically with SNR—at high SNR, each extra +1 bit/s/Hz demands doubling linear SNR (+3 dB)."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Bandwidth-Limited (SNR ≫ 1)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When spectrum <MathFormula tex="B" /> is tightly licensed (Wi-Fi channels, twisted-pair copper),
                      capacity scales only as <MathFormula tex="\log_2(\text{SNR})" />. Adding{' '}
                      <strong>+3 dB</strong> (doubling transmit power) yields roughly{' '}
                      <MathFormula tex="+1\text{ bit/s/Hz}" />—so hardware jumps from 256-QAM to 1024-QAM to 4096-QAM
                      and adds spatial MIMO streams instead.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Power-Limited (SNR ≪ 1)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When battery or transmitter watts are scarce (Voyager/Mars probes, Global Positioning System (GPS)
                      spread spectrum), <MathFormula tex="\log_2(1 + \text{SNR}) \approx \text{SNR} / \ln 2" />.
                      Capacity scales linearly with <MathFormula tex="P" />, and low-rate codes operate close to{' '}
                      <MathFormula tex="E_b/N_0 \approx -1.59\text{ dB}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Dividing Shannon–Hartley by bandwidth <MathFormula tex="B" /> defines{' '}
                <strong>spectral efficiency</strong> <MathFormula tex="C/B = \log_2(1 + \text{SNR})" /> in bits per
                second per Hertz (bps/Hz). The chart above spans nearly four orders of magnitude in linear SNR, from
                deep-space telemetry sitting below 0 dB to short-range Wi-Fi 7 at 38 dB, illustrating why system
                architects optimize totally different knobs in each regime.
              </p>
              <p>
                In the <strong>bandwidth-limited</strong> regime (high SNR), spectrum is scarce and expensive, while
                transmit power hits steep diminishing returns: squeezing one additional bit/s/Hz out of 4096-QAM
                requires doubling transmit power (+3 dB). That is why Wi-Fi and cellular networks chase wider channels,
                shorter cell radii, and multi-antenna spatial streams (MIMO). Optical fiber hits a related physical
                ceiling: above moderate launch power, glass refractive index depends on light intensity (the{' '}
                <strong>Kerr nonlinearity</strong>), turning extra laser power into self-interference that caps
                effective SNR near 20 dB.
              </p>
              <p>
                By contrast, in the <strong>power-limited</strong> regime (low SNR), expanding bandwidth is cheap while
                watts on a spacecraft or battery sensor are precious. There <MathFormula tex="\log_2(1+\text{SNR})" />{' '}
                grows nearly linearly with power, so GPS and deep-space probes spread symbols across wide spectrum with
                heavy error-correcting codes hovering just above the <MathFormula tex="-1.59\text{ dB}" /> Shannon
                limit.
              </p>
            </>
          ),
          terms: ['Shannon–Hartley Theorem', 'Shannon Limit (Eb/N0)'],
          references: [
            {
              label: 'IEEE Std 802.11be (Wi-Fi 7 EHT) & 4096-QAM Physical Layer',
              authors: 'IEEE 802.11 Working Group',
              venue: 'IEEE Standard',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-shannon-hartley',
          title: 'Diagnostic Check: Nyquist Rate vs. Shannon–Hartley Trade-Off',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Increasing transmit power cannot eliminate Nyquist Inter-Symbol Interference at fixed bandwidth B, and widening B at fixed power P hits the finite C_∞ = P/(N₀ ln 2) asymptote.',
          visual: (
            <CheckQuestion
              scenario="An engineer upgrades a wireless link over an Additive White Gaussian Noise (AWGN) channel from B = 10 MHz (with Signal-to-Noise Ratio SNR = 7, giving C = 10·log₂(8) = 30 Mbps) to a much wider spectrum allocation, while keeping total antenna transmit power P and thermal noise density N₀ unchanged."
              prompt="Why can’t the engineer obtain arbitrarily high throughput (e.g., 10 Gbps) simply by expanding bandwidth B → ∞ at fixed total power P?"
              options={[
                {
                  id: 'a',
                  label: 'Nyquist’s 2B symbol rate shrinks toward zero as bandwidth B increases',
                  detail: 'Actually 2B grows linearly with B; Nyquist never limits capacity when B grows.',
                },
                {
                  id: 'b',
                  label: 'Gaussian sphere packing requires discrete M-QAM constellations with M ≥ 64',
                  detail: 'Binary/low-rate signaling (M=2) is what approaches the infinite-bandwidth limit.',
                },
                {
                  id: 'c',
                  label: 'Mutual information I(X;Y) becomes negative once SNR drops below 1 (0 dB)',
                  detail: 'Mutual information is always non-negative; negative SNR in dB means linear SNR < 1.',
                },
                {
                  id: 'd',
                  label: 'Total noise power N = N₀B grows with B, capping capacity at C_∞ = P/(N₀ ln 2)',
                  detail: 'As B → ∞, SNR = P/(N₀B) → 0 and B·log₂(1 + P/(N₀B)) converges to ≈ 1.44 P/N₀.',
                },
              ]}
              correctId="d"
              explanation="Expanding bandwidth B while holding total power P constant admits more thermal noise N = N₀B across the wider passband, driving SNR = P/(N₀B) → 0. Taking the limit B·log₂(1 + P/(N₀B)) as B → ∞ yields C_∞ = P/(N₀ ln 2) ≈ 1.4427 P/N₀ (about 101 Mbps here since P/N₀ = 70 MHz)—proving finite power imposes an absolute ceiling even with infinite spectrum."
            />
          ),
          notes: (
            <>
              <p>
                Check the exact link arithmetic for this diagnostic: initially{' '}
                <MathFormula tex="\text{SNR} = P / (N_0 \cdot 10\text{ MHz}) = 7" />, which pins the ratio{' '}
                <MathFormula tex="P / N_0 = 70\text{ MHz}" />. Even if you expand bandwidth <MathFormula tex="B" /> all
                the way to infinity while holding transmit power fixed, thermal noise{' '}
                <MathFormula tex="N = N_0 B" /> grows proportionally and pulls SNR toward zero.
              </p>
              <p>
                Taking the limit yields <MathFormula tex="C_\infty = 70 / \ln 2 \approx 100.99\text{ Mbps}" />—only
                about <MathFormula tex="3.37\times" /> the original <MathFormula tex="30\text{ Mbps}" /> link, nowhere
                near <MathFormula tex="10\text{ Gbps}" />. Finite power imposes an unbreakable throughput ceiling,
                closing Section 6.1 before we build concrete error-correcting codes in Section 6.2.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
