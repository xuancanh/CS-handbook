import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

function StorageTriadSvg() {
  const cols = [
    {
      x: 20,
      title: '1. Block Storage',
      sub: 'EBS · Persistent Disk · NVMe',
      lines: [
        'Fixed 512 B / 4 KiB LBA array',
        'In-place mutable read/write(lba)',
        'Requires guest filesystem (ext4/XFS)',
        'Sub-ms latency · Single-AZ attach',
      ],
      tone: 'accent' as const,
    },
    {
      x: 292,
      title: '2. Object Storage',
      sub: 'Amazon S3 · Google Cloud Storage',
      lines: [
        'Flat Bucket + Key + Metadata',
        'Immutable whole-object HTTP PUT/GET',
        'No kernel mount · Erasure coded',
        '11-nines durability · Multi-AZ',
      ],
      tone: 'ok' as const,
    },
    {
      x: 564,
      title: '3. Distributed POSIX File',
      sub: 'Amazon EFS · FSx for Lustre',
      lines: [
        'Hierarchical inode + dentry tree',
        'Shared multi-node NFSv4 / Lustre',
        'Atomic rename(), flock(), stat()',
        'Metadata Server (MDS) coherence',
      ],
      tone: 'purple' as const,
    },
  ];

  const toneMap = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
  };

  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of the three cloud storage interfaces: Block Storage (fixed-size LBA array), Object Storage (flat key-value HTTP blobs), and Distributed POSIX File Systems (hierarchical inode trees)"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The Cloud Storage Triad: Interface Contract Determines Scaling, Consistency &amp; Latency
      </text>

      {cols.map((col) => {
        const tm = toneMap[col.tone];
        const mid = col.x + 128;
        return (
          <g key={col.title}>
            <rect
              x={col.x}
              y="44"
              width="256"
              height="152"
              rx="8"
              fill={tm.fill}
              stroke={tm.stroke}
              strokeWidth="1.6"
            />
            <text x={mid} y="66" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
              {col.title}
            </text>
            <text
              x={mid}
              y="84"
              textAnchor="middle"
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={tm.text}
            >
              {col.sub}
            </text>
            {col.lines.map((ln, idx) => (
              <text
                key={ln}
                x={mid}
                y={109 + idx * 20}
                textAnchor="middle"
                fontSize="9.5"
                fill="var(--text-secondary)"
              >
                • {ln}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function EbsNitroReplicationSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of local ephemeral instance NVMe SSD attached to the host PCIe bus versus network-attached EBS block storage offloaded through the AWS Nitro EBS card and replicated synchronously across storage servers in one Availability Zone"
    >
      <defs>
        <marker id="blk-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="blk-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="blk-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Local Ephemeral Instance Store */}
      <rect
        x="10"
        y="10"
        width="310"
        height="222"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--warn)"
        strokeWidth="1.6"
      />
      <text x="24" y="32" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        A. Local Ephemeral NVMe Instance Store
      </text>
      <text x="24" y="48" fontSize="9.4" fill="var(--text-muted)">
        Physically soldered/cabled to one compute host
      </text>

      <rect x="28" y="64" width="274" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="165" y="84" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Tenant VM (/dev/nvme0n1)
      </text>
      <text x="165" y="99" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        ~80 us latency · Millions of IOPS
      </text>

      <line x1="165" y1="108" x2="165" y2="128" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#blk-arr-warn)" />

      <rect x="28" y="132" width="274" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="165" y="152" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Host Local PCIe NVMe SSD (Zero Mirror)
      </text>
      <text x="165" y="168" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hardware AES-XTS key wiped on VM stop
      </text>

      <rect x="28" y="188" width="274" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="165" y="208" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Host SSD or power loss = PERMANENT DATA LOSS
      </text>

      {/* Right: Network-Attached Replicated Block (EBS / PD) */}
      <rect
        x="334"
        y="10"
        width="496"
        height="222"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="350" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Network-Attached Replicated Block Storage (EBS / Persistent Disk)
      </text>
      <text x="350" y="48" fontSize="9.4" fill="var(--text-muted)">
        Pinned to 1 Availability Zone (AZ-a): survives compute host failure &amp; VM stop/start
      </text>

      <rect x="350" y="64" width="132" height="66" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="416" y="85" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Tenant VM
      </text>
      <text x="416" y="102" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        /dev/nvme1n1
      </text>
      <text x="416" y="118" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Sees local PCIe NVMe
      </text>

      <line x1="482" y1="97" x2="508" y2="97" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#blk-arr-accent)" />

      <rect x="512" y="64" width="134" height="66" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="579" y="85" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Nitro EBS Card
      </text>
      <text x="579" y="102" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        NVMe -&gt; SRD
      </text>
      <text x="579" y="118" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Encrypt + replicate
      </text>

      <line x1="646" y1="84" x2="670" y2="76" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#blk-arr-ok)" />
      <line x1="646" y1="110" x2="670" y2="122" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#blk-arr-ok)" />

      <rect x="674" y="56" width="144" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="746" y="73" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Storage Server A
      </text>
      <text x="746" y="88" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        AZ-a Rack 1 (Primary)
      </text>

      <rect x="674" y="104" width="144" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="746" y="121" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Storage Server B
      </text>
      <text x="746" y="136" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        AZ-a Rack 2 (Sync ACK)
      </text>

      <rect x="350" y="156" width="466" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="583" y="177" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Write ACK only after BOTH rack-isolated AZ-a replicas persist the 4 KiB block
      </text>
      <text x="583" y="195" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        EBS (gp3/io2): 1-AZ (~0.25-0.6 ms) · Regional PD: 2-AZ sync (~1-2 ms)
      </text>
      <text x="583" y="210" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        VM crash reattaches in seconds; cross-AZ failover needs Snapshot or Regional PD
      </text>
    </svg>
  );
}

function CowSnapshotTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Copy-on-Write incremental EBS snapshots storing only modified blocks in S3 while sharing unmodified chunks across Snapshot 1 and Snapshot 2"
    >
      <defs>
        <marker id="cow-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cow-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="214"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="24" y="30" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Copy-on-Write (CoW) Incremental Snapshots in Amazon Simple Storage Service (S3)
      </text>

      {/* Left: Live EBS Volume Timeline */}
      <rect x="24" y="48" width="230" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="139" y="68" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Live EBS Volume @ t₁ (10 GiB used)
      </text>
      <text x="139" y="88" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        [ B0 ] [ B1 ] [ B2 ] [ B3 ]
      </text>
      <text x="139" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        100 GiB provisioned; 90 GiB sparse
      </text>

      <rect x="24" y="134" width="230" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="139" y="154" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Live EBS Volume @ t₂ (B2 updated)
      </text>
      <text x="139" y="174" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        [ B0 ] [ B1 ] [ B2&apos; ] [ B3 ]
      </text>
      <text x="139" y="192" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Only B2 changed (4 GiB dirty)
      </text>

      <line x1="254" y1="84" x2="310" y2="84" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cow-arr-accent)" />
      <line x1="254" y1="170" x2="310" y2="170" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cow-arr-ok)" />

      {/* Center: S3 Snapshot Manifests */}
      <rect x="314" y="48" width="228" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="428" y="68" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Snap 1 Manifest (10 GiB billed)
      </text>
      <text x="428" y="88" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        pts -&gt; S3(B0, B1, B2, B3)
      </text>
      <text x="428" y="106" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Skips unwritten zero blocks
      </text>

      <rect x="314" y="134" width="228" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="428" y="154" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Snap 2 Manifest (+4 GiB billed)
      </text>
      <text x="428" y="174" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        pts -&gt; S3(B0, B1, B2&apos;, B3)
      </text>
      <text x="428" y="192" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Deleting Snap 1 keeps B0,B1,B3!
      </text>

      {/* Right: S3 Immutable Chunk Store */}
      <rect x="572" y="48" width="244" height="158" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="694" y="70" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--purple)">
        S3 Multi-AZ Compressed Chunks
      </text>
      <text x="694" y="92" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Chunk B0, B1, B3 (refcount = 2)
      </text>
      <text x="694" y="112" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Chunk B2 (refcount = 1, Snap 1)
      </text>
      <text x="694" y="132" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Chunk B2&apos; (refcount = 1, Snap 2)
      </text>
      <text x="694" y="160" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Restoring creates volume immediately;
      </text>
      <text x="694" y="176" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        reads pull S3 chunks lazily unless
      </text>
      <text x="694" y="192" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--purple)">
        Fast Snapshot Restore (FSR) pre-warms
      </text>
    </svg>
  );
}

