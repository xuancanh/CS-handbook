import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';
import { NvmeZnsFdpQueueLab } from './labs/NvmeZnsFdpQueueLab';

const SPDK_POLL_CODE = `// SPDK Userspace Polled-Mode NVMe Loop (zero syscalls, zero IRQs)
static void read_done_cb(void *ctx, const struct spdk_nvme_cpl *cpl) {
    struct io_req *req = ctx;
    if (spdk_nvme_cpl_is_error(cpl)) { /* handle NVMe SCT/SC */ }
    req->completed = true;
}

int poll_reactor_core(struct spdk_nvme_ns *ns, struct spdk_nvme_qpair *qp,
                      void *dma_hugepage_buf, struct io_req *req) {
    // 1. Submit 64B SQE directly to pinned userspace DMA ring + MMIO doorbell
    int rc = spdk_nvme_ns_cmd_read(ns, qp, dma_hugepage_buf,
                                   /*lba=*/4096, /*lba_count=*/8,
                                   read_done_cb, req, /*io_flags=*/0);
    if (rc != 0) return rc;

    // 2. Poll local DRAM CQ Phase Tag in tight userspace loop (no context switch!)
    while (!req->completed) {
        spdk_nvme_qpair_process_completions(qp, /*max_completions=*/0);
    }
    return 0;
}`;

