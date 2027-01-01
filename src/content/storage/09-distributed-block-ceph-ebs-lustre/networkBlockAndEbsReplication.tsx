import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart, SequenceDiagram } from '@/primitives';

function LocalToRemoteBlockSvg() {
  return (
    <svg
      viewBox="0 0 820 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="How a VM guest writing 4 KiB blocks to /dev/vda transparently streams LBA RPCs across a network fabric to remote NVMe replicas"
    >
      <defs>
        <marker id="blkFlowArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="800" height="165" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="410" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        The Virtual Block Illusion: Local /dev/vda or /dev/nvme1n1 Backed by Remote Storage Nodes
      </text>

      {/* Box 1: Guest App */}
      <rect x="24" y="48" width="166" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="107" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        1. Guest App &amp; FS
      </text>
      <text x="107" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        PostgreSQL / ext4 issues
      </text>
      <text x="107" y="104" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        pwrite(fd, 4 KiB)
      </text>

      <line x1="190" y1="84" x2="216" y2="84" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#blkFlowArr)" />

      {/* Box 2: Virtual Block Device */}
      <rect x="218" y="48" width="174" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="305" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        2. Virtual Block Device
      </text>
      <text x="305" y="88" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        /dev/vda or /dev/nvme1n1
      </text>
      <text x="305" y="104" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Maps file offset → LBA 4096
      </text>

      <line x1="392" y1="84" x2="418" y2="84" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#blkFlowArr)" />

      {/* Box 3: Protocol / Transport */}
      <rect x="420" y="48" width="180" height="72" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="510" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">
        3. Block-over-Fabric
      </text>
      <text x="510" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text)">
        iSCSI / NBD / virtio-blk
      </text>
      <text x="510" y="104" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        TCP, RDMA, or Nitro SRD
      </text>

      <line x1="600" y1="84" x2="626" y2="84" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#blkFlowArr)" />

      {/* Box 4: Remote Replicas */}
      <rect x="628" y="48" width="168" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="712" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        4. Remote NVMe Fleet
      </text>
      <text x="712" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text)">
        Primary + 2 Rack Replicas
      </text>
      <text x="712" y="104" textAnchor="middle" fontSize="7.6" fill="var(--ok)">
        Durable ACK → Guest IRQ
      </text>

      <rect x="24" y="132" width="772" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="151" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Key abstraction: the VM never sees remote IP addresses or replication—it only sees a flat array of 4 KiB Logical Block Addresses (LBAs).
      </text>
    </svg>
  );
}

function TransportStackCpuTaxSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Step-by-step comparison of legacy guest-to-QEMU-to-host-kernel TCP copies versus vhost-user-blk SPDK user-space bypass"
    >
      {/* Left: Legacy Host-CPU Path */}
      <rect x="10" y="10" width="392" height="216" rx="9" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="206" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        1. Legacy Path: Guest → QEMU → Host Kernel TCP
      </text>

      <rect x="26" y="42" width="360" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="206" y="62" textAnchor="middle" fontSize="8.1" fontWeight="650" fill="var(--text)">
        Step 1: Guest Kernel blk-mq writes doorbell → VMExit Trap!
      </text>

      <line x1="206" y1="74" x2="206" y2="85" stroke="var(--warn)" strokeWidth="1.5" />

      <rect x="26" y="86" width="360" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="206" y="102" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--warn)">
        Step 2: QEMU User Space (Context Switch + Copy)
      </text>
      <text x="206" y="116" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Marshals iSCSI CDB / NBD header; calls sendmsg() syscall
      </text>

      <line x1="206" y1="122" x2="206" y2="133" stroke="var(--warn)" strokeWidth="1.5" />

      <rect x="26" y="134" width="360" height="38" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="206" y="150" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--danger)">
        Step 3: Host Kernel TCP + Socket Locks + IRQs
      </text>
      <text x="206" y="164" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Copies into sk_buff; TCP head-of-line blocking under packet drop
      </text>

      <rect x="26" y="182" width="360" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="206" y="202" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--danger)">
        Cost: ~2–4 host x86 cores burned @ 250K IOPS · ~1.5–3 ms p99
      </text>

      {/* Right: vhost-user + SPDK */}
      <rect x="418" y="10" width="392" height="216" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="614" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        2. User-Space Bypass: vhost-user-blk + SPDK
      </text>

      <rect x="434" y="42" width="360" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="614" y="58" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--accent)">
        Step 1: Guest virtio-blk Writes Shared Memory Ring
      </text>
      <text x="614" y="72" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Descriptor + 4 KiB buffer live in pinned guest hugepages
      </text>

      <line x1="614" y1="78" x2="614" y2="91" stroke="var(--ok)" strokeWidth="1.5" />

      <rect x="434" y="92" width="360" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="614" y="109" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        Step 2: SPDK Daemon Polls Ring Directly (Zero Copy)
      </text>
      <text x="614" y="124" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        No QEMU data-plane hop, no host kernel syscalls, no IRQs
      </text>

      <line x1="614" y1="132" x2="614" y2="145" stroke="var(--ok)" strokeWidth="1.5" />

      <rect x="434" y="146" width="360" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="614" y="164" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--teal)">
        Step 3: User-Space RDMA / DPDK NIC Queue (Zero Kernel)
      </text>

      <rect x="434" y="182" width="360" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="614" y="202" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--ok)">
        Cost: ~0.6–1 pinned core @ 250K IOPS · ~250–400 μs p99
      </text>
    </svg>
  );
}

