import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function CephCrushAndBlueStoreSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Ceph client deterministic CRUSH lookup bypassing metadata masters and BlueStore raw NVMe architecture replacing XFS double-journaling"
    >
      {/* Left: CRUSH deterministic path */}
      <rect x="12" y="10" width="388" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="206" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Zero-Master CRUSH Deterministic Placement
      </text>

      <rect x="28" y="45" width="356" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="206" y="61" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">
        RBD Image Offset → Object &quot;rbd_data.10a4.000f&quot;
      </text>
      <text x="206" y="75" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        pg_id = hash(&quot;rbd_data.10a4.000f&quot;) mod pg_num
      </text>

      <line x1="206" y1="83" x2="206" y2="100" stroke="var(--purple)" strokeWidth="1.6" />

      <rect x="28" y="102" width="356" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="206" y="120" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        CRUSH(osdmap, rule_rack, pg_id) — Pure CPU Math!
      </text>
      <text x="206" y="136" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Select 3 Racks (Straw2) → 1 Host/Rack → [osd.3, osd.7, osd.10]
      </text>

      <rect x="28" y="158" width="356" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="206" y="176" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        Client Connects Directly to Primary osd.3 (No Lookup RPC!)
      </text>
      <text x="206" y="193" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Only tiny ~50 KiB osdmap epochs cached from Monitors
      </text>

      {/* Right: BlueStore vs FileStore */}
      <rect x="420" y="10" width="388" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="614" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. BlueStore: Bypassing XFS Double-Journaling
      </text>

      <rect x="436" y="45" width="170" height="82" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="521" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        Legacy FileStore (2008–2016)
      </text>
      <text x="521" y="80" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        1. Write to OSD Journal
      </text>
      <text x="521" y="95" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        2. Write to XFS Journal
      </text>
      <text x="521" y="110" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        3. Write to XFS File (2–4× WA!)
      </text>

      <rect x="622" y="45" width="170" height="82" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="707" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        BlueStore (Raw Block Device)
      </text>
      <text x="707" y="80" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        • Bulk data: raw NVMe CoW
      </text>
      <text x="707" y="95" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        • Metadata: RocksDB + BlueFS
      </text>
      <text x="707" y="110" textAnchor="middle" fontSize="7.5" fontWeight="650" fill="var(--ok)">
        • Zero XFS / 1× data write!
      </text>

      <rect x="436" y="138" width="356" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="614" y="156" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
        BlueStore Checksums + Inline Compression + Fast OMAP
      </text>
      <text x="614" y="173" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        • Every extent carries CRC32C/xxHash checksums in RocksDB onode
      </text>
      <text x="614" y="189" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        • Deferred WAL only for sub-block (&lt;4K/64K) partial overwrites
      </text>
    </svg>
  );
}

