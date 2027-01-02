import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { OtpAndIndCpaLab } from './labs/OtpAndIndCpaLab';

function XorAndModClockSvg() {
  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Left panel: 4-bit XOR bit mixing showing plaintext 1011 XOR key 0110 equals ciphertext 1101, and XORing key 0110 again recovers 1011. Right panel: mod 17 clock arithmetic showing 12 plus 9 wraps to 4, and 3 times 6 equals 18 which wraps to 1 (modular inverse)."
    >
      {/* Left Panel: 4-Bit XOR Mixing */}
      <rect x="14" y="12" width="396" height="286" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="212" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Bitwise XOR (⊕): Self-Inverting Bit Mixing
      </text>
      <text x="212" y="53" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Rule per bit: same bits → 0, different bits → 1 (b ⊕ b = 0)
      </text>

      <rect x="32" y="68" width="360" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="212" y="88" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0 ⊕ 0 = 0   |   0 ⊕ 1 = 1   |   1 ⊕ 0 = 1   |   1 ⊕ 1 = 0
      </text>
      <text x="212" y="110" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Flipping with a random 50/50 bit produces an exact 50/50 bit!
      </text>

      <rect x="32" y="138" width="360" height="68" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="212" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Encrypt (4-bit trace): c = m ⊕ k
      </text>
      <text x="212" y="177" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        m = 1011  ⊕  k = 0110  =&gt;  c = 1101
      </text>
      <text x="212" y="195" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Bit-by-bit: (1⊕0)=1, (0⊕1)=1, (1⊕1)=0, (1⊕0)=1
      </text>

      <rect x="32" y="218" width="360" height="66" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="212" y="238" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Decrypt: c ⊕ k = (m ⊕ k) ⊕ k = m ⊕ 0 = m
      </text>
      <text x="212" y="257" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        c = 1101  ⊕  k = 0110  =&gt;  m = 1011
      </text>
      <text x="212" y="274" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Exact cancellation without ever rounding or losing bits
      </text>

      {/* Right Panel: Modular Arithmetic Clock */}
      <rect x="430" y="12" width="396" height="286" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="628" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        B. Modular Arithmetic (mod 17): Exact Wrap-Around
      </text>
      <text x="628" y="53" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Remainder after dividing by prime p = 17 (values in {'{0..16}'})
      </text>

      {/* Clock circle */}
      <circle cx="534" cy="166" r="76" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.6" />
      <text x="534" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">0 (17)</text>
      <text x="600" y="170" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">4</text>
      <text x="534" y="232" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">8..9</text>
      <text x="472" y="170" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">12</text>
      <circle cx="534" cy="166" r="3" fill="var(--teal)" />
      {/* Arc from 12 wrapping past 0 to 4 */}
      <path d="M 484 152 A 54 54 0 0 1 584 152" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="4 3" />
      <text x="534" y="156" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        12 + 9 ≡ 4
      </text>
      <text x="534" y="178" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (mod 17)
      </text>

      {/* Worked mod 17 cards */}
      <rect x="626" y="72" width="184" height="64" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="718" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        1. Wrap-Around Add
      </text>
      <text x="718" y="110" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        12 + 9 = 21 = 1·17 + 4
      </text>
      <text x="718" y="126" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Remainder is 4 mod 17
      </text>

      <rect x="626" y="146" width="184" height="66" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="718" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        2. Exact Inverse (Prime p)
      </text>
      <text x="718" y="184" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        3 · 6 = 18 ≡ 1 (mod 17)
      </text>
      <text x="718" y="200" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        So 3⁻¹ ≡ 6 (mod 17)!
      </text>

      <rect x="626" y="222" width="184" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="718" y="242" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        3. One-Way Powers
      </text>
      <text x="718" y="260" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2³ mod 17 = 8 (easy)
      </text>
      <text x="718" y="276" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Find x in 2ˣ ≡ 8 (hard!)
      </text>
    </svg>
  );
}

function IndCpaGameSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="IND-CPA and IND-CCA2 security game diagram between a PPT Adversary A and Challenger C with encryption queries, challenge pair (m0, m1), ciphertext c*, and decryption oracle restriction c != c*"
    >
      <defs>
        <marker id="game-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="game-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="game-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Adversary Box */}
      <rect x="20" y="18" width="240" height="304" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="140" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        Adversary A (PPT)
      </text>
      <text x="140" y="62" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Bounded to poly(lambda) steps
      </text>

      <rect x="36" y="82" width="208" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Phase 1: Adaptive Queries
      </text>
      <text x="140" y="118" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Enc_k(m_i) [+ Dec_k in CCA2]
      </text>
      <text x="140" y="132" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Builds distinguisher table
      </text>

      <rect x="36" y="156" width="208" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="177" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Challenge Choice
      </text>
      <text x="140" y="194" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Pick |m_0| == |m_1|
      </text>
      <text x="140" y="209" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Length leakage allowed
      </text>

      <rect x="36" y="234" width="208" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="140" y="256" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Phase 2 &amp; Output Guess
      </text>
      <text x="140" y="274" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Queries c != c* (if CCA2)
      </text>
      <text x="140" y="292" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Outputs bit b&apos; in &#123;0, 1&#125;
      </text>

      {/* Challenger Box */}
      <rect x="580" y="18" width="240" height="304" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="700" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        Challenger C
      </text>
      <text x="700" y="62" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Samples k &lt;- Gen(1^lambda)
      </text>

      <rect x="596" y="82" width="208" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="700" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Secret Key &amp; Coin Flip
      </text>
      <text x="700" y="119" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        b &lt;- Uniform(&#123;0, 1&#125;)
      </text>
      <text x="700" y="133" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Hidden from Adversary A
      </text>

      <rect x="596" y="156" width="208" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="700" y="177" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Challenge Encryption
      </text>
      <text x="700" y="195" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        c* &lt;- Enc_k(m_b)
      </text>
      <text x="700" y="210" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Fresh randomness per call
      </text>

      <rect x="596" y="234" width="208" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="700" y="256" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Win Condition
      </text>
      <text x="700" y="274" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Pr[b&apos; == b] &lt;= 1/2 + negl
      </text>
      <text x="700" y="292" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Dec_k rejects c == c* in CCA2
      </text>

      {/* Center Message Lanes (x=266..574, center=420) */}
      <line x1="264" y1="104" x2="572" y2="104" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#game-arr-accent)" />
      <text x="420" y="96" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent)">
        1. Oracle query: m_i  [+ c_j if CCA2]
      </text>

      <line x1="576" y1="130" x2="268" y2="130" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#game-arr-ok)" />
      <text x="420" y="146" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Returns c_i = Enc_k(m_i)  [Dec_k(c_j)]
      </text>

      <line x1="264" y1="176" x2="572" y2="176" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#game-arr-accent)" />
      <text x="420" y="168" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent)">
        3. Challenge pair: (m_0, m_1)
      </text>

      <line x1="576" y1="208" x2="268" y2="208" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#game-arr-ok)" />
      <text x="420" y="224" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        4. Challenge ciphertext: c* = Enc_k(m_b)
      </text>

      <line x1="264" y1="268" x2="572" y2="268" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#game-arr-warn)" />
      <text x="420" y="259" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--warn)">
        5. Final guess b&apos; (after Phase 2 queries c != c*)
      </text>
    </svg>
  );
}

