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
                DORA&apos;s multi-year empirical research across tens of thousands of engineering teams identified{' '}
                <strong>Trunk-Based Development (TBD)</strong> as one of the strongest statistical predictors of elite
                delivery performance and low change-failure rates.
              </p>
              <p>
                Notice the subtle failure mode solved by modern <strong>Merge Queues</strong> (GitHub Merge Queue,
                Mergify, Bors, Zuul): if PR #101 and PR #102 both pass CI against <code>main@T0</code> in parallel,
                merging both sequentially produces <code>main@T0 + #101 + #102</code>—a combination that was{' '}
                <em>never tested</em>! Speculative batching tests the chained state in parallel and bisects any bad PR out
                before <code>main</code> ever turns red.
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
              scenario="A 40-engineer repo requires all PRs to pass unit+typecheck CI before merging, yet `main` breaks 3 times a week right after two PRs merge within minutes of each other."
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
                Notice how GitFlow (option A) makes the semantic-conflict window 20× wider rather than fixing the root
                cause!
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
          id: 'bba-state-trace',
          title: 'The 5-Step Branch-by-Abstraction State Machine',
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
                When teams first adopt Trunk-Based Development, someone inevitably asks:{' '}
                <em>&quot;How can I migrate our entire ORM or search backend in 1-day PRs when the migration takes 4
                weeks?&quot;</em>
              </p>
              <p>
                <strong>Branch-by-Abstraction</strong> (coined by Paul Hammant) is the canonical answer:
              </p>
              <ul>
                <li>
                  Instead of creating a 4-week Git branch (which drifts from every feature merged by teammates), you
                  create an <strong>abstraction layer inside `main`</strong> on Day 1.
                </li>
                <li>
                  All ongoing feature work targets the new interface automatically—so nobody writes new legacy coupling
                  while you build the replacement!
                </li>
                <li>
                  You merge small daily PRs implementing the new backend, flip traffic via config/flag, and crucially{' '}
                  <strong>finish Step 4 (delete the old implementation)</strong> so the codebase doesn&apos;t carry two
                  implementations forever.
                </li>
              </ul>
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
                { id: 'b', label: 'Cut a 3-week `feat/elasticsearch` Git branch and tell teammates not to touch search files' },
                { id: 'c', label: 'Copy-paste all 18 callers into `v2/` files and switch everything in one 3,000-LOC PR' },
                { id: 'd', label: 'Wrap every individual SQL query in an inline `if use_es:` branch across all 18 files first' },
              ]}
              correctId="a"
              explanation="Extracting the seam first (backed by the existing Postgres implementation) ensures all 12 teammates immediately write against the abstraction instead of adding new direct legacy callers while you build the Elasticsearch implementation behind it."
            />
          ),
          notes: (
            <>
              <p>
                Notice why option D (scattering 18 inline <code>if use_es:</code> branches) is inferior to Step 1
                abstraction: scattering flag checks across 18 call sites leaks implementation details and multiplies
                cleanup cost, whereas a single abstraction seam needs only <em>one</em> switch point.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
