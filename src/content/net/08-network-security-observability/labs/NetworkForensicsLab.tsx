import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  RotateCcw,
  ShieldAlert,
  Terminal,
  Wrench,
  XCircle,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type IncidentId = 'conntrack' | 'pmtud' | 'nagle' | 'backlog';
type TelemetryTab = 'ss' | 'tcpdump' | 'counters' | 'diagnose';

interface TerminalLine {
  text: string;
  tone?: 'normal' | 'accent' | 'warn' | 'danger' | 'ok' | 'muted';
}

interface DiagnosisChoice {
  id: string;
  label: string;
  detail: string;
  whyWrong?: string;
}

interface IncidentMetric {
  label: string;
  before: string;
  after: string;
  beforeTone: 'danger' | 'warn' | 'normal';
}

interface IncidentSpec {
  id: IncidentId;
  shortTitle: string;
  severity: string;
  alertTitle: string;
  symptom: string;
  hostTag: string;
  metrics: IncidentMetric[];
  ssCommand: string;
  ssLines: TerminalLine[];
  ssClue: string;
  tcpdumpCommand: string;
  tcpdumpLines: TerminalLine[];
  tcpdumpClue: string;
  countersCommand: string;
  countersLines: TerminalLine[];
  countersClue: string;
  correctId: string;
  choices: DiagnosisChoice[];
  correctExplanation: string;
  fixCommands: string[];
  postFixSummary: string;
}

