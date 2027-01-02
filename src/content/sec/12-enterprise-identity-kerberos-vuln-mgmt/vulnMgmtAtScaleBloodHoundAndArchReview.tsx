import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { KerberosVulnTriageLab } from './labs/KerberosVulnTriageLab';

const BLOODHOUND_CYPHER_AUDIT = `-- 1. BloodHound Neo4j Cypher: Find ALL shortest attack paths from Tier-2 Users to Domain Admins
MATCH p=shortestPath((u:User)-[*1..]->(g:Group))
WHERE g.name =~ '(?i).*DOMAIN ADMINS.*' AND u.enabled = true
RETURN p LIMIT 25;

-- 2. Identify AD CS ESC1 vulnerable templates (enrollee-supplied SAN + low-priv enrollment)
MATCH (n)-[r:Enroll|AllExtendedRights]->(t:CertTemplate)-[:PublishedTo]->(ca:EnterpriseCA)
WHERE t.enrolleesuppliessubject = true AND t.authenticationenabled = true
RETURN n.name, t.name, ca.name;

-- 3. Find Chokepoint Edges: Cutting 1 WriteDacl / GenericAll / CanRDP edge breaks dozens of paths
MATCH p=(s)-[:GenericAll|WriteDacl|ForceChangePassword|AddMember]->(t)
RETURN type(relationships(p)[0]) AS edge_type, t.name AS target, count(*) AS paths
ORDER BY paths DESC LIMIT 10;`;

function BloodHoundChokepointSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="BloodHound attack-path graph showing four Tier-2 users converging through a single Helpdesk_Grp and one red WriteDacl chokepoint edge onto Tier1_AppSrv, where an active Tier-0 Admin HasSession leads straight to Domain Admins"
    >
      <defs>
        <marker id="bh-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="bh-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="10" y="6" width="820" height="234" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="11.4" fontWeight="700" fill="var(--text)">
        BloodHound Identity Graph: Why Cutting ONE Chokepoint Beats Chasing 4 Endpoints
      </text>

      {/* 4 Tier-2 Users */}
      {[
        { label: 'Bob (Tier 2)', y: 46 },
        { label: 'Carol (Tier 2)', y: 84 },
        { label: 'Dan (Tier 2)', y: 122 },
        { label: 'Eve (Tier 2)', y: 160 },
      ].map((u) => (
        <g key={u.label}>
          <rect x="26" y={u.y} width="126" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          <text x="89" y={u.y + 18} textAnchor="middle" fontSize="8.9" fontWeight="650" fill="var(--text)">
            {u.label}
          </text>
          <line x1="152" y1={u.y + 14} x2="212" y2="117" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#bh-arr-muted)" />
        </g>
      ))}
      <text x="180" y="54" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MemberOf
      </text>

      {/* Helpdesk_Grp */}
      <rect x="216" y="92" width="132" height="50" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="282" y="114" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Helpdesk_Grp
      </text>
      <text x="282" y="130" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4 paths converge
      </text>

      {/* CHOKEPOINT EDGE */}
      <line x1="348" y1="117" x2="454" y2="117" stroke="var(--danger)" strokeWidth="3.2" strokeDasharray="6 3" markerEnd="url(#bh-arr-danger)" />
      <rect x="357" y="76" width="88" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="401" y="89" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CHOKEPOINT
      </text>
      <text x="401" y="101" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        WriteDacl
      </text>

      {/* Tier1_AppSrv */}
      <rect x="458" y="92" width="132" height="50" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="524" y="114" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Tier1_AppSrv
      </text>
      <text x="524" y="130" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cached DA session
      </text>

      {/* HasSession Edge */}
      <line x1="590" y1="117" x2="664" y2="117" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#bh-arr-danger)" />
      <text x="627" y="108" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        HasSession
      </text>

      {/* Domain Admins */}
      <rect x="668" y="92" width="146" height="50" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="741" y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Domain Admins
      </text>
      <text x="741" y="130" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Tier 0 Crown Jewel
      </text>

      {/* Bottom Takeaway */}
      <rect x="26" y="198" width="788" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="216" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--ok)">
        Cut the ONE stale WriteDacl edge (or block the Tier-0 HasSession) and ALL 4 attack paths collapse instantly!
      </text>
    </svg>
  );
}

