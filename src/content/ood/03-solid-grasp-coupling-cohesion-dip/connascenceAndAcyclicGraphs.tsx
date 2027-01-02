import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';
import { ConnascenceDipGraphLab } from './labs/ConnascenceDipGraphLab';

function ConnascenceLadderSvg() {
  return (
    <svg
      viewBox="0 0 780 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Connascence strength ladder from weakest static Name coupling up to strongest dynamic Identity coupling"
    >
      <text x="390" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Connascence Strength Ladder (Bottom = Weakest / Best, Top = Strongest / Riskiest)
      </text>

      {/* Static left column */}
      <text x="195" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        STATIC (Visible at Compile Time)
      </text>
      <rect x="30" y="60" width="330" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="195" y="80" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--warn)">
        4. Algorithm (CoA) — e.g. matching hash/cipher
      </text>
      <rect x="30" y="99" width="330" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="195" y="119" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--warn)">
        3. Position (CoP) — arg order matters
      </text>
      <rect x="30" y="138" width="330" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="195" y="158" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--accent)">
        2. Meaning (CoM) — magic numbers / strings
      </text>
      <rect x="30" y="177" width="330" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="195" y="197" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        1. Name &amp; Type (CoN / CoT) — Safest Baseline
      </text>

      {/* Dynamic right column */}
      <text x="585" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        DYNAMIC (Runtime Only — Hardest to Debug)
      </text>
      <rect x="420" y="60" width="330" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="585" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        8. Identity (CoI) — must reference same instance
      </text>
      <rect x="420" y="99" width="330" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="585" y="119" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--danger)">
        7. Values (CoV) — multiple fields sync together
      </text>
      <rect x="420" y="138" width="330" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="585" y="158" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--danger)">
        6. Timing (CoT) — race conditions / sleep hacks
      </text>
      <rect x="420" y="177" width="330" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="585" y="197" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--warn)">
        5. Execution Order (CoE) — call A before B
      </text>

      <text x="390" y="232" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Refactor rule: Strength down · Locality closer · Degree fewer callers
      </text>
    </svg>
  );
}

