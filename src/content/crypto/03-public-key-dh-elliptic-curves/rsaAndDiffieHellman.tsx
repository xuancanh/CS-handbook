import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

const RSA_OAEP_CLI_CODE = `# 1. Generate a 3072-bit RSA keypair (128-bit classical security)
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 -out rsa3072.pem
openssl pkey -in rsa3072.pem -pubout -out rsa3072.pub.pem

# 2. Encrypt with RSA-OAEP (RFC 8017) using SHA-256 + MGF1-SHA256
printf 'session-dek-32b' > dek.bin
openssl pkeyutl -encrypt -pubin -inkey rsa3072.pub.pem \\
  -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256 \\
  -pkeyopt rsa_mgf1_md:sha256 -in dek.bin -out dek.enc

# 3. Decrypt with private key (constant-time OAEP check -> opaque failure on tamper)
openssl pkeyutl -decrypt -inkey rsa3072.pem \\
  -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256 \\
  -pkeyopt rsa_mgf1_md:sha256 -in dek.enc -out dek.dec

# 4. NEVER choose rsa_padding_mode:pkcs1 for encryption (Bleichenbacher oracle!)
#    For signatures, use RSA-PSS (rsa_padding_mode:pss) or Ed25519 (Ch 5).`;

function EccChordTangentSvg() {
  // Exact curve y^2 = x^3 - x + 1 over R mapped to SVG left panel (x in [-1.35, 3.25], y in [-5.4, 5.4])
  // P = (0, 1), Q = (1, -1) -> chord slope lambda = -2 -> R' = (3, -5) -> reflect to R = P+Q = (3, 5).
  const xMin = -1.35;
  const xMax = 3.35;
  const yMax = 5.6;
  const pxLeft = 42;
  const pxRight = 418;
  const pyTop = 50;
  const pyBot = 300;
  const mapX = (x: number) => pxLeft + ((x - xMin) / (xMax - xMin)) * (pxRight - pxLeft);
  const mapY = (y: number) => (pyTop + pyBot) / 2 - (y / yMax) * ((pyBot - pyTop) / 2);

  // Sample upper and lower branches starting from real root ~ -1.3247
  const xRoot = -1.324717957;
  const xs: number[] = [xRoot];
  for (let x = -1.3; x <= 3.18; x += 0.08) {
    xs.push(x);
  }
  xs.push(3.2);

  const upperPts = xs.map((x) => {
    const val = Math.max(0, x * x * x - x + 1);
    return `${mapX(x).toFixed(1)},${mapY(Math.sqrt(val)).toFixed(1)}`;
  });
  const lowerPts = [...xs].reverse().map((x) => {
    const val = Math.max(0, x * x * x - x + 1);
    return `${mapX(x).toFixed(1)},${mapY(-Math.sqrt(val)).toFixed(1)}`;
  });
  const curvePath = `M ${upperPts.join(' L ')} M ${lowerPts.reverse().join(' L ')}`;

  const pX = mapX(0);
  const pY = mapY(1);
  const qX = mapX(1);
  const qY = mapY(-1);
  const rpX = mapX(3);
  const rpY = mapY(-5);
  const rX = mapX(3);
  const rY = mapY(5);
  const axisY = mapY(0);
  const axisX = mapX(0);

  return (
    <svg
      viewBox="0 0 840 350"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Elliptic curve chord-and-tangent geometric addition: chord through P=(0,1) and Q=(1,-1) meets curve at R'=(3,-5) and reflects across the x-axis to P+Q=(3,5), alongside the finite-field F_p algebraic group formulas"
    >
      <defs>
        <marker id="ecc-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ecc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Geometric Chord-and-Tangent Intuition */}
      <rect x="14" y="12" width="424" height="326" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Geometric Chord Rule (y² = x³ − x + 1 over ℝ)
      </text>

      {/* Axes */}
      <line x1={pxLeft} y1={axisY} x2={pxRight} y2={axisY} stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1={axisX} y1={pyTop - 6} x2={axisX} y2={pyBot + 6} stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x={pxRight - 4} y={axisY - 6} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x-axis (symmetry)
      </text>

      {/* Curve */}
      <path d={curvePath} fill="none" stroke="var(--teal)" strokeWidth="2.4" />

      {/* Chord from slightly before P to R' */}
      <line
        x1={mapX(-0.35)}
        y1={mapY(1.7)}
        x2={mapX(3.15)}
        y2={mapY(-5.3)}
        stroke="var(--warn)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
      />

      {/* Reflection line R' -> R */}
      <line
        x1={rpX}
        y1={rpY}
        x2={rX}
        y2={rY + 7}
        stroke="var(--ok)"
        strokeWidth="1.8"
        strokeDasharray="3 3"
        markerEnd="url(#ecc-arr-ok)"
      />

      {/* Points P, Q, R', R */}
      <circle cx={pX} cy={pY} r="5.5" fill="var(--accent)" />
      <text x={pX - 10} y={pY - 9} textAnchor="end" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        P(0,1)
      </text>

      <circle cx={qX} cy={qY} r="5.5" fill="var(--accent)" />
      <text x={qX + 9} y={qY + 14} textAnchor="start" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Q(1,−1)
      </text>

      <circle cx={rpX} cy={rpY} r="5.5" fill="var(--warn)" />
      <text x={rpX - 10} y={rpY + 4} textAnchor="end" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        R′(3,−5)
      </text>

      <circle cx={rX} cy={rY} r="6" fill="var(--ok)" />
      <text x={rX - 10} y={rY + 4} textAnchor="end" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        R = P+Q (3,5)
      </text>

      <text x="30" y="324" fontSize="10.2" fill="var(--text-secondary)">
        P + Q + R′ = 𝒪 ⇒ reflect R′ across x-axis so P + Q = −R′.
      </text>

      {/* Right Panel: Exact Algebraic Law over Finite Field F_p */}
      <rect x="454" y="12" width="372" height="326" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="470" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        B. Same Rational Slope over 𝔽_p (Discrete Group)
      </text>

      <rect x="470" y="50" width="340" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="484" y="70" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Distinct Points (P ≠ ±Q): Chord Slope
      </text>
      <text x="484" y="90" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        λ = (y₂ − y₁) · (x₂ − x₁)⁻¹ mod p
      </text>
      <text x="484" y="109" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x₃ = λ² − x₁ − x₂,  y₃ = λ(x₁ − x₃) − y₁
      </text>

      <rect x="470" y="134" width="340" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="484" y="154" fontSize="11" fontWeight="700" fill="var(--teal)">
        2. Point Doubling (P = Q): Tangent Slope
      </text>
      <text x="484" y="174" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        λ = (3x₁² + a) · (2y₁)⁻¹ mod p
      </text>
      <text x="484" y="193" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x₃ = λ² − 2x₁,      y₃ = λ(x₁ − x₃) − y₁
      </text>

      <rect x="470" y="218" width="340" height="80" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.2" />
      <text x="484" y="238" fontSize="11" fontWeight="700" fill="var(--warn)">
        3. Identity 𝒪 &amp; Non-Singularity
      </text>
      <text x="484" y="257" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text)">
        P + (−P) = 𝒪  where −P = (x₁, −y₁ mod p)
      </text>
      <text x="484" y="275" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text)">
        4a³ + 27b² ≢ 0 (mod p)  [no cusps/self-crossings]
      </text>

      <text x="470" y="324" fontSize="10.2" fill="var(--text-secondary)">
        Notice: neither λ formula ever references parameter b!
      </text>
    </svg>
  );
}

