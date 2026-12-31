import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart } from '@/primitives';

function TeamTopologiesMapSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Team Topologies 4 team types and 3 interaction modes: Stream-Aligned teams supported by Platform teams via X-as-a-Service, Enabling teams via Facilitating, and Complicated-Subsystem teams"
    >
      <defs>
        <marker id="ttArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ttArrPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Stream-Aligned 1 */}
      <rect x="20" y="20" width="236" height="64" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="138" y="42" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Stream-Aligned Team A (Checkout)
      </text>
      <text x="138" y="59" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Owns E2E domain flow, deploys daily
      </text>
      <text x="138" y="73" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Primary Flow Unit (5–9 people)
      </text>

      {/* Stream-Aligned 2 */}
      <rect x="20" y="102" width="236" height="64" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="138" y="124" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Stream-Aligned Team B (Catalog)
      </text>
      <text x="138" y="141" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Minimal sync with Team A via APIs
      </text>
      <text x="138" y="155" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fast Independent Cadence
      </text>

      {/* Enabling Team */}
      <rect x="316" y="20" width="220" height="64" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="426" y="42" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        Enabling Team (OTel / Perf)
      </text>
      <text x="426" y="59" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Temporary mentoring &amp; skill uplift
      </text>
      <text x="426" y="73" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Exits once Stream team owns skill
      </text>

      {/* Facilitating Arrow */}
      <line x1="314" y1="52" x2="262" y2="52" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#ttArrPurple)" />
      <text x="288" y="44" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--purple)">
        Facilitating
      </text>

      {/* Complicated Subsystem */}
      <rect x="576" y="20" width="224" height="64" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="688" y="42" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        Complicated-Subsystem Team
      </text>
      <text x="688" y="59" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        e.g., Video Codec / Risk ML Engine
      </text>
      <text x="688" y="73" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Shields Stream teams from PhD math
      </text>

      {/* Collaboration Mode */}
      <rect x="316" y="102" width="484" height="64" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="558" y="123" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        3 Explicit Interaction Modes (Never Ambiguous!)
      </text>
      <text x="558" y="140" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        1. Collaboration (time-boxed co-discovery) · 2. X-as-a-Service (self-serve API, low sync)
      </text>
      <text x="558" y="154" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        3. Facilitating (Enabling team unblocks &amp; retires dependency)
      </text>

      {/* Platform Team */}
      <rect x="20" y="192" width="780" height="58" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="410" y="214" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Platform Team (Curated Internal Developer Platform — CI/CD, K8s, Observability, Auth)
      </text>
      <text x="410" y="233" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Interaction: X-as-a-Service (default) + brief Collaboration when shaping a new Golden Path
      </text>

      {/* XaaS Arrows */}
      <line x1="138" y1="190" x2="138" y2="170" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ttArr)" />
      <text x="200" y="183" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--accent)">
        X-as-a-Service
      </text>
    </svg>
  );
}

