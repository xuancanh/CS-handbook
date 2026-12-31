import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, MetricChart, SequenceDiagram } from '@/primitives';

function VirtualBlockProtocolsSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of legacy iSCSI kernel TCP stack versus Nitro vhost-user-blk hardware-offloaded NVMe-over-SRD virtual block path"
    >
      {/* Left: iSCSI / NBD */}
      <rect x="12" y="10" width="386" height="196" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="205" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        1. Legacy Host-CPU Path (iSCSI / NBD over TCP)
      </text>
      <rect x="28" y="45" width="160" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="108" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        VM Guest App → SCSI/blk
      </text>
      <text x="108" y="79" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        VMExit trap to QEMU/KVM
      </text>

      <line x1="188" y1="67" x2="220" y2="67" stroke="var(--warn)" strokeWidth="1.6" />

      <rect x="222" y="45" width="160" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="302" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--warn)">
        Host Kernel TCP + iSCSI
      </text>
      <text x="302" y="79" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Data copy + IRQ + congestion
      </text>

      <rect x="28" y="104" width="354" height="88" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="205" y="123" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
        Where Latency &amp; Tail Jitter Come From
      </text>
      <text x="205" y="140" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • iSCSI: full SCSI CDB marshaling over stateful single-connection TCP
      </text>
      <text x="205" y="156" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • NBD: simpler framing, still pays host kernel socket copies &amp; lock contention
      </text>
      <text x="205" y="172" textAnchor="middle" fontSize="7.8" fill="var(--danger)">
        • TCP head-of-line blocking destroys p99 4 KiB read latency under loss!
      </text>

      {/* Right: Nitro / virtio-blk / NVMe-oF */}
      <rect x="422" y="10" width="386" height="196" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="615" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. Nitro Hardware Offload (virtio-blk / NVMe PCIe VF → SRD)
      </text>
      <rect x="438" y="45" width="160" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="518" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">
        Guest NVMe / virtio-blk
      </text>
      <text x="518" y="79" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Direct DMA ring to Nitro PCIe
      </text>

      <line x1="598" y1="67" x2="630" y2="67" stroke="var(--ok)" strokeWidth="1.6" />

      <rect x="632" y="45" width="160" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="712" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        AWS Nitro EBS DPU Card
      </text>
      <text x="712" y="79" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        AES-XTS + SRD multipathing
      </text>

      <rect x="438" y="104" width="354" height="88" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="615" y="123" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
        Zero Hypervisor Host-CPU Tax
      </text>
      <text x="615" y="140" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Guest sees real PCIe NVMe device backed by dedicated Nitro DPU silicon
      </text>
      <text x="615" y="156" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • SRD (Scalable Reliable Datagram) sprays packets across ECMP paths out-of-order
      </text>
      <text x="615" y="172" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--ok)">
        • Sub-millisecond EBS io2 Block Express latency at 256,000+ IOPS!
      </text>
    </svg>
  );
}

