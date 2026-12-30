import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function AdTieringModelSvg() {
  return (
    <svg
      viewBox="0 0 840 290"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Active Directory three-tier administrative isolation model separating Tier 0 control plane (Domain Controllers, AD CS, Entra/IdP), Tier 1 enterprise servers, and Tier 2 workstations"
    >
      <defs>
        <marker id="ad-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ad-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Tier 0 */}
      <rect x="20" y="14" width="520" height="74" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="36" y="36" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Tier 0 · Identity Control Plane (Root of Trust)
      </text>
      <text x="36" y="54" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Domain Controllers (KRBTGT), AD CS Enterprise CAs, Entra Connect / Okta AD Agent
      </text>
      <text x="36" y="72" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Administer ONLY from Privileged Access Workstations (PAWs) · Never logon to Tier 1/2!
      </text>

      {/* Tier 1 */}
      <rect x="20" y="108" width="520" height="74" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="36" y="130" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Tier 1 · Enterprise Servers &amp; Databases
      </text>
      <text x="36" y="148" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        App Servers, SQL Databases, CI Runners, File Shares
      </text>
      <text x="36" y="166" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Separate Tier-1 Admin accounts · Protected Users group · Zero Unconstrained Delegation
      </text>

      {/* Tier 2 */}
      <rect x="20" y="202" width="520" height="74" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="36" y="224" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Tier 2 · User Workstations &amp; Endpoints
      </text>
      <text x="36" y="242" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Laptops, Browsers, Phishing / Malware Blast Zone
      </text>
      <text x="36" y="260" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LAPS unique local admin passwords · Tier-2 helpdesk blocked from Tier 0 &amp; Tier 1
      </text>

      {/* Right Side Panel: Credential Leakage Rule */}
      <rect x="564" y="14" width="256" height="262" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="692" y="40" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Why Flat AD Collapses
      </text>
      <text x="692" y="64" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        1. Tier-0 Admin RDPs to Tier-2
      </text>
      <text x="692" y="80" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        TGT / NTLM hash lands in LSASS
      </text>
      <line x1="692" y1="90" x2="692" y2="112" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ad-arr-danger)" />

      <text x="692" y="130" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        2. Malware dumps LSASS / CCACHE
      </text>
      <text x="692" y="146" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Pass-the-Ticket climbs to Tier 0!
      </text>

      <rect x="580" y="168" width="224" height="92" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="692" y="188" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        GPO Hardening Invariant
      </text>
      <text x="692" y="208" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        Deny log on locally / RDP:
      </text>
      <text x="692" y="224" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        Tier-0 Principals -&gt; Tier 1/2
      </text>
      <text x="692" y="242" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--ok)">
        Control plane stays unreachable!
      </text>
    </svg>
  );
}

