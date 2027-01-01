import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { MonorepoVfsJujutsuLab } from './labs/MonorepoVfsJujutsuLab';

export const jujutsuVcsLabTopic: Topic = {
  id: 'jujutsu-vcs-lab',
  number: '3.3',
  title: '2024–2026 Next-Gen VCS: jj (Jujutsu) & Monorepo/VFS Lab',
  summary:
    'Explore Jujutsu (jj)—the Git-compatible next-gen VCS replacing the staging area with auto-snapshotted working-copy commits, first-class algebraic conflict trees, automatic descendant rebasing, and universal atomic jj undo via an immutable Operation Log.',
  status: 'ready',
  sections: [
    {
      id: 'jj-jujutsu-architecture',
      number: '3.3.1',
      title: 'jj (Jujutsu): Working-Copy-as-Commit, First-Class Conflicts & Operation Log',
      depth: 'sota',
      summary:
        'Understand the four architectural pillars that eliminate Git’s staging area, dirty-tree checkout errors, halted rebases, and fragmented reflog recovery while remaining 100% compatible with Git remotes.',
      prerequisites: ['Chapter 2 (Git DAG)', 'Topic 3.1', 'Topic 3.2'],
      terms: ['Jujutsu', 'jj', 'working-copy commit', 'change_id', 'first-class conflict', 'op log', 'jj undo', 'gitoxide'],
      slides: [
        {
          id: 'jj-four-pillars',
          title: '2024–2026 SOTA: How jj (Jujutsu) Redesigns Version Control Over Git',
          subtitle: 'Git-compatible storage (gitoxide / colocated .git) with a vastly cleaner user and concurrency model.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway: '`jj` treats the working copy (`@`) as a real auto-snapshotted commit (no staging area), assigns stable `change_id`s across amends, stores conflicts as first-class algebraic tree states so rebases NEVER halt, and logs every repo mutation in an atomic Operation Log (`jj undo`).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Working Copy = Auto-Snapshot Commit (`@`)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    There is <strong>NO staging area (<code>.git/index</code>)</strong> and no{' '}
                    <code>git stash</code> dance. Any <code>jj</code> command automatically snapshots dirty working
                    files into the current commit <code>@</code>. Switching to another commit or rebasing never fails
                    with &ldquo;uncommitted changes would be overwritten.&rdquo;
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. First-Class Conflict Objects (Zero Halts!)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In Git, a conflict halts <code>rebase</code> and writes markers directly to disk. In <code>jj</code>,
                    a conflict is an algebraic pair of trees <code>(adds, removes)</code> stored{' '}
                    <strong>inside the commit object itself</strong>! Rebase finishes instantaneously, auto-rebases all
                    descendants, and lets you resolve conflicts whenever you choose.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ gridColumn: '1 / -1' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Stable `change_id` + Auto Descendant Rebase
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every logical change gets a stable <strong><code>change_id</code></strong> (e.g., <code>kqvz...</code>)
                      that persists across amends/rebases while its Git <code>commit_id</code> changes. Editing an
                      ancestor commit automatically rebases all downstream commits in your stack—making{' '}
                      <strong>Stacked Diffs</strong> effortless without branch names!
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      4. Immutable Operation Log (`jj op log` / `jj undo`)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Whereas <code>git reflog</code> tracks individual branch pointers (and misses index/multi-branch
                      rebases), <code>jj</code> records a complete atomic snapshot of the entire repo view on every
                      command. <code>jj undo</code> reverses <em>any</em> rebase, squash, or bookmark deletion in 1 step!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['jj', 'change_id', 'commit_id', 'first-class conflict', 'op log', 'jj undo'],
          notes: (
            <>
              <p>
                Created by Martin von Zweigbergk (with heavy production adoption at Google, Cloudflare, and major Rust/OS
                projects across 2024–2026), <strong><code>jj</code></strong> uses a pluggable backend—typically{' '}
                <strong>colocated Git</strong> (<code>jj git init --colocate</code>) backed by <code>gitoxide</code> (a
                pure-Rust implementation of Git&apos;s object/packfile engine)—so teams collaborate seamlessly against
                standard GitHub/GitLab repositories while enjoying modern stacked-diff ergonomics locally.
              </p>
              <p>
                Walk through the four numbered cards in order: (1) your working directory <code>@</code> is automatically
                snapshotted as a real commit on every command, eliminating <code>.git/index</code> and{' '}
                <code>git stash</code>; (2) merge conflicts are stored algebraically inside commit trees rather than
                halting rebases; (3) each logical edit carries a stable <code>change_id</code> across rewrites while
                descendants auto-rebase; and (4) <code>jj op log</code> records every repository state transition
                atomically so <code>jj undo</code> reverses any command cleanly.
              </p>
              <Callout kind="research" title="Why First-Class Conflict Algebra Works">
                Representing a merge conflict as a formal sum <MathFormula tex="C = B - A_0 + A_1" /> (where{' '}
                <MathFormula tex="B" /> is the base tree and <MathFormula tex="A_0, A_1" /> are conflicting sides) rather
                than flattening to text makes conflict merging associative! Even if you rebase a conflicted commit onto
                another branch or merge two conflicted branches (like an octopus/mega-merge), <code>jj</code> updates
                the conflict terms cleanly without nested <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> corruption.
              </Callout>
            </>
          ),
        },
        {
          id: 'jj-stacked-workflow-walkthrough',
          title: 'Walkthrough: Everyday jj Stacked-Diff & Recovery Workflow',
          subtitle: 'Compare colocated jj commands against multi-step Git stash + rebase -i + reflog dances.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Colocated Jujutsu (jj) Stacked Workflow Over a Git Repo"
              filename="jj_workflow.sh"
              language="bash"
              code={`# Initialize colocated jj inside an existing Git repo (no remote changes needed)
jj git init --colocate

# Start a new stacked change on main; just edit files (auto-snapshotted into @!)
jj new main -m "feat(auth): validate JWT audience"
jj new -m "feat(api): wire audience check into /orders"

# Oops, need to fix a bug in the FIRST commit (@-) while working in @:
jj edit @-            # No 'git stash'! Working copy @ is already a commit!
# ...edit auth.rs...  # Next jj command auto-snapshots @- AND auto-rebases @ on top!
jj new                # Move back or inspect stack

# Push bookmark to GitHub PR or undo any mistake atomically:
jj bookmark set auth-fix -r @--
jj git push --bookmark auth-fix
jj op log             # Full atomic history of every repo state
jj undo               # Reverses the previous operation cleanly`}
              steps={[
                {
                  title: 'Colocated Git compatibility',
                  lines: [2],
                  explanation: 'Shares `.git/objects` with standard Git so existing IDE tools, cargo/build scripts, and GitHub remotes work transparently.',
                  tag: 'Git Backend',
                },
                {
                  title: 'Anonymous commits replace branch juggling',
                  lines: [5, 6],
                  explanation: 'Create stacked commits directly with `jj new`; no branch names required until you are ready to push a PR.',
                  tag: 'Stack',
                },
                {
                  title: 'Edit ancestor without stashing + auto-rebase',
                  lines: [9, 10],
                  explanation: '`jj edit @-` checks out the parent commit without losing your child `@`. Editing `auth.rs` automatically updates `@-` and rebases its descendant `@` cleanly (even if conflicted!).',
                  tag: 'Auto-Rebase',
                },
                {
                  title: 'Bookmarks & universal jj undo',
                  lines: [14, 15, 16, 17],
                  explanation: 'Bookmarks map 1-to-1 to Git branches on `jj git push`. Every step is recorded atomically in `jj op log` so `jj undo` safely reverses multi-commit rebases or accidental squashes.',
                  tag: 'Operation Log',
                },
              ]}
            />
          ),
          terms: ['jj git init --colocate', 'jj edit', 'jj bookmark', 'jj op log'],
          notes: (
            <p>
              In <code>jj</code>, you can even create a local <strong>mega-merge</strong> combining 4 unrelated feature
              stacks into <code>@</code> for unified integration testing, then drop or split individual commits
              cleanly without touching remote PR branches!
            </p>
          ),
        },
        {
          id: 'jj-vs-git-state-compare',
          title: 'State Comparison: Git vs jj Under Concurrent Edits & Conflicts',
          subtitle: 'Side-by-side mental model shift between Git’s 4-state model and Jujutsu’s 2-state model.',
          tag: 'State Model',
          visual: (
            <StateTrace
              title="Mental Model: Git (4 Concepts) vs Jujutsu (2 Concepts)"
              columns={['Mechanism', 'Git Behavior', 'Jujutsu (jj) Behavior']}
              steps={[
                {
                  label: '1. Working Copy',
                  summary: 'Git separates uncommitted disk edits, .git/index, stash, and HEAD; jj makes @ an auto-snapshotted commit.',
                  status: 'normal',
                  state: {
                    'Git': 'Working Tree + .git/index + Stash + HEAD',
                    'Jujutsu (jj)': 'Just Commit Graph (Working Copy = @)',
                  },
                },
                {
                  label: '2. Merge/Rebase Conflict',
                  summary: 'Git halts mid-rebase with conflict markers on disk; jj finishes rebase and records conflict objects inside trees.',
                  status: 'ok',
                  state: {
                    'Git': 'Halts rebase; REBASE_HEAD; blocks switching branches',
                    'Jujutsu (jj)': 'Never halts; conflict stored in commit tree; resolve later',
                  },
                },
                {
                  label: '3. Undo Safety',
                  summary: 'Git reflog tracks per-ref tips (misses working tree/index); jj op log snapshots the entire repo view atomically.',
                  status: 'ok',
                  state: {
                    'Git': 'Per-ref .git/logs/* (hard to undo multi-branch/stash ops)',
                    'Jujutsu (jj)': 'Immutable `jj op log` + 1-command `jj undo`',
                  },
                },
              ]}
            />
          ),
          terms: ['4-state vs 2-state', 'op log', 'first-class conflict'],
          notes: (
            <p>
              Note one operational guard in colocated <code>jj</code>: because every <code>jj</code> invocation
              auto-snapshots the working directory, make sure large build output directories (<code>target/</code>,{' '}
              <code>node_modules/</code>) are listed in <code>.gitignore</code> before running <code>jj status</code>!
            </p>
          ),
        },
        {
          id: 'lab-monorepo-vfs-jujutsu',
          title: 'Interactive Lab: Monorepo Scaling Cost Model & jj Simulator',
          subtitle: 'Simulate 10^4–10^7 file monorepos under partial clone/cone/fsmonitor/EdenFS, and compare Git rebase halts vs jj auto-rebase + jj undo.',
          tag: 'Interactive Lab',
          visual: <MonorepoVfsJujutsuLab />,
          terms: ['partial clone', 'cone mode', 'fsmonitor', 'EdenFS', 'jj undo'],
          notes: (
            <p>
              In Tab 1, toggle <code>git log -S &quot;secret&quot;</code> with <code>--filter=blob:none</code> active to
              observe the promisor network cliff. In Tab 2, trigger <strong>Edit Ancestor C1</strong> under both{' '}
              <code>jj</code> and <code>Git</code> modes, then test <code>jj undo</code>!
            </p>
          ),
        },
        {
          id: 'check-jujutsu-architecture',
          title: 'Retrieval Check: jj (Jujutsu) Architecture & Invariants',
          subtitle: 'Contrast Jujutsu’s conflict, identity, and undo primitives against Git.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer using colocated `jj` edits an ancestor commit `kqvz` in a 4-commit stack, introducing a merge conflict with child commit `mpxr`. Right afterward, they realize they edited the wrong file and want the entire stack, bookmarks, and working copy back as it was."
              prompt="What happens in `jj` during the edit and recovery?"
              options={[
                {
                  id: 'a',
                  label: '`jj` halts immediately at `mpxr` like `git rebase` until conflict markers are resolved; recovery requires `git fsck --lost-found`',
                  detail: 'jj blocks working copy when conflicts arise',
                },
                {
                  id: 'b',
                  label: '`jj` auto-snapshots `kqvz`, automatically rebases `mpxr` (storing a first-class conflict object inside `mpxr`’s tree while preserving `mpxr`’s `change_id`), and a single `jj undo` restores the prior Operation Log view atomically',
                  detail: 'First-class conflict trees + stable change_id + immutable op log',
                },
                {
                  id: 'c',
                  label: '`jj` refuses to switch to `kqvz` unless dirty files in `@` are moved to `jj stash` first',
                  detail: 'jj requires manual stashing',
                },
                {
                  id: 'd',
                  label: '`jj` keeps `commit_id` constant across amends while changing `change_id` on every snapshot',
                  detail: 'commit_id is stable and change_id mutates',
                },
              ]}
              correctId="b"
              explanation="In `jj`, the working copy `@` is always an auto-snapshotted commit (no stash/staging area needed). Amending `kqvz` automatically rebases descendants (`mpxr`)—storing any resulting conflict algebraically inside `mpxr`'s tree without halting—while keeping `mpxr`'s `change_id` stable even as its Git `commit_id` changes. Finally, `jj undo` rolls back the entire repository view (commits, descendants, bookmarks, and `@`) atomically using the Operation Log."
            />
          ),
          terms: ['change_id', 'commit_id', 'first-class conflict', 'jj undo'],
          notes: (
            <p>
              Because <code>jj</code> leaves remote Git protocol wire formats untouched, individual engineers can adopt{' '}
              <code>jj git init --colocate</code> incrementally without forcing an organization-wide migration.
            </p>
          ),
        },
      ],
    },
  ],
};
