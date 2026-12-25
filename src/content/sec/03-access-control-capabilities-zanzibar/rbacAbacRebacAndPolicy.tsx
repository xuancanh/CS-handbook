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
          subtitle: 'Comparing role sets, attribute predicates, and relationship graphs on a real access check',
          tag: 'Concept · Policy Models',
          fragments: 1,
          takeaway:
            'RBAC groups coarse global permissions, ABAC evaluates dynamic attribute predicates, and ReBAC models fine-grained multi-tenant object graphs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Evaluating can(Alice, edit, doc:q4_plan) Across Three Models"
                  columns={['Authorization Dimension', 'Active Model Evaluation', 'Transition / Scaling Limit']}
                  steps={[
                    {
                      label: '1. Role-Based (RBAC)',
                      summary:
                        'Role-Based Access Control (RBAC) maps Users → Roles → Permissions. Works cleanly for coarse org duties (admin, viewer) but explodes on per-document ownership.',
                      status: 'normal',
                      state: {
                        'Policy Rule': 'role("doc_q4_plan_editor") -> edit(doc:q4_plan)',
                        'Alice Lookup': 'Alice ∈ {eng_staff, doc_q4_plan_editor}',
                        'Failure Mode': 'Role Explosion: 10M docs × 3 levels = 30M synthetic roles!',
                      },
                    },
                    {
                      label: '2. Attribute-Based (ABAC)',
                      summary:
                        'Attribute-Based Access Control (ABAC) evaluates predicates over subject, resource, and environment attributes without pre-creating per-object roles.',
                      status: 'normal',
                      state: {
                        'Policy Rule': 'user.dept == doc.dept && doc.status == "draft" && env.mfa == true',
                        'Alice Lookup': 'dept="eng", mfa=true matches doc.dept="eng"',
                        'Failure Mode': 'Cross-Tenant Graph Gap: fails when sharing spans nested folders/teams',
                      },
                    },
                    {
                      label: '3. Relationship-Based (ReBAC)',
                      summary:
                        'Relationship-Based Access Control (ReBAC) models authorization as edges in a graph connecting users, groups, folders, and documents.',
                      status: 'ok',
                      state: {
                        'Policy Rule': 'doc.editor = direct_editor ∪ parent_folder.editor',
                        'Alice Lookup': 'Alice -> member -> team:eng -> editor -> folder:specs -> parent -> doc:q4_plan',
                        'Failure Mode': 'Deep graph traversals need indexing (Leopard) & snapshot tokens (Zookie)',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Role Explosion & Cross-Tenant Graph Limits">
                  The moment users can share individual files, nest folders across teams, or delegate approval inside a
                  multi-tenant Software-as-a-Service (SaaS) product, pure <strong>RBAC</strong> collapses into millions of
                  one-off roles and <strong>ABAC</strong> degenerates into stuffing entire access lists inside JWT claims
                  (hitting cookie/header size limits and stale revocation).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Real production systems often combine models: <strong>RBAC</strong> for platform admin planes (e.g.
                Kubernetes cluster-admin), <strong>ABAC</strong> for contextual guardrails (device posture, IP region,
                time window, data classification), and <strong>ReBAC</strong> for collaborative resource hierarchies
                (Drive documents, GitHub repos, Slack channels).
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
                  footnote="Logarithmic scale highlights order-of-magnitude scale: trillions of tuples and >10M queries/sec (QPS) served under 10 ms at P95/P99."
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
                In the USENIX Annual Technical Conference (USENIX ATC) 2019 paper, Google reported over{' '}
                <strong>2 trillion</strong> relation tuples, over <strong>10 million queries per second (QPS)</strong>,
                and <strong>99.999%</strong> availability across 3+ years, while keeping typical Check latencies under{' '}
                <strong>10 milliseconds</strong>.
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
          subtitle: 'Comparing general-purpose Datalog evaluation against bounded, SMT-verifiable authorization',
          tag: 'Internals · Policy Engines',
          fragments: 1,
          takeaway:
            'OPA/Rego excels at arbitrary JSON policy checks (admission control, CI), while AWS Cedar restricts expressiveness to guarantee fast evaluation and SMT verification.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-2">
                  <div className="panel-box">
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
                  <div className="panel-box">
                    <div className="panel-box-title">AWS Cedar (Typed PARC Policy)</div>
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
                        'OPA operates on arbitrary schemaless JSON documents; Cedar requires Principal, Action, Resource, Context (PARC) entities backed by an optional static schema.',
                      status: 'normal',
                      state: {
                        'Input Shape': 'Arbitrary JSON (Kubernetes manifests, Terraform, HTTP)',
                        'Cedar Shape': 'Typed Principal, Action, Resource, Context + Entity DAG',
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
                        'OPA Analysis': 'Unit tests (opa test) + partial evaluation',
                        'Cedar Analysis': 'Automated SMT solver proofs (Z3 / Lean verified semantics)',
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
                In practice, teams frequently run <code>opa eval</code> in Kubernetes admission webhooks (Gatekeeper) or
                Terraform CI pipelines where policies inspect deeply nested JSON/YAML ASTs, whereas application backends
                needing fast Principal-Action-Resource authorization with formal invariants (&ldquo;never weakens a{' '}
                <code>forbid</code> rule&rdquo;) adopt <strong>AWS Cedar</strong> (verified in Lean 4 and analyzed with
                SMT solvers).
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
              explanation="Nested org -> team -> repo sharing causes severe role explosion under per-repo RBAC (Option A) and bloats JWTs with stale permissions under token-embedded claims (Option B). Relationship-Based Access Control (ReBAC) naturally models arbitrary hierarchy edges, and AWS Cedar’s bounded, loop-free policy semantics allow Satisfiability Modulo Theories (SMT) solvers to mathematically prove safety invariants across every policy deploy—unlike unit-test-only checks (Options A and D)."
            />
          ),
          notes: (
            <>
              <p>
                Observe how Option B also conflates authentication (<code>id_token</code>) with fine-grained mutable
                authorization: whenever a contractor is removed from a team, already-issued JWTs remain valid until
                expiry.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
