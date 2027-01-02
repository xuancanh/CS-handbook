import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

const TLS13_CLI_CODE = `# 1. Inspect negotiated TLS 1.3 cipher, key_share group (X25519), and peer cert
openssl s_client -connect example.com:443 -tls1_3 -brief </dev/null

# 2. Trace full handshake messages, session tickets, and 0-RTT max_early_data_size
openssl s_client -connect example.com:443 -tls1_3 -msg -sess_out ticket.pem </dev/null

# 3. Attempt TLS 1.3 0-RTT early data replay test with saved PSK session ticket
openssl s_client -connect example.com:443 -tls1_3 -sess_in ticket.pem -early_data req.http

# 4. Audit TLS versions, downgrade resilience, and forward secrecy with testssl.sh
testssl.sh --protocols --pfs --server-defaults example.com:443`;

function Tls13KeyScheduleSvg() {
  return (
    <svg
      viewBox="0 0 840 372"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="RFC 8446 TLS 1.3 three-stage HKDF key schedule showing Early Secret, Handshake Secret, and Master Secret derived via HKDF-Extract and Derive-Secret bound to Transcript-Hash"
    >
      {/* Connectors: IKM -> Extract */}
      <line x1="216" y1="50" x2="250" y2="50" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="216" y1="164" x2="250" y2="164" stroke="var(--teal)" strokeWidth="1.8" />
      <line x1="216" y1="278" x2="250" y2="278" stroke="var(--purple)" strokeWidth="1.8" />

      {/* Vertical Derived connectors */}
      <line x1="354" y1="76" x2="354" y2="92" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="354" y1="122" x2="354" y2="138" stroke="var(--teal)" strokeWidth="1.6" />
      <line x1="354" y1="190" x2="354" y2="206" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="354" y1="236" x2="354" y2="252" stroke="var(--purple)" strokeWidth="1.6" />

      {/* Connectors: Extract -> Derived Traffic Secrets */}
      <line x1="458" y1="50" x2="496" y2="50" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="458" y1="164" x2="496" y2="164" stroke="var(--teal)" strokeWidth="1.8" />
      <line x1="458" y1="278" x2="496" y2="278" stroke="var(--purple)" strokeWidth="1.8" />

      {/* Column Headers */}
      <text x="120" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        INPUT KEYING MATERIAL (IKM)
      </text>
      <text x="354" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        HKDF-EXTRACT STAGES
      </text>
      <text x="656" y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        TRAFFIC &amp; EXPORT SECRETS
      </text>

      {/* Stage 1: Early Secret */}
      <rect x="24" y="28" width="192" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="120" y="47" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PSK (or 0^HashLen)
      </text>
      <text x="120" y="62" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Resumption / 0-RTT seed
      </text>

      <rect x="250" y="24" width="208" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="354" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Early Secret
      </text>
      <text x="354" y="62" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        HKDF-Extract(0, PSK | 0)
      </text>

      <rect x="496" y="24" width="320" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="510" y="43" textAnchor="start" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        binder_key · c_e_traffic · e_exp_master
      </text>
      <text x="510" y="60" textAnchor="start" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        binder_key: Hash(&quot;&quot;) · c_e/e_exp: Hash(ClientHello)
      </text>

      {/* Derive-Secret 1 -> 2 */}
      <rect x="244" y="92" width="220" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="354" y="111" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Derive-Secret(..., &quot;derived&quot;, &quot;&quot;)
      </text>

      {/* Stage 2: Handshake Secret */}
      <rect x="24" y="142" width="192" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="120" y="161" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        ECDHE Shared Secret
      </text>
      <text x="120" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        X25519 / P-256 ephemeral
      </text>

      <rect x="250" y="138" width="208" height="52" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="354" y="159" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. Handshake Secret
      </text>
      <text x="354" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        HKDF-Extract(Derived, ECDHE)
      </text>

      <rect x="496" y="138" width="320" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.3" />
      <text x="510" y="158" textAnchor="start" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        c_hs_traffic · s_hs_traffic
      </text>
      <text x="510" y="175" textAnchor="start" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Encrypts Cert + CertVerify · Hash(CH || SH)
      </text>

      {/* Derive-Secret 2 -> 3 */}
      <rect x="244" y="206" width="220" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="354" y="225" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Derive-Secret(..., &quot;derived&quot;, &quot;&quot;)
      </text>

      {/* Stage 3: Master Secret */}
      <rect x="24" y="256" width="192" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="120" y="275" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0^HashLen (Zero IKM)
      </text>
      <text x="120" y="290" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Clean domain separation
      </text>

      <rect x="250" y="252" width="208" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="354" y="273" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Master Secret
      </text>
      <text x="354" y="290" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        HKDF-Extract(Derived, 0)
      </text>

      <rect x="496" y="252" width="320" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="510" y="271" textAnchor="start" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        c_ap_traffic · s_ap_traffic · res_master
      </text>
      <text x="510" y="288" textAnchor="start" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        c/s_ap: Hash(CH..SFin) · res_master: Hash(CH..CFin)
      </text>

      {/* Bottom Legend */}
      <rect x="24" y="320" width="792" height="40" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="40" y="337" fontSize="10" fontWeight="700" fill="var(--text)">
        Key Separation Invariant (RFC 8446 §7.1):
      </text>
      <text x="40" y="352" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Every secret mixes Transcript-Hash(Messages) into HKDF-Expand-Label, so any altered byte desynchronizes AEAD keys.
      </text>
    </svg>
  );
}

