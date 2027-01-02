import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

const REGO_SNIPPET = `package authz
default allow := false

allow if {
  input.action == "edit"
  input.user.dept == input.doc.dept
  some role in input.user.roles
  role == "editor"
}`;

const CEDAR_SNIPPET = `permit (
  principal in Team::"eng",
  action == Action::"edit",
  resource in Folder::"q4-specs"
) when {
  principal.clearance >= resource.min_clearance
};`;

export const rbacAbacRebacAndPolicyTopic: Topic = {
  id: 'rbac-abac-rebac-and-policy',
  number: '3.2',
  title: 'RBAC, ABAC, ReBAC & Policy Engines',
  summary:
    'Trace the evolution from Role-Based (RBAC) and Attribute-Based (ABAC) to Relationship-Based Access Control (ReBAC), diagnose role explosion, and contrast OPA/Rego with SMT-verified AWS Cedar.',
  status: 'ready',
  sections: [
    {
      id: 'rbac-abac-rebac-engines',
      number: '3.2.1',
      title: 'RBAC, ABAC, ReBAC & Policy-as-Code (OPA/Rego vs. AWS Cedar)',
      depth: 'mechanism',
      summary:
        'Understand why role explosion and nested multi-tenant sharing drive ReBAC, and compare Turing-complete Datalog policies (OPA/Rego) against bounded, SMT-analyzable AWS Cedar.',
      prerequisites: ['3.1.1'],
      terms: [
        'Role-Based Access Control (RBAC)',
        'Attribute-Based Access Control (ABAC)',
        'Relationship-Based Access Control (ReBAC)',
        'Open Policy Agent (OPA / Rego)',
        'AWS Cedar',
        'Satisfiability Modulo Theories (SMT)',
      ],
      slides: [
        {
          id: 'rbac-abac-rebac-evolution',
          title: 'RBAC, ABAC & ReBAC: How Policy Models Scale with Sharing',
          subtitle: 'Define all three models plainly, then trace whether Bob can edit doc:q4-plan under each',
          tag: 'Concept · Policy Models',
          fragments: 2,
          takeaway:
            'RBAC groups coarse global permissions, ABAC evaluates dynamic attribute predicates, and ReBAC models fine-grained multi-tenant object graphs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.28rem' }}>
                      RBAC · Role-Based
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                      <strong>Role-Based Access Control (RBAC)</strong> assigns permissions to named job roles, then puts
                      users in roles (<em>User → Role → Permission</em>). Great for coarse admin duties; breaks into{' '}
                      <strong>role explosion</strong> when millions of docs need separate sharing.
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.28rem' }}>
                      ABAC · Attribute-Based
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                      <strong>Attribute-Based Access Control (ABAC)</strong> evaluates boolean rules over user, resource,
                      and context tags (e.g., <code>dept</code>, <code>mfa</code>, IP region). Great for dynamic
                      guardrails; struggles with deeply nested cross-team folder hierarchies.
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.28rem' }}>
                      ReBAC · Relationship-Based
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                      <strong>Relationship-Based Access Control (ReBAC)</strong> stores permissions as graph edges
                      linking users, teams, folders, and docs. Natural for collaborative sharing; needs indexing and
                      consistency tokens at large scale.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <StateTrace
                  title="Worked Trace: Can Bob edit doc:q4-plan?"
                  columns={['Policy Rule', 'Bob’s Evidence', 'Decision & Scaling Limit']}
                  steps={[
                    {
                      label: '1. RBAC Check',
                      summary:
                        'RBAC looks for a role that explicitly grants edit on doc:q4-plan. It works when roles are coarse, but breaks when every doc needs its own role.',
                      status: 'normal',
                      state: {
                        'Policy Rule': 'role("q4_plan_editor") -> edit(doc:q4-plan)',
                        'Bob’s Evidence': 'Bob ∈ {eng_staff, q4_plan_editor} -> ALLOW',
                        'Decision & Scaling Limit': 'Role Explosion: 10M docs × 3 levels = 30M synthetic roles!',
                      },
                    },
                    {
                      label: '2. ABAC Check',
                      summary:
                        'ABAC skips per-doc roles and evaluates live attributes on Bob, doc:q4-plan, and the request environment.',
                      status: 'normal',
                      state: {
                        'Policy Rule': 'user.dept == doc.dept && doc.state == "draft" && env.mfa == true',
                        'Bob’s Evidence': 'dept="eng", doc.state="draft", mfa=true -> ALLOW',
                        'Decision & Scaling Limit': 'Graph Gap: messy once access crosses nested external teams/folders',
                      },
                    },
                    {
                      label: '3. ReBAC Check',
                      summary:
                        'ReBAC walks explicit relationship edges from Bob through his team and parent folder down to doc:q4-plan.',
                      status: 'ok',
                      state: {
                        'Policy Rule': 'doc.editor = direct_editor ∪ parent_folder.editor',
                        'Bob’s Evidence': 'bob → member → team:eng → editor → folder:specs → parent → doc:q4-plan -> ALLOW',
                        'Decision & Scaling Limit': 'Deep walks need indexing (Leopard) & snapshot tokens (Zookie)',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Role Explosion & Cross-Tenant Graph Limits">
                  The moment users share individual files, nest folders across teams, or delegate approval inside a
                  multi-tenant Software-as-a-Service (SaaS) product, pure <strong>RBAC</strong> collapses into millions of
                  one-off roles and <strong>ABAC</strong> degenerates into stuffing entire access lists inside JSON Web
                  Token (JWT) claims (hitting header size limits and stale revocation).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three definition cards across the top first: each model simply answers &ldquo;why is Bob
                allowed?&rdquo; differently—by his job role (<strong>RBAC</strong>), by matching facts/tags (
                <strong>ABAC</strong>), or by a chain of links in a graph (<strong>ReBAC</strong>). Next, step through
                the trace table underneath using the exact same question every time: <em>can Bob edit{' '}
                <code>doc:q4-plan</code>?</em>
              </p>
              <p>
                In Step 1, RBAC grants access cleanly only because someone created a dedicated{' '}
                <code>q4_plan_editor</code> role—multiply that by 10 million documents and role administration becomes
                unmanageable. In Step 2, ABAC avoids synthetic roles by checking <code>dept</code>,{' '}
                <code>state</code>, and <code>mfa</code> directly, though it gets clumsy when Alice shares one subfolder
                with an outside contractor. In Step 3, ReBAC follows the natural real-world path from Bob to{' '}
                <code>team:eng</code> to <code>folder:specs</code> to <code>doc:q4-plan</code>. In production, teams
                blend all three rather than picking just one.
              </p>
            </>
          ),
          references: [
            {
              label: 'Role-Based Access Control Models',
              authors: 'Ravi S. Sandhu, Edward J. Coyne, Hal L. Feinstein, Charles E. Youman',
              venue: 'IEEE Computer 29(2)',
              year: 1996,
            },
            {
              label: 'NIST SP 800-162: Guide to Attribute Based Access Control (ABAC)',
              venue: 'NIST',
              year: 2014,
            },
          ],
        },
        {
          id: 'zanzibar-motivation-scale',
          title: 'Why Google Built Zanzibar: Planetary ReBAC Without Stale Joins',
          subtitle: 'Replacing fragmented product ACL tables with one uniform, globally consistent graph',
          tag: 'Mechanism · Planetary Scale',
          fragments: 1,
          takeaway:
            'Google Zanzibar unifies ReBAC across Drive, YouTube, Photos, and Cloud—serving >10M QPS at <10 ms latency with 99.999% availability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Google Zanzibar Production Metrics (Pang et al., USENIX ATC 2019)"
                  defaultScale="log"
                  allowScaleToggle={true}
                  footnote="Logarithmic scale highlights order-of-magnitude scale: trillions of tuples and >10M queries/sec (QPS) served under 10 ms at 95th/99th-percentile latency (P95/P99)."
                  items={[
                    {
                      label: 'Stored ACL Relation Tuples',
                      sublabel: 'Across Drive, Calendar, Photos, YouTube, Cloud',
                      value: 2000000,
                      displayValue: '> 2 Trillion tuples',
                      tone: 'purple',
                    },
                    {
                      label: 'Client Authorization Queries/sec',
                      sublabel: 'Global Check + Expand + Read load (QPS)',
                      value: 10000,
                      displayValue: '> 10 Million QPS',
                      tone: 'accent',
                    },
                    {
                      label: '95th / 99th Percentile Latency',
                      sublabel: 'Including transitive group checks via Leopard',
                      value: 10,
                      displayValue: '< 10 ms (P95/P99)',
                      tone: 'ok',
                    },
                    {
                      label: '3-Year Production Availability',
                      sublabel: 'Five-nines reliability target',
                      value: 99.999,
                      displayValue: '99.999% uptime',
                      tone: 'teal',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Why Ad-Hoc Microservice SQL Joins Break">
                  Before Zanzibar, each Google service maintained bespoke ACL tables and local caches. Joining
                  Drive&apos;s folder tree with Google Groups&apos; nested rosters across distributed databases produced
                  unbounded tail latency and subtle stale-cache security leaks.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read this chart on its logarithmic scale first, because the four bars span five orders of magnitude—try
                toggling to linear scale to see why <code>10 ms</code> disappears next to <code>2 trillion</code> stored
                tuples. Together, those bars capture Google&apos;s design tension in the USENIX Annual Technical
                Conference (USENIX ATC) 2019 paper: serving over <strong>10 million Queries Per Second (QPS)</strong>{' '}
                worldwide while keeping 95th/99th-percentile tail latency under <strong>10 milliseconds</strong> and
                uptime at five nines (<strong>99.999%</strong>).
              </p>
              <p>
                Why did Google replace per-product SQL tables instead of just adding more read caches? When Drive&apos;s
                folder tree lives in one database and Google Groups lives in another, every permission check turns into
                a cross-service join. Skipping unified consistency causes stale caches—if Alice removes Bob in Groups,
                a lagging Drive cache can keep letting Bob read newly uploaded files.
              </p>
            </>
          ),
          references: [
            {
              label: 'Zanzibar: Google’s Consistent, Global Authorization System',
              authors: 'Ruiping Pang et al.',
              venue: 'USENIX Annual Technical Conference (USENIX ATC)',
              year: 2019,
            },
          ],
        },
        {
          id: 'opa-rego-vs-aws-cedar',
          title: 'Policy-as-Code: OPA / Rego vs. AWS Cedar',
          subtitle: 'Comparing general-purpose Datalog evaluation against bounded, formally verifiable authorization',
          tag: 'Internals · Policy Engines',
          fragments: 1,
          takeaway:
            'Open Policy Agent (OPA / Rego) excels at arbitrary JSON checks (admission control, CI), while AWS Cedar restricts expressiveness for fast evaluation and SMT verification.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Open Policy Agent (OPA / Rego)</div>
                    <pre
                      className="code-frame"
                      style={{
                        margin: 0,
                        padding: '0.6rem 0.75rem',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        lineHeight: 1.5,
                        overflowX: 'auto',
                        color: 'var(--text)',
                      }}
                    >
                      {REGO_SNIPPET}
                    </pre>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">AWS Cedar · Typed Principal/Action/Resource/Context (PARC)</div>
                    <pre
                      className="code-frame"
                      style={{
                        margin: 0,
                        padding: '0.6rem 0.75rem',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        lineHeight: 1.5,
                        overflowX: 'auto',
                        color: 'var(--text)',
                      }}
                    >
                      {CEDAR_SNIPPET}
                    </pre>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <StateTrace
                  title="Architectural Comparison: OPA / Rego vs. AWS Cedar"
                  columns={['Property', 'OPA / Rego (Datalog)', 'AWS Cedar (Bounded PARC)']}
                  steps={[
                    {
                      label: '1. Data & Schema Model',
                      summary:
                        'OPA operates on arbitrary schemaless JSON documents; Cedar requires Principal, Action, Resource, Context (PARC) entities backed by a Directed Acyclic Graph (DAG).',
                      status: 'normal',
                      state: {
                        'Input Shape': 'Arbitrary JSON (Kubernetes manifests, Terraform, HTTP)',
                        'Cedar Shape': 'Typed PARC entities + acyclic parent-group Directed Acyclic Graph (DAG)',
                        'Key Benefit': 'OPA fits config linting; Cedar catches policy typos at compile time',
                      },
                    },
                    {
                      label: '2. Iteration & Termination',
                      summary:
                        'Rego supports arbitrary comprehensions and user-defined functions; Cedar intentionally forbids unbounded loops and recursion so every evaluation terminates quickly.',
                      status: 'normal',
                      state: {
                        'OPA Complexity': 'Unbounded JSON iteration / joins possible',
                        'Cedar Complexity': 'Bounded by policy size + precomputed transitive group DAG',
                        'Latency Impact': 'Cedar guarantees predictable sub-millisecond evaluation',
                      },
                    },
                    {
                      label: '3. Formal Verification (SMT)',
                      summary:
                        'Because Cedar omits arbitrary loops and unrestricted strings/regexes in core comparisons, policies compile cleanly into Satisfiability Modulo Theories (SMT) formulas.',
                      status: 'ok',
                      state: {
                        'OPA Analysis': 'Unit tests (opa test) + partial evaluation in Continuous Integration (CI)',
                        'Cedar Analysis': 'Automated Satisfiability Modulo Theories (SMT) proofs (Z3 / Lean verified)',
                        'Security Payoff': 'Prove mathematically: "No intern can EVER delete prod DB"',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two code boxes line by line before reading the comparison table. On the left,{' '}
                <strong>Open Policy Agent (OPA / Rego)</strong> reads like logic rules over any free-form JSON object:
                check <code>default allow := false</code>, then match <code>input.action</code>, department equality,
                and whether some role in the array equals <code>editor</code>. On the right, <strong>AWS Cedar</strong>{' '}
                forces every rule into a fixed <strong>Principal, Action, Resource, Context (PARC)</strong> shape with{' '}
                <code>in</code> checks over a prebuilt entity <strong>Directed Acyclic Graph (DAG)</strong>.
              </p>
              <p>
                Now step through the three trace rows to understand the trade-off. Rego&apos;s flexibility makes it ideal
                for linting Kubernetes YAML or Terraform plans in Continuous Integration (CI), where shapes vary wildly.
                Cedar intentionally bans unbounded loops and recursion—what breaks if you add them back? Both
                predictable latency and automated <strong>Satisfiability Modulo Theories (SMT)</strong> proofs collapse,
                reducing your safety checks back to sample unit tests that might miss an edge case.
              </p>
            </>
          ),
          references: [
            {
              label: 'Cedar: A New Language for Expressive, Fast, Safe, and Analyzable Authorization',
              authors: 'Joseph W. Cutler et al.',
              venue: 'Proceedings of the ACM on Programming Languages (OOPSLA)',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-rbac-abac-cedar',
          title: 'Diagnostic Check: Policy Models & Verification Trade-Offs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2',
          takeaway:
            'ReBAC models hierarchical resource sharing without role explosion, while Cedar’s bounded semantics enable automated SMT invariant proofs.',
          visual: (
            <CheckQuestion
              scenario="A multi-tenant code-hosting platform lets users nest organizations, teams, and repositories 8 levels deep. Security leadership also demands an automated mathematical proof before every deploy that no policy refactor allows an external contractor to merge into production repos."
              prompt="Which architecture satisfies BOTH the nested sharing graph and the automated formal proof requirement?"
              options={[
                {
                  id: 'a',
                  label: 'Create one global RBAC role per repository and verify coverage via random fuzz tests',
                  detail: 'Mapping each repo to a unique RBAC role avoids nested graphs and relies on empirical tests.',
                },
                {
                  id: 'b',
                  label: 'Embed all transitive repo IDs inside the OIDC id_token and validate via untyped Rego',
                  detail: 'Carrying repo IDs inside identity tokens lets schemaless Rego avoid graph lookups at runtime.',
                },
                {
                  id: 'c',
                  label: 'Model org/team/repo edges in a ReBAC graph and verify invariants via SMT-backed Cedar',
                  detail: 'ReBAC captures nested sharing cleanly while bounded Cedar permits formal SMT equivalence/safety proofs.',
                },
                {
                  id: 'd',
                  label: 'Store POSIX file ACLs per repository on disk and run unit tests with opa eval in CI',
                  detail: 'Local disk ACLs track repo ownership directly while opa eval asserts expected test fixtures.',
                },
              ]}
              correctId="c"
              explanation="Nested org -> team -> repo sharing causes severe role explosion under per-repo RBAC (Option A) and bloats JSON Web Tokens (JWTs) with stale permissions under token-embedded claims (Option B). Relationship-Based Access Control (ReBAC) naturally models arbitrary hierarchy edges, and AWS Cedar’s bounded, loop-free policy semantics allow Satisfiability Modulo Theories (SMT) solvers to mathematically prove safety invariants across every policy deploy—unlike unit-test-only checks (Options A and D)."
            />
          ),
          notes: (
            <>
              <p>
                Notice that the scenario places <strong>two separate requirements</strong> on the architecture: modeling
                8-level nested sharing cleanly, and producing a mathematical proof before every deploy. Test each option
                against both constraints. Option A fails the first constraint (role explosion across every repo) and the
                second (random fuzzing samples inputs rather than proving absence of bugs). Option D relies on flat disk
                ACLs and fixture unit tests, so an untested combination slips right through.
              </p>
              <p>
                Option B also breaks a core identity boundary: stuffing mutable repo lists into an OpenID Connect (OIDC){' '}
                <code>id_token</code> turns an authentication artifact into a stale cache—if a contractor is kicked off a
                team, their existing JWT keeps granting merges until expiry. Option C pairs ReBAC edges with SMT-backed
                Cedar to satisfy both requirements directly.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
