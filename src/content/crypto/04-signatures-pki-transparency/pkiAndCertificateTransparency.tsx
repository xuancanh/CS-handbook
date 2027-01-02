import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { EcdsaNonceAndPkiLab } from './labs/EcdsaNonceAndPkiLab';

const PKI_CLI_CODE = `# 1. Fetch full TLS certificate chain + stapled OCSP response
openssl s_client -connect example.com:443 -servername example.com -showcerts -status </dev/null

# 2. Inspect X.509 SANs, AIA, BasicConstraints, KeyUsage, and embedded CT SCTs
openssl x509 -in leaf.pem -noout \\
  -ext subjectAltName,authorityInfoAccess,basicConstraints,keyUsage,ct_precert_scts

# 3. Inspect remote chain, SCT logs, and validity cleanly with Smallstep CLI
step certificate inspect https://example.com --bundle

# 4. Verify DNS CAA policy restricting which CAs may issue certificates
dig +short CAA example.com`;

function TrustChainIntroSvg() {
  return (
    <svg
      viewBox="0 0 840 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="X.509 certificate trust chain showing a pinned offline Root CA signing an Intermediate CA which signs the Leaf certificate for bank.example"
    >
      <defs>
        <marker id="pki-arrow" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto">
          <polygon points="0 0, 9 3.5, 0 7" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Root CA */}
      <rect x="20" y="34" width="225" height="122" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="132" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Root CA (Trust Anchor)
      </text>
      <text x="132" y="80" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Pre-installed in OS/Browser
      </text>
      <text x="132" y="99" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Self-signed; key locked offline
      </text>
      <text x="132" y="117" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Rarely used directly on the web
      </text>
      <text x="132" y="140" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Trust starts here (pinned)
      </text>

      {/* Arrow 1 */}
      <line x1="245" y1="95" x2="298" y2="95" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#pki-arrow)" />
      <text x="272" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        signs
      </text>

      {/* Intermediate CA */}
      <rect x="307" y="34" width="225" height="122" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="419" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Intermediate CA
      </text>
      <text x="419" y="80" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Online Issuing Sub-CA
      </text>
      <text x="419" y="99" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Verifies domain ownership
      </text>
      <text x="419" y="117" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Can be revoked without OS update
      </text>
      <text x="419" y="140" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Signed by Root CA key
      </text>

      {/* Arrow 2 */}
      <line x1="532" y1="95" x2="585" y2="95" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#pki-arrow)" />
      <text x="559" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        signs
      </text>

      {/* Leaf Certificate */}
      <rect x="594" y="34" width="226" height="122" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="707" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        3. Leaf Cert (bank.example)
      </text>
      <text x="707" y="80" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Sent during TLS handshake
      </text>
      <text x="707" y="99" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Binds &quot;bank.example&quot; -&gt; PK_bank
      </text>
      <text x="707" y="117" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Encoded in ASN.1 DER bytes
      </text>
      <text x="707" y="140" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        Signed by Intermediate CA
      </text>

      {/* Footer note */}
      <rect x="20" y="168" width="800" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.1" />
      <text x="420" y="186" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        TLS client verifies top-down: Root trusts Intermediate -&gt; Intermediate trusts bank.example -&gt; Server proves it holds SK_bank!
      </text>
    </svg>
  );
}

