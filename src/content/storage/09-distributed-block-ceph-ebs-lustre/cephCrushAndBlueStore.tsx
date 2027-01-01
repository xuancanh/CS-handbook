import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function CephObjectToOsdSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Ceph zero-master two-step deterministic mapping from RBD 4 MiB object through Placement Group to CRUSH OSD acting set"
    >
      <defs>
        <marker id="cephStepArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="800" height="178" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="410" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Zero-Master Ceph RADOS Placement: Two Deterministic Math Steps (~500 ns Local CPU, 0 Lookup RPCs)
      </text>

      {/* Step 1 */}
      <rect x="24" y="48" width="174" height="82" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="111" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        1. RBD 4 MiB Object
      </text>
      <text x="111" y="86" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        rbd_data.10a4.000f
      </text>
      <text x="111" y="104" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        4 GiB volume = 1,024 objects
      </text>
      <text x="111" y="119" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        100M+ objects in cluster
      </text>

      <line x1="198" y1="89" x2="220" y2="89" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cephStepArr)" />

      {/* Step 2 */}
      <rect x="222" y="48" width="180" height="82" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="312" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        2. Placement Group (PG)
      </text>
      <text x="312" y="86" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        pg = hash(obj) mod pg_num
      </text>
      <text x="312" y="104" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        → PG 1.a
      </text>
      <text x="312" y="119" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Aggregates 100M objs → ~8K PGs
      </text>

      <line x1="402" y1="89" x2="424" y2="89" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cephStepArr)" />

      {/* Step 3 */}
      <rect x="426" y="48" width="184" height="82" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="518" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        3. CRUSH(osdmap, pg)
      </text>
      <text x="518" y="86" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">
        CRUSH(osdmap, rack_rule, 1.a)
      </text>
      <text x="518" y="104" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Pure local Straw2 tree walk
      </text>
      <text x="518" y="119" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        Uses ~50 KiB cached osdmap
      </text>

      <line x1="610" y1="89" x2="632" y2="89" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cephStepArr)" />

      {/* Step 4 */}
      <rect x="634" y="48" width="162" height="82" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="715" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        4. Acting Set (OSDs)
      </text>
      <text x="715" y="86" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [osd.3★, osd.7, osd.10]
      </text>
      <text x="715" y="104" textAnchor="middle" fontSize="7.4" fill="var(--ok)">
        Client connects straight to
      </text>
      <text x="715" y="119" textAnchor="middle" fontSize="7.4" fill="var(--ok)">
        Primary osd.3 (3 racks!)
      </text>

      <rect x="24" y="142" width="772" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="162" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        No central metadata lookup table! Monitors only broadcast compact osdmap updates when disks join, fail, or change weights.
      </text>
    </svg>
  );
}

function CephCrushAndBlueStoreSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="CRUSH hierarchical failure-domain tree selection versus BlueStore raw block device architecture bypassing XFS double-journaling"
    >
      {/* Left: CRUSH Hierarchy */}
      <rect x="12" y="10" width="388" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="206" y="31" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. CRUSH Hierarchy &amp; Failure-Domain Tree
      </text>

      <rect x="140" y="42" width="132" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="206" y="59" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        root default (12.0 TB)
      </text>

      <line x1="166" y1="68" x2="86" y2="86" stroke="var(--purple)" strokeWidth="1.4" />
      <line x1="206" y1="68" x2="206" y2="86" stroke="var(--purple)" strokeWidth="1.4" />
      <line x1="246" y1="68" x2="326" y2="86" stroke="var(--purple)" strokeWidth="1.4" />

      {[
        { x: 26, r: 'Rack A (4T)', h: 'h1, h2', o: 'osd.3 ★' },
        { x: 146, r: 'Rack B (4T)', h: 'h3, h4', o: 'osd.7 •' },
        { x: 266, r: 'Rack C (4T)', h: 'h5, h6', o: 'osd.10 •' },
      ].map((b) => (
        <g key={b.r}>
          <rect x={b.x} y="88" width="116" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.3" />
          <text x={b.x + 58} y="105" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--purple)">
            {b.r}
          </text>
          <text x={b.x + 58} y="120" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
            Hosts: {b.h}
          </text>
          <text x={b.x + 58} y="136" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {b.o}
          </text>
        </g>
      ))}

      <rect x="26" y="158" width="360" height="46" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="206" y="176" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--purple)">
        Rule: chooseleaf 3 rack (Straw2 score = ln(u) / weight)
      </text>
      <text x="206" y="193" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Adding Rack D moves only O(ΔW/W) PGs—not 80% hash % N thrash!
      </text>

      {/* Right: BlueStore vs FileStore */}
      <rect x="420" y="10" width="388" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="614" y="31" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        2. BlueStore: Bypassing XFS Double-Journaling
      </text>

      <rect x="436" y="45" width="170" height="82" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="521" y="63" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        Legacy FileStore (2008–2016)
      </text>
      <text x="521" y="80" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        1. Write to OSD Journal
      </text>
      <text x="521" y="95" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        2. Write to XFS Journal
      </text>
      <text x="521" y="110" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        3. Write to XFS File (2–4× WA!)
      </text>

      <rect x="622" y="45" width="170" height="82" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="707" y="63" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        BlueStore (Raw Block Device)
      </text>
      <text x="707" y="80" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        • Bulk data: raw NVMe CoW
      </text>
      <text x="707" y="95" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        • Metadata: RocksDB + BlueFS
      </text>
      <text x="707" y="110" textAnchor="middle" fontSize="7.4" fontWeight="650" fill="var(--ok)">
        • Zero XFS / 1× data write!
      </text>

      <rect x="436" y="138" width="356" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="614" y="156" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
        BlueStore Checksums + Inline Compression + Fast OMAP
      </text>
      <text x="614" y="173" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        • Every extent carries CRC32C/xxHash checksums in RocksDB onode
      </text>
      <text x="614" y="189" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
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
    'Dissect how Ceph scales to hundreds of petabytes with zero central block-location lookup bottleneck using deterministic CRUSH Straw2 placement, how BlueStore eliminates XFS double-journaling directly on raw NVMe, and how RADOS peering fences stale OSD epochs.',
  status: 'ready',
  sections: [
    {
      id: 'ceph-crush-and-peering',
      number: '9.2.1',
      title: 'CRUSH Placement, BlueStore Storage & RADOS Peering',
      depth: 'internals',
      summary:
        'Define RADOS, OSDs, Placement Groups, and deterministic CRUSH placement; trace Straw2 failure-domain trees and BlueStore raw NVMe writes; and step through the RADOS peering epoch-fencing state machine.',
      prerequisites: ['Topic 9.1 (Distributed Block Replication)'],
      terms: ['Ceph', 'RADOS', 'OSD', 'CRUSH', 'Straw2', 'Placement Group', 'BlueStore', 'BlueFS', 'peering', 'osdmap'],
      slides: [
        {
          id: 'ceph-rados-pg-crush-primer',
          title: 'First Principles: RADOS, OSDs, Placement Groups & Zero-Master CRUSH',
          subtitle: 'Why Ceph clients never query a central block-location server—and why Placement Groups sit between objects and disks.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'Ceph clients deterministically hash objects into Placement Groups (PGs) and evaluate CRUSH(osdmap, pg_id) locally in ~500 ns—connecting straight to the Primary OSD with zero metadata-server RPCs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CephObjectToOsdSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Core Ceph Vocabulary (RADOS, OSD, PG)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>RADOS:</strong> Ceph’s underlying self-healing object storage engine (<em>Reliable Autonomic Distributed Object Store</em>) powering RBD block devices, CephFS files, and S3 RGW.
                      </li>
                      <li>
                        <strong>OSD (Object Storage Daemon):</strong> One daemon per physical NVMe or HDD drive (e.g. <span className="mono">osd.3</span>), responsible for storing local extents and replicating to peers.
                      </li>
                      <li>
                        <strong>PG (Placement Group):</strong> An aggregation bucket grouping thousands of 4 MiB objects so replication and health state are tracked per PG instead of per individual object.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why Two Steps (Object → PG → OSD)?
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>100M Objects Is Too Granular:</strong> Tracking peering logs and heartbeats for 100M separate 4 MiB RBD objects would explode Monitor RAM and network chatter.
                      </li>
                      <li>
                        <strong>PG Aggregation Sweet Spot:</strong> Hashing 100M objects into ~4K–32K PGs (tuned by <span className="mono">pg_autoscaler</span> to ~100–200 PGs/OSD) makes cluster metadata tiny and uniform.
                      </li>
                      <li>
                        <strong>Zero Central Lookup Table:</strong> Every client caches the tiny (~50 KiB) <span className="mono">osdmap</span> and computes <span className="mono">CRUSH(osdmap, pg_id)</span> locally in ~500 ns!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In a traditional SAN or metadata-server filesystem, every random 4 KiB read requires either consulting a
                central extent directory or caching block-location tables that go stale during rebalance. Walk through the
                4-stage Ceph diagram above:
              </p>
              <ol>
                <li>
                  A 4 GiB RBD virtual disk is striped into 1,024 objects of 4 MiB each (e.g.,{' '}
                  <code>rbd_data.10a4.000f</code>).
                </li>
                <li>
                  The client hashes that object name modulo <code>pg_num</code> to pick a{' '}
                  <strong>Placement Group</strong> (<code>1.a</code>).
                </li>
                <li>
                  Using only the compact cluster topology map (<code>osdmap</code>) cached from the Paxos Monitors, the
                  client runs the deterministic <code>CRUSH</code> function locally on its own CPU—getting back the exact
                  ordered Acting Set <code>[osd.3, osd.7, osd.10]</code> and connecting directly to Primary{' '}
                  <code>osd.3</code>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'crush-and-bluestore-overview',
          title: 'CRUSH Failure-Domain Trees, Straw2 Rebalance & BlueStore Raw NVMe',
          subtitle: 'How Straw2 keeps data movement proportional to weight changes, and how BlueStore eliminates XFS double-journaling.',
          tag: 'Internals',
          fragments: 2,
          takeaway:
            'CRUSH Straw2 traverses root → rack → host → osd trees to guarantee physical fault isolation with minimal O(ΔW/W) movement; BlueStore writes bulk extents directly to raw block devices with RocksDB/BlueFS metadata.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CephCrushAndBlueStoreSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      CRUSH Rules &amp; Straw2 Weight Rebalance
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Topology Rules:</strong> A rule like <span className="mono">chooseleaf 3 rack</span> walks <span className="mono">root → rack → host → osd</span>, guaranteeing all 3 replicas land in 3 distinct physical racks (surviving a full top-of-rack switch or PDU outage).
                      </li>
                      <li>
                        <strong>Straw2 Algorithm:</strong> Evaluates <span className="mono">ln(hash(pg, item)) / weight</span> at each bucket level. Doubling Rack A’s drive capacity or adding Rack D moves only proportional <span className="mono">O(ΔW/W)</span> PGs—unlike <span className="mono">hash % N</span>, which reshuffles 75–90% of data!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      BlueStore: Raw NVMe + RocksDB + BlueFS
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Goodbye XFS Double-Journal:</strong> Legacy <em>FileStore</em> wrote data to an OSD journal, then to XFS’s journal, then to XFS files (2–4× write amplification). <strong>BlueStore</strong> owns the raw block device directly via <span className="mono">libaio</span>/<span className="mono">io_uring</span> (or SPDK).
                      </li>
                      <li>
                        <strong>Atomic Transaction:</strong> Bulk aligned blocks write once to raw NVMe extents; RocksDB atomically commits the <span className="mono">onode</span> extent pointer + CRC32C checksum over <strong>BlueFS</strong> (a tiny append-only filesystem for RocksDB <span className="mono">.sst</span> files, optionally placed on fast NVMe <span className="mono">block.db</span>).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Examine both halves of the diagram: on the left, CRUSH enforces physical blast-radius isolation by
                descending the cluster hierarchy (<code>root → rack → host → osd</code>); on the right, BlueStore
                removes an entire legacy Linux POSIX filesystem (XFS) from inside every OSD!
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
                <code>block.db</code> at 15 GB forces L4 compaction to spill onto the slow spinning HDD—causing sudden
                metadata latency cliffs! Always size <code>block.db</code> cleanly to a level boundary (≥ 4% of HDD
                capacity, e.g. 64–128 GB+ or all-NVMe).
              </Callout>
            </>
          ),
        },
        {
          id: 'rados-peering-statemachine',
          title: 'RADOS Peering & Epoch Fencing During OSD Failure',
          subtitle: 'How Ceph guarantees linearizability when a Primary OSD crashes or partitions without split-brain corruption.',
          tag: 'State Machine',
          takeaway:
            'Whenever an OSD fails, Ceph Monitors bump the osdmap epoch; the new PG Primary pauses I/O for a Peering handshake across prior Acting Sets to recover every acknowledged write and fence stale primaries.',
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
                Step through all 5 states in the <code>StateTrace</code> above. <strong>Peering</strong> is Ceph’s
                distributed agreement protocol for a single PG: before a newly promoted Primary (<code>osd.7</code>) can
                serve any read or write, it briefly pauses PG I/O and contacts surviving replicas (and any OSDs from
                prior intervals that might hold the newest acknowledged <code>pg_log</code> entry) to ensure zero
                acknowledged writes are ever lost or overwritten.
              </p>
              <p>
                <strong>How Epoch Fencing stops split-brain:</strong> Suppose <code>osd.3</code> wasn’t dead—just
                network-partitioned—and wakes up trying to serve stale reads or writes under <code>e100</code>. Both
                clients and peer OSDs stamp their current <code>osdmap</code> epoch (<code>e101</code>) on every RPC
                header. The instant <code>osd.3</code> receives any message carrying <code>e101</code> (or any peer
                rejects its <code>e100</code> heartbeat), <code>osd.3</code> learns it was fenced and immediately drops
                Primary authority! Conversely, a client still caching <code>e100</code> gets rejected by{' '}
                <code>osd.7</code> and fetches <code>e101</code> from the Monitor Paxos quorum.
              </p>
            </>
          ),
        },
        {
          id: 'check-ceph-crush-bluestore-peering',
          title: 'Retrieval Check: CRUSH, BlueStore & RADOS Epoch Fencing',
          subtitle: 'Verify how Ceph prevents split-brain writes during partitions and avoids POSIX double-journaling.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Ceph cluster runs 3× rack-replicated BlueStore OSDs. During a brief top-of-rack switch hiccup, Primary osd.3 is partitioned for 25 seconds. The Paxos Monitors bump osdmap from epoch e100 to e101 and promote osd.7 as the new Primary for PG 1.a. When the link recovers, osd.3 still believes it is Primary at e100 and a stale client tries to write to osd.3."
              prompt="How does Ceph prevent split-brain writes and keep BlueStore overhead low during recovery?"
              options={[
                {
                  id: 'a',
                  label: 'Clients and peer OSDs carry osdmap epoch headers (e101); osd.3 sees e101 and fences itself, while osd.7 completes a Peering pg_log handshake before serving new writes—and BlueStore stores extents directly on raw block devices without XFS double-journaling.',
                  detail: 'Epoch-stamped RPCs fence stale Primaries and Peering reconciles pg_log before activation',
                },
                {
                  id: 'b',
                  label: 'Ceph runs a global 2-Phase Commit across all 100M objects before osd.7 can activate.',
                  detail: 'Every object in the cluster locks globally during recovery',
                },
                {
                  id: 'c',
                  label: 'osd.3 keeps accepting writes at e100 and merges conflicting 4 KiB blocks later via last-write-wins wall-clock timestamps.',
                  detail: 'RADOS uses asynchronous eventual consistency for RBD block volumes',
                },
                {
                  id: 'd',
                  label: 'BlueStore formats an XFS filesystem inside every Placement Group to lock inodes via POSIX flock().',
                  detail: 'POSIX file locks prevent split-brain across network partitions',
                },
              ]}
              correctId="a"
              explanation="Ceph uses Monitor-issued osdmap epochs (e101 > e100) to fence stale Primaries immediately, runs a per-PG Peering handshake across prior Acting Sets to reconcile pg_log before activating I/O, and relies on BlueStore's raw block allocation + RocksDB/BlueFS metadata (not XFS) to eliminate double-journaling."
            />
          ),
          notes: (
            <p>
              Notice how the three pillars of Ceph work together: <strong>CRUSH</strong> eliminates central metadata
              lookups, <strong>RADOS Peering + Epoch Fencing</strong> provides linearizable single-PG failover without
              per-op Raft consensus overhead, and <strong>BlueStore</strong> gives each OSD clean raw-NVMe performance
              with end-to-end CRC32C checksums.
            </p>
          ),
        },
      ],
    },
  ],
};