export const vulnMgmtAtScaleBloodHoundAndArchReviewTopic: Topic = {
  id: 'vuln-mgmt-at-scale-bloodhound-and-arch-review',
  number: '9.3',
  title: 'Vulnerability Management at Scale (EPSS + KEV), BloodHound Audits & Architecture Review',
  summary:
    'Replace raw CVSS patching fatigue with CISA KEV + EPSS v3 + reachability risk prioritization (with a concrete 3-CVE comparison table), audit Active Directory chokepoints with BloodHound graphs, and run effective Security Architecture Review cadences.',
  status: 'ready',
  sections: [
    {
      id: 'epss-kev-bloodhound-and-sar-cadence',
      number: '9.3.1',
      title: 'EPSS + KEV + Reachability Prioritization, BloodHound & Security Architecture Review',
      depth: 'sota',
      summary:
        'Prioritize real-world vulnerability risk at scale, eliminate AD graph chokepoints via BloodHound, and institutionalize patching SLOs and Security Architecture Reviews.',
      prerequisites: ['9.1.1', '9.2.1'],
      terms: [
        'CVSS vs. EPSS v3',
        'CISA KEV Catalog',
        'Call-Graph Reachability',
        'BloodHound Attack-Path Graph',
        'Chokepoint Remediation',
        'Security Architecture Review (SAR)',
      ],
      slides: [
        {
          id: 'epss-kev-reachability-vs-cvss',
          title: 'Vulnerability Management at Scale: EPSS + CISA KEV + Reachability vs. CVSS Noise',
          subtitle: 'Why sorting 10,000 vulnerabilities by raw CVSS wastes engineering capacity on unexploited code',
          tag: '9.3 · SOTA · Risk-Based Vuln Mgmt',
          fragments: 1,
          takeaway:
            'Combining CISA KEV (confirmed active exploitation), EPSS v3 (30-day exploit probability), and code/network reachability shrinks urgent P0/P1 patching volume by ~85% while catching real attacks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Triage Efficiency: % of CVEs Requiring Immediate SLA Action Across Signals"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Raw CVSS >= 7.0 (High + Critical)',
                      sublabel: 'CVSS = theoretical severity IF exploited; flags ~55% of all CVEs regardless of real-world attacks',
                      value: 55,
                      displayValue: '55% of fleet CVEs (Alert Fatigue)',
                      tone: 'danger',
                    },
                    {
                      label: 'EPSS v3 >= 0.10 (10%+ 30-day Exploit Prob.)',
                      sublabel: 'EPSS = FIRST.org ML probability of exploitation in next 30 days; cuts noise >8x',
                      value: 6.5,
                      displayValue: '~6.5% of CVEs',
                      tone: 'warn',
                    },
                    {
                      label: 'EPSS >= 0.10 + Reachable in Prod Build',
                      sublabel: 'Call-graph reachability filters out dead dependency code & unused container packages',
                      value: 2.2,
                      displayValue: '~2.2% of CVEs',
                      tone: 'accent',
                    },
                    {
                      label: 'CISA KEV (Confirmed Active Exploitation)',
                      sublabel: 'KEV = official catalog of bugs actively exploited in the wild (~1% of catalog)',
                      value: 1,
                      displayValue: '~1.0% (Immediate P0)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="CVSS measures worst-case impact IF exploited; EPSS measures 30-day exploitation probability; Reachability + Exposure measure whether an attacker can actually invoke the vulnerable code."
                />
              </Fragment>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, overflowX: 'auto' }}>
                    <div className="panel-box-title">Concrete Triage Table: Comparing 3 Realistic CVEs</div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text-muted)' }}>
                          <th style={{ padding: '0.35rem 0.45rem' }}>CVE &amp; Component</th>
                          <th style={{ padding: '0.35rem 0.45rem' }}>CVSS</th>
                          <th style={{ padding: '0.35rem 0.45rem' }}>EPSS (30d)</th>
                          <th style={{ padding: '0.35rem 0.45rem' }}>CISA KEV</th>
                          <th style={{ padding: '0.35rem 0.45rem' }}>Reachable?</th>
                          <th style={{ padding: '0.35rem 0.45rem' }}>Assigned SLO</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '0.38rem 0.45rem', fontFamily: 'var(--font-mono)' }}>CVE-2024-0001 (XML test lib)</td>
                          <td style={{ padding: '0.38rem 0.45rem', color: 'var(--danger)', fontWeight: 700 }}>9.8</td>
                          <td style={{ padding: '0.38rem 0.45rem' }}>0.002 (0.2%)</td>
                          <td style={{ padding: '0.38rem 0.45rem' }}>No</td>
                          <td style={{ padding: '0.38rem 0.45rem' }}>No (test only)</td>
                          <td style={{ padding: '0.38rem 0.45rem', color: 'var(--ok)', fontWeight: 700 }}>P3 · Routine / VEX</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '0.38rem 0.45rem', fontFamily: 'var(--font-mono)' }}>CVE-2024-0002 (gRPC auth lib)</td>
                          <td style={{ padding: '0.38rem 0.45rem', color: 'var(--warn)', fontWeight: 700 }}>8.1</td>
                          <td style={{ padding: '0.38rem 0.45rem' }}>0.18 (18%)</td>
                          <td style={{ padding: '0.38rem 0.45rem' }}>No</td>
                          <td style={{ padding: '0.38rem 0.45rem' }}>Yes (internal)</td>
                          <td style={{ padding: '0.38rem 0.45rem', color: 'var(--accent)', fontWeight: 700 }}>P1 · 7–14 days</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.38rem 0.45rem', fontFamily: 'var(--font-mono)' }}>CVE-2024-0003 (Edge VPN HTTP)</td>
                          <td style={{ padding: '0.38rem 0.45rem', color: 'var(--warn)', fontWeight: 700 }}>7.5</td>
                          <td style={{ padding: '0.38rem 0.45rem', color: 'var(--danger)', fontWeight: 700 }}>0.94 (94%)</td>
                          <td style={{ padding: '0.38rem 0.45rem', color: 'var(--danger)', fontWeight: 700 }}>YES</td>
                          <td style={{ padding: '0.38rem 0.45rem' }}>Yes (internet)</td>
                          <td style={{ padding: '0.38rem 0.45rem', color: 'var(--danger)', fontWeight: 700 }}>P0 · &lt;= 48 hours!</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Risk-Based Prioritization Decision Function</div>
                    <MathFormula
                      tex="\text{Priority} = f\bigl(\text{KEV} \in \{0,1\},\; P_{\text{EPSS}}(30\text{d}),\; \text{Reachable}(G_{\text{call}}),\; \text{Exposure}(\text{Internet / Tier 0})\bigr)"
                      display
                    />
                    <p style={{ fontSize: '0.78rem', margin: '0.3rem 0 0', color: 'var(--text-secondary)' }}>
                      <strong>Concrete Trap:</strong> Sorting solely by CVSS patches <code>CVE-2024-0001</code> (<code>CVSS 9.8</code>, unreachable test helper) ahead of <code>CVE-2024-0003</code> (<code>CVSS 7.5</code>, <strong>CISA KEV</strong>, <code>EPSS = 0.94</code> on your edge VPN)—fixing theoretical risk while real attackers walk in the front door.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every big engineering organization hits the same wall: a container scanner reports 10,000 vulnerabilities, and half of them are marked &ldquo;High&rdquo; or &ldquo;Critical&rdquo; by <strong>CVSS</strong>. Why? Because CVSS measures theoretical impact <em>assuming</em> an attacker already found a way to trigger the bug—it ignores whether any real exploit exists or whether your app even calls the vulnerable function.
              </p>
              <p>
                Look at the horizontal bar chart from top to bottom. Sorting by raw <code>CVSS &gt;= 7.0</code> pages engineers on <strong>55%</strong> of all published CVEs—guaranteed alert fatigue. Adding FIRST.org&apos;s <strong>EPSS v3</strong> score (a machine-learning probability between 0 and 1 estimating the chance of real-world exploitation in the next 30 days) shrinks that list more than 8&times; down to ~6.5%. Adding <strong>call-graph reachability</strong> (checking whether production code actually imports/calls the buggy function, using an SBOM—a software ingredient list—or eBPF runtime tracing that observes which libraries load in Linux) cuts it again to ~2.2%. And <strong>CISA KEV</strong> (the official catalog of actively exploited vulnerabilities) pinpoints the ~1% requiring immediate emergency action.
              </p>
              <p>
                Now inspect the concrete 3-CVE comparison table in step 2. Read across each row: <code>CVE-2024-0001</code> looks scariest on paper (<code>CVSS 9.8</code>), yet it lives in an unused XML test helper with a 0.2% exploit chance—so it gets a routine P3 refresh (and a machine-readable VEX note explaining why it is unaffected). <code>CVE-2024-0002</code> is internal and reachable with an 18% exploit probability, earning a normal sprint P1 fix (7–14 days). Meanwhile, <code>CVE-2024-0003</code> has the <em>lowest</em> CVSS (<code>7.5</code>) of the three—yet it sits on the internet-facing VPN, is on CISA KEV, and has a 94% chance of active exploitation. It immediately jumps to <strong>P0 (&lt;= 48 hours)</strong>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Exploit Prediction Scoring System (EPSS) Model v3',
              authors: 'J. Jacobs, S. Romanosky, O. Suciu, B. Edwards, A. Sarabi',
              venue: 'FIRST.org Technical Specification',
              year: 2023,
            },
          ],
        },
        {
          id: 'bloodhound-attack-path-audits',
          title: 'Running BloodHound Attack-Path Audits & Chokepoint Remediation',
          subtitle: 'Graph-theoretic defense: cutting one toxic ACL edge breaks hundreds of Tier-0 escalation chains',
          tag: '9.3 · Production · BloodHound Audits',
          fragments: 2,
          takeaway:
            'BloodHound models AD and cloud identities as a directed privilege graph—revealing high-leverage chokepoints (GenericAll, WriteDacl, AD CS ESC1, HasSession) that collapse hundreds of attack paths at once.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <BloodHoundChokepointSvg />
              </Fragment>

              <Fragment index={1}>
                <CodeWalkthrough
                  title="BloodHound Audit Queries (Neo4j Cypher Syntax, Highlighted as SQL)"
                  filename="bloodhound_audit.sql"
                  language="sql"
                  code={BLOODHOUND_CYPHER_AUDIT}
                  steps={[
                    {
                      title: 'Map Shortest Paths from Tier-2 Users to Tier 0',
                      lines: [1, 2, 3, 4],
                      tag: 'Shortest Path',
                      explanation:
                        'SharpHound / AzureHound collect read-only identity edges so you can query shortest paths into Domain Admins—catching multi-hop chains like CanRDP -> Server -> HasSession -> Admin in seconds.',
                    },
                    {
                      title: 'Audit AD CS Templates Inside the Same Identity Graph',
                      lines: [6, 7, 8, 9],
                      tag: 'PKI Edges',
                      explanation:
                        'Modern BloodHound ingests AD CS objects (CertTemplate, EnterpriseCA), surfacing ESC1/ESC8 enrollment edges right alongside group memberships and ACL permissions.',
                    },
                    {
                      title: 'Prioritize Chokepoint Edges Instead of Leaf Nodes',
                      lines: [11, 12, 13, 14],
                      tag: 'Chokepoint Cut',
                      explanation:
                        'Edges like GenericAll (full control), WriteDacl (edit permissions), ForceChangePassword, and AddMember often funnel dozens of paths through one target. Remove that one edge first!',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Graph-Based Exposure Management">
                  Defenders win when they stop viewing vulnerabilities and permissions as flat lists. Combining <strong>BloodHound</strong> (identity graph), <strong>SBOM + Reachability</strong> (code graph), and <strong>NetworkPolicy / Security Groups</strong> (network graph) lets engineers pinpoint the exact 2% of edges where an internet-exposed CVE chains directly into Tier-0 credentials.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Attackers think in <strong>graphs</strong> (multi-hop chains of permissions), while old security scanners output flat spreadsheets. Start with the <strong>BloodHound diagram</strong> at the top. Bob, Carol, Dan, and Eve are ordinary Tier-2 employees. None of them is a Domain Admin individually—yet all four are members of <code>Helpdesk_Grp</code>. That group happens to have one leftover <code>WriteDacl</code> permission (the right to edit access permissions) on <code>Tier1_AppSrv</code>. Worse, a Domain Admin logged into that server, leaving an active <code>HasSession</code> edge straight to <code>Domain Admins</code>.
              </p>
              <p>
                That single dashed red <code>WriteDacl</code> arrow is a <strong>chokepoint</strong>: removing it (or enforcing AD Tiering so the Domain Admin never logs into <code>Tier1_AppSrv</code>) breaks <em>all four</em> paths to Tier 0 in one afternoon!
              </p>
              <p>
                Advance to step 2 to inspect three real <strong>Neo4j Cypher</strong> queries used in defensive BloodHound audits (highlighted with SQL colors here). Query 1 (lines 1–4) finds the shortest multi-hop paths from enabled users into Domain Admins. Query 2 (lines 6–9) pulls AD CS certificate templates into the exact same graph to expose ESC1 templates automatically. Query 3 (lines 11–14) ranks toxic ACL edges—<code>GenericAll</code> (full control over an object), <code>WriteDacl</code> (grant yourself rights), <code>ForceChangePassword</code> (reset a victim&apos;s password), and <code>AddMember</code> (join a privileged group)—by how many total attack paths pass through them, so your team always fixes the highest-leverage chokepoints first.
              </p>
            </>
          ),
        },
        {
          id: 'security-architecture-review-cadence-and-slos',
          title: 'Security Architecture Review (SAR) Cadence & Patching SLO Matrix',
          subtitle: 'Operationalizing risk-based governance across product launches, identity changes, and CVE response',
          tag: '9.3 · Production · SAR & Patching SLOs',
          fragments: 1,
          takeaway:
            'A mature Security Architecture Review (SAR) cadence gates high-risk changes at design time while binding production patching SLOs to KEV, EPSS, reachability, and asset exposure.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Production Patching SLO Matrix & Security Architecture Review (SAR) Cadence"
                  columns={['Tier / Gate', 'Trigger Criteria', 'Mandatory Action & SLO']}
                  steps={[
                    {
                      label: 'P0 · Emergency SLO',
                      status: 'fault',
                      summary: 'Confirmed active exploitation (CISA KEV) OR critical path on Internet-facing / Tier-0 assets.',
                      state: {
                        'Signal': 'CISA KEV = TRUE or EPSS >= 0.70 + Reachable + Internet/Tier-0',
                        'Patch / Mitigate SLO': '<= 48 hours (hotfix, virtual WAF/eBPF block, or isolate)',
                        'Verification': 'CI rescan + live runtime binary/SBOM attestation',
                      },
                    },
                    {
                      label: 'P1 · High-Risk SLO',
                      status: 'normal',
                      summary: 'Likely exploitable vulnerability in reachable production services or internal Tier-1 workloads.',
                      state: {
                        'Signal': 'EPSS >= 0.10 + Reachable in prod (internal or authenticated)',
                        'Patch / Mitigate SLO': '<= 7–14 days inside normal sprint release train',
                        'Verification': 'Automated PR bump + dependency lockfile verification',
                      },
                    },
                    {
                      label: 'P2/P3 · Hygiene & Exception',
                      status: 'ok',
                      summary: 'Unreachable code paths or near-zero exploitation likelihood handled via scheduled base-image refreshes.',
                      state: {
                        'Signal': 'EPSS < 0.05 or Unreachable function/symbol (VEX: not_affected)',
                        'Patch / Mitigate SLO': '<= 30–90 days routine rebuild (no midnight paging)',
                        'Verification': 'Publish VEX (Vulnerability Exploitability eXchange) attestation',
                      },
                    },
                    {
                      label: 'SAR Governance Cadence',
                      status: 'ok',
                      summary: 'Lightweight trigger-based Architecture Reviews prevent insecure identity or secrets designs from shipping.',
                      state: {
                        'Design Gate Triggers': 'New auth/federation, Tier-0/KMS access, external API, AI/MCP tool',
                        'Review Cadence': 'Async RFC check -> 45-min SAR threat model -> quarterly BloodHound audit',
                        'Exit Artifact': 'Signed threat model, Vault/OIDC spec, SLO owner & telemetry alerts',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Risk Acceptance Needs Time-Bounded Expiry + Compensating Controls">
                  If a P1 vulnerability cannot be patched within SLO due to a breaking ABI upgrade, never grant an indefinite waiver. Document a <strong>time-bounded risk exception</strong> (e.g., 30 days) paired with verifiable compensating controls (WAF rule, Linux <code>seccomp-bpf</code> / <code>BPF LSM</code> syscall/security-policy block, or network segmentation) and an automatic ticket escalation on expiry.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Tools like BloodHound and EPSS only change security outcomes when backed by clear team agreements: <strong>patching SLOs</strong> (Service-Level Objectives—agreed maximum response times) and a predictable <strong>SAR (Security Architecture Review)</strong> cadence.
              </p>
              <p>
                Walk through the four rows of the matrix above. <strong>P0 Emergency (&lt;= 48 hours)</strong> is reserved strictly for actively exploited CISA KEV bugs or reachable high-EPSS flaws on internet/Tier-0 boundaries, verified via CI rescan and runtime checks. <strong>P1 High-Risk (7–14 days)</strong> fits safely inside normal sprint planning so developers stop fighting surprise midnight hotfixes. <strong>P2/P3 Hygiene (30–90 days)</strong> handles unreachable or low-EPSS items via routine container rebuilds—paired with a <strong>VEX (Vulnerability Exploitability eXchange)</strong> note attached to your <strong>SBOM</strong> (Software Bill of Materials—a machine-readable list of every library shipped inside a build) explaining <em>why</em> a flagged package is <code>not_affected</code>.
              </p>
              <p>
                <strong>Row 4 (SAR Governance Cadence)</strong> shifts security left before code even exists. Instead of bottlenecking every tiny UI tweak, trigger a lightweight 45-minute threat-modeling review only when a design touches high-risk surfaces: new auth/federation flows, Tier-0/KMS access, external APIs, or AI/MCP tools. And as the callout notes in step 2, if a library upgrade breaks compatibility and needs extra time, issue a <em>time-bounded</em> waiver (e.g., 30 days) backed by a compensating control such as a WAF rule or Linux <code>seccomp-bpf</code> / <code>BPF LSM</code> sandbox rule blocking the dangerous action until the patch ships.
              </p>
            </>
          ),
        },
        {
          id: 'lab-kerberos-vuln-triage',
          title: 'Interactive POE Lab · Kerberos Attack Paths, Vault Leases & EPSS/KEV Triage',
          subtitle: 'Predict outcomes at Step 0 across AD ticket/PKI exploitation, secretless Vault leases, and CVE prioritization',
          tag: '9.3 · Interactive POE Lab',
          fragments: 0,
          visual: <KerberosVulnTriageLab />,
          notes: (
            <>
              <p>
                Use this lab in <strong>POE (Predict &rarr; Observe &rarr; Explain)</strong> order so the concepts stick permanently. At <strong>Step 0</strong>, read the scenario context and lock in a prediction <em>before</em> clicking Next!
              </p>
              <p>
                In <strong>Mode A (Kerberos &amp; AD CS Paths)</strong>, run Scenario 1 (<em>Kerberoast + Unconstrained</em>) and watch how an RC4-enabled SPN plus an Unconstrained Delegation server turns a normal user into a Domain Admin via LSASS ticket theft. Then switch to Scenario 2 (<em>AD CS ESC1 Hardened</em>) and observe how disabling enrollee-supplied SANs and enabling EPA/HTTPS neutralizes both ESC1 and ESC8.
              </p>
              <p>
                In <strong>Mode B (Vault Leases &amp; EPSS/KEV)</strong>, step through Scenario 3 to trace an OIDC-to-Vault 15-minute dynamic database role where leaked CI logs expire harmlessly. Finish with Scenario 4 to compare naive CVSS sorting against KEV + EPSS + reachability triage and verify why the <code>CVSS 7.5</code> internet-exposed bug must jump straight to a 48-hour P0 SLO.
              </p>
            </>
          ),
        },
        {
          id: 'check-sec-9-3',
          title: 'Retrieval Check · Section 9.3',
          tag: 'Check · Section 9.3',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Your security team faces 1,200 open CVEs with CVSS >= 7.0. CVE-X has CVSS 9.8, EPSS 0.002, and resides in an unreachable XML test helper. CVE-Y has CVSS 7.5, is listed in CISA KEV with EPSS 0.94, and is reachable on an internet-facing ingress service."
              prompt="How should a risk-based vulnerability management program assign patching SLOs?"
              options={[
                {
                  id: 'a',
                  label: 'Patch CVE-X first because CVSS 9.8 is strictly higher than CVSS 7.5',
                },
                {
                  id: 'b',
                  label: 'Assign CVE-Y an immediate P0 emergency SLO (<=48h) via KEV + high EPSS + reachability, and handle CVE-X in routine hygiene / VEX backlog',
                  detail: 'Active exploitation + external reachability dominates theoretical CVSS severity',
                },
                {
                  id: 'c',
                  label: 'Ignore both CVEs because neither has a CVSS 10.0 score',
                },
                {
                  id: 'd',
                  label: 'Block all CVE-X builds in CI immediately while delaying CVE-Y for 90 days',
                },
              ]}
              correctId="b"
              explanation="CVSS measures worst-case impact assuming exploitation, ignoring real-world likelihood and reachability. Because CVE-Y is actively exploited in the wild (CISA KEV, EPSS 0.94) on a reachable internet ingress boundary, it poses immediate breach risk and warrants an emergency <=48h SLO, whereas unreachable CVE-X (0.2% 30-day exploit probability) belongs in routine maintenance."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option (b)</strong> applies the exact risk-based decision function from Section 9.3: combine active exploitation evidence (<strong>CISA KEV</strong>), 30-day exploit probability (<strong>EPSS</strong>), and real-world <strong>reachability/exposure</strong>. <code>CVE-Y</code> is actively exploited (<code>EPSS = 0.94</code>, 94%) and directly exposed on the internet ingress boundary, so it demands a P0 emergency SLO (&lt;= 48 hours). Meanwhile, <code>CVE-X</code> has only a 0.2% exploit chance and lives inside unreachable test code, so documenting a VEX <code>not_affected</code> statement and handling it during routine maintenance protects engineering focus.
              </p>
              <p>
                Why do the other choices fail? <strong>Option (a)</strong> falls into the raw CVSS trap—chasing worst-case theoretical severity while leaving an actively exploited front door open. <strong>Option (c)</strong> is reckless: most real breaches exploit CVEs scored between 7.0 and 9.0, not just 10.0. <strong>Option (d)</strong> is backwards, breaking developer builds over dead test code while delaying an active internet-facing breach vector for three months.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
