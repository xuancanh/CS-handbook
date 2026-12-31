import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
} from '@/primitives';
import { GitDagPackfileLab } from './labs/GitDagPackfileLab';

export const reflogGcBisectTopic: Topic = {
  id: 'reflog-gc-bisect',
  number: '2.3',
  title: 'Safe Recovery (`reflog` & GC Windows), `git bisect run` & Git Lab',
  summary:
    'Recover "lost" commits safely from .git/logs/ via reflog and GC grace periods without corrupting live repos, automate O(log N) regression isolation with git bisect run (including exit 125 skips), and experiment in the Git DAG/Packfile Lab.',
  status: 'ready',
  sections: [
    {
      id: 'reflog-and-gc-grace-windows',
      number: '2.3.1',
      title: 'Reflog & Unreachable Object GC Grace Windows',
      depth: 'internals',
      summary:
        'Understand why destructive commands like git reset --hard and rebase leave commits intact in .git/objects, and why aggressive --prune=now causes data loss.',
      prerequisites: ['Topic 2.1', 'Topic 2.2'],
      terms: ['reflog', 'HEAD@{n}', 'unreachable object', 'gc.reflogExpire', 'gc.pruneExpire', 'cruft packs'],
      slides: [
        {
          id: 'reflog-recovery-mechanics',
          title: 'Why "Lost" Commits Survive `reset --hard` & Bad Rebases',
          subtitle: 'Git ref updates append to `.git/logs/` and defer object deletion behind two independent timers.',
          tag: 'Safety Internals',
          fragments: 1,
          takeaway: 'Every `HEAD` or branch mutation appends an entry to `.git/logs/` (`reflog`), keeping unreachable commits alive for `gc.reflogExpireUnreachable` (30 days) plus `gc.pruneExpire` (2 weeks) before `git gc` deletes them.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Two-Stage Retention Window
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><code>.git/logs/HEAD</code> &amp; <code>.git/logs/refs/heads/*</code> log every branch/HEAD move (<code>HEAD@&#123;1&#125;</code>, <code>main@&#123;yesterday&#125;</code>).</li>
                    <li><strong>Stage 1 (Reflog expiry):</strong> Reachable entries live <code>gc.reflogExpire = 90 days</code>; unreachable entries live <code>gc.reflogExpireUnreachable = 30 days</code>.</li>
                    <li><strong>Stage 2 (Prune grace):</strong> Once expired from all reflogs, objects STILL survive <code>gc.pruneExpire = 2 weeks</code> (via mtime / <strong>cruft packs</strong> with <code>.mtimes</code>!) so concurrent writers aren&apos;t raced.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    What Reflog Does NOT Save!
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Uncommitted working-tree edits</strong> destroyed by <code>git reset --hard</code> or <code>git checkout -- .</code> (never hashed into <code>.git/objects</code>!).</li>
                    <li><strong>Wait—what about <code>git add</code> before <code>reset --hard</code>?</strong> Staged files ARE written as dangling <code>blob</code>s in <code>.git/objects</code> (`git fsck --lost-found` recovers them!).</li>
                    <li><strong>Bare server repos:</strong> <code>core.logAllRefUpdates</code> defaults to <code>false</code> on bare repos unless enabled.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['reflog', 'cruft pack', 'git fsck --lost-found', 'gc.pruneExpire'],
          notes: (
            <>
              <Callout kind="pitfall" title="Never Run `git gc --prune=now` on an Active Shared/Busy Repo">
                Suppose Process A is creating a new commit (writing blobs &amp; trees before updating a branch ref) at the
                exact second Process B runs <code>git gc --prune=now</code>. Because Process A&apos;s blobs are momentarily
                unreachable from any ref, <code>--prune=now</code> deletes them mid-commit and corrupts the repository!
                Always preserve the 2-week grace window (<code>2.weeks.ago</code>) or use Git&apos;s modern{' '}
                <strong>cruft packs</strong> (<code>git repack --cruft</code>) that isolate unreachable objects into a
                single timestamped pack without deleting in-flight writes.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'git-bisect-run-automation',
      number: '2.3.2',
      title: 'Algorithmic Root-Cause Hunting with `git bisect run`',
      depth: 'mechanism',
      summary:
        'Isolate subtle regressions across 10,000+ commits in ~14 runs using DAG-aware binary search and the exit-code 0/1/125 predicate contract.',
      prerequisites: ['Topic 2.1'],
      terms: ['git bisect', 'binary search', 'exit 125', 'bisect skip', 'DAG bisection'],
      slides: [
        {
          id: 'bisect-dag-algorithm',
          title: 'Automated `git bisect run`: ⌈log₂ N⌉ Regression Isolation',
          subtitle: 'Git maximizes information gain over an arbitrary merge DAG—not just linear arrays.',
          tag: 'Algorithm & Script',
          takeaway: '`git bisect` selects the commit minimizing the maximum remaining subgraph size (reaching $\\lceil \\log_2 N \\rceil$ tests), and `git bisect run` uses exit `0` = good, `1..124 / 126..127` = bad, and `125` = skip untestable commit.',
          visual: (
            <CodeWalkthrough
              title="Zero-Touch Automated Regression Finder"
              filename="bisect_regress.sh"
              language="bash"
              code={`#!/usr/bin/env bash
set -euo pipefail

git bisect start HEAD v2.14.0
git bisect run bash -c '
  # Compile / setup first: if build itself fails, return 125 (SKIP!)
  cargo build --release -p parser || exit 125

  # Run deterministic reproducer: 0 = good, 1 = bad
  ./target/release/parser --fuzz-case ./repro.bin
'
git bisect reset`}
              steps={[
                {
                  title: 'Define bad (HEAD) and good (v2.14.0) boundary',
                  lines: [4],
                  explanation: 'Git computes the set of commits reachable from HEAD and NOT reachable from v2.14.0, weighting each candidate by min(ancestors, N - ancestors).',
                  tag: 'DAG Search',
                },
                {
                  title: 'Exit 125 = Skip untestable commit',
                  lines: [7],
                  explanation: 'If an intermediate commit fails to compile or breaks unrelated setup, exiting 125 tells git bisect to mark it untestable and test a nearby commit instead of falsely blaming it!',
                  tag: 'Exit 125',
                },
                {
                  title: 'Exit 0 (good) vs 1..124 (bad)',
                  lines: [10],
                  explanation: 'Any non-zero status except 125 (and >=128 which aborts bisect!) marks the commit bad. For 16,384 commits, bisect finishes in ~14 iterations.',
                  tag: 'Predicate',
                },
                {
                  title: 'Cleanly restore HEAD',
                  lines: [12],
                  explanation: 'Returns the repository from detached bisect HEAD back to the original branch.',
                  tag: 'Cleanup',
                },
              ]}
            />
          ),
          terms: ['git bisect run', 'exit 125', 'exit 128', 'DAG midpoint'],
          notes: (
            <>
              <p>
                Note the special exit-code contract of <code>git bisect run</code>:
              </p>
              <ul>
                <li><code>0</code>: Commit is <strong>good</strong>.</li>
                <li><code>1..124</code>, <code>126</code>, <code>127</code>: Commit is <strong>bad</strong>.</li>
                <li><code>125</code>: Commit is <strong>untestable</strong> (<code>git bisect skip</code>).</li>
                <li><code>&ge; 128</code> (e.g., killed by signal): <strong>Aborts</strong> <code>git bisect</code> immediately!</li>
              </ul>
              <p>
                Because the predicate script runs inside the checked-out working tree, always store the reproducer script
                and fixture <em>outside</em> the repo (or untracked) so <code>git bisect</code> checkouts don&apos;t
                overwrite your test harness!
              </p>
            </>
          ),
        },
        {
          id: 'lab-git-dag-packfile',
          title: 'Interactive Lab: Merkle DAG, `OFS_DELTA` / `ORT` & `bisect`/`reflog`',
          subtitle: 'Watch SHA-1 hashes cascade from a 1-byte edit, step through delta bytecode, and bisect a 10-commit history with exit 125.',
          tag: 'Interactive Lab',
          visual: <GitDagPackfileLab />,
          terms: ['Merkle DAG', 'OFS_DELTA', 'ORT', 'git bisect', 'reflog'],
          notes: (
            <p>
              Test all three tabs: verify that default <code>&quot;hello\n&quot;</code> hashes to{' '}
              <code>ce013625...</code> and see how 1 edit changes the root tree and commit OIDs; step through{' '}
              <code>COPY</code>/<code>INSERT</code> packfile delta reconstruction; and watch <code>git bisect</code>{' '}
              skip <code>c04f12</code> (<code>exit 125</code>) before pinpointing <code>c05a77</code>.
            </p>
          ),
        },
        {
          id: 'check-reflog-gc-bisect',
          title: 'Retrieval Check: `reflog`, GC Safety & `git bisect run`',
          subtitle: 'Apply reflog retention rules and bisect exit-code semantics to a real incident.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer runs `git reset --hard HEAD~4` on `main`, losing 4 local commits (`c1..c4`) that were never pushed. Meanwhile, a `git bisect run` script compiles a Rust crate and runs an integration test over 8,000 commits, where 30 middle commits fail to compile."
              prompt="Which pair of recovery + bisect actions works cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'Run `git gc --prune=now` first to clean dangling trees, then `git bisect` exiting 1 on compile failure',
                  detail: 'Prune now frees space and exit 1 skips broken builds',
                },
                {
                  id: 'b',
                  label: 'Only `git fsck` can find `c4` because `reset --hard` erases `.git/logs/HEAD`; bisect requires exiting 128 on compile failures',
                  detail: 'reset --hard wipes reflog and 128 means skip',
                },
                {
                  id: 'c',
                  label: 'Recover `c4` immediately via `git reflog` (`HEAD@{1}`), because unreachable reflog entries persist ~30 days before GC pruning; in `git bisect run`, exit `125` on compile failures so Git skips untestable commits without misattributing the bug',
                  detail: 'Reflog retains previous HEAD targets for 30d; exit 125 triggers git bisect skip',
                },
                {
                  id: 'd',
                  label: 'Reflog only recovers committed changes if they were pushed to `origin`; `git bisect` stops automatically on compile errors unless `--force` is passed',
                  detail: 'Reflog requires remote tracking',
                },
              ]}
              correctId="c"
              explanation="`git reset --hard` moves `main` and updates `HEAD`, appending the previous commit `c4` to `.git/logs/HEAD` (`HEAD@{1}`) where it stays protected for `gc.reflogExpireUnreachable` (default 30 days) plus `gc.pruneExpire` (2 weeks). In `git bisect run`, exiting `1` marks a commit as BAD (falsely blaming a build-break commit!), exiting `128+` aborts bisect, and exiting `125` tells Git to skip that untestable commit cleanly."
            />
          ),
          terms: ['HEAD@{1}', 'gc.reflogExpireUnreachable', 'exit 125', 'git bisect skip'],
          notes: (
            <p>
              Pro tip: before running any risky rebase or filter-repo rewrite, create a lightweight backup tag or branch
              like <code>git branch backup/pre-rebase</code>—it costs zero bytes and documents intent clearly.
            </p>
          ),
        },
      ],
    },
  ],
};
