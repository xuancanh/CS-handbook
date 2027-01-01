import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart } from '@/primitives';

function SmallVsMediumLinksSvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pairwise communication links comparison: 4-person squad has 6 links while 8-person squad has 28 links"
    >
      {/* Left panel: 4-person squad = 6 links */}
      <rect x="20" y="12" width="376" height="152" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="208" y="34" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        4-Person Squad → 6 Pairwise Links
      </text>
      <text x="208" y="49" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        4 × 3 / 2 = 6 channels (fits in one quick huddle)
      </text>
      {/* 4 nodes in a rectangle: (148,72), (268,72), (268,136), (148,136) */}
      <line x1="148" y1="72" x2="268" y2="72" stroke="var(--ok)" strokeWidth="1.5" opacity="0.7" />
      <line x1="268" y1="72" x2="268" y2="136" stroke="var(--ok)" strokeWidth="1.5" opacity="0.7" />
      <line x1="268" y1="136" x2="148" y2="136" stroke="var(--ok)" strokeWidth="1.5" opacity="0.7" />
      <line x1="148" y1="136" x2="148" y2="72" stroke="var(--ok)" strokeWidth="1.5" opacity="0.7" />
      <line x1="148" y1="72" x2="268" y2="136" stroke="var(--ok)" strokeWidth="1.5" opacity="0.7" />
      <line x1="268" y1="72" x2="148" y2="136" stroke="var(--ok)" strokeWidth="1.5" opacity="0.7" />
      <circle cx="148" cy="72" r="9" fill="var(--bg)" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="268" cy="72" r="9" fill="var(--bg)" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="268" cy="136" r="9" fill="var(--bg)" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="148" cy="136" r="9" fill="var(--bg)" stroke="var(--ok)" strokeWidth="2" />
      <text x="148" y="75" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--ok)">A</text>
      <text x="268" y="75" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--ok)">B</text>
      <text x="268" y="139" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--ok)">C</text>
      <text x="148" y="139" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--ok)">D</text>

      {/* Right panel: 8-person squad = 28 links */}
      <rect x="424" y="12" width="376" height="152" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="612" y="34" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        8-Person Squad → 28 Pairwise Links (4.7× More!)
      </text>
      <text x="612" y="49" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        8 × 7 / 2 = 28 channels (2× headcount → quadratic sync explosion)
      </text>
      {/* 8 nodes on an ellipse centered at (612, 104), rx=82, ry=40 */}
      {(() => {
        const cx = 612;
        const cy = 104;
        const rx = 86;
        const ry = 40;
        const pts = Array.from({ length: 8 }, (_, i) => {
          const angle = (i * Math.PI * 2) / 8 - Math.PI / 2;
          return { x: cx + rx * Math.cos(angle), y: cy + ry * Math.sin(angle), label: String(i + 1) };
        });
        const edges: Array<[number, number]> = [];
        for (let i = 0; i < pts.length; i += 1) {
          for (let j = i + 1; j < pts.length; j += 1) {
            edges.push([i, j]);
          }
        }
        return (
          <>
            {edges.map(([i, j]) => (
              <line
                key={`${i}-${j}`}
                x1={pts[i].x}
                y1={pts[i].y}
                x2={pts[j].x}
                y2={pts[j].y}
                stroke="var(--danger)"
                strokeWidth="1"
                opacity="0.48"
              />
            ))}
            {pts.map((p) => (
              <g key={p.label}>
                <circle cx={p.x} cy={p.y} r="7.5" fill="var(--bg)" stroke="var(--danger)" strokeWidth="1.7" />
                <text x={p.x} y={p.y + 2.6} textAnchor="middle" fontSize="6.6" fontWeight="700" fill="var(--danger)">
                  {p.label}
                </text>
              </g>
            ))}
          </>
        );
      })()}
    </svg>
  );
}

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
          id: 'org-scaling-intuition-primer',
          title: 'Why Small Teams Ship in Hours While Big Orgs Stall in Queues',
          subtitle: 'A zero-jargon primer on why adding headcount slows delivery unless you redesign communication boundaries.',
          tag: 'Intuition Primer',
          fragments: 2,
          takeaway: 'Doubling headcount from 4 to 8 more than quadruples pairwise links (6 → 28); past ~50–150 people, informal tribal sync collapses into Jira waiting queues unless teams own end-to-end slices.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  <strong>The Puzzle:</strong> A <strong>12-person startup</strong> ships a checkout change in hours
                  because everyone shares one context and one deploy. Hire to <strong>250 engineers</strong> without
                  changing team boundaries, and that same 4-hour coding task stalls for weeks inside Jira handoff queues
                  and alignment meetings.
                </p>
              </div>
              <SmallVsMediumLinksSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Why Coordination Explodes
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                      <li>
                        <strong>Pairwise Communication Links (<code>N(N-1)/2</code>):</strong> Every pair of people who
                        must stay aligned adds a link. Going from <code>4</code> to <code>8</code> people doubles
                        headcount but jumps links from <code>6</code> to <code>28</code>.
                      </li>
                      <li>
                        <strong>Dunbar&apos;s Number (<code>5 / 15 / 50 / 150</code>):</strong> Human working memory tracks
                        roughly <code>5</code> tight teammates, <code>15</code> trusted peers, <code>50</code> tribe
                        members, and ~<code>150</code> total working relationships before tribal knowledge fails.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      Why Work Waits in Queues
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                      <li>
                        <strong>Functional Silos:</strong> Splitting teams by job role (Frontend, Backend, DBA, QA, Ops)
                        forces every single feature to bounce across 4–5 separate ticket backlogs.
                      </li>
                      <li>
                        <strong>Flow Efficiency:</strong> Active hands-on work divided by total elapsed time (active work
                        + queue wait). If 4 hours of coding waits 196 hours in silo queues, Flow Efficiency is only{' '}
                        <code>2%</code>!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['N(N-1)/2', 'Dunbar 5/15/50/150', 'functional silos', 'flow efficiency'],
          notes: (
            <p>
              Start with pure intuition before looking at the equations on the next slide. In a{' '}
              <strong>12-person startup</strong>, everyone sits in one channel and knows who owns every table and
              endpoint. Once an organization grows to <strong>250 engineers</strong>, two forces collide: (1) pairwise
              communication links grow quadratically — as the SVG shows, even doubling a small group from{' '}
              <strong>4 people (6 links)</strong> to <strong>8 people (28 links)</strong> nearly quintuples sync paths —
              and (2) splitting teams into <strong>Functional Silos</strong> (Frontend → Backend → DBA → QA → Ops)
              turns a 4-hour feature into weeks of idle Jira queue time, crushing <strong>Flow Efficiency</strong>.
            </p>
          ),
        },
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
                    note: 'N = engineers needing mutual alignment; L(N) = total pairwise links. At N = 10, L(10) = 45 links. At N = 100, L(100) = 4,950. At N = 1,000, L(1,000) = 499,500 potential coordination paths!',
                  },
                  {
                    label: 'Dunbar Cognitive Boundaries',
                    tex: '5\\;\\text{(tight squad)} \\subset 15\\;\\text{(deep trust)} \\subset 50\\;\\text{(tribe)} \\subset 150\\;\\text{(org memory)}',
                    note: 'Beyond ~150 engineers, tribal knowledge ("ask Alice how billing works") breaks down completely; architecture and APIs must become explicit.',
                  },
                  {
                    label: 'Serial Handoff Flow Efficiency',
                    tex: '\\text{Flow Efficiency} = \\frac{T_{\\text{active work}}}{T_{\\text{active work}} + T_{\\text{queue wait}}}',
                    note: 'T_active work = hands-on build/test hours; T_queue wait = idle wait across silo queues. In FE -> BE -> DBA -> QA -> Ops silos, T_active work = 4 hrs waiting T_queue wait = ~3 weeks (~196–500 hrs) gives ~1%–2% flow efficiency!',
                  },
                ]}
              />
              <div className="panel-box" style={{ fontSize: '0.76rem', lineHeight: 1.5 }}>
                <strong>Symbol Key:</strong> <code>N</code> = headcount needing shared sync · <code>L(N)</code> =
                pairwise communication links · <code>T_active work</code> = actual coding/review/test time ·{' '}
                <code>T_queue wait</code> = idle waiting in upstream/downstream ticket queues.
              </div>
            </div>
          ),
          terms: ['N(N-1)/2', 'Dunbar 150', 'flow efficiency', 'functional silos'],
          notes: (
            <>
              <p>
                Here is the formal math behind the startup-to-scaleup wall. Step 1 defines <code>L(N)</code> as the
                number of pairwise links among <code>N</code> engineers. Step 2 overlays Robin Dunbar&apos;s cognitive
                limits (<code>5</code>, <code>15</code>, <code>50</code>, <code>150</code>), explaining why tribal
                memory collapses past ~150 people. Step 3 measures <strong>Flow Efficiency</strong> using{' '}
                <code>T_active work</code> (hands-on engineering) versus <code>T_queue wait</code> (time sitting in
                another team&apos;s backlog): when silo handoffs dominate, 4 hours of real coding can easily sit idle
                for 3 weeks.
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
              Walk bar by bar down the logarithmic scale to see how fast unstructured coordination grows:{' '}
              <strong>N = 10 (Seed Startup, 45 links)</strong> works effortlessly in a single Stream-Aligned squad.{' '}
              <strong>N = 50 (Series B Tribe, 1,225 links)</strong> hits Dunbar&apos;s tribe threshold, where all-hands
              sync stops working and teams must split by product domain.{' '}
              <strong>N = 150 (Scale-Up, 11,175 links)</strong> crosses Dunbar&apos;s org-memory cap — nobody knows
              every service anymore, so explicit API contracts and ownership become mandatory.{' '}
              <strong>N = 1,000 (Enterprise, 499,500 links)</strong> reaches nearly half a million potential links! Only
              modular team boundaries plus self-serve platforms (Conway&apos;s Law and Team Topologies) prevent gridlock
              at that scale.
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
          id: 'team-topologies-primer',
          title: 'Vocabulary Primer: Conway’s Law, 4 Team Types & 3 Interaction Modes',
          subtitle: 'Learn Skelton & Pais’s building blocks in plain English before reading the full architecture diagram.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Conway’s Law says software mirrors org communication; the Inverse Conway Maneuver designs 4 explicit team types and 3 interaction modes so clean modular boundaries emerge naturally.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)' }}>
                <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55 }}>
                  <strong>Conway&apos;s Law (1968):</strong> Organizations design systems that mirror their own
                  communication structures (if four disconnected silos build a feature, you get a four-tier coupled
                  bottleneck). <strong>Inverse Conway Maneuver:</strong> Design your team boundaries <em>first</em> so
                  the clean, modular software architecture you want emerges naturally.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      The 4 Team Types (Who Exists)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                      <li><strong>Stream-Aligned:</strong> Primary product squad owning one customer journey or domain slice end-to-end (build + run).</li>
                      <li><strong>Platform:</strong> Builds self-serve internal infra/CI/observability so Stream teams ship without ops friction.</li>
                      <li><strong>Enabling:</strong> Temporary specialists (e.g., Security, OTel) who coach Stream teams and step back once skilled up.</li>
                      <li><strong>Complicated-Subsystem:</strong> Rare deep-specialist squad (e.g., video codec, fraud ML) shielding Stream teams from PhD-level math.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      The 3 Interaction Modes (How They Connect)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                      <li><strong>Collaboration:</strong> Two teams work side by side for a time-boxed discovery sprint (e.g., 2–6 weeks) to shape a new API.</li>
                      <li><strong>X-as-a-Service:</strong> One team consumes another&apos;s API or platform self-serve via docs/CLI with zero standing meetings.</li>
                      <li><strong>Facilitating:</strong> An Enabling team pairs with a Stream team to close a skill gap, then exits cleanly.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Conway Law', 'Inverse Conway Maneuver', 'Stream-Aligned', 'Platform', 'Enabling', 'Complicated-Subsystem'],
          notes: (
            <p>
              Before diving into the topology map on the next slide, lock in two core ideas from Matthew Skelton and
              Manuel Pais. First, <strong>Conway&apos;s Law</strong> warns that your codebase will inevitably copy your
              org chart — so the <strong>Inverse Conway Maneuver</strong> uses team boundaries intentionally to shape
              clean software modules. Second, instead of inventing random titles like &ldquo;Tools Team&rdquo; or
              &ldquo;Middleware Guild,&rdquo; every healthy org reduces to just <strong>4 Team Types</strong>{' '}
              communicating through <strong>3 explicit Interaction Modes</strong>.
            </p>
          ),
        },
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
                Walk through the topology diagram region by region: on the <strong>left (green)</strong> sit{' '}
                <strong>Stream-Aligned Team A (Checkout)</strong> and <strong>Stream-Aligned Team B (Catalog)</strong>,
                5–9 person primary flow units that own their domains end-to-end and coordinate with each other minimally
                via stable APIs. In the <strong>top center (purple)</strong>, an{' '}
                <strong>Enabling Team (OTel / Perf)</strong> reaches leftward to Team A along the{' '}
                <strong>Facilitating</strong> arrow to transfer observability or performance skills and then exits. On
                the <strong>top right (amber)</strong> sits a rare <strong>Complicated-Subsystem Team</strong> (e.g.,
                Video Codec or Risk ML Engine), isolating PhD-level complexity behind a clean interface. In the{' '}
                <strong>middle-right box</strong>, the 3 Interaction Modes keep expectations unambiguous. Finally, across
                the <strong>bottom bar (blue)</strong>, the <strong>Platform Team</strong> serves CI/CD, Kubernetes,
                Observability, and Auth upward to Stream teams primarily via the <strong>X-as-a-Service</strong> arrow.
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
              Notice why the distractors fail: renaming the gate a Complicated-Subsystem team (<strong>a</strong>)
              leaves the 11-day queue untouched; permanent Collaboration on every PR (<strong>b</strong>) explodes
              pairwise sync cost; and splitting squads by layer (<strong>c</strong>) recreates functional silos.
              Whenever you see a central team measuring success by &ldquo;tickets closed per week,&rdquo; ask whether
              those tickets exist only because an <strong>X-as-a-Service</strong> capability plus temporary{' '}
              <strong>Facilitating</strong> uplift has not been built yet.
            </p>
          ),
        },
      ],
    },
  ],
};