export const tls13AndNoiseTopic: Topic = {
  id: 'tls13-and-noise-protocols',
  number: '6.1',
  title: 'TLS 1.3 & Noise Protocol Framework',
  summary:
    'Analyze Authenticated Key Exchange (AKE) security goals, TLS 1.3 (RFC 8446) 1-RTT handshakes and 3-stage HKDF schedules, 0-RTT replay hazards, and the Noise Protocol Framework powering WireGuard.',
  status: 'ready',
  sections: [
    {
      id: 'tls13-anatomy-key-schedule',
      number: '6.1',
      title: 'TLS 1.3 Anatomy & Key Schedule',
      depth: 'mechanism',
      prerequisites: [
        'crypto-02-hashes-aead',
        'crypto-03-public-key-ecc',
        'crypto-04-signatures-pki-transparency',
      ],
      summary:
        'AKE security properties (Forward Secrecy vs. Post-Compromise Security), why TLS 1.2 RSA key transport and CBC died, RFC 8446 1-RTT handshakes, the 3-stage HKDF schedule, downgrade canaries, and 0-RTT anti-replay.',
      terms: [
        'AKE',
        'Forward Secrecy',
        'Post-Compromise Security',
        'TLS 1.3',
        'Transcript-Hash',
        'HKDF-Expand-Label',
        '0-RTT',
        'Downgrade Sentinel',
      ],
      slides: [
        {
          id: 'ake-goals-and-tls12-demise',
          title: 'Authenticated Key Exchange: FS, PCS & Why TLS 1.2 RSA Died',
          subtitle: 'An AKE protocol turns long-term identity keys into ephemeral AEAD session keys without trusting the wire',
          tag: 'Concept · AKE Security Games',
          fragments: 2,
          takeaway:
            'TLS 1.3 mandates ephemeral ECDHE for Forward Secrecy and AEAD-only ciphers, eliminating static RSA key transport and CBC/RC4 padding-oracle attack surfaces.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. AKE Core Game
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    An active network adversary controls packet scheduling, drops, and injections. Yet any completed
                    session key <MathFormula tex="K" /> must be <strong>indistinguishable from uniform random</strong>{' '}
                    and bound to authenticated peers (<strong>key confirmation</strong>).
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Forward Secrecy (FS)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    If an endpoint&apos;s <strong>long-term private key</strong> leaks today,{' '}
                    <strong>past recorded ciphertexts stay undecryptable</strong> because session keys derived from
                    erased ephemeral <strong>ECDHE</strong> (<em>Elliptic-Curve Diffie–Hellman Ephemeral</em>) secrets
                    cannot be recomputed.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Post-Compromise Security (PCS)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    If <strong>current ephemeral session state</strong> leaks today, can the channel{' '}
                    <em>self-heal</em> in future turns? TLS 1.3 relies on a full new handshake for healing; messaging
                    protocols (Section 6.3) inject fresh DH continuously.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)', padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.25rem' }}>
                      Why TLS 1.2 Static RSA Key Transport &amp; CBC Died
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Zero Forward Secrecy:</strong> Client encrypted 48-byte <code>PremasterSecret</code>{' '}
                        under server&apos;s static RSA key—one stolen cert key unlocks years of captured{' '}
                        <strong>PCAPs</strong> (<em>packet captures</em>).
                      </li>
                      <li>
                        <strong>Bleichenbacher &amp; ROBOT:</strong> PKCS#1 v1.5 decryption error timing leaked secrets.
                      </li>
                      <li>
                        <strong>MAC-then-Encrypt CBC &amp; RC4:</strong> BEAST, POODLE, and Lucky 13 exploited padding
                        oracles and RC4 keystream biases.
                      </li>
                    </ul>
                  </div>

                  <div className="panel-box" style={{ borderLeft: '4px solid var(--ok)', padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.25rem' }}>
                      What TLS 1.3 (RFC 8446) Enforces by Construction
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Mandatory Ephemeral (EC)DHE:</strong> Static RSA and static DH key exchange removed
                        entirely.
                      </li>
                      <li>
                        <strong>AEAD-Only Symmetric Suite:</strong> Only AES-GCM, ChaCha20-Poly1305, or AES-CCM—zero
                        CBC, zero RC4, zero SHA-1/MD5.
                      </li>
                      <li>
                        <strong>Encrypted Handshake Body:</strong> Certificates and identities are encrypted under
                        handshake keys after <code>ServerHello</code>.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="FS vs. PCS Mental Model">
                  <strong>Forward Secrecy</strong> protects the <em>past</em> against a future key compromise (backward-in-time
                  secrecy). <strong>Post-Compromise Security</strong> protects the <em>future</em> after a past state
                  compromise (forward-in-time healing once uncompromised randomness enters).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle terminology trap: <strong>Forward Secrecy</strong> protects <em>past</em> traffic if
                long-term keys leak later, while <strong>Post-Compromise Security (PCS)</strong> (also called future
                secrecy) restores secrecy for <em>future</em> messages after transient session state has leaked.
              </p>
              <p>
                In TLS 1.2, <code>TLS_RSA_WITH_AES_128_CBC_SHA</code> remained common for over a decade because it saved
                one server ECDH operation—making passive mass surveillance trivially retroactive whenever a server key
                was subpoenaed or leaked (e.g., Heartbleed). RFC 8446 removed static RSA transport, compression (CRIME),
                and renegotiation altogether.
              </p>
            </>
          ),
        },
        {
          id: 'tls13-1rtt-handshake-sequence',
          title: 'TLS 1.3 (RFC 8446) 1-RTT Handshake & Key Confirmation',
          subtitle: 'Speculative client key_share collapses negotiation from 2 RTTs to 1 RTT while encrypting certificates',
          tag: 'Mechanism · RFC 8446',
          fragments: 1,
          takeaway:
            'By guessing the ECDHE group in ClientHello.key_share, TLS 1.3 derives Handshake keys in half an RTT, encrypts Certificates, and binds every byte via Finished HMAC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="TLS 1.3 Full 1-RTT Handshake (RFC 8446 §2)"
                actors={[
                  { id: 'c', label: 'Client', sublabel: 'Browser / Client' },
                  { id: 'net', label: 'Wire', sublabel: 'Untrusted Network' },
                  { id: 's', label: 'Server', sublabel: 'TLS 1.3 Origin' },
                ]}
                steps={[
                  {
                    from: 'c',
                    to: 's',
                    label: 'ClientHello + supported_versions + key_share (X25519 pk_c)',
                    detail:
                      'Client optimistically sends its ephemeral X25519 public key pk_c in the very first flight—no round-trip wasted waiting for the server to pick a curve.',
                    cost: '0.5 RTT',
                  },
                  {
                    from: 's',
                    to: 's',
                    label: 'Compute ECDHE(sk_s, pk_c) -> derive c_hs_traffic, s_hs_traffic',
                    detail:
                      'If server supports the offered group, it computes the shared secret immediately; otherwise it responds with HelloRetryRequest (adding 1 RTT).',
                    cost: 'local HKDF',
                  },
                  {
                    from: 's',
                    to: 'c',
                    label: 'ServerHello (pk_s) + [EncryptedExtensions, Cert, CertVerify, Finished]',
                    detail:
                      'Everything inside brackets [...] is AEAD-encrypted under s_hs_traffic! CertificateVerify signs Transcript-Hash(CH..Cert) with server long-term key (Ed25519/ECDSA/RSA-PSS); Finished is HMAC over Transcript-Hash(CH..CertVerify).',
                    cost: '1.0 RTT',
                    kind: 'return',
                  },
                  {
                    from: 'c',
                    to: 'c',
                    label: 'Verify Cert chain + CertVerify sig + Server Finished; switch to ap_traffic',
                    detail:
                      'Client verifies the signature over the full transcript (stopping MITM tampering on ciphers or ALPN), verifies Server Finished MAC (key confirmation), and derives c_ap_traffic / s_ap_traffic.',
                    cost: 'local verify',
                  },
                  {
                    from: 'c',
                    to: 's',
                    label: '[Client Finished] + [1-RTT Encrypted HTTP Request]',
                    detail:
                      'Client sends Finished encrypted under c_hs_traffic, then immediately pipelines application data under c_ap_traffic in the same TCP flight—true 1-RTT latency!',
                    cost: '1-RTT Data',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Why CertificateVerify Signs the Entire Transcript">
                  Unlike TLS 1.2 (where signatures covered only randoms + server DH params), TLS 1.3{' '}
                  <code>CertificateVerify</code> signs a context string + <code>Transcript-Hash(CH .. Certificate)</code>.
                  Even an attacker who tampers with unencrypted <code>ClientHello</code> extensions causes signature
                  verification to fail immediately.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 5-step TLS 1.3 sequence diagram top to bottom:</strong> Because the client
                optimistically includes its <code>X25519</code> ephemeral public key (<code>key_share</code>) inside
                <code>ClientHello</code>, both sides finish ECDHE after just <strong>1 RTT</strong> (<em>Round-Trip
                Time</em>). Notice what gets encrypted inside square brackets on flight 2: <code>Certificate</code>,{' '}
                <code>CertificateVerify</code>, and <code>EncryptedExtensions</code> (including <strong>ALPN</strong>,{' '}
                <em>Application-Layer Protocol Negotiation</em>, such as <code>h2</code>).
              </p>
              <p>
                Only <strong>SNI</strong> (<em>Server Name Indication</em>, the destination hostname) inside the
                initial plaintext <code>ClientHello</code> remains visible to passive sniffers unless{' '}
                <strong>ECH</strong> (<em>Encrypted Client Hello</em>) is enabled.
              </p>
            </>
          ),
        },
        {
          id: 'tls13-three-stage-hkdf-schedule',
          title: 'Inside the TLS 1.3 3-Stage HKDF Key Schedule',
          subtitle: 'Early -> Handshake -> Master secrets cleanly isolate Pre-Shared Key (PSK), ECDHE, and application-data keys',
          tag: 'Internals · RFC 8446 §7.1',
          fragments: 1,
          takeaway:
            'TLS 1.3 chains three HKDF-Extract stages via Derive-Secret("derived", "") so Pre-Shared Key (PSK) Early, Handshake, and Application traffic keys remain domain-separated and transcript-bound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Each stage feeds an optional <strong>Pre-Shared Key (PSK)</strong>, ephemeral <code>ECDHE</code>, or
                zero <strong>IKM</strong> (<em>Input Keying Material</em>) into <code>HKDF-Extract</code>, keeping
                resumption keys, handshake encryption, and app traffic strictly isolated.
              </div>
              <Tls13KeyScheduleSvg />

              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.6rem 0.9rem' }}>
                  <MathFormula
                    tex="\text{Derive-Secret}(\text{Secret}, \text{Label}, \text{Msgs}) = \text{HKDF-Expand-Label}\!\big(\text{Secret},\ \text{Label},\ \text{Transcript-Hash}(\text{Msgs}),\ L_{\text{hash}}\big)"
                    display
                  />
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    Every <code>HKDF-Expand-Label</code> prefixes <code>&quot;tls13 &quot; + Label</code> and the
                    explicit transcript digest, binding keys to the exact negotiated protocol state and preventing
                    cross-protocol or cross-phase key confusion.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 3-row key-schedule diagram from top to bottom:</strong> Read left-to-right on
                each row (<em>IKM → HKDF-Extract → Traffic Secrets</em>). Row 1 (<strong>Early Secret</strong>, blue)
                absorbs an optional resumed <code>PSK</code> (or all zeros) to derive <code>binder_key</code> and{' '}
                <code>0-RTT</code> early-data keys. Row 2 (<strong>Handshake Secret</strong>, teal) mixes the fresh{' '}
                <code>ECDHE</code> shared secret to encrypt certificates and handshake messages. Row 3 (
                <strong>Master Secret</strong>, green) absorbs zero IKM solely to produce clean application traffic keys
                (<code>c_ap_traffic</code> / <code>s_ap_traffic</code>) and resumption tickets.
              </p>
              <p>
                Once <code>Master Secret</code> is derived, per-record traffic keys <code>(key, iv)</code> are expanded
                via <code>HKDF-Expand-Label(traffic_secret, &quot;key&quot;|&quot;iv&quot;, &quot;&quot;, len)</code>,
                and the AEAD nonce is <code>iv XOR seq_num</code> (ensuring unique 96-bit nonces per record without
                transmitting explicit IVs on the wire).
              </p>
            </>
          ),
        },
        {
          id: 'tls13-downgrade-0rtt-cli',
          title: 'Downgrade Canaries, 0-RTT Replay Hazards & CLI Auditing',
          subtitle: 'How ServerHello.random blocks version rollback and why 0-RTT early data breaks idempotency',
          tag: 'SOTA · Production & CLI',
          fragments: 1,
          takeaway:
            'TLS 1.3 encodes magic downgrade sentinels inside ServerHello.random to defeat TLS 1.2 rollback, while 0-RTT early data trades Forward Secrecy and replay safety for 0-RTT latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.65rem 0.85rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                    Downgrade Canary in <code>ServerHello.random</code>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    If a MITM strips <code>supported_versions</code> to force TLS 1.2, a TLS 1.3-capable server writes a
                    fixed 8-byte sentinel into the tail of <code>ServerHello.random</code> (which is signed in TLS 1.2{' '}
                    <code>ServerKeyExchange</code>):
                    <div className="mono" style={{ marginTop: '0.35rem', fontSize: '0.74rem', color: 'var(--text)' }}>
                      TLS 1.2 downgrade: <code>44 4F 57 4E 47 52 44 01</code> (&quot;DOWNGRD\x01&quot;)
                      <br />
                      TLS 1.1/1.0: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>44 4F 57 4E 47 52 44 00</code>
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)', padding: '0.65rem 0.85rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.25rem' }}>
                    0-RTT Early Data Replay &amp; Non-FS Hazard
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    With a cached PSK ticket, the client can send AEAD data in flight 1 under{' '}
                    <code>c_e_traffic</code>—before receiving <code>ServerHello.key_share</code>:
                    <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
                      <li>
                        <strong>Replayable:</strong> An on-path attacker can duplicate the first TCP/QUIC packet to
                        re-execute <code>POST /transfer</code> across servers/POPs!
                      </li>
                      <li>
                        <strong>No FS:</strong> Protected only by the server&apos;s{' '}
                        <strong>Session Ticket Encryption Key (STEK)</strong> until 1-RTT completes.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <CodeWalkthrough
                  title="Inspecting TLS 1.3, Tickets & Downgrade Protection"
                  filename="tls13_audit.sh"
                  language="bash"
                  code={TLS13_CLI_CODE}
                  steps={[
                    {
                      title: 'Verify negotiated TLS 1.3 & X25519 share',
                      lines: [1, 2],
                      explanation:
                        '-tls1_3 -brief prints the negotiated protocol version, AEAD suite (e.g., TLS_AES_256_GCM_SHA384), and Server Temp Key (X25519).',
                    },
                    {
                      title: 'Dump handshake flights & NewSessionTicket',
                      lines: [4, 5],
                      explanation:
                        '-msg prints raw flight structure; -sess_out saves the NewSessionTicket PSK and inspects max_early_data_size advertised by the server.',
                    },
                    {
                      title: 'Simulate 0-RTT early_data delivery',
                      lines: [7, 8],
                      explanation:
                        'Sends req.http inside flight-1 Early Data under c_e_traffic. Origin servers must restrict 0-RTT to strictly idempotent GETs (RFC 8470 HTTP 425 Too Early).',
                    },
                    {
                      title: 'Full downgrade & PFS compliance scan',
                      lines: [10, 11],
                      explanation:
                        'testssl.sh verifies that TLS 1.0/1.1 are disabled, static RSA is absent, and every cipher suite guarantees forward secrecy.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why 0-RTT replay is fundamentally hard to stop purely inside TLS: in a multi-POP anycast CDN, an
                attacker can capture the client&apos;s initial <code>ClientHello + EarlyData</code> packet and replay it
                to <em>two different edge servers</em> in Tokyo and Frankfurt simultaneously—single-server anti-replay
                strike registers cannot synchronize faster than light! Hence RFC 8470 defines HTTP{' '}
                <code>425 Too Early</code> to force non-idempotent requests to retry after 1-RTT.
              </p>
            </>
          ),
        },
        {
          id: 'check-tls13-ake-schedule',
          title: 'Diagnostic Check: TLS 1.3 Key Schedule & 0-RTT',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1',
          takeaway:
            'TLS 1.3 0-RTT early data lacks server-ephemeral Forward Secrecy and can be replayed across servers, while 1-RTT keys bind the full Transcript-Hash via HKDF.',
          visual: (
            <CheckQuestion
              scenario="An API gateway enables TLS 1.3 0-RTT early data across a multi-region load balancer without restricting HTTP methods. A passive-turned-active network attacker records a user's first TCP flight carrying `POST /api/v1/withdraw` and immediately replays that exact flight to a second POP."
              prompt="Why does TLS 1.3 allow the second POP to accept the replayed request unless application-layer guards reject it?"
              options={[
                {
                  id: 'a',
                  label: '0-RTT uses CBC-HMAC rather than AEAD, allowing ciphertext blocks to be reordered freely',
                  detail: 'TLS 1.3 falls back to AES-CBC during early data to skip ephemeral key agreement.',
                },
                {
                  id: 'b',
                  label: '0-RTT derives c_e_traffic solely from the cached PSK and ClientHello before any server nonce',
                  detail: 'Because the server has contributed no fresh ephemeral randomness yet, the flight is deterministic.',
                },
                {
                  id: 'c',
                  label: 'ServerHello.random downgrade canaries disable CertificateVerify checks on resumed tickets',
                  detail: 'The DOWNGRD sentinel skips transcript hashing whenever NewSessionTicket is presented.',
                },
                {
                  id: 'd',
                  label: 'HKDF-Extract omits Transcript-Hash in the Master Secret stage, decoupling client and server keys',
                  detail: 'TLS 1.3 only hashes ClientHello for c_ap_traffic and ignores ServerHello extensions.',
                },
              ]}
              correctId="b"
              explanation="TLS 1.3 0-RTT uses AEAD (not CBC) and only permits Early Data before the server sends ServerHello. Because c_e_traffic depends solely on the client's cached PSK and ClientHello, the first flight contains zero fresh server randomness or ECDHE contribution—so any POP sharing the session ticket encryption key (STEK) will decrypt it validly unless global anti-replay or RFC 8470 idempotency checks reject it."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Trace the timing of the first flight. Because{' '}
                <strong>0-RTT</strong> (<em>Zero Round-Trip Time</em>) early data leaves the client <em>before</em> the
                server ever answers with a fresh <code>ServerHello.key_share</code>, its traffic key{' '}
                <code>c_e_traffic</code> depends only on the cached PSK and client data. Any{' '}
                <strong>POP</strong> (<em>Point of Presence</em>) sharing the ticket encryption key (<code>STEK</code>)
                will decrypt a replayed flight identically—so production deployments must allow 0-RTT strictly on safe,
                idempotent <code>GET</code>/<code>HEAD</code> requests or answer with HTTP <code>425 Too Early</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'noise-protocol-wireguard',
      number: '6.2',
      title: 'Noise Protocol Framework & WireGuard',
      depth: 'internals',
      summary:
        'Noise static handshake patterns (XX, IK, NK) built from tokens e, ee, s, es, se, ss; chaining key ck and transcript hash h mixing; and WireGuard (Noise_IKpsk2) cookie DoS defense and strict key timers.',
      terms: [
        'Noise Protocol',
        'Noise_XX',
        'Noise_IK',
        'Noise_NK',
        'Chaining Key ck',
        'Transcript Hash h',
        'WireGuard',
        'Noise_IKpsk2',
      ],
      slides: [
        {
          id: 'noise-handshake-patterns',
          title: 'Noise Protocol Framework: Fixed Patterns Without Negotiation',
          subtitle: 'Replace TLS cipher/extension negotiation with tiny compile-time token sequences over X25519 + AEAD',
          tag: 'Concept · Noise Spec (Perrin)',
          fragments: 1,
          takeaway:
            'Noise eliminates version/cipher downgrade bugs by fixing primitives in the protocol name and composing explicit DH tokens (e, s, ee, es, se, ss).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                  Noise Token Vocabulary (Initiator <code>i</code> &amp; Responder <code>r</code>)
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Each message is a list of tokens: <code>e</code> (send fresh ephemeral pubkey), <code>s</code> (send
                  static pubkey, encrypted if key is already mixed!), and four ECDH mixes: <code>ee</code> = DH(
                  <code>e_i, e_r</code>), <code>es</code> = DH(<code>e_i, s_r</code>), <code>se</code> = DH(
                  <code>s_i, e_r</code>), <code>ss</code> = DH(<code>s_i, s_r</code>).
                </div>
              </div>

              <StateTrace
                title="Comparing Core Noise Patterns (e.g. Noise_XX_25519_ChaChaPoly_BLAKE2s)"
                columns={['Pattern Property', 'Active Pattern Value', 'Security Consequence']}
                steps={[
                  {
                    label: 'Noise_NK (Known Server)',
                    summary:
                      'Client authenticates pre-known server static rs (<- s pre-message) while client remains anonymous; 1-RTT.',
                    status: 'normal',
                    state: {
                      PreMessage: '<- s (Initiator knows Responder static key rs)',
                      Msg1_I_to_R: '-> e, es   (0-RTT payload encrypted under DH(ei, rs)!)',
                      Msg2_R_to_I: '<- e, ee   (Forward Secrecy locked via DH(ei, er))',
                      IdentityHiding: 'Client anonymous; server rs must be distributed out-of-band',
                    },
                  },
                  {
                    label: 'Noise_XX (Mutual Dynamic)',
                    summary:
                      'Neither party knows the other’s static key beforehand; both identities are encrypted under ephemeral DH.',
                    status: 'ok',
                    state: {
                      PreMessage: '(none — zero pre-shared keys required)',
                      Msg1_I_to_R: '-> e               (Cleartext ephemeral ei)',
                      Msg2_R_to_I: '<- e, ee, s, es    (Server static rs encrypted under ee!)',
                      IdentityHiding: 'Msg3 (-> s, se) encrypts Client static si under ee+es!',
                    },
                  },
                  {
                    label: 'Noise_IK (Known Server, 1-RTT Mutual)',
                    summary:
                      'Initiator already knows rs; sends encrypted si and 0-RTT payload in Msg 1, achieving mutual auth in 1 RTT.',
                    status: 'ok',
                    state: {
                      PreMessage: '<- s (Initiator knows Responder static key rs)',
                      Msg1_I_to_R: '-> e, es, s, ss    (si encrypted under es; payload under es+ss)',
                      Msg2_R_to_I: '<- e, ee, se       (Mutual FS + key confirmation in 1 RTT)',
                      IdentityHiding: 'si hidden from passive wire; visible only to holder of rs!',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Where Noise Runs in Production">
                  <code>Noise_XX</code> powers WhatsApp and Lightning Network BOLT #8 (peer-to-peer mutual discovery),
                  while <code>Noise_IKpsk2</code> powers <strong>WireGuard</strong> because VPN peers already hold
                  configured static public keys.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <code>Noise_XX</code> prevents static identity leakage to passive sniffers: in{' '}
                <code>&lt;- e, ee, s, es</code>, <code>ee</code> runs <em>before</em> <code>s</code>, so the
                responder&apos;s static public key is AEAD-encrypted inside the handshake! In <code>Noise_IK</code>, the
                initiator encrypts its static key <code>s</code> using <code>es</code> (<code>DH(e_i, s_r)</code>)—meaning
                no passive observer can tell who is connecting, though a holder of <code>s_r</code> can.
              </p>
            </>
          ),
        },
        {
          id: 'noise-symmetric-state-mixing',
          title: 'SymmetricState: Chaining Key ck & Transcript Hash h',
          subtitle: 'Every byte sent or received folds into h and authenticates subsequent AEAD ciphertexts via AD',
          tag: 'Mechanism · Noise SymmetricState',
          fragments: 1,
          takeaway:
            'Noise binds the entire transcript with minimal code: MixHash folds bytes into h, MixKey ratchets ck via HKDF, and every EncryptAndHash passes h as AEAD Associated Data.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Noise SymmetricState & CipherState Transitions"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'InitializeSymmetric(protocol_name)',
                    tex: 'h_0 = \\text{HASH}(\\text{"Noise\\_IKpsk2\\_25519\\_ChaChaPoly\\_BLAKE2s"}), \\quad ck_0 = h_0',
                    note: 'Domain-separates the exact pattern, curve, AEAD, and hash function into the initial 32-byte transcript hash h and chaining key ck (padded if <= HASHLEN).',
                  },
                  {
                    label: 'MixHash(data) — Transcript Binding',
                    tex: 'h_{t+1} = \\text{HASH}(h_t \\parallel \\text{data})',
                    note: 'Called on every prologue, ephemeral pubkey e, encrypted static ciphertext, and payload. Any bit flip on the wire permanently diverges h.',
                  },
                  {
                    label: 'MixKey(dh_out) — HKDF Ratchet',
                    tex: '(ck_{t+1},\\ k) = \\text{HKDF}(ck_t,\\ \\text{dh\\_out},\\ 2)',
                    note: 'Whenever a DH token (ee, es, se, ss) executes, ck absorbs the shared secret and outputs a fresh 256-bit AEAD key k (setting nonce n = 0).',
                  },
                  {
                    label: 'EncryptAndHash(plaintext) — Implicit Transcript Auth',
                    tex: 'c = \\text{AEAD}_{k, n}(\\text{ad} = h_t,\\ \\text{pt}), \\quad h_{t+1} = \\text{HASH}(h_t \\parallel c)',
                    note: 'Passing h_t as AEAD Associated Data means decryption implicitly verifies the entire prior transcript, and folding c into h_{t+1} chains forward.',
                  },
                  {
                    label: 'Split() — Bidirectional Transport Keys',
                    tex: '(k_{i \\to r},\\ k_{r \\to i}) = \\text{HKDF}(ck_{\\text{final}},\\ \\varepsilon,\\ 2)',
                    note: 'Derives two independent directional AEAD keys at handshake completion, then erases handshake state (ck, h) for Forward Secrecy.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="No Explicit Finished Message Needed">
                  Because every <code>EncryptAndHash</code> authenticates <code>h</code> inside the AEAD tag,
                  verifying the payload (even an empty <code>0</code>-byte payload in Msg 2) simultaneously proves both
                  key confirmation and transcript integrity.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 5 SymmetricState transitions top to bottom:</strong> Step 1 hashes the exact
                protocol name string into both <code>h_0</code> (transcript hash) and <code>ck_0</code> (chaining key)
                so mismatched patterns never interoperate. Step 2 (<code>MixHash</code>) folds every cleartext byte into{' '}
                <code>h</code>. Step 3 (<code>MixKey</code>) ratchets <code>ck</code> via HKDF on every DH token to
                output a fresh AEAD key <code>k</code>. Step 4 (<code>EncryptAndHash</code>) passes <code>h_t</code>{' '}
                as AEAD Associated Data—implicitly verifying the entire transcript without a separate{' '}
                <code>Finished</code> message! Step 5 (<code>Split</code>) emits bidirectional transport keys and erases
                handshake state.
              </p>
              <p>
                Compare that simplicity to TLS 1.3: Noise needs no <code>ASN.1</code> parser, no X.509 certificate
                chains, and no negotiation tables—its entire cryptographic state fits in ~100 bytes.
              </p>
            </>
          ),
        },
        {
          id: 'wireguard-noise-ikpsk2',
          title: 'WireGuard (Noise_IKpsk2): Cookie DoS Defense & Strict Timers',
          subtitle: 'How a ~4,000-LOC kernel VPN resists UDP floods and enforces bounded ephemeral key lifetimes',
          tag: 'SOTA · WireGuard (NDSS 2017)',
          fragments: 2,
          takeaway:
            'WireGuard pairs Noise_IKpsk2 (with post-quantum PSK mixing) with stateless HMAC cookies against Curve25519 DoS floods and hard 120 s / 180 s key rotation timers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. <code>Noise_IKpsk2</code> + Post-Quantum PSK
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Initiator sends 148-byte Msg 1 (<code>e, es, s, ss</code> + TAI64N timestamp) and Responder replies
                    with 92-byte Msg 2 (<code>e, ee, se, psk</code>). Mixing an optional 256-bit <code>psk</code> into{' '}
                    <code>(ck, h, k)</code> keeps past sessions secure even against a future quantum computer breaking
                    Curve25519!
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Stateless Cookie Reply (<code>mac1</code> / <code>mac2</code>)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    One Curve25519 scalar mult costs ~0.1–1 ms of CPU. Under a spoofed UDP flood, a responder refuses
                    expensive DH work and replies with an encrypted <strong>stateless cookie</strong>{' '}
                    <code>HMAC(secret_2min, src_IP || src_port)</code>. The real peer retries with <code>mac2</code>,
                    proving IP ownership before DH runs.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-4">
                  <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
                    <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)' }}>
                      REKEY-AFTER-TIME
                    </div>
                    <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                      120 s (2 min)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Initiator triggers fresh Curve25519 handshake
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
                    <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--danger)' }}>
                      REJECT-AFTER-TIME
                    </div>
                    <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                      180 s (3 min)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Hard expiry; old session keys zeroized
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
                    <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--teal)' }}>
                      REKEY-TIMEOUT
                    </div>
                    <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                      5 s retry
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Fresh ephemeral key per retry attempt
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
                    <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--ok)' }}>
                      REKEY-AFTER-MSGS
                    </div>
                    <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                      2⁶⁰ packets
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Rejects at 2⁶⁴ - 2¹³ (nonce never wraps)
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Silent Drops & Anti-Replay Window">
                  WireGuard sends <strong>zero unauthenticated error packets</strong> (unrecognized peers or invalid{' '}
                  <code>mac1</code> drop silently so port scanners see a dark host) and tracks a 64-bit sliding replay
                  bitmap for ChaCha20-Poly1305 counter nonces.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how WireGuard achieves both Forward Secrecy and short-horizon Post-Compromise Security without a
                per-message ratchet: every 2 minutes (<code>REKEY-AFTER-TIME = 120 s</code>) of active traffic, a fresh
                1-RTT <code>Noise_IKpsk2</code> handshake runs seamlessly in the background (~sub-millisecond/few-ms CPU
                budget), and after <code>REJECT-AFTER-TIME = 180 s</code> the old session key is forcibly scrubbed from
                kernel RAM.
              </p>
              <p>
                Meanwhile, the 12-byte TAI64N monotonic timestamp inside Msg 1 prevents handshake replay attacks without
                requiring the responder to store a list of past ephemeral keys.
              </p>
            </>
          ),
        },
        {
          id: 'check-noise-wireguard',
          title: 'Diagnostic Check: Noise Patterns & WireGuard DoS Defense',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2',
          takeaway:
            'Noise_XX hides both static keys under ephemeral ee/es before exchanging identities, while WireGuard’s stateless mac1/mac2 cookie blocks Curve25519 CPU exhaustion.',
          visual: (
            <CheckQuestion
              scenario="An attacker floods a WireGuard UDP port with 500,000 handshake initiation packets per second carrying forged source IP addresses and valid-looking Curve25519 ephemeral public keys, attempting to exhaust kernel CPU on scalar multiplications."
              prompt="How does WireGuard prevent this flood from saturating CPU or exhausting per-client memory?"
              options={[
                {
                  id: 'a',
                  label: 'It allocates a half-open session table entry and runs a 3-way TCP SYN-ACK challenge',
                  detail: 'Kernel state tracks every unknown UDP source IP in a lock-free hash table.',
                },
                {
                  id: 'b',
                  label: 'It switches from ChaCha20-Poly1305 to unauthenticated XOR stream keys under load',
                  detail: 'Fast symmetric-only fallback bypasses public-key verification during floods.',
                },
                {
                  id: 'c',
                  label: 'It pauses REKEY-AFTER-TIME for 24 hours so peers reuse static Diffie-Hellman keys',
                  detail: 'Disabling ephemeral rotations removes all Curve25519 computations.',
                },
                {
                  id: 'd',
                  label: 'It checks cheap symmetric mac1 and replies with a stateless HMAC cookie before any DH',
                  detail: 'Peers must echo mac2 proving source IP ownership before Curve25519 scalar mult runs.',
                },
              ]}
              correctId="d"
              explanation="WireGuard first checks mac1 (a fast BLAKE2s MAC keyed by the responder's public key—dropping blind scanners silently). Under load, instead of executing Curve25519 scalar multiplication or allocating session state for spoofed IPs, it replies with an encrypted stateless cookie (mac2 token derived from a rotating 2-minute secret and the source IP:port). Only peers that can receive and echo the cookie trigger DH."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Trace the CPU cost asymmetry of UDP floods: running a
                Curve25519 scalar multiplication per spoofed packet lets an attacker pin 100% of kernel CPU. WireGuard
                flips the asymmetry in two cheap symmetric steps: first it checks <code>mac1</code> (keyed by the
                responder&apos;s public key, dropping blind scanners silently); under load, it answers with a stateless
                HMAC cookie derived from <code>(secret_2min, src_IP:port)</code>. Like QUIC&apos;s <code>Retry</code>{' '}
                packet, this requires zero per-client memory allocation until the peer proves return-routability by
                echoing <code>mac2</code>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
