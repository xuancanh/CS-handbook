import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';
import { TechDebtStranglerCutoverLab } from './labs/TechDebtStranglerCutoverLab';

const AST_CODEMOD_RULE = `# ast-grep structural rule (codemod.yml)
# Rewrites legacy charge(u, amt) ONLY when invoked directly—
# safely skipping comments, strings, and mock.charge(...)!
id: migrate-charge-to-v2
language: python
rule:
  pattern: charge($USER, $AMOUNT)
  not:
    inside:
      kind: attribute
fix: charge_v2($USER, $AMOUNT, idempotency_key=new_key())`;

export const lastTenPercentDeletionCodemodsTopic: Topic = {
  id: 'last-ten-percent-deletion-codemods',
  number: '6.3',
  title: 'Finishing the Last 10%, Safe Deletion & AST Codemods',
  summary:
    'Why stopping at 90% migrated doubles operational burden, Staff playbooks for closing the final 10%, safe tombstoned code deletion, and multi-million-LOC AST/CST codemods.',
  status: 'ready',
  sections: [
    {
      id: 'finishing-the-last-ten-percent',
      number: '6.3.1',
      title: 'Finishing the Last 10%: Escaping the Dual-System Tax',
      depth: 'internals',
      summary:
        'Why a 90%-migrated architecture has higher operational cost than either the old monolith or the finished system—and how to drive migrations to 100% deletion.',
      terms: ['Last 10% Trap', 'Dual-System Tax', 'Decommission Metric', 'Hard Deprecation'],
      slides: [
        {
          id: 'dual-system-burden-trace',
          title: 'Why 90%-Migrated Doubles Operational Burden (2.15× Tax)',
          subtitle: 'Until the legacy system is deleted, every migration INCREASES cognitive load and on-call surface.',
          tag: 'Org Failure Mode',
          visual: (
            <StateTrace
              title="Operational & Engineering Load Across a Service Migration Lifecycle"
              columns={['Migration Stage', 'System State', 'Transition']}
              steps={[
                {
                  label: '0% (Legacy Baseline)',
                  summary: 'Old monolith is clunky, but there is only one database, one auth path, and one playbook.',
                  status: 'normal',
                  state: {
                    'Live Systems Maintained': '1 (Legacy v1)',
                    'Sync / CDC Bridges': 'None',
                    'On-Call Alert Surface': '1.0× baseline',
                    'Where New Features Land': 'v1 only',
                  },
                },
                {
                  label: '50% (Active Strangler)',
                  summary: 'Dual-write / CDC reconciliation + shadow diffing actively running; normal mid-migration hump.',
                  status: 'normal',
                  state: {
                    'Live Systems Maintained': '2 (v1 + Strangler v2)',
                    'Sync / CDC Bridges': 'Active CDC + reconciler cron',
                    'On-Call Alert Surface': '1.65× baseline',
                    'Where New Features Land': 'Mostly v2, patches in v1',
                  },
                },
                {
                  label: '90% Stuck ("Migration Done!")',
                  summary: 'Leads declare victory & move to new projects; 10% weird enterprise tenants stay on v1 forever.',
                  status: 'fault',
                  state: {
                    'Live Systems Maintained': '2 permanently (v1 + v2)',
                    'Sync / CDC Bridges': 'Fragile reconciliation cron drifting silently',
                    'On-Call Alert Surface': '2.15× baseline (WORST OF BOTH WORLDS)',
                    'Where New Features Land': 'Built TWICE (or broken for the 10%)',
                  },
                },
                {
                  label: '100% + Legacy Deleted',
                  summary: 'Dedicated sweep closes last 10% edge cases, deletes v1 routes/tables, and retires CDC.',
                  status: 'ok',
                  state: {
                    'Live Systems Maintained': '1 (Clean v2 only)',
                    'Sync / CDC Bridges': 'Deleted',
                    'On-Call Alert Surface': '0.72× baseline (true payoff realized!)',
                    'Where New Features Land': 'v2 only',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Every mature tech company has a graveyard of &quot;v2 migrations&quot; stuck at 88–95%: two authentication
                flows, three logging pipelines, two billing schedulers. The net result isn&apos;t modernization—it&apos;s{' '}
                <strong>multiplicative accidental complexity</strong>.
              </p>
              <p>
                Why do migrations stall at 90%? Because the first 90% is clean standard traffic, while the{' '}
                <strong>last 10%</strong> contains custom enterprise contracts, forgotten quarterly cron jobs, and
                orphaned services whose original owners left the company.
              </p>
              <Callout kind="production" title="Staff Playbook for Closing the Last 10%">
                <strong>1. Define &quot;Done&quot; as Legacy Deletion:</strong> Never celebrate launching v2; celebrate
                turning off v1&apos;s database.<br />
                <strong>2. Don&apos;t Dump on Stranded Teams:</strong> Provide automated migration codemods, shims, or a
                dedicated 2-week Tiger Team to migrate the last 10% <em>for</em> consumer teams.<br />
                <strong>3. Hard Sunset Dates &amp; Brownouts:</strong> Enforce scheduled 1-hour brownouts on legacy
                endpoints before permanent deletion so silent callers surface loudly.
              </Callout>
            </>
          ),
        },
        {
          id: 'last-ten-check',
          title: 'Retrieval Check: Escaping the 90% Migration Graveyard',
          subtitle: 'Spot the organizational root cause keeping two auth systems alive for 2 years.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An org migrated 92% of services to Auth v2 eighteen months ago, then reassigned the Auth team to AI features. Today, 4 obscure internal admin tools still use Auth v1, forcing SREs to maintain both auth clusters and a fragile sync cron."
              prompt="What is the primary failure mode and highest-leverage fix?"
              options={[
                { id: 'a', label: 'Keep Auth v1 running forever because 4 internal tools are low priority' },
                {
                  id: 'b',
                  label: 'Success was measured by "v2 launched" instead of "v1 deleted," leaving 2× ops burden; allocate a short dedicated sweep (codemod/adapter + scheduled brownout + v1 teardown) to drop total load to 1 system',
                  detail: 'Finishing the final 8% eliminates an entire cluster, sync cron, and on-call runbook.',
                },
                { id: 'c', label: 'Start building Auth v3 to unify Auth v1 and Auth v2 behind a new proxy' },
                { id: 'd', label: 'Send Slack reminders every quarter asking the 4 internal tool owners to volunteer' },
              ]}
              correctId="b"
              explanation="Building Auth v3 (option C) famously turns 2 competing standards into 3! Reallocating a brief focused Tiger Team sweep + scheduled legacy brownout to migrate the last 4 tools and delete Auth v1 permanently eliminates the 2.15× dual-system tax."
            />
          ),
          notes: (
            <>
              <p>
                Notice how finishing the final 8% yields disproportionate compounding ROI: eliminating an entire runtime
                cluster, database, and alert playbook frees permanent SRE and engineering capacity forever.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'safe-deletion-and-ast-codemods',
      number: '6.3.2',
      title: 'Safe Deletion Discipline & Multi-Million-LOC AST Codemods',
      depth: 'sota',
      summary:
        'Tombstone-verified dead-code deletion, preserving reversibility via git history, structural AST/CST codemods (ast-grep / libcst / OpenRewrite), and the interactive Chapter 6 lab.',
      terms: ['Safe Deletion', 'Tombstone Metric', 'AST Codemod', 'CST', 'ast-grep', 'OpenRewrite'],
      slides: [
        {
          id: 'ast-codemod-walkthrough',
          title: 'Safe Deletion & Deterministic AST/CST Codemods (2024–2026)',
          subtitle: 'Regex breaks comments and nested parens; Concrete Syntax Trees transform millions of LOC cleanly.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Structural Codemod Rule (ast-grep / libcst Pattern)"
                filename="migrate_charge_v2.sh"
                language="bash"
                code={AST_CODEMOD_RULE}
                steps={[
                  {
                    title: 'Match syntactic AST patterns, not raw text',
                    lines: [6, 7],
                    tag: 'AST Match',
                    explanation: 'Matches charge($USER, $AMOUNT) across multi-line formatting and arbitrary nested sub-expressions like charge(get_user(ctx), a + b).',
                  },
                  {
                    title: 'Exclude unrelated attribute calls & comments',
                    lines: [8, 9, 10],
                    tag: 'Scope Guard',
                    explanation: 'Comments, docstrings, string literals, and shadowed method calls like mock.charge(u, amt) are untouched because they are not direct call nodes.',
                  },
                  {
                    title: 'Concrete Syntax Tree (CST) preserves formatting',
                    lines: [11],
                    tag: 'Clean Diff',
                    explanation: 'Modern CST tools (libcst, jscodeshift, OpenRewrite, ast-grep) preserve surrounding whitespace and comments so automated PRs review in seconds.',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Safe Deletion Discipline</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Never comment out dead code (&quot;just in case&quot;)—<code>git log</code> already remembers it.
                      For uncertain runtime paths (dynamic reflection/webhooks), deploy a{' '}
                      <strong>tombstone metric</strong> for 14 days proving <code>0</code> invocations before deleting.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2024–2026 Hybrid AST + LLM Pipelines</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Large orgs run deterministic AST codemods (<code>OpenRewrite</code>, <code>libcst</code>,{' '}
                      <code>ast-grep</code>) for the 95% mechanical bulk, then route tricky semantic edge cases to
                      typechecker- and test-gated LLM repair agents.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Deleting dead code is one of the highest-leverage maintenance habits in software engineering: dead code
                still shows up in grep results, misleads AI coding assistants (polluting RAG/context windows!), and
                forces engineers to update signatures on unused paths.
              </p>
              <p>
                When migrating APIs across millions of lines (e.g., upgrading an internal SDK, removing a deprecated flag,
                or enforcing typed errors), manual edits never finish—team priorities shift halfway through. Writing a
                deterministic <strong>AST / CST codemod</strong> (using <code>ast-grep</code>, Python{' '}
                <code>libcst</code>, JS <code>jscodeshift</code>, or Java <code>OpenRewrite</code>) upgrades 10,000 call
                sites in one reproducible pass, leaving zero half-migrated stragglers.
              </p>
            </>
          ),
          references: [
            { label: 'Software Engineering at Google (Large-Scale Changes & Deprecation)', authors: 'Titus Winters, Tom Manshreck, Hyrum Wright', venue: 'O’Reilly', year: 2020 },
          ],
        },
        {
          id: 'codemod-check',
          title: 'Retrieval Check: Choosing Safe Deletion & Codemod Strategy',
          subtitle: 'Verify how to safely remove a suspected dead endpoint and migrate 4,000 internal call sites.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An internal `/legacy/export` helper has zero obvious repo callers via `grep`, yet you suspect external cron scripts or dynamic reflection might still hit it. Meanwhile, you also need to migrate 4,000 call sites of `old_log(msg)` to `log.info(msg)` across a Python monorepo."
              prompt="Which pair of practices is safest and cleanest?"
              options={[
                { id: 'a', label: 'Comment out `/legacy/export` in-place forever and run `sed` regex across all `.py` files for `old_log`' },
                { id: 'b', label: 'Delete `/legacy/export` immediately without observability and ask 20 teams to manually rewrite `old_log`' },
                {
                  id: 'c',
                  label: 'Emit a tombstone counter/log on `/legacy/export` for 14 days to prove zero traffic before hard-deleting (relying on git history, not commented code), and run a CST/AST codemod (libcst / ast-grep) for the 4,000 `old_log` sites',
                  detail: 'Tombstone metrics verify zero hidden runtime callers; CST codemods preserve comments/formatting safely.',
                },
                { id: 'd', label: 'Keep `/legacy/export` unmonitored and let an LLM rewrite all 4,000 files freehand without AST rules' },
              ]}
              correctId="c"
              explanation="Tombstone telemetry catches dynamic/external callers before irreversible endpoint removal, while CST/AST codemods transform 4,000 mechanical call sites deterministically without corrupting comments, strings, or nested syntax."
            />
          ),
          notes: (
            <>
              <p>
                Notice why <code>sed</code> regex (option A) fails at scale: it mutates docstrings, comments, string
                literals, and <code>custom_logger.old_log(...)</code> methods!
              </p>
            </>
          ),
        },
        {
          id: 'tech-debt-strangler-lab-slide',
          title: 'Interactive Console: Hotspot ROI, Strangler Cutover & AST Codemods',
          subtitle: 'Simulate sprint refactor ROI, watch the 90% ops-burden spike, and compare Regex vs. AST transforms.',
          tag: 'Hands-On Lab',
          visual: <TechDebtStranglerCutoverLab />,
          notes: (
            <>
              <p>
                Walk through all three tabs to tie Chapter 6 together:
              </p>
              <ul>
                <li>
                  <strong>Hotspot ROI:</strong> Compare refactoring <code>checkout/pricing_engine.py</code> (high churn) vs.{' '}
                  <code>legacy/pdf_export_2018.py</code> (ugly but cold) under a fixed 40-hour sprint budget.
                </li>
                <li>
                  <strong>Strangler Cutover:</strong> Step from <code>0%</code> → <code>Shadow Mirror</code> (catch the
                  half-up rounding quirk with zero user impact!) → <code>90% Stuck</code> (watch ops burden jump to{' '}
                  <code>2.15×</code>) → <code>100% + Deleted</code> (ops burden drops to <code>0.72×</code>!).
                </li>
                <li>
                  <strong>AST Codemod:</strong> Flip between <code>Regex Replace</code> and <code>AST / CST Codemod</code>{' '}
                  to watch regex break comments, nested calls, and mocked methods.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
