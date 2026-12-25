import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Play,
  RotateCcw,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ScenarioMode = 'normal' | 'xdp_drop' | 'accept_full' | 'epollet_partial';

interface StageDef {
  id: string;
  shortTitle: string;
  title: string;
  layer: string;
  kernelFn: string;
}

const STAGES: StageDef[] = [
  {
    id: 'nic-ring',
    shortTitle: '1. NIC Ring',
    title: 'NIC RX Ring (DMA + RSS)',
    layer: 'Hardware / PCIe',
    kernelFn: 'DMA → rx_ring[idx] + MSI-X IRQ',
  },
  {
    id: 'xdp-hook',
    shortTitle: '2. XDP Hook',
    title: 'XDP eBPF Hook (Driver)',
    layer: 'NIC Driver (Pre-skb)',
    kernelFn: 'xdp_do_redirect / XDP_PASS / XDP_DROP',
  },
  {
    id: 'napi-gro',
    shortTitle: '3. NAPI / GRO',
    title: 'NAPI Poll & GRO Coalesce',
    layer: 'NET_RX_SOFTIRQ',
    kernelFn: 'napi_poll() → napi_gro_receive()',
  },
  {
    id: 'sk-buff',
    shortTitle: '4. sk_buff',
    title: 'struct sk_buff Metadata',
    layer: 'Core Net Stack',
    kernelFn: 'napi_build_skb() + skb_pull(L2)',
  },
  {
    id: 'netfilter-tc',
    shortTitle: '5. tc / Netfilter',
    title: 'tc eBPF & Netfilter',
    layer: 'L2/L3 Ingress',
    kernelFn: 'sch_handle_ingress() → nf_hook()',
  },
  {
    id: 'tcp-queues',
    shortTitle: '6. TCP Queues',
    title: 'TCP Demux / Listen Queues',
    layer: 'L4 Transport',
    kernelFn: 'tcp_v4_rcv() → tcp_v4_syn_recv_sock()',
  },
  {
    id: 'socket-rmem',
    shortTitle: '7. Socket rmem',
    title: 'Socket Receive Buffer',
    layer: 'struct sock',
    kernelFn: 'sk_receive_queue + sk_rmem_alloc',
  },
  {
    id: 'epoll-ready',
    shortTitle: '8. epoll Ready',
    title: 'epoll Ready List Wakeup',
    layer: 'fs/eventpoll.c',
    kernelFn: 'ep_poll_callback() → ep->rdllist',
  },
  {
    id: 'user-recv',
    shortTitle: '9. User recv()',
    title: 'Userspace recv() Drain',
    layer: 'Ring 3 Syscall',
    kernelFn: 'epoll_wait() → recv(fd, buf, len)',
  },
];

interface StepSnapshot {
  headline: string;
  detail: string;
  kernelTrace: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
  skbAllocated: boolean;
  skbPhase: string;
  skbDataOffset: number; // bytes pulled from head
  synQueue: string;
  acceptQueue: string;
  listenOverflows: number;
  rmemBytes: number;
  epollState: string;
  cpuCycles: number;
  ppsCeiling: string;
  terminalOutcome?: 'dropped_xdp' | 'dropped_overflow' | 'stalled_epollet' | 'delivered';
}