export const nvmeofAndSpdkTopic: Topic = {
  id: 'nvmeof-and-spdk',
  number: '4.3',
  title: 'NVMe-oF Fabrics (RoCEv2 vs. NVMe/TCP) & SPDK Polled Drivers',
  summary:
    'Extending NVMe queues over disaggregated data-center fabrics with RDMA RoCEv2 vs. NVMe/TCP, bypassing kernel interrupts/locks with SPDK, 2024–2026 io_uring passthrough SOTA, and interactive Queue + WA simulation.',
  status: 'ready',
  sections: [
    {
      id: 'nvmeof-spdk-sota-lab',
      number: '4.3.1',
      title: 'NVMe-oF Fabrics, SPDK Userspace Drivers & Production Triage',
      depth: 'sota',
      summary:
        'Capsule-based NVMe over Fabrics, RoCEv2 lossless RDMA vs. NVMe/TCP tail latency, SPDK vfio-pci polled reactors, 2024–2026 Linux io_uring NVMe passthrough, and the interactive Chapter 4 Lab.',
      terms: ['NVMe-oF', 'RoCEv2', 'NVMe/TCP', 'SPDK', 'vfio-pci', 'io_uring', 'IORING_OP_URING_CMD'],
      slides: [
        {
          id: 'nvmeof-rocev2-vs-tcp',
          title: 'Stage 4 — NVMe-oF: Extending Queues Across the Network Fabric',
          subtitle: 'Replacing PCIe MMIO doorbells with network Capsules over RDMA (RoCEv2) or standard TCP.',
          tag: 'Disaggregated Storage',
          fragments: 1,
          takeaway:
            'NVMe-oF preserves the exact 64B SQE / 16B CQE queue abstraction over fabrics via Capsules; RoCEv2 adds ~10–15 μs fabric overhead with NIC zero-copy (but demands lossless PFC/ECN tuning), while NVMe/TCP runs over any Ethernet switch at ~25–45 μs overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="End-to-End 4 KiB Random Read Latency (Local PCIe vs. Disaggregated NVMe-oF)"
                defaultScale="linear"
                items={[
                  { label: 'Local PCIe Gen5 NVMe (SPDK)', sublabel: 'No fabric hop', value: 58, displayValue: '~58 μs', tone: 'ok' },
                  { label: 'NVMe-oF / RDMA (RoCEv2 100GbE)', sublabel: 'NIC zero-copy DMA', value: 75, displayValue: '~75 μs (p99 ~110 μs)', tone: 'teal' },
                  { label: 'NVMe-oF / TCP (Kernel + CRC32C)', sublabel: 'Standard Ethernet', value: 115, displayValue: '~115 μs (p99 ~210 μs)', tone: 'accent' },
                  { label: 'Legacy iSCSI over TCP', sublabel: 'SCSI translation + locks', value: 240, displayValue: '~240 μs (p99 ~550 μs)', tone: 'danger' },
                ]}
              />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      NVMe/RDMA (RoCEv2 / InfiniBand)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Data Path:</strong> NIC RNIC reads/writes host RAM directly via RDMA Read/Write without waking target/initiator CPUs.</li>
                      <li><strong>Capsule Mapping:</strong> SQE travels in an RDMA Send capsule; optional In-Capsule Data avoids an extra RTT for small writes.</li>
                      <li><strong>Operational Trap:</strong> Requires DCQCN/ECN + Priority Flow Control (PFC); misconfigured PFC triggers <strong>pause-frame deadlock storms</strong> across ToR switches!</li>
                    </ul>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      NVMe/TCP (RFC-Standard Ethernet Transport)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Data Path:</strong> Wraps SQEs/CQEs in TCP PDUs (<code>H2CData</code> / <code>C2HData</code>) with optional hardware-offloaded CRC32C digests.</li>
                      <li><strong>Per-Queue TCP Socket:</strong> Each NVMe SQ/CQ pair maps 1:1 to a dedicated TCP socket pinned to a core (eliminating head-of-line blocking across cores!).</li>
                      <li><strong>Why Cloud Loves It:</strong> Works across routed L3 Spine-Leaf Ethernet with zero PFC/lossless fabric headaches (e.g., AWS EBS / Lightbits / Ceph).</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Unlike <strong>iSCSI</strong>, which translates block requests into legacy single-queue SCSI CDBs before
                talking to disks, <strong>NVMe over Fabrics (NVMe-oF)</strong> maps the native NVMe Submission/Completion
                Queue model directly onto fabric transports using <strong>Capsules</strong> (Command Capsules carrying
                the 64-byte SQE, Response Capsules carrying the 16-byte CQE).
              </p>
              <p>
                A key insight explaining why <strong>NVMe/TCP</strong> outperforms iSCSI by 2–3× even over identical
                Ethernet NICs is <strong>multi-queue socket affinity</strong>: each core&apos;s NVMe queue pair opens its
                own TCP connection pinned via RSS/SO_INCOMING_NAPI_ID, preserving lockless core isolation end to end.
              </p>
            </>
          ),
        },
        {
          id: 'spdk-polled-mode-drivers',
          title: 'Stage 4/5 — SPDK Userspace Polled-Mode NVMe Drivers',
          subtitle: 'Bypassing the Linux kernel VFS, blk-mq, interrupts, and syscall context switches entirely.',
          tag: 'Userspace Bypass',
          fragments: 1,
          takeaway:
            'SPDK binds the PCIe BAR directly into userspace via vfio-pci/IOMMU, pins hugepage DMA buffers, and runs lockless run-to-completion reactors that poll CQ Phase bits—scaling 10M+ IOPS per server.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="SPDK Userspace Polled NVMe Read Loop"
                filename="spdk_polled_read.c"
                language="c"
                code={SPDK_POLL_CODE}
                steps={[
                  {
                    title: 'Completion Callback (No Kernel SoftIRQ)',
                    lines: [2, 3, 4, 5, 6],
                    tag: 'Zero IRQ',
                    explanation:
                      'Executed inline on the exact same reactor thread that polls the completion queue—no mutexes, no cross-core wakeup, and warm L1 cache.',
                  },
                  {
                    title: 'Direct Userspace SQE Submission',
                    lines: [10, 11, 12, 13],
                    tag: 'vfio-pci DMA',
                    explanation:
                      'dma_hugepage_buf is pre-pinned via IOMMU/vfio-pci (2 MiB/1 GiB hugepages). SPDK writes the 64B SQE and rings the MMIO doorbell directly from Ring 3!',
                  },
                  {
                    title: 'Polled-Mode CQ Phase Check',
                    lines: [16, 17, 18],
                    tag: 'Polled Reactor',
                    explanation:
                      'Instead of sleeping on read()/epoll() and paying ~1–3 μs syscall + IRQ + context-switch tax, the pinned reactor core polls CQ[head].Phase in local DRAM.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="The SPDK Trade-Off: 100% Core Burn vs. Elastic Sharing">
                  Because an SPDK reactor spins in a tight polling loop, <code>top</code> always shows{' '}
                  <strong>100% CPU utilization</strong> even at 1% I/O load! Use SPDK for dedicated storage appliances,
                  NVMe-oF targets, and ultra-low-latency engines (ScyllaDB/Seastar, Ceph Crimson) where cores are
                  permanently dedicated to I/O; use kernel <code>io_uring</code> when sharing CPU elastically with
                  application pods.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                On a modern PCIe Gen5 SSD capable of 3M+ IOPS, the hardware takes only ~50–80 μs, leaving{' '}
                <strong>very little CPU budget per I/O</strong> (~1,000–2,000 cycles at 3 GHz if a single core drives
                1.5M IOPS). Crossing the Ring 3 → Ring 0 syscall boundary, traversing VFS + <code>blk-mq</code> +
                block-layer timers, and fielding an MSI-X hardware interrupt easily burns 5,000–10,000 cycles per I/O.
              </p>
              <p>
                <strong>SPDK (Storage Performance Development Kit)</strong> removes the kernel from the data path
                completely: during initialization, <code>vfio-pci</code> maps the NVMe controller&apos;s PCIe BAR0
                doorbells into the process virtual address space and programs the hardware IOMMU for safe userspace DMA
                into hugepages. Thereafter, every I/O runs entirely in Ring 3 with zero syscalls, zero locks, and zero
                interrupts.
              </p>
            </>
          ),
        },
        {
          id: 'sota-2024-2026-triage',
          title: 'Stage 5/6 — 2024–2026 SOTA: io_uring NVMe Passthrough & Triage',
          subtitle: 'Getting near-SPDK throughput inside the Linux kernel + verified nvme-cli production inspection.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway:
            'Linux io_uring IORING_OP_URING_CMD (/dev/ngXnY) + IOPOLL delivers near-SPDK IOPS without detaching the kernel driver, while nvme-cli inspects ZNS, FDP, and smart-log health live.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2024–2026 Kernel SOTA: io_uring NVMe Passthrough
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong><code>/dev/ngXnY</code> (NVMe Generic Char Dev):</strong> Bypasses the block layer (<code>bio</code>/<code>request</code>) while retaining kernel ownership &amp; multi-tenant safety.</li>
                    <li><strong><code>IORING_OP_URING_CMD</code> + <code>IORING_SETUP_SQE128</code>:</strong> Passes a raw 64B NVMe SQE (including ZNS Zone Append &amp; FDP PID) straight into <code>io_uring</code> with <code>IOPOLL</code> and registered fixed buffers.</li>
                    <li><strong>Linux 6.x FDP &amp; NVMe/TCP Zero-Copy:</strong> Native write-lifetime hints + <code>nvme-tcp</code> DDP/CRC offload.</li>
                  </ul>
                </div>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Staff Triage Playbook (nvme-cli &amp; sysfs)
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.73rem',
                        background: 'var(--bg-code)',
                        padding: '0.5rem',
                        borderRadius: 5,
                        lineHeight: 1.55,
                      }}
                    >
                      nvme list -v<br />
                      nvme smart-log /dev/nvme0<br />
                      nvme zns report-zones /dev/nvme0n1<br />
                      nvme fdp status /dev/nvme0n1<br />
                      cat /sys/block/nvme0n1/mq/*/cpu_list
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Production Debugging Check: Verify Queue-to-CPU Affinity">
                If an NVMe node exhibits high <code>%softirq</code> or uneven core saturation, inspect{' '}
                <code>/sys/block/nvme0n1/mq/*/cpu_list</code> and <code>/proc/interrupts</code>. Misconfigured{' '}
                <code>irqbalance</code> or fewer MSI-X vectors than CPU cores forces cross-NUMA completion bouncing,
                doubling p99 latency!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Historically, teams had a binary choice: pay the Linux block-layer tax or unbind drives from the kernel
                via <code>vfio-pci</code> for SPDK (losing standard admin tools, Prometheus node exporters, and multi-app
                sharing). Linux&apos;s <code>io_uring</code> NVMe passthrough (<code>/dev/ng0n1</code> +{' '}
                <code>IORING_OP_URING_CMD</code> + <code>IORING_SETUP_IOPOLL</code>) bridges this gap cleanly—achieving
                ~85–95% of SPDK IOPS while keeping the drive managed by the OS.
              </p>
            </>
          ),
        },
        {
          id: 'lab-nvme-zns-fdp',
          title: 'Stage 6 — Interactive Lab: Queue Scaling & ZNS/FDP Placement',
          subtitle: 'Experiment with AHCI lock collapse, SPDK polling, and hot/cold write amplification.',
          tag: 'Interactive Lab',
          visual: <NvmeZnsFdpQueueLab />,
          terms: ['AHCI', 'NVMe', 'SPDK', 'ZNS', 'FDP', 'Write Amplification'],
          notes: (
            <p>
              Use <strong>Part A</strong> to scale host cores from 1 → 64 and watch AHCI&apos;s single spinlock collapse
              while NVMe and SPDK scale linearly. Then switch to <strong>Part B</strong> and click{' '}
              <em>Burst 12 Mixed Writes</em> to observe how unhinted FTLs strand cold SSTable pages inside hot victim
              blocks (driving WA above 2–3×), whereas ZNS and FDP isolate streams cleanly at <code>WA ≈ 1.0×</code>.
            </p>
          ),
        },
        {
          id: 'check-nvmeof-spdk',
          title: 'Retrieval Check: NVMe-oF Transports & SPDK Bypass',
          subtitle: 'Select the right fabric transport and driver stack for predictable disaggregated storage.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A fintech platform builds a disaggregated NVMe-oF storage cluster over standard L3 spine-leaf Ethernet switches where Priority Flow Control (PFC) is disabled by network policy. Meanwhile, on the storage target server itself, 16 dedicated CPU cores run a custom storage engine needing 4M+ IOPS at sub-60 μs local NVMe latency with zero interrupt jitter."
              prompt="Which fabric transport + local driver combination fits BOTH constraints?"
              options={[
                {
                  id: 'a',
                  label: 'NVMe/RoCEv2 over L3 Ethernet without PFC/ECN, paired with kernel AHCI SATA emulation.',
                  detail: 'RoCEv2 without lossless tuning suffers severe packet drops and go-back-N retransmits.',
                },
                {
                  id: 'b',
                  label: 'iSCSI over TCP paired with standard buffered VFS write() syscalls.',
                  detail: 'Single-queue SCSI framing and buffered page cache copies destroy sub-60 μs targets.',
                },
                {
                  id: 'c',
                  label: 'NVMe/FC (Fibre Channel) over Ethernet switches paired with irqbalance.',
                  detail: 'Fibre Channel requires dedicated FC HBAs/switches, not standard L3 Ethernet.',
                },
                {
                  id: 'd',
                  label: 'NVMe/TCP across the L3 Ethernet fabric (1 TCP socket per SQ/CQ pair), paired with SPDK vfio-pci polled-mode reactors on the dedicated storage target.',
                  detail: 'NVMe/TCP thrives on standard routed Ethernet; SPDK eliminates syscall/IRQ jitter on dedicated cores.',
                },
              ]}
              correctId="d"
              explanation="Because network policy forbids PFC/lossless Ethernet, RoCEv2 will suffer severe tail-latency collapses under congestion; NVMe/TCP provides native multi-queue per-core TCP connections over standard routed Ethernet. On the storage target with dedicated I/O cores, SPDK binds via vfio-pci and polls CQ Phase tags in userspace hugepages, eliminating kernel locks, syscalls, and interrupt jitter."
            />
          ),
          terms: ['NVMe/TCP', 'RoCEv2', 'PFC', 'SPDK', 'vfio-pci'],
          notes: (
            <p>
              Always match the transport to the network team&apos;s operational maturity: lossless RoCEv2 shines in
              tightly controlled AI/HPC racks, while NVMe/TCP dominates general-purpose cloud and enterprise Ethernet.
            </p>
          ),
        },
      ],
    },
  ],
};
