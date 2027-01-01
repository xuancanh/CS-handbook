import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';

function VfsAuthPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Linux VFS open() authorization pipeline passing sequentially through POSIX DAC and ACLs, Linux Capabilities override check, restrictive LSM hooks (SELinux, AppArmor, Landlock), to open-time FD grant"
    >
      <defs>
        <marker id="vapArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="vapArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="vapArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Pipeline container */}
      <rect x="14" y="10" width="812" height="156" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="28" y="30" fontSize="10.6" fontWeight="700" fill="var(--text)">
        VFS Authorization Pipeline on open(&quot;/srv/data/db&quot;, O_RDWR) — Strict AND Logic Across Layers
      </text>

      {/* Stage 1: DAC */}
      <rect x="28" y="44" width="192" height="106" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="124" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        1. POSIX DAC &amp; ACLs
      </text>
      <text x="124" y="80" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        generic_permission()
      </text>
      <text x="124" y="98" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Checks fsuid/fsgid vs.
      </text>
      <text x="124" y="112" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        i_mode / POSIX ACLs
      </text>
      <text x="124" y="138" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--warn)">
        If denied → check Caps ↓
      </text>

      {/* Stage 2: Capabilities */}
      <rect x="246" y="44" width="174" height="106" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="333" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        2. Linux Capabilities
      </text>
      <text x="333" y="80" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        capable_wrt_inode_uidgid()
      </text>
      <text x="333" y="98" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Bypass DAC only if thread
      </text>
      <text x="333" y="112" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        holds CAP_DAC_OVERRIDE
      </text>
      <text x="333" y="138" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--danger)">
        Missing? → EACCES ✗
      </text>

      {/* Stage 3: LSM Hooks */}
      <rect x="446" y="44" width="212" height="106" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="552" y="63" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        3. LSM (Linux Security Module) Hooks
      </text>
      <text x="552" y="80" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        security_inode_permission()
      </text>
      <text x="552" y="97" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        SELinux (inode label) · AppArmor
      </text>
      <text x="552" y="112" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        (path) · Landlock (self-sandbox)
      </text>
      <text x="552" y="138" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--purple)">
        Can ONLY deny — never grant!
      </text>

      {/* Stage 4: FD Returned */}
      <rect x="684" y="44" width="128" height="106" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="748" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        4. FD Granted ✓
      </text>
      <text x="748" y="86" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        struct file
      </text>
      <text x="748" y="103" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Checked ONCE at
      </text>
      <text x="748" y="117" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        open(), NOT on
      </text>
      <text x="748" y="131" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        read()/write()!
      </text>

      {/* Arrows */}
      <line x1="220" y1="96" x2="243" y2="96" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#vapArrowWarn)" />
      <line x1="420" y1="96" x2="443" y2="96" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#vapArrowOk)" />
      <line x1="658" y1="96" x2="681" y2="96" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#vapArrowOk)" />

      {/* Bottom DAC vs MAC contrast strip */}
      <rect x="14" y="176" width="396" height="60" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="28" y="196" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Discretionary Access Control (DAC)
      </text>
      <text x="28" y="213" fontSize="8.4" fill="var(--text-secondary)">
        File owner decides permissions (<tspan fontFamily="var(--font-mono)">chmod</tspan>/<tspan fontFamily="var(--font-mono)">setfacl</tspan>). Any process running as
      </text>
      <text x="28" y="227" fontSize="8.4" fill="var(--text-secondary)">
        <tspan fontFamily="var(--font-mono)">alice</tspan> inherits ALL of Alice’s file access (confused-deputy / lateral pivot risk!).
      </text>

      <rect x="430" y="176" width="396" height="60" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="444" y="196" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        Mandatory Access Control (MAC via Linux Security Modules)
      </text>
      <text x="444" y="213" fontSize="8.4" fill="var(--text-secondary)">
        Kernel-enforced policy constrains EVEN the file owner or <tspan fontFamily="var(--font-mono)">uid=0</tspan>!
      </text>
      <text x="444" y="227" fontSize="8.4" fill="var(--text-secondary)">
        A hijacked <tspan fontFamily="var(--font-mono)">nginx</tspan> or container process is blocked from reading SSH keys / host files.
      </text>
    </svg>
  );
}

const ATOMIC_UPDATE_CODE = `/* Canonical POSIX crash-safe file replacement (e.g., etcd/Raft snapshot or DB config) */
int atomic_write_durable(const char *dir_path, const char *tmp_name,
                         const char *final_name, const void *buf, size_t len) {
    int dir_fd = open(dir_path, O_RDONLY | O_DIRECTORY | O_CLOEXEC);
    if (dir_fd < 0) return -1;

    /* 1. Create temp file inside the SAME directory (same filesystem!) */
    int fd = openat(dir_fd, tmp_name, O_WRONLY | O_CREAT | O_TRUNC | O_CLOEXEC, 0644);
    if (fd < 0) { close(dir_fd); return -1; }

    /* 2. Write complete payload (handle short writes / EINTR in loop) */
    if (write_all(fd, buf, len) < 0) { close(fd); close(dir_fd); return -1; }

    /* 3. Flush temp file data + metadata to NAND BEFORE rename! */
    if (fsync(fd) < 0) { close(fd); close(dir_fd); return -1; }
    if (close(fd) < 0) { close(dir_fd); return -1; }

    /* 4. Atomically swap directory entry: readers see OLD or NEW, never half-written */
    if (renameat(dir_fd, tmp_name, dir_fd, final_name) < 0) { close(dir_fd); return -1; }

    /* 5. CRITICAL: fsync the PARENT DIRECTORY so the rename survives power loss! */
    if (fsync(dir_fd) < 0) { close(dir_fd); return -1; }
    return close(dir_fd);
}`;