export const publicKeyRsaAndDhTopic: Topic = {
  id: 'public-key-rsa-dh',
  number: '4.1',
  title: 'Asymmetric Foundations, RSA & Diffie–Hellman / ECC Geometry',
  summary:
    'Build public-key cryptography from trapdoor one-way functions: RSA CRT speedups and Bellcore fault attacks, Bleichenbacher padding oracles vs. RSA-OAEP, Diffie–Hellman subgroups (CDH/DDH, GNFS vs. ECDLP), and Weierstrass/Jacobian elliptic curve geometry.',
  status: 'ready',
  sections: [
    {
      id: 'asymmetric-foundations-rsa-internals',
      number: '4.1',
      title: 'Asymmetric Foundations & RSA Internals',
      depth: 'concept',
      summary:
        'Understand trapdoor one-way functions, modular exponentiation, CRT-RSA 4× acceleration and the Bellcore fault attack, and why textbook RSA and PKCS#1 v1.5 fall to chosen-ciphertext attacks without RSA-OAEP (RFC 8017).',
      prerequisites: ['Chapter 1 (IND-CPA / IND-CCA2)', 'Chapter 3 (Hashes, HMAC)'],
      terms: [
        'Trapdoor One-Way Function',
        'RSA Modulus N=pq',
        'CRT-RSA',
        'Bellcore Fault Attack',
        'Bleichenbacher Oracle',
        'RSA-OAEP (RFC 8017)',
      ],
      slides: [
        {
          id: 'trapdoor-one-way-intuition',
          title: 'Why Symmetric Keys Don’t Scale — Trapdoor One-Way Functions',
          subtitle: 'Replacing O(N²) pairwise shared secrets with public encryption and private trapdoors',
          tag: 'Concept · Trapdoor Functions',
          fragments: 1,
          takeaway:
            'A trapdoor one-way function is easy to compute forward for everyone, hard to invert without the secret trapdoor t, and collapses open-network key distribution from O(N²) pre-shared keys to O(N) public keys.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    The Key Distribution Bottleneck
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Symmetric Scaling Problem:</strong> For <MathFormula tex="n" /> users to talk privately
                      pairwise with AES-GCM, they need <MathFormula tex="\binom{n}{2} = \frac{n(n-1)}{2}" /> pre-shared
                      keys delivered over an out-of-band secure channel—impossible for strangers on the internet.
                    </div>
                    <div>
                      <strong>Diffie–Hellman–Merkle Insight (1976):</strong> Separate the <em>public</em> evaluation
                      key <MathFormula tex="\text{pk}" /> from the <em>secret</em> inversion key{' '}
                      <MathFormula tex="\text{sk}" /> using a <strong>trapdoor one-way function</strong>{' '}
                      <MathFormula tex="f_{\text{pk}}(x)" />.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Modular Exponentiation via Square-and-Multiply
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Forward Map:</strong> Computing <MathFormula tex="y = x^e \bmod N" /> for a 3072-bit
                      modulus takes only <MathFormula tex="\le 2 \log_2 e" /> modular multiplications via binary
                      exponentiation—milliseconds even for huge <MathFormula tex="e" />.
                    </div>
                    <div>
                      <strong>RSA Trapdoor:</strong> Without knowing the prime factorization{' '}
                      <MathFormula tex="N = p \cdot q" />, computing <MathFormula tex="e" />-th roots modulo{' '}
                      <MathFormula tex="N" /> is believed infeasible (the <strong>RSA assumption</strong>). Knowing{' '}
                      <MathFormula tex="p, q" /> unlocks <MathFormula tex="\phi(N) = (p-1)(q-1)" /> and the inverse
                      exponent <MathFormula tex="d \equiv e^{-1} \pmod{\phi(N)}" />.
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Hybrid Encryption: How Public-Key Crypto Runs in Practice
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>Asymmetric Cost:</strong> RSA/ECC operations operate on 256–3072-bit algebraic integers
                        and are <strong>1,000×–10,000× slower</strong> than AES-NI or ChaCha20.
                      </div>
                      <div>
                        <strong>KEM + DEM Pattern:</strong> Public-key cryptography never encrypts megabytes of payload
                        directly. Instead, a <strong>Key Encapsulation Mechanism (KEM)</strong> protects a fresh
                        128/256-bit symmetric key <MathFormula tex="K" />, and an AEAD <strong>Data Encapsulation
                        Mechanism (DEM)</strong> seals the actual data.
                      </div>
                    </div>
                  </div>

                  <Callout kind="invariant" title="Asymmetric Threat Model Shift">
                    Unlike symmetric games where the encryption oracle is secret, an asymmetric{' '}
                    <strong>IND-CPA</strong> adversary already holds <MathFormula tex="\text{pk}" /> and can encrypt
                    arbitrary guesses itself! Therefore, any <em>deterministic</em> public-key encryption scheme is
                    automatically broken under IND-CPA.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the crucial distinction between a <strong>one-way function</strong> (such as SHA-256, which has
                no secret inversion shortcut) and a <strong>trapdoor one-way function</strong> (such as RSA{' '}
                <MathFormula tex="x \mapsto x^e \bmod N" />, where knowing <MathFormula tex="p, q" /> lets you invert
                using <MathFormula tex="y^d \bmod N" />).
              </p>
              <p>
                In practice, public exponent <MathFormula tex="e = 65537 = 2^{16} + 1" /> is almost universal: it has
                Hamming weight 2 (only 16 squarings and 1 multiply!), making public-key verification/encryption very fast
                while avoiding small-<MathFormula tex="e" /> pitfalls like <MathFormula tex="e = 3" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'New Directions in Cryptography',
              authors: 'Diffie, W. & Hellman, M. E.',
              venue: 'IEEE Transactions on Information Theory',
              year: 1976,
            },
            {
              label: 'A Method for Obtaining Digital Signatures and Public-Key Cryptosystems',
              authors: 'Rivest, R. L., Shamir, A., & Adleman, L.',
              venue: 'Communications of the ACM',
              year: 1978,
            },
          ],
        },
        {
          id: 'rsa-crt-and-bellcore-fault',
          title: 'CRT-RSA (Chinese Remainder Theorem) 4× Speedup & Bellcore Faults',
          subtitle: 'Splitting private exponentiation mod p and mod q—and how one cosmic-ray bitflip factors N',
          tag: 'Mechanism · CRT-RSA & Faults',
          fragments: 1,
          takeaway:
            'CRT-RSA runs ~4× faster by exponentiating mod p and q separately, but a single fault in one branch lets gcd((s′)^e − m mod N, N) or gcd(s − s′, N) factor N immediately.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <Derivation
                title="CRT-RSA Acceleration & Bellcore Fault Factoring"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. RSA Keypair & Totient Trapdoor',
                    tex: 'N = p q,\\quad \\phi(N) = (p-1)(q-1),\\quad e d \\equiv 1 \\pmod{\\phi(N)}',
                    note: 'Private key d is ~k bits long (k = 2048 or 3072). Direct signing s = m^d mod N costs O(k³) bit operations.',
                  },
                  {
                    label: '2. Chinese Remainder Theorem (CRT) Precomputation (~4× Faster)',
                    tex: 'd_p = d \\bmod (p-1),\\; d_q = d \\bmod (q-1),\\; q_{\\text{inv}} = q^{-1} \\bmod p',
                    note: 'Computing s_p = m^{d_p} mod p and s_q = m^{d_q} mod q halves both exponent length (k/2) and modulus size (k/2): 2 · (1/2)³ = 1/4 the work!',
                  },
                  {
                    label: '3. Garner’s Recombination',
                    tex: 'h = q_{\\text{inv}}(s_p - s_q) \\bmod p,\\quad s = s_q + h \\cdot q',
                    note: 'Produces the exact unique s in [0, N−1] satisfying s ≡ s_p (mod p) and s ≡ s_q (mod q).',
                  },
                  {
                    label: '4. Bellcore Fault Attack (1997)',
                    tex: 's\' \\equiv s_p\' \\not\\equiv s_p \\pmod{p},\\; s\' \\equiv s_q \\pmod{q} \\implies \\gcd((s\')^e - m \\bmod N,\\, N) = q',
                    note: 'If a voltage glitch or cosmic ray corrupts ONLY the p-branch, (s′)^e − m is divisible by q but NOT p! Even without m, having both valid s and faulted s′ yields gcd(s − s′, N) = q.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why One Faulty Signature Destroys the Entire Server Key
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>Zero Extra Queries Needed:</strong> On deterministic RSA signatures (e.g., PKCS#1 v1.5),
                        an attacker doesn’t even need the genuine signature <MathFormula tex="s" />—knowing the signed
                        message <MathFormula tex="m" /> lets them compute{' '}
                        <MathFormula tex="\gcd((s')^e - m \bmod N, N) = q" /> from a <em>single</em> faulty signature!
                      </div>
                      <div>
                        <strong>Why Re-Verify Before Returning:</strong> Production libraries (OpenSSL, BoringSSL,
                        PKCS#11 HSMs) verify <MathFormula tex="(s)^e \stackrel{?}{\equiv} m \pmod N" /> after Garner’s
                        recombination—turning a cheap verification check (<MathFormula tex="e = 65537 = 2^{16} + 1" />,
                        just 16 squarings + 1 multiplication!) into an absolute barrier against Bellcore key recovery.
                      </div>
                    </div>
                  </div>

                  <Callout kind="production" title="RSA Blinding Against Timing & Side Channels">
                    Even without faults, modular exponentiation can leak bits of <MathFormula tex="d_p, d_q" /> via
                    cache/power timing (Ch 12). Before computing <MathFormula tex="c^d \bmod N" />, OpenSSL multiplies by
                    a fresh random mask <MathFormula tex="r^e" />: compute <MathFormula tex="(c \cdot r^e)^d \bmod N" />{' '}
                    and divide by <MathFormula tex="r" />, randomizing intermediate operands on every call.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Mathematical subtlety on Carmichael’s lambda:</strong> Standards like FIPS 186-5 and RFC 8017
                often compute <MathFormula tex="d \equiv e^{-1} \pmod{\lambda(N)}" /> where{' '}
                <MathFormula tex="\lambda(N) = \operatorname{lcm}(p-1, q-1)" /> instead of{' '}
                <MathFormula tex="\phi(N) = (p-1)(q-1)" />. Because <MathFormula tex="\lambda(N) \mid \phi(N)" />,{' '}
                <MathFormula tex="d" /> can be slightly smaller while still satisfying{' '}
                <MathFormula tex="m^{ed} \equiv m \pmod N" /> for <em>all</em> <MathFormula tex="m \in \mathbb{Z}_N" />{' '}
                (even the <MathFormula tex="p+q-1" /> multiples of <MathFormula tex="p" /> or <MathFormula tex="q" />, by
                Fermat’s Little Theorem + CRT).
              </p>
              <p>
                <strong>Why does Garner’s step save a full mod-N reduction?</strong> Because <MathFormula tex="h \in [0, p-1]" />{' '}
                and <MathFormula tex="s_q \in [0, q-1]" />, we have <MathFormula tex="s_q + h q \le (q-1) + (p-1)q = pq - 1 &lt; N" />
                —no final modulo <MathFormula tex="N" /> reduction is ever required!
              </p>
            </>
          ),
          references: [
            {
              label: 'On the Importance of Checking Cryptographic Protocols for Faults',
              authors: 'Boneh, D., DeMillo, R. A., & Lipton, R. J.',
              venue: 'EUROCRYPT 1997',
              year: 1997,
            },
          ],
        },
        {
          id: 'textbook-rsa-bleichenbacher-oaep',
          title: 'Textbook RSA Pitfalls, Bleichenbacher’s Oracle & RSA-OAEP',
          subtitle: 'Why raw m^e mod N fails IND-CPA/IND-CCA2—and how RFC 8017 OAEP + MGF1 fixes it',
          tag: 'Internals · RFC 8017 OAEP',
          fragments: 1,
          takeaway:
            'Textbook RSA is malleable and deterministic, and PKCS#1 v1.5 padding leaks plaintexts via Bleichenbacher padding oracles; production RSA encryption requires RSA-OAEP (RFC 8017) with opaque errors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Textbook RSA &amp; PKCS#1 v1.5 Encryption Fail
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>1. Deterministic (Fails IND-CPA):</strong> Encrypting <code>"YES"</code> twice yields the
                      same ciphertext; attacker tests guesses directly using public <MathFormula tex="(e, N)" />.
                    </div>
                    <div>
                      <strong>2. Multiplicative Malleability:</strong>{' '}
                      <MathFormula tex="E(m_1) \cdot E(m_2) \equiv (m_1 m_2)^e \pmod N" />. Multiplying a ciphertext by{' '}
                      <MathFormula tex="2^e \bmod N" /> doubles the decrypted plaintext!
                    </div>
                    <div>
                      <strong>3. Small-e Cube Root &amp; Hastad Broadcast:</strong> If <MathFormula tex="e = 3" /> and{' '}
                      <MathFormula tex="m &lt; N^{1/3}" />, then <MathFormula tex="c = m^3" /> never wraps modulo{' '}
                      <MathFormula tex="N" />, so <MathFormula tex="m = \lfloor c^{1/3} \rfloor" /> over{' '}
                      <MathFormula tex="\mathbb{Z}" />!
                    </div>
                    <div>
                      <strong>4. Bleichenbacher (1998) / ROBOT (2017):</strong> PKCS#1 v1.5 pads as{' '}
                      <code>0x00 || 0x02 || PS || 0x00 || M</code>. Sending <MathFormula tex="c \cdot s^e \bmod N" /> and
                      observing a single bit—whether decryption finds <code>0x00 0x02</code>—binary-searches intervals{' '}
                      <MathFormula tex="[2B, 3B-1]" /> to decrypt arbitrary TLS ciphertexts in ~10⁵–10⁶ queries!
                    </div>
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      RSA-OAEP (Bellare–Rogaway, RFC 8017): IND-CCA2
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Randomization Seed <MathFormula tex="r" />:</strong> Every encryption samples a fresh
                        uniform seed <MathFormula tex="r \in \{0,1\}^{hLen}" /> (e.g., 256 bits for SHA-256), defeating
                        deterministic guessing.
                      </div>
                      <div>
                        <strong>2-Round Feistel Masking with MGF1:</strong>
                        <div className="mono" style={{ fontSize: '0.74rem', marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                          DB = lHash(label) || 0x00…00 || 0x01 || M<br />
                          maskedDB = DB ⊕ MGF1(r, |DB|)<br />
                          maskedSeed = r ⊕ MGF1(maskedDB, hLen)<br />
                          EM = 0x00 || maskedSeed || maskedDB
                        </div>
                      </div>
                      <div>
                        <strong>All-or-Nothing Integrity:</strong> Any bit flip in <MathFormula tex="c" /> scrambles{' '}
                        <code>maskedDB</code>, which scrambles <code>r</code>, which scrambles <code>DB</code> and{' '}
                        <code>lHash</code>. Decryption MUST check <code>0x00</code>, <code>lHash</code>, and{' '}
                        <code>0x01</code> in <strong>constant time</strong> before returning <code>⊥</code> (Manger’s
                        2001 OAEP side-channel fix).
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>

              <CodeWalkthrough
                title="Production RSA-OAEP Workflow (OpenSSL 3.x CLI)"
                filename="rsa_oaep.sh"
                language="bash"
                code={RSA_OAEP_CLI_CODE}
                steps={[
                  {
                    title: '3072-bit RSA Keypair Generation',
                    lines: [1, 2, 3],
                    tag: 'Keygen',
                    explanation:
                      'NIST SP 800-57 rates 2048-bit RSA at ~112-bit security and 3072-bit RSA at 128-bit classical security (matching AES-128).',
                  },
                  {
                    title: 'RSA-OAEP Encryption (SHA-256)',
                    lines: [5, 6, 7, 8, 9],
                    tag: 'RFC 8017',
                    explanation:
                      'Always specify rsa_padding_mode:oaep along with explicit SHA-256 for both OAEP label hashing and MGF1 mask generation (legacy defaults used SHA-1!).',
                  },
                  {
                    title: 'Constant-Time OAEP Decryption',
                    lines: [11, 12, 13, 14],
                    tag: 'IND-CCA2',
                    explanation:
                      'OpenSSL validates leading zero byte, lHash, and 0x01 separator without branching on intermediate byte positions to defeat Manger’s oracle.',
                  },
                  {
                    title: 'Avoid PKCS#1 v1.5 Encryption',
                    lines: [16, 17],
                    tag: 'Pitfall',
                    explanation:
                      'TLS 1.3 (RFC 8446) completely removed RSA key transport (PKCS#1 v1.5) due to recurring Bleichenbacher/ROBOT oracle vulnerabilities.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why did ROBOT return 19 years after Bleichenbacher (1998)?</strong> Even when servers returned a
                generic TLS alert instead of distinct error strings, subtle timing differences (running the PRF on a
                random pre-master secret vs. an error path, or early returns on <code>0x00 0x02</code> length checks)
                still acted as a 1-bit Bleichenbacher oracle across major F5, Citrix, and Cisco appliances (Böck et al.,
                USENIX Security 2018).
              </p>
              <Callout kind="research" title="RSA-KEM vs. RSA-OAEP">
                In modern protocol design (e.g., RFC 5990 / ISO 18033-2), <strong>RSA-KEM</strong> avoids padding
                oracles entirely by choosing a random <MathFormula tex="z \in [1, N-1]" />, sending{' '}
                <MathFormula tex="c = z^e \bmod N" />, and deriving the symmetric key directly via{' '}
                <MathFormula tex="K = \text{KDF}(z)" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Chosen Ciphertext Attacks Against Protocols Based on the RSA Encryption Standard PKCS #1',
              authors: 'Bleichenbacher, D.',
              venue: 'CRYPTO 1998',
              year: 1998,
            },
            {
              label: 'RFC 8017: PKCS #1: RSA Cryptography Specifications Version 2.2',
              authors: 'Moriarty, K. et al.',
              venue: 'IETF',
              year: 2016,
            },
          ],
        },
        {
          id: 'check-rsa-crt-oaep',
          title: 'Diagnostic Check: CRT-RSA Faults & RSA-OAEP',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1',
          takeaway:
            'A single transient fault in one CRT-RSA branch lets an attacker compute gcd((s′)^e − m mod N, N) to extract a prime factor of N unless the output is re-verified.',
          visual: (
            <CheckQuestion
              scenario="An embedded TLS signer accelerates 2048-bit RSA signatures 4× with CRT (s_p = m^{d_p} mod p, s_q = m^{d_q} mod q) and Garner recombination, but omits verifying (s')^e ≡ m (mod N) before sending the signature. A cosmic-ray glitch corrupts ONLY s_p while s_q remains exact."
              prompt="How does an attacker recover the server's secret prime factorization N = pq from that single faulty signature s'?"
              options={[
                {
                  id: 'a',
                  label: 'CRT-RSA uses the same public exponent across both prime factors, allowing lattice attacks when N has 2048 bits.',
                },
                {
                  id: 'b',
                  label: 'A transient hardware fault in one CRT branch lets gcd((s\')^e − m mod N, N) extract a prime factor p or q.',
                },
                {
                  id: 'c',
                  label: 'OAEP deterministic padding strips the random seed r, allowing attackers to invert the MGF1 mask directly.',
                },
                {
                  id: 'd',
                  label: 'Garner\'s recombination step leaks phi(N) through modular carry propagation inside unblinded RSA verification.',
                },
              ]}
              correctId="b"
              explanation="Because s' ≡ s_q (mod q) is uncorrupted, (s')^e − m ≡ 0 (mod q), whereas the faulted p-branch makes (s')^e − m ≢ 0 (mod p). Therefore gcd((s')^e − m mod N, N) equals q directly—the Bellcore fault attack (Boneh–DeMillo–Lipton 1997). Checking (s')^e ≡ m (mod N) before output completely blocks this."
            />
          ),
          notes: (
            <>
              <p>
                Notice why verifying <MathFormula tex="(s')^e \equiv m \pmod N" /> works so cheaply: for{' '}
                <MathFormula tex="e = 65537 = 2^{16} + 1" />, verification requires only 16 squarings + 1 multiplication
                compared to ~3,000 for private-key signing.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dh-subgroups-and-ecc-geometry',
      number: '4.2',
      title: 'Diffie–Hellman, Subgroups & Elliptic Curve Geometry',
      depth: 'mechanism',
      summary:
        'Connect CDH/DDH security assumptions to index calculus vs. Pollard’s rho, stop small-subgroup confinement with RFC 7919 safe primes, and derive Weierstrass chord-and-tangent addition plus Jacobian inversion-free coordinates.',
      prerequisites: ['Section 4.1 (Modular arithmetic)'],
      terms: [
        'CDH vs. DDH',
        'Index Calculus (GNFS)',
        'Small-Subgroup Confinement',
        'RFC 7919 Safe Primes',
        'Weierstrass Chord-and-Tangent',
        'Jacobian Coordinates',
      ],
      slides: [
        {
          id: 'dh-cdh-ddh-and-index-calculus',
          title: 'Diffie–Hellman, CDH vs. DDH & Why ECC Beats 3072-Bit DH',
          subtitle: 'Sub-exponential Number Field Sieve in ℤ_p* vs. generic O(2^(n/2)) Pollard’s rho on elliptic curves',
          tag: 'Mechanism · DLP vs. GNFS',
          fragments: 1,
          takeaway:
            'Finite-field DH suffers from sub-exponential GNFS index calculus (requiring 3072-bit primes for 128-bit security), whereas elliptic curves admit only generic O(2^(n/2)) attacks (256-bit keys = 128-bit security).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Diffie–Hellman &amp; The Hardness Hierarchy (DDH ⇒ CDH ⇒ DLP)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Protocol (Group <MathFormula tex="G = \langle g \rangle" /> of prime order{' '}
                      <MathFormula tex="q" />):</strong> Alice sends <MathFormula tex="A = g^a" />; Bob sends{' '}
                      <MathFormula tex="B = g^b" />; shared secret is <MathFormula tex="K = B^a = A^b = g^{ab}" />.
                    </div>
                    <div>
                      <strong>1. DLP (Discrete Log):</strong> Given <MathFormula tex="g^a" />, find{' '}
                      <MathFormula tex="a \in \mathbb{Z}_q" />.
                    </div>
                    <div>
                      <strong>2. CDH (Computational DH):</strong> Given <MathFormula tex="(g^a, g^b)" />, compute{' '}
                      <MathFormula tex="g^{ab}" />. (Needed so passive eavesdroppers cannot derive the key.)
                    </div>
                    <div>
                      <strong>3. DDH (Decisional DH):</strong> Distinguish <MathFormula tex="(g^a, g^b, g^{ab})" /> from{' '}
                      <MathFormula tex="(g^a, g^b, g^c)" />. Needed so <MathFormula tex="g^{ab}" /> acts as entropy for{' '}
                      <code>HKDF</code>! <em>Warning:</em> DDH is <strong>false</strong> in full{' '}
                      <MathFormula tex="\mathbb{Z}_p^*" /> because Legendre symbols leak{' '}
                      <MathFormula tex="\left(\frac{g^{ab}}{p}\right) = \left(\frac{g^a}{p}\right)^b" />—you MUST work
                      in a prime-order subgroup <MathFormula tex="q \mid (p-1)" />.
                    </div>
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Why 256-Bit ECC Matches 3072-Bit RSA / FFDHE
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>General Number Field Sieve (GNFS) Index Calculus:</strong> Integers in{' '}
                        <MathFormula tex="\mathbb{Z}_p^*" />—including <strong>FFDHE</strong> (Finite Field
                        Diffie–Hellman Ephemeral)—factor into small primes (&ldquo;factor base&rdquo;). Smooth
                        relations yield linear algebra mod <MathFormula tex="p-1" /> in sub-exponential time{' '}
                        <MathFormula tex="L_p[1/3, c] = \exp\!\big((c + o(1))(\ln p)^{1/3}(\ln\ln p)^{2/3}\big)" />.
                      </div>
                      <div>
                        <strong>No Factor Base on Elliptic Curves:</strong> Points <MathFormula tex="(x, y) \in E(\mathbb{F}_p)" />{' '}
                        have no smoothness notion to build a small factor base. The best known classical attack is generic{' '}
                        <strong>Pollard’s rho</strong> at <MathFormula tex="O(\sqrt{q}) \approx 2^{n/2}" /> steps!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>

              <MetricChart
                title="Public-Key Size Required for 128-Bit Classical Security (NIST SP 800-57)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Curve25519 / P-256 (ECC)',
                    sublabel: 'Generic Pollard rho O(2¹²⁸)',
                    value: 256,
                    displayValue: '256 bits (32 B)',
                    tone: 'ok',
                  },
                  {
                    label: 'RSA-2048 / FFDHE-2048',
                    sublabel: 'Only ~112-bit security (GNFS)',
                    value: 2048,
                    displayValue: '2048 bits (~112b sec)',
                    tone: 'warn',
                  },
                  {
                    label: 'RSA-3072 / FFDHE-3072',
                    sublabel: 'GNFS sub-exponential L_p[1/3]',
                    value: 3072,
                    displayValue: '3072 bits (384 B · 128b)',
                    tone: 'accent',
                  },
                ]}
                footnote="At 256-bit classical security (matching AES-256), ECC needs 512 bits (e.g. P-521) while RSA/DH explodes to 15,360 bits!"
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the ordering of assumptions: if you can solve DLP, you can solve CDH (recover{' '}
                <MathFormula tex="a" />, compute <MathFormula tex="(g^b)^a" />); if you can solve CDH, you can solve
                DDH (compute <MathFormula tex="g^{ab}" /> and compare). Thus DDH is the <em>strongest</em> assumption
                (easiest to break if the group has flaws) and DLP is the <em>weakest</em>.
              </p>
              <p>
                Remember from Chapter 3 that even when DDH holds in a prime-order group, the raw bit-encoding of{' '}
                <MathFormula tex="g^{ab}" /> or an ECC <MathFormula tex="x" />-coordinate is <em>not</em> uniformly
                distributed over <MathFormula tex="\{0,1\}^{256}" /> (e.g., half of <MathFormula tex="\mathbb{F}_p" />{' '}
                values aren’t valid x-coordinates!). That is why we always feed the DH secret through{' '}
                <code>HKDF-Extract</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'NIST SP 800-57 Part 1 Rev. 5: Recommendation for Key Management',
              authors: 'Barker, E.',
              venue: 'NIST',
              year: 2020,
            },
          ],
        },
        {
          id: 'small-subgroup-and-rfc7919',
          title: 'Small-Subgroup Confinement & RFC 7919 Safe Primes',
          subtitle: 'How smooth (p − 1) leaks static DH exponents mod r_i, and how safe primes + validation stop it',
          tag: 'Internals · Lim–Lee & RFC 7919',
          fragments: 1,
          takeaway:
            'If p − 1 has small prime factors r_i and a peer skips subgroup validation (B^q = 1), an attacker forces g^(a·(p−1)/r_i) to leak the secret key bit by bit via CRT; RFC 7919 safe primes p = 2q + 1 leave only cofactor 2.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="Lim–Lee Small-Subgroup Confinement Attack (1997) on Unvalidated Static DH"
                actors={[
                  { id: 'eve', label: 'Active Attacker', sublabel: 'injects h of order r_i' },
                  { id: 'srv', label: 'Server (Secret a)', sublabel: 'skips B^q == 1 check' },
                  { id: 'crt', label: 'CRT Solver', sublabel: 'reconstructs a' },
                ]}
                steps={[
                  {
                    from: 'eve',
                    to: 'srv',
                    label: 'Send h = g^((p−1)/r₁) of tiny order r₁ (e.g. 5)',
                    detail: 'Instead of a valid order-q public key, attacker picks a generator of a tiny subgroup of size r₁ dividing (p−1)/q.',
                  },
                  {
                    from: 'srv',
                    to: 'eve',
                    label: 'Compute K₁ = h^a mod p → derive MAC/handshake key',
                    detail: 'K₁ takes only r₁ possible values! Eve tests all r₁ candidates offline against the server’s first MAC or Finished message.',
                    kind: 'return',
                  },
                  {
                    from: 'eve',
                    to: 'crt',
                    label: 'Repeat for small factors r₁, r₂, …, r_k of (p − 1)',
                    detail: 'Each subgroup reveals a mod r_i in O(r_i) work (if server reuses static/semi-static key a).',
                  },
                  {
                    from: 'crt',
                    to: 'crt',
                    label: 'Chinese Remainder Theorem → exact secret a!',
                    detail: 'Once ∏ r_i > q (or combined with Pollard kangaroo on the remaining bits), Eve recovers static private exponent a completely.',
                    cost: 'Full Key Leak',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Defense 1: Safe Primes (RFC 7919 FFDHE)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Structure:</strong> Choose <MathFormula tex="p = 2q + 1" /> where both{' '}
                        <MathFormula tex="p" /> and <MathFormula tex="q" /> are prime (a Sophie Germain prime). Then{' '}
                        <MathFormula tex="p - 1 = 2q" /> has <em>only</em> the trivial subgroup of order 2 (<MathFormula tex="\{1, p-1\}" />)!
                      </div>
                      <div>
                        <strong>Standardized Groups:</strong> RFC 7919 defines audited safe-prime groups{' '}
                        <code>ffdhe2048</code>, <code>ffdhe3072</code>, <code>ffdhe4096</code>, eliminating custom
                        backdoored/smooth primes (like Logjam-weakened 512/1024-bit DH groups).
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Defense 2: Mandatory Peer Key Validation
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Safe-Prime Check:</strong> Verify <MathFormula tex="2 \le B \le p - 2" /> (rejecting{' '}
                        <MathFormula tex="0, 1, p-1" />) and if using a cofactor-2 generator, confirm{' '}
                        <MathFormula tex="B^q \equiv 1 \pmod p" /> (or enforce ephemeral keys used strictly once).
                      </div>
                      <div>
                        <strong>DSA / Schnorr Groups (FIPS 186):</strong> When <MathFormula tex="p - 1 = q \cdot r" />{' '}
                        has a large composite cofactor <MathFormula tex="r" />, skipping{' '}
                        <MathFormula tex="B^q \stackrel{?}{\equiv} 1 \pmod p" /> is fatal for static DH!
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Real-world incident:</strong> Adrian et al. (CCS 2015, <em>Logjam</em>) showed how legacy 512-bit
                and 1024-bit finite-field DH primes allowed nation-state precomputation of GNFS linear algebra steps for a
                single shared prime <MathFormula tex="p" />, breaking thousands of HTTPS/SSH/VPN servers in seconds.
                Worse, many implementations still didn’t check <MathFormula tex="B^q \equiv 1 \pmod p" /> on non-safe-prime
                groups, enabling small-subgroup confinement against semi-static TLS DHE keys (Valenta et al., NDSS 2016).
              </p>
            </>
          ),
          references: [
            {
              label: 'A Key Recovery Attack on Discrete Log-based Schemes Using a Prime Order Subgroup',
              authors: 'Lim, C. H. & Lee, P. J.',
              venue: 'CRYPTO 1997',
              year: 1997,
            },
            {
              label: 'RFC 7919: Negotiated Finite Field Diffie-Hellman Ephemeral Parameters for TLS',
              authors: 'Gillmor, D.',
              venue: 'IETF',
              year: 2016,
            },
          ],
        },
        {
          id: 'ecc-weierstrass-chord-tangent',
          title: 'Elliptic Curves over 𝔽_p: Chord-and-Tangent Group Law',
          subtitle: 'Turning cubic plane curves into a discrete abelian group without index calculus',
          tag: 'Concept & Mechanism · Short Weierstrass',
          takeaway:
            'Short Weierstrass curves y² ≡ x³ + ax + b (mod p) with 4a³ + 27b² ≢ 0 form an abelian group under the chord-and-tangent reflection rule, with point at infinity 𝒪 as identity.',
          visual: <EccChordTangentSvg />,
          notes: (
            <>
              <p>
                Why does reflecting <MathFormula tex="R'" /> across the <MathFormula tex="x" />-axis make{' '}
                <MathFormula tex="P + Q" /> associative? Geometrically, Bezout’s theorem guarantees every non-vertical
                line intersects a cubic curve in exactly 3 points (counted with multiplicity, including{' '}
                <MathFormula tex="\mathcal{O}" /> at infinity). Defining three collinear points to sum to{' '}
                <MathFormula tex="\mathcal{O}" /> forces <MathFormula tex="P + Q + R' = \mathcal{O} \implies P + Q = -R'" />.
              </p>
              <Callout kind="invariant" title="Hasse’s Theorem (Curve Order Bound)">
                The number of points <MathFormula tex="\#E(\mathbb{F}_p)" /> on any elliptic curve over{' '}
                <MathFormula tex="\mathbb{F}_p" /> always stays within the Hasse interval{' '}
                <MathFormula tex="| \#E(\mathbb{F}_p) - (p + 1) | \le 2\sqrt{p}" />. Standardized curves (like NIST
                P-256) pick <MathFormula tex="a = -3" /> and <MathFormula tex="b" /> so that{' '}
                <MathFormula tex="\#E(\mathbb{F}_p)" /> is an exact prime <MathFormula tex="q" /> (cofactor{' '}
                <MathFormula tex="h = 1" />).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Elliptic Curve Cryptosystems',
              authors: 'Koblitz, N.',
              venue: 'Mathematics of Computation',
              year: 1987,
            },
            {
              label: 'Use of Elliptic Curves in Cryptography',
              authors: 'Miller, V. S.',
              venue: 'CRYPTO 1985',
              year: 1985,
            },
          ],
        },
        {
          id: 'jacobian-coordinates-no-inv',
          title: 'Jacobian Projective Coordinates: Eliminating Modular Inversion',
          subtitle: 'Trading 256 expensive F_p inversions during scalar multiplication for 1 inversion at the end',
          tag: 'Internals · Projective Coordinates',
          fragments: 1,
          takeaway:
            'Affine ECC addition pays a 30–100× slower modular inversion (Z^(p−2) mod p) at every step; Jacobian coordinates (X : Y : Z) = (X/Z², Y/Z³) eliminate every intermediate inversion.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Affine (x, y) Coordinates Are Too Slow
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Per-Step Cost of <MathFormula tex="\lambda" />:</strong> Every affine addition or doubling
                      needs <MathFormula tex="(x_2 - x_1)^{-1} \bmod p" /> or <MathFormula tex="(2y_1)^{-1} \bmod p" />.
                    </div>
                    <div>
                      <strong>Inversion Penalty:</strong> Constant-time inversion via Fermat’s Little Theorem{' '}
                      <MathFormula tex="a^{p-2} \bmod p" /> costs <strong>~255 squarings + ~15 multiplications</strong>{' '}
                      in <MathFormula tex="\mathbb{F}_{2^{255}-19}" /> (30–100× slower than a single multiply!). Paying
                      that 256+ times per scalar multiply kills throughput.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Jacobian Projective Coordinates <MathFormula tex="(X : Y : Z)" />
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Coordinate Map:</strong> Represent affine <MathFormula tex="(x, y)" /> as a triple{' '}
                      <MathFormula tex="(X : Y : Z)" /> with <MathFormula tex="x = X / Z^2" /> and{' '}
                      <MathFormula tex="y = Y / Z^3" /> (curve becomes{' '}
                      <MathFormula tex="Y^2 = X^3 + a X Z^4 + b Z^6" />).
                    </div>
                    <div>
                      <strong>Zero Intermediate Inversions:</strong> Every denominator during point doubling (`3M + 4S`
                      when <MathFormula tex="a = -3" />) and addition (`11M + 5S`) gets absorbed into{' '}
                      <MathFormula tex="Z_3" /> using <em>only</em> multiplications and squarings!
                    </div>
                    <div>
                      <strong>Single Final Inversion:</strong> Convert back to affine{' '}
                      <MathFormula tex="(X \cdot Z^{-2}, Y \cdot Z^{-3})" /> once after all 256 steps finish.
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Derivation
                  title="Why Z³ for Y? Balancing the Cubic Curve"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Substitute Weighted Denominators',
                      tex: 'x = \\frac{X}{Z^2},\\quad y = \\frac{Y}{Z^3} \\implies \\frac{Y^2}{Z^6} = \\frac{X^3}{Z^6} + a\\frac{X}{Z^2} + b',
                      note: 'Choosing weights 2 and 3 makes Y² and X³ share the exact same Z⁶ denominator!',
                    },
                    {
                      label: '2. Clear Denominators by Multiplying by Z⁶',
                      tex: 'Y^2 \\equiv X^3 + a X Z^4 + b Z^6 \\pmod p',
                      note: 'Point at infinity 𝒪 is cleanly represented by Z = 0 (e.g. (1 : 1 : 0)) with zero division-by-zero!',
                    },
                    {
                      label: '3. Cost Comparison for 256-bit [k]P',
                      tex: '\\text{Affine: } \\sim 384\\,I + 768\\,M \\quad\\text{vs}\\quad \\text{Jacobian: } 1\\,I + \\sim 2{,}800\\,M',
                      note: 'Since 1 inversion I ≈ 30–100 multiplications M, Jacobian coordinates speed up scalar multiplication by ~5–12×.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why NIST P-256 chose <MathFormula tex="a = -3" />: in Jacobian doubling,{' '}
                <MathFormula tex="3X^2 + aZ^4 = 3(X^2 - Z^4) = 3(X - Z^2)(X + Z^2)" />, saving 2 field squarings on
                every single doubling step!
              </p>
              <p>
                <strong>Wait — does Weierstrass Jacobian still have edge cases?</strong> Yes! Standard short-Weierstrass
                addition formulas break (divide by zero or hit <MathFormula tex="0/0" />) when <MathFormula tex="P = Q" />,{' '}
                <MathFormula tex="P = -Q" />, or <MathFormula tex="P = \mathcal{O}" />, requiring either{' '}
                <em>complete addition formulas</em> (Renes–Costello–Batina 2016) or careful constant-time selection. That
                motivates Montgomery curves in Section 4.3!
              </p>
            </>
          ),
        },
        {
          id: 'check-dh-subgroups-ecc',
          title: 'Diagnostic Check: Finite-Field Subgroups & ECC Key Sizes',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2',
          takeaway:
            'Finite-field DH needs 3072-bit primes because GNFS index calculus runs in sub-exponential L_p[1/3] time, while elliptic curves have no factor base and only face generic O(2^(n/2)) Pollard’s rho.',
          visual: (
            <CheckQuestion
              scenario="A security architect compares FFDHE-3072 (finite-field Diffie–Hellman over a 3072-bit safe prime, RFC 7919) against 256-bit ECDH (such as Curve25519 or P-256). Both are rated at ~128-bit classical security by NIST SP 800-57."
              prompt="Why must finite-field Diffie–Hellman use a 3072-bit modulus to match the security of a 256-bit elliptic curve?"
              options={[
                {
                  id: 'a',
                  label: 'Elliptic curves avoid modular arithmetic completely, replacing field multiplications with integer XOR gates.',
                },
                {
                  id: 'b',
                  label: 'Finite-field Diffie–Hellman leaks half the exponent bits via the public generator order before key agreement.',
                },
                {
                  id: 'c',
                  label: 'Jacobian coordinates triple the security bit level of any curve, allowing 85-bit curves to reach 256-bit strength.',
                },
                {
                  id: 'd',
                  label: 'GNFS index calculus attacks Z_p* in sub-exponential time, whereas ECC only faces generic O(2^(n/2)) rho bounds.',
                },
              ]}
              correctId="d"
              explanation="In Z_p*, integers factor into small primes (a factor base), enabling sub-exponential General Number Field Sieve (GNFS) index calculus in L_p[1/3, c] time—forcing 3072-bit primes for 128-bit security. Elliptic curve point groups lack a smoothness/factor-base structure, leaving generic O(sqrt(q)) = O(2^(n/2)) Pollard's rho as the best classical attack."
            />
          ),
          notes: (
            <>
              <p>
                Keep in mind that on a <em>quantum</em> computer running Shor’s algorithm (Section 4.3), both 3072-bit
                FFDHE and 256-bit ECC collapse in polynomial time—which is why Chapter 8 introduces post-quantum ML-KEM.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
