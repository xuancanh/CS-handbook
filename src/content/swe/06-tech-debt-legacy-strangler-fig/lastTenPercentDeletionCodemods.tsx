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
          id: 'dual-system-tax-primer',
          title: 'The 90% Trap: Why Dual Systems Cost 2.15× More',
          subtitle: 'Stopping at 90% migrated leaves you maintaining two stacks, brittle sync bridges, and double feature work.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'A migration delivers zero net ops savings until v1 is turned off—success is measured by legacy deletion, not v2 launch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why 90%-Migrated Costs ~2.15× Operational Burden</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Teams assume migrating 90% of traffic captures 90% of the benefit. In reality, a half-finished migration
                  imposes a <strong>Dual-System Tax</strong> worse than either v1 or v2 alone: you run{' '}
                  <strong>two production databases</strong>, nurse <strong>fragile sync/CDC crons</strong> that silently
                  drift, <strong>build new features twice</strong>, and staff a <strong>split on-call surface</strong>{' '}
                  where incidents bounce between old and new playbooks.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">The 3 Reasons the Last 10% Stalls</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>1. Custom Enterprise Contracts:</strong> Bespoke B2B flags or legacy XML schemas excluded
                      from standard v2 rollout.
                      <br />
                      <strong>2. Forgotten Crons:</strong> Monthly billing or quarterly tax scripts invisible on daily API
                      dashboards.
                      <br />
                      <strong>3. Orphaned Tools:</strong> Low-traffic internal admin panels whose original authors left years ago.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">How Staff Engineers Close the Last 10%</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Track a <strong>Decommission Metric</strong> (remaining v1 routes/tables) rather than % on v2. Fund
                      a dedicated <strong>2-week Tiger Team sweep</strong> with adapters/codemods to migrate stranded
                      callers, then enforce <strong>scheduled brownouts</strong> to smoke out silent consumers before
                      hard deletion.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why ~2.15× instead of 1.0×? Because complexity multiplies at the boundary between old and new:
                reconciliation jobs alert at 3 AM, schema migrations require dual-write compatibility, and onboarding
                engineers must learn two mental models just to ship a single feature.
              </p>
              <p>
                Leadership incentive mismatch causes most 90% graveyards: teams get promoted for <em>launching v2</em>,
                then immediately rotate onto the next AI or growth initiative—leaving SREs holding the legacy bag for
                years.
              </p>
            </>
          ),
        },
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
                Step through the trace from <code>0%</code> → <code>50%</code> → <code>90% Stuck</code> →{' '}
                <code>100% + Deleted</code> to see why finishing the last 10% is the highest-leverage work in the entire
                project:
              </p>
              <ul>
                <li>
                  <strong>0% → 50%:</strong> Alert surface temporarily rises to <code>1.65×</code> while CDC and shadow
                  differs run—an expected mid-migration hump.
                </li>
                <li>
                  <strong>90% Stuck:</strong> Reassignment before deletion locks in <code>2.15×</code> burden and fragile
                  reconciliation drift permanently.
                </li>
                <li>
                  <strong>100% + Deleted:</strong> Removing v1 routes, tables, and sync crons drops burden to{' '}
                  <code>0.72×</code>—the first time the org actually realizes the modernization payoff!
                </li>
              </ul>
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
              <ul>
                <li>
                  <strong>Why Option A fails:</strong> Four tiny internal tools force an entire second auth cluster and
                  sync cron to stay paged forever.
                </li>
                <li>
                  <strong>Why Option C fails:</strong> Building Auth v3 turns 2 competing auth systems into 3!
                </li>
                <li>
                  <strong>Why Option D fails:</strong> Voluntary Slack pings never overcome missing ownership on orphaned
                  tools—centralized Tiger Team migration + scheduled brownouts close the gap cleanly.
                </li>
              </ul>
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
          id: 'safe-deletion-and-ast-primer',
          title: 'Safe Deletion, Tombstone Metrics & Regex vs. AST vs. CST',
          subtitle: 'Delete dead code cleanly using telemetry proof and git history, and see why codemods parse syntax trees.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'Never comment out dead code—prove zero callers with a 14-day tombstone metric, delete it, and migrate callers via CST codemods.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Tombstone Metrics &amp; Why Dead Code Poisons Search and AI RAG</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Commenting out legacy code (&quot;just in case&quot;) creates phantom clutter: it pollutes{' '}
                  <code>grep</code> search results, tricks new engineers, and poisons{' '}
                  <strong>AI coding assistants&apos; RAG context windows</strong> with obsolete patterns. Delete dead
                  code outright (<code>git log</code> is your permanent safety backup). When dynamic reflection or external
                  crons might still invoke a path, add a <strong>Tombstone Metric</strong> (a telemetry counter/log) for
                  ~14 days to prove <code>0</code> runtime hits before deletion.
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Transforming Call Sites at Scale: Regex vs. AST vs. CST</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <div style={{ padding: '0.45rem 0.6rem', borderRadius: '6px', background: 'var(--danger-soft)', border: '1px solid var(--danger-border)' }}>
                      <strong>1. Regex (<code>sed</code>):</strong> Sees raw characters only → corrupts{' '}
                      <code># comments</code>, string literals, multi-line calls, and <code>mock.charge(...)</code>.
                    </div>
                    <div style={{ padding: '0.45rem 0.6rem', borderRadius: '6px', background: 'var(--warn-soft)', border: '1px solid var(--warn-border)' }}>
                      <strong>2. AST (Abstract Syntax Tree):</strong> Parses structural call nodes safely, ignoring comments
                      and mocks—<em>but</em> drops original whitespace and comments when reprinting code.
                    </div>
                    <div style={{ padding: '0.45rem 0.6rem', borderRadius: '6px', background: 'var(--ok-soft)', border: '1px solid var(--ok-border)' }}>
                      <strong>3. CST (Concrete Syntax Tree):</strong> Parses full syntax structure <em>and</em> preserves
                      exact indentation, blank lines, and comments (<code>libcst</code>, <code>ast-grep</code>,{' '}
                      <code>OpenRewrite</code>) for clean, 10-second PR reviews.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Safe Cleanup Rule of Thumb">
                  Verify zero hidden runtime callers with a <strong>14-day tombstone metric</strong>, hard-delete dead
                  paths (never leave commented code in git), and use deterministic <strong>CST codemods</strong> instead of
                  regex when migrating thousands of call sites.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Static <code>grep</code> alone cannot prove code is dead: reflection (<code>getattr</code>), dependency
                injection containers, message-queue consumers, and external cron scripts leave zero static imports. A
                lightweight <strong>tombstone metric</strong> bridges that gap without risking production outages.
              </p>
              <p>
                Once you confirm an API is ready to retire across a monorepo, understanding the difference between{' '}
                <strong>Regex</strong>, <strong>AST</strong>, and <strong>CST</strong> explains why large engineering orgs
                invest in tools like <code>ast-grep</code>, <code>libcst</code>, and <code>OpenRewrite</code>: you get
                100% syntactic accuracy without noisy formatting diffs across 5,000 files.
              </p>
            </>
          ),
          references: [
            { label: 'Software Engineering at Google (Large-Scale Changes & Deprecation)', authors: 'Titus Winters, Tom Manshreck, Hyrum Wright', venue: 'O’Reilly', year: 2020 },
          ],
        },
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
                Notice why every alternative falls short at scale:
              </p>
              <ul>
                <li>
                  <strong>Why Option A fails:</strong> Commented code poisons human search and AI RAG context, while{' '}
                  <code>sed</code> mutates docstrings, comments, string literals, and <code>custom_logger.old_log(...)</code>{' '}
                  methods.
                </li>
                <li>
                  <strong>Why Option B fails:</strong> Blind deletion breaks external crons without warning, and manual
                  team-by-team rewrites stall at 70% when priorities shift.
                </li>
                <li>
                  <strong>Why Option D fails:</strong> Freehand LLM edits across 4,000 files without deterministic AST/CST
                  rules risk subtle semantic drift and huge review overhead.
                </li>
              </ul>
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
