import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function PackfileLayoutSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Git packfile .idx v2 256-entry fanout lookup into .pack OFS_DELTA backward offset chain"
    >
      {/* Left: .idx v2 */}
      <rect x="14" y="14" width="292" height="194" rx="9" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="160" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        pack-*.idx (v2 Lookup Index)
      </text>
      <rect x="28" y="46" width="264" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="160" y="63" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Fanout Table (256 × 4B = 1 KiB)
      </text>
      <text x="160" y="76" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        O(1) range [fanout[b0-1] .. fanout[b0]]
      </text>

      <rect x="28" y="90" width="264" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="160" y="107" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Sorted OIDs + CRC32 Table
      </text>
      <text x="160" y="120" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Binary search within 1/256th slice → O(log(N/256))
      </text>

      <rect x="28" y="134" width="264" height="60" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="160" y="153" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        32-bit Pack Offsets (+64b table &gt;2 GiB)
      </text>
      <text x="160" y="170" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Direct byte offset into pack-*.pack
      </text>
      <text x="160" y="184" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        mmap()ed for zero-syscall random access
      </text>

      {/* Arrow */}
      <line x1="306" y1="164" x2="352" y2="120" stroke="var(--accent)" strokeWidth="1.8" />

      {/* Right: .pack */}
      <rect x="354" y="14" width="452" height="194" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="580" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        pack-*.pack (Delta-Compressed Object Stream)
      </text>

      <rect x="370" y="48" width="90" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="415" y="68" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;PACK&quot; v2
      </text>

      <rect x="472" y="48" width="150" height="62" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="547" y="67" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Full Base (OBJ_BLOB)
      </text>
      <text x="547" y="83" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Newest version stored whole!
      </text>
      <text x="547" y="98" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        offset = 0x0400 (zlib)
      </text>

      <rect x="636" y="48" width="156" height="62" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="714" y="67" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        OFS_DELTA (v_old)
      </text>
      <text x="714" y="83" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Negative rel offset (-0x2A0)
      </text>
      <text x="714" y="98" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        COPY(off,len) + INSERT
      </text>

      {/* Backward delta arrow */}
      <path d="M 714 110 C 714 134, 547 134, 547 110" fill="none" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 3" />

      <rect x="370" y="140" width="422" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="581" y="160" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Crucial Insight: Git Stores NEWEST Objects Whole &amp; OLDER History as Deltas!
      </text>
      <text x="581" y="177" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Checkout of HEAD needs 0 delta reconstructions; OFS_DELTA saves 20B/32B vs REF_DELTA (max chain depth 50).
      </text>
    </svg>
  );
}

