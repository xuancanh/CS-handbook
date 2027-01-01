import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { ConnascenceFitnessArchLab } from './labs/ConnascenceFitnessArchLab';

function ConwayMirrorSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Conway's Law vs Inverse Conway Maneuver: horizontal layer silos produce brittle monoliths while vertical stream-aligned teams produce clean Parnas modules"
    >
      {/* Left: Accidental Conway */}
      <rect x="14" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="207" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        A. Conway&apos;s Law (Horizontal Skill Silos)
      </text>
      <text x="207" y="49" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Frontend Team ↔ Backend Team ↔ DBA Team
      </text>

      <rect x="34" y="64" width="346" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="207" y="85" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared UI Tier (every feature queues here)
      </text>

      <rect x="34" y="106" width="346" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="207" y="127" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Monolithic Service Tier (handoff Jira tickets)
      </text>

      <rect x="34" y="148" width="346" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="169" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Shared Monolith DB Schema (1 table = 4 teams)
      </text>

      <text x="207" y="202" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Result: Every domain feature needs 3-team lockstep deploys
      </text>

      {/* Right: Inverse Conway Maneuver */}
      <rect x="420" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="613" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Inverse Conway Maneuver (Stream Teams)
      </text>
      <text x="613" y="49" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Reshape team communication topology to match target Parnas boundaries
      </text>

      <rect x="436" y="64" width="110" height="118" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="491" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Orders Squad
      </text>
      <text x="491" y="104" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        API + Domain
      </text>
      <text x="491" y="120" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        + Own Schema
      </text>
      <text x="491" y="166" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Orders Secret
      </text>

      <rect x="558" y="64" width="110" height="118" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="613" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Billing Squad
      </text>
      <text x="613" y="104" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        API + Domain
      </text>
      <text x="613" y="120" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        + Own Schema
      </text>
      <text x="613" y="166" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Ledger Secret
      </text>

      <rect x="680" y="64" width="110" height="118" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="735" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Catalog Squad
      </text>
      <text x="735" y="104" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        API + Domain
      </text>
      <text x="735" y="120" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        + Own Schema
      </text>
      <text x="735" y="166" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Index Secret
      </text>

      <text x="613" y="202" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Clean public module contracts emerge naturally from team ownership
      </text>
    </svg>
  );
}

const FITNESS_FUNCTION_CODE = `// CI Architectural Fitness Function (ArchUnit / Java-Kotlin)
@AnalyzeClasses(packages = "com.acme.commerce")
public class ModularMonolithFitnessTest {
    @ArchTest
    static final ArchRule no_cycles_between_domain_slices =
        slices().matching("com.acme.commerce.(*)..")
            .should().beFreeOfCycles();

    @ArchTest
    static final ArchRule billing_internals_hidden_from_orders =
        noClasses().that().resideInAPackage("..orders..")
            .should().dependOnClassesThat()
            .resideInAnyPackage("..billing.internal..", "..billing.repo..");

    @ArchTest
    static final ArchRule domain_must_not_depend_on_transport =
        noClasses().that().resideInAPackage("..domain..")
            .should().dependOnClassesThat()
            .resideInAnyPackage("..http..", "..grpc..");
}`;