function AesRoundSvg() {
  const stages = [
    {
      name: 'Input State',
      sub: '4x4 Bytes (128b)',
      detail: 'Column-major grid',
      math: 's[r,c] in GF(2^8)',
      tone: 'default' as const,
    },
    {
      name: '1. SubBytes',
      sub: 'Non-linear S-box',
      detail: 'GF(2^8) inv + affine',
      math: 'Breaks algebraic linearity',
      tone: 'accent' as const,
    },
    {
      name: '2. ShiftRows',
      sub: 'Row byte cyclic',
      detail: 'Row i << i bytes',
      math: 'Spreads across columns',
      tone: 'teal' as const,
    },
    {
      name: '3. MixColumns',
      sub: 'MDS Matrix Mul',
      detail: '4B column in GF(2^8)',
      math: 'Branch number = 5',
      tone: 'purple' as const,
    },
    {
      name: '4. AddRoundKey',
      sub: 'Key Mixing XOR',
      detail: 'State ^ RoundKey[r]',
      math: 'Omit MixCols in last rd',
      tone: 'ok' as const,
    },
  ];

  const toneColor = (t: (typeof stages)[number]['tone']) => {
    if (t === 'accent') return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
    if (t === 'teal') return { fill: 'var(--teal-soft)', stroke: 'var(--teal)' };
    if (t === 'purple') return { fill: 'var(--purple-soft)', stroke: 'var(--purple)' };
    if (t === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
    return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' };
  };

  return (
    <svg
      viewBox="0 0 840 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="NIST FIPS 197 AES round pipeline showing Input State, SubBytes, ShiftRows, MixColumns, and AddRoundKey over a 4 by 4 byte matrix in GF(2^8)"
    >
      <defs>
        <marker id="aes-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {stages.map((st, idx) => {
        const x = 22 + idx * 160;
        const { fill, stroke } = toneColor(st.tone);
        return (
          <g key={st.name}>
            <rect x={x} y="18" width="142" height="214" rx="9" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x={x + 71} y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              {st.name}
            </text>
            <text x={x + 71} y="58" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
              {st.sub}
            </text>

            {/* Mini 4x4 state grid */}
            <g transform={`translate(${x + 27}, 72)`}>
              {[0, 1, 2, 3].map((r) =>
                [0, 1, 2, 3].map((c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 22}
                    y={r * 22}
                    width="19"
                    height="19"
                    rx="3"
                    fill="var(--bg-elevated)"
                    stroke={r === 1 && idx === 2 ? 'var(--teal)' : c === 0 && idx === 3 ? 'var(--purple)' : 'var(--border-strong)'}
                    strokeWidth={r === 1 && idx === 2 ? '1.6' : c === 0 && idx === 3 ? '1.6' : '1'}
                  />
                ))
              )}
            </g>

            <text x={x + 71} y="190" textAnchor="middle" fontSize="9.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {st.detail}
            </text>
            <text x={x + 71} y="212" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
              {st.math}
            </text>

            {idx < stages.length - 1 && (
              <line
                x1={x + 144}
                y1="125"
                x2={x + 158}
                y2="125"
                stroke="var(--text-muted)"
                strokeWidth="1.8"
                markerEnd="url(#aes-arr)"
              />
            )}
          </g>
        );
      })}

      {/* Bottom Summary Strip */}
      <rect x="22" y="250" width="782" height="62" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="40" y="274" fontSize="11" fontWeight="700" fill="var(--text)">
        NIST FIPS 197 Parameters (128-bit Fixed Block PRP):
      </text>
      <text x="40" y="295" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        AES-128: 10 rounds · AES-192: 12 rounds · AES-256: 14 rounds · Field: GF(2^8) = F_2[x]/(x^8+x^4+x^3+x+1)
      </text>
    </svg>
  );
}