export const networkBlockAndEbsReplicationTopic: Topic = {
  id: 'network-block-and-ebs-replication',
  number: '9.1',
  title: 'Virtual Block Protocols, Replication Topologies & Cloud Block (EBS / Longhorn / Rook)',
  summary:
    'Trace how iSCSI, NBD, virtio-blk, and hardware-offloaded AWS Nitro DPUs expose remote distributed replicas as local /dev/nvme block devices, and compare Chain Replication vs. Primary-Backup vs. Raft-sharded block logs across Amazon EBS, Kubernetes Longhorn, and Rook/Ceph.',
  status: 'ready',
  sections: [
    {
      id: 'virtual-block-protocols-and-nitro',
      number: '9.1.1',
      title: 'Network Block Protocols (iSCSI, NBD, virtio-blk) & Nitro Hardware Offload',
      depth: 'concept',
      summary:
        'Understand how a VM or container issues local 4 KiB block I/O that transparently traverses TCP, RDMA, or SRD fabrics, why host kernel TCP burns CPU cores, and how AWS Nitro + SRD offloads the entire stack.',
      terms: ['iSCSI', 'NBD', 'virtio-blk', 'vhost-user-blk', 'SPDK', 'AWS Nitro', 'SRD', 'NVMe-oF'],
      slides: [
        {
          id: 'virtual-block-device-primer',
          title: 'First Principles: How a Local /dev/vda Block Device Streams Over the Network',
          subtitle: 'What happens between a guest database issuing a 4 KiB LBA write and a remote storage server persisting it.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'A virtual block device presents a flat array of 4 KiB LBAs (/dev/vda or /dev/nvme1n1) to unmodified filesystems and databases while translating every I/O into network RPCs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LocalToRemoteBlockSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      What the Guest Sees vs. What Actually Happens
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Why Block (not S3/NFS)?</strong> Databases like PostgreSQL expect random 4 KiB in-place overwrites addressed by integer <strong>LBA (Logical Block Address)</strong>.
                      </li>
                      <li>
                        <strong>Transparent Virtualization:</strong> The guest OS mounts <span className="mono">/dev/vda</span> or <span className="mono">/dev/nvme1n1</span> as if a local SSD were plugged into its motherboard.
                      </li>
                      <li>
                        <strong>Remote Persistence:</strong> Beneath that device driver, every 4 KiB write is serialized, encrypted, sent across datacenter switches, replicated across racks, and acknowledged only after durable NVMe persistence.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      The Three Network Block Interfaces
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>iSCSI (Internet SCSI):</strong> Wraps full SCSI Command Descriptor Blocks (CDBs) inside TCP packets. Universal enterprise SAN compatibility, but heavy protocol parsing.
                      </li>
                      <li>
                        <strong>NBD (Network Block Device):</strong> Minimalist Linux protocol sending just <span className="mono">(read/write, offset, length, data)</span> over TCP—popular in QEMU live migration and lightweight K8s engines.
                      </li>
                      <li>
                        <strong>virtio-blk / vhost-user-blk:</strong> Paravirtualized ring buffers in shared guest RAM so the guest submits I/O directly to a host user-space target (SPDK/Ceph) without SCSI emulation.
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
                Walk through the 4-box diagram above from left to right. When PostgreSQL calls <code>pwrite()</code> on
                an <code>ext4</code> filesystem inside a cloud VM, it thinks it is talking to a local drive at{' '}
                <code>/dev/vda</code> or <code>/dev/nvme1n1</code>:
              </p>
              <ol>
                <li>
                  <strong>Boxes 1–2 (Guest OS):</strong> The guest filesystem translates file offsets into 4 KiB{' '}
                  <strong>LBAs</strong> and drops read/write descriptors into the virtual block driver’s queue.
                </li>
                <li>
                  <strong>Boxes 3–4 (Bridge &amp; Remote Storage):</strong> A protocol bridge (<code>iSCSI</code>,{' '}
                  <code>NBD</code>, or <code>virtio-blk</code> backed by <code>NVMe-oF</code> / custom RPCs) ships
                  those blocks over TCP, RDMA, or SRD to remote storage servers, returning a completion interrupt only
                  after replica NVMe drives persist the bytes.
                </li>
              </ol>
              <p>
                The crucial systems question is <em>how expensive that Box 2 → Box 3 bridge is</em>: a naive bridge
                burns whole host CPU cores just copying 4 KiB packets around!
              </p>
            </>
          ),
        },
        {
          id: 'virtual-block-transport-stack',
          title: 'Why Kernel TCP Block Paths Burn Host CPU Cores',
          subtitle: 'Tracing every VMExit, memory copy, interrupt, and TCP head-of-line stall from guest kernel to QEMU to host NIC.',
          tag: 'Transport Stack',
          fragments: 2,
          takeaway:
            'Legacy guest → QEMU → host kernel TCP block paths pay VMExits, buffer copies, socket locks, and TCP head-of-line stalls; vhost-user-blk + SPDK replaces all of them with shared-memory polling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TransportStackCpuTaxSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Four Host-CPU Taxes in Legacy Kernel Paths
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>VMExit Traps:</strong> Touching an emulated PCI/SCSI register forces the CPU out of VM guest mode into the hypervisor/QEMU (~1–3 μs per trap).
                      </li>
                      <li>
                        <strong>Data Copies &amp; Syscalls:</strong> QEMU copies payloads into host kernel <span className="mono">sk_buff</span> socket buffers via <span className="mono">sendmsg()</span>/<span className="mono">recvmsg()</span>.
                      </li>
                      <li>
                        <strong>IRQ &amp; Lock Contention:</strong> 250K IOPS triggers hundreds of thousands of NIC hardware interrupts and TCP socket spinlocks per second.
                      </li>
                      <li>
                        <strong>TCP Head-of-Line (HoL) Blocking:</strong> One dropped packet on a single TCP stream stalls all later 4 KiB I/Os queued behind it until retransmission!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How vhost-user-blk + SPDK Bypasses the Kernel
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Shared Memory Rings:</strong> QEMU maps guest hugepages directly into an external <strong>SPDK</strong> daemon at boot—QEMU steps completely out of the hot data path!
                      </li>
                      <li>
                        <strong>Poll-Mode Drivers (PMD):</strong> SPDK pins a dedicated user-space thread that continuously polls the virtio ring and NIC/RDMA queues with zero kernel syscalls or IRQs.
                      </li>
                      <li>
                        <strong>Trade-off:</strong> Cuts 4 KiB p99 latency from milliseconds to ~250–400 μs, at the cost of dedicating ~1 host CPU core per high-IOPS VM/target.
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
                Compare the left and right stacks in the diagram carefully—they explain why early cloud block volumes
                topped out around 20,000 IOPS while modern cloud instances sustain 250,000+ IOPS:
              </p>
              <ul>
                <li>
                  <strong>Left Stack (Kernel TCP):</strong> Every 4 KiB write crosses three protection boundaries (Guest
                  Kernel → QEMU User Space → Host Kernel TCP) and triggers hardware interrupts on completion. Even if the
                  remote NVMe drive finishes in <code>80 μs</code>, host software overhead + TCP HoL blocking inflates{' '}
                  <code>p99</code> to <code>1.5–3 ms</code> and steals 2–4 CPU cores from other tenants.
                </li>
                <li>
                  <strong>Right Stack (<code>vhost-user-blk</code> + SPDK):</strong> By sharing the lock-free{' '}
                  <code>virtio</code> descriptor ring in hugepage memory and running a user-space poll-mode driver over
                  RDMA/DPDK, the host kernel is bypassed entirely. Notice, however, that polling still burns roughly one
                  pinned host core—which motivates hardware DPU offload on the next slide.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'nitro-srd-vs-spdk-offload',
          title: 'AWS Nitro SRD Hardware Offload vs. vhost-user SPDK',
          subtitle: 'Dedicated DPU ASICs, out-of-order Scalable Reliable Datagram multipathing, and a worked CPU-core & latency comparison.',
          tag: 'Hardware Offload & Math',
          fragments: 2,
          takeaway:
            'AWS Nitro offloads PCIe NVMe virtualization, AES-256 encryption, and out-of-order SRD multipathing onto custom DPU silicon—delivering sub-millisecond io2 Block Express with zero hypervisor x86 CPU tax.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Transport Architecture Comparison @ 250,000 IOPS (4 KiB Random)</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.79rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Stack</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Guest Interface</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Host x86 Cores Burned</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Encryption &amp; Framing</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Congestion / Loss</th>
                      <th style={{ padding: '0.4rem 0.45rem' }}>Typical 4 KiB p99</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.45rem' }}><strong>Kernel iSCSI / NBD</strong></td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">SCSI / blk</td>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--danger)' }} className="mono">~3.0 cores</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>Host CPU (dm-crypt + TCP)</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>TCP HoL stall (ms RTOs)</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">1,500–3,000 μs</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.45rem' }}><strong>vhost-user + SPDK</strong></td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">virtio-blk ring</td>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--warn)' }} className="mono">~0.6–1.0 core</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>Pinned SPDK user thread</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>RDMA RoCE / DPDK</td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">250–450 μs</td>
                    </tr>
                    <tr style={{ background: 'var(--ok-soft)' }}>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)' }}><strong>AWS Nitro EBS + SRD</strong></td>
                      <td style={{ padding: '0.4rem 0.45rem' }} className="mono">PCIe NVMe VF</td>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)', fontWeight: 700 }} className="mono">0.00 x86 cores</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>Nitro ASIC (AES-256-XTS)</td>
                      <td style={{ padding: '0.4rem 0.45rem' }}>SRD ECMP packet spray</td>
                      <td style={{ padding: '0.4rem 0.45rem', color: 'var(--ok)', fontWeight: 700 }} className="mono">200–450 μs</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Nitro PCIe SR-IOV + SRD Multipathing
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Direct Hardware Function:</strong> The Nitro Controller for EBS presents a genuine PCIe NVMe device (or SR-IOV Virtual Function) straight into the VM—the guest DMA-writes NVMe queues directly onto the Nitro card!
                      </li>
                      <li>
                        <strong>SRD (Scalable Reliable Datagram):</strong> Traditional TCP forces every packet onto one spine-leaf hash path and enforces strict in-order delivery. SRD intentionally sprays packets <em>out-of-order</em> across dozens of ECMP paths and reroutes around congested links in microseconds!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Worked CPU-Overhead Math (250,000 IOPS)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Kernel TCP/iSCSI (~12 μs host CPU/IO):</strong>{' '}
                        <span className="mono">250,000 × 12 μs = 3.00 CPU-sec/sec → 3.0 full cores</span> consumed just moving 4 KiB packets.
                      </li>
                      <li>
                        <strong>vhost-user SPDK (~2.5 μs/IO):</strong>{' '}
                        <span className="mono">250,000 × 2.5 μs = 0.625 cores</span> (typically 1 pinned poll core).
                      </li>
                      <li>
                        <strong>AWS Nitro DPU:</strong> <span className="mono">0.00</span> host x86 cores—so bare-metal &amp; EC2 instances sell 100% of host vCPUs to the guest while hitting 256,000+ IOPS on <span className="mono">io2 Block Express</span>.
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
                Read the comparison table row by row alongside the worked 250,000-IOPS CPU calculation:
              </p>
              <p>
                At 250K IOPS, a kernel iSCSI/NBD path spending just <code>12 μs</code> of CPU time per I/O (VMExit +
                syscall + copy + TCP stack + IRQ) burns <strong>3 whole hypervisor CPU cores</strong> before the
                database inside the VM even runs a SQL query! Moving to <code>vhost-user-blk</code> + SPDK cuts latency
                sharply, but still spends ~1 pinned core on the storage/polling daemon.
              </p>
              <Callout kind="production" title="Why Nitro SRD Intentionally Delivers Packets Out-of-Order">
                In a datacenter Clos fabric, TCP hashes a flow onto a single ECMP path; if another tenant’s elephant flow
                congests that switch port, TCP buffers stall and wait for millisecond RTO timers. Because 4 KiB NVMe
                block requests are independent, AWS Nitro’s <strong>SRD</strong> sprays datagrams across many paths
                simultaneously and handles packet reassembly + AES-256-XTS encryption in custom DPU ASIC silicon—crushing
                tail jitter without burning a single host x86 cycle.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'replication-models-chain-primary-raft',
      number: '9.1.2',
      title: 'Chain Replication vs. Primary-Backup vs. Raft-Sharded Block Logs',
      depth: 'mechanism',
      summary:
        'Compare synchronous Chain Replication, Primary-Backup fanout, and Raft-replicated extents with worked quorum latency math, then contrast Amazon EBS against Kubernetes Longhorn and Rook/Ceph.',
      prerequisites: ['Section 9.1.1 (Virtual Block Protocols)'],
      terms: [
        'Chain Replication',
        'Primary-Backup',
        'Raft',
        'Quorum',
        'Amazon EBS',
        'Longhorn',
        'Rook',
        'torn write prevention',
      ],
      slides: [
        {
          id: 'chain-vs-primary-vs-raft',
          title: 'Chain Replication vs. Primary-Backup vs. Raft-Sharded Block Logs',
          subtitle: 'Comparing write latency, NIC bandwidth fanout, read linearizability, and majority quorums on 3 replicas.',
          tag: 'Replication Theory',
          fragments: 2,
          takeaway:
            'Primary-Backup minimizes write RTT (parallel fanout), Chain Replication cuts Head egress to 1× and linearizes reads at the Tail, and Raft-sharded logs commit on majority quorum (2 of 3) to tolerate 1 slow straggler.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="Primary-Backup Fanout (Ceph/EBS Style) vs. Chain Replication Write Path"
                actors={[
                  { id: 'client', label: 'Nitro / RBD Client', sublabel: 'Write LBA 4096' },
                  { id: 'primary', label: 'Primary / Head', sublabel: 'Epoch-Fenced' },
                  { id: 'rep1', label: 'Replica 1 (Rack B)', sublabel: 'Middle / Mirror' },
                  { id: 'rep2', label: 'Replica 2 (Rack C)', sublabel: 'Tail / Mirror' },
                ]}
                steps={[
                  {
                    from: 'client',
                    to: 'primary',
                    label: '1. Write(LBA 4096, epoch=14)',
                    detail: 'Client sends write to current Primary (or Chain Head) tagged with configuration epoch.',
                    cost: '150 μs',
                  },
                  {
                    from: 'primary',
                    to: 'rep1',
                    label: '2a. Primary-Backup: Parallel Fanout to Rep1 & Rep2',
                    detail: 'Primary writes locally and fans out concurrently to Replica 1 and Replica 2 (1 network RTT, but (k-1)× Primary NIC egress).',
                    cost: 'Parallel RTT',
                  },
                  {
                    from: 'primary',
                    to: 'rep2',
                    label: '2b. Alternative Chain: Head → Rep1 → Tail (Rep2)',
                    detail: 'In van Renesse Chain Replication, Head forwards only 1× to Rep1, which forwards to Tail Rep2 — saving Primary NIC bandwidth at the cost of serial hops.',
                    cost: '2 Serial Hops',
                  },
                  {
                    from: 'rep1',
                    to: 'primary',
                    label: '3. Durable NVMe/WAL ACK',
                    detail: 'Replicas persist to power-loss-protected NVMe/WAL and acknowledge.',
                    cost: '40 μs PLP',
                    kind: 'return',
                  },
                  {
                    from: 'primary',
                    to: 'client',
                    label: '4. Client ACK (Committed)',
                    detail: 'Primary (or Chain Tail) ACKs client once required replicas commit — preventing stale or torn reads.',
                    cost: '~490–720 μs',
                    kind: 'return',
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Three Replication Topologies (N = 3 Replicas)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Primary-Backup Fanout (Ceph RADOS / EBS mirrors):</strong> Primary writes locally and sends to <span className="mono">k-1</span> backups in parallel. Lowest write latency, <span className="mono">(k-1)×</span> Primary NIC cost; relies on external Paxos Monitors for failover.
                      </li>
                      <li>
                        <strong>Chain Replication (van Renesse):</strong> Writes flow <span className="mono">Head → Mid → Tail</span>; reads go only to <span className="mono">Tail</span>. Halves Head NIC egress and guarantees strict linearizability, at <span className="mono">O(k)</span> write latency.
                      </li>
                      <li>
                        <strong>Raft-Sharded Block Logs (Mayastor / EBS control shards):</strong> Leader commits on majority quorum <span className="mono">Q = ⌊N/2⌋ + 1 = 2</span> and elects a new leader in ~100 ms without a separate monitor cluster.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Worked Commit Math (150-Microsecond Rack RTT, 40-Microsecond NVMe)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Primary-Backup (all 3 sync):</strong> <span className="mono">75 μs (C→P) + 40 μs + 150 μs (parallel RTT) + 75 μs (P→C) ≈ 340–490 μs</span>. One slow replica stalls commit until epoch-fenced!
                      </li>
                      <li>
                        <strong>Chain Replication (3 nodes):</strong> <span className="mono">75 + 40 + 75 + 40 + 75 + 40 + 75 ≈ 420–720 μs</span> (every hop adds one-way transit + local persist in series).
                      </li>
                      <li>
                        <strong>Raft Quorum (<span className="mono">Q = 2/3</span>):</strong> Leader persists locally + sends to 2 followers, committing as soon as the <strong>faster 1 of 2</strong> ACKs—absorbing a 5 ms garbage-collection stall on the third disk!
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
                Step through the <code>SequenceDiagram</code> above using <strong>Next</strong> to compare the parallel
                Primary-Backup fanout against the serial Chain path, then inspect the worked 3-replica numbers below:
              </p>
              <ul>
                <li>
                  <strong>Why Primary-Backup wins for random 4 KiB NVMe writes:</strong> A client cares about tail
                  latency. Parallel fanout pays only 1 inter-rack round trip instead of chaining hops through{' '}
                  <code>Head → Mid → Tail</code>.
                </li>
                <li>
                  <strong>Why Raft-sharded data paths vs. Monitor-fenced Primary-Backup diverge:</strong> Running a full
                  Raft state machine per 4 KiB block costs log serialization and index overhead, so systems like Ceph
                  and EBS keep the <em>control plane</em> on Paxos/Raft (issuing configuration epochs) while keeping the{' '}
                  <em>data path</em> on thin Primary-Backup mirrors—or shard volumes into many independent Raft/Paxos
                  log groups (e.g., EBS partition logs, OpenEBS Mayastor).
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
          fragments: 2,
          takeaway:
            'Amazon EBS isolates volumes onto dedicated multi-rack NVMe storage fleets with async S3 snapshots; Longhorn spins up lightweight per-volume controller pods; Rook/Ceph runs a shared petabyte-scale cluster.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical 4 KiB Random Read p99 Latency Across Distributed Block Architectures (Log Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Local NVMe (unreplicated baseline)',
                    sublabel: 'Direct PCIe Gen4',
                    value: 80,
                    displayValue: '~80 μs',
                    tone: 'ok',
                  },
                  {
                    label: 'Amazon EBS io2 Block Express',
                    sublabel: 'Nitro DPU + SRD multipath',
                    value: 450,
                    displayValue: '~450 μs',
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
                footnote="Toggle Log vs Linear above: Longhorn v2 (SPDK engine) closes much of the v1 TCP gap by bypassing host kernel filesystems directly onto NVMe."
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Amazon EBS: Single-AZ Synchronous + Async S3
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      EBS splits volumes into striped partitions across dedicated NVMe storage servers in multiple racks{' '}
                      <em>within a single Availability Zone (AZ)</em> (hitting 99.999% durability on <span className="mono">io2</span>).
                      Cross-AZ durability comes from incremental <strong>EBS Snapshots</strong> streamed asynchronously
                      to multi-AZ S3—or application-level cross-AZ replication when RPO=0 across AZ failures is required.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Kubernetes CSI: Longhorn vs. Rook (Ceph)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Longhorn</strong> isolates blast radius by creating one dedicated micro-engine controller
                      pod + 2–3 replica pods per PVC (simple ops for 3–25 node K8s clusters, native S3 incremental
                      backups; v2 adds SPDK). <strong>Rook/Ceph</strong> runs a unified cluster-wide RADOS/CRUSH engine—ideal
                      when you need petabytes of shared Block (RBD) + POSIX (CephFS) + Object (RGW).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Toggle the chart between <strong>Log</strong> and <strong>Linear</strong> scale to appreciate the latency
                gap between hardware-offloaded disaggregated storage (EBS Nitro), kernel-bypass cluster storage (Ceph
                BlueStore), and user-space Go-over-TCP Kubernetes storage (Longhorn v1).
              </p>
              <Callout kind="invariant" title="Blast Radius vs. Operational Complexity in Kubernetes">
                Longhorn’s per-volume micro-engine pattern means a bug or crash in Volume A’s controller pod does not
                crash Volume B—making upgrades fearless on small clusters. Rook/Ceph shares one distributed RADOS plane
                across the whole cluster: far higher aggregate throughput and multi-protocol flexibility, in exchange for
                needing real Ceph operational expertise.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-ebs-replication-tradeoff',
          title: 'Retrieval Check: Block Replication & Single-AZ Commit Physics',
          subtitle: 'Apply network latency invariants and replication topology trade-offs to cloud block SLAs.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An architect proposes configuring a cloud block engine (like Amazon EBS) to replicate every 4 KiB random write synchronously across 3 geographically separated Availability Zones (20 km apart) so the block volume automatically survives a full AZ outage with zero data loss."
              prompt="Why do Amazon EBS io2 volumes replicate synchronously across racks inside ONE Availability Zone and use asynchronous S3 snapshots for cross-AZ durability instead?"
              options={[
                {
                  id: 'a',
                  label: 'S3 cannot store block snapshots across multiple Availability Zones.',
                  detail: 'S3 buckets are pinned to a single physical rack',
                },
                {
                  id: 'b',
                  label: 'Cross-AZ speed-of-light fiber RTT (1–2+ ms) would multiply 4 KiB random-write p99 latency 3–5×, breaking sub-millisecond block-device SLAs; cross-AZ durability is handled asynchronously via S3 snapshots or DB-layer replication.',
                  detail: 'Speed-of-light propagation delay over 20–50 km fiber dominates sub-ms NVMe I/O',
                },
                {
                  id: 'c',
                  label: 'NVMe drives physically cannot accept writes over routed L3 subnets.',
                  detail: 'NVMe-oF and SRD only operate within L2 VLANs',
                },
                {
                  id: 'd',
                  label: 'Nitro DPU cards only support 1 replica per volume.',
                  detail: 'Hardware offload cannot fan out to 3 targets',
                },
              ]}
              correctId="b"
              explanation="Fiber propagation between AZs separated by 10–50 km adds ~0.5–2 ms per round trip, which makes synchronous cross-AZ commits far too slow for sub-millisecond NVMe block storage (io2 Block Express). EBS therefore replicates synchronously across power/rack domains inside one AZ and streams incremental snapshots asynchronously to regional multi-AZ S3."
            />
          ),
          notes: (
            <p>
              Keep the physical boundary in mind: inside a single AZ, rack-to-rack RTT is tens of microseconds, allowing
              sub-millisecond synchronous replication. Across AZs (10–50 km of fiber), speed-of-light propagation imposes a
              hard <code>~1–2 ms</code> floor—which is why multi-AZ RPO=0 durability belongs either at a quorum-replicated
              database layer (PostgreSQL sync standby / CockroachDB) or specialized multi-region replicated block layers
              where teams explicitly accept multi-millisecond write latency.
            </p>
          ),
        },
      ],
    },
  ],
};
