import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';

function VfsVsSparseSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Scalar sparse-checkout materialization versus EdenFS FUSE virtual filesystem on-demand inode hydration"
    >
      {/* Left: Scalar */}
      <rect x="14" y="12" width="386" height="194" rx="10" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="207" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Git Scalar (Built into Git 2.38+)
      </text>
      <rect x="30" y="48" width="354" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="207" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Explicit Cone Selection (`sparse-checkout set`)
      </text>
      <text x="207" y="82" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        All files inside selected dirs are physically written on disk
      </text>

      <rect x="30" y="102" width="354" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="207" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Standard POSIX Filesystem (ext4 / APFS / NTFS)
      </text>
      <text x="207" y="136" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Zero FUSE/kernel driver overhead; background `maintenance` prefetch
      </text>

      <rect x="30" y="156" width="354" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="207" y="178" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
        Best at 10^5–10^6 files when teams own bounded cones
      </text>

      {/* Right: EdenFS / GVFS */}
      <rect x="420" y="12" width="386" height="194" rx="10" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="613" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        Virtual Filesystem (Meta EdenFS / VFS for Git)
      </text>
      <rect x="436" y="48" width="354" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="613" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Full Namespace Visible via FUSE / ProjFS / NFSv3
      </text>
      <text x="613" y="82" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        10M+ paths appear present (`readdir` serves virtual tree inodes)
      </text>

      <rect x="436" y="102" width="354" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="613" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Lazy Hydration on `open()` + Local Overlay2
      </text>
      <text x="613" y="136" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Fetches blob only when opened; writes copy-up to local overlay
      </text>

      <rect x="436" y="156" width="354" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="613" y="178" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">
        Best at 10^7+ files where cross-repo paths must resolve transparently
      </text>
    </svg>
  );
}