function CtMerkleTreeSvg() {
  const leaves = [
    { id: 'L0', domain: 'a.ex', role: 'normal' as const },
    { id: 'L1', domain: 'b.ex', role: 'normal' as const },
    { id: 'L2', domain: 'bank', role: 'target' as const },
    { id: 'L3', domain: 'd.ex', role: 'sibling' as const },
    { id: 'L4', domain: 'e.ex', role: 'normal' as const },
    { id: 'L5', domain: 'f.ex', role: 'normal' as const },
    { id: 'L6', domain: 'g.ex', role: 'normal' as const },
    { id: 'L7', domain: 'h.ex', role: 'normal' as const },
  ];

  const level2 = [
    { id: 'H01', label: 'H(01)', x: 40, role: 'sibling' as const },
    { id: 'H23', label: 'H(23)', x: 230, role: 'path' as const },
    { id: 'H45', label: 'H(45)', x: 460, role: 'normal' as const },
    { id: 'H67', label: 'H(67)', x: 650, role: 'normal' as const },
  ];

  return (
    <svg
      viewBox="0 0 840 348"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="RFC 9162 Certificate Transparency append-only Merkle Hash Tree highlighting domain-separated 0x00 leaf hashes, 0x01 internal hashes, and the 3-sibling O(log N) audit path proving inclusion of leaf L2 up to the Signed Tree Head"
    >
      {/* Edges: Root to Level 1 */}
      <line x1="420" y1="58" x2="210" y2="90" stroke="var(--accent)" strokeWidth="2" />
      <line x1="420" y1="58" x2="630" y2="90" stroke="var(--teal)" strokeWidth="2" strokeDasharray="4 3" />

      {/* Edges: Level 1 to Level 2 */}
      <line x1="210" y1="130" x2="115" y2="162" stroke="var(--teal)" strokeWidth="2" strokeDasharray="4 3" />
      <line x1="210" y1="130" x2="305" y2="162" stroke="var(--accent)" strokeWidth="2" />
      <line x1="630" y1="130" x2="535" y2="162" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="630" y1="130" x2="725" y2="162" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Edges: Level 2 to Leaves */}
      <line x1="115" y1="200" x2="70" y2="234" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="115" y1="200" x2="170" y2="234" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="305" y1="200" x2="270" y2="234" stroke="var(--accent)" strokeWidth="2" />
      <line x1="305" y1="200" x2="370" y2="234" stroke="var(--teal)" strokeWidth="2" strokeDasharray="4 3" />
      <line x1="535" y1="200" x2="470" y2="234" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="535" y1="200" x2="570" y2="234" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="725" y1="200" x2="670" y2="234" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="725" y1="200" x2="770" y2="234" stroke="var(--border-strong)" strokeWidth="1.3" />

      {/* Root STH */}
      <rect x="260" y="14" width="320" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="420" y="33" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Signed Tree Head (STH Root)
      </text>
      <text x="420" y="49" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SHA256(0x01 ‖ H(0..3) ‖ H(4..7)) · Log Sig
      </text>

      {/* Level 1 */}
      <rect x="105" y="90" width="210" height="40" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="210" y="108" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(0..3) (Recomputed)
      </text>
      <text x="210" y="122" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SHA256(0x01 ‖ H01 ‖ H23)
      </text>

      <rect x="525" y="90" width="210" height="40" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="630" y="108" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(4..7) · Sibling #3
      </text>
      <text x="630" y="122" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Supplied by proof
      </text>

      {/* Level 2 */}
      {level2.map((node) => {
        const isSib = node.role === 'sibling';
        const isPath = node.role === 'path';
        return (
          <g key={node.id}>
            <rect
              x={node.x}
              y="162"
              width="150"
              height="38"
              rx="6"
              fill={isSib ? 'var(--teal-soft)' : isPath ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={isSib ? 'var(--teal)' : isPath ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={isSib || isPath ? '1.6' : '1.2'}
            />
            <text
              x={node.x + 75}
              y="179"
              textAnchor="middle"
              fontSize="10.0"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isSib ? 'var(--teal)' : isPath ? 'var(--accent)' : 'var(--text)'}
            >
              {isSib ? 'H01 · Sibling #2' : isPath ? 'H23 (Recomputed)' : node.label}
            </text>
            <text x={node.x + 75} y="193" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {isSib ? 'Supplied by proof' : isPath ? '0x01 ‖ L2 ‖ L3' : '0x01 ‖ L ‖ R'}
            </text>
          </g>
        );
      })}

      {/* Level 3 Leaves */}
      {leaves.map((leaf, idx) => {
        const x = 24 + idx * 100;
        const isTarget = leaf.role === 'target';
        const isSib = leaf.role === 'sibling';
        return (
          <g key={leaf.id}>
            <rect
              x={x}
              y="234"
              width="92"
              height="44"
              rx="6"
              fill={isTarget ? 'var(--accent-soft)' : isSib ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
              stroke={isTarget ? 'var(--accent)' : isSib ? 'var(--teal)' : 'var(--border-strong)'}
              strokeWidth={isTarget || isSib ? '1.7' : '1.2'}
            />
            <text
              x={x + 46}
              y="252"
              textAnchor="middle"
              fontSize="9.3"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isTarget ? 'var(--accent)' : isSib ? 'var(--teal)' : 'var(--text)'}
            >
              {leaf.id}: {leaf.domain}
            </text>
            <text x={x + 46} y="268" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {isTarget ? 'Target (0x00)' : isSib ? 'Sibling #1' : '0x00‖cert'}
            </text>
          </g>
        );
      })}

      {/* Legend Bar */}
      <rect x="24" y="294" width="792" height="40" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="40" y="311" fontSize="10.0" fontWeight="700" fill="var(--text)">
        Audit Path Size = ⌈log₂ N⌉ hashes (~20 hashes for 1M certs!)
      </text>
      <text x="40" y="326" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Domain prefixes 0x00 (leaf) vs 0x01 (interior node) block second-preimage tree-forging across levels.
      </text>
    </svg>
  );
}

