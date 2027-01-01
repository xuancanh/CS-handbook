import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Cpu,
  HardDrive,
  Network,
  RotateCcw,
  Shield,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'ordering' | 'iommu' | 'ddio';

type OrderingArch = 'x86-tso' | 'arm64-weak';
type IommuMode = 'bypass' | 'strict-4k' | 'huge-2m' | 'ats-pri';
type DmaOpKind = 'normal' | 'oob' | 'p2p';

interface OrderingStep {
  label: string;
  actor: string;
  detail: string;
  ramDesc: string;
  pciQueue: string;
  deviceSees: string;
  fault?: boolean;
}

function buildOrderingSteps(arch: OrderingArch, hasBarrier: boolean, hasReadFlush: boolean): OrderingStep[] {
  const weakReorder = arch === 'arm64-weak' && !hasBarrier;
  return [
    {
      label: '1. Write DMA Descriptor',
      actor: 'CPU Core',
      detail:
        'Driver writes addr=0x2000_4000, len=1500, owned=1 into coherent DRAM ring slot[0] (currently buffered in Core Store Buffer / L1d).',
      ramDesc: 'SB/L1d: [addr=0x20004000, len=1500, own=1]',
      pciQueue: 'Idle',
      deviceSees: 'Stale slot[0] (len=0, own=0)',
    },
    {
      label: hasBarrier ? '2. dma_wmb() Barrier' : '2. NO dma_wmb()!',
      actor: hasBarrier ? 'Memory Barrier' : 'Weak-Order Bypass',
      detail: hasBarrier
        ? arch === 'x86-tso'
          ? 'On x86-TSO, Store-Store order is preserved in FIFO Store Buffer, and dma_wmb() acts as a compiler barrier (+ SFENCE for WC).'
          : 'ARM64 issues DMB OSHST (Outer Shareable Store Barrier), draining descriptor writes to PoC before any subsequent MMIO store.'
        : arch === 'arm64-weak'
        ? 'ARM64 non-FIFO store buffer / interconnect allows later MMIO NC/Device store to overtake the pending coherent RAM descriptor store!'
        : 'Even on x86-TSO, omitting compiler barrier() lets GCC/Clang reorder the doorbell store ahead of descriptor initialization!',
      ramDesc: weakReorder ? 'Delayed in Core SB/L1d!' : 'Visible at Coherency Point (len=1500, own=1)',
      pciQueue: 'Idle',
      deviceSees: 'Stale slot[0] (len=0, own=0)',
      fault: weakReorder,
    },
    {
      label: '3. MMIO Doorbell Write',
      actor: 'CPU → Root Complex',
      detail:
        'Driver executes writel(tail=1, BAR0 + DB_OFFSET) as Uncacheable (UC / Device-nGnRE). PCIe Root Complex emits a Posted MemWr TLP toward the NIC/NVMe.',
      ramDesc: weakReorder ? 'Still draining from Core SB!' : 'Coherent: len=1500, own=1',
      pciQueue: 'Posted MemWr(DB=1) in flight',
      deviceSees: 'Doorbell arrives!',
      fault: weakReorder,
    },
    {
      label: '4. Device DMA Fetch',
      actor: 'PCIe Endpoint',
      detail: weakReorder
        ? 'BUG: Device wakes on Doorbell, issues Non-Posted DMA MemRd to slot[0], and reads STALE len=0 / old DMA pointer → silent corruption or DMAR fault!'
        : 'Device receives Doorbell, issues DMA MemRd to slot[0], observes len=1500, own=1, and transfers packet payload cleanly.',
      ramDesc: 'Coherent: len=1500, own=1',
      pciQueue: 'DMA MemRd → CplD',
      deviceSees: weakReorder ? 'CORRUPT READ: len=0 (stale descriptor!)' : 'VALID READ: len=1500, addr=0x20004000',
      fault: weakReorder,
    },
    {
      label: hasReadFlush ? '5. MMIO readl() Flush' : '5. Posted Write Lag',
      actor: 'PCIe Ordering Rule',
      detail: hasReadFlush
        ? 'Driver reads back status register via readl(). PCIe Producer-Consumer Ordering forces the Non-Posted CplD to wait until all prior Posted MemWr TLPs reach the endpoint!'
        : 'Without a Non-Posted MMIO readl(), an earlier Posted MMIO write (e.g., IRQ mask or reset) can sit buffered in PCIe switches while CPU spins on a timer!',
      ramDesc: 'Coherent: len=1500, own=1',
      pciQueue: hasReadFlush ? 'Flushed by Non-Posted MemRd + CplD' : 'Prior Posted MemWr may still sit in switch',
      deviceSees: weakReorder ? 'Corrupted ring state' : hasReadFlush ? 'Synced & flushed' : 'Async buffered',
      fault: weakReorder,
    },
  ];
}

