import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { KernelNetStackLab } from './labs/KernelNetStackLab';

function SocketListenQueuesVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
      {/* SVG: TCP 3-Way Handshake Flowing Through SYN Queue -> Accept Queue -> accept4() + struct socket vs struct sock */}
      <div className="panel-box" style={{ padding: '0.48rem 0.65rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.28rem',
          }}
        >
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            TCP 3-Way Handshake → Two Kernel Listen Queues → <code>accept4()</code>
          </div>
          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            struct socket (VFS/FD) ↔ struct sock (TCP queues &amp; state)
          </span>
        </div>
        <svg viewBox="0 0 860 122" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <marker id="net-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
            <marker id="net-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
            </marker>
            <marker id="net-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
          </defs>

          {/* Client */}
          <rect x="8" y="16" width="112" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="64" y="38" textAnchor="middle" fill="var(--accent)" fontSize="9.8" fontWeight="700" fontFamily="monospace">Client</text>
          <text x="64" y="57" textAnchor="middle" fill="var(--text)" fontSize="8.3" fontFamily="monospace">① SYN</text>
          <text x="64" y="73" textAnchor="middle" fill="var(--text-muted)" fontSize="8.3" fontFamily="monospace">② ← SYN-ACK</text>
          <text x="64" y="89" textAnchor="middle" fill="var(--ok)" fontSize="8.3" fontFamily="monospace">③ Final ACK</text>

          {/* SYN -> SYN Queue */}
          <path d="M 120 42 L 182 42" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#net-arr-warn)" />
          <text x="151" y="35" textAnchor="middle" fill="var(--warn)" fontSize="8" fontWeight="700" fontFamily="monospace">① SYN</text>

          {/* SYN Queue */}
          <rect x="186" y="10" width="190" height="102" rx="6" fill="color-mix(in srgb, var(--warn) 12%, var(--bg-subtle))" stroke="var(--warn)" strokeWidth="1.5" />
          <text x="281" y="28" textAnchor="middle" fill="var(--warn)" fontSize="9.6" fontWeight="700" fontFamily="monospace">1. SYN Queue (SYN_RECV)</text>
          <text x="281" y="45" textAnchor="middle" fill="var(--text)" fontSize="8.3" fontFamily="monospace">Compact request_sock (~256B)</text>
          <text x="281" y="61" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.1">Cap: tcp_max_syn_backlog</text>
          <rect x="198" y="71" width="166" height="31" rx="3" fill="var(--bg-subtle)" stroke="var(--warn)" />
          <text x="281" y="85" textAnchor="middle" fill="var(--text-muted)" fontSize="7.9" fontFamily="monospace">Flood defense: tcp_syncookies</text>
          <text x="281" y="97" textAnchor="middle" fill="var(--text-muted)" fontSize="7.8">② Replies SYN-ACK to client</text>

          {/* ACK promotes to Accept Queue */}
          <path d="M 376 58 L 434 58" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#net-arr-ok)" />
          <text x="405" y="49" textAnchor="middle" fill="var(--ok)" fontSize="8" fontWeight="700" fontFamily="monospace">③ ACK</text>
          <text x="405" y="70" textAnchor="middle" fill="var(--text-muted)" fontSize="7.4">promote</text>

          {/* Accept Queue */}
          <rect x="438" y="10" width="210" height="102" rx="6" fill="color-mix(in srgb, var(--danger) 11%, var(--bg-subtle))" stroke="var(--danger)" strokeWidth="1.5" />
          <text x="543" y="28" textAnchor="middle" fill="var(--danger)" fontSize="9.6" fontWeight="700" fontFamily="monospace">2. Accept Queue (ESTABLISHED)</text>
          <text x="543" y="45" textAnchor="middle" fill="var(--text)" fontSize="8.3" fontFamily="monospace">Full struct sock (icsk_accept_queue)</text>
          <text x="543" y="61" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.1">Cap: min(backlog, somaxconn)</text>
          <rect x="450" y="71" width="186" height="31" rx="3" fill="var(--bg-subtle)" stroke="var(--danger)" />
          <text x="543" y="85" textAnchor="middle" fill="var(--danger)" fontSize="7.9" fontWeight="700" fontFamily="monospace">Full → silently drops ACK!</text>
          <text x="543" y="97" textAnchor="middle" fill="var(--text-muted)" fontSize="7.7">ListenOverflows++ · 1s/3s/7s retry</text>

          {/* accept4() to Userspace */}
          <path d="M 648 58 L 696 58" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#net-arr-acc)" />
          <text x="672" y="49" textAnchor="middle" fill="var(--accent)" fontSize="7.8" fontWeight="700" fontFamily="monospace">dequeue</text>

          {/* Userspace accept4() */}
          <rect x="700" y="16" width="152" height="90" rx="6" fill="color-mix(in srgb, var(--ok) 12%, var(--bg-subtle))" stroke="var(--ok)" strokeWidth="1.5" />
          <text x="776" y="36" textAnchor="middle" fill="var(--ok)" fontSize="9.6" fontWeight="700" fontFamily="monospace">Server accept4()</text>
          <text x="776" y="54" textAnchor="middle" fill="var(--text)" fontSize="8.2" fontFamily="monospace">SOCK_NONBLOCK</text>
          <text x="776" y="67" textAnchor="middle" fill="var(--text)" fontSize="8.2" fontFamily="monospace">| SOCK_CLOEXEC</text>
          <text x="776" y="86" textAnchor="middle" fill="var(--text-secondary)" fontSize="8">Binds new struct socket</text>
          <text x="776" y="98" textAnchor="middle" fill="var(--text-secondary)" fontSize="8">+ FD in 1 atomic syscall</text>
        </svg>
      </div>

      {/* Two Kernel Listen Queues + struct socket vs struct sock */}
      <div className="lab-grid-2">
        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">
              BSD Lifecycle &amp; <code>struct socket</code> vs. <code>struct sock</code>
            </div>
            <div className="kv-list" style={{ fontSize: '0.76rem' }}>
              <div>
                <strong>Lifecycle:</strong> <code>socket()</code> → <code>bind()</code> (claims IP:port bucket) →{' '}
                <code>listen(fd, backlog)</code> → <code>accept4()</code>.
              </div>
              <div>
                <strong><code>struct socket</code> (BSD/VFS Layer):</strong> Protocol-agnostic inode/FD wrapper exposed to
                userspace syscalls (<code>read</code>, <code>poll</code>, <code>close</code>).
              </div>
              <div>
                <strong><code>struct sock</code> (Network/TCP Layer):</strong> Heavy protocol control block holding TCP
                state, SYN/Accept queues, <code>sk_receive_queue</code>, <code>tcp_rmem/wmem</code>, and timers.
              </div>
            </div>
          </div>
        </Fragment>

        <Fragment index={2}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
            <div className="panel-box-title">
              Inspecting &amp; Preventing Silent Queue Overflows
            </div>
            <div className="kv-list" style={{ fontSize: '0.76rem' }}>
              <div>
                <strong>Live Inspection:</strong> <code>ss -lnt</code> prints Accept Queue depth (<code>Recv-Q</code>)
                vs. <code>min(backlog, somaxconn)</code> (<code>Send-Q</code>); <code>ss -tin</code> exposes live{' '}
                <code>cwnd</code>, <code>rtt</code>, <code>retrans</code>, and <code>notsent</code>;{' '}
                <code>pwru</code> / <code>dropwatch</code> / <code>skb:kfree_skb</code> trace exact kernel packet drops.
              </div>
              <div>
                <strong>Silent Overflow Cliff:</strong> With default <code>tcp_abort_on_overflow=0</code>, Linux drops
                the final <code>ACK</code>, bumps <code>TcpExtListenOverflows</code>, and retransmits <code>SYN-ACK</code>{' '}
                at <strong>1s → 3s → 7s</strong> while the client thinks the socket is open!
              </div>
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function ReuseAndTimeWaitVisual() {
  return (
    <div className="lab-grid-2">
      <Fragment index={0}>
        <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
          <div className="panel-box-title">
            <code>SO_REUSEADDR</code> vs. <code>SO_REUSEPORT</code> (Multi-Core Scaling)
          </div>
          <div className="kv-list" style={{ fontSize: '0.78rem' }}>
            <div>
              <strong><code>SO_REUSEADDR</code> (Restart Safety):</strong> Lets a restarting daemon{' '}
              <code>bind()</code> a port even if old connections linger in <code>TIME_WAIT</code>. Still uses a{' '}
              <strong>single listening socket</strong> and single accept queue lock.
            </div>
            <div>
              <strong><code>SO_REUSEPORT</code> (Linux 3.9+ Sharding):</strong> Allows N worker processes/threads (same
              EUID) to each <code>bind()</code> + <code>listen()</code> on the <em>exact same</em> <code>:443</code>{' '}
              port! The kernel hashes the 4-tuple to distribute incoming SYNs across N independent accept queues —
              eliminating cross-core accept-lock contention in <strong>NGINX, Envoy, &amp; HAProxy</strong>.
            </div>
            <div>
              <strong>eBPF Steering (<code>SO_ATTACH_REUSEPORT_EBPF</code>):</strong> Overrides default 4-tuple hash
              with custom eBPF logic — e.g., routing QUIC packets by Connection ID or pinning connections to the same
              CPU as NIC RSS (<code>SO_INCOMING_CPU</code>) for L2 cache locality and zero-drop hot reloads.
            </div>
          </div>
        </div>
      </Fragment>

      <Fragment index={1}>
        <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
          <div className="panel-box-title">
            <code>TIME_WAIT</code> &amp; Ephemeral Port Exhaustion Math
          </div>
          <div className="kv-list" style={{ fontSize: '0.78rem' }}>
            <div>
              <strong>Why <code>TIME_WAIT</code> (60s = 2 MSL — Maximum Segment Lifetime) Exists:</strong> Whichever side
              sends the active <code>FIN</code> first holds the 4-tuple for 60s so delayed duplicate segments cannot
              corrupt a new connection and the peer’s final <code>ACK</code> can be retransmitted.
            </div>
            <div>
              <strong>The Proxy Cliff (<code>ip_local_port_range</code>):</strong> Default Linux range{' '}
              <code>32768–60999</code> gives only <strong>28,232 ephemeral ports</strong> per{' '}
              <code>(src_ip, dst_ip, dst_port)</code> tuple:
              <div
                className="mono"
                style={{
                  marginTop: '0.3rem',
                  padding: '0.32rem 0.45rem',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  color: 'var(--warn)',
                  fontSize: '0.73rem',
                }}
              >
                28,232 ports / 60 s ≈ 470 new conn/s → EADDRNOTAVAIL!
              </div>
            </div>
            <div>
              <strong>Production Fixes:</strong> (1) HTTP/2 / gRPC connection pooling &amp; keep-alive, (2) widen{' '}
              <code>ip_local_port_range</code> to <code>1024–65535</code> + multiple source IPs (<code>IP_BIND_ADDRESS_NO_PORT</code>),
              (3) enable <code>tcp_tw_reuse=1</code> for outbound clients. <strong>Never</strong> use removed{' '}
              <code>tcp_tw_recycle</code> (broke NAT!).
            </div>
          </div>
        </div>
      </Fragment>
    </div>
  );
}

