import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

const CPU_DMA_LATENCY_CODE = `/* HFT / Telco / Realtime daemon: dynamically block deep C-states via PM QoS
 * Boot alternative: intel_idle.max_cstate=0 processor.max_cstate=1 idle=poll */
#include <fcntl.h>
#include <stdint.h>
#include <unistd.h>

static int pm_qos_fd = -1;

int pin_cpu_dma_latency_zero(void) {
    /* 1. Open kernel PM QoS character device (requires CAP_SYS_ADMIN / root) */
    int fd = open("/dev/cpu_dma_latency", O_WRONLY | O_CLOEXEC);
    if (fd < 0) return -1;

    /* 2. Write 32-bit signed max tolerable exit latency in microseconds:
     *    0 us -> forbids C1/C1E/C6 (cpuidle picks C0/POLL only)
     *    5 us -> allows C1 (~1-2 us) while blocking C1E (~10 us) & C6 (~100 us) */
    int32_t target_latency_us = 0;
    if (write(fd, &target_latency_us, sizeof(target_latency_us)) != 4) {
        close(fd);
        return -1;
    }

    /* 3. CRITICAL: Keep fd OPEN for the daemon's entire lifetime!
     *    Closing fd (or process exit) triggers pm_qos_release() and restores
     *    default deep C-states automatically — zero leaked power burn on crash. */
    pm_qos_fd = fd;
    return 0;
}`;

const VDSO_SEQCOUNT_CODE = `/* Executed purely in Ring 3 (vDSO page); reads kernel-updated vvar page */
static inline int __cvdso_clock_gettime_common(const struct vdso_data *vd,
                                               struct __kernel_timespec *ts) {
    u32 seq;
    u64 cycles, delta, ns;

    do {
        /* 1. Wait until seq is EVEN (odd = kernel writer updating vvar) */
        while (unlikely((seq = READ_ONCE(vd->seq)) & 1))
            cpu_relax();
        smp_rmb(); /* Acquire: read seq BEFORE reading timekeeping fields */

        /* 2. Read hardware Invariant TSC directly in userspace (~7-10 ns) */
        cycles = rdtsc_ordered();

        /* 3. Fixed-point scale: avoids slow 64-bit div & FPU state in Ring 0 */
        delta  = (cycles - vd->cycle_last) & vd->mask;
        ns     = vd->base_ns + ((delta * vd->mult) >> vd->shift);
        ts->tv_sec  = vd->basetime_sec;
        ts->tv_nsec = ns;

        /* 4. Re-read seq after snapshot: if kernel wrote mid-read, retry! */
        smp_rmb(); /* Read all fields BEFORE re-checking seq */
    } while (unlikely(READ_ONCE(vd->seq) != seq));

    return 0; /* Total latency: ~15-25 ns, ZERO Ring 0 trap! */
}`;

