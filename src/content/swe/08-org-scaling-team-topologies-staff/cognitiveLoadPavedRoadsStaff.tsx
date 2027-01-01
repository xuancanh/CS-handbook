import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, StateTrace } from '@/primitives';

function CognitiveLoadSplitSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Overloaded Squad vs Paved-Road Protected Squad across Intrinsic, Extraneous, and Germane Cognitive Load"
    >
      {/* Top: Overloaded */}
      <text x="20" y="28" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Before Golden Path: Cognitive Overload (Extraneous Toil Crowds Out Business Thinking)
      </text>
      <rect x="20" y="38" width="230" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="135" y="57" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
        Intrinsic (30%)
      </text>
      <text x="135" y="72" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Checkout domain rules
      </text>

      <rect x="254" y="38" width="466" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="487" y="57" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">
        Extraneous Load (62% — OVERLOAD!)
      </text>
      <text x="487" y="72" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Hand-rolled Terraform, flaky CI, custom TLS, 9-step deploy runbooks
      </text>

      <rect x="724" y="38" width="76" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="762" y="57" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        8%
      </text>
      <text x="762" y="72" textAnchor="middle" fontSize="6.8" fill="var(--text-muted)">
        Germane
      </text>

      {/* Bottom: Protected */}
      <text x="20" y="122" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        After Platform Paved Road: Protected Team Cognitive Load (Max Germane Bandwidth)
      </text>
      <rect x="20" y="132" width="230" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="135" y="151" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
        Intrinsic (30%)
      </text>
      <text x="135" y="166" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Checkout domain rules
      </text>

      <rect x="254" y="132" width="140" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="324" y="151" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        Extraneous (18%)
      </text>
      <text x="324" y="166" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        1-click IDP + SDK
      </text>

      <rect x="398" y="132" width="402" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="599" y="151" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Germane Cognitive Capacity (52% Freed!)
      </text>
      <text x="599" y="166" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Deep product architecture, reliability tuning, domain modeling
      </text>

      <text x="410" y="204" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Team Capacity Budget = Intrinsic + Extraneous + Germane &lt;= 100% (Protect Germane!)
      </text>
    </svg>
  );
}

