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

function CtMerkleTreeSvg() {
  const leaves = [
    { id: 'L0', domain: 'a.ex', role: 'normal' as const },
    { id: 'L1', domain: 'b.ex', role: 'normal' as const },
    { id: 'L2', domain: 'bank.ex', role: 'target' as const },
    { id: 'L3', domain: 'd.ex', role: 'sibling' as const },
    { id: 'L4', domain: 'e.ex', role: 'normal' as const },
    { id: 'L5', domain: 'f.ex', role: 'normal' as const },
    { id: 'L6', domain: 'g.ex', role: 'normal' as const },
    { id: 'L7', domain: 'h.ex', role: 'normal' as const },
  ];

  const level2 = [
    { id: 'H01', label: 'H(01) = SHA256(0x01‖L0‖L1)', x: 40, role: 'sibling' as const },
    { id: 'H23', label: 'H(23) = SHA256(0x01‖L2‖L3)', x: 230, role: 'path' as const },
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
      <rect x="280" y="14" width="280" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="420" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Signed Tree Head (STH Root)
      </text>
      <text x="420" y="49" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SHA256(0x01 ‖ H(0..3) ‖ H(4..7)) · Log Sig
      </text>

      {/* Level 1 */}
      <rect x="110" y="90" width="200" height="40" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="210" y="108" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H(0..3) (Recomputed)
      </text>
      <text x="210" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SHA256(0x01 ‖ H01 ‖ H23)
      </text>

      <rect x="530" y="90" width="200" height="40" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="630" y="108" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H(4..7) · Audit Sibling #3
      </text>
      <text x="630" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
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
              fontSize="10.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isSib ? 'var(--teal)' : isPath ? 'var(--accent)' : 'var(--text)'}
            >
              {isSib ? 'H01 · Sibling #2' : isPath ? 'H23 (Recomputed)' : node.label}
            </text>
            <text x={node.x + 75} y="193" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {isSib ? 'Supplied by proof' : isPath ? '0x01 ‖ L2 ‖ L3' : '0x01 ‖ L ‖ R'}
            </text>
          </g>
        );
      })}

      {/* Level 3 Leaves */}
      {leaves.map((leaf, idx) => {
        const x = 26 + idx * 100;
        const isTarget = leaf.role === 'target';
        const isSib = leaf.role === 'sibling';
        return (
          <g key={leaf.id}>
            <rect
              x={x}
              y="234"
              width="88"
              height="44"
              rx="6"
              fill={isTarget ? 'var(--accent-soft)' : isSib ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
              stroke={isTarget ? 'var(--accent)' : isSib ? 'var(--teal)' : 'var(--border-strong)'}
              strokeWidth={isTarget || isSib ? '1.7' : '1.2'}
            />
            <text
              x={x + 44}
              y="252"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isTarget ? 'var(--accent)' : isSib ? 'var(--teal)' : 'var(--text)'}
            >
              {leaf.id} ({leaf.domain})
            </text>
            <text x={x + 44} y="268" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {isTarget ? 'Target (0x00)' : isSib ? 'Sibling #1' : '0x00‖cert'}
            </text>
          </g>
        );
      })}

      {/* Legend Bar */}
      <rect x="26" y="294" width="788" height="40" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="42" y="311" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Audit Path Size = ⌈log₂ N⌉ hashes (e.g. ~20 hashes for 1M certs!)
      </text>
      <text x="42" y="326" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Domain prefixes 0x00 (leaf) vs 0x01 (interior node) block second-preimage tree-forging across levels.
      </text>
    </svg>
  );
}

