import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Fragment,
  MathFormula,
} from '@/primitives';

function GitObjectDagSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Git Merkle DAG showing HEAD pointing to refs/heads/main, commit pointing to parent and root tree, and trees pointing to blobs"
    >
      {/* Refs */}
      <rect x="20" y="20" width="150" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="95" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">HEAD</text>
      <text x="95" y="55" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">ref: refs/heads/main</text>

      <rect x="20" y="92" width="150" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="95" y="111" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">refs/heads/main</text>
      <text x="95" y="127" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">→ 8f4a2c…</text>

      <line x1="95" y1="64" x2="95" y2="92" stroke="var(--accent)" strokeWidth="1.6" />

      {/* Commit */}
      <rect x="225" y="52" width="180" height="86" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="315" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">commit 8f4a2c…</text>
      <text x="237" y="92" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">tree   4b825d…</text>
      <text x="237" y="108" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">parent 31e901…</text>
      <text x="237" y="124" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">author + committer</text>

      <line x1="170" y1="114" x2="225" y2="96" stroke="var(--purple)" strokeWidth="1.6" />

      {/* Root Tree */}
      <rect x="460" y="34" width="175" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="547" y="53" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">tree 4b825d…</text>
      <text x="472" y="74" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">100644 README.md → ce01</text>
      <text x="472" y="91" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">040000 src/      → 7c12</text>
      <text x="472" y="110" fontSize="7.8" fill="var(--text-muted)">mode + name + NUL + raw 20B/32B</text>

      <line x1="405" y1="88" x2="460" y2="76" stroke="var(--ok)" strokeWidth="1.6" />

      {/* Blobs & Subtree */}
      <rect x="678" y="20" width="126" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="741" y="39" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">blob ce0136…</text>
      <text x="741" y="54" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">&quot;hello\n&quot; (zlib)</text>

      <rect x="678" y="84" width="126" height="50" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="741" y="104" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">tree 7c12aa…</text>
      <text x="741" y="121" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">100644 main.ts → d9…</text>

      <line x1="635" y1="68" x2="678" y2="44" stroke="var(--ok)" strokeWidth="1.4" />
      <line x1="635" y1="88" x2="678" y2="106" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Tag & Index Footer */}
      <rect x="20" y="160" width="784" height="56" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="36" y="182" fontSize="9.2" fontWeight="700" fill="var(--text)">
        4 Immutable Object Types: blob (file bytes) · tree (dir snapshot) · commit (DAG node) · annotated tag (signed ref pointer)
      </text>
      <text x="36" y="201" fontSize="8.4" fill="var(--text-secondary)">
        All loose objects are stored as zlib( &quot;&lt;type&gt; &lt;byte_len&gt;\0&lt;payload&gt;&quot; ) keyed by SHA-1 (20B) or SHA-256 (32B).
      </text>
    </svg>
  );
}