export const cognitiveLoadPavedRoadsStaffTopic: Topic = {
  id: 'cognitive-load-paved-roads-staff',
  number: '8.2',
  title: 'Team Cognitive Load, Golden Paths & Staff+ Leadership',
  summary:
    'Protect Stream-Aligned teams by shrinking Extraneous cognitive load, build voluntary Golden Paths ("Paved Roads") instead of ivory-tower mandates, and master Will Larson’s four Staff+ leadership archetypes.',
  status: 'ready',
  sections: [
    {
      id: 'cognitive-load-and-golden-paths',
      number: '8.2.1',
      title: 'Internals: Cognitive Load Theory & Golden Paths ("Paved Roads")',
      depth: 'internals',
      summary:
        'Separate Intrinsic, Extraneous, and Germane team cognitive load, and design Paved Roads that win adoption through lower developer friction rather than Architecture Review Board coercion.',
      prerequisites: ['Section 8.1.2 (Team Topologies)'],
      terms: ['cognitive load', 'intrinsic load', 'extraneous load', 'germane load', 'Golden Path', 'Paved Road', 'escape hatch'],
      slides: [
        {
          id: 'sweller-cognitive-load-teams',
          title: 'Protecting Team Cognitive Load (Intrinsic vs. Extraneous vs. Germane)',
          subtitle: 'Human working memory is fixed; every undocumented bash script steals brainpower from core domain engineering.',
          tag: 'Cognitive Limits',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CognitiveLoadSplitSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Intrinsic Load
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', lineHeight: 1.5 }}>
                    Essential domain complexity (e.g., double-entry ledger invariants, tax rules). Cannot be eliminated—only bounded to one Stream-Aligned team.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Extraneous Load
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', lineHeight: 1.5 }}>
                    Accidental environmental friction: 800-line Helm charts, local Docker failures, manual cert rotation. <strong>Platform&apos;s #1 target to crush!</strong>
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Germane Load
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', lineHeight: 1.5 }}>
                    Value-creating architectural thinking: designing better customer UX, latency budgets, and cleaner bounded contexts.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['Sweller Cognitive Load', 'extraneous load', 'germane load', 'team capacity'],
          notes: (
            <>
              <p>
                Adapted from educational psychologist John Sweller&apos;s Cognitive Load Theory, Team Topologies treats a
                team&apos;s total cognitive capacity as a hard ceiling. Walk through the two horizontal budget bars in the
                diagram above from top to bottom:
              </p>
              <ul>
                <li>
                  <strong>Before Golden Path (Top Bar — 30% / 62% / 8%):</strong> Notice that{' '}
                  <strong>Intrinsic Load (30%)</strong> reflects the essential checkout domain rules that never vanish.
                  Because squads must hand-roll Terraform, nurse flaky CI, configure custom TLS, and follow 9-step
                  deploy runbooks, <strong>Extraneous Load balloons to 62%</strong> — starving{' '}
                  <strong>Germane Load down to 8%</strong>. Engineers are exhausted yet have almost no mental bandwidth
                  for product architecture.
                </li>
                <li>
                  <strong>After Platform Paved Road (Bottom Bar — 30% / 18% / 52%):</strong> Intrinsic Load stays at{' '}
                  <strong>30%</strong>, because the business domain is unchanged. Replacing bespoke infra toil with a
                  1-click Internal Developer Portal (IDP) and curated SDK shrinks Extraneous Load from{' '}
                  <strong>62% down to 18%</strong>, freeing <strong>52% Germane cognitive capacity</strong> for reliability
                  tuning, cleaner bounded contexts, and customer features.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'paved-road-worked-example',
          title: 'Worked Example: DIY Infrastructure vs. 15-Minute Golden Path',
          subtitle: 'Compare launching one production service off-road vs. on a Paved Road — and master the core Platform vocabulary.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway: 'A Golden Path cuts new-service setup from 3 weeks of extraneous toil (62% load) to 15 minutes (18% load) while keeping an explicit escape hatch for edge cases.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Off-Road DIY Stack (Terraform + K8s + Helm)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                      <li><strong>Lead Time to Prod:</strong> <strong>3 weeks</strong> before shipping the first real business endpoint.</li>
                      <li><strong>Extraneous Load (~62%):</strong> Hand-writing VPC/IAM Terraform modules, an 800-line Helm chart, custom TLS cert rotation, and manual CI runner secrets.</li>
                      <li><strong>Hidden Tax:</strong> Every Stream squad maintains its own Snowflake YAML forever and queues for manual security sign-offs.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      15-Min IDP Golden Path Scaffolder
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                      <li><strong>Lead Time to Prod:</strong> <strong>15 minutes</strong> from clicking &ldquo;New Service&rdquo; to live staging deploy.</li>
                      <li><strong>Batteries Included (~18% Extraneous Load):</strong> Pre-wired <code>OTel</code> traces/metrics, <code>OpenSLO</code> error-budget alerts, hardened CI/CD, and automatic TLS out of the box.</li>
                      <li><strong>Outcome:</strong> Squad spends Day 1 modeling domain rules and customer APIs instead of debugging YAML.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    ARB (Architecture Review Board)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', lineHeight: 1.5 }}>
                    A central committee reviewing technical designs. When run as a mandatory human PR/meeting gate, it turns into a multi-week queue bottleneck.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    IDP (Internal Developer Portal)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', lineHeight: 1.5 }}>
                    A self-serve web hub (e.g., Backstage or Port) centralizing service catalogs, Golden Path scaffolders, docs, and one-click infra provisioning.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Platform NPS (Net Promoter Score)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', lineHeight: 1.5 }}>
                    A product-health metric measuring whether internal engineers would recommend the platform — treating developers as customers, not captives.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Escape Hatch
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', lineHeight: 1.5 }}>
                    A sanctioned off-road option for unusual workloads (e.g., a Rust ML proxy), provided the owning squad accepts responsibility for its own on-call and compliance.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['ARB', 'IDP', 'Platform NPS', 'escape hatch', 'OTel', 'OpenSLO'],
          notes: (
            <p>
              This concrete comparison shows why Platform Engineering behaves like product management. On the left, a
              squad spinning up a service from scratch burns <strong>3 weeks</strong> and <strong>62%</strong> of its
              mental budget wiring Terraform, Kubernetes, Helm, TLS, and CI before writing one customer feature. On the
              right, a self-serve <strong>IDP</strong> Golden Path gives them <strong>OTel</strong> observability,{' '}
              <strong>OpenSLO</strong> alerting, CI, and TLS in <strong>15 minutes</strong>. Notice the four governance
              terms at the bottom: replace blocking <strong>ARB</strong> sign-offs with a self-serve <strong>IDP</strong>
              , measure developer delight with <strong>Platform NPS</strong>, and always preserve an{' '}
              <strong>Escape Hatch</strong> so outlier workloads are never trapped.
            </p>
          ),
        },
        {
          id: 'golden-paths-vs-mandates',
          title: 'Golden Paths ("Paved Roads") vs. Ivory-Tower Mandates',
          subtitle: 'Why coercive Architecture Review Boards spawn shadow infrastructure — and why Paved Roads win voluntarily.',
          tag: 'Platform Strategy',
          fragments: 2,
          takeaway: 'A Golden Path makes the safe, observable, compliant architecture the path of least resistance while preserving an explicit off-road escape hatch for teams willing to own non-standard costs.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Ivory-Tower Mandate (Fails at Scale)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li>Central committee writes 40-page Confluence standards disconnected from production pain.</li>
                    <li>Enforced via slow human PR/ARB gates with zero turnkey tooling provided.</li>
                    <li><strong>Result:</strong> Teams hide prototypes in unmonitored accounts or resent Platform (&ldquo;platform tax&rdquo;).</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Golden Path / Paved Road (Self-Serve Win)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li>Opinionated, supported path (scaffolder + CI + OTel + OpenSLO + security scans) shipping a prod service in 15 minutes.</li>
                    <li><strong>Explicit Escape Hatch:</strong> Teams <em>may</em> go off-road (e.g., Rust for a hot ML proxy), provided they self-support on-call &amp; security compliance.</li>
                    <li><strong>Result:</strong> 85–95% voluntary adoption; edge-case innovation stays unblocked!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Golden Path', 'Paved Road', 'escape hatch', 'Platform-as-a-Product'],
          notes: (
            <>
              <p>
                Contrast the two organizational postures side by side. On the left, an{' '}
                <strong>Ivory-Tower Mandate</strong> relies on static 40-page Confluence documents and slow human
                Architecture Review Board (ARB) gates without giving squads turnkey tooling — predicting shadow
                infrastructure and resentment (&ldquo;platform tax&rdquo;). On the right, a{' '}
                <strong>Golden Path / Paved Road</strong> wins 85–95% voluntary adoption by making the safe, observable
                path effortless in 15 minutes while preserving an explicit <strong>Escape Hatch</strong> so genuinely
                unusual workloads are never blocked.
              </p>
              <Callout kind="production" title="Treat the Platform as a Product, Not a Monopoly">
                Spotify and Netflix popularized the <strong>Golden Path / Paved Road</strong> rule: if teams are
                abandoning your internal platform for DIY Terraform, the fix is rarely &ldquo;ban DIY Terraform.&rdquo;
                First interview those teams — you usually discover your Paved Road lacks a critical capability, has slow
                support, or imposes painful local dev loops. Compete on developer delight and measure{' '}
                <strong>Platform NPS &amp; time-to-first-PR</strong>.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'staff-leadership-and-2026-sota',
      number: '8.2.2',
      title: 'Staff / Principal Archetypes, Influence Without Authority & 2024–2026 SOTA',
      depth: 'sota',
      summary:
        'Navigate Will Larson’s four Staff+ archetypes (Tech Lead, Architect, Solver, Right Hand), align orgs without direct reports, and apply 2024–2026 IDP and socio-technical coupling tools.',
      prerequisites: ['Section 8.2.1 (Cognitive Load & Golden Paths)'],
      terms: ['Staff Engineer', 'Tech Lead', 'Architect', 'Solver', 'Right Hand', 'influence without authority', 'Backstage IDP'],
      slides: [
        {
          id: 'staff-archetypes-state-trace',
          title: 'Will Larson’s 4 Staff+ Archetypes: Matching Posture to Org Need',
          subtitle: 'Staff engineering is not "Senior Engineer who codes twice as fast" — it is multiplying org-wide technical leverage.',
          tag: 'Leadership Model',
          visual: (
            <StateTrace
              title="Staff+ Archetype Modes & Failure Traps"
              columns={['Archetype', 'Scope & Leverage Mechanism', 'Anti-Pattern Trap']}
              steps={[
                {
                  label: 'Tech Lead',
                  summary: 'Guides technical execution, decomposition, and mentoring inside one critical product cluster (~1–3 squads).',
                  status: 'normal',
                  state: {
                    'Primary Scope': '1–3 tightly coupled Stream-Aligned squads',
                    'Core Artifact': 'Technical design docs, critical-path unblocking, code quality bar',
                    'Anti-Pattern': 'Hoarding every complex ticket ("hero coder") instead of growing Senior engineers',
                  },
                },
                {
                  label: 'Architect',
                  summary: 'Steers long-horizon technical direction, system boundaries, and API standards across a domain or company.',
                  status: 'ok',
                  state: {
                    'Primary Scope': 'Multiple teams / entire business pillar (10–40 squads)',
                    'Core Artifact': 'RFCs, Technical Strategy docs, Golden Path alignment, domain contracts',
                    'Anti-Pattern': 'Ivory-tower diagrams detached from live code or refusing to write prototypes',
                  },
                },
                {
                  label: 'Solver',
                  summary: 'Parachutes into ambiguous, high-risk fires or stalled foundational migrations until clarity & stability return.',
                  status: 'normal',
                  state: {
                    'Primary Scope': 'Deepest gnarly problem of the quarter (e.g., tail latency cliff, DB split)',
                    'Core Artifact': 'Working root-cause fix + runbook + clean handoff back to owning squad',
                    'Anti-Pattern': 'Leaving undocumented bespoke patches nobody else understands',
                  },
                },
                {
                  label: 'Right Hand',
                  summary: 'Extends a VP/CTO’s operational reach across org-wide cross-cutting initiatives, planning, and technical triage.',
                  status: 'ok',
                  state: {
                    'Primary Scope': 'Entire engineering org (100–1,000+ engineers) alongside exec leadership',
                    'Core Artifact': 'Org-wide tech strategy, M&A/platform trade-offs, quarterly investment alignment',
                    'Anti-Pattern': 'Becoming pure meeting scheduler divorced from engineering ground truth',
                  },
                },
              ]}
            />
          ),
          terms: ['Tech Lead', 'Architect', 'Solver', 'Right Hand', 'Will Larson'],
          notes: (
            <>
              <p>
                Notice the thread uniting all four archetypes: <strong>driving alignment without formal reporting
                authority</strong>. A Staff+ engineer cannot &ldquo;order&rdquo; another VP&apos;s team to adopt an event
                schema. Instead, leverage comes from (1) <em>crisp problem framing &amp; written strategy</em> (RFCs/ADRs),
                (2) <em>building working prototypes</em> that de-risk the path, (3) <em>sponsoring others</em> so credit
                flows to implementing teams, and (4) <em>explicitly killing low-ROI initiatives</em> (&ldquo;good
                strategy says what NOT to build&rdquo;).
              </p>
            </>
          ),
          references: [
            {
              label: 'Staff Engineer: Leadership beyond the management track',
              authors: 'Will Larson',
              year: 2021,
            },
          ],
        },
        {
          id: 'sota-idp-sociotechnical-2026',
          title: '2024–2026 SOTA: Internal Developer Portals, Socio-Technical Graphs & AI-Ready Platforms',
          subtitle: 'Making team ownership, Golden Paths, and Conway coupling machine-readable across 1,000-engineer orgs.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway: 'Modern Platform Engineering pairs Backstage-style IDPs and scorecards with Git-×-Org coupling telemetry and machine-readable Golden Path catalogs so both humans and coding agents stay on safe architectural rails.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    1. IDPs &amp; Platform-as-a-Product Telemetry
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><strong>Service Catalogs (Backstage / Port):</strong> Every repo includes a Backstage metadata descriptor (<code>catalog-info.yaml</code> declaring owning team, Tier/SLO, runbook, and Golden Path version) — ending &ldquo;who owns this pager?&rdquo;</li>
                    <li><strong>AI-Ready Paved Roads:</strong> Standardized scaffolding + platform docs exposed via <strong>MCP (Model Context Protocol</strong> — a standard interface giving AI coding assistants structured access to internal catalogs and templates) let coding agents provision compliant services instead of inventing bespoke Terraform.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    2. Empirical Socio-Technical Coupling Maps
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><strong>Code-Churn × Org-Chart Mining:</strong> Tools correlate co-changing Git files across distinct teams (temporal coupling) to detect Conway mismatches before releases stall.</li>
                    <li><strong>Cognitive Load Pulse Surveys:</strong> Quarterly lightweight team check-ins catch extraneous-load spikes early so Platform prioritizes real bottlenecks.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Backstage', 'Internal Developer Portal', 'socio-technical coupling', 'catalog-info.yaml'],
          notes: (
            <>
              <p>
                Modern 2024–2026 platform engineering turns Conway&apos;s Law and Golden Paths from tribal slides into
                machine-readable infrastructure. On the left panel, every service carries a{' '}
                <code>catalog-info.yaml</code> ownership file inside an IDP like Backstage or Port, and exposes platform
                templates through <strong>MCP (Model Context Protocol)</strong> so both human engineers and AI coding
                assistants scaffold compliant services automatically. On the right panel, leaders continuously validate
                team boundaries using empirical <strong>Code-Churn × Org-Chart</strong> Git mining alongside quarterly
                cognitive-load pulse surveys.
              </p>
              <Callout kind="research" title="Detecting Broken Team Boundaries via Git History">
                When three separate Stream-Aligned teams repeatedly edit the exact same module in the same week, you have
                empirical proof of a socio-technical boundary mismatch (either missing API ownership, an unextracted
                shared library, or two teams that should merge/re-slice around the domain boundary).
              </Callout>
            </>
          ),
        },
        {
          id: 'check-staff-and-cognitive-load',
          title: 'Retrieval Check: Staff Influence & Cognitive Load Triage',
          subtitle: 'Diagnose why well-meaning mandates fail and choose the highest-leverage Staff intervention.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 500-engineer org sees feature lead time jump from 3 days to 19 days. Stream-Aligned squads spend ~55% of their week debugging custom Kubernetes manifests, fighting flaky shared staging environments, and waiting on a 3-person Staff Architecture committee to approve every cross-service API change."
              prompt="Which Staff-level diagnosis and intervention directly fixes the root socio-technical bottleneck?"
              options={[
                {
                  id: 'a',
                  label: 'The Architecture committee needs stricter gatekeeping: require two Staff signatures on every single PR across the company',
                  detail: 'Increase centralized review control',
                },
                {
                  id: 'b',
                  label: 'Squads are drowning in Extraneous cognitive load (custom K8s/staging) plus a centralized ARB bottleneck. Shift Staff Architects to co-design self-serve Golden Path infra + ephemeral preview environments with Platform (X-as-a-Service), replace ARB PR blocking with lightweight RFC office hours + automated API contract checks, and restore Germane capacity',
                  detail: 'Crush extraneous load via Paved Roads + replace blocking gate with async contract governance',
                },
                {
                  id: 'c',
                  label: 'Eliminate the Platform team and assign each Stream-Aligned team its own dedicated Terraform/K8s sub-team',
                  detail: 'Duplicate infra work across every squad',
                },
                {
                  id: 'd',
                  label: 'Have a Staff Solver write all Kubernetes manifests and API changes solo for all 50 squads',
                  detail: 'Single Staff bottleneck',
                },
              ]}
              correctId="b"
              explanation="The dual culprit is high Extraneous cognitive load (DIY Kubernetes + shared flaky staging) combined with an Ivory-Tower ARB serial queue. Delivering self-serve Golden Paths + isolated preview environments as X-as-a-Service slashes extraneous toil, while replacing synchronous ARB sign-offs with automated schema/API contract checks and async RFC feedback restores Stream-Aligned flow."
            />
          ),
          terms: ['extraneous cognitive load', 'Golden Path', 'ARB anti-pattern', 'influence without authority'],
          notes: (
            <p>
              Notice the two signals in the scenario: spending <strong>55%</strong> of the week on custom Kubernetes and
              flaky shared staging is classic <strong>Extraneous cognitive load</strong>, while waiting on a 3-person
              Architecture committee for every API change is an <strong>ARB queue bottleneck</strong>. Option{' '}
              <strong>b</strong> eliminates both at the root (self-serve Golden Paths + automated API contract checks).
              By contrast, adding more signatures (<strong>a</strong>) lengthens the queue, removing Platform (
              <strong>c</strong>) duplicates infra toil across 50 squads, and making one Staff Solver write all YAML (
              <strong>d</strong>) creates a single-person bottleneck. Great Staff engineers measure impact by how fast{' '}
              <em>other teams</em> ship safely — never by how many approvals pass through their personal inbox.
            </p>
          ),
        },
      ],
    },
  ],
};
