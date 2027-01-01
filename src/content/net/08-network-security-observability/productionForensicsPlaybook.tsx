import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { NetworkForensicsLab } from './labs/NetworkForensicsLab';

function MtrControlPlanePitfallSvg() {
  return (
    <svg
      viewBox="0 0 860 225"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Why intermediate hop loss in mtr with 0 percent destination loss is router control-plane ICMP rate limiting, not real packet loss"
    >
      <defs>
        <marker id="mtrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="mtrWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Source Host */}
      <rect x="10" y="76" width="134" height="82" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="77" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Source (mtr)
      </text>
      <text x="77" y="122" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Probes TTL=1..9
      </text>
      <text x="77" y="142" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        ICMP Type 11
      </text>

      {/* Core Router Hop 4 (Split Data Plane vs Control Plane) */}
      <rect x="208" y="12" width="388" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="402" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Core Transit Router — Hop 4 (100G Carrier Backbone)
      </text>

      {/* Control Plane (Slow CPU) */}
      <rect x="220" y="46" width="364" height="68" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="402" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Control Plane CPU (Slow Path — Rate-Limited!)
      </text>
      <text x="402" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        TTL=4 expires → punted for ICMP Type 11 (Time Exceeded)
      </text>
      <text x="402" y="103" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Control Plane Policing (CoPP) drops 50% → "50% Loss"!
      </text>

      {/* Data Plane (Fast ASIC) */}
      <rect x="220" y="126" width="364" height="74" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="402" y="147" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Data Plane Hardware ASIC (Line-Rate Fast Path)
      </text>
      <text x="402" y="167" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        TTL &gt; 1 (normal traffic &amp; Hop 5..9) → 100% Forwarded!
      </text>
      <text x="402" y="187" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.0% real packet loss · Zero queueing impact
      </text>

      {/* Destination */}
      <rect x="656" y="76" width="194" height="82" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="753" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Destination — Hop 9
      </text>
      <text x="753" y="124" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Loss: 0.0% · 14.2 ms
      </text>
      <text x="753" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Proves Hop 4 forwarded 100%!
      </text>

      {/* Arrows */}
      <path d="M 144 102 L 216 80" fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#mtrWarn)" />
      <path d="M 144 134 L 216 160" fill="none" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#mtrOk)" />
      <path d="M 584 160 L 652 124" fill="none" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#mtrOk)" />
    </svg>
  );
}