export const gitObjectStoreDagTopic: Topic = {
  id: 'git-object-store-dag',
  number: '2.1',
  title: 'Content-Addressable Object Store, Refs & .git/index',
  summary:
    'Understand Git as an immutable content-addressable Merkle DAG rather than a delta sequence: exact blob/tree/commit/tag wire layouts, SHA-1 to SHA-256 transition, symbolic HEAD refs, and the binary .git/index staging cache.',
  status: 'ready',
  sections: [
    {
      id: 'content-addressable-merkle-dag',
      number: '2.1.1',
      title: 'Snapshots, Not Diffs: The Content-Addressable Object Store',
      depth: 'concept',
      summary:
        'Derive how Git hashes header + payload into immutable object IDs, why identical files across 1,000 branches share one blob, and how SHA-256 repos strengthen collision resistance.',
      prerequisites: ['Chapter 1 (Files and CLI pipelines)'],
      terms: ['cryptographic hash', 'content-addressable', 'Merkle DAG', 'blob', 'tree', 'commit', 'tag', 'zlib', 'SHA-256'],
      slides: [
        {
          id: 'what-is-content-addressable-vcs',
          title: 'First Principles: Content-Addressable Storage & Merkle DAGs',
          subtitle: 'Define cryptographic hashes, zlib compression, and Directed Acyclic Graphs before inspecting Git objects.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'A content-addressable store names every value by the cryptographic hash of its bytes; when parent objects embed the hashes of child objects, they form a tamper-evident Merkle DAG.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Core Building Blocks
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Cryptographic Hash (SHA-1 / SHA-256):</strong> A deterministic fingerprint mapping arbitrary
                      bytes to a fixed 160-bit (40 hex) or 256-bit (64 hex) ID. Changing 1 bit flips ~50% of output bits.
                    </li>
                    <li>
                      <strong>Content-Addressable Store:</strong> A key-value map where <code>key = hash(value)</code>.
                      Identical content always gets the same key—giving automatic deduplication.
                    </li>
                    <li>
                      <strong><code>zlib</code> compression:</strong> Standard DEFLATE byte compression applied before writing
                      objects to <code>.git/objects/</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Why a Merkle DAG?
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>DAG (Directed Acyclic Graph):</strong> Nodes connected by one-way arrows (commit → parent)
                      with zero cycles—history flows forward without loops.
                    </li>
                    <li>
                      <strong>Merkle Tree / DAG:</strong> Each directory node embeds the hashes of its files, and each
                      commit embeds the hash of its root directory and parent commits.
                    </li>
                    <li>
                      <strong>Result:</strong> Objects are immutable; editing one byte creates a brand-new hash chain.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['cryptographic hash', 'content-addressable', 'zlib', 'DAG', 'Merkle tree'],
          notes: (
            <>
              <p>
                Traditional version control systems (like CVS or SVN) store file-by-file diffs along a linear timeline.
                Git takes a radically simpler approach borrowed from distributed filesystems: it stores{' '}
                <strong>full snapshots</strong> inside a <strong>content-addressable key-value store</strong>.
              </p>
              <p>
                Read the left box first: every piece of data is compressed with <code>zlib</code> and named by its{' '}
                <strong>cryptographic hash</strong> (<code>SHA-1</code> historically, or <code>SHA-256</code> in modern
                repos). Because the key <em>is</em> the hash of the bytes, storing the exact same file across 50 branches
                takes only one copy on disk.
              </p>
              <p>
                Now read the right box: commits point backward to parent commits and downward to directory trees without
                cycles—forming a <strong>Directed Acyclic Graph (DAG)</strong>. Because every parent hash commits to the
                hashes beneath it, this forms a <strong>Merkle DAG</strong>: changing even one character in an old commit
                invalidates every descendant hash above it.
              </p>
            </>
          ),
        },
        {
          id: 'git-merkle-dag-overview',
          title: 'Git Is a Content-Addressable Merkle DAG of Snapshots',
          subtitle: 'Every object ID (OID) is the cryptographic digest of its type header plus exact payload bytes.',
          tag: 'Core Model',
          takeaway: 'Git commits store full directory tree snapshots (deduplicated structurally via content-addressable hashing), NOT commit-to-commit patches; diffs are computed lazily on read or packed later for disk/network efficiency.',
          visual: <GitObjectDagSvg />,
          terms: ['blob', 'tree', 'commit', 'tag', 'OID'],
          notes: (
            <>
              <p>
                Walk the diagram from left to right. On the far left sit mutable <strong>refs</strong>: <code>HEAD</code>{' '}
                points symbolically to <code>refs/heads/main</code>, which stores commit ID <code>8f4a2c…</code>. Follow
                the arrow into the middle <code>commit</code> box: it names one root directory snapshot (<code>tree 4b825d…</code>),
                its parent commit (<code>31e901…</code>), and author/committer metadata.
              </p>
              <p>
                Now follow the arrow right into the green <code>tree</code> box and down to the leaf <code>blob</code>:
              </p>
              <ul>
                <li><strong><code>blob</code></strong>: Raw file contents—no filename, no permissions! Two files named <code>a.txt</code> and <code>b.txt</code> with identical content share the exact same <code>blob</code> OID.</li>
                <li><strong><code>tree</code></strong>: Sorted directory listing of <code>&lt;octal_mode&gt; &lt;name&gt;\0&lt;raw_20B_or_32B_hash&gt;</code> entries (executable bit <code>100755</code> vs regular <code>100644</code>, symlink <code>120000</code>, gitlink submodule <code>160000</code>, subtree <code>040000</code>).</li>
                <li><strong><code>commit</code></strong>: ASCII metadata naming one root <code>tree</code>, zero or more <code>parent</code> OIDs (0 = root, 1 = normal, 2+ = merge/octopus), author/committer timestamps, optional GPG/SSH signature, and message.</li>
                <li><strong>Annotated <code>tag</code></strong>: Immutable signed pointer to another object (usually a commit) with tagger metadata.</li>
              </ul>
              <Callout kind="invariant" title="Worked Example: Exact Blob Digest">
                Running <code>printf &apos;hello\n&apos; | git hash-object --stdin</code> computes{' '}
                <code>SHA-1(&quot;blob 6\0hello\n&quot;) = ce013625030ba8dba906f756967f9e9ca394464a</code> and writes
                the <code>zlib</code>-compressed envelope to <code>.git/objects/ce/013625...</code> (first byte = fan-out
                directory to avoid millions of entries in one directory).
              </Callout>
            </>
          ),
        },
        {
          id: 'sha1-to-sha256-merkle-theory',
          title: 'Merkle Integrity & Git object-format=sha256',
          subtitle: 'Why SHAttered (2017) forced Git’s transition from 160-bit SHA-1 to 256-bit SHA-256.',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway: 'Changing 1 bit in any blob cascades up the Merkle tree to produce a new tree OID and commit OID; moving from 160-bit SHA-1 (broken by chosen-prefix/SHAttered at ~2^63) to 256-bit SHA-256 restores 128-bit collision resistance.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Birthday Collision Bound &amp; SHAttered
                  </div>
                  <MathFormula
                    display
                    tex={String.raw`P(\text{collision}) \approx 1 - e^{-n^2 / 2^{k+1}} \implies n_{\text{50\%}} \approx 2^{k/2}`}
                  />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Here <MathFormula tex="k" /> is hash bit length and <MathFormula tex="n" /> is objects hashed until
                    50% collision odds (<MathFormula tex="n_{50\%}" />). Ideal SHA-1 (<MathFormula tex="k=160" />) gives{' '}
                    <MathFormula tex="2^{80}" />, but cryptanalytic attacks (SHAttered PDF, 2017) found collisions in{' '}
                    <MathFormula tex="\sim 2^{63.1}" /> ops. Git added collision-detecting <code>sha1dc</code>, then{' '}
                    <code>git init --object-format=sha256</code> (<MathFormula tex="k=256 \implies 2^{128}" /> ops).
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Git SHA-256 &amp; Interoperability
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>32-byte raw OIDs:</strong> 64 hex chars instead of 40; tree entries embed raw 32-byte hashes.</li>
                    <li><strong>Empty tree OID:</strong> SHA-1 <code>4b825dc6...</code> vs SHA-256 <code>6ef19b41...</code>.</li>
                    <li><strong>Dual mapping:</strong> Git maintains <code>loose-object-idx</code> / bidirectional OID translation tables for SHA-1 ↔ SHA-256 interoperability during migration (Git 2.45+ experimental interop).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['SHA-1', 'sha1dc', 'SHA-256', 'birthday bound', 'Merkle tree'],
          notes: (
            <p>
              Because every commit OID covers the entire Merkle DAG of its tree and <em>all</em> ancestor commits,
              Git history is tamper-evident: altering any historical blob invalidates every descendant commit hash
              all the way to the signed tip.
            </p>
          ),
        },
      ],
    },
    {
      id: 'refs-head-and-binary-index',
      number: '2.1.2',
      title: 'HEAD, Symbolic Refs & The Binary Staging .git/index',
      depth: 'internals',
      summary:
        'Inspect how symbolic refs separate mutable branch labels from immutable commits, and dissect the binary .git/index v2/v3/v4 stat cache and 4-stage conflict slots.',
      prerequisites: ['Section 2.1.1'],
      terms: ['HEAD', 'symbolic-ref', 'detached HEAD', 'packed-refs', '.git/index', 'DIRC', 'stage bits'],
      slides: [
        {
          id: 'why-git-needs-index-and-refs',
          title: 'The Three-Tree Model: Working Tree, .git/index & HEAD',
          subtitle: 'Why Git separates mutable branch pointers (refs) and a binary staging cache from immutable objects.',
          tag: 'Mental Model',
          fragments: 1,
          takeaway: 'Branches are tiny mutable text pointers to immutable commit OIDs; the staging area (.git/index) bridges your editable Working Tree and your next commit snapshot while caching lstat() metadata so git status stays fast.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Refs &amp; HEAD (Mutable Labels)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Branch ref (<code>refs/heads/main</code>):</strong> A 41-byte file holding one commit hash.
                      Creating a branch writes 41 bytes—no files are copied!
                    </li>
                    <li>
                      <strong><code>HEAD</code> (symbolic ref):</strong> Usually stores{' '}
                      <code>ref: refs/heads/main</code> so commits advance <code>main</code>. Writing a raw hash into{' '}
                      <code>HEAD</code> enters <strong>detached HEAD</strong>.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Why .git/index Exists Between Disk &amp; Commit
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Staging prototype:</strong> <code>git add</code> hashes edited files into{' '}
                      <code>.git/objects/</code> and records their OIDs in <code>.git/index</code> so{' '}
                      <code>git commit</code> only packages staged changes.
                    </li>
                    <li>
                      <strong>Speed cache:</strong> Storing each file&apos;s POSIX <code>lstat()</code> metadata (size,{' '}
                      <code>mtime</code>, inode) lets <code>git status</code> prove a file is clean without reading or
                      re-hashing its bytes!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['HEAD', 'symbolic ref', 'detached HEAD', 'staging area', 'lstat'],
          notes: (
            <>
              <p>
                Before inspecting the raw byte layout of <code>.git/index</code> on the next slide, note why Git has
                these two mutable files alongside its immutable object store:
              </p>
              <p>
                On the left card, <strong>refs</strong> and <code>HEAD</code> explain how Git branches stay instantaneous:
                a branch is literally a tiny named pointer to a commit hash, and <code>HEAD</code> simply records which
                branch you are currently standing on.
              </p>
              <p>
                On the right card, <strong><code>.git/index</code></strong> serves double duty: conceptually it is the
                next commit&apos;s draft tree (updated by <code>git add</code>), and physically it is a{' '}
                <code>stat()</code> cache that prevents <code>git status</code> from reading and SHA-hashing gigabytes of
                unchanged files on every prompt render.
              </p>
            </>
          ),
        },
        {
          id: 'binary-index-layout',
          title: 'Anatomy of .git/index (DIRC Binary Staging Cache)',
          subtitle: 'The index is simultaneously your next commit tree prototype AND a filesystem stat() cache.',
          tag: 'Binary Format',
          takeaway: '`.git/index` (header `DIRC`) stores sorted tracked paths, their 40/64-char OID, a 2-bit merge stage (0=normal, 1=base, 2=ours, 3=theirs), and POSIX `stat()` metadata (`ctime`/`mtime`/`ino`/`size`) so `git status` skips hashing unchanged files.',
          visual: (
            <BitField
              title=".git/index Entry Layout (Version 2/3 — Network Byte Order)"
              wordWidthLabel="62+ byte fixed entry + NUL-padded path"
              segments={[
                {
                  id: 'stat',
                  bits: '0..39 B',
                  name: 'POSIX stat Cache',
                  value: 'ctime/mtime/dev/ino/mode/uid/gid/size',
                  widthWeight: 3,
                  tone: 'accent',
                  description: 'Cached lstat() fields from the working tree file. If lstat() matches these fields on disk, git status assumes the file is clean without reading or SHA-hashing its bytes ("racy git" checks timestamps <= index mtime!).',
                  hardwareEffect: 'Avoids O(bytes) file reads during git status',
                },
                {
                  id: 'oid',
                  bits: '40..59 B',
                  name: 'Object ID',
                  value: '20B SHA-1 (32B SHA-256)',
                  widthWeight: 2,
                  tone: 'ok',
                  description: 'Points to the staged blob OID in .git/objects. Running `git add` hashes the file into .git/objects and updates this OID + stat fields.',
                },
                {
                  id: 'flags',
                  bits: '60..61 B',
                  name: '16-bit Flags',
                  value: 'assume-valid | ext | stage[1:0] | namelen',
                  widthWeight: 2,
                  tone: 'purple',
                  description: '2-bit merge stage: 0 = clean staged entry; during a merge conflict, stages 1 (common ancestor), 2 (ours/HEAD), and 3 (theirs) coexist for the same pathname!',
                  hardwareEffect: 'Drives git merge conflict resolution & git diff',
                },
                {
                  id: 'path',
                  bits: '62+ B',
                  name: 'Path + Extensions',
                  value: 'path\\0 + TREE/UNTR/FSMN',
                  widthWeight: 2,
                  tone: 'teal',
                  description: 'Lexicographically sorted path string (prefix-compressed in index v4!). Trailing extensions store cached TREE OIDs (accelerating write-tree), REUC (resolve-undo), UNTR (untracked cache), and FSMN (fsmonitor state).',
                },
              ]}
            />
          ),
          terms: ['DIRC', 'stat cache', 'racy git', 'merge stage 1/2/3', 'TREE extension'],
          notes: (
            <>
              <p>
                Notice two critical subtleties in Git&apos;s refs and index:
              </p>
              <ul>
                <li>
                  <strong><code>HEAD</code> &amp; <code>packed-refs</code>:</strong> Normally <code>.git/HEAD</code> holds
                  a symbolic pointer <code>ref: refs/heads/main</code>; checking out a commit directly writes a raw
                  hex OID into <code>HEAD</code> (<strong>detached HEAD</strong>). Repos with 50,000+ tags/branches pack
                  cold refs into a sorted binary-searchable <code>.git/packed-refs</code> file (and Git 2.45+ adds the
                  binary <strong><code>reftable</code></strong> backend to fix case-insensitive macOS/Windows ref collisions
                  and O(N) ref deletions!).
                </li>
                <li>
                  <strong>Racy Git protection:</strong> If a file is modified within the <em>same</em> timestamp tick
                  as <code>.git/index</code>&apos;s own mtime, Git refuses to trust the stat cache and hashes the file
                  bytes anyway so rapid script edits are never missed.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-git-object-index',
          title: 'Retrieval Check: Merkle Blobs, Trees & .git/index Stages',
          subtitle: 'Verify how Git stores identical files, tree entries, and conflicted index entries.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A developer copies `config.json` (10 KB) to `backup/config.json` with identical bytes, runs `git add -A && git commit`, and later hits a merge conflict on `src/auth.ts`."
              prompt="Which statement accurately describes `.git/objects` and `.git/index`?"
              options={[
                {
                  id: 'a',
                  label: 'Both paths point to ONE shared `blob` OID in `.git/objects` (filenames live in `tree` objects, not blobs); during the `src/auth.ts` conflict, `.git/index` holds up to 3 entries for `src/auth.ts` at stages 1 (base), 2 (ours), and 3 (theirs)',
                  detail: 'Blobs hash only header+content; index flags encode 2-bit merge stage slots',
                },
                {
                  id: 'b',
                  label: 'Git creates two distinct `blob` objects because paths differ; `.git/index` stores conflict markers directly inside the blob entry',
                  detail: 'Blobs embed file paths',
                },
                {
                  id: 'c',
                  label: '`.git/index` stores only diffs relative to HEAD, while `HEAD` always stores a raw 40-hex commit SHA even on branch `main`',
                  detail: 'Index is a delta log and HEAD is never symbolic',
                },
                {
                  id: 'd',
                  label: '`git status` always SHA-1 hashes every tracked file in the working tree on every invocation',
                  detail: 'Index has no lstat metadata',
                },
              ]}
              correctId="a"
              explanation="Git blobs contain ONLY `blob <len>\0<bytes>`, never filenames or permissions—those live in `tree` objects. Thus identical files anywhere in history share a single blob OID. During a merge conflict, `.git/index` keeps stage-1 (common ancestor), stage-2 (HEAD/ours), and stage-3 (MERGE_HEAD/theirs) entries for the conflicted path until `git add` collapses them back to stage 0."
            />
          ),
          terms: ['blob deduplication', 'stage 1/2/3', 'tree object'],
          notes: (
            <p>
              Run <code>git ls-files --stage</code> during any merge conflict to inspect the exact stage 1, 2, and 3
              blob OIDs stored inside <code>.git/index</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