export const vfsScalarEdenStackedDiffsTopic: Topic = {
  id: 'vfs-scalar-eden-stacked-diffs',
  number: '3.2',
  title: 'Virtual Filesystems (Scalar / EdenFS), Stacked Diffs & LSC Rollouts',
  summary:
    'Compare Git Scalar against FUSE/ProjFS virtual filesystems (Meta EdenFS & VFS for Git) for 100M+ LOC monorepos, and learn why high-velocity monorepos replace monolithic PRs with Stacked Diffs and sharded Large-Scale Changes (LSC).',
  status: 'ready',
  sections: [
    {
      id: 'scalar-gvfs-edenfs',
      number: '3.2.1',
      title: 'Virtual Filesystems: Scalar / GVFS vs Meta EdenFS',
      depth: 'sota',
      summary:
        'Trace how EdenFS intercepts open()/readdir() via FUSE/NFSv3 to materialize 10M+ files on demand in milliseconds.',
      prerequisites: ['Topic 3.1'],
      terms: ['Scalar', 'GVFS', 'VFS for Git', 'EdenFS', 'FUSE', 'ProjFS', 'overlay2'],
      slides: [
        {
          id: 'when-sparse-checkout-breaks-vfs-primer',
          title: 'When Manual Sparse Cones Break: Virtual Filesystems (FUSE / ProjFS)',
          subtitle: 'Define FUSE, ProjFS, lazy open() hydration, and copy-up overlays before comparing Scalar and EdenFS.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'When a compiler or test runner imports headers scattered across 5,000 directories, manual sparse-checkout cones break; a virtual filesystem (FUSE/ProjFS) shows all 10M paths immediately and downloads bytes only when open() is called.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Sparse Cones Are Not Always Enough
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    In a 10M-file monorepo, building service A may include generated proto headers or shared libraries
                    across thousands of sibling directories. Manually maintaining <code>sparse-checkout set</code> lists
                    breaks builds whenever a transitive dependency shifts. Engineers need every path to{' '}
                    <em>appear</em> present without paying to download and write 10M files to disk upfront.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Core VFS Terms: FUSE, ProjFS, Lazy Hydration &amp; Overlay
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>FUSE / ProjFS / NFSv3:</strong> Kernel-to-userspace filesystem hooks (Linux/macOS FUSE,
                      Windows ProjFS) that let a daemon answer <code>readdir()</code> and <code>open()</code> dynamically.
                    </li>
                    <li>
                      <strong>Lazy <code>open()</code> hydration:</strong> Directory listings show virtual files instantly;
                      real file bytes are fetched only on the first <code>open()</code> call.
                    </li>
                    <li>
                      <strong>Local Overlay:</strong> Modified files copy-up into a local writable directory so{' '}
                      <code>status</code> knows the exact dirty set in <MathFormula tex="O(1)" />.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['FUSE', 'ProjFS', 'lazy hydration', 'overlay'],
          notes: (
            <>
              <p>
                In Section 3.1, <code>sparse-checkout</code> solved monorepo disk size by omitting directories outside
                your team&apos;s cone. Read the left card to see the remaining cliff: what if your build graph references
                files scattered across the entire repository?
              </p>
              <p>
                Now read the right card: a <strong>Virtual Filesystem (VFS)</strong> lets every path exist virtually via{' '}
                <strong>FUSE</strong> (Linux/macOS) or <strong>ProjFS</strong> (Windows), downloading file contents
                lazily only when a compiler or editor calls <code>open()</code>, and tracking edits in a tiny local
                overlay. Next, compare Git&apos;s built-in <code>Scalar</code> against Meta&apos;s <code>EdenFS</code>.
              </p>
            </>
          ),
        },
        {
          id: 'scalar-vs-edenfs-architecture',
          title: 'Scalar vs EdenFS / VFS for Git Architecture',
          subtitle: 'When sparse-checkout isn’t enough because builds reference paths scattered across the entire monorepo.',
          tag: 'VFS Architecture',
          takeaway: 'Scalar orchestrates native Git primitives (partial clone + cone sparse-checkout + fsmonitor + prefetch) with zero kernel hooks; EdenFS mounts a FUSE/NFSv3/ProjFS virtual filesystem that exposes ALL paths instantaneously and hydrates only opened files into a local overlay.',
          visual: <VfsVsSparseSvg />,
          terms: ['Scalar', 'EdenFS', 'FUSE', 'ProjFS'],
          notes: (
            <>
              <p>
                Compare the two columns of the diagram side by side. On the left, <strong><code>Scalar</code></strong>{' '}
                (shipped natively in Git 2.38+) requires zero kernel drivers: it bundles partial clone, cone{' '}
                <code>sparse-checkout</code>, <code>fsmonitor</code>, and background prefetch onto standard POSIX
                filesystems (ext4/APFS/NTFS). Originally Microsoft built <strong>VFS for Git (GVFS)</strong> with
                Windows ProjFS for the 3.5M-file Windows OS repo, then realized most 10^5–10^6-file repos work faster
                with native Git primitives via <code>scalar</code>.
              </p>
              <p>
                On the right, at Meta&apos;s 100M+ LOC monorepo scale (where Buck2 targets reference headers across
                thousands of directories), <strong><code>EdenFS</code></strong> (paired with <strong>Sapling</strong>)
                exposes all 10M+ paths virtually via FUSE/NFSv3/ProjFS, hydrating only opened files into a local overlay
                so branch switches update only the root tree hash in milliseconds.
              </p>
            </>
          ),
        },
        {
          id: 'edenfs-open-sequence',
          title: 'Inside EdenFS: Lazy open() Hydration & Overlay Writes',
          subtitle: 'How a build compiler reads a file that hasn’t been downloaded yet.',
          tag: 'Kernel Sequence',
          takeaway: 'EdenFS serves `readdir()` from cached tree objects in RAM, fetches missing blobs on first `open()` from remote object stores (Mononoke/EdenAPI), and tracks dirty files directly in a local overlay—making `status` O(modified) without scanning the tree.',
          visual: (
            <SequenceDiagram
              title="EdenFS FUSE/NFSv3 Lazy Materialization Path"
              actors={[
                { id: 'build', label: 'clang / rg', sublabel: 'User Process' },
                { id: 'fuse', label: 'Kernel VFS', sublabel: 'FUSE / NFSv3' },
                { id: 'eden', label: 'EdenFS Daemon', sublabel: 'Inode + Overlay' },
                { id: 'remote', label: 'Backing Store', sublabel: 'Local RocksDB / Server' },
              ]}
              steps={[
                {
                  from: 'build',
                  to: 'fuse',
                  label: 'open("libs/foo/a.h", O_RDONLY)',
                  detail: 'Compiler opens a file that has never been written to disk.',
                },
                {
                  from: 'fuse',
                  to: 'eden',
                  label: 'FUSE_OPEN(inode=48192)',
                  detail: 'Kernel forwards open() to EdenFS user-space daemon.',
                },
                {
                  from: 'eden',
                  to: 'remote',
                  label: 'getBlob(oid=7f2a...)',
                  detail: 'Cache miss in local RocksDB cache -> fetched via HTTP/2 EdenAPI batch RPC and cached locally.',
                  cost: '~1–5 ms',
                },
                {
                  from: 'eden',
                  to: 'build',
                  label: 'Return fd + page-cache backing',
                  detail: 'Subsequent reads hit OS page cache directly; writes copy-up into local overlay2 so EdenFS knows the exact dirty set in O(1)!',
                  kind: 'return',
                },
              ]}
            />
          ),
          terms: ['EdenFS', 'FUSE', 'overlay2', 'RocksDB cache'],
          notes: (
            <>
              <p>
                Walk left-to-right across the four actors in this sequence: (1) the compiler calls{' '}
                <code>open(&quot;libs/foo/a.h&quot;)</code>; (2) the Kernel VFS forwards <code>FUSE_OPEN</code> to the{' '}
                <code>EdenFS Daemon</code>; (3) on a local RocksDB cache miss, <code>EdenFS</code> fetches the blob over
                HTTP/2 from the backing store (~1–5 ms); and (4) returns the FD so future reads hit the OS page cache at
                native RAM speed, while any writes copy-up into the local overlay.
              </p>
              <Callout kind="pitfall" title="Never Run Naive Recursive Scans Over a VFS Mount!">
                Running <code>grep -rn</code> or <code>chmod -R</code> over an unpruned <code>EdenFS</code> /{' '}
                <code>GVFS</code> mount forces the VFS to hydrate <em>every single file in the monorepo</em>—consuming
                hundreds of GB of disk and saturating the backing store! Always use VFS-aware tools (<code>sl status</code>,{' '}
                server-side code search, or <code>.gitignore</code>-pruned <code>rg</code> inside your project subdir).
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'stacked-diffs-and-lsc',
      number: '3.2.2',
      title: 'Stacked Diffs & Automated Large-Scale Changes (LSC)',
      depth: 'mechanism',
      summary:
        'See how high-throughput orgs keep code review latency sub-hour with Stacked Diffs and roll out 50,000-file refactors via sharded LSC pipelines.',
      prerequisites: ['Section 3.2.1'],
      terms: ['stacked diffs', 'Graphite', 'Sapling', 'ghstack', 'Large-Scale Change', 'LSC', 'OWNERS'],
      slides: [
        {
          id: 'why-monolithic-prs-stall-lsc',
          title: 'Why Monolithic PRs Collapse at Monorepo Velocity',
          subtitle: 'Understand the review-queue and merge-conflict math that motivates Stacked Diffs and Sharded LSCs.',
          tag: 'Problem & Primer',
          fragments: 1,
          takeaway: 'In a trunk landing 100+ commits/hour, a single giant PR touching 400 teams’ directories suffers perpetual merge conflicts and days-long approval stalls; decomposing work into small Stacked Diffs or OWNERS-sharded LSCs eliminates both bottlenecks.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Worked Math: 1 Giant Refactor PR vs Busy Trunk
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Suppose a monorepo trunk merges <code>100 PRs/hour</code> (~1 every 36 s), and a 40,000-file API
                    rename PR requires sign-off from <code>400 OWNERS</code> teams across 3 days. Before the 400th approval
                    arrives, thousands of trunk commits touch overlapping files—invalidating CI and forcing endless
                    rebases!
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Two Complementary Solutions
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Stacked Diffs (feature work):</strong> Break one 600-line feature into three 150–200-line
                      dependent commits (<code>D1 → D2 → D3</code>) reviewed in parallel without blocking your next line
                      of code.
                    </li>
                    <li>
                      <strong>Large-Scale Change (LSC, cross-repo refactors):</strong> Add a backwards-compatible shim,
                      run an AST codemod, and shard into tiny ~50-file PRs owned by one <code>OWNERS</code> team each.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['stacked diffs', 'Large-Scale Change', 'LSC', 'OWNERS'],
          notes: (
            <>
              <p>
                Even after fixing local Git clones and filesystems, large monorepos hit an{' '}
                <em>organizational</em> concurrency wall: trunk moves so fast that large pull requests cannot stay
                conflict-free long enough to get reviewed.
              </p>
              <p>
                Read the worked example on the left, then look at the right card: <strong>Stacked Diffs</strong> keep
                human feature reviews small (~150 lines) and unblocked, while <strong>Large-Scale Changes (LSC)</strong>{' '}
                turn a 40,000-file migration into hundreds of independent single-team shards behind a compatibility shim.
              </p>
            </>
          ),
        },
        {
          id: 'stacked-diffs-workflow',
          title: 'Stacked Diffs & Sharded Large-Scale Changes (LSC)',
          subtitle: 'Replacing 3,000-line merge-conflict PRs with atomic commit stacks and automated sharded codemods.',
          tag: 'Org & Workflow Scaling',
          fragments: 1,
          takeaway: 'Stacked Diffs decompose a feature into dependent atomic commits (D1 → D2 → D3) reviewed and landed bottom-up; Large-Scale Changes (LSC) shard 10^4+-file AST refactors by OWNERS into small automated PRs to avoid rebase storms.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Stacked Diffs (Phabricator / Sapling / Graphite)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Small review units:</strong> Split schema (<code>D1</code>) → backend (<code>D2</code>) → UI (<code>D3</code>) into ~150-line diffs.</li>
                    <li><strong>Zero blocked velocity:</strong> Start coding <code>D2</code> on top of <code>D1</code> immediately while <code>D1</code> is in review.</li>
                    <li><strong>Auto-restack:</strong> Amending <code>D1</code> automatically rebases <code>D2</code> &amp; <code>D3</code> and updates stacked PR base branches.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Large-Scale Changes (Google Rosie / Sharded LSC)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Why 1 giant PR fails:</strong> Requires 400 <code>OWNERS</code> approvals and suffers constant merge conflicts every minute on busy trunks.</li>
                    <li><strong>LSC Pipeline:</strong> (1) Generate backwards-compatible shim, (2) Run AST codemod (<code>ast-grep</code> / ClangMR), (3) <strong>Shard</strong> into ~50-file CLs per <code>OWNERS</code> subtree, (4) Auto-test &amp; land asynchronously, (5) Delete deprecated shim.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['stacked diffs', 'restack', 'Large-Scale Change', 'Rosie', 'OWNERS sharding'],
          notes: (
            <p>
              Note how <strong>backwards compatibility + sharding</strong> decouples a 50,000-file migration from a single
              atomic lock: each <code>OWNERS</code> team reviews only their 20-line shard, and if 1 shard breaks a subtle
              runtime invariant, only that small shard rolls back while the rest of the migration keeps moving!
            </p>
          ),
        },
        {
          id: 'check-vfs-scalar-lsc',
          title: 'Retrieval Check: Scalar, EdenFS & LSC Architecture',
          subtitle: 'Choose the right scaling mechanism and avoid VFS/monorepo anti-patterns.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A platform team supports a 12M-file monorepo where engineers complain `git checkout` takes 4 minutes and a 40,000-file deprecated-API migration PR stays perpetually conflicted."
              prompt="Which combination solves BOTH the local filesystem cliff and the migration conflict storm?"
              options={[
                {
                  id: 'a',
                  label: 'Deploy `EdenFS` (FUSE/ProjFS on-demand hydration + local overlay) or `Scalar` partial/cone checkout for local workspaces, and split the 40,000-file refactor into a backwards-compatible LSC sharded by `OWNERS`',
                  detail: 'VFS/Scalar virtualizes or cones the tree; LSC shards avoid single-PR rebase storms',
                },
                {
                  id: 'b',
                  label: 'Run `chmod -R a+r` inside `EdenFS` on login to pre-warm FUSE, and force all 40,000 files into one giant atomic PR',
                  detail: 'Pre-warming EdenFS touches every file and giant PRs avoid sharding',
                },
                {
                  id: 'c',
                  label: 'Use `git clone --depth=1` with non-cone regex sparse-checkout and disable `fsmonitor`',
                  detail: 'Shallow clones + non-cone regexes scale best at 12M files',
                },
                {
                  id: 'd',
                  label: 'Switch from `OFS_DELTA` to `REF_DELTA` in packfiles so `git status` runs in O(1)',
                  detail: 'Packfile delta type controls working-tree lstat speed',
                },
              ]}
              correctId="a"
              explanation="`EdenFS` (via FUSE/ProjFS lazy `open()` hydration + overlay2) or `Scalar` (cone sparse-checkout + `blob:none` + `fsmonitor`) prevents materializing unused files on disk, reducing checkout from minutes to milliseconds/seconds. (Running `chmod -R` over `EdenFS` would catastrophically force-hydrate all 12M files!) For the 40,000-file migration, an LSC splits the AST codemod into independent `OWNERS`-scoped shards behind a temporary compatibility shim."
            />
          ),
          terms: ['EdenFS', 'Scalar', 'LSC', 'OWNERS sharding'],
          notes: (
            <p>
              Always validate <code>fsmonitor</code> + <code>sparse-index</code> metrics in telemetry before rolling out
              heavier FUSE infrastructure—<code>Scalar</code> solves 90% of monorepos up to ~1–3M files with zero
              filesystem driver complexity.
            </p>
          ),
        },
      ],
    },
  ],
};