export const orgScalingAndTeamTopologiesTopic: Topic = {
  id: 'org-scaling-and-team-topologies',
  number: '8.1',
  title: 'Org Scaling Walls (10 → 1,000+) & Team Topologies',
  summary:
    'Explain mathematically why engineering velocity collapses as headcount scales from 10 to 1,000+, apply Dunbar’s limits and the Inverse Conway Maneuver, and structure teams using Skelton & Pais’s 4 topologies and 3 interaction modes.',
  status: 'ready',
  sections: [
    {
      id: 'scaling-walls-10-to-1000',
      number: '8.1.1',
      title: 'First Principles: Why 10x Headcount Often Yields <2x Throughput',
      depth: 'concept',
      summary:
        'See how O(N²) communication paths, Dunbar’s cognitive boundaries, and functional-silo handoff queues stall growing organizations.',
      terms: ['communication overhead', 'Dunbar number', 'coordination tax', 'handoff queue', 'flow efficiency'],
      slides: [
        {
          id: 'quadratic-links-and-dunbar',
          title: 'The Scaling Wall: Quadratic Links & Dunbar’s Social Limits',
          subtitle: 'At 10 engineers everyone knows everything in one Slack channel; at 1,000 engineers unstructured sync consumes the entire week.',
          tag: 'First Principles',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Why Unbounded Cross-Team Coordination Explodes O(N²)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Pairwise Communication Channels',
                    tex: 'L(N) = \\frac{N(N - 1)}{2}',
                    note: 'At N = 10 engineers, L = 45 links. At N = 100, L = 4,950 links. At N = 1,000, L = 499,500 potential coordination paths!',
                  },
                  {
                    label: 'Dunbar Cognitive Boundaries',
                    tex: '5\\;\\text{(tight squad)} \\subset 15\\;\\text{(deep trust)} \\subset 50\\;\\text{(tribe)} \\subset 150\\;\\text{(org memory)}',
                    note: 'Beyond ~150 engineers, tribal knowledge ("ask Alice how billing works") breaks down completely; architecture and APIs must become explicit.',
                  },
                  {
                    label: 'Serial Handoff Flow Efficiency',
                    tex: '\\text{Flow Efficiency} = \\frac{T_{\\text{active work}}}{T_{\\text{active work}} + T_{\\text{queue wait}}}',
                    note: 'In functional silos (FE -> BE -> DBA -> QA -> Ops), 4 hours of actual coding routinely waits 3 weeks across Jira queues (~2% flow efficiency!).',
                  },
                ]}
              />
            </div>
          ),
          terms: ['N(N-1)/2', 'Dunbar 150', 'flow efficiency', 'functional silos'],
          notes: (
            <>
              <p>
                A 12-person startup ships features in hours because all context fits in one shared room and one
                monolithic deploy. When that company hires to 200 or 1,000 engineers without redesigning team boundaries,
                it hits a wall: engineers spend mornings in alignment meetings, afternoons waiting on upstream PRs or DBA
                tickets, and evenings untangling merge conflicts.
              </p>
              <Callout kind="invariant" title="Optimize for End-to-End Flow, Not Local Team Utilization">
                Keeping a centralized DBA or QA team &ldquo;100% busy&rdquo; maximizes local utilization while
                destroying global delivery lead time via queueing delays (Kingman&apos;s formula: wait time explodes as
                utilization approaches 100%). Socio-technical scaling minimizes cross-team handoffs on the critical path.
              </Callout>
            </>
          ),
        },
        {
          id: 'scaling-cliffs-chart',
          title: 'Communication Paths Across Org Stages (10 → 1,000 Engineers)',
          subtitle: 'Why flat "everyone talks to everyone" topologies collapse by ~50–150 people.',
          tag: 'Scaling Math',
          visual: (
            <MetricChart
              title="Unstructured Pairwise Communication Links L = N(N - 1) / 2"
              defaultScale="log"
              items={[
                { label: 'Seed Startup (N = 10)', sublabel: 'Single Stream-Aligned squad', value: 45, displayValue: '45 links', tone: 'ok' },
                { label: 'Series B Tribe (N = 50)', sublabel: 'Dunbar tribe threshold', value: 1225, displayValue: '1,225 links', tone: 'accent' },
                { label: 'Scale-Up (N = 150)', sublabel: 'Dunbar cap; requires clear APIs', value: 11175, displayValue: '11,175 links', tone: 'warn' },
                { label: 'Enterprise (N = 1,000)', sublabel: 'Must partition via Team Topologies', value: 499500, displayValue: '499,500 links', tone: 'danger' },
              ]}
              footnote="Partitioning 1,000 engineers into ~125 autonomous teams with self-serve Platform APIs slashes daily cross-boundary coordination by orders of magnitude."
            />
          ),
          terms: ['organizational partitioning', 'API boundary', 'Conway Law'],
          notes: (
            <p>
              To scale past 150 engineers, you replace <em>all-to-all interpersonal synchronization</em> with{' '}
              <strong>modular team boundaries</strong> communicating through stable, versioned APIs and self-serve
              platforms. That insight leads directly to Conway&apos;s Law and Team Topologies.
            </p>
          ),
        },
      ],
    },
    {
      id: 'team-topologies-four-types-three-modes',
      number: '8.1.2',
      title: 'Team Topologies (Skelton & Pais): 4 Team Types & 3 Interaction Modes',
      depth: 'mechanism',
      summary:
        'Apply the Inverse Conway Maneuver using Skelton & Pais’s four fundamental team types and three explicit interaction modes so dependencies become intentional.',
      prerequisites: ['Section 8.1.1 (Org Scaling Walls)'],
      terms: ['Stream-Aligned', 'Platform', 'Enabling', 'Complicated-Subsystem', 'Collaboration', 'X-as-a-Service', 'Facilitating', 'Inverse Conway Maneuver'],
      slides: [
        {
          id: 'four-team-types-and-modes',
          title: 'The 4 Fundamental Team Types & 3 Interaction Modes',
          subtitle: 'Every healthy engineering org can be composed from just four team roles — avoiding bespoke "DevOps/Tools/Middleware" silos.',
          tag: 'Mechanism',
          fragments: 2,
          takeaway: 'Center the org on Stream-Aligned teams owning end-to-end user value; Platform (X-as-a-Service), Enabling (Facilitating), and Complicated-Subsystem teams exist strictly to protect Stream-Aligned flow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TeamTopologiesMapSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      When to Use Each Team Type
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                      <li><strong>Stream-Aligned:</strong> Default (70–85% of teams). Owns a product slice, customer journey, or bounded context end-to-end (build + run).</li>
                      <li><strong>Platform:</strong> Treats internal developers as customers; builds curated self-serve infra/CI/observability.</li>
                      <li><strong>Enabling:</strong> Short-term coaches (e.g., Security, Accessibility, OTel) raising capability — never a permanent gatekeeper.</li>
                      <li><strong>Complicated-Subsystem:</strong> Rare! Only when specialized math/hardware expertise exceeds a normal squad&apos;s load.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Why Explicit Interaction Modes Matter
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                      <li><strong>Collaboration (High Bandwidth, Bounded):</strong> Two teams co-designing a brand-new API or platform capability for 2–6 weeks. Expensive — must time-box!</li>
                      <li><strong>X-as-a-Service (Low Overhead):</strong> Clean docs, CLI/API, SLAs; consumer moves fast without scheduling meetings.</li>
                      <li><strong>Facilitating (Upskilling):</strong> Enabling team pairs to close a skill gap, then steps back so Stream team stays autonomous.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Stream-Aligned', 'Platform', 'Enabling', 'Complicated-Subsystem', 'X-as-a-Service'],
          notes: (
            <>
              <p>
                Melvin Conway observed in 1968 that systems mirror the communication structures of the orgs that design
                them. The <strong>Inverse Conway Maneuver</strong> flips that insight into an org-design lever: design
                your team boundaries <em>first</em> to match the modular architecture you want to ship!
              </p>
              <Callout kind="pitfall" title="The Forever-Collaboration Anti-Pattern">
                Teams often claim &ldquo;we collaborate with everyone!&rdquo; as a virtue. In Team Topologies, permanent
                unbounded <strong>Collaboration</strong> between teams signals an unclear API boundary or missing
                self-serve Platform capability. Collaboration is a high-bandwidth discovery mode used to{' '}
                <em>converge toward</em> low-friction <strong>X-as-a-Service</strong>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Team Topologies: Organizing Business and Technology Teams for Fast Flow',
              authors: 'Matthew Skelton & Manuel Pais',
              year: 2019,
            },
            {
              label: 'How Do Committees Invent? (Conway’s Law)',
              authors: 'Melvin E. Conway',
              venue: 'Datamation',
              year: 1968,
            },
          ],
        },
        {
          id: 'check-team-topologies',
          title: 'Retrieval Check: Diagnosing Topology & Interaction Mode Mismatches',
          subtitle: 'Identify when a "helpful" shared team is actually blocking Stream-Aligned flow.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 300-engineer e-commerce company has a 'Cloud & Security Review Team' that requires every Stream-Aligned squad to file a Jira ticket and attend a weekly review meeting before deploying any new microservice or changing IAM permissions. Wait times average 11 days."
              prompt="Using Team Topologies, what is the structural flaw and right evolution?"
              options={[
                {
                  id: 'a',
                  label: 'Rebrand the review team as a Complicated-Subsystem team so squads file more detailed Jira specs',
                  detail: 'Add formality to the ticket gate',
                },
                {
                  id: 'b',
                  label: 'Keep every squad in permanent Collaboration mode with the security team on every PR',
                  detail: 'Permanent high-bandwidth sync',
                },
                {
                  id: 'c',
                  label: 'Split Stream-Aligned squads into separate Frontend, Backend, and IAM teams',
                  detail: 'Return to functional silos',
                },
                {
                  id: 'd',
                  label: 'The team is acting as a blocking approval gate instead of Platform + Enabling: encode IAM/security policy checks into self-serve Golden Path CI/CD templates (X-as-a-Service) and use temporary Facilitating sessions to train Stream squads on threat modeling',
                  detail: 'Shift from human ticket gate to self-serve X-as-a-Service + temporary Enabling',
                },
              ]}
              correctId="d"
              explanation="Human approval queues recreate functional-silo bottlenecks. Under Team Topologies, baseline security/IAM guardrails belong inside a self-serve Platform (X-as-a-Service via policy-as-code and pre-hardened templates), while human security specialists operate in Facilitating (Enabling) mode to uplift squads rather than sitting in the critical path of every deploy."
            />
          ),
          terms: ['approval gate', 'X-as-a-Service', 'Enabling team', 'policy-as-code'],
          notes: (
            <p>
              Whenever you see a central team measuring success by &ldquo;tickets closed per week,&rdquo; ask whether
              those tickets exist only because an X-as-a-Service capability has not been built yet.
            </p>
          ),
        },
      ],
    },
  ],
};
