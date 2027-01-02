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
#    For signatures, use RSA-PSS (rsa_padding_mode:pss) or Ed25519 (next chapter).`;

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
      <text x="484" y="90" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        λ = (y₂ − y₁) · (x₂ − x₁)⁻¹ mod p
      </text>
      <text x="484" y="109" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x₃ = λ² − x₁ − x₂,  y₃ = λ(x₁ − x₃) − y₁
      </text>

      <rect x="470" y="134" width="340" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="484" y="154" fontSize="11" fontWeight="700" fill="var(--teal)">
        2. Point Doubling (P = Q): Tangent Slope
      </text>
      <text x="484" y="174" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        λ = (3x₁² + a) · (2y₁)⁻¹ mod p
      </text>
      <text x="484" y="193" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x₃ = λ² − 2x₁,      y₃ = λ(x₁ − x₃) − y₁
      </text>

      <rect x="470" y="218" width="340" height="80" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.2" />
      <text x="484" y="238" fontSize="11" fontWeight="700" fill="var(--warn)">
        3. Identity 𝒪 &amp; Non-Singularity
      </text>
      <text x="484" y="257" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        P + (−P) = 𝒪  where −P = (x₁, −y₁ mod p)
      </text>
      <text x="484" y="275" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        4a³ + 27b² ≢ 0 (mod p)  [no cusps/crossings]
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
            'A trapdoor one-way function is easy to compute forward for everyone, hard to invert without the secret trapdoor, and collapses open-network key distribution from O(N²) pre-shared keys to O(N) public keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Plain-English Problem: Strangers Sharing Secrets
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Symmetric Scaling Bottleneck:</strong> With symmetric encryption like{' '}
                        <strong>AES-GCM</strong> (fast Authenticated Encryption with Associated Data, or{' '}
                        <strong>AEAD</strong>), every pair among <MathFormula tex="n" /> users needs its own pre-shared
                        secret—<MathFormula tex="\binom{n}{2} = n(n-1)/2" /> keys delivered privately in advance.
                      </div>
                      <div>
                        <strong>Public-Key Padlock Analogy:</strong> Give everyone an open padlock (public key{' '}
                        <MathFormula tex="\text{pk}" />) while keeping the only key (secret key{' '}
                        <MathFormula tex="\text{sk}" />). Technically, that is a <strong>trapdoor one-way function</strong>:
                        easy to lock forward, infeasible to unlock unless you know the secret trapdoor.
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Tiny RSA Worked Example (p = 5, q = 11)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <strong>RSA (Rivest–Shamir–Adleman, 1978):</strong> Pick two primes{' '}
                        <MathFormula tex="p = 5, q = 11" />. Multiply to publish modulus{' '}
                        <MathFormula tex="N = p \cdot q = 55" />. Compute Euler’s totient (count of integers in{' '}
                        <MathFormula tex="[1, N-1]" /> sharing no factor with <MathFormula tex="N" />):{' '}
                        <MathFormula tex="\phi(N) = (p-1)(q-1) = 4 \cdot 10 = 40" />.
                      </div>
                      <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        Public e = 3  → Private d = 27  (since 3·27 = 81 ≡ 1 mod 40)<br />
                        Lock  m = 4   → c = 4³ mod 55 = 64 mod 55 = 9<br />
                        Unlock c = 9  → m = 9²⁷ mod 55 = 4  (exact recovery!)
                      </div>
                      <div>
                        <strong>Real Scale:</strong> Using <strong>square-and-multiply</strong> (repeatedly squaring
                        and multiplying along the binary bits of <MathFormula tex="e" />), a 3072-bit{' '}
                        <MathFormula tex="x^e \bmod N" /> takes only milliseconds. Inverting without{' '}
                        <MathFormula tex="p, q" /> relies on the <strong>RSA assumption</strong> (finding{' '}
                        <MathFormula tex="e" />-th roots mod <MathFormula tex="N" /> is hard without factoring{' '}
                        <MathFormula tex="N" />).
                      </div>
                    </div>
                  </div>
                </div>

                <Fragment index={1}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                    <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        Hybrid Encryption: How Public-Key Crypto Runs in Practice
                      </div>
                      <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                        <div>
                          <strong>Why Not Encrypt Whole Files with RSA?</strong> Operations on 2048–3072-bit integers
                          are <strong>1,000×–10,000× slower</strong> than symmetric ciphers (AES-NI or ChaCha20).
                        </div>
                        <div>
                          <strong>KEM + DEM Pattern:</strong> A public-key <strong>Key Encapsulation Mechanism (KEM)</strong>{' '}
                          protects a tiny, fresh 128/256-bit symmetric key <MathFormula tex="K" />, and a fast AEAD{' '}
                          <strong>Data Encapsulation Mechanism (DEM)</strong> encrypts and authenticates the megabytes
                          of actual message data.
                        </div>
                      </div>
                    </div>

                    <Callout kind="invariant" title="Asymmetric Threat Model Shift (IND-CPA)">
                      In <strong>IND-CPA</strong> (Indistinguishability under Chosen-Plaintext Attack), an attacker must
                      not tell which of two plaintexts a ciphertext hides. Because public-key systems hand{' '}
                      <MathFormula tex="\text{pk}" /> to the attacker, they can encrypt both guesses themselves! So any{' '}
                      <em>deterministic</em> scheme (like raw <MathFormula tex="m^e \bmod N" />) is broken immediately.
                    </Callout>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two halves of the slide in order. On the left, start with the padlock analogy: symmetric
                ciphers like AES-GCM require a pre-arranged shared key per pair, which explodes quadratically as{' '}
                <MathFormula tex="n(n-1)/2" />. A <strong>one-way function</strong> (like SHA-256) is easy to run
                forward and hard to invert for everyone; a <strong>trapdoor one-way function</strong> adds a secret
                shortcut (knowing the prime factors <MathFormula tex="p, q" />) so only the key owner can invert it.
              </p>
              <p>
                Check the tiny RSA example line by line so the algebra feels concrete before jumping to 3072-bit keys:
                with <MathFormula tex="p=5, q=11" />, we publish <MathFormula tex="(N=55, e=3)" /> and hide{' '}
                <MathFormula tex="\phi(55)=40" /> and <MathFormula tex="d=27" />. Because{' '}
                <MathFormula tex="3 \cdot 27 = 81 \equiv 1 \pmod{40}" />, raising ciphertext{' '}
                <MathFormula tex="c = 4^3 \bmod 55 = 9" /> to the 27th power unwinds the cube back to{' '}
                <MathFormula tex="4" />. In real deployments, <MathFormula tex="e = 65537 = 2^{16} + 1" /> is the
                standard public exponent: its binary form has only two <code>1</code> bits, so square-and-multiply takes
                just 16 squarings and 1 multiply while avoiding tiny-<MathFormula tex="e" /> attacks (like{' '}
                <MathFormula tex="e=3" /> cube-root recovery).
              </p>
              <p>
                Reveal the right column when ready: because huge modular exponentiations are thousands of times slower
                than AES, real systems always combine a KEM (to agree on or wrap a 32-byte key) with a DEM (an AEAD
                cipher for the payload). And remember the crucial IND-CPA twist: because anyone can encrypt with{' '}
                <MathFormula tex="\text{pk}" />, encryption must add fresh randomness every time—we fix that with
                RSA-OAEP two slides from now.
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
              <div style={{ minWidth: 0 }}>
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
                      note: 'CRT says a number mod N=pq is uniquely fixed by its remainders mod p and mod q. Working with half-size exponent (k/2) and modulus (k/2) costs 2 · (1/2)³ = 1/4 the work!',
                    },
                    {
                      label: '3. Garner’s Recombination',
                      tex: 'h = q_{\\text{inv}}(s_p - s_q) \\bmod p,\\quad s = s_q + h \\cdot q',
                      note: 'Stitches s_p = m^{d_p} mod p and s_q = m^{d_q} mod q back into the unique s in [0, N−1] without any final mod-N reduction.',
                    },
                    {
                      label: '4. Bellcore Fault Attack (1997)',
                      tex: 's\' \\equiv s_p\' \\not\\equiv s_p \\pmod{p},\\; s\' \\equiv s_q \\pmod{q} \\implies \\gcd((s\')^e - m \\bmod N,\\, N) = q',
                      note: 'gcd (greatest common divisor) finds the largest shared factor. Because the q-branch stayed intact, (s′)^e − m is a multiple of q but NOT p—exposing q instantly!',
                    },
                  ]}
                />
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Tiny Bellcore Fault Walkthrough (p = 5, q = 11, N = 55)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                        d = 27 → d_p = 3 (mod 4), d_q = 7 (mod 10), q_inv = 11⁻¹ mod 5 = 1<br />
                        Message m = 4: s_p = 4³ mod 5 = 4,  s_q = 4⁷ mod 11 = 5<br />
                        Honest: h = 1·(4−5) mod 5 = 4 ⇒ s = 5 + 4·11 = 49 (49³ ≡ 4)<br />
                        Glitch flips s_p: 4 → 0 (s_q=5 intact) ⇒ s′ = 5<br />
                        gcd((5³ − 4) mod 55, 55) = gcd(11, 55) = 11 = q !
                      </div>
                      <div>
                        <strong>Why Re-Verify Before Returning:</strong> On deterministic signatures (like legacy{' '}
                        <strong>PKCS#1 v1.5</strong>), one glitched reply destroys the whole key! Production libraries
                        (OpenSSL, BoringSSL) and <strong>HSMs</strong> (Hardware Security Modules—tamper-resistant key
                        chips) always check <MathFormula tex="s^e \stackrel{?}{\equiv} m \pmod N" /> before outputting{' '}
                        <MathFormula tex="s" />.
                      </div>
                    </div>
                  </div>

                  <Callout kind="production" title="RSA Blinding Against Timing & Power Side Channels">
                    Even without hardware glitches, secret bits of <MathFormula tex="d_p, d_q" /> can leak through{' '}
                    <strong>side channels</strong> (measuring how long an exponentiation takes, which CPU cache lines
                    are touched, or chip power draw). Before computing <MathFormula tex="c^d \bmod N" />, OpenSSL
                    multiplies by a fresh random mask <MathFormula tex="r^e" />, computes{' '}
                    <MathFormula tex="(c \cdot r^e)^d \bmod N" />, and divides by <MathFormula tex="r" /> so every
                    operation touches randomized numbers.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four-stage <strong>Derivation</strong> on the left. Standard RSA signing computes{' '}
                <MathFormula tex="s = m^d \bmod N" /> with a full 2048- or 3072-bit exponent and modulus; doubling the
                bit length makes schoolbook modular exponentiation roughly 8× slower (<MathFormula tex="O(k^3)" />). The{' '}
                <strong>Chinese Remainder Theorem (CRT)</strong> lets us split that single huge problem into two
                half-size problems modulo <MathFormula tex="p" /> and <MathFormula tex="q" />: each takes{' '}
                <MathFormula tex="(1/2)^3 = 1/8" /> the work, so both together cost <MathFormula tex="2/8 = 1/4" /> (a
                4× speedup!).
              </p>
              <p>
                Look at step 3 (<strong>Garner’s recombination</strong>): because <MathFormula tex="h \in [0, p-1]" />{' '}
                and <MathFormula tex="s_q \in [0, q-1]" />, the result satisfies{' '}
                <MathFormula tex="s_q + h q \le (q-1) + (p-1)q = pq - 1 &lt; N" />, so no expensive final reduction
                modulo <MathFormula tex="N" /> is ever needed. Note also that standards like <strong>FIPS 186-5</strong>{' '}
                and <strong>RFC 8017</strong> often compute <MathFormula tex="d" /> using Carmichael’s function{' '}
                <MathFormula tex="\lambda(N) = \operatorname{lcm}(p-1, q-1)" /> instead of{' '}
                <MathFormula tex="\phi(N)" />—it divides <MathFormula tex="\phi(N)" />, yields a slightly shorter{' '}
                <MathFormula tex="d" />, and still satisfies <MathFormula tex="m^{ed} \equiv m \pmod N" /> for every{' '}
                <MathFormula tex="m \in \mathbb{Z}_N" />.
              </p>
              <p>
                Now trace the tiny <MathFormula tex="N=55" /> Bellcore fault box on the right: corrupting just{' '}
                <MathFormula tex="s_p" /> from <code>4</code> to <code>0</code> outputs <code>s′ = 5</code>. Notice{' '}
                <code>5³ − 4 = 121 ≡ 11 (mod 55)</code>, and computing the greatest common divisor{' '}
                <code>gcd(11, 55)</code> hands the attacker <code>q = 11</code> from a single bad signature! Verifying{' '}
                <MathFormula tex="(s')^e \equiv m \pmod N" /> catches this for free because with{' '}
                <MathFormula tex="e = 65537" /> verification takes only 17 multiplications/squarings versus thousands
                for signing.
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
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Textbook RSA &amp; PKCS#1 v1.5 Encryption Fail
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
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
                      <strong>3. Small-e Cube Root Attack:</strong> If <MathFormula tex="e = 3" /> and{' '}
                      <MathFormula tex="m &lt; N^{1/3}" />, then <MathFormula tex="c = m^3" /> never wraps modulo{' '}
                      <MathFormula tex="N" />, so taking the ordinary integer cube root recovers{' '}
                      <MathFormula tex="m = \lfloor c^{1/3} \rfloor" />.
                    </div>
                    <div>
                      <strong>4. Bleichenbacher (1998) / ROBOT (2017):</strong> Legacy <strong>PKCS#1 v1.5</strong>{' '}
                      pads message <MathFormula tex="M" /> as <code>0x00 || 0x02 || PS || 0x00 || M</code> (
                      <code>PS</code> = random nonzero padding string). Sending <MathFormula tex="c \cdot s^e \bmod N" />{' '}
                      and learning even 1 bit—whether decryption starts with <code>0x00 0x02</code>—narrows the secret
                      into intervals <MathFormula tex="[2B, 3B-1]" /> and recovers arbitrary <strong>TLS</strong>{' '}
                      (Transport Layer Security) secrets in ~10⁵–10⁶ queries!
                    </div>
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      RSA-OAEP (RFC 8017): IND-CCA2 Security
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <strong>Acronyms:</strong> <strong>OAEP</strong> = Optimal Asymmetric Encryption Padding.{' '}
                        <strong>RFC 8017</strong> = the IETF PKCS #1 v2.2 standard. <strong>IND-CCA2</strong> = attacker
                        cannot distinguish plaintexts even after asking to decrypt modified ciphertexts.{' '}
                        <strong>MGF1</strong> = Mask Generation Function 1 (expands a short seed into a byte mask via
                        repeated hashing).
                      </div>
                      <div>
                        <strong>2-Round Feistel Masking (two-way XOR scramble):</strong> Sample a fresh random seed{' '}
                        <MathFormula tex="r" /> of length <code>hLen</code> (hash byte length, e.g., 32 B for SHA-256)
                        to mask data block <code>DB</code> (with <code>lHash</code> = hash of optional context label):
                        <div className="mono" style={{ fontSize: '0.73rem', marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                          DB = lHash(label) || 0x00…00 || 0x01 || M<br />
                          maskedDB = DB ⊕ MGF1(r, |DB|)<br />
                          maskedSeed = r ⊕ MGF1(maskedDB, hLen)<br />
                          EM = 0x00 || maskedSeed || maskedDB  (Encoded Msg)
                        </div>
                      </div>
                      <div>
                        <strong>All-or-Nothing Check:</strong> Any flipped bit in <MathFormula tex="c" /> scrambles{' '}
                        <code>maskedDB</code> → scrambles <code>r</code> → scrambles <code>DB</code> and{' '}
                        <code>lHash</code>. Decryption MUST check <code>0x00</code>, <code>lHash</code>, and{' '}
                        <code>0x01</code> in <strong>constant time</strong> before returning a single opaque failure{' '}
                        <code>⊥</code> (preventing Manger’s 2001 OAEP side-channel oracle).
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
                      'NIST SP 800-57 (the U.S. federal key-management guide) rates 2048-bit RSA at ~112-bit security and 3072-bit RSA at 128-bit classical security (matching AES-128).',
                  },
                  {
                    title: 'RSA-OAEP Encryption (SHA-256)',
                    lines: [5, 6, 7, 8, 9],
                    tag: 'RFC 8017',
                    explanation:
                      'Always specify rsa_padding_mode:oaep along with explicit SHA-256 for both OAEP label hashing and MGF1 mask generation (legacy defaults used weak SHA-1!).',
                  },
                  {
                    title: 'Constant-Time OAEP Decryption',
                    lines: [11, 12, 13, 14],
                    tag: 'IND-CCA2',
                    explanation:
                      'OpenSSL validates leading zero byte, lHash, and 0x01 separator without branching on intermediate byte positions, blocking Manger’s timing/error oracle.',
                  },
                  {
                    title: 'Avoid PKCS#1 v1.5 Encryption',
                    lines: [16, 17],
                    tag: 'Pitfall',
                    explanation:
                      'TLS 1.3 (RFC 8446) completely removed RSA key transport (PKCS#1 v1.5) due to recurring Bleichenbacher/ROBOT oracle vulnerabilities. For signatures, use RSA-PSS (Probabilistic Signature Scheme) or Ed25519.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right from problem to fix. On the left, textbook RSA fails immediately in three ways
                (determinism breaks IND-CPA, multiplicativity lets attackers tamper with ciphertexts, and small{' '}
                <MathFormula tex="e=3" /> with unpadded short messages never wraps mod <MathFormula tex="N" />). Legacy
                PKCS#1 v1.5 tried to add randomness with <code>0x00 || 0x02 || PS || 0x00 || M</code>, but because it
                has no integrity check across the block, Bleichenbacher showed in 1998 that a server leaking just one bit
                (“did decryption start with <code>0x00 0x02</code>?”) becomes a decryption oracle.
              </p>
              <p>
                Why did <strong>ROBOT</strong> (<em>Return Of Bleichenbacher’s Oracle Threat</em>) return 19 years later
                in 2017? Even when TLS servers replaced distinct error strings with a generic alert, tiny timing
                differences—like running the <strong>PRF</strong> (pseudorandom function used to derive session keys) on
                a random fallback secret versus returning early on malformed length checks—still leaked that exact
                1-bit oracle across major load balancers and appliances (Böck et al., USENIX Security 2018).
              </p>
              <p>
                On the right, <strong>RSA-OAEP</strong> turns RSA into an IND-CCA2 scheme using a 2-round Feistel
                scramble with MGF1: first random seed <code>r</code> masks the entire padded message <code>DB</code>,
                then the masked block masks <code>r</code> back so you cannot alter a single bit without randomizing
                everything. Follow the four OpenSSL CLI steps below it—especially lines 7–8, pinning both OAEP and MGF1
                to SHA-256 instead of legacy SHA-1 defaults.
              </p>
              <Callout kind="research" title="RSA-KEM vs. RSA-OAEP">
                In newer protocol designs (e.g., RFC 5990 / ISO 18033-2), <strong>RSA-KEM</strong> avoids padding
                oracles entirely by choosing a uniform random integer <MathFormula tex="z \in [1, N-1]" />, sending{' '}
                <MathFormula tex="c = z^e \bmod N" />, and feeding <MathFormula tex="z" /> into a{' '}
                <strong>KDF</strong> (Key Derivation Function) to derive the symmetric key{' '}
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
                Verify the correct answer (<strong>B</strong>) against the tiny <MathFormula tex="p=5, q=11, N=55" />{' '}
                example from Slide 2: if a glitch changes <MathFormula tex="s_p" /> from <code>4</code> to{' '}
                <code>0</code> while <MathFormula tex="s_q = 5" /> stays exact, Garner outputs <code>s′ = 5</code>.
                Then <code>(s′)³ − m = 125 − 4 = 121 ≡ 11 (mod 55)</code>, and <code>gcd(11, 55) = 11 = q</code>—factoring{' '}
                <MathFormula tex="N" /> in a single step!
              </p>
              <p>
                Rule out the distractors: <strong>A</strong> is backwards (sharing the public exponent{' '}
                <MathFormula tex="e" /> across both primes is normal RSA math and does not create a lattice weakness);{' '}
                <strong>C</strong> is doubly wrong (OAEP is <em>randomized</em>, not deterministic, and is used for
                encryption rather than signing); <strong>D</strong> invents a carry leak during verification, which
                only uses the public key <MathFormula tex="(e, N)" /> anyway. Re-verifying{' '}
                <MathFormula tex="(s')^e \equiv m \pmod N" /> before returning the signature costs only 16 squarings
                plus 1 multiply for <MathFormula tex="e = 65537" />—nearly free compared to ~3,000 operations for
                signing.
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
          subtitle: 'From a tiny mod-23 handshake to GNFS index calculus vs. O(2^(n/2)) Pollard’s rho on elliptic curves',
          tag: 'Mechanism · DLP vs. GNFS',
          fragments: 1,
          takeaway:
            'Finite-field DH suffers from sub-exponential GNFS index calculus (requiring 3072-bit primes for 128-bit security), whereas elliptic curves admit only generic O(2^(n/2)) attacks (256-bit keys = 128-bit security).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Tiny Diffie–Hellman (DH) Handshake (p = 23, g = 5)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div>
                        <strong>Goal:</strong> Alice and Bob agree on a secret number in public—like mixing paint,
                        easy to combine forward, hard to un-mix.
                      </div>
                      <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                        Public params: prime p = 23, generator g = 5<br />
                        Alice picks a = 6  → sends A = 5⁶ mod 23 = 8<br />
                        Bob   picks b = 15 → sends B = 5¹⁵ mod 23 = 19<br />
                        Alice: Bᵃ = 19⁶ mod 23 = 2  |  Bob: Aᵇ = 8¹⁵ mod 23 = 2
                      </div>
                      <div>
                        <strong>Why Subgroup Choice Matters:</strong> Because <MathFormula tex="5^{11} \equiv 22 \equiv -1 \pmod{23}" />,
                        the <strong>Legendre symbol</strong> (<MathFormula tex="x^{(p-1)/2} \bmod p" />, which detects
                        whether <MathFormula tex="x" /> is a square mod <MathFormula tex="p" />) leaks whether secret{' '}
                        <MathFormula tex="a" /> is even or odd! Using <MathFormula tex="g = 2" /> (<MathFormula tex="2^{11} \equiv 1 \pmod{23}" />)
                        stays inside the safe prime-order-11 subgroup.
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      The Hardness Hierarchy (DDH ⇒ CDH ⇒ DLP)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div>
                        <strong>1. DLP (Discrete Logarithm Problem):</strong> Given <MathFormula tex="g^a" />, recover{' '}
                        <MathFormula tex="a" />.
                      </div>
                      <div>
                        <strong>2. CDH (Computational DH):</strong> Given <MathFormula tex="(g^a, g^b)" />, compute{' '}
                        <MathFormula tex="g^{ab}" /> (keeps passive eavesdroppers out).
                      </div>
                      <div>
                        <strong>3. DDH (Decisional DH):</strong> Distinguish <MathFormula tex="(g^a, g^b, g^{ab})" />{' '}
                        from <MathFormula tex="(g^a, g^b, g^c)" /> for random <MathFormula tex="c" />. Needed so the
                        shared secret behaves like fresh entropy when fed into <strong>HKDF</strong> (HMAC-based Key
                        Derivation Function, which turns raw secrets into uniform symmetric keys).
                      </div>
                    </div>
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Why 256-Bit ECC Matches 3072-Bit RSA / FFDHE
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <strong>General Number Field Sieve (GNFS) Index Calculus:</strong> In modular integer groups{' '}
                        <MathFormula tex="\mathbb{Z}_p^*" />—including <strong>FFDHE</strong> (Finite-Field
                        Diffie–Hellman Ephemeral)—numbers factor into small primes (a “factor base”). Combining many
                        smooth numbers solves DLP via linear algebra in sub-exponential time{' '}
                        <MathFormula tex="L_p[1/3, c] = \exp\!\big((c + o(1))(\ln p)^{1/3}(\ln\ln p)^{2/3}\big)" />.
                      </div>
                      <div>
                        <strong>ECC (Elliptic Curve Cryptography):</strong> Points <MathFormula tex="(x, y) \in E(\mathbb{F}_p)" />{' '}
                        have no smoothness notion to build a small factor base. The best known classical attack on the{' '}
                        <strong>ECDLP</strong> (Elliptic Curve DLP) is generic <strong>Pollard’s rho</strong> at{' '}
                        <MathFormula tex="O(\sqrt{q}) \approx 2^{n/2}" /> steps!
                      </div>
                      <div>
                        <strong>Practical Payoff:</strong> To get 128-bit classical security, ECC uses compact 32-byte
                        keys—12× smaller and vastly faster than 384-byte FFDHE-3072 keys.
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
                Start with the top-left <strong>tiny DH handshake</strong> over <MathFormula tex="p = 23" />: Alice
                computes <MathFormula tex="5^6 \bmod 23 = 8" />, Bob computes <MathFormula tex="5^{15} \bmod 23 = 19" />,
                and both arrive at <MathFormula tex="K = 2" /> without ever sending <code>6</code> or <code>15</code>.
                Look closely at the warning right underneath: with <MathFormula tex="g = 5" />, computing{' '}
                <MathFormula tex="A^{11} \bmod 23 = 8^{11} \bmod 23 = 1" /> (the <strong>Legendre symbol</strong>)
                immediately proves Alice’s secret <code>a</code> is even! That single-bit leak breaks DDH in the full
                group <MathFormula tex="\mathbb{Z}_{23}^*" />—switching to <MathFormula tex="g = 2" /> puts every value
                inside the prime-order-11 subgroup, erasing the leak.
              </p>
              <p>
                Follow the arrow notation in the <strong>hardness hierarchy</strong> box: if an attacker can solve DLP
                (find <code>a</code> from <MathFormula tex="g^a" />), they can solve CDH (raise <MathFormula tex="g^b" />{' '}
                to <code>a</code>); if they can solve CDH, they can solve DDH (compute <MathFormula tex="g^{ab}" /> and
                compare it to the candidate). Thus DDH is the <em>strongest</em> assumption (easiest to break on a
                sloppy group) and DLP is the <em>weakest</em>. Remember also that even when DDH holds, raw shared
                elements (like an elliptic curve <MathFormula tex="x" />-coordinate, where half of all integers mod{' '}
                <MathFormula tex="p" /> are not valid points) are not uniform bit strings—always pass{' '}
                <MathFormula tex="g^{ab}" /> through <code>HKDF-Extract</code>.
              </p>
              <p>
                Finally, compare the three bars in the <strong>MetricChart</strong>: because integers factor into
                small primes, GNFS index calculus attacks FFDHE-3072 in sub-exponential time, forcing 384-byte public
                keys just to match 32-byte Curve25519 or P-256 keys (where only generic square-root Pollard’s rho
                applies).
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
                    detail: 'K₁ takes only r₁ possible values! Eve tests all r₁ candidates offline against the server’s first MAC (Message Authentication Code) or Finished message.',
                    kind: 'return',
                  },
                  {
                    from: 'eve',
                    to: 'crt',
                    label: 'Repeat for small factors r₁, r₂, …, r_k of (p − 1)',
                    detail: 'Each subgroup reveals a mod r_i in O(r_i) work whenever the server reuses a static or semi-static key a.',
                  },
                  {
                    from: 'crt',
                    to: 'crt',
                    label: 'Chinese Remainder Theorem (CRT) → exact secret a!',
                    detail: 'Once ∏ r_i > q (or combined with Pollard kangaroo search on remaining bits), Eve recovers the entire static private exponent a.',
                    cost: 'Full Key Leak',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Defense 1: Safe Primes (RFC 7919 FFDHE)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Structure:</strong> Choose <MathFormula tex="p = 2q + 1" /> where both{' '}
                        <MathFormula tex="p" /> and <MathFormula tex="q" /> are prime (<MathFormula tex="q" /> is called
                        a <strong>Sophie Germain prime</strong>—just like our toy <MathFormula tex="23 = 2 \cdot 11 + 1" />).
                        Then <MathFormula tex="p - 1 = 2q" /> leaves <em>only</em> cofactor 2 (<MathFormula tex="\{1, p-1\}" />)!
                      </div>
                      <div>
                        <strong>Standardized Groups:</strong> <strong>RFC 7919</strong> (IETF TLS parameter standard)
                        defines audited safe-prime groups <code>ffdhe2048</code>, <code>ffdhe3072</code>,{' '}
                        <code>ffdhe4096</code>—eliminating custom or weak primes targeted by <strong>Logjam</strong>{' '}
                        (the 2015 attack using precomputed GNFS tables against widely shared 512/1024-bit DH primes).
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Defense 2: Mandatory Peer Key Validation
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Safe-Prime Check:</strong> Verify <MathFormula tex="2 \le B \le p - 2" /> (rejecting{' '}
                        <MathFormula tex="0, 1, p-1" />) and if using a cofactor-2 generator, confirm{' '}
                        <MathFormula tex="B^q \equiv 1 \pmod p" /> (or use truly ephemeral keys strictly once).
                      </div>
                      <div>
                        <strong>DSA / Schnorr Groups (FIPS 186):</strong> In <strong>DSA</strong> (Digital Signature
                        Algorithm) groups where <MathFormula tex="p - 1 = q \cdot r" /> has a huge composite{' '}
                        <strong>cofactor</strong> <MathFormula tex="r" /> (the leftover factor outside the prime
                        subgroup), skipping <MathFormula tex="B^q \stackrel{?}{\equiv} 1 \pmod p" /> is fatal for static
                        DH!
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
                Trace the four messages in the <strong>SequenceDiagram</strong> from top to bottom. Why can the attacker
                fabricate a point <code>h</code> of tiny order <MathFormula tex="r_1" />? By Lagrange’s theorem, the
                group <MathFormula tex="\mathbb{Z}_p^*" /> has size <MathFormula tex="p - 1" />, so raising any
                generator to <MathFormula tex="(p-1)/r_1" /> lands in a tiny cycle of length <MathFormula tex="r_1" />.
                When the server blindly computes <MathFormula tex="K_1 = h^a \bmod p" />, the result can only be one of{' '}
                <MathFormula tex="r_1" /> possible values—Eve checks each against the server’s MAC tag offline and reads
                off <MathFormula tex="a \bmod r_1" />.
              </p>
              <p>
                Repeating this across small factors <MathFormula tex="r_1, r_2, \dots, r_k" /> of{' '}
                <MathFormula tex="p - 1" /> lets the attacker stitch the pieces back into the exact secret{' '}
                <MathFormula tex="a" /> via the Chinese Remainder Theorem—we will watch the exact elliptic-curve
                cousin of this attack run live in the Section 4.3 lab!
              </p>
              <p>
                Reveal the two defense cards below: <strong>RFC 7919</strong> safe primes (<MathFormula tex="p = 2q + 1" />,
                eliminating all odd small subgroups) plus rejecting <MathFormula tex="B \in \{0, 1, p-1\}" /> and
                checking <MathFormula tex="B^q \equiv 1 \pmod p" /> completely block confinement. In the real world,
                Adrian et al. (CCS 2015, <em>Logjam</em>) showed how legacy 512/1024-bit shared primes let attackers
                precompute GNFS tables once and break thousands of HTTPS/SSH/VPN servers, while Valenta et al. (NDSS
                2016) found live TLS servers skipping subgroup validation on semi-static <strong>DHE</strong>{' '}
                (Diffie–Hellman Ephemeral) keys.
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
          subtitle: 'Turning cubic plane curves into a discrete abelian group—with a worked example over 𝔽₁₇',
          tag: 'Concept & Mechanism · Short Weierstrass',
          takeaway:
            'Short Weierstrass curves y² ≡ x³ + ax + b (mod p) with 4a³ + 27b² ≢ 0 form an abelian group under the chord-and-tangent reflection rule, with point at infinity 𝒪 as identity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <EccChordTangentSvg />
              <div className="panel-box" style={{ borderColor: 'var(--teal-border)', padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Worked Finite-Field Example over 𝔽₁₇ (integers 0…16 mod prime 17)
                </div>
                <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Curve E: y² ≡ x³ + 2x + 2 (mod 17)  [4·2³ + 27·2² = 140 ≡ 4 ≢ 0 ⇒ smooth] · Base point P = (5, 1)<br />
                  • Doubling 2P (tangent): λ = (3·5² + 2)·(2·1)⁻¹ mod 17 = 9·9 = 13 ⇒ x₃ = 13² − 10 = 6, y₃ = 13(5−6)−1 = 3 ⇒ <strong>2P = (6, 3)</strong><br />
                  • Addition P + 2P (chord): λ = (3 − 1)·(6 − 5)⁻¹ mod 17 = 2 ⇒ x₃ = 2² − 5 − 6 = 10, y₃ = 2(5−10)−1 = 6 ⇒ <strong>3P = (10, 6)</strong>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through <strong>Panel A</strong> of the SVG first using ordinary real numbers: the curve{' '}
                <MathFormula tex="y^2 = x^3 - x + 1" /> is symmetric across the <MathFormula tex="x" />-axis. Draw a
                straight dashed chord through <MathFormula tex="P(0, 1)" /> and <MathFormula tex="Q(1, -1)" />: it hits
                the curve at a third point <MathFormula tex="R'(3, -5)" />. Flip <MathFormula tex="R'" /> vertically
                across the <MathFormula tex="x" />-axis to define the group sum <MathFormula tex="R = P + Q = (3, 5)" />.
                (Algebraically, Bézout’s theorem guarantees every non-vertical line meets a smooth cubic in 3 points
                counting multiplicity and the <strong>point at infinity</strong> <MathFormula tex="\mathcal{O}" />,
                which acts as “zero.” Defining any three collinear points to sum to <MathFormula tex="\mathcal{O}" />{' '}
                gives an <strong>abelian group</strong>—commutative, associative, with inverses{' '}
                <MathFormula tex="-P = (x, -y)" />.)
              </p>
              <p>
                Now look at <strong>Panel B</strong>: cryptography drops the smooth drawing and runs the exact same
                rational slope formulas inside the finite field <MathFormula tex="\mathbb{F}_p" /> (integers{' '}
                <MathFormula tex="\{0, \dots, p-1\}" /> modulo prime <MathFormula tex="p" />), replacing ordinary
                division by modular inverse <MathFormula tex="(\cdot)^{-1} \bmod p" />. The non-singularity check{' '}
                <MathFormula tex="4a^3 + 27b^2 \not\equiv 0 \pmod p" /> rules out sharp cusps or self-crossings where
                tangent slopes would fail to be unique.
              </p>
              <p>
                Check the concrete <strong>𝔽₁₇ worked strip</strong> right under the SVG: to compute <code>2P</code>{' '}
                for <code>P = (5, 1)</code>, note <code>3·25 + 2 = 77 ≡ 9 (mod 17)</code> and <code>2⁻¹ ≡ 9 (mod 17)</code>{' '}
                (since <code>2·9 = 18 ≡ 1</code>), giving <code>λ = 81 ≡ 13 (mod 17)</code> and <code>2P = (6, 3)</code>.
                Then notice the golden hint at the bottom right of Panel B: <em>neither slope formula ever mentions{' '}
                <code>b</code>!</em> Remember that line—it causes the devastating invalid-curve attack in Section 4.3.
              </p>
              <Callout kind="invariant" title="Hasse’s Theorem (Curve Order Bound)">
                The point count <MathFormula tex="\#E(\mathbb{F}_p)" /> always lies in{' '}
                <MathFormula tex="| \#E(\mathbb{F}_p) - (p + 1) | \le 2\sqrt{p}" />. Standard curves like NIST P-256
                pick <MathFormula tex="a = -3" /> and <MathFormula tex="b" /> so <MathFormula tex="\#E(\mathbb{F}_p)" />{' '}
                is an exact prime <MathFormula tex="q" /> (cofactor <MathFormula tex="h = 1" />).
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Affine (x, y) Coordinates Are Too Slow
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Affine = Normal 2D Pairs:</strong> Every straight-line affine addition or doubling computes{' '}
                      <MathFormula tex="(x_2 - x_1)^{-1} \bmod p" /> or <MathFormula tex="(2y_1)^{-1} \bmod p" />.
                    </div>
                    <div>
                      <strong>Inversion Penalty:</strong> Constant-time modular inversion via{' '}
                      <strong>Fermat’s Little Theorem</strong> (<MathFormula tex="a^{p-1} \equiv 1 \pmod p" />, so{' '}
                      <MathFormula tex="a^{-1} \equiv a^{p-2} \bmod p" />) costs <strong>~255 squarings + ~15
                      multiplications</strong> (30–100× slower than a single multiply!). Paying that 256+ times kills
                      throughput.
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Jacobian Projective Coordinates <MathFormula tex="(X : Y : Z)" />
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Deferred Division Idea:</strong> Store a running denominator <MathFormula tex="Z" /> in
                      a triple <MathFormula tex="(X : Y : Z)" /> representing affine{' '}
                      <MathFormula tex="x = X / Z^2, \; y = Y / Z^3" />.
                    </div>
                    <div>
                      <strong>Zero Intermediate Inversions:</strong> Counting field multiplications (<code>M</code>),
                      squarings (<code>S</code>), and inversions (<code>I</code>), doubling costs{' '}
                      <code>3M + 4S</code> (when <MathFormula tex="a = -3" />) and addition costs{' '}
                      <code>11M + 5S</code>—every denominator simply multiplies into <MathFormula tex="Z_3" />!
                    </div>
                    <div>
                      <strong>Single Final Inversion:</strong> Convert back to affine{' '}
                      <MathFormula tex="(X \cdot Z^{-2}, Y \cdot Z^{-3})" /> once at the very end.
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ minWidth: 0 }}>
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
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of Jacobian coordinates like keeping an unreduced fraction while doing arithmetic—you only reduce
                once at the very end instead of after every single addition. On the left, the danger box shows why
                affine <code>(x, y)</code> is painful: in a constant-time implementation we cannot use fast
                branch-heavy Extended GCD, so every division calls Fermat’s Little Theorem{' '}
                <MathFormula tex="a^{p-2} \bmod p" />, costing ~270 field operations every single step.
              </p>
              <p>
                Step through the three-line <strong>Derivation</strong> on the right: plugging{' '}
                <MathFormula tex="x = X/Z^2" /> and <MathFormula tex="y = Y/Z^3" /> into the curve aligns both leading
                terms on <MathFormula tex="Z^6" />, and multiplying through clears every fraction. Notice why NIST
                P-256 chose <MathFormula tex="a = -3" />: in the Jacobian doubling slope,{' '}
                <MathFormula tex="3X^2 + aZ^4" /> factors cleanly as{' '}
                <MathFormula tex="3(X - Z^2)(X + Z^2)" />, saving 2 squarings per doubling step!
              </p>
              <p>
                Still, short-Weierstrass formulas have a lingering engineering headache: naive addition branches when{' '}
                <MathFormula tex="P = Q" />, <MathFormula tex="P = -Q" />, or <MathFormula tex="P = \mathcal{O}" />.
                Section 4.3 introduces Montgomery curves and Curve25519 to wipe out those exception branches with a
                clean, uniform ladder.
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
                Match the correct option (<strong>D</strong>) directly back to the MetricChart in Slide 1: integers in{' '}
                <MathFormula tex="\mathbb{Z}_p^*" /> factor into small primes, letting GNFS index calculus combine
                smooth relations in sub-exponential <MathFormula tex="L_p[1/3, c]" /> time—so doubling the security
                bits requires exploding the modulus size dramatically (3072 bits for 128-bit security, 15,360 bits for
                256-bit security). Elliptic curve groups lack any smoothness/factor-base shortcut, so classical attacks
                stall at generic square-root Pollard’s rho (<MathFormula tex="2^{n/2}" />).
              </p>
              <p>
                Why are the other three options wrong? <strong>A</strong> is false because ECC still performs heavy
                modular arithmetic in <MathFormula tex="\mathbb{F}_p" /> (every slope and Jacobian step multiplies mod{' '}
                <MathFormula tex="p" />). <strong>B</strong> overstates the Legendre symbol leak (which is at most 1 bit
                in the full group and 0 bits in a prime-order subgroup). <strong>C</strong> confuses performance with
                security: Jacobian coordinates only eliminate inversions to run faster—they represent the exact same
                mathematical group with zero change in security level. Keep in mind that against a future fault-tolerant
                quantum computer running Shor’s algorithm (Section 4.3), both FFDHE-3072 and 256-bit ECC collapse in
                polynomial time.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