export const mergeOrtPackfilesBitmapsTopic: Topic = {
  id: 'merge-ort-packfiles-bitmaps',
  number: '2.2',
  title: '3-Way / ORT Merge Engine, Packfiles (.pack/.idx) & Bitmaps',
  summary:
    'Trace criss-cross merge bases from recursive to Git’s modern ORT engine, dissect sliding-window copy/insert delta compression and OFS_DELTA chains inside .pack files, and see how commit-graph + EWAH bitmaps turn O(V+E) reachability walks into bitwise math.',
  status: 'ready',
  sections: [
    {
      id: 'ort-merge-engine',
      number: '2.2.1',
      title: '3-Way Merge, Criss-Cross DAGs & The ORT Engine',
      depth: 'mechanism',
      summary:
        'See why naive 3-way merge breaks on criss-cross merges, how recursive merge solved correctness at high disk cost, and how ORT delivers 10x–500x speedups.',
      prerequisites: ['Topic 2.1'],
      terms: ['3-way merge', 'LCA', 'criss-cross merge', 'merge-recursive', 'ORT', 'rename detection'],
      slides: [
        {
          id: 'three-way-merge-and-lca-primer',
          title: 'Why Merging Needs a 3rd Commit: The Lowest Common Ancestor (LCA)',
          subtitle: 'Comparing two branches alone cannot tell an added line from a deleted line—you need their shared base.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'A 2-way diff between ours and theirs sees only that they differ; 3-way merge adds their Lowest Common Ancestor (base) in the commit DAG so unchanged-on-one-side edits resolve automatically.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why 2-Way Diff Is Ambiguous
                  </div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.76rem', whiteSpace: 'pre-wrap' }}>
{`Ours:   timeout = 10
Theirs: timeout = 5

# Did Ours raise 5→10, or did Theirs lower 10→5?
# Impossible to know without the common ancestor!`}
                  </pre>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3-Way Merge Using the LCA (Base)
                  </div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.76rem', whiteSpace: 'pre-wrap' }}>
{`Base (LCA): timeout = 5
Ours:       timeout = 10  (changed 5→10)
Theirs:     timeout = 5   (unchanged!)

# Result: timeout = 10 (clean auto-merge!)
# Conflict ONLY if BOTH changed Base differently.`}
                  </pre>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['3-way merge', 'Lowest Common Ancestor', 'LCA', 'merge conflict'],
          notes: (
            <>
              <p>
                Suppose Alice and Bob branch off the same commit and edit the same config file. Look at the left box: if
                you only look at Alice&apos;s file (<code>timeout = 10</code>) and Bob&apos;s file (<code>timeout = 5</code>),
                it is impossible to tell who changed the setting and who left it alone!
              </p>
              <p>
                Now look at the right box: Git solves this by walking the commit DAG backward to find their{' '}
                <strong>Lowest Common Ancestor (LCA)</strong>—called the <strong>merge base</strong>. Because the base
                had <code>timeout = 5</code>, Git sees that Bob left it untouched while Alice changed it to{' '}
                <code>10</code>, and automatically keeps <code>10</code>. A real conflict happens only when{' '}
                <em>both</em> sides modified the same hunk differently relative to the base.
              </p>
            </>
          ),
        },
        {
          id: 'criss-cross-dag-problem',
          title: 'The Criss-Cross Merge Trap: When There Is No Unique LCA',
          subtitle: 'Cross-merging two branches produces two equally recent ancestors (A1 and B1), breaking naive 3-way merge.',
          tag: 'Graph Edge Case',
          takeaway: 'When two branches cross-merge, their commit DAG forms an X-shape with two incomparable LCAs (A1 and B1); picking either one arbitrarily can silently drop edits or cause false conflicts unless the merge engine synthesizes a virtual merge base.',
          visual: (
            <StateTrace
              title="Worked Criss-Cross DAG: Why Picking One LCA Fails"
              columns={['Commit / Merge Base', 'File Content', 'Outcome']}
              steps={[
                {
                  label: '1. Root Ancestor R0',
                  summary: 'Both branches start from R0 with x=1.',
                  status: 'normal',
                  state: {
                    'Commit': 'R0 (shared root)',
                    'Value': 'x = 1',
                    'Note': 'Branches A and B diverge from R0',
                  },
                },
                {
                  label: '2. Divergent Edits A1, B1',
                  summary: 'A1 changes x=2; B1 changes x=3.',
                  status: 'normal',
                  state: {
                    'Commit': 'A1 (parent R0) / B1 (parent R0)',
                    'Value': 'A1: x=2, B1: x=3',
                    'Note': 'Two independent changes',
                  },
                },
                {
                  label: '3. Criss-Cross Merges A2, B2',
                  summary: 'A2 merges B1 into A1 (resolves x=2); B2 merges A1 into B1 (resolves x=2).',
                  status: 'fault',
                  state: {
                    'Commit': 'A2 (parents A1,B1) & B2 (parents B1,A1)',
                    'Value': 'Both A2 and B2 have x=2',
                    'Note': 'NOW both A1 and B1 are LCAs of A2 and B2!',
                  },
                },
                {
                  label: '4. Merge A2 + B2',
                  summary: 'Picking only B1 (x=3) as base makes BOTH A2 and B2 look like 3→2 edits—or worse, misses asymmetric edits in other files!',
                  status: 'ok',
                  state: {
                    'Commit': 'Virtual Base = merge(A1, B1)',
                    'Value': 'Recursively merges A1 and B1 first',
                    'Note': 'Used as unique clean base for A2 + B2',
                  },
                },
              ]}
            />
          ),
          terms: ['criss-cross merge', 'virtual merge base', 'incomparable LCAs'],
          notes: (
            <>
              <p>
                Walk down this 4-step DAG trace: whenever two long-lived feature branches pull changes from each other
                multiple times (Step 3), their parent pointers form a criss-cross X-shape. When you later merge{' '}
                <code>A2</code> and <code>B2</code>, there is no single closest ancestor—both <code>A1</code> and{' '}
                <code>B1</code> tie as Lowest Common Ancestors!
              </p>
              <p>
                Step 4 shows the key insight: instead of gambling on one arbitrary ancestor, a recursive merge engine
                first merges the two tied ancestors (<code>A1</code> + <code>B1</code>) into a{' '}
                <strong>virtual merge base</strong>, and then runs the 3-way merge of <code>A2</code> and{' '}
                <code>B2</code> against that clean virtual base. Next, see how Git evolved from slow disk-based recursion
                to modern <code>ORT</code>!
              </p>
            </>
          ),
        },
        {
          id: 'criss-cross-recursive-ort',
          title: 'Criss-Cross Merge Bases: merge-recursive → ORT (Git 2.34+)',
          subtitle: 'Comparing resolve, merge-recursive, and ORT on virtual merge bases, disk I/O, and rename detection.',
          tag: 'Merge Engine',
          takeaway: 'When a DAG forms a criss-cross merge with two incomparable LCAs (B1 and B2), ORT recursively synthesizes a virtual merge base purely in memory—avoiding merge-recursive’s slow .git/objects/index disk writes and caching directory renames in O(1).',
          visual: (
            <StateTrace
              title="Evolution of Git's Default Merge Strategy"
              columns={['Dimension', 'Value / Behavior', 'Impact']}
              steps={[
                {
                  label: '1. Naive 3-Way (`resolve`)',
                  summary: 'Requires 1 unique LCA; on a criss-cross merge (two LCAs A1, B1), picks one arbitrarily and can re-introduce already-fixed conflicts!',
                  status: 'fault',
                  state: {
                    'Base Selection': 'Picks 1 arbitrary LCA',
                    'Rename Handling': 'Limited path matching',
                    'Correctness on Criss-Cross': 'FAILS (spurious conflicts / silent drops)',
                  },
                },
                {
                  label: '2. `merge-recursive` (2006)',
                  summary: 'Merges the two LCAs (A1 + B1) into a virtual base tree, writing temporary objects to .git/objects and rewriting .git/index at each level.',
                  status: 'normal',
                  state: {
                    'Base Selection': 'Recursive virtual merge base',
                    'Disk I/O': 'Writes temp objects + index per recursion',
                    'Large Rebase Speed': 'O(files * commits) slow I/O cliff',
                  },
                },
                {
                  label: '3. `ORT` (Git 2.34+ Default)',
                  summary: '"Ostensibly Recursive’s Twin" (Elijah Newren): pure in-memory tree merge, O(1) directory rename cache, and basename-guided rename detection.',
                  status: 'ok',
                  state: {
                    'Base Selection': 'In-memory virtual merge base',
                    'Disk I/O': 'Zero intermediate disk writes; 1 final write',
                    'Speedup (Large Rebase)': '10x–500x faster; supports merge-tree --write-tree',
                  },
                },
              ]}
            />
          ),
          terms: ['ORT', 'Ostensibly Recursive Twin', 'criss-cross merge', 'merge-tree'],
          notes: (
            <>
              <p>
                <strong><code>ORT</code></strong> also powers modern server-side <code>git merge-tree --write-tree</code>{' '}
                (Git 2.38+): CI platforms (GitHub/GitLab/Gitea) compute conflict detection and merge-queue trials on
                bare repositories <em>without checking out a working tree</em>!
              </p>
              <Callout kind="research" title="Why ORT’s Rename Detection Scales">
                Finding file renames between two commits of 50,000 files naively compares every deleted blob against every
                added blob (<MathFormula tex="O(D \cdot A)" />). <code>ORT</code> first matches exact OIDs, then groups
                unpaired paths by <strong>basename</strong> and <strong>directory-rename majority vote</strong>, skipping
                similarity scoring for files that cannot plausibly match—cutting quadratic blowups in monorepo rebases.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'packfiles-deltas-bitmaps',
      number: '2.2.2',
      title: 'Packfiles (.pack/.idx), OFS_DELTA Chains, commit-graph & EWAH Bitmaps',
      depth: 'internals',
      summary:
        'Dissect how Git recovers 10x–50x storage efficiency via sliding-window delta compression, packfile binary lookups, and compressed reachability bitmaps.',
      prerequisites: ['Topic 2.1'],
      terms: ['packfile', 'idx v2', 'OFS_DELTA', 'REF_DELTA', 'MIDX', 'commit-graph', 'EWAH bitmap'],
      slides: [
        {
          id: 'packfile-idx-ofs-delta',
          title: 'Inside .pack & .idx: Sliding-Window Deltas & OFS_DELTA',
          subtitle: 'Loose objects scale as O(commits × files); packfiles compress them via copy/insert bytecode.',
          tag: 'Storage Internals',
          takeaway: 'Git sorts objects by (type, basename_hash, size) and scans a sliding window (default 10 objects, max chain depth 50) to emit copy/insert OFS_DELTA instructions relative to a newer full base object.',
          visual: <PackfileLayoutSvg />,
          terms: ['packfile', 'fanout table', 'OFS_DELTA', 'sliding window'],
          notes: (
            <>
              <p>
                Walk the diagram from left to right. On the left is the lookup index <code>pack-*.idx</code>: to find an
                object by hash, Git reads the first byte of its OID to index a 256-entry <strong>Fanout Table</strong>,
                narrowing the search to 1/256th of the sorted OID table before jumping straight to its byte offset inside
                <code>pack-*.pack</code>.
              </p>
              <p>
                Now look at the right side (<code>pack-*.pack</code>) and follow the dashed curved arrow: Git stores the{' '}
                <strong>newest</strong> version of a file as a full <code>zlib</code> base object, and older versions as
                compact <strong><code>OFS_DELTA</code></strong> records pointing backward by a negative byte offset!
              </p>
              <p>
                Suppose a 10 MB repo has 1,000 commits touching a 500 KB source file. As loose objects, that single file
                consumes ~500 MB (1,000 full zlib copies). Running <code>git gc</code> / <code>git repack</code>{' '}
                eliminates this cliff:
              </p>
              <ol>
                <li><strong>Deterministic Heuristic Sort:</strong> Objects are grouped by <code>(type, path_hash, recency, size_desc)</code> so versions of the same file sit adjacent to one another!</li>
                <li><strong>Sliding Window (<code>--window=10</code>):</strong> Each object compares against up to 10 neighbors using Rabin-fingerprint 16-byte chunk hashing to emit compact <strong>copy-from-base</strong> (<code>MSB=1</code>, offset+len mask) and <strong>insert-literal</strong> (<code>MSB=0</code>) opcodes.</li>
                <li><strong><code>OFS_DELTA</code> vs <code>REF_DELTA</code>:</strong> Inside a packfile, <code>OFS_DELTA</code> encodes a variable-length <em>negative byte offset</em> to its base object in the same file (2–4 bytes instead of 20/32 bytes for a full OID in <code>REF_DELTA</code>), saving tens of MBs on large repos.</li>
                <li><strong>Bounded Chain Depth (<code>--depth=50</code>):</strong> Prevents a single blob checkout from chasing 1,000 sequential delta reconstructions.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'commit-graph-and-ewah-bitmaps',
          title: '2024–2026 Scaling: commit-graph, MIDX & EWAH Reachability Bitmaps',
          subtitle: 'Turning O(V+E) graph traversals and clone object enumeration into O(1) topological pruning and bitwise ORs.',
          tag: 'Graph & Bitmaps',
          fragments: 1,
          takeaway: '`commit-graph` stores fixed-width commit records + topological generation numbers to prune `is-ancestor` walks, while EWAH bitmaps + MIDX compute exact reachable object sets for `git clone`/`fetch` via compressed bitwise operations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0} focusMode="highlight">
                <MetricChart
                  title="Server-Side `git rev-list --objects` / Clone Negotiation Cost (1M+ Commits)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Cold Loose/Pack Walk (No commit-graph, No bitmap)',
                      sublabel: 'Decompresses every commit + tree zlib object along DAG',
                      value: 18500,
                      displayValue: '~18.5 s',
                      tone: 'danger',
                    },
                    {
                      label: 'With `commit-graph` (Generation Numbers v2)',
                      sublabel: 'Zero zlib parse for commits; prunes impossible ancestors',
                      value: 2400,
                      displayValue: '~2.4 s',
                      tone: 'warn',
                    },
                    {
                      label: 'With EWAH Reachability `.bitmap` + `MIDX`',
                      sublabel: 'Bitwise OR/AND-NOT over precomputed object bitsets',
                      value: 85,
                      displayValue: '~85 ms',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Illustrative order-of-magnitude latency comparison on large monorepo servers (GitHub / GitLab production scale)."
                />
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      `commit-graph` + Generation Numbers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Binary chunked file (<code>OIDF</code>, <code>OIDL</code>, <code>CDAT</code>, <code>GDAT</code>)
                      storing commit parent indices, root tree OID, and topological generation number{' '}
                      <MathFormula tex="g(c) = 1 + \max_{p \in \text{parents}(c)} g(p)" /> (v2: corrected commit date).
                      If <MathFormula tex="g(A) < g(B)" />, <MathFormula tex="B" /> can NEVER be an ancestor of{' '}
                      <MathFormula tex="A" />—terminating walks instantly!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      EWAH Bitmaps &amp; Multi-Pack-Index (`MIDX`)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>EWAH</strong> (Enhanced Word-Aligned Hybrid) RLE-compresses a 1-bit-per-object vector on
                      selected commits. Computing <code>want \ have</code> during <code>git fetch</code> becomes{' '}
                      <code>bitmap(want) AND NOT bitmap(have)</code>! <strong><code>MIDX</code></strong> unifies
                      multiple packfiles under one index + bitmap so servers avoid costly full repacks.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['commit-graph', 'generation number', 'EWAH bitmap', 'MIDX'],
          notes: (
            <p>
              Without EWAH bitmaps, every <code>git clone</code> on a busy forge would burn CPU decompressing millions of
              tree objects just to list what to send. With <code>MIDX</code> bitmaps + <code>commit-graph</code>, GitHub
              and GitLab serve clones in milliseconds with tiny memory footprints.
            </p>
          ),
        },
        {
          id: 'check-packfile-ort-bitmap',
          title: 'Retrieval Check: Packfile Compression, ORT & Bitmaps',
          subtitle: 'Verify the exact invariants behind Git’s disk/network and merge performance.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 12-year-old monorepo has 800,000 commits and 40 packfiles. `git fetch` takes 18 seconds of server CPU enumerating objects, and local `git rebase` across a criss-cross branch history crawls."
              prompt="Which diagnosis and mechanism pairing is completely accurate?"
              options={[
                {
                  id: 'a',
                  label: 'Packfiles store the OLDEST version whole and newer commits as forward deltas, so checking out HEAD is O(depth)',
                  detail: 'Forward delta chains optimize ancient history',
                },
                {
                  id: 'b',
                  label: 'Building a `MIDX` + EWAH `.bitmap` turns `want \\ have` object enumeration into compressed bitwise ops, while Git 2.34+ `ORT` resolves criss-cross virtual merge bases in memory without intermediate index/object disk writes',
                  detail: 'MIDX+bitmap accelerates reachability; ORT eliminates recursive disk I/O',
                },
                {
                  id: 'c',
                  label: 'OFS_DELTA embeds a full 20-byte SHA-1 of the base object inside each delta header to speed up cross-pack lookups',
                  detail: 'OFS_DELTA uses SHA-1 rather than relative offsets',
                },
                {
                  id: 'd',
                  label: 'commit-graph generation numbers allow `git log` to skip downloading blobs from promisor remotes',
                  detail: 'Generation numbers control blob fetch',
                },
              ]}
              correctId="b"
              explanation="Git stores NEWEST objects as full bases and older objects as backward `OFS_DELTA` chains (encoding a compact negative byte offset within the same pack, NOT a 20-byte SHA-1 like `REF_DELTA`). Enabling `MIDX` + EWAH reachability bitmaps accelerates `want \\ have` enumeration by orders of magnitude, while `ORT` resolves criss-cross virtual merge bases in RAM with O(1) directory-rename caching."
            />
          ),
          terms: ['MIDX', 'EWAH bitmap', 'ORT', 'OFS_DELTA'],
          notes: (
            <p>
              Keep <code>git maintenance start</code> enabled locally so Git periodically updates{' '}
              <code>commit-graph</code>, runs incremental repacks, and refreshes prefetch state in the background.
            </p>
          ),
        },
      ],
    },
  ],
};
