import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { CiMergeQueueAndSanitizerLab } from './labs/CiMergeQueueAndSanitizerLab';

function SemanticConflictSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two Pull Requests passing Continuous Integration independently against main@C0 with zero text conflicts, yet breaking main@C2 upon direct merge"
    >
      <defs>
        <marker id="sm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sm-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="11.4" fontWeight="700" fill="var(--text)">
        The Semantic Merge Conflict Problem: Why Green Pull Requests (PRs) Still Break main
      </text>

      {/* Base commit C0 */}
      <rect x="26" y="76" width="144" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="98" y="99" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        main @ C0
      </text>
      <text x="98" y="117" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        calcDiscount(pct)
      </text>
      <text x="98" y="133" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Continuous Integration: GREEN
      </text>

      {/* PR 1 */}
      <path d="M 170 96 L 236 62" fill="none" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#sm-arr)" />
      <rect x="240" y="40" width="236" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="358" y="60" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        PR #1 (edits pricing.ts)
      </text>
      <text x="358" y="76" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Changes unit to basis points + updates old callers
      </text>
      <text x="358" y="90" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        CI on C0: GREEN ✓
      </text>

      {/* PR 2 */}
      <path d="M 170 124 L 236 154" fill="none" stroke="var(--teal)" strokeWidth="1.7" markerEnd="url(#sm-arr)" />
      <rect x="240" y="122" width="236" height="58" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="358" y="142" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        PR #2 (edits checkout.ts)
      </text>
      <text x="358" y="158" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Adds new caller: calcDiscount(15) expecting 15%
      </text>
      <text x="358" y="172" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        CI on C0: GREEN ✓
      </text>

      {/* Broken main@C2 */}
      <path d="M 476 69 L 542 94" fill="none" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#sm-arr)" />
      <path d="M 476 151 L 542 126" fill="none" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#sm-arr-bad)" />

      <rect x="546" y="48" width="246" height="126" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="669" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        main @ C2 (BROKEN RED!)
      </text>
      <text x="669" y="94" textAnchor="middle" fontSize="9.2" fill="var(--text)">
        0 Git textual merge conflicts!
      </text>
      <text x="669" y="114" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        calcDiscount(15) -&gt; 0.15% (100x off)
      </text>
      <text x="669" y="138" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Every downstream PR branching from C2
      </text>
      <text x="669" y="154" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        now fails CI until manual revert!
      </text>
    </svg>
  );
}

function BazelHermeticDagSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bazel content-addressed ActionKey hashing inputs into SHA-256 to query the Remote Action Cache and execute misses inside a network-isolated Linux sandbox"
    >
      <defs>
        <marker id="bz-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Bazel Test Impact Analysis (TIA), Hermetic Sandbox &amp; Content-Addressed Action Cache
      </text>

      {/* Step 1: Inputs */}
      <rect x="24" y="48" width="194" height="128" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="121" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Declared Action Inputs
      </text>
      <text x="121" y="92" textAnchor="middle" fontSize="8.6" fill="var(--text)">
        • Source Directed Acyclic Graph (DAG)
      </text>
      <text x="121" y="110" textAnchor="middle" fontSize="8.8" fill="var(--text)">
        • Pinned compiler &amp; flags
      </text>
      <text x="121" y="128" textAnchor="middle" fontSize="8.8" fill="var(--text)">
        • Explicit data files &amp; env
      </text>
      <text x="121" y="152" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ActionKey = SHA-256(all)
      </text>

      <line x1="218" y1="112" x2="254" y2="112" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bz-arr)" />

      {/* Step 2: Remote Action Cache */}
      <rect x="258" y="48" width="246" height="128" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="381" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Remote Action Cache (AC)
      </text>
      <text x="381" y="94" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        HIT (unaffected rdeps): 0 ms!
      </text>
      <text x="381" y="113" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Returns cached PASS + test.xml
      </text>
      <rect x="278" y="128" width="206" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="381" y="149" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        MISS (edited subgraph) -&gt; Run
      </text>

      <line x1="504" y1="112" x2="540" y2="112" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bz-arr)" />

      {/* Step 3: Hermetic Sandbox */}
      <rect x="544" y="48" width="248" height="128" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="668" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        3. Hermetic Linux Sandbox
      </text>
      <text x="668" y="92" textAnchor="middle" fontSize="8.8" fill="var(--text)">
        • --nosandbox_default_allow_network
      </text>
      <text x="668" y="110" textAnchor="middle" fontSize="8.8" fill="var(--text)">
        • Mounts declared inputs Read-Only
      </text>
      <text x="668" y="128" textAnchor="middle" fontSize="8.8" fill="var(--text)">
        • Fixed Time Zone (TZ=UTC) &amp; epoch
      </text>
      <text x="668" y="152" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        Guarantees Cache Soundness
      </text>
    </svg>
  );
}

