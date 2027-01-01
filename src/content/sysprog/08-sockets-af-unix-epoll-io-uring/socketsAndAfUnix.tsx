import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';

function ListenQueuesAndReuseportSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Linux TCP listen queues showing SYN queue, accept queue bounded by min(backlog, somaxconn), and SO_REUSEPORT kernel-hashed sharded worker sockets"
    >
      {/* Left: SYN & Accept Queues */}
      <rect x="14" y="14" width="382" height="178" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="205" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        TCP listen(fd, backlog) Two-Queue Pipeline
      </text>

      <rect x="28" y="48" width="160" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="108" y="67" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        1. SYN Queue (Incomplete)
      </text>
      <text x="108" y="83" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        SYN -&gt; SYN-ACK sent
      </text>
      <text x="108" y="97" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        tcp_max_syn_backlog / SYN cookies
      </text>

      <rect x="218" y="48" width="164" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="300" y="67" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        2. Accept Queue (Established)
      </text>
      <text x="300" y="83" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        ACK arrived -&gt; ready!
      </text>
      <text x="300" y="97" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Cap: min(backlog, somaxconn)
      </text>

      <line x1="188" y1="77" x2="216" y2="77" stroke="var(--text)" strokeWidth="1.8" />
      <rect x="28" y="118" width="354" height="60" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="40" y="137" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Full Accept Queue Trap (tcp_abort_on_overflow = 0):
      </text>
      <text x="40" y="153" fontSize="8" fill="var(--text-secondary)">
        Kernel silently drops client’s final ACK (stays SYN_RECV), forcing
      </text>
      <text x="40" y="167" fontSize="8" fill="var(--text-secondary)">
        exponential SYN-ACK retries instead of clean fail-fast RST!
      </text>

      {/* Right: SO_REUSEPORT */}
      <rect x="412" y="14" width="374" height="178" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="599" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        SO_REUSEPORT Sharded Accept Loops
      </text>
      <rect x="426" y="48" width="126" height="128" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="489" y="96" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Kernel 4-Tuple Hash
      </text>
      <text x="489" y="114" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        hash(src,dst,sp,dp)
      </text>
      <text x="489" y="130" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        % N listeners
      </text>

      {[
        { label: 'Worker 0 · epoll -> accept(:443)', y: 48 },
        { label: 'Worker 1 · epoll -> accept(:443)', y: 94 },
        { label: 'Worker 2 · epoll -> accept(:443)', y: 140 },
      ].map((w) => (
        <g key={w.label}>
          <line x1="552" y1="112" x2="578" y2={w.y + 18} stroke="var(--purple)" strokeWidth="1.5" />
          <rect x="580" y={w.y} width="192" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
          <text x="676" y={w.y + 22} textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
            {w.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const socketsAndAfUnixTopic: Topic = {
  id: 'sockets-and-af-unix',
  number: '8.1',
  title: 'Network Sockets, Critical Options & AF_UNIX / SCM_RIGHTS',
  summary:
    'Dual-stack IPv4/IPv6 getaddrinfo & Happy Eyeballs, listen() queues, SO_REUSEPORT, TCP_NODELAY vs Nagle+Delayed-ACK stalls, SO_PEERCRED, and SCM_RIGHTS FD passing.',
  status: 'ready',
  sections: [
    {
      id: 'dual-stack-and-socket-options',
      number: '8.1.1',
      title: 'Dual-Stack Setup, listen() Queues & Critical Socket Options',
      depth: 'concept',
      summary:
        'Modern getaddrinfo() + Happy Eyeballs connection racing, SYN vs accept queues, SO_REUSEADDR vs SO_REUSEPORT, Nagle+Delayed-ACK 40ms latency cliffs, and SIGPIPE prevention.',
      terms: [
        'getaddrinfo',
        'Happy Eyeballs',
        'somaxconn',
        'SO_REUSEADDR',
        'SO_REUSEPORT',
        'TCP_NODELAY',
        'Delayed ACK',
        'MSG_NOSIGNAL',
      ],
      slides: [
        {
          id: 'sockets-queues-options-primer',
          title: 'Why Sockets Silently Drop Connections & Stall at 25 req/s',
          subtitle: 'Motivating two classic TCP production failures and defining the socket, dual-stack, and queue vocabulary.',
          tag: 'Problem & Primer',
          fragments: 1,
          takeaway: 'Every TCP server crosses bind(), listen(), and accept(), while clients resolve dual-stack names via getaddrinfo() + Happy Eyeballs; kernel queue ceilings and Nagle + Delayed-ACK timers govern drops and tail latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <Callout kind="pitfall" title="Two Production Mysteries Solved in This Section">
                  <strong>1. Why does <code>listen(fd, 1024)</code> silently truncate at 128 on older hosts?</strong>{' '}
                  Linux silently clamps your requested backlog to <code>net.core.somaxconn</code> (which defaulted to{' '}
                  <code>128</code> before Linux 5.4), dropping final handshake ACKs under connection bursts.{' '}
                  <strong>2. Why can two small <code>send()</code> calls cap an RPC service at 25 req/s?</strong>{' '}
                  Sending a small header followed by a small body without <code>TCP_NODELAY</code> locks Nagle’s
                  algorithm against TCP Delayed ACK, inserting a 40 ms stall per request!
                </Callout>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Plain-English Socket, Dual-Stack &amp; Queue Primer
                  </div>
                  <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <li>
                        <strong>Socket lifecycle (<code>bind</code> / <code>listen</code> / <code>accept</code> / <code>connect</code>):</strong>{' '}
                        <code>bind()</code> assigns a local IP:port; <code>listen()</code> marks a TCP socket passive and
                        allocates handshake queues; <code>accept()</code> dequeues one ready client into a new FD;{' '}
                        <code>connect()</code> starts a client’s 3-way handshake.
                      </li>
                      <li>
                        <strong>Dual-stack (<code>AF_INET6</code>, <code>IPV6_V6ONLY</code>):</strong> Binding one{' '}
                        <code>AF_INET6</code> wildcard socket (<code>::</code>) with <code>IPV6_V6ONLY = 0</code> accepts
                        both IPv6 and IPv4-mapped (<code>::ffff:1.2.3.4</code>) clients on a single FD.
                      </li>
                      <li>
                        <strong><code>getaddrinfo</code> &amp; Happy Eyeballs (RFC 8305):</strong> <code>getaddrinfo()</code>{' '}
                        resolves a host into IPv6 (<code>AAAA</code>) and IPv4 (<code>A</code>) records. Happy Eyeballs
                        starts nonblocking IPv6 <code>connect()</code> first, then races IPv4 after ~250 ms so blackholed
                        IPv6 never stalls for 30–127 s.
                      </li>
                      <li>
                        <strong>SYN Queue vs. Accept Queue (<code>net.core.somaxconn</code>):</strong> The SYN queue holds
                        incomplete handshakes (<code>SYN</code> in, <code>SYN-ACK</code> sent); the Accept queue holds
                        completed connections awaiting <code>accept()</code>, capped at <code>min(backlog, somaxconn)</code>.
                      </li>
                    </ul>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <li>
                        <strong><code>SO_REUSEADDR</code> vs. <code>SO_REUSEPORT</code>:</strong>{' '}
                        <code>SO_REUSEADDR</code> lets a restarting server re-<code>bind()</code> over lingering{' '}
                        <code>TIME_WAIT</code> sockets; <code>SO_REUSEPORT</code> lets multiple active listeners (same UID)
                        share one IP:port via kernel 4-tuple hashing.
                      </li>
                      <li>
                        <strong>Nagle’s Algorithm &amp; Delayed ACK (<code>TCP_NODELAY</code>):</strong> Nagle holds back
                        small writes (&lt; MSS) while prior data is unacknowledged; TCP Delayed ACK waits up to 40 ms on
                        Linux to piggyback ACKs on a reply. <code>TCP_NODELAY</code> disables Nagle.
                      </li>
                      <li>
                        <strong><code>MSG_NOSIGNAL</code>:</strong> A per-call <code>send()</code> flag on Linux
                        (<code>SO_NOSIGPIPE</code> socket option on BSD/macOS) that suppresses the process-killing{' '}
                        <code>SIGPIPE</code> signal when writing to a closed socket, returning <code>-1 (EPIPE)</code> cleanly.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: [
            'bind',
            'listen',
            'accept',
            'connect',
            'AF_INET6',
            'IPV6_V6ONLY',
            'getaddrinfo',
            'Happy Eyeballs',
            'somaxconn',
            'SO_REUSEADDR',
            'SO_REUSEPORT',
            'TCP_NODELAY',
            'Delayed ACK',
            'MSG_NOSIGNAL',
          ],
          notes: (
            <>
              <p>
                Many TCP surprises trace back to defaults designed for 1980s interactive terminals and 1990s server
                memory budgets. Nagle’s algorithm and TCP Delayed ACK were built to keep single-keystroke Telnet sessions
                from flooding slow links with 41-byte packets, while <code>somaxconn = 128</code> protected tiny kernels
                from allocating too many socket buffers.
              </p>
              <p>
                In modern low-latency services, those defaults collide: high-concurrency bursts overflow an un-tuned
                128-slot accept queue, and request-response RPCs hit 40 ms stalls whenever an application splits headers
                and payloads across separate <code>send()</code> calls. On the next two slides, we walk through the kernel
                queue diagram and trace the exact millisecond timeline of that 25 req/s bottleneck.
              </p>
            </>
          ),
        },
        {
          id: 'dual-stack-and-listen-queues',
          title: 'Modern Dual-Stack Sockets & SYN vs. Accept Queues',
          subtitle: 'Why hardcoded AF_INET gethostbyname() breaks IPv6 networks, and what listen(fd, backlog) actually caps.',
          tag: 'Dual-Stack & Queues',
          fragments: 1,
          takeaway: 'Use getaddrinfo(AF_UNSPEC) + Happy Eyeballs staggered connects for clients, dual-stack [::] (IPV6_V6ONLY=0) for servers, and tune net.core.somaxconn above listen() backlog.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <ListenQueuesAndReuseportSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Client: getaddrinfo() + Happy Eyeballs
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>Call <code>getaddrinfo(host, port, &amp;hints, &amp;res)</code> with <code>ai_family = AF_UNSPEC</code>, <code>AI_ADDRCONFIG</code>.</li>
                      <li><strong>Sequential fallback trap:</strong> If IPv6 is blackholed by a broken firewall, blocking <code>connect()</code> on the first AAAA record stalls 30–127 s before trying IPv4!</li>
                      <li><strong>Happy Eyeballs (RFC 8305):</strong> Race nonblocking <code>connect()</code> attempts: try IPv6 first, start IPv4 after ~250 ms if IPv6 hasn’t connected, cancel the loser.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Server: Dual-Stack Bind &amp; Backlog Sizing
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>Binding an <code>AF_INET6</code> wildcard <code>[::]</code> socket with <code>IPV6_V6ONLY = 0</code> (Linux default) accepts both IPv6 and IPv4-mapped (<code>::ffff:1.2.3.4</code>) clients on one FD.</li>
                      <li><code>listen(fd, backlog)</code> caps the <strong>Accept Queue</strong> at <code>min(backlog, net.core.somaxconn)</code> (Linux 5.4+ raised default <code>somaxconn</code> from 128 to <strong>4096</strong>).</li>
                      <li>Passing <code>SOMAXCONN</code> or <code>4096</code> avoids silent 128-slot truncation under bursty traffic.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['getaddrinfo', 'AF_UNSPEC', 'Happy Eyeballs', 'IPV6_V6ONLY', 'somaxconn', 'listen'],
          notes: (
            <>
              <p>
                <strong>Guided Walkthrough — Left Panel (SYN &amp; Accept Queues):</strong> Start on the left box labeled{' '}
                <em>TCP listen(fd, backlog) Two-Queue Pipeline</em>. When a client sends a TCP <code>SYN</code>, the
                kernel places a lightweight half-open entry in box <strong>1. SYN Queue (Incomplete)</strong> (bounded by{' '}
                <code>tcp_max_syn_backlog</code>, or bypassed safely via SYN cookies during a flood) and replies with{' '}
                <code>SYN-ACK</code>. Follow the arrow rightward once the client’s final <code>ACK</code> arrives: the
                kernel promotes that connection into box <strong>2. Accept Queue (Established)</strong>, where it waits for
                your process to call <code>accept()</code>. Notice the ceiling formula{' '}
                <code>min(backlog, somaxconn)</code>: if a container still sets{' '}
                <code>/proc/sys/net/core/somaxconn = 128</code>, passing <code>listen(fd, 1024)</code> is silently
                clamped to 128! Look at the red box underneath: when the Accept Queue is full and{' '}
                <code>tcp_abort_on_overflow = 0</code> (the Linux default), the kernel silently drops the client’s final{' '}
                <code>ACK</code> and keeps the socket in <code>SYN_RECV</code>, forcing exponential 1 s / 3 s / 7 s{' '}
                <code>SYN-ACK</code> retries instead of a clean fail-fast <code>RST</code>.
              </p>
              <p>
                <strong>Guided Walkthrough — Right Panel (SO_REUSEPORT Sharded Accept Loops):</strong> Now follow the right
                side of the diagram. Normally, multiple threads calling <code>accept()</code> on a single listening socket
                contend on one shared socket lock. When each worker creates its own listening socket on port 443 with{' '}
                <code>SO_REUSEPORT</code> (restricted to the same effective UID), the kernel computes a deterministic{' '}
                <strong>4-tuple hash</strong> <code>hash(src_ip, dst_ip, src_port, dst_port) % N</code> and steers each
                incoming connection directly into one worker’s private queue—eliminating accept-lock contention and
                enabling zero-downtime binary restarts. Pair this on the client with <code>getaddrinfo()</code> + Happy
                Eyeballs (250 ms IPv6/IPv4 race) and on the server with dual-stack <code>[::]</code> (<code>IPV6_V6ONLY = 0</code>).
              </p>
            </>
          ),
        },
        {
          id: 'critical-socket-options',
          title: 'Critical Socket Options: REUSEPORT, TCP_NODELAY & MSG_NOSIGNAL',
          subtitle: 'Five flags that eliminate port-rebind downtime, 40ms Nagle stalls, zombie half-open sockets, and instant SIGPIPE deaths.',
          tag: 'Socket ABI',
          fragments: 1,
          takeaway: 'Set SO_REUSEADDR before bind(), TCP_NODELAY on interactive/RPC streams, SO_KEEPALIVE on idle pools, and pass MSG_NOSIGNAL on every send() so broken peers return EPIPE instead of killing your process.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Essential Production Socket Options Reference
                  </div>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Option / Flag</th>
                        <th>Layer</th>
                        <th>What It Fixes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono">SO_REUSEADDR</td>
                        <td className="mono">SOL_SOCKET</td>
                        <td>Allows restarting server immediately to <code>bind()</code> a port still lingering in <code>TIME_WAIT</code> (2×MSL).</td>
                      </tr>
                      <tr>
                        <td className="mono">SO_REUSEPORT</td>
                        <td className="mono">SOL_SOCKET</td>
                        <td>Multiple sockets (same UID) bind the same IP:port; kernel 4-tuple hash shards accepts per worker, eliminating accept lock contention &amp; enabling zero-downtime binary swaps.</td>
                      </tr>
                      <tr>
                        <td className="mono">TCP_NODELAY</td>
                        <td className="mono">IPPROTO_TCP</td>
                        <td>Disables Nagle’s small-packet coalescing. Prevents the notorious <strong>Nagle + Delayed-ACK 40 ms stall</strong>!</td>
                      </tr>
                      <tr>
                        <td className="mono">SO_KEEPALIVE</td>
                        <td className="mono">SOL_SOCKET</td>
                        <td>Probes dead peers/NAT timeouts via <code>TCP_KEEPIDLE</code> / <code>TCP_KEEPINTVL</code> / <code>TCP_KEEPCNT</code> (plus <code>TCP_USER_TIMEOUT</code> for active writes).</td>
                      </tr>
                      <tr>
                        <td className="mono">MSG_NOSIGNAL</td>
                        <td className="mono">send() flag</td>
                        <td>Suppresses process-killing <code>SIGPIPE</code> when writing to a closed socket; returns <code>-1 (EPIPE)</code> cleanly (macOS/BSD use <code>SO_NOSIGPIPE</code>).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Anatomy of the 40 ms Nagle + Delayed-ACK Deadlock">
                  Suppose an RPC client writes a 12-byte header with <code>write()</code> and immediately writes a 200-byte
                  payload with a second <code>write()</code> (without <code>writev()</code> or <code>TCP_NODELAY</code>).
                  Packet 1 (12 B) goes out. Packet 2 (200 B) is held back by <strong>Nagle’s algorithm</strong> because Packet
                  1 is still unacknowledged and &lt; MSS. Meanwhile, the server holds back its ACK waiting for response data
                  under <strong>TCP Delayed ACK</strong> (40 ms timer on Linux, up to 200 ms elsewhere). Both sides wait on
                  each other for 40 ms per RPC — capping throughput at <strong>25 RPCs/sec</strong>! Fix: enable{' '}
                  <code>TCP_NODELAY</code> and batch headers+payload with <code>writev()</code> / <code>TCP_CORK</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          terms: ['SO_REUSEADDR', 'SO_REUSEPORT', 'TCP_NODELAY', 'Nagle', 'Delayed ACK', 'SO_KEEPALIVE', 'MSG_NOSIGNAL', 'SIGPIPE'],
          notes: (
            <>
              <p>
                <strong>Concrete Worked Timeline (12 B + 200 B RPC Stall):</strong> Trace the exact clock ticks on a
                sub-millisecond LAN when <code>TCP_NODELAY</code> is off: (1) At <code>t = 0 ms</code>, the client calls{' '}
                <code>send()</code> with a <strong>12 B</strong> header. Nothing is unacknowledged yet, so TCP sends
                Packet 1 (12 B) immediately. (2) At <code>t = 0.1 ms</code>, the client calls <code>send()</code> with the{' '}
                <strong>200 B</strong> body. Because the 12 B packet is still unacknowledged and 200 B is smaller than one
                MSS (~1,460 B), Nagle’s rule buffers the 200 B locally. (3) At <code>t = 0.2 ms</code>, the server receives
                12 B, cannot finish parsing the 212 B request yet, and its TCP stack starts the <strong>40 ms Delayed ACK</strong>{' '}
                timer waiting to piggyback an ACK onto a reply. (4) At <code>t = 40.2 ms</code>, the server’s timer expires
                and sends a bare ACK for the 12 B header. (5) At <code>t = 40.3 ms</code>, Nagle finally releases the{' '}
                <strong>200 B</strong> body! One synchronous RPC therefore takes ~40 ms, capping throughput at{' '}
                <code>1,000 ms / 40 ms = 25 req/s</code>. Setting <code>TCP_NODELAY = 1</code> and/or coalescing header +
                body with <code>writev()</code> eliminates the 40 ms wait completely.
              </p>
              <p>
                Also note the distinction between <code>SO_REUSEADDR</code> and <code>SO_REUSEPORT</code>:{' '}
                <code>SO_REUSEADDR</code> lets a new socket bind over dead <code>TIME_WAIT</code> sockets (or a more
                specific IP over a wildcard), whereas <code>SO_REUSEPORT</code> lets multiple <em>actively listening</em>{' '}
                sockets share the exact same IP and port (same effective UID). Finally, on macOS/BSD where{' '}
                <code>MSG_NOSIGNAL</code> does not exist, set{' '}
                <code>setsockopt(fd, SOL_SOCKET, SO_NOSIGPIPE, &amp;one, sizeof(one))</code> right after{' '}
                <code>socket()</code> / <code>accept()</code>; on Linux, pass <code>MSG_NOSIGNAL</code> to{' '}
                <code>send()</code>/<code>sendmsg()</code> or ignore <code>SIGPIPE</code> via{' '}
                <code>sigaction(SIGPIPE, SIG_IGN)</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'af-unix-peercred-scm-rights',
      number: '8.1.2',
      title: 'AF_UNIX Sockets, SO_PEERCRED & SCM_RIGHTS FD Passing',
      depth: 'mechanism',
      summary:
        'Local IPC socket modes (STREAM, DGRAM, SEQPACKET), filesystem vs abstract namespaces, kernel-attested peer credentials, and passing open file descriptors across processes.',
      terms: ['AF_UNIX', 'SOCK_SEQPACKET', 'abstract namespace', 'SO_PEERCRED', 'SO_PEERPIDFD', 'SCM_RIGHTS', 'cmsghdr'],
      slides: [
        {
          id: 'af-unix-types-and-peercred',
          title: 'AF_UNIX Socket Modes, Abstract Namespace & SO_PEERCRED',
          subtitle: 'Zero-TCP local IPC with message boundaries, kernel-stamped PID/UID attestation, and no routing overhead.',
          tag: 'Local IPC',
          fragments: 1,
          takeaway: 'Use AF_UNIX SOCK_SEQPACKET when you want reliable ordered message boundaries without length-prefix framing, and verify clients via SO_PEERCRED / SO_PEERPIDFD (never trust self-reported PIDs).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    AF_UNIX Socket Types &amp; Namespaces
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li><strong><code>AF_UNIX</code> (Unix domain socket):</strong> Local kernel-memory IPC endpoint bypassing IP routing, checksums, and TCP slow-start.</li>
                    <li><strong><code>SOCK_STREAM</code>:</strong> Ordered byte stream (no message boundaries — needs framing).</li>
                    <li><strong><code>SOCK_DGRAM</code>:</strong> Reliable, ordered local datagrams (preserves boundaries, blocks/<code>EAGAIN</code> if queue full).</li>
                    <li><strong><code>SOCK_SEQPACKET</code>:</strong> Connection-oriented, ordered, <strong>and</strong> preserves exact message boundaries (<code>MSG_EOR</code>)!</li>
                    <li><strong>Filesystem path vs. Abstract (<code>sun_path[0] == '\0'</code>):</strong> Filesystem sockets obey directory permissions &amp; require <code>unlink()</code> before re-bind. Abstract sockets auto-clean on close, but bypass filesystem DAC permissions (visible to all UIDs in the same network namespace!).</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Kernel Peer Attestation (SO_PEERCRED &amp; SO_PEERPIDFD)
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.73rem',
                      background: 'var(--bg-code)',
                      padding: '0.45rem',
                      borderRadius: 5,
                      marginBottom: '0.45rem',
                      lineHeight: 1.45,
                    }}
                  >
                    struct ucred cred;<br />
                    socklen_t len = sizeof(cred);<br />
                    getsockopt(conn_fd, SOL_SOCKET, SO_PEERCRED, &amp;cred, &amp;len);<br />
                    // cred.pid, cred.uid, cred.gid stamped at connect()!
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>Unforgeable: kernel snapshots caller’s credentials in <code>struct ucred</code> at <code>connect()</code> (or <code>socketpair()</code>).</li>
                    <li><strong>Linux 6.5+ <code>SO_PEERPIDFD</code>:</strong> Returns a kernel process descriptor (<code>pidfd</code>) directly so even <code>cred.pid</code> cannot suffer PID-reuse TOCTOU (Time-of-Check to Time-of-Use) races!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['AF_UNIX', 'SOCK_SEQPACKET', 'abstract namespace', 'SO_PEERCRED', 'SO_PEERPIDFD', 'ucred'],
          notes: (
            <>
              <p>
                <strong>Choosing Socket Type &amp; Verifying Identity:</strong> Unlike TCP over loopback,{' '}
                <code>AF_UNIX</code> skips IP headers, checksums, and congestion control — copying directly from sender
                user memory into the receiver’s kernel <code>sk_buff</code> queue. Use <code>SOCK_SEQPACKET</code> when
                you want TCP-like connection ordering without writing manual length-prefix framing. On the right card,{' '}
                <code>SO_PEERCRED</code> asks the kernel for the exact <code>pid</code>, <code>uid</code>, and{' '}
                <code>gid</code> that initiated the connection — critical for local daemons like <code>systemd</code>,
                D-Bus, Docker, or a secrets agent. Using Linux 6.5+ <code>SO_PEERPIDFD</code> goes a step further by
                pinning a <code>pidfd</code> so an exited client’s PID can never be recycled before your authorization check.
              </p>
              <Callout kind="pitfall" title="Abstract Namespace Security Trap">
                Because abstract socket addresses (<code>\0/tmp/my_svc</code>) have no inode on disk, <code>chmod()</code>{' '}
                cannot restrict who connects to them — any unprivileged user or container sharing the network namespace can
                connect! Always enforce <code>SO_PEERCRED</code> UID checks or bind a filesystem socket inside a{' '}
                <code>0700</code> runtime directory (e.g., <code>/run/myservice/api.sock</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'scm-rights-fd-passing',
          title: 'SCM_RIGHTS: Passing Open File Descriptors Across Processes',
          subtitle: 'Transferring capabilities (sockets, memfds, files) between unrelated processes via sendmsg() ancillary control messages.',
          tag: 'Capability IPC',
          fragments: 1,
          takeaway: 'SCM_RIGHTS transfers an Open File Description reference (not the integer number!) across processes; always set MSG_CMSG_CLOEXEC on recvmsg() to close the execve() leak race.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Control-Message Key:</strong>{' '}
                  <code>SCM_RIGHTS</code> = ancillary message passing Open File Description refs ·{' '}
                  <code>cmsghdr</code> = kernel control header (level/type/len) ·{' '}
                  <code>CMSG_SPACE()</code> = aligned buffer size macro ·{' '}
                  <code>MSG_CMSG_CLOEXEC</code> = atomically sets <code>FD_CLOEXEC</code> on received FDs.
                </div>
                <CodeWalkthrough
                  title="Passing & Receiving File Descriptors via SCM_RIGHTS"
                  filename="fd_pass.c"
                  language="c"
                  code={`// Sender: transmit open fd_to_send over AF_UNIX sock
int fd_to_send = open_priv_config();
char dummy = 'F';
struct iovec iov = { .iov_base = &dummy, .iov_len = 1 };
union { char buf[CMSG_SPACE(sizeof(int))]; struct cmsghdr align; } u = {0};

struct msghdr msg = { .msg_iov = &iov, .msg_iovlen = 1,
                      .msg_control = u.buf, .msg_controllen = sizeof(u.buf) };
struct cmsghdr *cmsg = CMSG_FIRSTHDR(&msg);
cmsg->cmsg_level = SOL_SOCKET;
cmsg->cmsg_type  = SCM_RIGHTS;
cmsg->cmsg_len   = CMSG_LEN(sizeof(int));
memcpy(CMSG_DATA(cmsg), &fd_to_send, sizeof(int)); // avoid strict-aliasing UB!
sendmsg(unix_sock, &msg, MSG_NOSIGNAL);

// Receiver: MUST pass MSG_CMSG_CLOEXEC so received FDs don't leak across exec!
recvmsg(unix_sock, &rmsg, MSG_CMSG_CLOEXEC);`}
                  steps={[
                    {
                      title: 'Non-Zero Payload iovec Required',
                      lines: [3, 4],
                      tag: 'POSIX Rule',
                      explanation:
                        'On SOCK_STREAM AF_UNIX sockets, sendmsg() must send at least 1 byte of normal payload alongside ancillary data so recvmsg() doesn’t confuse it with EOF (0 bytes).',
                    },
                    {
                      title: 'Aligned Ancillary Buffer via union + CMSG_SPACE',
                      lines: [5, 7, 8, 9, 10, 11, 12],
                      tag: 'Alignment',
                      explanation:
                        'CMSG_SPACE() includes kernel alignment padding. Wrapping buf in a union with struct cmsghdr guarantees proper alignment for CMSG_FIRSTHDR().',
                    },
                    {
                      title: 'memcpy Instead of Cast, and MSG_CMSG_CLOEXEC',
                      lines: [13, 14, 17],
                      tag: 'Safety',
                      explanation:
                        'Using memcpy(CMSG_DATA(cmsg), ...) avoids strict-aliasing UB. On the receiver, MSG_CMSG_CLOEXEC atomically sets FD_CLOEXEC on newly installed FDs!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="How Envoy, Chromium & systemd Use SCM_RIGHTS">
                  A privileged broker binds port 443 or opens <code>/etc/tls/priv.key</code>, then passes the resulting{' '}
                  <code>struct file*</code> reference via <code>SCM_RIGHTS</code> to an unprivileged, seccomp-sandboxed worker
                  that has zero filesystem or bind privileges! The kernel duplicates the reference into the worker’s lowest
                  free FD slot (e.g., FD 7) pointing to the <strong>exact same Open File Description</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          terms: ['SCM_RIGHTS', 'sendmsg', 'recvmsg', 'cmsghdr', 'MSG_CMSG_CLOEXEC', 'CMSG_SPACE'],
          notes: (
            <>
              <p>
                <strong>Code Walkthrough (<code>fd_pass.c</code>):</strong> Walk through the sender top-to-bottom. First
                (lines 3–4), we attach a 1-byte <code>dummy</code> payload in <code>struct iovec</code>; without at least
                1 byte of ordinary stream data on <code>SOCK_STREAM</code>, <code>recvmsg()</code> could interpret a
                0-byte return as EOF. Next (line 5), we allocate the ancillary control buffer inside a <code>union</code>{' '}
                with <code>struct cmsghdr</code> using <code>CMSG_SPACE(sizeof(int))</code> so the stack buffer meets the
                kernel’s alignment rules. Lines 7–12 wire that buffer into <code>msg.msg_control</code> and populate the
                first <code>cmsghdr</code> with <code>SOL_SOCKET</code> / <code>SCM_RIGHTS</code> and the unpadded payload
                length <code>CMSG_LEN(sizeof(int))</code>. Line 13 uses <code>memcpy()</code> instead of{' '}
                <code>*(int *)CMSG_DATA(cmsg) = ...</code> to avoid C strict-aliasing undefined behavior before{' '}
                <code>sendmsg(..., MSG_NOSIGNAL)</code> transmits the capability.
              </p>
              <p>
                On the receiver (line 17), always pass <code>MSG_CMSG_CLOEXEC</code> to <code>recvmsg()</code> so the
                kernel atomically marks the newly installed FD with <code>FD_CLOEXEC</code> — preventing a concurrent{' '}
                <code>fork()</code> + <code>execve()</code> thread from leaking a privileged file descriptor. Also check{' '}
                <code>rmsg.msg_flags &amp; MSG_CTRUNC</code> (if the receive control buffer was too small, the kernel
                silently drops trailing FDs), and note that Linux’s cycle-detecting garbage collector handles nested{' '}
                <code>AF_UNIX</code> FD cycles, though passing too many in-flight FDs can hit <code>RLIMIT_NOFILE</code>.
              </p>
            </>
          ),
        },
        {
          id: 'check-sockets-af-unix',
          title: 'Retrieval Check: Socket Latency & AF_UNIX Security',
          subtitle: 'Diagnose a 40ms RPC stall and secure local IPC credential checking.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An internal RPC service sends a 16-byte header followed immediately by a 180-byte body using two separate send() calls over TCP, capping throughput at 25 req/s with 40 ms p50 latency. Separately, a local admin daemon listens on an AF_UNIX abstract socket (\0admin) and trusts a JSON { 'uid': 0 } field sent by clients."
              prompt="Which pair of fixes resolves BOTH the 40 ms TCP stall and the privilege-escalation vulnerability?"
              options={[
                {
                  id: 'a',
                  label: 'Increase listen() backlog to 4096 and pass MSG_CMSG_CLOEXEC on TCP send()',
                  detail: 'Backlog controls Nagle delays and MSG_CMSG_CLOEXEC authenticates JSON',
                },
                {
                  id: 'b',
                  label: 'Enable SO_KEEPALIVE on the TCP socket and set SO_REUSEADDR on the abstract AF_UNIX socket',
                  detail: 'SO_KEEPALIVE flushes Nagle buffers every 40ms',
                },
                {
                  id: 'c',
                  label: 'Set IPV6_V6ONLY = 1 for TCP and switch the AF_UNIX socket to SOCK_DGRAM without checking credentials',
                  detail: 'DGRAM removes all authentication issues',
                },
                {
                  id: 'd',
                  label: 'Set TCP_NODELAY (and coalesce header+body with writev()) to kill the Nagle + Delayed-ACK 40 ms stall; bind a 0700 filesystem AF_UNIX socket (or enforce SO_PEERCRED / SO_PEERPIDFD) instead of trusting client-claimed UIDs',
                  detail: 'Eliminates Nagle holdback and enforces kernel-attested UID/PID identity',
                },
              ]}
              correctId="d"
              explanation="Two consecutive small send() calls without TCP_NODELAY trigger the Nagle + Delayed-ACK deadlock (waiting 40 ms on Linux per request = 25 req/s). Enabling TCP_NODELAY and/or batching via writev() eliminates the stall. On AF_UNIX, abstract sockets bypass filesystem permissions across the network namespace and self-reported JSON UIDs are trivially forged; use a mode-restricted filesystem socket path and/or getsockopt(SO_PEERCRED) / SO_PEERPIDFD."
            />
          ),
          terms: ['TCP_NODELAY', 'Nagle', 'Delayed ACK', 'SO_PEERCRED', 'abstract namespace'],
          notes: (
            <p>
              Both issues stem from trusting implicit defaults: TCP’s Nagle heuristic assumes bulk streaming rather than
              request-response RPCs, and abstract <code>AF_UNIX</code> sockets assume network-namespace isolation equates
              to access control. Why the distractors fail: <code>listen()</code> backlog only governs the accept queue (not
              Nagle), <code>SO_KEEPALIVE</code> probes dead idle peers over minutes/hours rather than 40 ms RPCs, and{' '}
              <code>IPV6_V6ONLY</code> only controls dual-stack binding.
            </p>
          ),
        },
      ],
    },
  ],
};