export const conwayMonolithsAndFitnessTopic: Topic = {
  id: 'swe-02-conway-monoliths-fitness',
  number: '2.2',
  title: 'Conway’s Law, Modular Monoliths & Architectural Fitness Functions',
  summary:
    'Leveraging the Inverse Conway Maneuver to align org structure with Parnas boundaries, choosing Modular Monoliths over premature microservices, and enforcing structural invariants continuously with automated CI Fitness Functions.',
  status: 'ready',
  sections: [
    {
      id: 'swe-02-conway-inverse',
      number: '2.2.1',
      title: 'Conway’s Law (1968) & The Inverse Conway Maneuver',
      depth: 'mechanism',
      summary:
        'Why software architecture is homomorphic to organizational communication channels, and how reshaping team boundaries forces modular interfaces.',
      terms: ["Conway's Law", 'Inverse Conway Maneuver', 'Mirroring Hypothesis'],
      slides: [
        {
          id: 'swe-02-s1a-conway-primer',
          title: 'Primer: Why Org Charts Dictate Software Boundaries',
          subtitle: 'Melvin Conway (1968): Four groups building a compiler will ship a 4-pass compiler',
          tag: 'Socio-Technical Primer',
          fragments: 2,
          takeaway:
            'Software boundaries mirror human communication friction; if your org chart fights your architecture diagram, the org chart always wins.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Three Core Socio-Technical Concepts</div>
                <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>Conway&apos;s Law</span>
                    <span>
                      Systems mirror the communication structure of the teams that build them (4 separate compiler teams
                      produce 4 compiler passes; 3 teams produce 3 passes).
                    </span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>Mirroring Hypothesis</span>
                    <span>
                      Harvard Business School study (Colfer &amp; Baldwin, 2016) confirming empirically across hundreds of
                      projects that tightly coupled orgs build tightly coupled code.
                    </span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>Inverse Conway</span>
                    <span>
                      Deliberately organizing teams around desired Parnas module boundaries <em>first</em> so clean
                      APIs emerge naturally.
                    </span>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why the Compiler Example Happens</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Talking to teammates at your own standup is effortless; coordinating interface changes across 3
                      external teams requires meetings and RFCs. Engineers therefore push complex shared state{' '}
                      <em>inside</em> team boundaries and put narrow handoffs between teams.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">The 3-Team Commerce Analogy</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If you put UI, Backend, and DBA in 3 separate departments, every feature creates a 3-team
                      handoff chain and a shared monolith DB. Put 1 cross-functional squad on Orders and 1 on Billing,
                      and clean module boundaries follow.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Architecture Diagrams vs. Org Charts">
                  Never expect horizontal skill silos (Frontend / Backend / DBA) to maintain vertical Parnas modules.
                  Team topology is an architectural decision, not just an HR chart.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Melvin Conway&apos;s 1968 paper (&ldquo;How Do Committees Invent?&rdquo;) observed something every
                experienced engineer eventually sees: a system&apos;s dependency graph is a mirror image of who talks to
                whom on Slack and in weekly meetings.
              </p>
              <p>
                Notice that Conway&apos;s Law is neither good nor bad—it is gravity. The{' '}
                <strong>Inverse Conway Maneuver</strong> simply puts gravity on your side by grouping engineers around
                the business domains (Parnas secrets) you want isolated in code.
              </p>
            </div>
          ),
          references: [
            {
              label: 'How Do Committees Invent?',
              authors: 'Melvin E. Conway',
              venue: 'Datamation, Vol. 14, No. 5, pp. 28–31',
              year: 1968,
            },
          ],
        },
        {
          id: 'swe-02-s1-conway',
          title: 'Visualizing Silos vs. Stream-Aligned Ownership',
          subtitle: 'Comparing horizontal skill silos (Panel A) with Inverse Conway stream-aligned squads (Panel B)',
          tag: 'Socio-Technical',
          fragments: 2,
          takeaway:
            'Stream-aligned squads owning API, domain logic, and private schema end-to-end eliminate multi-team handoff queues.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConwayMirrorSvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Panel A: Why Silos Decay Architecture</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      When a single DBA team owns all tables across 6 product domains, engineers optimize for
                      convenient SQL joins across domain tables instead of clean APIs. Organizational handoff friction
                      turns straight into cross-domain schema coupling.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Panel B: Inverse Conway in Practice</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Each vertical stream-aligned squad (Orders, Billing, Catalog) owns one bounded Parnas secret
                      end-to-end: public API contract, internal domain rules, and private database schema.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Team Topologies Connection">
                  Stream-aligned teams deliver end-to-end business slices independently, while optional Platform teams
                  supply shared CI/CD, observability, and database tooling so every squad does not reinvent plumbing.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through Panel A vs. Panel B step by step:
              </p>
              <ol>
                <li>
                  <strong>Panel A (Horizontal Skill Silos):</strong> A product feature like &ldquo;add coupon code&rdquo;
                  must queue through Frontend, then Backend, then DBA. Because DBAs sit across all features, tables
                  share foreign keys and every change needs lockstep coordination.
                </li>
                <li>
                  <strong>Panel B (Stream-Aligned Squads):</strong> Each squad aligns 1-to-1 with a Parnas module
                  (Orders, Billing, Catalog). Notice they can still deploy inside a single Modular Monolith binary—the
                  key change is <em>code and schema ownership</em>, not necessarily separate servers.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'swe-02-s1b-single-writer-rule',
          title: 'The Single-Writer Schema Rule & "Reorg Without Data Split"',
          subtitle: 'Why splitting teams on an org chart fails if everyone still writes to the same database tables',
          tag: 'Ownership Invariant',
          fragments: 2,
          takeaway:
            'Two teams must never write to the same database table; reorganizing squads without splitting table ownership leaves Conway coupling intact.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="invariant" title="Single-Writer Schema Ownership Invariant">
                Every database table (or logical schema) has <strong>exactly one owning module/team</strong> with write
                permission. Other modules read only through the owner&apos;s versioned public API or subscribed domain
                events—never via direct cross-domain SQL <span className="mono">JOIN</span> or{' '}
                <span className="mono">UPDATE</span>.
              </Callout>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Before: Shared Table (CoV + CoM Coupling)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Orders Squad and Billing Squad both run <span className="mono">UPDATE invoices SET status = 3</span>{' '}
                      and join directly onto <span className="mono">invoices.tax_json</span>. Billing cannot rename a
                      column without breaking Orders in production.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      After: Private Schema + Public Contract
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Only Billing writes to <span className="mono">billing.invoices</span>. Orders calls{' '}
                      <span className="mono">billingApi.markPaid(invoiceId)</span> or emits an{' '}
                      <span className="mono">OrderConfirmed</span> event. Billing can migrate its tables freely.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title='Common Failure Mode: "Reorg Without Data Split"'>
                  Leadership announces vertical squads in a town hall, yet all 4 squads still write migrations against one
                  shared schema with cross-domain foreign keys. The result is false autonomy: squads collide on every
                  migration and blame each other for broken builds.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Database tables are the stickiest form of connascence (Static Name/Type plus Dynamic Value{' '}
                <code>CoV</code>). When two teams both mutate the same table, they share a secret—the schema layout and
                state-transition rules—making independent deploys impossible.
              </p>
              <p>
                Notice you do not need separate database servers to enforce Single-Writer Ownership inside a Modular
                Monolith: separate Postgres schemas (<code>orders.*</code> vs. <code>billing.*</code>) or strict CI
                static checks on repository imports achieve isolation at near-zero latency.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-02-modular-monolith-vs-micro',
      number: '2.2.2',
      title: 'Modular Monoliths vs. Premature Microservices',
      depth: 'internals',
      summary:
        'Why network boundaries do not create modularity, the latency and distributed-schema cost of premature microservices, and objective criteria for service extraction.',
      terms: ['Modular Monolith', 'Distributed Monolith', 'IPC vs RPC Cost', 'Schema Coupling'],
      slides: [
        {
          id: 'swe-02-s2a-logical-vs-physical',
          title: 'Logical Modularity vs. Physical Deployment Topology',
          subtitle: 'Modularity is a code-boundary property (Parnas), NOT a network-deployment property',
          tag: 'Architecture Matrix',
          fragments: 2,
          takeaway:
            'Splitting tangled code across network hops creates a Distributed Monolith—keeping all the coupling while adding network failures and latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto' }}>
                <div className="panel-box-title">2×2 Architecture Matrix: Logical Boundaries × Physical Deployment</div>
                <table className="state-trace-table" style={{ width: '100%', fontSize: '0.78rem' }}>
                  <thead>
                    <tr>
                      <th>Logical \ Physical</th>
                      <th>Single Process (1 Deployable)</th>
                      <th>Distributed Services (Network Hops)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong style={{ color: 'var(--ok)' }}>Clean Parnas Modules</strong>
                      </td>
                      <td>
                        <strong style={{ color: 'var(--ok)' }}>Modular Monolith:</strong> Fast in-process calls,
                        single ACID DB, strict CI privacy gates. Best default.
                      </td>
                      <td>
                        <strong style={{ color: 'var(--accent)' }}>Well-Factored Microservices:</strong> Independent
                        scaling &amp; blast-radius isolation once boundaries are proven.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong style={{ color: 'var(--danger)' }}>Tangled (Big Ball of Mud)</strong>
                      </td>
                      <td>
                        <strong style={{ color: 'var(--warn)' }}>Classic Monolith:</strong> Messy coupling, but fast
                        local calls and still refactorable in one IDE/PR.
                      </td>
                      <td>
                        <strong style={{ color: 'var(--danger)' }}>Distributed Monolith (Worst):</strong> Network
                        timeouts, partial failures, AND lockstep deploys!
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Key Mechanics Glossary (Plain English)</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem 0.9rem',
                      fontSize: '0.76rem',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong className="mono">IPC</strong>: Inter-Process Communication (OS calls between processes on one host).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong className="mono">RPC</strong>: Remote Procedure Call (invoking code over a network socket).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong className="mono">gRPC</strong>: Binary HTTP/2 RPC framework using Protocol Buffers.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong className="mono">Serde</strong>: Serialization &amp; Deserialization (struct ↔ JSON/bytes).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong className="mono">ACID</strong>: Single-DB transaction guarantee (all-or-nothing commit).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong className="mono">Saga</strong>: Multi-step distributed workflow using compensating undo actions.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="The Distributed Monolith Trap">
                  Teams that cannot keep clean module boundaries inside one process almost never keep clean boundaries
                  over gRPC either—they simply trade a fast compile error for a{' '}
                  <span className="mono">504 Gateway Timeout</span> and cross-service lockstep deploys.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the most important distinction in modern backend architecture: <strong>logical modularity</strong>{' '}
                (whether <code>Orders</code> hides its internals from <code>Billing</code>) is completely orthogonal to{' '}
                <strong>physical deployment</strong> (whether they run in one OS process or two Kubernetes pods).
              </p>
              <p>
                In a Modular Monolith, refactoring a boundary takes one pull request and a compiler check. In a
                Distributed Monolith, the exact same boundary mistake requires multi-quarter wire protocol versioning
                plus distributed Saga error handling.
              </p>
            </div>
          ),
        },
        {
          id: 'swe-02-s2-monolith-vs-micro',
          title: 'Boundary Call Latency Tax & Legitimate Extraction Triggers',
          subtitle: 'Every time a function call becomes a network hop, latency jumps 10,000x–100,000x',
          tag: 'Cost Model',
          fragments: 2,
          takeaway:
            'Start with a strictly enforced Modular Monolith; extract a microservice only when scaling, compliance isolation, or org-deploy contention justifies the network tax.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Boundary Crossing Latency Tax (Log Scale, Nanoseconds)"
                defaultScale="log"
                items={[
                  {
                    label: 'In-Process Module Interface (Modular Monolith)',
                    sublabel: 'Compile-time checked interface / vtable call, zero serde',
                    value: 100,
                    displayValue: '~10–100 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'Same-Host Unix Domain Socket IPC',
                    sublabel: 'Syscall + context switch + payload copy',
                    value: 15_000,
                    displayValue: '~15 us',
                    tone: 'accent',
                  },
                  {
                    label: 'Intra-AZ gRPC / HTTP2 Microservice Call',
                    sublabel: 'TCP + TLS + Protobuf/JSON serde + thread wake',
                    value: 1_500_000,
                    displayValue: '~1.5 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'Cross-AZ Retry + Distributed Lock / Saga',
                    sublabel: 'Tail amplification + network partition handling',
                    value: 15_000_000,
                    displayValue: '~15+ ms',
                    tone: 'danger',
                  },
                ]}
                footnote="A 10,000x–100,000x latency jump occurs the moment a function boundary becomes a network hop."
              />

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Premature Microservices Hurt</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.5 }}>
                      <li>
                        <strong>Wrong secrets frozen in wire APIs:</strong> Moving a function between modules becomes a
                        multi-quarter Expand–Contract migration.
                      </li>
                      <li>
                        <strong>Serde &amp; partial failure tax:</strong> Calls that took 50 ns in RAM now need
                        timeouts, retries, and circuit breakers.
                      </li>
                      <li>
                        <strong>ACID lost:</strong> Single-DB transactions become eventual Sagas and idempotency tables.
                      </li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Legitimate Extraction Triggers</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.5 }}>
                      <li>
                        <strong>Asymmetric Resource Scaling:</strong> e.g., GPU inference or video transcoding vs.
                        lightweight CRUD APIs.
                      </li>
                      <li>
                        <strong>Hard Blast-Radius / Compliance Isolation:</strong> PCI cardholder vault or untrusted
                        sandbox isolated from main API.
                      </li>
                      <li>
                        <strong>Org Release Contention:</strong> 50+ engineers hitting merge-queue bottlenecks on a single
                        repo or runtime.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Monolith-First Heuristic (Martin Fowler)">
                  Earn the network hop. Build a Modular Monolith first while domain boundaries are still volatile; extract
                  individual modules into services only after secrets stabilize and an extraction trigger hits.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through the log-scale latency jump on the chart:
              </p>
              <ul>
                <li>
                  <strong>~10–100 ns:</strong> An in-process interface call passes a pointer in CPU registers with zero
                  serialization.
                </li>
                <li>
                  <strong>~15 us:</strong> Even same-host Unix domain socket IPC costs ~150x–1,500x more due to kernel
                  syscalls and buffer copies.
                </li>
                <li>
                  <strong>~1.5 ms to 15+ ms:</strong> Intra-AZ gRPC adds TCP, TLS, Protobuf/JSON serialization, and
                  scheduler wakeup; adding retries or cross-AZ Saga coordination pushes single-hop overhead into tens of
                  milliseconds.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-02-s2b-extraction-readiness',
          title: 'Safe Extraction Playbook: 4 Steps Before Splitting a Service',
          subtitle: 'How to prepare a module inside a Modular Monolith so network extraction changes zero domain logic',
          tag: 'Migration Trace',
          fragments: 1,
          takeaway:
            'Only extract a module into a separate service after enforcing a single facade, severing cross-module SQL joins, and decoupling side effects via events.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Extracting the Billing Module Safely (4-Step Readiness Progression)"
                columns={['Boundary Property', 'Current State', 'Target / Change']}
                steps={[
                  {
                    label: '1. Enforce Public Facade',
                    status: 'fault',
                    summary:
                      'Route all incoming calls from Orders through BillingApi; block direct imports of billing/internal/*.',
                    state: {
                      'Incoming Edges': '14 internal imports',
                      'SQL Foreign Keys': 'orders.bill_id -> billing',
                      'Side Effects': 'Sync function calls',
                      'Deployment': 'Single Monolith (In-Proc)',
                    },
                  },
                  {
                    label: '2. Sever Foreign-Key Joins',
                    status: 'normal',
                    summary:
                      'Replace cross-module SQL JOINs with scalar ID references and explicit BillingApi queries.',
                    state: {
                      'Incoming Edges': '1 facade (BillingApi)',
                      'SQL Foreign Keys': 'None (scalar IDs only)',
                      'Side Effects': 'Sync facade calls',
                      'Deployment': 'Single Monolith (In-Proc)',
                    },
                  },
                  {
                    label: '3. Async Event Bus',
                    status: 'normal',
                    summary:
                      'Move non-blocking notifications (OrderConfirmed) onto an in-process domain event bus.',
                    state: {
                      'Incoming Edges': '1 facade (BillingApi)',
                      'SQL Foreign Keys': 'None (isolated schema)',
                      'Side Effects': 'In-proc async event bus',
                      'Deployment': 'Single Monolith (Ready!)',
                    },
                  },
                  {
                    label: '4. Swap Transport to RPC/Saga',
                    status: 'ok',
                    summary:
                      'Only now move Billing to its own process & DB—replacing the adapter behind BillingApi with gRPC + Saga/outbox.',
                    state: {
                      'Incoming Edges': 'gRPC BillingClient adapter',
                      'SQL Foreign Keys': 'Separate Billing DB',
                      'Side Effects': 'Outbox + Kafka/SQS',
                      'Deployment': 'Extracted Microservice',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Modular Monolith Extraction Readiness Rule">
                  A module inside a monolith is ready to become a microservice ONLY when: (1) all incoming calls cross a
                  single explicit facade interface, (2) it holds zero foreign-key joins into other modules&apos; tables,
                  and (3) cross-module notifications already flow through an internal event bus.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why Steps 1–3 happen <em>inside the monolith</em> before any network hop is introduced:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Facade):</strong> Exposes the true call surface so you know exactly what RPC endpoints
                  will be needed later.
                </li>
                <li>
                  <strong>Step 2 (Sever Joins):</strong> Eliminating cross-domain SQL joins is the hardest data refactor—it
                  is far easier to benchmark and debug while both schemas still live in one Postgres cluster.
                </li>
                <li>
                  <strong>Step 3 (In-Process Event Bus):</strong> Tests eventual consistency semantics without network
                  flakiness yet.
                </li>
                <li>
                  <strong>Step 4 (Swap Transport):</strong> Once Steps 1–3 pass in production, extracting the physical
                  service becomes a mechanical adapter swap rather than a risky rewrite.
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-02-fitness-functions-sota',
      number: '2.2.3',
      title: 'Automated Architectural Fitness Functions, 2024–2026 SOTA & Lab',
      depth: 'sota',
      summary:
        'Encoding architectural invariants as automated CI gates (ArchUnit, dependency-cruiser, import-linter, Go internal/), preventing AI-era import sprawl, and exercising the Connascence & Fitness Lab.',
      terms: ['Architectural Fitness Function', 'ArchUnit', 'dependency-cruiser', 'Evolutionary Architecture'],
      slides: [
        {
          id: 'swe-02-s3-fitness-functions',
          title: 'CI Structural Gates: Architectural Fitness Functions',
          subtitle: 'Ford, Parsons & Kua: An architectural fitness function provides an objective integrity assessment of some architectural characteristic',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'Architecture diagrams in Confluence rot within weeks; automated CI fitness functions block cyclic imports and boundary leaks on every PR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Executable Module-Boundary Enforcement in CI"
                filename="ModularMonolithFitnessTest.java"
                language="rust"
                code={FITNESS_FUNCTION_CODE}
                steps={[
                  {
                    title: '1. Acyclic Slice Graph Gate',
                    lines: [1, 2, 3, 4, 5, 6, 7],
                    tag: 'DAG Invariant',
                    explanation:
                      'Automatically fails the build if orders imports billing AND billing imports orders—catching dependency cycles at PR merge time.',
                  },
                  {
                    title: '2. Parnas Secret Encapsulation Gate',
                    lines: [9, 10, 11, 12, 13],
                    tag: 'Privacy Boundary',
                    explanation:
                      'Forbids orders from reaching into billing.internal or billing.repo tables directly; only billing.api is public.',
                  },
                  {
                    title: '3. Hexagonal / Clean Layer Direction',
                    lines: [15, 16, 17, 18, 19],
                    tag: 'Stability Rule',
                    explanation:
                      'Ensures core domain logic stays free of HTTP/gRPC framework coupling so transport swaps remain localized.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">2024–2026 Ecosystem Tooling Across Stacks</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.6rem',
                      fontSize: '0.78rem',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                        TS / JS: dependency-cruiser · Nx boundaries
                      </div>
                      <div style={{ color: 'var(--text-secondary)' }}>
                        Enforces package-tag DAGs and blocks deep relative imports across monorepo workspace modules.
                      </div>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>
                        JVM / Py / Go: ArchUnit · Spring Modulith · import-linter · Go internal/
                      </div>
                      <div style={{ color: 'var(--text-secondary)' }}>
                        Compiler- or CI-enforced visibility preventing cross-slice internal package leaks.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="research" title="Evolutionary Architecture (Ford, Parsons, Kua & Sadalage)">
                  Just as unit tests guard functional behavior during refactors, <strong>structural fitness functions</strong>{' '}
                  guard modularity invariants on every commit—allowing architectures to evolve continuously without
                  rotting into a Big Ball of Mud.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through the three rules in <code>ModularMonolithFitnessTest.java</code>:
              </p>
              <ol>
                <li>
                  <strong>Rule 1 (Lines 4–7):</strong> Guarantees the module graph remains a Directed Acyclic Graph
                  (DAG). Once <code>orders</code> and <code>billing</code> mutually import each other, neither can be
                  tested, reasoned about, or extracted independently.
                </li>
                <li>
                  <strong>Rule 2 (Lines 9–13):</strong> Turns Parnas information hiding into a compiler-like check. Even
                  if a developer creates a public helper class inside <code>billing.repo</code>, CI rejects any PR from{' '}
                  <code>orders</code> that imports it.
                </li>
                <li>
                  <strong>Rule 3 (Lines 15–19):</strong> Keeps domain logic independent of HTTP/gRPC frameworks so you
                  can test business invariants without booting web servers.
                </li>
              </ol>
            </div>
          ),
          references: [
            {
              label: 'Building Evolutionary Architectures (2nd Edition)',
              authors: 'Neal Ford, Rebecca Parsons, Patrick Kua, Pramod Sadalage',
              year: 2022,
              note: "O'Reilly Media — formalizes continuous Architectural Fitness Functions.",
            },
          ],
        },
        {
          id: 'swe-02-s3b-ai-drift-check',
          title: 'Defending Against AI-Era Architectural Drift & Ratchet Rollout',
          subtitle: 'Why LLM coding agents accelerate boundary decay—and how deterministic CI gates + freeze-lists stop it',
          tag: 'AI-Era Defense & Check',
          fragments: 2,
          takeaway:
            'AI coding assistants optimize locally to pass unit tests and happily import internal symbols unless deterministic CI gates and freeze-list ratchets block drift.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why AI-Assisted Coding Increases Fitness-Function ROI</div>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  In 2024–2026 monorepos, AI coding agents optimize locally to make the active test pass quickly. If{' '}
                  <span className="mono">orders/</span> needs a discount helper, an agent will happily reach directly into{' '}
                  <span className="mono">billing/internal/tax_repo.ts</span> unless a machine-checked CI fitness
                  function immediately rejects the import inside the agent&apos;s feedback loop.
                </p>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  prompt="After adopting AI coding assistants across a 60-engineer TypeScript monorepo, PR velocity doubles—but engineers notice orders/ silently importing internal ORM models from billing/internal/ and forming 4 circular module dependencies. What is the highest-leverage durable fix?"
                  scenario="Staff engineer stabilizing rapid architectural drift in CI."
                  options={[
                    { id: 'a', label: 'Add a slide to quarterly onboarding reminding engineers not to cross module boundaries.' },
                    { id: 'b', label: 'Ban AI coding assistants on the backend until the architecture is rewritten.' },
                    { id: 'c', label: 'Extract billing/ into a separate Kubernetes cluster immediately without breaking the cycles first.' },
                    {
                      id: 'd',
                      label:
                        'Configure dependency-cruiser / ESLint module-boundary fitness functions in CI to fail PRs on cycles or internal/* imports, then burn down existing violations incrementally.',
                    },
                  ]}
                  correctId="d"
                  explanation="AI agents optimize locally for passing the immediate test and happily import whatever internal symbol is in scope. Only deterministic CI structural gates (dependency-cruiser, Nx module boundaries, ArchUnit, Go internal/) block architectural drift before merge."
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Staff Ratchet Strategy: The Freeze-List Pattern">
                  Do not wait until a legacy repo has 0 violations to turn on CI fitness functions! Record existing
                  violations in a baseline freeze-list (e.g., ArchUnit <span className="mono">FreezingArchRule</span> or{' '}
                  <span className="mono">dependency-cruiser</span> baseline), fail CI on any <em>new</em> violation, and
                  auto-shrink the freeze-list whenever teams clean up old edges.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Two operational takeaways for Staff+ engineers rolling out fitness functions in real organizations:
              </p>
              <ol>
                <li>
                  <strong>Put the check where developers and AI agents iterate:</strong> Fast local lint/test feedback
                  (seconds, not 40-minute nightly builds) lets both humans and coding agents see and fix a boundary
                  violation before opening a PR.
                </li>
                <li>
                  <strong>Use the Ratchet / Freeze-List:</strong> On a 500k-LOC repo with 180 pre-existing boundary
                  leaks, a strict gate without a freeze-list blocks all product work. Freezing the 180 existing leaks
                  stops the bleeding on day one while allowing gradual burn-down.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'swe-02-s4-lab',
          title: 'Interactive Lab: Connascence Refactoring & CI Fitness Gate',
          subtitle: 'Compare Flowchart vs. Parnas boundaries, weaken dynamic connascence, and pass the CI structural check',
          tag: 'Interactive Lab',
          takeaway:
            'Parnas encapsulation + weakening CoP/CoM/CoE/CoI edges + CI fitness gates keep modular monoliths fast and evolvable.',
          visual: <ConnascenceFitnessArchLab />,
          notes: (
            <div>
              <p>
                Follow this guided 4-step walkthrough inside the lab above:
              </p>
              <ol>
                <li>
                  <strong>Inspect the broken baseline:</strong> With <em>Chronological Flowchart</em> and{' '}
                  <em>Order ↔ Billing Cycle: Present</em>, notice the CI Fitness Gate fails with <strong>3 structural
                  violations</strong> and a high Connascence Risk Index.
                </li>
                <li>
                  <strong>Switch to Parnas Information Hiding:</strong> Under <em>1. Decomposition Criterion</em>, click{' '}
                  <em>Parnas Information Hiding</em>. Watch the cycle violation clear and Connascence Risk drop by 45%
                  from tighter locality—yet CI still fails on the two dynamic edges (<code>CoE</code> and <code>CoI</code>).
                </li>
                <li>
                  <strong>Weaken all 4 Connascence edges:</strong> Click each card under{' '}
                  <em>Cross-Boundary Connascence Edges</em> (<code>CoP → CoN</code>, <code>CoM → CoT</code>,{' '}
                  <code>CoE → CoT</code>, <code>CoI → CoN</code>) until the CI Fitness Gate turns{' '}
                  <strong>PASS (0 architectural violations)</strong>.
                </li>
                <li>
                  <strong>Test Premature Microservices:</strong> Toggle <em>2. Deployment Topology</em> to{' '}
                  <em>Premature Microservices</em> (try clicking Reset first too) to observe the{' '}
                  <strong>35,000x latency jump</strong> (<code>120 ns</code> → <code>4.2 ms</code>) and the{' '}
                  <em>Distributed Monolith</em> warning when boundaries are split over the network before weakening
                  connascence.
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
  ],
};
