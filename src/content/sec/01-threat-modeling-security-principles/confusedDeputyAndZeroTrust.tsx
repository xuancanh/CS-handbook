import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
} from '@/primitives';
import { ThreatModelBlastRadiusLab } from './labs/ThreatModelBlastRadiusLab';

function ZeroTrustBeyondCorpSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Legacy Perimeter VPN architecture trusting internal IP subnets versus Google BeyondCorp Zero Trust verifying user identity, device posture, and mutual TLS on every request"
    >
      <defs>
        <marker id="zt-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="zt-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Panel: Legacy Castle-and-Moat Perimeter */}
      <rect
        x="10"
        y="8"
        width="820"
        height="150"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger-border)"
        strokeWidth="1.5"
      />
      <text x="26" y="29" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Legacy Perimeter (Castle-and-Moat): Implicit Trust Inside Corporate Virtual Private Network (VPN)
      </text>

      <rect x="26" y="44" width="146" height="68" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="99" y="69" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Compromised Host
      </text>
      <text x="99" y="87" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        1 phished VPN token
      </text>

      <line x1="194" y1="38" x2="194" y2="118" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
      <line x1="172" y1="78" x2="214" y2="78" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#zt-arr-danger)" />

      <rect x="218" y="44" width="174" height="68" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="305" y="69" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Corporate Subnet
      </text>
      <text x="305" y="87" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        10.0.0.0/8 = &quot;Trusted&quot;
      </text>

      <line x1="392" y1="78" x2="420" y2="78" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#zt-arr-danger)" />

      <rect x="424" y="44" width="174" height="68" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="511" y="69" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Internal Billing Service
      </text>
      <text x="511" y="87" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Skips per-call authz
      </text>

      <line x1="598" y1="78" x2="624" y2="78" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#zt-arr-danger)" />

      <rect x="628" y="44" width="186" height="68" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="721" y="69" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Ledger Database
      </text>
      <text x="721" y="87" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        100% lateral blast radius
      </text>

      <rect x="26" y="122" width="788" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="420" y="139" textAnchor="middle" fontSize="9.9" fontWeight="650" fill="var(--danger)">
        Perimeter Trap: Ambient IP trust assumes every packet inside the VPN belongs to an authorized principal.
      </text>

      {/* Bottom Panel: BeyondCorp Zero Trust */}
      <rect
        x="10"
        y="170"
        width="820"
        height="162"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="26" y="191" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Zero Trust (BeyondCorp / NIST SP 800-207): Per-Request Identity + Device Posture + Mutual TLS
      </text>

      <rect x="26" y="206" width="166" height="74" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="109" y="229" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        User + Managed Device
      </text>
      <text x="109" y="246" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Any untrusted network
      </text>
      <text x="109" y="263" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Short-lived device cert
      </text>

      <line x1="212" y1="200" x2="212" y2="286" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" />
      <line x1="192" y1="243" x2="230" y2="243" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#zt-arr-ok)" />

      <rect x="234" y="206" width="184" height="74" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="326" y="229" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Access Proxy (mTLS)
      </text>
      <text x="326" y="246" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Verifies User + Device
      </text>
      <text x="326" y="263" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero IP-subnet trust
      </text>

      <line x1="418" y1="243" x2="446" y2="243" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#zt-arr-ok)" />

      <rect x="450" y="206" width="172" height="74" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="536" y="229" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Policy Decision Engine
      </text>
      <text x="536" y="246" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Posture + Role + Action
      </text>
      <text x="536" y="263" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fail-Safe Default: DENY
      </text>

      <line x1="622" y1="243" x2="648" y2="243" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#zt-arr-ok)" />

      <rect x="652" y="206" width="162" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="733" y="229" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Billing Backend
      </text>
      <text x="733" y="246" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        mTLS + Scoped Token
      </text>
      <text x="733" y="263" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Mediated every call
      </text>

      <rect x="26" y="292" width="788" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="310" textAnchor="middle" fontSize="9.9" fontWeight="650" fill="var(--ok)">
        Zero Trust Invariant: Network location grants zero privilege; every request proves identity, device posture, and scoped authorization.
      </text>
    </svg>
  );
}