export const pkiAndCertificateTransparencyTopic: Topic = {
  id: 'pki-and-certificate-transparency',
  number: '4.3',
  title: 'X.509 PKI, Revocation & Certificate Transparency',
  summary:
    'Trace trust chains from Root CAs to SAN leaves, see why CRLs and live OCSP fail-open, examine the 2011 DigiNotar breach, and verify append-only Certificate Transparency Merkle logs.',
  status: 'ready',
  sections: [
    {
      id: 'x509-revocation-ct',
      number: '4.3',
      title: 'X.509 PKI, Revocation & Certificate Transparency',
      depth: 'sota',
      summary:
        'Root/Intermediate/Leaf X.509 chains, Name Constraints & DNS CAA, CRL/OCSP soft-fail vs OCSP Stapling, DigiNotar (2011), ACME automation, and RFC 6962 / RFC 9162 Certificate Transparency.',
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
          id: 'x509-trust-chains-caa-acme',
          title: 'From Signatures to Identity: X.509 Trust Chains, Name Constraints & CAA',
          subtitle: 'Signatures prove key possession—Public Key Infrastructure binds that key to a DNS hostname',
          tag: 'Concept · X.509 & RFC 5280',
          fragments: 2,
          takeaway:
            'X.509 delegates trust from OS/browser Root CAs through constrained Intermediates to SAN-matched Leaf certs, while DNS CAA and ACME automate who can issue and renew.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. Root CA (Trust Anchor)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Self-signed certificate pre-installed in OS/browser root stores (Mozilla NSS, Apple, Chrome Root
                    Program). Kept <strong>offline in air-gapped HSMs</strong>; signs only intermediate CAs.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. Intermediate CA (Policy)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Carries <code>BasicConstraints: CA=TRUE, pathlen:0</code> and <code>KeyUsage: keyCertSign</code>.
                    Optional <strong>Name Constraints</strong> (<code>permittedSubtrees: .corp.example</code>) cap blast
                    radius if compromised.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    3. Leaf (End-Entity)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <code>CA=FALSE</code>, <strong>Extended Key Usage</strong> (<code>EKU: serverAuth</code>), and{' '}
                    <strong>Subject Alternative Name</strong> (<code>SAN: DNS:api.example.com</code>). Modern TLS
                    ignores legacy <strong>Common Name</strong> (<code>CN</code>) completely!
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      DNS Certification Authority Authorization (CAA · RFC 8659)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Domain owners publish <code>example.com. IN CAA 0 issue &quot;letsencrypt.org&quot;</code>. All
                      publicly trusted CAs must verify CAA before signing—blocking accidental or unauthorized issuance by
                      other honest CAs.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--ok)', padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      ACME (Automatic Certificate Management Environment · RFC 8555)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Automates domain control proofs (<code>HTTP-01</code>, <code>DNS-01</code>,{' '}
                      <code>TLS-ALPN-01</code>) so short-lived 90-day (and upcoming 47-day) certificates rotate cleanly
                      without human outages.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Structural Flaw of Unconstrained Web PKI">
                  Without Name Constraints or Certificate Transparency, <em>any</em> of the 100+ trusted Root/Intermediate
                  CAs in a browser&apos;s root store is technically empowered to sign a syntactically valid certificate for{' '}
                  <code>google.com</code> or your bank!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Path Validation Gotchas (RFC 5280):</strong> A verifying client must check cryptographic
                signatures top-down, validity windows (<code>notBefore</code> / <code>notAfter</code>),{' '}
                <code>BasicConstraints</code> (preventing a leaf cert from acting as a rogue CA!), <code>pathlen</code>{' '}
                depth, <code>KeyUsage</code>, and <code>NameConstraints</code>—all before trusting the leaf public key.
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
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    CRLs (Certificate Revocation Lists)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    CA publishes a giant signed list of revoked serial numbers. After mass key-compromise events (e.g.
                    Heartbleed), CRLs ballooned to tens of MBs—too slow for mobile TLS handshakes.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Live OCSP (Online Certificate Status Protocol · RFC 6960) Soft-Fail
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Client phones the CA&apos;s OCSP server on every connection: adds RTT latency, tells the CA which
                    sites you visit, and browsers <strong>fail-open</strong> (&ldquo;soft-fail&rdquo;) when an active
                    attacker drops OCSP packets!
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    OCSP Stapling (RFC 6066) &amp; CRLite
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    The <em>web server</em> fetches a CA-signed OCSP timestamped assertion and staples it inside the TLS
                    handshake (zero privacy leak, zero extra RTT). Modern browsers also push compressed{' '}
                    <strong>CRLite</strong> / OneCRL revocation filters directly.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)', padding: '0.7rem 0.9rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.25rem' }}>
                    Catastrophic Incident: DigiNotar Rogue CA Breach (July–September 2011)
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Attackers penetrated Dutch trusted root CA <strong>DigiNotar</strong> and silently minted 531+ rogue
                    certificates—including a wildcard <code>*.google.com</code> cert used for active HTTPS MITM
                    surveillance in Iran. Because no global audit log existed, Google only discovered the rogue cert via
                    Chrome Public Key Pinning telemetry! DigiNotar went bankrupt and was distrusted across every root
                    store.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Key Takeaway: Detection Must Complement Prevention">
                  You cannot expect 100+ CAs worldwide to remain 100% uncompromised forever, nor can you rely on
                  soft-failing OCSP to stop an active MITM attacker. Therefore, every publicly trusted certificate must be{' '}
                  <strong>publicly logged before browsers accept it</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why did OCSP Must-Staple (RFC 7633) struggle?</strong> Marking a certificate with{' '}
                <code>Must-Staple</code> tells browsers to hard-fail if the server omits a stapled OCSP response. While
                cryptographically sound, operational OCSP-responder outages caused major sites to take themselves
                offline, pushing Let&apos;s Encrypt and browsers toward ultra-short certificate lifetimes (6–47 days)
                and push-based revocation sets (CRLite) instead.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                      detail: 'CA embeds the critical CT poison extension (1.3.6.1.4.1.11129.2.4.3) so TLS clients reject a precertificate as a final cert, and requests inclusion promises.',
                    },
                    {
                      from: 'log',
                      to: 'ca',
                      label: '2. Return Signed Certificate Timestamp (SCT)',
                      detail: 'SCT is a signed promise to merge the cert into the Merkle tree within the Maximum Merge Delay (24h).',
                      kind: 'return',
                    },
                    {
                      from: 'ca',
                      to: 'browser',
                      label: '3. Deliver Leaf Cert + SCTs (X.509 ext / TLS / OCSP)',
                      detail: 'TLS client rejects any publicly trusted cert lacking ≥2–3 valid SCTs from diverse logs!',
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
                <strong>Why Domain Separation (<code>0x00</code> vs <code>0x01</code>)?</strong> If leaves and internal
                nodes used plain <code>SHA256(data)</code> without prefix bytes, an attacker could treat a 64-byte leaf
                payload equal to <code>left_hash ‖ right_hash</code> as an internal node—producing a fake second-preimage
                proof! Prefixing <code>0x00</code> for leaves and <code>0x01</code> for interior nodes makes the two hash
                domains mathematically disjoint (RFC 9162 §2.1).
              </p>
              <Callout kind="research" title="Split-View Defense via Consistency Proofs &amp; Gossip">
                Suppose a malicious CT log shows Browser Alice one Merkle tree containing a rogue cert and shows Monitor
                Bob a clean tree without it. Because every <strong>Signed Tree Head (STH)</strong> commits to a tree
                size <MathFormula tex="N" /> and root hash, gossiping STHs forces the log to supply an{' '}
                <MathFormula tex="O(\log N)" /> <strong>consistency proof</strong> showing the older tree is a strict
                append-only prefix of the newer tree—making equivocation cryptographically provable!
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
                    'openssl s_client with -servername (Server Name Indication, SNI), -showcerts, and -status dumps the full Root/Intermediate/Leaf PEM chain plus the server-stapled OCSP CertificateStatus assertion.',
                },
                {
                  title: 'Inspect SANs, Path Constraints & Embedded CT SCTs',
                  lines: [4, 5, 6],
                  tag: 'X.509 Exts',
                  explanation:
                    '-ext prints targeted extensions without dumping the full cert: subjectAltName (DNS hostnames), authorityInfoAccess (AIA: OCSP/issuer URI), basicConstraints (CA=FALSE on leaf), keyUsage, and ct_precert_scts.',
                },
                {
                  title: 'Decode Full Bundle & SCT Logs via Smallstep CLI',
                  lines: [8, 9],
                  tag: 'step CLI',
                  explanation:
                    'step certificate inspect --bundle parses every certificate in the remote TLS chain cleanly, displaying key algorithms, SANs, AIA endpoints, and CT SCT entries in human-readable form.',
                },
                {
                  title: 'Audit DNS CAA Issuance Policy',
                  lines: [11, 12],
                  tag: 'DNS CAA',
                  explanation:
                    'Queries DNS CAA records (RFC 8659) to confirm which CAs are authorized to issue certificates for the domain.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Practical Debugging Tip:</strong> When <code>openssl s_client -status</code> prints{' '}
                <code>OCSP response: no response sent</code>, the server is not stapling OCSP. Meanwhile, if{' '}
                <code>ct_precert_scts</code> is missing and no TLS/OCSP SCT was sent, modern Chromium/Safari browsers
                will reject the TLS connection even if the X.509 signature chain itself is valid!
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
                Run all four presets from Step 0 (Predict → Observe → Explain):
              </p>
              <ol>
                <li>
                  <strong>1. ECDSA k-Reuse (PS3):</strong> Runs live 256-bit <code>secp256k1</code> elliptic-curve
                  BigInt arithmetic in your browser to extract <code>k</code> and <code>d</code> from two signatures
                  with identical <code>r</code>, then forges and verifies a signature on a custom payload.
                </li>
                <li>
                  <strong>2. ECDSA RFC 6979 Safe:</strong> Shows how deterministic HMAC-DRBG produces distinct{' '}
                  <code>r1 ≠ r2</code> across messages, defeating linear elimination.
                </li>
                <li>
                  <strong>3. CT Valid Audit Proof:</strong> Uses real FIPS 180-4 SHA-256 with <code>0x00</code>/
                  <code>0x01</code> prefixes to reconstruct the Signed Tree Head from 3 sibling hashes.
                </li>
                <li>
                  <strong>4. CT Rogue Cert Rejected:</strong> Simulates an unlogged DigiNotar-style{' '}
                  <code>*.google.com</code> cert colliding against the public STH root.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-pki-revocation-ct',
          title: 'Diagnostic Check: PKI Revocation & Certificate Transparency',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.3',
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
                Notice how CT transforms the security model: it does not prevent a breached CA from signing bytes, but it
                eliminates <em>undetectable</em> rogue certificates by forcing every accepted certificate into an
                auditable Merkle log!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