export function PciDmaIommuLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('ordering');

  // Mode 1: Ordering state
  const [arch, setArch] = useState<OrderingArch>('arm64-weak');
  const [hasBarrier, setHasBarrier] = useState(true);
  const [hasReadFlush, setHasReadFlush] = useState(true);
  const [orderStepIdx, setOrderStepIdx] = useState(0);

  // Mode 2: IOMMU & ACS state
  const [iommuMode, setIommuMode] = useState<IommuMode>('strict-4k');
  const [acsEnabled, setAcsEnabled] = useState(true);
  const [dmaOp, setDmaOp] = useState<DmaOpKind>('normal');

  // Mode 3: DDIO & IRQ coalescing state
  const [rxGbps, setRxGbps] = useState<10 | 100 | 400>(100);
  const [catIsolated, setCatIsolated] = useState(false);
  const [rxUsecs, setRxUsecs] = useState<0 | 12 | 50>(0);

  const orderingSteps = buildOrderingSteps(arch, hasBarrier, hasReadFlush);
  const curOrderStep = orderingSteps[orderStepIdx] ?? orderingSteps[0];

  // Mode 2 derived behavior
  const iommuResult = (() => {
    if (dmaOp === 'normal') {
      if (iommuMode === 'bypass') {
        return {
          status: 'ok' as const,
          verdict: 'ALLOWED (Direct HPA · 0 ns IOMMU Walk)',
          path: 'Endpoint BDF 03:00.0 → PCIe Switch → Root Complex (iommu=pt) → Host DRAM HPA',
          iotlbInfo: 'Bypass mode: DMA address treated directly as Physical Address (no VM isolation!).',
          latencyNs: 92,
          dmesg: 'iommu: Default domain type: Passthrough (iommu=pt) — zero IOTLB miss penalty',
        };
      }
      if (iommuMode === 'strict-4k') {
        return {
          status: 'warn' as const,
          verdict: 'ALLOWED (4 KiB Walk · High IOTLB Churn)',
          path: 'Endpoint BDF 03:00.0 → Root Complex VT-d/SMMU → 4-Level IOVA Walk → HPA',
          iotlbInfo: '4 KiB scatter-gather descriptors thrash the 512-entry IOTLB; strict unmap triggers synchronous IOTLB shootdown.',
          latencyNs: 168,
          dmesg: 'DMAR: BDF 03:00.0 IOVA 0x1000_0000 → HPA 0x8_4210_0000 (4 KiB page · IOTLB miss +76 ns)',
        };
      }
      if (iommuMode === 'huge-2m') {
        return {
          status: 'ok' as const,
          verdict: 'ALLOWED (2 MiB Hugepage · 99.8% IOTLB Hit)',
          path: 'Endpoint BDF 03:00.0 → Root Complex VT-d/SMMU → IOTLB Hit (2 MiB) → HPA',
          iotlbInfo: 'DPDK/VFIO pins 2 MiB/1 GiB hugepages once at startup: 512× greater IOTLB reach, zero dynamic dma_unmap().',
          latencyNs: 98,
          dmesg: 'vfio-pci 0000:03:00.0: pinned 2 MiB hugepages · IOTLB hit rate 99.8%',
        };
      }
      return {
        status: 'ok' as const,
        verdict: 'ALLOWED (ATS + PRI · Device ATC Hit)',
        path: 'Endpoint ATC (PASID 0x04) → Translated PCIe TLP (AT=10) → Host HPA (SVA)',
        iotlbInfo: 'Device caches translations locally via PCIe ATS; on page miss, PRI Page Request asks OS to fault in page seamlessly.',
        latencyNs: 102,
        dmesg: 'iommu: BDF 03:00.0 SVA PASID=4 ATS enabled · PRI recoverable page fault supported',
      };
    }

    if (dmaOp === 'oob') {
      if (iommuMode === 'bypass') {
        return {
          status: 'danger' as const,
          verdict: 'SECURITY BREACH: Arbitrary Kernel RAM Overwritten!',
          path: 'Rogue Endpoint BDF 03:00.0 → MemWr(0xFFFF_8000) → Root Complex Bypass → Host Kernel RAM!',
          iotlbInfo: 'With IOMMU disabled/passthrough, PCIe devices can read/write any physical address — bypassing CPU CR3/EPT completely.',
          latencyNs: 92,
          dmesg: 'CRITICAL: No IOMMU translation! Rogue Thunderbolt/PCIe card leaked host secret keys.',
        };
      }
      return {
        status: 'danger' as const,
        verdict: 'BLOCKED BY IOMMU: DMAR Write Fault Raised',
        path: 'Rogue Endpoint BDF 03:00.0 → Root Complex VT-d/SMMU [IOVA 0xFFFF_8000 Not Present] → Dropped!',
        iotlbInfo: 'IOMMU verifies IOVA against BDF 03:00.0 page table, blocks TLP before DRAM/LLC, and logs DMAR fault.',
        latencyNs: 0,
        dmesg: 'DMAR: [DMA Write NO_PASID] Request device [03:00.0] fault addr 0xffff8000 [fault reason 0x06] PTE Write not set',
      };
    }

    // dmaOp === 'p2p'
    if (!acsEnabled) {
      return {
        status: 'danger' as const,
        verdict: 'IOMMU BYPASSED VIA PCIe SWITCH P2P!',
        path: 'GPU BDF 04:00.0 → PCIe Switch (ACS Off) ──shortcut──▶ NIC BDF 03:00.0 (Never reached IOMMU!)',
        iotlbInfo: 'Without PCIe ACS (Access Control Services), switches route peer-to-peer TLPs directly between downstream ports — merging both devices into one /sys/kernel/iommu_groups/N!',
        latencyNs: 110,
        dmesg: 'vfio-pci: ERROR group 14 is not viable — enable PCIe ACS or bind all devices in group together',
      };
    }
    return {
      status: 'ok' as const,
      verdict: 'ACS UPSTREAM REDIRECT → IOMMU VALIDATED',
      path: 'GPU BDF 04:00.0 → PCIe Switch (ACS ReqRedirect) → Root Complex IOMMU → Checked → NIC BDF 03:00.0',
      iotlbInfo: 'ACS forces all P2P TLPs upstream to the Root Complex IOMMU so cross-VM P2P can be isolated or safely authorized.',
      latencyNs: 185,
      dmesg: '/sys/kernel/iommu_groups/14 (03:00.0) isolated from group 15 (04:00.0) via PCIe ACS+',
    };
  })();

  // Mode 3 derived DDIO & Coalescing metrics
  const ddioMetrics = (() => {
    const mpps = rxGbps === 10 ? 14.8 : rxGbps === 100 ? 115 : 320;
    const ddioOverflow = rxGbps >= 100 && !catIsolated;
    const appLlcHitPct = rxGbps === 10 ? 96 : catIsolated ? 92 : rxGbps === 100 ? 64 : 38;
    const irqRateK =
      rxUsecs === 0
        ? Math.min(2400, Math.round(mpps * 12))
        : rxUsecs === 12
        ? Math.round(1000 / 12)
        : Math.round(1000 / 50);
    const cpuIrqPct = rxUsecs === 0 ? Math.min(92, Math.round(mpps * 0.28)) : rxUsecs === 12 ? 11 : 4;
    const p99Us =
      (rxUsecs === 0 ? 3.2 : rxUsecs === 12 ? 14.5 : 54.0) +
      (ddioOverflow ? (rxGbps === 400 ? 11.4 : 4.8) : 0);

    return { mpps, ddioOverflow, appLlcHitPct, irqRateK, cpuIrqPct, p99Us };
  })();

  return (
    <CustomLab
      title="PCIe Ordering, IOMMU Isolation & DDIO / IRQ Lab"
      badge="Hardware I/O Sim"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setOrderStepIdx(0);
            setHasBarrier(true);
            setHasReadFlush(true);
            setArch('arm64-weak');
            setIommuMode('strict-4k');
            setAcsEnabled(true);
            setDmaOp('normal');
            setRxGbps(100);
            setCatIsolated(false);
            setRxUsecs(0);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      {/* Top Mode Switcher */}
      <div className="lab-toolbar">
        {[
          { id: 'ordering' as const, label: '1. dma_wmb() & Posted Writes', icon: Zap },
          { id: 'iommu' as const, label: '2. IOMMU, ACS & ATS/PRI', icon: Shield },
          { id: 'ddio' as const, label: '3. DDIO "Leaky DMA" & ethtool -C', icon: Network },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              className={`lab-pill ${mode === tab.id ? 'active' : ''}`}
              onClick={() => setMode(tab.id)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Icon size={13} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* MODE 1: DMA Ordering & Posted-Write Flush */}
      {mode === 'ordering' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="lab-toolbar" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                CPU Model:
              </span>
              <button
                type="button"
                className={`step-btn ${arch === 'arm64-weak' ? 'active' : ''}`}
                onClick={() => setArch('arm64-weak')}
              >
                ARM64 (Weak)
              </button>
              <button
                type="button"
                className={`step-btn ${arch === 'x86-tso' ? 'active' : ''}`}
                onClick={() => setArch('x86-tso')}
              >
                x86-64 (TSO)
              </button>
              <button
                type="button"
                className={`step-btn ${hasBarrier ? 'active' : ''}`}
                onClick={() => setHasBarrier((b) => !b)}
              >
                dma_wmb(): {hasBarrier ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={`step-btn ${hasReadFlush ? 'active' : ''}`}
                onClick={() => setHasReadFlush((r) => !r)}
              >
                MMIO readl() Flush: {hasReadFlush ? 'ON' : 'OFF'}
              </button>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
              <button
                type="button"
                className="step-btn"
                disabled={orderStepIdx === 0}
                onClick={() => setOrderStepIdx((i) => Math.max(0, i - 1))}
              >
                Prev
              </button>
              <span className="slide-counter">
                {orderStepIdx + 1} / {orderingSteps.length}
              </span>
              <button
                type="button"
                className="step-btn primary"
                disabled={orderStepIdx === orderingSteps.length - 1}
                onClick={() => setOrderStepIdx((i) => Math.min(orderingSteps.length - 1, i + 1))}
              >
                Next
              </button>
            </div>
          </div>

          <div className="step-pills">
            {orderingSteps.map((s, idx) => (
              <button
                key={s.label}
                type="button"
                className={`step-pill ${idx === orderStepIdx ? 'active' : ''}`}
                onClick={() => setOrderStepIdx(idx)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className={`lab-banner ${curOrderStep.fault ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              {curOrderStep.fault ? <AlertTriangle size={15} /> : <Cpu size={15} />}
              <div>
                <strong>{curOrderStep.actor}:</strong> {curOrderStep.detail}
              </div>
            </div>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box" style={{ padding: '0.55rem 0.65rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
                Host RAM Descriptor Ring
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: curOrderStep.fault ? 'var(--danger)' : 'var(--ok)', overflowWrap: 'anywhere' }}>
                {curOrderStep.ramDesc}
              </div>
            </div>
            <div className="panel-box" style={{ padding: '0.55rem 0.65rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
                PCIe Root Complex / Switch
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent)', overflowWrap: 'anywhere' }}>
                {curOrderStep.pciQueue}
              </div>
            </div>
            <div className="panel-box" style={{ padding: '0.55rem 0.65rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
                NIC / NVMe Device View
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: curOrderStep.fault ? 'var(--danger)' : 'var(--text)', overflowWrap: 'anywhere' }}>
                {curOrderStep.deviceSees}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: IOMMU, ACS & ATS/PRI */}
      {mode === 'iommu' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="lab-toolbar" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                IOMMU:
              </span>
              {[
                { id: 'bypass' as const, label: 'Off (iommu=pt)' },
                { id: 'strict-4k' as const, label: 'Strict 4 KiB' },
                { id: 'huge-2m' as const, label: 'VFIO 2 MiB Hugepages' },
                { id: 'ats-pri' as const, label: 'ATS + PRI (SVA)' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`step-btn ${iommuMode === m.id ? 'active' : ''}`}
                  onClick={() => setIommuMode(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`step-btn ${acsEnabled ? 'active' : ''}`}
              onClick={() => setAcsEnabled((a) => !a)}
            >
              PCIe ACS: {acsEnabled ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>

          <div className="lab-toolbar">
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Inject TLP:
            </span>
            {[
              { id: 'normal' as const, label: 'Valid DMA (IOVA 0x1000_0000)' },
              { id: 'oob' as const, label: 'Rogue OOB Write (0xFFFF_8000)' },
              { id: 'p2p' as const, label: 'GPU → NIC Peer-to-Peer TLP' },
            ].map((op) => (
              <button
                key={op.id}
                type="button"
                className={`step-btn ${dmaOp === op.id ? 'primary' : ''}`}
                onClick={() => setDmaOp(op.id)}
              >
                {op.label}
              </button>
            ))}
          </div>

          <div
            className={`lab-banner ${
              iommuResult.status === 'danger'
                ? 'lab-banner--danger'
                : iommuResult.status === 'warn'
                ? 'lab-banner--warn'
                : 'lab-banner--ok'
            }`}
            style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.3rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700 }}>
                {iommuResult.status === 'danger' ? <ShieldAlert size={15} /> : <Shield size={15} />}
                {iommuResult.verdict}
              </span>
              <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                {iommuResult.latencyNs > 0 ? `DMA Latency: ~${iommuResult.latencyNs} ns` : 'TLP DROPPED'}
              </span>
            </div>
            <div className="mono" style={{ fontSize: '0.74rem' }}>
              {iommuResult.path}
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.55rem 0.7rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
                Hardware Mechanism &amp; IOTLB Effect
              </div>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {iommuResult.iotlbInfo}
              </div>
            </div>
            <div className="panel-box" style={{ padding: '0.55rem 0.7rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
                Kernel / sysfs Diagnostic Output
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '0.72rem',
                  color: iommuResult.status === 'danger' ? 'var(--danger)' : 'var(--text)',
                  background: 'var(--bg-subtle)',
                  padding: '0.4rem 0.5rem',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border)',
                  overflowWrap: 'anywhere',
                }}
              >
                {iommuResult.dmesg}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: DDIO Leaky DMA & Interrupt Coalescing */}
      {mode === 'ddio' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="lab-toolbar" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                NIC Rx Burst:
              </span>
              {([10, 100, 400] as const).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  className={`step-btn ${rxGbps === rate ? 'active' : ''}`}
                  onClick={() => setRxGbps(rate)}
                >
                  {rate} GbE
                </button>
              ))}
              <button
                type="button"
                className={`step-btn ${catIsolated ? 'active' : ''}`}
                onClick={() => setCatIsolated((c) => !c)}
              >
                Intel CAT LLC Isolation: {catIsolated ? 'ON' : 'OFF'}
              </button>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                ethtool -C rx-usecs:
              </span>
              {([
                { v: 0 as const, label: '0 µs (HFT)' },
                { v: 12 as const, label: '12 µs' },
                { v: 50 as const, label: '50 µs (Batch)' },
              ]).map((c) => (
                <button
                  key={c.v}
                  type="button"
                  className={`step-btn ${rxUsecs === c.v ? 'primary' : ''}`}
                  onClick={() => setRxUsecs(c.v)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className={`lab-banner ${ddioMetrics.ddioOverflow ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              {ddioMetrics.ddioOverflow ? <AlertTriangle size={15} /> : <Activity size={15} />}
              <div>
                {ddioMetrics.ddioOverflow
                  ? `DDIO "Leaky DMA" Alert (${rxGbps} GbE): Rx DMA bursts overflow the 2 shared DDIO LLC ways and evict hot application lines into DRAM!`
                  : `Balanced LLC + IRQ Pipeline: Hot application working set stays cached in LLC (${ddioMetrics.appLlcHitPct}% hit rate).`}
              </div>
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.55rem 0.7rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem' }}>
                <HardDrive size={13} /> Coherent LLC &amp; Interrupt Telemetry
              </div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Packet Arrival Rate</span>
                  <strong className="mono">{ddioMetrics.mpps} Mpps</strong>
                </div>
                <div className="kv-row">
                  <span>App Hot-Set LLC Hit Rate</span>
                  <strong
                    className="mono"
                    style={{
                      color: ddioMetrics.appLlcHitPct < 75 ? 'var(--danger)' : 'var(--ok)',
                      transition: reducedMotion ? 'none' : 'color 0.2s',
                    }}
                  >
                    {ddioMetrics.appLlcHitPct}%
                  </strong>
                </div>
                <div className="kv-row">
                  <span>MSI-X Interrupt Rate</span>
                  <strong className="mono" style={{ color: ddioMetrics.irqRateK > 500 ? 'var(--warn)' : 'var(--text)' }}>
                    {ddioMetrics.irqRateK}k IRQs/s
                  </strong>
                </div>
                <div className="kv-row">
                  <span>CPU Core SoftIRQ Tax</span>
                  <strong className="mono" style={{ color: ddioMetrics.cpuIrqPct > 30 ? 'var(--danger)' : 'var(--ok)' }}>
                    {ddioMetrics.cpuIrqPct}%
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Estimated p99 Rx Latency</span>
                  <strong className="mono" style={{ color: ddioMetrics.p99Us > 25 ? 'var(--warn)' : 'var(--accent)' }}>
                    {ddioMetrics.p99Us.toFixed(1)} µs
                  </strong>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.55rem 0.7rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                Staff Production Tuning Playbook
              </div>
              <ul className="compact-list">
                <li>
                  <strong>HFT (rx-usecs=0 + DPDK/Solarflare):</strong> Zero timer coalescing gives ~3 µs tail, but
                  requires busy-poll pinning (<code>isolcpus</code>) so MSI-X interrupts don&apos;t burn {ddioMetrics.cpuIrqPct}% CPU.
                </li>
                <li>
                  <strong>100/400GbE Throughput:</strong> Set <code>ethtool -C eth0 rx-usecs 12..50</code> (with NAPI
                  budget) to slash IRQ rate 20×.
                </li>
                <li>
                  <strong>Fix Leaky DMA:</strong> Partition LLC ways with Intel CAT (<code>pqos</code>) or adjust DDIO
                  way masks so Rx descriptors never evict hot order-book / database index lines.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