export const confusedDeputyAndZeroTrustTopic: Topic = {
  id: 'confused-deputy-and-zero-trust',
  number: '2',
  title: 'Confused Deputy & Zero Trust Architecture',
  summary:
    'Understand why ambient authority causes Norm Hardy’s Confused Deputy (1988), how Google BeyondCorp and NIST SP 800-207 eliminate implicit perimeter trust, inspect mutual TLS boundaries with OpenSSL and curl, and test all four boundary models in an interactive POE lab.',
  status: 'ready',
  sections: [
    {
      id: 'confused-deputy-and-zero-trust',
      number: '1.3',
      title: 'Confused Deputy (Hardy 1988) & Zero Trust Architecture',
      depth: 'sota',
      summary:
        'Trace Norm Hardy’s 1988 Fortran compiler billing bug as the archetype of ambient-authority failure, map it to Google BeyondCorp Zero Trust architecture, verify mutual TLS boundaries on the command line, and simulate Attack Trees, Cell Isolation, and Capabilities.',
      prerequisites: [
        'Section 1.1 (Saltzer & Schroeder Complete Mediation, Least Privilege)',
        'Section 1.2 (STRIDE & Trust Boundaries)',
      ],
      terms: [
        'Confused Deputy',
        'Ambient Authority',
        'Access Control List (ACL)',
        'Zero Trust Architecture',
        'BeyondCorp',
        'Mutual TLS (mTLS)',
      ],
      slides: [
        {
          id: 'hardy-confused-deputy-1988',
          title: 'The Confused Deputy (Hardy 1988): Why Ambient Authority Fails',
          subtitle: 'When a privileged service acts on an untrusted caller’s target path using its own identity',
          tag: 'Internals · Compositional Trust',
          fragments: 1,
          takeaway:
            'Ambient authority lets an intermediary wield broad Access Control List (ACL) permissions on behalf of an untrusted caller; binding explicit capabilities to objects stops the confusion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Norm Hardy (1988): Fortran Compiler Confused Deputy Trace"
                actors={[
                  { id: 'caller', label: 'Untrusted User', sublabel: 'No write rights to BILL' },
                  { id: 'compiler', label: 'Compiler (Deputy)', sublabel: 'Holds ambient SYSLOG ACL' },
                  { id: 'os', label: 'Operating System Gate', sublabel: 'Checks process identity' },
                  { id: 'bill', label: 'SYSX/BILL File', sublabel: 'Protected billing ledger' },
                ]}
                steps={[
                  {
                    from: 'caller',
                    to: 'compiler',
                    label: 'compile(src, out="SYSX/BILL")',
                    detail: 'The caller supplies the protected billing file path as the compiler’s debug output destination.',
                    cost: '1 call',
                  },
                  {
                    from: 'compiler',
                    to: 'os',
                    label: 'open("SYSX/BILL", WRITE)',
                    detail: 'The compiler intends to write debug logs for the caller—it never notices the path points to its own billing ledger.',
                    kind: 'normal',
                  },
                  {
                    from: 'os',
                    to: 'compiler',
                    label: 'ALLOW (Compiler has SYSLOG ACL)',
                    detail: 'Using an Access Control List (ACL), the OS checks ONLY who owns the compiler process—its ambient authority—not who designated the filename!',
                    kind: 'fault',
                  },
                  {
                    from: 'compiler',
                    to: 'bill',
                    label: 'Truncates & overwrites billing data',
                    detail: 'The compiler faithfully writes user debug output over SYSX/BILL. The deputy was confused into misusing its legitimate billing privilege.',
                    kind: 'fault',
                  },
                  {
                    from: 'os',
                    to: 'bill',
                    label: 'Fix: Explicit Capability / Caller-Scoped Token',
                    detail: 'If the compiler passes the caller’s explicit file capability (or checks caller authorization on the target path), opening SYSX/BILL fails cleanly.',
                    kind: 'return',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Modern Clouds Still Hit Confused Deputies">
                  Server-Side Request Forgery (SSRF) against cloud metadata endpoints, cross-tenant webhook proxies, and
                  over-privileged microservice accounts are all 1988 Confused Deputies: an edge service holds{' '}
                  <strong>ambient authority</strong> (such as an internal network path or broad service role) and lets a
                  caller pick the target address or resource identifier.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the sequence diagram above top-to-bottom—this is one of the most important stories in all of
                computer security. In 1988, Norm Hardy studied a real Fortran compiler on the Tymshare KeyKOS
                predecessor system. To record usage fees, the compiler had special permission to write to a protected
                billing file named <code>SYSX/BILL</code>. At the same time, callers could pass a filename telling the
                compiler where to save debug logs.
              </p>
              <p>
                Look at Steps 1–3: an untrusted caller passes <code>out=&quot;SYSX/BILL&quot;</code>. The compiler
                dutifully asks the Operating System (OS) to open <code>SYSX/BILL</code> for writing. Because the OS
                relies on an <strong>Access Control List (ACL)</strong>, it checks only <em>who is making the syscall</em>{' '}
                (the compiler process), not <em>who supplied the filename</em> (the untrusted caller). The compiler has
                <strong>ambient authority</strong>—broad standing permission attached to its process identity—so Step 3
                succeeds and Step 4 overwrites the billing ledger!
              </p>
              <p>
                Step 5 shows the root-cause fix you will formalize in Chapter 3: separate <em>designation</em> (naming a
                file) from <em>authority</em> (holding permission to write it) using an explicit caller-scoped token or
                unforgeable <strong>object capability</strong>. The compiler simply forwards the caller&apos;s own
                token, so asking for <code>SYSX/BILL</code> fails cleanly.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Confused Deputy: (or why capabilities might have been invented)',
              authors: 'Norm Hardy',
              venue: 'ACM SIGOPS Operating Systems Review 22(4)',
              year: 1988,
            },
          ],
        },
        {
          id: 'zero-trust-beyondcorp',
          title: 'Zero Trust Architecture & Google BeyondCorp: Killing the Trusted Perimeter',
          subtitle: 'Replacing VPN subnet trust with per-request identity, device posture, and mutual TLS (mTLS)',
          tag: 'SOTA · Zero Trust',
          fragments: 2,
          takeaway:
            'Zero Trust (BeyondCorp / NIST SP 800-207) treats internal networks identically to the public internet—authorizing every call on user identity, device health, and short-lived mutual TLS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ZeroTrustBeyondCorpSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Corporate VPNs Break Least Privilege</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Virtual Private Network (VPN)</strong> places a remote laptop onto a trusted internal{' '}
                      <strong>Internet Protocol (IP)</strong> subnet. Any malware or phished credential inside that
                      perimeter can probe unauthenticated internal ports—network-level ambient authority.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      BeyondCorp &amp; NIST SP 800-207 Core Pillars
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every request terminates at an <strong>Access Proxy</strong> enforcing{' '}
                      <strong>mutual Transport Layer Security (mTLS)</strong>, verified user identity, and live Device
                      Inventory posture (disk encryption, OS patches) before reaching a backend.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two horizontal rows in the diagram above. <strong>Row A (Legacy Castle-and-Moat)</strong>
                draws one thick wall around the corporate Virtual Private Network (VPN). Once an attacker steals a
                single VPN token and steps onto subnet <code>10.0.0.0/8</code>, the internal Billing Service assumes
                every packet from that IP range is friendly and skips per-request authorization—giving 100% lateral
                blast radius straight to the Ledger Database.
              </p>
              <p>
                Google launched <strong>BeyondCorp</strong> (Ward &amp; Beyer, 2014) after Operation Aurora showed how
                easily attackers move sideways once inside a perimeter; the National Institute of Standards and
                Technology later standardized the model in <strong>NIST SP 800-207</strong> (2020). Read{' '}
                <strong>Row B</strong> left to right: the user&apos;s laptop can sit on coffee-shop Wi-Fi because
                network location grants zero privilege. Every request hits an <strong>Access Proxy</strong>—the Policy
                Enforcement Point (PEP)—which requires <strong>mutual Transport Layer Security (mTLS)</strong>,
                meaning both server <em>and</em> client prove identity with cryptographic certificates.
              </p>
              <p>
                The proxy then consults the <strong>Policy Decision Engine</strong> (PDP), verifying live device health
                (encrypted disk, patched OS), user role, and exact requested action under a Fail-Safe Default of{' '}
                <code>DENY</code>. Issuing short-lived certificates (hours instead of years) enforces Complete
                Mediation automatically whenever a device drifts out of compliance.
              </p>
            </>
          ),
          references: [
            {
              label: 'BeyondCorp: A New Approach to Enterprise Security',
              authors: 'Rory Ward & Betsy Beyer',
              venue: 'USENIX ;login: Vol. 39, No. 6',
              year: 2014,
            },
            {
              label: 'Zero Trust Architecture (NIST SP 800-207)',
              authors: 'Scott Rose, Oliver Borchert, Stu Mitchell & Sean Connelly',
              venue: 'National Institute of Standards and Technology',
              year: 2020,
            },
          ],
        },
        {
          id: 'cli-mtls-and-explicit-auth-walkthrough',
          title: 'Production Bridge: Verifying Zero Trust mTLS & Explicit Authority Boundaries',
          subtitle: 'Inspecting mutual TLS peer certificates with OpenSSL and rejecting ambient-authority requests',
          tag: 'Internals · CLI Verification',
          takeaway:
            'Verify Zero Trust boundaries directly with openssl s_client and curl: require client certificates signed by a dedicated Certificate Authority and bind caller-scoped tokens per request.',
          visual: (
            <CodeWalkthrough
              title="Auditing an mTLS Zero Trust Boundary & Eliminating Ambient Proxy Trust"
              filename="verify-zero-trust-boundary.sh"
              language="bash"
              code={`# 1. ANTI-PATTERN: Proxy trusts internal IP without client cert or user token
curl -s -X POST http://10.0.4.12:8080/compile \\
  -d '{"out_path":"/sys/bill.dat"}'

# 2. ZERO TRUST: Inspect peer certificate Subject & Subject Alternative Name (SAN)
openssl x509 -in client.crt -noout -subject -ext subjectAltName

# 3. Verify server enforces mutual TLS (rejects callers without CA-signed client cert)
printf 'HEAD / HTTP/1.0\\r\\n\\r\\n' | openssl s_client -connect billing.internal:8443 -CAfile ca.crt -ign_eof

# 4. Call with short-lived mTLS client certificate + explicit caller-scoped token
curl --cacert ca.crt --cert client.crt --key client.key \\
  -H "Authorization: Bearer $USER_SCOPED_CAP_TOKEN" \\
  -d '{"out_path":"/workspace/user42/diag.log"}' \\
  https://billing.internal:8443/compile`}
              steps={[
                {
                  title: 'Ambient IP-Trust Anti-Pattern',
                  lines: [1, 2, 3],
                  tag: 'Broken Boundary',
                  explanation:
                    'Plain Hypertext Transfer Protocol (HTTP) to an internal IP address relies on network-perimeter ambient authority. Any compromised container or Server-Side Request Forgery (SSRF) bug can call /compile and supply a privileged output path like /sys/bill.dat.',
                },
                {
                  title: 'Inspect Client Certificate Identity (SAN)',
                  lines: [5, 6],
                  tag: 'Identity',
                  explanation:
                    'openssl x509 prints the Subject and Subject Alternative Name (SAN) embedded in the short-lived client certificate—binding cryptographic workload/device identity without trusting source IP addresses.',
                },
                {
                  title: 'Probe Unauthenticated mTLS Rejection',
                  lines: [8, 9],
                  tag: 'Fail-Safe Default',
                  explanation:
                    'Running openssl s_client WITHOUT -cert/-key tests whether the server enforces mutual TLS (Fail-Safe Default). Piping an HTTP probe with -ign_eof avoids premature stdin EOF under TLS 1.3 so post-handshake certificate_required alerts are clearly observed before the connection closes.',
                },
                {
                  title: 'Mutual TLS + Explicit Caller Token',
                  lines: [11, 12, 13, 14, 15],
                  tag: 'Zero Trust',
                  explanation:
                    'Supplying --cacert, --cert, --key authenticates the workload/device via mTLS, while the explicit caller-scoped Bearer token lets the billing service verify that user42 owns /workspace/user42/diag.log—defeating Confused Deputy escalation.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Click through all four steps of <code>verify-zero-trust-boundary.sh</code> above to see how a Staff
                engineer proves a Zero Trust boundary actually works from a terminal—rather than trusting an
                architecture diagram.
              </p>
              <p>
                <strong>Step 1 (lines 1–3)</strong> reproduces the classic ambient-authority bug: plain HTTP to an
                internal IP <code>10.0.4.12</code> accepts a caller-chosen <code>out_path</code> of{' '}
                <code>/sys/bill.dat</code> with zero caller identity. <strong>Step 2 (lines 5–6)</strong> uses{' '}
                <code>openssl x509</code> to inspect the <code>Subject Alternative Name (SAN)</code> baked into the
                client certificate—this cryptographic identity replaces fragile IP allowlists.
              </p>
              <p>
                <strong>Step 3 (lines 8–9)</strong> is the negative test many teams forget: run{' '}
                <code>openssl s_client</code> <em>without</em> <code>-cert</code> or <code>-key</code> to confirm the
                server actively rejects unauthenticated callers (Fail-Safe Default). Finally, <strong>Step 4 (lines
                11–15)</strong> sends <em>both</em> layers together: mTLS proves <em>which service</em> is connecting,
                and the <code>Authorization: Bearer</code> token proves <em>which end user</em> owns{' '}
                <code>/workspace/user42/diag.log</code>, preventing a trusted proxy from becoming a Confused Deputy.
              </p>
              <Callout kind="production" title="Checklist When Auditing Service-to-Service Endpoints">
                Confirm three properties in staging: (1) plain HTTP and unauthenticated TLS connections fail closed,
                (2) the server checks client cert SANs against an explicit allowlist, and (3) user-initiated mutations
                carry and verify a caller-scoped token.
              </Callout>
            </>
          ),
        },
        {
          id: 'lab-threat-model-blast-radius',
          title: 'Interactive Lab: Trust Boundaries, Confused Deputy & Blast Radius',
          subtitle: 'Predict → Observe → Explain across OR/AND Attack Trees, Cell Isolation, and Capability Boundaries',
          tag: 'Interactive Lab · Section 1.3',
          takeaway:
            'Predict how attackers exploit minimum-cost OR paths and ambient-authority deputies—and verify how cell isolation and explicit capabilities with mutual TLS cap blast radius.',
          visual: <ThreatModelBlastRadiusLab />,
          notes: (
            <>
              <p>
                Work through all four presets in <strong>Predict → Observe → Explain</strong> order to synthesize
                Sections 1.2 and 1.3:
              </p>
              <ol>
                <li>
                  <strong>Flat Network (OR Path):</strong> Observe how a $500 phishing leaf bypasses a $15,000 hardened
                  API chain and compromises 100% of tenants.
                </li>
                <li>
                  <strong>Cell Compartments:</strong> Observe how separate keys and Fail-Safe Default (DENY) gates cap
                  a compromised credential at 10% (1 cell).
                </li>
                <li>
                  <strong>Confused Deputy (Hardy 1988):</strong> Observe how ambient file ACLs fail when a caller
                  picks <code>/sys/bill.dat</code> as the compiler&apos;s output target.
                </li>
                <li>
                  <strong>Explicit Capability + mTLS:</strong> Verify how explicit caller-scoped tokens and mutual TLS
                  eliminate Confused Deputy escalation with 0% blast radius.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-1-3-confused-deputy-zero-trust',
          title: 'Diagnostic Check: Confused Deputy & Zero Trust',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.3',
          takeaway:
            'Even inside an encrypted mTLS mesh, an intermediary holding broad ambient ACLs remains a Confused Deputy unless authorization is bound to the caller-scoped token or capability.',
          visual: (
            <CheckQuestion
              scenario="A company migrates to mutual TLS between microservices, but its internal Report Service still holds broad read-write access to every tenant bucket and fetches whichever s3://bucket/key path an upstream API gateway forwards."
              prompt="Why does enabling mutual TLS between the API gateway and Report Service fail to prevent Confused Deputy data leaks?"
              options={[
                {
                  id: 'a',
                  label: 'Mutual TLS proves the gateway identity, but Report Service still uses broad ambient authority',
                  detail: 'Target paths are chosen by the caller while permissions come from the service role.',
                },
                {
                  id: 'b',
                  label: 'Mutual TLS encrypts transport headers and hides the gateway source IP address from logs',
                  detail: 'Hiding source IPs blocks the storage backend from applying subnet firewall rules.',
                },
                {
                  id: 'c',
                  label: 'Mutual TLS certificates cannot carry Subject Alternative Names for internal service proxies',
                  detail: 'Standard X.509 extensions restrict SAN fields exclusively to public domain names.',
                },
                {
                  id: 'd',
                  label: 'Mutual TLS runs only at initial name lookup and leaves subsequent connection payloads unverified',
                  detail: 'Keep-alive connections drop peer certificate checks after the first HTTP request.',
                },
              ]}
              correctId="a"
              explanation="Mutual TLS authenticates the calling service (the API gateway), NOT which tenant owns the requested s3://bucket/key path. If Report Service executes requests with broad ambient storage privileges, any bug or parameter tamper upstream still tricks it into reading another tenant's bucket."
            />
          ),
          notes: (
            <p>
              To eliminate the Confused Deputy here, pass an explicit caller-scoped authorization token (or per-tenant
              capability) and enforce object-level authorization inside Report Service—or split Report Service into
              tenant-scoped workers so no single process holds wildcard bucket privileges.
            </p>
          ),
        },
      ],
    },
  ],
};