export const pkiAndCertificateTransparencyTopic: Topic = {
  id: 'pki-and-certificate-transparency',
  number: '5.3',
  title: 'X.509 PKI, Revocation & Certificate Transparency',
  summary:
    'Start from why signatures alone lack identity, trace trust chains from Root CAs to SAN leaves, see why CRLs and live OCSP fail-open, examine the 2011 DigiNotar breach, and verify append-only Certificate Transparency Merkle logs.',
  status: 'ready',
  sections: [
    {
      id: 'x509-revocation-ct',
      number: '5.3',
      title: 'X.509 PKI, Revocation & Certificate Transparency',
      depth: 'sota',
      summary:
        'Why signatures need certificates (CSR, ASN.1/DER), Root/Intermediate/Leaf X.509 chains, Name Constraints & DNS CAA, CRL/OCSP soft-fail vs OCSP Stapling, DigiNotar (2011), ACME automation, and RFC 6962 / RFC 9162 Certificate Transparency.',
      terms: [
        'X.509',
        'Name Constraints',
        'CAA',
        'ACME',
        'OCSP Stapling',
        'DigiNotar',
        'Certificate Transparency',
        'SCT',
      ],
      slides: [
        {
          id: 'why-pki-trust-chain-intro',
          title: 'The Missing Piece: Why Math Alone Cannot Verify bank.example',
          subtitle: 'Connecting abstract public keys to real-world DNS names via signed passports (PKI & X.509)',
          tag: 'Concept · Intuition First',
          takeaway:
            'A valid signature proves the sender holds the private key matching a public key—PKI uses a chain of trusted Certificate Authorities (CAs) to certify which real-world domain owns that public key.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)', padding: '0.58rem 0.85rem' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>The Impersonation Problem:</strong> Alice types <code>https://bank.example</code>. An attacker
                  intercepts the packet and sends a freshly generated key pair <MathFormula tex="(pk_{evil}, sk_{evil})" />{' '}
                  plus a <em>mathematically valid</em> signature made with <MathFormula tex="sk_{evil}" />! Signature
                  verification passes—yet Alice is talking to the attacker. <strong>Public Key Infrastructure (PKI)</strong>{' '}
                  solves this like a government passport: a trusted issuer signs a statement binding a name to a key.
                </div>
              </div>

              <TrustChainIntroSvg />

              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    CSR (Certificate Signing Request)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Before issuing a cert, the domain owner generates a key pair locally and sends a{' '}
                    <strong>CSR</strong> (containing domain name + public key + self-signature proving key possession,
                    never the private key!).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    CA (Certificate Authority)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A third-party organization (like Let&apos;s Encrypt or DigiCert) that verifies you control{' '}
                    <code>bank.example</code>, then signs an <strong>X.509</strong> certificate binding that name to
                    your public key.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    ASN.1 / DER Binary Format
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>X.509</strong> defines certificate fields using schema language <strong>ASN.1</strong>{' '}
                    (Abstract Syntax Notation One) serialized with <strong>DER</strong> (Distinguished Encoding Rules)—a
                    strict unique byte encoding so signatures never break from formatting differences.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the orange box first: cryptography alone answers &ldquo;did this message come from whoever
                holds secret key <code>X</code>?&rdquo; It does <em>not</em> answer &ldquo;is key <code>X</code> owned
                by my bank or by a café Wi-Fi attacker?&rdquo; That identity-binding layer is{' '}
                <strong>Public Key Infrastructure (PKI)</strong>.
              </p>
              <p>
                Follow the three-box SVG left to right. Rather than stuffing every website&apos;s public key into your
                laptop (billions of sites changing every week), your operating system or browser ships with ~100–150
                trusted <strong>Root CA</strong> certificates pre-installed. Each Root CA keeps its master private key
                offline and signs a handful of operational <strong>Intermediate CAs</strong>. Those online Intermediates
                verify domain ownership and sign short-lived <strong>Leaf certificates</strong> (such as{' '}
                <code>bank.example</code>). When your browser connects, the server hands over its Leaf + Intermediate
                chain, and your browser checks signatures top-down against the pre-installed Root.
              </p>
              <p>
                Finally, scan the three bottom cards for the vocabulary you will encounter everywhere in TLS debugging:
                the site owner sends a <strong>CSR</strong> (proving they hold the private key without ever emailing
                it), the <strong>CA</strong> validates ownership and signs an <strong>X.509</strong> certificate, and{' '}
                <strong>ASN.1 / DER</strong> guarantees every single byte order is deterministic—because flipping even
                one whitespace byte would destroy the CA&apos;s signature!
              </p>
            </>
          ),
        },
        {
          id: 'x509-trust-chains-caa-acme',
          title: 'X.509 Trust Chain Fields, Name Constraints, CAA & ACME',
          subtitle: 'The exact RFC 5280 constraints that stop a leaf certificate from pretending to be a CA',
          tag: 'Concept · X.509 & RFC 5280',
          fragments: 2,
          takeaway:
            'X.509 delegates trust from OS/browser Root CAs through constrained Intermediates to SAN-matched Leaf certs, while DNS CAA and ACME automate who can issue and renew.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. Root CA (Trust Anchor)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Self-signed cert pre-installed in OS/browser root stores (Mozilla <strong>NSS</strong>—Network
                    Security Services, Apple, Chrome Root Program). Kept <strong>offline in air-gapped HSMs</strong>{' '}
                    (Hardware Security Modules); signs only intermediate CAs.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. Intermediate CA (Policy)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Carries <code>BasicConstraints: CA=TRUE, pathlen:0</code> (can only sign leaves, not sub-CAs) and{' '}
                    <code>KeyUsage: keyCertSign</code>. Optional <strong>Name Constraints</strong> (
                    <code>permittedSubtrees: .corp.example</code>) cap blast radius if compromised.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    3. Leaf (End-Entity)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <code>CA=FALSE</code>, <strong>Extended Key Usage (EKU)</strong> (<code>serverAuth</code>), and{' '}
                    <strong>Subject Alternative Name (SAN)</strong> (<code>DNS:api.example.com</code>). Modern TLS
                    ignores legacy <strong>Common Name (CN)</strong> completely!
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.6rem 0.85rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      DNS CAA (Certification Authority Authorization · RFC 8659)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Domain owners publish a DNS record like{' '}
                      <code>example.com. IN CAA 0 issue &quot;letsencrypt.org&quot;</code>. All publicly trusted CAs
                      must verify DNS CAA before signing—blocking accidental or unauthorized issuance by other honest
                      CAs.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--ok)', padding: '0.6rem 0.85rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      ACME (Automatic Certificate Management Environment · RFC 8555)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Protocol automating domain-control challenges (<code>HTTP-01</code> file, <code>DNS-01</code> TXT
                      record, <code>TLS-ALPN-01</code> handshake) so short-lived 90-day (and upcoming 47-day) certs
                      rotate cleanly without human outages.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Structural Flaw of Unconstrained Web PKI">
                  Without Name Constraints or Certificate Transparency, <em>any</em> of the 100+ trusted Root or
                  Intermediate CAs in a browser&apos;s root store is technically empowered to sign a syntactically valid
                  certificate for <code>google.com</code> or your bank! That is a classic &ldquo;weakest-link&rdquo;
                  trust model.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the three top columns to see which specific <strong>RFC 5280</strong> fields enforce each
                layer&apos;s boundary:
              </p>
              <p>
                <strong>Column 1 (Root CA):</strong> Root keys sit inside offline, air-gapped <strong>HSMs</strong> and
                rarely sign anything except a handful of Intermediate CAs once every few years. Their public certs live
                inside the OS or browser trust store (for example, Mozilla&apos;s <strong>NSS</strong> store).
              </p>
              <p>
                <strong>Column 2 (Intermediate CA):</strong> <code>BasicConstraints: CA=TRUE</code> grants signing
                power, while <code>pathlen:0</code> prevents the Intermediate from creating further sub-CAs beneath it.{' '}
                <strong>Name Constraints</strong> restrict which DNS suffixes the CA may sign—think of it like a notary
                who is only licensed to stamp passports for one specific company.
              </p>
              <p>
                <strong>Column 3 (Leaf):</strong> Marking <code>CA=FALSE</code> stops a compromised website from using
                its own leaf certificate to mint fake certificates for <em>other</em> sites! Always check{' '}
                <strong>SAN</strong> (Subject Alternative Name) rather than the obsolete single-string{' '}
                <strong>CN</strong> (Common Name)—modern browsers ignore CN entirely.
              </p>
              <p>
                Now reveal the two lower cards: <strong>DNS CAA</strong> tells honest CAs which issuers are allowed to
                sign for your domain (reducing accidental mis-issuance), and <strong>ACME</strong> automates proof of
                domain control and renewal so short lifetimes become painless. Still, notice the bottom warning callout:
                if even <em>one</em> trusted CA is hacked, it can ignore CAA and mint a valid certificate for any site
                on Earth—which brings us directly to revocation and DigiNotar next!
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 5280: Internet X.509 Public Key Infrastructure Certificate and CRL Profile',
              authors: 'Cooper, D. et al.',
              venue: 'IETF',
              year: 2008,
            },
            {
              label: 'RFC 8555: Automatic Certificate Management Environment (ACME)',
              authors: 'Barnes, R. et al.',
              venue: 'IETF',
              year: 2019,
            },
          ],
        },
        {
          id: 'revocation-failures-diginotar',
          title: 'Revocation Failures & DigiNotar (2011): CRLs, OCSP & Stapling',
          subtitle: 'Why live revocation checks fail-open—and how a single compromised CA issued rogue *.google.com certs',
          tag: 'Internals · Revocation & Failures',
          fragments: 2,
          takeaway:
            'CRLs bloat and go stale while live OCSP leaks privacy and soft-fails under network drops; OCSP Stapling + short lifetimes + compressed browser filters (CRLite) mitigate revocation gaps, while DigiNotar proved prevention alone fails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    CRLs (Certificate Revocation Lists)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    CA publishes a giant signed list of revoked serial numbers. After mass key-compromise events (such
                    as the 2014 <strong>Heartbleed</strong> OpenSSL memory-leak bug), CRLs ballooned to tens of MBs—too
                    slow for mobile TLS handshakes.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Live OCSP (RFC 6960) Soft-Fail
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Online Certificate Status Protocol (OCSP)</strong>: client phones the CA&apos;s server on
                    every connection—adding <strong>RTT</strong> (Round-Trip Time) latency, revealing which sites you
                    visit, and browsers <strong>fail-open</strong> (&ldquo;soft-fail&rdquo;) when an active attacker
                    drops OCSP packets!
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    OCSP Stapling (RFC 6066) &amp; CRLite
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    The <em>web server</em> caches a CA-signed timestamped status proof and &ldquo;staples&rdquo; it
                    inside the TLS handshake (zero privacy leak, zero extra RTT). Modern browsers also push compact{' '}
                    <strong>CRLite</strong> / OneCRL revocation filters directly to devices.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)', padding: '0.68rem 0.9rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.25rem' }}>
                    Catastrophic Incident: DigiNotar Rogue CA Breach (July–September 2011)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Attackers penetrated Dutch trusted root CA <strong>DigiNotar</strong> and silently minted 531+ rogue
                    certificates—including a wildcard <code>*.google.com</code> cert used for active HTTPS{' '}
                    <strong>Man-in-the-Middle (MITM)</strong> surveillance in Iran. Because no global audit log existed,
                    Google only caught the rogue cert via Chrome Public Key Pinning telemetry! DigiNotar went bankrupt
                    and was distrusted across every root store.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Key Takeaway: Detection Must Complement Prevention">
                  You cannot expect 100+ CAs worldwide to stay 100% uncompromised forever, nor can you rely on
                  soft-failing OCSP to stop an active MITM attacker. Therefore, every publicly trusted certificate must
                  be <strong>publicly logged before browsers accept it</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose a server&apos;s private key is stolen <em>before</em> the certificate&apos;s expiration date.
                How do browsers learn to stop trusting it? Walk through the three top cards to see why revocation has
                historically been Web PKI&apos;s weakest link:
              </p>
              <p>
                <strong>1. CRLs:</strong> A single big signed file of revoked serial numbers. Simple in theory,
                painful at internet scale—mass re-issuance events (like Heartbleed in 2014) pushed CRLs past tens of
                megabytes, forcing browsers to skip or cache stale lists.
              </p>
              <p>
                <strong>2. Live OCSP (RFC 6960):</strong> Asking the CA &ldquo;is serial #1003 still good?&rdquo; in
                real time fixes file bloat, but creates two disasters: the CA learns every website you visit (privacy
                leak), and if the CA goes down—or an active <strong>MITM</strong> attacker simply drops your OCSP
                packets—browsers <em>soft-fail</em> (treat the cert as valid so the web stays usable). That means
                revocation fails precisely when an attacker is actively attacking you!
              </p>
              <p>
                <strong>3. OCSP Stapling (RFC 6066) &amp; CRLite:</strong> Moving the OCSP lookup to the web server
                removes both the latency and the privacy leak. Even better, compressed Bloom-filter sets like{' '}
                <strong>CRLite</strong> / OneCRL push revocation status directly inside browser updates so offline
                checks work fast and privately. (Note: <code>OCSP Must-Staple</code>, RFC 7633, tried forcing hard-fail
                when stapled proofs are missing, but operational outages caused major sites to take themselves offline,
                steering CAs toward ultra-short 6–47 day lifetimes instead.)
              </p>
              <p>
                Then read the 2011 <strong>DigiNotar</strong> box below. Even perfect revocation wouldn&apos;t have
                saved victims initially because <em>nobody knew the rogue cert existed</em>! That realization directly
                inspired <strong>Certificate Transparency</strong> on the next slide.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 6960: X.509 Internet Public Key Infrastructure Online Certificate Status Protocol (OCSP)',
              authors: 'Santesson, S. et al.',
              venue: 'IETF',
              year: 2013,
            },
          ],
        },
        {
          id: 'certificate-transparency-merkle-scts',
          title: 'Certificate Transparency (RFC 6962 / 9162): Append-Only Merkle Logs',
          subtitle: 'Cryptographically forcing every trusted certificate into public view via Merkle proofs and SCTs',
          tag: 'SOTA · RFC 6962 / 9162',
          fragments: 1,
          takeaway:
            'Certificate Transparency requires CAs to obtain Signed Certificate Timestamps (SCTs) from independent append-only Merkle logs; O(log N) inclusion and consistency proofs prevent split-view equivocation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.8rem', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>Quick Decoder:</strong> <strong>CT</strong> = Certificate Transparency ·{' '}
                  <strong>Merkle Tree</strong> = binary hash tree where each parent hashes its two children, enabling{' '}
                  <MathFormula tex="O(\log N)" /> membership proofs · <strong>SCT</strong> = Signed Certificate
                  Timestamp (log&apos;s signed promise to append the cert within its <strong>MMD</strong>, Maximum Merge
                  Delay, typically 24h) · <strong>STH</strong> = Signed Tree Head (log&apos;s signed root hash + tree
                  size <MathFormula tex="N" />).
                </div>
              </div>

              <CtMerkleTreeSvg />

              <Fragment index={1}>
                <SequenceDiagram
                  title="Certificate Transparency Lifecycle: CA → CT Log → Browser + Domain Monitor"
                  actors={[
                    { id: 'ca', label: 'CA / Precert', sublabel: 'Issuance' },
                    { id: 'log', label: 'CT Log', sublabel: 'Merkle Tree' },
                    { id: 'browser', label: 'TLS Client', sublabel: 'Chrome / Safari' },
                    { id: 'mon', label: 'Monitor', sublabel: 'Domain Owner' },
                  ]}
                  steps={[
                    {
                      from: 'ca',
                      to: 'log',
                      label: '1. Submit Precertificate to ≥2 Independent CT Logs',
                      detail: 'CA embeds a critical CT "poison" extension (OID 1.3.6.1.4.1.11129.2.4.3) so TLS clients refuse to accept the draft precertificate as a final cert, and asks independent logs to record it.',
                    },
                    {
                      from: 'log',
                      to: 'ca',
                      label: '2. Return Signed Certificate Timestamp (SCT)',
                      detail: 'SCT is a signed promise to merge the cert into the append-only Merkle tree within the Maximum Merge Delay (MMD, 24h).',
                      kind: 'return',
                    },
                    {
                      from: 'ca',
                      to: 'browser',
                      label: '3. Deliver Final Leaf Cert + SCTs (X.509 / TLS / OCSP)',
                      detail: 'Modern browsers reject any publicly trusted cert lacking ≥2–3 valid SCTs from diverse logs!',
                    },
                    {
                      from: 'mon',
                      to: 'log',
                      label: '4. Audit STH Consistency & Inclusion Proofs O(log N)',
                      detail: 'Monitors fetch append-only consistency proofs (catching split-view logs) and alert domain owners on rogue certs.',
                      kind: 'return',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Certificate Transparency (CT)</strong> flips the security model from &ldquo;hope no CA is ever
                hacked&rdquo; to &ldquo;make silent rogue certificates cryptographically impossible.&rdquo; Trace the
                8-leaf Merkle tree SVG from the bottom up:
              </p>
              <p>
                Every certificate is hashed as a leaf with prefix byte <code>0x00</code> (so target leaf{' '}
                <code>L2: bank</code> is <code>SHA256(0x00 ‖ cert_bytes)</code>). Adjacent pairs are hashed upward
                with prefix byte <code>0x01</code> until a single root hash—the <strong>Signed Tree Head (STH)</strong>
                —remains. To prove to an auditor that <code>L2</code> is really inside that 8-cert tree, the log only
                needs to send <strong>three teal sibling hashes</strong>: <code>L3</code> (Sibling #1),{' '}
                <code>H01</code> (Sibling #2), and <code>H(4..7)</code> (Sibling #3). The verifier recomputes the two
                purple nodes (<code>H23</code> and <code>H(0..3)</code>) and checks whether the resulting root equals
                the signed STH! For 1,000,000 certificates, that audit path is only ~20 hashes (~640 bytes)!
              </p>
              <p>
                <strong>Why prefix <code>0x00</code> vs <code>0x01</code>?</strong> Without those one-byte domain
                separators, an attacker could submit a fake 64-byte leaf whose bytes equal <code>left_hash ‖ right_hash</code>{' '}
                and trick a verifier into treating an internal node as a leaf (a <em>second-preimage</em> tree-forging
                attack). Prefixing <code>0x00</code> for leaves and <code>0x01</code> for internal nodes keeps the two
                hash spaces strictly disjoint (RFC 9162 §2.1).
              </p>
              <p>
                Now walk the 4-step sequence diagram below the tree: (1) the CA sends a draft{' '}
                <em>precertificate</em> (tagged with a critical &ldquo;poison&rdquo; extension so browsers reject it
                if misused directly) to at least two independent CT logs; (2) each log signs and returns an{' '}
                <strong>SCT</strong> promising to include the cert within the <strong>MMD</strong> (24 hours); (3) the
                CA embeds those SCTs in the final certificate (or delivers them via TLS/OCSP), and browsers refuse to
                connect without valid SCTs; (4) domain <strong>monitors</strong> continuously pull new certs and alert
                you within minutes if someone mints a certificate for your domain!
              </p>
              <Callout kind="research" title="Split-View Defense via Consistency Proofs &amp; Gossip">
                Suppose a rogue CT log shows Browser Alice a tree containing a fake cert and shows Monitor Bob a clean
                tree without it. Because every <strong>STH</strong> commits to tree size <MathFormula tex="N" /> and
                root hash, comparing STHs across clients forces the log to provide an{' '}
                <MathFormula tex="O(\log N)" /> <strong>consistency proof</strong> showing the older tree is an exact
                append-only prefix of the newer tree—making equivocation mathematically provable!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RFC 6962: Certificate Transparency',
              authors: 'Laurie, B., Langley, A., & Kasper, E.',
              venue: 'IETF',
              year: 2013,
            },
            {
              label: 'RFC 9162: Certificate Transparency Version 2.0',
              authors: 'Laurie, B., Messeri, E., & Stradling, R.',
              venue: 'IETF',
              year: 2021,
            },
          ],
        },
        {
          id: 'cli-x509-sct-inspection',
          title: 'Inspecting Chains, OCSP Stapling & SCTs in Production CLI',
          subtitle: 'Auditing real X.509 extensions, CAA policy, and embedded Certificate Transparency SCTs',
          tag: 'Internals · Production CLI',
          takeaway:
            'Use openssl s_client / x509 and step certificate inspect to verify SANs, BasicConstraints, OCSP stapling, and embedded CT SCTs directly from the terminal.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.8rem', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>Quick Decoder:</strong> <strong>CLI</strong> = Command-Line Interface ·{' '}
                  <strong>PEM</strong> = Base64 text wrapper around binary DER certs (<code>-----BEGIN CERTIFICATE-----</code>) ·{' '}
                  <strong>SNI</strong> = Server Name Indication (tells a shared server which hostname you want) ·{' '}
                  <strong>AIA</strong> = Authority Information Access (URLs for issuer cert &amp; OCSP server).
                </div>
              </div>

              <CodeWalkthrough
                title="Auditing X.509 Chains, SCTs, OCSP Stapling & CAA"
                filename="inspect_pki_ct.sh"
                language="bash"
                code={PKI_CLI_CODE}
                steps={[
                  {
                    title: 'Capture Wire Chain & Stapled OCSP Status',
                    lines: [1, 2],
                    tag: 'TLS Wire',
                    explanation:
                      'openssl s_client with -servername (SNI), -showcerts, and -status dumps the full Root/Intermediate/Leaf PEM chain plus the server-stapled OCSP response. Feeding </dev/null exits immediately after the handshake.',
                  },
                  {
                    title: 'Inspect SANs, Path Constraints & Embedded CT SCTs',
                    lines: [4, 5, 6],
                    tag: 'X.509 Exts',
                    explanation:
                      '-ext prints only the requested X.509 extensions: subjectAltName (DNS hostnames), authorityInfoAccess (AIA: OCSP/issuer URI), basicConstraints (CA=FALSE on leaf), keyUsage, and ct_precert_scts (embedded SCT list).',
                  },
                  {
                    title: 'Decode Full Bundle & SCT Logs via Smallstep CLI',
                    lines: [8, 9],
                    tag: 'step CLI',
                    explanation:
                      'step certificate inspect --bundle parses every certificate in the remote TLS chain cleanly, displaying key algorithms, SANs, AIA endpoints, and CT SCT entries without manual PEM splitting.',
                  },
                  {
                    title: 'Audit DNS CAA Issuance Policy',
                    lines: [11, 12],
                    tag: 'DNS CAA',
                    explanation:
                      'Queries DNS CAA records (RFC 8659) to confirm which CAs are authorized to issue certificates for the domain (empty output means any public CA may issue).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                These four terminal commands let you verify every single mechanism from Section 5.3 on any live HTTPS
                website:
              </p>
              <p>
                <strong>Command 1 (<code>openssl s_client</code>):</strong> Look for <code>OCSP Response Status: successful</code>{' '}
                and <code>Cert Status: good</code> in the output. If you see <code>OCSP response: no response sent</code>,
                the server is not stapling OCSP. Also confirm the chain sends Leaf + Intermediate (sending the Root is
                unnecessary because clients already pin it).
              </p>
              <p>
                <strong>Command 2 (<code>openssl x509 -ext</code>):</strong> On a healthy website leaf cert, confirm
                three things: <code>basicConstraints</code> says <code>CA:FALSE</code>, <code>subjectAltName</code> lists
                the exact DNS hostname you visited, and <code>ct_precert_scts</code> shows at least two SCT entries from
                distinct CT log operators. If SCTs are missing (and not delivered via TLS extension or stapled OCSP),
                Chromium and Safari reject the connection even if the X.509 signature chain verifies cleanly!
              </p>
              <p>
                <strong>Commands 3–4 (<code>step</code> &amp; <code>dig CAA</code>):</strong> Smallstep&apos;s{' '}
                <code>step certificate inspect --bundle</code> formats the whole chain cleanly for humans, while{' '}
                <code>dig +short CAA example.com</code> shows whether the domain restricts issuance to specific CAs.
              </p>
            </>
          ),
        },
        {
          id: 'ecdsa-nonce-and-pki-lab',
          title: 'Interactive Lab: ECDSA Nonce Collapse & CT Merkle Proof Verifier',
          subtitle: 'Predict at Step 0, then extract a 256-bit secp256k1 private key from k-reuse or verify RFC 9162 CT inclusion',
          tag: 'Interactive Lab · POE',
          takeaway:
            'In ECDSA, a single reused k lets anyone compute d over secp256k1 and forge signatures; in CT, domain-separated 0x00/0x01 Merkle trees expose any unlogged or tampered certificate against the STH.',
          visual: <EcdsaNonceAndPkiLab />,
          notes: (
            <>
              <p>
                This interactive lab uses the <strong>POE (Predict → Observe → Explain)</strong> pattern: Step 0 asks
                you to commit to a prediction <em>before</em> revealing the live math. It runs real 256-bit{' '}
                <strong>secp256k1</strong> elliptic-curve arithmetic (the curve used by Bitcoin and Ethereum) and real
                FIPS 180-4 <strong>SHA-256</strong> hashing directly in your browser. Work through all four presets:
              </p>
              <ol>
                <li>
                  <strong>1. ECDSA k-Reuse (PS3):</strong> Watch <code>r1 === r2</code> appear across two firmware
                  messages, watch the exact 256-bit private key <code>d</code> pop out from linear elimination, and
                  then forge a valid signature on your choice of attacker payload!
                </li>
                <li>
                  <strong>2. ECDSA RFC 6979 Safe:</strong> Same private key <code>d</code>, same two messages, but
                  deterministic HMAC-DRBG produces distinct <code>r1 ≠ r2</code>. Observe how the exact same recovery
                  formula outputs garbage and forgery verification returns <code>FALSE</code>.
                </li>
                <li>
                  <strong>3. CT Valid Audit Proof:</strong> Watch leaf #2 (<code>api.bank.example</code>) get hashed
                  with prefix <code>0x00</code> and folded up 3 levels using prefix <code>0x01</code> and the 3 sibling
                  hashes to match the published <strong>STH</strong> root bit-for-bit.
                </li>
                <li>
                  <strong>4. CT Rogue Cert Rejected:</strong> Swap leaf #2 for an unlogged DigiNotar-style{' '}
                  <code>*.google.com</code> cert while replaying the authentic sibling path. Avalanche hashing forces
                  the reconstructed root to diverge sharply from the public STH—catching the rogue cert immediately!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-pki-revocation-ct',
          title: 'Diagnostic Check: PKI Revocation & Certificate Transparency',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.3',
          takeaway:
            'CT makes rogue issuance publicly visible via mandatory SCTs and O(log N) Merkle proofs, while live OCSP fails-open under network interception.',
          visual: (
            <CheckQuestion
              scenario="An active MITM attacker intercepts a compromised CA's private key to mint a rogue certificate for login.bank.example, blocks all outbound OCSP traffic from victim browsers, and omits submitting the certificate to any Certificate Transparency log."
              prompt="Which mechanism stops or exposes this attack most reliably in modern TLS browsers?"
              options={[
                {
                  id: 'a',
                  label: 'Live OCSP responder checks hard-fail immediately when OCSP packets are dropped',
                  detail: 'Browsers treat OCSP network timeouts as revoked certificates by default.',
                },
                {
                  id: 'b',
                  label: 'DNS CAA records cryptographically verify the certificate signature inside the browser',
                  detail: 'Clients perform DNS CAA signature validation on every TLS handshake.',
                },
                {
                  id: 'c',
                  label: 'Mandatory CT SCT verification rejects the unlogged cert; logging would alert monitors',
                  detail: 'Browsers require valid SCTs from diverse logs, forcing public Merkle inclusion.',
                },
                {
                  id: 'd',
                  label: 'Leaf BasicConstraints=TRUE blocks the intermediate CA from signing bank domains',
                  detail: 'Standard leaf constraints enforce hostname restrictions during path validation.',
                },
              ]}
              correctId="c"
              explanation="Modern browsers soft-fail (fail-open) on unreachable live OCSP responders, do not query DNS CAA during TLS handshakes, and rely on Name Constraints (rarely deployed across public roots) rather than leaf BasicConstraints. Certificate Transparency breaks the deadlock: browsers reject publicly trusted certs lacking valid SCTs, forcing the attacker either to fail client CT checks or to log the rogue cert in an append-only Merkle tree where monitors catch it."
            />
          ),
          notes: (
            <>
              <p>
                Eliminate each distractor systematically using the mechanisms from Section 5.3:
              </p>
              <p>
                <strong>Why Option A is wrong:</strong> Modern browsers <em>soft-fail</em> (fail-open) when live OCSP
                requests time out or are dropped—otherwise a single flaky CA responder or café firewall would break half
                the web. An active MITM attacker exploits that directly by blocking OCSP packets.
              </p>
              <p>
                <strong>Why Option B is wrong:</strong> DNS <strong>CAA</strong> is an <em>issuance-time</em> policy
                checked by honest CAs before signing. Browsers do not fetch CAA records during TLS handshakes, and a
                compromised CA simply ignores CAA anyway.
              </p>
              <p>
                <strong>Why Option C is right:</strong> <strong>Certificate Transparency</strong> puts the attacker in
                a catch-22. Without valid <strong>SCTs</strong> from multiple independent logs, the browser rejects the
                unlogged certificate immediately. If the attacker instead submits the rogue cert to CT logs to get SCTs,
                domain monitors spot <code>login.bank.example</code> in the append-only Merkle log and raise alarms!
              </p>
              <p>
                <strong>Why Option D is wrong:</strong> Leaf certificates must set <code>BasicConstraints: CA=FALSE</code>
                (setting <code>TRUE</code> would dangerously make the leaf a CA!), and hostname restrictions are
                enforced by <strong>Name Constraints</strong> on an intermediate CA—not by <code>BasicConstraints</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
