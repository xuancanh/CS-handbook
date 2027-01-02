import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function OfficeLoginOnRampSvg() {
  return (
    <svg
      viewBox="0 0 840 318"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Everyday company laptop login example: Alice signs in once at her laptop, receives a Ticket-Granting Ticket from the company ID Desk (KDC), exchanges it for separate Service Tickets to open Payroll and the Shared Printer, and maps to the three pillars of enterprise security"
    >
      <defs>
        <marker id="ol-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ol-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="302" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Everyday Example: Alice Logs Into Her Work Laptop ONCE at 9:00 AM
      </text>

      {/* Alice Laptop */}
      <rect x="26" y="54" width="178" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="115" y="77" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Alice&apos;s Laptop
      </text>
      <text x="115" y="96" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        alice@corp.local
      </text>
      <text x="115" y="116" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Types password once.
      </text>
      <text x="115" y="132" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Stores stamped passes
      </text>
      <text x="115" y="148" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        (never re-sends password)
      </text>

      {/* Arrow to KDC */}
      <line x1="204" y1="88" x2="294" y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ol-arr-acc)" />
      <text x="249" y="80" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Proof of ID
      </text>
      <line x1="294" y1="126" x2="204" y2="126" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ol-arr-ok)" />
      <text x="249" y="142" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. TGT (day pass)
      </text>

      {/* KDC */}
      <rect x="298" y="54" width="222" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="409" y="77" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Company ID Desk (KDC)
      </text>
      <text x="409" y="96" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        AS + TGS on Domain Controller
      </text>
      <rect x="314" y="108" width="190" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="409" y="125" textAnchor="middle" fontSize="8.7" fill="var(--text)">
        AS checks who Alice is (gives TGT)
      </text>
      <text x="409" y="140" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        TGS swaps TGT for door passes (ST)
      </text>

      {/* Arrows to Payroll & Printer */}
      <line x1="520" y1="84" x2="604" y2="84" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ol-arr-ok)" />
      <text x="562" y="76" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        3a. ST (Payroll)
      </text>
      <line x1="520" y1="132" x2="604" y2="132" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ol-arr-ok)" />
      <text x="562" y="148" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        3b. ST (Printer)
      </text>

      {/* Payroll */}
      <rect x="608" y="54" width="206" height="48" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="711" y="75" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Payroll Web App
      </text>
      <text x="711" y="92" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Opens with Payroll door pass
      </text>

      {/* Shared Printer */}
      <rect x="608" y="112" width="206" height="48" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="711" y="133" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Shared Office Printer
      </text>
      <text x="711" y="150" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Opens with Printer door pass
      </text>

      {/* Divider */}
      <line x1="26" y1="180" x2="814" y2="180" stroke="var(--border)" strokeWidth="1.2" />
      <text x="26" y="200" fontSize="10.6" fontWeight="700" fill="var(--text)">
        The 3 Pillars of Enterprise Security in Chapter 9
      </text>

      {/* Pillar 1 */}
      <rect x="26" y="212" width="250" height="84" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="42" y="233" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Pillar 1 · Kerberos &amp; AD (Sec 9.1)
      </text>
      <text x="42" y="252" fontSize="9.1" fill="var(--text)">
        Single sign-on tickets, internal PKI
      </text>
      <text x="42" y="268" fontSize="9.1" fill="var(--text-secondary)">
        certs, and keeping admin logins off
      </text>
      <text x="42" y="284" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        regular employee laptops (Tiering)
      </text>

      {/* Pillar 2 */}
      <rect x="295" y="212" width="250" height="84" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.3" />
      <text x="311" y="233" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Pillar 2 · Short-Lived Secrets (Sec 9.2)
      </text>
      <text x="311" y="252" fontSize="9.1" fill="var(--text)">
        Replace forever API keys &amp; DB passwords
      </text>
      <text x="311" y="268" fontSize="9.1" fill="var(--text-secondary)">
        with auto-expiring Vault leases, KMS
      </text>
      <text x="311" y="284" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        envelope keys, Passkeys &amp; SPIFFE
      </text>

      {/* Pillar 3 */}
      <rect x="564" y="212" width="250" height="84" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.3" />
      <text x="580" y="233" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        Pillar 3 · Risk-Based Vuln Mgmt (9.3)
      </text>
      <text x="580" y="252" fontSize="9.1" fill="var(--text)">
        Fix actively exploited bugs first using
      </text>
      <text x="580" y="268" fontSize="9.1" fill="var(--text-secondary)">
        KEV + EPSS + reachability, cut attack
      </text>
      <text x="580" y="284" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        paths (BloodHound), &amp; run SAR reviews
      </text>
    </svg>
  );
}