function computeSnapshot(mode: ScenarioMode, step: number): StepSnapshot {
  const isConnHandshake = mode === 'accept_full';

  if (step === 0) {
    return {
      headline: isConnHandshake
        ? 'Stage 1 — NIC RX Ring: Client final TCP ACK (3-way handshake completion) DMA’d into RSS Queue #2.'
        : 'Stage 1 — NIC RX Ring: Incoming 2048 B TCP segment (or DDoS flood frame) DMA’d into RSS Queue #2.',
      detail:
        'The NIC hashes the 4-tuple via RSS to pick RX Queue #2, DMAs frame bytes directly into pre-allocated ring pages (via DDIO into LLC), and raises a single MSI-X interrupt to wake NAPI on Core #2.',
      kernelTrace: 'mlx5e_handle_rx_cqe() → DMA write 4 KiB page → MSI-X IRQ → __napi_schedule()',
      tone: 'accent',
      skbAllocated: false,
      skbPhase: 'Raw DMA page in NIC RX ring (no sk_buff yet)',
      skbDataOffset: 0,
      synQueue: isConnHandshake ? '1 / 1024 (1 half-open req_sock)' : '0 / 1024',
      acceptQueue: isConnHandshake ? '128 / 128 (FULL! somaxconn=128)' : '2 / 4096',
      listenOverflows: 0,
      rmemBytes: 0,
      epollState: 'epoll_wait() sleeping on ep->wq',
      cpuCycles: 45,
      ppsCeiling: 'Wire-rate DMA',
    };
  }

  if (step === 1) {
    if (mode === 'xdp_drop') {
      return {
        headline: 'Stage 2 — XDP_DROP Triggered: DDoS packet dropped inside NIC driver before sk_buff allocation!',
        detail:
          'An eBPF program attached at the NIC driver inspects raw xdp_buff pointers, matches a DDoS signature in an O(1) BPF hash map, and returns XDP_DROP. The DMA page is immediately recycled into the RX ring — bypassing GRO, sk_buff allocation, Netfilter, TCP, and syscalls completely.',
        kernelTrace: 'bpf_prog_run_xdp(&xdp_buff) == XDP_DROP → page_pool_recycle_direct() [~90 cycles]',
        tone: 'ok',
        skbAllocated: false,
        skbPhase: 'NEVER ALLOCATED (0 B slab alloc, raw xdp_buff recycled)',
        skbDataOffset: 0,
        synQueue: '0 / 1024 (untouched)',
        acceptQueue: '2 / 4096 (untouched)',
        listenOverflows: 0,
        rmemBytes: 0,
        epollState: 'Untouched (userspace never woken)',
        cpuCycles: 95,
        ppsCeiling: '20–26 Mpps / core',
        terminalOutcome: 'dropped_xdp',
      };
    }
    return {
      headline: 'Stage 2 — XDP Hook: Packet passes driver-level eBPF check (XDP_PASS).',
      detail:
        'XDP sees the raw L2 frame in xdp_buff with zero kernel metadata overhead. Because the packet is legitimate traffic destined for the local host stack, the XDP program returns XDP_PASS to continue into NAPI.',
      kernelTrace: 'bpf_prog_run_xdp(&xdp_buff) == XDP_PASS → hand off to NAPI RX path',
      tone: 'accent',
      skbAllocated: false,
      skbPhase: 'Raw xdp_buff passed up from driver',
      skbDataOffset: 0,
      synQueue: isConnHandshake ? '1 / 1024 (half-open req_sock)' : '0 / 1024',
      acceptQueue: isConnHandshake ? '128 / 128 (FULL!)' : '2 / 4096',
      listenOverflows: 0,
      rmemBytes: 0,
      epollState: 'epoll_wait() sleeping',
      cpuCycles: 120,
      ppsCeiling: '14–20 Mpps / core',
    };
  }

  if (step === 2) {
    return {
      headline: 'Stage 3 — NAPI & GRO: Softirq polls RX ring (budget=64) and coalesces segments.',
      detail:
        'With NIC interrupts masked to avoid livelock, NET_RX_SOFTIRQ polls up to netdev_budget frames in a batch. Generic Receive Offload (GRO) merges consecutive in-order TCP segments of the same flow into a single super-packet, amortizing L3/L4 header processing.',
      kernelTrace: 'net_rx_action() → napi_poll(budget=64) → dev_gro_receive() → gro_complete()',
      tone: 'accent',
      skbAllocated: false,
      skbPhase: 'Driver constructing sk_buff / GRO list',
      skbDataOffset: 0,
      synQueue: isConnHandshake ? '1 / 1024 (half-open req_sock)' : '0 / 1024',
      acceptQueue: isConnHandshake ? '128 / 128 (FULL!)' : '2 / 4096',
      listenOverflows: 0,
      rmemBytes: 0,
      epollState: 'epoll_wait() sleeping',
      cpuCycles: 340,
      ppsCeiling: '~5–8 Mpps / core',
    };
  }

  if (step === 3) {
    return {
      headline: 'Stage 4 — struct sk_buff Allocated: O(1) skb_pull() advances data pointer past L2 Ethernet header.',
      detail:
        'The kernel allocates a ~240 B struct sk_buff metadata descriptor pointing into the existing DMA page (no payload copy). Stripping the 14 B Ethernet header is just skb->data += 14 (skb_pull). Notice why XDP_DROP is 15× faster: it avoids this entire slab allocation and cache-line fill!',
      kernelTrace: 'napi_build_skb() → eth_type_trans() → skb_pull(skb, 14) [data offset = +14 B]',
      tone: 'accent',
      skbAllocated: true,
      skbPhase: 'Allocated (~240 B slab); L2 stripped via skb_pull(+14)',
      skbDataOffset: 14,
      synQueue: isConnHandshake ? '1 / 1024 (half-open req_sock)' : '0 / 1024',
      acceptQueue: isConnHandshake ? '128 / 128 (FULL!)' : '2 / 4096',
      listenOverflows: 0,
      rmemBytes: 0,
      epollState: 'epoll_wait() sleeping',
      cpuCycles: 680,
      ppsCeiling: '~3–5 Mpps / core',
    };
  }

  if (step === 4) {
    return {
      headline: 'Stage 5 — tc eBPF & Netfilter: O(1) Cilium eBPF policy/NAT or nftables hooks execute.',
      detail:
        'Now that sk_buff exists, ingress tc eBPF (used by Kubernetes Cilium) or Netfilter/nftables runs routing, conntrack, and firewall policy. ip_rcv() then pulls the 20 B IPv4 header via skb_pull(+20) without copying payload bytes.',
      kernelTrace: 'tcf_classify() [tc eBPF] → NF_INET_LOCAL_IN → ip_rcv_finish() → skb_pull(skb, 20)',
      tone: 'accent',
      skbAllocated: true,
      skbPhase: 'L2+L3 stripped via skb_pull (+34 B total, 0 payload copy)',
      skbDataOffset: 34,
      synQueue: isConnHandshake ? '1 / 1024 (half-open req_sock)' : '0 / 1024',
      acceptQueue: isConnHandshake ? '128 / 128 (FULL!)' : '2 / 4096',
      listenOverflows: 0,
      rmemBytes: 0,
      epollState: 'epoll_wait() sleeping',
      cpuCycles: 1250,
      ppsCeiling: '~1.4–4 Mpps / core',
    };
  }

  if (step === 5) {
    if (mode === 'accept_full') {
      return {
        headline: 'Stage 6 — ACCEPT QUEUE OVERFLOW: Final ACK silently dropped! ListenOverflows++',
        detail:
          'tcp_v4_syn_recv_sock() attempts to promote the completed handshake from the SYN queue into the Accept Queue, but sk_ack_backlog (128) == sk_max_ack_backlog (min(backlog, somaxconn)=128). With default tcp_abort_on_overflow=0, Linux SILENTLY DROPS the ACK, increments TcpExtListenOverflows, leaves the socket stuck in SYN_RECV, and forces 1s→2s→4s SYN-ACK retransmits while the client thinks it is ESTABLISHED!',
        kernelTrace:
          'if (sk_acceptq_is_full(sk)) goto exit_overflow; → NET_INC_STATS(LINUX_MIB_LISTENOVERFLOWS)',
        tone: 'danger',
        skbAllocated: true,
        skbPhase: 'kfree_skb() — dropped at tcp_v4_syn_recv_sock()',
        skbDataOffset: 54,
        synQueue: '1 / 1024 (stuck in SYN_RECV! retransmitting SYN-ACK)',
        acceptQueue: '128 / 128 (OVERFLOW! workers too slow in accept4)',
        listenOverflows: 1,
        rmemBytes: 0,
        epollState: 'New connection NEVER enters accept queue or epoll',
        cpuCycles: 1850,
        ppsCeiling: 'Tail latency spike (+1000 ms)',
        terminalOutcome: 'dropped_overflow',
      };
    }

    return {
      headline: 'Stage 6 — TCP Transport: 4-tuple lookup matches ESTABLISHED sock & strips 20 B TCP header.',
      detail:
        'tcp_v4_rcv() hashes (src_ip, src_port, dst_ip, dst_port) in tcp_hashinfo, validates sequence numbers & checksums (hardware offloaded), and advances skb->data past the 20 B TCP header (total offset +54 B).',
      kernelTrace: '__inet_lookup_skb() → tcp_rcv_established() → skb_pull(skb, 20) [data = payload]',
      tone: 'accent',
      skbAllocated: true,
      skbPhase: 'L2+L3+L4 stripped (+54 B); skb->data points at 2048 B payload',
      skbDataOffset: 54,
      synQueue: '0 / 1024',
      acceptQueue: '2 / 4096',
      listenOverflows: 0,
      rmemBytes: 0,
      epollState: 'epoll_wait() sleeping',
      cpuCycles: 1920,
      ppsCeiling: '~1.2–2.5 Mpps / core',
    };
  }

  if (step === 6) {
    return {
      headline: 'Stage 7 — Socket Receive Queue (rmem): 2048 B payload appended to sk->sk_receive_queue.',
      detail:
        'TCP appends the sk_buff to the socket’s receive queue, updates rcv_nxt, charges sk_rmem_alloc (including sk_buff truesize overhead) against tcp_rmem bounds, and invokes sk->sk_data_ready(sk) to notify waiters.',
      kernelTrace: 'tcp_queue_rcv() → __skb_queue_tail(&sk->sk_receive_queue, skb) → sk_data_ready()',
      tone: 'accent',
      skbAllocated: true,
      skbPhase: 'Queued in sk_receive_queue (2048 B payload, ~4096 B truesize)',
      skbDataOffset: 54,
      synQueue: '0 / 1024',
      acceptQueue: '2 / 4096',
      listenOverflows: 0,
      rmemBytes: 2048,
      epollState: 'Triggering sk_data_ready() callback…',
      cpuCycles: 2350,
      ppsCeiling: 'Bounded by rmem / BDP',
    };
  }

  if (step === 7) {
    return {
      headline: 'Stage 8 — epoll Ready List: ep_poll_callback() links epitem into rdllist & wakes epoll_wait().',
      detail:
        mode === 'epollet_partial'
          ? 'Because the socket transitioned from empty (0 B) → readable (2048 B), ep_poll_callback() inserts this FD’s epitem into ep->rdllist in O(1) and wakes the worker. Under EPOLLET (Edge-Triggered), this single edge event is the ONLY notification the kernel will fire until NEW packets arrive!'
          : 'ep_poll_callback() inserts the FD’s epitem into the doubly-linked ep->rdllist in O(1) without scanning other FDs in the RB-tree, then wakes the sleeping worker thread out of epoll_wait().',
      kernelTrace: 'ep_poll_callback() → list_add_tail(&epi->rdllink, &ep->rdllist) → wake_up(&ep->wq)',
      tone: mode === 'epollet_partial' ? 'warn' : 'accent',
      skbAllocated: true,
      skbPhase: 'Waiting in sk_receive_queue; epitem linked in ep->rdllist',
      skbDataOffset: 54,
      synQueue: '0 / 1024',
      acceptQueue: '2 / 4096',
      listenOverflows: 0,
      rmemBytes: 2048,
      epollState:
        mode === 'epollet_partial'
          ? 'EPOLLET EDGE FIRED ONCE (fd=42 in rdllist; removed on epoll_wait return!)'
          : 'fd=42 in rdllist → epoll_wait() returns 1 ready event',
      cpuCycles: 2780,
      ppsCeiling: 'O(1) wakeup per active FD',
    };
  }

  // Step 8: User recv()
  if (mode === 'epollet_partial') {
    return {
      headline: 'Stage 9 — EPOLLET HANG BUG: Partial recv(1024 B) leaves 1024 B stranded forever!',
      detail:
        'Userspace called recv(fd, buf, 1024) only ONCE instead of looping until EAGAIN. 1024 B are still unread in sk_receive_queue, but epoll_wait() already popped fd=42 off rdllist in EPOLLET mode! Because no new packet arrives, no new edge triggers — the client waits for a response while the server blocks in epoll_wait() indefinitely (classic production deadlock).',
      kernelTrace:
        'recv(42, buf, 1024) == 1024 → returned to epoll_wait() WITHOUT EAGAIN → BLOCKED FOREVER (1024 B unread!)',
      tone: 'danger',
      skbAllocated: true,
      skbPhase: '1024 B STRANDED in sk_receive_queue (never drained!)',
      skbDataOffset: 54,
      synQueue: '0 / 1024',
      acceptQueue: '2 / 4096',
      listenOverflows: 0,
      rmemBytes: 1024,
      epollState: 'DEADLOCKED in epoll_wait() — rdllist EMPTY despite 1024 B in rmem!',
      cpuCycles: 3950,
      ppsCeiling: 'Connection hung until timeout',
      terminalOutcome: 'stalled_epollet',
    };
  }

  return {
    headline: 'Stage 9 — User recv() Drain Complete: Looped until EAGAIN, sk_buff freed cleanly.',
    detail:
      'Userspace loops non-blocking recv(fd, buf, 1024): Call 1 copies 1024 B, Call 2 copies 1024 B and frees sk_buff, Call 3 returns -1 (EAGAIN). The socket buffer is 100% drained (0 B remaining), and EPOLLET is safely re-armed for the next incoming packet.',
    kernelTrace:
      'recv(42,1024)=1024 → recv(42,1024)=1024 (kfree_skb) → recv(42,1024)=-1 [EAGAIN] → back to epoll_wait()',
    tone: 'ok',
    skbAllocated: false,
    skbPhase: 'Freed via kfree_skb() after copy_to_user() drained all 2048 B',
    skbDataOffset: 54,
    synQueue: '0 / 1024',
    acceptQueue: '2 / 4096',
    listenOverflows: 0,
    rmemBytes: 0,
    epollState: 'Drained cleanly (EAGAIN) — armed for next edge',
    cpuCycles: 4100,
    ppsCeiling: '~0.4–1.0 Mpps / core (syscall-bound)',
    terminalOutcome: 'delivered',
  };
}

