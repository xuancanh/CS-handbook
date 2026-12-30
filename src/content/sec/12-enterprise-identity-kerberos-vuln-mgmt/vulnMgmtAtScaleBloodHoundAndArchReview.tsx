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

export const vulnMgmtAtScaleBloodHoundAndArchReviewTopic: Topic = {
  id: 'vuln-mgmt-at-scale-bloodhound-and-arch-review',
  number: '9.3',
  title: 'Vulnerability Management at Scale (EPSS + KEV), BloodHound Audits & Architecture Review',
  summary:
    'Replace raw CVSS patching fatigue with CISA KEV + EPSS v3 + reachability risk prioritization, audit Active Directory chokepoints with BloodHound, and run effective Security Architecture Review cadences.',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Triage Efficiency: % of CVEs Requiring Immediate SLA Action Across Signals"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Raw CVSS >= 7.0 (High + Critical)',
                      sublabel: 'Flags ~55% of all published CVEs regardless of exploitability or reachability',
                      value: 55,
                      displayValue: '55% of fleet CVEs (Alert Fatigue)',
                      tone: 'danger',
                    },
                    {
                      label: 'EPSS v3 >= 0.10 (10%+ 30-day Exploit Prob.)',
                      sublabel: 'FIRST.org ML score trained on live IDS/exploit feeds cuts volume >8x',
                      value: 6.5,
                      displayValue: '~6.5% of CVEs',
                      tone: 'warn',
                    },
                    {
                      label: 'EPSS >= 0.10 + Reachable in Prod Build',
                      sublabel: 'Filters out dead dependency code & unused container packages',
                      value: 2.2,
                      displayValue: '~2.2% of CVEs',
                      tone: 'accent',
                    },
                    {
                      label: 'CISA KEV (Confirmed Active Exploitation)',
                      sublabel: 'Mandatory P0/P1 emergency patch SLO (~1% of catalog)',
                      value: 1,
                      displayValue: '~1.0% (Immediate P0)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="CVSS measures theoretical severity IF exploited; EPSS measures probability of exploitation in the next 30 days; Reachability + Exposure measure whether an attacker can actually reach the vulnerable symbol."
                />
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Risk-Based Prioritization Decision Function</div>
                  <MathFormula
                    tex="\text{Priority} = f\bigl(\text{KEV} \in \{0,1\},\; P_{\text{EPSS}}(30\text{d}),\; \text{Reachable}(G_{\text{call}}),\; \text{Exposure}(\text{Internet / Tier 0})\bigr)"
                    display
                  />
                  <p style={{ fontSize: '0.8rem', margin: '0.35rem 0 0', color: 'var(--text-secondary)' }}>
                    <strong>Concrete Trap:</strong> Treating a <code>CVSS 9.8</code> in an unreachable dev-test dependency as higher priority than a <code>CVSS 7.5</code> on <strong>CISA KEV</strong> (`EPSS = 0.94`) exposed on your edge VPN or API gateway guarantees missed patches where breaches actually happen.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                FIRST.org&apos;s <strong>Exploit Prediction Scoring System (EPSS v3)</strong> outputs a calibrated probability <MathFormula tex="[0, 1]" /> that a CVE will be exploited in the wild within the next 30 days, based on exploit PoC availability, vendor/product telemetry, and active dark-web/IDS observations.
              </p>
              <p>
                Pairing <strong>KEV + EPSS + Reachability</strong> (e.g., via static SBOM/call-graph reachability or eBPF runtime loaded-library verification) turns vulnerability management from an adversarial &ldquo;please upgrade 800 libraries by Friday&rdquo; conflict into high-trust, risk-focused engineering SLOs.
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
          fragments: 1,
          takeaway:
            'BloodHound models AD and cloud identities as a directed privilege graph—revealing high-leverage chokepoints (GenericAll, WriteDacl, AD CS ESC1, HasSession) that collapse hundreds of attack paths at once.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="BloodHound Attack-Path Audit & Chokepoint Triage Workflow"
                  filename="bloodhound_audit.sql"
                  language="sql"
                  code={BLOODHOUND_CYPHER_AUDIT}
                  steps={[
                    {
                      title: 'Map Shortest Paths from Tier-2 Users to Tier 0',
                      lines: [1, 2, 3, 4],
                      tag: 'Shortest Path',
                      explanation:
                        'Run SharpHound / AzureHound collectors on a scheduled read-only cadence and query shortest paths into Domain Admins or Enterprise Admins. Even a 5-hop chain (User -> CanRDP -> Server -> HasSession -> Admin -> GenericAll) takes seconds to automate.',
                    },
                    {
                      title: 'Audit AD CS Templates Inside the Same Identity Graph',
                      lines: [6, 7, 8, 9],
                      tag: 'PKI Edges',
                      explanation:
                        'Modern BloodHound ingests AD CS objects (CertTemplate, EnterpriseCA), surfacing ESC1/ESC8 enrollment edges alongside traditional group memberships and ACL rights.',
                    },
                    {
                      title: 'Prioritize Chokepoint Edges Instead of Leaf Nodes',
                      lines: [11, 12, 13, 14],
                      tag: 'Chokepoint Cut',
                      explanation:
                        'Rather than chasing 1,000 workstation anomalies, rank intermediate edges by how many distinct paths traverse them. Removing one stale WriteDacl or Tier-0 session on a Tier-1 server severs hundreds of Tier-0 paths immediately.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Graph-Based Exposure Management">
                  Defenders win when they stop viewing vulnerabilities and permissions as flat lists. Combining <strong>BloodHound</strong> (identity graph), <strong>SBOM + Reachability</strong> (code graph), and <strong>NetworkPolicy / Security Groups</strong> (network graph) lets Principal Security engineers pinpoint the exact 2% of edges where an adversary can chain an internet-exposed CVE directly into Tier-0 credentials.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how attackers think in graphs while legacy scanners output flat tables. Running BloodHound defensively every week (comparing new edges added via AD/Cloud IAM Terraform PRs) prevents silent privilege drift before an incident occurs.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                  If a P1 vulnerability cannot be patched within SLO due to a breaking ABI upgrade, never grant an indefinite waiver. Document a <strong>time-bounded risk exception</strong> (e.g., 30 days) paired with verifiable compensating controls (WAF rule, <code>seccomp-bpf</code> / <code>BPF LSM</code> block, network segmentation) and an automatic Jira/ticket escalation on expiry.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>VEX (Vulnerability Exploitability eXchange)</strong> documents pair cleanly with SBOMs (Chapter 10): when a scanner sees a vulnerable package inside your container, a machine-readable VEX statement records *why* it is `not_affected` (e.g., vulnerable code path is compiled out or unreachable), preserving auditability without forcing useless emergency upgrades.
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
            <p>
              Step through all four scenarios in Mode A (Kerberoasting + Unconstrained Delegation and hardened AD CS ESC1/ESC8) and Mode B (OIDC + Vault dynamic DB leases and KEV + EPSS + Reachability triage). Make your Step-0 prediction before revealing the evaluation!
            </p>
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
            <p>
              Combining <code>KEV + EPSS + Reachability</code> is the single highest-ROI change most enterprise vulnerability programs can make to cut noise while accelerating remediation of actively exploited flaws.
            </p>
          ),
        },
      ],
    },
  ],
};