export const blockStorageAndSnapshotsTopic: Topic = {
  id: 'block-storage-and-snapshots',
  number: '3.1',
  title: 'Block Storage: Replicated NVMe, IOPS/Throughput & CoW Snapshots',
  summary:
    'Start from fixed-size Logical Block Addresses (LBAs) and the cloud storage triad, contrast local ephemeral NVMe against Nitro-replicated Elastic Block Store (EBS) / Persistent Disk (PD), derive IOPS vs. MiB/s throughput and queue-depth bounds, trace gp2 burst credit exhaustion, and inspect Copy-on-Write (CoW) incremental snapshots.',
  status: 'ready',
  sections: [
    {
      id: 'block-abstraction-local-vs-network-nvme',
      number: '3.1.1',
      title: 'The Block Abstraction: Local Ephemeral NVMe vs. Network-Attached Block Storage',
      depth: 'concept',
      summary:
        'Contrast fixed-size Logical Block Address (LBA) arrays against object blobs and POSIX files, then trace how AWS Nitro presents network-replicated EBS storage as local PCIe Non-Volatile Memory Express (NVMe) namespaces.',
      prerequisites: [
        'Chapter 1 (Regions & Availability Zones)',
        'Chapter 2 (AWS Nitro PCIe EBS offload & Scalable Reliable Datagram)',
      ],
      terms: [
        'Logical Block Address (LBA)',
        'Non-Volatile Memory Express (NVMe)',
        'Elastic Block Store (EBS)',
        'Availability Zone (AZ) Pinning',
      ],
      slides: [
        {
          id: 'lba-abstraction-and-storage-triad',
          title: 'First Principles: The Cloud Storage Triad & Logical Block Addresses (LBAs)',
          subtitle:
            'How fixed-block arrays, flat HTTP object keys, and shared POSIX directory trees trade mutability for scale',
          tag: 'Concept · Storage First Principles',
          fragments: 2,
          takeaway:
            'Block storage exposes a flat array of fixed 512 B / 4 KiB mutable Logical Block Addresses (LBAs) with zero built-in metadata tree—letting databases and guest filesystems own every byte update.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.9rem', borderColor: 'var(--border-strong)' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.4rem' }}>
                  Zero-Jargon Vocabulary Primer (Read Before Comparing Tiers)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                    gap: '0.35rem 0.9rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.4,
                  }}
                >
                  <div>
                    <strong>LBA (Logical Block Address):</strong> Integer index of a fixed 512 B or 4 KiB disk sector.
                  </div>
                  <div>
                    <strong>NVMe (Non-Volatile Memory Express):</strong> High-speed PCIe protocol for talking to flash SSDs.
                  </div>
                  <div>
                    <strong>EBS (Elastic Block Store):</strong> AWS’s network-attached, replicated virtual hard drive.
                  </div>
                  <div>
                    <strong>S3 (Simple Storage Service):</strong> AWS’s HTTP key-value blob store for immutable objects.
                  </div>
                  <div>
                    <strong>EFS (Elastic File System):</strong> AWS’s shared multi-node network filesystem (NFSv4).
                  </div>
                  <div>
                    <strong>POSIX (Portable OS Interface):</strong> Standard Unix file API (<code>open</code>, <code>stat</code>, <code>rename</code>, <code>flock</code>).
                  </div>
                  <div>
                    <strong>WAL (Write-Ahead Log):</strong> Append-only database log flushed before modifying data pages.
                  </div>
                  <div>
                    <strong>AZ (Availability Zone):</strong> Fault-isolated datacenter cluster (own power/cooling) inside a Region.
                  </div>
                </div>
              </div>
              <StorageTriadSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      Why Databases Need Block (Non-Volatile Memory Express [NVMe])
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      PostgreSQL, MySQL, and RocksDB mutate <strong>8 KiB / 16 KiB</strong> B-tree pages and{' '}
                      <strong>Write-Ahead Logs (WALs)</strong> in place via <code>pwrite()</code> +{' '}
                      <code>fdatasync()</code>. Object stores force rewriting the entire multi-megabyte blob over{' '}
                      <strong>Hypertext Transfer Protocol (HTTP)</strong>, whereas a raw <strong>LBA</strong> device lets
                      the guest <strong>Operating System (OS)</strong> mount <code>ext4</code> or <code>XFS</code> and
                      overwrite single 4 KiB sectors in sub-millisecond time.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Interface Tradeoff: Mutability vs. Shareability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because a block volume has no shared lock manager or directory server, standard{' '}
                      <strong>ext4/XFS</strong> mounts are <strong>single-writer (ReadWriteOnce)</strong>: attaching the
                      same block device read-write to two Virtual Machines (VMs) without a cluster filesystem corrupts
                      in-memory page caches immediately.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the vocabulary primer and the three columns of the diagram above before diving into AWS
                service names—every cloud storage tradeoff flows directly from the <strong>interface contract</strong>:
              </p>
              <ul>
                <li>
                  <strong>1. Block Storage (Mutable LBA Array):</strong> To the operating system, an EBS or Persistent
                  Disk volume looks like a raw array of fixed <code>512 B</code> or <code>4 KiB</code> sectors addressed
                  by integer offset <code>LBA × 4096 B</code>. Because the storage backend tracks zero filenames,
                  permissions, or directory locks, databases can overwrite individual 8–16 KiB pages and flush WAL
                  records in sub-millisecond time.
                </li>
                <li>
                  <strong>2. Object Storage (Immutable Key-Value Blobs):</strong> S3 and Google Cloud Storage throw away
                  in-place sector mutation and kernel filesystem mounts. Clients send whole-object HTTP{' '}
                  <code>PUT</code> and <code>GET</code> requests keyed by string names. Eliminating byte-level locking
                  lets cloud providers shard keys horizontally to exabyte scale across multiple Availability Zones.
                </li>
                <li>
                  <strong>3. Distributed POSIX File (Shared Directory Tree):</strong> EFS and FSx for Lustre preserve the
                  familiar hierarchical folder tree (<code>inodes</code>, <code>dentries</code>, atomic{' '}
                  <code>rename()</code>, and byte-range <code>flock()</code>) across many compute nodes simultaneously,
                  at the cost of running a distributed <strong>Metadata Server (MDS)</strong> to keep all clients
                  coherent.
                </li>
              </ul>
              <p>
                Keep the two bottom fragments in mind as the organizing rule of Chapter 3: <em>mutability</em> (Block)
                and <em>multi-writer shareability</em> (Object/File) are fundamental engineering opposites unless you add
                an explicit coordination layer.
              </p>
            </>
          ),
          terms: ['Logical Block Address (LBA)', 'Non-Volatile Memory Express (NVMe)'],
          references: [
            {
              label: 'NVM Express Base Specification (Revision 2.0)',
              authors: 'NVM Express Workgroup',
              venue: 'NVM Express Inc.',
              year: 2021,
            },
          ],
        },
        {
          id: 'local-instance-nvme-vs-ebs-pd',
          title: 'Local Ephemeral NVMe vs. Network-Attached Replicated Block (EBS / Persistent Disk)',
          subtitle:
            'How Nitro offloads network replication into a virtual NVMe drive pinned to one Availability Zone for survival',
          tag: 'Concept · Block Placement & Durability',
          fragments: 2,
          takeaway:
            'Local NVMe SSDs give ~80 us latency but die with the host; Nitro EBS/PD trades ~0.25-0.6 ms network replication inside one AZ for host-failure survival and instant VM reattachment.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EbsNitroReplicationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Local Ephemeral NVMe: Speed vs. Blast Radius
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Local instance-store NVMe drives sit directly on the server motherboard via{' '}
                      <strong>Direct Memory Access (DMA)</strong>—delivering <strong>~80 microseconds</strong> latency
                      and millions of <strong>Input/Output Operations Per Second (IOPS)</strong>, ideal for scratch
                      shuffle or distributed caches (Redis/Cassandra). Stopping the VM or losing the host motherboard
                      erases the volume permanently.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      AZ Pinning &amp; Why EBS Beats Traditional SANs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The <strong>Nitro Card for EBS</strong> presents a standard <code>/dev/nvme*n1</code> PCIe target
                      to the guest kernel, transparently translating block writes into multi-path{' '}
                      <strong>Scalable Reliable Datagram (SRD)</strong> RPCs—AWS’s hardware-offloaded transport that
                      achieves <strong>Remote Direct Memory Access (RDMA)</strong>-grade low tail latency over standard
                      Ethernet without TCP head-of-line blocking—across two rack-isolated AZ storage servers. Because
                      synchronous mirroring stays inside one <strong>Availability Zone (AZ)</strong> to preserve
                      sub-millisecond latency, standard EBS volumes cannot attach across AZs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace both halves of the diagram above from top to bottom:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Local Ephemeral NVMe):</strong> Your VM talks directly to a physical PCIe NVMe SSD
                  cabled to that specific host motherboard (~80 us latency). Because there is zero network mirror and the
                  drive’s hardware AES-XTS encryption key is wiped on instance stop, any host SSD or power failure causes
                  permanent data loss.
                </li>
                <li>
                  <strong>Panel B (Nitro Replicated EBS / Persistent Disk):</strong> Your VM still sees a normal local
                  NVMe block device (<code>/dev/nvme1n1</code>), so no special driver is required inside Linux. Under the
                  hood, the dedicated <strong>Nitro EBS Card</strong> intercepts every 4 KiB write, encrypts it, and
                  sprays it over multipath <strong>SRD</strong> (providing RDMA-like kernel-bypass speed without
                  InfiniBand) to <em>both</em> Storage Server A and Storage Server B on isolated racks before returning
                  the write ACK.
                </li>
                <li>
                  <strong>Zonal vs. Regional Block:</strong> Standard zonal block (AWS EBS <code>gp3</code>/
                  <code>io2</code>, GCP Zonal PD) replicates synchronously within <em>one</em> AZ (~0.25–0.6 ms).
                  Regional synchronous block (GCP Regional PD) replicates across <em>two</em> AZs (~1–2 ms extra RTT)
                  for automatic AZ-failover continuity.
                </li>
              </ul>
              <Callout kind="production" title="AWS io2 Block Express vs. gp3 Durability">
                Standard <code>gp3</code> volumes offer <code>99.8%–99.9%</code> annual durability (~0.1–0.2% Annual
                Failure Rate, or AFR), whereas <code>io2 Block Express</code> uses multi-rack erasure/mirror striping to
                hit <code>99.999%</code> durability (5 nines)—a 100× reduction in volume-loss risk for tier-1 databases.
              </Callout>
            </>
          ),
          terms: ['Elastic Block Store (EBS)', 'Availability Zone (AZ) Pinning'],
          references: [
            {
              label: 'A Cloud-Optimized Transport Protocol for Elastic and Scalable HPC (SRD)',
              authors: 'Shalev, L., Ayoub, H., Bshara, N., & Sabbag, E.',
              venue: 'IEEE Micro',
              year: 2020,
            },
          ],
        },
        {
          id: 'check-block-local-vs-ebs-az',
          title: 'Diagnostic Check: Local NVMe vs. EBS & Availability Zone Pinning',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'Stateful pods running on standard EBS are pinned to the volume’s Availability Zone; surviving a compute host crash works in-AZ, while surviving an AZ outage requires snapshots or application-level replication.',
          visual: (
            <CheckQuestion
              scenario="A team runs a single-node PostgreSQL stateful pod on Kubernetes using a local ephemeral NVMe instance store for speed. After a hypervisor host reboot, the pod restarts on a healthy node in the same AZ—and the database directory is completely empty. They propose switching to EBS gp3, AND configuring the Kubernetes Cluster Autoscaler to fail over the pod across AZ-a, AZ-b, and AZ-c using that same single EBS volume."
              prompt="Which outcome will they observe after migrating to a single standard EBS gp3 volume?"
              options={[
                {
                  id: 'a',
                  label: 'Host crashes in AZ-a recover cleanly, but cross-AZ failover fails because EBS is AZ-pinned',
                  detail: 'EBS survives compute host replacement inside AZ-a, yet AZ-b/AZ-c nodes cannot mount an AZ-a volume.',
                },
                {
                  id: 'b',
                  label: 'Both host crashes and cross-AZ failover succeed automatically over the Nitro SRD fabric',
                  detail: 'The Nitro EBS card transparently mounts any AZ-a volume on AZ-b instances in under 1 second.',
                },
                {
                  id: 'c',
                  label: 'The EBS gp3 volume delivers lower latency (~80 us) than the local NVMe instance store',
                  detail: 'Network-attached SRD bypasses PCIe DMA entirely to beat motherboard-attached SSDs.',
                },
                {
                  id: 'd',
                  label: 'Stopping the instance still erases EBS gp3 unless Fast Snapshot Restore (FSR) is enabled',
                  detail: 'EBS gp3 encryption keys live in volatile host memory and are wiped on instance stop.',
                },
              ]}
              correctId="a"
              explanation="Switching from local ephemeral NVMe to EBS gp3 solves compute-host loss: because EBS persists data on rack-isolated storage servers in AZ-a, a replacement node in AZ-a reattaches /dev/nvme1n1 with all data intact. However, standard EBS volumes are strictly pinned to one AZ—a pod scheduled in AZ-b or AZ-c cannot attach an AZ-a EBS volume (to survive an AZ outage, use multi-AZ database replication like Patroni/RDS Multi-AZ or restore from S3 snapshots)."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why option <strong>(a)</strong> holds and why each distractor fails:
              </p>
              <ul>
                <li>
                  <strong>Why (a) is correct:</strong> Standard EBS volumes store synchronous replicas on rack-isolated
                  storage servers inside a <em>single</em> Availability Zone (<code>AZ-a</code>). If the compute
                  hypervisor dies, AWS detaches the logical NVMe target and reattaches it to a replacement host inside{' '}
                  <code>AZ-a</code> with all committed PostgreSQL WAL and table pages intact. However, a Pod scheduled
                  onto a node in <code>AZ-b</code> or <code>AZ-c</code> cannot mount an <code>AZ-a</code> volume, so
                  cross-AZ failover stalls in <code>ContainerCreating</code>.
                </li>
                <li>
                  <strong>Why (b) fails:</strong> Nitro SRD replication only operates between storage servers inside the
                  same AZ to preserve sub-millisecond write latency; cross-AZ attachment is unsupported for standard EBS.
                </li>
                <li>
                  <strong>Why (c) fails:</strong> Network-attached EBS pays Nitro encapsulation and two-replica SRD
                  round-trip overhead (~0.25–0.6 ms), which cannot beat a physical PCIe NVMe SSD soldered to the host
                  motherboard (~80 us via local DMA).
                </li>
                <li>
                  <strong>Why (d) fails:</strong> Wiping hardware encryption keys on instance stop is the failure mode of
                  local ephemeral NVMe instance stores, not EBS. EBS persists independently of VM stop/start; Fast
                  Snapshot Restore (FSR) only pre-warms volumes newly restored from S3 snapshots.
                </li>
              </ul>
              <p>
                In Kubernetes, this AZ-pinning invariant is why <code>StorageClass</code> manifests set{' '}
                <code>volumeBindingMode: WaitForFirstConsumer</code>: Kubernetes waits until the scheduler picks a
                Pod’s AZ before provisioning the EBS PersistentVolume, guaranteeing the Pod and volume land in the same
                AZ (and true cross-AZ PostgreSQL HA uses streaming replication via Patroni/CloudNativePG or RDS
                Multi-AZ).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'iops-throughput-burst-and-cow-snapshots',
      number: '3.1.2',
      title: 'IOPS vs. MB/s Throughput, Burst Token Buckets & CoW Incremental Snapshots',
      depth: 'mechanism',
      summary:
        'Derive exact Input/Output Operations Per Second (IOPS), Mebibytes per second (MiB/s) throughput, and Queue Depth (QD) bounds, trace gp2 burst credit exhaustion, and examine Copy-on-Write (CoW) incremental snapshots and lazy hydration.',
      prerequisites: ['Section 3.1.1 (Block Storage & Nitro EBS Replication)'],
      terms: [
        'Input/Output Operations Per Second (IOPS)',
        'Queue Depth (QD)',
        'Burst Credit Token Bucket',
        'Copy-on-Write (CoW) Snapshot',
        'Lazy Hydration',
      ],
      slides: [
        {
          id: 'iops-vs-throughput-math',
          title: 'Sizing Block Performance: IOPS, Throughput (MiB/s), I/O Size & Queue Depth',
          subtitle:
            'Why 256 KiB I/O accounting splits large writes and why Queue Depth = 1 stalls even the fastest block volume',
          tag: 'Mechanism · Performance Math',
          fragments: 0,
          takeaway:
            'Effective throughput is bounded by min(IOPS_cap × IO_size, Volume_MiB_cap, Instance_EBS_cap), while achieved IOPS cannot exceed Queue_Depth / Latency (Little’s Law).',
          visual: (
            <Derivation
              title="Block Storage Performance Bounds: IOPS (I/O Ops/sec), Queue Depth & Decoupled gp3"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Throughput = IOPS × I/O Block Size (with 256 KiB Accounting Cap)',
                  tex: '\\text{Throughput}_{\\text{MiB/s}} = \\text{IOPS}_{\\text{app}} \\times S_{\\text{IO}}, \\quad \\text{EBS\\_IOPS}_{\\text{billed}} = \\left\\lceil \\frac{S_{\\text{IO}}}{256\\text{ KiB}} \\right\\rceil \\times \\text{IOPS}_{\\text{app}}',
                  note: 'Input/Output Operations Per Second (IOPS) counts discrete requests up to 256 KiB: a 16 KiB random write counts as 1 EBS I/O, while a 1 MiB sequential write splits into 4 × 256 KiB EBS I/Os! Thus 3,000 gp3 IOPS at 16 KiB = 46.9 MiB/s, whereas 500 × 256 KiB IOPS hits the 125 MiB/s gp3 baseline throughput ceiling.',
                },
                {
                  label: 'Little’s Law Latency Wall (Why Single-Threaded I/O Stalls)',
                  tex: '\\text{IOPS}_{\\text{achieved}} = \\frac{\\text{Queue Depth (QD)}}{L_{\\text{avg}}} \\xrightarrow{\\text{QD}=1,\\; L=0.5\\text{ ms}} \\frac{1}{0.0005\\text{ s}} = 2{,}000\\text{ IOPS max}',
                  note: 'Even on a 64,000-IOPS io2 Block Express volume, a single synchronous writer (QD=1, L=0.5 ms) physically cannot exceed 2,000 IOPS. You need concurrent threads or io_uring/libaio (QD >= 16-32) to saturate high-IOPS volumes.',
                },
                {
                  label: 'Three-Way Bottleneck Envelope (Volume vs. Instance EBS Pipe)',
                  tex: 'R_{\\text{actual}} = \\min\\Big(\\text{IOPS}_{\\text{vol}} \\cdot S_{\\text{IO}},\\; \\text{BW}_{\\text{vol}},\\; \\text{BW}_{\\text{EC2\\_instance}}\\Big)',
                  note: 'An Elastic Compute Cloud (EC2) m6i.large instance caps total EBS burst bandwidth at ~1,250 MiB/s (and ~225 MiB/s sustained)—attaching three 1,000 MiB/s gp3 volumes still stalls at the EC2 instance Nitro EBS pipe!',
                },
                {
                  label: 'gp2 Coupled Scaling vs. gp3 Decoupled Provisioning',
                  tex: '\\text{gp2: } \\text{IOPS}_{\\text{base}} = \\max(100,\\; 3 \\times \\text{GiB}) \\quad \\text{vs.} \\quad \\text{gp3: } 3{,}000\\text{ IOPS} + 125\\text{ MiB/s base (any GiB)}',
                  note: 'On gp2, getting 3,000 guaranteed baseline IOPS forced over-allocating 1,000 GiB of disk; gp3 decouples capacity ($0.08/GB) from IOPS (up to 16,000) and throughput (up to 1,000 MiB/s).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Reveal each step of the derivation above in order to build a complete mental model of block sizing:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (256 KiB I/O Accounting):</strong> Cloud block devices count every operation up to{' '}
                  <code>256 KiB</code> as 1 I/O. Small random database writes (<code>4–16 KiB</code>) hit the{' '}
                  <strong>IOPS ceiling</strong> long before bandwidth saturates, whereas analytical scans or WAL
                  compaction issuing <code>256 KiB–1 MiB</code> sequential operations hit the{' '}
                  <strong>MiB/s throughput ceiling</strong> first.
                </li>
                <li>
                  <strong>Step 2 (Little’s Law &amp; Queue Depth):</strong> Running{' '}
                  <code>dd if=/dev/zero of=/mnt/ebs bs=4k oflag=direct</code> only keeps <code>QD = 1</code> operation
                  in flight at a time—measuring round-trip latency (<code>1 / 0.0005 s = 2,000 IOPS</code>), not volume
                  capacity. Always benchmark with <code>fio --ioengine=libaio --iodepth=32</code> to saturate provisioned
                  IOPS.
                </li>
                <li>
                  <strong>Step 3 &amp; 4 (Envelope &amp; Decoupling):</strong> Actual speed is clamped by the tightest of
                  three limits—volume IOPS, volume MiB/s, or the EC2 instance’s Nitro EBS pipe—and switching from{' '}
                  <code>gp2</code> to <code>gp3</code> lets you buy <code>3,000</code> steady IOPS without paying for
                  1 TiB of unused disk.
                </li>
              </ul>
            </>
          ),
          terms: ['Input/Output Operations Per Second (IOPS)', 'Queue Depth (QD)'],
          references: [
            {
              label: 'Amazon EBS Volume Types & Performance Characteristics (gp3, io2 Block Express)',
              authors: 'Amazon Web Services',
              venue: 'AWS EC2 User Guide',
              year: 2025,
            },
          ],
        },
        {
          id: 'burst-credit-token-bucket-cliff',
          title: 'Token-Bucket Burst Mechanics: Tracing the EBS gp2 Credit Cliff',
          subtitle:
            'Tracing a 100 GiB gp2 volume draining 5.4 million burst credits until a 10x throttling cliff hits',
          tag: 'Mechanism · Burst Credit Cliff',
          fragments: 0,
          takeaway:
            'Burst-credited block volumes (gp2 & small instance EBS pipes) mask under-provisioning until the 5.4M token bucket hits zero—triggering an abrupt 10× IOPS collapse and Service-Level Agreement (SLA) outage.',
          visual: (
            <StateTrace
              title="100 GiB EBS gp2 Token Bucket State Trace (Baseline = 300 IOPS, Burst Cap = 3,000 IOPS)"
              columns={['Counter / Metric', 'Value', 'Transition']}
              steps={[
                {
                  label: 't = 0 s (Idle Full Bucket)',
                  summary:
                    'Volume created at 100 GiB receives 5,400,000 initial burst credits (enough for 30 minutes at 3,000 IOPS). Idle app emits 50 IOPS, keeping the bucket full.',
                  status: 'ok',
                  state: {
                    burst_credits: '5,400,000 (100%)',
                    app_demand_iops: '50 IOPS (16 KiB)',
                    granted_iops: '50 IOPS',
                    net_token_rate: '+250 /s (clamped at 5.4M)',
                    p99_write_latency: '0.55 ms',
                  },
                },
                {
                  label: 't = 1,000 s (ETL Burst Halfway)',
                  summary:
                    'Nightly ETL + PostgreSQL vacuum demands 3,000 IOPS. Nitro EBS grants 3,000 IOPS by earning 300/s and burning 3,000/s (net drain = -2,700 credits/s).',
                  status: 'normal',
                  state: {
                    burst_credits: '2,700,000 (50%)',
                    app_demand_iops: '3,000 IOPS (16 KiB)',
                    granted_iops: '3,000 IOPS (bursting)',
                    net_token_rate: '-2,700 /s',
                    p99_write_latency: '0.68 ms',
                  },
                },
                {
                  label: 't = 2,000 s (Credit Exhaustion Cliff!)',
                  summary:
                    'Burst bucket reaches 0! Nitro EBS immediately hard-throttles dispatch down 10× from 3,000 IOPS to the 300 IOPS baseline. Kernel NVMe queues overflow.',
                  status: 'fault',
                  state: {
                    burst_credits: '0 (EMPTY)',
                    app_demand_iops: '3,000 IOPS (16 KiB)',
                    granted_iops: '300 IOPS (THROTTLED)',
                    net_token_rate: '0 /s (earn 300, spend 300)',
                    p99_write_latency: '28.4 ms (41x spike)',
                  },
                },
                {
                  label: 'Migration to gp3 (Zero Burst Cliff)',
                  summary:
                    'Live ModifyVolume switches 100 GiB gp2 -> gp3 (3,000 baseline IOPS, 125 MiB/s) with zero downtime and 20% lower $/GB—eliminating burst credits forever.',
                  status: 'ok',
                  state: {
                    burst_credits: 'N/A (steady baseline)',
                    app_demand_iops: '3,000 IOPS (16 KiB)',
                    granted_iops: '3,000 IOPS (sustained)',
                    net_token_rate: '0 (no bucket)',
                    p99_write_latency: '0.58 ms',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the four states in the trace above to see why token-bucket burst storage creates delayed
                outages:
              </p>
              <ol>
                <li>
                  <strong>Step 1 — Idle Full Bucket (<code>t = 0 s</code>):</strong> A <code>100 GiB</code>{' '}
                  <code>gp2</code> volume earns <code>3 × 100 = 300</code> I/O credits per second and holds a maximum
                  bucket of <code>5,400,000</code> credits. While the database idles at <code>50 IOPS</code>, it earns
                  more credits than it spends (<code>+250/s</code>), keeping the bucket topped up at 100%.
                </li>
                <li>
                  <strong>Step 2 — Sustained ETL Burst (<code>t = 1,000 s</code>):</strong> When a nightly
                  Extract-Transform-Load (ETL) job or PostgreSQL <code>VACUUM</code> demands <code>3,000 IOPS</code>,
                  the Nitro EBS card grants the full <code>3,000 IOPS</code> by spending <code>3,000/s</code> while
                  refilling <code>300/s</code>—draining the bucket at <code>-2,700 credits/s</code>. Halfway through,
                  p99 write latency still looks healthy (<code>0.68 ms</code>), hiding the approaching cliff.
                </li>
                <li>
                  <strong>Step 3 — Credit Exhaustion Cliff (<code>t = 2,000 s</code>):</strong> After{' '}
                  <code>5,400,000 / 2,700 = 2,000 seconds</code> (~33 minutes), the bucket hits zero. Nitro immediately
                  hard-throttles dispatch 10× down to the <code>300 IOPS</code> refill rate, overflowing Linux’s NVMe
                  queues and spiking p99 write latency 41× to <code>28.4 ms</code>.
                </li>
                <li>
                  <strong>Step 4 — Zero-Downtime Cure (<code>gp3</code>):</strong> Running an online{' '}
                  <code>ModifyVolume</code> to <code>gp3</code> gives <code>3,000</code> permanent baseline IOPS and{' '}
                  <code>125 MiB/s</code> with no burst bucket and ~20% lower $/GB.
                </li>
              </ol>
              <Callout kind="pitfall" title="The Hidden Second Bucket: EC2 Instance EBS Burst">
                Even after migrating volumes from <code>gp2</code> to <code>gp3</code>, smaller EC2 instance sizes (such
                as <code>m6i.large</code> or <code>c6i.xlarge</code>) have a separate <strong>instance-level EBS burst
                credit bucket</strong>! They burst to ~1,250 MiB/s for 30 minutes per 24 hours, then clamp to ~225 MiB/s
                baseline—check CloudWatch <code>EBSIOBalance%</code> and <code>InstanceEBSBandwidthExceeded</code>.
              </Callout>
            </>
          ),
          terms: ['Burst Credit Token Bucket'],
        },
        {
          id: 'cow-incremental-snapshots-and-lazy-hydration',
          title: 'Copy-on-Write (CoW) Incremental Snapshots & Lazy Hydration Penalty',
          subtitle:
            'How incremental snapshots share chunks in S3 safely, and why lazy hydration stalls restored volumes without pre-warming',
          tag: 'Mechanism · Snapshots & Hydration',
          fragments: 2,
          takeaway:
            'EBS/PD snapshots write only changed non-zero blocks incrementally to S3 via reference-counted manifests, but newly restored volumes suffer 10–50 ms lazy-hydration read stalls unless pre-warmed or FSR-enabled.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CowSnapshotTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Point-in-Time CoW &amp; Safe Deletion</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When <code>CreateSnapshot</code> starts, EBS freezes block pointers at <code>t₁</code> via{' '}
                      <strong>Copy-on-Write (CoW)</strong>—meaning existing blocks stay immutable for the snapshot while
                      new guest writes go to fresh blocks—and streams only written chunks to <strong>S3</strong>. Each
                      snapshot stores a self-contained manifest pointing to shared chunks, so deleting Snap 1 drops only
                      unreferenced <code>B2</code> and preserves <code>B0, B1, B3</code> for Snap 2.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Disaster Recovery (DR) Trap: Lazy Hydration
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Restoring a 2 TiB database snapshot finishes the API call in seconds—because blocks stay in S3 and
                      hydrate lazily in the background! The first read to an unhydrated LBA stalls{' '}
                      <strong>10–50 ms</strong> fetching from S3. Fix this for production <strong>DR</strong> with{' '}
                      <strong>Fast Snapshot Restore (FSR)</strong> (a per-snapshot pre-hydration toggle) or sequential{' '}
                      <code>fio</code> pre-warming.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the diagram from left to right to see how <strong>Copy-on-Write (CoW)</strong> snapshots work
                under the hood:
              </p>
              <ul>
                <li>
                  <strong>1. Live Volume to Manifests (Left → Center):</strong> At <code>t₁</code>, only 10 GiB of the
                  100 GiB volume has ever been written (<code>B0..B3</code>); EBS skips the 90 GiB of sparse zero blocks
                  and creates Snap 1 pointing to <code>S3(B0, B1, B2, B3)</code>. When the guest later overwrites{' '}
                  <code>B2</code> with <code>B2&apos;</code> at <code>t₂</code>, Snap 2 writes <em>only</em> the dirty
                  4 GiB block and reuses pointers to <code>B0, B1, B3</code>.
                </li>
                <li>
                  <strong>2. Reference-Counted S3 Chunks (Right):</strong> Because chunks <code>B0, B1, B3</code> have{' '}
                  <code>refcount = 2</code>, deleting Snap 1 simply decrements their refcounts to 1 and deletes only{' '}
                  <code>B2</code>—you never break Snap 2 by pruning older backups.
                </li>
                <li>
                  <strong>3. Cross-AZ Mobility &amp; Lazy Hydration:</strong> Because snapshots live in regional S3
                  rather than one AZ storage rack, you can restore a volume into <em>another</em> AZ or Region for DR—but
                  always pre-warm or enable <strong>Fast Snapshot Restore (FSR)</strong> before sending live database
                  queries so first reads don’t stall 10–50 ms fetching from S3.
                </li>
              </ul>
            </>
          ),
          terms: ['Copy-on-Write (CoW) Snapshot', 'Lazy Hydration'],
        },
        {
          id: 'csi-ebsnvme-tuning-and-diag',
          title: 'Production Runbook: Linux NVMe Diagnostics, Pre-Warming & Kubernetes CSI',
          subtitle:
            'Checking queue saturation with iostat, pre-warming snapshots with fio, and binding Kubernetes volumes cleanly',
          tag: 'Mechanism · Diagnostics & K8s CSI',
          fragments: 0,
          takeaway:
            'Pair iostat await/aqu-sz with fio QD=32 benchmarks to distinguish host queueing from EBS throttling, and set WaitForFirstConsumer on Kubernetes StorageClasses to enforce AZ co-location.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.3rem' }}>
                  Runbook Primer: CSI, iostat &amp; fio
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>CSI (Container Storage Interface)</strong> is Kubernetes’ standard plugin API that lets Pods
                  request and mount cloud block volumes (like AWS EBS) automatically via <code>StorageClass</code> and{' '}
                  <code>PersistentVolumeClaim</code> resources. On Linux nodes, <code>iostat</code> reports live
                  device queue depth and latency, while <code>fio</code> (Flexible I/O Tester) generates multi-queue
                  reads/writes to benchmark or pre-warm restored disks.
                </p>
              </div>
              <CodeWalkthrough
                title="Block Storage Diagnostics, Lazy-Hydration Pre-Warming & Kubernetes CSI Binding"
                filename="ebs-ops-runbook.sh"
                language="bash"
                code={`# 1. Inspect Nitro NVMe devices & EBS Volume ID mapping
sudo nvme list
sudo ebsnvme-id /dev/nvme1n1

# 2. Live queue depth (aqu-sz) vs. device await (ms)
iostat -xz 1 /dev/nvme1n1
# Watch: aqu-sz > 32 with await > 5ms => volume IOPS/MiB cap hit

# 3. Pre-warm restored snapshot (sequential read forces S3 hydration)
sudo fio --filename=/dev/nvme1n1 --rw=read --bs=1M \\
  --iodepth=32 --ioengine=libaio --direct=1 --name=prewarm

# 4. Kubernetes CSI StorageClass: prevent AZ-mismatch Pod Pending
cat <<'EOF' | kubectl apply -f -
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: ebs-gp3-wait
provisioner: ebs.csi.aws.com
volumeBindingMode: WaitForFirstConsumer
parameters:
  type: gp3
  iops: "6000"
  throughput: "400"
EOF`}
                steps={[
                  {
                    title: 'Identify NVMe Namespace to Volume ID',
                    lines: [1, 2, 3],
                    tag: 'Mapping',
                    explanation:
                      'On Nitro instances, EBS volumes appear as /dev/nvme*n1 in arbitrary probe order rather than /dev/xvdf. Use ebsnvme-id (which reads the NVMe vendor-specific controller serial) to map the block device to its exact vol-0abc... ID.',
                  },
                  {
                    title: 'Diagnose Queueing vs. Throttling via iostat',
                    lines: [5, 6, 7],
                    tag: 'Telemetry',
                    explanation:
                      'In iostat -xz, rareq-sz/wareq-sz reveals whether the OS is issuing small random I/Os or coalesced 256 KiB sequential I/Os; aqu-sz climbing above 32 while await jumps past 5 ms signals the Nitro EBS card or volume token bucket is throttling.',
                  },
                  {
                    title: 'Pre-Warm Snapshot Blocks with Direct I/O',
                    lines: [9, 10, 11],
                    tag: 'Hydration',
                    explanation:
                      'If Fast Snapshot Restore (FSR) was not enabled before restore, a sequential direct=1 fio read at 1 MiB blocks and iodepth=32 forces the EBS backend to pull all S3 snapshot chunks before database traffic arrives.',
                  },
                  {
                    title: 'Bind Kubernetes PVCs with WaitForFirstConsumer',
                    lines: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
                    tag: 'K8s CSI',
                    explanation:
                      'Immediate binding creates the EBS PersistentVolume in a random AZ before the Pod is scheduled—frequently stranding GPU/memory-constrained Pods in another AZ. WaitForFirstConsumer delays EBS creation until kube-scheduler selects the Pod’s exact AZ.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four operational commands in the runbook above—each solves a real-world production
                incident:
              </p>
              <ol>
                <li>
                  <strong>Map Device Names (<code>nvme list</code> + <code>ebsnvme-id</code>):</strong> Because Nitro
                  attaches volumes over virtual PCIe, Linux enumerates them in probe order (<code>/dev/nvme0n1</code>,{' '}
                  <code>/dev/nvme1n1</code>), which can shift across reboots. Always verify the underlying{' '}
                  <code>vol-...</code> ID or mount by filesystem UUID rather than raw device path.
                </li>
                <li>
                  <strong>Spot Throttling Early (<code>iostat -xz 1</code>):</strong> Compare average request size (
                  <code>rareq-sz</code>/<code>wareq-sz</code>) against average queue depth (<code>aqu-sz</code>) and
                  wait latency (<code>await</code>). If <code>aqu-sz &gt; 32</code> and <code>await</code> jumps above{' '}
                  <code>5 ms</code>, your workload has hit either the volume’s IOPS/MiB cap or the EC2 instance’s EBS
                  pipe.
                </li>
                <li>
                  <strong>Eliminate Cold-Read Stalls (<code>fio --direct=1</code>):</strong> Passing{' '}
                  <code>--direct=1</code> bypasses the Linux page cache and forces 32 concurrent 1 MiB reads through the
                  Nitro card, hydrating all S3 snapshot chunks at maximum bandwidth before user queries arrive.
                </li>
                <li>
                  <strong>Prevent K8s AZ Deadlocks (<code>WaitForFirstConsumer</code>):</strong> With CSI’s{' '}
                  <code>WaitForFirstConsumer</code>, Kubernetes picks the Pod’s node first and then instructs{' '}
                  <code>ebs.csi.aws.com</code> to provision the EBS volume in that exact AZ. Setting{' '}
                  <code>allowVolumeExpansion: true</code> also allows live growth via <code>resize2fs</code> or{' '}
                  <code>xfs_growfs</code> without Pod restarts (shrinking remains unsupported because tail offsets may
                  hold active filesystem metadata).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-iops-throughput-and-gp2-cliff',
          title: 'Diagnostic Check: I/O Size Accounting, Queue Depth & gp2 Burst Credits',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'EBS counts each 256 KiB chunk as 1 I/O operation, single-threaded QD=1 is bounded by 1/Latency, and gp2 volumes below 1 TiB exhaust burst credits under sustained load.',
          visual: (
            <CheckQuestion
              scenario="An analytics batch worker writes sequential 1 MiB blocks to a 200 GiB EBS gp3 volume configured at baseline (3,000 IOPS, 125 MiB/s) using asynchronous libaio at Queue Depth (QD) = 16. Meanwhile, a separate service runs a single-threaded (QD = 1) synchronous WAL writer issuing 4 KiB fsync writes with 0.5 ms round-trip latency on a 64,000-IOPS io2 volume."
              prompt="What are the effective throughput of the gp3 batch worker and the maximum achieved IOPS of the synchronous WAL writer?"
              options={[
                {
                  id: 'a',
                  label: 'gp3 achieves 3,000 MiB/s (3,000 × 1 MiB); WAL writer achieves 64,000 IOPS',
                  detail: 'Both workloads saturate their provisioned IOPS ceilings directly.',
                },
                {
                  id: 'b',
                  label: 'gp3 caps at 125 MiB/s (500 × 256 KiB I/Os/s); WAL writer caps at 2,000 IOPS (QD=1 / 0.5 ms)',
                  detail: 'gp3 hits its 125 MiB/s throughput ceiling while QD=1 obeys Little’s Law.',
                },
                {
                  id: 'c',
                  label: 'gp3 caps at 600 IOPS (3 × 200 GiB); WAL writer caps at 125 MiB/s',
                  detail: 'gp3 IOPS scale linearly at 3 IOPS/GiB just like gp2.',
                },
                {
                  id: 'd',
                  label: 'gp3 achieves 750 MiB/s (3,000 × 256 KiB); WAL writer achieves 32,000 IOPS',
                  detail: '256 KiB coalescing multiplies baseline gp3 throughput above 125 MiB/s.',
                },
              ]}
              correctId="b"
              explanation="On the 200 GiB gp3 volume, baseline IOPS (3,000) and baseline throughput (125 MiB/s) are decoupled from capacity. Because each 1 MiB write consumes four 256 KiB EBS I/Os, 125 MiB/s saturates at just 125 × 4 = 500 EBS I/Os/sec (125 × 1 MiB writes/sec) well before the 3,000 IOPS limit. On the io2 volume, Little’s Law limits a single synchronous writer at Queue Depth = 1 and 0.5 ms latency to 1 / 0.0005 s = 2,000 IOPS regardless of the 64,000-IOPS cap."
            />
          ),
          notes: (
            <>
              <p>
                Solve each half of the scenario using the equations from Section 3.1.2:
              </p>
              <ul>
                <li>
                  <strong>Why (b) is correct:</strong> First, the <code>200 GiB gp3</code> volume has{' '}
                  <code>3,000 IOPS</code> and <code>125 MiB/s</code> baseline regardless of GiB size. Because EBS splits
                  every <code>1 MiB</code> sequential write into <code>1 MiB / 256 KiB = 4</code> EBS I/Os, reaching{' '}
                  <code>125 MiB/s</code> takes only <code>125 × 4 = 500 EBS I/Os/s</code>—hitting the{' '}
                  <code>125 MiB/s</code> throughput wall well before the <code>3,000 IOPS</code> ceiling. Second, on the{' '}
                  <code>64,000-IOPS io2</code> volume, a single synchronous writer (<code>QD = 1</code>) with{' '}
                  <code>0.5 ms</code> round-trip latency obeys Little’s Law:{' '}
                  <code>1 / 0.0005 s = 2,000 IOPS</code>.
                </li>
                <li>
                  <strong>Why (a) fails:</strong> It ignores both the <code>125 MiB/s</code> volume bandwidth limit
                  (assuming <code>3,000 × 1 MiB = 3,000 MiB/s</code>) and Little’s Law (a single-threaded{' '}
                  <code>QD = 1</code> writer cannot have 64,000 I/Os in flight concurrently).
                </li>
                <li>
                  <strong>Why (c) fails:</strong> It applies legacy <code>gp2</code> capacity-coupled scaling (
                  <code>3 × 200 GiB = 600 IOPS</code>) to <code>gp3</code>, and misapplies the <code>125 MiB/s</code>{' '}
                  bandwidth cap to a 4 KiB WAL writer that only transfers <code>~8 MiB/s</code>.
                </li>
                <li>
                  <strong>Why (d) fails:</strong> Multiplying <code>3,000 × 256 KiB = 750 MiB/s</code> overlooks the{' '}
                  <code>125 MiB/s</code> baseline throughput limit on <code>gp3</code>, and a <code>QD = 1</code> writer
                  at <code>0.5 ms</code> cannot reach <code>32,000 IOPS</code>.
                </li>
              </ul>
              <p>
                To scale that synchronous WAL writer past 2,000 IOPS without weakening durability, databases use{' '}
                <strong>group commit</strong> (flushing multiple client transactions in one <code>fsync</code>) or
                parallelize writes across <code>io_uring</code> / multiple tablespace files.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