export const durabilityAndAccessControlTopic: Topic = {
  id: 'durability-and-access-control',
  number: '6.4',
  title: 'Durability, NVMe Barriers & Access Control',
  summary:
    'The five volatile layers between fwrite() and NAND flash, fsync/fdatasync vs. the sync_file_range trap, NVMe FLUSH/FUA, the POSIX atomic-update protocol, Pillai et al. (OSDI 2014) crash vulnerabilities, and POSIX ACLs / Linux Capabilities / LSMs (SELinux, AppArmor, Landlock).',
  status: 'ready',
  sections: [
    {
      id: 'durability-nvme-barriers-pillai',
      number: '6.4.1',
      title: 'End-to-End Durability: Volatile Caches, NVMe FLUSH/FUA & Crash Anomalies',
      depth: 'internals',
      summary:
        'Why write() and sync_file_range() do not make data durable, how NVMe FLUSH and FUA cross the drive’s volatile DRAM cache, why Raft/etcd/RocksDB require dir-fsync, and Pillai et al.’s OSDI 2014 crash study.',
      prerequisites: ['Section 6.2.2 (Dirty Writeback & errseq_t)', 'Section 6.3.2 (Journaling & CoW)'],
      terms: ['fsync', 'fdatasync', 'sync_file_range', 'NVMe FLUSH', 'NVMe FUA', 'dir-fsync', 'atomic rename', 'ALICE', 'Pillai OSDI 2014'],
      slides: [
        {
          id: 'write-volatility-stack',
          title: 'The Five Volatile Layers Between fwrite() and NAND Flash',
          subtitle: 'Every layer below the CPU buffers and reorders writes in volatile DRAM — durability only holds after crossing the final hardware barrier.',
          tag: 'Durability Stack',
          takeaway: 'write() stops in kernel RAM, sync_file_range() skips metadata and disk barriers — ONLY fsync()/fdatasync() (via NVMe FLUSH/FUA) reaches NAND.',
          visual: (
            <SequenceDiagram
              title="Crossing Five Volatile Buffering Layers to Reach Non-Volatile NAND Flash"
              actors={[
                { id: 'app', label: 'User App', sublabel: 'stdio FILE* buffer' },
                { id: 'pc', label: 'Page Cache', sublabel: 'Kernel DRAM (folios)' },
                { id: 'blk', label: 'FS / Block Layer', sublabel: 'I/O Scheduler Queue' },
                { id: 'ssd', label: 'NVMe Controller', sublabel: 'Volatile DRAM Cache' },
                { id: 'nand', label: 'NAND Flash', sublabel: 'Non-Volatile Cells' },
              ]}
              steps={[
                {
                  from: 'app',
                  to: 'app',
                  label: 'fwrite() → User stdio buffer',
                  detail:
                    'Bytes stay inside libc’s user-space heap buffer. Lost immediately if the process crashes (SIGKILL/SIGSEGV).',
                  cost: '~10 ns (volatile)',
                },
                {
                  from: 'app',
                  to: 'pc',
                  label: 'fflush() / write() → Kernel Page Cache',
                  detail:
                    'Syscall copies bytes into a dirty folio in DRAM. Survives process crash, but LOST on kernel panic or power loss!',
                  cost: '~0.5–2 µs (volatile)',
                },
                {
                  from: 'pc',
                  to: 'ssd',
                  label: 'TRAP: sync_file_range() (NO metadata / NO FLUSH!)',
                  detail:
                    'Linux’s sync_file_range() only hints/waits on raw data writeback. It does NOT flush inode size/extents and does NOT send an NVMe FLUSH — data can still vanish in the SSD’s volatile DRAM cache!',
                  kind: 'fault',
                  cost: 'NOT DURABLE!',
                },
                {
                  from: 'pc',
                  to: 'blk',
                  label: 'fsync() / fdatasync() → Flush Dirty Folios + Metadata',
                  detail:
                    'fdatasync() flushes data + size/extent metadata needed to retrieve it (skipping mtime/atime); fsync() flushes data + ALL inode metadata (forcing a JBD2 journal commit on ext4, the Fourth Extended Filesystem).',
                  cost: '50–500 µs',
                },
                {
                  from: 'blk',
                  to: 'nand',
                  label: 'NVMe FLUSH (or REQ_FUA) → Drain SSD Cache to NAND',
                  detail:
                    'Block layer issues NVMe FLUSH (flushing the SSD’s entire volatile write cache to NAND/PLP capacitors) or sets FUA (Force Unit Access) on a single write command so it lands directly on non-volatile media.',
                  cost: '0.1–3 ms',
                },
                {
                  from: 'nand',
                  to: 'app',
                  label: 'fsync() returns 0 → Safe to ACK client / Raft leader ✓',
                  detail:
                    'ONLY now is the write guaranteed to survive sudden power loss (provided parent directory entries were also fsync’d if this is a newly created or renamed file!).',
                  kind: 'return',
                  cost: 'Durable ✓',
                },
              ]}
            />
          ),
          terms: ['fsync', 'fdatasync', 'sync_file_range', 'NVMe FLUSH', 'NVMe FUA', 'power-loss protection (PLP)'],
          notes: (
            <>
              <p>
                A single <code>fsync()</code> can be <strong>100×–1,000× slower</strong> than a buffered{' '}
                <code>write()</code> because it forces serialization across both the filesystem journal and the SSD’s
                volatile write cache. Understanding the exact distinction between Linux’s sync primitives is essential
                for high-throughput storage systems:
              </p>
              <ul>
                <li>
                  <strong><code>fdatasync(fd)</code> vs. <code>fsync(fd)</code>:</strong> If you pre-allocate a fixed-size
                  WAL segment (e.g., PostgreSQL 16 MiB WAL files, etcd/Raft pre-allocated WAL files, or Kafka segments
                  using <code>fallocate()</code>) and overwrite existing blocks, file size and extents do <em>not</em>{' '}
                  change. Calling <code>fdatasync()</code> skips flushing inode timestamps —{' '}
                  <code>atime</code> (last access), <code>mtime</code> (data modified), and <code>ctime</code> (inode
                  metadata changed) — cutting journal commits in half!
                </li>
                <li>
                  <strong>NVMe <code>FLUSH</code> vs. <code>FUA</code> (Force Unit Access):</strong> <code>FLUSH</code>{' '}
                  drains <em>every</em> dirty block in the SSD’s volatile DRAM write cache (stalling concurrent traffic).
                  Setting the block-layer <strong><code>REQ_FUA</code></strong> flag tags a single NVMe Write command so
                  that specific write bypasses volatile cache directly to NAND (used by Linux JBD2/XFS journal commits
                  and <code>O_DIRECT | O_DSYNC</code> WAL appends when supported by the NVMe controller!).
                </li>
                <li>
                  <strong>Enterprise SSD Power-Loss Protection (PLP):</strong> Datacenter NVMe drives include tantalum
                  hold-up capacitors with enough energy to flush their internal DRAM write buffer to NAND after AC power
                  dies — turning NVMe <code>FLUSH</code> into a ~20–50 µs DRAM-ack operation instead of a multi-millisecond
                  NAND program stall. Consumer SSDs lack PLP (and some notoriously lie about <code>FLUSH</code>!).
                </li>
              </ul>
              <Callout kind="production" title="relatime / noatime Write Amplification & O_DSYNC vs. O_SYNC">
                <ul>
                  <li>
                    <strong><code>relatime</code> vs. <code>noatime</code>:</strong> Traditional POSIX updated an inode’s{' '}
                    <code>atime</code> timestamp on <em>every single read</em>, turning read-only workloads into metadata
                    write storms! Linux defaults to <strong><code>relatime</code></strong> (updating <code>atime</code> at
                    most once per 24h or when older than <code>mtime</code>); write-sensitive databases and static-asset
                    servers mount with <strong><code>noatime</code></strong> to eliminate read-triggered metadata writes
                    entirely.
                  </li>
                  <li>
                    <strong><code>O_DSYNC</code> vs. <code>O_SYNC</code>:</strong> Opening a WAL file with{' '}
                    <code>O_DSYNC</code> makes every <code>write()</code> behave like <code>write() + fdatasync()</code>{' '}
                    (skipping non-essential timestamp flushes), whereas <code>O_SYNC</code> forces a full{' '}
                    <code>fsync()</code> on every write. (The block layer underneath — <code>blk-mq</code> — is unpacked
                    in Section 6.5.)
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'NVM Express Base Specification (Flush Command & Force Unit Access / FUA)',
              authors: 'NVM Express, Inc.',
              note: 'Defines Volatile Write Cache (VWC), FLUSH command, and per-command FUA durability guarantees.',
            },
            {
              label: 'sync_file_range(2) — Linux Programmer’s Manual',
              authors: 'Linux man-pages project',
              note: 'Explicitly warns that sync_file_range() provides no metadata or disk write-cache durability guarantees.',
            },
          ],
        },
        {
          id: 'atomic-file-replace-walkthrough',
          title: 'The POSIX Atomic File-Update Protocol (and Why dir-fsync Is Mandatory)',
          subtitle: 'Step through all five mandatory syscalls used by Raft/etcd, RocksDB, SQLite, and Git to replace a file safely across crashes.',
          tag: 'Systems Idiom',
          takeaway: 'Crash-safe replacement requires: write(tmp) → fsync(tmp) → rename(tmp, target) → fsync(parent_dir). Missing ANY step loses data.',
          visual: (
            <CodeWalkthrough
              title="POSIX Crash-Safe Atomic File Replacement Protocol"
              filename="atomic_replace.c"
              language="c"
              code={ATOMIC_UPDATE_CODE}
              steps={[
                {
                  title: '1. Create Temp File in the SAME Directory',
                  lines: [4, 7, 8],
                  tag: 'Same Mount',
                  explanation:
                    'renameat() is only atomic within the same mounted filesystem (otherwise it fails with EXDEV). Creating tmp_name in the same parent directory guarantees same-mount atomicity and minimizes metadata locality overhead.',
                },
                {
                  title: '2. Write Payload Completely',
                  lines: [11, 12],
                  tag: 'Write Loop',
                  explanation:
                    'write() can return fewer bytes than requested (partial write) or EINTR; production code always loops until all bytes are written into the page cache.',
                },
                {
                  title: '3. fsync(tmp_fd) BEFORE renameat()!',
                  lines: [14, 15, 16],
                  tag: 'Data Barrier',
                  explanation:
                    'CRITICAL ORDERING: Calling renameat() BEFORE fsync(fd) allows the directory rename to commit in the journal while the new file’s data blocks are still unwritten in RAM — causing a zero-byte or garbage target file on crash!',
                },
                {
                  title: '4. Atomic Directory Pointer Swap (renameat)',
                  lines: [18, 19],
                  tag: 'Atomic Cutover',
                  explanation:
                    'POSIX guarantees renameat() atomically replaces final_name’s directory entry. Concurrent readers open either the complete OLD inode or the complete NEW inode — never a truncated or half-written file.',
                },
                {
                  title: '5. fsync(dir_fd) — Persist the Directory Entry!',
                  lines: [21, 22, 23],
                  tag: 'Dir Barrier',
                  explanation:
                    'THE #1 MISSED STEP IN PRODUCTION: fsync(fd) only persists the FILE’s inode and data — NOT the parent directory entry linking final_name → inode! Without fsync(dir_fd), power loss after renameat() reverts the directory, silently losing the update (or losing a newly created RocksDB SSTable / Raft snapshot!).',
                },
              ]}
            />
          ),
          terms: ['atomic rename', 'renameat', 'dir-fsync', 'O_DIRECTORY', 'Raft/etcd', 'RocksDB MANIFEST'],
          notes: (
            <>
              <p>
                Overwriting a critical config or database manifest in place (<code>open(..., O_TRUNC)</code> followed by{' '}
                <code>write()</code>) leaves a crash window where concurrent readers or a power failure observe an empty
                or half-written file. This 5-step protocol prevents both torn reads and post-crash disappearances: write
                the complete payload to a temp file in the <em>same</em> directory, flush its blocks and metadata via{' '}
                <code>fsync(fd)</code>, atomically swap the directory pointer with <code>renameat()</code>, and finish
                with <code>fsync(dir_fd)</code> so the updated parent directory entry itself reaches NAND flash.
              </p>
              <Callout kind="production" title="Real-World Distributed Systems Contracts: Raft/etcd & RocksDB">
                <ul>
                  <li>
                    <strong>Raft / etcd:</strong> Before a Raft follower sends an <code>AppendEntries</code> vote/ACK back
                    to the leader, it must persist the WAL entry (<code>fdatasync</code>) AND — whenever a new WAL
                    segment or snapshot file is created or renamed — call <code>fsync(dir_fd)</code> on the WAL/snapshot
                    directory. Skipping <code>dir_fd</code> fsync allows a quorum of nodes to acknowledge a write, lose
                    power, reboot without the new segment file, and <strong>violate Raft linearizability</strong>!
                  </li>
                  <li>
                    <strong>RocksDB / LevelDB:</strong> After flushing a MemTable to a new SSTable file (<code>00042.sst</code>)
                    and updating <code>MANIFEST</code> / <code>CURRENT</code> via atomic rename, RocksDB calls{' '}
                    <code>fsync(sst_fd)</code>, <code>fsync(manifest_fd)</code>, and <code>fsync(db_dir_fd)</code> before
                    deleting old WAL files.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'pillai-crash-anomalies',
          title: 'Pillai et al. (OSDI 2014): Why Real Applications Still Lose Data on Crash',
          subtitle: 'A landmark study exposed 60 crash-consistency vulnerabilities across 11 widely deployed databases, KV stores, and distributed systems.',
          tag: 'Landmark Research',
          fragments: 2,
          takeaway: 'POSIX leaves un-fsync’d write ordering unspecified — applications relying on ext3’s implicit ordering silently corrupt data on ext4, XFS, or Btrfs.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    The ALICE Framework (OSDI 2014)
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text)' }}>
                    Pillai et al. traced syscalls of <strong>11 production systems</strong> (PostgreSQL, SQLite, LevelDB,
                    Git, HDFS, ZooKeeper, Mercurial, Redis, etc.).
                  </p>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    They modeled the legal crash states of ext3, <strong>ext4</strong> (Fourth Extended Filesystem), XFS,
                    and Btrfs — revealing <strong>60 distinct crash vulnerabilities</strong>, many causing silent
                    corruption or permanent data loss!
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    3 Recurring Crash Anomalies
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Cross-syscall reordering:</strong> <code>write(A)</code> then <code>write(B)</code> without an intervening <code>fsync</code> can persist <code>B</code> while <code>A</code> disappears!</li>
                    <li><strong>Non-atomic multi-sector overwrites:</strong> A single 8 KiB <code>write()</code> can tear across 4 KiB blocks (half new, half old — why PostgreSQL needs <code>full_page_writes = on</code>!).</li>
                    <li><strong>Missing <code>dir-fsync</code>:</strong> Newly created/renamed files vanished in LevelDB, HDFS, and ZooKeeper!</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Defensive Engineering Rules
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Never assume implicit FS ordering:</strong> Insert explicit <code>fsync</code>/<code>fdatasync</code> barriers between dependent writes.</li>
                    <li><strong>Checksum every WAL (Write-Ahead Log) record &amp; page:</strong> Detect torn writes on crash recovery and truncate/replay cleanly.</li>
                    <li><strong>Test with crash injection:</strong> Use Linux Device Mapper test targets <code>dm-flakey</code> (drops/corrupts writes on command) &amp; <code>dm-log-writes</code> (records every block I/O for deterministic crash replay) in CI!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Pillai OSDI 2014', 'ALICE', 'torn write', 'full_page_writes', 'dm-log-writes', 'syscall reordering'],
          notes: (
            <>
              <p>
                Pillai et al.’s OSDI 2014 paper (University of Wisconsin–Madison, Arpaci-Dusseau group) formalized an
                <strong>Abstract Persistence Model (APM)</strong> for each filesystem. For example, ext3’s single
                global journal accidentally serialized many un-<code>fsync</code>’d operations in order, lulling
                application developers into omitting <code>fsync()</code> and <code>dir-fsync()</code>. When those
                exact same applications migrated to ext4 (with delayed allocation), XFS, or Btrfs, hidden ordering
                assumptions shattered under power loss!
              </p>
              <Callout kind="production" title="Why PostgreSQL Enables full_page_writes = on">
                PostgreSQL uses 8 KiB pages while Linux/ext4 uses 4 KiB blocks (and drives have 512 B / 4 KiB atomic
                sector boundaries). If power fails mid-checkpoint while writing an 8 KiB page, the first 4 KiB may hold
                the new page and the second 4 KiB the old page — a <strong>torn page</strong> that WAL delta records
                cannot repair! PostgreSQL defends against torn writes by logging the <em>entire 8 KiB full page image</em>{' '}
                into the WAL on the first modification after every checkpoint (<code>full_page_writes = on</code>).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'All File Systems Are Not Created Equal: On the Complexity of Crafting Crash-Consistent Applications',
              authors: 'Thanumalai Sankaranarayana Pillai, Vijay Chidambaram, Ramnatthan Alagappan, Samer Al-Kiswany, Andrea C. Arpaci-Dusseau & Remzi H. Arpaci-Dusseau',
              venue: 'USENIX OSDI',
              year: 2014,
            },
          ],
        },
        {
          id: 'durability-check',
          title: 'Retrieval Check: Spot the Missing Durability Barrier',
          subtitle: 'Apply the POSIX atomic-update contract to a distributed consensus node.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Raft follower persists a newly compacted snapshot using: (1) fd = open('snap.tmp', O_WRONLY|O_CREAT|O_TRUNC, 0600); (2) write_all(fd, data, len); (3) fsync(fd); (4) close(fd); (5) rename('snap.tmp', 'snap.db'); (6) Send InstallSnapshot ACK to Raft leader."
              prompt="Power is cut 2 ms after Step 6. What exact crash vulnerability exists in this code?"
              options={[
                {
                  id: 'a',
                  label: 'The parent directory was never fsync()’d after rename(), so the directory entry swap can vanish on reboot — leaving snap.db missing or pointing to the old snapshot even though ACK was sent',
                  detail: 'fsync(fd) only persists the file’s data and inode, NOT directory entries in the parent directory',
                },
                {
                  id: 'b',
                  label: 'close(fd) automatically discards all data written before rename() unless O_DIRECT was used',
                  detail: 'Buffered writes require O_DIRECT to survive close()',
                },
                {
                  id: 'c',
                  label: 'rename() is never atomic on Linux and can produce a half-old, half-new snap.db',
                  detail: 'Only hard links are atomic in POSIX',
                },
                {
                  id: 'd',
                  label: 'fsync(fd) must be replaced with sync_file_range() to flush the SSD’s volatile DRAM write cache',
                  detail: 'fsync() does not issue NVMe FLUSH commands',
                },
              ]}
              correctId="a"
              explanation="fsync(fd) guarantees snap.tmp’s data blocks and inode metadata reached NAND, and rename() atomically swaps the directory pointer in memory — but the modified parent directory block itself is still dirty in kernel RAM! Without opening the parent directory (O_DIRECTORY) and calling fsync(dir_fd) before sending the Raft ACK, sudden power loss can roll back the directory update and violate consensus durability."
            />
          ),
          terms: ['dir-fsync', 'Raft durability', 'atomic rename', 'O_DIRECTORY'],
          notes: (
            <p>
              This exact missing-<code>dir-fsync</code> bug was found across multiple real-world distributed systems in
              Pillai et al. (OSDI 2014) — including early versions of LevelDB, ZooKeeper, and HDFS!
            </p>
          ),
        },
      ],
    },
    {
      id: 'access-control-posix-caps-lsms',
      number: '6.4.2',
      title: 'Access Control: POSIX Permissions, ACLs, Capabilities & LSMs',
      depth: 'mechanism',
      summary:
        'From 12-bit POSIX mode_t and extended ACLs to breaking up almighty uid=0 with Linux Capabilities and enforcing defense-in-depth Mandatory Access Control via SELinux, AppArmor, and unprivileged Landlock.',
      prerequisites: ['Section 6.1.1 (VFS Inodes & Security)', 'Section 6.1.2 (openat2 Confinement)'],
      terms: ['DAC', 'MAC', 'mode_t', 'SUID', 'Sticky bit', 'POSIX ACL', 'Linux Capabilities', 'CAP_SYS_ADMIN', 'LSM', 'SELinux', 'AppArmor', 'Landlock'],
      slides: [
        {
          id: 'access-matrix-saltzer-schroeder-confused-deputy',
          title: 'Access Matrix, Saltzer–Schroeder Principles & The Confused Deputy',
          subtitle: 'Before POSIX rwx bits and Linux LSMs, master the three foundational security models that explain why capabilities replace ambient uid/GID authority.',
          tag: 'Security Foundations',
          fragments: 2,
          takeaway: 'Lampson’s Access Matrix splits into ACLs (columns) vs. Capabilities (rows); POSIX checks DAC at open()-time (NOT full Complete Mediation), leaving ambient-authority daemons vulnerable to Hardy’s Confused Deputy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div style={{ overflowX: 'auto' }}>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Lampson’s Access Matrix (1971)</th>
                        <th><code>/etc/shadow</code></th>
                        <th><code>/var/log/app.log</code></th>
                        <th>Decomposition</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 650 }}>Subject: <code>nginx</code></td>
                        <td className="mono" style={{ color: 'var(--danger)' }}>∅ (denied)</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>r, w</td>
                        <td style={{ fontSize: '0.76rem' }}><strong>Row = Capability List</strong> (unforgeable object+rights token, e.g. FD / Capsicum / WASI 0.2)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 650 }}>Subject: <code>backupd</code></td>
                        <td className="mono" style={{ color: 'var(--accent)' }}>r</td>
                        <td className="mono" style={{ color: 'var(--accent)' }}>r</td>
                        <td style={{ fontSize: '0.76rem' }}><strong>Column = ACL</strong> (stored on object/inode, e.g. POSIX <code>mode_t</code> &amp; ACLs)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Saltzer &amp; Schroeder’s 8 Principles (1975)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>1. Economy of mechanism</strong> · <strong>2. Fail-safe defaults</strong> ·{' '}
                      <strong>3. Complete mediation</strong> (POSIX checks <code>open()</code> once, <em>not</em> every{' '}
                      <code>read()</code>/<code>write()</code>!) · <strong>4. Open design</strong> ·{' '}
                      <strong>5. Separation of privilege</strong> · <strong>6. Least privilege</strong> ·{' '}
                      <strong>7. Least common mechanism</strong> · <strong>8. Psychological acceptability</strong>.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Hardy’s Confused Deputy (1988) → Capabilities
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      A privileged service (e.g., billing compiler) holds <strong>ambient authority</strong> to write{' '}
                      <code>/etc/billing</code>. If an unprivileged user passes <code>-o /etc/billing</code>, the deputy
                      unwittingly overwrites it! <strong>Fix:</strong> bundle authority + designation in unforgeable{' '}
                      <strong>capabilities</strong> (<code>openat()</code> dir FDs, FreeBSD <strong>Capsicum</strong>,{' '}
                      <strong>WASI 0.2</strong>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Lampson Access Matrix', 'ACL vs Capability', 'Saltzer-Schroeder', 'Complete Mediation', 'Least Privilege', 'Confused Deputy', 'Capsicum', 'WASI 0.2'],
          notes: (
            <>
              <p>
                Every OS access-control mechanism (POSIX DAC, ACLs, Linux FDs, Capsicum, SELinux, WASI 0.2) is a
                concrete engineering trade-off over <strong>Lampson’s Access Matrix (1971)</strong>:
              </p>
              <ul>
                <li>
                  <strong>Store by Column (ACLs):</strong> Each file inode records which subjects may access it. Easy to
                  audit <em>“who can read <code>/etc/shadow</code>?”</em> and revoke one user, but hard to enumerate all
                  files a process can touch — and leaves processes wielding <strong>ambient authority</strong> (their UID).
                </li>
                <li>
                  <strong>Store by Row (Capabilities):</strong> Each process carries unforgeable tokens pairing an object
                  reference with allowed operations (an open Linux file descriptor is a weak capability!). Solves{' '}
                  <strong>Norm Hardy’s Confused Deputy (1988)</strong> because the client must pass the capability
                  itself rather than a raw string pathname resolved with the deputy’s UID.
                </li>
                <li>
                  <strong>POSIX <code>open()</code>-time vs. Complete Mediation:</strong> Saltzer &amp; Schroeder’s{' '}
                  <em>Complete Mediation</em> demands checking every access against current policy. POSIX deliberately
                  compromises by checking permissions once at <code>open()</code> (caching rights on <code>struct file</code>)
                  so <code>read()</code>/<code>write()</code> stay fast and daemons can drop root after opening FDs —
                  at the cost that <code>chmod 000</code> does not revoke already-open FDs!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Protection',
              authors: 'Butler W. Lampson',
              venue: 'Princeton Symposium on Information Sciences and Systems / ACM SIGOPS OSR',
              year: 1971,
            },
            {
              label: 'The Protection of Information in Computer Systems',
              authors: 'Jerome H. Saltzer & Michael D. Schroeder',
              venue: 'Proceedings of the IEEE',
              year: 1975,
            },
            {
              label: 'The Confused Deputy (or why capabilities might have been invented)',
              authors: 'Norm Hardy',
              venue: 'ACM SIGOPS Operating Systems Review',
              year: 1988,
            },
          ],
        },
        {
          id: 'posix-mode-and-acls',
          title: 'Discretionary Access Control (DAC): mode_t, Special Bits & POSIX ACLs',
          subtitle: 'Click any bit range of the 12-bit POSIX permission word to inspect file vs. directory semantics.',
          tag: 'POSIX DAC',
          takeaway: 'Standard rwx bits handle owner/group/other; Sticky (01777) protects /tmp unlinks, and POSIX.1e ACLs in xattrs express multi-user policies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <BitField
                title="POSIX Inode Permission Word (i_mode low 12 bits — e.g., 01777 or 04755)"
                wordWidthLabel="12-bit octal [11:0]"
                defaultSelectedId="sticky"
                segments={[
                  {
                    id: 'suid',
                    bits: '11',
                    name: 'SUID (4000)',
                    value: '0/1',
                    widthWeight: 1.0,
                    tone: 'danger',
                    description: 'Set-User-ID on exec(): process effective UID (euid) becomes file owner (e.g., /usr/bin/passwd → root). Ignored on scripts and nosuid mounts; permanently disabled by prctl(PR_SET_NO_NEW_PRIVS).',
                    hardwareEffect: 'Kernel execve() loader hook bprm_fill_uid() elevates cred->euid.',
                  },
                  {
                    id: 'sgid',
                    bits: '10',
                    name: 'SGID (2000)',
                    value: '0/1',
                    widthWeight: 1.0,
                    tone: 'warn',
                    description: 'On executables: elevates effective GID. On directories: newly created files inherit the directory’s group instead of the creator’s primary GID (essential for shared team directories!).',
                  },
                  {
                    id: 'sticky',
                    bits: '9',
                    name: 'Sticky (1000)',
                    value: '0/1',
                    widthWeight: 1.05,
                    tone: 'purple',
                    description: 'Restricted deletion flag on directories (e.g., /tmp = 01777). Even with world-write (w), ONLY the file’s owner, the directory’s owner, or a process holding the CAP_FOWNER capability (next slides) may unlink/rename entries.',
                  },
                  {
                    id: 'usr',
                    bits: '8:6',
                    name: 'Owner rwx',
                    value: '7',
                    widthWeight: 1.2,
                    tone: 'ok',
                    description: 'Applied if filesystem UID (fsuid, normally == euid) matches i_uid (evaluated FIRST — even if owner has 000 and group has 777, owner is DENIED!).',
                  },
                  {
                    id: 'grp',
                    bits: '5:3',
                    name: 'Group rwx',
                    value: '5',
                    widthWeight: 1.2,
                    tone: 'accent',
                    description: 'Applied if filesystem GID (fsgid) or any supplementary group matches i_gid. When POSIX ACLs are attached, bits [5:3] act as the ACL_MASK upper bound!',
                  },
                  {
                    id: 'oth',
                    bits: '2:0',
                    name: 'Other rwx',
                    value: '5',
                    widthWeight: 1.2,
                    tone: 'default',
                    description: 'Fallback permissions for all other processes. On directories: r = list names (readdir), x = traverse/lookup (open/stat), w+x = create/unlink entries!',
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.7rem 0.9rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text)' }}>Beyond 3-class rwx — POSIX.1e ACLs:</strong> Stored per inode in
                extended attributes (<code>system.posix_acl_access</code> and <code>system.posix_acl_default</code> for
                directory inheritance). Lets you grant fine-grained rights to specific named users/groups (e.g.,{' '}
                <code>setfacl -m u:backup:r-x,u:alice:rw- /srv/data</code>) without creating proliferation of OS groups.
              </div>
            </div>
          ),
          terms: ['mode_t', 'SUID', 'SGID', 'Sticky bit', 'POSIX.1e ACL', 'ACL_MASK', 'xattr', 'directory execute bit'],
          notes: (
            <>
              <p>
                Traditional UNIX permissions implement <strong>Discretionary Access Control (DAC)</strong>: each file’s
                owner decides who can read, write, or execute it (in contrast to <strong>Mandatory Access Control / MAC</strong>{' '}
                on the next slides, where kernel policy restricts even the owner or root). A classic Linux interview &amp;
                ops subtlety is how <code>r</code>, <code>w</code>, and <code>x</code> behave on{' '}
                <strong>directories</strong> vs. regular files:
              </p>
              <ul>
                <li>
                  <strong><code>x</code> (search/traverse) without <code>r</code>:</strong> You cannot list the directory
                  with <code>ls</code> (<code>readdir</code> returns <code>EACCES</code>), but if you already know a
                  filename (e.g., <code>/drop/secret.txt</code>), you <em>can</em> open it!
                </li>
                <li>
                  <strong><code>w</code> on a directory vs. file:</strong> Deleting a file with <code>unlink()</code>{' '}
                  modifies the <em>parent directory</em>, NOT the file’s inode! Thus a user with <code>w+x</code> on a
                  non-sticky directory can delete a read-only (<code>0444</code>) file owned by root inside that directory.
                </li>
                <li>
                  <strong>Why Linux checks <code>fsuid</code> instead of <code>euid</code>:</strong> Normally{' '}
                  <code>fsuid == euid</code>, but Linux splits filesystem UID so user-space file servers (like NFS) can
                  temporarily impersonate a client’s UID for VFS checks without changing <code>euid</code> (which would
                  allow that unprivileged client to send <code>SIGKILL</code> to the server!).
                </li>
                <li>
                  <strong>Permissions are checked ONCE at <code>open()</code>, not on <code>read()</code>/<code>write()</code>:</strong>{' '}
                  This enables <em>privilege dropping</em>: a daemon starts privileged, opens a secret key file or log
                  FD, and calls <code>setuid(nobody)</code> — retaining access ONLY to those already-open FDs. (And{' '}
                  <code>prctl(PR_SET_NO_NEW_PRIVS, 1)</code> permanently blocks SUID/SGID elevation across{' '}
                  <code>execve()</code> via <code>bprm_fill_uid()</code>; <code>CAP_FOWNER</code> is the capability
                  overriding ownership checks on sticky directories.)
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'vfs-authorization-pipeline',
          title: 'The Linux VFS Authorization Pipeline: DAC → Capabilities → LSM Hooks',
          subtitle: 'Trace the exact sequence of kernel permission checks on open() — and why Mandatory Access Control (MAC) can only restrict, never weaken, POSIX DAC.',
          tag: 'Security Pipeline',
          takeaway: 'Every open() must pass DAC (or an explicit Capability) AND every stacked LSM hook (SELinux, AppArmor, Landlock); permissions are then cached on the open struct file.',
          visual: <VfsAuthPipelineSvg />,
          terms: ['DAC', 'MAC', 'VFS authorization', 'LSM hooks', 'security_inode_permission', 'privilege dropping', 'open-time check'],
          notes: (
            <>
              <p>
                When a process calls <code>open()</code>, Linux evaluates authorization in a strict, layered pipeline:
              </p>
              <ol>
                <li>
                  <strong>POSIX DAC / ACLs (<code>generic_permission()</code>):</strong> Checks the thread’s{' '}
                  <code>fsuid</code>/<code>fsgid</code> against the inode’s <code>mode_t</code> or POSIX.1e ACL.
                </li>
                <li>
                  <strong>Linux Capabilities fallback:</strong> Only if DAC denies access does the kernel check whether
                  the process holds a fine-grained bypass capability (such as <code>CAP_DAC_OVERRIDE</code> or{' '}
                  <code>CAP_DAC_READ_SEARCH</code>). Unprivileged containers with capabilities dropped fail immediately
                  with <code>EACCES</code>.
                </li>
                <li>
                  <strong>Linux Security Module (LSM) Hooks (Wright et al., USENIX Security 2002):</strong> After DAC
                  passes, VFS invokes stacked MAC hooks (<code>security_inode_permission()</code>,{' '}
                  <code>security_file_open()</code>) across SELinux, AppArmor, and Landlock. LSM hooks are{' '}
                  <strong>strictly restrictive</strong>: they can <em>deny</em> an access that DAC allowed (even for{' '}
                  <code>uid == 0</code>!), but can <em>never</em> grant access that DAC rejected.
                </li>
                <li>
                  <strong>Open-Time FD Persistence:</strong> Once <code>open()</code> returns an FD, the granted access
                  mode (<code>O_RDONLY</code> / <code>O_RDWR</code>) is stamped on <code>struct file</code>. Subsequent{' '}
                  <code>read()</code>/<code>write()</code> syscalls skip DAC checks (making I/O fast and letting daemons
                  drop root after opening restricted files — though note SELinux can still revoke on policy change).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'capabilities-and-lsms',
          title: 'Linux Capability Bitsets Across execve() & LSMs (SELinux, AppArmor, Landlock)',
          subtitle: 'How Linux fractures almighty uid=0 into ~41 capabilities tracked across 5 bitsets — and how SELinux MCS, AppArmor, and Landlock confine containers.',
          tag: 'Kernel Security',
          fragments: 1,
          takeaway: 'Never grant CAP_SYS_ADMIN (effective root breakout); pair dropped Capabilities with SELinux MCS / AppArmor / unprivileged Landlock for defense-in-depth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.65rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.35rem' }}>
                  1. Linux Capabilities (~41 bits replacing uid=0) — How the 5 Per-Thread Bitsets Work Across execve()
                </div>
                <div className="kv-list" style={{ fontSize: '0.75rem' }}>
                  <div className="kv-row">
                    <span><code>Permitted (P)</code> · <code>Effective (E)</code></span>
                    <strong className="mono">P = max ceiling thread may activate · E = active bits checked right now (E ⊆ P)</strong>
                  </div>
                  <div className="kv-row">
                    <span><code>Inheritable (I)</code> · <code>Ambient (A)</code></span>
                    <strong className="mono">I = preserved if file has cap · A = auto-inherited by plain non-SUID child binaries!</strong>
                  </div>
                  <div className="kv-row">
                    <span><code>Bounding (B)</code> · Container Trap</span>
                    <strong className="mono" style={{ color: 'var(--danger)' }}>B = irreversible cap ceiling · Never grant CAP_SYS_ADMIN (mount/BPF/ns = container escape!)</strong>
                  </div>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. System MAC: SELinux (Labels) vs. AppArmor (Paths)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li><strong>SELinux (Label MAC):</strong> Stores security context on <em>inodes</em> (<code>security.selinux</code> xattr) — survives <code>rename()</code> &amp; hard links! Assigns unique <strong>MCS</strong> (Multi-Category Security) tags per container (e.g., <code>c123,c456</code>) blocking cross-container reads even as root.</li>
                      <li><strong>AppArmor (Path MAC):</strong> Enforces pathname profiles (simpler to author; default on Ubuntu/Debian containers).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Landlock LSM — Linux Security Module (5.13+ Unprivileged Self-Sandbox)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>Lets <strong>any unprivileged process</strong> irreversibly restrict its own future filesystem &amp; TCP access without root or global SELinux policy!</li>
                      <li>API: <code>prctl(PR_SET_NO_NEW_PRIVS)</code> → <code>landlock_create_ruleset()</code> → <code>landlock_add_rule()</code> → <code>landlock_restrict_self()</code>.</li>
                      <li>Deployed inside <strong>systemd, QEMU, Chromium/Firefox,</strong> and sandboxed build workers.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Linux Capabilities', 'CAP_NET_BIND_SERVICE', 'CAP_SYS_ADMIN', 'Ambient capabilities', 'Bounding set', 'LSM', 'SELinux MCS', 'AppArmor', 'Landlock', 'PR_SET_NO_NEW_PRIVS'],
          notes: (
            <>
              <p>
                Traditional UNIX <code>uid=0</code> was all-or-nothing: a web server needing only to bind TCP port 443
                (<code>CAP_NET_BIND_SERVICE</code>) historically had to start as full root. Linux fractures root into
                ~41 capabilities tracked across 5 bitsets per thread: <strong>Effective</strong> (currently enforced),{' '}
                <strong>Permitted</strong> (maximum allowed), <strong>Inheritable</strong> (passed to file-capability
                binaries across <code>execve()</code>), <strong>Bounding</strong> (irreversible ceiling — once dropped,
                even SUID binaries cannot regain it), and <strong>Ambient</strong> (added in Linux 4.3 so container
                runtimes can pass e.g. <code>CAP_NET_BIND_SERVICE</code> into ordinary unmodified binaries without SUID
                or file xattrs!).
              </p>
              <p>
                <strong>Why <code>CAP_SYS_ADMIN</code> is effectively full root:</strong> Historically used as a catch-all
                capability for <code>mount()</code>, namespaces, filesystem administration, and kernel tuning, granting{' '}
                <code>CAP_SYS_ADMIN</code> to a container lets an attacker mount host filesystems or cgroup release agents
                and escape to the host!
              </p>
              <Callout kind="production" title="Defense-in-Depth Stack in Modern Cloud Containers">
                A hardened Kubernetes pod combines <em>all</em> of Chapter 6’s security layers together:
                <ol style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
                  <li>
                    <strong><code>openat2(RESOLVE_IN_ROOT | RESOLVE_NO_MAGICLINKS)</code></strong> inside{' '}
                    <code>runc</code>/<code>crun</code> to defeat symlink TOCTOU escapes during container mount setup;
                  </li>
                  <li>
                    <strong>Dropped Linux Capabilities</strong> (<code>drop: ["ALL"]</code>, non-root UID,{' '}
                    <code>allowPrivilegeEscalation: false</code> setting <code>PR_SET_NO_NEW_PRIVS</code>);
                  </li>
                  <li>
                    <strong>LSM Mandatory Access Control</strong> (SELinux <strong>MCS — Multi-Category Security</strong>{' '}
                    labels assigning each container a unique random category pair on RHEL/OpenShift, or AppArmor profiles
                    on Ubuntu, plus <strong>Landlock</strong> inside application workers for per-tenant confinement).
                  </li>
                </ol>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Security Modules: General Security Support for the Linux Kernel',
              authors: 'Chris Wright, Crispin Cowan, Stephen Smalley, James Morris & Greg Kroah-Hartman',
              venue: 'USENIX Security Symposium',
              year: 2002,
            },
            {
              label: 'Landlock: Unprivileged Access Control (Linux 5.13+ Documentation/userspace-api/landlock.rst)',
              authors: 'Mickaël Salaün',
              year: 2021,
              note: 'Stackable unprivileged LSM inspired by OpenBSD pledge/unveil and FreeBSD Capsicum.',
            },
            {
              label: 'capabilities(7) — Overview of Linux Capabilities',
              authors: 'Linux man-pages project',
            },
          ],
        },
        {
          id: 'access-control-check',
          title: 'Retrieval Check: Directory Permissions, Sticky Bits & Container Confinement',
          subtitle: 'Apply POSIX directory unlink semantics and Linux LSM/Capability defense-in-depth.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Part A: A shared scratch directory /srv/scratch has permissions 0777 (NO sticky bit). Inside it is a file /srv/scratch/audit.log owned by root:root with mode 0444 (read-only). Part B: On the same host, a hardened Kubernetes pod drops all capabilities (drop: ['ALL']) and runs under an SELinux MCS container label."
              prompt="Can an unprivileged user bob delete /srv/scratch/audit.log — and if an attacker compromises the Kubernetes pod, can SELinux still block them from reading another tenant’s volume?"
              options={[
                {
                  id: 'a',
                  label: 'YES, bob CAN unlink() audit.log because deleting a filename modifies /srv/scratch (which gives bob w+x and lacks the sticky bit 01777); AND YES, SELinux MCS enforces label-based MAC inside VFS hooks after DAC, blocking cross-container reads even if the pod had matching UIDs',
                  detail: 'unlink() checks parent directory write+execute (+ sticky bit); LSMs enforce restrictive MAC independently of DAC',
                },
                {
                  id: 'b',
                  label: 'NO, bob cannot delete audit.log because its file mode is 0444 (read-only); and SELinux only applies when POSIX DAC fails',
                  detail: 'File mode bits govern unlink(), and LSM hooks act as a fallback to grant access',
                },
                {
                  id: 'c',
                  label: 'YES, bob can delete audit.log, but SELinux is bypassed whenever a container renames a file or accesses it via a hard link',
                  detail: 'SELinux tracks filenames rather than inode xattrs',
                },
                {
                  id: 'd',
                  label: 'NO, bob needs CAP_FOWNER to delete any file in a 0777 directory; and Landlock/SELinux require granting CAP_SYS_ADMIN to the pod first',
                  detail: 'CAP_SYS_ADMIN is required to activate container MAC confinement',
                },
              ]}
              correctId="a"
              explanation="Deleting a file with unlink() edits the PARENT DIRECTORY’s (name → inode#) table, NOT the target file’s inode! Without the sticky bit (01777), world-write + execute (w+x) on /srv/scratch lets bob unlink root’s 0444 file. Meanwhile, SELinux labels live on inodes (surviving renames and hard links!) and run in restrictive LSM hooks after DAC — so unique per-container MCS labels block cross-tenant reads even if a compromised container shares UIDs."
            />
          ),
          terms: ['directory w+x', 'sticky bit', 'unlink', 'SELinux MCS', 'LSM hooks', 'CAP_FOWNER'],
          notes: (
            <p>
              Setting <code>chmod 1777 /srv/scratch</code> (the sticky bit, just like <code>/tmp</code>) closes Part A
              immediately: only the file owner, the directory owner, or a process holding <code>CAP_FOWNER</code> can
              unlink files inside a sticky directory.
            </p>
          ),
        },
      ],
    },
  ],
};