export const cephCrushAndBlueStoreTopic: Topic = {
  id: 'ceph-crush-rados-and-bluestore',
  number: '9.2',
  title: 'Ceph Internals — CRUSH Placement, RADOS Peering & BlueStore',
  summary:
    'Dissect how Ceph scales to hundreds of petabytes with zero central block-location lookup bottleneck using deterministic CRUSH Straw2 placement, how RADOS peering fences stale OSD epochs, and how BlueStore eliminates XFS double-journaling directly on raw NVMe.',
  status: 'ready',
  sections: [
    {
      id: 'ceph-crush-and-peering',
      number: '9.2.1',
      title: 'CRUSH Deterministic Placement, Placement Groups & RADOS Peering',
      depth: 'internals',
      summary:
        'Understand the 2-step Object → PG → OSD mapping, Straw2 weight sensitivity, failure-domain rules, and the RADOS peering state machine.',
      prerequisites: ['Topic 9.1 (Distributed Block Replication)'],
      terms: ['Ceph', 'CRUSH', 'Straw2', 'Placement Group', 'RADOS', 'peering', 'osdmap', 'acting set'],
      slides: [
        {
          id: 'crush-and-bluestore-overview',
          title: 'Ceph’s Dual Core: CRUSH Placement + BlueStore Raw Storage',
          subtitle: 'Why Ceph clients never query a master directory for block locations, and why OSDs abandoned POSIX filesystems.',
          tag: 'Architecture',
          fragments: 1,
          takeaway:
            'CRUSH replaces centralized metadata lookups with a deterministic tree-hash function run locally by every client; BlueStore replaces FileStore’s XFS double-journal with raw NVMe extent allocation + RocksDB/BlueFS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CephCrushAndBlueStoreSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Two Hashing Steps (Object → PG → OSD)?
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>100M objects is too many to peer:</strong> Monitoring replication state per individual 4 MiB RBD object would explode metadata!
                      </li>
                      <li>
                        <strong>Placement Groups (PGs) as aggregation buckets:</strong> Ceph hashes 100M objects into ~4,096–32,768 PGs, then runs <code>CRUSH(pg_id)</code> to assign each PG to an <em>Acting Set</em> of OSDs.
                      </li>
                      <li>
                        <strong><code>pg_autoscaler</code>:</strong> Dynamically splits/merges PG counts per pool so each OSD stays near the sweet spot of ~100–200 PGs without memory bloat.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      BlueStore Write Path (Zero Double-Write)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Aligned full-block writes:</strong> Written directly to raw allocated extents via <code>libaio</code>/<code>io_uring</code> (or SPDK), then RocksDB atomically commits the <code>onode</code> extent pointer + checksum in a single transaction!
                      </li>
                      <li>
                        <strong>Tiny/unaligned writes:</strong> Written once to RocksDB WAL (<em>deferred write</em>), ACKed fast, and flushed asynchronously to final extent — never double-writing 4 MiB objects!
                      </li>
                      <li>
                        <strong>BlueFS:</strong> Minimal append-only user-space filesystem hosting RocksDB’s <code>.sst</code> and <code>.log</code> files, supporting separate fast NVMe <code>block.db</code> / <code>block.wal</code> devices in front of HDDs!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              In a traditional SAN or metadata-server storage system, every random 4 KiB read requires consulting a central
              extent directory (or caching stale block maps that break on rebalance). In Ceph, a 4 GiB RBD image is striped
              into 1,024 objects of 4 MiB each; any client with the compact <code>osdmap</code> computes{' '}
              <code>hash(obj_name) % pg_num → CRUSH(pg_id)</code> in ~500 nanoseconds of local CPU!
            </p>
          ),
        },
        {
          id: 'rados-peering-statemachine',
          title: 'RADOS Peering & Epoch Fencing During OSD Failure',
          subtitle: 'How Ceph guarantees linearizability when a Primary OSD crashes or partitions without split-brain corruption.',
          tag: 'State Machine',
          takeaway:
            'Whenever an OSD fails, Ceph Monitors bump the osdmap epoch; the new PG Primary executes a Peering handshake across prior Acting Sets to recover every acknowledged write before accepting new I/O.',
          visual: (
            <StateTrace
              title="RADOS PG Peering & Recovery State Machine (3× Replication)"
              columns={['Component / PG State', 'Value', 'Invariant']}
              steps={[
                {
                  label: 'Normal (Epoch 100)',
                  status: 'ok',
                  summary: 'PG 1.a active+clean on [osd.3 (Primary), osd.7, osd.10]; all 3 hold pg_log up to 100\'512.',
                  state: {
                    'osdmap epoch': 'e100',
                    'Up / Acting Set': '[3, 7, 10]',
                    'PG State': 'active+clean',
                    'Stale Epoch Rejection': 'rejects < e100',
                  },
                },
                {
                  label: 'osd.3 Heartbeat Lost',
                  status: 'fault',
                  summary: 'Peers report osd.3 unresponsive to Monitor Paxos quorum; Mons publish osdmap e101 marking osd.3 down.',
                  state: {
                    'osdmap epoch': 'e101 (bumped)',
                    'Up / Acting Set': '[7 (New Primary), 10]',
                    'PG State': 'peering (I/O paused!)',
                    'Stale Epoch Rejection': 'if osd.3 wakes up, sees e101 & fences self',
                  },
                },
                {
                  label: 'Peering Handshake',
                  status: 'normal',
                  summary: 'osd.7 collects pg_info & pg_log from osd.10 (and any prior interval OSDs with authoritative history) to find last_complete & missing objects.',
                  state: {
                    'osdmap epoch': 'e101',
                    'Up / Acting Set': '[7, 10]',
                    'PG State': 'peering → activating',
                    'Authoritative Log': 'merged up to 100\'512',
                  },
                },
                {
                  label: 'Active Degraded + Backfill',
                  status: 'normal',
                  summary: 'osd.7 activates PG 1.a immediately (serving reads/writes with RF=2) while CRUSH selects replacement osd.14 to backfill.',
                  state: {
                    'osdmap epoch': 'e102',
                    'Up / Acting Set': '[7, 10, 14 (backfilling)]',
                    'PG State': 'active+undersized+degraded+recovering',
                    'Client Writes': 'Resumed safely!',
                  },
                },
                {
                  label: 'Recovered (Clean)',
                  status: 'ok',
                  summary: 'osd.14 completes backfill; PG returns to active+clean with 3 healthy rack-separated replicas.',
                  state: {
                    'osdmap epoch': 'e102',
                    'Up / Acting Set': '[7, 10, 14]',
                    'PG State': 'active+clean',
                    'Data Durability': 'Full RF=3 restored',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice what happens if a partitioned <code>osd.3</code> tries to serve a stale client read or accept a
                write while <code>osd.7</code> has taken over at epoch <code>e101</code>: the client or peers carry{' '}
                <code>e101</code> in their RPC headers, immediately exposing that <code>osd.3</code> is behind and
                forcing <code>osd.3</code> to drop stale Primary authority! Conversely, a client still holding{' '}
                <code>e100</code> gets rejected by <code>osd.7</code> or redirected via Monitor epoch update.
              </p>
              <CodeWalkthrough
                title="Auditing Ceph CRUSH Rules, PG Distribution & BlueStore Health"
                filename="ceph-inspect.sh"
                language="bash"
                code={`# 1. Inspect CRUSH tree weights and failure-domain placement for a specific PG
ceph osd tree
ceph pg map 1.a

# 2. Verify BlueStore RocksDB DB/WAL offloading on NVMe and check slow ops
ceph osd metadata osd.3 | jq '{bluestore_bdev_type, bluefs_db_dev_node}'
ceph daemon osd.3 dump_historic_slow_ops`}
                steps={[
                  {
                    title: 'CRUSH Tree & Live PG Mapping',
                    lines: [2, 3],
                    tag: 'Placement Debug',
                    explanation:
                      'ceph pg map 1.a prints the exact Up Set (desired CRUSH output) and Acting Set (currently serving OSDs) plus whether backfill/remapping is underway.',
                  },
                  {
                    title: 'BlueStore NVMe DB/WAL & Slow Ops Forensics',
                    lines: [6, 7],
                    tag: 'Tail Latency',
                    explanation:
                      'dump_historic_slow_ops pinpoints whether a tail-latency spike came from op_commit (RocksDB/NVMe flush), sub_op_apply (slow replica rack), or peering stalls.',
                  },
                ]}
              />
              <Callout kind="pitfall" title="BlueStore RocksDB DB Spillover on Hybrid HDD+NVMe OSDs">
                When sizing an NVMe <code>block.db</code> partition in front of a 16 TB HDD OSD, Ceph allocates RocksDB
                SST levels in powers of 10 (L0/L1 ≈ 30 MB, L2 ≈ 300 MB, L3 ≈ 3 GB, L4 ≈ 30 GB, L5 ≈ 300 GB). Sizing{' '}
                <code>block.db</code> at 15 GB forces L4 compaction to spill onto the slow spinning HDD — causing sudden
                metadata latency cliffs! Always size <code>block.db</code> cleanly to a level boundary (≥ 4% of HDD
                capacity, e.g. 64–128 GB+ or all-NVMe).
              </Callout>
              <CheckQuestion
                prompt="Why did Ceph replace its legacy FileStore OSD backend with BlueStore?"
                options={[
                  { id: 'a', label: 'FileStore could not support network replication over TCP.' },
                  { id: 'b', label: 'FileStore required an external Amazon S3 bucket for every OSD.' },
                  { id: 'c', label: 'FileStore suffered double-journaling (OSD journal + XFS journal) and POSIX directory scaling penalties; BlueStore writes bulk extents directly on raw block devices with RocksDB/BlueFS metadata.' },
                  { id: 'd', label: 'BlueStore stores all user objects inside the Linux kernel page cache without disk writes.' },
                ]}
                correctId="c"
                explanation="Legacy FileStore layered an OSD journal over an XFS filesystem, writing every payload twice and hitting POSIX directory/inode overhead on large PG folders. BlueStore writes raw NVMe/HDD extents once and commits checksummed extent pointers atomically inside RocksDB over BlueFS."
              />
            </>
          ),
        },
      ],
    },
  ],
};
