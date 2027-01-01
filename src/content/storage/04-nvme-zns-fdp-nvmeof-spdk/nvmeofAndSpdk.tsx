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
    'Extending NVMe queues over disaggregated data-center fabrics with RDMA RoCEv2 vs. NVMe/TCP, bypassing kernel interrupts/locks with SPDK, 2024–2026 io_uring passthrough SOTA, and interactive Queue + WAF simulation.',
  status: 'ready',
  sections: [
    {
      id: 'nvmeof-spdk-sota-lab',
      number: '4.3.1',
      title: 'NVMe-oF Fabrics, SPDK Userspace Drivers & Production Triage',
      depth: 'sota',
      summary:
        'Capsule-based NVMe over Fabrics, RoCEv2 lossless RDMA vs. NVMe/TCP tail latency, SPDK vfio-pci polled reactors, 2024–2026 Linux io_uring NVMe passthrough, and the interactive Chapter 4 Lab.',
      terms: ['NVMe-oF', 'RDMA', 'RoCEv2', 'PFC', 'ECN', 'DCQCN', 'NVMe/TCP', 'SPDK', 'PMD', 'io_uring', 'IORING_SETUP_IOPOLL'],
      slides: [
        {
          id: 'nvmeof-rocev2-vs-tcp',
          title: 'NVMe-oF: Extending Queues Across the Network Fabric',
          subtitle: 'Replacing local PCIe MMIO doorbells with network Capsules over RDMA (RoCEv2) or standard routed NVMe/TCP.',
          tag: 'Disaggregated Storage',
          fragments: 2,
          takeaway:
            'NVMe-oF preserves the native 64B SQE / 16B CQE queue model over network Capsules; RoCEv2 adds ~15–20 μs via NIC zero-copy RDMA (requiring lossless PFC/ECN/DCQCN), while NVMe/TCP runs over any routed Ethernet at ~50–60 μs overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="End-to-End 4 KiB Random Read Latency (Local PCIe vs. Disaggregated NVMe-oF)"
                defaultScale="linear"
                items={[
                  { label: 'Local PCIe Gen5 NVMe (SPDK)', sublabel: 'No network hop', value: 58, displayValue: '~58 μs', tone: 'ok' },
                  { label: 'NVMe-oF / RDMA (RoCEv2 100GbE)', sublabel: 'RNIC zero-copy DMA', value: 75, displayValue: '~75 μs (p99 ~110 μs)', tone: 'teal' },
                  { label: 'NVMe-oF / TCP (Routed Ethernet)', sublabel: 'Per-core TCP + CRC32C', value: 115, displayValue: '~115 μs (p99 ~210 μs)', tone: 'accent' },
                  { label: 'Legacy iSCSI over TCP', sublabel: 'SCSI CDB translation + locks', value: 240, displayValue: '~240 μs (p99 ~550 μs)', tone: 'danger' },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">On-Canvas Fabric Acronym &amp; Congestion Primer</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <div style={{ minWidth: 0 }}>
                      <strong>NVMe-oF (NVMe over Fabrics):</strong> Wraps 64B SQEs and 16B CQEs into network{' '}
                      <strong>Capsules</strong> instead of local PCIe reads.{' '}
                      <strong>RDMA (Remote Direct Memory Access):</strong> Lets an <strong>RNIC</strong> (RDMA NIC) read
                      or write remote server RAM without waking either CPU.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>RoCEv2 (RDMA over Converged Ethernet v2):</strong> Runs RDMA over UDP/IP, relying on{' '}
                      <strong>PFC</strong> (Priority Flow Control pause frames), <strong>ECN</strong> (Explicit Congestion
                      Notification switch marks), and <strong>DCQCN</strong> (rate throttling) to prevent packet loss.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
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
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Data Path:</strong> RNIC DMAs directly into remote host memory; optional <em>In-Capsule Data</em> saves a round-trip for small writes.</li>
                      <li><strong>Operational Trap:</strong> Needs lossless fabric tuning (PFC + ECN + DCQCN); misconfigured PFC triggers <strong>pause-frame deadlock storms</strong> across ToR switches!</li>
                    </ul>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      NVMe/TCP (Standard Ethernet Transport)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li><strong>Data Path:</strong> Encapsulates SQEs/CQEs inside TCP PDUs (<code>H2CData</code> / <code>C2HData</code>) with optional hardware <code>CRC32C</code> digests.</li>
                      <li><strong>Per-Core Socket:</strong> Maps 1 SQ/CQ pair to 1 dedicated TCP socket—running cleanly over routed L3 Spine-Leaf Ethernet (AWS EBS, Lightbits, Ceph).</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk top-to-bottom through the four latency bars in the <code>MetricChart</code>:
              </p>
              <ol>
                <li>
                  <strong>Local PCIe Gen5 (~58 μs) vs. NVMe/RDMA RoCEv2 (~75 μs):</strong> Disaggregating flash across
                  a 100GbE rack via RoCEv2 adds only ~17 μs! Why so fast? The RNIC bypasses the Linux TCP/IP stack on
                  both initiator and target, using Remote DMA to push/pull 4 KiB pages straight into memory.
                </li>
                <li>
                  <strong>Why RoCEv2 needs PFC + ECN + DCQCN:</strong> Traditional RDMA cards use brittle{' '}
                  <em>Go-Back-N</em> retransmission—a single dropped packet craters throughput. Switches therefore mark{' '}
                  <strong>ECN</strong> bits as queues build so senders throttle via <strong>DCQCN</strong>, with{' '}
                  <strong>PFC</strong> pause frames as a last-resort safety net to stop buffer overflow.
                </li>
                <li>
                  <strong>NVMe/TCP (~115 μs) vs. Legacy iSCSI (~240 μs):</strong> Even over identical standard Ethernet
                  TCP, NVMe/TCP cuts latency in half compared to iSCSI because it preserves NVMe&apos;s lockless{' '}
                  <strong>multi-queue model</strong> (1 pinned TCP connection per core queue pair via{' '}
                  <code>SO_INCOMING_NAPI_ID</code>) with zero SCSI CDB translation locks.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'spdk-polled-mode-drivers',
          title: 'SPDK Userspace Polled-Mode Drivers (PMD): Eliminating IRQ Storms',
          subtitle: 'Bypassing the Linux kernel VFS, blk-mq, syscalls, and interrupt storms by polling host DRAM in userspace.',
          tag: 'Userspace Bypass',
          fragments: 2,
          takeaway:
            'SPDK binds the PCIe BAR directly into userspace via vfio-pci/IOMMU, pins hugepage DMA buffers, and runs lockless Polled-Mode Driver (PMD) loops that check CQ Phase bits—scaling 10M+ IOPS per server.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Kernel IRQs Break (IRQ Interrupt Storm)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    An <strong>IRQ (Interrupt Request)</strong> forces the CPU to pause, switch from Ring 3 (userspace)
                    into Ring 0 (kernel), traverse VFS + <code>blk-mq</code>, and wake a thread (~5,000–10,000 cycles). At
                    2M+ IOPS, millions of IRQs/sec create an <strong>IRQ interrupt storm</strong> that saturates CPU cores!
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    SPDK &amp; PMD (Polled-Mode Driver) Defined
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>SPDK (Storage Performance Development Kit)</strong> uses <code>vfio-pci</code> + hardware{' '}
                    <strong>IOMMU</strong> to map PCIe doorbells into userspace and pin <strong>Hugepages</strong>. A{' '}
                    <strong>PMD (Polled-Mode Driver)</strong> checks the CQ Phase bit in a tight loop—zero syscalls, zero
                    locks, zero IRQs!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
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
                      lines: [10, 11, 12, 13, 14],
                      tag: 'vfio-pci DMA',
                      explanation:
                        'dma_hugepage_buf is pre-pinned via IOMMU/vfio-pci (2 MiB/1 GiB hugepages). SPDK writes the 64B SQE and rings the MMIO doorbell directly from Ring 3!',
                    },
                    {
                      title: 'Polled-Mode CQ Phase Check',
                      lines: [16, 17, 18, 19],
                      tag: 'Polled Reactor',
                      explanation:
                        'Instead of sleeping on read()/epoll() and paying ~1–3 μs syscall + IRQ + context-switch tax, the pinned reactor core polls CQ[head].Phase in local DRAM.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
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
                Do the CPU cycle budget math first: at 3 GHz, driving 2,000,000 IOPS on a single core leaves only{' '}
                <code>3 × 10⁹ / 2 × 10⁶ = 1,500 cycles</code> per I/O! Crossing the Ring 3 → Ring 0 syscall boundary,
                allocating a kernel <code>bio</code>/<code>request</code>, and servicing an MSI-X IRQ easily burns{' '}
                <code>5,000–10,000 cycles</code>—so the CPU hits 100% before the SSD breaks a sweat.
              </p>
              <p>
                Walk through the three highlighted steps in <code>spdk_polled_read.c</code>:
              </p>
              <ol>
                <li>
                  <strong>Lines 2–6 (<code>read_done_cb</code>):</strong> Unlike kernel SoftIRQs that run in interrupt
                  context, SPDK calls your completion function directly on the polling thread—so your application state
                  is already hot in L1/L2 cache.
                </li>
                <li>
                  <strong>Lines 10–14 (<code>spdk_nvme_ns_cmd_read</code>):</strong> Writes the 64B SQE into pinned
                  userspace hugepage memory and updates the PCIe BAR0 doorbell directly from Ring 3 (mapped once at startup
                  via <code>vfio-pci</code> + IOMMU protection).
                </li>
                <li>
                  <strong>Lines 16–19 (<code>while (!req-&gt;completed)</code>):</strong> The reactor polls the cacheable
                  CQ Phase bit in local DRAM. Zero context switches, zero IRQ jitter, ~100–300 cycles total CPU cost!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sota-2024-2026-triage',
          title: '2024–2026 SOTA: io_uring NVMe Passthrough & Production Triage',
          subtitle: 'Near-SPDK throughput inside the Linux kernel via IORING_SETUP_IOPOLL + raw SQE passthrough, plus live nvme-cli diagnostics.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway:
            'Linux io_uring IORING_OP_URING_CMD (/dev/ngXnY) + IORING_SETUP_IOPOLL delivers near-SPDK IOPS without detaching the kernel driver, while nvme-cli inspects ZNS, FDP, and smart-log health live.',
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
                    2024–2026 Kernel SOTA: io_uring Passthrough
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong><code>io_uring</code>:</strong> Shared kernel/userspace submission &amp; completion ring
                      buffers—submitting batches of I/Os without per-request syscalls.
                    </li>
                    <li>
                      <strong>Passthrough (<code>/dev/ngXnY</code>):</strong> NVMe generic character device sends raw 64B
                      SQEs (<code>IORING_OP_URING_CMD</code> + <code>IORING_SETUP_SQE128</code>, including ZNS Zone
                      Append &amp; FDP PIDs) straight past the block layer!
                    </li>
                    <li>
                      <strong><code>IORING_SETUP_IOPOLL</code>:</strong> Polls NVMe CQ rings inside the kernel instead of
                      taking MSI-X interrupts—delivering ~85–95% of SPDK speed while keeping standard OS ownership.
                    </li>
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
                Historically, teams faced an uncomfortable binary choice: pay the Linux block-layer tax or unbind drives
                from the kernel via <code>vfio-pci</code> for SPDK (losing <code>nvme-cli</code>, Prometheus disk metrics,
                and multi-app sharing). Linux <strong><code>io_uring</code> NVMe passthrough</strong> solves this:
              </p>
              <ul>
                <li>
                  <strong>Why <code>/dev/ng0n1</code> + <code>IORING_SETUP_IOPOLL</code> works:</strong> Opening the
                  NVMe generic char device bypasses Linux <code>bio</code>/<code>request</code> allocation and filesystem
                  locks, while <code>IORING_SETUP_IOPOLL</code> suppresses IRQ storms by polling completions cleanly.
                </li>
              </ul>
              <p>
                Walk through what each command in the <strong>Staff Triage Playbook</strong> verifies live on a host:
              </p>
              <ol>
                <li><code>nvme list -v</code> — confirms PCIe link speed/width (e.g., Gen5 x4) and namespace IDs.</li>
                <li><code>nvme smart-log /dev/nvme0</code> — checks thermal throttling, media errors, and NAND wear %.</li>
                <li><code>nvme zns report-zones</code> — inspects ZNS zone states, Write Pointers, and Zone Capacity.</li>
                <li><code>nvme fdp status</code> — inspects active FDP Reclaim Unit Handles (RUHs) and PIDs.</li>
                <li><code>/sys/block/nvme0n1/mq/*/cpu_list</code> — verifies 1:1 <code>blk-mq</code> queue-to-core affinity.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'lab-nvme-zns-fdp',
          title: 'Interactive Lab: Queue Scaling & ZNS/FDP Placement',
          subtitle: 'Experiment with AHCI lock collapse, SPDK polling, and hot/cold write amplification.',
          tag: 'Interactive Lab',
          visual: <NvmeZnsFdpQueueLab />,
          terms: ['AHCI', 'NVMe', 'SPDK', 'ZNS', 'FDP', 'WAF'],
          notes: (
            <>
              <p>
                Run both structured experiments in the lab above to see every Chapter 4 mechanism in action:
              </p>
              <ol>
                <li>
                  <strong>Experiment A — Multi-Core Queue Scaling (Part A: AHCI vs NVMe vs SPDK):</strong> Start at{' '}
                  <code>Cores: 1</code>, <code>QD/core: 16</code>, and compare <code>AHCI SATA</code> vs.{' '}
                  <code>NVMe Kernel IRQ</code> vs. <code>SPDK Userspace Polled</code>. Now scale <code>Cores</code>{' '}
                  from <code>1 → 16 → 64</code>: watch AHCI plateau below <code>95K IOPS</code> as{' '}
                  <code>Lock Wait</code> balloons past <code>80%</code>, while NVMe scales via 64 private{' '}
                  <code>SQ/CQ</code> pairs and SPDK eliminates kernel/IRQ tax (<code>0% kern</code>) to push{' '}
                  <code>4.8M IOPS</code> at ~64 μs p99!
                </li>
                <li>
                  <strong>Experiment B — Log-on-Log WAF Explosion (Part B: FTL vs ZNS vs FDP WA):</strong> Keep{' '}
                  <code>Standard Block FTL (Mixed)</code> and <code>OP: 7%</code>, then click{' '}
                  <em>Burst 12 Mixed Writes</em> three times. Watch Hot (<code>H</code>) pages turn stale while Cold (
                  <code>C</code>) SSTable pages remain stranded inside victim erase blocks—forcing{' '}
                  <code>GC Page Copies</code> and driving <code>Write Amplification (WA)</code> above <code>2.0×</code>.
                  Toggle <code>OP: 28%</code> to see extra over-provisioning delay GC without stopping it. Finally click{' '}
                  <em>Reset</em>, switch to <code>ZNS</code> or <code>FDP</code>, run <em>Burst 12 Mixed Writes</em> +{' '}
                  <em>+24 Writes</em>, and verify <code>GC Page Copies</code> drops near zero with{' '}
                  <code>WA ≈ 1.00×</code>!
                </li>
              </ol>
            </>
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
            <>
              <p>
                Walk through why the distractors fail:
              </p>
              <ul>
                <li>
                  <strong>Option A fails:</strong> Running RoCEv2 over a lossy Ethernet fabric with PFC disabled triggers
                  catastrophic RDMA Go-Back-N retransmission stalls under even brief microbursts, and AHCI emulation caps
                  local disk IOPS below 100K.
                </li>
                <li>
                  <strong>Option B fails:</strong> iSCSI translates requests into single-queue SCSI commands and buffered
                  VFS syscalls add page-cache copies and context switches.
                </li>
                <li>
                  <strong>Option C fails:</strong> Fibre Channel (FC) requires dedicated FC switches and HBAs, not
                  standard L3 Ethernet, and <code>irqbalance</code> still suffers IRQ overhead at 4M+ IOPS.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