function KerberosTicketContentsSvg() {
  return (
    <svg
      viewBox="0 0 840 168"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Concrete contents of a Kerberos Ticket-Granting Ticket (TGT) sealed with K_krbtgt versus a Service Ticket (ST) sealed with K_service"
    >
      <rect x="10" y="6" width="820" height="156" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />

      {/* TGT Box */}
      <rect x="26" y="20" width="382" height="128" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="42" y="42" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Inside a TGT (Issued by AS · Day Pass for KDC)
      </text>
      <text x="42" y="60" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Outer plaintext: realm=CORP.LOCAL, kvno=4, exp=+10h
      </text>
      <rect x="42" y="70" width="350" height="64" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="54" y="88" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Sealed with K_krbtgt (AES-256) — client CANNOT read:
      </text>
      <text x="54" y="106" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        user=alice | session_key=K_c,tgs | flags=FORWARDABLE
      </text>
      <text x="54" y="122" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PAC: SID=S-1-5-...-1104, groups=[Finance, Users]
      </text>

      {/* Service Ticket Box */}
      <rect x="432" y="20" width="382" height="128" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="448" y="42" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Inside a Service Ticket / ST (Issued by TGS · Door Pass)
      </text>
      <text x="448" y="60" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Outer plaintext: sname=HTTP/payroll01, etype=18 (AES)
      </text>
      <rect x="448" y="70" width="350" height="64" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="460" y="88" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Sealed with K_service (payroll key) — verified offline:
      </text>
      <text x="460" y="106" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        user=alice | session_key=K_c,svc | exp=+10h
      </text>
      <text x="460" y="122" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PAC copy: SID=S-1-5-...-1104, groups=[Finance, Users]
      </text>
    </svg>
  );
}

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
      </defs>

      {/* Tier 0 */}
      <rect x="20" y="14" width="520" height="74" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="36" y="36" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Tier 0 · Identity Control Plane (Root of Trust)
      </text>
      <text x="36" y="54" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Domain Controllers (KRBTGT), AD CS Enterprise CAs, Entra/Okta Sync
      </text>
      <text x="36" y="72" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Admin ONLY from dedicated PAWs (clean admin laptops) · Never Tier 1/2!
      </text>

      {/* Tier 1 */}
      <rect x="20" y="108" width="520" height="74" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="36" y="130" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Tier 1 · Enterprise Servers &amp; Databases
      </text>
      <text x="36" y="148" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        App Servers, SQL Databases, CI Runners, File Shares
      </text>
      <text x="36" y="166" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Separate Tier-1 Admins · Protected Users group · No Unconstrained Deleg.
      </text>

      {/* Tier 2 */}
      <rect x="20" y="202" width="520" height="74" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="36" y="224" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Tier 2 · User Workstations &amp; Endpoints
      </text>
      <text x="36" y="242" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Employee Laptops, Browsers, Phishing / Malware Blast Zone
      </text>
      <text x="36" y="260" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LAPS unique local admin passwords · Helpdesk blocked from Tier 0 &amp; 1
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
    'Start from a plain-English office login example, trace Kerberos 5 AS/TGS/AP ticket trust boundaries, dissect Pass-the-Ticket, Kerberoasting, Golden/Silver Tickets, Delegation, and AD CS ESC1/ESC8, and enforce Active Directory Tier-0 isolation.',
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
          id: 'enterprise-id-onramp-office-login',
          title: 'Start Here: One Laptop Login, Three Enterprise Security Pillars',
          subtitle: 'Alice signs into her work laptop once to open payroll and a shared printer—introducing every core term in plain English',
          tag: '9.1 · On-Ramp · Plain-English Primer',
          fragments: 1,
          takeaway:
            'Enterprise security manages three connected jobs: proving identity safely across thousands of machines (Kerberos/AD), eliminating forever-lived secrets (Vault/KMS), and fixing real exploited bugs first (KEV/EPSS/BloodHound/SAR).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <OfficeLoginOnRampSvg />
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.65rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Identity &amp; Ticket Terms (Section 9.1)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      <li><strong>Kerberos:</strong> Single sign-on protocol using encrypted passes instead of re-sending passwords.</li>
                      <li><strong>KDC (Key Distribution Center):</strong> Central ID server holding user &amp; service keys (runs on AD Domain Controllers).</li>
                      <li><strong>AS (Authentication Service):</strong> First KDC check—verifies who Alice is and hands her a <strong>TGT</strong>.</li>
                      <li><strong>TGS (Ticket-Granting Service):</strong> Second KDC check—trades Alice&apos;s TGT for a target <strong>Service Ticket (ST)</strong>.</li>
                      <li><strong>TGT (Ticket-Granting Ticket):</strong> Your 10-hour building day pass; only the KDC can open it.</li>
                      <li><strong>Service Ticket (ST):</strong> A single-room door pass (e.g., Payroll only); only that server can open it.</li>
                      <li><strong>Active Directory (AD):</strong> Microsoft&apos;s company directory storing users, computers, groups, and security rules.</li>
                      <li><strong>NTLM:</strong> Older legacy Windows login method using password hashes (easy to relay if left enabled).</li>
                      <li><strong>AD CS (AD Certificate Services):</strong> Internal company certificate authority that issues login/TLS certificates.</li>
                    </ul>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Secrets &amp; Vuln Mgmt Terms (Sections 9.2–9.3)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      <li><strong>Vault / KMS:</strong> Tools that hand out temporary auto-expiring passwords (Vault) and wrap encryption keys (KMS).</li>
                      <li><strong>CVSS:</strong> 0–10 score rating how bad a bug <em>could</em> be if exploited—ignores whether hackers actually use it.</li>
                      <li><strong>EPSS:</strong> 0–1 probability predicting the chance a bug gets exploited in the wild within the next 30 days.</li>
                      <li><strong>CISA KEV:</strong> Official US government list of bugs <em>already confirmed</em> as actively exploited by attackers.</li>
                      <li><strong>BloodHound:</strong> Graph tool mapping who can log into or modify whom across AD/cloud to find hidden paths to admin.</li>
                      <li><strong>SAR (Security Architecture Review):</strong> Design-time security check run <em>before</em> teams ship risky features or identity changes.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before diving into cryptographic equations or attack names, picture an ordinary morning at work. Alice turns on her company laptop and types her password <strong>once</strong>. She does not want to re-type her password every time she opens the Payroll app, reads a shared folder, or prints a PDF—and the company definitely does not want every app server storing or receiving Alice&apos;s password.
              </p>
              <p>
                Look at the top half of the diagram. Instead of sending her password to Payroll or the Printer, Alice&apos;s laptop visits the company ID Desk—called the <strong>KDC (Key Distribution Center)</strong>. Step 1: the KDC&apos;s front desk (<strong>AS</strong>, Authentication Service) verifies Alice knows her password and returns Step 2: a stamped day pass called a <strong>TGT (Ticket-Granting Ticket)</strong>. Step 3a and 3b: whenever Alice wants to open Payroll or print a page, her laptop shows that TGT to the KDC&apos;s ticket window (<strong>TGS</strong>, Ticket-Granting Service) and receives a separate room-specific <strong>Service Ticket (ST)</strong>.
              </p>
              <p>
                Now look at the three colored boxes along the bottom. They map out the entire chapter: <strong>Pillar 1 (Section 9.1)</strong> secures company logins, tickets, certificates, and admin isolation inside Active Directory. <strong>Pillar 2 (Section 9.2)</strong> eliminates long-lived hardcoded passwords and API keys using Vault dynamic leases, KMS envelope encryption, Passkeys, and SPIFFE/OIDC workload identity. <strong>Pillar 3 (Section 9.3)</strong> stops teams from drowning in thousands of scanner alerts by combining CISA KEV, EPSS, reachability, BloodHound graph audits, and Security Architecture Reviews (SAR).
              </p>
              <p>
                Advance to the second step on this slide to skim the plain-English glossary card. Every acronym in this chapter—from Kerberos and NTLM to AD CS, EPSS, and SAR—is defined right here so you never have to leave the page to look up jargon.
              </p>
            </>
          ),
        },
        {
          id: 'fleet-identity-and-kerberos-5',
          title: 'Fleet Identity vs. Static Secrets & Kerberos 5 (RFC 4120) Flow',
          subtitle: 'Symmetric-key ticket brokering eliminates sending passwords to every application server',
          tag: '9.1 · Concept & Internals · Kerberos 5',
          fragments: 2,
          takeaway:
            'Kerberos 5 separates authentication (AS issuing a KRBTGT-sealed TGT) from authorization (TGS issuing a service-key-sealed Service Ticket), avoiding password replay across fleet servers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="Kerberos 5 (RFC 4120) Three-Legged Ticket Exchange (AS -> TGS -> AP)"
                  actors={[
                    { id: 'client', label: 'Workstation', sublabel: 'Principal alice' },
                    { id: 'kdc', label: 'KDC (AS + TGS)', sublabel: 'Domain Controller' },
                    { id: 'svc', label: 'Target Service', sublabel: 'SPN: HTTP/payroll01' },
                  ]}
                  steps={[
                    {
                      from: 'client',
                      to: 'kdc',
                      label: '1. AS-REQ (timestamp encrypted with K_user = K_alice)',
                      detail: 'Proves Alice knows her password-derived AES-256 key (K_user) without sending the plaintext password on the wire.',
                    },
                    {
                      from: 'kdc',
                      to: 'client',
                      label: '2. AS-REP -> K_c,tgs + TGT = Enc(K_krbtgt, PAC + K_c,tgs)',
                      detail: 'KDC sends Alice session key K_c,tgs (wrapped with K_user) plus a TGT sealed with the domain master key K_krbtgt.',
                      kind: 'return',
                    },
                    {
                      from: 'client',
                      to: 'kdc',
                      label: '3. TGS-REQ (TGT + Authenticator[K_c,tgs] + SPN HTTP/payroll01)',
                      detail: 'Client proves it owns K_c,tgs and asks the TGS window for a ticket specifically for HTTP/payroll01.',
                    },
                    {
                      from: 'kdc',
                      to: 'client',
                      label: '4. TGS-REP -> K_c,svc + ST = Enc(K_service, PAC + K_c,svc)',
                      detail: 'KDC opens TGT with K_krbtgt, copies Alice’s PAC groups, and seals the Service Ticket (ST) strictly with payroll01’s key (K_service).',
                      kind: 'return',
                    },
                    {
                      from: 'client',
                      to: 'svc',
                      label: '5. AP-REQ (ST + Authenticator[K_c,svc])',
                      detail: 'Payroll decrypts ST offline using K_service and checks Alice’s Authenticator—no KDC round-trip needed!',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <KerberosTicketContentsSvg />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Cryptographic Trust Boundaries in Kerberos">
                  Notice the two high-value keys in every Kerberos realm: <strong><code>K_service</code></strong> (the target service account&apos;s AES key/hash) protects Service Tickets for that single server, whereas <strong><code>K_krbtgt</code></strong> signs <em>every</em> TGT in the entire domain. Whoever steals <code>K_krbtgt</code> can mint fake Domain Admin identities offline without touching a password.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did large enterprises invent Kerberos instead of keeping local passwords or static SSH keys on 50,000 servers? Copying passwords everywhere creates unrevocable sprawl: if one employee leaves, rotating secrets across thousands of machines is nearly impossible. Kerberos solves this with a single trusted KDC and short-lived (typically 10-hour) symmetric-key tickets.
              </p>
              <p>
                Walk through the 5 numbered arrows in the sequence diagram one by one. In <strong>Step 1 (<code>AS-REQ</code>)</strong>, Alice&apos;s laptop encrypts the current timestamp using <code>K_user</code> (a key mathematically derived from Alice&apos;s password). That proves she knows the password while never sending the password itself—and the timestamp stops attackers from replaying an old captured login message. In <strong>Step 2 (<code>AS-REP</code>)</strong>, the KDC verifies that timestamp and sends back two things: a temporary session key <code>K_c,tgs</code> (for talking to the TGS) and the <strong>TGT</strong> sealed under <code>K_krbtgt</code>.
              </p>
              <p>
                In <strong>Step 3 (<code>TGS-REQ</code>)</strong>, Alice asks for a specific service by its <strong>SPN (Service Principal Name)</strong>, such as <code>HTTP/payroll01</code>, attaching her TGT and an <em>Authenticator</em> (fresh timestamp encrypted with <code>K_c,tgs</code>). In <strong>Step 4 (<code>TGS-REP</code>)</strong>, the KDC opens the TGT using <code>K_krbtgt</code>, copies Alice&apos;s group memberships (the <strong>PAC</strong>, Privilege Attribute Certificate), and seals a brand-new <strong>Service Ticket (ST)</strong> using <code>K_service</code>. Finally, in <strong>Step 5 (<code>AP-REQ</code>)</strong>, Payroll decrypts the ST <em>offline</em> with its own <code>K_service</code>—no callback to the Domain Controller required!
              </p>
              <p>
                Look at the ticket-contents diagram in step 2. The key insight is what Alice&apos;s laptop <em>cannot</em> read or edit: the inner blob of the TGT is locked with <code>K_krbtgt</code>, and the inner blob of the Service Ticket is locked with <code>K_service</code>. That design is fast and clean—until an attacker steals one of those keys, forces weak encryption, or replays a cached ticket from RAM, which we trace next.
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
          fragments: 2,
          takeaway:
            'Every Kerberos attack targets a specific cryptographic boundary: cached tickets (PtT), weak SPN keys (Kerberoasting), stolen service keys (Silver), KRBTGT (Golden), or forwarded TGTs (Delegation).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Kerberos Exploitation Taxonomy & Worked Cryptographic Root Cause"
                  columns={['Attack Primitive', 'Target Secret / Mechanism', 'Primary Engineering Defense']}
                  steps={[
                    {
                      label: 'Pass-the-Ticket (PtT)',
                      status: 'fault',
                      summary: 'Attacker steals an already-issued TGT or ST from Windows LSASS memory (or Linux /tmp/krb5cc_*) and injects it into their own session.',
                      state: {
                        'Worked Trace': 'Dump alice.tgt + K_c,tgs from laptop RAM -> inject -> access shares as Alice',
                        'Crypto Broken?': 'No — simply replays a valid bearer ticket + session key',
                        'Defense': 'AD Tiering + Credential Guard (VBS isolates LSASS) + Protected Users',
                      },
                    },
                    {
                      label: 'Kerberoasting',
                      status: 'fault',
                      summary: 'Any low-privilege domain user requests a TGS-REP for any SPN (e.g., MSSQLSvc/db01) and cracks Enc(K_service, ...) offline.',
                      state: {
                        'Worked Trace': 'Ask KDC for MSSQLSvc/db01 ticket -> RC4 etype 23 -> crack "Summer2024!" offline',
                        'Crypto Broken?': 'Offline brute-force of weak K_service with ZERO lockout alerts on DC',
                        'Defense': 'Migrate to gMSA (240-byte auto-rotated random keys) + disable RC4; AES-256 only',
                      },
                    },
                    {
                      label: 'Silver vs. Golden Ticket',
                      status: 'fault',
                      summary: 'Stolen K_service forges a Service Ticket (Silver, 1 host); stolen K_krbtgt forges a TGT (Golden, entire domain as fake Admin).',
                      state: {
                        'Worked Trace': 'Silver: mint ST for CIFS/files01 offline | Golden: mint TGT with DA SID 512',
                        'Detection': 'Silver skips TGS-REQ (PAC validation catches it); Golden signs its own PAC',
                        'Defense': 'Silver: rotate svc key | Golden: rotate KRBTGT TWICE (>10h apart)',
                      },
                    },
                    {
                      label: 'Delegation Abuse',
                      status: 'fault',
                      summary: 'Abuses AD settings that let a server act on behalf of a connecting user (often chained with PrinterBug/PetitPotam coercion).',
                      state: {
                        'Worked Trace': 'Coerce DC to auth to compromised host -> steal DC TGT -> DCSync all hashes',
                        'Root Cause': 'Unconstrained flag OR writable KCD / RBCD delegation ACLs',
                        'Defense': 'Ban Unconstrained Delegation; audit S4U2Proxy & RBCD write ACLs',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.65rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Delegation Flavors: Unconstrained vs. Constrained vs. RBCD</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      <li><strong>Unconstrained Delegation:</strong> KDC drops the caller&apos;s full <code>TGT</code> into the server&apos;s RAM so it can impersonate that user <em>anywhere</em>. Compromise the server = steal every visitor&apos;s TGT!</li>
                      <li><strong>Constrained Delegation (KCD / S4U2Proxy):</strong> Restricts a service to impersonate users <em>only</em> to an explicit allowlist of target SPNs (safer, but still dangerous if it lists Domain Controllers).</li>
                      <li><strong>RBCD (Resource-Based Constrained Delegation):</strong> Flips control to the target server&apos;s own <code>msDS-AllowedToActOnBehalfOfOtherIdentity</code> ACL. If an attacker can edit that ACL, they grant themselves impersonation rights onto that server!</li>
                    </ul>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Worked Trace: Double KRBTGT Rotation</div>
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      <li><strong>Before breach fix:</strong> AD trusts <code>kvno N</code> (stolen!) and <code>N-1</code>.</li>
                      <li><strong>Rotation #1:</strong> AD mints <code>kvno N+1</code>, keeps stolen <code>N</code> as previous key so active tickets don&apos;t instantly break.</li>
                      <li><strong>Wait &gt;10–24h:</strong> Replication finishes and old legitimate tickets age out.</li>
                      <li><strong>Rotation #2:</strong> AD mints <code>kvno N+2</code> and moves <code>N+1</code> to previous—<strong>evicting stolen key <code>N</code> forever!</strong></li>
                    </ol>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Why KRBTGT Must Be Rotated TWICE After Compromise">
                  Active Directory always keeps both the current and <strong>previous</strong> <code>KRBTGT</code> key version (<code>kvno N</code> and <code>kvno N-1</code>) so in-flight TGTs do not instantly break across replicating Domain Controllers. Rotating <code>KRBTGT</code> only once leaves the attacker-known key still accepted in slot <code>N-1</code>—meaning their forged Golden Tickets keep working!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Now that you know which two keys lock every Kerberos ticket (<code>K_krbtgt</code> and <code>K_service</code>), every classic Active Directory attack becomes easy to remember—each one targets one specific weak link. Walk through the four rows of the table above in order.
              </p>
              <p>
                <strong>Row 1 (Pass-the-Ticket):</strong> No cryptography is broken at all! Because Alice&apos;s laptop caches her active TGT and session key in Windows <code>LSASS</code> memory (or <code>/tmp/krb5cc_*</code> on Linux), malware with local admin privileges simply copies that ticket out and pastes it into the attacker&apos;s session. <strong>Row 2 (Kerberoasting):</strong> Any normal domain account is allowed to ask the KDC for a Service Ticket for any SPN (Service Principal Name, such as a SQL database). If the service account uses a human-chosen password and permits legacy <code>RC4-HMAC</code> (etype 23), the attacker saves the ticket and runs offline password-guessing tools at millions of guesses per second with zero failed-login alerts.
              </p>
              <p>
                <strong>Row 3 (Silver vs. Golden Ticket):</strong> If an attacker actually steals <code>K_service</code>, they can mint a <em>Silver Ticket</em> offline for that single server—skipping the KDC&apos;s TGS step entirely. If they steal <code>K_krbtgt</code>, they can mint a <em>Golden Ticket</em> claiming to be in Domain Admins (SID 512) and authenticate anywhere in the domain. <strong>Row 4 (Delegation Abuse):</strong> Review the comparison card in step 2. <em>Unconstrained Delegation</em> is the worst offender because it literally copies connecting users&apos; full TGTs into the server&apos;s memory. <em>Constrained Delegation (KCD)</em> limits the server to an allowlist of SPNs, while <em>Resource-Based Constrained Delegation (RBCD)</em> lets the target server specify which account may impersonate users to it—creating a sneaky ACL privilege-escalation bug if low-privileged users can write that attribute.
              </p>
              <p>
                Finally, look at the 4-step double <code>KRBTGT</code> rotation trace. Because Active Directory keeps the last two key versions alive for smooth replication across Domain Controllers, a single reset leaves the attacker&apos;s stolen key valid in the backup slot. Waiting past max TGT lifetime (typically 10–24 hours) and rotating a second time permanently pushes the compromised key out of memory. Also enable the <strong>Protected Users</strong> AD security group for admins: it bans NTLM/DES/RC4, blocks delegation, and caps TGT lifetime at 4 hours.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                    <div className="panel-box-title">AD CS ESC1 (SAN Forgery Trace)</div>
                    <p style={{ fontSize: '0.78rem', margin: '0 0 0.35rem', color: 'var(--text-secondary)' }}>
                      <strong>What breaks:</strong> A certificate template enables <code>CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT</code>, allows <code>Client Authentication</code> EKU, and grants Domain Users enrollment with no Manager Approval.
                    </p>
                    <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text)' }}>
                      <strong>Trace:</strong> 1. Low-priv Alice submits CSR with <code>SAN=Administrator</code> → 2. CA signs it without checking → 3. Alice sends cert via Kerberos <code>PKINIT</code> (certificate-based login) → 4. KDC hands Alice a <strong>Domain Admin TGT!</strong>
                    </p>
                    <p style={{ fontSize: '0.75rem', margin: '0.35rem 0 0', color: 'var(--ok)' }}>
                      <strong>Fix:</strong> Bind SAN strictly to AD UPN, require Manager Approval, restrict ACLs.
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">AD CS ESC8 (NTLM Relay Trace)</div>
                    <p style={{ fontSize: '0.78rem', margin: '0 0 0.35rem', color: 'var(--text-secondary)' }}>
                      <strong>What breaks:</strong> AD CS Web Enrollment (<code>/certsrv/</code>) accepts legacy <code>NTLM</code> over HTTP without <strong>EPA</strong> (Extended Protection for Authentication, which binds auth to the TLS tunnel).
                    </p>
                    <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text)' }}>
                      <strong>Trace:</strong> 1. Attacker coerces Domain Controller (e.g., PetitPotam) to auth → 2. Relays DC&apos;s NTLM handshake to <code>/certsrv/</code> → 3. Enrolls a <strong>DC machine certificate</strong> → 4. Runs <strong>DCSync</strong> to dump every password hash!
                    </p>
                    <p style={{ fontSize: '0.75rem', margin: '0.35rem 0 0', color: 'var(--ok)' }}>
                      <strong>Fix:</strong> Disable HTTP Web Enrollment or enforce HTTPS + EPA + disable NTLM.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Many companies spend millions protecting passwords and Domain Controllers while overlooking two quieter highways straight to Domain Admin: <strong>flat admin logons</strong> and <strong>internal PKI (AD CS)</strong>.
              </p>
              <p>
                Start with the three-layer <strong>Active Directory Tiering</strong> diagram above. <strong>Tier 0</strong> is the root of trust: Domain Controllers (holding <code>KRBTGT</code>), AD CS Enterprise Certificate Authorities, and cloud identity sync servers (like Entra Connect or Okta AD Agents). <strong>Tier 1</strong> holds enterprise servers and databases. <strong>Tier 2</strong> holds everyday employee laptops where phishing links and malware first land. Now read the right-hand panel: if a Tier-0 admin uses their Domain Admin account to RDP into a Tier-2 laptop to fix a printer, their TGT or NTLM hash sits in that laptop&apos;s <code>LSASS</code> memory. Malware dumps it and immediately owns the entire company. GPO rules enforce the golden rule: Tier-0 admins log in <em>only</em> from hardened Privileged Access Workstations (<strong>PAWs</strong>) and are strictly blocked from logging onto Tier-1 or Tier-2 machines. Meanwhile, <strong>LAPS</strong> gives every laptop a unique local admin password so compromising one laptop doesn&apos;t unlock the whole floor.
              </p>
              <p>
                Now reveal step 2 to trace the two most famous AD CS misconfigurations from SpecterOps&apos;s <em>Certified Pre-Owned</em> research. Remember: Kerberos accepts X.509 certificates as proof of identity via <strong>PKINIT</strong>. In <strong>ESC1</strong>, a careless template lets the requester type any <strong>SAN (Subject Alternative Name)</strong>—like <code>Administrator</code>—into a certificate request used for <code>Client Authentication</code> (controlled by the template&apos;s Extended Key Usage, or <strong>EKU</strong>). The CA signs the fake identity, and the KDC trades it for a Domain Admin TGT. In <strong>ESC8</strong>, an attacker tricks a Domain Controller into authenticating over NTLM, relays that handshake to AD CS&apos;s unencrypted <code>/certsrv/</code> web page (lacking <strong>EPA</strong> TLS channel binding), receives a certificate impersonating the Domain Controller, and performs <strong>DCSync</strong>—asking AD to replicate every user&apos;s password hash straight to the attacker.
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
            <>
              <p>
                Match each clue directly to the cryptographic boundary it weakens. Clue (1) describes a user account with an SPN allowing legacy <code>RC4-HMAC</code> (etype 23). Any authenticated user can request a <code>TGS-REP</code> for that SPN and crack the weak password hash offline—that is the exact definition of <strong>Kerberoasting</strong>. Clue (2) describes a Client Authentication certificate template letting regular Domain Users supply their own Subject Alternative Name with no approval gate—that is <strong>AD CS ESC1</strong>, enabling arbitrary impersonation (such as <code>SAN=Administrator</code>) through Kerberos <code>PKINIT</code>.
              </p>
              <p>
                Why are the other options wrong? <strong>Option (b)</strong> requires stealing <code>K_krbtgt</code> (Golden Ticket) and exploiting an HTTP NTLM Web Enrollment endpoint without EPA (ESC8)—neither appears in the prompt. <strong>Option (c)</strong> requires stealing cached tickets from <code>LSASS</code> memory or finding a server marked <code>TRUSTED_FOR_DELEGATION</code>. <strong>Option (d)</strong> assumes an already-stolen service key (Silver Ticket) plus unrelated DNS spoofing. To fix Issue 1, move the monitoring account to a <code>gMSA</code> with AES-256 only; to fix Issue 2, disable <code>CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT</code> so the CA derives SAN strictly from AD, and enforce Manager Approval and tight Tier-0 template ACLs.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
