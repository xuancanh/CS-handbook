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
          subtitle: 'Why algorithms must be public while only short keys stay secret',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'Assume the adversary knows the entire algorithm and hardware spec; security must reside exclusively in an easily rotated, high-entropy key.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Kerckhoffs (1883) &amp; Shannon&apos;s Maxim</div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <em>&ldquo;The enemy knows the system.&rdquo;</em> Proprietary algorithms leak via reverse
                      engineering, binary disassembly, or hardware decapping. Public specs (AES, SHA-2, TLS 1.3) earn
                      decades of global cryptanalysis, while compromised keys rotate in milliseconds.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Escalating Adversary Powers</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span className="mono">COA</span>
                        <span>Ciphertext-Only (passive eavesdropper)</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">KPA</span>
                        <span>Known-Plaintext (e.g., HTTP/JSON headers)</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">CPA</span>
                        <span>Chosen-Plaintext (encrypts chosen m_i)</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">CCA2</span>
                        <span>Adaptive Chosen-Ciphertext (decryption oracle)</span>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Callout kind="invariant" title="Define Both Adversary Power AND Goal">
                A security guarantee is meaningless unless it specifies what the adversary can query (CPA vs. CCA2) and
                what winning means (key recovery vs. distinguishing 1 bit of plaintext).
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                In 1883, Auguste Kerckhoffs formulated six principles for military ciphers; the second became the bedrock
                of modern cryptography: a system should not require secrecy, and it must remain secure even if it falls
                into enemy hands—only the <strong>key</strong> must be secret.
              </p>
              <p>
                Whenever a vendor boasts about a &ldquo;military-grade proprietary cipher,&rdquo; experienced
                cryptographers expect broken randomness or linear bias. In practice, algorithms live inside millions of
                devices and client binaries; keys live in ephemeral RAM or HSMs and can be re-issued per session.
              </p>
              <Callout kind="pitfall" title="Weak Adversary Models Give False Confidence">
                Ciphertext-Only (COA) security is dangerously weak: real protocols wrap every payload in predictable
                headers (<code>GET / HTTP/1.1</code>, TLS record headers, JSON keys), automatically handing an attacker
                Known-Plaintext (KPA) and often Chosen-Plaintext (CPA) power via API endpoints.
              </Callout>
            </>
          ),
          terms: ["Kerckhoffs's Principle"],
        },
        {
          id: 'shannon-perfect-secrecy-otp',
          title: 'Shannon Perfect Secrecy & The One-Time Pad',
          subtitle: 'Information-theoretic secrecy against an adversary with infinite compute',
          tag: 'Concept · Formal Proof',
          takeaway:
            'A cipher achieves Perfect Secrecy iff observing C leaves the posterior plaintext distribution unchanged; Shannon proved this forces |K| >= |M|.',
          visual: (
            <Derivation
              title="Shannon Perfect Secrecy & Why the One-Time Pad Requires |K| >= |M|"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Symmetric Cipher Syntax',
                  tex: '\\Pi = (\\text{Gen}, \\text{Enc}, \\text{Dec}) \\text{ over } (\\mathcal{K}, \\mathcal{M}, \\mathcal{C}), \\quad \\Pr[\\text{Dec}_k(\\text{Enc}_k(m)) = m] = 1',
                  note: 'Before measuring secrecy, correctness requires Dec_k(Enc_k(m)) = m for every k in K and m in M.',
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
                  note: 'Wait: decrypting c with all |K| keys yields at most |K| candidate plaintexts. Any omitted m* is ruled out with certainty—destroying Perfect Secrecy!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Claude Shannon&apos;s 1949 paper <em>Communication Theory of Secrecy Systems</em> formalized secrecy
                purely through probability theory, assuming the adversary has <strong>infinite computational power</strong>.
              </p>
              <p>
                The <strong>One-Time Pad (OTP)</strong> achieves this ideal, yet it imposes two brutal operational costs:
              </p>
              <ol>
                <li>
                  The truly random key <code>k</code> must be at least as long as the entire message (<MathFormula tex="|K| \ge |M|" />),
                  creating a chicken-and-egg key-distribution problem.
                </li>
                <li>
                  Each bit of <code>k</code> can be used <strong>at most once</strong>. Reusing even a slice of <code>k</code>{' '}
                  annihilates Perfect Secrecy instantly.
                </li>
              </ol>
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
                  label: 'Drag "the " @ offset 4',
                  status: 'ok',
                  summary: 'Offset 4 -> "the " ^ (1d 15 04 0c) = 69 7d 61 2c... Wait: check offset 4 on "user=ali": P1[4..7]=" the" (" " at 4, "the" at 5..7)!',
                  state: {
                    'C1 (hex)': '39 f4 42 1b c3 6c 3d c1',
                    'C2 (hex)': '3f e2 49 0d de 79 39 cd',
                    'C1 ^ C2': '06 16 0b 16 1d 15 04 0c',
                    'Crib guess': '"the" @ offset 5 (74 68 65)',
                    'Recovered': '61 6c 69 ("ali" from "alice"!) -> P1 & P2 unravel!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two-Time Pad bugs are among the most common failures in deployed stream ciphers (RC4, AES-CTR,
                ChaCha20) whenever a nonce/IV is reused under the same key. Because stream ciphers generate a keystream{' '}
                <code>S = PRG(k, nonce)</code> and compute <code>C = P XOR S</code>, reusing <code>(k, nonce)</code>{' '}
                produces the exact same algebraic collapse:
              </p>
              <MathFormula tex="C_1 \oplus C_2 = (P_1 \oplus S) \oplus (P_2 \oplus S) = P_1 \oplus P_2" display />
              <p>
                <strong>Crib dragging</strong> exploits the low entropy of structured text (English ASCII occupies{' '}
                <code>0x20..0x7e</code>; space XOR lowercase letter toggles bit 5, flipping case cleanly). Guessing a
                common substring like <code>&quot; the &quot;</code> or <code>&quot;HTTP/1.1&quot;</code> reveals the
                corresponding slice of the other plaintext, which extends the guess back and forth like a zipper.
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
              scenario="An engineer proposes encrypting 10 MB database backups using a 128-bit truly random TRNG key repeated cyclically every 16 bytes (k[i mod 16]), arguing 'each key byte came from quantum hardware noise.'"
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
            <p>
              Hardware entropy quality cannot compensate for key reuse or insufficient key length. Repeating a 16-byte
              pad across 10 MB is mathematically equivalent to a repeating-key Vigenere cipher in GF(2^8): column-wise
              XOR eliminates the key completely.
            </p>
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
          subtitle: 'Trading infinite-compute secrecy for practical short-key security',
          tag: 'Mechanism · Asymptotics',
          fragments: 2,
          takeaway:
            'Computational security bounds adversaries to Probabilistic Polynomial Time (PPT) and requires break probability to shrink faster than any inverse polynomial 1/p(lambda).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      A randomized algorithm <MathFormula tex="\mathcal{A}(1^\lambda)" /> halting in{' '}
                      <MathFormula tex="\text{poly}(\lambda)" /> steps. In concrete engineering, security parameter{' '}
                      <MathFormula tex="\lambda = 128" /> targets <MathFormula tex="\ge 2^{128}" /> work for key recovery.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Negligible Function</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\mu(\lambda)" /> is negligible if{' '}
                      <MathFormula tex="\forall c > 0,\; \exists \lambda_0:\; \lambda > \lambda_0 \implies \mu(\lambda) < \lambda^{-c}" />.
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
                Real networks encrypt terabytes under a single 128-bit or 256-bit key—violating Shannon&apos;s{' '}
                <MathFormula tex="|K| \ge |M|" />. Computational security makes this safe by accepting two realistic
                relaxations:
              </p>
              <ol>
                <li>
                  Attackers cannot run exponential brute-force searches in the lifetime of the universe (PPT bound).
                </li>
                <li>
                  Tiny failure probabilities like <MathFormula tex="2^{-128}" /> are indistinguishable from zero in practice
                  (negligible advantage).
                </li>
              </ol>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <IndCpaGameSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">IND-CPA (Passive Wire + Encryption Oracle)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Equivalent to Goldwasser–Micali <strong>semantic security</strong>. Forces encryption to be
                      probabilistic or stateful: any deterministic block mode (like ECB) lets{' '}
                      <MathFormula tex="\mathcal{A}" /> compare <MathFormula tex="c^* \stackrel{?}{=} \text{Enc}_k(m_0)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">IND-CCA2 (Active Tampering + Decryption Oracle)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\mathcal{A}" /> can also query <MathFormula tex="\text{Dec}_k(c)" /> for any{' '}
                      <MathFormula tex="c \neq c^*" />. Unauthenticated CTR fails trivially: flip 1 bit of{' '}
                      <MathFormula tex="c^*" /> to get <MathFormula tex="c'" />, decrypt <MathFormula tex="c'" />, and flip the bit back!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Goldwasser &amp; Micali (1984) define <strong>Semantic Security</strong> /{' '}
                <strong>Indistinguishability</strong> instead of &ldquo;hard to recover the full plaintext&rdquo;?
                Because leaking just the parity bit or whether a user voted Yes vs. No already destroys privacy!
              </p>
              <p>
                The IND-CPA advantage is defined as:
              </p>
              <MathFormula
                tex="\text{Adv}^{\text{IND-CPA}}_{\Pi}(\mathcal{A}) = \left|\Pr[b' = b] - \frac{1}{2}\right| \le \text{negl}(\lambda)"
                display
              />
              <Callout kind="pitfall" title="IND-CPA Is Necessary, NOT Sufficient for Active Networks">
                AES-CTR and AES-CBC (with random IV) are IND-CPA secure, yet BOTH fail IND-CCA2 because an active MITM
                can modify ciphertext bytes without detection. Modern protocols require Authenticated Encryption (AEAD,
                Ch 2) to achieve IND-CCA2 / INT-CTXT.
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
          fragments: 2,
          takeaway:
            'A PRG stretches a short seed into a stream cipher; a keyed PRF/PRP yields multi-message IND-CPA via the Hybrid Argument up to the birthday bound q^2 / 2^(n+1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                Notice the hierarchy of symmetric primitives:
              </p>
              <ul>
                <li>
                  <strong>PRG:</strong> Expands a single secret seed <code>s</code> into a long pseudorandom string.
                  Great for one-shot masking, but cannot seek or re-key per message without a nonce/IV.
                </li>
                <li>
                  <strong>PRF:</strong> Keyed random-looking function <MathFormula tex="F_k(x)" /> supporting arbitrary
                  random-access evaluation at counter or nonce <code>x</code>.
                </li>
                <li>
                  <strong>PRP:</strong> A bijective (invertible) PRF on fixed <MathFormula tex="n" />-bit blocks—i.e., a
                  block cipher like AES.
                </li>
              </ul>
              <p>
                The <strong>PRP/PRF Switching Lemma</strong> explains why legacy 64-bit ciphers (DES, 3DES, Blowfish)
                failed in modern TLS (Sweet32): after <MathFormula tex="2^{32}" /> 8-byte blocks (32 GB), a collision
                is likely, leaking plaintext XOR differences in CBC/CTR modes. Moving to 128-bit AES pushes that ceiling
                to <MathFormula tex="2^{64}" /> blocks (256 exabytes).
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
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
                AES (Rijndael, standardized in <strong>NIST FIPS 197</strong>) is a Substitution-Permutation Network
                operating on a 4x4 column-major matrix of bytes in <MathFormula tex="\text{GF}(2^8)" /> modulo the
                irreducible polynomial <MathFormula tex="x^8 + x^4 + x^3 + x + 1" />.
              </p>
              <ul>
                <li>
                  <code>SubBytes</code>: Applies multiplicative inversion in <MathFormula tex="\text{GF}(2^8)" /> (with{' '}
                  <code>0x00 -&gt; 0x00</code>) followed by an affine bit transform—providing resistance against linear
                  and differential cryptanalysis.
                </li>
                <li>
                  <code>ShiftRows</code> + <code>MixColumns</code>: Guarantees full diffusion after just 2 rounds
                  (Wide Trail Strategy, branch number 5).
                </li>
                <li>
                  <strong>Why omit <code>MixColumns</code> in the last round?</strong> Because an invertible linear layer
                  after the final <code>AddRoundKey</code> adds zero cryptographic strength—anyone knowing the key can
                  invert or skip it without touching the key.
                </li>
              </ul>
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
                (<strong>Flush+Reload</strong> / <strong>Prime+Probe</strong>, covered in Ch 8) and extract the full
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
            <p>
              This is the core insight behind migrating from 64-bit block ciphers (3DES/Blowfish) to 128-bit block
              ciphers (AES) or 256-bit permutation/stream primitives (ChaCha20): block size <code>n</code>, not just
              key size, caps how much data a single key can safely process.
            </p>
          ),
        },
      ],
    },
  ],
};
