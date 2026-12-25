import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';

const SAFE_JWT_VERIFY_PYTHON = `import jwt  # PyJWT >= 2.8 (explicit algorithm + per-kid key pinning)

ALLOWED_ISS = "https://auth.corp.example"
ALLOWED_AUD = "payments-api"
PINNED_ALGS = ["EdDSA", "ES256"]  # NEVER allow "none" or symmetric "HS256"

def verify_bearer_jwt(token: str, jwks_by_kid: dict[str, tuple[str, object]]) -> dict:
    # 1. Inspect unverified header ONLY to extract kid
    header = jwt.get_unverified_header(token)
    kid = header.get("kid")
    if not isinstance(kid, str) or kid not in jwks_by_kid:
        raise ValueError("Unknown or invalid key id (kid)")

    # 2. Bind kid -> (expected_alg, public_key) from memory JWKS whitelist
    expected_alg, public_key = jwks_by_kid[kid]  # No path, SQL, or jku fetch!
    if expected_alg not in PINNED_ALGS:
        raise ValueError("Disallowed algorithm for key id")

    # 3. Pin exact kid algorithm + require iss, aud, exp claims
    claims = jwt.decode(
        token,
        key=public_key,
        algorithms=[expected_alg],
        issuer=ALLOWED_ISS,
        audience=ALLOWED_AUD,
        options={"require": ["exp", "iat", "sub", "iss", "aud"]},
        leeway=15,
    )
    return claims`;

function SpiffeArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 302"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="SPIFFE and SPIRE workload identity architecture: SPIRE Agent attests kernel cgroup and Kubernetes pod metadata, fetches short-lived X.509 SVIDs from SPIRE Server, and delivers them over a Unix Domain Socket for zero-secret mutual TLS"
    >
      <defs>
        <marker id="sp-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sp-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="sp-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Control Plane: SPIRE Server */}
      <rect x="16" y="14" width="248" height="274" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="140" y="38" textAnchor="middle" fontSize="12.2" fontWeight="700" fill="var(--purple)">
        SPIRE Server (Control Plane)
      </text>
      <text x="140" y="54" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Root CA / Trust Domain: prod.corp
      </text>

      <rect x="32" y="72" width="216" height="60" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="140" y="92" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Node &amp; Registration Store
      </text>
      <text x="140" y="109" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        k8s_sa=checkout -&gt; spiffe://...
      </text>
      <text x="140" y="123" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Verifies node TPM / cloud ID doc
      </text>

      <rect x="32" y="148" width="216" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="168" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Short-Lived SVID Minter
      </text>
      <text x="140" y="185" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        X.509-SVID TTL = 1h (auto-rotates)
      </text>
      <text x="140" y="199" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        JWT-SVID TTL = 5m (aud-bound)
      </text>

      <rect x="32" y="226" width="216" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="140" y="246" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Trust Bundle Distribution
      </text>
      <text x="140" y="261" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        No static .env API secrets stored!
      </text>

      {/* Host Node Boundary */}
      <rect x="294" y="14" width="530" height="274" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="312" y="38" fontSize="12.2" fontWeight="700" fill="var(--accent)">
        Worker Node (Kernel Attestation + Unix Domain Socket Boundary)
      </text>

      {/* SPIRE Agent */}
      <rect x="314" y="64" width="206" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="417" y="86" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        SPIRE Agent (Daemon)
      </text>
      <text x="417" y="104" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Kernel SO_PEERCRED
      </text>
      <text x="417" y="119" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Inspects PID / UID / cgroup
      </text>
      <text x="417" y="140" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Pod / Kubelet Attestor
      </text>
      <text x="417" y="155" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Matches sa=checkout label
      </text>
      <text x="417" y="177" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Rotates SVIDs in RAM
      </text>
      <text x="417" y="193" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Private key never hits disk env
      </text>

      {/* Workload Pod A */}
      <rect x="574" y="64" width="232" height="92" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="690" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Workload: Checkout Service
      </text>
      <text x="690" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        spiffe://prod.corp/ns/pay/checkout
      </text>
      <text x="690" y="122" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Receives X.509-SVID + Trust Bundle
      </text>
      <text x="690" y="138" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        via /run/spire/sockets/agent.sock
      </text>

      {/* Workload Pod B */}
      <rect x="574" y="182" width="232" height="86" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="690" y="204" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Peer: Ledger Service
      </text>
      <text x="690" y="222" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        spiffe://prod.corp/ns/pay/ledger
      </text>
      <text x="690" y="240" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Verifies SAN URI in mTLS handshake
      </text>
      <text x="690" y="255" textAnchor="middle" fontSize="8.9" fill="var(--ok)">
        Mutual TLS 1.3 zero-secret auth!
      </text>

      {/* Arrows */}
      <line x1="264" y1="150" x2="310" y2="150" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#sp-arr-purple)" />
      <text x="287" y="141" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        CSR
      </text>

      <line x1="520" y1="112" x2="570" y2="112" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sp-arr-accent)" />
      <text x="545" y="102" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        UDS
      </text>

      <line x1="690" y1="156" x2="690" y2="178" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sp-arr-ok)" />
      <text x="735" y="171" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        mTLS X.509-SVID
      </text>

      {/* Bottom explanation bar inside node */}
      <rect x="314" y="226" width="242" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="435" y="245" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Unspoofable Local Attestation
      </text>
      <text x="435" y="260" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        No bootstrap secret passed in Pod env
      </text>
    </svg>
  );
}