function DropPointsPipelineSvg() {
  const stages = [
    {
      x: 12,
      w: 196,
      title: '1. NIC Hardware RX Ring',
      cmd: 'ethtool -S eth0',
      metric: 'rx_missed_errors\nrx_no_buffer_count',
      cause: 'DMA ring full / NAPI poll starved',
      tone: 'warn',
    },
    {
      x: 224,
      w: 196,
      title: '2. SoftIRQ / NAPI Backlog',
      cmd: '/proc/net/softnet_stat',
      metric: 'col 2: dropped\ncol 3: time_squeeze',
      cause: 'netdev_max_backlog / budget hit',
      tone: 'danger',
    },
    {
      x: 436,
      w: 196,
      title: '3. IP / Netfilter / Conntrack',
      cmd: 'dmesg · ip -s link',
      metric: 'nf_conntrack full\nRX drop · rp_filter',
      cause: 'State overflow or uRPF drop',
      tone: 'purple',
    },
    {
      x: 648,
      w: 200,
      title: '4. TCP Socket Queues',
      cmd: 'nstat -az · ss -lnt',
      metric: 'TcpExtListenOverflows\nTcpExtTCPRcvQDrop',
      cause: 'Slow accept() or app read() stall',
      tone: 'accent',
    },
  ] as const;

  const toneVars = {
    warn: { fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' },
    danger: { fg: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' },
    purple: { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' },
    accent: { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
  };

  return (
    <svg
      viewBox="0 0 860 185"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Linux packet RX drop points from NIC hardware ring through SoftIRQ, Netfilter conntrack, to TCP socket queues"
    >
      <defs>
        <marker id="dpArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {stages.map((st, idx) => {
        const c = toneVars[st.tone];
        const metricLines = st.metric.split('\n');
        return (
          <g key={st.title}>
            <rect
              x={st.x}
              y={14}
              width={st.w}
              height={156}
              rx={8}
              fill="var(--bg-elevated)"
              stroke={c.bd}
              strokeWidth={1.6}
            />
            <rect x={st.x + 8} y={22} width={st.w - 16} height={24} rx={5} fill={c.bg} />
            <text
              x={st.x + st.w / 2}
              y={38}
              textAnchor="middle"
              fontSize="9.6"
              fontWeight="700"
              fill={c.fg}
            >
              {st.title}
            </text>
            <text
              x={st.x + st.w / 2}
              y={64}
              textAnchor="middle"
              fontSize="9.1"
              fontFamily="var(--font-mono)"
              fontWeight="600"
              fill="var(--text)"
            >
              $ {st.cmd}
            </text>
            <rect
              x={st.x + 10}
              y={76}
              width={st.w - 20}
              height={46}
              rx={5}
              fill="var(--bg-code)"
              stroke="var(--border)"
            />
            <text
              x={st.x + st.w / 2}
              y={95}
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              fill={c.fg}
            >
              {metricLines[0]}
            </text>
            <text
              x={st.x + st.w / 2}
              y={113}
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              fill={c.fg}
            >
              {metricLines[1]}
            </text>
            <text
              x={st.x + st.w / 2}
              y={146}
              textAnchor="middle"
              fontSize="9.5"
              fill="var(--text-secondary)"
            >
              {st.cause}
            </text>
            {idx < stages.length - 1 && (
              <path
                d={`M ${st.x + st.w + 2} 92 L ${stages[idx + 1].x - 3} 92`}
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="2"
                markerEnd="url(#dpArrow)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function KernelBypassHftSvg() {
  return (
    <svg
      viewBox="0 0 860 176"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Standard Linux kernel socket path versus user-space kernel bypass for HFT ultra-low-latency networking"
    >
      <defs>
        <marker id="kbDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="kbOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Path: Standard Linux Kernel Stack */}
      <rect x="10" y="8" width="840" height="74" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="22" y="26" fontSize="10" fontWeight="700" fill="var(--danger)">
        Standard Linux Socket Path (~12–20 µs wire-to-app · high p99.9 jitter)
      </text>

      {[
        { x: 22, w: 118, label: 'NIC DMA', sub: '+ IRQ interrupt' },
        { x: 162, w: 126, label: 'NAPI SoftIRQ', sub: 'alloc sk_buff' },
        { x: 310, w: 142, label: 'IP / Netfilter / TCP', sub: 'locks + route' },
        { x: 474, w: 152, label: 'epoll + recv()', sub: 'kernel ↔ user copy' },
        { x: 648, w: 190, label: 'Trading / App Engine', sub: 'Cache cold + wakeup' },
      ].map((b, idx, arr) => (
        <g key={b.label}>
          <rect x={b.x} y="34" width={b.w} height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
          <text x={b.x + b.w / 2} y="51" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
            {b.label}
          </text>
          <text x={b.x + b.w / 2} y="67" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.sub}
          </text>
          {idx < arr.length - 1 && (
            <path
              d={`M ${b.x + b.w + 2} 54 L ${arr[idx + 1].x - 3} 54`}
              fill="none"
              stroke="var(--danger)"
              strokeWidth="1.8"
              markerEnd="url(#kbDanger)"
            />
          )}
        </g>
      ))}

      {/* Bottom Path: Kernel Bypass */}
      <rect x="10" y="94" width="840" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="22" y="112" fontSize="10" fontWeight="700" fill="var(--ok)">
        Kernel Bypass: DPDK / Solarflare OpenOnload (ef_vi) / AF_XDP (~1.0–2.5 µs · deterministic p99.99)
      </text>

      {[
        { x: 22, w: 204, label: 'NIC DMA Ring (HugePages)', sub: 'Zero-copy to user RAM' },
        { x: 256, w: 278, label: 'Pinned User-Space Poll (isolcpus)', sub: 'No IRQ · No syscall · No sk_buff' },
        { x: 564, w: 274, label: 'User-Space Parser → Order TX', sub: 'Market feed → order in ~1.2 µs!' },
      ].map((b, idx, arr) => (
        <g key={b.label}>
          <rect x={b.x} y="120" width={b.w} height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
          <text x={b.x + b.w / 2} y="137" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
            {b.label}
          </text>
          <text x={b.x + b.w / 2} y="153" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
            {b.sub}
          </text>
          {idx < arr.length - 1 && (
            <path
              d={`M ${b.x + b.w + 3} 140 L ${arr[idx + 1].x - 4} 140`}
              fill="none"
              stroke="var(--ok)"
              strokeWidth="2.4"
              markerEnd="url(#kbOk)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

function DecisionTreeSvg() {
  const rows = [
    {
      symptom: '1 s / 3 s Connect or DNS Timeouts',
      cmd: 'ss -lnt · dmesg · nstat',
      check: 'Recv-Q > Send-Q? → Listen Backlog\nconntrack full? → nf_conntrack',
      tone: 'danger',
    },
    {
      symptom: 'Ping Works, >1.45 KB HTTPS Hangs',
      cmd: 'tcpdump · ss -ti',
      check: 'Retx of 1448 B [DF], 0 ACKs\n→ PMTUD Blackhole (clamp MSS)',
      tone: 'warn',
    },
    {
      symptom: 'Exact 40 ms Floor on Small RPCs',
      cmd: 'tcpdump -ttt · ss -ti',
      check: 'Small write → 40 ms gap → ACK\n→ Nagle + Delayed ACK (TCP_NODELAY)',
      tone: 'purple',
    },
    {
      symptom: 'Low Bulk Throughput on High-RTT WAN',
      cmd: 'ss -ti',
      check: 'rwnd_limited / sndbuf_limited?\n→ Scale buffers to BDP (or BBR)',
      tone: 'accent',
    },
    {
      symptom: 'Packet Drops Under High Mpps Load',
      cmd: 'ethtool -S · softnet_stat',
      check: 'rx_missed_errors / softirq 100%\n→ RSS pinning / XDP_DROP / Ring size',
      tone: 'ok',
    },
  ] as const;

  const toneMap = {
    danger: { fg: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' },
    warn: { fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' },
    purple: { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' },
    accent: { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
    ok: { fg: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' },
  };

  return (
    <svg
      viewBox="0 0 860 282"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="End-to-end Staff Engineer network debugging decision tree mapping production symptoms to commands and root causes"
    >
      <defs>
        <marker id="dtArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Column Headers */}
      <text x="148" y="18" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        PRODUCTION SYMPTOM
      </text>
      <text x="415" y="18" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        FIRST 30-SECOND COMMAND
      </text>
      <text x="700" y="18" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        SMOKING GUN → ROOT CAUSE &amp; FIX
      </text>

      {rows.map((r, idx) => {
        const y = 28 + idx * 50;
        const c = toneMap[r.tone];
        const lines = r.check.split('\n');
        return (
          <g key={r.symptom}>
            <rect x="12" y={y} width="272" height="42" rx="6" fill={c.bg} stroke={c.bd} strokeWidth="1.3" />
            <text x="148" y={y + 25} textAnchor="middle" fontSize="9.6" fontWeight="700" fill={c.fg}>
              {r.symptom}
            </text>

            <path d={`M 284 ${y + 21} L 314 ${y + 21}`} fill="none" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#dtArrow)" />

            <rect x="318" y={y} width="194" height="42" rx="6" fill="var(--bg-code)" stroke="var(--border-strong)" />
            <text x="415" y={y + 25} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
              $ {r.cmd}
            </text>

            <path d={`M 512 ${y + 21} L 542 ${y + 21}`} fill="none" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#dtArrow)" />

            <rect x="546" y={y} width="302" height="42" rx="6" fill="var(--bg-elevated)" stroke={c.bd} />
            <text x="558" y={y + 17} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {lines[0]}
            </text>
            <text x="558" y={y + 33} fontSize="8.9" fontWeight="700" fill={c.fg}>
              {lines[1]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function MetaCloudflareOutageSvg() {
  return (
    <svg
      viewBox="0 0 860 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Causal failure chains for the October 2021 Facebook Meta BGP and DNS self-lockout outage and the June 2022 Cloudflare 19-datacenter BGP policy outage"
    >
      <defs>
        <marker id="outDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="outWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Row 1: Meta Oct 4, 2021 */}
      <rect x="8" y="8" width="844" height="90" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="20" y="28" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        1. Facebook / Meta (Oct 4, 2021 — ~6 Hours Global Blackout · Circular Control-Plane Self-Lockout)
      </text>
      {[
        { x: 20, w: 186, l: 'Backbone Maint. Cmd', s: 'Severed backbone' },
        { x: 230, w: 188, l: 'Automated Audit Tool', s: 'DCs unreachable' },
        { x: 442, w: 192, l: 'BGP Withdraws DNS', s: 'All NS vanished!' },
        { x: 658, w: 182, l: 'Tool & Badge Lockout', s: 'Relied on own DNS!' },
      ].map((b, i) => (
        <g key={b.l}>
          <rect x={b.x} y="38" width={b.w} height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
          <text x={b.x + b.w / 2} y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            {b.l}
          </text>
          <text x={b.x + b.w / 2} y="78" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
            {b.s}
          </text>
          {i < 3 && (
            <line
              x1={b.x + b.w + 2}
              y1="63"
              x2={b.x + b.w + 21}
              y2="63"
              stroke="var(--danger)"
              strokeWidth="2"
              markerEnd="url(#outDanger)"
            />
          )}
        </g>
      ))}

      {/* Row 2: Cloudflare June 21, 2022 */}
      <rect x="8" y="108" width="844" height="90" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="20" y="128" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        2. Cloudflare (June 21, 2022 — 67 Min Across 19 Major Clos Datacenters · Control-Plane Blast Radius)
      </text>
      {[
        { x: 20, w: 186, l: 'Clos Policy Refactor', s: 'Term order changed' },
        { x: 230, w: 188, l: 'Reject Rule Ran 1st', s: 'Blocked advertise' },
        { x: 442, w: 192, l: '19 Tier-1 PoPs Drop', s: 'Global push at once' },
        { x: 658, w: 182, l: '~50% Traffic Lost', s: 'Fixed by rollback' },
      ].map((b, i) => (
        <g key={b.l}>
          <rect x={b.x} y="138" width={b.w} height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
          <text x={b.x + b.w / 2} y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            {b.l}
          </text>
          <text x={b.x + b.w / 2} y="178" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
            {b.s}
          </text>
          {i < 3 && (
            <line
              x1={b.x + b.w + 2}
              y1="163"
              x2={b.x + b.w + 21}
              y2="163"
              stroke="var(--warn)"
              strokeWidth="2"
              markerEnd="url(#outWarn)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

function MiraiVerizonOutageSvg() {
  return (
    <svg
      viewBox="0 0 860 206"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Causal failure chains for the October 2016 Mirai botnet DDoS against Dyn DNS and the June 2019 Verizon DQE Allegheny BGP route leak"
    >
      <defs>
        <marker id="extPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="extDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Row 1: Mirai / Dyn Oct 2016 */}
      <rect x="8" y="8" width="844" height="90" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="20" y="28" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        3. Mirai Botnet / Dyn DNS (Oct 21, 2016 — IoT DNS Flood* · Single-Provider DNS Collapse)
      </text>
      {[
        { x: 20, w: 186, l: '100k+ Hijacked IoT', s: 'Default Telnet pwd' },
        { x: 230, w: 188, l: 'Massive DNS Flood*', s: 'TCP/UDP query storm' },
        { x: 442, w: 192, l: 'Dyn Auth DNS Full', s: 'US-East PoPs down' },
        { x: 658, w: 182, l: 'Major Web Offline', s: 'GitHub · X · Netflix' },
      ].map((b, i) => (
        <g key={b.l}>
          <rect x={b.x} y="38" width={b.w} height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
          <text x={b.x + b.w / 2} y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            {b.l}
          </text>
          <text x={b.x + b.w / 2} y="78" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">
            {b.s}
          </text>
          {i < 3 && (
            <line
              x1={b.x + b.w + 2}
              y1="63"
              x2={b.x + b.w + 21}
              y2="63"
              stroke="var(--purple)"
              strokeWidth="2"
              markerEnd="url(#extPurple)"
            />
          )}
        </g>
      ))}

      {/* Row 2: Verizon / DQE / Allegheny BGP Leak June 2019 */}
      <rect x="8" y="108" width="844" height="90" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="20" y="128" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        4. Verizon / DQE / Allegheny BGP Leak (June 24, 2019 — ~2 Hr Global Hijack · Missing BGP Filters)
      </text>
      {[
        { x: 20, w: 186, l: 'BGP Route Optimizer', s: 'Split routes to /24s' },
        { x: 230, w: 188, l: 'DQE → ATI Leak', s: 'AS33154 → AS396531' },
        { x: 442, w: 192, l: 'Verizon (AS701) Ads', s: 'No max-prefix/RPKI' },
        { x: 658, w: 182, l: 'LPM Hijacks Web', s: 'Cloudflare rerouted' },
      ].map((b, i) => (
        <g key={b.l}>
          <rect x={b.x} y="138" width={b.w} height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
          <text x={b.x + b.w / 2} y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
            {b.l}
          </text>
          <text x={b.x + b.w / 2} y="178" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
            {b.s}
          </text>
          {i < 3 && (
            <line
              x1={b.x + b.w + 2}
              y1="163"
              x2={b.x + b.w + 21}
              y2="163"
              stroke="var(--danger)"
              strokeWidth="2"
              markerEnd="url(#extDanger)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

function TcpTwoQueueListenSvg() {
  return (
    <svg
      viewBox="0 0 860 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Linux TCP two-queue listening socket architecture showing the half-open SYN queue and the completed Accept queue capped by somaxconn"
    >
      <defs>
        <marker id="tqAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tqOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="tqDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Client */}
      <rect x="10" y="34" width="118" height="88" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="69" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        TCP Client
      </text>
      <text x="69" y="82" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        1. SYN →
      </text>
      <text x="69" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Final ACK →
      </text>

      {/* Queue 1: SYN Queue */}
      <rect x="166" y="16" width="224" height="122" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="278" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        1. SYN Queue (SYN_RCVD)
      </text>
      <text x="278" y="57" textAnchor="middle" fontSize="9.5" fill="var(--text)">
        Half-open handshakes (request_sock)
      </text>
      <rect x="180" y="68" width="196" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="278" y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        cap: tcp_max_syn_backlog
      </text>
      <text x="278" y="122" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Full? → SYN Cookies kick in
      </text>

      {/* Queue 2: Accept Queue */}
      <rect x="442" y="16" width="246" height="122" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="565" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        2. Accept Queue (ESTABLISHED)
      </text>
      <text x="565" y="57" textAnchor="middle" fontSize="9.5" fill="var(--text)">
        Completed 3WHS waiting for accept()
      </text>
      <rect x="454" y="68" width="222" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="565" y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        min(listen(backlog), somaxconn)
      </text>
      <text x="565" y="122" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        ss -lnt: Recv-Q / Send-Q (129/128!)
      </text>

      {/* App accept() */}
      <rect x="726" y="34" width="124" height="88" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="788" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Server App
      </text>
      <text x="788" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        accept(fd)
      </text>
      <text x="788" y="102" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Drains queue
      </text>

      {/* Arrows */}
      <path d="M 128 77 L 162 77" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#tqAccent)" />
      <path d="M 390 77 L 438 77" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#tqOk)" />
      <text x="414" y="68" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        ACK
      </text>
      <path d="M 688 77 L 722 77" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#tqOk)" />

      {/* Overflow Callout Bar */}
      <path d="M 565 138 L 565 154" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#tqDanger)" />
      <rect x="10" y="158" width="840" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="430" y="177" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Accept Queue Full (tcp_abort_on_overflow=0): Kernel SILENTLY DROPS final ACK
      </text>
      <text x="430" y="195" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        → Client thinks ESTAB while Server retries SYN-ACK (+TcpExtListenOverflows)!
      </text>
    </svg>
  );
}

function ModernEbpfObservabilitySvg() {
  const pillars = [
    {
      x: 10,
      w: 202,
      title: '1. kfree_skb Drop Reasons',
      sub: 'Linux 5.17+ tracepoint',
      line1: 'SKB_DROP_REASON_*',
      line2: 'Exact enum on every drop',
      foot: 'Replaces counter guessing',
      tone: 'danger',
    },
    {
      x: 224,
      w: 202,
      title: '2. pwru (eBPF Tracer)',
      sub: '"packet, where are you?"',
      line1: 'kprobe / fentry hooks',
      line2: 'Function-by-function path',
      foot: 'Pinpoints exact kernel fn',
      tone: 'accent',
    },
    {
      x: 438,
      w: 202,
      title: '3. Cilium Hubble',
      sub: 'K8s Fleet Flow Graph',
      line1: 'Pod / SPIFFE L3–L7 logs',
      line2: 'Policy & DNS drop events',
      foot: 'Zero-sidecar eBPF ringbuf',
      tone: 'ok',
    },
    {
      x: 652,
      w: 198,
      title: '4. IPFIX / sFlow / INT',
      sub: 'Fabric-Wide Telemetry',
      line1: 'Hardware flow sampling',
      line2: 'INT stamps switch queue ns',
      foot: 'Scales across 10k switches',
      tone: 'purple',
    },
  ] as const;

  const map = {
    danger: { fg: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' },
    accent: { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
    ok: { fg: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' },
    purple: { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' },
  };

  return (
    <svg
      viewBox="0 0 860 176"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Modern 2024 to 2026 Linux eBPF and fleet network observability stack: kfree_skb drop reasons, pwru, Cilium Hubble, and IPFIX sFlow INT"
    >
      {pillars.map((p) => {
        const c = map[p.tone];
        return (
          <g key={p.title}>
            <rect x={p.x} y="10" width={p.w} height="156" rx="8" fill="var(--bg-elevated)" stroke={c.bd} strokeWidth="1.6" />
            <rect x={p.x + 8} y="18" width={p.w - 16} height="26" rx="5" fill={c.bg} />
            <text x={p.x + p.w / 2} y="35" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={c.fg}>
              {p.title}
            </text>
            <text x={p.x + p.w / 2} y="62" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
              {p.sub}
            </text>
            <rect x={p.x + 10} y="74" width={p.w - 20} height="48" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
            <text x={p.x + p.w / 2} y="94" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={c.fg}>
              {p.line1}
            </text>
            <text x={p.x + p.w / 2} y="113" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              {p.line2}
            </text>
            <text x={p.x + p.w / 2} y="148" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-muted)">
              {p.foot}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function PrecisionTimeSyncSvg() {
  return (
    <svg
      viewBox="0 0 860 192"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Software timestamping jitter in NTP and Chrony versus hardware PHY timestamping in PTP IEEE 1588v2"
    >
      <defs>
        <marker id="ptpWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="ptpOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Row: NTP / Chrony */}
      <rect x="10" y="8" width="840" height="82" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="22" y="28" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        1. NTP / Chrony (Software Timestamping → ~100 µs – 5 ms accuracy)
      </text>

      {[
        { x: 22, w: 150, l: 'Stratum-1 / Pool', s: 'UDP/123 Sync' },
        { x: 204, w: 184, l: 'Internet / L3 Switches', s: 'Unmeasured queue jitter' },
        { x: 420, w: 196, l: 'NIC DMA → IRQ → SoftIRQ', s: '+15–80 µs OS jitter!' },
        { x: 648, w: 190, l: 'chronyd (Userspace)', s: 'Stamps clock AFTER OS' },
      ].map((b, i, arr) => (
        <g key={b.l}>
          <rect x={b.x} y="38" width={b.w} height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
          <text x={b.x + b.w / 2} y="56" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
            {b.l}
          </text>
          <text x={b.x + b.w / 2} y="72" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
            {b.s}
          </text>
          {i < arr.length - 1 && (
            <path d={`M ${b.x + b.w + 2} 59 L ${arr[i + 1].x - 3} 59`} fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#ptpWarn)" />
          )}
        </g>
      ))}

      {/* Bottom Row: PTP IEEE 1588v2 */}
      <rect x="10" y="102" width="840" height="82" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="22" y="122" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        2. PTP IEEE 1588v2 (NIC Hardware PHY Timestamping → ~50 ns – 1 µs accuracy!)
      </text>

      {[
        { x: 22, w: 150, l: 'GPS / Atomic GM', s: 'Grandmaster Clock' },
        { x: 204, w: 198, l: 'PTP Transparent Switch', s: 'Subtracts residence ns!' },
        { x: 434, w: 196, l: 'NIC PHY Hardware Clock', s: 'Stamps frame AT WIRE!' },
        { x: 662, w: 176, l: 'ptp4l / phc2sys', s: 'Disciplines OS clock' },
      ].map((b, i, arr) => (
        <g key={b.l}>
          <rect x={b.x} y="132" width={b.w} height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
          <text x={b.x + b.w / 2} y="150" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
            {b.l}
          </text>
          <text x={b.x + b.w / 2} y="166" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
            {b.s}
          </text>
          {i < arr.length - 1 && (
            <path d={`M ${b.x + b.w + 2} 153 L ${arr[i + 1].x - 3} 153`} fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#ptpOk)" />
          )}
        </g>
      ))}
    </svg>
  );
}

const SS_TI_SAMPLE = `# Inspect live kernel TCP state for every active connection to port 443
$ ss -tin dst :443
State  Recv-Q Send-Q Local Address:Port   Peer Address:Port
ESTAB  0      262144 10.20.1.14:443       198.51.100.77:51842
    bbr wscale:7,7 rto:248 rtt:42.4/3.1 ato:40 mss:1448 pmtu:1500
    cwnd:184 ssthresh:120 bytes_acked:8941200 segs_out:6290 segs_in:3140
    pacing_rate 48.2Mbps delivery_rate 46.8Mbps busy:1840ms
    rwnd_limited:1420ms(77.1%) sndbuf_limited:0ms(0.0%)
    retrans:0/4 rcv_space:65536 notsent:196608`;

const TCPDUMP_SAMPLE = `# Production-safe ring buffer capture (96 B headers only, rotate 5×100 MB files)
$ tcpdump -i any -nn -ttt -s 96 -C 100 -W 5 -w /tmp/cap.pcap \\
    'host 10.40.8.22 and (tcp[tcpflags] & (tcp-syn|tcp-rst|tcp-fin) != 0 or port 443)'

# Live decode: spot flags, zero windows, retransmits, and RST originators
00:00.000000 IP 10.40.1.9.51200 > 10.40.8.22.443: Flags [S], seq 1000, win 64240, options [mss 1460]
00:00.000420 IP 10.40.8.22.443 > 10.40.1.9.51200: Flags [S.], seq 5000, ack 1001, win 65160
00:00.000490 IP 10.40.1.9.51200 > 10.40.8.22.443: Flags [P.], seq 1001:2449, ack 5001, length 1448
00:00.015120 IP 10.40.8.22.443 > 10.40.1.9.51200: Flags [.], ack 2449, win 0          # ZERO WINDOW!
00:00.218900 IP 10.40.8.22.443 > 10.40.1.9.51200: Flags [R.], seq 5001, ack 2449     # Server sent RST!`;

const SYSCTL_TUNING_SAMPLE = `# 1. Size socket buffers for high-BDP 10 Gbps × 50 ms WAN links (BDP ≈ 62.5 MB)
sysctl -w net.core.rmem_max=67108864 net.core.wmem_max=67108864
sysctl -w net.ipv4.tcp_rmem="4096 131072 67108864"
sysctl -w net.ipv4.tcp_wmem="4096 131072 67108864"

# 2. Prevent accept-queue & SYN-queue drops under connection bursts
sysctl -w net.core.somaxconn=4096 net.ipv4.tcp_max_syn_backlog=4096

# 3. Enable BBR + fq pacing + RFC 4821 PMTUD blackhole probing
sysctl -w net.core.default_qdisc=fq net.ipv4.tcp_congestion_control=bbr
sysctl -w net.ipv4.tcp_mtu_probing=1

# 4. Ultra-low-latency socket & NIC tuning (busy polling + RSS core pinning)
# setsockopt(fd, IPPROTO_TCP, TCP_NODELAY, &one, sizeof(one));
# setsockopt(fd, SOL_SOCKET, SO_BUSY_POLL, &us_50, sizeof(us_50));
ethtool -L eth0 combined 16 && ethtool -G eth0 rx 4096 tx 4096`;

export const productionForensicsPlaybookTopic: Topic = {
  id: 'production-forensics-low-latency',
  number: '9.2',
  title: 'Staff/Principal Network Forensics & Ultra-Low-Latency Tuning',
  summary:
    'The Staff/Principal Linux network observability playbook (ss -ti, TCP two-queue listen internals, tcpdump/BPF, mtr pitfalls, ethtool -S, softnet_stat, nstat, modern kfree_skb/pwru/Hubble), interactive 4-incident triage lab, BDP/sysctl tuning, HFT kernel bypass, precision PTP clock sync, and iconic Internet outage postmortems.',
  status: 'ready',
  sections: [
    {
      id: 'production-telemetry-toolkit',
      number: '9.2.1',
      title: 'The Production Telemetry Toolkit: ss, Listen Queues, tcpdump, mtr, Drop Counters & eBPF Observability',
      depth: 'internals',
      summary:
        'How to isolate app-limited, receiver-limited, network-limited, listen-queue, and kernel-drop bottlenecks in seconds using Linux socket statistics, BPF packet capture, hardware/MIB counters, and modern 2024–2026 eBPF tracing (kfree_skb/pwru/Hubble).',
      prerequisites: [
        'Chapters 3–8 (IP TTL/ICMP, TCP cwnd/rwnd/RTO/flags, BBR/CUBIC, NIC rings, SDN)',
        'Section 9.1.1 (Linux RX NAPI/ksoftirqd) & 9.1.2 (nf_conntrack)',
      ],
      terms: [
        'ss -ti',
        'SYN Queue vs. Accept Queue',
        'rwnd_limited',
        'sndbuf_limited',
        'app_limited',
        'tcpdump / cBPF',
        'mtr ICMP Rate-Limiting',
        'ethtool -S',
        '/proc/net/softnet_stat',
        'nstat',
        'SKB_DROP_REASON / pwru / Hubble',
      ],
      slides: [
        {
          id: 'reading-ss-ti-like-kernel-engineer',
          title: 'Reading ss -ti Like a Kernel Engineer',
          subtitle: 'Distinguish app-limited vs. network-limited vs. receiver-limited sockets in 5 seconds',
          tag: 'Socket Forensics',
          takeaway:
            'A single ss -ti snapshot exposes live kernel TCP state (cwnd, ssthresh, rtt, ato, rwnd_limited, sndbuf_limited) and verifies Bandwidth–Delay Product limits (Throughput ≤ Window / RTT) without capturing a packet.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Decoding Live Kernel TCP Telemetry with ss -tin"
                filename="ss-ti-triage.sh"
                language="bash"
                code={SS_TI_SAMPLE}
                steps={[
                  {
                    title: 'Queue Pressure (Recv-Q & Send-Q)',
                    lines: [3, 4],
                    tag: 'Buffers',
                    explanation:
                      'For ESTAB sockets, Send-Q = 262,144 B is data queued by the app waiting to be sent or ACKed; Recv-Q = 0 means our local app drains incoming reads promptly. (For LISTEN sockets—next slide—Recv-Q/Send-Q instead report accept-queue depth / backlog cap!)',
                  },
                  {
                    title: 'CC, Window Scale, RTT, Delayed ACK (ato) & PMTU',
                    lines: [5],
                    tag: 'Path & Timers',
                    explanation:
                      'Shows BBR (Bottleneck Bandwidth and Round-trip propagation time) active, wscale:7,7 (×128 window shift so rwnd exceeds 64 KiB), rtt:42.4/3.1 (smoothed RTT ± jitter), ato:40 (40 ms Delayed ACK timeout—critical when debugging Nagle stalls!), mss:1448 and pmtu:1500 (Path Maximum Transmission Unit, tracked by Path MTU Discovery / PMTUD).',
                  },
                  {
                    title: 'Congestion Window (cwnd), ssthresh & Delivery Rate',
                    lines: [6, 7],
                    tag: 'Throughput',
                    explanation:
                      'cwnd:184 segments (~266 KB in flight) with ssthresh:120 (Slow-Start Threshold—boundary between exponential slow start and congestion avoidance) and delivery_rate 46.8 Mbps. Compare cwnd × MSS against link BDP.',
                  },
                  {
                    title: 'The Smoking Gun: rwnd_limited vs. sndbuf_limited',
                    lines: [8],
                    tag: 'Bottleneck',
                    explanation:
                      'Linux directly attributes every busy millisecond! rwnd_limited:1420ms (77.1%) proves the REMOTE RECEIVER\'s advertised window (slow peer read() or tiny rmem_max) is throttling this flow—NOT congestion and NOT local send buffer (sndbuf_limited:0%). If `app_limited` appears, the sender app is idle.',
                  },
                  {
                    title: 'Retransmits, Receive Space & Unsent Bytes',
                    lines: [9],
                    tag: 'Loss',
                    explanation:
                      'retrans:0/4 means 0 currently unacked retransmits and 4 total over the connection\'s lifetime. rcv_space:65536 tracks auto-tuned receive buffer sizing; notsent:196608 bytes wait in kernel RAM for window space.',
                  },
                ]}
              />
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.78rem', padding: '0.42rem 0.7rem' }}>
                <div>
                  <strong>Worked BDP (Bandwidth–Delay Product = Bandwidth × RTT) Ceiling:</strong>{' '}
                  <code className="mono">Max Throughput ≤ rwnd / RTT</code>. If a receiver advertises only{' '}
                  <code className="mono">64 KiB</code> (65,536 B) over an <code className="mono">80 ms</code> WAN:{' '}
                  <code className="mono">(65,536 × 8 bits) / 0.080 s = 6.55 Mbps</code>—even on a 10 Gbps fiber with 0%
                  loss (shown as <code>rwnd_limited</code> ≈ 98%)!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <code>ss</code> (Socket Statistics, part of <code>iproute2</code>) reads kernel socket structs directly
                via the <strong>Netlink <code>inet_diag</code></strong> interface (Linux&apos;s structured binary
                kernel-to-userspace socket query protocol)—making it orders of magnitude faster and safer than legacy{' '}
                <code>netstat</code> (which parsed <code>/proc/net/tcp</code> under heavy global locking).
              </p>
              <Callout kind="invariant" title="The 5-Second Throughput Bottleneck Classifier">
                When a TCP stream is slower than expected, check three fields in <code>ss -ti</code>:
                <ul>
                  <li>
                    <strong><code>app_limited</code> present:</strong> Sender application is idle/blocked (CPU, DB, lock)—not
                    the network.
                  </li>
                  <li>
                    <strong><code>rwnd_limited</code> high:</strong> Receiver is not calling <code>read()</code> fast
                    enough or receiver <code>tcp_rmem</code> is too small for BDP (check <code>rwnd / RTT</code>).
                  </li>
                  <li>
                    <strong><code>sndbuf_limited</code> high:</strong> Sender <code>tcp_wmem</code> / <code>SO_SNDBUF</code>{' '}
                    is smaller than BDP.
                  </li>
                  <li>
                    <strong>None of the above + <code>retrans</code> rising:</strong> True network bottleneck (congestion
                    or packet loss).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['ss -ti', 'rwnd_limited', 'sndbuf_limited', 'app_limited', 'ato'],
          references: [
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd Edition)',
              authors: 'B. Gregg',
              venue: 'Addison-Wesley (Ch. 10: Network)',
              year: 2020,
            },
          ],
        },
        {
          id: 'tcp-listening-two-queue-architecture',
          title: 'TCP Listening Internals: SYN Queue vs. Accept Queue (somaxconn)',
          subtitle: 'How Linux handles incoming TCP handshakes—and why new connections stall at 0% app CPU',
          tag: 'Listen Internals',
          fragments: 2,
          takeaway:
            'Linux splits every LISTEN socket into a half-open SYN queue (tcp_max_syn_backlog) and a completed Accept queue capped at min(listen(backlog), somaxconn)—exposed by ss -lnt Recv-Q/Send-Q.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TcpTwoQueueListenSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      Reading <code>ss -lnt</code> on LISTEN Sockets (The 129 / 128 Quirk)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      On a <code>LISTEN</code> socket, <code>ss -lnt</code> reuses <strong><code>Recv-Q</code></strong> for
                      the current completed Accept Queue depth and <strong><code>Send-Q</code></strong> for the effective
                      cap = <code>min(listen(fd, backlog), net.core.somaxconn)</code>. Because Linux checks{' '}
                      <code>sk_ack_backlog &gt; sk_max_ack_backlog</code> (strict <code>&gt;</code>), a full queue capped
                      at 128 displays <strong><code>129 / 128</code></strong>! (Linux 5.4+ raised default{' '}
                      <code>somaxconn</code> from <code>128</code> → <code>4096</code>.)
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      What Happens on Overflow (<code>tcp_abort_on_overflow</code>)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      When worker threads block (e.g., on a slow DB mutex) and stop calling <code>accept()</code>, the
                      Accept Queue fills. With default <strong><code>tcp_abort_on_overflow=0</code></strong>, Linux silently
                      drops the client&apos;s final <code>ACK</code>, increments <code>TcpExtListenOverflows</code> &amp;{' '}
                      <code>TcpExtListenDrops</code>, and retransmits <code>SYN-ACK</code> 1 s later—leaving clients thinking
                      they are <code>ESTABLISHED</code> while hanging!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic production surprise is seeing a backend server sit at <strong>0% CPU</strong> while load
                balancers report 1 s / 3 s connect timeouts and HTTP 502s. Because Linux manages listening sockets with{' '}
                <strong>two separate queues</strong>, distinguishing them is vital:
              </p>
              <ul>
                <li>
                  <strong>SYN Queue (Half-Open):</strong> Stores connections after receiving <code>SYN</code> and sending{' '}
                  <code>SYN-ACK</code>. Bounded by <code>net.ipv4.tcp_max_syn_backlog</code> (and protected by SYN Cookies
                  when full).
                </li>
                <li>
                  <strong>Accept Queue (Completed):</strong> Once the client&apos;s final <code>ACK</code> completes the
                  3-way handshake, the kernel moves the socket here until the application calls <code>accept()</code>.
                  Bounded by <code>min(listen(fd, backlog), net.core.somaxconn)</code>. Even if you set{' '}
                  <code>somaxconn=4096</code>, an app calling <code>listen(fd, 128)</code> remains stuck at 128!
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Setting tcp_abort_on_overflow=1 Can Help Fail Fast">
                With default <code>tcp_abort_on_overflow=0</code>, a client stuck in a silent drop waits 1 s → 3 s for
                retransmissions. Setting <code>tcp_abort_on_overflow=1</code> sends an immediate <code>RST</code> instead
                so an upstream load balancer can fail over to a healthy replica in &lt;1 ms—useful only when your L7 proxy
                retries idempotent requests cleanly.
              </Callout>
            </>
          ),
          terms: ['SYN Queue vs. Accept Queue', 'somaxconn', 'tcp_abort_on_overflow', 'TcpExtListenOverflows'],
        },
        {
          id: 'tcpdump-bpf-surgical-capture',
          title: 'Surgical Packet Capture with tcpdump & BPF Filters',
          subtitle: 'Capture safely in production without filling root disk or dropping packets',
          tag: 'Packet Forensics',
          takeaway:
            'Always run production tcpdump with -nn (no DNS stalls), -s 96 (headers only), a tight classic BPF filter, and ring-buffer rotation (-C -W)—then read flags, deltas (-ttt), zero windows, and RST sources.',
          visual: (
            <CodeWalkthrough
              title="Production-Safe tcpdump Invocation & Wire-Level TCP Decoding"
              filename="tcpdump-forensics.sh"
              language="bash"
              code={TCPDUMP_SAMPLE}
              steps={[
                {
                  title: 'Production Safety Flags (-nn -ttt -s 96 -C -W)',
                  lines: [1, 2],
                  tag: 'Safe Capture',
                  explanation:
                    '-nn disables reverse DNS/port lookups (which otherwise stall output and generate extra traffic!). -ttt prints microsecond deltas between consecutive packets. -s 96 snapshots only L2–L4 headers (avoiding sensitive L7 payloads and slashing disk I/O). -C 100 -W 5 rotates five 100 MB ring files so a capture can never fill the root filesystem.',
                },
                {
                  title: 'Kernel-Side Classic BPF (cBPF) Filter Expression',
                  lines: [3],
                  tag: 'cBPF Filter',
                  explanation:
                    'libpcap compiles this expression into classic BPF (cBPF — Berkeley Packet Filter), the original 2-register packet-filter bytecode that preceded modern 64-bit eBPF (Ch. 7 & 9.1), executed inside the kernel BEFORE copying packets to user space so tcpdump reports "0 packets dropped by kernel".',
                },
                {
                  title: '3-Way Handshake & Flags ([S], [S.], [P.])',
                  lines: [6, 7, 8],
                  tag: 'Flags',
                  explanation:
                    '[S] = SYN, [S.] = SYN-ACK (. = ACK), [P.] = PSH+ACK (PSH = Push flag, instructing the receiver stack to flush buffered bytes immediately to the app instead of waiting for more data), [F.] = FIN+ACK, [R] = RST. The delta between [S] and [S.] (0.420 ms) is pure network RTT.',
                },
                {
                  title: 'Zero Window Stall (win 0)',
                  lines: [9],
                  tag: 'Flow Control',
                  explanation:
                    '10.40.8.22 advertises `win 0`: its kernel receive buffer is completely full because the server application stopped reading from the socket (e.g., GC pause, thread starvation, deadlock). Sender must halt and send periodic Zero-Window Probes.',
                },
                {
                  title: 'Identifying Who Sent the Reset ([R.])',
                  lines: [10],
                  tag: 'RST Source',
                  explanation:
                    'Every "Connection reset by peer" mystery ends here: check the source IP of Flags [R] (and its IP TTL!). If the TTL suddenly differs from earlier [S.]/[.] packets on the same flow, an intermediate stateful firewall or load balancer—not the peer host—forged the RST!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <code>tcpdump</code> opens a Linux <strong><code>AF_PACKET</code></strong> raw link-layer socket (a kernel
                interface delivering raw Ethernet frames directly from the device driver) right above the NIC driver—so on
                ingress it taps packets <em>after</em> XDP and <em>before</em> Netfilter, whereas on egress it taps packets{' '}
                <em>after</em> Netfilter and <em>before</em> NIC hardware offload.
              </p>
              <Callout kind="pitfall" title="Two Classic tcpdump Traps on Modern Linux NICs">
                <ul>
                  <li>
                    <strong>TSO/GRO Oversized Segments:</strong> On egress, you may see <code>length 65280</code>—that is
                    NOT a broken 65 KB packet on the wire; it is <strong>TCP Segmentation Offload (TSO)</strong> handing a
                    super-frame to the NIC hardware to slice into 1448 B MSS frames. Similarly, invalid TX checksums in
                    local captures simply mean checksum offload happens later in NIC silicon.
                  </li>
                  <li>
                    <strong>Spotting Middlebox RSTs via IP TTL:</strong> Compare the IP <code>ttl</code> of a sudden{' '}
                    <code>[R]</code> packet (using <code>-v</code>) against normal data packets from the same peer. A
                    different TTL proves a stateful firewall, NAT box, or proxy injected the reset.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['tcpdump / cBPF', 'TSO / GRO', 'PSH Flag', 'Zero Window', 'Middlebox RST'],
        },
        {
          id: 'mtr-traceroute-icmp-pitfalls',
          title: 'Path Forensics: mtr & traceroute Pitfalls',
          subtitle: 'Why 50% loss at Hop 4 with 0% loss at the destination is NOT real packet loss',
          tag: 'Path Debugging',
          fragments: 2,
          takeaway:
            'Core routers forward transit packets in hardware ASICs at 100 Gbps but rate-limit ICMP Type 11 (Time Exceeded) generation via Control Plane Policing (CoPP)—so intermediate hop loss that vanishes at later hops is a mirage.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MtrControlPlanePitfallSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Mirage Loss (Control-Plane CoPP Rate Limiting)
                    </div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <div>Hop 3: 10.1.0.1      Loss 0.0%   Avg 2.1 ms</div>
                      <div style={{ color: 'var(--warn)', fontWeight: 700 }}>Hop 4: 192.0.2.44    Loss 52.0%  Avg 8.4 ms  ← ICMP throttled!</div>
                      <div>Hop 5: 198.51.100.2  Loss 0.0%   Avg 9.1 ms</div>
                      <div style={{ color: 'var(--ok)', fontWeight: 700 }}>Hop 9: destination   Loss 0.0%   Avg 14.2 ms ← Path is HEALTHY!</div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Real Packet Loss (Persists to Final Destination)
                    </div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <div>Hop 3: 10.1.0.1      Loss 0.0%   Avg 2.1 ms</div>
                      <div style={{ color: 'var(--danger)', fontWeight: 700 }}>Hop 4: 192.0.2.44    Loss 12.0%  Avg 18.4 ms ← Congested link!</div>
                      <div style={{ color: 'var(--danger)' }}>Hop 5: 198.51.100.2  Loss 11.8%  Avg 19.0 ms</div>
                      <div style={{ color: 'var(--danger)', fontWeight: 700 }}>Hop 9: destination   Loss 12.1%  Avg 24.5 ms ← Loss carries through!</div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <code>traceroute</code> and <code>mtr</code> (My Traceroute) map hops by sending probes with incrementing
                IP Time-To-Live (<code>TTL = 1, 2, 3, ...</code>). When a router decrements a probe&apos;s TTL to 0, it
                drops the probe and generates an <strong>ICMP Time Exceeded (Type 11)</strong> reply back to the sender.
              </p>
              <Callout kind="pitfall" title="Control Plane Policing (CoPP) & Asymmetric Return Paths">
                <ul>
                  <li>
                    <strong>Rule #1 (Read Bottom-Up):</strong> Always read an <code>mtr</code> report from the final
                    destination upward. If the destination has <strong>0% loss and clean latency</strong>, every hop
                    before it successfully forwarded 100% of your packets—intermediate loss or latency spikes are purely
                    router CPU <strong>Control Plane Policing (CoPP)</strong> throttling ICMP generation.
                  </li>
                  <li>
                    <strong>Rule #2 (Asymmetric Routing):</strong> Because BGP paths are frequently asymmetric, a sudden
                    RTT jump at Hop 5 may reflect congestion on the <em>return path</em> from Hop 5 rather than the
                    forward link. Always run bidirectional <code>mtr</code> from both endpoints (and use{' '}
                    <code>mtr -T -P 443</code> TCP probes when ICMP is blocked).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['mtr ICMP Rate-Limiting', 'Control Plane Policing (CoPP)', 'Asymmetric Routing'],
        },
        {
          id: 'nic-kernel-drop-counters',
          title: 'Locating Exact Drop Points: ethtool -S, softnet_stat & nstat -az',
          subtitle: 'Map every dropped packet to its exact hardware ring, SoftIRQ backlog, Netfilter/rp_filter, or TCP queue',
          tag: 'Drop Forensics',
          fragments: 2,
          takeaway:
            'Never guess where packets disappear inside a Linux host: walk the RX pipeline in order—ethtool -S (NIC ring) → /proc/net/softnet_stat (NAPI) → dmesg / ip -s link (conntrack/rp_filter) → nstat -az (TCP MIBs).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DropPointsPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Decoding /proc/net/softnet_stat (1 Hex Row Per CPU Core)
                    </div>
                    <div className="mono" style={{ fontSize: '0.74rem', background: 'var(--bg-code)', padding: '0.4rem 0.55rem', borderRadius: 'var(--radius-xs)', marginBottom: '0.4rem' }}>
                      0a4f12c0 <span style={{ color: 'var(--danger)', fontWeight: 700 }}>000018a4</span>{' '}
                      <span style={{ color: 'var(--warn)', fontWeight: 700 }}>00004902</span> 00000000 ...
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>Col 1:</strong> Packets processed by core ·{' '}
                      <strong style={{ color: 'var(--danger)' }}>Col 2 (dropped):</strong> per-CPU RX backlog queue (
                      <code>netdev_max_backlog</code>) overflowed ·{' '}
                      <strong style={{ color: 'var(--warn)' }}>Col 3 (time_squeeze):</strong> NAPI hit its poll limit (
                      <code>netdev_budget</code>: 2 ms / 300 pkts)! Hot CPU 0 vs. idle CPUs 1–15 ={' '}
                      <strong>RSS (Receive Side Scaling)</strong> skew.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Essential <code>nstat -az</code> (SNMP/MIB — Simple Network Management Protocol / Management Information Base) &amp; <code>rp_filter</code>
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.77rem', gap: '0.26rem' }}>
                      <div className="kv-row">
                        <code className="mono" style={{ color: 'var(--danger)' }}>TcpExtListenOverflows</code>
                        <span style={{ color: 'var(--text-secondary)' }}>Completed accept queue full</span>
                      </div>
                      <div className="kv-row">
                        <code className="mono" style={{ color: 'var(--warn)' }}>TcpExtTCPTimeouts</code>
                        <span style={{ color: 'var(--text-secondary)' }}>RTO expirations (hard loss / PMTUD)</span>
                      </div>
                      <div className="kv-row">
                        <code className="mono" style={{ color: 'var(--purple)' }}>TcpExtTCPRcvQDrop</code>
                        <span style={{ color: 'var(--text-secondary)' }}>Dropped due to socket rmem pressure</span>
                      </div>
                      <div className="kv-row">
                        <code className="mono" style={{ color: 'var(--accent)' }}>rp_filter (Reverse Path)</code>
                        <span style={{ color: 'var(--text-secondary)' }}>Kernel uRPF (Unicast Reverse Path Forwarding) drop</span>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Linux maintains hundreds of per-CPU <strong>SNMP/MIB</strong> (Simple Network Management Protocol /
                Management Information Base) networking counters exposed via <code>/proc/net/snmp</code> and{' '}
                <code>/proc/net/netstat</code>. Running <code>nstat -az</code> dumps all of them cleanly, and running{' '}
                <code>nstat</code> a second time automatically computes the <strong>delta since your last call</strong>.
                Watch out for <strong><code>net.ipv4.conf.*.rp_filter</code> (Reverse Path Filter)</strong>: Linux&apos;s
                built-in host uRPF check silently drops packets arriving on an interface that does not match the best route
                back to <code>src_ip</code>—a frequent cause of mysterious drops on multi-homed VMs and asymmetric BGP
                hosts (check <code>net.ipv4.conf.all.log_martians=1</code> to see them in <code>dmesg</code>!).
              </p>
              <Callout kind="production" title="Watch for Single-Core RSS Skew in softnet_stat">
                Each line of <code>/proc/net/softnet_stat</code> corresponds to CPU 0, CPU 1, CPU 2, etc. If CPU 0 shows
                huge <code>time_squeeze</code> and <code>dropped</code> hex values while CPUs 1–15 are near zero, your
                NIC&apos;s <strong>RSS (Receive Side Scaling)</strong> hash or IRQ affinity is misconfigured (e.g., all
                encapsulated VXLAN/GRE packets hashing to one RX queue!), starving a single core while 15 cores sit idle.
              </Callout>
              <Callout kind="production" title="AI/GPU Fabric Forensics: Diagnosing RoCEv2 PFC Storms with ethtool -S">
                On lossless <strong>RDMA/RoCEv2</strong> (Remote Direct Memory Access over Converged Ethernet — kernel-bypass
                memory-to-memory GPU transfers that stall if even 0.1% of packets drop) AI training clusters,{' '}
                <code>ethtool -S</code> and <code>rdma statistic</code> are the first commands run during collective
                all-reduce stalls: watch <code>rx_prio3_pause</code> / <code>tx_prio3_pause</code> (Priority Flow Control
                pause frames) and <code>np_ecn_marked_roce_packets</code> / <code>rp_cnp_handled</code> (DCQCN congestion
                notifications). Spiking pause duration with zero ECN/CNP pacing signals an incipient{' '}
                <strong>PFC pause-frame storm</strong>!
              </Callout>
            </>
          ),
          terms: ['ethtool -S', '/proc/net/softnet_stat', 'nstat', 'rp_filter', 'RSS', 'RoCEv2 PFC Counters'],
          references: [
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd Edition)',
              authors: 'B. Gregg',
              venue: 'Addison-Wesley (Ch. 10: Network Observability)',
              year: 2020,
            },
          ],
        },
        {
          id: 'modern-ebpf-fleet-observability',
          title: 'Modern Kernel & Fleet Observability: kfree_skb, pwru, Hubble & IPFIX/sFlow',
          subtitle: 'How 2024–2026 eBPF tracing and switch telemetry eliminate manual packet-drop guesswork',
          tag: 'Modern Observability',
          fragments: 2,
          takeaway:
            'Instead of correlating five legacy counters by hand, Linux 5.17+ SKB_DROP_REASON_* enums, Cilium pwru, Hubble, and hardware IPFIX/sFlow/INT pinpoint exact kernel drop functions and fleet-wide switch congestion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ModernEbpfObservabilitySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Single-Host Precision: <code>pwru</code> + <code>SKB_DROP_REASON_*</code>
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        background: 'var(--bg-code)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-xs)',
                        padding: '0.42rem 0.55rem',
                        marginBottom: '0.35rem',
                        lineHeight: 1.5,
                      }}
                    >
                      <div>$ pwru --output-tuple &apos;host 10.96.0.10 and port 53&apos;</div>
                      <div style={{ color: 'var(--text-secondary)' }}>nf_hook_slow → nf_conntrack_in → kfree_skb_reason</div>
                      <div style={{ color: 'var(--danger)', fontWeight: 700 }}>
                        DROP REASON: SKB_DROP_REASON_NETFILTER_DROP!
                      </div>
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Since Linux 5.17, every kernel drop passes an explicit enum to <code>kfree_skb_reason()</code>;{' '}
                      <code>pwru</code> (&ldquo;packet, where are you?&rdquo;) uses eBPF <code>kprobe</code> /{' '}
                      <code>fentry</code> (kernel function entry trace hooks) to trace the exact kernel function that killed
                      your packet!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Cluster &amp; Fabric Scale: Cilium Hubble + IPFIX / sFlow / INT
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <div style={{ marginBottom: '0.3rem' }}>
                        <strong>Cilium Hubble:</strong> Streams eBPF per-CPU ring-buffer events enriched with Kubernetes
                        pod names, namespaces, and SPIFFE IDs—catching L3/L4/L7 policy drops and DNS failures across
                        thousands of nodes with zero <code>tcpdump</code> SSH sessions.
                      </div>
                      <div>
                        <strong>IPFIX / sFlow &amp; INT:</strong> Switch ASICs export sampled 5-tuple flow records via{' '}
                        <strong>IPFIX</strong> (IP Flow Information Export) / <strong>sFlow</strong> (sampled packet-flow
                        telemetry) to spot elephant flows &amp; DDoS, while <strong>In-Band Network Telemetry (INT)</strong>{' '}
                        stamps live per-hop switch queue depth &amp; nanosecond latency directly into packet metadata!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Historically, diagnosing a silent kernel packet drop meant checking <code>ethtool -S</code>,{' '}
                <code>softnet_stat</code>, <code>nstat</code>, <code>iptables -nvL</code>, and <code>dmesg</code> one by
                one—and still missing drops inside subtle routing or socket checks. Two kernel advances transformed host
                debugging:
              </p>
              <ol>
                <li>
                  <strong>Structured Drop Reasons (Linux 5.17+):</strong> Every call site that frees a dropped{' '}
                  <code>sk_buff</code> now calls <code>kfree_skb_reason(skb, SKB_DROP_REASON_...)</code>, exposing over
                  100 exact enums (e.g., <code>SKB_DROP_REASON_SOCKET_RCVBUFF</code>,{' '}
                  <code>SKB_DROP_REASON_TCP_CSUM</code>, <code>SKB_DROP_REASON_IP_RPFILTER</code>,{' '}
                  <code>SKB_DROP_REASON_NETFILTER_DROP</code>) to eBPF tracepoints and <code>dropwatch</code>.
                </li>
                <li>
                  <strong><code>pwru</code> &amp; Cilium Hubble:</strong> <code>pwru</code> attaches lightweight eBPF probes
                  to every kernel function accepting a <code>struct sk_buff *</code>, letting an engineer follow a single
                  5-tuple step-by-step from driver RX through routing, Netfilter, and socket delivery in real time. At
                  fleet scale, Hubble exports Prometheus metrics + flow logs keyed by Kubernetes identity, while switch
                  telemetry (<strong>IPFIX / sFlow / INT</strong>) gives fabric-wide visibility into microbursts and ECMP
                  skew.
                </li>
              </ol>
            </>
          ),
          terms: ['SKB_DROP_REASON / pwru / Hubble', 'kfree_skb', 'IPFIX / sFlow / INT'],
        },
        {
          id: 'streaming-telemetry-sketches-xdp',
          title: 'Graduate Seminar: Streaming Telemetry Sketches at Tbps Line Rate',
          subtitle:
            'Counting millions of flows & heavy hitters inside tiny P4 switch SRAM and XDP per-CPU maps using Count-Min Sketch, HyperLogLog, and Elastic Sketch',
          tag: 'Algorithms × Net',
          fragments: 2,
          takeaway:
            'At Tbps/100M+ pps, exact per-flow hash tables exhaust SRAM; Count-Min Sketch, HyperLogLog, and Elastic Sketch (SIGCOMM 2018) deliver bounded-error heavy hitters and DDoS cardinality in kilobytes of O(1) memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <svg
                viewBox="0 0 780 124"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
                role="img"
                aria-label="Elastic Sketch architecture: Heavy Part O(1) hash table tracks elephant flows and evicts mice into a Light Part Count-Min Sketch inside P4 switch SRAM or XDP maps"
              >
                <rect x="8" y="6" width="764" height="112" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
                <rect x="20" y="20" width="128" height="84" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
                <text x="84" y="42" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--accent)">5-Tuple Stream</text>
                <text x="84" y="58" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">100M+ pkts/s</text>
                <text x="84" y="74" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">10M+ active flows</text>
                <text x="84" y="90" textAnchor="middle" fontSize="7.1" fill="var(--danger)">SRAM too small!</text>

                <line x1="148" y1="62" x2="176" y2="62" stroke="var(--accent)" strokeWidth="1.8" />
                <polygon points="174,58 182,62 174,66" fill="var(--accent)" />

                <rect x="184" y="18" width="218" height="88" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
                <text x="293" y="36" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="var(--ok)">
                  Elastic Sketch: Heavy Part
                </text>
                <text x="293" y="52" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
                  Exact O(1) buckets for top-k elephants
                </text>
                <rect x="198" y="62" width="190" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                <text x="293" y="77" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
                  pos_vote++ / neg_vote++ (λ = 8)
                </text>
                <text x="293" y="90" textAnchor="middle" fontSize="7" fill="var(--text-muted)">
                  Ostracize evicted mouse → Light Part!
                </text>

                <line x1="402" y1="62" x2="432" y2="62" stroke="var(--warn)" strokeWidth="1.8" />
                <polygon points="430,58 438,62 430,66" fill="var(--warn)" />

                <rect x="440" y="18" width="168" height="88" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
                <text x="524" y="36" textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--purple)">
                  Count-Min Light Part
                </text>
                <text x="524" y="52" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
                  d × w tiny counter arrays
                </text>
                <text x="524" y="70" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
                  est = minᵢ CM[i, hᵢ(f)]
                </text>
                <text x="524" y="88" textAnchor="middle" fontSize="7.1" fill="var(--text-muted)">
                  Error ≤ ε·N w.p. 1−δ
                </text>

                <rect x="620" y="18" width="140" height="88" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" />
                <text x="690" y="36" textAnchor="middle" fontSize="9" fontWeight="800" fill="var(--warn)">
                  HyperLogLog (HLL)
                </text>
                <text x="690" y="54" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
                  Counts unique Src IPs
                </text>
                <text x="690" y="72" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--warn)">
                  max leading zeros
                </text>
                <text x="690" y="90" textAnchor="middle" fontSize="7.1" fill="var(--text-muted)">
                  10⁶ IPs in ~1.5 KB!
                </text>
              </svg>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.78rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Count-Min Sketch &amp; HyperLogLog Invariants
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>Count-Min Sketch (Cormode–Muthukrishnan):</strong> Hashes each 5-tuple into{' '}
                      <code>d</code> independent rows of width <code>w</code>; taking the <code>min</code> avoids
                      overcounting collisions and bounds heavy-hitter error to <code>ε·‖f‖₁</code> with probability{' '}
                      <code>1−δ</code>. <strong>HyperLogLog</strong> tracks max leading zeros across{' '}
                      <code>m</code> registers to estimate DDoS unique-source cardinality to ±2% in ~1.5 KB!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.78rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Elastic Sketch (Yang et al., SIGCOMM 2018) in P4 / XDP
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Internet workloads follow heavy-tailed <strong>Zipf</strong> (power-law flow popularity) distributions
                      (~90% tiny mice, ~10% huge elephants). <strong>Elastic Sketch</strong> keeps heavy elephants exact in a
                      tiny hash table and pushes evicted mice into a Count-Min Light Part — adapting dynamically across
                      traffic skew inside programmable P4 switch stages and XDP maps!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          references: [
            {
              label: 'Elastic Sketch: Adaptive and Fast Network-wide Measurements',
              authors: 'Tong Yang, Jie Jiang, Peng Liu, Qun Huang, Junzhi Gong, Yang Zhou, Rui Miao, Xiaoming Li & Steve Uhlig',
              venue: 'ACM SIGCOMM',
              year: 2018,
            },
            {
              label: 'An Improved Data Stream Summary: The Count-Min Sketch and its Applications',
              authors: 'Graham Cormode & S. Muthukrishnan',
              venue: 'Journal of Algorithms, Vol. 55, No. 1, pp. 58–75',
              year: 2005,
            },
          ],
          notes: (
            <>
              <p>
                Why can&apos;t a 25.6 Tbps switch ASIC or an XDP scrubber maintain an exact hash map of every active 5-tuple?
                During a 10M-flow DDoS attack, per-flow keys overflow fast on-chip SRAM (tens of MB shared across all ports)
                and trigger lock contention across CPU cores. Walk left to right through the{' '}
                <strong>Elastic Sketch</strong> diagram above to see how streaming sketches guarantee constant{' '}
                <strong>O(1) memory and O(d) ≈ 3–4 array lookups per packet</strong>:
              </p>
              <ol>
                <li>
                  <strong>Heavy Part (Exact O(1) Elephant Table):</strong> Incoming 5-tuples hash into a small bucket array.
                  Matching keys increment <code>pos_vote++</code>; colliding keys increment <code>neg_vote++</code>. Only
                  when <code>neg_vote / pos_vote ≥ λ</code> (<code>λ = 8</code>) does the new flow evict (&ldquo;ostracize&rdquo;)
                  the incumbent—protecting true heavy-hitter elephants from mouse pollution.
                </li>
                <li>
                  <strong>Count-Min Light Part (Mice Compression):</strong> Evicted mouse flows increment <code>d</code>{' '}
                  independent rows of tiny counters; querying <code>minᵢ CM[i, hᵢ(f)]</code> cancels overcounting
                  collisions with error <code>≤ ε·N</code> with probability <code>1 − δ</code>.
                </li>
                <li>
                  <strong>HyperLogLog (DDoS Cardinality):</strong> Tracks the maximum number of leading zero bits across
                  hashed source IPs to count <code>10⁶+</code> unique attack sources in ~1.5 KB!
                </li>
              </ol>
              <Callout kind="production" title="Deploying Sketches in Linux XDP & P4 Switches">
                In Linux eBPF/XDP, declare fixed <code>BPF_MAP_TYPE_PERCPU_ARRAY</code> tables for Count-Min rows or
                HyperLogLog buckets: per-CPU arrays avoid atomic lock contention at 20–40 Mpps/core, letting user-space
                telemetry daemons sum slices every 1 second cleanly!
              </Callout>
            </>
          ),
          terms: ['Count-Min Sketch', 'HyperLogLog', 'Elastic Sketch (SIGCOMM 2018)', 'Heavy Hitter Estimation', 'XDP Per-CPU Array'],
        },
        {
          id: 'check-telemetry-triage',
          title: 'Retrieval Check — Reading mtr & ss -ti Together',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check 9.2.1',
          visual: (
            <CheckQuestion
              scenario="A cross-region replication stream between US-East and EU-West (RTT = 80 ms) is stuck at 6.5 Mbps on a 10 Gbps link. An engineer runs `mtr` and sees 45% packet loss at Hop 5 and 0.0% loss at Hop 11 (destination). Meanwhile, `ss -ti` on the sender shows: `cwnd:140 retrans:0/0 busy:5000ms rwnd_limited:4910ms(98.2%) sndbuf_limited:0ms(0.0%)`."
              prompt="What is the true root cause of the 6.5 Mbps throughput ceiling?"
              options={[
                {
                  id: 'a',
                  label: 'Congestion at Hop 5 is dropping 45% of replication packets before Hop 11',
                  detail: 'Ask the transit carrier to reroute around Hop 5.',
                },
                {
                  id: 'b',
                  label: 'The sender TCP write buffer (tcp_wmem) is saturated by 80 ms WAN bursts',
                  detail: 'Increase net.ipv4.tcp_wmem on the sender.',
                },
                {
                  id: 'c',
                  label: 'TCP CUBIC congestion control is collapsing cwnd due to Hop 5 bufferbloat',
                  detail: 'Switch the sender from CUBIC to BBR.',
                },
                {
                  id: 'd',
                  label: 'The receiver advertised window (rwnd ≈ 64 KiB) throttles the 80 ms RTT pipe',
                  detail: '64 KiB / 0.08 s ≈ 6.55 Mbps, confirmed by rwnd_limited:98.2% and 0 retransmits; Hop 5 mtr loss is ICMP CoPP throttling.',
                },
              ]}
              correctId="d"
              explanation="Two textbook forensics clues lock this down: (1) Hop 5 shows 45% loss in mtr, but Hop 11 (destination) has 0.0% loss—and ss -ti shows retrans:0/0—proving Hop 5 is merely rate-limiting ICMP replies on its control-plane CPU (CoPP). (2) ss -ti shows rwnd_limited:98.2%: 64 KiB (65,536 B × 8 bits) / 0.080 s = 6.55 Mbps! Raising the receiver's tcp_rmem / rmem_max (or fixing a stalled receiver read loop / missing Window Scaling) immediately unlocks multi-Gbps throughput."
            />
          ),
          notes: (
            <>
              <p>
                Always correlate path tools (<code>mtr</code>) with kernel socket state (<code>ss -ti</code>) before
                escalating to carriers or tuning congestion control. Reading <code>mtr</code> bottom-up shows{' '}
                <strong>0.0% loss at Hop 11</strong>, and <code>ss -ti</code> confirms <code>retrans:0/0</code>—together
                proving Hop 5&apos;s 45% loss is strictly router Control Plane Policing (CoPP) rate-limiting ICMP Time
                Exceeded replies, not real transit packet drops.
              </p>
              <p>
                Meanwhile, cross-verify throughput against the <strong>Bandwidth–Delay Product</strong> ceiling:{' '}
                <code>Max Throughput ≤ rwnd / RTT</code>. Here <code>65,536 B × 8 bits / 0.080 s = 6.55 Mbps</code>—an
                exact match to both the observed ceiling and <code>rwnd_limited:98.2%</code>! Raising sender{' '}
                <code>tcp_wmem</code> or switching from CUBIC to BBR cannot exceed a receiver-advertised window limit;
                only raising receiver <code>tcp_rmem</code> (or unblocking the receiver&apos;s <code>read()</code> loop)
                removes the ceiling.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'incident-triage-and-ultra-low-latency',
      number: '9.2.2',
      title: 'Live Incident Forensics Lab, Kernel Tuning, HFT Bypass & Precision Time',
      depth: 'sota',
      summary:
        'Hands-on triage of 4 classic production outages, principled Linux sysctl & RSS/NUMA tuning, HFT microsecond kernel bypass (AF_XDP/DPDK/OpenOnload), and precision clock sync (NTP/Chrony vs. PTP IEEE 1588 hardware timestamping).',
      prerequisites: [
        'Section 9.2.1 (ss -ti, TCP listen queues, tcpdump, mtr, ethtool -S, nstat)',
        'Chapters 1–8 (full networking stack)',
      ],
      terms: [
        'SO_BUSY_POLL',
        'TCP_NODELAY',
        'somaxconn',
        'BDP Buffer Sizing',
        'RSS / XPS / NUMA',
        'Kernel Bypass',
        'AF_XDP',
        'DPDK',
        'Solarflare OpenOnload',
        'PTP (IEEE 1588) vs. NTP/Chrony',
      ],
      slides: [
        {
          id: 'interactive-network-forensics-lab',
          title: 'Interactive Lab — Staff Engineer Production Network Incident Triage',
          subtitle: 'Inspect live ss, tcpdump, nstat & ethtool telemetry across 4 real outages and verify your fixes',
          tag: 'Interactive Lab',
          takeaway:
            'Correlating socket state (ss), wire frames (tcpdump), and kernel counters (nstat/dmesg/ethtool) isolates even the nastiest production network outages in under 60 seconds.',
          visual: <NetworkForensicsLab />,
          notes: (
            <>
              <p>
                Work through all four incidents—each represents one of the highest-frequency SEV-1/SEV-2 network outages
                encountered by Staff and Principal engineers in cloud, Kubernetes, and distributed systems fleets:
              </p>
              <ol>
                <li>
                  <strong>Kubernetes <code>nf_conntrack</code> Table Full:</strong> Random 1-second DNS &amp; connect
                  timeouts whenever pod QPS bursts past <code>nf_conntrack_max</code>.
                </li>
                <li>
                  <strong>PMTUD Blackhole over VPN/VXLAN:</strong> Tiny healthchecks succeed while large HTTPS payloads
                  freeze forever due to blocked ICMP Type 3 Code 4.
                </li>
                <li>
                  <strong>Nagle + Delayed ACK 40 ms RPC Cliff:</strong> Exact 40 ms floor on split header+body writes over
                  persistent TCP sockets lacking <code>TCP_NODELAY</code>.
                </li>
                <li>
                  <strong>TCP Listen Backlog Overflow:</strong> New connections stall at 0% app CPU when{' '}
                  <code>Recv-Q &gt; Send-Q</code> and <code>TcpExtListenOverflows</code> climbs.
                </li>
              </ol>
            </>
          ),
          terms: ['nf_conntrack', 'PMTUD Blackhole', 'Nagle + Delayed ACK', 'Listen Backlog'],
        },
        {
          id: 'linux-kernel-sysctl-rss-tuning',
          title: 'Linux Kernel Socket & Sysctl Tuning for Production Fleets',
          subtitle: 'Concrete, principled knobs for high-BDP WANs, bursty ingress proxies, and low-jitter RPCs',
          tag: 'Kernel Tuning',
          takeaway:
            'Never copy-paste cargo-cult sysctl blogs—size socket buffers strictly from BDP, match listen() with somaxconn, enable TCP_NODELAY + fq/BBR, and align NIC RSS/XPS queues to local NUMA cores.',
          visual: (
            <CodeWalkthrough
              title="Staff-Level Linux Networking Sysctl & NIC Tuning Playbook"
              filename="sysctl-net-tuning.sh"
              language="bash"
              code={SYSCTL_TUNING_SAMPLE}
              steps={[
                {
                  title: 'BDP-Sized Socket Buffers (rmem_max / wmem_max)',
                  lines: [1, 2, 3, 4],
                  tag: 'Throughput',
                  explanation:
                    'For a 10 Gbps link with 50 ms RTT, BDP = 10e9 / 8 × 0.05 = 62.5 MB. Linux defaults cap tcp_rmem/tcp_wmem max at ~4–6 MB, throttling single-stream WAN throughput to ~1 Gbps! Raising max to 64 MB lets TCP auto-tuning scale only when needed without wasting RAM on idle connections.',
                },
                {
                  title: 'Accept Queue & SYN Queue Headroom',
                  lines: [6, 7],
                  tag: 'Burst Ingress',
                  explanation:
                    'net.core.somaxconn caps the completed accept queue, while tcp_max_syn_backlog caps half-open handshakes. Remember: the kernel takes min(app listen(fd, backlog), somaxconn), so you MUST raise both the sysctl and the server config (e.g., NGINX `listen 443 backlog=4096`).',
                },
                {
                  title: 'BBR Pacing + PLPMTUD Blackhole Protection',
                  lines: [9, 10, 11],
                  tag: 'WAN Resilience',
                  explanation:
                    'BBR relies on Fair Queue (`fq`) packet pacing to hold inflight bytes near BDP without building bufferbloat queues (Chapter 5). `tcp_mtu_probing=1` enables RFC 4821 Packetization Layer PMTUD so Linux automatically drops MSS if a blackhole drops ICMP Fragmentation Needed.',
                },
                {
                  title: 'TCP_NODELAY, SO_BUSY_POLL & RSS / Ring Sizing',
                  lines: [13, 14, 15, 16],
                  tag: 'Low Latency',
                  explanation:
                    'TCP_NODELAY eliminates the 40 ms Nagle+Delayed ACK stall. SO_BUSY_POLL polls the NIC RX queue directly inside recv()/epoll for N microseconds before sleeping—cutting interrupt wakeup jitter. `ethtool -L` aligns RSS hardware queues to pinned cores and `-G` enlarges DMA rings against microbursts.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Every kernel parameter trades off one resource against another—knowing the mechanism prevents blind
                cargo-cult tuning:
              </p>
              <Callout kind="pitfall" title="Why Huge Buffers Can Hurt Latency (Bufferbloat & Memory)">
                Enlarging <code>tcp_rmem</code>/<code>tcp_wmem</code> <em>max</em> is safe because Linux auto-tunes each
                socket upward only as throughput grows; however, setting a huge <em>default</em> (middle value) multiplies
                RAM across 100k idle connections. Likewise, setting <code>ethtool -G rx 4096</code> absorbs microbursts
                (preventing <code>rx_missed_errors</code>), but on ultra-low-latency trading servers operators often
                prefer <em>smaller</em> rings + <code>SO_BUSY_POLL</code> or kernel bypass so packets never sit queued.
              </Callout>
              <Callout kind="production" title="RSS, XPS, NUMA Locality & Disabling irqbalance">
                On multi-socket <strong>NUMA (Non-Uniform Memory Access)</strong> servers—where each CPU socket has its
                own local RAM and PCIe lanes—crossing the inter-socket link adds cache-coherency latency. Stop Linux&apos;s{' '}
                <strong><code>irqbalance</code></strong> daemon (which automatically migrates interrupts across cores) on
                latency-critical NICs, pin each RX queue IRQ (<code>/proc/irq/&lt;N&gt;/smp_affinity_list</code>) to a
                physical core on the NIC&apos;s local NUMA node, and configure <strong>XPS (Transmit Packet Steering</strong>,
                which maps each CPU core to its own dedicated NIC TX queue) so TX/RX buffers stay hot in L1/L2 cache!
              </Callout>
            </>
          ),
          terms: ['SO_BUSY_POLL', 'TCP_NODELAY', 'somaxconn', 'BDP Buffer Sizing', 'RSS / XPS / NUMA'],
          references: [
            {
              label: 'Packetization Layer Path MTU Discovery (PLPMTUD)',
              authors: 'M. Mathis & J. Heffner',
              venue: 'IETF RFC 4821',
              year: 2007,
            },
              {
                label: 'Systems Performance: Enterprise and the Cloud (2nd Edition)',
                authors: 'B. Gregg',
                venue: 'Addison-Wesley',
                year: 2020,
              },
          ],
        },
        {
          id: 'edge-sizing-and-bypass-matrix',
          title: 'Apply Tomorrow: Edge Sizing Formulas & Kernel-Bypass Matrix',
          subtitle:
            'Operational budgets for QUIC PQ flights, Linux socket/conntrack sizing, and XDP vs. AF_XDP vs. DPDK vs. OpenOnload',
          tag: 'Production Playbook',
          fragments: 2,
          takeaway:
            'Keep TLS/QUIC flight 1 (Leaf + Intermediate + ML-KEM) ≤ 3,600 B to avoid QUIC 3× amplification stalls, size host RAM/ports from BDP and churn, and pick the lowest-complexity bypass tier that hits your µs SLA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ padding: '0.58rem 0.82rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Edge &amp; Kernel Sizing Cheat Sheet
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <div>
                      <strong>QUIC Flight-1 PQ (Post-Quantum) Budget:</strong>{' '}
                      <code>Leaf + Intermediate + ML-KEM-768 (Module-Lattice Key Encapsulation) ≤ 3,600 B</code> (3 × 1,200 B Initial) to keep 1-RTT handshakes!
                    </div>
                    <div style={{ marginTop: '0.26rem' }}>
                      <strong>Host Buffers &amp; Tables:</strong>{' '}
                      <code>BDP = R × RTT</code> · <code>conntrack_RAM ≈ max × 320 B</code> ·{' '}
                      <code>TIME_WAIT_ports = churn × 60 s</code> · <code>Backlog = min(app, somaxconn)</code>.
                    </div>
                  </div>
                </div>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Hardware Offload Traps (ethtool)
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      • <code>ethtool -C eth0 rx-usecs 0</code> (kill 50–200 µs IRQ coalescing tail)<br />
                      • <code>ethtool -K eth0 lro off gro on</code> (NIC Large Receive Offload breaks XDP; Generic Receive Offload is kernel-safe)<br />
                      • <code>ethtool -L eth0 combined N</code> (align RSS queues to local NUMA cores)
                    </div>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.58rem 0.82rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                    Fast-Path &amp; Kernel-Bypass Decision Matrix
                  </div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                        <th style={{ padding: '0.24rem 0.4rem' }}>Technology</th>
                        <th style={{ padding: '0.24rem 0.4rem' }}>Kernel Stack</th>
                        <th style={{ padding: '0.24rem 0.4rem' }}>Latency / Rate</th>
                        <th style={{ padding: '0.24rem 0.4rem' }}>Best Production Fit</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--text-secondary)' }}>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.25rem 0.4rem' }}><strong>eBPF / XDP</strong></td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>NIC driver hook (in-kernel)</td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>20–40 Mpps/core</td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>L4 DSR (Direct Server Return) LB (Katran), DDoS XDP_DROP</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.25rem 0.4rem' }}><strong>AF_XDP</strong></td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>Hybrid (keeps Linux ARP/BGP)</td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>~2–4 µs</td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>Custom userspace UDP/QUIC + Linux mgmt</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.25rem 0.4rem' }}><strong>DPDK (VFIO)</strong></td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>Full bypass (100% CPU poll)</td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>~1.0–1.8 µs</td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>Telco 5G UPF (User Plane Function), NFV (Network Functions Virtualization)</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.25rem 0.4rem' }}><strong>OpenOnload / ef_vi</strong></td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>POSIX LD_PRELOAD / raw rings</td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>~1.0 µs</td>
                        <td style={{ padding: '0.25rem 0.4rem' }}>Financial HFT (High-Frequency Trading) feeds &amp; orders</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Use this sizing and bypass matrix as a quick production checklist before
                deploying edge proxies, Kubernetes nodes, or ultra-low-latency feeds.
              </p>
              <Callout kind="pitfall" title="Why NIC Offloads Break Forwarding & Latency SLAs">
                <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>Interrupt Coalescing (<code>ethtool -C eth0 rx-usecs</code>):</strong> Default
                    NIC settings delay raising RX interrupts by 50–200 µs to batch packets for bulk CPU
                    efficiency — destroying tail latency on financial feeds or microsecond RPCs unless
                    dialed down toward <code>0–10 µs</code> (or replaced with <code>SO_BUSY_POLL</code>).
                  </li>
                  <li>
                    <strong><code>lro off gro on</code> (Never Use NIC LRO on Routers/K8s/XDP):</strong>{' '}
                    Hardware <strong>LRO (Large Receive Offload)</strong> irreversibly merges packets and
                    scrambles TCP/VXLAN header boundaries inside NIC silicon — breaking XDP, IP forwarding,
                    and bridge checksums. Software <strong>GRO (Generic Receive Offload)</strong> batches
                    cleanly inside the kernel while retaining exact metadata so headers can be split back on
                    egress!
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'hft-ultra-low-latency-kernel-bypass',
          title: 'HFT & Ultra-Low-Latency Kernel Bypass (AF_XDP, DPDK & OpenOnload)',
          subtitle: 'Cutting wire-to-application latency from ~15 µs down to ~1–2 µs for exchange feeds',
          tag: 'Ultra-Low Latency',
          fragments: 2,
          takeaway:
            'When microseconds determine profit or loss (HFT market-data multicast & order execution), kernel bypass eliminates IRQs, ring0↔ring3 syscalls, sk_buff allocations, and copies by polling NIC DMA rings straight from isolated user-space cores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <KernelBypassHftSvg />
              <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                <Fragment index={1}>
                  <MetricChart
                    title="Wire-to-App One-Way Latency (10/25 GbE LAN)"
                    defaultScale="linear"
                    items={[
                      {
                        label: 'Standard Linux Socket',
                        sublabel: 'IRQ + SoftIRQ + sk_buff + epoll/recv',
                        value: 15,
                        displayValue: '~12 – 20 µs',
                        tone: 'danger',
                      },
                      {
                        label: 'Linux + SO_BUSY_POLL',
                        sublabel: 'Skips IRQ wakeup; still uses kernel stack',
                        value: 7.5,
                        displayValue: '~6 – 9 µs',
                        tone: 'warn',
                      },
                      {
                        label: 'AF_XDP (Zero-Copy UMEM)',
                        sublabel: 'eBPF steers DMA ring straight to user space',
                        value: 3.0,
                        displayValue: '~2 – 4 µs',
                        tone: 'accent',
                      },
                      {
                        label: 'DPDK / Solarflare OpenOnload',
                        sublabel: '100% user-space poll-mode driver (ef_vi)',
                        value: 1.4,
                        displayValue: '~1.0 – 1.8 µs',
                        tone: 'ok',
                      },
                    ]}
                    footnote="Tuned Xeon/EPYC hosts with cut-through L1/L2 switches."
                  />
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', padding: '0.55rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: 0 }}>
                      Choosing Between AF_XDP, DPDK &amp; OpenOnload
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <div style={{ marginBottom: '0.28rem' }}>
                        <strong>AF_XDP (Linux native):</strong> Keeps standard NIC drivers &amp; Linux control plane
                        (ARP/BGP/SSH work!) while steering selected flows via eBPF zero-copy into shared user/kernel{' '}
                        <code>UMEM</code> rings.
                      </div>
                      <div style={{ marginBottom: '0.28rem' }}>
                        <strong>DPDK (Poll Mode Drivers):</strong> Detaches the NIC from Linux into user space via{' '}
                        <code>VFIO</code>; isolated cores spin at 100% CPU polling hugepage DMA rings (zero syscalls).
                      </div>
                      <div>
                        <strong>Solarflare / AMD OpenOnload &amp; <code>ef_vi</code>:</strong> Financial HFT standard—intercepts
                        POSIX sockets via <code>LD_PRELOAD</code> (OpenOnload) or raw Ethernet rings (<code>ef_vi</code>)
                        for ~1 µs tick-to-trade pipelines.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <div
                className="lab-banner"
                style={{ fontSize: '0.72rem', padding: '0.34rem 0.6rem', gap: '0.65rem', flexWrap: 'wrap', lineHeight: 1.38 }}
              >
                <span><strong className="mono" style={{ color: 'var(--accent)' }}>UMEM:</strong> zero-copy DMA memory pool</span>
                <span><strong className="mono" style={{ color: 'var(--accent)' }}>VFIO:</strong> safe userspace PCIe driver API</span>
                <span><strong className="mono" style={{ color: 'var(--accent)' }}>isolcpus / nohz_full:</strong> boot flags removing OS ticks from cores</span>
                <span><strong className="mono" style={{ color: 'var(--accent)' }}>LD_PRELOAD:</strong> swaps POSIX socket calls into user-space stack</span>
                <span><strong className="mono" style={{ color: 'var(--accent)' }}>HugePages / C-states:</strong> 2M/1G pages (0 TLB — Translation Lookaside Buffer address-cache miss) + no CPU sleep</span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In High-Frequency Trading (HFT), financial exchanges broadcast order-book updates over low-latency{' '}
                <strong>UDP multicast</strong> (e.g., CME MDP 3.0, Nasdaq ITCH) across cut-through L1/L2 switches inside
                the exchange colocation datacenter. On a standard Linux TCP/UDP socket, the packet crosses the fiber in
                &lt;200 nanoseconds—yet spends <strong>12–20 microseconds</strong> waking a sleeping CPU via hardware IRQ,
                allocating an <code>sk_buff</code>, walking Netfilter/IP/UDP hooks, copying across the kernel↔user
                privilege boundary (<code>ring0 ↔ ring3</code>), and waiting for the OS scheduler.
              </p>
              <Callout kind="production" title="The Complete HFT Host Isolation Checklist">
                Kernel bypass alone fails if Linux interrupts your polling thread for 50 µs of housekeeping! Production
                HFT hosts combine <code>ef_vi</code>/DPDK with OS isolation:
                <ul>
                  <li>
                    <strong><code>isolcpus</code> + <code>nohz_full</code> + <code>rcu_nocbs</code>:</strong> Kernel boot
                    parameters removing scheduler tasks, periodic timer ticks, and RCU (Read-Copy-Update) callbacks from
                    dedicated trading cores.
                  </li>
                  <li>
                    <strong><code>/dev/cpu_dma_latency = 0</code>:</strong> Disables CPU power-saving sleep states
                    (<strong>C-states</strong>) so cores never pay 10–100 µs wakeup penalties.
                  </li>
                  <li>
                    <strong>Static 2 MiB / 1 GiB HugePages + <code>mlockall()</code>:</strong> Pin all process memory in
                    RAM so zero page faults or TLB misses ever occur on the hot path, paired with hardware{' '}
                    <strong>PTP</strong> NIC timestamping (next slide!).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Kernel Bypass', 'AF_XDP', 'DPDK', 'Solarflare OpenOnload', 'ef_vi'],
          references: [
            {
              label: 'The eXpress Data Path: Fast Programmable Packet Processing in the Operating System Kernel',
              authors: 'T. Høiland-Jørgensen et al.',
              venue: 'ACM CoNEXT',
              year: 2018,
            },
          ],
        },
        {
          id: 'precision-network-time-ntp-ptp',
          title: 'Precision Network Time: NTP / Chrony vs. PTP (IEEE 1588) Hardware Timestamping',
          subtitle: 'Why software clocks jitter by milliseconds—and how NIC PHY timestamping hits sub-microsecond sync',
          tag: 'Precision Time',
          fragments: 3,
          takeaway:
            'NTP/Chrony timestamps packets after OS IRQ/SoftIRQ jitter (~100 µs–5 ms); PTP (IEEE 1588v2) stamps Ethernet frames directly in NIC PHY hardware plus transparent switches to achieve ~50 ns–1 µs sync for HFT, 5G RAN, and Spanner TrueTime.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PrecisionTimeSyncSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. HFT &amp; Regulatory Compliance
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      EU <strong>MiFID II</strong> (<em>Markets in Financial Instruments Directive II</em>) mandates ≤100 µs
                      UTC traceability (versus <strong>NTP</strong> — Network Time Protocol at ~100 µs–5 ms).{' '}
                      <strong>PTP</strong> (<em>Precision Time Protocol, IEEE 1588</em>) NIC <strong>PHY</strong>{' '}
                      (<em>Physical-layer transceiver chip</em>) timestamps (<code>SO_TIMESTAMPING</code>) record exact
                      wire arrival in nanoseconds!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. 5G RAN &amp; O-RAN (Open Radio Access Network)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      5G Time-Division Duplexing (TDD) cell towers must align uplink/downlink radio frames within{' '}
                      <strong>±1.5 µs</strong> (ITU-T G.8275.1 PTP profile)—otherwise neighboring base stations jam each
                      other&apos;s spectrum!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Distributed Systems (TrueTime)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Google Spanner&apos;s <strong>TrueTime</strong> (GPS + atomic clocks) and AWS Time Sync (hardware
                      PTP) expose a tight uncertainty bound <code>[earliest, latest]</code> (±ε)—shrinking commit-wait
                      latency for globally linearizable transactions!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every network clock protocol estimates offset <code>θ</code> from 4 timestamps (<code>t₁</code> send,{' '}
                <code>t₂</code> server RX, <code>t₃</code> server TX, <code>t₄</code> client RX) assuming symmetric
                forward/reverse delay: <code>offset = ((t₂ − t₁) + (t₃ − t₄)) / 2</code>. Two error sources limit classic{' '}
                <strong>NTP / Chrony</strong> (RFC 5905) to ~100 µs–5 ms: (1) asymmetric switch queueing along the
                path, and (2) unpredictable Linux DMA/IRQ/SoftIRQ latency between the wire and user space.
              </p>
              <p>
                <strong>PTP (Precision Time Protocol, IEEE 1588v2 / 1588-2019)</strong> removes both error sources in
                silicon: every PTP-aware NIC embeds a <strong>PTP Hardware Clock (PHC)</strong> that timestamps packets
                the exact nanosecond they cross the physical transceiver (<strong>PHY</strong>), while{' '}
                <strong>Transparent Clock (TC)</strong> and <strong>Boundary Clock (BC)</strong> switches measure exact
                per-switch residence time and add it to the PTP correction field. Linux&apos;s <code>ptp4l</code> syncs
                the NIC PHC to the GPS/atomic Grandmaster, and <code>phc2sys</code> disciplines the OS clock to within
                tens of nanoseconds!
              </p>
              <Callout kind="invariant" title="Tighter Clock Uncertainty ε = Faster Distributed Consensus">
                In distributed databases like Google Spanner, commit-wait sleeps for <code>2ε</code> to guarantee external
                consistency. Upgrading fleet time sync from NTP (<code>ε ≈ 5 ms</code>) to GPS/PTP hardware clocks (
                <code>ε &lt; 100 µs</code>—or AWS/Meta sub-microsecond PTP) cuts global transaction commit latency directly!
              </Callout>
            </>
          ),
          terms: ['PTP (IEEE 1588) vs. NTP/Chrony', 'Hardware PHY Timestamping', 'PTP Hardware Clock (PHC)', 'TrueTime'],
          references: [
            {
              label: 'IEEE Standard for a Precision Clock Synchronization Protocol for Networked Measurement and Control Systems',
              authors: 'IEEE 1588-2019 (PTPv2.1)',
              venue: 'IEEE Standards Association',
              year: 2019,
            },
            {
              label: 'Network Time Protocol Version 4 (NTPv4)',
              authors: 'D. Mills, J. Martin, J. Burbank & W. Kasch',
              venue: 'IETF RFC 5905',
              year: 2010,
            },
            {
              label: 'Spanner: Google\'s Globally-Distributed Database (TrueTime)',
              authors: 'J. C. Corbett et al.',
              venue: 'USENIX OSDI',
              year: 2012,
            },
          ],
        },
      ],
    },
    {
      id: 'debugging-synthesis-and-internet-outages',
      number: '9.2.3',
      title: 'End-to-End Debugging Synthesis & Iconic Internet Outage Postmortems',
      depth: 'sota',
      summary:
        'A unified 30-second debugging decision tree spanning Chapters 1–9, forensic postmortems of iconic BGP/DDoS Internet outages (Meta, Cloudflare, Rogers, Optus, Mirai/Dyn, Verizon/DQE/Allegheny), and a full-stack synthesis check bridging into Chapter 10.',
      prerequisites: [
        'Sections 9.1.1–9.2.2',
        'Chapters 1–8 (BGP, DNS, Anycast, Clos fabrics, TCP/UDP, SDN)',
      ],
      terms: [
        'Network Debugging Decision Tree',
        'Static Stability',
        'Out-of-Band Recovery',
        'BGP Route Leak',
        'Multi-Provider DNS',
        'IRR Customer-Cone',
      ],
      slides: [
        {
          id: 'staff-network-debugging-decision-tree',
          title: 'End-to-End Staff Network Debugging Decision Tree',
          subtitle: 'A unified 30-second synthesis spanning Chapters 1–9 of Computer Networks',
          tag: 'Ch. 1–9 Synthesis',
          fragments: 2,
          takeaway:
            'Every production network mystery yields rapidly to disciplined layering: classify symptom → run the 30-second telemetry command → prove the exact dropping or throttling layer before changing a single knob.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DecisionTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.79rem', padding: '0.45rem 0.65rem' }}>
                    <div>
                      <strong>Staff Golden Rule #1 — Prove Before Tuning:</strong> Never blindly raise buffers or blame
                      &ldquo;the network.&rdquo; Use <code>ss -ti</code>, <code>nstat</code>, <code>ethtool -S</code>, or{' '}
                      <code>pwru</code> to produce a concrete counter or wire timestamp proving <em>which layer</em> failed.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="lab-banner" style={{ fontSize: '0.79rem', padding: '0.45rem 0.65rem' }}>
                    <div>
                      <strong>Staff Golden Rule #2 — Think Across Layers (→ Next: Ch. 10):</strong> Mastered L1–L7 host &amp;
                      fabric forensics across <strong>Chapters 1–9</strong>; next in <strong>Chapter 10</strong> we extend
                      these tools to <strong>RPC, WebRTC, CDN Edge &amp; 5G/LEO/SRv6</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This decision tree ties together every abstraction built across <strong>Chapters 1 through 9</strong>:
              </p>
              <ul>
                <li>
                  <strong>L1/L2 (Ch. 1–2):</strong> Link errors, CRC/FCS failures, NIC DMA rings (<code>ethtool -S</code>,{' '}
                  <code>ip -s link</code>).
                </li>
                <li>
                  <strong>L3 Routing &amp; MTU (Ch. 3):</strong> LPM routes, asymmetric BGP, PMTUD blackholes (
                  <code>ip route get</code>, bidirectional <code>mtr</code>, <code>tcpdump</code> DF checks).
                </li>
                <li>
                  <strong>L4 Transport &amp; CC (Ch. 4–5):</strong> Listen backlog, <code>TIME_WAIT</code>/ephemeral port
                  exhaustion, Nagle+Delayed ACK, <code>cwnd</code>/<code>rwnd</code>/BDP limits (<code>ss -lnt</code>,{' '}
                  <code>ss -ti</code>, <code>nstat</code>).
                </li>
                <li>
                  <strong>L7, Fabric, SDN &amp; Security (Ch. 6–9):</strong> DNS/TLS/QUIC HoL, ECMP elephant collisions,
                  VXLAN overhead, OpenFlow/P4 programmable pipelines, <code>nf_conntrack</code> exhaustion, XDP DDoS scrubbing, SPIFFE mTLS, and PTP clock sync.
                </li>
                <li>
                  <strong>Forward Handoff → Chapter 10 (<code>RPC, WebRTC, CDN Edge &amp; 5G/LEO/SRv6</code>):</strong>{' '}
                  Apply these exact observability and transport invariants to gRPC/Protobuf, WebRTC ICE/TURN/SRTP,
                  global CDN edge architectures, 5G core &amp; LEO satellite routing, and SRv6 traffic engineering!
                </li>
              </ul>
            </>
          ),
          terms: ['Network Debugging Decision Tree', 'Cross-Layer Forensics'],
        },
        {
          id: 'outage-postmortems-control-plane-bgp',
          title: 'Famous Internet Outage Postmortems (1/2): BGP Control-Plane Failures',
          subtitle: 'Facebook / Meta (Oct 2021) & Cloudflare (June 2022) — plus Rogers (2022) & Optus (2023) national blackouts',
          tag: 'Outage Forensics',
          fragments: 2,
          takeaway:
            'Automation that touches BGP can erase a global or national network in seconds: enforce Static Stability, Out-of-Band (OOB) recovery planes, progressive canaries, and route-withdrawal circuit breakers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetaCloudflareOutageSvg />
              <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.3rem' }}>
                      Facebook / Meta (Oct 4, 2021 — ~6 Hours)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <div><strong>• Trigger:</strong> Backbone maintenance command severed inter-DC links; health watchdog auto-withdrew all authoritative DNS BGP routes.</div>
                      <div><strong>• Blast Radius:</strong> Global blackout of Facebook/Instagram/WhatsApp + circular self-lockout (internal VPN, admin tools &amp; physical door badges relied on the same DNS!).</div>
                      <div><strong>• Invariant Fix:</strong> <strong>Out-of-Band (OOB)</strong> recovery plane sharing zero fate + <strong>Static Stability</strong> (data plane keeps serving when control plane fails).</div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.3rem' }}>
                      Cloudflare (June 21, 2022 — 67 Minutes)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <div><strong>• Trigger:</strong> BGP policy refactor across 19 major <strong>Clos PoPs</strong> (Leaf-Spine Points of Presence) placed a catch-all <code>reject</code> term ahead of prefix announcements.</div>
                      <div><strong>• Blast Radius:</strong> Simultaneous global withdrawal of Anycast prefixes across 19 Tier-1 datacenters (~50% of HTTP traffic blackholed).</div>
                      <div><strong>• Invariant Fix:</strong> Progressive canary PoP rollouts + automated <strong>withdraw circuit breakers</strong> halting any push dropping &gt;X% of active prefixes.</div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.75rem', padding: '0.38rem 0.65rem' }}>
                <div>
                  <strong>National Telecom Parallels — Rogers (July 2022, Canada · 19 hrs) &amp; Optus (Nov 2023, Australia · 14 hrs):</strong>{' '}
                  Rogers deleted core distribution routing filters during maintenance, flooding &amp; crashing core routers
                  (taking down Interac &amp; 911); Optus hit cascading <code>max-prefix</code> safety disconnects across 90+{' '}
                  <strong>PE (Provider Edge)</strong> routers after an upstream peering route surge!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Some of the largest network outages of the 2020s were not external cyberattacks—they were{' '}
                <strong>self-inflicted BGP control-plane cascades</strong> amplified by automation:
              </p>
              <ul>
                <li>
                  <strong>Meta (October 4, 2021):</strong> Meta&apos;s authoritative DNS PoPs withdrew BGP prefixes whenever
                  they lost backbone reachability. When a maintenance command severed backbone connectivity globally,{' '}
                  <em>every</em> DNS PoP withdrew simultaneously—locking engineers out of their own remote consoles and
                  badge systems for ~6 hours.
                </li>
                <li>
                  <strong>Cloudflare (June 21, 2022):</strong> A subtle BGP prefix-list ordering bug evaluated a{' '}
                  <code>reject</code> term before announcement rules across 19 of Cloudflare&apos;s largest Clos PoPs at
                  once, blackholing ~50% of traffic for 67 minutes.
                </li>
              </ul>
              <Callout kind="production" title="National BGP Blackouts: Rogers (2022) & Optus (2023)">
                <ul>
                  <li>
                    <strong>Rogers Communications (July 8, 2022 — Canada, ~19 hours):</strong> A core network maintenance
                    change deleted a routing filter on distribution routers, flooding core BGP tables beyond router capacity
                    and crashing both wireline and wireless service—disrupting national Interac payments and 911 calls.
                  </li>
                  <li>
                    <strong>Optus (November 8, 2023 — Australia, ~14 hours):</strong> Following a routine software upgrade
                    at upstream international peering (Singtel STiX), a surge of BGP routing updates exceeded pre-set safety
                    thresholds on ~90 Optus PE routers simultaneously—causing them to auto-disconnect to protect themselves
                    and requiring physical visits to restore remote sites (another classic OOB recovery lesson!).
                  </li>
                </ul>
              </Callout>
              <Callout kind="invariant" title="Static Stability & Out-of-Band Management Planes">
                <strong>Static Stability</strong> means a system keeps operating in its last-known-good data-plane state
                even when its control plane fails or becomes unreachable. Never build a watchdog that can withdraw 100% of
                your global BGP footprint at once, and always keep an independent <strong>Out-of-Band (OOB)</strong>{' '}
                recovery plane (separate carrier/cellular path, hard-coded IPs, local break-glass credentials) that shares
                zero fate with the production fabric it repairs.
              </Callout>
            </>
          ),
          terms: ['Out-of-Band Recovery', 'Static Stability', 'Control-Plane Blast Radius', 'Rogers 2022 / Optus 2023'],
          references: [
            {
              label: 'More Details About the October 4 Outage',
              authors: 'S. Janardhan',
              venue: 'Meta Engineering Blog',
              year: 2021,
            },
            {
              label: 'Cloudflare Outage on June 21, 2022',
              authors: 'T. Strickx & J. Hartman',
              venue: 'Cloudflare Blog',
              year: 2022,
            },
          ],
        },
        {
          id: 'outage-postmortems-external-ddos-route-leak',
          title: 'Famous Internet Outage Postmortems (2/2): Global DDoS & Tier-1 BGP Leaks',
          subtitle: 'Mirai / Dyn DNS (Oct 2016) & Verizon / DQE / Allegheny BGP Route Leak (June 2019)',
          tag: 'Outage Forensics',
          fragments: 2,
          takeaway:
            'External Internet threats exploit concentration and missing trust checks: defeat DNS DDoS with multi-provider Anycast DNS (Mirai/Dyn 2016) and block BGP route leaks with max-prefix limits, IRR customer-cone filters, and RPKI ROV (Verizon 2019).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MiraiVerizonOutageSvg />
              <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.3rem' }}>
                      Mirai Botnet / Dyn DNS (Oct 21, 2016)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <div><strong>• Trigger:</strong> 100,000+ IoT cameras/DVRs hijacked via default Telnet passwords flooded Dyn authoritative DNS (*media cited ~1.2 Tbps; USENIX &apos;17 confirmed ~620 Gbps–1 Tbps peaks on Krebs/OVH; Dyn did not confirm exact Tbps).</div>
                      <div><strong>• Blast Radius:</strong> US-East DNS resolution collapsed for GitHub, Twitter, Netflix, Reddit &amp; Spotify while their origins stayed 100% healthy.</div>
                      <div><strong>• Invariant Fix:</strong> Multi-provider authoritative DNS + high-headroom BGP Anycast + XDP scrubbing.</div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.3rem' }}>
                      Verizon / DQE / Allegheny BGP Leak (June 24, 2019)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <div><strong>• Trigger:</strong> Regional ISP <strong>DQE Communications (AS33154)</strong> leaked optimizer-synthesized <code>/24</code>s through customer <strong>Allegheny Technologies (AS396531)</strong> to Tier-1 <strong>Verizon (AS701)</strong>.</div>
                      <div><strong>• Blast Radius:</strong> Missing BGP filters let Verizon announce the more-specific <code>/24</code>s globally—Longest-Prefix Match hijacked Cloudflare &amp; major web traffic for ~2 hours!</div>
                      <div><strong>• Invariant Fix:</strong> Enforce <strong>IRR customer-cone</strong> prefix filters (authorized AS/customer registry), <code>max-prefix</code> caps, and <strong>RPKI ROV</strong> (Resource Public Key Infrastructure Route Origin Validation).</div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whereas Meta (2021) and Cloudflare (2022) were internal control-plane bugs, these two landmark outages reveal
                how <strong>external Internet architecture gaps</strong>—single-provider DNS bottlenecks and unfiltered
                BGP trust—can blackhole huge fractions of the global web:
              </p>
              <ul>
                <li>
                  <strong>Mirai Botnet / Dyn DNS (October 21, 2016):</strong> The Mirai malware scanned IPv4 for IoT
                  devices shipping with ~60 hardcoded factory Telnet passwords, assembling 100,000+ infected endpoints
                  (Antonakakis et al., USENIX Security 2017). Note on traffic volume: early media reports estimated up to
                  ~1.2 Tbps at Dyn, though Dyn never officially confirmed that figure (USENIX Security 2017 documented
                  confirmed Mirai peaks of ~620 Gbps against KrebsOnSecurity and ~1 Tbps against OVH). Compounded by
                  recursive resolver retry storms, the TCP/UDP DNS flood severed resolution across US East even though
                  target websites&apos; origin servers were completely healthy.
                </li>
                <li>
                  <strong>Verizon / DQE / Allegheny Technologies BGP Route Leak (June 24, 2019):</strong> Regional
                  Pennsylvania ISP <strong>DQE Communications (AS33154)</strong> ran a Noction BGP route optimizer that
                  internally split routes into more-specific <code>/24</code> prefixes for traffic engineering. Due to a
                  configuration error, those internal <code>/24</code>s leaked through customer{' '}
                  <strong>Allegheny Technologies (AS396531)</strong> straight into Tier-1 transit provider{' '}
                  <strong>Verizon (AS701)</strong>. Because Verizon did not enforce <strong>IRR customer-cone</strong>{' '}
                  prefix filters (Internet Routing Registry lists of prefixes a customer AS and its downstream customers are
                  authorized to announce), <code>max-prefix</code> thresholds, or <strong>RPKI ROV</strong> (cryptographic
                  Route Origin Authorizations letting routers reject hijacked BGP prefixes), AS701 propagated the leaked{' '}
                  <code>/24</code>s globally—and Longest-Prefix Match sucked Cloudflare&apos;s and other networks&apos; traffic
                  into a tiny regional pipe for ~2 hours!
                </li>
              </ul>
              <Callout kind="production" title="Cross-Chapter Synthesis: Every Outage Maps to a Fundamental Mechanism">
                Notice how all iconic outages reduce directly to principles mastered across Chapters 1–9: BGP
                Longest-Prefix Match &amp; RPKI ROV (Chapter 3), Authoritative DNS &amp; Anycast (Chapter 6), Clos
                control-plane hygiene (Chapter 7), SDN static stability (Chapter 8), and XDP DDoS scrubbing (Chapter 9).
              </Callout>
            </>
          ),
          terms: ['Mirai Botnet / Dyn', 'Multi-Provider DNS', 'BGP Route Leak', 'IRR Customer-Cone', 'max-prefix'],
          references: [
            {
              label: 'Understanding the Mirai Botnet',
              authors: 'M. Antonakakis, T. April, M. Bailey, et al.',
              venue: 'USENIX Security Symposium',
              year: 2017,
            },
            {
              label: 'How Verizon and a BGP Optimizer Knocked Large Parts of the Internet Offline Today',
              authors: 'T. Strickx',
              venue: 'Cloudflare Blog',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-capstone-forensics-hft',
          title: 'Synthesis Retrieval Check — Production Outage & Latency Architecture',
          subtitle: 'Predict → Observe → Explain (Chapters 1–9 Full-Stack Synthesis)',
          tag: 'Check 9.2.3',
          visual: (
            <CheckQuestion
              scenario="A high-throughput Kubernetes API gateway behind a WireGuard site-to-site tunnel suffers two simultaneous issues: (1) p99 latency on 4 KB JSON responses spikes to 30 s timeouts while 100 B healthchecks pass in 2 ms, and (2) during a 15 Mpps UDP flood against port 51820, `ksoftirqd` hits 100% CPU even after adding `iptables -A INPUT -p udp --dport 51820 -j DROP`."
              prompt="Which combined remediation directly fixes BOTH root causes from first principles?"
              options={[
                {
                  id: 'a',
                  label: 'Clamp TCP MSS / enable tcp_mtu_probing=1 + move UDP flood drops to eBPF XDP_DROP',
                  detail: 'Fixes the WireGuard-encapsulation PMTUD blackhole AND drops flood packets in the NIC RX ring before sk_buff allocation.',
                },
                {
                  id: 'b',
                  label: 'Enable TCP_NODELAY on the API gateway + raise net.core.somaxconn backlog to 4096',
                  detail: 'Eliminates delayed ACKs and accept-queue overflows.',
                },
                {
                  id: 'c',
                  label: 'Increase net.netfilter.nf_conntrack_max to 1M + switch congestion control to BBR',
                  detail: 'Gives iptables more room to track flood packets.',
                },
                {
                  id: 'd',
                  label: 'Disable WireGuard Cookie Replies + expand the NIC RX ring size with ethtool -G',
                  detail: 'Allows WireGuard to process more handshakes without cookies.',
                },
              ]}
              correctId="a"
              explanation="(1) 100 B healthchecks passing while 4 KB responses hang over a WireGuard tunnel (overhead 60–80 B shrinking MTU to ~1420 B) is the signature of a PMTUD blackhole—fixed by permitting ICMP Type 3 Code 4 / ICMPv6 Type 2, clamping SYN MSS to PMTU, and enabling RFC 4821 `tcp_mtu_probing=1`. (2) A 15 Mpps UDP flood saturates ksoftirqd under iptables because `sk_buff` is allocated before Netfilter runs; an eBPF `XDP_DROP` program drops malicious packets inside the NIC RX driver ring at 20–40 Mpps/core before any kernel memory allocation."
            />
          ),
          notes: (
            <>
              <p>
                Two textbook forensics signatures separate this incident cleanly from distractors like{' '}
                <code>TCP_NODELAY</code> (which causes an exact 40 ms floor on small writes, not 30 s hangs on 4 KB
                payloads) or <code>nf_conntrack_max</code> (raising table capacity only gives Netfilter more entries to
                allocate, still melting <code>ksoftirqd</code> at 15 Mpps!).
              </p>
              <p>
                First, WireGuard&apos;s outer IP/UDP/ChaCha20 headers consume 60–80 bytes, shrinking path MTU to ~1420 B:
                100 B healthchecks fit under 1420 B, while 4 KB responses split into full-sized segments that blackhole if
                ICMP Fragmentation Needed is dropped—solved by clamping SYN MSS and enabling <code>tcp_mtu_probing=1</code>.
                Second, at 15 Mpps, <code>iptables -j DROP</code> runs <em>after</em> <code>sk_buff</code> allocation,
                whereas <code>XDP_DROP</code> drops forged UDP frames inside the NIC DMA ring before kernel memory is
                touched. Next up: <strong>Chapter 10 — RPC, WebRTC, CDN Edge &amp; 5G/LEO/SRv6</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
