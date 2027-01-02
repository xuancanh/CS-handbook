import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';
import { HexagonalFitnessBoundaryLab } from './labs/HexagonalFitnessBoundaryLab';

export const modularMonolithsAndFitnessTopic: Topic = {
  id: 'modular-monoliths-and-fitness',
  number: '7.2',
  title: 'Modular Monoliths & Automated Fitness Functions',
  summary:
    'Getting microservice-grade module boundaries without distributed-system tax — and locking them in CI with ArchUnit, Spring Modulith, and package visibility.',
  status: 'ready',
  sections: [
    {
      id: 'modular-vs-distributed-monolith',
      number: '7.2.1',
      title: 'Avoiding Distributed Monoliths & Enforcing Boundaries in CI',
      depth: 'sota',
      summary:
        'Why most teams should start with a well-bounded modular monolith, plus automated architecture fitness functions.',
      terms: ['Modular Monolith', 'Distributed Monolith', 'Architecture Fitness Function', 'ArchUnit', 'Package Visibility'],
      slides: [
        {
          id: 'mod-mono-vs-dist-mono',
          title: 'Modular Monolith vs Distributed Monolith (The Worst of Both Worlds)',
          subtitle: 'Physical network boundaries do NOT fix logical coupling',
          tag: 'Trade-offs',
          fragments: 1,
          takeaway: 'If Service A cannot deploy without Service B, you built a Distributed Monolith with network latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok)' }}>
                  <div className="panel-box-title">Modular Monolith</div>
                  <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li>In-process calls (&lt; 100 ns) &amp; single deployment</li>
                    <li>Strict module visibility + separate DB schemas</li>
                    <li>Easy atomic local transactions &amp; refactors</li>
                    <li>Extract to microservice later in 1 PR if scale demands</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger)' }}>
                  <div className="panel-box-title">Distributed Monolith</div>
                  <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li>12 microservices sharing ONE database schema</li>
                    <li>Lock-step deploys &amp; synchronous fan-out chains</li>
                    <li>Network RTT, retries, partial failure, tracing tax</li>
                    <li>All the complexity of distribution, zero autonomy</li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <MetricChart
                  title="Cross-Module Call Latency & Operational Overhead (log scale)"
                  defaultScale="log"
                  items={[
                    { label: 'Modular Monolith call', sublabel: 'In-process function/interface', value: 0.1, displayValue: '~0.1 us', tone: 'ok' },
                    { label: 'Same-AZ gRPC call', sublabel: 'TCP + TLS + protobuf ser/de', value: 450, displayValue: '~450 us', tone: 'warn' },
                    { label: '3-hop Sync Microservice chain', sublabel: 'Amplified tail latency (p99)', value: 6500, displayValue: '~6.5 ms', tone: 'danger' },
                  ]}
                  footnote="Approximate relative latencies illustrating why premature service splitting destroys debuggability and tail latency."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the chart uses a <strong>log scale</strong>: an in-process module call is roughly{' '}
                <strong>4,500&times; faster</strong> than a single network RPC and avoids retries, idempotency keys,
                circuit breakers, and distributed transactions.
              </p>
              <p>
                <strong>Why do modular monoliths decay?</strong> Only because teams rely on slide decks and tribal
                memory instead of compiler/CI enforcement. Under deadline pressure, someone imports{' '}
                <code>billing.internal.InvoiceEntity</code> directly from <code>orders</code>. Six months later, every
                module imports every other module. The fix is <strong>Automated Architecture Fitness Functions</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'fitness-functions-code',
          title: 'Automated Fitness Functions: ArchUnit, Spring Modulith & Visibility',
          subtitle: 'Turning architecture diagrams into failing CI unit tests',
          tag: 'Enforcement',
          visual: (
            <CodeWalkthrough
              title="CI Fitness Check Enforcing Module & Hexagonal Rules"
              filename="arch_check.py"
              language="python"
              code={`# Conceptual equivalent of ArchUnit / import-linter / eslint-plugin-boundaries
# Runs in CI on every PR in < 1 second!
ALLOWED_IMPORTS = {
    "orders.domain":   set(),                       # pure core: NO external deps
    "orders.ports":    {"orders.domain", "billing.api"},
    "adapters.http":   {"orders.ports"},
    "adapters.db":     {"orders.ports"},
    "billing.internal":{"billing.api"},             # cannot touch orders!
}

def verify_imports(edges: list[tuple[str, str]]) -> list[str]:
    violations = []
    for src, dst in edges:
        if dst not in ALLOWED_IMPORTS.get(src, set()):
            violations.append(f"FORBIDDEN: {src} -> {dst}")
    return violations`}
              steps={[
                {
                  title: '1. Pure domain has an empty allow-list',
                  lines: [3, 4],
                  explanation:
                    'If anyone adds import sqlalchemy or import requests inside orders.domain, CI fails immediately.',
                },
                {
                  title: '2. Cross-module imports must target public .api only',
                  lines: [5, 8],
                  explanation:
                    'orders.ports may call billing.api, never billing.internal. billing.internal cannot cycle back into orders.',
                },
                {
                  title: '3. Deterministic CI gate replaces manual policing',
                  lines: [11, 12, 13, 14, 15, 16],
                  explanation:
                    'Every language has a production tool: ArchUnit / Spring Modulith (Java), NetArchTest (.NET), import-linter (Python), dependency-cruiser / eslint-plugin-boundaries (TS), workspace crates (Rust).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Ford, Parsons, and Kua coined <strong>Architecture Fitness Functions</strong> in <em>Building
                Evolutionary Architectures</em>: automated, objective checks that run in CI to guard structural
                qualities — just like unit tests guard functional behavior.
              </p>
              <p>
                <strong>Best practice (2024–2026):</strong> Combine <em>language visibility</em> (Java package-private,
                Rust <code>pub(crate)</code>, Go <code>internal/</code> packages, TypeScript barrel exports) with a CI
                boundary test so violations fail on the developer&rsquo;s laptop before a PR is even opened.
              </p>
            </div>
          ),
        },
        {
          id: 'hex-fitness-lab-slide',
          title: 'Interactive Lab: Hexagonal Boundary & ArchUnit CI Gate',
          subtitle: 'Toggle dependency edges to trigger real rule violations and watch unit-test speed collapse',
          tag: 'Lab',
          visual: <HexagonalFitnessBoundaryLab />,
          notes: (
            <div>
              <p>
                Try breaking the architecture on purpose:
              </p>
              <ol>
                <li>
                  Click <strong>Order.save() imports SqlClient</strong> — watch the CI gate flip to <code>FAIL</code>{' '}
                  and unit test runtime jump from <strong>0.4 ms to 180 ms</strong>.
                </li>
                <li>
                  Toggle both <strong>Orders queries Billing.invoices_table</strong> and{' '}
                  <strong>Billing calls Order.markPaid()</strong> to see how quickly a modular monolith degenerates into
                  a circular Big Ball of Mud.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'fitness-check',
          title: 'Checkpoint: Modular Monolith Discipline',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which mechanism prevents a modular monolith from quietly decaying into a Big Ball of Mud across 25 engineers over two years?"
              options={[
                { id: 'a', label: 'A Confluence wiki diagram updated once per quarter.' },
                { id: 'b', label: 'Splitting immediately into 25 microservices that share one Postgres schema.' },
                { id: 'c', label: 'Automated CI fitness functions (e.g., ArchUnit / Go internal / Rust crates) enforcing acyclic module APIs.' },
                { id: 'd', label: 'Making every class and helper method public so teams never feel blocked.' },
              ]}
              correctId="c"
              explanation="Only compiler-enforced visibility and automated CI fitness functions reliably stop accidental cross-module shortcuts and dependency cycles under delivery pressure."
            />
          ),
          notes: (
            <div>
              <p>
                Remember the Staff mantra: <em>&ldquo;What is not automatically enforced will eventually be violated.&rdquo;</em>
                Even a 15-line ArchUnit or <code>dependency-cruiser</code> rule keeps boundaries crisp for years.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