const INCIDENTS: IncidentSpec[] = [
  {
    id: 'conntrack',
    shortTitle: '1. K8s nf_conntrack Full',
    severity: 'SEV-1',
    alertTitle: 'Random 1.0 s DNS & API Timeouts Under Pod QPS Burst',
    symptom:
      'Kubernetes worker node serving 42k RPS experiences sporadic 1-second CoreDNS lookups and upstream TCP connect stalls. CPU is 34%, NIC bandwidth <15%, and pod readiness probes flap intermittently.',
    hostTag: 'k8s-worker-019 (Linux 6.6)',
    metrics: [
      { label: 'p99 DNS / Connect', before: '1,004 ms', after: '1.8 ms', beforeTone: 'danger' },
      { label: 'conntrack Usage', before: '131,072 / 131,072 (100%)', after: '131,072 / 524,288 (25%)', beforeTone: 'danger' },
      { label: 'ListenOverflows', before: '0 / sec', after: '0 / sec', beforeTone: 'normal' },
    ],
    ssCommand: 'ss -tin state syn-sent dst 10.96.0.10',
    ssLines: [
      { text: 'State      Recv-Q Send-Q Local Address:Port      Peer Address:Port', tone: 'muted' },
      { text: 'SYN-SENT   0      1      10.244.4.81:49214       10.96.0.10:53', tone: 'warn' },
      { text: '    cubic rto:1000 mss:536 cwnd:10 retrans:0/1 app_limited', tone: 'danger' },
      { text: 'ESTAB      0      0      10.244.4.81:51092       10.96.0.10:443', tone: 'normal' },
      { text: '    cubic wscale:7,7 rto:201 rtt:0.32/0.08 cwnd:10 bytes_acked:1842', tone: 'ok' },
    ],
    ssClue:
      'Existing established sockets show a clean 0.32 ms RTT, while brand-new connections stall in SYN-SENT with an exact 1,000 ms initial RTO retransmission.',
    tcpdumpCommand: 'tcpdump -i any -nn -ttt "(port 53 or tcp[tcpflags] & tcp-syn != 0)"',
    tcpdumpLines: [
      { text: '00:00.000000 veth3a91c0 In  IP 10.244.4.81.48120 > 10.96.0.10.53: 39104+ A? ledger.svc.cluster.local.', tone: 'normal' },
      { text: '  [No matching eth0 Out: dropped in PREROUTING nf_conntrack_in — NO FREE SLOT before DNAT/TX]', tone: 'danger' },
      { text: '00:01.001842 veth3a91c0 In  IP 10.244.4.81.48120 > 10.96.0.10.53: 39104+ A? ledger.svc.cluster.local.', tone: 'warn' },
      { text: '00:01.001910 eth0       Out IP 10.244.4.81.48120 > 10.244.2.9.53: 39104+ A? ledger.svc.cluster.local. (DNAT ok)', tone: 'ok' },
      { text: '00:01.002310 veth3a91c0 Out IP 10.96.0.10.53 > 10.244.4.81.48120: 39104 1/0/0 A 10.96.44.12', tone: 'ok' },
    ],
    tcpdumpClue:
      'Capturing on `-i any` catches pod ingress on `veth3a91c0` (before PREROUTING Netfilter) with no matching `eth0 Out` egress—proving the packet was dropped inside Netfilter before DNAT/TX, then succeeded 1 s later when a slot expired.',
    countersCommand: 'dmesg | tail -n 2 && sysctl net.netfilter.nf_conntrack_{count,max} && nstat -az TcpExtListenDrops && ethtool -S eth0 | grep rx_missed',
    countersLines: [
      { text: '[88412.409112] nf_conntrack: nf_conntrack: table full, dropping packet', tone: 'danger' },
      { text: '[88412.411004] nf_conntrack: nf_conntrack: table full, dropping packet', tone: 'danger' },
      { text: 'net.netfilter.nf_conntrack_count = 131072', tone: 'danger' },
      { text: 'net.netfilter.nf_conntrack_max = 131072', tone: 'warn' },
      { text: 'TcpExtListenDrops                 0                  0.0', tone: 'ok' },
      { text: 'rx_missed_errors: 0', tone: 'ok' },
    ],
    countersClue:
      'Smoking gun: nf_conntrack_count == nf_conntrack_max (131,072) and dmesg logs "table full, dropping packet". Zero NIC ring drops and zero listen queue drops rule out hardware or accept-queue saturation.',
    correctId: 'conntrack-exhaustion',
    choices: [
      {
        id: 'nic-ring',
        label: 'NIC RX ring buffer overflow under packet burst',
        detail: 'Hardware descriptor ring too small for 42k RPS ingress.',
        whyWrong: 'ethtool -S shows rx_missed_errors: 0, proving the NIC DMA ring did not drop packets.',
      },
      {
        id: 'accept-queue',
        label: 'TCP listen backlog (somaxconn) saturation on CoreDNS',
        detail: 'Server accept() loop cannot drain completed handshakes.',
        whyWrong: 'nstat shows TcpExtListenDrops = 0, and UDP port 53 DNS queries (connectionless) are also dropping.',
      },
      {
        id: 'conntrack-exhaustion',
        label: 'Linux nf_conntrack table exhaustion (stateful NAT overflow)',
        detail: 'High short-lived DNS/pod flow churn filled all 131,072 stateful Netfilter slots.',
      },
      {
        id: 'pmtud',
        label: 'Path MTU Discovery (PMTUD) blackhole on cluster overlay',
        detail: 'Large packets with DF bit set are dropped silently.',
        whyWrong: 'Tiny 60 B SYN packets and 72 B DNS queries are dropping — well below any tunnel MTU.',
      },
    ],
    correctExplanation:
      'kube-proxy iptables DNAT requires a stateful nf_conntrack entry for every pod flow (including every UDP DNS lookup!). When nf_conntrack_count hits nf_conntrack_max, the kernel silently drops new packets before routing/NAT until old entries expire.',
    fixCommands: [
      'sysctl -w net.netfilter.nf_conntrack_max=524288',
      'echo 131072 > /sys/module/nf_conntrack/parameters/hashsize',
      '# Long-term: enable NodeLocal DNSCache (NOTRACK) or Cilium eBPF kube-proxy replacement',
    ],
    postFixSummary:
      'Table headroom restored (25% used) and hash bucket ratio held at 4:1. Zero conntrack drops; p99 DNS & connect latency returns to 1.8 ms.',
  },
  {
    id: 'pmtud',
    shortTitle: '2. PMTUD Blackhole',
    severity: 'SEV-1',
    alertTitle: 'Ping & /healthz Pass, Every >1.45 KB HTTPS Response Hangs',
    symptom:
      'After routing cross-region traffic through a new WireGuard/VXLAN tunnel (MTU 1400), 64 B ICMP pings and tiny 128 B JSON healthchecks succeed cleanly, but every normal HTTPS API payload >1450 B freezes forever until client timeout.',
    hostTag: 'api-gw-eu-04 (eth0 MTU 1500 → tunnel MTU 1400)',
    metrics: [
      { label: 'Large JSON API (>2 KB)', before: 'HANG (30,000 ms timeout)', after: '14.2 ms', beforeTone: 'danger' },
      { label: 'Effective TCP MSS', before: '1448 B (exceeds tunnel!)', after: '1360 B SYN (1348 B w/ TS)', beforeTone: 'danger' },
      { label: 'Retransmits / Req', before: '5+ (exponential backoff)', after: '0', beforeTone: 'warn' },
    ],
    ssCommand: 'ss -tin dst 198.51.100.42',
    ssLines: [
      { text: 'ESTAB  0  4344  10.10.2.15:443  198.51.100.42:53820', tone: 'warn' },
      { text: '    cubic wscale:7,7 rto:3200 rtt:12.4/1.1 mss:1448 pmtu:1500 rcvmss:536 advmss:1448', tone: 'danger' },
      { text: '    cwnd:10 bytes_acked:518 bytes_received:312 unacked:3 retrans:1/5', tone: 'danger' },
      { text: '    segs_out:11 segs_in:6 data_segs_out:8 pacing_rate 11.2Mbps', tone: 'normal' },
    ],
    ssClue:
      'TLS handshake succeeded (bytes_acked:518, rtt:12.4 ms), but Send-Q holds 4,344 unsent/unacked bytes with mss:1448, pmtu:1500, and retrans:1/5 climbing into 3.2 s RTO.',
    tcpdumpCommand: 'tcpdump -i eth0 -nn -ttt "host 198.51.100.42"',
    tcpdumpLines: [
      { text: '00:00.000000 IP 198.51.100.42.53820 > 10.10.2.15.443: Flags [S], options [mss 1460], length 0', tone: 'normal' },
      { text: '00:00.012400 IP 10.10.2.15.443 > 198.51.100.42.53820: Flags [P.], seq 1:519, length 518 (TLS)', tone: 'ok' },
      { text: '00:00.013100 IP 10.10.2.15.443 > 198.51.100.42.53820: Flags [.], seq 519:1967, length 1448 [DF]', tone: 'danger' },
      { text: '00:00.214010 IP 10.10.2.15.443 > 198.51.100.42.53820: Flags [.], seq 519:1967, length 1448 [DF] (Retx)', tone: 'danger' },
      { text: '00:00.618200 IP 10.10.2.15.443 > 198.51.100.42.53820: Flags [.], seq 519:1967, length 1448 [DF] (Retx)', tone: 'danger' },
      { text: '  (0 ACKs received, 0 ICMP Type 3 Code 4 Fragmentation Needed packets observed)', tone: 'warn' },
    ],
    tcpdumpClue:
      'Small TLS records (518 B) pass fine, but the very first 1448-byte segment with the IPv4 Don\'t Fragment [DF] flag set is retransmitted repeatedly with total silence.',
    countersCommand: 'nstat -az TcpExtTCPTimeouts TcpExtTCPLostRetransmit IcmpInDestUnreachs IcmpMsgInType3 && ip -s link show eth0',
    countersLines: [
      { text: 'TcpExtTCPTimeouts                 642                18.4/s', tone: 'danger' },
      { text: 'TcpExtTCPLostRetransmit           498                14.1/s', tone: 'danger' },
      { text: 'IcmpInDestUnreachs                0                  0.0/s  # Type 3 (incl. Code 4 Frag Needed) blocked!', tone: 'warn' },
      { text: 'IcmpMsgInType3                    0                  0.0/s', tone: 'warn' },
      { text: 'RX: bytes 18429012  packets 194020  errors 0  dropped 0', tone: 'ok' },
    ],
    countersClue:
      'Both IcmpInDestUnreachs and IcmpMsgInType3 are 0: an intermediate firewall is blindly dropping ICMP Type 3 (including Code 4 Fragmentation Needed)—breaking classic Path MTU Discovery.',
    correctId: 'pmtud-blackhole',
    choices: [
      {
        id: 'nagle-delay',
        label: 'Nagle\'s algorithm + 40 ms Delayed ACK stall',
        detail: 'Sender buffers small writes waiting for ACK.',
        whyWrong: 'Nagle only delays sub-MSS segments for ~40 ms and never causes infinite retransmits of full 1448-byte packets.',
      },
      {
        id: 'pmtud-blackhole',
        label: 'PMTUD Blackhole (oversized [DF] segments + blocked ICMP Type 3 Code 4)',
        detail: 'Tunnel encapsulation shrinks MTU to 1400 B, but blocked ICMP prevents sender from lowering MSS.',
      },
      {
        id: 'conntrack-full',
        label: 'Stateful firewall nf_conntrack overflow',
        detail: 'New connections dropped due to full NAT table.',
        whyWrong: 'Every connection completes its TCP + TLS handshake cleanly; only packets >1400 B fail.',
      },
      {
        id: 'rwnd-zero',
        label: 'Receiver TCP Zero Window (rwnd_limited)',
        detail: 'Client application stopped reading from its socket buffer.',
        whyWrong: 'tcpdump shows zero ACKs returning (no win 0 announcements), and ss -ti shows retransmissions rather than zero-window probes.',
      },
    ],
    correctExplanation:
      'Outer VXLAN/WireGuard headers consume 50–100 bytes of the 1500 B Ethernet MTU. When a 1500 B IPv4 packet with [DF] hits the 1400 B tunnel interface, the router drops it and sends ICMP Type 3 Code 4 — but an overzealous firewall dropped that ICMP error, creating a PMTUD blackhole.',
    fixCommands: [
      'sysctl -w net.ipv4.tcp_mtu_probing=1   # Enable RFC 4821 PLPMTUD blackhole detection',
      'iptables -t mangle -A FORWARD -p tcp --tcp-flags SYN,RST SYN -j TCPMSS --clamp-mss-to-pmtu',
      '# Permit ICMP Type 3 Code 4 (IPv4) & ICMPv6 Type 2 (Packet Too Big) on edge firewall',
    ],
    postFixSummary:
      'SYN MSS clamped to 1360 B (1348 B effective payload with 12 B TCP timestamps on MTU 1400) and PLPMTUD enabled. Full HTTPS JSON responses complete in 14.2 ms with 0 retransmits.',
  },
  {
    id: 'nagle',
    shortTitle: '3. 40 ms RPC Cliff',
    severity: 'SEV-2',
    alertTitle: 'Every Microservice RPC Hits an Exact 40.2 ms Latency Floor',
    symptom:
      'A newly deployed Go/C++ pricing client sends a 24-byte frame header followed by a 184-byte protobuf body over a reused TCP connection. Datacenter ping RTT is 0.2 ms, yet p50/p99 RPC latency sits pinned at 40.2 ms.',
    hostTag: 'pricing-client-07 (intra-AZ 10 GbE)',
    metrics: [
      { label: 'RPC p50 / p99 Latency', before: '40.2 ms / 40.5 ms', after: '0.31 ms / 0.38 ms', beforeTone: 'danger' },
      { label: 'TCP Retransmits', before: '0', after: '0', beforeTone: 'normal' },
      { label: 'DelayedACKs / sec', before: '1,240 / sec', after: '0 / sec', beforeTone: 'warn' },
    ],
    ssCommand: 'ss -tin dst 10.40.8.22',
    ssLines: [
      { text: 'ESTAB  0  208  10.40.1.9:58410  10.40.8.22:9090', tone: 'warn' },
      { text: '    cubic wscale:7,7 rto:201 rtt:0.21/0.04 ato:40 mss:1448 cwnd:10', tone: 'danger' },
      { text: '    bytes_sent:248 bytes_acked:224 notsent:184 unacked:1 retrans:0/0', tone: 'warn' },
      { text: '    # Send-Q=208 (24 B unacked + 184 B notsent). Mainline ss -ti omits TCP_NODELAY; verify via getsockopt/app/eBPF.', tone: 'accent' },
    ],
    ssClue:
      'RTT is 0.21 ms with 0 retransmits, yet Send-Q holds 208 B (24 B unacked + 184 B notsent) while unacked:1 stalls. Note: mainline ss -ti does not print TCP_NODELAY directly—combine unacked:1 + notsent:184 here with the 40 ms server Delayed ACK (`ato:40`) gap in tcpdump.',
    tcpdumpCommand: 'tcpdump -i eth0 -nn -ttt "host 10.40.8.22 and port 9090"',
    tcpdumpLines: [
      { text: '00:00.000000 IP 10.40.1.9.58410 > 10.40.8.22.9090: Flags [P.], seq 1:25, length 24   (header)', tone: 'normal' },
      { text: '  ... 40.012 ms of COMPLETE WIRE SILENCE (Client Nagle holds 184 B; Server ato:40 holds ACK!) ...', tone: 'danger' },
      { text: '00:00.040012 IP 10.40.8.22.9090 > 10.40.1.9.58410: Flags [.], ack 25, win 501       (40ms ACK!)', tone: 'danger' },
      { text: '00:00.040089 IP 10.40.1.9.58410 > 10.40.8.22.9090: Flags [P.], seq 25:209, length 184 (body)', tone: 'warn' },
      { text: '00:00.040295 IP 10.40.8.22.9090 > 10.40.1.9.58410: Flags [P.], seq 1:97, ack 209, length 96', tone: 'ok' },
    ],
    tcpdumpClue:
      'Classic write-write-read deadlock: 24 B header flies immediately, client Nagle buffers the 184 B body waiting for an ACK, while the server cannot reply without the body so its Delayed ACK timer (`ato:40`) holds the ACK for 40 ms!',
    countersCommand: 'nstat -az TcpExtDelayedACKs TcpRetransSegs && ethtool -S eth0 | grep rx_missed',
    countersLines: [
      { text: 'TcpExtDelayedACKs                 74812              1240.0/s', tone: 'danger' },
      { text: 'TcpRetransSegs                    0                  0.0/s', tone: 'ok' },
      { text: 'TcpExtListenOverflows             0                  0.0/s', tone: 'ok' },
      { text: 'rx_missed_errors: 0', tone: 'ok' },
    ],
    countersClue:
      'Zero drops and zero retransmits, while TcpExtDelayedACKs increments 1:1 with every RPC. The 40 ms stall is pure protocol timer interaction, not network congestion.',
    correctId: 'nagle-delayed-ack',
    choices: [
      {
        id: 'bufferbloat',
        label: 'Switch queueing delay / Bufferbloat on ToR switch',
        detail: 'Deep switch buffers adding 40 ms of queueing latency.',
        whyWrong: 'ss -ti reports rtt:0.21 ms and the response returns 0.20 ms after the body is finally sent — the fabric has zero queueing.',
      },
      {
        id: 'dns-timeout',
        label: 'CoreDNS UDP lookup timeout',
        detail: 'Periodic DNS resolution adding latency.',
        whyWrong: 'The RPC runs over an already-established persistent TCP socket with 0 DNS traffic involved.',
      },
      {
        id: 'backlog-overflow',
        label: 'Server listen backlog overflow',
        detail: 'Accept queue drops causing SYN retries.',
        whyWrong: 'No new handshakes occur on this reused connection, and TcpExtListenOverflows is 0.',
      },
      {
        id: 'nagle-delayed-ack',
        label: 'Nagle\'s Algorithm + Linux 40 ms Delayed ACK deadlock',
        detail: 'Two back-to-back small write() syscalls without TCP_NODELAY collide with the receiver\'s 40 ms delayed ACK timer.',
      },
    ],
    correctExplanation:
      'Nagle\'s algorithm forbids sending a second sub-MSS packet while any data is unacknowledged. Meanwhile, the server\'s Delayed ACK waits up to 40 ms (Linux TCP_DELACK_MIN) to piggyback the ACK on a reply—which it cannot generate until it receives the second write!',
    fixCommands: [
      'int one = 1; setsockopt(fd, IPPROTO_TCP, TCP_NODELAY, &one, sizeof(one));',
      '// Even better: coalesce header + body into one syscall via writev() / sendmsg()',
    ],
    postFixSummary:
      'TCP_NODELAY enabled and header+body vectored via writev(). The 40 ms timer deadlock disappears completely: RPC p99 falls from 40.5 ms to 0.38 ms (106× faster).',
  },
  {
    id: 'backlog',
    shortTitle: '4. TCP Listen Backlog',
    severity: 'SEV-1',
    alertTitle: 'New Connections Stall 1–3 s Under Traffic Spike at 0% App CPU',
    symptom:
      'During a flash sale spike, new TLS clients hit 1 s / 3 s connect timeouts and HTTP 502s from the load balancer, yet the backend app server shows 0% CPU (workers blocked on a slow DB mutex) and existing keep-alive sockets still transfer data.',
    hostTag: 'checkout-svc-12 (port 8443)',
    metrics: [
      { label: 'TCP Connect p99', before: '3,012 ms (SYN retries)', after: '0.9 ms', beforeTone: 'danger' },
      { label: 'Accept Queue (Recv-Q/Send-Q)', before: '129 / 128 (SATURATED)', after: '8 / 4096 (0.2%)', beforeTone: 'danger' },
      { label: 'ListenOverflows', before: '4,812 (climbing!)', after: '0 / sec', beforeTone: 'danger' },
    ],
    ssCommand: 'ss -lnt sport = :8443',
    ssLines: [
      { text: 'State   Recv-Q  Send-Q   Local Address:Port   Peer Address:Port', tone: 'muted' },
      { text: 'LISTEN  129     128      0.0.0.0:8443         0.0.0.0:*', tone: 'danger' },
      { text: '  # For LISTEN sockets: Recv-Q = current completed accept queue depth', tone: 'accent' },
      { text: '  # Send-Q = effective backlog cap = min(listen(fd, backlog), net.core.somaxconn)', tone: 'accent' },
    ],
    ssClue:
      'For LISTEN sockets, ss reuses Recv-Q/Send-Q to show the accept queue! Recv-Q (129) > Send-Q (128) proves the completed-connection accept queue is 100% full.',
    tcpdumpCommand: 'tcpdump -i eth0 -nn -ttt "tcp port 8443 and host 10.80.1.5"',
    tcpdumpLines: [
      { text: '00:00.000000 IP 10.80.1.5.54012 > 10.80.9.12.8443: Flags [S], seq 91000', tone: 'normal' },
      { text: '00:00.000240 IP 10.80.9.12.8443 > 10.80.1.5.54012: Flags [S.], seq 44100, ack 91001', tone: 'normal' },
      { text: '00:00.000410 IP 10.80.1.5.54012 > 10.80.9.12.8443: Flags [.], ack 44101  (Client thinks ESTAB!)', tone: 'warn' },
      { text: '  [Server kernel drops final ACK because accept queue is full (129/128)!]', tone: 'danger' },
      { text: '00:01.024100 IP 10.80.9.12.8443 > 10.80.1.5.54012: Flags [S.], seq 44100, ack 91001 (Retx!)', tone: 'danger' },
    ],
    tcpdumpClue:
      'Client sends the final ACK and believes the connection is ESTABLISHED, but the server silently drops the ACK and retransmits SYN-ACK 1 second later because the accept queue cannot enqueue the child socket.',
    countersCommand: 'nstat -az TcpExtListenOverflows TcpExtListenDrops && sysctl net.core.somaxconn',
    countersLines: [
      { text: 'TcpExtListenOverflows             4812               142.0/s', tone: 'danger' },
      { text: 'TcpExtListenDrops                 4812               142.0/s', tone: 'danger' },
      { text: 'net.core.somaxconn = 128', tone: 'warn' },
      { text: 'net.netfilter.nf_conntrack_count = 14200 / 262144 (5.4% - healthy)', tone: 'ok' },
    ],
    countersClue:
      'TcpExtListenOverflows and TcpExtListenDrops climb together at 142/sec while net.core.somaxconn is stuck at 128. Conntrack is at 5.4%, cleanly ruling out firewall exhaustion.',
    correctId: 'listen-backlog-overflow',
    choices: [
      {
        id: 'listen-backlog-overflow',
        label: 'TCP Accept Queue (Listen Backlog) overflow',
        detail: 'App cannot call accept() fast enough and backlog is capped at min(listen(), somaxconn) = 128.',
      },
      {
        id: 'conntrack-table',
        label: 'nf_conntrack table exhaustion',
        detail: 'Stateful firewall dropping incoming SYNs.',
        whyWrong: 'nf_conntrack is only 5.4% utilized (14,200 / 262,144), and SYN-ACKs are being sent.',
      },
      {
        id: 'syn-flood',
        label: 'External volumetric SYN flood DDoS attack',
        detail: 'Spoofed half-open SYNs exhausting the SYN queue.',
        whyWrong: 'Clients complete the 3-way handshake with a valid final ACK; it is the completed accept queue (TcpExtListenOverflows) that is overflowing, not half-open SYN slots.',
      },
      {
        id: 'pmtud-drop',
        label: 'MTU mismatch dropping TLS handshake packets',
        detail: 'Packets >1400 B dropped on tunnel.',
        whyWrong: 'The drop happens on a 0-byte TCP ACK segment right after SYN-ACK before any large TLS record is sent.',
      },
    ],
    correctExplanation:
      'Linux splits listening state into the SYN queue (half-open) and the Accept queue (completed handshakes waiting for accept()). Because workers stalled on DB locks and somaxconn/listen() capped the queue at 128, incoming final ACKs were silently dropped (tcp_abort_on_overflow=0), triggering 1 s → 3 s retries.',
    fixCommands: [
      'sysctl -w net.core.somaxconn=4096 net.ipv4.tcp_max_syn_backlog=4096',
      '// Raise app backlog too: listen(fd, 4096) — kernel uses min(app_backlog, somaxconn)',
      '// Decouple non-blocking accept() loop from DB-blocked worker threads',
    ],
    postFixSummary:
      'Accept queue cap raised to 4,096 and accept() decoupled onto a dedicated epoll thread. Recv-Q stays <12, TcpExtListenOverflows drops to 0/sec, and connect p99 falls to 0.9 ms.',
  },
];

