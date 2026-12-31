import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

export const monorepoCliffsPartialSparseTopic: Topic = {
  id: 'monorepo-cliffs-partial-sparse',
  number: '3.1',
  title: 'Monorepo Scaling Cliffs, Partial Clones, `fsmonitor` & Cone Mode',
  summary:
    'Analyze why standard Git collapses at 10^6+ files (O(N) lstat walks, index rewrites, and full-history blob transfers) and how partial clones (--filter=blob:none), OS fsmonitor daemons, and sparse-checkout Cone Mode + Sparse Index restore O(Δ) ergonomics.',
  status: 'ready',
  sections: [
    {
      id: 'git-scaling-cliffs',
      number: '3.1.1',
      title: 'Why `git status` & `git clone` Collapse at $10^6+$ Files',
      depth: 'concept',
      summary:
        'Derive the exact O(H·F) network, O(N) lstat(), and O(N) index-rewrite bottlenecks that break naive Git in large monorepos.',
      prerequisites: ['Chapter 2 (Git Object Store, Packfiles & .git/index)'],
      terms: ['lstat', 'index rewrite', 'promisor remote', 'partial clone', 'treeless clone'],
      slides: [
        {
          id: 'monorepo-asymptotic-cliffs',
          title: 'The Three Scaling Cliffs of Standard Git ($10^6+$ Files)',
          subtitle: 'Git was designed around the Linux kernel (~80k files)—scaling 20x breaks network, disk, and syscall budgets.',
          tag: 'Scaling Math',
          takeaway: 'At $N=10^6$ tracked files and $H=10^6$ commits, naive `git clone` transfers every historical blob ($O(H \\cdot F_{\\text{churn}})$), while every `git status` issues $O(N)$ `lstat()` syscalls and `git add` rewrites a >100 MB `.git/index`.',
          visual: (
            <Derivation
              title="Asymptotic Cost Model: Standard Git vs Scaled Monorepo"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Network & Disk: Full Clone Transfer',
                  tex: String.raw`S_{\text{clone}} = O\!\left(\sum_{c \in \text{history}} \Delta_{\text{blobs}}(c)\right) \sim 30\text{–}300\text{ GiB}`,
                  note: 'A full clone fetches every historical blob version across decades—even if a team only edits 2% of HEAD.',
                },
                {
                  label: '2. Working Tree Syscalls: git status',
                  tex: String.raw`T_{\text{status}} = N_{\text{worktree}} \cdot t_{\text{lstat}} + N_{\text{untracked}} \cdot t_{\text{readdir}}`,
                  note: 'At N = 1,000,000 files, 10^6 lstat() syscalls + directory scans take 3–15 seconds on SSD (worse on macOS/Windows).',
                },
                {
                  label: '3. Staging Cache Rewrite: .git/index',
                  tex: String.raw`S_{\text{index}} \approx N_{\text{tracked}} \times 100\text{ B} \approx 100\text{ MB rewritten + SHA-1 hashed per write}`,
                  note: 'Updating 1 file in git add/checkout re-serializes and checksums the entire 100 MB .git/index unless sparse-index is enabled!',
                },
              ]}
            />
          ),
          terms: ['lstat', 'readdir', 'git status', 'index size'],
          notes: (
            <>
              <p>
                Think about what happens when 5,000 engineers run <code>git status</code> or prompt-integrated Git hooks
                hundreds of times per day: scanning 1M+ inodes burns CPU, blows out VFS dentry/inode caches, and turns
                basic branch switches into multi-minute waits.
              </p>
              <Callout kind="invariant" title="Three Orthogonal Axes to Scale">
                Modern monorepo Git attacks each cliff independently: (1) <strong>Network/Object Store</strong> →{' '}
                Partial Clones (<code>--filter=blob:none</code>), (2) <strong>Working Tree Syscalls</strong> →{' '}
                <code>fsmonitor</code>, and (3) <strong>Index + Disk Materialization</strong> →{' '}
                <code>sparse-checkout</code> Cone Mode + <code>index.sparse</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'partial-clone-filters',
          title: 'Partial Clones: `--filter=blob:none` vs `--filter=tree:0`',
          subtitle: 'Download commit/tree topology upfront, fetch missing blobs lazily from the promisor remote.',
          tag: 'Network Scaling',
          fragments: 1,
          takeaway: '`--filter=blob:none` downloads all commits & trees locally while deferring historical blobs to on-demand promisor fetches; `--filter=tree:0` even defers trees (great for ephemeral CI, risky for interactive log/diff).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0} focusMode="highlight">
                <MetricChart
                  title="Monorepo Clone Payload & Interactive Trade-Off (1M Files, 500k Commits)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Full Clone (`git clone`)',
                      sublabel: 'All commits + all trees + all historical blobs',
                      value: 38000,
                      displayValue: '~38 GB',
                      tone: 'danger',
                    },
                    {
                      label: 'Blobless Partial (`--filter=blob:none`)',
                      sublabel: 'All commits + trees; only HEAD/sparse blobs fetched',
                      value: 2100,
                      displayValue: '~2.1 GB',
                      tone: 'ok',
                    },
                    {
                      label: 'Treeless Partial (`--filter=tree:0`)',
                      sublabel: 'Commits only; trees + blobs fetched lazily',
                      value: 420,
                      displayValue: '~420 MB',
                      tone: 'accent',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    The Promisor Remote N+1 Fetch Cliff
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    If you run <code>git log -S &quot;API_KEY&quot;</code> or uncached <code>git blame</code> on a{' '}
                    <code>blob:none</code> clone, Git must dynamically download historical blobs from the{' '}
                    <strong>promisor remote</strong>—issuing thousands of batch fetch RPCs! Use server-side code search
                    (Chapter 7) or <code>--filter=blob:none</code> + <code>sparse-checkout</code> instead of{' '}
                    <code>--depth=1</code> when you need full commit graph/blame metadata.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['blob:none', 'tree:0', 'promisor remote', 'shallow clone'],
          notes: (
            <p>
              Unlike shallow clones (<code>--depth=1</code>), which truncate commit ancestry and break{' '}
              <code>git merge-base</code> / <code>git log</code>, partial clones preserve the complete commit DAG
              locally while marking the origin as a <strong>promisor remote</strong> (<code>extensions.partialClone</code>).
            </p>
          ),
        },
      ],
    },
    {
      id: 'fsmonitor-and-cone-sparse-index',
      number: '3.1.2',
      title: '`fsmonitor` OS Event Daemons & `sparse-checkout` Cone Mode',
      depth: 'internals',
      summary:
        'Replace O(N) filesystem scans with O(Δ) kernel watch events and compress .git/index from 1,000,000 entries down to O(cone + collapsed tree OIDs).',
      prerequisites: ['Section 3.1.1'],
      terms: ['fsmonitor', 'Watchman', 'FSEvents', 'inotify', 'cone mode', 'index.sparse', 'FSMN'],
      slides: [
        {
          id: 'cone-mode-and-fsmonitor',
          title: 'Cone Mode Prefix Matching + `index.sparse` + `fsmonitor`',
          subtitle: 'Why non-cone `.gitignore`-style patterns were O(N·P), and how Cone Mode achieves O(dirs) + collapsed trees.',
          tag: 'Core Internals',
          visual: (
            <CodeWalkthrough
              title="Configuring a High-Speed Partial + Sparse + FSMonitor Checkout"
              filename="monorepo_setup.sh"
              language="bash"
              code={`# 1) Blobless partial clone without initial full checkout
git clone --filter=blob:none --no-checkout https://git.example.com/mono.git
cd mono

# 2) Cone-mode sparse-checkout + sparse-index (collapsed non-cone subtrees!)
git sparse-checkout init --cone --sparse-index
git sparse-checkout set services/billing libs/auth

# 3) Enable built-in OS fsmonitor daemon (inotify / FSEvents / ReadDirectoryChangesW)
git config core.fsmonitor true
git config core.untrackedCache true`}
              steps={[
                {
                  title: 'Defer full checkout on clone',
                  lines: [2],
                  explanation: '--no-checkout skips downloading 1M HEAD blobs before sparse-checkout filters the active directories.',
                  tag: 'Partial Clone',
                },
                {
                  title: 'Cone Mode + Sparse Index (index.sparse)',
                  lines: [6, 7],
                  explanation: 'Cone mode restricts patterns to directory prefixes (O(1) hash-set lookup per parent dir instead of O(P) fnmatch regexes per file!). With --sparse-index, collapsed directories outside your cone stay as SINGLE sparse-directory entries in .git/index!',
                  tag: 'O(dirs) + Sparse Index',
                },
                {
                  title: 'OS-level fsmonitor + Untracked Cache',
                  lines: [10, 11],
                  explanation: 'Git 2.37+ built-in `git fsmonitor--daemon` (or Meta Watchman) listens to kernel FS events and writes changed paths into the `FSMN` index extension—cutting `git status` from O(N) lstat() calls to O(Δ)!',
                  tag: 'O(Δ) Status',
                },
              ]}
            />
          ),
          terms: ['cone mode', 'sparse-index', 'fsmonitor--daemon', 'FSMN extension'],
          notes: (
            <>
              <p>
                Notice the synergy between <strong>Cone Mode</strong> and <strong>Sparse Index</strong>:
              </p>
              <ul>
                <li><strong>Non-cone mode</strong> allows arbitrary negative globs (<code>!*.png</code>), forcing Git to expand every file path in <code>.git/index</code> and evaluate glob rules <MathFormula tex="O(N \cdot P)" /> times.</li>
                <li><strong>Cone mode</strong> matches ONLY directory prefixes (plus files directly in ancestor directories), allowing Git to check membership via a hash table in <MathFormula tex="O(\text{depth})" /> per directory—and enabling <strong>Sparse Index</strong> (<code>index.sparse=true</code>), where excluded subtrees stay as compact <code>040000</code> tree entries inside <code>.git/index</code>!</li>
              </ul>
              <Callout kind="production" title="Sparse Index Compatibility Check">
                Commands like <code>git status</code>, <code>git add</code>, <code>git commit</code>, <code>git diff</code>,{' '}
                <code>git rebase</code>, and <code>git grep</code> are sparse-index aware and run without expanding
                collapsed directories. Older third-party scripts calling <code>git ls-files</code> without{' '}
                <code>--sparse</code> automatically expand the index on the fly to preserve correctness.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-monorepo-partial-sparse',
          title: 'Retrieval Check: Partial Clones, Cone Mode & `fsmonitor`',
          subtitle: 'Diagnose why `git status` and `git log -S` behave differently in a scaled monorepo.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer clones a 1.5M-file monorepo using `git clone --filter=blob:none --no-checkout`, runs `git sparse-checkout init --cone --sparse-index`, sets `services/payments`, and enables `core.fsmonitor=true`."
              prompt="Which statement accurately describes both fast-path wins AND a hidden cliff of this setup?"
              options={[
                {
                  id: 'a',
                  label: '`git status` still performs 1.5M `lstat()` calls because `fsmonitor` only tracks untracked files, while `git log -S` runs purely locally',
                  detail: 'fsmonitor ignores tracked files and blob:none has all blobs',
                },
                {
                  id: 'b',
                  label: 'Cone mode evaluates regex globs on all 1.5M paths, and `index.sparse` deletes excluded directories permanently from commit trees',
                  detail: 'Cone mode uses regexes and mutates commits',
                },
                {
                  id: 'c',
                  label: '`--filter=blob:none` drops all commit history beyond depth 1, breaking `git merge-base`',
                  detail: 'blob:none implies --depth=1',
                },
                {
                  id: 'd',
                  label: '`git status` drops to O(Δ) via kernel FS events + collapsed sparse-index tree entries; HOWEVER, running `git log -S "token"` across history triggers expensive on-demand promisor blob fetches over the network',
                  detail: 'fsmonitor + sparse-index accelerate local ops; blob:none pays promisor RPCs on full-content history scans',
                },
              ]}
              correctId="d"
              explanation="Combining `--filter=blob:none`, `--cone --sparse-index`, and `core.fsmonitor` eliminates all three local bottlenecks: `.git/index` stays tiny with collapsed `040000` tree entries, `git status` queries only changed paths via OS notifications (`FSMN`), and checkout fetches only `services/payments` blobs. The trade-off is that history-wide blob-content commands (`git log -S` / `-G`) must lazily fetch missing historical blobs from the promisor remote."
            />
          ),
          terms: ['promisor remote', 'sparse-index', 'fsmonitor', 'cone mode'],
          notes: (
            <p>
              For full-repo history searches, teams pair partial clones with indexed trigram code search (Zoekt /
              Sourcegraph / Livegrep) rather than local <code>git log -S</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