export const kerberosAndActiveDirectoryPathsTopic: Topic = {
  id: 'kerberos-and-active-directory-paths',
  number: '9.1',
  title: 'Enterprise Identity, Kerberos 5 Ticket Cryptography, AD Tiering & PKI Traps',
  summary:
    'Trace Kerberos 5 AS/TGS/AP ticket trust boundaries, dissect Pass-the-Ticket, Kerberoasting, Golden/Silver Tickets, Delegation, and AD CS ESC1/ESC8, and enforce Active Directory Tier-0 isolation.',
  status: 'ready',
  sections: [
    {
      id: 'kerberos-tickets-attacks-and-tiering',
      number: '9.1.1',
      title: 'Kerberos 5 Mechanics, Ticket Attacks, AD CS ESC1/ESC8 & Tiering Graphs',
      depth: 'internals',
      summary:
        'See how symmetric ticket cryptography and AD delegation/PKI misconfigurations turn a single Tier-2 workstation into a Domain Admin attack path.',
      prerequisites: ['sec-02-identity-authentication', 'sec-03-access-control'],
      terms: [
        'Kerberos 5 (RFC 4120)',
        'Ticket-Granting Ticket (TGT)',
        'Service Ticket (TGS)',
        'Pass-the-Ticket (PtT)',
        'Kerberoasting',
        'AD CS ESC1 / ESC8',
      ],
      slides: [
        {
          id: 'fleet-identity-and-kerberos-5',
          title: 'Fleet Identity vs. Static Secrets & Kerberos 5 (RFC 4120) Flow',
          subtitle: 'Symmetric-key ticket brokering eliminates sending passwords to every application server',
          tag: '9.1 · Concept & Internals · Kerberos 5',
          fragments: 1,
          takeaway:
            'Kerberos 5 separates authentication (AS issuing a KRBTGT-sealed TGT) from authorization (TGS issuing a service-key-sealed Service Ticket), avoiding password replay across fleet servers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="Kerberos 5 (RFC 4120) Three-Legged Ticket Exchange (AS -> TGS -> AP)"
                  actors={[
                    { id: 'client', label: 'Workstation', sublabel: 'Principal alice' },
                    { id: 'kdc', label: 'KDC (AS + TGS)', sublabel: 'Domain Controller' },
                    { id: 'svc', label: 'Target Service', sublabel: 'SPN: HTTP/app01' },
                  ]}
                  steps={[
                    {
                      from: 'client',
                      to: 'kdc',
                      label: '1. AS-REQ (Pre-auth timestamp encrypted with K_alice)',
                      detail: 'Workstation proves possession of Alice’s derived AES-256 key (never sends plaintext password over the wire).',
                    },
                    {
                      from: 'kdc',
                      to: 'client',
                      label: '2. AS-REP -> Session Key K_c,tgs + TGT = Enc(K_krbtgt, PAC + K_c,tgs)',
                      detail: 'Key Distribution Center (KDC) returns an encrypted Ticket-Granting Ticket (TGT) sealed with KRBTGT’s secret key plus Alice’s Privilege Attribute Certificate (PAC) group SIDs.',
                      kind: 'return',
                    },
                    {
                      from: 'client',
                      to: 'kdc',
                      label: '3. TGS-REQ (TGT + Authenticator + target SPN HTTP/app01)',
                      detail: 'To access app01, client presents its TGT and asks the Ticket-Granting Service (TGS) for a service-specific ticket.',
                    },
                    {
                      from: 'kdc',
                      to: 'client',
                      label: '4. TGS-REP -> Service Ticket = Enc(K_svc, PAC + K_c,svc)',
                      detail: 'KDC decrypts TGT with KRBTGT, copies PAC, and seals the Service Ticket strictly with HTTP/app01’s long-term key (K_svc).',
                      kind: 'return',
                    },
                    {
                      from: 'client',
                      to: 'svc',
                      label: '5. AP-REQ (Service Ticket + Authenticator encrypted with K_c,svc)',
                      detail: 'Target server decrypts the Service Ticket offline using K_svc and verifies Alice’s PAC groups—no round-trip to KDC required unless PAC validation is forced!',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Cryptographic Trust Boundaries in Kerberos">
                  Notice the two high-value keys in every Kerberos realm: <strong><code>K_svc</code></strong> (the target service account&apos;s password hash/AES key) protects Service Tickets for that host, whereas <strong><code>K_krbtgt</code></strong> signs <em>every</em> TGT in the entire domain. Whoever holds <code>K_krbtgt</code> can mint arbitrary identities and group SIDs offline.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did enterprises adopt Kerberos instead of local <code>/etc/passwd</code> files or static SSH keys? Synchronizing local credentials across 50,000 hosts creates unrevocable secrets sprawl. Kerberos centralizes trust in a KDC and relies on short-lived (typically 10-hour) encrypted tickets.
              </p>
              <p>
                However, Kerberos&apos;s offline verification property (<code>AP-REQ</code> decrypted locally by the service using <code>K_svc</code>) and backward compatibility with weak <code>RC4-HMAC</code> keys create classic offensive primitives when hygiene slips.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 4120: The Kerberos Network Authentication Service (V5)',
              authors: 'C. Neuman, T. Yu, S. Hartman, K. Raeburn',
              venue: 'IETF Standards Track',
              year: 2005,
            },
          ],
        },
        {
          id: 'kerberos-ticket-attacks-and-delegation',
          title: 'Ticket Attacks: Pass-the-Ticket, Kerberoasting, Golden/Silver Tickets & Delegation',
          subtitle: 'How weak SPN keys, LSASS caches, and delegation flags break Kerberos invariants',
          tag: '9.1 · Internals · Ticket Exploitation',
          fragments: 1,
          takeaway:
            'Every Kerberos attack targets a specific cryptographic boundary: cached tickets (PtT), weak SPN keys (Kerberoasting), stolen service keys (Silver), KRBTGT (Golden), or forwarded TGTs (Delegation).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Kerberos Exploitation Taxonomy & Cryptographic Root Cause"
                  columns={['Attack Primitive', 'Target Secret / Mechanism', 'Primary Engineering Defense']}
                  steps={[
                    {
                      label: 'Pass-the-Ticket (PtT)',
                      status: 'fault',
                      summary: 'Attacker steals an active TGT or TGS from LSASS memory (Windows) or /tmp/krb5cc_* (Linux) and injects it into their session.',
                      state: {
                        'Precondition': 'Local admin / RCE on host holding cached ticket',
                        'Crypto Broken?': 'No — replays valid bearer session key K_c,tgs + TGT',
                        'Defense': 'AD Tiering + Windows Credential Guard (VBS) + Protected Users',
                      },
                    },
                    {
                      label: 'Kerberoasting',
                      status: 'fault',
                      summary: 'Any domain user requests TGS-REP for any Service Principal Name (SPN) and cracks Enc(K_svc, ...) offline.',
                      state: {
                        'Precondition': 'User account with SPN set + weak password or RC4 (etype 23)',
                        'Crypto Broken?': 'Offline brute-force of K_svc with zero DC login failures',
                        'Defense': 'Use gMSA (240-byte random keys) + disable RC4; enforce AES-256',
                      },
                    },
                    {
                      label: 'Silver vs. Golden Ticket',
                      status: 'fault',
                      summary: 'Stolen K_svc mints forged TGS for one host (Silver); stolen K_krbtgt mints forged TGT for any Domain Admin (Golden).',
                      state: {
                        'Scope & Stealth': 'Silver: skips TGS-REQ on KDC | Golden: total domain persistence',
                        'PAC Check': 'Silver caught if KDC PAC validation is enabled; Golden signs PAC!',
                        'Defense': 'Rotate KRBTGT TWICE (>10h apart) for Golden; rotate svc key for Silver',
                      },
                    },
                    {
                      label: 'Delegation Abuse',
                      status: 'fault',
                      summary: 'Unconstrained Delegation caches caller TGTs in server memory; Constrained/RBCD S4U2Proxy allows impersonation if misconfigured.',
                      state: {
                        'Blast Radius': 'Coerce DC computer account (PrinterBug/PetitPotam) -> DC TGT!',
                        'Root Cause': 'TRUSTED_FOR_DELEGATION or writable msDS-AllowedToActOnBehalfOfOtherIdentity',
                        'Defense': 'Ban Unconstrained Delegation; audit S4U2Proxy & RBCD ACLs',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Why KRBTGT Must Be Rotated TWICE After Compromise">
                  Active Directory keeps both the current and <strong>previous</strong> <code>KRBTGT</code> key version (`kvno N` and `kvno N-1`) so in-flight TGTs do not instantly break across replicating Domain Controllers. Rotating <code>KRBTGT</code> once leaves the attacker-known key still valid in <code>N-1</code>; you must rotate once, wait for full AD replication plus max TGT lifetime (~10–24h), and rotate a <strong>second time</strong> to purge the compromised key completely.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also the <strong>Protected Users</strong> security group in Active Directory: members cannot use NTLM, DES, or RC4, cannot delegate via Unconstrained or Constrained Delegation, and have TGT lifetimes capped at 4 hours—dramatically shrinking Pass-the-Ticket and Kerberoasting exposure for Tier-0/Tier-1 operators.
              </p>
            </>
          ),
        },
        {
          id: 'adcs-esc1-esc8-and-ad-tiering',
          title: 'AD CS ESC1 / ESC8 & Active Directory Tiering Graphs',
          subtitle: 'Why misconfigured enterprise PKI templates and flat admin logons bypass every password policy',
          tag: '9.1 · Internals · AD CS & Tiering',
          fragments: 1,
          takeaway:
            'AD CS templates permitting enrollee-supplied SANs (ESC1) or HTTP NTLM relay (ESC8) mint Domain Admin certificates via PKINIT—making AD CS a Tier-0 asset requiring strict Tiering isolation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <AdTieringModelSvg />
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">AD CS ESC1 (SAN Forgery)</div>
                    <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>
                      When a certificate template enables <code>CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT</code>, grants enrollment to Domain Users, and allows the <code>Client Authentication</code> EKU without Manager Approval, any user requests a cert with <code>SAN=Administrator</code> and presents it to Kerberos <code>PKINIT</code> to obtain a Domain Admin TGT!
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">AD CS ESC8 (HTTP NTLM Relay)</div>
                    <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Default AD CS Web Enrollment (<code>/certsrv/</code>) accepts NTLM over HTTP without Extended Protection for Authentication (<strong>EPA</strong>). Coercing a Domain Controller to authenticate over SMB/HTTP lets an attacker relay that NTLM auth to <code>/certsrv/</code> and enroll a DC machine certificate for instant DCSync!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                SpecterOps&apos;s 2021 <em>Certified Pre-Owned</em> research showed that Enterprise Certificate Authorities had silently become the fastest path to Domain Admin because defenders protected Domain Controllers while leaving PKI templates and Web Enrollment servers unhardened.
              </p>
              <p>
                Modern AD hardening treats Domain Controllers, AD CS, Identity Sync agents (Entra Connect / Okta), and Privileged Access Management (PAM) vaults uniformly as <strong>Tier 0</strong>, enforcing GPO logon restrictions so Tier-0 credentials never touch Tier-1 servers or Tier-2 laptops.
              </p>
            </>
          ),
          references: [
            {
              label: 'Certified Pre-Owned: Abusing Active Directory Certificate Services',
              authors: 'W. Schroeder, L. Christensen',
              venue: 'SpecterOps Whitepaper / Black Hat USA',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-sec-9-1',
          title: 'Retrieval Check · Section 9.1',
          tag: 'Check · Section 9.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="During an Active Directory audit, you discover two issues: (1) a legacy monitoring account has a Service Principal Name (SPN) set and allows RC4-HMAC (etype 23), and (2) an AD CS certificate template used for VPN client auth has CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT enabled and permits enrollment by Domain Users without Manager Approval."
              prompt="Which pair of attack techniques do these two findings directly enable?"
              options={[
                {
                  id: 'a',
                  label: 'Kerberoasting (offline RC4 TGS cracking) and AD CS ESC1 (arbitrary SAN impersonation via PKINIT)',
                  detail: 'Both allow an unprivileged domain user to escalate without triggering repeated DC password lockouts',
                },
                {
                  id: 'b',
                  label: 'Golden Ticket forging and AD CS ESC8 NTLM relay',
                },
                {
                  id: 'c',
                  label: 'Pass-the-Ticket from LSASS and Unconstrained Delegation coercion',
                },
                {
                  id: 'd',
                  label: 'Silver Ticket replay and DNS cache poisoning',
                },
              ]}
              correctId="a"
              explanation="An account with an SPN and RC4 enabled allows any domain user to request an RC4-encrypted TGS-REP and crack the service password offline (Kerberoasting). A Client-Auth AD CS template with CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT enabled and open Domain User enrollment is the exact ESC1 condition allowing callers to specify SAN=Administrator and retrieve a Domain Admin TGT via PKINIT."
            />
          ),
          notes: (
            <p>
              Mitigate Issue 1 by migrating service accounts to <code>gMSA</code> + AES-256 only, and mitigate Issue 2 by disabling <code>ENROLLEE_SUPPLIES_SUBJECT</code> (binding SAN to the caller&apos;s AD UPN) and requiring Manager Approval / strict Tier-0 template ACLs.
            </p>
          ),
        },
      ],
    },
  ],
};