export function KernelNetStackLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<ScenarioMode>('normal');
  const [step, setStep] = useState<number>(0);

  const maxStepForMode =
    mode === 'xdp_drop' ? 1 : mode === 'accept_full' ? 5 : STAGES.length - 1;

  const isConnHandshake = mode === 'accept_full';
  const clampedStep = Math.min(step, maxStepForMode);
  const snap = computeSnapshot(mode, clampedStep);

  const selectToggle = (target: Exclude<ScenarioMode, 'normal'>) => {
    setMode((prev) => (prev === target ? 'normal' : target));
    setStep(0);
  };

  const handleStepNext = () => {
    setStep((s) => Math.min(maxStepForMode, s + 1));
  };

  const handleRunFull = () => {
    setStep(maxStepForMode);
  };

  const handleReset = () => {
    setStep(0);
  };

  const bannerClass =
    snap.tone === 'danger'
      ? 'lab-banner--danger'
      : snap.tone === 'warn'
      ? 'lab-banner--warn'
      : snap.tone === 'ok'
      ? 'lab-banner--ok'
      : '';

  return (
    <CustomLab
      title="Linux Kernel RX Path, Listen Queues & epoll Simulator"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn primary"
            disabled={clampedStep >= maxStepForMode}
            onClick={handleStepNext}
          >
            <Play size={13} /> Step Next
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={clampedStep >= maxStepForMode}
            onClick={handleRunFull}
          >
            <Zap size={13} /> Run to Outcome
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Interactive Production Scenario Toggles */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.45rem',
          marginBottom: '0.7rem',
        }}
      >
        <span
          className="mono"
          style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginRight: '0.2rem' }}
        >
          Inject Kernel Mode:
        </span>
        <button
          type="button"
          className={`step-btn ${mode === 'xdp_drop' ? 'active' : ''}`}
          onClick={() => selectToggle('xdp_drop')}
          style={{
            borderColor: mode === 'xdp_drop' ? 'var(--ok)' : undefined,
            color: mode === 'xdp_drop' ? 'var(--ok)' : undefined,
          }}
        >
          <ShieldAlert size={13} /> XDP_DROP (DDoS)
        </button>
        <button
          type="button"
          className={`step-btn ${mode === 'accept_full' ? 'active' : ''}`}
          onClick={() => selectToggle('accept_full')}
          style={{
            borderColor: mode === 'accept_full' ? 'var(--danger)' : undefined,
            color: mode === 'accept_full' ? 'var(--danger)' : undefined,
          }}
        >
          <AlertTriangle size={13} /> Accept Queue Full (somaxconn)
        </button>
        <button
          type="button"
          className={`step-btn ${mode === 'epollet_partial' ? 'active' : ''}`}
          onClick={() => selectToggle('epollet_partial')}
          style={{
            borderColor: mode === 'epollet_partial' ? 'var(--warn)' : undefined,
            color: mode === 'epollet_partial' ? 'var(--warn)' : undefined,
          }}
        >
          <Activity size={13} /> EPOLLET Partial Read
        </button>
        {mode !== 'normal' && (
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setMode('normal');
              setStep(0);
            }}
            style={{ fontSize: '0.72rem' }}
          >
            Back to Healthy RX
          </button>
        )}
      </div>

      {/* 9-Stage Horizontal Pipeline Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(108px, 1fr))',
          gap: '0.35rem',
          marginBottom: '0.75rem',
        }}
      >
        {STAGES.map((st, idx) => {
          const isCurrent = idx === clampedStep;
          const isPassed = idx < clampedStep;
          const isBypassed = idx > maxStepForMode;
          const isTerminalFault =
            isCurrent &&
            (snap.terminalOutcome === 'dropped_overflow' ||
              snap.terminalOutcome === 'stalled_epollet');
          const isTerminalOk =
            isCurrent &&
            (snap.terminalOutcome === 'dropped_xdp' || snap.terminalOutcome === 'delivered');

          let borderColor = 'var(--border)';
          let bg = 'var(--bg-subtle)';
          let statusLabel = 'pending';
          let statusColor = 'var(--text-faint)';

          if (isBypassed) {
            statusLabel = mode === 'xdp_drop' ? 'bypassed' : 'unreachable';
            statusColor = 'var(--text-faint)';
          } else if (isTerminalFault) {
            borderColor = 'var(--danger)';
            bg = 'color-mix(in srgb, var(--danger) 16%, var(--bg-subtle))';
            statusLabel =
              snap.terminalOutcome === 'dropped_overflow' ? 'DROPPED' : 'HUNG';
            statusColor = 'var(--danger)';
          } else if (isTerminalOk) {
            borderColor = 'var(--ok)';
            bg = 'color-mix(in srgb, var(--ok) 16%, var(--bg-subtle))';
            statusLabel =
              snap.terminalOutcome === 'dropped_xdp' ? 'XDP_DROP' : 'DRAINED';
            statusColor = 'var(--ok)';
          } else if (isCurrent) {
            borderColor = 'var(--accent)';
            bg = 'color-mix(in srgb, var(--accent) 18%, var(--bg-subtle))';
            statusLabel = 'ACTIVE';
            statusColor = 'var(--accent)';
          } else if (isPassed) {
            borderColor = 'color-mix(in srgb, var(--ok) 55%, var(--border))';
            statusLabel = 'done';
            statusColor = 'var(--ok)';
          }

          return (
            <button
              key={st.id}
              type="button"
              disabled={isBypassed}
              onClick={() => setStep(idx)}
              style={{
                textAlign: 'left',
                padding: '0.42rem 0.48rem',
                borderRadius: 'var(--radius-xs)',
                border: `1.5px solid ${borderColor}`,
                background: bg,
                opacity: isBypassed ? 0.38 : 1,
                cursor: isBypassed ? 'not-allowed' : 'pointer',
                transition: reducedMotion ? 'none' : 'border-color 120ms ease, background 120ms ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.2rem',
                }}
              >
                <span
                  className="mono"
                  style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text)' }}
                >
                  {st.shortTitle}
                </span>
                {idx < STAGES.length - 1 && !isBypassed && (
                  <ArrowRight size={10} style={{ color: 'var(--text-faint)', flexShrink: 0 }} />
                )}
              </div>
              <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)', marginTop: '0.12rem' }}>
                {st.layer}
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 700,
                  color: statusColor,
                  marginTop: '0.18rem',
                  textTransform: 'uppercase',
                }}
              >
                {statusLabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Kernel State Inspector Grid */}
      <div className="lab-grid-3" style={{ gap: '0.6rem', marginBottom: '0.7rem' }}>
        {/* Panel 1: sk_buff / xdp_buff & Pointer Strip */}
        <div
          className="panel-box"
          style={{
            borderTop: `3px solid ${
              snap.terminalOutcome === 'dropped_xdp'
                ? 'var(--ok)'
                : snap.skbAllocated
                ? 'var(--purple)'
                : 'var(--accent)'
            }`,
          }}
        >
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Cpu size={13} /> Buffer &amp; sk_buff State
          </div>
          <div className="kv-list" style={{ gap: '0.3rem', fontSize: '0.76rem' }}>
            <div className="kv-row">
              <span>sk_buff Allocated</span>
              <strong
                className="mono"
                style={{ color: snap.skbAllocated ? 'var(--purple)' : 'var(--ok)' }}
              >
                {snap.skbAllocated ? 'YES (~240 B slab)' : 'NO (0 B)'}
              </strong>
            </div>
            <div className="kv-row">
              <span>skb_pull() Offset</span>
              <strong className="mono" style={{ color: 'var(--accent)' }}>
                +{snap.skbDataOffset} B
              </strong>
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
              {snap.skbPhase}
            </div>
          </div>

          {/* Visual sk_buff header strip bar */}
          <div style={{ marginTop: '0.5rem' }}>
            <div
              className="mono"
              style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}
            >
              Frame layout (data pointer moves right in O(1)):
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.1fr 1.3fr 1.3fr 2.8fr',
                gap: '2px',
                fontSize: '0.64rem',
              }}
              className="mono"
            >
              {[
                { label: 'L2 14B', pulledAt: 14 },
                { label: 'IP 20B', pulledAt: 34 },
                { label: 'TCP 20B', pulledAt: 54 },
                { label: isConnHandshake ? 'ACK (0B)' : 'Payload 2048B', pulledAt: 9999 },
              ].map((seg) => {
                const pulled = snap.skbDataOffset >= seg.pulledAt;
                const isPayload = seg.pulledAt === 9999;
                return (
                  <div
                    key={seg.label}
                    style={{
                      padding: '0.2rem 0.15rem',
                      textAlign: 'center',
                      borderRadius: 3,
                      background: pulled
                        ? 'var(--bg-subtle)'
                        : isPayload
                        ? 'color-mix(in srgb, var(--accent) 22%, var(--bg-subtle))'
                        : 'color-mix(in srgb, var(--purple) 20%, var(--bg-subtle))',
                      border: `1px solid ${
                        pulled
                          ? 'var(--border)'
                          : isPayload
                          ? 'var(--accent)'
                          : 'var(--purple)'
                      }`,
                      opacity: pulled ? 0.42 : 1,
                      textDecoration: pulled ? 'line-through' : 'none',
                    }}
                  >
                    {seg.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Panel 2: TCP Listen Queues & Socket rmem */}
        <div
          className="panel-box"
          style={{
            borderTop: `3px solid ${
              snap.listenOverflows > 0 ? 'var(--danger)' : 'var(--accent)'
            }`,
          }}
        >
          <div className="panel-box-title">TCP Queues &amp; Socket rmem</div>
          <div className="kv-list" style={{ gap: '0.32rem', fontSize: '0.76rem' }}>
            <div className="kv-row">
              <span>SYN Queue</span>
              <strong className="mono" style={{ fontSize: '0.71rem' }}>
                {snap.synQueue}
              </strong>
            </div>
            <div className="kv-row">
              <span>Accept Queue</span>
              <strong
                className="mono"
                style={{
                  fontSize: '0.71rem',
                  color: mode === 'accept_full' ? 'var(--danger)' : 'var(--text)',
                }}
              >
                {snap.acceptQueue}
              </strong>
            </div>
            <div className="kv-row">
              <span>ListenOverflows</span>
              <strong
                className="mono"
                style={{ color: snap.listenOverflows > 0 ? 'var(--danger)' : 'var(--ok)' }}
              >
                {snap.listenOverflows}
              </strong>
            </div>
            <div className="kv-row">
              <span>sk_receive_queue</span>
              <strong
                className="mono"
                style={{
                  color:
                    snap.terminalOutcome === 'stalled_epollet'
                      ? 'var(--danger)'
                      : snap.rmemBytes > 0
                      ? 'var(--warn)'
                      : 'var(--ok)',
                }}
              >
                {snap.rmemBytes} B
              </strong>
            </div>
          </div>
        </div>

        {/* Panel 3: epoll & Core Cost Telemetry */}
        <div
          className="panel-box"
          style={{
            borderTop: `3px solid ${
              snap.terminalOutcome === 'stalled_epollet'
                ? 'var(--danger)'
                : snap.terminalOutcome === 'dropped_xdp' || snap.terminalOutcome === 'delivered'
                ? 'var(--ok)'
                : 'var(--warn)'
            }`,
          }}
        >
          <div className="panel-box-title">epoll &amp; Per-Core Telemetry</div>
          <div className="kv-list" style={{ gap: '0.32rem', fontSize: '0.76rem' }}>
            <div className="kv-row">
              <span>Cumulative CPU</span>
              <strong
                className="mono"
                style={{
                  color:
                    snap.cpuCycles <= 150
                      ? 'var(--ok)'
                      : snap.cpuCycles <= 2000
                      ? 'var(--accent)'
                      : 'var(--warn)',
                }}
              >
                ~{snap.cpuCycles} cycles
              </strong>
            </div>
            <div className="kv-row">
              <span>Throughput Ceiling</span>
              <strong className="mono" style={{ fontSize: '0.71rem', color: 'var(--accent)' }}>
                {snap.ppsCeiling}
              </strong>
            </div>
            <div style={{ marginTop: '0.2rem', fontSize: '0.73rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>epoll status: </span>
              <strong
                style={{
                  color:
                    snap.terminalOutcome === 'stalled_epollet'
                      ? 'var(--danger)'
                      : snap.terminalOutcome === 'delivered'
                      ? 'var(--ok)'
                      : 'var(--text)',
                }}
              >
                {snap.epollState}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Live Step Explanation & Kernel Trace Banner */}
      <div className={`state-step-summary ${bannerClass}`} style={{ margin: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.82rem',
            fontWeight: 650,
            marginBottom: '0.25rem',
          }}
        >
          {snap.tone === 'danger' ? (
            <AlertTriangle size={15} style={{ color: 'var(--danger)', flexShrink: 0 }} />
          ) : snap.tone === 'ok' ? (
            <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />
          ) : (
            <Activity size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          )}
          <span>{snap.headline}</span>
        </div>
        <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginBottom: '0.38rem' }}>
          {snap.detail}
        </div>
        <div
          className="mono"
          style={{
            fontSize: '0.72rem',
            padding: '0.26rem 0.48rem',
            borderRadius: 'var(--radius-xs)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            color:
              snap.tone === 'danger'
                ? 'var(--danger)'
                : snap.tone === 'ok'
                ? 'var(--ok)'
                : 'var(--accent)',
          }}
        >
          {snap.kernelTrace}
        </div>
      </div>
    </CustomLab>
  );
}