const LINE_COLOR: Record<NonNullable<TerminalLine['tone']>, string> = {
  normal: 'var(--text)',
  accent: 'var(--accent)',
  warn: 'var(--warn)',
  danger: 'var(--danger)',
  ok: 'var(--ok)',
  muted: 'var(--text-muted)',
};

export function NetworkForensicsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [incidentId, setIncidentId] = useState<IncidentId>('conntrack');
  const [tab, setTab] = useState<TelemetryTab>('ss');
  const [selectedChoice, setSelectedChoice] = useState<Record<IncidentId, string | null>>({
    conntrack: null,
    pmtud: null,
    nagle: null,
    backlog: null,
  });
  const [fixedMap, setFixedMap] = useState<Record<IncidentId, boolean>>({
    conntrack: false,
    pmtud: false,
    nagle: false,
    backlog: false,
  });
  const [visitedTabs, setVisitedTabs] = useState<
    Record<IncidentId, Record<'ss' | 'tcpdump' | 'counters', boolean>>
  >({
    conntrack: { ss: true, tcpdump: false, counters: false },
    pmtud: { ss: false, tcpdump: false, counters: false },
    nagle: { ss: false, tcpdump: false, counters: false },
    backlog: { ss: false, tcpdump: false, counters: false },
  });
  const [showAlertOnDiagnose, setShowAlertOnDiagnose] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const incident = INCIDENTS.find((i) => i.id === incidentId) ?? INCIDENTS[0];
  const chosenId = selectedChoice[incidentId];
  const isDiagnosed = chosenId === incident.correctId;
  const isFixed = fixedMap[incidentId];
  const solvedCount = INCIDENTS.filter((i) => fixedMap[i.id]).length;

  useGSAP(
    () => {
      if (reducedMotion || !panelRef.current) return;
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.4, y: 6 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
      );
    },
    { dependencies: [incidentId, tab] }
  );

  useGSAP(
    () => {
      if (reducedMotion || !feedbackRef.current || !chosenId) return;
      if (chosenId !== incident.correctId) {
        gsap.fromTo(
          feedbackRef.current,
          { x: -6 },
          { x: 0, duration: 0.3, ease: 'elastic.out(1, 0.35)' }
        );
      } else {
        gsap.fromTo(
          feedbackRef.current,
          { opacity: 0, scale: 0.98 },
          { opacity: 1, scale: 1, duration: 0.22, ease: 'power2.out' }
        );
      }
    },
    { dependencies: [chosenId, isFixed] }
  );

  const handleSelectIncident = (id: IncidentId) => {
    setIncidentId(id);
    setTab('ss');
    setShowAlertOnDiagnose(false);
    setVisitedTabs((prev) => ({
      ...prev,
      [id]: { ...prev[id], ss: true },
    }));
  };

  const handleSelectTab = (nextTab: TelemetryTab) => {
    setTab(nextTab);
    if (nextTab !== 'diagnose') {
      setVisitedTabs((prev) => ({
        ...prev,
        [incidentId]: { ...prev[incidentId], [nextTab]: true },
      }));
    }
  };

  const handleChooseDiagnosis = (choiceId: string) => {
    setSelectedChoice((prev) => ({ ...prev, [incidentId]: choiceId }));
  };

  const handleApplyFix = () => {
    setFixedMap((prev) => ({ ...prev, [incidentId]: true }));
  };

  const handleResetAll = () => {
    setSelectedChoice({ conntrack: null, pmtud: null, nagle: null, backlog: null });
    setFixedMap({ conntrack: false, pmtud: false, nagle: false, backlog: false });
    setVisitedTabs({
      conntrack: { ss: true, tcpdump: false, counters: false },
      pmtud: { ss: false, tcpdump: false, counters: false },
      nagle: { ss: false, tcpdump: false, counters: false },
      backlog: { ss: false, tcpdump: false, counters: false },
    });
    setShowAlertOnDiagnose(false);
    setTab('ss');
  };

  const wrongChoiceObj =
    chosenId && chosenId !== incident.correctId
      ? incident.choices.find((c) => c.id === chosenId)
      : null;

  return (
    <CustomLab
      title="Staff Engineer Production Network Incident Triage Lab"
      badge={`${solvedCount} / ${INCIDENTS.length} Resolved`}
      actions={
        <button type="button" className="step-btn" onClick={handleResetAll}>
          <RotateCcw size={13} /> Reset Lab
        </button>
      }
    >
      {/* Incident selector strip */}
      <div className="step-pills">
        {INCIDENTS.map((item) => {
          const active = item.id === incidentId;
          const resolved = fixedMap[item.id];
          return (
            <button
              key={item.id}
              type="button"
              className={`step-pill ${active ? 'active' : ''}`}
              onClick={() => handleSelectIncident(item.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                borderColor: resolved && !active ? 'var(--ok-border)' : undefined,
                color: resolved && !active ? 'var(--ok)' : undefined,
              }}
            >
              {resolved ? <CheckCircle2 size={13} /> : <AlertTriangle size={12} />}
              <span>{item.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Live Pager Banner + Key Metrics (auto-compacts on Diagnose tab for 1440×900 fit) */}
      <div
        className={`lab-banner ${isFixed ? 'lab-banner--ok' : 'lab-banner--danger'}`}
        style={{
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: tab === 'diagnose' && !showAlertOnDiagnose ? '0.28rem' : '0.45rem',
          padding: tab === 'diagnose' && !showAlertOnDiagnose ? '0.42rem 0.7rem' : undefined,
        }}
      >
        <div
          style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 700 }}>
            {isFixed ? (
              <CheckCircle2 size={15} style={{ color: 'var(--ok)' }} />
            ) : (
              <ShieldAlert size={15} style={{ color: 'var(--danger)' }} />
            )}
            <span className="mono" style={{ color: isFixed ? 'var(--ok)' : 'var(--danger)' }}>
              [{isFixed ? 'MITIGATED' : incident.severity}]
            </span>
            <span>{incident.alertTitle}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {incident.hostTag}
            </span>
            {tab === 'diagnose' && (
              <button
                type="button"
                className="step-btn"
                style={{ padding: '0.15rem 0.45rem', fontSize: '0.7rem' }}
                onClick={() => setShowAlertOnDiagnose((v) => !v)}
              >
                {showAlertOnDiagnose ? 'Hide Alert' : 'Show Alert'}
              </button>
            )}
          </div>
        </div>

        {(tab !== 'diagnose' || showAlertOnDiagnose) && (
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
            {incident.symptom}
          </div>
        )}

        <div className="lab-grid-3" style={{ width: '100%', gap: '0.45rem', marginTop: '0.05rem' }}>
          {incident.metrics.map((m) => (
            <div
              key={m.label}
              style={{
                background: 'var(--bg-elevated)',
                border: `1px solid ${
                  isFixed
                    ? 'var(--ok-border)'
                    : m.beforeTone === 'danger'
                    ? 'var(--danger-border)'
                    : 'var(--border)'
                }`,
                borderRadius: 'var(--radius-sm)',
                padding: tab === 'diagnose' && !showAlertOnDiagnose ? '0.24rem 0.5rem' : '0.35rem 0.55rem',
                display: tab === 'diagnose' && !showAlertOnDiagnose ? 'flex' : 'block',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {m.label}
              </div>
              <div
                className="mono"
                style={{
                  fontSize: tab === 'diagnose' && !showAlertOnDiagnose ? '0.73rem' : '0.78rem',
                  fontWeight: 700,
                  color: isFixed
                    ? 'var(--ok)'
                    : m.beforeTone === 'danger'
                    ? 'var(--danger)'
                    : m.beforeTone === 'warn'
                    ? 'var(--warn)'
                    : 'var(--text)',
                }}
              >
                {isFixed ? m.after : m.before}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tool Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {(
          [
            { id: 'ss', label: '1. ss -ti / -lnt', icon: Activity },
            { id: 'tcpdump', label: '2. tcpdump Capture', icon: Terminal },
            { id: 'counters', label: '3. nstat / ethtool -S / dmesg', icon: Cpu },
            { id: 'diagnose', label: '4. Diagnosis & Fix', icon: Wrench },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          const inspected = t.id !== 'diagnose' && visitedTabs[incidentId][t.id];
          return (
            <button
              key={t.id}
              type="button"
              className={`step-btn ${active ? 'primary' : ''}`}
              onClick={() => handleSelectTab(t.id)}
            >
              <Icon size={13} />
              <span>{t.label}</span>
              {inspected && (
                <span
                  aria-label="Inspected"
                  style={{
                    color: active ? 'inherit' : 'var(--ok)',
                    fontWeight: 700,
                    marginLeft: '0.15rem',
                  }}
                >
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      <div ref={panelRef}>
        {tab !== 'diagnose' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div className="code-frame">
              <div className="code-frame-bar">
                <span className="mono">
                  $ {tab === 'ss' ? incident.ssCommand : tab === 'tcpdump' ? incident.tcpdumpCommand : incident.countersCommand}
                </span>
                <span>{incident.hostTag}</span>
              </div>
              <div
                className="code-lines"
                style={{ padding: '0.55rem 0.85rem', fontSize: '0.77rem', lineHeight: 1.55 }}
              >
                {(tab === 'ss'
                  ? incident.ssLines
                  : tab === 'tcpdump'
                  ? incident.tcpdumpLines
                  : incident.countersLines
                ).map((line, idx) => (
                  <div
                    key={idx}
                    style={{
                      color: LINE_COLOR[line.tone ?? 'normal'],
                      fontWeight: line.tone === 'danger' || line.tone === 'accent' ? 600 : 400,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                    }}
                  >
                    {line.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="lab-banner" style={{ fontSize: '0.8rem', padding: '0.5rem 0.75rem' }}>
              <div>
                <strong style={{ color: 'var(--accent)' }}>Telemetry Readout: </strong>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {tab === 'ss'
                    ? incident.ssClue
                    : tab === 'tcpdump'
                    ? incident.tcpdumpClue
                    : incident.countersClue}
                </span>
              </div>
              <button
                type="button"
                className="step-btn active"
                onClick={() =>
                  handleSelectTab(tab === 'ss' ? 'tcpdump' : tab === 'tcpdump' ? 'counters' : 'diagnose')
                }
              >
                {tab === 'counters' ? 'Proceed to Diagnosis →' : 'Next Tool →'}
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 650, color: 'var(--text)' }}>
              Based on <code className="mono">ss</code>, <code className="mono">tcpdump</code>, and kernel counters, select the exact root cause:
            </div>

            <div className="check-options" style={{ gap: '0.36rem' }}>
              {incident.choices.map((choice, idx) => {
                const isSelected = chosenId === choice.id;
                const isRight = choice.id === incident.correctId;
                let cls = '';
                if (chosenId) {
                  if (isRight && (isSelected || isDiagnosed)) cls = 'correct';
                  else if (isSelected && !isRight) cls = 'wrong';
                }
                return (
                  <button
                    key={choice.id}
                    type="button"
                    className={`check-option ${cls}`}
                    style={{ padding: '0.4rem 0.65rem' }}
                    onClick={() => handleChooseDiagnosis(choice.id)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
                      <span className="check-opt-badge mono">{String.fromCharCode(65 + idx)}</span>
                      <span style={{ fontWeight: 650 }}>{choice.label}</span>
                    </div>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        color: 'var(--text-muted)',
                        marginTop: '0.1rem',
                        paddingLeft: '1.65rem',
                      }}
                    >
                      {choice.detail}
                    </div>
                  </button>
                );
              })}
            </div>

            {chosenId && (
              <div
                ref={feedbackRef}
                className={`lab-banner ${isDiagnosed ? 'lab-banner--ok' : 'lab-banner--danger'}`}
                style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.38rem', padding: '0.45rem 0.65rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.78rem', lineHeight: 1.4 }}>
                  {isDiagnosed ? (
                    <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <XCircle size={15} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div>
                    {isDiagnosed ? (
                      <>
                        <strong>Root Cause Confirmed: </strong>
                        {incident.correctExplanation}
                      </>
                    ) : (
                      <>
                        <strong>Ruled Out by Telemetry: </strong>
                        {wrongChoiceObj?.whyWrong}
                      </>
                    )}
                  </div>
                </div>

                {isDiagnosed && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.35rem',
                      paddingTop: '0.28rem',
                      borderTop: '1px solid var(--ok-border)',
                    }}
                  >
                    <div
                      className="mono"
                      style={{
                        background: 'var(--bg-code)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-xs)',
                        padding: '0.35rem 0.55rem',
                        fontSize: '0.72rem',
                        color: 'var(--text)',
                        lineHeight: 1.42,
                      }}
                    >
                      {incident.fixCommands.map((cmd, idx) => (
                        <div key={idx} style={{ color: cmd.startsWith('#') || cmd.startsWith('//') ? 'var(--text-muted)' : 'var(--ok)' }}>
                          {cmd}
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                        {isFixed ? incident.postFixSummary : 'Apply the kernel/socket fix to verify live metric recovery.'}
                      </span>
                      {!isFixed && (
                        <button type="button" className="step-btn primary" onClick={handleApplyFix}>
                          <Wrench size={13} /> Apply Fix &amp; Verify
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </CustomLab>
  );
}