export const connascenceAndAcyclicGraphsTopic: Topic = {
  id: 'connascence-and-acyclic-graphs',
  number: '3.2',
  title: 'Connascence & the Acyclic Dependencies Principle',
  summary:
    'Turning vague "low coupling" advice into the measurable Connascence taxonomy, breaking package cycles with ADP/SDP/SAP, and enforcing architecture with fitness functions.',
  status: 'ready',
  sections: [
    {
      id: 'ood-s3-4-connascence',
      number: '3.2.1',
      title: 'Connascence: Measuring Coupling Precisely',
      depth: 'concept',
      summary:
        'Meilir Page-Jones’s taxonomy replaces hand-waving about coupling with three concrete axes: Strength, Locality, and Degree.',
      terms: ['Connascence', 'Static vs Dynamic Connascence', 'Locality', 'Degree'],
      slides: [
        {
          id: 'ood-3-4-1-primer',
          title: 'Why "Reduce Coupling" Is Too Vague to Act On',
          subtitle: 'Giving every kind of hidden dependency a name and a severity score',
          tag: 'Motivation & Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Silent Schema Drift</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Two services communicate via a CSV tuple{' '}
                    <code>[userId, isVip, isBanned]</code>. Someone swaps the last two booleans in
                    the producer. Tests compile cleanly — and suddenly every VIP user gets banned
                    in production!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Plain-English Vocabulary Primer</div>
                  <div className="kv-list">
                    <div>
                      <strong>Connascence:</strong> two components share connascence if changing one
                      forces you to change the other to stay correct.
                    </div>
                    <div>
                      <strong>Locality:</strong> how close the coupled pieces live (same function
                      vs. separate microservices).
                    </div>
                    <div>
                      <strong>Degree:</strong> how many callers depend on the same agreement.
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Three Levers to Reduce Risk">
                  Strong connascence (like Position or Timing) is acceptable <em>inside</em> a
                  single tiny function. Across module boundaries, always pull coupling toward{' '}
                  <strong>weaker form</strong>, <strong>higher locality</strong>, and{' '}
                  <strong>lower degree</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of Connascence as the periodic table of coupling. Once a team learns terms like
              &ldquo;Connascence of Position&rdquo; and &ldquo;Connascence of Execution Order,&rdquo;
              code review comments turn from vague taste debates (&ldquo;this feels coupled&rdquo;)
              into crisp engineering fixes (&ldquo;this is CoP across 6 callers — wrap the flags in
              a named struct&rdquo;).
            </p>
          ),
        },
        {
          id: 'ood-3-4-2-svg',
          title: 'The Static vs. Dynamic Connascence Ladder',
          subtitle: 'Always convert dynamic runtime agreements into static compile-time contracts',
          tag: 'Visual Model',
          visual: <ConnascenceLadderSvg />,
          notes: (
            <p>
              Notice the divide between the two columns: everything on the left can be caught by
              your compiler, linter, or IDE rename tool. Everything on the right (calling{' '}
              <code>init()</code> before <code>start()</code>, sleeping 200 ms before reading a
              cache, requiring two objects to share the exact same heap lock) fails silently at
              runtime under load!
            </p>
          ),
        },
        {
          id: 'ood-3-4-3-worked',
          title: 'Hand-Worked Example: Refactoring CoP & CoM Down to CoN',
          subtitle: 'Turning a brittle positional call into a self-documenting contract',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Before: CoP + CoM (Fragile)
                </div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    fontSize: '0.78rem',
                  }}
                >
{`// Caller must guess arg order & magic 2!
sendEmail(u, true, false, 2);`}
                </pre>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  After: CoN + CoT (Compiler-Checked)
                </div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    fontSize: '0.78rem',
                  }}
                >
{`sendEmail({
  recipient: u,
  includeReceipt: true,
  isSandbox: false,
  priority: Priority.High,
});`}
                </pre>
              </div>
            </div>
          ),
          notes: (
            <p>
              That single refactor demoted two risky agreements: swapping booleans is now
              impossible (CoP -&gt; CoN), and magic integer <code>2</code> became a typed enum
              <code>Priority.High</code> (CoM -&gt; CoT).
            </p>
          ),
        },
        {
          id: 'ood-3-4-4-check',
          title: 'Retrieval Check: Classifying Connascence',
          subtitle: 'Spot the strongest (riskiest) coupling form',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Service A writes a message into a queue and Service B waits 500 ms with sleep(0.5) assuming Service A finished updating PostgreSQL by then. What form of connascence is this?"
              options={[
                {
                  id: 'a',
                  label: 'Connascence of Name (weakest static form).',
                  detail: 'Nothing here is checked by matching identifier names.',
                },
                {
                  id: 'b',
                  label: 'Connascence of Timing (dynamic, very high risk).',
                  detail: 'Correctness depends on real-time scheduling luck across processes.',
                },
                {
                  id: 'c',
                  label: 'Connascence of Type (safe compile-time form).',
                  detail: 'Types cannot verify a 500 ms database commit race.',
                },
                {
                  id: 'd',
                  label: 'Connascence of Position (argument order).',
                  detail: 'No positional parameter ordering is involved.',
                },
              ]}
              correctId="b"
              explanation="Relying on sleep(0.5) creates dynamic Connascence of Timing: under a GC pause or traffic spike, Service B reads stale data. Replace with the Transactional Outbox pattern or explicit commit-then-publish ordering."
            />
          ),
          notes: (
            <p>
              Any time you spot <code>sleep()</code> in production code or a flaky integration test,
              you are staring directly at Connascence of Timing.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s3-5-adp-sdp-sap',
      number: '3.2.2',
      title: 'Acyclic Dependencies Principle (ADP), SDP & SAP',
      depth: 'mechanism',
      summary:
        'Why package dependency graphs must be DAGs, computing Instability (I), Abstractness (A), and Distance from Main Sequence (D), and testing them interactively.',
      terms: ['ADP', 'DAG', 'Instability Metric', 'Main Sequence'],
      slides: [
        {
          id: 'ood-3-5-1-sequence',
          title: 'The Morning-After Syndrome: Ripple Effect of a Cycle',
          subtitle: 'Why even a single mutual import forces multiple teams into lock-step releases',
          tag: 'Sequence Trace',
          visual: (
            <SequenceDiagram
              title="Build & Release Ripple in a Cyclic Dependency Graph"
              actors={[
                { id: 'orders', label: 'Orders Pkg' },
                { id: 'billing', label: 'Billing Pkg' },
                { id: 'ci', label: 'Release CI' },
              ]}
              steps={[
                {
                  from: 'orders',
                  to: 'billing',
                  label: 'Orders imports Billing.charge()',
                  detail: 'Orders cannot compile or test without Billing.',
                },
                {
                  from: 'billing',
                  to: 'orders',
                  label: 'Billing imports Orders.taxRate()',
                  detail: 'Cycle closed! Now Billing cannot build without Orders either.',
                  kind: 'fault',
                },
                {
                  from: 'ci',
                  to: 'orders',
                  label: 'Single edit in Billing triggers Orders rebuild',
                  detail: 'Both packages now form one inseparable release unit (a distributed monolith in miniature).',
                  kind: 'fault',
                },
              ]}
            />
          ),
          notes: (
            <p>
              The <strong>Acyclic Dependencies Principle (ADP)</strong> states one clean rule:
              &ldquo;Allow no cycles in the component dependency graph.&rdquo; Your module graph
              must always be a <strong>DAG</strong> (Directed Acyclic Graph) so you can build, test,
              and release packages top-down in topological order.
            </p>
          ),
        },
        {
          id: 'ood-3-5-2-derivation',
          title: 'Quantifying Stability & Abstractness (SDP + SAP Metrics)',
          subtitle: 'Robert C. Martin’s component metrics for spotting rigid vs. useless packages',
          tag: 'Formal Metrics',
          visual: (
            <Derivation
              title="Package Coupling Metrics & Distance from Main Sequence"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Afferent & Efferent Coupling',
                  tex: 'C_a = |\\text{incoming callers}|, \\qquad C_e = |\\text{outgoing deps}|',
                  note: 'Where C_a counts external packages depending ON this package (painful to change), and C_e counts external packages THIS package depends on (reasons it may break).',
                },
                {
                  label: 'Instability Metric (I)',
                  tex: 'I = \\frac{C_e}{C_a + C_e} \\in [0, 1]',
                  note: 'I = 0 means maximally stable (many callers, zero outgoing deps). I = 1 means maximally unstable (zero callers, depends on others). SDP: depend in the direction of stability (lower I).',
                },
                {
                  label: 'Abstractness Metric (A)',
                  tex: 'A = \\frac{N_a}{N_c} \\in [0, 1]',
                  note: 'Where N_a is the number of abstract classes/interfaces and N_c is total classes/types in the package. SAP: stable packages (low I) should be abstract (high A) so they stay extensible.',
                },
                {
                  label: 'Distance from the Main Sequence (D)',
                  tex: 'D = |A + I - 1| \\in [0, 1]',
                  note: 'D = 0 is ideal (balanced on the A + I = 1 line). (0, 0) is the Zone of Pain (rigid concrete core); (1, 1) is the Zone of Uselessness (abstract with zero callers).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Don&apos;t obsess over hitting <code>D = 0.00</code> on every package — treat it like a
              radar gauge! Packages stuck near <code>(I = 0, A = 0)</code> (the Zone of Pain) are
              concrete code that half the company depends on, so every tiny edit feels terrifying.
              Exception: standard library primitives like <code>String</code> or <code>Money</code>{' '}
              sit near (0, 0) safely because they almost never change!
            </p>
          ),
        },
        {
          id: 'ood-3-5-3-lab',
          title: 'Interactive Lab: Connascence & DIP Dependency Graph',
          subtitle: 'Flip a cyclic architecture into a clean DAG and watch I, A, and D update live',
          tag: 'Interactive Lab',
          visual: <ConnascenceDipGraphLab />,
          notes: (
            <p>
              Click <strong>Invert via DIP (Acyclic DAG)</strong> and notice how introducing{' '}
              <code>BillingPort</code> (pure interface, <code>A = 1.0, I = 0.0</code>) breaks the
              mutual import cycle and brings every node closer to the main sequence. Then test the
              four Connascence buttons below to practice weakening coupling from Position down to
              Name.
            </p>
          ),
        },
        {
          id: 'ood-3-5-4-check',
          title: 'Retrieval Check: Computing Instability Metric',
          subtitle: 'Verify your understanding of afferent vs. efferent coupling',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="Package AuthCore has Ca = 6 incoming dependent packages and Ce = 2 outgoing dependencies."
              prompt="What is AuthCore's instability I = Ce / (Ca + Ce), and how should you interpret it?"
              options={[
                {
                  id: 'a',
                  label: 'I = 0.75 (mostly unstable, safe to change frequently).',
                  detail: 'That swaps Ca and Ce in the numerator.',
                },
                {
                  id: 'b',
                  label: 'I = 0.33 (computed as Ce / Ca).',
                  detail: 'Denominator must be Ca + Ce = 8, not Ca alone.',
                },
                {
                  id: 'c',
                  label: 'I = 0.25 (fairly stable — 6 packages depend on it, so changes carry high blast radius).',
                  detail: '2 / (6 + 2) = 0.25; AuthCore should stay abstract and change rarely.',
                },
                {
                  id: 'd',
                  label: 'I = 1.00 (maximally unstable because it has outgoing dependencies).',
                  detail: 'Instability is a ratio between 0 and 1, not a boolean.',
                },
              ]}
              correctId="c"
              explanation="I = 2 / (6 + 2) = 0.25. Because six other packages depend on AuthCore, it is relatively stable and should expose clean, rarely changing interfaces."
            />
          ),
          notes: (
            <p>
              Note that the metric flips intuitively if you remember <em>efferent = exit</em>{' '}
              (arrows leaving the box go in the numerator).
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s3-6-fitness-functions-sota',
      number: '3.2.3',
      title: 'Architectural Fitness Functions & Production Triage',
      depth: 'sota',
      summary:
        'Automating DAG and layering checks in CI (ArchUnit, dependency-cruiser, Cargo/Bazel boundaries) and untangling real multi-package cycles.',
      terms: ['Fitness Function', 'ArchUnit', 'Shared Kernel', 'Modular Monolith'],
      slides: [
        {
          id: 'ood-3-6-1-sota',
          title: '2024–2026 SOTA: Enforce Architecture in CI, Not Wiki Docs',
          subtitle: 'Automated boundary checks keep modular monoliths healthy at 500+ engineers',
          tag: 'Modern SOTA',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Java / Kotlin / C#</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>ArchUnit / Spring Modulith / NetArchTest:</strong> unit tests that fail
                  the build if <code>domain</code> imports <code>infrastructure</code> or any two
                  modules form a cycle.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">TypeScript / Python</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>dependency-cruiser / eslint-boundaries / import-linter:</strong> static
                  import-graph rules verified on every PR before merge.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Rust / Go / Bazel</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Compiler-enforced DAGs!</strong> Rust crates, Go packages, and Bazel{' '}
                  <code>visibility</code> refuse to compile cycles altogether — zero extra CI tool
                  needed!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Architecture diagrams drawn on a whiteboard decay within six weeks unless a test fails
              when someone adds a forbidden import. Automated <strong>architectural fitness
              functions</strong> turn ADP and DIP from aspirational posters into hard CI invariants.
            </p>
          ),
        },
        {
          id: 'ood-3-6-2-triage',
          title: 'Staff Production Triage: Breaking a 6-Package Cycle Safely',
          subtitle: 'Two surgical ways to untangle legacy cycles without halting feature delivery',
          tag: 'Production Triage',
          visual: (
            <Callout kind="production" title="Playbook: Two Moves to Break Any Package Cycle">
              <strong>Move 1 — Apply DIP (When A needs B&apos;s behavior):</strong> Keep the
              caller-owned interface inside A (e.g., <code>TaxPolicy</code>) and have B implement
              it. The offending arrow B -&gt; A disappears immediately.
              <br />
              <strong>Move 2 — Extract a Shared Kernel (When A &amp; B share types):</strong> Move
              only the tiny immutable Value Objects both modules need (e.g., <code>OrderId</code>,{' '}
              <code>Money</code>) into a new leaf package C with zero outgoing dependencies. Now A
              -&gt; C and B -&gt; C.
              <br />
              <strong>Never do:</strong> Dumping everything into a giant <code>common/utils</code>{' '}
              god package — that turns a cycle into a Zone of Pain hub!
            </Callout>
          ),
          notes: (
            <p>
              Before extracting a shared package, check if the cycle only exists because one helper
              reads a single field. Passing that primitive or immutable Value Object as a parameter
              often breaks the cycle in 5 lines with zero new packages.
            </p>
          ),
        },
        {
          id: 'ood-3-6-3-check',
          title: 'Retrieval Check: Breaking a Cyclic Dependency',
          subtitle: 'Pick the cleanest refactoring strategy for a mutual package import',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Packages Orders and Shipping both import each other because Shipping needs the immutable OrderId/Address value objects AND Orders calls Shipping.estimateRate(). What is the cleanest fix?"
              options={[
                {
                  id: 'a',
                  label: 'Merge Orders and Shipping into a single massive package called Core.',
                  detail: 'Hides the boundary problem by creating a tangled monolith package.',
                },
                {
                  id: 'b',
                  label: 'Move all 200 utility files across the repo into a shared utils package.',
                  detail: 'Creates a brittle Zone of Pain hub with massive afferent coupling.',
                },
                {
                  id: 'c',
                  label: 'Disable cycle detection in CI and coordinate deployments manually on Fridays.',
                  detail: 'Turns every minor bugfix into a lock-step release bottleneck.',
                },
                {
                  id: 'd',
                  label: 'Put the tiny OrderId/Address types in a minimal leaf package (or invert estimateRate behind a RateEstimator port owned by Orders).',
                  detail: 'Cleanly converts the mutual cycle into a stable DAG.',
                },
              ]}
              correctId="d"
              explanation="Extracting the minimal shared value types into a leaf package and/or inverting estimateRate behind an Orders-owned interface cleanly eliminates the cycle while keeping Orders and Shipping independently deployable."
            />
          ),
          notes: (
            <p>
              Chapter 3 complete! You now have concrete vocabulary for SRP (axes of change),
              SOLID + GRASP, Law of Demeter, Connascence strength refactoring, and DAG/ADP package
              architecture metrics.
            </p>
          ),
        },
      ],
    },
  ],
};
