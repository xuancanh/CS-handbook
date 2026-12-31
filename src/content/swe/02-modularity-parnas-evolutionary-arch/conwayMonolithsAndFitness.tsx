import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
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
        Owns Orders Secret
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
        Owns Ledger Secret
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
        Owns Index Secret
      </text>

      <text x="613" y="202" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Clean public module contracts emerge naturally from team ownership
      </text>
    </svg>
  );
}

const FITNESS_FUNCTION_CODE = `// CI Architectural Fitness Function (ArchUnit / Java-Kotlin or dependency-cruiser TS)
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
          id: 'swe-02-s1-conway',
          title: 'Conway’s Law & Deliberate Org-Architecture Alignment',
          subtitle: 'Melvin Conway (Datamation 1968): Four groups building a compiler will ship a 4-pass compiler',
          tag: 'Socio-Technical',
          fragments: 2,
          takeaway:
            'If your team structure fights your architecture diagram, Conway’s Law wins every time—reshape teams to match desired module boundaries.',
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
                    <div className="panel-box-title">Why Silos Cause Architectural Decay</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      When a single DBA team owns all tables across 6 product domains, engineers optimize for
                      convenient SQL joins across domain tables instead of clean APIs. Communication friction across
                      organizational silos is mirrored directly as cross-domain schema coupling.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">The Inverse Conway Maneuver</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of drawing an idealized domain diagram and expecting siloed teams to respect it, form
                      cross-functional stream-aligned squads around each bounded Parnas module—owning API, domain
                      logic, and private persistence schema end-to-end.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Single-Writer Schema Ownership">
                  Two teams must NEVER write directly to the same database table. Cross-module reads go exclusively
                  through the owning module&apos;s versioned public contract or published domain events.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Harvard Business School&apos;s &ldquo;Mirroring Hypothesis&rdquo; (Colfer &amp; Baldwin, 2016) empirically
                confirmed Melvin Conway&apos;s 1968 observation across hundreds of software and hardware projects:
                tightly coupled org charts reliably produce tightly coupled codebases. The Inverse Conway Maneuver turns
                that constraint into a design lever.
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
          id: 'swe-02-s2-monolith-vs-micro',
          title: 'The Distributed Monolith Trap & Call-Boundary Cost',
          subtitle: 'Modularity is a logical boundary property (Parnas), NOT a physical network deployment property',
          tag: 'Architecture Trade-Offs',
          fragments: 2,
          takeaway:
            'Start with a strictly enforced Modular Monolith; extract a microservice only when scaling, fault isolation, or org-deploy cadence genuinely demands a network hop.',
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
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.5 }}>
                      <li><strong>Wrong boundaries frozen in wire schemas:</strong> Splitting before domain secrets stabilize turns a local refactor into a multi-quarter Expand–Contract migration.</li>
                      <li><strong>Distributed Monolith:</strong> Services share a DB or require lockstep deploys, giving you network failure modes with zero independent deployability.</li>
                      <li><strong>ACID lost:</strong> Local DB transactions become eventual sagas, compensations, and idempotency tables.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Legitimate Triggers to Extract a Service</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.5 }}>
                      <li><strong>Asymmetric Resource Scaling:</strong> e.g., GPU inference / video transcoding vs. CRUD API.</li>
                      <li><strong>Hard Blast-Radius / Compliance Isolation:</strong> PCI cardholder vault isolated from marketing API.</li>
                      <li><strong>Independent Release Cadence at Scale:</strong> 50+ engineers hitting merge-queue contention on one repo/runtime.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Modular Monolith Extraction Readiness Rule">
                  A module inside a monolith is ready to become a microservice ONLY when: (1) its incoming edges cross a
                  single explicit facade interface, (2) it holds zero foreign-key joins into other modules&apos; tables, and
                  (3) all cross-module notifications already flow through an internal async event bus.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the irony: teams that cannot maintain clean Parnas module boundaries inside a single process
                almost never maintain clean boundaries over gRPC either—they simply replace a compile error with a{' '}
                <code>504 Gateway Timeout</code> and a shared database schema. Build a Modular Monolith first (often
                called &ldquo;Monolith-First&rdquo; by Martin Fowler), enforce module privacy in CI, and extract
                selectively when physics or org scale demands it.
              </p>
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
                  <div className="panel-box-title">2024–2026 Ecosystem Tooling &amp; AI-Drift Defense</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.6rem',
                      fontSize: '0.78rem',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>TypeScript / JS: dependency-cruiser · Nx boundaries</div>
                      <div style={{ color: 'var(--text-secondary)' }}>Enforces package-tag DAGs &amp; blocks deep relative imports across workspace modules.</div>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>JVM / Python / Go: ArchUnit · Spring Modulith · import-linter · Go internal/</div>
                      <div style={{ color: 'var(--text-secondary)' }}>Compiler/CI-enforced visibility preventing cross-slice internal leaks.</div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <CheckQuestion
                  prompt="After adopting AI coding assistants across a 60-engineer TypeScript monorepo, PR velocity doubles—but engineers notice `orders/` silently importing internal ORM models from `billing/internal/` and forming 4 circular module dependencies. What is the highest-leverage durable fix?"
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
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how 2024–2026 AI-assisted coding dramatically raises the ROI of structural fitness functions:
                LLMs have zero innate awareness of your team&apos;s unwritten Parnas boundaries unless those rules are
                machine-checked in CI and surfaced as immediate lint/test failures inside the developer&apos;s or
                agent&apos;s feedback loop.
              </p>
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
                Try breaking the Order &harr; Billing cycle and refactoring each cross-boundary Connascence edge in the
                lab. Observe how premature microservices multiply boundary call latency by 35,000x while still
                suffering from distributed schema coupling unless the underlying Parnas boundaries are clean first.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
