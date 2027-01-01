import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, SequenceDiagram, StateTrace } from '@/primitives';

export const trunkBasedDevAndAbstractionTopic: Topic = {
  id: 'trunk-based-dev-and-abstraction',
  number: '5.2',
  title: 'Trunk-Based Development & Branch-by-Abstraction',
  summary:
    'Eliminating O(B²) merge-hell branches with daily trunk integration, speculative CI merge queues, and shipping multi-week architectural replacements safely via Branch-by-Abstraction.',
  status: 'ready',
  sections: [
    {
      id: 'tbd-vs-long-lived-branches',
      number: '5.2.1',
      title: 'Trunk-Based Development (TBD) vs. Merge-Hell Branches',
      depth: 'mechanism',
      summary:
        'Why long-lived feature branches compound semantic drift and how Trunk-Based Development + Merge Queues keep main green at scale.',
      terms: ['Trunk-Based Development', 'Merge Hell', 'Semantic Conflict', 'Merge Queue'],
      slides: [
        {
          id: 'tbd-and-semantic-conflicts-primer',
          title: 'Trunk-Based Development & Why Semantic Conflicts Break Main',
          subtitle: 'Git auto-merges clean text lines even when two PRs break each other at runtime.',
          tag: 'Core Concepts',
          fragments: 2,
          takeaway: 'Keep branches under 24–48 hours on trunk, and use a Speculative Merge Queue to test combined post-merge commits before advancing main.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Trunk-Based Dev (TBD) vs. GitFlow</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <div>
                      <strong>Trunk-Based Development (TBD):</strong> Every engineer integrates small, tested commits
                      into <code>main</code> daily (&lt; 24–48 hr branches), keeping trunk always releasable.
                    </div>
                    <div>
                      <strong>Long-Lived Branches (GitFlow):</strong> Branches live 1–4 weeks in isolation; <code>B</code>{' '}
                      parallel branches create <code>O(B²)</code> integration drift (&quot;merge hell&quot;).
                    </div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Conflicts &amp; Speculative Merge Queues</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <div>
                      <strong>Textual vs. Semantic Conflict:</strong> <em>Textual</em> edits the same line (Git flags it).{' '}
                      <em>Semantic</em> edits different files—Git merges silently, yet the combined code fails!
                    </div>
                    <div>
                      <strong>Speculative Merge Queue:</strong> Tests the exact combined graph{' '}
                      <code>main + PR #101 + PR #102</code> in CI before moving the <code>main</code> pointer.
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Concrete 2-PR Semantic Trap on main@T0</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Both PRs branch off green <code>main@T0</code> (which defines <code>fee()</code>):
                      <br />• <strong>PR #101</strong> renames <code>fee()</code> → <code>calc_fee()</code> in{' '}
                      <code>billing.py</code>. Passes branch CI!
                      <br />• <strong>PR #102</strong> adds a new call to <code>fee()</code> in <code>checkout.py</code>.
                      Passes branch CI!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Naive Merge vs. Merge Queue</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Naive Merge:</strong> Zero textual conflict (different files) → both merge →{' '}
                      <span style={{ color: 'var(--danger)', fontWeight: 700 }}>main crashes</span> with{' '}
                      <code>NameError: fee</code>!
                      <br />
                      <strong>Merge Queue:</strong> Speculatively tests <code>main + #101 + #102</code>, catches the
                      compile/test failure, evicts <code>#102</code>, and keeps <code>main</code> green.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why &quot;require green CI on every PR&quot; is not enough once a team exceeds ~10–15 engineers:
                individual branch CI only proves that <code>main@T0 + PR #101</code> works and{' '}
                <code>main@T0 + PR #102</code> works in isolation. Neither check ever builds the combined state{' '}
                <code>main@T0 + PR #101 + PR #102</code>!
              </p>
            </>
          ),
        },
        {
          id: 'tbd-merge-queue-seq',
          title: 'Merge Hell vs. Trunk-Based Development + Merge Queue',
          subtitle: 'Two PRs can each pass CI individually on stale commits—and still break main when combined.',
          tag: 'CI/CD Mechanics',
          fragments: 2,
          takeaway: 'Integrate into trunk daily; use a Merge Queue to test the exact post-merge commit graph speculatively before advancing main.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Speculative Merge Queue Preventing Semantic Breakage on Main"
                actors={[
                  { id: 'prA', label: 'PR #101 (A)', sublabel: 'Renames fee()' },
                  { id: 'prB', label: 'PR #102 (B)', sublabel: 'Calls old fee()' },
                  { id: 'mq', label: 'Merge Queue', sublabel: 'Speculative CI' },
                  { id: 'main', label: 'main (Trunk)', sublabel: 'Always Green' },
                ]}
                steps={[
                  {
                    from: 'prA',
                    to: 'mq',
                    label: 'PR #101 passes branch CI & enters queue',
                    detail: 'Queue tests M1 = main + PR #101.',
                  },
                  {
                    from: 'prB',
                    to: 'mq',
                    label: 'PR #102 passed stale branch CI, enters behind #101',
                    detail: 'On naive GitHub merge, #102 would land cleanly with zero textual conflict—and break the build!',
                  },
                  {
                    from: 'mq',
                    to: 'prB',
                    label: 'Queue speculatively tests (main + #101 + #102) → FAILS compile!',
                    detail: 'PR #102 is evicted for rebase while #101 merges cleanly to main.',
                    kind: 'fault',
                    cost: 'Semantic conflict caught',
                  },
                  {
                    from: 'mq',
                    to: 'main',
                    label: 'Fast-forward main to green M1 (#101)',
                    detail: 'main never sees a broken commit, keeping all 50+ engineers unblocked.',
                    kind: 'return',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Long-Lived Branches Explode</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      With <code>B</code> parallel 2-week feature branches, each branch diverges from trunk and from{' '}
                      <code>B−1</code> peers. Even when Git auto-merges textually, <strong>semantic conflicts</strong>{' '}
                      (renamed symbols, changed invariants) explode at integration week.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">TBD Core Invariants</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Short-lived branches live <strong>&lt; 24–48 hours</strong>. Every merge leaves{' '}
                      <code>main</code> releasable via automated tests + feature flags (Section 5.3) or
                      Branch-by-Abstraction (Section 5.2.2).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 steps of the <strong>Speculative Merge Queue</strong> sequence diagram:
              </p>
              <ol>
                <li>
                  <strong>Step 1 — PR #101 Enters Queue:</strong> PR #101 passes its own branch CI and enters the queue;
                  the queue builds speculative state <code>M1 = main + #101</code>.
                </li>
                <li>
                  <strong>Step 2 — PR #102 Enters Behind #101:</strong> PR #102 also passed branch CI on stale{' '}
                  <code>main@T0</code>. Without a queue, GitHub would merge both cleanly with zero textual conflict and
                  break <code>main</code>.
                </li>
                <li>
                  <strong>Step 3 — Speculative Combined CI Fails:</strong> The queue runs CI on{' '}
                  <code>main + #101 + #102</code>, immediately catches the broken <code>fee()</code> call, and evicts PR
                  #102 for rebase.
                </li>
                <li>
                  <strong>Step 4 — Fast-Forward Main to Green M1:</strong> The queue advances <code>main</code> to
                  verified <code>M1</code> (#101), so 50+ teammates never pull a broken trunk.
                </li>
              </ol>
              <p>
                DORA&apos;s multi-year research identified <strong>Trunk-Based Development (TBD)</strong> as a top
                predictor of elite delivery stability. Tools like GitHub Merge Queue, Mergify, Bors, and Zuul enforce
                this invariant automatically.
              </p>
              <Callout kind="production" title="Batching Speedup in High-Velocity Monorepos">
                In busy monorepos merging 100+ PRs/day, testing PRs one-by-one serially is too slow. Speculative merge
                queues batch 4–8 PRs together (<code>M1..M8</code>), cutting CI wait latency by 5× while automatically
                bisecting if a batch fails.
              </Callout>
            </>
          ),
          references: [
            { label: 'Trunk-Based Development', authors: 'Paul Hammant', venue: 'trunkbaseddevelopment.com', year: 2017 },
            { label: 'Accelerate: The Science of Lean Software and DevOps', authors: 'Forsgren, Humble, Kim', venue: 'IT Revolution', year: 2018 },
          ],
        },
        {
          id: 'tbd-check',
          title: 'Retrieval Check: Trunk Safety & Merge Queues',
          subtitle: 'Diagnose why main breaks repeatedly despite requiring green PR checks.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 40-engineer repo requires all PRs to pass unit+typecheck CI before merging, yet main breaks 3 times a week right after two PRs merge within minutes of each other."
              prompt="What is the exact architectural cause and fix?"
              options={[
                { id: 'a', label: 'Engineers should switch to 3-week GitFlow release branches to reduce merge frequency' },
                { id: 'b', label: 'Disable unit tests on main and only run them nightly' },
                {
                  id: 'c',
                  label: 'Branch CI tested each PR against stale main independently (semantic race); enable a Merge Queue that validates the combined post-merge state before advancing main',
                  detail: 'Tests the exact linear commit graph main + PR_1 + PR_2 prior to updating the trunk pointer.',
                },
                { id: 'd', label: 'Require 5 human approvals per PR so fewer PRs merge per day' },
              ]}
              correctId="c"
              explanation="Two PRs passing CI on stale main independently can conflict semantically (e.g., PR 1 changes a function signature while PR 2 adds a new call site). A Merge Queue tests the serialized/speculative post-merge state before advancing main."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option C</strong> pinpoints the exact root cause: branch CI only validates each PR independently
                against stale <code>main</code>, missing cross-PR semantic races. A Merge Queue validates the combined
                post-merge graph before moving the trunk pointer.
              </p>
              <p>
                Why the distractors fail: <strong>Option A</strong> (3-week GitFlow branches) widens the divergence
                window by 20×; <strong>Option B</strong> hides broken builds until overnight; and{' '}
                <strong>Option D</strong> throttles review velocity without ever testing two combined PRs together.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'branch-by-abstraction',
      number: '5.2.2',
      title: 'Branch-by-Abstraction: Multi-Week Refactors on Trunk',
      depth: 'internals',
      summary:
        'How to replace a core storage engine, auth library, or ORM over 4 weeks via small daily trunk commits—without branching off main or breaking callers.',
      terms: ['Branch-by-Abstraction', 'Seam', 'Incremental Cutover', 'Safe Deletion'],
      slides: [
        {
          id: 'branch-by-abstraction-primer',
          title: 'How to Ship a 4-Week Rewrite in 1-Day PRs on Main',
          subtitle: 'Put the branch inside an abstraction seam in code—not inside a 4-week Git branch.',
          tag: 'Mental Model',
          fragments: 2,
          takeaway: 'Extracting an Abstraction Seam on Day 1 ensures teammates target the new interface while you build the replacement behind it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  padding: '0.75rem 0.9rem',
                  borderRadius: 10,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>The Core Beginner Question:</strong>{' '}
                <em>&quot;How do I ship a 4-week storage rewrite in 1-day PRs on main without breaking users?&quot;</em>
                <br />
                Answer: Decouple <strong>merging code to trunk</strong> (daily) from{' '}
                <strong>switching production traffic</strong> (Week 3–4) by introducing a seam in code on Day 1.
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Terms: Seam &amp; Branch-by-Abstraction</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div>
                        <strong>Abstraction Seam:</strong> A clean interface (e.g., <code>CacheStore</code>) placed in
                        front of direct legacy calls so callers depend only on the contract, not the engine.
                      </div>
                      <div>
                        <strong>Branch-by-Abstraction:</strong> A 4-step trunk pattern: (1) wrap legacy calls behind a
                        seam, (2) build the new engine in small daily PRs, (3) canary-cutover via flag, (4) delete the
                        legacy implementation.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Seam-First Beats a 4-Week Git Branch</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div>
                        <strong>4-Week Git Branch:</strong> Teammates keep adding new direct SQLite calls on{' '}
                        <code>main</code>—your branch drifts daily and explodes at merge week.
                      </div>
                      <div>
                        <strong>Branch-by-Abstraction:</strong> Every new feature teammates merge during Weeks 1–4
                        targets <code>CacheStore</code> automatically, freezing legacy coupling on Day 1!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Coined by Paul Hammant, <strong>Branch-by-Abstraction</strong> solves the #1 objection to Trunk-Based
                Development: multi-week infrastructure or ORM migrations. Instead of isolating your work in Git, you
                isolate the old implementation behind an interface inside <code>main</code> so the rest of the company
                never adds new direct legacy callers while you build the replacement.
              </p>
            </>
          ),
        },
        {
          id: 'bba-state-trace',
          title: 'The 4-Step Branch-by-Abstraction State Machine',
          subtitle: 'Put the branch inside the code’s abstraction seam—not inside Git.',
          tag: 'Refactoring Pattern',
          visual: (
            <StateTrace
              title="Replacing Legacy SQLite Cache with Distributed Redis Over 4 Weeks on Trunk"
              columns={['Phase / Step', 'Trunk State', 'Transition']}
              steps={[
                {
                  label: 'Step 1: Introduce Abstraction Seam',
                  summary: 'Define CacheStore interface in front of direct SQLite calls (zero behavior change).',
                  status: 'ok',
                  state: {
                    'Callers coupled to': 'CacheStore interface',
                    'Legacy SQLite impl': '100% traffic (wrapped in SqliteCacheStore)',
                    'New Redis impl': 'Does not exist yet',
                    'Main Branch Status': 'Releasable & green',
                  },
                },
                {
                  label: 'Step 2: Build New Impl Behind Seam',
                  summary: 'Over Weeks 1–2, merge small PRs implementing RedisCacheStore behind the seam.',
                  status: 'normal',
                  state: {
                    'Callers coupled to': 'CacheStore interface',
                    'Legacy SQLite impl': '100% traffic',
                    'New Redis impl': 'Under active daily trunk development (0% prod traffic)',
                    'Main Branch Status': 'Releasable & green',
                  },
                },
                {
                  label: 'Step 3: Flag-Gated Canary & Parity',
                  summary: 'Route 1% → 25% → 100% traffic via feature flag; verify latency & cache-hit parity.',
                  status: 'ok',
                  state: {
                    'Callers coupled to': 'CacheStore interface',
                    'Legacy SQLite impl': 'Fallback if kill switch trips',
                    'New Redis impl': '100% canary traffic (verified)',
                    'Main Branch Status': 'Releasable & green',
                  },
                },
                {
                  label: 'Step 4: Delete Legacy & Flag',
                  summary: 'Once stable, delete SqliteCacheStore, remove flag check, and optionally inline seam.',
                  status: 'ok',
                  state: {
                    'Callers coupled to': 'CacheStore (or direct Redis)',
                    'Legacy SQLite impl': 'DELETED (zero dead code)',
                    'New Redis impl': '100% permanent production',
                    'Main Branch Status': 'Releasable & green',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 steps of the storage rewrite on <code>main</code>:
              </p>
              <ol>
                <li>
                  <strong>Step 1 — Introduce Abstraction Seam:</strong> Wrap existing SQLite calls behind{' '}
                  <code>CacheStore</code> (<code>SqliteCacheStore</code>) with zero behavior change. All callers target
                  the seam, and an AST lint bans any new direct SQLite imports.
                </li>
                <li>
                  <strong>Step 2 — Build New Impl Behind Seam:</strong> Across Weeks 1–2, merge small daily PRs
                  implementing <code>RedisCacheStore</code> at 0% prod traffic while <code>main</code> stays green and
                  releasable every hour.
                </li>
                <li>
                  <strong>Step 3 — Flag-Gated Canary &amp; Parity:</strong> Route <code>1% → 25% → 100%</code> traffic
                  to Redis via a feature flag while retaining <code>SqliteCacheStore</code> as an instant kill-switch
                  fallback until latency and hit-rate parity hold.
                </li>
                <li>
                  <strong>Step 4 — Delete Legacy &amp; Flag:</strong> Remove <code>SqliteCacheStore</code> and the flag
                  branch so zero dead code remains on trunk.
                </li>
              </ol>
              <Callout kind="invariant" title="Don't Over-Abstract Forever">
                Once the legacy implementation is deleted in Step 4, ask whether the temporary seam still earns its keep
                (e.g., for testing or future swappability). If not, collapse the single-implementation wrapper to avoid
                speculative indirection bloat.
              </Callout>
            </>
          ),
          references: [
            { label: 'Branch by Abstraction', authors: 'Martin Fowler & Paul Hammant', venue: 'martinfowler.com', year: 2014 },
          ],
        },
        {
          id: 'bba-check',
          title: 'Retrieval Check: Branch-by-Abstraction Sequencing',
          subtitle: 'Identify the critical invariant that prevents teammates from breaking your 3-week migration.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="You need 3 weeks to swap an app's full-text search engine from Postgres LIKE queries to Elasticsearch across 18 callers while 12 teammates keep shipping features daily on main."
              prompt="What is Step 1 of Branch-by-Abstraction BEFORE writing any Elasticsearch code?"
              options={[
                {
                  id: 'a',
                  label: 'Extract a SearchIndex interface seam, migrate all 18 callers to it in small safe PRs backed by the existing Postgres impl, and enforce an AST/lint ban on new direct SQL search calls',
                  detail: 'Freezes legacy coupling surface immediately while keeping main 100% shippable.',
                },
                { id: 'b', label: 'Cut a 3-week feat/elasticsearch Git branch and tell teammates not to touch search files' },
                { id: 'c', label: 'Copy-paste all 18 callers into v2/ files and switch everything in one 3,000-LOC PR' },
                { id: 'd', label: 'Wrap every individual SQL query in an inline if use_es branch across all 18 files first' },
              ]}
              correctId="a"
              explanation="Extracting the seam first (backed by the existing Postgres implementation) ensures all 12 teammates immediately write against the abstraction instead of adding new direct legacy callers while you build the Elasticsearch implementation behind it."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option A</strong> is Step 1 of Branch-by-Abstraction: isolating the 18 call sites behind{' '}
                <code>SearchIndex</code> plus an AST lint prevents teammates from adding any 19th direct SQL caller
                while you build Elasticsearch behind the seam.
              </p>
              <p>
                Why the distractors fail: <strong>Option B</strong> recreates O(B²) merge hell and stalls teammates;{' '}
                <strong>Option C</strong> produces an unreviewable 3,000-LOC mega-PR; and <strong>Option D</strong>{' '}
                scatters 18 inline flag checks across the codebase instead of keeping a single switch point inside the
                seam.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