export const jwtAndSpiffeIdentityTopic: Topic = {
  id: 'jwt-and-spiffe-identity',
  number: '2.3',
  title: 'JWT Footguns & SPIFFE / SPIRE Workload Identity',
  summary:
    'Dissect classic JSON Web Token parser vulnerabilities (alg:none, RS256-to-HS256 confusion, kid/jku injection) and replace static .env API keys with attested SPIFFE Verifiable Identity Documents.',
  status: 'ready',
  sections: [
    {
      id: 'jwt-footguns-and-safe-verification',
      number: '2.3.1',
      title: 'JWT Parser Footguns & Hardened Verification',
      depth: 'internals',
      summary:
        'Never let an untrusted token header dictate the cryptographic algorithm or fetch arbitrary keys from disk, SQL, or remote URLs.',
      prerequisites: ['2.2.1'],
      terms: [
        'JSON Web Token (JWT)',
        'JSON Web Key Set (JWKS)',
        'Algorithm Confusion (RS256 to HS256)',
        'Server-Side Request Forgery (SSRF)',
        'EdDSA',
      ],
      slides: [
        {
          id: 'jwt-header-trust-inversion',
          title: 'JWT Footguns: Trusting an Unauthenticated Header',
          subtitle: 'Why RFC 8725 forbids letting the attacker choose how you verify their token',
          tag: 'Internals · RFC 7515 / 8725',
          fragments: 1,
          takeaway:
            'Every classic JWT signature bypass stems from honoring attacker-controlled header fields (alg, kid, jku) before verifying trust.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Four Classic JSON Web Token (JWT) Verification Vulnerabilities"
                  columns={['Attack Class', 'Malicious Header / Payload', 'Why Broken Verifiers Accept']}
                  steps={[
                    {
                      label: 'alg: "none" Downgrade',
                      summary: 'Attacker strips the signature (header.payload.) and sets alg to "none".',
                      status: 'fault',
                      state: {
                        'Header alg': '{"alg": "none", "typ": "JWT"}',
                        'Token Signature': '(empty string after second dot)',
                        'Root Cause': 'Verifier honors header.alg instead of enforcing allowed list',
                      },
                    },
                    {
                      label: 'RS256 -> HS256 Key Confusion',
                      summary: 'Attacker signs token with HMAC-SHA256 using the server’s PUBLIC RSA PEM key!',
                      status: 'fault',
                      state: {
                        'Header alg': '{"alg": "HS256"} (server expected RS256)',
                        'Verification Key': 'Public RSA PEM bytes fed into HMAC(pub_pem, msg)',
                        'Root Cause': 'One verify(tok, key) API treats public key as symmetric secret',
                      },
                    },
                    {
                      label: 'kid Path Traversal / SQL Injection (SQLi)',
                      summary: 'Attacker injects filesystem paths or SQL Injection (SQLi) queries into the Key ID (kid) header.',
                      status: 'fault',
                      state: {
                        'Header kid': '"../../dev/null" or "\' UNION SELECT \'k\'--"',
                        'Resolved Key': 'Empty byte string "" or attacker-chosen SQL string',
                        'Root Cause': 'Unsanitized kid passed to open() or raw SQL query',
                      },
                    },
                    {
                      label: 'jku / x5u SSRF',
                      summary: 'Attacker points JSON Web Key Set URL (jku) at their own server.',
                      status: 'fault',
                      state: {
                        'Header jku': '"https://attacker.evil/jwks.json"',
                        'Resolved Key': 'Attacker’s freshly minted public key from their URL',
                        'Root Cause': 'Server blindly fetches JWKS URL from unverified token (SSRF!)',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Public Keys Are Public Knowledge">
                  In <code>RS256</code>-to-<code>HS256</code> key confusion (documented by Tim McLean in 2015), the
                  attacker does not need to steal anything secret: the server’s RSA public key is intentionally
                  published at <code>/.well-known/jwks.json</code> or inside its TLS certificate!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Request for Comments (RFC) 8725 (<em>JSON Web Token Best Current Practices</em>) establishes the golden
                rule: the verifier—never the token header—dictates the cryptographic algorithm and trusted key store.
                Always prefer asymmetric <strong>EdDSA</strong> (Ed25519) or <strong>ES256</strong> (Elliptic Curve
                Digital Signature Algorithm over P-256) with distinct key objects rather than raw byte buffers.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 8725: JSON Web Token Best Current Practices',
              authors: 'Sheffer, Hardt, Jones',
              venue: 'IETF',
              year: 2020,
            },
          ],
        },
        {
          id: 'safe-jwt-python-walkthrough',
          title: 'Safe JWT Verification & JWKS kid Whitelisting',
          subtitle: 'Pinning EdDSA/ES256, enforcing iss/aud/exp, and indexing an in-memory JWKS map',
          tag: 'Internals · Production Code',
          fragments: 1,
          takeaway:
            'Inspect kid only to look up a pre-fetched public key object in memory, then pin algorithms=["EdDSA", "ES256"] plus iss/aud/exp.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Hardened Asymmetric JWT Verification (Python)"
                  filename="verify_jwt.py"
                  language="python"
                  code={SAFE_JWT_VERIFY_PYTHON}
                  steps={[
                    {
                      title: 'Pin Asymmetric Algorithms Only',
                      lines: [5],
                      tag: 'RFC 8725',
                      explanation:
                        'Explicitly allow only asymmetric algorithms (EdDSA / ES256). Rejecting HS256 and "none" eliminates both alg:none downgrades and public-key confusion.',
                    },
                    {
                      title: 'Strict Type + Whitelist Lookup on kid',
                      lines: [9, 10, 11, 12],
                      tag: 'Key ID Safety',
                      explanation:
                        'Verify kid is a string present in the pre-loaded jwks_by_kid dictionary. Never interpolate kid into file paths, SQL queries, or HTTP requests.',
                    },
                    {
                      title: 'Bind kid -> (expected_alg, public_key) in Memory',
                      lines: [15, 16, 17],
                      tag: 'Anti-SSRF & Key Pinning',
                      explanation:
                        'jwks_by_kid maps each Key ID to a pinned (expected_alg, public_key) pair populated out-of-band over HTTPS from /.well-known/jwks.json—preventing cross-algorithm mixing and header jku/x5u Server-Side Request Forgery (SSRF).',
                    },
                    {
                      title: 'Enforce Required Claims & Audience',
                      lines: [20, 21, 22, 23, 24, 25, 26, 27, 28],
                      tag: 'Claims Gate',
                      explanation:
                        'Validate issuer (iss), audience (aud), and mandatory presence of exp/iat/sub with bounded clock leeway so tokens from another app or expired sessions fail.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Short Lifetimes Beat Revocation Lists">
                  Stateless JWTs cannot easily be revoked without re-introducing a stateful lookup on every API call. Keep
                  access JWT lifetimes short (5–15 minutes) and use opaque or rotated refresh tokens backed by server
                  storage when immediate session termination is required.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Mapping <code>kid -&gt; (expected_alg, public_key)</code> prevents an attacker from pairing an{' '}
                <code>EdDSA</code> key ID with <code>ES256</code> or vice versa, while modern PyJWT (&ge; 2.x) also
                refuses RSA public keys when symmetric algorithms are passed. In production, pair unknown-<code>kid</code>{' '}
                misses with rate-limited background JWKS refreshes so planned key rotations succeed without turning
                forged <code>kid</code> floods into a Denial-of-Service vector against the Identity Provider.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'spiffe-spire-workload-identity',
      number: '2.3.2',
      title: 'SPIFFE & SPIRE: Cryptographic Workload Identity',
      depth: 'sota',
      summary:
        'Eliminate static .env API keys and bearer secrets across microservices using kernel-attested SPIFFE IDs and auto-rotating X.509 / JWT SVIDs.',
      prerequisites: ['2.3.1'],
      terms: [
        'SPIFFE',
        'SPIRE',
        'SPIFFE Verifiable Identity Document (SVID)',
        'Mutual TLS (mTLS)',
        'Workload Attestation',
      ],
      slides: [
        {
          id: 'static-secrets-to-spiffe-id',
          title: 'From Static .env Secrets to SPIFFE Workload Identity',
          subtitle: 'Why "secret zero" plagues microservices—and how cryptographic URIs replace API keys',
          tag: 'SOTA · Zero Trust Workloads',
          fragments: 1,
          takeaway:
            'Instead of shipping static API keys inside environment variables, workloads prove their identity via attested short-lived SPIFFE Verifiable Identity Documents (SVIDs) bound to a SPIFFE ID URI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">The Static Secret Trap (.env / Secrets)</div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Shipping <code>STRIPE_KEY</code> or shared HMAC keys in environment variables leaks via crash
                      dumps, child-process inheritance, SSRF, or misconfigured logs. Worse, rotating a shared secret
                      across 200 pods without downtime is error-prone.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">SPIFFE ID Uniform Resource Identifier (URI)</div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Secure Production Identity Framework for Everyone (SPIFFE)</strong> assigns every service
                      a structured URI independent of IP address, attested by the{' '}
                      <strong>SPIFFE Runtime Environment (SPIRE)</strong>:{' '}
                      <code>spiffe://&lt;trust-domain&gt;/&lt;workload-path&gt;</code>, e.g.{' '}
                      <code>spiffe://prod.corp/ns/payments/sa/checkout</code>.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Identity Independent of IP Address">
                  In autoscaling clouds and Kubernetes clusters, Internet Protocol (IP) addresses recycle every minute.
                  Encoding workload identity as a cryptographically signed Subject Alternative Name (SAN) URI inside a
                  short-lived certificate decouples authentication from fragile network firewall rules.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the connection back to Chapter 1’s Zero Trust model (BeyondCorp): just as WebAuthn gives human
                users hardware-attested asymmetric identity, SPIFFE gives non-human workloads platform-attested
                asymmetric identity.
              </p>
            </>
          ),
        },
        {
          id: 'spire-attestation-svid-rotation',
          title: 'SPIRE (SPIFFE Runtime Environment): Kernel Attestation & SVID Rotation',
          subtitle: 'Solving the "secret zero" bootstrap problem via platform attestation and Unix sockets',
          tag: 'SOTA · SPIRE Internals',
          fragments: 1,
          takeaway:
            'SPIRE (SPIFFE Runtime Environment) Agent verifies a local process via OS kernel/orchestrator attestation, then streams auto-rotating X.509 and JWT SVIDs (SPIFFE Verifiable Identity Documents) over a Unix socket.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <SpiffeArchitectureSvg />
              </Fragment>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">X.509-SVID (mTLS Transport Identity)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A short-lived X.509 certificate (~1 hour TTL) carrying the SPIFFE ID in the Subject Alternative
                      Name (SAN) URI extension. Enables automatic <strong>mutual TLS (mTLS)</strong> where keys rotate
                      silently in memory with zero bearer tokens on the wire.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">JWT-SVID (Layer-7 / Cross-Proxy Hops)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A short-lived (~5 minute) audience-bound (<code>aud</code>) signed JWT used when requests must
                      cross TLS-terminating HTTP load balancers or cloud IAM OIDC federation gateways that cannot pass
                      end-to-end mTLS client certs.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why doesn’t the workload need a secret to talk to the <strong>SPIFFE Runtime Environment (SPIRE)</strong>{' '}
                Agent? On Linux, the Agent uses <code>SO_PEERCRED</code> on the Unix Domain Socket to ask the kernel
                for the caller’s exact Process ID (PID) and User ID (UID), then inspects <code>/proc/&lt;pid&gt;/cgroup</code>{' '}
                and queries the local kubelet to confirm the pod’s ServiceAccount and container image—solving &ldquo;secret
                zero&rdquo; without embedding tokens in <code>.env</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'SPIFFE Specification: The SPIFFE Identity and Verifiable Identity Document',
              venue: 'CNCF SPIFFE',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-jwt-spiffe',
          title: 'Diagnostic Check: JWT Key Confusion & SVID Design',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.3',
          takeaway:
            'Pinning asymmetric verification algorithms prevents RS256-to-HS256 confusion, while SPIRE attestation eliminates static bootstrap secrets.',
          visual: (
            <CheckQuestion
              scenario="A payments microservice verifies incoming JWTs using verify(token, PUBLIC_RSA_PEM) without restricting algorithms, while authenticating to an internal ledger service using a static API_SECRET read from .env."
              prompt="Which remediation fixes BOTH the signature forgery risk and the static workload credential exposure?"
              options={[
                {
                  id: 'a',
                  label: 'Move API_SECRET into a Base64 header and add header.alg checks inside the JWT payload',
                  detail: 'Storing secrets in headers stops SSRF while keeping HS256 compatibility.',
                },
                {
                  id: 'b',
                  label: 'Publish the HMAC secret in JWKS and rotate the .env file manually once per quarter',
                  detail: 'Symmetric JWKS keys let services verify tokens without RSA key-confusion errors.',
                },
                {
                  id: 'c',
                  label: 'Fetch jku URLs dynamically on every request and hash API_SECRET using SHA-256',
                  detail: 'Dynamic jku lookup enforces fresh keys while SHA-256 turns static keys asymmetric.',
                },
                {
                  id: 'd',
                  label: 'Pin EdDSA/ES256 with a memory JWKS kid whitelist and use SPIRE X.509-SVID mTLS',
                  detail: 'Algorithm pinning blocks key confusion; kernel-attested SVIDs remove static .env keys.',
                },
              ]}
              correctId="d"
              explanation="Without pinning allowed asymmetric algorithms (EdDSA or ES256), an attacker can switch the JWT header to HS256 and sign using the publicly known RSA public key. Pinning algorithms and indexing a pre-fetched JWKS by kid stops key confusion and jku SSRF, while SPIRE X.509-SVIDs replace static .env secrets with kernel-attested short-lived mTLS certificates."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Options A, B, and C all introduce catastrophic flaws: publishing an HMAC secret in JWKS lets
                anyone forge tokens, and trusting dynamic <code>jku</code> headers introduces Server-Side Request
                Forgery (SSRF) plus arbitrary key injection.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