export const secrecyAndSecurityGamesTopic: Topic = {
  id: 'secrecy-and-security-games',
  number: '1',
  title: 'Information-Theoretic Secrecy, Security Games & PRPs',
  summary:
    'Build cryptography from first principles: Kerckhoffs’s principle, Shannon Perfect Secrecy and One-Time Pad reuse collapse, computational indistinguishability (IND-CPA / IND-CCA2), PRG/PRF/PRP switching bounds, and AES-128/256 hardware execution.',
  status: 'ready',
  sections: [
    {
      id: 'info-theoretic-otp',
      number: '1.1',
      title: 'Information-Theoretic Security & One-Time Pad',
      depth: 'concept',
      summary:
        'Separate public algorithms from secret keys, prove Shannon’s Perfect Secrecy bound |K| >= |M| on the One-Time Pad, and break reused pads via Two-Time Pad XOR crib dragging.',
      prerequisites: ['Bitwise XOR', 'Elementary discrete probability'],
      terms: [
        "Kerckhoffs's Principle",
        'Perfect Secrecy',
        'One-Time Pad (OTP)',
        'Two-Time Pad',
        'Crib Dragging',
      ],
      slides: [
        {
          id: 'kerckhoffs-and-threat-models',
          title: "Kerckhoffs's Principle & The Cryptographic Threat Model",
          subtitle: 'Why algorithms must be public while only short keys stay secret—starting from zero assumptions',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Assume the adversary knows the entire algorithm and hardware spec; security must reside exclusively in an easily rotated, high-entropy secret key.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--teal)', padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.2rem' }}>
                  Zero-Jargon Vocabulary Primer (On-Canvas Definitions)
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Plaintext</strong> (<MathFormula tex="m" />): readable data.{' '}
                  <strong>Ciphertext</strong> (<MathFormula tex="c" />): scrambled output sent over an untrusted network.{' '}
                  <strong>Key</strong> (<MathFormula tex="k" />): short secret bitstring held only by authorized parties.{' '}
                  <strong>Oracle</strong>: a black-box endpoint an attacker can query (e.g., an API that encrypts or
                  decrypts inputs on demand). <strong>HSM</strong> (<em>Hardware Security Module</em>): tamper-resistant
                  chip/appliance that guards secret keys.
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Kerckhoffs (1883) &amp; Shannon&apos;s Maxim</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      <em>&ldquo;The enemy knows the system.&rdquo;</em> Secret algorithms leak via binary disassembly or
                      hardware decapping. Open, public standards (block ciphers, hashes, and transport protocols you will
                      build across Chapters 2–6) earn decades of public cryptanalysis, while a leaked{' '}
                      <strong>key</strong> rotates in milliseconds.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Escalating Adversary Powers</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span className="mono">COA</span>
                        <span>Ciphertext-Only Attack (passive wiretapper)</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">KPA</span>
                        <span>Known-Plaintext Attack (e.g., fixed HTTP/JSON headers)</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">CPA</span>
                        <span>Chosen-Plaintext Attack (queries encryption oracle on <MathFormula tex="m_i" />)</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">CCA2</span>
                        <span>Adaptive Chosen-Ciphertext Attack (+ decryption oracle)</span>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Callout kind="invariant" title="Define Both Adversary Power AND Goal">
                A security guarantee is meaningless unless it specifies what the adversary can query (CPA vs. CCA2) and
                what winning means (recovering the key vs. distinguishing 1 bit of plaintext).
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read this slide:</strong> Start at the top Vocabulary Primer—notice that modern cryptography
                never hides <em>how</em> the math works; it hides only the short secret <strong>key</strong>{' '}
                <MathFormula tex="k" />. Auguste Kerckhoffs stated this rule for military telegraphs in 1883, and Claude
                Shannon restated it in 1949 as &ldquo;the enemy knows the system.&rdquo;
              </p>
              <p>
                Next, read the two side-by-side panels. Panel 1 explains <em>why</em> open algorithms beat &ldquo;security
                through obscurity&rdquo;: software ships to billions of phones and servers, so anyone can reverse-engineer
                the code, whereas a random key in RAM or an HSM can be rotated per session. Panel 2 ranks what an
                attacker can observe: passive wiretapping (<code>COA</code>) is far too weak because real messages start
                with predictable headers (<code>GET / HTTP/1.1</code>), handing attackers <code>KPA</code> and often{' '}
                <code>CPA</code> power whenever an API encrypts user-supplied fields!
              </p>
              <Callout kind="pitfall" title="Weak Adversary Models Give False Confidence">
                Whenever a vendor boasts about a &ldquo;proprietary cipher,&rdquo; treat it as a red flag: without open
                scrutiny under <code>CPA</code> and <code>CCA2</code> threat models, hidden biases almost always exist.
              </Callout>
            </>
          ),
          terms: ["Kerckhoffs's Principle"],
        },
        {
          id: 'xor-and-modular-arithmetic-primer',
          title: 'Bitwise XOR Mixing & Tiny-Prime Modular Arithmetic',
          subtitle: 'The two exact algebraic tools behind symmetric encryption and public-key trapdoors',
          tag: 'Concept · Worked Math Intuition',
          fragments: 2,
          takeaway:
            'XOR (⊕) gives reversible bit-by-bit mixing with zero carries, while modular arithmetic (mod p) creates a finite wrap-around clock where prime p guarantees exact multiplicative inverses.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <XorAndModClockSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Bitwise XOR Rules Symmetric Crypto
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Regular integer addition leaks carry bits and overflows; <strong>XOR</strong> (<MathFormula tex="\oplus" />)
                      keeps every bit independent. If key bit <MathFormula tex="k_i" /> is an unbiased 50/50 coin flip,
                      then <MathFormula tex="m_i \oplus k_i" /> is 50/50 regardless of whether <MathFormula tex="m_i" />{' '}
                      was <code>0</code> or <code>1</code>—and applying <MathFormula tex="\oplus k" /> a second time
                      undoes it cleanly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Why Modular Arithmetic Rules Public-Key Crypto
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Think of <MathFormula tex="a \bmod p" /> as a clock with <MathFormula tex="p" /> hours. When{' '}
                      <MathFormula tex="p" /> is prime (like <MathFormula tex="17" />), every nonzero value has a unique
                      inverse (<MathFormula tex="3 \cdot 6 \equiv 1 \pmod{17}" />), and forward powers like{' '}
                      <MathFormula tex="2^3 \bmod 17 = 8" /> are fast while reversing the exponent is hard at large{' '}
                      <MathFormula tex="p" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the diagram left to right:</strong> In <strong>Panel A</strong>, trace the 4-bit
                message <code>m = 1011</code> and random key <code>k = 0110</code> column by column: position 1 has{' '}
                <code>1 ⊕ 0 = 1</code>, position 2 has <code>0 ⊕ 1 = 1</code>, position 3 has <code>1 ⊕ 1 = 0</code>,
                and position 4 has <code>1 ⊕ 0 = 1</code>, producing ciphertext <code>c = 1101</code>. To decrypt, simply
                XOR <code>c</code> with the exact same <code>k = 0110</code>: because <code>k ⊕ k = 0</code> and{' '}
                <code>m ⊕ 0 = m</code>, the original <code>1011</code> pops right back out!
              </p>
              <p>
                In <strong>Panel B</strong>, trace the <code>mod 17</code> clock: starting at <code>12</code> and adding{' '}
                <code>9</code> steps clockwise wraps past <code>0</code> (17) and lands on <code>4</code>, because{' '}
                <code>21 = 1 × 17 + 4</code>. Notice box 2: because <code>17</code> is prime, <code>3</code> has an
                exact multiplicative inverse (<code>3 × 6 = 18 ≡ 1 mod 17</code>), which lets us &ldquo;divide&rdquo; in
                exact integer math without fractions!
              </p>
            </>
          ),
          terms: ['Bitwise XOR', 'Modular Arithmetic'],
        },
        {
          id: 'shannon-perfect-secrecy-otp',
          title: 'Shannon Perfect Secrecy & The One-Time Pad',
          subtitle: 'From a 4-bit worked key table to information-theoretic secrecy against infinite compute',
          tag: 'Concept · Formal Proof',
          takeaway:
            'A cipher achieves Perfect Secrecy iff observing C leaves the posterior plaintext distribution unchanged; Shannon proved this forces |K| >= |M|.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--ok)', padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                  4-Bit Worked One-Time Pad (OTP) Intuition Before the Proof
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Suppose an eavesdropper sees ciphertext <MathFormula tex="c = \texttt{1101}" /> (all 16 keys{' '}
                  <MathFormula tex="k \in \{0000 \dots 1111\}" /> were equally likely at probability{' '}
                  <MathFormula tex="1/16" />). Could the secret message have been <MathFormula tex="\texttt{1011}" />? Yes
                  (if <MathFormula tex="k = \texttt{0110}" />). Could it have been <MathFormula tex="\texttt{0000}" />? Yes
                  (if <MathFormula tex="k = \texttt{1101}" />). Could it have been <MathFormula tex="\texttt{1111}" />? Yes
                  (if <MathFormula tex="k = \texttt{0010}" />)! Every 4-bit message maps to{' '}
                  <MathFormula tex="\texttt{1101}" /> under <em>exactly one</em> key—so observing{' '}
                  <MathFormula tex="c" /> eliminates zero candidate messages!
                </div>
              </div>

              <Derivation
                title="Shannon Perfect Secrecy & Why the One-Time Pad Requires |K| >= |M|"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Symmetric Cipher Syntax',
                    tex: '\\Pi = (\\text{Gen}, \\text{Enc}, \\text{Dec}) \\text{ over } (\\mathcal{K}, \\mathcal{M}, \\mathcal{C}), \\quad \\Pr[\\text{Dec}_k(\\text{Enc}_k(m)) = m] = 1',
                    note: 'Before measuring secrecy, correctness requires Dec_k(Enc_k(m)) = m for every key k in K and message m in M.',
                  },
                  {
                    label: 'Perfect Secrecy Definition (Shannon 1949)',
                    tex: '\\forall m \\in \\mathcal{M},\\; \\forall c \\in \\mathcal{C} \\text{ with } \\Pr[C=c] > 0:\\quad \\Pr[M = m \\mid C = c] = \\Pr[M = m]',
                    note: 'Even with unbounded computing time, ciphertext c gives zero information beyond the adversary’s prior belief about M.',
                  },
                  {
                    label: 'One-Time Pad Construction',
                    tex: 'k \\xleftarrow{\\$} \\{0,1\\}^n, \\quad c = m \\oplus k, \\quad m = c \\oplus k',
                    note: 'For any fixed (m, c), there exists a unique key k = m XOR c mapping m to c. Hence Pr[C = c | M = m] = 2^(-n) regardless of m.',
                  },
                  {
                    label: 'Bayes Rule Proof for OTP',
                    tex: '\\Pr[M=m \\mid C=c] = \\frac{\\Pr[C=c \\mid M=m]\\Pr[M=m]}{\\sum_{m\'} \\Pr[C=c \\mid M=m\']\\Pr[M=m\']} = \\frac{2^{-n}\\Pr[M=m]}{2^{-n}\\cdot 1} = \\Pr[M=m]',
                    note: 'The 2^(-n) factor cancels completely: every plaintext is equally likely to have produced ciphertext c.',
                  },
                  {
                    label: 'Shannon Key-Length Lower Bound',
                    tex: '|\\mathcal{K}| < |\\mathcal{M}| \\implies \\exists m^* \\in \\mathcal{M} \\text{ unreachable from } c \\implies \\Pr[M = m^* \\mid C = c] = 0 \\neq \\Pr[M = m^*]',
                    note: 'Decrypting c with all |K| keys yields at most |K| candidate plaintexts. Any omitted m* is ruled out with certainty—destroying Perfect Secrecy!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Connecting the 4-bit box to Shannon&apos;s formal derivation:</strong> Look at the 4-bit
                example first. Because there are 16 possible 4-bit messages and 16 equally likely 4-bit keys, for{' '}
                <em>any</em> message <MathFormula tex="m" />, exactly one key <MathFormula tex="k = m \oplus \texttt{1101}" />{' '}
                produces ciphertext <MathFormula tex="\texttt{1101}" />. Now step through the 5-step Derivation below:
                Step 1 defines the cipher triple <code>(Gen, Enc, Dec)</code>; Step 2 states Shannon&apos;s 1949 rule
                that the posterior probability <MathFormula tex="\Pr[M=m \mid C=c]" /> equals the prior{' '}
                <MathFormula tex="\Pr[M=m]" />; Steps 3–4 prove via Bayes&apos; rule that the uniform{' '}
                <MathFormula tex="2^{-n}" /> factor cancels out.
              </p>
              <p>
                Step 5 exposes why the <strong>One-Time Pad (OTP)</strong> is impractical as a general protocol: if{' '}
                <MathFormula tex="|\mathcal{K}| < |\mathcal{M}|" /> (for example, a 3-bit key with 8 values encrypting a
                4-bit message with 16 values), trying every possible key on ciphertext <MathFormula tex="c" /> produces at
                most 8 candidate plaintexts—immediately ruling out the other 8 messages with 100% certainty!
              </p>
              <Callout kind="invariant" title="No Authentication in Raw OTP">
                Even when used once, OTP provides zero integrity: an active attacker who flips bit <code>i</code> of{' '}
                <code>c</code> flips bit <code>i</code> of <code>m</code> predictably (malleability).
              </Callout>
            </>
          ),
          terms: ['Perfect Secrecy', 'One-Time Pad (OTP)'],
          references: [
            {
              label: 'Communication Theory of Secrecy Systems',
              authors: 'Claude E. Shannon',
              venue: 'Bell System Technical Journal',
              year: 1949,
            },
          ],
        },
        {
          id: 'two-time-pad-crib-dragging',
          title: 'The Two-Time Pad Collapse: C1 ^ C2 = P1 ^ P2',
          subtitle: 'Why reusing an OTP key or stream-cipher keystream leaks both plaintexts via crib dragging',
          tag: 'Concept · Worked Attack',
          takeaway:
            'XORing two ciphertexts encrypted under the same pad eliminates K completely, letting crib dragging peel apart P1 and P2.',
          visual: (
            <StateTrace
              title="Crib Dragging Across C1 ^ C2 (8-Byte Slice: P1='send the', P2='user=ali')"
              columns={['Buffer / Register', 'Hex / ASCII State', 'Cryptanalytic Step']}
              steps={[
                {
                  label: 'Intercept C1, C2',
                  summary: 'Eve captures two 8-byte ciphertexts encrypted with the SAME 8-byte OTP pad K = 4a 91 2c 7f e3 18 55 a4.',
                  state: {
                    'C1 (hex)': '39 f4 42 1b c3 6c 3d c1',
                    'C2 (hex)': '3f e2 49 0d de 79 39 cd',
                    'C1 ^ C2': '(not yet computed)',
                    'Crib guess': '—',
                    'Recovered': '—',
                  },
                },
                {
                  label: 'Cancel Key K',
                  summary: 'Eve computes C1 ^ C2. Since K ^ K = 0, the unknown random pad vanishes algebraically!',
                  state: {
                    'C1 (hex)': '39 f4 42 1b c3 6c 3d c1',
                    'C2 (hex)': '3f e2 49 0d de 79 39 cd',
                    'C1 ^ C2': '06 16 0b 16 1d 15 04 0c  (= P1 ^ P2)',
                    'Crib guess': '—',
                    'Recovered': '—',
                  },
                },
                {
                  label: 'Drag "the " @ offset 0',
                  status: 'fault',
                  summary: 'Wrong offset! XORing "the " (74 68 65 20) at bytes [0..3] yields non-ASCII control bytes (0x72, 0x7e, 0x6e, 0x36).',
                  state: {
                    'C1 (hex)': '39 f4 42 1b c3 6c 3d c1',
                    'C2 (hex)': '3f e2 49 0d de 79 39 cd',
                    'C1 ^ C2': '06 16 0b 16 1d 15 04 0c',
                    'Crib guess': '"the " @ offset 0 (74 68 65 20)',
                    'Recovered': '72 7e 6e 36 ("r~n6" — implausible)',
                  },
                },
                {
                  label: 'Drag " the" @ offset 4',
                  status: 'ok',
                  summary: 'Offset 4: " the" (20 74 68 65) ^ (1d 15 04 0c) = 3d 61 6c 69 ("=ali") — P1 & P2 unravel!',
                  state: {
                    'C1 (hex)': '39 f4 42 1b c3 6c 3d c1',
                    'C2 (hex)': '3f e2 49 0d de 79 39 cd',
                    'C1 ^ C2': '06 16 0b 16 1d 15 04 0c',
                    'Crib guess': '" the" @ offset 4 (20 74 68 65)',
                    'Recovered': '3d 61 6c 69 ("=ali" from "user=alice"!) -> P1 & P2 unravel!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the trace step by step:</strong> In <strong>Step 1</strong>, Eve intercepts two
                8-byte hex ciphertexts <code>C1</code> and <code>C2</code> encrypted with the same pad <code>K</code>.
                In <strong>Step 2</strong>, Eve XORs them byte-for-byte (<code>0x39 ^ 0x3f = 0x06</code>,{' '}
                <code>0xf4 ^ 0xe2 = 0x16</code>, ...), canceling the unknown key <code>K</code> completely:
              </p>
              <MathFormula tex="C_1 \oplus C_2 = (P_1 \oplus K) \oplus (P_2 \oplus K) = P_1 \oplus P_2" display />
              <p>
                Now look at <strong>Steps 3–4 (Crib Dragging)</strong>: Eve guesses a common English word like{' '}
                <code>&quot;the &quot;</code> (ASCII hex <code>74 68 65 20</code>) and XORs it against{' '}
                <code>C1 ^ C2</code>. At offset 0 (Step 3), she gets gibberish <code>&quot;r~n6&quot;</code>, proving
                neither message starts with <code>&quot;the &quot;</code>. Sliding to offset 4 (Step 4) with{' '}
                <code>&quot; the&quot;</code> yields clean ASCII <code>&quot;=ali&quot;</code>—confirming{' '}
                <code>P2</code> contains <code>&quot;user=ali&quot;</code> and letting both plaintexts unzip cleanly!
                Any stream cipher (e.g., RC4, AES-CTR, ChaCha20) that reuses a keystream suffers this exact collapse.
              </p>
            </>
          ),
          terms: ['Two-Time Pad', 'Crib Dragging'],
        },
        {
          id: 'check-otp-perfect-secrecy',
          title: 'Retrieval Check: Perfect Secrecy & Pad Reuse',
          subtitle: 'Verify why OTP breaks under reuse and why |K| >= |M| is non-negotiable',
          tag: 'Check · Section 1.1',
          visual: (
            <CheckQuestion
              scenario="An engineer proposes encrypting 10 MB database backups using a 128-bit truly random TRNG (True Random Number Generator) key repeated cyclically every 16 bytes (k[i mod 16]), arguing 'each key byte came from quantum hardware noise.'"
              prompt="Which statement accurately diagnoses the cryptographic flaw in this design?"
              options={[
                {
                  id: 'a',
                  label: 'It fails only if the TRNG hardware output is biased',
                  detail: 'With uniform TRNG bytes, repeating a 16-byte pad preserves secrecy across blocks.',
                },
                {
                  id: 'b',
                  label: 'It violates |K| >= |M| and creates a multi-time pad leak',
                  detail: 'XORing blocks 16 bytes apart cancels K, letting crib dragging recover plaintexts.',
                },
                {
                  id: 'c',
                  label: 'It remains IND-CPA secure if each backup uses a new filename',
                  detail: 'Metadata separation isolates files and blocks cross-block XOR cancellation.',
                },
                {
                  id: 'd',
                  label: 'It fails only against an attacker who holds a quantum computer',
                  detail: 'Classical PPT adversaries cannot break XOR pads without searching 2^128 keys.',
                },
              ]}
              correctId="b"
              explanation="Even with a perfect 128-bit TRNG key, repeating k[i mod 16] violates Shannon's |K| >= |M| bound and collapses into a multi-time pad: C[j] ^ C[j+16] = P[j] ^ P[j+16], enabling trivial crib dragging across 16-byte columns (a classic Vigenere-over-XOR break)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Notice the trap—the engineer brags about{' '}
                <em>quantum hardware noise</em> (perfect randomness per byte), hoping quality substitutes for length.
                Walk through what happens to byte <code>j</code> and byte <code>j + 16</code> of the encrypted backup:
                both are XORed with the exact same key byte <code>k[j mod 16]</code>.
              </p>
              <p>
                Hardware entropy quality cannot compensate for key reuse or insufficient key length. Repeating a 16-byte
                pad across 10 MB violates Shannon&apos;s <MathFormula tex="|K| \ge |M|" /> bound and collapses into a
                repeating-key Vigenere cipher over byte-by-byte XOR: computing{' '}
                <code>C[j] ^ C[j + 16]</code> cancels the key completely and exposes <code>P[j] ^ P[j + 16]</code>{' '}
                for crib dragging across every 16-byte column.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'computational-security-prp-aes',
      number: '1.2',
      title: 'Computational Security Games, PRGs, PRFs & AES',
      depth: 'mechanism',
      summary:
        'Relax unbounded adversaries to PPT algorithms with negligible advantage, formalize IND-CPA and IND-CCA2 games, prove the PRP/PRF Switching Lemma, and inspect AES-128/256 (FIPS 197) + AES-NI.',
      prerequisites: ['Section 1.1', 'Asymptotic complexity (polynomial vs exponential)'],
      terms: [
        'PPT Adversary',
        'Negligible Function',
        'IND-CPA',
        'IND-CCA2',
        'PRG',
        'PRF',
        'PRP',
        'PRP/PRF Switching Lemma',
        'AES (FIPS 197)',
        'AES-NI',
      ],
      slides: [
        {
          id: 'ppt-adversary-negligible',
          title: 'Computational Security: PPT Adversaries & Negligible Functions',
          subtitle: 'From a tiny 4-bit vs. 128-bit guessing game to formal polynomial-time bounds',
          tag: 'Mechanism · Asymptotics',
          fragments: 2,
          takeaway:
            'Computational security bounds adversaries to Probabilistic Polynomial Time (PPT) and requires break advantage to shrink faster than any inverse polynomial 1/p(lambda).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--teal)', padding: '0.55rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.2rem' }}>
                  Concrete Tiny-Number Intuition: Key Space &amp; Distinguisher Advantage
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Blindly guessing a secret bit succeeds with <MathFormula tex="\Pr = 0.50" />. If a broken 4-bit cipher
                  (<MathFormula tex="2^4 = 16" /> keys) lets an attacker brute-force all 16 keys in microseconds, they win
                  with <MathFormula tex="\Pr = 1.0" /> (<strong>advantage</strong>{' '}
                  <MathFormula tex="|1.0 - 0.5| = 0.5" />). Even a 1% bias (<MathFormula tex="\Pr = 0.51" />) gives
                  advantage <MathFormula tex="0.01" />, which repeating <MathFormula tex="10{,}000" /> times amplifies to
                  certainty. At <MathFormula tex="\lambda = 128" /> bits, brute force needs{' '}
                  <MathFormula tex="2^{128}" /> steps—and any leak must stay below <MathFormula tex="\approx 2^{-128}" />.
                </div>
              </div>

              <MetricChart
                title="Why 2^(-lambda) Beats Every Polynomial Adversary at lambda = 128"
                defaultScale="log"
                items={[
                  {
                    label: 'Adversary Work (2^64 ops)',
                    sublabel: 'Feasible nation-state / cluster search',
                    value: 1.84e19,
                    displayValue: '2^64 (~1.8e19)',
                    tone: 'warn',
                  },
                  {
                    label: 'Poly Ceiling (lambda^8 @ 128)',
                    sublabel: 'High-degree polynomial bound',
                    value: 7.2e16,
                    displayValue: '128^8 (~7.2e16)',
                    tone: 'accent',
                  },
                  {
                    label: 'AES-128 Key Space (2^128)',
                    sublabel: 'Inverse advantage 1 / negl(128)',
                    value: 3.4e38,
                    displayValue: '2^128 (~3.4e38)',
                    tone: 'ok',
                  },
                ]}
                footnote="Log10 scale illustrates the chasm between polynomial attack budgets and 128-bit exponential key spaces."
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. PPT Adversary</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <strong>Probabilistic Polynomial Time (PPT):</strong> a randomized algorithm{' '}
                      <MathFormula tex="\mathcal{A}(1^\lambda)" /> halting in <MathFormula tex="\text{poly}(\lambda)" />{' '}
                      steps, where <MathFormula tex="\lambda" /> is the <strong>security parameter</strong> (e.g.,{' '}
                      <MathFormula tex="\lambda = 128" /> key bits).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Negligible Function</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\epsilon(\lambda)" /> is negligible if{' '}
                      <MathFormula tex="\forall c > 0,\; \exists \lambda_0:\; \lambda > \lambda_0 \implies \epsilon(\lambda) < \lambda^{-c}" />.
                      Notice: <MathFormula tex="\text{negl}(\lambda) \cdot \text{poly}(\lambda)" /> stays negligible!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the visual top-to-bottom:</strong> Start with the 4-bit box: it explains why
                modern cryptography relaxes Shannon&apos;s infinite-compute standard. A 4-bit key (16 possibilities) can be
                searched in nanoseconds; even a tiny 0.01 advantage lets an attacker recover secrets via repeated trials.
                Now look at the <code>MetricChart</code>: on a logarithmic scale, even a generous polynomial attacker
                running <MathFormula tex="128^8 \approx 7.2 \times 10^{16}" /> steps or a massive <MathFormula tex="2^{64}" />{' '}
                cluster is 19 orders of magnitude below the <MathFormula tex="2^{128}" /> bar!
              </p>
              <p>
                Panels 1 and 2 formalize those two bars: <strong>PPT</strong> bounds the attacker&apos;s runtime to
                polynomial in security parameter <MathFormula tex="\lambda" />, and <strong>negligible</strong> ensures
                the attacker&apos;s success probability shrinks faster than every inverse polynomial{' '}
                <MathFormula tex="1/\lambda^c" />—meaning even repeating the attack polynomially many times keeps total
                win probability essentially zero.
              </p>
              <Callout kind="production" title="Concrete vs. Asymptotic Security">
                Asymptotic definitions use <MathFormula tex="\lambda \to \infty" />, while production standards fix
                concrete bounds <MathFormula tex="(t, q, \epsilon)" />: e.g. an attacker making at most{' '}
                <MathFormula tex="q" /> queries in time <MathFormula tex="t" /> achieves advantage at most{' '}
                <MathFormula tex="\epsilon" />.
              </Callout>
            </>
          ),
          terms: ['PPT Adversary', 'Negligible Function'],
        },
        {
          id: 'ind-cpa-and-ind-cca2-games',
          title: 'Security Games: Semantic Security, IND-CPA & IND-CCA2',
          subtitle: 'Formalizing ciphertext indistinguishability against chosen-plaintext and chosen-ciphertext attacks',
          tag: 'Mechanism · Security Games',
          fragments: 2,
          takeaway:
            'IND-CPA guarantees ciphertext hides which equal-length message was encrypted even under chosen queries; IND-CCA2 adds a decryption oracle (c != c*) to catch malleability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <IndCpaGameSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">IND-CPA (Indistinguishability under CPA)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Equivalent to <strong>semantic security</strong> (hiding every single bit of plaintext). Concrete
                      4-bit example: if <MathFormula tex="\text{Enc}_k" /> is deterministic, <MathFormula tex="\mathcal{A}" />{' '}
                      queries <MathFormula tex="m_0 = \texttt{0101}" /> in Phase 1, records <MathFormula tex="c_0 = \texttt{1001}" />,
                      sends challenge <MathFormula tex="(\texttt{0101}, \texttt{1110})" />, and checks{' '}
                      <MathFormula tex="c^* \stackrel{?}{=} \texttt{1001}" /> to win 100%! Thus IND-CPA forces random IVs/nonces.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">IND-CCA2 (Adaptive Chosen-Ciphertext)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Grants <MathFormula tex="\mathcal{A}" /> a decryption oracle <MathFormula tex="\text{Dec}_k(c)" />{' '}
                      for any <MathFormula tex="c \neq c^*" /> (even in Phase 2 after seeing <MathFormula tex="c^*" />).
                      Unauthenticated XOR stream ciphers fail trivially: flip bit 0 of <MathFormula tex="c^*" /> to get{' '}
                      <MathFormula tex="c'" />, query <MathFormula tex="\text{Dec}_k(c')" />, and flip bit 0 back!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk step-by-step through the 5 message lanes in the diagram:</strong> On the left sits the
                bounded <strong>Adversary A (PPT)</strong>; on the right sits the honest <strong>Challenger C</strong>,
                who samples a secret key <MathFormula tex="k" /> and flips a hidden fair coin <MathFormula tex="b \in \{0,1\}" />.
              </p>
              <ol>
                <li>
                  <strong>Lane 1–2 (Phase 1 Queries):</strong> Before committing to a target, A submits arbitrary
                  messages <MathFormula tex="m_i" /> to C&apos;s encryption oracle and receives ciphertexts{' '}
                  <MathFormula tex="c_i" /> (and in IND-CCA2, may also decrypt chosen ciphertexts{' '}
                  <MathFormula tex="c_j" />).
                </li>
                <li>
                  <strong>Lane 3–4 (Challenge):</strong> A picks two equal-length plaintexts <MathFormula tex="(m_0, m_1)" />{' '}
                  (e.g., <code>0101</code> vs <code>1110</code>). C encrypts <em>only</em> <MathFormula tex="m_b" /> and
                  returns <MathFormula tex="c^*" />. (Equal length is required because standard encryption does not hide
                  message length.)
                </li>
                <li>
                  <strong>Lane 5 (Phase 2 &amp; Guess):</strong> In IND-CCA2, A can keep querying decryption on any{' '}
                  <MathFormula tex="c \neq c^*" />—so any scheme where tweaking 1 bit of <MathFormula tex="c^*" />{' '}
                  still decrypts usefully breaks immediately! Finally, A outputs bit <MathFormula tex="b'" /> and wins if
                  its advantage <MathFormula tex="|\Pr[b' = b] - 1/2|" /> is non-negligible.
                </li>
              </ol>
              <MathFormula
                tex="\text{Adv}^{\text{IND-CPA}}_{\Pi}(\mathcal{A}) = \left|\Pr[b' = b] - \frac{1}{2}\right| \le \text{negl}(\lambda)"
                display
              />
              <Callout kind="pitfall" title="IND-CPA Is Necessary, NOT Sufficient for Active Networks">
                Randomized counter or chaining modes can achieve IND-CPA, yet still fail IND-CCA2 because an active
                network attacker can tamper with ciphertext bytes undetected. Modern systems require Authenticated
                Encryption (AEAD, Chapters 2–3) to achieve IND-CCA2.
              </Callout>
            </>
          ),
          terms: ['IND-CPA', 'IND-CCA2'],
          references: [
            {
              label: 'Probabilistic Encryption',
              authors: 'Shafi Goldwasser, Silvio Micali',
              venue: 'Journal of Computer and System Sciences',
              year: 1984,
            },
          ],
        },
        {
          id: 'prg-prf-prp-switching',
          title: 'PRGs, PRFs, PRPs & The PRP/PRF Switching Lemma',
          subtitle: 'Replacing the huge OTP key with a 128-bit seed, and bounding birthday collisions',
          tag: 'Mechanism · Reductions',
          fragments: 1,
          takeaway:
            'A PRG stretches a short seed into a stream cipher; a keyed PRF/PRP yields multi-message IND-CPA via the Hybrid Argument up to the birthday bound q^2 / 2^(n+1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--teal)', padding: '0.55rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.2rem' }}>
                  Tiny 2-Bit Concrete Intuition: PRG vs. PRF vs. PRP
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>PRG (Pseudorandom Generator):</strong> stretches one short random seed (e.g. 128 bits) into a
                  long random-looking bitstring. <strong>PRF (Pseudorandom Function):</strong> keyed lookup{' '}
                  <MathFormula tex="F_k(x)" />—on 2-bit blocks <MathFormula tex="\{00,01,10,11\}" />, a random function
                  allows output collisions like <MathFormula tex="F_k(00)=10, F_k(01)=10" />.{' '}
                  <strong>PRP (Pseudorandom Permutation):</strong> an invertible bijection (every block cipher)—every
                  output is distinct (e.g., <MathFormula tex="00 \mapsto 10, 01 \mapsto 11, 10 \mapsto 00, 11 \mapsto 01" />),
                  so outputs <em>never</em> collide!
                </div>
              </div>

              <Derivation
                title="PRP / PRF Switching Lemma (Why 64-bit Blocks Break at 32 GB)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'PRG -> Stream Cipher (Computational OTP)',
                    tex: 'G: \\{0,1\\}^\\lambda \\to \\{0,1\\}^{\\ell(\\lambda)}, \\quad \\left|\\Pr[D(G(s))=1] - \\Pr[D(r)=1]\\right| \\le \\text{negl}(\\lambda)',
                    note: 'By a Hybrid Argument across q blocks, swapping real PRG outputs one by one keeps multi-message IND-CPA advantage <= q * Adv_PRG.',
                  },
                  {
                    label: 'PRF vs. PRP Interface',
                    tex: 'F_k: \\{0,1\\}^n \\to \\{0,1\\}^n \\text{ (random function)} \\quad \\text{vs.} \\quad P_k: \\{0,1\\}^n \\xrightarrow{\\sim} \\{0,1\\}^n \\text{ (bijection)}',
                    note: 'A PRF allows output collisions (F(x1) = F(x2)); a PRP is invertible (a block cipher) so outputs on distinct inputs NEVER collide.',
                  },
                  {
                    label: 'Distinguishing Game Over q Distinct Queries',
                    tex: '\\text{Event } \\text{Coll}: \\exists i \\neq j \\in \\{1..q\\} \\text{ with } y_i = y_j',
                    note: 'Until a collision occurs in the random function oracle, sampling with vs. without replacement induces the EXACT same distribution!',
                  },
                  {
                    label: 'PRP/PRF Switching Lemma (Birthday Bound)',
                    tex: '\\left|\\Pr[\\mathcal{A}^{P} = 1] - \\Pr[\\mathcal{A}^{F} = 1]\\right| \\le \\Pr[\\text{Coll}] \\le \\binom{q}{2} 2^{-n} \\le \\frac{q^2}{2^{n+1}}',
                    note: 'For 64-bit blocks (3DES, n=64), Coll hits ~50% around q = 2^32 blocks (~32 GB, Sweet32 attack). For 128-bit AES (n=128), 50% requires q ~ 2^64 blocks!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="Hybrid Argument Intuition">
                  To prove encrypting <MathFormula tex="q" /> messages is secure, construct{' '}
                  <MathFormula tex="q + 1" /> intermediate games <MathFormula tex="H_0, \dots, H_q" /> swapping one
                  pseudorandom block per step for true randomness. Triangle inequality sums the{' '}
                  <MathFormula tex="q" /> tiny distinguisher gaps.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Start with the 2-bit concrete contrast above the derivation:</strong> Because a 2-bit space has
                only 4 possible outputs, if you query a random function on 3 distinct inputs, there is already a strong
                chance two outputs repeat—whereas a permutation (<code>PRP</code>) can <em>never</em> repeat an output on
                distinct inputs! That single difference is the entire intuition behind the{' '}
                <strong>PRP/PRF Switching Lemma</strong> in Steps 2–4.
              </p>
              <p>
                Specifically, until a collision happens in the <code>PRF</code> oracle, its outputs look identical to a
                bijection. By the birthday paradox across <MathFormula tex="\binom{q}{2}" /> pairs of <MathFormula tex="n" />-bit
                blocks, the collision probability stays tiny until <MathFormula tex="q \approx 2^{n/2}" />. For legacy
                64-bit ciphers (DES, 3DES, Blowfish), <MathFormula tex="2^{32}" /> 8-byte blocks equals just 32 GB
                (exploited in the Sweet32 TLS attack); moving to 128-bit blocks pushes that wall to{' '}
                <MathFormula tex="2^{64}" /> blocks (256 exabytes).
              </p>
            </>
          ),
          terms: ['PRG', 'PRF', 'PRP', 'PRP/PRF Switching Lemma'],
        },
        {
          id: 'lab-otp-and-ind-cpa',
          title: 'Interactive Lab: Two-Time Pad Crib Dragging & IND-CPA Distinguisher',
          subtitle: 'Predict, observe, and explain XOR key cancellation and distinguisher games live',
          tag: 'Interactive Lab · POE',
          takeaway:
            'Reused OTP pads collapse under XOR crib dragging, while deterministic or 1-bit-biased ciphers leak b with non-negligible IND-CPA advantage.',
          visual: <OtpAndIndCpaLab />,
          notes: (
            <>
              <p>
                Use this simulator to test four concrete scenarios step-by-step:
              </p>
              <ol>
                <li>
                  <strong>Two-Time Pad XOR:</strong> Compute <code>C1 ^ C2</code> and drag ASCII cribs across the
                  result until readable plaintext emerges.
                </li>
                <li>
                  <strong>Deterministic ECB:</strong> Watch Phase 1 oracle queries immediately identify the Phase 2
                  challenge ciphertext with advantage <code>0.5</code> (100% win rate).
                </li>
                <li>
                  <strong>1-Bit Biased PRG:</strong> Run 64 trials to watch even a single biased bit give{' '}
                  <MathFormula tex="\text{Adv} = 0.25" />.
                </li>
                <li>
                  <strong>Fresh-IV CTR:</strong> Observe why fresh random IVs keep repeated queries unlinkable.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'aes-fips-197-internals',
          title: 'AES-128 / AES-256 Internals (NIST FIPS 197)',
          subtitle: 'How a practical 128-bit keyed PRP transforms a 4x4 byte matrix across 10–14 rounds',
          tag: 'Internals · Block Cipher',
          takeaway:
            'AES alternates SubBytes (non-linear S-box), ShiftRows, MixColumns (MDS diffusion), and AddRoundKey in GF(2^8) for 10, 12, or 14 rounds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.5rem 0.85rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>Vocabulary:</strong> <strong>AES</strong> (<em>Advanced Encryption Standard</em>, NIST FIPS 197)
                  is a <strong>Substitution-Permutation Network (SPN)</strong> alternating non-linear byte substitution (
                  <strong>S-box</strong> in the 256-element finite field <MathFormula tex="\text{GF}(2^8)" />) with linear
                  diffusion (<strong>MDS</strong> = Maximum Distance Separable matrix, ensuring every input byte change
                  spreads widely).
                </div>
              </div>
              <AesRoundSvg />
              <BitField
                title="AES Key Variants & Round Structure (NIST FIPS 197)"
                wordWidthLabel="Fixed 128-bit block · Key variants"
                segments={[
                  {
                    id: 'aes-128',
                    bits: '128-bit Key',
                    name: 'AES-128 (Nr = 10)',
                    value: '11 RoundKeys',
                    widthWeight: 2,
                    tone: 'accent',
                    description:
                      'Expands 16-byte key into 11 x 128-bit round keys. Initial AddRoundKey + 9 full rounds + 1 final round (without MixColumns).',
                    hardwareEffect: '10 aesenc/aesenclast instructions (~4 cycles latency, pipelined ~1/cycle throughput on modern x86).',
                  },
                  {
                    id: 'aes-192',
                    bits: '192-bit Key',
                    name: 'AES-192 (Nr = 12)',
                    value: '13 RoundKeys',
                    widthWeight: 2,
                    tone: 'teal',
                    description:
                      'Expands 24-byte key into 13 x 128-bit round keys across 12 rounds. Rarely chosen over AES-128 or AES-256.',
                  },
                  {
                    id: 'aes-256',
                    bits: '256-bit Key',
                    name: 'AES-256 (Nr = 14)',
                    value: '15 RoundKeys',
                    widthWeight: 3,
                    tone: 'ok',
                    description:
                      'Expands 32-byte key into 15 x 128-bit round keys across 14 rounds. Recommended when post-quantum Grover search (~2^128) is modeled.',
                    hardwareEffect: '40% higher latency than AES-128 (14 vs 10 dependent rounds), still multi-GB/s per core with AES-NI.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the pipeline diagram left to right:</strong> AES treats a 16-byte block as a 4×4
                byte matrix (<code>Input State</code>). Each round passes that matrix through four invertible stages:
              </p>
              <ol>
                <li>
                  <strong>1. SubBytes:</strong> Replaces each byte independently using a fixed non-linear{' '}
                  <code>S-box</code> (multiplicative inverse in <MathFormula tex="\text{GF}(2^8)" /> plus an affine
                  bit map — for example, input byte <code>0x53</code> always maps to <code>0xed</code>), destroying
                  linear algebra attacks.
                </li>
                <li>
                  <strong>2. ShiftRows:</strong> Cyclically shifts row <MathFormula tex="i" /> left by{' '}
                  <MathFormula tex="i" /> bytes so bytes from every column scatter into four different columns.
                </li>
                <li>
                  <strong>3. MixColumns:</strong> Multiplies each 4-byte column by an invertible <code>MDS</code> matrix
                  (branch number 5), guaranteeing full diffusion across all 16 bytes after just 2 rounds!
                </li>
                <li>
                  <strong>4. AddRoundKey:</strong> XORs the 128-bit round subkey into the state. Notice the last round
                  omits <code>MixColumns</code> because an unkeyed linear mix after the final key XOR can be inverted by
                  anyone and adds zero security.
                </li>
              </ol>
            </>
          ),
          terms: ['AES (FIPS 197)'],
        },
        {
          id: 'aes-ni-hardware-execution',
          title: 'Hardware AES-NI: Constant-Time Rounds in Silicon',
          subtitle: 'Why aesenc / aesenclast replace secret-indexed T-tables and defeat cache timing',
          tag: 'Internals · x86-64 ISA',
          takeaway:
            'Software AES lookup T-tables leak keys through L1 cache-line timing; x86-64 AES-NI computes an entire round inside one constant-time xmm instruction.',
          visual: (
            <CodeWalkthrough
              title="x86-64 AES-128 Single-Block Encryption with AES-NI"
              filename="aes128_ni.asm"
              language="nasm"
              code={`aes128_encrypt_block:
    ; rdi = ptr to 16B plaintext, rsi = ptr to 11x16B round keys
    movdqu  xmm0, [rdi]          ; load 128-bit state into XMM0
    movdqu  xmm1, [rsi]          ; load RoundKey[0]
    pxor    xmm0, xmm1           ; initial AddRoundKey

    aesenc  xmm0, [rsi + 16]     ; Round 1: SubBytes+ShiftRows+MixCols+AddKey
    aesenc  xmm0, [rsi + 32]     ; Round 2
    aesenc  xmm0, [rsi + 48]     ; Round 3
    ; ... rounds 4..9 omitted for brevity ...
    aesenc  xmm0, [rsi + 144]    ; Round 9

    aesenclast xmm0, [rsi + 160] ; Round 10: SubBytes+ShiftRows+AddKey (no MixCols)
    movdqu  [rdi], xmm0          ; store 128-bit ciphertext block
    ret`}
              steps={[
                {
                  title: 'Load State & Initial Key Whitening',
                  lines: [3, 4, 5],
                  tag: 'Round 0',
                  explanation:
                    'Plaintext sits in 128-bit SSE register xmm0. Initial pxor mixes RoundKey[0] before round 1 begins.',
                },
                {
                  title: 'Full Hardware Rounds (aesenc)',
                  lines: [7, 8, 9, 11],
                  tag: 'Rounds 1..9',
                  explanation:
                    'Each aesenc instruction executes SubBytes, ShiftRows, MixColumns, and AddRoundKey in fixed-latency combinational logic—zero data-dependent memory lookups.',
                },
                {
                  title: 'Final Round (aesenclast)',
                  lines: [13, 14],
                  tag: 'Round 10',
                  explanation:
                    'aesenclast omits MixColumns per FIPS 197 and produces the final 128-bit ciphertext block directly in xmm0.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Historically, fast software AES precomputed 4 KB lookup tables (T-tables) combining{' '}
                <code>SubBytes</code> and <code>MixColumns</code>. Because table indices depend directly on secret key
                and plaintext bytes, co-located processes on the same core can observe which L1d cache sets were touched
                (<strong>Flush+Reload</strong> / <strong>Prime+Probe</strong>, covered in Ch 12) and extract the full
                AES-128 key in milliseconds.
              </p>
              <Callout kind="production" title="ARMv8 Crypto Extensions Too">
                ARM64 provides the analogous constant-time instructions <code>AESE</code>, <code>AESMC</code>, and{' '}
                <code>AESD</code>, while pure-software constant-time fallback uses bitsliced AES across vector lanes.
              </Callout>
            </>
          ),
          terms: ['AES-NI'],
        },
        {
          id: 'check-ind-cpa-prp-aes',
          title: 'Retrieval Check: IND-CPA, Switching Bound & AES',
          subtitle: 'Connect security games, block-size birthday bounds, and hardware round design',
          tag: 'Check · Section 1.2',
          visual: (
            <CheckQuestion
              scenario="A legacy financial gateway still runs 64-bit 3DES in CBC mode over long-lived TLS tunnels, transferring 40 GB between key rotations, while its replacement uses AES-128-NI in randomized CTR."
              prompt="Which failure bound explains why the 64-bit cipher degrades after ~32 GB regardless of key length?"
              options={[
                {
                  id: 'a',
                  label: '3DES key schedule entropy drops exponentially after 2^30 blocks',
                  detail: 'Repeated round subkeys leak linear parity across successive ciphertext blocks.',
                },
                {
                  id: 'b',
                  label: '3DES uses 168-bit keys, which falls below Shannon |K| >= |M| limits',
                  detail: 'Any key shorter than the 40 GB message fails computational IND-CPA secrecy.',
                },
                {
                  id: 'c',
                  label: 'CBC XOR chaining reverses SubBytes when plaintext headers repeat',
                  detail: 'Deterministic IV chaining exposes plaintext equality without a key search.',
                },
                {
                  id: 'd',
                  label: 'PRP/PRF Switching Lemma hits 2^(n/2) = 2^32 block collisions (~32 GB)',
                  detail: 'Because a PRP never collides, block collisions distinguish/leak XORs at 32 GB.',
                },
              ]}
              correctId="d"
              explanation="By the PRP/PRF Switching Lemma, distinguishing a 64-bit PRP from a random function (and leaking XORs of colliding CBC/CTR blocks in Sweet32) reaches non-negligible probability around q ~ 2^(64/2) = 2^32 blocks, which is 2^32 * 8 B = 32 GB—regardless of having a 112/168-bit key."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Separate two different parameters: <strong>key
                length</strong> (168 bits for 3-key 3DES, defending against brute-force key search) versus{' '}
                <strong>block size</strong> (64 bits for 3DES vs. 128 bits for AES, controlling how soon two blocks
                collide).
              </p>
              <p>
                That birthday collision threshold is the core reason TLS, SSH, and VPN standards migrated from 64-bit
                block ciphers (3DES/Blowfish) to 128-bit block ciphers (AES) or 256-bit state stream primitives
                (ChaCha20): after <MathFormula tex="q \approx 2^{64/2} = 2^{32}" /> eight-byte blocks (~32 GB), block
                collisions leak <MathFormula tex="P_i \oplus P_j" /> regardless of how long the secret key is!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
