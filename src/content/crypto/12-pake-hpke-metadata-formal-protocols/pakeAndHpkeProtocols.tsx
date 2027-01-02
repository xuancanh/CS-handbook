import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';

export const pakeAndHpkeProtocolsTopic: Topic = {
  id: 'pake-and-hpke-protocols',
  number: '7.1',
  title: 'PAKE (OPAQUE RFC 9807), OPRF, Formal Models & HPKE (RFC 9180)',
  summary:
    'Move beyond TLS transport confidentiality to password-authenticated key exchange without exposing passwords to servers (aPAKE, 2HashDH OPRF, OPAQUE RFC 9807), Dolev–Yao vs. Bellare–Rogaway/UC formal models, HPKE RFC 9180 hybrid encryption, and reflection/UKS attacks.',
  status: 'ready',
  sections: [
    {
      id: 'apake-oprf-and-formal-models',
      number: '7.1',
      title: 'Password Auth Leaks, Augmented PAKE, OPRF & Dolev–Yao vs. UC Models',
      depth: 'concept',
      summary:
        'Why HTTPS + Argon2id still exposes raw passwords to servers, how OPRF blind exponentiation protects passwords, and Dolev–Yao symbolic vs. Bellare–Rogaway / UC computational security models.',
      prerequisites: [
        'Chapter 3 (Argon2id, HKDF, AEAD)',
        'Chapter 4 (Diffie–Hellman / Curve25519)',
        'Chapter 6 (TLS 1.3 AKE)',
      ],
      terms: [
        'Augmented PAKE (aPAKE)',
        'OPRF (Oblivious PRF)',
        '2HashDH',
        'Dolev–Yao Symbolic Model',
        'Bellare–Rogaway AKE Model',
        'Universal Composability (UC)',
        'Ideal Functionality',
      ],
      slides: [
        {
          id: 'beyond-tls-password-leaks',
          title: 'First Principles: Why TLS Confidentiality Does Not Protect Passwords or Metadata',
          subtitle: 'Even over TLS 1.3, sending pw in a POST body trusts the server’s RAM, logs, and Phishing/CDN edges with your raw password',
          tag: 'Stage 1 · Intuition & OPRF',
          fragments: 2,
          takeaway:
            'TLS only encrypts bytes on the wire to the server endpoint—the server still sees your raw password in plaintext RAM; an Oblivious PRF (OPRF) lets the server evaluate a keyed secret on a blinded password without ever learning pw.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Two Blind Spots Left by TLS 1.3 (Ch 6)
                  </div>
                  <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Password Exposure:</strong> Standard HTTPS login sends <code>pw</code> in JSON over TLS. A compromised server, debug logger, or rogue <strong>CDN</strong> (<em>Content Delivery Network</em>) edge captures raw <code>pw</code> (which users reuse across sites!).</li>
                    <li><strong>Metadata Leakage:</strong> Even with encrypted payloads, TLS handshakes leak Client IP, <strong>SNI</strong> (<em>Server Name Indication</em>) hostname, request timing, and payload sizes to network observers and target servers.</li>
                  </ul>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Hand-Traceable OPRF over Z_47* (Subgroup Order q = 23)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose <MathFormula tex="H(pw) = 32" /> in the order-23 subgroup mod 47, and server holds secret key{' '}
                      <MathFormula tex="k_s = 11" />:
                      <ol style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem' }}>
                        <li>Client picks random blind <MathFormula tex="r = 7 \in \mathbb{Z}_{23}^*" /> (<MathFormula tex="r^{-1} \equiv 10 \bmod 23" />), sends <MathFormula tex="A = 32^7 \bmod 47 = 28" />.</li>
                        <li>Server sees uniform <MathFormula tex="28" />, computes <MathFormula tex="B = 28^{11} \bmod 47 = 36" />.</li>
                        <li>Client unblinds: <MathFormula tex="N = 36^{10} \bmod 47 = 25" />, which equals <MathFormula tex="32^{11} \bmod 47 = 25" />!</li>
                      </ol>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="invariant" title="What the Server Learned: Zero Bits About pw">
                  Because <MathFormula tex="r" /> is uniform in <MathFormula tex="\mathbb{Z}_{23}^*" />,{' '}
                  <MathFormula tex="A = H(pw)^r" /> is statistically uniform over the subgroup regardless of{' '}
                  <MathFormula tex="pw" />. Yet the client obtains <MathFormula tex="H(pw)^{k_s}" />—a deterministic
                  high-entropy secret keyed by the server&apos;s <MathFormula tex="k_s" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two panels above:</strong> The left red card shows why even TLS 1.3 cannot save
                a password typed into a standard login form: TLS protects bytes <em>in transit</em>, yet terminates at
                the server or CDN edge where raw <code>pw</code> sits exposed in RAM and logs. The right teal card shows
                how an <strong>OPRF</strong> (<em>Oblivious Pseudorandom Function</em>) evaluates a server-keyed secret
                on a password the server never sees, using tiny prime <MathFormula tex="p = 47" /> (subgroup order{' '}
                <MathFormula tex="q = 23" />).
              </p>
              <p>
                Trace the three steps carefully: (1) Client multiplies the exponent by a secret random blind{' '}
                <code>r = 7</code> (whose inverse mod 23 is <code>10</code>, since{' '}
                <MathFormula tex="7 \times 10 = 70 = 3 \times 23 + 1 \equiv 1 \pmod{23}" />), sending{' '}
                <code>A = 28</code>. (2) Server raises <code>A</code> to its secret key <code>k_s = 11</code> and
                returns <code>B = 36</code>. (3) Client raises <code>B</code> to <code>r⁻¹ = 10</code>, canceling{' '}
                <code>r</code> in the exponent to land on <MathFormula tex="32^{11} \bmod 47 = 25" />! Production{' '}
                <code>RFC 9497</code> uses <code>Ristretto255</code> or <code>P-256</code> instead of mod 47.
              </p>
            </>
          ),
        },
        {
          id: 'apake-vs-balanced-pake',
          title: 'Balanced PAKE vs. Augmented PAKE (aPAKE) & Offline Dictionary Resistance',
          subtitle: 'Defending against both eavesdroppers (1-guess-per-login) AND server database breaches',
          tag: 'Stage 2 · PAKE Theory',
          fragments: 2,
          takeaway:
            'Balanced PAKE (e.g., SPAKE2) lets two peers holding pw agree on a key with 1 online guess per run, whereas Augmented PAKE (aPAKE, e.g., OPAQUE) stores a one-way salted credential so even a full server DB leak forces costly per-account offline cracking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Auth Design</th>
                    <th>Server Sees Raw pw at Login?</th>
                    <th>Server Compromise Impact</th>
                    <th>Examples</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>HTTPS + Argon2id</strong></td>
                    <td style={{ color: 'var(--danger)' }}>YES (in TLS termination RAM)</td>
                    <td>Attacker captures live logins in RAM + brute-forces DB offline.</td>
                    <td>Standard web login</td>
                  </tr>
                  <tr>
                    <td><strong>Balanced PAKE</strong></td>
                    <td style={{ color: 'var(--ok)' }}>No (symmetric password auth)</td>
                    <td style={{ color: 'var(--danger)' }}>Stolen server verifier lets attacker impersonate client immediately!</td>
                    <td>SPAKE2, Dragonfly (WPA3)</td>
                  </tr>
                  <tr>
                    <td><strong>Augmented PAKE (aPAKE)</strong></td>
                    <td style={{ color: 'var(--ok)' }}><strong>No</strong> (never leaves client)</td>
                    <td style={{ color: 'var(--ok)' }}>Must brute-force salted verifier offline; <strong>with OPRF</strong>, cannot precompute without <MathFormula tex="k_s" />!</td>
                    <td><strong>OPAQUE (RFC 9807)</strong>, SRP-6a</td>
                  </tr>
                </tbody>
              </table>

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Online Dictionary Bound (<MathFormula tex="q / |\mathcal{D}|" />)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      An active network adversary impersonating client or server gets at most{' '}
                      <strong>one password guess per interactive protocol execution</strong>: after <MathFormula tex="q" />{' '}
                      attempts against a dictionary of size <MathFormula tex="|\mathcal{D}|" />, win probability is
                      bounded by <MathFormula tex="q / |\mathcal{D}| + \text{negl}(\lambda)" />—rate-limited by server lockouts!
                    </div>
                  </div>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                        Why Classic SRP / Augmented PAKE Had Precomputation Gaps
                      </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Older aPAKEs (like SRP) could still allow offline precomputation if salts leaked or were static,
                        and lacked <strong>Universal Composability (UC)</strong> under concurrent logins.{' '}
                        <strong>OPAQUE</strong> fixes both by gating the client&apos;s key derivation through a server-held
                        OPRF key <MathFormula tex="k_s" /> + per-user Argon2id + authenticated key exchange.
                      </div>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the comparison table row by row:</strong> Row 1 (<code>HTTPS + Argon2id</code>)
                exposes the raw password inside server RAM on every login. Row 2 (<strong>Balanced PAKE</strong>,{' '}
                <em>Password-Authenticated Key Exchange</em>) keeps <code>pw</code> off the wire—ideal when two equal
                peers share a pairing PIN (Wi-Fi WPA3 Dragonfly or Matter smart-home setup)—but a server DB dump lets an
                attacker impersonate the client instantly!
              </p>
              <p>
                Row 3 (<strong>Augmented PAKE / aPAKE</strong>) fixes client-server logins: the server stores only a
                one-way salted verifier, so even a full DB breach forces expensive offline guessing. Adding an{' '}
                <strong>OPRF</strong> key <MathFormula tex="k_s" /> (as in <strong>OPAQUE</strong>) goes even further—an
                attacker who dumps the user DB <em>without</em> stealing <MathFormula tex="k_s" /> cannot even start
                offline cracking!
              </p>
            </>
          ),
        },
        {
          id: 'dolev-yao-vs-bellare-rogaway-uc',
          title: 'Formal Models: Dolev–Yao Symbolic vs. Bellare–Rogaway & UC Computational',
          subtitle: 'Exact algebraic black-box provers versus probabilistic polynomial-time reductions and ideal functionalities',
          tag: 'Stage 2 · Formal Protocol Theory',
          fragments: 2,
          takeaway:
            'Dolev–Yao treats crypto primitives as unbreakable black-box algebra so automated solvers (ProVerif/Tamarin) can exhaustively find logic flaws; Bellare–Rogaway and Universal Composability (UC) prove PPT reductions against real computational adversaries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Dolev–Yao Symbolic Model (1983)
                  </div>
                  <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Perfect Crypto Algebra:</strong> Messages are abstract terms (<code>senc(m, k)</code>, <code>g^x</code>) governed only by equational rules (e.g., <code>sdec(senc(m, k), k) = m</code>, <code>(g^x)^y = (g^y)^x</code>).</li>
                    <li><strong>Total Network Control:</strong> Adversary can intercept, drop, delay, replay, split, or forge any message derivable from its knowledge set.</li>
                    <li><strong>Power:</strong> Enables automated formal verification (<code>ProVerif</code>, <code>Tamarin</code>) across unbounded sessions!</li>
                  </ul>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Bellare–Rogaway (BR) &amp; Universal Composability (UC)
                    </div>
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Computational PPT Adversary:</strong> Operates on real bitstrings, reducing forgery/distinguishing advantage to <strong>CDH/DDH</strong> (Diffie–Hellman) or <strong>PRF</strong> assumptions.</li>
                      <li><strong>BR Model:</strong> Defines <code>Send/Reveal/Corrupt/Test</code> oracles; proves session key indistinguishability.</li>
                      <li><strong>Canetti UC (<MathFormula tex="\mathcal{F}_{\text{aPAKE}}" />):</strong> Proves a real protocol is indistinguishable from an <em>Ideal Functionality</em>—guaranteeing security even when composed arbitrarily alongside TLS, OHTTP, or browser tabs!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="pitfall" title="The Symbolic-Computational Soundness Gap">
                  A Dolev–Yao proof in Tamarin or ProVerif assumes <code>AEAD</code> and <code>DH</code> are ideal terms:
                  it will <strong>not</strong> catch CBC padding oracles, 96-bit GCM nonce reuse, KyberSlash timing side
                  channels, or small-subgroup curve confinement unless those algebraic failures are explicitly modeled!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two complementary paradigms side-by-side:</strong> The left purple card shows
                the <strong>Dolev–Yao symbolic model</strong>—crypto primitives are idealized algebraic boxes (
                <code>senc/sdec</code>), which lets automated tools like <code>ProVerif</code> and <code>Tamarin</code>{' '}
                exhaustively search millions of concurrent message interleavings for logic bugs (reflection, UKS,
                downgrades, missing auth checks).
              </p>
              <p>
                The right green card shows the <strong>computational model</strong> (Bellare–Rogaway and Canetti&apos;s
                <strong>UC</strong>), where adversaries touch real bitstrings and every security claim yields a
                concrete advantage bound like <MathFormula tex="q^2 / 2^{129} + \text{Adv}^{\text{DDH}}" />. Neither
                replaces the other: use symbolic provers to catch state-machine bugs fast, and UC/computational proofs
                to guarantee exact bit-level security when protocols compose!
              </p>
            </>
          ),
          references: [
            {
              label: 'Universally Composable Security: A New Paradigm for Cryptographic Protocols',
              authors: 'Ran Canetti',
              venue: 'IEEE FOCS',
              year: 2001,
            },
          ],
        },
        {
          id: 'apake-formal-check',
          title: 'Retrieval Check: OPRF, aPAKE & Dolev–Yao vs. UC',
          tag: 'Check · Stage 2',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="Which combination accurately explains why OPAQUE uses an OPRF alongside aPAKE, and how Dolev–Yao provers complement UC computational proofs?"
              options={[
                {
                  id: 'a',
                  label: 'Balanced PAKE protects against leaked server databases better than aPAKE, while Dolev–Yao automatically detects timing side channels.',
                },
                {
                  id: 'b',
                  label: 'OPRF lets the server decrypt the client’s password in RAM so Argon2id can run server-side without TLS.',
                },
                {
                  id: 'c',
                  label: 'UC proofs prove security only when a protocol runs completely alone in isolation, whereas Dolev–Yao proves concurrent composition.',
                },
                {
                  id: 'd',
                  label: 'OPRF prevents the server from ever seeing pw and blocks offline precomputation if the DB leaks without k_s; Dolev–Yao automates symbolic trace checks while UC guarantees computational security under arbitrary composition.',
                },
              ]}
              correctId="d"
              explanation="In OPAQUE, the client blinds pw into H(pw)^r so the server never learns pw, and an attacker with a leaked DB cannot precompute password guesses without also compromising the server's OPRF key k_s (or querying online). Dolev–Yao models perfect crypto algebra for automated ProVerif/Tamarin verification, while UC proves PPT indistinguishability against an ideal functionality under concurrent composition."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Keep two pairs strictly separated. First,
                <strong>OPRF + aPAKE</strong> ensures the server never sees raw <code>pw</code> and prevents offline
                precomputation unless the attacker steals <em>both</em> the database and OPRF key{' '}
                <MathFormula tex="k_s" /> (eliminating options a and b). Second, <strong>Dolev–Yao</strong> models
                perfect symbolic algebra (so it automates trace finding, not timing side channels), while{' '}
                <strong>UC</strong> proves computational security under arbitrary concurrent composition with an ideal
                functionality <MathFormula tex="\mathcal{F}" /> (making d the sole accurate answer).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'opaque-and-hpke-internals',
      number: '7.2',
      title: 'OPAQUE (RFC 9807), HPKE (RFC 9180) & Reflection / UKS Attacks',
      depth: 'internals',
      summary:
        'Wire-level flows of OPAQUE registration/login and HPKE 4-mode key schedules, plus concrete reflection, Unknown Key-Share (UKS), and OPRF state-leak failure modes.',
      prerequisites: ['Section 7.1 (OPRF, aPAKE, UC)', 'Chapter 6 (TLS 1.3 HKDF & AKE)'],
      terms: [
        'OPAQUE (RFC 9807)',
        'Credential Envelope',
        '3DH / Sigma-I AKE',
        'HPKE (RFC 9180)',
        'DHKEM',
        'Reflection Attack',
        'Unknown Key-Share (UKS)',
      ],
      slides: [
        {
          id: 'opaque-rfc9807-flow',
          title: 'OPAQUE (RFC 9807) Internals: OPRF + Credential Envelope + 3DH',
          subtitle: 'Three-message UC-secure asymmetric PAKE separating password hardening from explicit mutual key exchange',
          tag: 'Stage 3 · OPAQUE Internals',
          fragments: 1,
          takeaway:
            'OPAQUE combines a 2HashDH OPRF, Argon2id memory-hard stretching on the client, an authenticated encrypted credential envelope storing client sk_U and server pk_S, and a 3DH (Triple Diffie–Hellman) mutual AKE (Authenticated Key Exchange)—in just 3 login messages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="OPAQUE (RFC 9807) Login Protocol Flow (KE1 → KE2 → KE3)"
                actors={[
                  { id: 'C', label: 'Client (holds pw)', sublabel: 'No stored keys!' },
                  { id: 'S', label: 'Server (DB + k_s)', sublabel: 'Holds envelope, pk_U, sk_S' },
                ]}
                steps={[
                  {
                    from: 'C',
                    to: 'S',
                    label: 'KE1: blind A = H(pw)^r + ephem_pk_C + nonce_C',
                    detail: 'Client blinds password via random r and generates fresh ephemeral X25519/P-256 keypair ephem_pk_C in one round-trip piggyback.',
                    cost: '~96 B',
                  },
                  {
                    from: 'S',
                    to: 'C',
                    label: 'KE2: B = A^{k_s} + masked_env + ephem_pk_S + server_mac',
                    detail: 'Server evaluates OPRF with per-user or global k_s, masks encrypted envelope (hiding pk_S & client sk_U), runs 3DH, and returns server_mac over transcript.',
                    kind: 'return',
                    cost: '~220 B',
                  },
                  {
                    from: 'C',
                    to: 'S',
                    label: 'KE3: client_mac = HMAC(Km2, Transcript)',
                    detail: 'Client unblinds N = B^{r⁻¹}, derives rw = Argon2id(pw || N), decrypts envelope -> recovers (sk_U, pk_S), verifies server_mac, and sends client_mac!',
                    cost: '32–64 B',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="OPRF State Leaks & Server Key Rotation Hazards">
                  If the server stores a <em>global</em> OPRF key <MathFormula tex="k_s" /> in plaintext on the same
                  compromised host as the user DB, an attacker who dumps <em>both</em> reverts to offline Argon2id cracking.
                  RFC 9807 supports deriving per-record OPRF keys{' '}
                  <MathFormula tex="k_u = \text{HKDF}(k_{\text{seed}}, \text{credential\_id})" /> and isolating{' '}
                  <MathFormula tex="k_{\text{seed}}" /> inside an HSM/KMS enclave—or running threshold OPRF! Also
                  never leak whether <code>credential_id</code> exists via masked-envelope error timing.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 3-message OPAQUE sequence diagram top to bottom:</strong> In{' '}
                <code>KE1</code>, the client blinds its password into <code>A = H(pw)^r</code> and attaches a fresh
                ephemeral keypair <code>ephem_pk_C</code>. In <code>KE2</code>, the server evaluates the OPRF (
                <code>B = A^{'{k_s}'}</code>), sends back the masked encrypted <strong>credential envelope</strong>{' '}
                (which hides the client&apos;s long-term secret key <code>sk_U</code> and the server&apos;s public key{' '}
                <code>pk_S</code>), runs <strong>3DH</strong> (three Diffie–Hellman combinations mixing ephemeral and
                static keys), and proves transcript integrity with <code>server_mac</code>.
              </p>
              <p>
                In <code>KE3</code>, the client unblinds <code>N = B^{'{r⁻¹}'}</code>, runs memory-hard{' '}
                <code>Argon2id</code> locally on its own device (offloading CPU/RAM from auth servers!), decrypts the
                envelope, verifies <code>server_mac</code>, and sends <code>client_mac</code>. Piggybacking OPRF and
                3DH completes login in just <strong>1.5 round-trips</strong> with zero persistent keys stored on the
                client device!
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 9807: The OPAQUE Augmented Password-Authenticated Key Exchange (aPAKE) Protocol',
              authors: 'D. Bourdrez, H. Krawczyk, K. Lewi, C. Wood',
              venue: 'IETF CFRG',
              year: 2025,
            },
          ],
        },
        {
          id: 'hpke-rfc9180-internals',
          title: 'HPKE (RFC 9180): Standardizing Hybrid Public-Key Encryption',
          subtitle: 'Replacing fragile ad-hoc ECIES wrappers with DHKEM + HKDF KeySchedule + AEAD across 4 modes',
          tag: 'Stage 3 · HPKE Internals',
          fragments: 2,
          takeaway:
            'HPKE (RFC 9180) composes a KEM (Key Encapsulation Mechanism, e.g. DHKEM), a KDF (Key Derivation Function, HKDF), and an AEAD into a deterministic key schedule that binds mode, ciphersuite, PSK (Pre-Shared Key), and application info—eliminating historic ECIES (Elliptic Curve Integrated Encryption Scheme) malleability traps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BitField
                title="HPKE (RFC 9180) KeySchedule Context & Per-Message AEAD Pipeline"
                wordWidthLabel="Single-Shot / Streaming Seal"
                segments={[
                  {
                    id: 'encap',
                    bits: 'DHKEM',
                    name: 'Encap / AuthEncap',
                    value: 'enc, zz',
                    widthWeight: 24,
                    tone: 'teal',
                    description: 'Generates ephemeral (skE, pkE = enc). Computes shared secret zz = ExtractAndExpand(DH(skE, pkR) [|| DH(skS, pkR)], enc || pkR [|| pkS]).',
                    hardwareEffect: 'Binds BOTH ephemeral & receiver/sender public keys inside KEM context!',
                  },
                  {
                    id: 'ctx',
                    bits: 'Context',
                    name: 'mode || suite || H(psk_id) || H(info)',
                    value: 'ctx bytes',
                    widthWeight: 30,
                    tone: 'purple',
                    description: 'Binds mode (0x00 Base, 0x01 PSK, 0x02 Auth, 0x03 AuthPSK), KEM/KDF/AEAD IDs, and domain-separating info.',
                    hardwareEffect: 'Prevents cross-mode, cross-suite, and cross-endpoint replay.',
                  },
                  {
                    id: 'sched',
                    bits: 'HKDF',
                    name: 'key, base_nonce, exporter_secret',
                    value: '3 outputs',
                    widthWeight: 24,
                    tone: 'accent',
                    description: 'LabeledExpand(secret, "key" / "base_nonce" / "exp", key_schedule_context) derives AEAD key & base_nonce.',
                    hardwareEffect: 'Cleanly supports multi-message sequence encryption + exporter secrets.',
                  },
                  {
                    id: 'seq',
                    bits: 'AEAD',
                    name: 'nonce = base_nonce ⊕ seq',
                    value: 'ct || tag',
                    widthWeight: 22,
                    tone: 'ok',
                    description: 'XORs 64-bit big-endian message counter seq into base_nonce. Never reuse seq under one context!',
                    hardwareEffect: 'Zero random-nonce collision risk within a context.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      4 HPKE Modes (RFC 9180 §5)
                    </div>
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><code>0x00 Base</code>: Public-key encryption only (no sender auth).</li>
                      <li><code>0x01 PSK</code>: Adds pre-shared symmetric key binding.</li>
                      <li><code>0x02 Auth</code>: Adds sender static key <MathFormula tex="sk_S" /> (insider-auth / non-repudiation is <em>not</em> provided—receiver could forge to self!).</li>
                      <li><code>0x03 AuthPSK</code>: Binds both sender <MathFormula tex="sk_S" /> and <MathFormula tex="psk" />.</li>
                    </ul>
                  </div>

                  <Fragment index={2}>
                    <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                        Why DHKEM Binds <code>kem_context = enc || pkR</code>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Naive ECIES hashed only <MathFormula tex="\text{DH}(sk_E, pk_R)" />, leaving{' '}
                        <code>enc</code> and <MathFormula tex="pk_R" /> unbound—exposing protocols to Unknown
                        Key-Share and re-randomization attacks. HPKE&apos;s <code>DHKEM</code> hashes{' '}
                        <code>enc || pkR [|| pkS]</code> directly into <code>zz</code>, making it{' '}
                        <strong>IND-CCA2</strong>!
                      </div>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 4-stage HPKE BitField left to right:</strong> First, <code>DHKEM</code>{' '}
                generates an ephemeral keypair and binds <code>enc || pkR [|| pkS]</code> directly into the shared secret{' '}
                <code>zz</code>—closing the malleable-ciphertext flaw of ad-hoc ECIES. Second, <code>Context</code>{' '}
                packs the mode byte, suite IDs, and hashes of <code>psk_id</code> and application <code>info</code>.
                Third, <code>HKDF</code> expands that context into three isolated outputs: AEAD <code>key</code>,{' '}
                <code>base_nonce</code>, and <code>exporter_secret</code>. Fourth, each message XORs a monotonic
                64-bit counter <code>seq</code> into <code>base_nonce</code>—eliminating random-nonce collisions.
              </p>
              <p>
                Note a subtle property of HPKE <code>Auth</code> mode: it provides <em>outsider authentication</em>{' '}
                (only <MathFormula tex="pk_S" /> or <MathFormula tex="pk_R" /> could compute{' '}
                <MathFormula tex="\text{DH}(sk_S, pk_R)" />), which also gives <strong>deniability</strong>—Alice
                cannot prove to a third party that Bob sent the message because Alice herself could have forged it! If you
                need third-party non-repudiation, sign with Ed25519/ML-DSA separately.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 9180: Hybrid Public Key Encryption',
              authors: 'R. Barnes, K. Bhargavan, B. Lipp, C. Wood',
              venue: 'IETF CFRG',
              year: 2022,
            },
          ],
        },
        {
          id: 'reflection-and-uks-attacks',
          title: 'Protocol Traps: Reflection, Unknown Key-Share (UKS) & Downgrades',
          subtitle: 'How missing role tags, unbound identities, and unauthenticated mode bits break even strong primitives',
          tag: 'Stage 4 · Protocol Failure Modes',
          fragments: 2,
          takeaway:
            'Even with AES-256-GCM and X25519, omitting peer identities (UKS), directional role tags (reflection), or cipher/mode negotiation transcripts (downgrade) lets an active network attacker redirect keys and impersonate peers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Three Canonical Active Protocol Attacks (And Exact Fixes)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Reflection Attack (Missing Role Tag)',
                    tex: 'A \\to \\mathcal{E}: \\{N_A, B\\}_{K_{AB}} \\;\\Rightarrow\\; \\mathcal{E} \\to A: \\{N_A, B\\}_{K_{AB}}',
                    note: 'In a symmetric challenge-response protocol, Eve reflects Alice’s own challenge back to Alice as if Bob sent it; Alice acts as an oracle answering her own challenge! Fix: include directional role tag ("INIT" vs "RESP") and sender/receiver IDs inside MAC/signature.',
                  },
                  {
                    label: '2. Unknown Key-Share (UKS) Attack',
                    tex: 'A \\text{ believes } K \\leftrightarrow B, \\quad B \\text{ believes } K \\leftrightarrow \\mathcal{E} \\;(\\text{when } pk_{\\mathcal{E}} = pk_A)',
                    note: 'If a CA lets Eve register Alice’s public key pk_A without a Proof-of-Possession (PoP), or if the AKE does not bind both (A, B) identities into the KDF/MAC, Bob accepts a session key computed with Alice while attributing it to Eve!',
                  },
                  {
                    label: '3. OPRF / HPKE Context Confusion',
                    tex: '\\text{HPKE}_{\\text{Base}}(\\text{info}=\\epsilon) \\implies \\text{Cross-Endpoint Replay}',
                    note: 'If two API endpoints share pk_R and omit endpoint URI/purpose inside HPKE `info` (or omit AAD on Seal), an attacker replays ciphertext from /billing into /admin.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="Golden Rule of AKE Transcript Binding">
                  Every explicit key-confirmation MAC or signature in an AKE MUST cover: (1) a unique protocol domain
                  separator, (2) negotiated suite/mode flags, (3) <em>both</em> peer identities &amp; roles, and (4) the
                  entire handshake transcript (ephemerals + nonces).
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Real-World UKS & Reflection Precedents">
                  Classic MQV failed UKS attacks until HMQV explicitly hashed identities <MathFormula tex="(A, B)" />{' '}
                  into exponents; early Needham–Schroeder symmetric and ISO 9798 variants fell to reflection until role
                  identifiers were enforced; TLS 1.3 prevents downgrade via <code>Transcript-Hash</code> + the{' '}
                  <code>ServerHello.random</code> sentinel bytes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 3-step Derivation above:</strong> Step 1 (<strong>Reflection</strong>) happens
                when a symmetric challenge omits who sent it—Eve simply bounces Alice&apos;s own ciphertext back as
                Bob&apos;s challenge. Step 2 (<strong>UKS, Unknown Key-Share</strong>) happens when Eve registers
                Alice&apos;s public key under Eve&apos;s name: Bob unknowingly shares a key with Alice while crediting
                it to Eve! Notice why UKS is deceptively dangerous even when Eve <em>never learns the session key</em>{' '}
                <MathFormula tex="K" />: if Bob is a bank crediting deposits to the authenticated channel identity, Eve
                can hijack Alice&apos;s deposit attribution!
              </p>
              <p>
                Step 3 (<strong>Context Confusion</strong>) is the modern HPKE equivalent: omitting endpoint URIs from{' '}
                <code>info</code> lets an attacker replay ciphertexts across unrelated endpoints that share one
                receiver key <MathFormula tex="pk_R" />.
              </p>
            </>
          ),
        },
        {
          id: 'opaque-hpke-check',
          title: 'Retrieval Check: OPAQUE Envelopes & HPKE RFC 9180',
          tag: 'Check · Stage 3/4',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="An engineer replaces custom ECIES with HPKE (RFC 9180) Mode Base (0x00) to encrypt webhook payloads to several internal services sharing one receiver key pk_R, leaving `info` empty. Which vulnerability remains?"
              options={[
                {
                  id: 'a',
                  label: 'Mode Base gives zero sender authentication, AND an empty `info` allows an attacker to replay a sealed ciphertext captured from Service A into Service B under the same pk_R.',
                },
                {
                  id: 'b',
                  label: 'DHKEM fails IND-CCA2 because HPKE Base omits enc and pk_R from the shared secret derivation.',
                },
                {
                  id: 'c',
                  label: 'HPKE derives a random 96-bit nonce per Seal() call, causing birthday collisions after 2³² webhooks.',
                },
                {
                  id: 'd',
                  label: 'Mode Base automatically leaks sk_R to any sender who calls SetupBaseS twice.',
                },
              ]}
              correctId="a"
              explanation="HPKE Base (0x00) only encrypts to pk_R—anyone knowing pk_R can seal payloads (no sender auth; use Auth/AuthPSK if sender identity is required). Furthermore, sharing pk_R across endpoints without passing distinct domain/endpoint identifiers in `info` (or AAD) allows cross-service ciphertext replay!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Check both halves of the scenario against the HPKE
                pipeline. Because <code>Mode Base (0x00)</code> takes no sender private key, anyone holding{' '}
                <code>pk_R</code> can forge valid webhook payloads; and leaving <code>info</code> empty drops endpoint
                separation so ciphertexts sealed for Service A verify cleanly on Service B! Note why (b) and (c) are
                false: <code>DHKEM</code> explicitly binds <code>enc || pkR</code>, and HPKE uses a deterministic{' '}
                <code>base_nonce XOR seq</code> schedule rather than random per-message nonces.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