const BAZEL_TIA_CLI = `# 1. Static Test Impact Analysis (TIA): find all tests transitively impacted by diff
CHANGED_FILES=$(git diff --name-only origin/main...HEAD)
IMPACTED_TARGETS=$(bazel query "kind('.*_test', rdeps(//..., set($CHANGED_FILES)))")

# 2. Execute ONLY impacted targets inside strict hermetic sandboxes + Remote Cache
#    (pair with target-level tags = ["block-network"] where network must be blocked per rule)
bazel test $IMPACTED_TARGETS \\
  --nosandbox_default_allow_network \\
  --incompatible_strict_action_env \\
  --remote_cache=grpcs://cache.internal.build:443 \\
  --remote_upload_local_results=true

# 3. Audit for non-hermetic host leaks (run twice, verify 100% cache hits on 2nd pass)
bazel test //svc/billing:all --nocache_test_results=false --runs_per_test=2`;

export const ciMergeQueuesAndProgressiveRolloutsTopic: Topic = {
  id: 'ci-merge-queues-progressive-rollouts',
  number: '7.2',
  title: 'High-Velocity CI: Merge Queues, Test Impact Analysis & Progressive Rollouts',
  summary:
    'Eliminate main-branch breakage from semantic PR conflicts via Speculative Merge Queues and binary bisection, accelerate CI with hermetic Bazel Test Impact Analysis (TIA) and remote caching, close the verification loop with dark launches and canary auto-rollback, and explore CiMergeQueueAndSanitizerLab.',
  status: 'ready',
  sections: [
    {
      id: 'semantic-conflicts-and-merge-queues',
      number: '7.2.1',
      title: 'The Semantic Conflict Problem & Speculative Merge Queues',
      depth: 'mechanism',
      summary:
        'Understand why green PRs break main via semantic conflicts, derive serial vs. speculative batching throughput bounds, and trace binary-search bisection on batch failure.',
      prerequisites: ['Section 7.1.1 (Data Races & Concurrency)', 'Section 7.1.3 (Security Gates)'],
      terms: [
        'Semantic Merge Conflict',
        'Speculative Merge Queue',
        'Not Rocket Science Rule',
        'Batch Bisection',
      ],
      slides: [
        {
          id: 'semantic-conflict-problem',
          title: 'The Semantic Conflict Problem: Green PRs Breaking main',
          subtitle: 'Why disjoint Git diffs pass Pull Request (PR) Continuous Integration (CI) yet break main upon merge',
          tag: 'Mechanism · Section 7.2.1',
          fragments: 1,
          takeaway:
            'Git detects textual line overlaps, not behavioral contract drift; testing PRs against a stale base commit allows two individually green PRs to break main together.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SemanticConflictSvg />

              <Fragment index={1}>
                <Callout kind="pitfall" title="The Stale-Base Illusion in Growing Monorepos">
                  Running CI on <code>C0 + PR_1</code> and <code>C0 + PR_2</code> proves nothing about{' '}
                  <code>C0 + PR_1 + PR_2</code>. Common semantic conflicts include renamed/removed exports across
                  files, changed unit/currency assumptions, database schema migrations landing out of order, and shared
                  global test fixtures. At 40+ merges per day, a single broken <code>main</code> halts dozens of
                  engineers and corrupts bisectability.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <code>SemanticConflictSvg</code> from left to right: both <code>PR #1</code> (editing{' '}
                <code>pricing.ts</code> to take basis points) and <code>PR #2</code> (adding a caller in{' '}
                <code>checkout.ts</code> expecting percentages) pass CI independently against base{' '}
                <code>main @ C0</code> with zero Git textual conflicts. Yet merging both creates <code>main @ C2</code>,
                where <code>calcDiscount(15)</code> silently under-discounts by 100x and breaks every subsequent PR!
                Graydon Hoare popularized the <strong>Not Rocket Science Rule of Software Engineering</strong>:{' '}
                <em>&ldquo;Automatically maintain a repository of code that always passes all the tests.&rdquo;</em>{' '}
                Enforcing that rule without stalling merge velocity requires a <strong>Speculative Merge Queue</strong>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Software Engineering at Google — Ch. 23 Continuous Integration',
              authors: 'T. Winters, T. Manshreck, H. Wright',
              venue: "O'Reilly Media",
              year: 2020,
            },
          ],
        },
        {
          id: 'speculative-merge-queues-math',
          title: 'Speculative Merge Queues, Batching & Binary Bisection Math',
          subtitle: 'How GitHub Merge Queue, Bors, and Zuul scale serialized verification beyond 1 PR per CI cycle',
          tag: 'Mechanism · Section 7.2.1',
          fragments: 1,
          takeaway:
            'Serial merge queues cap at 1/T_CI PRs/hour; speculative stacking and batching with O(log B) binary bisection scale merge velocity to K/T_CI while keeping main 100% green.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Serial vs. Speculative Batch Merge Queue Throughput"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Serial Queue Saturation Limit',
                    tex: '\\mu_{\\text{serial}} = \\frac{1}{T_{\\text{CI}}}, \\quad T_{\\text{CI}} = 20\\text{ min} \\implies \\mu_{\\text{serial}} = 3\\text{ PRs/hr}',
                    note: 'If team arrival rate lambda > 3 PRs/hr, utilization rho = lambda / mu > 1 and the merge queue grows unboundedly.',
                  },
                  {
                    label: '2. Speculative Parallel Stacking (Depth K)',
                    tex: '\\mu_{\\text{spec}} = \\frac{K \\cdot (1 - p_{\\text{fail}})}{T_{\\text{CI}}}, \\quad S_j = M_0 + \\sum_{i=1}^{j} P_i',
                    note: 'Testing K optimistic stacked prefixes (S1, S2, ..., SK) in parallel lets all clean PRs fast-forward in a single CI cycle.',
                  },
                  {
                    label: '3. Batch Size B + Binary Bisection Cost',
                    tex: '\\mathbb{E}[\\text{builds/PR}] \\approx \\frac{1}{B} + p_{\\text{fail}} \\lceil \\log_2 B \\rceil',
                    note: 'For batch B = 8 and PR failure rate p = 5%, CI runs only 0.125 + 0.05 × 3 = 0.275 builds/PR—saving 72% CI compute!',
                  },
                ]}
              />

              <Fragment index={1}>
                <StateTrace
                  title="Speculative Batch Bisection Trace (Batch = [P1, P2, P3, P4], Culprit = P3)"
                  columns={['Queue Field', 'Snapshot / Action', 'Transition']}
                  steps={[
                    {
                      label: '1. Speculative Batch',
                      summary: 'Test all 4 queued PRs together on top of main@M0.',
                      status: 'fault',
                      state: { Step: 'Batch(4)', Tested_Tree: 'M0 + P1 + P2 + P3 + P4', CI_Verdict: 'FAIL ✗', Queue_Action: 'Bisect [P1,P2] | [P3,P4]' },
                    },
                    {
                      label: '2. Left Half Clean',
                      summary: 'First half [P1, P2] passes CI cleanly!',
                      status: 'ok',
                      state: { Step: 'Left(2)', Tested_Tree: 'M0 + P1 + P2', CI_Verdict: 'PASS ✓', Queue_Action: 'Fast-forward main -> M2!' },
                    },
                    {
                      label: '3. Isolate Right Half',
                      summary: 'Test P3 on top of new main@M2.',
                      status: 'fault',
                      state: { Step: 'Single(P3)', Tested_Tree: 'M2 + P3', CI_Verdict: 'FAIL ✗', Queue_Action: 'Evict P3; re-queue P4' },
                    },
                    {
                      label: '4. Remaining PR Lands',
                      summary: 'Test P4 directly on M2 without P3.',
                      status: 'ok',
                      state: { Step: 'Single(P4)', Tested_Tree: 'M2 + P4', CI_Verdict: 'PASS ✓', Queue_Action: 'Fast-forward main -> M3!' },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two operational subtleties matter in production merge queues:
              </p>
              <ul>
                <li>
                  <strong>Flaky Tests Poison Batches:</strong> A 2% flaky test inside a batch of 8 triggers a{' '}
                  <code>1 - 0.98 = 15%</code> false bisection storm! Quarantine flaky tests aggressively before enabling
                  large batches.
                </li>
                <li>
                  <strong>Re-using PR CI vs. Queue CI:</strong> Run fast lint/unit checks on the PR first so obviously
                  broken PRs never enter the Merge Queue and waste speculative builds for healthy PRs behind them.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The Not Rocket Science Rule of Software Engineering (Bors-NG Design)',
              authors: 'Graydon Hoare & Michael Howell',
              venue: 'bors.tech',
              year: 2018,
            },
            {
              label: 'Zuul: Project Gating & Speculative Execution',
              authors: 'OpenDev / Zuul Contributors',
              venue: 'zuul-ci.org',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-merge-queue-bisection',
          title: 'Diagnostic Check: Merge Queue Throughput & Speculation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Speculative stacking and batched bisection bypass serial 1/T_CI throughput limits while guaranteeing every commit on main passed full CI.',
          visual: (
            <CheckQuestion
              scenario="A monorepo CI pipeline takes 24 minutes (`T_CI = 24 min`), limiting a strictly serial merge queue to 2.5 merges/hour. During afternoon peak hours, 10 approved PRs arrive per hour—most of which are conflict-free."
              prompt="How do speculative merge queues (GitHub Merge Queue / Zuul / Bors) clear 10 PRs/hour without letting semantic conflicts break `main`?"
              options={[
                {
                  id: 'a',
                  label: 'Skip CI on `main` completely and rely only on stale PR branch checks',
                  detail: 'Allows semantic PR-vs-PR conflicts to break main.',
                },
                {
                  id: 'b',
                  label: 'Force every PR author to manually click "Update Branch" serially one by one',
                  detail: 'Still capped at 2.5 merges/hour and wastes developer time on manual rebase loops.',
                },
                {
                  id: 'c',
                  label: 'Run only unit tests in the merge queue and skip integration tests on main',
                  detail: 'Semantic conflicts across module boundaries are typically caught by integration tests.',
                },
                {
                  id: 'd',
                  label: 'Build speculative stacked snapshots or batches (`M0+P1`, `M0+P1+P2`, ...) in parallel and fast-forward passing prefixes while bisecting/evicting only failed PRs',
                  detail: 'Preserves serialized main guarantees while scaling throughput linearly with speculative depth/batch size.',
                },
              ]}
              correctId="d"
              explanation="Speculative merge queues construct optimistic temporary merge commits (`M0+P1`, `M0+P1+P2`, ...) and run their CI pipelines concurrently (or test batches with O(log B) bisection). When all PRs are healthy, the entire stack fast-forwards onto `main` in one 24-minute cycle; when one PR introduces a semantic conflict, only it is evicted without corrupting `main`."
            />
          ),
          notes: (
            <p>
              Even with speculative batching, cutting <code>T_CI</code> from 24 minutes down to 3 minutes via{' '}
              <strong>Test Impact Analysis (TIA)</strong> and <strong>Hermetic Remote Caching</strong> yields a 8×
              compounding boost to queue responsiveness.
            </p>
          ),
        },
      ],
    },
    {
      id: 'tia-hermetic-rollouts-sota-lab',
      number: '7.2.2',
      title: 'Test Impact Analysis (TIA), Progressive Rollouts, 2024–2026 SOTA & Lab',
      depth: 'sota',
      summary:
        'Design hermetic Bazel sandboxes and Remote Action Caches for sound Test Impact Analysis (TIA), close the loop in production via dark launches and canary auto-rollback, review 2024–2026 Predictive Test Selection & Staff CLI diagnostics, and complete CiMergeQueueAndSanitizerLab.',
      prerequisites: ['Section 7.2.1 (Speculative Merge Queues)'],
      terms: [
        'Test Impact Analysis (TIA)',
        'Hermetic Sandboxing',
        'Remote Action Cache',
        'Dark Launch',
        'Canary Rollout',
        'Predictive Test Selection (PTS)',
      ],
      slides: [
        {
          id: 'tia-bazel-hermetic-cache',
          title: 'Test Impact Analysis (TIA) & Bazel Hermetic Remote Action Cache',
          subtitle: 'Content-addressed Secure Hash Algorithm 256 (SHA-256) ActionKeys, Linux user-namespace sandboxing, and reverse-dependency (rdeps) selection',
          tag: 'SOTA · Section 7.2.2',
          fragments: 2,
          takeaway:
            'Hermetic sandboxing (no network, pinned toolchains, declared inputs only) makes Bazel’s SHA-256 Remote Action Cache and rdeps() Test Impact Analysis 100% sound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <BazelHermeticDagSvg />

              <Fragment index={1}>
                <CodeWalkthrough
                  title="Staff Bazel TIA & Hermetic Cache Verification CLI"
                  filename="ci_tia.sh"
                  language="bash"
                  code={BAZEL_TIA_CLI}
                  steps={[
                    {
                      title: '1. Query Transitive Reverse Dependencies (rdeps)',
                      lines: [2, 3],
                      tag: 'Graph TIA',
                      explanation:
                        '`bazel query "kind(\'.*_test\', rdeps(//..., set($CHANGED_FILES)))"` walks the Directed Acyclic Graph (DAG) upward from modified files to select only tests transitively affected.',
                    },
                    {
                      title: '2. Enforce Network-Isolated Hermetic Sandboxes',
                      lines: [6, 7, 8, 9, 10],
                      tag: 'Soundness',
                      explanation:
                        '`--nosandbox_default_allow_network` (and per-target `tags = ["block-network"]`) plus `--incompatible_strict_action_env` forbid undeclared `PATH`, host OS configs, or external internet calls from poisoning Remote Action Cache SHA-256 keys.',
                    },
                    {
                      title: '3. Audit Determinism via Double-Run Cache Hit Check',
                      lines: [13],
                      tag: 'Hermetic Audit',
                      explanation:
                        'Running `bazel test` twice across different worker nodes verifies that every test target produces deterministic outputs and hits the Remote Cache cleanly.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="TIA Blind Spots: Dynamic Reflection, Configs & Feature Flags">
                  Static <code>rdeps()</code> graphs miss runtime plugin discovery, reflection, or external feature-flag
                  files unless they are explicitly listed in Bazel <code>data = [...]</code> attributes. Keep{' '}
                  <strong>Hermetic Unit/TIA Suites</strong> on PRs and pair them with periodic full-graph sweeps on
                  release branches.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the 3 stages of <code>BazelHermeticDagSvg</code>: first, Bazel hashes all declared inputs
                (source files, compiler flags, data dependencies, and sanitized env vars) into a content-addressed{' '}
                <code>SHA-256 ActionKey</code>. Second, it queries the <strong>Remote Action Cache</strong>—returning a
                0 ms cached <code>PASS</code> for every unaffected target and running only impacted reverse dependencies
                (<code>rdeps</code>). Third, cache misses execute inside a network-isolated Linux sandbox mounting
                declared inputs read-only. Without that sandbox, reading <code>/etc/localtime</code> or a shared staging DB
                would poison the Remote Cache and serve false greens to other CI workers!
              </p>
            </>
          ),
          references: [
            {
              label: 'Software Engineering at Google — Ch. 18 Build Systems and Build Philosophy',
              authors: 'T. Winters, T. Manshreck, H. Wright',
              venue: "O'Reilly Media",
              year: 2020,
            },
          ],
        },
        {
          id: 'progressive-rollouts-closing-loop',
          title: 'Closing the Loop: Dark Launches, Canaries & Auto-Rollback',
          subtitle: 'Automated Service Level Indicator (SLI) & Service Level Objective (SLO) verification in live production traffic',
          tag: 'Staff App · Section 7.2.2',
          fragments: 2,
          takeaway:
            'Pre-merge CI cannot model real production traffic shapes; progressive 1% -> 5% -> 25% -> 100% canaries and dark-launch shadow diffs close the loop with automated SLI rollback.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="Automated Progressive Canary Rollout & SLI Abort Gate (Argo Rollouts)"
                actors={[
                  { id: 'ci', label: 'Merge Queue', sublabel: 'Signed Artifact' },
                  { id: 'gw', label: 'Ingress / Mesh', sublabel: 'Canary Weight' },
                  { id: 'v2', label: 'Canary Pods v2', sublabel: '1% -> 5% -> 25%' },
                  { id: 'prom', label: 'SLI Judge', sublabel: '99th-pct (p99) & 5xx' },
                ]}
                steps={[
                  {
                    from: 'ci',
                    to: 'gw',
                    label: 'Promote green main@M3 image (weight = 1% -> 5%)',
                    detail: 'Signed container + SBOM verified before canary pods accept live traffic.',
                    cost: 't = 0 min',
                  },
                  {
                    from: 'gw',
                    to: 'v2',
                    label: 'Route 5% live traffic (or shadow 10% read traffic)',
                    detail: '95% of users remain safely on proven v1 baseline.',
                    cost: '5% blast',
                  },
                  {
                    from: 'v2',
                    to: 'prom',
                    label: 'Emit HTTP 5xx = 1.8% (SLO budget <= 0.2%)',
                    detail: 'Canary fails on unexpected production payload shape absent from staging.',
                    kind: 'fault',
                    cost: 'BREACH!',
                  },
                  {
                    from: 'prom',
                    to: 'gw',
                    label: 'Automated Rollback -> weight = 0% + alert on-call',
                    detail: 'Traffic snaps back to v1 in < 5 seconds; 95% of customers never noticed.',
                    kind: 'fault',
                    cost: '< 5 s',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Dark Launches (Shadow Traffic)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Mirror live idempotent read requests asynchronously to <code>v2</code>, discard <code>v2</code>&rsquo;s
                      HTTP response before returning <code>v1</code> to the user, and log structural response diffs—catching
                      latency cliffs and serialization bugs with <strong>0% customer impact</strong>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Progressive Canary + Auto-Rollback
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Ramp traffic <code>1% → 5% → 25% → 100%</code> across bake windows, comparing Canary vs Baseline
                      cohorts on <code>p99 latency</code>, <code>5xx error rate</code>, and business conversions via
                      Mann–Whitney / Kayenta statistical judges.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Canary Statistical Power Sizing Rule">
                  Never judge a <code>1%</code> canary over a 2-minute window if total service traffic is low: at{' '}
                  <code>5 req/s</code>, <code>1%</code> gives only <code>6</code> requests in 2 minutes—zero statistical
                  power to detect a <code>2%</code> error regression! Enforce minimum sample thresholds (e.g.,{' '}
                  <code>N &gt;= 1,000</code> requests per step) or inject synthetic canary probes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the 4-step Argo Rollouts <code>SequenceDiagram</code> above: once a signed artifact passes the
                Merge Queue, the ingress mesh shifts only 5% of live traffic to <code>v2</code> while 95% stays safely
                on <code>v1</code>. The <strong>SLI Judge</strong> compares <code>p99 latency</code> and{' '}
                <code>HTTP 5xx</code> error rates continuously; the moment 5xx spikes to <code>1.8%</code> (breaching
                the <code>0.2%</code> SLO), weight snaps back to <code>0%</code> in under 5 seconds. Pair{' '}
                <strong>Dark Launches</strong> (shadowing read traffic with zero user risk) with statistical canary
                gates, and always promote scrubbed failing production payloads back into pre-merge regression tests!
              </p>
            </>
          ),
          references: [
            {
              label: 'Site Reliability Engineering: How Google Runs Production Systems (Ch. 8 Release Engineering)',
              authors: 'B. Beyer, C. Jones, J. Petoff, N. R. Murphy',
              venue: "O'Reilly Media",
              year: 2016,
            },
          ],
        },
        {
          id: 'sota-2026-staff-diagnostics',
          title: '2024–2026 State of the Art (SOTA) & Staff/Principal CI Playbook',
          subtitle: 'Machine Learning (ML) Predictive Test Selection (PTS), Remote Execution sizing math & live Command-Line Interface (CLI) commands',
          tag: 'SOTA · Section 7.2.2',
          fragments: 1,
          takeaway:
            'Combine Machine Learning (ML) Predictive Test Selection (PTS) on fast PRs with SLSA/Sigstore supply-chain provenance, sized Remote Action Caches (>85% hit target), and live sanitizer/security CLI gates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">1. Live CLI Diagnostics &amp; Sizing Math</div>
                  <pre
                    style={{
                      margin: '0 0 0.5rem',
                      padding: '0.55rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      fontSize: '0.73rem',
                      overflowX: 'auto',
                    }}
                  >
                    <code>{`# Concurrency sanitizer & Loom gates:
clang++ -O2 -g -fsanitize=thread -fno-omit-frame-pointer ./...
RUSTFLAGS="--cfg loom" cargo test --release --lib
go test -race -shuffle=on -count=50 ./...

# SAST & SBOM CVE gates:
semgrep scan --config p/owasp-top-ten --error
osv-scanner --lockfile=Cargo.lock --lockfile=package-lock.json

# Staff Runner Sizing Rule:
# TSan shadow = ~4x virtual/RSS -> provision >=16 GB RAM runners
# Target Remote Action Cache Hit Rate >= 85% across active PRs`}</code>
                  </pre>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Key Performance Indicators (KPIs):</strong> track <em>Main-Branch Red Rate</em> (target &lt; 0.5%),{' '}
                    <em>Merge Queue Wait P95</em>, and <em>Remote Cache Hit Ratio</em>.
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. 2024–2026 SOTA: Predictive Test Selection &amp; SLSA
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    When static <code>rdeps()</code> still selects thousands of integration tests on a core library edit,
                    modern organizations pair Bazel/Buck2 with <strong>Predictive Test Selection (PTS)</strong>{' '}
                    (pioneered at Meta by Machalica et al. and scaled in 2024–2026 CI platforms): gradient-boosted
                    models trained on file-change features, test history, and failure correlations select ~25% of tests
                    capturing &gt;95% of regressions on fast PR feedback, while the Merge Queue executes full{' '}
                    <code>TIA</code> + <strong>Supply-chain Levels for Software Artifacts (SLSA) Level 3</strong> /{' '}
                    <strong>Sigstore</strong> signed artifacts.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="End-to-End Tiered CI Cadence (Latency vs. Coverage)">
                  <strong>Tier 1 (PR Fast Loop &lt; 4 min):</strong> <code>PTS</code>/<code>TIA</code> unit tests +{' '}
                  <code>Semgrep SAST</code> + <code>SBOM</code> check.{' '}
                  <strong>Tier 2 (Merge Queue &lt; 15 min):</strong> Speculative batch + full <code>TIA</code>{' '}
                  integration + <code>ASan/UBSan/TSan</code> lanes.{' '}
                  <strong>Tier 3 (Nightly &amp; Staging):</strong> <code>Loom</code>/<code>DST</code> deep fuzzing +{' '}
                  <code>OWASP ZAP DAST</code>.{' '}
                  <strong>Tier 4 (Prod):</strong> Dark launch → Canary → Auto-rollback.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how every chapter in the Software Testing track fits into this four-tier pipeline: BVA/Unit
              contracts &amp; Mutation Testing ensure high signal per test; Property Testing, Fuzzing, Sanitizers &amp;
              Loom catch deep memory and concurrency bugs; DST eliminates timing flakiness; and Merge Queues + Bazel TIA
              + Progressive Rollouts keep huge engineering orgs shipping safely at scale.
            </p>
          ),
          references: [
            {
              label: 'Predictive Test Selection',
              authors: 'M. Machalica, A. Samylkin, M. Porth, S. Chandra',
              venue: 'IEEE/ACM ICSE-SEIP',
              year: 2019,
            },
            {
              label: 'SLSA (Supply-chain Levels for Software Artifacts) Specification v1.0',
              authors: 'OpenSSF SLSA Working Group',
              venue: 'slsa.dev',
              year: 2023,
            },
          ],
        },
        {
          id: 'lab-ci-merge-queue-sanitizer',
          title: 'Interactive Lab: Merge Queues, TSan/Loom Races & Bazel TIA Caching',
          subtitle: 'Step-0 Predict–Observe–Explain (POE) simulation across semantic PR conflicts, vector clocks, DPOR interleavings, and hermetic caching',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Commit to a Step-0 prediction in each preset, then toggle between the naive failure mode and the Staff engineering control (Speculative Merge Queue, Release/Acquire, Loom DPOR, Hermetic Bazel Sandbox).',
          visual: <CiMergeQueueAndSanitizerLab />,
          notes: (
            <p>
              Walk through all four scenarios in <code>CiMergeQueueAndSanitizerLab</code>: (1) watch disjoint-file PRs
              break <code>main</code> vs. Speculative Bisection; (2) inspect TSan shadow vector clocks catching an
              unsynchronized store; (3) watch Loom DPOR backtrack between <code>load</code> and <code>store</code>; and
              (4) compare poisoned host-leak caches against network-isolated Bazel <code>SHA-256</code> ActionKeys.
            </p>
          ),
        },
        {
          id: 'check-final-ci-concurrency-architecture',
          title: 'Diagnostic Check: Hermetic Caching, TSan & Progressive Rollouts',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Hermetic sandboxing protects remote cache soundness, while tiered sanitizer + merge-queue + SLI-gated canary rollouts provide end-to-end verification.',
          visual: (
            <CheckQuestion
              scenario="A platform team enables Bazel Remote Action Caching to speed up CI by 80%. A month later, a test suite passes in CI with a Remote Cache Hit, yet fails immediately in production because a helper function read an undeclared host file (`/etc/timezone`) that differed between CI workers and prod."
              prompt="Which architectural fix makes Remote Action Caching and Test Impact Analysis (TIA) mathematically sound?"
              options={[
                {
                  id: 'a',
                  label: 'Disable Bazel caching completely and run all tests serially on a single shared VM',
                  detail: 'Destroys CI velocity without enforcing input declaration hygiene.',
                },
                {
                  id: 'b',
                  label: 'Run build/test actions inside strict hermetic Linux sandboxes (`--nosandbox_default_allow_network` / `tags = ["block-network"]`, `--incompatible_strict_action_env`, read-only declared inputs only) so every input affecting behavior is hashed into the SHA-256 ActionKey',
                  detail: 'Eliminates undeclared host/network leaks so identical ActionKeys always yield identical results.',
                },
                {
                  id: 'c',
                  label: 'Replace Bazel with `Semgrep` SAST so no binaries ever execute in CI',
                  detail: 'SAST cannot replace executing unit/integration/concurrency test suites.',
                },
                {
                  id: 'd',
                  label: 'Increase the speculative merge queue batch size to 32 PRs without changing the sandbox',
                  detail: 'Batching does not prevent non-hermetic tests from poisoning remote cache keys.',
                },
              ]}
              correctId="b"
              explanation="A content-addressed Remote Action Cache is only sound when the ActionKey (`SHA-256` of inputs) captures 100% of dependencies that can affect execution. Strict hermetic sandboxing—blocking network egress, sanitizing environment variables, and mounting only declared inputs—turns undeclared `/etc/timezone` reads into immediate test failures rather than silently poisoned cache entries."
            />
          ),
          notes: (
            <p>
              Congratulations—you have completed Chapter 7, connecting low-level memory/concurrency verification
              (<code>TSan</code>, <code>Loom</code>) and security regression harnesses to high-velocity monorepo CI
              architecture (<code>Speculative Merge Queues</code>, <code>Bazel TIA</code>, and{' '}
              <code>Progressive Rollouts</code>).
            </p>
          ),
        },
      ],
    },
  ],
};
