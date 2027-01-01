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
  title: 'Monorepo Scaling Cliffs, Partial Clones, fsmonitor & Cone Mode',
  summary:
    'Analyze why standard Git collapses at 1,000,000+ files (O(N) lstat walks, index rewrites, and full-history blob transfers) and how partial clones (--filter=blob:none), OS fsmonitor daemons, and sparse-checkout Cone Mode + Sparse Index restore O(Δ) ergonomics.',
  status: 'ready',
  sections: [
    {
      id: 'git-scaling-cliffs',
      number: '3.1.1',
      title: 'Why git status & git clone Collapse at 1,000,000+ Files',
      depth: 'concept',
      summary:
        'Derive the exact O(H·F) network, O(N) lstat(), and O(N) index-rewrite bottlenecks that break naive Git in large monorepos.',
      prerequisites: ['Chapter 2 (Git Object Store, Packfiles & .git/index)'],
      terms: ['monorepo', 'lstat', 'readdir', 'index rewrite', 'promisor remote', 'partial clone', 'treeless clone'],
      slides: [
        {
          id: 'monorepo-vocab-and-lstat-primer',
          title: 'First Principles: What Breaks When a Repo Reaches 1,000,000+ Files',
          subtitle: 'Define lstat(), readdir(), promisor remotes, and partial clones before deriving the asymptotic cost.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Standard Git assumes every clone downloads all historical blobs and calls lstat() on every tracked file during git status; at 1,000,000+ files, those linear O(N) and O(H·F) operations turn everyday commands into multi-second or multi-minute waits.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Local Disk Operations Slow Down
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Monorepo:</strong> A single shared repository storing dozens or thousands of services and
                      libraries together (often <MathFormula tex="10^5\text{–}10^7" /> files).
                    </li>
                    <li>
                      <strong><code>lstat()</code> &amp; <code>readdir()</code>:</strong> OS filesystem syscalls that
                      inspect a file&apos;s metadata (<code>mtime</code>, size, inode) or list directory entries. Naive{' '}
                      <code>git status</code> calls <code>lstat()</code> once per tracked file!
                    </li>
                    <li>
                      <strong><code>.git/index</code> rewrite:</strong> Adding or checking out one file rewrites and
                      re-hashes the entire binary staging index on disk.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Three Fixes: Partial Clone, fsmonitor &amp; Cone Mode
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Partial Clone &amp; Promisor Remote:</strong> Download commits/trees upfront, and treat the
                      server as a <strong>promisor remote</strong> that supplies missing blobs lazily on demand (e.g.,{' '}
                      <code>--filter=blob:none</code>).
                    </li>
                    <li>
                      <strong><code>fsmonitor</code>:</strong> An OS background daemon watching filesystem events so{' '}
                      <code>git status</code> only checks files that actually changed (<MathFormula tex="O(\Delta)" />).
                    </li>
                    <li>
                      <strong>Cone Mode <code>sparse-checkout</code>:</strong> Materializes only the directories your
                      team works in instead of all 1,000,000 files.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['monorepo', 'lstat', 'readdir', 'promisor remote', 'partial clone', 'fsmonitor', 'cone mode'],
          notes: (
            <>
              <p>
                In Chapter 2, you saw that <code>.git/index</code> caches <code>lstat()</code> metadata so{' '}
                <code>git status</code> avoids reading file contents. That works brilliantly at Linux-kernel scale
                (~80,000 files). When a company grows a <strong>monorepo</strong> to 1,000,000+ files, however, three
                independent bottlenecks emerge.
              </p>
              <p>
                Read the left box for the OS bottlenecks (<code>lstat()</code> metadata syscalls, <code>readdir()</code>{' '}
                directory scans, and full <code>.git/index</code> rewrites), then look at the right box for the three
                mechanisms Git uses to break those cliffs: <strong>partial clones</strong> (shrinking network/object
                storage), <strong><code>fsmonitor</code></strong> (eliminating full-tree scans), and{' '}
                <strong>Cone Mode <code>sparse-checkout</code></strong> (shrinking disk materialization and the index).
              </p>
            </>
          ),
        },
        {
          id: 'monorepo-asymptotic-cliffs',
          title: 'The Three Scaling Cliffs of Standard Git (1,000,000+ Files)',
          subtitle: 'Git was designed around the Linux kernel (~80k files)—scaling 20x breaks network, disk, and syscall budgets.',
          tag: 'Scaling Math',
          takeaway: 'At N = 1,000,000 tracked files and H = 500,000 commits, naive git clone transfers every historical blob (O(H·F_churn)), while every git status issues O(N) lstat() syscalls and git add rewrites a >100 MB .git/index.',
          visual: (
            <Derivation
              title="Asymptotic Cost Model: Standard Git vs Scaled Monorepo"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Network & Disk: Full Clone Transfer',
                  tex: String.raw`S_{\text{clone}} = O\!\left(\sum_{c \in \text{history}} \Delta_{\text{blobs}}(c)\right) \sim 30\text{–}300\text{ GiB}`,
                  note: 'Here H is commit count and Δ_blobs(c) is new/changed blobs in commit c. Fetching every historical version wastes 95%+ bandwidth when an engineer only edits 2% of HEAD.',
                },
                {
                  label: '2. Working Tree Syscalls: git status',
                  tex: String.raw`T_{\text{status}} = N_{\text{worktree}} \cdot t_{\text{lstat}} + N_{\text{untracked}} \cdot t_{\text{readdir}}`,
                  note: 'Plug in N_worktree = 1,000,000 files and t_lstat ≈ 5 μs/call: 10^6 × 5 μs = 5 seconds purely in kernel lstat() overhead on every status check (often 10–15 s on macOS/Windows).',
                },
                {
                  label: '3. Staging Cache Rewrite: .git/index',
                  tex: String.raw`S_{\text{index}} \approx N_{\text{tracked}} \times 100\text{ B} \approx 100\text{ MB rewritten + hashed per write}`,
                  note: 'At N_tracked = 10^6 entries (~100 B each), updating 1 file in git add/checkout re-serializes and checksums ~100 MB of .git/index unless sparse-index is enabled!',
                },
              ]}
            />
          ),
          terms: ['lstat', 'readdir', 'git status', 'index size'],
          notes: (
            <>
              <p>
                Step through each of the three derivations above in order: (1) network/disk clone size{' '}
                <MathFormula tex="S_{\text{clone}}" />, (2) working-tree syscall latency{' '}
                <MathFormula tex="T_{\text{status}}" />, and (3) staging-file rewrite bytes{' '}
                <MathFormula tex="S_{\text{index}}" />. Notice the small concrete numbers in Step 2: even at a fast
                5 microseconds per <code>lstat()</code> syscall, 1,000,000 files forces 5 full seconds of blocking wait
                every time an engineer or prompt theme runs <code>git status</code>.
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
          title: 'Partial Clones: --filter=blob:none vs --filter=tree:0',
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
            <>
              <p>
                Compare the three bars on the logarithmic chart: a full clone transfers <code>~38 GB</code> of decades-old
                blobs, whereas <code>--filter=blob:none</code> cuts payload 18× to <code>~2.1 GB</code> (keeping every
                commit and tree locally so <code>git log --stat</code> works offline), and <code>--filter=tree:0</code>{' '}
                drops initial payload to <code>~420 MB</code> (ideal for short-lived CI builds).
              </p>
              <p>
                Unlike shallow clones (<code>--depth=1</code>), which truncate commit ancestry and break{' '}
                <code>git merge-base</code> / <code>git log</code>, partial clones preserve the complete commit DAG
                locally while marking the origin as a <strong>promisor remote</strong> (<code>extensions.partialClone</code>).
                Watch the warning box below the chart: history-wide content searches (<code>git log -S</code>) trigger
                thousands of on-demand promisor fetches!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fsmonitor-and-cone-sparse-index',
      number: '3.1.2',
      title: 'fsmonitor OS Event Daemons & sparse-checkout Cone Mode',
      depth: 'internals',
      summary:
        'Replace O(N) filesystem scans with O(Δ) kernel watch events and compress .git/index from 1,000,000 entries down to O(cone + collapsed tree OIDs).',
      prerequisites: ['Section 3.1.1'],
      terms: ['fsmonitor', 'Watchman', 'FSEvents', 'inotify', 'cone mode', 'index.sparse', 'FSMN'],
      slides: [
        {
          id: 'cone-mode-and-fsmonitor-primer',
          title: 'How fsmonitor & Cone Mode Eliminate O(N) Scans and Index Bloat',
          subtitle: 'Replacing full-tree lstat() walks with OS directory watchers and collapsed tree entries in .git/index.',
          tag: 'Mechanism Primer',
          fragments: 1,
          takeaway: 'fsmonitor subscribes to kernel filesystem change events (inotify/FSEvents) so git status inspects only dirty paths, while Cone Mode restricts sparse rules to directory prefixes so excluded subtrees stay collapsed as single tree OIDs inside .git/index.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    OS Event Watchers (fsmonitor)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Instead of polling all 1,000,000 files on every command, <code>git fsmonitor--daemon</code> (or
                    Meta&apos;s Watchman) registers with the kernel—<code>inotify</code> (Linux), <code>FSEvents</code>{' '}
                    (macOS), or <code>ReadDirectoryChangesW</code> (Windows)—and logs modified paths into the{' '}
                    <code>FSMN</code> extension of <code>.git/index</code>. Result: <code>git status</code> drops from{' '}
                    <MathFormula tex="O(N)" /> to <MathFormula tex="O(\Delta)" />!
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Cone Mode + Sparse Index (index.sparse)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Non-cone <code>sparse-checkout</code> evaluates arbitrary <code>.gitignore</code>-style regexes
                    against every file (<MathFormula tex="O(N \cdot P)" />). <strong>Cone Mode</strong> restricts rules
                    to whole directory prefixes, enabling <MathFormula tex="O(\text{depth})" /> hash-set checks AND{' '}
                    <strong>Sparse Index</strong>—where excluded directories remain a single collapsed{' '}
                    <code>040000</code> tree entry inside <code>.git/index</code> (shrinking 100 MB → ~2 MB!).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['inotify', 'FSEvents', 'Watchman', 'FSMN', 'cone mode', 'sparse-index'],
          notes: (
            <>
              <p>
                Look at the two halves side by side before inspecting the CLI recipe on the next slide:
              </p>
              <p>
                On the left, <code>fsmonitor</code> flips <code>git status</code> from <em>pulling</em> metadata out of
                every file on disk to <em>reading a push log</em> of files modified since the last check. On the right,{' '}
                <strong>Cone Mode</strong> + <strong>Sparse Index</strong> shrink <code>.git/index</code> itself so{' '}
                <code>git add</code> and <code>git commit</code> only touch the directories in your working cone.
              </p>
            </>
          ),
        },
        {
          id: 'cone-mode-and-fsmonitor',
          title: 'Cone Mode Prefix Matching + index.sparse + fsmonitor',
          subtitle: 'Why non-cone .gitignore-style patterns were O(N·P), and how Cone Mode achieves O(dirs) + collapsed trees.',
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
          title: 'Retrieval Check: Partial Clones, Cone Mode & fsmonitor',
          subtitle: 'Diagnose why git status and git log -S behave differently in a scaled monorepo.',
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