function DeviceIoAndInterruptSplitVisual() {
  const tiers = [
    {
      name: 'HardIRQ (Top-Half)',
      ctx: 'Interrupt Context · Atomic',
      sleep: 'NEVER (no task!)',
      budget: '< 200 ns',
      role: 'Ack/mask NIC IRQ, enqueue napi_struct, raise NET_RX_SOFTIRQ',
      tone: 'var(--danger)',
    },
    {
      name: 'SoftIRQ / ksoftirqd',
      ctx: 'IRQ-enabled Bottom-Half',
      sleep: 'NEVER (spinlock_bh)',
      budget: '≤ 2 ms / 64 pkts',
      role: 'High-speed per-CPU packet/block processing (NET_RX, BLOCK_SOFTIRQ)',
      tone: 'var(--warn)',
    },
    {
      name: 'Threaded IRQ / Workqueue',
      ctx: 'Kernel Process Context',
      sleep: 'YES (mutex / I/O OK)',
      budget: 'Schedulable',
      role: 'Slow device setup, I2C/SPI/NVMe error recovery, kworker deferred jobs',
      tone: 'var(--ok)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      {/* Top: MMIO vs PIO SVG */}
      <div className="panel-box" style={{ padding: '0.5rem 0.7rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
          How the CPU Talks to Hardware Registers: Memory-Mapped I/O (MMIO BAR) vs. Legacy Port I/O (PIO)
        </div>
        <svg viewBox="0 0 860 112" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <marker id="mmio-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
            <marker id="mmio-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
            </marker>
          </defs>

          <rect x="8" y="14" width="165" height="82" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="90" y="36" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="700" fontFamily="monospace">CPU Core (Ring 0)</text>
          <text x="90" y="55" textAnchor="middle" fill="var(--text)" fontSize="8.8" fontFamily="monospace">writel(tail, bar0+0x40)</text>
          <text x="90" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="8.2">Normal store to uncached</text>
          <text x="90" y="84" textAnchor="middle" fill="var(--text-muted)" fontSize="8.2">MMIO virtual mapping</text>

          <path d="M 173 42 L 236 42" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mmio-arr-acc)" />
          <text x="204" y="34" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="monospace">Phys Addr</text>

          <rect x="240" y="14" width="170" height="82" rx="6" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
          <text x="325" y="35" textAnchor="middle" fill="var(--purple)" fontSize="10" fontWeight="700" fontFamily="monospace">PCIe Root Complex</text>
          <text x="325" y="54" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5">Decodes physical address:</text>
          <text x="325" y="69" textAnchor="middle" fill="var(--ok)" fontSize="8.4" fontFamily="monospace">0x0..RAM → DRAM</text>
          <text x="325" y="84" textAnchor="middle" fill="var(--warn)" fontSize="8.4" fontFamily="monospace">0xFE00_0000+ → PCIe BAR</text>

          <path d="M 410 42 L 474 42" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#mmio-arr-warn)" />
          <text x="442" y="34" textAnchor="middle" fill="var(--warn)" fontSize="8" fontFamily="monospace">PCIe TLP</text>
          <text x="442" y="54" textAnchor="middle" fill="var(--text-muted)" fontSize="6.8">(Txn Packet)</text>

          <rect x="478" y="14" width="185" height="82" rx="6" fill="color-mix(in srgb, var(--warn) 12%, var(--bg-subtle))" stroke="var(--warn)" strokeWidth="1.5" />
          <text x="570" y="35" textAnchor="middle" fill="var(--warn)" fontSize="10" fontWeight="700" fontFamily="monospace">NIC / NVMe Device BAR</text>
          <text x="570" y="54" textAnchor="middle" fill="var(--text)" fontSize="8.6" fontFamily="monospace">BAR0 + 0x00: Status / Mask</text>
          <text x="570" y="69" textAnchor="middle" fill="var(--text)" fontSize="8.6" fontFamily="monospace">BAR0 + 0x40: TX Doorbell</text>
          <text x="570" y="84" textAnchor="middle" fill="var(--text-muted)" fontSize="8.2">Triggers DMA engine!</text>

          <rect x="680" y="14" width="172" height="82" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="766" y="35" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="700" fontFamily="monospace">Legacy PIO (x86 only)</text>
          <text x="766" y="54" textAnchor="middle" fill="var(--text-muted)" fontSize="8.3" fontFamily="monospace">inb / outb (64K ports)</text>
          <text x="766" y="70" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.2">Serializes pipeline; only</text>
          <text x="766" y="83" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.2">legacy UART/CMOS timers</text>
        </svg>
      </div>

      {/* Bottom: Linux Top-Half / Bottom-Half Split */}
      <table className="state-trace-table">
        <thead>
          <tr>
            <th>Linux IRQ Tier</th>
            <th>Execution Context</th>
            <th>Can Sleep?</th>
            <th>Time Budget</th>
            <th>Primary Responsibility</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((t) => (
            <tr key={t.name}>
              <td>
                <strong style={{ color: t.tone }}>{t.name}</strong>
              </td>
              <td className="mono" style={{ fontSize: '0.73rem' }}>{t.ctx}</td>
              <td className="mono" style={{ fontSize: '0.73rem', color: t.tone }}>{t.sleep}</td>
              <td className="mono" style={{ fontSize: '0.73rem' }}>{t.budget}</td>
              <td style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>{t.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReceiveLivelockVisual() {
  return (
    <div className="lab-grid-2">
      <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
        <div className="panel-box-title">Receive Livelock Curve (Mogul &amp; Ramakrishnan, TOCS 1997)</div>
        <svg viewBox="0 0 360 190" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Axes */}
          <line x1="40" y1="160" x2="340" y2="160" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="40" y1="20" x2="40" y2="160" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="190" y="182" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="monospace">
            Offered Packet Arrival Rate (Mpps) →
          </text>
          <text
            x="14"
            y="92"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="10"
            fontFamily="monospace"
            transform="rotate(-90 14 92)"
          >
            Useful Goodput
          </text>

          {/* Saturation line */}
          <line x1="160" y1="28" x2="160" y2="160" stroke="var(--border)" strokeDasharray="4 4" />
          <text x="163" y="34" fill="var(--text-faint)" fontSize="9" fontFamily="monospace">
            CPU Saturation
          </text>

          {/* NAPI Hybrid Polling curve: ramps up and stays flat at max goodput */}
          <path
            d="M 40 160 L 160 45 L 330 45"
            fill="none"
            stroke="var(--ok)"
            strokeWidth="2.8"
          />
          <text x="235" y="39" fill="var(--ok)" fontSize="10" fontWeight="700" fontFamily="monospace">
            NAPI Hybrid Polling
          </text>

          {/* Pure Interrupt-driven curve: ramps up then collapses to 0 */}
          <path
            d="M 40 160 L 155 52 Q 190 50 225 112 Q 260 156 330 158"
            fill="none"
            stroke="var(--danger)"
            strokeWidth="2.8"
          />
          <text x="225" y="136" fill="var(--danger)" fontSize="10" fontWeight="700" fontFamily="monospace">
            Pure IRQ (Livelock → 0)
          </text>
        </svg>
        <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
          Above saturation, pure IRQs spend 100% of CPU accepting &amp; dropping packets in Ring 0; user apps starve and
          useful delivered throughput drops to <strong>zero</strong>. <strong>NAPI</strong> (Linux New API) switches to
          budgeted polling under load.
        </div>
      </div>

      <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
        <div className="panel-box-title">I/O Notification Spectrum &amp; MSI-X</div>
        <div className="kv-list" style={{ fontSize: '0.79rem' }}>
          <div>
            <strong>PIO (Programmed I/O):</strong> CPU burns cycles moving every word via <code>in</code>/<code>out</code>{' '}
            or MMIO loads. Only viable for tiny control registers.
          </div>
          <div>
            <strong>Pure Interrupts (IRQ):</strong> Ideal at low load (CPU sleeps in C-states), catastrophic at 10+ Mpps
            due to trap overhead, cache thrashing, and Receive Livelock.
          </div>
          <div>
            <strong>Pure Polling (DPDK / SPDK):</strong> Zero interrupt latency &amp; peak throughput, but pins 100% of
            a core even when idle (high power &amp; poor multi-tenancy).
          </div>
          <div>
            <strong>MSI / MSI-X (Message Signaled Interrupts-Extended):</strong> Replaces shared physical IRQ pins with
            in-band PCIe posted memory writes to <strong>LAPIC</strong> (Local APIC per-core interrupt controller)
            registers — up to <strong>2,048 vectors</strong>/device, steering each NIC <strong>RSS</strong> (Receive Side
            Scaling 4-tuple hash) queue to a dedicated CPU core with zero lock contention.
          </div>
        </div>
      </div>
    </div>
  );
}

function DmaAndCoherenceVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
      {/* Hardware Bus-Master DMA Datapath SVG */}
      <div className="panel-box" style={{ padding: '0.48rem 0.65rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
          Bus-Master DMA Transmit Datapath &amp; Exactly Where <code>dma_wmb()</code> Enforces Ordering
        </div>
        <svg viewBox="0 0 860 132" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <marker id="dma-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
            <marker id="dma-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
            </marker>
            <marker id="dma-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
          </defs>

          {/* CPU + Store Buffer */}
          <rect x="8" y="10" width="168" height="112" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="92" y="29" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="700" fontFamily="monospace">CPU Core + Store Buf</text>
          <text x="18" y="48" fill="var(--text)" fontSize="8.4" fontFamily="monospace">① Write tx_ring[tail]</text>
          <rect x="18" y="56" width="148" height="22" rx="3" fill="color-mix(in srgb, var(--danger) 18%, var(--bg-subtle))" stroke="var(--danger)" strokeWidth="1.3" />
          <text x="92" y="70" textAnchor="middle" fill="var(--danger)" fontSize="8.8" fontWeight="700" fontFamily="monospace">② dma_wmb() FENCE!</text>
          <text x="18" y="95" fill="var(--warn)" fontSize="8.4" fontFamily="monospace">③ writel_relaxed(tail+1)</text>
          <text x="18" y="110" fill="var(--text-muted)" fontSize="8">Drains store buf before MMIO</text>

          {/* RAM: Descriptor Ring + Payload Buffers */}
          <rect x="228" y="10" width="256" height="112" rx="6" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
          <text x="356" y="28" textAnchor="middle" fill="var(--purple)" fontSize="9.6" fontWeight="700" fontFamily="monospace">Host DRAM / LLC (Last-Level Cache · DDIO)</text>

          <rect x="240" y="36" width="232" height="36" rx="4" fill="color-mix(in srgb, var(--accent) 14%, var(--bg-subtle))" stroke="var(--accent)" />
          <text x="356" y="51" textAnchor="middle" fill="var(--text)" fontSize="8.7" fontWeight="700" fontFamily="monospace">Coherent Descriptor Ring</text>
          <text x="356" y="64" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontFamily="monospace">[addr=IOVA (I/O Virt Addr) | len | own]</text>

          <rect x="240" y="80" width="232" height="34" rx="4" fill="color-mix(in srgb, var(--ok) 14%, var(--bg-subtle))" stroke="var(--ok)" />
          <text x="356" y="95" textAnchor="middle" fill="var(--ok)" fontSize="8.7" fontWeight="700" fontFamily="monospace">Streaming Packet Payload Pages</text>
          <text x="356" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">dma_map_single() · ARM64: dc cvac clean</text>

          {/* PCIe Bus */}
          <rect x="526" y="24" width="100" height="84" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 3" />
          <text x="576" y="58" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="700" fontFamily="monospace">PCIe Root</text>
          <text x="576" y="72" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="700" fontFamily="monospace">Complex</text>
          <text x="576" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">&amp; Fabric</text>

          {/* NIC */}
          <rect x="668" y="10" width="184" height="112" rx="6" fill="color-mix(in srgb, var(--warn) 12%, var(--bg-subtle))" stroke="var(--warn)" strokeWidth="1.5" />
          <text x="760" y="29" textAnchor="middle" fill="var(--warn)" fontSize="10" fontWeight="700" fontFamily="monospace">PCIe Bus-Master NIC</text>
          <rect x="680" y="38" width="160" height="28" rx="3" fill="var(--bg-subtle)" stroke="var(--warn)" />
          <text x="760" y="56" textAnchor="middle" fill="var(--text)" fontSize="8.5" fontFamily="monospace">MMIO Doorbell Reg</text>
          <text x="760" y="82" textAnchor="middle" fill="var(--ok)" fontSize="8.4" fontWeight="700" fontFamily="monospace">④ Autonomous DMA Read</text>
          <text x="760" y="96" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.1">Fetches desc + payload</text>
          <text x="760" y="109" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.1">directly over PCIe → Wire</text>

          {/* Arrows */}
          <path d="M 176 48 L 224 48" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dma-arr-acc)" />
          <text x="200" y="42" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="monospace">①</text>

          <path d="M 176 102 C 210 128, 635 128, 676 58" fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#dma-arr-warn)" />
          <text x="576" y="124" textAnchor="middle" fill="var(--warn)" fontSize="8" fontFamily="monospace">③ MMIO Doorbell Write</text>

          <path d="M 668 88 L 630 88" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#dma-arr-ok)" />
          <path d="M 526 88 L 488 88" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#dma-arr-ok)" />
          <text x="506" y="81" textAnchor="middle" fill="var(--ok)" fontSize="8" fontFamily="monospace">④</text>
        </svg>
      </div>

      <div className="lab-grid-3">
        <Fragment index={0}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">1. Coherent vs. Streaming DMA</div>
            <div className="kv-list" style={{ fontSize: '0.76rem' }}>
              <div>
                <strong>Descriptor Ring:</strong> <code>dma_alloc_coherent()</code> for long-lived shared ring metadata.
              </div>
              <div>
                <strong>Payload Buffers:</strong> <code>dma_map_single()</code> maps cacheable packet pages for one-shot
                directional DMA (<code>DMA_TO/FROM_DEVICE</code>).
              </div>
            </div>
          </div>
        </Fragment>

        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
            <div className="panel-box-title">2. dma_wmb() Before Doorbell</div>
            <div className="kv-list" style={{ fontSize: '0.76rem' }}>
              <div>
                On weakly ordered ARM64, <code>dma_wmb()</code> emits <code>dmb oshst</code> so descriptor stores land
                before the doorbell reaches the NIC; on x86 (already ordered in TSO), <code>dma_wmb()</code> is a
                compiler <code>barrier()</code>, while <code>wmb()</code> emits <code>sfence</code> for WC/MMIO.
              </div>
            </div>
          </div>
        </Fragment>

        <Fragment index={2}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
            <div className="panel-box-title">3. x86 Snooping vs. ARM64 Sync</div>
            <div className="kv-list" style={{ fontSize: '0.76rem' }}>
              <div>
                <strong>x86-64:</strong> PCIe snoops CPU caches (Intel <strong>DDIO</strong> — Data Direct I/O — injects
                DMA into LLC, Last-Level Cache); <code>dma_sync_*</code> is a no-op. <strong>Non-coherent ARM64 SoCs:</strong>{' '}
                must clean (<code>dc cvac</code>) pre-TX &amp; invalidate (<code>dc ivac</code>) post-RX.
              </div>
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function IommuVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
      {/* IOMMU Translation SVG */}
      <div className="panel-box" style={{ padding: '0.48rem 0.65rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
          IOMMU Address Translation (VT-d / AMD-Vi / ARM SMMU): Hardware Isolation for PCIe DMA
        </div>
        <svg viewBox="0 0 860 116" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <marker id="iommu-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
            </marker>
            <marker id="iommu-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
            <marker id="iommu-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
            </marker>
          </defs>

          <rect x="8" y="14" width="175" height="88" rx="6" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
          <text x="95" y="34" textAnchor="middle" fill="var(--warn)" fontSize="9.5" fontWeight="700" fontFamily="monospace">PCIe Device / SR-IOV VF</text>
          <text x="95" y="53" textAnchor="middle" fill="var(--text)" fontSize="8.3" fontFamily="monospace">BDF (Bus:Dev.Fn): 03:00.1</text>
          <text x="95" y="69" textAnchor="middle" fill="var(--accent)" fontSize="8.3" fontFamily="monospace">IOVA (I/O VA): 0x0004_2000</text>
          <text x="95" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="8">(Cannot see raw Host PA)</text>

          <path d="M 183 58 L 228 58" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#iommu-arr-p)" />

          <rect x="232" y="8" width="294" height="100" rx="6" fill="color-mix(in srgb, var(--purple) 10%, var(--bg-subtle))" stroke="var(--purple)" strokeWidth="1.6" />
          <text x="379" y="26" textAnchor="middle" fill="var(--purple)" fontSize="9.8" fontWeight="700" fontFamily="monospace">IOMMU (I/O MMU Hardware Engine)</text>

          <rect x="244" y="34" width="130" height="34" rx="4" fill="var(--bg-subtle)" stroke="var(--ok)" />
          <text x="309" y="49" textAnchor="middle" fill="var(--ok)" fontSize="8.4" fontWeight="700" fontFamily="monospace">IOTLB (I/O TLB)</text>
          <text x="309" y="62" textAnchor="middle" fill="var(--text-muted)" fontSize="7.7" fontFamily="monospace">(BDF, IOVA) → PA</text>

          <rect x="384" y="34" width="130" height="34" rx="4" fill="var(--bg-subtle)" stroke="var(--accent)" />
          <text x="449" y="49" textAnchor="middle" fill="var(--accent)" fontSize="8.4" fontWeight="700" fontFamily="monospace">Per-BDF Page Table</text>
          <text x="449" y="62" textAnchor="middle" fill="var(--text-muted)" fontSize="7.7" fontFamily="monospace">4-level walk on miss</text>

          <rect x="244" y="75" width="270" height="25" rx="4" fill="color-mix(in srgb, var(--danger) 14%, var(--bg-subtle))" stroke="var(--danger)" />
          <text x="379" y="91" textAnchor="middle" fill="var(--danger)" fontSize="7.8" fontWeight="700" fontFamily="monospace">Invalidation Queue (strict sync vs. 10ms lazy)</text>

          {/* Allowed arrow to Guest/Buffer PA */}
          <path d="M 526 42 L 586 42" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#iommu-arr-ok)" />
          <text x="556" y="34" textAnchor="middle" fill="var(--ok)" fontSize="8" fontFamily="monospace">Valid</text>

          {/* Blocked arrow to Host Kernel RAM */}
          <path d="M 526 84 L 586 84" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 3" markerEnd="url(#iommu-arr-d)" />
          <text x="556" y="77" textAnchor="middle" fill="var(--danger)" fontSize="8" fontFamily="monospace">Fault!</text>

          <rect x="590" y="14" width="262" height="42" rx="5" fill="color-mix(in srgb, var(--ok) 14%, var(--bg-subtle))" stroke="var(--ok)" strokeWidth="1.4" />
          <text x="721" y="32" textAnchor="middle" fill="var(--ok)" fontSize="9" fontWeight="700" fontFamily="monospace">Allowed Host PA (DMA Buffer / VM RAM)</text>
          <text x="721" y="47" textAnchor="middle" fill="var(--text-secondary)" fontSize="8">Mapped exclusively to this BDF’s IOMMU domain</text>

          <rect x="590" y="64" width="262" height="38" rx="5" fill="color-mix(in srgb, var(--danger) 12%, var(--bg-subtle))" stroke="var(--danger)" strokeWidth="1.4" />
          <text x="721" y="81" textAnchor="middle" fill="var(--danger)" fontSize="9" fontWeight="700" fontFamily="monospace">Unmapped Host Kernel RAM → BLOCKED</text>
          <text x="721" y="94" textAnchor="middle" fill="var(--text-muted)" fontSize="7.9">Stops rogue PCIe/Thunderbolt &amp; VM escape DMA</text>
        </svg>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
          <div className="panel-box-title">VFIO Isolation &amp; Interrupt Remapping</div>
          <div className="kv-list" style={{ fontSize: '0.77rem' }}>
            <div>
              <strong>VFIO (Virtual Function I/O) Passthrough:</strong> Assigns an <strong>SR-IOV</strong> (Single Root
              I/O Virtualization) Virtual Function (VF) or NVMe controller straight to a cloud VM while hardware
              guarantees it can DMA <em>only</em> inside that guest’s physical memory.
            </div>
            <div>
              <strong>Interrupt Remapping:</strong> Intercepts MSI-X writes so untrusted devices cannot forge arbitrary
              host interrupts.
            </div>
          </div>
        </div>

        <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
          <div className="panel-box-title">IOTLB Invalidation Tax (Strict vs. Lazy vs. Pools)</div>
          <div className="kv-list" style={{ fontSize: '0.77rem' }}>
            <div>
              <strong>Strict (<code>iommu.strict=1</code>):</strong> Synchronous IOTLB flush on every{' '}
              <code>dma_unmap</code> stalls 100G+ NICs by 50%+. <strong>Lazy (default):</strong> batches flushes every
              ~10 ms.
            </div>
            <div>
              <strong>Zero-Invalidation Pools:</strong> <code>page_pool</code> / <code>AF_XDP UMEM</code> (Userspace
              Memory DMA ring, Sec 7.5.2) pin &amp; map buffers once at startup, avoiding per-packet{' '}
              <code>dma_map/unmap</code>!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ClocksourcesAndFixedPointVisual() {
  return (
    <div className="lab-grid-2">
      <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
        <div className="panel-box-title">Clocksources vs. Clockevents &amp; Tickless NO_HZ</div>
        <div className="kv-list" style={{ fontSize: '0.79rem' }}>
          <div>
            <strong>Clocksource (Reads “Now”):</strong> Free-running monotonic hardware counter. Preferred:{' '}
            <strong>Invariant TSC</strong> (x86 <code>rdtsc</code>, constant rate across frequency/idle changes, read in
            Ring 3 via <strong>vDSO</strong> — Virtual Dynamic Shared Object) or ARM64 <code>CNTVCT_EL0</code>; fallbacks:{' '}
            <code>HPET</code> (High Precision Event Timer) / <code>ACPI PM</code> (slow uncached <strong>LPC</strong> —
            Low Pin Count legacy bus — or PCIe MMIO read, ~1 µs!).
          </div>
          <div>
            <strong>Clockevent (Fires Future IRQ):</strong> One-shot programmable timer (LAPIC{' '}
            <strong>TSC-Deadline</strong> mode) armed for the exact timestamp of the next pending timer.
          </div>
          <div>
            <strong><code>NO_HZ_IDLE</code> / <code>NO_HZ_FULL</code>:</strong> Stops periodic 250–1000 Hz ticks on
            idle cores (letting them sleep in deep power states, Sec 7.3.4) or on isolated single-task HFT/HPC cores
            (eliminating OS tick jitter).
          </div>
        </div>
      </div>

      <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
        <div className="panel-box-title">Worked Example: Fixed-Point TSC → Nanoseconds</div>
        <div className="kv-list" style={{ fontSize: '0.78rem' }}>
          <div>
            Kernel forbids FPU math &amp; avoids slow 64-bit integer division by precomputing integer{' '}
            <code>(mult, shift)</code> so <MathFormula tex={`\\frac{\\text{mult}}{2^{\\text{shift}}} \\approx \\frac{10^9}{f_{\\text{TSC}}}`} />:
          </div>
          <div style={{ margin: '0.2rem 0' }}>
            <MathFormula tex={`\\Delta\\text{ns} = (\\Delta\\text{cycles} \\times \\text{mult}) \\gg \\text{shift}`} />
          </div>
          <div
            className="mono"
            style={{
              padding: '0.45rem 0.55rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              fontSize: '0.73rem',
              lineHeight: 1.5,
            }}
          >
            <div><strong>Given:</strong> 2.5 GHz Invariant TSC → 1 cycle = 0.40 ns</div>
            <div><strong>Pick:</strong> shift = 22 (2²² = 4,194,304)</div>
            <div><strong>Precompute:</strong> mult = round(0.40 × 4,194,304) = <strong style={{ color: 'var(--ok)' }}>1,677,722</strong></div>
            <div><strong>Evaluate Δ = 1,000 cycles:</strong></div>
            <div style={{ color: 'var(--accent)' }}>(1,000 × 1,677,722) &gt;&gt; 22 = <strong>400 ns</strong> (1 mul + 1 shift!)</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PosixClocksAndTimersVisual() {
  const clocks = [
    {
      name: 'CLOCK_REALTIME',
      behavior: 'Wall-clock UTC epoch. CAN JUMP BACKWARD on NTP (Network Time Protocol) step or leap second!',
      rule: 'Logs/UI timestamps only — NEVER for timeouts!',
      tone: 'var(--danger)',
    },
    {
      name: 'CLOCK_MONOTONIC',
      behavior: 'Strictly non-decreasing (NTP-slewed rate); pauses during host suspend.',
      rule: 'Gold standard for RPC timeouts & latency math.',
      tone: 'var(--ok)',
    },
    {
      name: 'CLOCK_BOOTTIME',
      behavior: 'Like MONOTONIC, but INCLUDES time spent suspended/hibernated.',
      rule: 'TLS cert/lease expiry, mobile & laptop alarms.',
      tone: 'var(--accent)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      {/* POSIX Clocks Strip */}
      <div className="lab-grid-3">
        {clocks.map((c) => (
          <div key={c.name} className="panel-box" style={{ borderTop: `3px solid ${c.tone}`, padding: '0.48rem 0.58rem' }}>
            <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: c.tone }}>{c.name}</div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{c.behavior}</div>
            <div style={{ fontSize: '0.71rem', fontWeight: 600, color: 'var(--text)', marginTop: '0.18rem' }}>{c.rule}</div>
          </div>
        ))}
      </div>

      {/* SVG Comparison: hrtimer RB-Tree vs Hashed Timer Wheel */}
      <div className="panel-box" style={{ padding: '0.48rem 0.65rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
          Kernel Timer Data Structures: Exact <code>hrtimer</code> RB-Tree vs. O(1) Hashed Timer Wheels
        </div>
        <svg viewBox="0 0 860 132" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Left: hrtimer RB-Tree */}
          <rect x="8" y="6" width="410" height="120" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="213" y="24" textAnchor="middle" fill="var(--accent)" fontSize="9.8" fontWeight="700" fontFamily="monospace">
            1. hrtimer Augmented RB-Tree (Nanosecond Exact)
          </text>
          {/* Tree edges */}
          <line x1="215" y1="48" x2="155" y2="76" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="215" y1="48" x2="275" y2="76" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="155" y1="76" x2="115" y2="104" stroke="var(--ok)" strokeWidth="1.8" />
          {/* Nodes */}
          <circle cx="215" cy="48" r="14" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="215" y="51" textAnchor="middle" fill="var(--text)" fontSize="8.5" fontFamily="monospace">50ms</text>
          <circle cx="155" cy="76" r="14" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="155" y="79" textAnchor="middle" fill="var(--text)" fontSize="8.5" fontFamily="monospace">20ms</text>
          <circle cx="275" cy="76" r="14" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="275" y="79" textAnchor="middle" fill="var(--text)" fontSize="8.5" fontFamily="monospace">90ms</text>
          <circle cx="115" cy="104" r="14" fill="color-mix(in srgb, var(--ok) 22%, var(--bg-subtle))" stroke="var(--ok)" strokeWidth="1.8" />
          <text x="115" y="107" textAnchor="middle" fill="var(--ok)" fontSize="8.5" fontWeight="700" fontFamily="monospace">5ms</text>
          <text x="58" y="107" textAnchor="middle" fill="var(--ok)" fontSize="8" fontWeight="700" fontFamily="monospace">leftmost →</text>

          <text x="345" y="54" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.2">Insert/Del: O(log N)</text>
          <text x="345" y="68" textAnchor="middle" fill="var(--ok)" fontSize="8.2" fontWeight="700">Next Expiry: O(1)</text>
          <text x="345" y="84" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Used by nanosleep,</text>
          <text x="345" y="96" textAnchor="middle" fill="var(--text-muted)" fontSize="8">futex, epoll timeout</text>

          {/* Right: Hashed Timer Wheel */}
          <rect x="442" y="6" width="410" height="120" rx="6" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.4" />
          <text x="647" y="24" textAnchor="middle" fill="var(--purple)" fontSize="9.8" fontWeight="700" fontFamily="monospace">
            2. Hashed Timer Wheel (O(1) Insert &amp; Cancel)
          </text>
          {/* Buckets */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const bx = 460 + i * 56;
            const isNow = i === 1;
            const isTarget = i === 4;
            return (
              <g key={i}>
                <rect
                  x={bx}
                  y="40"
                  width="50"
                  height="28"
                  rx="3"
                  fill={
                    isNow
                      ? 'color-mix(in srgb, var(--warn) 18%, var(--bg-subtle))'
                      : isTarget
                      ? 'color-mix(in srgb, var(--purple) 20%, var(--bg-subtle))'
                      : 'var(--bg-subtle)'
                  }
                  stroke={isNow ? 'var(--warn)' : isTarget ? 'var(--purple)' : 'var(--border)'}
                />
                <text x={bx + 25} y="57" textAnchor="middle" fill="var(--text)" fontSize="8.2" fontFamily="monospace">
                  slot[{i}]
                </text>
              </g>
            );
          })}
          <text x="541" y="82" textAnchor="middle" fill="var(--warn)" fontSize="8" fontWeight="700" fontFamily="monospace">▲ clk hand</text>
          <text x="709" y="82" textAnchor="middle" fill="var(--purple)" fontSize="8" fontWeight="700" fontFamily="monospace">▲ (now+RTO)&amp;mask</text>

          <text x="647" y="102" textAnchor="middle" fill="var(--ok)" fontSize="8.4" fontWeight="700" fontFamily="monospace">
            O(1) hash insert + O(1) doubly-linked list unlink on ACK!
          </text>
          <text x="647" y="116" textAnchor="middle" fill="var(--text-muted)" fontSize="8">
            Ideal for 1M+ coarse TCP RTO (Retransmission Timeout) timers (99% cancelled on ACK)
          </text>
        </svg>
      </div>
    </div>
  );
}

function CStateVsPStateVisual() {
  return (
    <div className="lab-grid-2">
      <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
        <div className="panel-box-title">C-States (Idle Sleep Power Management)</div>
        <div className="kv-list" style={{ fontSize: '0.78rem' }}>
          <div>
            <strong>When Active:</strong> Only when a core has <strong>zero runnable threads</strong> and Linux{' '}
            <code>cpuidle</code> executes <code>MWAIT</code>.
          </div>
          <div>
            <strong>Hardware Action:</strong> Progressively gates clock (<code>C1</code>), drops voltage to LFM (
            <code>C1E</code>), or flushes L1/L2 caches and cuts Vcore to 0 V (<code>C6</code>).
          </div>
          <div>
            <strong>Latency Hazard:</strong> <strong>60–150 µs</strong> cold-core wakeup + L1/L2 cache-refill storm right
            after quiet intervals.
          </div>
          <div>
            <strong>Production Control:</strong> Hold <code>/dev/cpu_dma_latency</code> open with binary{' '}
            <code>int32_t 0</code>, or set per-CPU <code>pm_qos_resume_latency_us</code>.
          </div>
        </div>
      </div>

      <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
        <div className="panel-box-title">P-States (Active DVFS, HWP, Turbo &amp; AVX-512)</div>
        <div className="kv-list" style={{ fontSize: '0.78rem' }}>
          <div>
            <strong>When Active:</strong> While executing instructions inside <strong>C0</strong> — dynamically scales
            core clock frequency and voltage (<strong>DVFS</strong> — Dynamic Voltage and Frequency Scaling).
          </div>
          <div>
            <strong><code>schedutil</code> vs. <code>performance</code>:</strong> Default <code>schedutil</code> uses
            scheduler <strong>PELT</strong> (Per-Entity Load Tracking) load to ramp clocks (<strong>1–10 ms lag</strong>{' '}
            on bursts); <code>scaling_governor=performance</code> locks peak P-state.
          </div>
          <div>
            <strong>Intel HWP (Hardware P-States) / AMD CPPC (Collaborative Processor Perf Control):</strong> Autonomous
            ~1 ms on-die hardware DVFS controller — set <code>energy_performance_preference = performance</code> (
            <code>EPP=0</code>, Energy Performance Preference).
          </div>
          <div>
            <strong>Turbo &amp; AVX-512 Trap:</strong> Heavy 512-bit SIMD triggers a hardware voltage-license switch that{' '}
            <strong>stalls the pipeline ~10–20 µs</strong> and downclocks the core 20–35% for ~1 ms!
          </div>
        </div>
      </div>
    </div>
  );
}

export const interruptsDmaClocksTopic: Topic = {
  id: 'interrupts-dma-iommu-clocks',
  number: '7.3',
  title: 'Interrupts, DMA, IOMMUs & Timekeeping',
  summary:
    'Receive Livelock, MSI-X, Linux NAPI hybrid polling, bus-master DMA rings with dma_wmb() and cache coherence, IOMMU IOVA isolation & IOTLB invalidation costs, Invariant TSC, vDSO lockless seqcount, hrtimer RB-trees, and CPU C-states/P-states with /dev/cpu_dma_latency.',
  status: 'ready',
  sections: [
    {
      id: 'interrupts-livelock-napi',
      number: '7.3.1',
      title: 'Interrupt Delivery, Receive Livelock & Linux NAPI Hybrid Polling',
      depth: 'internals',
      summary:
        'MMIO vs. PIO and Linux Top-Half/Bottom-Half interrupts, why pure interrupt-driven I/O collapses under saturation (Mogul & Ramakrishnan 1997), how MSI-X scales per-queue IRQs, and how Linux NAPI switches cleanly between interrupts and budgeted polling.',
      prerequisites: ['Section 7.2 (Trap Entry) & Chapter 5 (IRQ-Safe Locking)'],
      terms: ['MMIO', 'PIO', 'HardIRQ', 'SoftIRQ', 'IRQ', 'Receive Livelock', 'MSI', 'MSI-X', 'NAPI', 'napi_poll', 'netdev_budget', 'ksoftirqd', 'SO_BUSY_POLL'],
      slides: [
        {
          id: 'device-io-mmio-and-top-bottom-halves',
          title: 'Device I/O Basics (PIO vs. MMIO) & Linux Top-Half / Bottom-Half Interrupts',
          subtitle: 'How CPUs poke PCIe device registers via MMIO BARs — and why Linux splits interrupt handling into atomic top-halves and deferred bottom-halves.',
          tag: 'Device I/O Foundations',
          takeaway:
            'Modern PCIe devices expose control/doorbell registers via uncached MMIO BAR mappings; Linux keeps HardIRQs sub-microsecond and non-sleeping, deferring packet/block work to SoftIRQs, ksoftirqd, or threaded IRQs.',
          visual: <DeviceIoAndInterruptSplitVisual />,
          terms: ['MMIO', 'BAR', 'PIO', 'HardIRQ', 'SoftIRQ', 'ksoftirqd', 'Threaded IRQ', 'Workqueue'],
          notes: (
            <>
              <p>
                Before optimizing 100 Gbps networking or NVMe queues, two foundational device-OS mechanics must be crystal
                clear:
              </p>
              <ul>
                <li>
                  <strong>MMIO (Memory-Mapped I/O) vs. PIO:</strong> At boot, firmware and the OS assign each PCIe device
                  a physical address window in its <strong>BAR (Base Address Register)</strong>. The driver maps that
                  range as uncached/device memory (<code>ioremap</code>), so ordinary CPU loads and stores (e.g.,{' '}
                  <code>writel()</code> to ring a NIC TX doorbell) are routed by the PCIe Root Complex directly to device
                  silicon — replacing legacy x86 <code>in</code>/<code>out</code> Port I/O instructions.
                </li>
                <li>
                  <strong>Why Linux Splits Interrupts into Top-Half &amp; Bottom-Half:</strong> When a hardware interrupt
                  fires, the CPU preempts whatever unrelated thread happens to be on that core with local interrupts
                  masked. Because there is no owning process to sleep or wake up, a <strong>HardIRQ (Top-Half)</strong>{' '}
                  can <em>never</em> block on a mutex or allocate sleeping memory — and spending milliseconds inside a
                  HardIRQ blinds the core to timer ticks and other devices. Linux therefore does the bare minimum in the
                  HardIRQ (ack/mask the device IRQ in &lt;200 ns) and defers heavy work to a{' '}
                  <strong>Bottom-Half</strong>: per-CPU <strong>SoftIRQs</strong> (e.g., <code>NET_RX_SOFTIRQ</code>,
                  escalating to schedulable <code>ksoftirqd/N</code> threads under load) for high-throughput networking
                  and block I/O, or <strong>Threaded IRQs / Workqueues</strong> when a driver needs sleeping process
                  context.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'receive-livelock-and-msix',
          title: 'PIO vs. Interrupts vs. Polling, Receive Livelock & MSI-X',
          subtitle: 'Why high-rate hardware interrupts starve the very applications meant to consume the packets.',
          tag: 'Systems Performance',
          takeaway:
            'Pure interrupt-driven I/O suffers Receive Livelock above CPU saturation (0% goodput); modern kernels pair MSI-X per-queue vectors with hybrid interrupt/polling (NAPI).',
          visual: <ReceiveLivelockVisual />,
          terms: ['PIO', 'Receive Livelock', 'MSI', 'MSI-X', 'RSS'],
          notes: (
            <>
              <p>
                In their landmark 1997 ACM TOCS paper, <strong>Jeffrey Mogul and K. K. Ramakrishnan</strong> proved
                that an interrupt-driven OS degrades catastrophically under network overload — a failure mode termed{' '}
                <strong>Receive Livelock</strong>. Because hardware interrupts preempt lower-priority kernel threads and
                userspace applications unconditionally, once packet arrival rate exceeds the CPU’s per-packet processing
                capacity, the core spends 100% of its cycles handling NIC hardIRQs and queueing packets into full ring
                buffers that immediately drop on overflow. Zero cycles remain for the userspace socket reader, so
                effective goodput collapses to <strong>zero</strong> even though the CPU is 100% busy.
              </p>
              <p>
                On modern PCIe systems, legacy shared physical interrupt pins (<code>INTx</code>) have been completely
                replaced by <strong>MSI (Message Signaled Interrupts)</strong> and <strong>MSI-X</strong>. An MSI-X
                capable NIC or NVMe controller signals completion by issuing an ordinary <strong>PCIe posted memory
                write</strong> (a fire-and-forget bus write requiring no completion ack) to a magic physical address
                targeting a specific CPU’s <strong>Local APIC</strong> (<code>0xFEE0_xxxx</code> on x86-64) or ARM{' '}
                <strong>GICv3 ITS</strong> (Interrupt Translation Service). Because MSI-X supports up to{' '}
                <strong>2,048 independent vectors</strong> per device, each NIC <strong>RSS (Receive Side Scaling)</strong>{' '}
                queue (hashed by packet 4-tuple) or NVMe queue pair maps 1:1 to a CPU core — eliminating cross-core lock
                contention and preserving L1/L2 cache locality. (Notice also that pure polling prevents cores from
                entering low-power idle <strong>C-states</strong>, explored in Section 7.3.4.)
              </p>
            </>
          ),
          references: [
            {
              label: 'Eliminating Receive Livelock in an Interrupt-Driven Kernel',
              authors: 'Jeffrey C. Mogul, K. K. Ramakrishnan',
              venue: 'ACM Transactions on Computer Systems (TOCS), Vol. 15, No. 3',
              year: 1997,
            },
          ],
        },
        {
          id: 'linux-napi-hybrid-polling',
          title: 'Linux NAPI Hybrid Polling, Interrupt Coalescing & SO_BUSY_POLL',
          subtitle: 'Interrupt-driven at low load for power efficiency; budgeted polling under load to eliminate livelock.',
          tag: 'Linux Kernel Mechanism',
          takeaway:
            'NAPI masks the NIC IRQ on the first packet and drains up to 64 packets per napi_poll() budget in softIRQ context, re-enabling interrupts only once the ring goes dry.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SequenceDiagram
                title="Linux NAPI State Machine (HardIRQ → NET_RX_SOFTIRQ → Polling Budget)"
                actors={[
                  { id: 'nic', label: 'NIC RX Queue', sublabel: 'PCIe + MSI-X' },
                  { id: 'irq', label: 'HardIRQ Handler', sublabel: 'Top Half (ns)' },
                  { id: 'napi', label: 'NAPI SoftIRQ', sublabel: 'napi_poll (budget=64)' },
                  { id: 'app', label: 'User App / Socket', sublabel: 'Ring 3 Consumer' },
                ]}
                steps={[
                  {
                    from: 'nic',
                    to: 'irq',
                    label: 'DMA packet + fire single MSI-X IRQ',
                    detail:
                      'When the RX ring transitions from empty to non-empty (or coalescing timer rx-usecs expires), the NIC posts one MSI-X interrupt to the target core.',
                    cost: '1 IRQ for whole burst',
                  },
                  {
                    from: 'irq',
                    to: 'nic',
                    label: 'Mask this queue’s MSI-X IRQ + napi_schedule()',
                    detail:
                      'The HardIRQ handler does NOT process packets! It disables further interrupts for this RX queue, appends the queue’s napi_struct to the per-CPU poll_list, and raises NET_RX_SOFTIRQ.',
                    cost: '< 200 ns in HardIRQ',
                  },
                  {
                    from: 'napi',
                    to: 'nic',
                    label: 'Poll RX ring up to weight = 64 packets',
                    detail:
                      'In softIRQ context (net_rx_action), driver napi_poll() pulls up to 64 frames (global netdev_budget=300 / 2 ms cap) via zero-IRQ polling, running GRO (Generic Receive Offload) and TCP/IP delivery.',
                    cost: '0 IRQs during burst',
                  },
                  {
                    from: 'napi',
                    to: 'app',
                    label: 'Deliver sk_buffs & wake waiting thread',
                    detail:
                      'Packets land in the socket receive queue. If budget (64) was exhausted, NAPI keeps IRQs masked and yields to ksoftirqd / scheduler so user threads get fair CPU time — preventing Receive Livelock!',
                    cost: 'Fair CPU sharing',
                  },
                  {
                    from: 'napi',
                    to: 'nic',
                    label: 'Ring drained (< 64 pkts) → napi_complete_done() & unmask IRQ',
                    detail:
                      'Only when work_done < 64 does NAPI exit polling mode and re-enable MSI-X interrupts (checking the ring one last time after unmasking to close the lost-wakeup race).',
                    kind: 'return',
                    cost: 'Back to low-power sleep',
                  },
                ]}
              />
              <div className="panel-box mono" style={{ padding: '0.42rem 0.72rem', background: 'var(--bg-subtle)', fontSize: '0.73rem', color: 'var(--text-secondary)', borderLeft: '3px solid var(--warn)' }}>
                <strong style={{ color: 'var(--text)' }}>Decode <code>/proc/net/softnet_stat</code> (hex cols/CPU):</strong>{' '}
                Col 1 = <code>processed</code> · Col 2 = <code>dropped</code> (backlog overflow) · Col 3 = <code>time_squeeze</code> (hit <code>netdev_budget</code>=300 or 2 ms cap!).
              </div>
            </div>
          ),
          terms: ['NAPI', 'napi_poll', 'NET_RX_SOFTIRQ', 'ksoftirqd', 'GRO', 'interrupt coalescing', 'SO_BUSY_POLL', 'softnet_stat', 'time_squeeze'],
          notes: (
            <>
              <p>
                NAPI (originally “New API”, merged in Linux 2.4/2.6) is the textbook realization of Mogul &amp;
                Ramakrishnan’s hybrid polling design:
              </p>
              <ul>
                <li>
                  <strong>Under light load:</strong> Each burst triggers one MSI-X interrupt, drains &lt; 64 packets, and
                  immediately re-enables interrupts so the core can drop into deep idle C-states.
                </li>
                <li>
                  <strong>Under heavy load (10–400 Gbps):</strong> Interrupts stay <strong>masked continuously</strong>!
                  The driver runs purely in budgeted polling mode (64 packets per poll, bounded by{' '}
                  <code>net.core.netdev_budget</code> and <code>net.core.netdev_budget_usecs</code> = 2 ms), deferring
                  excess load to the schedulable <code>ksoftirqd/N</code> thread so userspace applications always get
                  scheduled to drain sockets.
                </li>
                <li>
                  <strong>NIC Interrupt Coalescing (<code>ethtool -C</code>):</strong> Hardware itself buffers interrupts
                  using <code>rx-usecs</code> / <code>rx-frames</code> (or adaptive DIM — Dynamic Interrupt Moderation),
                  trading a few microseconds of added latency for dramatically lower IRQ rates.
                </li>
                <li>
                  <strong><code>SO_BUSY_POLL</code> (and NAPI threaded/busy-poll):</strong> For microsecond-sensitive
                  financial trading or RPC servers, an application thread blocked in <code>epoll_wait()</code> or{' '}
                  <code>recv()</code> can directly invoke <code>napi_poll()</code> inside its own syscall context for a
                  configured microsecond budget — cutting interrupt wake-up + scheduler latency from ~15 µs down to ~2–4
                  µs without abandoning the Linux TCP stack! (Note: <code>sk_buff</code> packet metadata and{' '}
                  <code>GRO</code> coalescing are dissected in Section 7.4.2.)
                </li>
              </ul>
              <Callout kind="production" title="Staff+ Live Debugging Toolkit for IRQ &amp; SoftIRQ Saturation">
                When a production server shows unexplained packet drops or tail-latency spikes, check six signals in
                60 seconds: (1) <code>mpstat -P ALL 1</code> (single core pegged in <code>%irq</code> or{' '}
                <code>%soft</code>), (2) <code>cat /proc/interrupts</code> (verify NIC MSI-X vectors fire evenly across
                cores rather than all on CPU 0), (3) <code>cat /proc/softirqs</code> (<code>NET_RX</code> counter skew),{' '}
                (4) <code>cat /proc/net/softnet_stat</code> (hex per-CPU columns: col 2 <code>dropped</code> ={' '}
                <code>netdev_max_backlog</code> full; col 3 <code>time_squeeze</code> = <code>net_rx_action</code> hit{' '}
                <code>netdev_budget</code> or 2 ms cap before draining), (5) <code>ethtool -S eth0</code> (NIC{' '}
                <code>rx_missed_errors</code>), and (6) <code>cat /proc/irq/&lt;N&gt;/smp_affinity_list</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: NAPI (Documentation/networking/napi.rst)',
              venue: 'kernel.org',
            },
            {
              label: 'Beyond SoftIRQ: High-Performance Networking with NAPI Busy Polling',
              authors: 'Joe Damato, Eric Dumazet',
              venue: 'Linux Plumbers Conference',
              year: 2023,
            },
          ],
        },
        {
          id: 'ksoftirqd-single-core-saturation-check',
          title: 'Production Diagnosis: Single-Core ksoftirqd/0 Saturation at 100% %soft',
          subtitle: 'Apply MSI-X, RSS, and NAPI SoftIRQ mechanics to diagnose asymmetric network saturation.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 32-core Linux reverse proxy starts dropping packets and spiking p99 latency at only 8 Gbps. mpstat -P ALL 1 shows CPU 0 pinned at 99% %soft (with ksoftirqd/0 consuming 100% of CPU 0) while CPUs 1–31 sit below 10% utilization. cat /proc/interrupts shows millions of NIC RX interrupts incrementing ONLY on CPU 0."
              prompt="What is the root cause, and what is the production fix?"
              options={[
                {
                  id: 'a',
                  label: 'All NIC RX traffic is hashing to a single RSS queue or all MSI-X IRQ affinities are pinned to CPU 0, saturating CPU 0’s NET_RX_SOFTIRQ / ksoftirqd/0 budget while 31 cores sit idle. Fix: enable multi-queue RSS (ethtool -L) and spread /proc/irq/<N>/smp_affinity_list 1:1 across cores.',
                  detail: 'Matches 99% %soft on CPU 0 + single-core IRQ counter skew in /proc/interrupts',
                },
                {
                  id: 'b',
                  label: 'NAPI failed to mask NIC interrupts, so CPU 0 is stuck in a HardIRQ Receive Livelock loop',
                  detail: 'HardIRQ livelock pegs %irq (not %soft / ksoftirqd/0) and wouldn’t be solved by fixing a single-core skew alone',
                },
                {
                  id: 'c',
                  label: 'The NIC is running in legacy Programmed I/O (PIO) mode instead of Bus-Master DMA',
                  detail: 'Modern 10G+ PCIe NICs always use Bus-Master DMA; PIO would show up as %sys, not single-core ksoftirqd/0 %soft',
                },
                {
                  id: 'd',
                  label: 'CPU 0 entered deep C6 sleep and cannot wake up fast enough to run NAPI',
                  detail: 'A core at 99% %soft utilization never enters idle C-states',
                },
              ]}
              correctId="a"
              explanation="When ksoftirqd/0 hits 100% and /proc/interrupts increments exclusively on CPU 0, NAPI is working as designed on that core (preventing HardIRQ livelock by deferring to ksoftirqd/0), but all incoming packets are funneled onto a single CPU! Common production culprits include single-queue NIC configuration (ethtool -l), broken RSS hash (e.g., un-hashed encapsulated GRE/VXLAN tunnels), or /proc/irq/<N>/smp_affinity_list pinned to CPU 0. Enabling multiple RSS queues and pinning each MSI-X vector to its own core scales NET_RX_SOFTIRQ linearly across all 32 cores."
            />
          ),
          terms: ['ksoftirqd', 'NET_RX_SOFTIRQ', 'mpstat', 'smp_affinity_list', 'RSS', 'MSI-X'],
          notes: (
            <>
              <p>
                Notice how <code>mpstat</code> separates the two interrupt tiers: <code>%irq</code> measures time in the
                sub-microsecond HardIRQ top-half, whereas <code>%soft</code> measures SoftIRQ / <code>ksoftirqd</code>{' '}
                bottom-half polling. Seeing 99% <code>%soft</code> on a single core means NAPI successfully masked the
                IRQ, but a single core is carrying the entire NIC’s packet rate alone.
              </p>
              <p>
                Another real-world variant of this exact symptom happens when an application uses a single UDP tunnel
                (like early WireGuard/VXLAN setups without outer-port entropy): even with 32 RSS queues enabled,
                identical outer 4-tuples hash every packet to the exact same RX queue and CPU core unless RPS (Receive
                Packet Steering) or inner-header hashing is enabled.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dma-coherence-iommu',
      number: '7.3.2',
      title: 'Bus-Master DMA Rings, Ordering Barriers, Cache Coherence & IOMMUs',
      depth: 'internals',
      summary:
        'How devices read/write RAM autonomously via descriptor rings, why dma_wmb() prevents corrupted TX packets, x86 snooping vs. ARM64 cache ops, and IOMMU IOVA isolation & IOTLB invalidation overhead.',
      prerequisites: ['Chapter 4 (Virtual Memory & TLBs)', 'Chapter 5 (Memory Ordering & Barriers)'],
      terms: ['bus-master DMA', 'descriptor ring', 'dma_alloc_coherent', 'dma_map_single', 'dma_wmb', 'DDIO', 'IOMMU', 'VT-d', 'SMMU', 'IOVA', 'IOTLB'],
      slides: [
        {
          id: 'dma-rings-barriers-coherence',
          title: 'Bus-Master DMA Descriptor Rings, dma_wmb() & Cache Coherence',
          subtitle: 'Coordinating an asynchronous PCIe master with out-of-order CPUs and multi-level caches.',
          tag: 'Hardware-OS Interface',
          fragments: 2,
          takeaway:
            'Every bus-master DMA submission obeys a strict contract: sync caches (on non-coherent ISAs), write descriptor, issue dma_wmb(), and only THEN ring the MMIO doorbell.',
          visual: <DmaAndCoherenceVisual />,
          terms: ['bus-master DMA', 'dma_alloc_coherent', 'dma_map_single', 'dma_wmb', 'DDIO'],
          notes: (
            <>
              <p>
                High-speed NICs and NVMe controllers operate as <strong>PCIe Bus Masters</strong>: they initiate memory
                reads and writes directly over the PCIe fabric without CPU involvement for each byte. Software and
                hardware communicate via circular <strong>DMA descriptor rings</strong> (each descriptor holding a
                64-bit DMA/IOVA buffer address, length, checksum/TSO flags, and an ownership/valid bit).
              </p>
              <p>Linux separates DMA memory into two distinct APIs reflecting two different access patterns:</p>
              <ul>
                <li>
                  <strong>Coherent / Consistent DMA (<code>dma_alloc_coherent</code>):</strong> Long-lived shared
                  metadata (descriptor rings, NVMe submission/completion queues) where both CPU and device read/write
                  frequently. On non-coherent ARM/MIPS SoCs, Linux maps these pages uncached/write-combining in the page
                  tables so updates are immediately mutually visible.
                </li>
                <li>
                  <strong>Streaming DMA (<code>dma_map_single</code> / <code>dma_unmap_single</code>):</strong> Short-lived
                  packet or block payloads that stay normal write-back cacheable for fast CPU access. Ownership strictly
                  alternates: calling <code>dma_map_single(..., DMA_TO_DEVICE)</code> flushes dirty cache lines to DRAM
                  (on non-coherent ISAs) and creates an IOMMU mapping; the CPU must not touch the buffer until{' '}
                  <code>dma_unmap_single()</code> returns ownership.
                </li>
              </ul>
              <Callout kind="invariant" title="Why dma_wmb() Is Mandatory Before Ringing the Doorbell">
                Submitting a TX packet requires two stores: (1) writing the descriptor in DRAM, and (2) writing the new
                tail index to the NIC’s MMIO doorbell register. On weakly ordered CPUs (ARM64, RISC-V, POWER), normal
                cacheable RAM writes can become visible after an MMIO write — so Linux <code>dma_wmb()</code> emits{' '}
                <code>dmb oshst</code> (outer-shareable store barrier) on ARM64 to drain descriptor stores before the
                doorbell. On x86-64, normal stores are already ordered under <strong>TSO</strong> (Total Store Order),
                so <code>dma_wmb()</code> compiles to a compiler <code>barrier()</code> (while full <code>wmb()</code>{' '}
                emits <code>sfence</code> for Write-Combining <code>WC</code>/<code>MMIO</code> buffers, and standard{' '}
                <code>writel()</code> enforces MMIO ordering). On x86-64, Intel <strong>DDIO (Data Direct I/O)</strong>{' '}
                also injects PCIe DMA directly into Last-Level Cache (LLC), whereas non-coherent ARM64 SoCs require
                explicit cache-clean (<code>dc cvac</code>) and cache-invalidate (<code>dc ivac</code>) instructions.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: Dynamic DMA mapping Guide (Documentation/core-api/dma-api-howto.rst)',
              venue: 'kernel.org',
            },
            {
              label: 'Reexamining Direct Cache Access to Optimize I/O Intensive Applications for Multi-hundred-gigabit Networks (Intel DDIO)',
              authors: 'Alireza Farshin, Amir Roozbeh, Gerald Q. Maguire Jr., Dejan Kostić',
              venue: 'USENIX ATC',
              year: 2020,
            },
          ],
        },
        {
          id: 'iommu-iova-iotlb',
          title: 'IOMMU Isolation (VT-d / AMD-Vi / SMMU) & IOTLB Overhead',
          subtitle: 'Extending virtual memory protection to PCIe devices — and paying the IOTLB shootdown tax.',
          tag: 'Hardware Security & Perf',
          takeaway:
            'The IOMMU translates device IOVAs to physical RAM via per-device page tables to block rogue DMA, but synchronous IOTLB invalidation can cripple 100G+ packet rates without batched flushes or persistent buffer pools.',
          visual: <IommuVisual />,
          terms: ['IOMMU', 'Intel VT-d', 'AMD-Vi', 'ARM SMMU', 'IOVA', 'IOTLB', 'VFIO', 'page_pool'],
          notes: (
            <>
              <p>
                An <strong>IOMMU</strong> (Intel VT-d, AMD-Vi, ARM SMMU) sits between the PCIe root complex and DRAM,
                acting as an MMU for I/O devices. Instead of handing raw physical addresses to a NIC or NVMe drive, the
                OS programs <strong>I/O Virtual Addresses (IOVAs)</strong> into device descriptors. On every DMA
                transaction, the IOMMU walks the device’s page table (keyed by PCIe requester ID) and caches
                translations in an <strong>IOTLB</strong>.
              </p>
              <p>
                Beyond blocking physical-port DMA attacks (Thunderbolt/USB4 DMA exploits) and enabling safe cloud VM
                device passthrough (<strong>VFIO</strong>), IOMMUs also let legacy 32-bit DMA devices address 64-bit
                RAM and merge scattered physical pages into a single contiguous IOVA range.
              </p>
              <p>
                <strong>The Production Bottleneck:</strong> Just like CPU TLB shootdowns, tearing down a DMA mapping
                requires invalidating stale IOTLB entries so a malicious or buggy device cannot perform a DMA
                use-after-free on a page reallocated to another process or kernel struct. Issuing a synchronous queued
                invalidation (<code>iommu.strict=1</code>) on every packet <code>dma_unmap_single()</code> serializes
                across cores on the IOMMU invalidation queue and can cut 100 Gbps NIC throughput by 50%+. Modern Linux
                kernels mitigate this via:
              </p>
              <ol>
                <li><strong>Deferred / batched IOTLB flushes</strong> (default <code>iommu.strict=0</code>) using per-CPU flush queues.</li>
                <li><strong><code>page_pool</code> / <code>AF_XDP</code> UMEM / <code>io_uring</code> registered buffers:</strong> Pin and IOMMU-map a fixed ring of DMA buffers <em>once</em> at startup, eliminating per-packet <code>dma_map</code>/<code>dma_unmap</code> and IOTLB invalidations entirely!</li>
                <li><strong>PCIe ATS (Address Translation Services):</strong> Allows smart NICs/GPUs to cache translations locally in a device-side ATC (Address Translation Cache) for massive working sets.</li>
              </ol>
              <Callout kind="production" title="Production Security: Defeating Malicious PCIe/Thunderbolt Devices & Untrusted Cloud VMs">
                Without an enabled IOMMU (<code>intel_iommu=on</code> / <code>iommu.passthrough=0</code>), a malicious
                Thunderbolt/USB4 dongle plugged into a locked laptop — or a compromised cloud tenant controlling a
                passed-through SR-IOV NIC or NVMe controller — can issue arbitrary physical DMA writes to steal memory
                encryption keys or patch the host kernel. Production hypervisors (AWS Nitro, Google Cloud, KVM/VFIO)
                pair VT-d/SMMU IOVA domains with interrupt remapping so every untrusted device can DMA strictly inside
                its own VM’s guest RAM and cannot forge MSI-X interrupts to host cores.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Intel Virtualization Technology for Directed I/O (VT-d) Architecture Specification',
              venue: 'Intel Corporation',
            },
            {
              label: 'Understanding the Performance Overhead of IOMMU in High-Speed Networking (Understanding Host Network Stack Overheads)',
              authors: 'Qizhe Cai, Shubham Chaudhary, Midhul Vuppalapati, Jaehyun Hwang, Rachit Agarwal',
              venue: 'ACM SIGCOMM',
              year: 2021,
            },
          ],
        },
        {
          id: 'dma-ordering-check',
          title: 'Prediction Check: Missing dma_wmb() Before a NIC Doorbell Write',
          subtitle: 'Predict the exact failure mode on a weakly ordered CPU (e.g., ARM64 Graviton) when submitting a TX descriptor.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A network driver running on an ARM64 server populates tx_ring[tail].addr and tx_ring[tail].len in normal memory, then immediately executes writel_relaxed(tail + 1, nic_tx_doorbell) WITHOUT a dma_wmb() barrier in between."
              prompt="What bug can occur intermittently under load, and why?"
              options={[
                {
                  id: 'a',
                  label: 'The MMIO doorbell write can reach the NIC before the descriptor stores become visible in RAM, causing the NIC to DMA a stale/zeroed buffer address',
                  detail: 'ARM64 does not guarantee ordering between normal cacheable stores and device MMIO stores without an outer-shareable store barrier (dmb oshst)',
                },
                {
                  id: 'b',
                  label: 'The CPU immediately raises an Illegal Instruction (#UD) exception when executing writel_relaxed()',
                  detail: 'Hardware traps relaxed MMIO instructions',
                },
                {
                  id: 'c',
                  label: 'The IOMMU automatically inserts a full system-wide memory fence on every PCIe write',
                  detail: 'IOMMU fixes CPU store-buffer reordering',
                },
                {
                  id: 'd',
                  label: 'Only RX packets are affected; TX descriptors are never reordered with doorbells',
                  detail: 'Store-store reordering only happens on reads',
                },
              ]}
              correctId="a"
              explanation="On weakly ordered architectures like ARM64 (and on x86 with write-combining MMIO), stores to normal memory sit in the CPU store buffer and can become globally visible AFTER a subsequent relaxed MMIO write reaches the PCIe NIC. Seeing the new tail index, the NIC bus-master fetches tx_ring[tail] from RAM and reads stale/uninitialized fields — transmitting corrupted data or triggering an IOMMU DMA fault! dma_wmb() (dmb oshst on ARM64) guarantees descriptor visibility before the doorbell write."
            />
          ),
          terms: ['dma_wmb', 'writel_relaxed', 'ARM64 memory model', 'DMA descriptor ring'],
          notes: (
            <>
              <p>
                Notice the subtle architectural asymmetry between <code>writel()</code> and <code>writel_relaxed()</code>{' '}
                combined with x86 vs. ARM64 memory models: on x86-64, TSO preserves normal store-store ordering and{' '}
                <code>dma_wmb()</code> is a compiler <code>barrier()</code>, so missing <code>dma_wmb()</code> rarely
                breaks on x86 unless the compiler reorders stores.
              </p>
              <p>
                When that same driver is ported to ARM64 servers (e.g., AWS Graviton or Ampere Altra),{' '}
                <code>writel_relaxed()</code> intentionally omits the heavy barrier before the MMIO write — so omitting{' '}
                <code>dma_wmb()</code> (<code>dmb oshst</code>) lets the doorbell reach the NIC before the descriptor
                clears the CPU store buffer, triggering rare corrupted packets or IOMMU faults under load!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'clocks-vdso-hrtimers',
      number: '7.3.3',
      title: 'Clocksources, POSIX Clocks, vDSO seqcount & hrtimers',
      depth: 'internals',
      summary:
        'Invariant TSC vs. HPET, tickless NO_HZ_IDLE/NO_HZ_FULL, POSIX clock semantics, fixed-point nanosecond scaling, lockless vDSO/vvar seqcount loops, and hrtimer RB-trees.',
      prerequisites: ['Chapter 5 (Lockless Synchronization & Memory Barriers)'],
      terms: ['Invariant TSC', 'HPET', 'NO_HZ_IDLE', 'NO_HZ_FULL', 'CLOCK_MONOTONIC', 'CLOCK_REALTIME', 'CLOCK_BOOTTIME', 'vDSO', 'vvar', 'seqcount', 'hrtimer'],
      slides: [
        {
          id: 'clocksources-posix-hrtimers',
          title: 'Clocksources, Tickless NO_HZ & Fixed-Point Scaling',
          subtitle: 'Separating how the kernel measures “now” (Invariant TSC) from how it arms future wakeups — with zero floating-point division.',
          tag: 'Timekeeping Architecture',
          takeaway:
            'Linux decouples passive clocksources (Invariant TSC) from one-shot clockevents (NO_HZ) and converts cycles to nanoseconds via fixed-point (delta * mult) >> shift with zero FPU or division.',
          visual: <ClocksourcesAndFixedPointVisual />,
          terms: ['Invariant TSC', 'HPET', 'NO_HZ_IDLE', 'NO_HZ_FULL', 'fixed-point arithmetic', 'TSC-Deadline'],
          notes: (
            <>
              <p>
                Modern Linux timekeeping cleanly separates two hardware roles:
              </p>
              <ul>
                <li>
                  <strong>Clocksource (continuous counter):</strong> Reads monotonic ticks. On modern x86-64 servers,{' '}
                  <strong>Invariant TSC</strong> (<code>constant_tsc</code> + <code>nonstop_tsc</code>) ticks at a fixed
                  nominal frequency across CPU frequency scaling (active P-states / Turbo) and idle C-states (both
                  covered in Section 7.3.4), and is synchronized across sockets by hardware/firmware. If BIOS or
                  hypervisor skew breaks TSC synchronization, Linux automatically falls back to <code>HPET</code> or{' '}
                  <code>ACPI PM</code> — causing <code>clock_gettime()</code> latency to spike <strong>50×</strong> (from
                  ~20 ns in vDSO to ~1,000 ns via an uncached legacy <strong>LPC</strong> bus MMIO read in Ring 0!).
                </li>
                <li>
                  <strong>Clockevent (programmable interrupt):</strong> Programs the per-CPU LAPIC{' '}
                  <strong>TSC-Deadline</strong> timer in one-shot mode to fire at the exact timestamp of the next
                  pending <code>hrtimer</code>. Under <code>CONFIG_NO_HZ_IDLE</code>, idle cores stop receiving periodic
                  100–1000 Hz ticks so they stay in deep power-saving sleep states; under <code>CONFIG_NO_HZ_FULL</code>,
                  even a busy core running a single pinned thread suppresses scheduler ticks to eliminate OS jitter for
                  tickless scheduler ticks to eliminate OS jitter for HFT / DPDK / HPC workloads.
                </li>
              </ul>
              <p>
                <strong>Walking the Worked Example (Fixed-Point TSC → Nanoseconds):</strong> Why doesn’t the kernel
                just compute <code>cycles / 2.5</code>? Two reasons: (1) kernel context forbids touching FPU/SIMD
                registers unless explicitly saved/restored, and (2) 64-bit integer division is ~15–30 cycles vs. 1–3
                cycles for multiply + shift. Instead, at boot the kernel solves{' '}
                <code>mult / 2^shift ≈ 10^9 / f_TSC</code> once:
              </p>
              <ol>
                <li>
                  For a <code>2.5 GHz</code> Invariant TSC, each cycle lasts <code>10^9 / 2.5×10^9 = 0.40 ns</code>.
                </li>
                <li>
                  Choosing <code>shift = 22</code> (<code>2^22 = 4,194,304</code>) gives{' '}
                  <code>mult = round(0.40 × 4,194,304) = 1,677,722</code>.
                </li>
                <li>
                  On every <code>clock_gettime()</code> call, multiplying <code>Δ = 1,000 cycles</code> by{' '}
                  <code>1,677,722</code> and right-shifting by <code>22</code> yields <code>400 ns</code> in one integer
                  multiply and one bit shift — zero floating-point math and zero division!
                </li>
              </ol>
              <Callout kind="production" title="Real-World Stack: HFT & Ultra-Low-Latency Trading Systems">
                Electronic trading and market-data engines compose every mechanism in this topic to achieve sub-microsecond
                tick-to-trade determinism: cores are pinned via <code>isolcpus</code> + <code>nohz_full</code> (eliminating
                scheduler tick jitter), sockets enable <code>SO_BUSY_POLL</code> or bypass the kernel via{' '}
                <strong>Solarflare OpenOnload / DPDK / AF_XDP</strong>, NIC MSI-X IRQs are steered off trading cores,
                and every order/quote is timestamped in ~15–20 ns via <strong>Invariant TSC + vDSO</strong> (plus NIC
                hardware <strong>PTP</strong> — Precision Time Protocol — timestamps) with zero Ring 0 transitions.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: High-Resolution Timers & Dynamic Ticks (Documentation/timers/hrtimers.rst, no_hz.rst)',
              venue: 'kernel.org',
            },
          ],
        },
        {
          id: 'posix-clocks-and-kernel-timers',
          title: 'POSIX Clocks (REALTIME vs. MONOTONIC) & Kernel Timers (hrtimer vs. Timer Wheels)',
          subtitle: 'Choosing leap-second-safe POSIX clocks — and matching exact O(log N) RB-trees against O(1) hashed timer wheels.',
          tag: 'Clocks & Timer Structures',
          takeaway:
            'Always measure durations with CLOCK_MONOTONIC (or CLOCK_BOOTTIME across suspend), never CLOCK_REALTIME; Linux uses augmented RB-trees for exact hrtimers and O(1) hashed timer wheels for coarse TCP timeouts.',
          visual: <PosixClocksAndTimersVisual />,
          terms: ['CLOCK_REALTIME', 'CLOCK_MONOTONIC', 'CLOCK_BOOTTIME', 'hrtimer', 'timer wheel', 'RB-tree'],
          notes: (
            <>
              <p>
                Why does Linux maintain <strong>two separate kernel timer subsystems</strong> instead of putting every
                timer into one Red-Black tree?
              </p>
              <ul>
                <li>
                  <strong><code>hrtimer</code> (High-Resolution Timer RB-Tree):</strong> Used when nanosecond accuracy
                  matters (<code>nanosleep</code>, <code>futex</code> timeouts, <code>epoll_wait</code> timeouts,
                  scheduler preemption). Inserting/removing takes <MathFormula tex="O(\log N)" />, while an augmented{' '}
                  <code>timerqueue_head</code> caches the <code>leftmost</code> (earliest-expiring) node so programming
                  the next hardware LAPIC deadline is <MathFormula tex="O(1)" />.
                </li>
                <li>
                  <strong>Hashed Timer Wheels (<code>kernel/time/timer.c</code>):</strong> Used for coarse millisecond
                  protocol timeouts — especially <strong>millions of TCP retransmission timers</strong> where 99% of
                  timers are cancelled when the peer’s ACK arrives long before expiry! Hashing each timer into a fixed
                  bucket array gives strict <MathFormula tex="O(1)" /> insertion and <MathFormula tex="O(1)" /> doubly-linked
                  list deletion with zero tree rotations or cache-chasing pointer walks.
                </li>
              </ul>
              <Callout kind="pitfall" title="Never Compute Timeouts or Latencies With CLOCK_REALTIME">
                <code>CLOCK_REALTIME</code> tracks civil UTC time and can jump <strong>backward or forward</strong>{' '}
                when NTP/chrony steps the clock or during a leap second (e.g., the famous 2017 Cloudflare DNS leap-second
                outage where a negative duration panicked Go code prior to monotonic clock integration). Always use{' '}
                <code>CLOCK_MONOTONIC</code> (or <code>CLOCK_BOOTTIME</code> if durations must span laptop/VM suspend).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Hashed and Hierarchical Timing Wheels: Efficient Data Structures for Implementing a Timer Facility',
              authors: 'George Varghese, Anthony Lauck',
              venue: 'IEEE/ACM Transactions on Networking',
              year: 1997,
            },
          ],
        },
        {
          id: 'vdso-seqcount-walkthrough',
          title: 'Lockless Userspace Timekeeping: vDSO + vvar seqcount Loop',
          subtitle: 'How clock_gettime() achieves ~15–25 ns with zero syscalls and zero locks while the kernel updates NTP parameters concurrently.',
          tag: 'Lockless Protocol',
          takeaway:
            'The vDSO maps a read-only vvar data page into every process; readers snapshot (cycle_last, mult, shift, basetime) inside a seqlock retry loop using rdtsc + fixed-point math with zero Ring 0 crossings.',
          visual: (
            <CodeWalkthrough
              title="Linux vDSO Lockless Timekeeping Reader (Simplified lib/vdso/gettimeofday.c)"
              filename="vdso_gettime.c"
              language="c"
              code={VDSO_SEQCOUNT_CODE}
              steps={[
                {
                  title: 'Spin while sequence counter is odd (kernel writing)',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'Seqlock Acquire',
                  explanation:
                    'The kernel owns vvar writable; userspace maps vvar read-only (cannot acquire a spinlock!). When the kernel updates NTP frequency drift or basetime, it increments vd->seq from even to odd, writes all fields, and increments vd->seq to the next even number. Readers spin if seq is odd, then emit smp_rmb().',
                },
                {
                  title: 'Read hardware Invariant TSC directly in Ring 3',
                  lines: [13, 14],
                  tag: 'Zero Trap',
                  explanation:
                    'rdtsc + lfence (load fence preventing out-of-order speculation) or rdtscp (serializing read) is permitted in Ring 3 when CR4.TSD=0 (Time Stamp Disable cleared). Reading the CPU timestamp counter takes ~7–10 ns with no kernel trap and no KPTI CR3 switch.',
                },
                {
                  title: 'Fixed-point conversion: (delta * mult) >> shift',
                  lines: [16, 17, 18, 19, 20],
                  tag: 'Fixed-Point Math',
                  explanation:
                    'Dividing 64-bit cycles by TSC frequency (e.g., 2.400013 GHz) is slow and floating-point is forbidden in kernel context. Instead, the kernel precomputes integer (mult, shift) so mult / 2^shift ≈ 10^9 / freq_Hz, turning division into one 64-bit multiply + right shift!',
                },
                {
                  title: 'Validate snapshot consistency via seq re-check',
                  lines: [22, 23, 24, 26],
                  tag: 'Optimistic Commit',
                  explanation:
                    'After reading all fields, smp_rmb() ensures no load is reordered past the final READ_ONCE(vd->seq). If seq changed during the read, the snapshot may be torn (old cycle_last with new basetime) — so the loop retries (~0.0001% of calls).',
                },
              ]}
            />
          ),
          terms: ['vDSO', 'vvar', 'seqcount', 'seqlock', 'rdtsc', 'smp_rmb', 'fixed-point arithmetic'],
          notes: (
            <>
              <p>
                Why can’t userspace share a normal mutex or spinlock with the kernel to read timekeeping parameters?
                Because userspace is <strong>untrusted</strong>! If a hostile or crashed user thread grabbed a shared
                lock and never released it (or got preempted), it would deadlock the kernel’s timer tick across the
                entire machine. A <strong>seqlock (<code>seqcount</code>)</strong> is asymmetric by design:
              </p>
              <ul>
                <li><strong>Single writer (Kernel):</strong> Never blocks on readers; writes freely into the kernel-writable mapping of <code>vvar</code>.</li>
                <li><strong>Unbounded untrusted readers (Userspace):</strong> Map <code>vvar</code> strictly <strong>read-only</strong>! They never mutate shared state, never bounce cache lines across cores (pure L1/L2 shared-state reads on every CPU!), and simply retry in the rare event a writer collided with their ~10 ns read window.</li>
              </ul>
              <Callout kind="production" title="Inspecting vDSO & Checking for HPET Fallback in Production">
                In any Linux process, <code>cat /proc/self/maps | grep -E 'vdso|vvar'</code> displays both mapped
                pages. Checking <code>cat /sys/devices/system/clocksource/clocksource0/current_clocksource</code> is a
                classic Staff-engineer first step when profiling unexplained CPU spikes in Java/Go/database workloads: a
                VM that fell back from <code>tsc</code> to <code>hpet</code> or <code>xen</code> loses vDSO acceleration
                and can burn 15–30% of total CPU inside <code>clock_gettime()</code> syscalls!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Source: lib/vdso/gettimeofday.c & Documentation/locking/seqlock.rst',
              venue: 'kernel.org',
            },
          ],
        },
        {
          id: 'clocksource-vdso-check',
          title: 'Production Diagnosis: 50× clock_gettime() Slowdown & vDSO Seqlock Invariant',
          subtitle: 'Diagnose why a cloud VM’s CPU jumped 25% in Ring 0 after migration — and why vDSO uses seqcount instead of a spinlock.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="After a live VM migration, a Go/Java API server that timestamps every RPC with clock_gettime(CLOCK_MONOTONIC) sees CPU usage jump by 25%, with perf top suddenly showing heavy Ring 0 time inside sys_clock_gettime and read_hpet instead of userspace vDSO."
              prompt="What happened inside the Linux timekeeping subsystem, and why did clock_gettime() fall out of vDSO into Ring 0?"
              options={[
                {
                  id: 'a',
                  label: 'The kernel clocksource watchdog detected TSC skew across vCPUs and automatically switched current_clocksource from tsc to hpet — disabling Ring 3 vDSO rdtsc reads and forcing ~1 µs Ring 0 MMIO reads per call.',
                  detail: 'Check /sys/devices/system/clocksource/clocksource0/current_clocksource immediately!',
                },
                {
                  id: 'b',
                  label: 'Userspace threads deadlocked on the vvar spinlock during an NTP adjustment and fell back to syscalls',
                  detail: 'vDSO never uses a spinlock — vvar is mapped strictly read-only to userspace via a lockless seqlock (seqcount) retry loop',
                },
                {
                  id: 'c',
                  label: 'CLOCK_MONOTONIC is never accelerated by vDSO; only CLOCK_REALTIME runs in userspace',
                  detail: 'Both CLOCK_MONOTONIC and CLOCK_REALTIME execute in vDSO when backed by Invariant TSC',
                },
                {
                  id: 'd',
                  label: 'Enabling NO_HZ_IDLE disabled the CPU timestamp counter permanently',
                  detail: 'Invariant TSC ticks continuously regardless of NO_HZ tickless settings',
                },
              ]}
              correctId="a"
              explanation="Linux continuously runs a clocksource watchdog comparing TSC against a reference timer (HPET/ACPI PM). If hypervisor scheduling or live migration induces TSC skew, Linux marks TSC unstable and falls back to hpet (current_clocksource = hpet). Because HPET lives behind a privileged, uncached MMIO register that Ring 3 cannot safely read via vDSO, every clock_gettime() drops into a full Ring 0 syscall + ~1 µs MMIO bus read — a 50× latency blowup! Notice also why vDSO uses an optimistic seqcount retry loop instead of a spinlock: untrusted Ring 3 readers map vvar read-only and can never block the kernel writer."
            />
          ),
          terms: ['clocksource', 'Invariant TSC', 'HPET', 'vDSO', 'seqcount', 'CLOCK_MONOTONIC'],
          notes: (
            <>
              <p>
                Seeing <code>sys_clock_gettime</code> and <code>read_hpet</code> appear in <code>perf top</code> is one
                of the highest-leverage diagnostics in cloud performance engineering: it immediately signals that{' '}
                <strong>vDSO acceleration broke</strong> because the kernel clocksource watchdog observed TSC drift and
                demoted the clocksource to <code>hpet</code> (an uncached LPC/MMIO counter that Ring 3 cannot read
                safely).
              </p>
              <p>
                Verify in 2 seconds on any Linux host via{' '}
                <code>cat /sys/devices/system/clocksource/clocksource0/current_clocksource</code> (you want{' '}
                <code>tsc</code> on x86-64, <code>arch_sys_counter</code> on ARM64, or <code>kvm-clock</code> on KVM
                guests with vDSO support). Remember also why distractor B is impossible: <code>vvar</code> is mapped
                read-only to userspace so Ring 3 readers can never take a lock that stalls the kernel writer.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cpu-power-cstates-pstates',
      number: '7.3.4',
      title: 'CPU Power Management — C-States, P-States & /dev/cpu_dma_latency',
      depth: 'internals',
      summary:
        'Idle C-state (C0→C1→C1E→C6) wakeup latency jitter and L1/L2 cache flushing, active P-states / DVFS / Intel HWP / Turbo & AVX-512 frequency transitions, and pinning C-states dynamically via /dev/cpu_dma_latency.',
      prerequisites: ['Section 7.3.1 (Interrupt Delivery & NAPI)', 'Section 7.3.3 (Tickless NO_HZ & Clocks)'],
      terms: [
        'C-states',
        'C0',
        'C1',
        'C1E',
        'C6',
        'P-states',
        'DVFS',
        'Intel HWP',
        'Turbo Boost',
        'AVX-512 downclocking',
        '/dev/cpu_dma_latency',
        'PM QoS',
        'intel_idle.max_cstate',
        'cpufreq',
        'performance governor',
        'schedutil',
      ],
      slides: [
        {
          id: 'cstates-wakeup-latency-jitter',
          title: 'Idle C-States (C0 → C1 → C1E → C6) & Wakeup Latency Jitter',
          subtitle: 'Why an idle server core taking a sudden trading packet or RPC adds 100+ µs of cold-core tail latency.',
          tag: 'Hardware Power Internals',
          takeaway:
            'Deeper C-states trade power for exit latency: C1 wakes in ~1–2 µs and C1E in ~10 µs, whereas C6 power-gates the core and flushes L1/L2 caches — injecting 60–150 µs of cold-core tail jitter plus cache-refill misses.',
          visual: (
            <MetricChart
              title="x86-64 CPU Idle C-State Exit Latencies (Cold-Core Wakeup Cost)"
              defaultScale="log"
              items={[
                {
                  label: 'C0 (Active / POLL)',
                  sublabel: 'Executing instructions or MWAIT/PAUSE busy-poll; L1/L2 hot',
                  value: 0.1,
                  displayValue: '0 µs (instant)',
                  tone: 'ok',
                },
                {
                  label: 'C1 (Halt)',
                  sublabel: 'Core clock gated via HLT/MWAIT; voltage & L1/L2 preserved',
                  value: 1.5,
                  displayValue: '~1–2 µs',
                  tone: 'teal',
                },
                {
                  label: 'C1E (Enhanced Halt)',
                  sublabel: 'Clock gated + Vcore/frequency dropped to min P-state (LFM)',
                  value: 10,
                  displayValue: '~10 µs',
                  tone: 'accent',
                },
                {
                  label: 'C3 (Sleep)',
                  sublabel: 'Core PLL off; private L1/L2 flushed to LLC (snoop-filtered)',
                  value: 45,
                  displayValue: '~30–60 µs',
                  tone: 'warn',
                },
                {
                  label: 'C6 (Deep Power-Down)',
                  sublabel: 'Core voltage cut to 0 V; state saved to SRAM; L1/L2 flushed!',
                  value: 110,
                  displayValue: '~60–150 µs + cache miss',
                  tone: 'danger',
                },
                {
                  label: 'Package C6 (PC6)',
                  sublabel: 'All cores in C6 → uncore / ring / LLC power-gated',
                  value: 250,
                  displayValue: '~150–300+ µs',
                  tone: 'purple',
                },
              ]}
              footnote="Typical Xeon/EPYC server latencies (inspect exact firmware values in /sys/devices/system/cpu/cpu0/cpuidle/state*/latency). Real p99 RPC/order spikes are even larger because C6 flushes private L1/L2 caches, TLBs, and branch predictors."
            />
          ),
          terms: ['C-states', 'C0', 'C1', 'C1E', 'C6', 'cpuidle', 'MWAIT', 'L1/L2 cache flush', 'tail latency'],
          notes: (
            <>
              <p>
                Modern CPUs slash idle datacenter power by progressively shutting down circuitry whenever Linux’s{' '}
                <code>cpuidle</code> governor (<code>menu</code> or <code>teo</code> — Timer Events Oriented) sees no
                runnable thread on a core and executes an <code>MWAIT</code> instruction with a target{' '}
                <strong>C-state</strong> hint:
              </p>
              <ul>
                <li>
                  <strong><code>C0</code> (Active):</strong> Core is clocked, powered, and executing instructions (or
                  spinning in <code>POLL</code>). Zero wakeup latency.
                </li>
                <li>
                  <strong><code>C1</code> (Halt):</strong> Core execution clock is gated off, but voltage rails and
                  private L1/L2 caches remain powered and coherent. An incoming MSI-X IRQ resumes execution in{' '}
                  <strong>~1–2 µs</strong>.
                </li>
                <li>
                  <strong><code>C1E</code> (Enhanced Halt):</strong> Gates the clock <em>and</em> drops core voltage and
                  frequency to the lowest P-state (<strong>LFM</strong>, Lowest Frequency Mode). Waking requires ramping
                  voltage/frequency back up (~<strong>10 µs</strong>).
                </li>
                <li>
                  <strong><code>C6</code> (Deep Power-Down):</strong> Saves architectural register state into dedicated
                  on-die SRAM, <strong>flushes private L1 and L2 caches</strong> back to the Last-Level Cache (LLC —
                  marked snoop-filtered so other cores don’t waste snoops checking a powered-off core), and power-gates
                  the core rail down to <strong>0 V</strong>. Re-powering the core, re-locking its <strong>PLL</strong>{' '}
                  (Phase-Locked Loop clock generator), and restoring state takes <strong>~60–150 µs</strong> — and if
                  every core on the socket enters C6, <strong>Package C6 (PC6)</strong> power-gates the{' '}
                  <strong>uncore</strong> (shared ring/mesh interconnect &amp; LLC) too (150–300+ µs).
                </li>
              </ul>
              <p>
                <strong>The Idle-Core Tail-Latency Paradox:</strong> Under heavy continuous load, cores never sit idle
                long enough to meet C6’s <code>target_residency</code> (~200–600 µs), so synthetic load benchmarks look
                fast and smooth! In production, however, low-QPS services or quiet market intervals let cores slip into{' '}
                <code>C6</code>. The very next incoming trading packet or RPC wakes a <em>cold</em> core, paying both
                the ~100 µs hardware wakeup penalty <strong>and</strong> tens of microseconds of compulsory L1i/L1d/L2
                cache and TLB misses as the working set is refetched from LLC/DRAM.
              </p>
              <Callout kind="production" title="Inspecting C-State Residency on Live Linux Servers">
                Run <code>turbostat --Summary --interval 1</code> (watch <code>CPU%c1</code>, <code>CPU%c6</code>, and{' '}
                <code>Pkg%pc6</code>) or <code>cpupower idle-info</code>. Per-state exit latency (in µs) and minimum
                residency are exported directly by the kernel under{' '}
                <code>/sys/devices/system/cpu/cpu0/cpuidle/state*/&#123;name,latency,residency,time&#125;</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: CPU Idle Time Management (Documentation/admin-guide/pm/cpuidle.rst)',
              venue: 'kernel.org',
            },
            {
              label: 'Intel 64 and IA-32 Architectures Software Developer’s Manual, Vol. 3B: Power and Thermal Management (Ch. 15)',
              venue: 'Intel Corporation',
            },
          ],
        },
        {
          id: 'pstates-dvfs-hwp-comparison',
          title: 'Idle C-States vs. Active P-States: DVFS, Intel HWP, Turbo & AVX-512 Jitter',
          subtitle: 'Why pinning C-states alone isn’t enough — active clock/voltage scaling inside C0 introduces millisecond ramp lags and SIMD stalls.',
          tag: 'Active Power States',
          takeaway:
            'C-states govern idle sleep while P-states govern active frequency/voltage inside C0; low-latency services must lock cpufreq=performance (HWP EPP=0) and guard against Turbo drift and AVX-512 downclocking.',
          visual: <CStateVsPStateVisual />,
          terms: ['C-states', 'P-states', 'DVFS', 'cpufreq', 'schedutil', 'performance governor', 'Intel HWP', 'AMD CPPC', 'Turbo Boost', 'AVX-512 downclocking'],
          notes: (
            <>
              <p>
                CPU power management splits into two orthogonal state machines: <strong>C-states</strong> control how
                deeply an <em>idle</em> core sleeps, while <strong>P-states (DVFS — Dynamic Voltage and Frequency
                Scaling)</strong> control clock frequency and voltage while the core is <em>active in C0</em>.
              </p>
              <ul>
                <li>
                  <strong><code>cpufreq</code> Governors — <code>performance</code> vs. <code>schedutil</code>:</strong>{' '}
                  Linux’s default <code>schedutil</code> governor queries the scheduler’s <strong>PELT</strong>{' '}
                  (Per-Entity Load Tracking) utilization signal to ramp P-states up and down; it saves watts on elastic
                  workloads, but incurs a <strong>1–10 ms</strong> frequency ramp delay on sudden microsecond bursts.
                  Locking <code>scaling_governor=performance</code> (and setting{' '}
                  <code>scaling_min_freq == scaling_max_freq</code>) eliminates OS-driven frequency shifts.
                </li>
                <li>
                  <strong>Intel HWP (Hardware P-States) &amp; AMD CPPC (Collaborative Processor Performance Control):</strong>{' '}
                  Modern CPUs delegate DVFS from the OS (~4–10 ms loop) to an on-die hardware microcontroller (~1 ms
                  loop). Under <code>intel_pstate</code> active mode, write <code>performance</code> (<code>EPP = 0</code>)
                  to <code>energy_performance_preference</code> so hardware never downclocks between bursts.
                </li>
                <li>
                  <strong>Turbo Boost &amp; AVX-512 License Transitions:</strong> Turbo Boost raises clock speed
                  opportunistically based on active core count and package thermal budget — meaning thermal throttling or
                  neighboring cores waking from C6 can unpredictably shift frequency mid-execution. Likewise, executing
                  heavy 512-bit SIMD (<code>AVX-512</code>) instructions triggers a hardware power-license transition
                  that stalls the core pipeline for <strong>~10–20 µs</strong> and drops core frequency by 20–35% for
                  ~1 ms (affecting even unrelated scalar code on the same core!).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: CPUFreq & intel_pstate (Documentation/admin-guide/pm/intel_pstate.rst)',
              venue: 'kernel.org',
            },
          ],
        },
        {
          id: 'pstates-hwp-cpu-dma-latency',
          title: 'Userspace PM QoS: Pinning C-States Dynamically via /dev/cpu_dma_latency',
          subtitle: 'Blocking deep C-states cleanly from an HFT or realtime daemon without rebooting — and avoiding classic kernel tuning traps.',
          tag: 'HFT & Realtime Tuning',
          takeaway:
            'Holding /dev/cpu_dma_latency open with a binary int32_t 0 blocks deep C-states cleanly for a daemon’s lifetime (and auto-reverts on crash); never use a one-shot shell redirect or ASCII "0".',
          visual: (
            <CodeWalkthrough
              title="Userspace PM QoS C-State Pinning (/dev/cpu_dma_latency)"
              filename="cpu_dma_latency_pin.c"
              language="c"
              code={CPU_DMA_LATENCY_CODE}
              steps={[
                {
                  title: 'Open /dev/cpu_dma_latency (Linux PM QoS interface)',
                  lines: [9, 10, 11, 12],
                  tag: 'PM QoS Register',
                  explanation:
                    'Linux exposes system-wide idle latency constraints via PM QoS (kernel/power/qos.c). Opening /dev/cpu_dma_latency registers a per-fd constraint without rebooting or editing GRUB boot flags — the kernel enforces the minimum latency across all currently open holders.',
                },
                {
                  title: 'Write binary int32_t 0 µs (NOT ASCII "0"!)',
                  lines: [14, 15, 16, 17, 18, 19, 20, 21],
                  tag: 'Block Deep C-States',
                  explanation:
                    'Writing a raw 4-byte int32_t of 0 forbids every C-state whose exit_latency > 0 µs, forcing cpuidle to pick C0/POLL only. Passing 5 µs is a common power-conscious compromise: it allows C1 (~1–2 µs) while blocking C1E (~10 µs) and C6 (~100 µs). Warning: writing ASCII "0" (0x30) accidentally requests 48 µs!',
                },
                {
                  title: 'Hold the file descriptor open for the daemon’s lifetime',
                  lines: [23, 24, 25, 26, 27, 28],
                  tag: 'RAII Lifetime',
                  explanation:
                    'The PM QoS constraint stays active ONLY while fd remains open! The moment close(fd) runs — or the process crashes and the kernel closes its fd table — pm_qos_release() automatically restores normal C-state power saving. Never use a one-shot shell redirect like echo 0 > /dev/cpu_dma_latency.',
                },
              ]}
            />
          ),
          terms: [
            '/dev/cpu_dma_latency',
            'PM QoS',
            'intel_idle.max_cstate',
            'P-states',
            'DVFS',
            'cpufreq',
            'performance governor',
            'schedutil',
            'Intel HWP',
            'Turbo Boost',
            'AVX-512 downclocking',
          ],
          notes: (
            <>
              <p>
                CPU power management splits into two orthogonal state machines: <strong>C-states</strong> control how
                deeply an <em>idle</em> core sleeps, while <strong>P-states (DVFS — Dynamic Voltage and Frequency
                Scaling)</strong> control clock frequency and voltage while the core is <em>active in C0</em>.
              </p>
              <ul>
                <li>
                  <strong>C-State Controls (Dynamic vs. Boot-Time):</strong> Holding{' '}
                  <code>/dev/cpu_dma_latency</code> open with binary <code>0</code> applies globally across all CPUs
                  without a reboot. To isolate only trading/realtime cores (preserving single-core Turbo headroom by
                  letting housekeeping cores sleep in C6!), set per-CPU limits via{' '}
                  <code>/sys/devices/system/cpu/cpuN/power/pm_qos_resume_latency_us</code> or disable specific states
                  under <code>cpuidle/state*/disable</code>. Boot-time kernel flags include{' '}
                  <code>intel_idle.max_cstate=1</code> (caps at C1) or{' '}
                  <code>intel_idle.max_cstate=0 processor.max_cstate=1 idle=poll</code>.
                </li>
                <li>
                  <strong><code>cpufreq</code> Governors — <code>performance</code> vs. <code>schedutil</code>:</strong>{' '}
                  Linux’s default <code>schedutil</code> governor queries the scheduler’s PELT utilization signal to
                  ramp P-states up and down; it saves watts on elastic workloads, but incurs a{' '}
                  <strong>1–10 ms</strong> frequency ramp delay on sudden microsecond bursts. Locking{' '}
                  <code>scaling_governor=performance</code> (and setting <code>scaling_min_freq == scaling_max_freq</code>
                  ) eliminates OS-driven frequency shifts.
                </li>
                <li>
                  <strong>Intel HWP (Hardware P-States) &amp; AMD CPPC:</strong> Modern CPUs delegate DVFS from the OS
                  (~4–10 ms loop) to an on-die hardware microcontroller (~1 ms loop). Under <code>intel_pstate</code>{' '}
                  active mode, write <code>performance</code> (EPP = 0) to{' '}
                  <code>energy_performance_preference</code> so hardware never downclocks between bursts.
                </li>
                <li>
                  <strong>Turbo Boost &amp; AVX-512 License Transitions:</strong> Turbo Boost raises clock speed
                  opportunistically based on active core count and package thermal budget — meaning thermal throttling or
                  neighboring cores waking from C6 can unpredictably shift frequency mid-execution. Likewise, executing
                  heavy 512-bit SIMD (<code>AVX-512</code>) instructions triggers a hardware power-license transition
                  that stalls the core pipeline for <strong>~10–20 µs</strong> and drops core frequency by 20–35% for
                  ~1 ms (affecting even unrelated scalar code on the same core!).
                </li>
              </ul>
              <Callout kind="pitfall" title="Two Classic Kernel Tuning Footguns">
                <strong>1. <code>echo 0 &gt; /dev/cpu_dma_latency</code> does nothing!</strong> It writes ASCII{' '}
                <code>'0'</code> (byte value <code>48</code>, not <code>0</code>) and immediately closes the file
                descriptor, revoking the PM QoS request within microseconds. Always write a 4-byte binary{' '}
                <code>int32_t</code> and keep the fd open.<br />
                <strong>2. <code>intel_idle.max_cstate=0</code> alone is a trap:</strong> Setting it to <code>0</code>{' '}
                disables the <code>intel_idle</code> driver entirely, causing Linux to silently{' '}
                <strong>fall back to <code>acpi_idle</code></strong> (which still enters deep ACPI C2/C3 states!) unless
                you also pass <code>processor.max_cstate=1</code> — or use <code>intel_idle.max_cstate=1</code> to keep{' '}
                <code>intel_idle</code> capped at C1.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: PM QoS Interface & CPUFreq / intel_pstate (Documentation/power/pm_qos_interface.rst, admin-guide/pm/intel_pstate.rst)',
              venue: 'kernel.org',
            },
            {
              label: 'Red Hat Enterprise Linux for Real Time: Tuning Power Management States (C-states & P-states)',
              venue: 'Red Hat Documentation',
            },
          ],
        },
        {
          id: 'cstate-hft-jitter-check',
          title: 'Production Diagnosis: 120 µs Spikes After 50 ms of Market Silence',
          subtitle: 'Pinpoint why an HFT order gateway stays rock-steady at 4 µs during heavy bursts yet spikes to 120 µs right after quiet intervals.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An HFT order gateway runs on isolated Linux cores (isolcpus, nohz_full) using event-driven epoll_wait(). During active market bursts (>10,000 msgs/sec), p99 tick-to-trade latency is a deterministic 4.2 µs. However, whenever the market goes silent for >50 ms, the very first order following the quiet period consistently suffers a 110–135 µs latency spike before immediately dropping back to 4.2 µs."
              prompt="What is the root cause of the 120 µs cold-start spike after >50 ms of silence, and what is the cleanest production fix?"
              options={[
                {
                  id: 'a',
                  label: 'During the >50 ms idle gap, Linux cpuidle drops the core into deep C6 (power-gating the core and flushing L1/L2 caches); waking for the next packet pays ~60–150 µs of C6 exit + cache-refill latency',
                  detail: 'Fix: hold /dev/cpu_dma_latency open with binary int32_t 0 (or set per-CPU pm_qos_resume_latency_us = 0 on trading cores) and lock cpufreq to performance',
                },
                {
                  id: 'b',
                  label: 'The NIC entered Receive Livelock after 50 ms of silence because NAPI failed to unmask MSI-X interrupts',
                  detail: 'Fix: raise net.core.netdev_budget from 300 to 3000',
                },
                {
                  id: 'c',
                  label: 'CLOCK_MONOTONIC drifted during the 50 ms gap and triggered an automatic kernel fallback from Invariant TSC to HPET',
                  detail: 'Fix: switch all order timestamps to CLOCK_REALTIME',
                },
                {
                  id: 'd',
                  label: 'The IOMMU flushed the entire IOTLB after 50 ms, causing a 120 µs synchronous page-table walk on every subsequent packet',
                  detail: 'Fix: enable iommu.strict=1 to keep IOTLB entries permanently pinned',
                },
              ]}
              correctId="a"
              explanation="Under sustained load (>10k msgs/sec, <100 µs inter-arrival), the core never sits idle long enough to cross C6’s target residency (~200–600 µs), so it stays warm in C0/C1 with hot L1/L2 caches (~4.2 µs). Once the market goes quiet for >50 ms, epoll_wait() sleeps and cpuidle transitions the core into C6 — cutting core voltage to 0 V and flushing L1/L2 caches. The very next packet pays ~60–150 µs to re-power the core, re-lock the clock, and refill cold caches, after which subsequent packets hit a warm C0 core again. Holding /dev/cpu_dma_latency open with binary int32_t 0 (or pinning per-CPU pm_qos_resume_latency_us = 0 on trading cores) eliminates the spike cleanly without a reboot."
            />
          ),
          terms: ['C6 wakeup latency', '/dev/cpu_dma_latency', 'L1/L2 cache flush', 'pm_qos_resume_latency_us', 'turbostat'],
          notes: (
            <p>
              <strong>10-second live verification:</strong> Run <code>turbostat --interval 1</code> during a quiet
              market window (you will immediately see <code>CPU%c6</code> climb on the trading cores), or trace{' '}
              <code>perf record -e power:cpu_idle</code> to correlate C6 exit events directly with the 120 µs latency
              outliers. Note that pure userspace busy-polling (<code>DPDK</code> / <code>OpenOnload</code> /{' '}
              <code>SO_BUSY_POLL</code> spin loops) avoids C-states implicitly by never yielding to{' '}
              <code>cpuidle</code>, whereas event-driven gateways using <code>epoll_wait()</code> or blocking{' '}
              <code>futex</code> waits <em>must</em> explicitly constrain C-states via PM QoS or per-CPU{' '}
              <code>cpuidle</code> settings.
            </p>
          ),
        },
      ],
    },
  ],
};