export const networkBlockAndEbsReplicationTopic: Topic = {
  id: 'network-block-and-ebs-replication',
  number: '9.1',
  title: 'Virtual Block Protocols, Chain Replication & Cloud Block (EBS / Nitro / Longhorn)',
  summary:
    'Trace how iSCSI, NBD, virtio-blk, and hardware-offloaded NVMe DPUs expose remote distributed replicas as local /dev/nvme block devices, and compare Chain Replication vs. Primary-Backup vs. Raft-sharded block logs across Amazon EBS and Kubernetes Longhorn.',
  status: 'ready',
  sections: [
    {
      id: 'virtual-block-protocols-and-nitro',
      number: '9.1.1',
      title: 'Network Block Protocols (iSCSI, NBD, virtio-blk) & Nitro Hardware Offload',
      depth: 'concept',
      summary:
        'Understand how a VM or container issues local 4 KiB block I/O that transparently traverses TCP, RDMA, or SRD fabrics to remote storage servers.',
      terms: ['iSCSI', 'NBD', 'virtio-blk', 'vhost-user-blk', 'AWS Nitro', 'SRD', 'NVMe-oF'],
      slides: [
        {
          id: 'virtual-block-transport-stack',
          title: 'From Local LBA Calls to Networked Fabrics: iSCSI, NBD, virtio-blk & Nitro',
          subtitle: 'Why modern cloud block engines replace kernel TCP/iSCSI with user-space vhost-user rings and dedicated Nitro DPUs.',
          tag: 'First Principles',
          fragments: 1,
          takeaway:
            'Network block virtualization maps guest LBA read/write queues into network RPCs; shifting protocol framing, encryption, and multipath congestion onto DPUs (AWS Nitro) or user-space SPDK eliminates hypervisor jitter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <VirtualBlockProtocolsSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Protocol Evolution (iSCSI → NBD → virtio-blk/NVMe)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>iSCSI / NBD:</strong> Encapsulate SCSI commands (<code>iSCSI</code>) or minimalist offset/length requests (<code>NBD</code>) over TCP sockets. Ubiquitous compatibility, but kernel context switches + TCP slow-start hurt tail latency.
                      </li>
                      <li>
                        <strong><code>virtio-blk</code> / <code>vhost-user-blk</code>:</strong> Exposes lock-free paravirtualized descriptor rings in shared guest memory so a user-space SPDK/Ceph target polls completions directly with zero kernel syscalls!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Amazon EBS Nitro + SRD Tail-Latency Engineering
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Hardware PCIe Emulation:</strong> The Nitro Controller for EBS presents a genuine NVMe PCIe function to the EC2 VM, performing AES-256 encryption and network framing in custom ASIC silicon.
                      </li>
                      <li>
                        <strong>SRD (Scalable Reliable Datagram):</strong> Unlike TCP, SRD intentionally delivers packets <em>out-of-order</em> across dozens of ECMP network paths — dodging congested leaf-spine links in microseconds rather than waiting for TCP RTOs!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              To a guest database like PostgreSQL or MySQL, an Amazon EBS volume or Ceph RBD device appears as an ordinary
              local block device (<code>/dev/nvme1n1</code> or <code>/dev/rbd0</code>). Under the hood, every 4 KiB write
              enters a submission queue, gets encrypted with an ephemeral volume DEK, mapped to a replica shard, replicated
              across independent power/rack domains inside an Availability Zone (AZ), and acknowledged only after durable
              NVMe persistence on multiple storage nodes!
            </p>
          ),
        },
      ],
    },
    {
      id: 'replication-models-chain-primary-raft',
      number: '9.1.2',
      title: 'Chain Replication vs. Primary-Backup vs. Raft-Sharded Block Logs (EBS & Longhorn)',
      depth: 'mechanism',
      summary:
        'Compare synchronous Chain Replication, Primary-Backup fanout, and Raft-replicated extents across Amazon EBS and Kubernetes cloud-native block engines (Longhorn vs. Rook/Ceph).',
      prerequisites: ['Section 9.1.1 (Virtual Block Protocols)'],
      terms: [
        'Chain Replication',
        'Primary-Backup',
        'Raft',
        'Amazon EBS',
        'Longhorn',
        'Rook',
        'torn write prevention',
      ],
      slides: [
        {
          id: 'chain-vs-primary-vs-raft',
          title: 'Replication Topologies for Distributed Block Volumes',
          subtitle: 'Why block storage chooses different consistency protocols than general key-value databases.',
          tag: 'Replication Theory',
          takeaway:
            'Primary-Backup minimizes write latency (1 network RTT fanout), Chain Replication maximizes throughput & linearizes reads at the tail, and Raft-sharded extents automate leaderless split-brain fencing.',
          visual: (
            <SequenceDiagram
              title="Primary-Backup Fanout (Ceph/EBS Style) vs. Chain Replication Write Path"
              actors={[
                { id: 'client', label: 'Nitro / RBD Client', sublabel: 'Write LBA 4096' },
                { id: 'primary', label: 'Primary Shard', sublabel: 'Epoch-Fenced' },
                { id: 'rep1', label: 'Replica 1 (Rack B)', sublabel: 'NVMe Target' },
                { id: 'rep2', label: 'Replica 2 (Rack C)', sublabel: 'NVMe Target' },
              ]}
              steps={[
                {
                  from: 'client',
                  to: 'primary',
                  label: '1. Write(LBA 4096, epoch=14)',
                  detail: 'Client sends write to current Primary (EBS Primary or Ceph PG Primary) tagged with configuration epoch.',
                  cost: '0.15 ms',
                },
                {
                  from: 'primary',
                  to: 'rep1',
                  label: '2a. Fanout Replicate (Primary-Backup)',
                  detail: 'Primary writes locally AND fans out concurrently to Replica 1 & Replica 2 (1 network RTT vs 2 RTT in a chain).',
                  cost: 'Parallel RTT',
                },
                {
                  from: 'primary',
                  to: 'rep2',
                  label: '2b. Fanout Replicate → Replica 2',
                  detail: 'Wait: in strict Chain Replication (van Renesse), Primary forwards to Rep1, which forwards to Tail Rep2 (halves Primary outbound NIC bandwidth!).',
                  cost: 'Alternative: Chain',
                },
                {
                  from: 'rep1',
                  to: 'primary',
                  label: '3. Durable NVMe ACK',
                  detail: 'Both replicas persist to NVMe/WAL and acknowledge Primary.',
                  cost: 'fsync/PLP',
                  kind: 'return',
                },
                {
                  from: 'primary',
                  to: 'client',
                  label: '4. Client ACK (All Replicas Synced)',
                  detail: 'Client receives ACK only after quorum/all active replicas commit — guaranteeing reads from Primary never see lost writes.',
                  cost: '~0.4–0.8 ms',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the sharp architectural trade-off between <strong>Primary-Backup Fanout</strong> (used by Ceph
                RADOS and EBS Primary-Mirror partitions) and <strong>Chain Replication</strong>:
              </p>
              <ul>
                <li>
                  <strong>Primary-Backup Fanout:</strong> Primary forwards writes to <code>k-1</code> replicas in parallel
                  (minimum <em>latency</em>: 1 hop client→primary + 1 hop parallel fanout), at the cost of{' '}
                  <code>(k-1)×</code> outbound NIC bandwidth on the Primary.
                </li>
                <li>
                  <strong>Chain Replication:</strong> Writes travel <code>Head → Middle → Tail</code>; reads are served
                  exclusively by <code>Tail</code>. Head only sends <code>1×</code> traffic (great throughput!), but write
                  latency scales linearly with chain length <code>O(k)</code> hops.
                </li>
                <li>
                  <strong>Raft/Paxos Sharded Logs (e.g., Mayastor/TiKV-style block or EBS metadata control plane):</strong>{' '}
                  Avoids external coordinator dependency for failover (any quorum of 2/3 nodes elects a leader in ~100ms),
                  whereas EBS and Ceph use a separate Paxos/Raft monitor cluster (Monitors / Paxos cluster) to issue epoch
                  fencing so the data path avoids full Raft log serialization overhead on every 4 KiB random write!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ebs-vs-longhorn-vs-rook',
          title: 'Cloud & Kubernetes Block Engines: Amazon EBS vs. Longhorn vs. Rook/Ceph',
          subtitle: 'Comparing hyperscale disaggregated NVMe storage against Kubernetes in-cluster CSI engines.',
          tag: 'Production Systems',
          takeaway:
            'Amazon EBS isolates volumes onto dedicated multi-rack NVMe storage fleets with async S3 snapshots; Longhorn spins up lightweight per-volume controller pods; Rook/Ceph runs a shared scale-out cluster.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Typical 4 KiB Random Read p99 Latency Across Distributed Block Architectures (Log Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Local NVMe (unreplicated baseline)',
                    sublabel: 'Direct PCIe Gen4',
                    value: 80,
                    displayValue: '~80 µs',
                    tone: 'ok',
                  },
                  {
                    label: 'Amazon EBS io2 Block Express',
                    sublabel: 'Nitro DPU + SRD multipath',
                    value: 450,
                    displayValue: '~450 µs',
                    tone: 'accent',
                  },
                  {
                    label: 'Ceph RBD (BlueStore NVMe + 100GbE)',
                    sublabel: 'CRUSH + SPDK/msgr2',
                    value: 900,
                    displayValue: '~0.9 ms',
                    tone: 'purple',
                  },
                  {
                    label: 'Longhorn (v1 Go/TCP user-space)',
                    sublabel: 'Per-PV controller + local ext4',
                    value: 2800,
                    displayValue: '~2.8 ms',
                    tone: 'warn',
                  },
                ]}
                footnote="Longhorn v2 (SPDK engine) closes much of the v1 TCP gap by bypassing host kernel filesystems directly onto NVMe."
              />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Amazon EBS Multi-AZ vs. Single-AZ Replication
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Standard EBS volumes replicate synchronously across multiple servers/racks <em>within a single AZ</em>{' '}
                    to hit sub-millisecond latency (<code>io2</code> offers 99.999% durability). Cross-AZ durability comes
                    from incremental <strong>EBS Snapshots</strong> streamed asynchronously to regional S3 (3+ AZs) — or
                    <strong>EBS Multi-Attach</strong> / synchronous cross-AZ DB replication when RPO=0 across AZ failures is required.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Kubernetes: Longhorn vs. Rook (Ceph)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Longhorn</strong> isolates blast radius by creating one dedicated engine pod + 2–3 replica
                    pods per PVC (easy ops for small 3–20 node K8s clusters, incremental S3 backups).{' '}
                    <strong>Rook/Ceph</strong> runs a unified cluster-wide RADOS/CRUSH engine (handles petabytes, RBD +
                    CephFS + S3 RGW together, with higher operational complexity).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <CheckQuestion
              prompt="Why does Amazon EBS replicate synchronously across racks inside ONE Availability Zone rather than synchronously across 3 Availability Zones on every 4 KiB write?"
              options={[
                { id: 'a', label: 'S3 cannot store data across multiple Availability Zones.' },
                { id: 'b', label: 'Cross-AZ fiber round-trip latency (1–2+ ms) would multiply random-write p99 latency 3–5×, breaking sub-millisecond block-device SLAs; cross-AZ durability is handled asynchronously via S3 snapshots or application-level replication.' },
                { id: 'c', label: 'NVMe drives do not support TCP connections across subnets.' },
                { id: 'd', label: 'Nitro cards only have 1 network port.' },
              ]}
              correctId="b"
              explanation="Speed-of-light fiber RTT between geographically separated AZs (10–50 km apart) is ~0.5–2 ms per round trip, which makes synchronous cross-AZ commits far too slow for sub-millisecond NVMe block storage (io2 Block Express). EBS therefore replicates synchronously within an AZ and backs up incrementally to multi-AZ S3."
            />
          ),
        },
      ],
    },
  ],
};