function SkBuffAnatomyVisual() {
  const segs = [
    { name: 'headroom', bytes: '64 B', role: 'Room for TX skb_push()', bg: 'var(--bg-subtle)', border: 'var(--border)' },
    { name: 'Eth (14B)', bytes: 'L2', role: 'skb_pull(+14)', bg: 'color-mix(in srgb, var(--purple) 18%, var(--bg-subtle))', border: 'var(--purple)' },
    { name: 'IPv4 (20B)', bytes: 'L3', role: 'skb_pull(+20)', bg: 'color-mix(in srgb, var(--accent) 18%, var(--bg-subtle))', border: 'var(--accent)' },
    { name: 'TCP (20B)', bytes: 'L4', role: 'skb_pull(+20)', bg: 'color-mix(in srgb, var(--warn) 18%, var(--bg-subtle))', border: 'var(--warn)' },
    { name: 'TCP Payload', bytes: '1460 B', role: 'data → tail', bg: 'color-mix(in srgb, var(--ok) 20%, var(--bg-subtle))', border: 'var(--ok)' },
    { name: 'tailroom + shinfo', bytes: 'frags[]', role: 'Scatter-gather pages', bg: 'var(--bg-subtle)', border: 'var(--border)' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      {/* sk_buff Linear Buffer Layout */}
      <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.45rem',
          }}
        >
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            <code>struct sk_buff</code> Zero-Copy Pointer Arithmetic (<code>head</code> / <code>data</code> /{' '}
            <code>tail</code> / <code>end</code>)
          </div>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ok)' }}>
            O(1) header strip/prepend · 0 memcpy
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 0.9fr 0.9fr 0.9fr 2fr 1.2fr',
            gap: '0.3rem',
          }}
        >
          {segs.map((s) => (
            <div
              key={s.name}
              style={{
                padding: '0.4rem 0.35rem',
                borderRadius: 'var(--radius-xs)',
                background: s.bg,
                border: `1px solid ${s.border}`,
                textAlign: 'center',
              }}
            >
              <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text)' }}>
                {s.name}
              </div>
              <div className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>
                {s.bytes}
              </div>
              <div style={{ fontSize: '0.64rem', color: 'var(--text-secondary)', marginTop: '0.12rem' }}>
                {s.role}
              </div>
            </div>
          ))}
        </div>

        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.69rem',
            color: 'var(--text-muted)',
            marginTop: '0.35rem',
            padding: '0 0.25rem',
          }}
        >
          <span>▲ skb-&gt;head</span>
          <span style={{ color: 'var(--accent)' }}>▲ skb-&gt;data (moves right on RX skb_pull / left on TX skb_push)</span>
          <span style={{ color: 'var(--ok)' }}>▲ skb-&gt;tail</span>
          <span>▲ skb-&gt;end → skb_shared_info</span>
        </div>
      </div>

      {/* RX/TX Pointer Arithmetic vs skb_clone & truesize */}
      <div className="lab-grid-2">
        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">
              O(1) Layer Transitions: <code>skb_pull()</code> &amp; <code>skb_push()</code>
            </div>
            <div className="kv-list" style={{ fontSize: '0.76rem' }}>
              <div>
                <strong>RX Strip (<code>skb_pull</code>):</strong> As a packet climbs L2 → L3 → L4, the kernel simply
                advances <code>skb-&gt;data += hdr_len</code> and decrements <code>skb-&gt;len -= hdr_len</code> — zero
                per-layer payload copies.
              </div>
              <div>
                <strong>TX Prepend (<code>skb_push</code>):</strong> Pre-allocated <code>headroom</code> lets TCP, IP,
                VXLAN, and Ethernet prepend headers in place via <code>skb-&gt;data -= hdr_len</code>.
              </div>
            </div>
          </div>
        </Fragment>

        <Fragment index={2}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
            <div className="panel-box-title">
              Copy-on-Write <code>skb_clone()</code> &amp; <code>truesize</code> Trap
            </div>
            <div className="kv-list" style={{ fontSize: '0.76rem' }}>
              <div>
                <strong><code>skb_clone()</code>:</strong> For <code>tcpdump</code> taps or TCP retransmit queues, Linux
                clones only the ~240 B <code>sk_buff</code> header and bumps <code>dataref</code> inside{' '}
                <code>skb_shared_info</code>.
              </div>
              <div>
                <strong><code>truesize</code> Accounting:</strong> Socket memory charges total slab + page allocation (
                <code>skb-&gt;truesize</code>, often 2×–4× payload for small frames), which can trigger early{' '}
                <code>tcp_prune_queue()</code> drops.
              </div>
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function TcpBufferAutotuningVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      {/* Kernel TX Path & Bufferbloat Pipeline Strip */}
      <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderTop: '2.5px solid var(--warn)' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.25rem',
          }}
        >
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            Kernel TX Datapath &amp; Host Bufferbloat Control
          </div>
          <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--warn)' }}>
            qdisc (Queueing Discipline) + TSO/GSO (TCP/Generic Segmentation Offload)
          </span>
        </div>
        <svg viewBox="0 0 860 54" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <marker id="tx-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>
          {[
            { x: 4, w: 120, title: '1. send()', sub: 'copy / zerocopy', c: 'var(--accent)' },
            { x: 146, w: 175, title: '2. tcp_wmem Queue', sub: 'TCP_NOTSENT_LOWAT gate', c: 'var(--warn)' },
            { x: 343, w: 162, title: '3. qdisc sch_fq', sub: 'BBR per-flow pacing', c: 'var(--purple)' },
            { x: 527, w: 155, title: '4. TSO / GSO', sub: '64 KiB → 1500 B in NIC', c: 'var(--ok)' },
            { x: 704, w: 152, title: '5. NIC TX Ring', sub: 'dma_wmb + doorbell', c: 'var(--accent)' },
          ].map((b, i) => (
            <g key={b.title}>
              <rect x={b.x} y="4" width={b.w} height="44" rx="5" fill="var(--bg-subtle)" stroke={b.c} strokeWidth="1.3" />
              <text x={b.x + b.w / 2} y="22" textAnchor="middle" fill={b.c} fontSize="8.8" fontWeight="700" fontFamily="monospace">
                {b.title}
              </text>
              <text x={b.x + b.w / 2} y="38" textAnchor="middle" fill="var(--text-muted)" fontSize="7.8" fontFamily="monospace">
                {b.sub}
              </text>
              {i < 4 && (
                <path
                  d={`M ${b.x + b.w + 2} 26 L ${b.x + b.w + 18} 26`}
                  stroke="var(--accent)"
                  strokeWidth="1.6"
                  markerEnd="url(#tx-arr)"
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Worked Sizing Example: BDP */}
      <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.48rem 0.68rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
          Worked Sizing Example: BDP (Bandwidth-Delay Product = Bandwidth × RTT)
        </div>
        <div className="lab-grid-2" style={{ fontSize: '0.75rem' }}>
          <div className="mono" style={{ padding: '0.35rem 0.5rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-xs)', border: '1px solid var(--border)' }}>
            <div><strong>Link:</strong> 10 Gbps WAN · <strong>RTT:</strong> 50 ms (0.05 s)</div>
            <div><strong>BDP:</strong> (10×10⁹ bits/s × 0.05 s) / 8 = <strong style={{ color: 'var(--ok)' }}>62.5 MB</strong></div>
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>
            To saturate the pipe, 1 TCP flow needs <strong>62.5 MB</strong> in flight (and ~<strong>2× BDP</strong>{' '}
            receive buffer ceiling for reordering/DRS). If <code>tcp_rmem</code> max stays at default <code>6 MB</code>, a
            single flow bottlenecks at <code>6 MB / 0.05 s ≈ 960 Mbps</code> (&lt;10% of link)!
          </div>
        </div>
      </div>

      {/* TCP rmem/wmem Autotuning & Bufferbloat */}
      <div className="lab-grid-2">
        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">
              TCP <code>rmem</code> / <code>wmem</code> Autotuning (DRS)
            </div>
            <div className="kv-list" style={{ fontSize: '0.75rem' }}>
              <div>
                <strong><code>net.ipv4.tcp_rmem = "4096 131072 6291456"</code>:</strong> With{' '}
                <code>tcp_moderate_rcvbuf=1</code>, Dynamic Right-Sizing (DRS) grows the receive window up to{' '}
                <strong>2 × BDP</strong> without wasting RAM on idle sockets.
              </div>
              <div>
                <strong>Tuning Wide-Area Links:</strong> Raise max <code>tcp_rmem</code> / <code>tcp_wmem</code> (and{' '}
                <code>rmem_max</code> / <code>wmem_max</code>) above <code>2 × BDP</code> so single-stream transfers can
                reach line rate.
              </div>
            </div>
          </div>
        </Fragment>

        <Fragment index={2}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
            <div className="panel-box-title">
              Defeating Host TX Bufferbloat (<code>TCP_NOTSENT_LOWAT</code> &amp; FQ/BBR)
            </div>
            <div className="kv-list" style={{ fontSize: '0.75rem' }}>
              <div>
                <strong>The Problem:</strong> A multi-MB <code>tcp_wmem</code> lets an app stuff megabytes of unsent
                bytes into kernel queues — adding 50–200 ms queuing delay for HTTP/2 priority frames or HFT cancels.
              </div>
              <div>
                <strong>The Fix:</strong> Setting <code>TCP_NOTSENT_LOWAT</code> (16–64 KiB) delays writable readiness (
                <code>EPOLLOUT</code>, Sec 7.4.3) until unsent bytes drain below threshold — paired with{' '}
                <code>sch_fq</code> + BBR. Inspect via <code>ss -tin</code> (<code>skmem:</code>, <code>notsent:</code>)
                and <code>pwru</code> / <code>dropwatch</code>.
              </div>
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function XdpTcNetfilterVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      {/* 2-Sentence eBPF Primer Box (since Ch 11 teaches eBPF in full) */}
      <div
        className="panel-box"
        style={{
          padding: '0.42rem 0.65rem',
          borderLeft: '3.5px solid var(--purple)',
          background: 'color-mix(in srgb, var(--purple) 8%, var(--bg-subtle))',
          fontSize: '0.76rem',
          color: 'var(--text-secondary)',
        }}
      >
        <strong style={{ color: 'var(--purple)' }}>Quick eBPF Primer (Full Internals in Topic 11.2):</strong>{' '}
        <strong>eBPF</strong> lets userspace load tiny, statically verified programs into the Linux kernel that are
        JIT-compiled to native machine code and attach safely to networking hooks without writing C kernel modules.
        Programs share state with userspace via lock-free, <strong className="mono">O(1)</strong> kernel{' '}
        <strong>BPF maps</strong> (hash tables, arrays, ring buffers).
      </div>

      <MetricChart
        title="Single-Core Linux Packet Drop / Forwarding Rate by Datapath Hook (Mpps/core)"
        defaultScale="log"
        items={[
          {
            label: 'Native XDP_DROP (Driver Ring)',
            sublabel: 'Pre-sk_buff, raw xdp_buff, Cloudflare L4Drop / Katran',
            value: 24,
            displayValue: '20–26 Mpps',
            tone: 'ok',
          },
          {
            label: 'tc eBPF Ingress (Cilium)',
            sublabel: 'Traffic Control post-sk_buff, O(1) BPF hash maps, ingress + egress',
            value: 5.5,
            displayValue: '4–6 Mpps',
            tone: 'accent',
          },
          {
            label: 'nftables / iptables (Empty Ruleset)',
            sublabel: 'Post-sk_buff + Netfilter hooks + conntrack (flow state table) lookup',
            value: 1.4,
            displayValue: '~1.4 Mpps',
            tone: 'warn',
          },
          {
            label: 'iptables kube-proxy (10,000 K8s Services)',
            sublabel: 'O(N) linear chain traversal per packet — collapses at scale!',
            value: 0.15,
            displayValue: '~0.15 Mpps',
            tone: 'danger',
          },
        ]}
        footnote="Representative single-core x86_64 64-byte packet benchmarks (100G NIC, native driver XDP). Notice the >150× gap between O(N) iptables at 10k Kubernetes Services and O(1) native XDP_DROP!"
      />

      <div className="lab-grid-3">
        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
            <div className="panel-box-title">XDP (eXpress Data Path)</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              Runs inside the NIC driver <strong>before <code>sk_buff</code> allocation</strong>. Actions:{' '}
              <code>XDP_DROP</code> (DDoS), <code>XDP_TX</code> (L4 LB bounce — Meta Katran),{' '}
              <code>XDP_REDIRECT</code> (<code>AF_XDP</code> zero-copy to userspace HFT/edge proxy). RX-only.
            </div>
          </div>
        </Fragment>
        <Fragment index={2}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">Cilium eBPF (<code>tc</code> + <code>sockops</code>)</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              Replaces O(N) Kubernetes <code>kube-proxy</code> <code>iptables</code> with O(1) BPF hash maps. Uses{' '}
              <code>tc</code> (Traffic Control) + <code>cgroup/connect4</code> socket-level LB (rewrites dst IP at{' '}
              <code>connect()</code>!) and <code>sockmap</code> (eBPF socket-to-socket redirect map) to bypass TCP/IP on
              local pod traffic!
            </div>
          </div>
        </Fragment>
        <Fragment index={3}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
            <div className="panel-box-title">Netfilter &amp; <code>nftables</code></div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              Deeply integrated stateful firewall/NAT/<code>conntrack</code> (connection tracking flow table).{' '}
              <code>nftables</code> replaces legacy <code>iptables</code> linear tables with a register VM and O(1) hash
              sets/maps — still pays full <code>sk_buff</code> + L3 stack overhead before dropping packets.
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function EventMultiplexingVisual() {
  const rows = [
    {
      api: 'select()',
      complexity: 'O(N) copy + O(N) scan',
      limit: 'Hard 1024 FD cap (FD_SETSIZE)',
      mechanism: 'Copies 3 fd_set bitmaps user→kernel→user every call; mutates bitmaps in-place',
      verdict: 'Legacy POSIX only — unusable beyond a few hundred FDs',
      tone: 'var(--danger)',
    },
    {
      api: 'poll()',
      complexity: 'O(N) copy + O(N) scan',
      limit: 'Unlimited (RAM)',
      mechanism: 'Copies entire struct pollfd[N] array every call; kernel scans all N sockets even if only 2 are active',
      verdict: 'Hits CPU cliff at ~10k–100k mostly-idle C10K (10k+ concurrent connections) sockets',
      tone: 'var(--warn)',
    },
    {
      api: 'epoll (Linux)',
      complexity: 'O(log N) ctl · O(K) wait',
      limit: 'Unlimited (max_user_watches)',
      mechanism: 'Kernel RB-tree stores FDs once; NIC/TCP softirq fires ep_poll_callback() → O(1) rdllist insert',
      verdict: 'Backbone of NGINX, Envoy, Node.js, Go netpoller, Tokio',
      tone: 'var(--ok)',
    },
    {
      api: 'kqueue (BSD/macOS)',
      complexity: 'O(1) hash/array · O(K) wait',
      limit: 'Unlimited',
      mechanism: 'Single kevent() syscall batches both registration changes + event retrieval; supports signals/vnodes/procs',
      verdict: 'Cleaner batched syscall API than epoll_ctl + epoll_wait',
      tone: 'var(--accent)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <table className="state-trace-table">
        <thead>
          <tr>
            <th>Multiplexer</th>
            <th>Per-Call Cost</th>
            <th>FD Ceiling</th>
            <th>Kernel Data Structure &amp; Mechanism</th>
            <th>Scaling Verdict</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.api}>
              <td>
                <strong style={{ color: r.tone }}>{r.api}</strong>
              </td>
              <td className="mono" style={{ fontSize: '0.73rem' }}>
                {r.complexity}
              </td>
              <td className="mono" style={{ fontSize: '0.72rem' }}>
                {r.limit}
              </td>
              <td style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>{r.mechanism}</td>
              <td style={{ fontSize: '0.76rem' }}>{r.verdict}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="lab-grid-2">
        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.48rem 0.6rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
              Inside <code>struct eventpoll</code>: RB-Tree (<code>rbr</code>) + Callback → <code>rdllist</code>
            </div>
            <svg viewBox="0 0 420 105" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <defs>
                <marker id="ep-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="ep-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>
              {/* RB-Tree rbr */}
              <rect x="4" y="6" width="128" height="92" rx="5" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.3" />
              <text x="68" y="21" textAnchor="middle" fill="var(--purple)" fontSize="8.5" fontWeight="700" fontFamily="monospace">rbr RB-Tree (N FDs)</text>
              <line x1="68" y1="36" x2="40" y2="58" stroke="var(--border-strong)" />
              <line x1="68" y1="36" x2="96" y2="58" stroke="var(--border-strong)" />
              <circle cx="68" cy="36" r="10" fill="var(--bg-subtle)" stroke="var(--purple)" />
              <text x="68" y="39" textAnchor="middle" fill="var(--text)" fontSize="7.2" fontFamily="monospace">fd9</text>
              <circle cx="40" cy="58" r="10" fill="var(--bg-subtle)" stroke="var(--purple)" />
              <text x="40" y="61" textAnchor="middle" fill="var(--text)" fontSize="7.2" fontFamily="monospace">fd4</text>
              <circle cx="96" cy="58" r="10" fill="color-mix(in srgb, var(--ok) 22%, var(--bg-subtle))" stroke="var(--ok)" />
              <text x="96" y="61" textAnchor="middle" fill="var(--ok)" fontSize="7.2" fontWeight="700" fontFamily="monospace">fd42</text>
              <text x="68" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="7.2" fontFamily="monospace">epoll_ctl: O(log N)</text>

              {/* SoftIRQ Callback arrow */}
              <path d="M 132 58 L 178 58" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#ep-arr-ok)" />
              <text x="155" y="42" textAnchor="middle" fill="var(--ok)" fontSize="7" fontWeight="700" fontFamily="monospace">Packet RX</text>
              <text x="155" y="52" textAnchor="middle" fill="var(--text-muted)" fontSize="6.7" fontFamily="monospace">ep_poll_cb</text>
              <text x="155" y="72" textAnchor="middle" fill="var(--ok)" fontSize="7" fontFamily="monospace">O(1)</text>

              {/* rdllist */}
              <rect x="182" y="16" width="114" height="72" rx="5" fill="color-mix(in srgb, var(--ok) 12%, var(--bg-subtle))" stroke="var(--ok)" strokeWidth="1.4" />
              <text x="239" y="33" textAnchor="middle" fill="var(--ok)" fontSize="8.5" fontWeight="700" fontFamily="monospace">rdllist (K Ready)</text>
              <rect x="193" y="42" width="38" height="20" rx="3" fill="var(--bg-subtle)" stroke="var(--ok)" />
              <text x="212" y="55" textAnchor="middle" fill="var(--text)" fontSize="7.5" fontFamily="monospace">fd42</text>
              <rect x="245" y="42" width="38" height="20" rx="3" fill="var(--bg-subtle)" stroke="var(--ok)" />
              <text x="264" y="55" textAnchor="middle" fill="var(--text)" fontSize="7.5" fontFamily="monospace">fd81</text>
              <line x1="231" y1="52" x2="245" y2="52" stroke="var(--ok)" strokeWidth="1.3" />
              <text x="239" y="78" textAnchor="middle" fill="var(--text-muted)" fontSize="7" fontFamily="monospace">Doubly-linked list</text>

              {/* epoll_wait arrow */}
              <path d="M 296 52 L 328 52" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ep-arr-acc)" />
              <rect x="332" y="24" width="84" height="56" rx="5" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.3" />
              <text x="374" y="45" textAnchor="middle" fill="var(--accent)" fontSize="8" fontWeight="700" fontFamily="monospace">epoll_wait()</text>
              <text x="374" y="59" textAnchor="middle" fill="var(--text)" fontSize="7.4" fontFamily="monospace">Copies only K</text>
              <text x="374" y="71" textAnchor="middle" fill="var(--ok)" fontSize="7.4" fontWeight="700" fontFamily="monospace">O(K) total!</text>
            </svg>
          </div>
        </Fragment>

        <Fragment index={2}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">
              Level-Triggered (Default, without <code>EPOLLET</code>) vs. Edge-Triggered (<code>EPOLLET</code>)
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              <strong>Level-Triggered (Default — omit <code>EPOLLET</code>):</strong> Re-inserts FD into{' '}
              <code>rdllist</code> on every <code>epoll_wait()</code> while <code>rmem &gt; 0</code>. Safe, but causes
              extra wakeups and busy spins if <code>EPOLLOUT</code> is left armed.<br />
              <strong>Edge-Triggered (<code>EPOLLET</code>):</strong> Fires <strong>once</strong> on state transition
              (new bytes arrive). Cuts redundant syscalls/wakeups — <em>mandates</em> <code>O_NONBLOCK</code> + draining
              every <code>recv()</code>/<code>accept4()</code> until <code>EAGAIN</code>!
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function ThunderingHerdVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      {/* 3-Way SVG Visual: Default Wake-All vs EPOLLEXCLUSIVE vs SO_REUSEPORT */}
      <div className="panel-box" style={{ padding: '0.48rem 0.65rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
          1 Incoming Connection Across 32 Cores: Default Wake-All vs. <code>EPOLLEXCLUSIVE</code> vs. <code>SO_REUSEPORT</code>
        </div>
        <svg viewBox="0 0 860 126" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Panel 1: Wake-All */}
          <rect x="6" y="6" width="272" height="114" rx="6" fill="color-mix(in srgb, var(--danger) 8%, var(--bg-subtle))" stroke="var(--danger)" strokeWidth="1.4" />
          <text x="142" y="23" textAnchor="middle" fill="var(--danger)" fontSize="9.3" fontWeight="700" fontFamily="monospace">1. Default Shared lfd (Thundering Herd)</text>
          <rect x="92" y="31" width="100" height="22" rx="3" fill="var(--bg-subtle)" stroke="var(--danger)" />
          <text x="142" y="45" textAnchor="middle" fill="var(--text)" fontSize="8" fontFamily="monospace">1 Shared lfd</text>
          {[0, 1, 2, 3].map((c) => {
            const cx = 22 + c * 62;
            return (
              <g key={c}>
                <line x1="142" y1="53" x2={cx + 26} y2="73" stroke="var(--danger)" strokeWidth="1.4" />
                <rect x={cx} y="73" width="52" height="24" rx="3" fill={c === 0 ? 'color-mix(in srgb, var(--ok) 20%, var(--bg-subtle))' : 'color-mix(in srgb, var(--danger) 20%, var(--bg-subtle))'} stroke={c === 0 ? 'var(--ok)' : 'var(--danger)'} />
                <text x={cx + 26} y="88" textAnchor="middle" fill="var(--text)" fontSize="7.4" fontFamily="monospace">{c === 0 ? 'C0: OK' : `C${c}:EAGAIN`}</text>
              </g>
            );
          })}
          <text x="142" y="112" textAnchor="middle" fill="var(--danger)" fontSize="7.8" fontFamily="monospace">wake_up_all() → 31 wasted wakeups + lock bounce</text>

          {/* Panel 2: EPOLLEXCLUSIVE */}
          <rect x="294" y="6" width="272" height="114" rx="6" fill="color-mix(in srgb, var(--ok) 8%, var(--bg-subtle))" stroke="var(--ok)" strokeWidth="1.4" />
          <text x="430" y="23" textAnchor="middle" fill="var(--ok)" fontSize="9.3" fontWeight="700" fontFamily="monospace">2. EPOLLEXCLUSIVE (LIFO 1-Core Wake)</text>
          <rect x="380" y="31" width="100" height="22" rx="3" fill="var(--bg-subtle)" stroke="var(--ok)" />
          <text x="430" y="45" textAnchor="middle" fill="var(--text)" fontSize="8" fontFamily="monospace">1 Shared lfd</text>
          {[0, 1, 2, 3].map((c) => {
            const cx = 310 + c * 62;
            return (
              <g key={c}>
                {c === 0 && <line x1="430" y1="53" x2={cx + 26} y2="73" stroke="var(--ok)" strokeWidth="2" />}
                <rect x={cx} y="73" width="52" height="24" rx="3" fill={c === 0 ? 'color-mix(in srgb, var(--ok) 24%, var(--bg-subtle))' : 'var(--bg-subtle)'} stroke={c === 0 ? 'var(--ok)' : 'var(--border)'} opacity={c === 0 ? 1 : 0.55} />
                <text x={cx + 26} y="88" textAnchor="middle" fill="var(--text)" fontSize="7.4" fontFamily="monospace">{c === 0 ? 'C0: HOT' : `C${c}: sleep`}</text>
              </g>
            );
          })}
          <text x="430" y="112" textAnchor="middle" fill="var(--ok)" fontSize="7.8" fontFamily="monospace">WQ_FLAG_EXCLUSIVE → wakes 1 cache-warm core</text>

          {/* Panel 3: SO_REUSEPORT */}
          <rect x="582" y="6" width="272" height="114" rx="6" fill="color-mix(in srgb, var(--accent) 8%, var(--bg-subtle))" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="718" y="23" textAnchor="middle" fill="var(--accent)" fontSize="9.3" fontWeight="700" fontFamily="monospace">3. SO_REUSEPORT (Thread-per-Core)</text>
          <text x="718" y="39" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6" fontFamily="monospace">Kernel 4-tuple / eBPF hash → Private lfd[i]</text>
          {[0, 1, 2, 3].map((c) => {
            const cx = 598 + c * 62;
            return (
              <g key={c}>
                <rect x={cx} y="47" width="52" height="18" rx="3" fill="var(--bg-subtle)" stroke="var(--accent)" />
                <text x={cx + 26} y="59" textAnchor="middle" fill="var(--accent)" fontSize="7.2" fontFamily="monospace">lfd[{c}]</text>
                <line x1={cx + 26} y1="65" x2={cx + 26} y2="75" stroke="var(--accent)" strokeWidth="1.4" />
                <rect x={cx} y="75" width="52" height="22" rx="3" fill="color-mix(in srgb, var(--accent) 16%, var(--bg-subtle))" stroke="var(--accent)" />
                <text x={cx + 26} y="89" textAnchor="middle" fill="var(--text)" fontSize="7.4" fontFamily="monospace">Core {c}</text>
              </g>
            );
          })}
          <text x="718" y="112" textAnchor="middle" fill="var(--accent)" fontSize="7.8" fontFamily="monospace">0 shared accept/epoll locks · linear to 128+ cores</text>
        </svg>
      </div>

      <div className="lab-grid-3">
        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
            <div className="panel-box-title">
              1. <code>EPOLLEXCLUSIVE</code> (Linux 4.5+)
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              Registers waitqueue entry with <code>WQ_FLAG_EXCLUSIVE</code> in LIFO order: kernel wakes only{' '}
              <strong>1 sleeping worker</strong> (cache-warm) instead of all 32. Set only on <code>EPOLL_CTL_ADD</code>;
              cannot combine with <code>EPOLLONESHOT</code>.
            </div>
          </div>
        </Fragment>

        <Fragment index={2}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">
              2. <code>SO_REUSEPORT</code> + Thread-per-Core
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              Eliminates the shared listening socket altogether! Each core runs its own <code>lfd</code> +{' '}
              <code>epfd</code> + pinned RSS queue (<strong>Envoy, NGINX, Seastar/ScyllaDB</strong>) → zero cross-core
              lock contention past 128 cores.
            </div>
          </div>
        </Fragment>

        <Fragment index={3}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
            <div className="panel-box-title">
              3. <code>EPOLLONESHOT</code> (Shared Thread Pool)
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              When multiple threads share one <code>epfd</code> for <em>established</em> sockets, a second packet
              arriving mid-read can wake a second thread on the same FD and scramble stream bytes!{' '}
              <code>EPOLLONESHOT</code> disables the FD after one delivery until re-armed via <code>EPOLL_CTL_MOD</code>.
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

const EPOLLET_DRAIN_CODE = `// 1. Accept with non-blocking + close-on-exec in a single syscall
int cfd = accept4(lfd, NULL, NULL, SOCK_NONBLOCK | SOCK_CLOEXEC);
struct epoll_event ev = { .events = EPOLLIN | EPOLLET | EPOLLRDHUP, .data.fd = cfd };
epoll_ctl(epfd, EPOLL_CTL_ADD, cfd, &ev);

// 2. Edge-Triggered read handler: MUST drain until EAGAIN!
static void handle_readable_et(int fd, size_t max_bytes_per_tick) {
    char buf[16384];
    size_t total = 0;
    for (;;) {
        ssize_t n = recv(fd, buf, sizeof(buf), 0);
        if (n > 0) {
            process_bytes(fd, buf, (size_t)n);
            total += (size_t)n;
            if (total >= max_bytes_per_tick) { reschedule_fair(fd); return; }
            continue; // Do NOT stop on short read — loop until EAGAIN!
        }
        if (n == 0) { close_and_cleanup(fd); return; } // Peer sent FIN (EOF)
        if (errno == EINTR) continue;                  // Signal interrupted syscall
        if (errno == EAGAIN || errno == EWOULDBLOCK) return; // rmem drained!
        handle_socket_error(fd, errno); return;        // ECONNRESET, EPIPE, etc.
    }
}`;

export const osNetworkingStackTopic: Topic = {
  id: 'os-networking-stack',
  number: '7.4',
  title: 'The OS Networking Stack, Sockets & epoll',
  summary:
    'BSD socket lifecycle, SYN vs. Accept queue overflow cliffs (somaxconn / ListenOverflows), SO_REUSEPORT multi-core scaling, TIME_WAIT ephemeral port exhaustion, interactive kernel RX/sk_buff/XDP/epoll simulator, Cilium eBPF vs. iptables, and production EPOLLET + EPOLLEXCLUSIVE event loops.',
  status: 'ready',
  sections: [
    {
      id: 'bsd-sockets-listen-queues',
      number: '7.4.1',
      title: 'BSD Sockets, Listen Queues, SO_REUSEPORT & TIME_WAIT',
      depth: 'mechanism',
      summary:
        'Dissecting socket() → bind() → listen() → accept4(), the two kernel TCP listen queues (SYN Queue vs. Accept Queue), SO_REUSEADDR vs. SO_REUSEPORT with eBPF steering, and TIME_WAIT ephemeral port exhaustion.',
      prerequisites: ['Section 7.1 (Syscall Boundary)', 'Chapter 5 (Spinlocks & Lock Contention)'],
      terms: [
        'accept4',
        'SYN Queue',
        'Accept Queue',
        'somaxconn',
        'tcp_max_syn_backlog',
        'ListenOverflows',
        'SO_REUSEADDR',
        'SO_REUSEPORT',
        'TIME_WAIT',
        'ip_local_port_range',
      ],
      slides: [
        {
          id: 'socket-lifecycle-and-listen-queues',
          title: 'BSD Socket Lifecycle & The Two-Queue TCP Listen Architecture',
          subtitle: 'Why listen(fd, backlog) controls two distinct kernel queues — and why Accept Queue overflow fails silently.',
          tag: 'Kernel Mechanism',
          fragments: 2,
          takeaway:
            'A listening TCP socket owns both a SYN Queue (tcp_max_syn_backlog) and an Accept Queue (min(backlog, somaxconn)); overflowing the Accept Queue silently drops final ACKs and creates multi-second tail latency spikes.',
          visual: <SocketListenQueuesVisual />,
          terms: [
            'socket',
            'bind',
            'listen',
            'accept4',
            'SYN Queue',
            'Accept Queue',
            'somaxconn',
            'tcp_max_syn_backlog',
            'ListenOverflows',
            'tcp_syncookies',
          ],
          notes: (
            <>
              <p>
                Every TCP server begins with <code>socket()</code> → <code>bind()</code> → <code>listen(fd, backlog)</code>{' '}
                → <code>accept4(fd, ..., SOCK_NONBLOCK | SOCK_CLOEXEC)</code>. Always prefer Linux’s{' '}
                <code>accept4()</code> over legacy <code>accept()</code>: it sets non-blocking I/O and{' '}
                <code>O_CLOEXEC</code> atomically in <strong>1 syscall</strong> instead of 3 (avoiding both extra Ring 0
                crossings and the classic multithreaded <code>fork()/exec()</code> FD-leak race!).
              </p>
              <p>
                Under the hood, calling <code>listen()</code> creates <strong>two separate queues</strong> per listening
                socket:
              </p>
              <ul>
                <li>
                  <strong>SYN Queue (Incomplete Connection Queue):</strong> Stores lightweight{' '}
                  <code>struct request_sock</code> entries after receiving a client <code>SYN</code> and transmitting{' '}
                  <code>SYN-ACK</code>. Bounded by <code>net.ipv4.tcp_max_syn_backlog</code> (and the socket backlog).
                  Under a SYN flood, enabling <code>net.ipv4.tcp_syncookies=1</code> avoids allocating queue entries by
                  encoding <strong>MSS</strong> (Maximum Segment Size) and handshake state into the 32-bit{' '}
                  <strong>ISN</strong> (Initial Sequence Number) via a keyed hash — forfeiting options like Window
                  Scaling and <strong>SACK</strong> (Selective Acknowledgement) unless TCP timestamps are active.
                </li>
                <li>
                  <strong>Accept Queue (Completed Connection Queue):</strong> When the client’s final <code>ACK</code>{' '}
                  arrives, <code>tcp_v4_syn_recv_sock()</code> promotes the connection into a full{' '}
                  <code>struct sock</code> on <code>icsk_accept_queue</code>, capped strictly at{' '}
                  <code>min(backlog, net.core.somaxconn)</code>. Notice that passing <code>backlog = 65535</code> in
                  NGINX or Envoy is silently clamped to <code>128</code> or <code>4096</code> if{' '}
                  <code>net.core.somaxconn</code> is too low!
                </li>
              </ul>
              <Callout kind="pitfall" title="Silent Accept Queue Overflow: The 1s / 3s / 7s Latency Cliff">
                When <code>sk_ack_backlog &gt;= sk_max_ack_backlog</code> (because workers are GC-paused, CPU-starved,
                or <code>somaxconn</code> is still a legacy <code>128</code> inside a container namespace), Linux’s
                default <code>net.ipv4.tcp_abort_on_overflow=0</code> <strong>silently drops the client’s final ACK</strong>{' '}
                and increments <code>TcpExtListenOverflows</code> / <code>TcpExtListenDrops</code> in{' '}
                <code>/proc/net/netstat</code>. The client transitions to <code>ESTABLISHED</code> and immediately sends
                an HTTP request that the server ignores until the server’s <code>SYN-ACK</code> retransmission timer
                fires at <strong>1s, 3s, 7s…</strong>! Always monitor <code>nstat -az TcpExtListenOverflows</code>,{' '}
                <code>ss -lnt</code> (<code>Recv-Q</code> vs. <code>Send-Q</code>), <code>ss -tin</code> (per-socket{' '}
                <code>rtt</code>, <code>cwnd</code>, <code>retrans</code>), and pinpoint exact drop reasons via{' '}
                <code>pwru</code> (eBPF), <code>dropwatch</code>, or <code>perf record -e skb:kfree_skb</code> (
                <code>SKB_DROP_REASON_*</code>).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'How TCP Backlog Works in Linux',
              authors: 'Andreas Veithen / Linux Kernel net/ipv4/tcp_ipv4.c',
              venue: 'Kernel Source & Systems Engineering Notes',
              year: 2014,
            },
          ],
        },
        {
          id: 'reuseport-and-timewait-exhaustion',
          title: 'SO_REUSEADDR vs. SO_REUSEPORT & TIME_WAIT Ephemeral Port Exhaustion',
          subtitle: 'Scaling accept() linearly across 64+ cores in NGINX/Envoy — and surviving 28,232 ephemeral port cliffs.',
          tag: 'Proxy Scaling',
          fragments: 1,
          takeaway:
            'SO_REUSEPORT shards listening sockets across cores (with optional eBPF steering) to eliminate accept-lock contention; outbound proxies must pool connections to avoid exhausting 28k ephemeral ports across 60s TIME_WAIT.',
          visual: <ReuseAndTimeWaitVisual />,
          terms: [
            'SO_REUSEADDR',
            'SO_REUSEPORT',
            'SO_ATTACH_REUSEPORT_EBPF',
            'TIME_WAIT',
            'ip_local_port_range',
            'tcp_tw_reuse',
            'IP_BIND_ADDRESS_NO_PORT',
          ],
          notes: (
            <>
              <p>
                Two socket options with almost identical names solve completely different problems:
              </p>
              <ul>
                <li>
                  <strong><code>SO_REUSEADDR</code>:</strong> Allows a server process to re-<code>bind()</code> a local
                  port immediately after restart even while prior connections remain in <code>TIME_WAIT</code>. It does{' '}
                  <em>not</em> allow two active processes to load-balance the same <code>(IP, port)</code>.
                </li>
                <li>
                  <strong><code>SO_REUSEPORT</code> (Linux 3.9+):</strong> Lets multiple sockets owned by the same
                  effective UID bind to the exact same <code>(IP, port)</code>. The kernel creates a{' '}
                  <code>sock_reuseport</code> group and hashes the incoming 4-tuple to assign each flow to a specific
                  worker’s private accept queue — eliminating the global accept spinlock and thundering herd across
                  64–128 cores in <strong>NGINX (<code>reuseport</code>), Envoy, and HAProxy</strong>.
                </li>
              </ul>
              <Callout kind="production" title="eBPF SO_REUSEPORT Steering & Graceful Zero-Drop Restarts">
                Plain <code>SO_REUSEPORT</code> has a famous production edge case: when a worker restarts or scales,
                changing the socket array length re-hashes 4-tuples, which can drop in-flight <code>SYN-ACK</code>s
                mid-handshake! Modern proxies (Cloudflare, Envoy, NGINX) attach a{' '}
                <code>BPF_PROG_TYPE_SK_REUSEPORT</code> program (<code>SO_ATTACH_REUSEPORT_EBPF</code>) to perform
                consistent hashing, route <strong>QUIC/HTTP3</strong> packets by 64-bit Connection ID (surviving client
                Wi-Fi→5G IP migration!), and migrate queued sockets cleanly during binary upgrades.
              </Callout>
              <Callout kind="pitfall" title="Why tcp_tw_recycle Was Deleted in Linux 4.12">
                Reverse proxies talking to an upstream backend over short-lived TCP connections routinely hit{' '}
                <code>EADDRNOTAVAIL</code> when all ~28,232 ephemeral ports enter 60-second <code>TIME_WAIT</code>{' '}
                (defined as <strong>2 MSL</strong>, twice the Maximum Segment Lifetime). While{' '}
                <code>net.ipv4.tcp_tw_reuse=1</code> safely reuses <code>TIME_WAIT</code> sockets for <em>outbound</em>{' '}
                connections using <strong>PAWS</strong> (Protect Against Wrapped Sequences) TCP timestamps, the old{' '}
                <code>tcp_tw_recycle</code> cached per-IP timestamps globally — silently dropping SYNs from multiple
                users sharing a single corporate or carrier-grade NAT IP! Linux removed <code>tcp_tw_recycle</code>{' '}
                permanently in 4.12.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The SO_REUSEPORT Socket Option & BPF_PROG_TYPE_SK_REUSEPORT',
              authors: 'Michael Kerrisk / Tom Herbert / Martin KaFai Lau',
              venue: 'LWN.net & Linux Kernel Documentation',
              year: 2018,
            },
          ],
        },
        {
          id: 'accept-queue-overflow-check',
          title: 'Prediction Check: Diagnosing Silent 1s & 3s Connection Latency Spikes',
          subtitle: 'Apply SYN Queue vs. Accept Queue mechanics to a real production Envoy/Kubernetes outage.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An Envoy ingress pod on Kubernetes has 40% CPU utilization, plenty of RAM, and zero NIC RX drops. During traffic bursts, clients suffer sharp 1.0s and 3.0s TCP connection-setup latency spikes, and nstat -az shows TcpExtListenOverflows climbing rapidly while ss -lnt reports Recv-Q: 128, Send-Q: 128."
              prompt="What is the exact kernel failure occurring, and what is the root fix?"
              options={[
                {
                  id: 'a',
                  label: 'The Accept Queue is capped at 128 (somaxconn / listen backlog) and overflowing; Linux silently drops final ACKs (tcp_abort_on_overflow=0), forcing 1s/3s SYN-ACK retransmissions. Raise net.core.somaxconn + listen backlog and ensure fast/sharded accept4() (SO_REUSEPORT).',
                  detail: 'Matches Recv-Q == Send-Q == 128 and climbing TcpExtListenOverflows',
                },
                {
                  id: 'b',
                  label: 'The pod has run out of outbound ephemeral ports in ip_local_port_range due to TIME_WAIT sockets',
                  detail: 'Ephemeral port exhaustion returns EADDRNOTAVAIL on outbound connect(), not ListenOverflows',
                },
                {
                  id: 'c',
                  label: 'The SYN Queue is under a SYN flood and tcp_syncookies is discarding legitimate packets',
                  detail: 'SYN Queue saturation triggers SYN cookies / ListenDrops without Recv-Q hitting Send-Q on the Accept Queue',
                },
                {
                  id: 'd',
                  label: 'The NIC RX ring buffer is too small and NAPI softirq is dropping Ethernet frames before IP',
                  detail: 'NIC ring drops increment rx_missed_errors / rx_dropped, not TcpExtListenOverflows',
                },
              ]}
              correctId="a"
              explanation="ss -lnt displays the Accept Queue depth (Recv-Q) against min(backlog, net.core.somaxconn) (Send-Q). Seeing 128 / 128 alongside climbing TcpExtListenOverflows proves completed handshakes are overflowing the Accept Queue! With default tcp_abort_on_overflow=0, the kernel silently drops the client’s final ACK and leaves the socket in SYN_RECV, triggering exponential SYN-ACK retries at 1s, 3s, 7s. Note that net.core.somaxconn is network-namespace scoped in Kubernetes (defaulting to 128 on older kernels / runtimes unless tuned via pod sysctls or kernel 5.4+ default 4096)."
            />
          ),
          terms: ['somaxconn', 'TcpExtListenOverflows', 'ss -lnt', 'tcp_abort_on_overflow', 'SO_REUSEPORT'],
          notes: (
            <>
              <p>
                Two diagnostics confirm an Accept Queue overflow in seconds: <code>ss -lnt</code> showing{' '}
                <code>Recv-Q == Send-Q</code> (here <code>128 == 128</code>) and <code>nstat -az</code> showing{' '}
                <code>TcpExtListenOverflows</code> climbing. Because <code>tcp_abort_on_overflow=0</code> is the Linux
                default, the kernel drops the client’s final <code>ACK</code> silently rather than sending{' '}
                <code>RST</code>, leaving the client believing the connection is open while the server retransmits{' '}
                <code>SYN-ACK</code> at <strong>1s → 3s → 7s</strong>.
              </p>
              <p>
                This exact outage pattern is one of the most famous Kubernetes/container production bugs: even when the
                host node had <code>net.core.somaxconn=65535</code>, older container runtimes created each pod’s network
                namespace with Linux’s historic default of <code>128</code> (raised to <code>4096</code> in Linux 5.4).
                Always verify <code>ss -lnt</code> <em>inside</em> the target network namespace and pair a raised{' '}
                <code>somaxconn</code> with <code>SO_REUSEPORT</code> so workers drain accept queues in parallel!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'kernel-rx-path-skb-ebpf',
      number: '7.4.2',
      title: 'Kernel RX/TX Path, sk_buff, XDP/tc eBPF & TCP Buffer Autotuning',
      depth: 'internals',
      summary:
        'struct sk_buff zero-copy pointer arithmetic (skb_pull / skb_push), Kernel TX bufferbloat control (TCP_NOTSENT_LOWAT & sch_fq/BBR), TCP rmem/wmem autotuning, and why XDP & Kubernetes Cilium eBPF replaced O(N) iptables.',
      prerequisites: ['Section 7.3.1–7.3.2 (NAPI & Bus-Master DMA)', 'Section 7.4.1 (Listen Queues)'],
      terms: [
        'XDP_DROP',
        'xdp_buff',
        'NAPI',
        'GRO',
        'sk_buff',
        'skb_pull',
        'skb_push',
        'tc eBPF',
        'Cilium',
        'nftables',
        'tcp_rmem',
        'TCP_NOTSENT_LOWAT',
      ],
      slides: [
        {
          id: 'skb-pointer-arithmetic-and-tcp-buffers',
          title: 'struct sk_buff Zero-Copy Pointer Arithmetic & Cloning',
          subtitle: 'How Linux strips and prepends L2/L3/L4 headers in O(1) without copying packet payloads.',
          tag: 'Kernel Internals',
          fragments: 2,
          takeaway:
            'struct sk_buff eliminates intra-stack copies by moving head/data/tail pointers via skb_pull/skb_push, and shares payload pages via copy-on-write skb_clone() reference counting.',
          visual: <SkBuffAnatomyVisual />,
          terms: [
            'sk_buff',
            'skb_pull',
            'skb_push',
            'skb_shared_info',
            'skb_clone',
            'truesize',
          ],
          notes: (
            <>
              <p>
                A packet traverses Ethernet, VLAN/<strong>VXLAN</strong> (Virtual Extensible LAN tunnel encapsulation),
                IP, Netfilter, and TCP inside the kernel. Copying packet bytes between each layer would destroy
                throughput. Instead, Linux wraps every packet in a <strong><code>struct sk_buff</code></strong> (~240
                bytes) holding four key pointers into a linear buffer (plus an optional <code>skb_shared_info</code>{' '}
                array of paged scatter-gather fragments <code>frags[]</code> for large GRO/TSO payloads):
              </p>
              <ul>
                <li>
                  <strong>Receive path (<code>skb_pull(skb, len)</code>):</strong> Advancing past Ethernet (+14 B), IPv4
                  (+20 B), and TCP (+20 B) headers is literally <code>skb-&gt;data += len; skb-&gt;len -= len;</code> —
                  two integer instructions and <strong>zero memory copies</strong>!
                </li>
                <li>
                  <strong>Transmit path (<code>skb_push(skb, len)</code>):</strong> Because the kernel pre-reserves{' '}
                  <code>headroom</code> (<code>LL_MAX_HEADER</code>) in front of <code>skb-&gt;data</code>, prepending
                  TCP, IP, VXLAN, and Ethernet headers simply decrements <code>skb-&gt;data -= len</code> in place.
                </li>
                <li>
                  <strong>Zero-copy cloning (<code>skb_clone()</code>) &amp; <code>truesize</code>:</strong> For packet
                  taps (<code>tcpdump</code>), multicast, or TCP retransmission queues, Linux clones only the 240 B{' '}
                  <code>sk_buff</code> header and atomically bumps <code>dataref</code> inside{' '}
                  <code>skb_shared_info</code> so payload pages are shared copy-on-write. Remember that socket memory
                  limits charge <code>skb-&gt;truesize</code> (the full slab + page allocation, often 2×–4× payload for
                  tiny frames), so many small packets can hit <code>tcp_rmem</code> earlier than expected.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'How SKBs Work (Linux Networking Internals)',
              authors: 'David S. Miller',
              venue: 'vger.kernel.org',
              year: 2005,
            },
          ],
        },
        {
          id: 'tcp-buffer-autotuning-and-bufferbloat',
          title: 'TCP Buffer Autotuning (BDP Sizing) & Host TX Bufferbloat Control',
          subtitle: 'Balancing line-rate WAN throughput against low-latency HTTP/2 & HFT queuing via TCP_NOTSENT_LOWAT and sch_fq/BBR.',
          tag: 'Queue Sizing & Latency',
          fragments: 2,
          takeaway:
            'Single-flow WAN throughput caps at tcp_rmem / RTT unless sized above 2 × BDP, while TCP_NOTSENT_LOWAT + qdisc sch_fq/BBR prevents megabytes of unsent data from causing host TX bufferbloat.',
          visual: <TcpBufferAutotuningVisual />,
          terms: [
            'BDP',
            'tcp_rmem',
            'tcp_wmem',
            'TCP_NOTSENT_LOWAT',
            'qdisc',
            'sch_fq',
            'BBR',
            'TSO/GSO',
            'bufferbloat',
          ],
          notes: (
            <>
              <p>
                Socket buffer tuning requires resolving two opposing forces: <strong>Bandwidth-Delay Product (BDP)</strong>{' '}
                starvation on high-RTT WAN links versus <strong>host TX bufferbloat</strong> on low-latency proxies:
              </p>
              <ol>
                <li>
                  <strong>Worked BDP Sizing (10 Gbps, 50 ms RTT):</strong>{' '}
                  <code>BDP = 10×10^9 bits/s × 0.05 s / 8 = 62.5 MB</code>. If <code>net.ipv4.tcp_rmem</code> max stays
                  at Linux’s 6 MB default, a single TCP stream can never keep more than 6 MB in flight — throttling
                  throughput to <code>6 MB / 0.05 s ≈ 960 Mbps</code> (&lt;10% of the 10 Gbps link!). Dynamic Right-Sizing
                  (DRS, <code>tcp_moderate_rcvbuf=1</code>) scales receive windows up to <code>2 × BDP</code>{' '}
                  automatically without wasting RAM on idle connections.
                </li>
                <li>
                  <strong>Host TX Bufferbloat (<code>TCP_NOTSENT_LOWAT</code>):</strong> Conversely, letting an edge
                  HTTP/2 proxy or HFT gateway stuff megabytes into <code>tcp_wmem</code> creates 50–200 ms of head-of-line
                  queuing delay behind bulk responses. Setting <code>TCP_NOTSENT_LOWAT</code> (e.g., 16–64 KiB) delays{' '}
                  <code>EPOLLOUT</code> readiness until unsent bytes drain below threshold, while{' '}
                  <code>qdisc sch_fq</code> + <strong>BBR</strong> paces packets smoothly and <strong>TSO/GSO</strong>{' '}
                  (TCP / Generic Segmentation Offload) defers 64 KiB → 1500 B slicing to the NIC.
                </li>
              </ol>
              <Callout kind="production" title="Inspecting Live Socket Memory & Kernel Drops">
                Verify live per-socket buffer pressure via <code>ss -tin</code> (watch{' '}
                <code>skmem:(r...,rb...,t...,tb...)</code> and <code>notsent:</code>) and pinpoint exact kernel drop
                locations via <code>pwru</code>, <code>dropwatch</code>, or{' '}
                <code>perf record -e skb:kfree_skb</code> (<code>SKB_DROP_REASON_SOCKET_RCVBUFF</code>).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'BBR: Congestion-Based Congestion Control & TCP_NOTSENT_LOWAT',
              authors: 'Neal Cardwell, Yuchung Cheng, Eric Dumazet, Van Jacobson',
              venue: 'ACM Queue / Linux Kernel net/ipv4',
              year: 2016,
            },
          ],
        },
        {
          id: 'xdp-tc-ebpf-cilium-vs-iptables',
          title: 'XDP vs. tc eBPF vs. Netfilter/nftables: Why Kubernetes Cilium Replaced iptables',
          subtitle: 'Dropping 24 Mpps DDoS floods before sk_buff exists and turning O(N) kube-proxy rules into O(1) BPF maps.',
          tag: 'Cloud & Security',
          fragments: 3,
          takeaway:
            'XDP runs pre-sk_buff inside the NIC driver for 20+ Mpps/core DDoS & L4 LB; Cilium pairs O(1) eBPF socket/tc maps to eliminate kube-proxy’s O(N) iptables cliff in large Kubernetes clusters.',
          visual: <XdpTcNetfilterVisual />,
          terms: ['XDP', 'XDP_DROP', 'XDP_TX', 'AF_XDP', 'tc eBPF', 'Cilium', 'kube-proxy', 'iptables', 'nftables', 'sockmap'],
          notes: (
            <>
              <p>
                Linux exposes three main programmable packet-processing layers, representing a strict trade-off between{' '}
                <strong>raw speed</strong> and <strong>kernel context</strong>:
              </p>
              <ul>
                <li>
                  <strong>1. Native XDP (NIC Driver Ring — Pre-<code>sk_buff</code>):</strong> Executes JIT-compiled
                  eBPF bytecode directly on the NIC’s DMA buffer (<code>xdp_buff</code>) before a single kernel struct
                  is allocated. Ideal for <strong>DDoS mitigation (Cloudflare L4Drop)</strong> via{' '}
                  <code>XDP_DROP</code>, stateless L4 <strong>DSR (Direct Server Return)</strong> load balancing (
                  <strong>Meta Katran</strong>) via <code>XDP_TX</code>, and HFT / edge capture via{' '}
                  <code>XDP_REDIRECT</code> into <strong><code>AF_XDP</code></strong> userspace rings. Limitation:
                  RX-only and no TCP/IP stack metadata.
                </li>
                <li>
                  <strong>2. <code>tc</code> eBPF (Traffic Control — Post-<code>sk_buff</code>):</strong> Runs on both{' '}
                  <strong>ingress and egress</strong>, has full <code>sk_buff</code> metadata (checksum offloads, GRO,
                  cgroups, container <strong><code>veth</code></strong> virtual Ethernet pairs), and still executes O(1)
                  BPF hash-map lookups at 4–6 Mpps/core.
                </li>
                <li>
                  <strong>3. Netfilter (<code>iptables</code> / <code>nftables</code>):</strong> Deeply integrated
                  stateful firewall and connection tracking (<strong><code>conntrack</code></strong>, which tracks active
                  4-tuple flows for NAT/stateful rules). Legacy <code>iptables</code> stores rules as a flat linear
                  chain: in a Kubernetes cluster with <strong>10,000 Services</strong>, <code>kube-proxy</code> generates
                  tens of thousands of sequential rules — turning every packet into an <strong>O(N)</strong> traversal
                  and making atomic rule updates stall the control plane for seconds!
                </li>
              </ul>
              <Callout kind="production" title="How Kubernetes Cilium Accelerates Service Mesh & Pod Networking">
                <strong>Cilium</strong> eliminates <code>kube-proxy</code>’s <code>iptables</code> chains using three
                eBPF hooks working together: (1) <strong>XDP</strong> at the host NIC for DDoS/nodeport acceleration,
                (2) <strong><code>cgroup/connect4</code> &amp; <code>sendmsg</code></strong> socket-level load balancing
                that translates a Kubernetes ClusterIP directly to a backend Pod IP <em>at syscall time</em> (zero
                per-packet <strong>DNAT</strong> Destination-IP rewriting!), and (3){' '}
                <strong><code>sockops</code> / <code>sockmap</code></strong> (socket-layer eBPF hooks &amp; redirect
                maps) which short-circuit same-node pod-to-pod and Envoy sidecar TCP traffic directly between socket
                buffers, bypassing TCP/IP serialization completely!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The eXpress Data Path: Fast Programmable Packet Processing in the Operating System Kernel',
              authors: 'Toke Høiland-Jørgensen, Jesper Dangaard Brouer, Daniel Borkmann, John Fastabend, Tom Herbert, David Ahern, David Miller',
              venue: 'ACM CoNEXT',
              year: 2018,
            },
          ],
        },
        {
          id: 'xdp-vs-iptables-bufferbloat-check',
          title: 'Prediction Check: Why Native XDP_DROP Outperforms iptables by >150×',
          subtitle: 'Verify where sk_buff allocation and O(N) rule traversal sit in the Linux packet-processing pipeline.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Kubernetes edge node running kube-proxy in iptables mode (10,000 Services) is hit by a 20 Mpps 64-byte UDP flood. Dropping the attack traffic with an iptables DROP rule collapses all cores at ~0.15 Mpps/core, whereas moving the filter to a native XDP_DROP hook drops 20+ Mpps on a single core."
              prompt="Why does native XDP_DROP sustain >150× higher packet drop throughput than iptables on the exact same NIC and CPU?"
              options={[
                {
                  id: 'a',
                  label: 'Native XDP executes directly on raw NIC DMA ring pages (xdp_buff) BEFORE sk_buff allocation, GRO, conntrack, or O(N) linear iptables chain traversal',
                  detail: 'Dropping inside the driver skips ~240 B sk_buff slab alloc/free, L3 routing, and 10,000 sequential rules',
                },
                {
                  id: 'b',
                  label: 'XDP offloads the eBPF bytecode onto the NIC hardware ASIC so the host CPU never sees the packets',
                  detail: 'Driver/native XDP runs JIT-compiled on the host CPU inside NAPI poll; NIC offload is separate hardware-specific mode',
                },
                {
                  id: 'c',
                  label: 'iptables runs in userspace via ptrace, paying two Ring 3 ↔ Ring 0 context switches per packet',
                  detail: 'iptables/Netfilter runs inside Ring 0 kernel SoftIRQ context, not userspace',
                },
                {
                  id: 'd',
                  label: 'XDP_DROP disables the IOMMU and DMA rings so the NIC discards frames over PCIe PIO',
                  detail: 'XDP operates directly on the NAPI RX DMA descriptor ring',
                },
              ]}
              correctId="a"
              explanation="Every packet reaching Netfilter/iptables has already paid NAPI sk_buff allocation (~240 bytes + slab metadata), L2/L3 header parsing, conntrack lookup, and an O(N) walk across tens of thousands of kube-proxy iptables chains (~0.15 Mpps/core). Native XDP_DROP runs inside the NIC driver’s NAPI poll on the raw xdp_buff page BEFORE sk_buff is ever allocated — dropping malicious packets in ~95 CPU cycles (~20–26 Mpps/core) and freeing the rest of the kernel stack for legitimate traffic."
            />
          ),
          terms: ['XDP_DROP', 'xdp_buff', 'sk_buff', 'iptables', 'kube-proxy', 'conntrack'],
          notes: (
            <>
              <p>
                Notice how all three mechanisms in Section 7.4.2 fit together as a cost hierarchy:
              </p>
              <ul>
                <li>
                  <strong>Drop/bounce before <code>sk_buff</code> (Native XDP):</strong> ~20–26 Mpps/core for DDoS
                  filtering and stateless L4 load balancing.
                </li>
                <li>
                  <strong>Inspect/steer with full <code>sk_buff</code> &amp; O(1) maps (<code>tc</code> eBPF /{' '}
                  <code>sockmap</code>):</strong> ~4–6 Mpps/core for Cilium Kubernetes networking without{' '}
                  <code>iptables</code>’s O(N) chain cliff.
                </li>
                <li>
                  <strong>TCP socket delivery &amp; buffer tuning:</strong> Once an accepted flow reaches{' '}
                  <code>struct sock</code>, size <code>tcp_rmem</code> above <code>2 × BDP</code> for WAN throughput and
                  cap <code>TCP_NOTSENT_LOWAT</code> to avoid host TX bufferbloat.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'epoll-multiplexing-and-thundering-herd',
      number: '7.4.3',
      title: 'Event Multiplexing: select/poll vs. epoll, EPOLLET & Capstone Net Stack Lab',
      depth: 'internals',
      summary:
        'Why select/poll hit an O(N) copy/scan cliff, epoll’s kernel RB-tree + O(1) ready list vs. kqueue, a line-by-line CodeWalkthrough of a bug-free EPOLLET drain loop, curing the thundering herd with EPOLLEXCLUSIVE & SO_REUSEPORT, and the 9-stage interactive Kernel RX/Listen/epoll Capstone Simulator.',
      prerequisites: ['Section 7.4.1 (Non-Blocking Sockets)', 'Section 7.4.2 (Kernel RX Path & sk_buff/XDP)'],
      terms: [
        'select',
        'poll',
        'epoll',
        'kqueue',
        'eventpoll',
        'rdllist',
        'ep_poll_callback',
        'EPOLLET',
        'EAGAIN',
        'EPOLLEXCLUSIVE',
        'EPOLLONESHOT',
        'thundering herd',
      ],
      slides: [
        {
          id: 'select-poll-to-epoll-kqueue',
          title: 'From O(N) select()/poll() Cliff to O(1) Kernel Readiness (epoll & kqueue)',
          subtitle: 'How Linux solved C10K→C10M by separating FD registration (RB-tree) from event delivery (rdllist).',
          tag: 'Event Multiplexing',
          fragments: 2,
          takeaway:
            'select() and poll() re-copy and scan all N descriptors on every wait; epoll registers FDs once in a kernel RB-tree so softirq callbacks populate an O(1) ready list, making epoll_wait() O(K) in active connections.',
          visual: <EventMultiplexingVisual />,
          terms: ['select', 'poll', 'epoll', 'kqueue', 'RB-tree', 'rdllist', 'ep_poll_callback', 'Level-Triggered', 'EPOLLET'],
          notes: (
            <>
              <p>
                Consider a modern WebSocket or gRPC gateway holding <strong>100,000 open TCP connections</strong> where
                only <strong>50 sockets</strong> receive packets in any given millisecond:
              </p>
              <ul>
                <li>
                  <strong><code>select()</code> &amp; <code>poll()</code> collapse:</strong> On every single loop
                  iteration, userspace copies an array of 100,000 FDs across the Ring 3 → Ring 0 boundary, the kernel
                  walks all 100,000 <code>struct file</code> pointers to check readiness, and copies all 100,000 entries
                  back — burning O(N) CPU proportional to <em>total idle connections</em> rather than active work.
                </li>
                <li>
                  <strong><code>epoll</code> inverts the architecture:</strong> <code>epoll_create1(EPOLL_CLOEXEC)</code>{' '}
                  creates a kernel <code>struct eventpoll</code> containing an <strong>RB-tree (<code>rbr</code>)</strong>{' '}
                  and a doubly-linked <strong>ready list (<code>rdllist</code>)</strong>. You register each socket{' '}
                  <em>once</em> via <code>epoll_ctl(EPOLL_CTL_ADD)</code>, which installs <code>ep_poll_callback</code>{' '}
                  onto the socket’s waitqueue. When a packet arrives in <code>NET_RX_SOFTIRQ</code>,{' '}
                  <code>sk_data_ready()</code> invokes <code>ep_poll_callback()</code> to splice that socket’s{' '}
                  <code>epitem</code> onto <code>rdllist</code> in <strong>O(1)</strong>. <code>epoll_wait()</code>{' '}
                  simply drains the 50 ready entries in <strong>O(K)</strong>!
                </li>
              </ul>
              <Callout kind="invariant" title="Where epoll Still Bottlenecks (Bridge to Section 7.5: io_uring)">
                <code>epoll</code> solves the O(N) idle-connection cliff, but it remains{' '}
                <strong>readiness-based</strong>: if 50,000 sockets are active every millisecond, you still execute 50,000
                separate <code>recv()</code>/<code>send()</code> syscalls (and cannot asynchronously read buffered disk
                files). That exact trap-rate bottleneck motivates <code>io_uring</code> in Section 7.5!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The C10K Problem & Epoll Internals (fs/eventpoll.c)',
              authors: 'Dan Kegel / Davide Libenzi',
              venue: 'kegel.com & Linux Kernel Source',
              year: 2003,
            },
          ],
        },
        {
          id: 'epollet-drain-loop-codewalkthrough',
          title: 'Code Walkthrough: Production Non-Blocking EPOLLET Drain Loop',
          subtitle: 'Why Edge-Triggered epoll mandates looping until EAGAIN — and how to prevent elephant-flow starvation.',
          tag: 'Code Walkthrough',
          takeaway:
            'In EPOLLET mode, stopping after a single recv() strands unread bytes in sk_receive_queue and hangs the connection forever; always pair O_NONBLOCK with a drain-to-EAGAIN loop and a per-tick fairness cap.',
          visual: (
            <CodeWalkthrough
              title="Correct Non-Blocking EPOLLET Event Handler"
              filename="epoll_et_server.c"
              language="c"
              code={EPOLLET_DRAIN_CODE}
              steps={[
                {
                  title: 'Atomic Non-Blocking Accept + Edge Registration',
                  lines: [1, 2, 3, 4],
                  tag: 'Setup',
                  explanation:
                    'accept4() sets SOCK_NONBLOCK and SOCK_CLOEXEC in one syscall (mandatory: a blocking recv() inside an EPOLLET drain loop would freeze the entire event loop thread!). EPOLLRDHUP lets us detect peer half-closes promptly.',
                },
                {
                  title: 'Mandatory Drain Loop (Never Stop on First Read!)',
                  lines: [10, 11, 12, 13, 16],
                  tag: 'Core Invariant',
                  explanation:
                    'EPOLLET fires ONLY when new data arrives in the kernel buffer. Even if recv() returns fewer bytes than sizeof(buf), you MUST keep looping until recv() returns -1 with EAGAIN — otherwise remaining bytes sit stranded in sk_receive_queue with no future edge event!',
                },
                {
                  title: 'Fairness / Anti-Starvation Budget',
                  lines: [14, 15],
                  tag: 'Production Hygiene',
                  explanation:
                    'A malicious or 10 Gbps elephant flow could continuously refill sk_receive_queue faster than recv() drains it, starving 10,000 other sockets in the loop! Capping bytes per tick (e.g., 256 KiB) and pushing the FD onto an internal user-space ready queue guarantees both fairness and zero missed edges.',
                },
                {
                  title: 'Clean Peer EOF (n == 0) & Signal Retry (EINTR)',
                  lines: [18, 19],
                  tag: 'Edge Cases',
                  explanation:
                    'recv() returning 0 guarantees the peer sent TCP FIN (orderly EOF) — close the FD and free connection state (note: closing the last file description auto-removes it from epoll, though dup()’d FDs require explicit EPOLL_CTL_DEL first!). EINTR means a POSIX signal interrupted the syscall; immediately retry.',
                },
                {
                  title: 'EAGAIN Termination & Fatal Socket Errors',
                  lines: [20, 21],
                  tag: 'Re-Arming Edge',
                  explanation:
                    'Receiving -1 with EAGAIN/EWOULDBLOCK is the ONLY proof that kernel sk_receive_queue is completely empty and safe to return to epoll_wait(). Any other errno (ECONNRESET, ETIMEDOUT) indicates a broken connection that must be torn down.',
                },
              ]}
            />
          ),
          terms: ['EPOLLET', 'SOCK_NONBLOCK', 'SOCK_CLOEXEC', 'EPOLLRDHUP', 'EAGAIN', 'EINTR', 'starvation'],
          notes: (
            <>
              <p>
                The exact same <strong>drain-until-<code>EAGAIN</code></strong> rule applies to{' '}
                <strong><code>accept4()</code></strong> on a listening socket registered with <code>EPOLLET</code>! If
                two clients complete their TCP handshakes simultaneously while the worker is busy, <code>epoll</code>{' '}
                delivers only <em>one</em> edge event on <code>lfd</code>. Calling <code>accept4()</code> once leaves
                the second connection stranded in the Accept Queue until a third client happens to connect!
              </p>
              <Callout kind="pitfall" title="The Subtle dup() / fork() Ghost-Event Trap in epoll">
                <code>epoll</code> tracks the underlying kernel <strong>open file description (<code>struct file</code>)</strong>,
                not merely the integer FD number. If a process calls <code>dup()</code> or <code>fork()</code> and closes
                only one FD without calling <code>epoll_ctl(EPOLL_CTL_DEL)</code> first, the kernel keeps delivering
                events for an FD number you can no longer delete! Always call <code>EPOLL_CTL_DEL</code> before{' '}
                <code>close()</code> whenever FDs may be duplicated.
              </Callout>
            </>
          ),
        },
        {
          id: 'thundering-herd-epollexclusive',
          title: 'Curing the Multi-Worker Thundering Herd: EPOLLEXCLUSIVE, SO_REUSEPORT & EPOLLONESHOT',
          subtitle: 'Preventing 32 cores from waking for 1 incoming connection — and protecting stream order in shared thread pools.',
          tag: 'Multi-Core Scaling',
          fragments: 3,
          takeaway:
            'Use EPOLLEXCLUSIVE to restrict shared-listener wakeups to 1 cache-warm worker, or adopt SO_REUSEPORT thread-per-core sharding (Envoy/NGINX/ScyllaDB) to eliminate shared epoll/accept locks entirely.',
          visual: <ThunderingHerdVisual />,
          terms: ['thundering herd', 'EPOLLEXCLUSIVE', 'WQ_FLAG_EXCLUSIVE', 'SO_REUSEPORT', 'EPOLLONESHOT', 'thread-per-core'],
          notes: (
            <>
              <p>
                Early multi-process servers (like classic NGINX before Linux 3.9) suffered severe thundering-herd
                lock contention when dozens of workers called <code>epoll_wait()</code> on the same inherited listening
                socket, forcing workarounds like a userspace <code>accept_mutex</code> spinlock.
              </p>
              <p>
                Modern Linux provides two clean kernel-level architectures:
              </p>
              <ol>
                <li>
                  <strong>Shared Listening FD + <code>EPOLLEXCLUSIVE</code> (Linux 4.5+):</strong> Adding{' '}
                  <code>EPOLLEXCLUSIVE</code> on <code>EPOLL_CTL_ADD</code> attaches each worker’s <code>epfd</code> to
                  the listening socket’s waitqueue with <code>WQ_FLAG_EXCLUSIVE</code> in LIFO order. When a connection
                  arrives, the kernel wakes only the most recently slept (L1/L2 cache-warm) worker instead of all N
                  workers.
                </li>
                <li>
                  <strong>Shared-Nothing Thread-per-Core (<code>SO_REUSEPORT</code> + Per-Core <code>epoll</code>):</strong>{' '}
                  Used by <strong>Envoy, NGINX, Seastar/ScyllaDB, and Go/Tokio</strong> at extreme scale. Each core runs
                  one pinned worker with its own listening socket, its own <code>epfd</code>, and its own memory
                  allocator — achieving zero cross-core lock bouncing, and pairing cleanly with NIC RSS /{' '}
                  <code>SO_INCOMING_CPU</code> so a packet stays on one CPU core from DMA to userspace response!
                </li>
              </ol>
              <Callout kind="production" title="HFT Low-Latency Twist: Busy-Polling (SO_BUSY_POLL)">
                Even an <code>EPOLLEXCLUSIVE</code> wakeup pays ~2–8 µs of scheduler wakeup + context-switch + interrupt
                jitter. High-frequency trading (HFT) and ultra-low-latency RPC servers either enable{' '}
                <strong><code>SO_BUSY_POLL</code> / <code>SO_PREFER_BUSY_POLL</code></strong> (telling{' '}
                <code>epoll_wait()</code> to poll the NIC’s NAPI queue directly for 50 µs before ever sleeping) or
                bypass the kernel stack entirely via <strong><code>AF_XDP</code> / DPDK / Solarflare OpenOnload</strong>,
                cutting wire-to-userspace latency from ~12 µs down to &lt;1.5 µs!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'EPOLLEXCLUSIVE & Solving the Epoll Thundering Herd',
              authors: 'Jason Baron / Michael Kerrisk',
              venue: 'LWN.net & epoll_ctl(2) man page',
              year: 2016,
            },
          ],
        },
        {
          id: 'epollet-partial-read-check',
          title: 'Prediction Check: The Edge-Triggered (EPOLLET) Connection Hang Bug',
          subtitle: 'Diagnose why switching an event loop from Level-Triggered to Edge-Triggered causes random request timeouts.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A systems engineer switches a C++ RPC server from Level-Triggered (EPOLLIN) to Edge-Triggered (EPOLLIN | EPOLLET) to cut wakeup overhead. The worker’s read callback calls recv(fd, buf, 4096, 0) once per epoll_wait() event and immediately returns to epoll_wait(). Suddenly, requests larger than 4 KiB hang indefinitely until client timeout."
              prompt="Why do requests larger than 4 KiB hang forever under EPOLLET?"
              options={[
                {
                  id: 'a',
                  label: 'EPOLLET fires only on new packet arrival transitions; calling recv(4096) once leaves the remaining bytes unread in sk_receive_queue with no new edge event, so epoll_wait() blocks forever until the client times out',
                  detail: 'EPOLLET mandates looping non-blocking recv() until EAGAIN',
                },
                {
                  id: 'b',
                  label: 'EPOLLET caps the kernel socket receive buffer (sk_receive_queue) to 4096 bytes per socket',
                  detail: 'EPOLLET does not change tcp_rmem sizing',
                },
                {
                  id: 'c',
                  label: 'The kernel automatically closes any EPOLLET socket if userspace fails to read the entire sk_buff in one syscall',
                  detail: 'Linux never auto-closes sockets on partial reads',
                },
                {
                  id: 'd',
                  label: 'EPOLLET requires calling epoll_ctl(EPOLL_CTL_MOD) after every read to re-enable the file descriptor',
                  detail: 'That describes EPOLLONESHOT, not EPOLLET',
                },
              ]}
              correctId="a"
              explanation="When a 6 KiB RPC request arrives in sk_receive_queue, ep_poll_callback() adds the FD to ep->rdllist once. epoll_wait() pops it off rdllist and hands it to userspace. Because the worker only calls recv(fd, buf, 4096) once, 2 KiB remain unread in the kernel buffer — yet in EPOLLET mode the kernel will NOT re-add the FD to rdllist unless new packets arrive. The client has finished sending and waits for a reply while the server sleeps forever in epoll_wait(). The fix is a for (;;) drain loop until recv() returns -1 with EAGAIN (plus a fairness cap that re-queues the FD in userspace)."
            />
          ),
          terms: ['EPOLLET', 'EAGAIN', 'rdllist', 'sk_receive_queue', 'EPOLLONESHOT'],
          notes: (
            <>
              <p>
                Under default <strong>Level-Triggered</strong> mode (<code>EPOLLIN</code>), <code>epoll_wait()</code> keeps
                re-inserting the FD into <code>rdllist</code> as long as <code>sk_receive_queue</code> is non-empty, so
                a single 4 KiB <code>recv()</code> simply wakes again on the next loop iteration. Under{' '}
                <strong>Edge-Triggered (<code>EPOLLET</code>)</strong>, the kernel fires only on state transitions (new
                incoming segments) — so stopping before <code>EAGAIN</code> strands unread bytes forever while the client
                waits for a response.
              </p>
              <p>
                Compare this with <strong><code>EPOLLONESHOT</code></strong> (distractor D): <code>EPOLLONESHOT</code>{' '}
                disables an FD after delivering <em>one</em> event (preventing two threads in a shared-<code>epfd</code>{' '}
                pool from racing on the same TCP stream) and <em>does</em> require <code>EPOLL_CTL_MOD</code> to re-arm.
                By contrast, <code>EPOLLET</code> stays armed automatically — it simply requires draining the buffer to{' '}
                <code>EAGAIN</code> (with an anti-starvation per-tick byte cap) before returning to{' '}
                <code>epoll_wait()</code>!
              </p>
            </>
          ),
        },
        {
          id: 'kernel-net-stack-interactive-lab',
          title: 'Topic 7.4 Capstone Lab: Linux Kernel RX Path, Listen Queues & epoll Simulator',
          subtitle: 'Now that you’ve mastered Listen Queues, sk_buff, XDP/tc eBPF, and EPOLLET, step a live packet from NIC DMA to userspace recv() and inject all three production failure modes.',
          tag: 'Capstone Interactive Lab',
          takeaway:
            'Every layer deeper in the Linux RX stack adds slab allocations, cache misses, and locks; XDP_DROP halts DDoS at ~95 cycles before sk_buff exists, while Accept Queue overflow and EPOLLET partial reads stall connections silently.',
          visual: <KernelNetStackLab />,
          terms: ['NIC Ring', 'XDP_DROP', 'NAPI', 'GRO', 'sk_buff', 'ListenOverflows', 'sk_receive_queue', 'EPOLLET'],
          notes: (
            <>
              <p>
                Run all three fault/optimization experiments in the capstone simulator above and watch the per-stage
                telemetry tie together Sections 7.4.1, 7.4.2, and 7.4.3:
              </p>
              <ol>
                <li>
                  <strong>Toggle <code>XDP_DROP (DDoS)</code>:</strong> Step to Stage 2. Notice that the packet is
                  dropped inside the NIC driver using raw <code>xdp_buff</code> in <strong>~95 cycles</strong> with{' '}
                  <strong>0 bytes of <code>sk_buff</code> allocated</strong> — bypassing NAPI GRO, Netfilter, TCP, and
                  userspace completely to achieve <strong>20–26 Mpps per core</strong>.
                </li>
                <li>
                  <strong>Toggle <code>Accept Queue Full (somaxconn)</code>:</strong> Step to Stage 6. The client’s
                  final handshake <code>ACK</code> traverses L2, L3, and Netfilter only to be{' '}
                  <strong>silently dropped</strong> in <code>tcp_v4_syn_recv_sock()</code> because{' '}
                  <code>sk_ack_backlog == somaxconn</code>, incrementing <code>ListenOverflows</code> and stalling the
                  connection for 1+ seconds.
                </li>
                <li>
                  <strong>Toggle <code>EPOLLET Partial Read</code>:</strong> Step all the way to Stage 9. Watch how
                  calling <code>recv(1024)</code> once on a 2048 B buffer leaves <strong>1024 B stranded</strong> in{' '}
                  <code>sk_receive_queue</code> while <code>epoll</code>’s ready list is now empty — causing the next{' '}
                  <code>epoll_wait()</code> to block forever!
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
