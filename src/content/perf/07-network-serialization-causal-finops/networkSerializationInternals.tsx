import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function RpcHiddenStallAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Anatomy of a slow Remote Procedure Call when host CPU, memory, and NVMe USE metrics appear completely healthy"
    >
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The &quot;Healthy Host, Slow RPC&quot; Blind Spot: Where 42 ms Vanishes Outside CPU/Disk USE
      </text>
      <text x="792" y="30" textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        CPU 24% · Mem PSI 0% · NVMe 0.1 ms
      </text>

      {/* Step 1: App write() */}
      <rect x="26" y="52" width="144" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="98" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        1. App Split write()
      </text>
      <text x="98" y="90" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        hdr(8 B) + body(120 B)
      </text>
      <text x="98" y="108" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        CPU cost: ~0.8 μs
      </text>

      <line x1="170" y1="88" x2="196" y2="88" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="196,83 204,88 196,93" fill="var(--danger)" />

      {/* Step 2: Kernel TCP Buffers */}
      <rect x="206" y="52" width="186" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="299" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        2. Socket &amp; Nagle / DelACK
      </text>
      <text x="299" y="90" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SO_SNDBUF / SO_RCVBUF cap
      </text>
      <text x="299" y="108" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        +40.0 ms TCP timer stall!
      </text>

      <line x1="392" y1="88" x2="418" y2="88" stroke="var(--warn)" strokeWidth="2" />
      <polygon points="418,83 426,88 418,93" fill="var(--warn)" />

      {/* Step 3: Serialization + GC */}
      <rect x="428" y="52" width="182" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="519" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        3. Parse &amp; Allocator Tax
      </text>
      <text x="519" y="90" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        JSON DOM: 2,400 mallocs
      </text>
      <text x="519" y="108" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        +1.8 ms + GC tail spikes
      </text>

      <line x1="610" y1="88" x2="636" y2="88" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="636,83 644,88 636,93" fill="var(--ok)" />

      {/* Step 4: Business Logic */}
      <rect x="646" y="52" width="146" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="719" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        4. Handler Logic
      </text>
      <text x="719" y="90" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Actual business work
      </text>
      <text x="719" y="108" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        0.4 ms (only 1% of RPC!)
      </text>

      {/* Bottom Summary Bar */}
      <rect x="26" y="142" width="766" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="409" y="164" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Why Chapter 1–4 USE Profiling Misses This: Sleeping on a TCP timer consumes 0% CPU, 0% Disk I/O, and 0% Memory PSI!
      </text>
      <text x="409" y="182" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Must inspect socket flags (ss -ti), Bandwidth-Delay Product windows, wire format copies, and cross-thread critical paths.
      </text>
    </svg>
  );
}

function SimdjsonTwoStageSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="simdjson two-stage pipeline: Stage 1 64-byte SIMD branchless structural bitmasks and carryless-multiply string mask feeding Stage 2 zero-allocation On-Demand tape cursor"
    >
      <rect x="12" y="8" width="796" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        simdjson Internals: Branchless Two-Stage SIMD Structural Indexing (3.5+ GB/s)
      </text>
      <text x="792" y="30" textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        0 branch mispredictions · 0 DOM heap nodes
      </text>

      {/* Input 64B chunk */}
      <rect x="26" y="48" width="168" height="104" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="110" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Input: 64-Byte Chunk
      </text>
      <text x="110" y="88" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        {`{"id":42,"msg":"{a}"}`}
      </text>
      <text x="110" y="108" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Two 32 B AVX2 / four
      </text>
      <text x="110" y="122" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        16 B ARM NEON lanes
      </text>
      <text x="110" y="140" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 bit per byte = uint64_t
      </text>

      <line x1="194" y1="100" x2="220" y2="100" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="220,95 228,100 220,105" fill="var(--accent)" />

      {/* Stage 1 */}
      <rect x="230" y="48" width="268" height="104" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="364" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Stage 1: Branchless Structural Indexer
      </text>
      <text x="364" y="87" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        1. UTF-8 check + find &quot;, \, &#123;&#125;[]:, masks
      </text>
      <text x="364" y="104" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        2. PCLMULQDQ prefix-XOR → in_string
      </text>
      <text x="364" y="121" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. struct &amp;= ~in_string (skip &quot;&#123;a&#125;&quot;)
      </text>
      <text x="364" y="139" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        tzcnt / _tzcnt_u64 → uint32_t[] offsets
      </text>

      <line x1="498" y1="100" x2="524" y2="100" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="524,95 532,100 524,105" fill="var(--ok)" />

      {/* Stage 2 */}
      <rect x="534" y="48" width="258" height="104" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="663" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Stage 2: On-Demand Tape Cursor
      </text>
      <text x="663" y="88" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Jumps directly across structural offsets
      </text>
      <text x="663" y="105" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        doc[&quot;id&quot;].get_int64() → 42
      </text>
      <text x="663" y="122" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Skips unread objects via bracket depth
      </text>
      <text x="663" y="139" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero string copies · Zero malloc/field
      </text>

      {/* Bottom invariant */}
      <rect x="26" y="164" width="766" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="409" y="187" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Key Insight: Carryless multiply by all-ones (PCLMULQDQ(quote_mask, ~0ULL)) computes quote-parity prefix XOR in 1 instruction!
      </text>
    </svg>
  );
}

export const networkSerializationInternalsTopic: Topic = {
  id: 'network-serialization-internals',
  number: '5.1',
  title: 'Network Stack Traps, Zero-Copy Wire Formats & simdjson',
  summary:
    'Why green CPU/Memory/Disk USE metrics miss slow RPCs caused by Nagle + Delayed-ACK 40 ms timers and undersized SO_SNDBUF/SO_RCVBUF Bandwidth-Delay Product windows; serialization allocation tax in Protobuf vs. zero-copy FlatBuffers/Cap’n Proto; simdjson two-stage SIMD structural indexing; JIT warm-up P99 tail amplification; and Linux kTLS / MSG_ZEROCOPY / io_uring SEND_ZC.',
  status: 'ready',
  sections: [
    {
      id: 'socket-buffers-nagle-delack',
      number: '5.1.1',
      title: 'Why USE Misses Slow RPCs: Nagle + Delayed-ACK & BDP Socket Windows',
      depth: 'concept',
      summary:
        'Explaining why healthy CPU, Memory, and Disk metrics hide 40 ms Transmission Control Protocol (TCP) Nagle/Delayed-ACK deadlocks and how Bandwidth-Delay Product (BDP) governs SO_SNDBUF and SO_RCVBUF throughput.',
      prerequisites: ['Chapters 1–4 (USE/RED Methodologies, Tail Latency & Allocator/I/O Profiling)'],
      terms: [
        'TCP_NODELAY (Nagle Algorithm)',
        'Delayed Acknowledgment (Delayed-ACK)',
        'Bandwidth-Delay Product (BDP)',
        'SO_SNDBUF / SO_RCVBUF',
      ],
      slides: [
        {
          id: 'healthy-host-slow-rpc-paradox',
          title: 'Basics & Intuition: The "Healthy Host, Slow RPC" Paradox',
          subtitle:
            'Why green Utilization, Saturation, and Errors (USE) gauges on CPU, Random Access Memory (RAM), and Non-Volatile Memory Express (NVMe) still allow 42 ms Remote Procedure Call (RPC) P99 latency',
          tag: 'Concept · Network & Serialization Blind Spots',
          fragments: 2,
          takeaway:
            'Threads blocked on TCP timers or reallocating parsed JSON objects leave Disk and Memory PSI near 0% while dominating end-to-end RPC latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.5rem 0.85rem', borderColor: 'var(--border-strong)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>On-Canvas Vocabulary:</strong> <strong>Nagle’s Algorithm</strong> buffers tiny outgoing TCP
                  writes until prior packets are acknowledged; <strong>Delayed-ACK</strong> holds acknowledgments up to{' '}
                  <code>40 ms</code> hoping to piggyback on a reply; <strong>Bandwidth-Delay Product (BDP)</strong> ={' '}
                  <MathFormula tex="\text{Bandwidth} \times \text{RTT}" /> is the bytes in flight needed to fill a network
                  pipe (sized via kernel <code>SO_SNDBUF</code> / <code>SO_RCVBUF</code>); and{' '}
                  <strong>Document Object Model (DOM)</strong> parsing builds a full heap tree of every JSON field.
                </div>
              </div>
              <RpcHiddenStallAnatomySvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div style={{ minWidth: 0 }}>
                    <Callout kind="pitfall" title="Why USE Triage Stops Too Early">
                      A microservice with <code>24%</code> CPU utilization, <code>0%</code> Linux Pressure Stall
                      Information (PSI), and <code>0.1 ms</code> NVMe latency looks completely idle—yet P99 sits at{' '}
                      <code>42 ms</code>. Sleeping on a socket timer puts the thread in <code>TASK_INTERRUPTIBLE</code>{' '}
                      off-CPU wait, invisible to CPU Flame Graphs and block I/O probes!
                    </Callout>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div style={{ minWidth: 0 }}>
                    <Callout kind="invariant" title="End-to-End RPC Latency Budget">
                      Every RPC pays <strong>Socket Queue + Wire RTT + Serialization + Handler + GC</strong>. When
                      business logic is <code>0.4 ms</code>, a single <code>40 ms</code> TCP timer stall or{' '}
                      <code>2,400</code> DOM JSON allocations per request dictates <code>99%</code> of tail latency.
                    </Callout>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the 4-stage RPC diagram above: an application splits one message into two{' '}
                <code>write()</code> syscalls (<code>8 B</code> header + <code>120 B</code> body) costing just{' '}
                <code>0.8 μs</code> of CPU. Because of TCP Nagle + Delayed-ACK interaction (Step 2), the kernel stalls{' '}
                <code>40.0 ms</code> waiting on a silent timer! On arrival (Step 3), scalar JSON DOM parsing allocates{' '}
                <code>2,400</code> heap objects (<code>+1.8 ms</code> + GC pauses), leaving the actual business handler
                at just <code>0.4 ms</code> (<code>1%</code> of the total <code>42 ms</code> RPC).
              </p>
              <p>
                In Chapters 1–4, we mastered CPU, memory allocator, Garbage Collection (GC), and NVMe disk bottlenecks.
                However, when a request stalls waiting for a TCP Acknowledgment (ACK) or burns cycles deserializing wire
                bytes, host-level USE dashboards stay deceptively green—requiring socket inspection (<code>ss -ti</code>)
                and zero-copy wire formats.
              </p>
            </>
          ),
        },
        {
          id: 'nagle-delayed-ack-40ms-trap',
          title: 'Worked Trace: The 40 ms Nagle (TCP_NODELAY) + Delayed-ACK Trap',
          subtitle:
            'Hand-traceable packet sequence showing how two small write() system calls trigger a deterministic 40 ms kernel deadlock',
          tag: 'Mechanism · TCP Timer Deadlock',
          fragments: 1,
          takeaway:
            'Nagle waiting for an ACK plus a peer Delayed-ACK waiting for more data creates a 40 ms deadlock on every split small-write RPC unless TCP_NODELAY=1 or writev() is used.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="Split write(header) + write(body) Without TCP_NODELAY"
                actors={[
                  { id: 'capp', label: 'Client App', sublabel: 'write() × 2' },
                  { id: 'ctcp', label: 'Client Kernel TCP', sublabel: 'Nagle enabled' },
                  { id: 'stcp', label: 'Server Kernel TCP', sublabel: 'DelACK = 40 ms' },
                  { id: 'sapp', label: 'Server App', sublabel: 'read() RPC' },
                ]}
                steps={[
                  {
                    from: 'capp',
                    to: 'ctcp',
                    label: 'write(fd, header, 8 B)',
                    detail:
                      'Application sends an 8-byte RPC frame header first (smaller than Maximum Segment Size, MSS = 1,460 B).',
                    cost: 't = 0.0 ms',
                  },
                  {
                    from: 'ctcp',
                    to: 'stcp',
                    label: 'TCP Segment #1 (8 B)',
                    detail:
                      'No unacknowledged packets exist yet, so Client Kernel TCP emits the 8 B packet immediately.',
                    cost: 't = 0.5 ms',
                  },
                  {
                    from: 'capp',
                    to: 'ctcp',
                    label: 'write(fd, body, 120 B)',
                    detail:
                      'Microsecond later, Client App writes the 120 B body. Because 8 B is still unACKed and 120 B < MSS, Nagle buffers Packet #2!',
                    cost: 'STALLED',
                    kind: 'fault',
                  },
                  {
                    from: 'stcp',
                    to: 'stcp',
                    label: 'Delayed-ACK Timer Starts (40 ms)',
                    detail:
                      'Server App cannot handle an incomplete 8 B header, so it sends no reply. Server Kernel TCP holds its ACK up to Linux TCP_DELACK_MIN = 40 ms hoping to piggyback.',
                    cost: '+40.0 ms',
                    kind: 'fault',
                  },
                  {
                    from: 'stcp',
                    to: 'ctcp',
                    label: '40 ms Timer Expires → Pure ACK',
                    detail:
                      'After 40 ms of dead silence, Server TCP finally emits a standalone ACK for Packet #1.',
                    cost: 't = 40.5 ms',
                    kind: 'return',
                  },
                  {
                    from: 'ctcp',
                    to: 'sapp',
                    label: 'Flush 120 B Body → RPC Completes',
                    detail:
                      'Client TCP immediately releases the buffered 120 B body; total RPC latency is 41.2 ms on a 1.0 ms RTT network!',
                    cost: 't = 41.2 ms',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="TCP_QUICKACK Is One-Shot on Linux!">
                  Engineers sometimes set <code>TCP_QUICKACK</code> on the server instead of <code>TCP_NODELAY</code> on
                  the sender. On Linux, <code>TCP_QUICKACK</code> is <strong>not permanent</strong>—the kernel
                  resets it back to delayed mode after subsequent <code>recv()</code> calls! Always set{' '}
                  <code>TCP_NODELAY = 1</code> on interactive RPC sockets AND coalesce header+body with{' '}
                  <code>writev()</code> or buffered framing.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Nagle’s algorithm (RFC 896, 1984) prevents single-byte Telnet keystroke floods by allowing at most one
                small unacknowledged packet in flight. TCP Delayed-ACK (RFC 1122) suppresses standalone ACKs for up to
                40 ms (Linux <code>TCP_DELACK_MIN</code>, historically up to 200 ms on BSD/Windows) hoping to piggyback on
                a reply. Together, split writes trigger a classic 40 ms modal cliff.
              </p>
            </>
          ),
          references: [
            {
              label: 'Congestion Control in IP/TCP Internetworks (RFC 896)',
              authors: 'John Nagle',
              venue: 'IETF RFC 896',
              year: 1984,
            },
            {
              label: 'Requirements for Internet Hosts — Communication Layers (RFC 1122)',
              authors: 'R. Braden (Ed.)',
              venue: 'IETF RFC 1122',
              year: 1989,
            },
          ],
        },
        {
          id: 'bdp-socket-buffer-sizing',
          title: 'Formal Theory: Bandwidth-Delay Product (BDP) & SO_SNDBUF / SO_RCVBUF',
          subtitle:
            'Deriving exact kernel socket buffer bounds so TCP window limits do not throttle high-bandwidth links below 10% NIC capacity',
          tag: 'Formal Theory · Socket Buffers',
          fragments: 0,
          takeaway:
            'TCP throughput is strictly upper-bounded by Window / RTT; undersized SO_RCVBUF starves the pipe regardless of CPU cores or NIC speed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Bandwidth-Delay Product (BDP) & Linux 2× Bookkeeping Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Bandwidth-Delay Product (Bytes Required In-Flight to Fill the Pipe)',
                    tex: '\\text{BDP} = \\text{Bandwidth} \\times \\text{RTT} = (10 \\times 10^9\\text{ b/s} / 8) \\times 0.002\\text{ s} = 2.50\\text{ MB}',
                    note: 'A 10 Gbps NIC over a 2 ms cross-AZ RTT requires 2.5 MB of unacknowledged bytes continuously in flight to saturate the link.',
                  },
                  {
                    label: '2. Throughput Cap When Socket Receive Buffer Is Clamped (e.g. 128 KiB)',
                    tex: '\\text{Max Throughput} \\le \\frac{\\text{Effective Receive Window}}{\\text{RTT}} = \\frac{131{,}072\\text{ B} \\times 8}{0.002\\text{ s}} = 524\\text{ Mbps}',
                    note: 'Setting a naive manual SO_RCVBUF = 128 KiB (which also disables Linux TCP auto-tuning!) caps a 10 Gbps link to 5.2% utilization!',
                  },
                  {
                    label: '3. Linux sk_rmem / tcp_rmem 2× Metadata Accounting Invariant',
                    tex: '\\text{SO\\_RCVBUF}_{\\text{usable}} \\approx \\frac{\\text{SO\\_RCVBUF}_{\\text{set}}}{2}, \\quad \\text{so set } \\ge 2 \\times \\text{BDP}',
                    note: 'Linux reserves half of SO_RCVBUF/SO_SNDBUF for sk_buff kernel metadata overhead—and calling setsockopt(SO_RCVBUF) disables automatic tcp_rmem scaling.',
                  },
                ]}
              />
              <CheckQuestion
                scenario="A storage replication service moves from same-rack (0.2 ms RTT) to cross-region (20 ms RTT) over a 10 Gbps link. Application code manually sets setsockopt(fd, SOL_SOCKET, SO_RCVBUF, 262144) (256 KiB). Replication throughput collapses from 9.4 Gbps to ~52 Mbps while CPU drops to 3%."
                prompt="Why did throughput collapse to 52 Mbps, and what fixes it?"
                options={[
                  {
                    id: 'a',
                    label: 'Nagle’s algorithm is delaying 256 KiB packets by 40 ms each; setting TCP_QUICKACK permanently fixes it',
                    detail: '256 KiB packets far exceed MSS (1,460 B), so Nagle never buffers them.',
                  },
                  {
                    id: 'b',
                    label: 'Manual SO_RCVBUF disabled Linux TCP auto-tuning and caps the 20 ms pipe to ~131 KiB usable window (~52 Mbps vs. 25 MB BDP)',
                    detail: 'With 2× Linux sk_buff overhead, 256 KiB yields ~131 KiB advertised window: 131 KiB × 8 / 0.02 s ≈ 52.4 Mbps. Removing manual SO_RCVBUF and raising net.ipv4.tcp_rmem allows auto-tuning to reach BDP = 25 MB.',
                  },
                  {
                    id: 'c',
                    label: 'The 10 Gbps NIC ran out of L3 cache; enabling Transparent Huge Pages (THP) fixes network BDP',
                    detail: 'THP reduces TLB misses in user memory, not TCP advertised receive windows.',
                  },
                  {
                    id: 'd',
                    label: 'Delayed-ACK drops packets larger than 64 KiB; shrinking SO_RCVBUF to 32 KiB doubles throughput',
                    detail: 'Shrinking SO_RCVBUF further cuts the in-flight window by 8×.',
                  },
                ]}
                correctId="b"
                explanation="At 10 Gbps and 20 ms RTT, BDP = 1.25 GB/s × 0.02 s = 25 MB. Calling setsockopt(SO_RCVBUF = 256 KiB) both disables Linux dynamic tcp_rmem auto-tuning and leaves only ~131 KiB usable window after Linux’s 2× sk_buff accounting—capping throughput at 131 KiB × 8 / 0.02 s ≈ 52.4 Mbps! Remove hard-coded SO_RCVBUF/SO_SNDBUF overrides and tune net.ipv4.tcp_rmem / net.core.rmem_max >= 2× BDP."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the derivation numbers above: a <code>10 Gbps</code> link over a <code>20 ms</code> RTT
                needs <MathFormula tex="\text{BDP} = (10^{10}/8) \times 0.02 = 25\text{ MB}" /> in flight to stay full.
                Hard-coding <code>SO_RCVBUF = 256 KiB</code> both disables Linux’s dynamic window auto-tuner and leaves
                only <code>131 KiB</code> usable window after 2× <code>sk_buff</code> kernel metadata accounting—capping
                throughput at <MathFormula tex="131{,}072 \times 8 / 0.02 \approx 52.4\text{ Mbps}" />!
              </p>
              <p>
                Rule of thumb on Linux: <strong>never</strong> hard-code small <code>SO_SNDBUF</code> or{' '}
                <code>SO_RCVBUF</code> values in application code unless you intentionally want to override Linux’s
                dynamic TCP window auto-tuner. Instead, configure kernel sysctls (<code>net.core.rmem_max</code>,{' '}
                <code>net.ipv4.tcp_rmem</code>) to at least <code>2 × BDP</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'serialization-simdjson-zerocopy',
      number: '5.1.2',
      title: 'Serialization Tax: Protobuf vs. FlatBuffers/Cap’n Proto & simdjson',
      depth: 'mechanism',
      summary:
        'Quantifying the per-field allocation and branch-misprediction tax of DOM JSON and Protobuf vs. simdjson two-stage SIMD indexing and zero-copy wire formats (FlatBuffers, Cap’n Proto, rkyv, Apache Arrow).',
      prerequisites: ['Section 5.1.1 (Socket Buffers & RPC Latency Budget)'],
      terms: [
        'simdjson Two-Stage Indexing',
        'Carryless Multiply (PCLMULQDQ)',
        'Zero-Copy Deserialization',
        'FlatBuffers / Cap’n Proto',
        'On-Demand Parsing',
      ],
      slides: [
        {
          id: 'serialization-throughput-alloc-bounds',
          title: 'Foundations: Wire Parsing Throughput & Per-Node Allocation Bounds',
          subtitle:
            'Comparing recursive-descent JSON, Protobuf varint decoding, simdjson On-Demand, and zero-copy FlatBuffers/Cap’n Proto',
          tag: 'Theory & Benchmarks · Serialization Tax',
          fragments: 1,
          takeaway:
            'Parsing a 64 KiB JSON DOM allocates thousands of heap objects (~60 μs allocator + GC tax); zero-copy formats and simdjson On-Demand eliminate per-field allocations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Single-Core Deserialization Speed & Heap Allocation Tax (64 KiB Nested Payload)"
                defaultScale="log"
                items={[
                  {
                    label: 'Scalar DOM JSON (e.g. encoding/json, Jackson DOM)',
                    sublabel: '~2,400 heap mallocs · heavy branch mispredicts + GC',
                    value: 185,
                    displayValue: '185 MB/s (2,400 allocs)',
                    tone: 'danger',
                  },
                  {
                    label: 'Protobuf Binary (Varint + Heap Message Tree)',
                    sublabel: 'Compact wire size · ~450 heap objects/msg',
                    value: 1150,
                    displayValue: '1.15 GB/s (450 allocs)',
                    tone: 'warn',
                  },
                  {
                    label: 'simdjson On-Demand (Two-Stage AVX2/NEON)',
                    sublabel: 'Parses raw JSON text · 0 DOM heap nodes',
                    value: 3600,
                    displayValue: '3.60 GB/s (0 DOM allocs)',
                    tone: 'accent',
                  },
                  {
                    label: 'FlatBuffers / Cap’n Proto / rkyv (Zero-Copy)',
                    sublabel: 'O(1) offset pointer deref directly in recv buffer',
                    value: 18000,
                    displayValue: '>18 GB/s (0 ns parse)',
                    tone: 'ok',
                  },
                ]}
                footnote="Log₁₀ scale. Zero-copy formats read fields in-place off the wire/mmap buffer; cost is proportional ONLY to fields actually read."
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="The Allocation Lower Bound on Serialization">
                  If a decoder calls <code>malloc()</code> or creates a GC-tracked heap object for every field (e.g.,
                  <code>N = 2,400</code> nodes at <code>25 ns</code> alloc + free/scan each), allocator overhead alone is{' '}
                  <code>60 μs</code>—before counting memory bandwidth or branch mispredictions! Eliminating allocation
                  per token is how <code>simdjson</code> and <code>FlatBuffers</code> unlock order-of-magnitude gains.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the fundamental design trade-off: <strong>Protobuf</strong> optimizes <em>wire bytes</em> using
                varints and tag-length-value (TLV) encoding, which still requires scanning every byte sequentially and
                populating heap structs. <strong>Zero-copy formats</strong> (FlatBuffers, Cap’n Proto, Rust{' '}
                <code>rkyv</code>) pad structs to native alignment so readers dereference offsets in <code>O(1)</code>{' '}
                directly inside the receive buffer.
              </p>
            </>
          ),
        },
        {
          id: 'simdjson-two-stage-internals',
          title: 'Internals of simdjson: Two-Stage Branchless SIMD Structural Indexing',
          subtitle:
            'How Langdale & Lemire parse gigabytes per second by separating branchless 64-byte SIMD bitmask indexing (Stage 1) from flat tape traversal (Stage 2)',
          tag: 'Internals · simdjson Pipeline',
          fragments: 0,
          takeaway:
            'Stage 1 uses 64-byte SIMD comparisons plus PCLMULQDQ prefix-XOR to locate structural tokens without a single data-dependent branch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SimdjsonTwoStageSvg />
              <CodeWalkthrough
                title="simdjson Stage 1: Branchless Structural Mask & Quote-Parity Prefix XOR"
                filename="stage1_structural.c"
                language="c"
                code={`// Process 64 bytes of JSON input without data-dependent branches
uint64_t quote_mask = find_unescaped_quotes(chunk64);      // bit i = 1 iff byte i is unescaped '"'
uint64_t struct_raw = find_structural_chars(chunk64);      // bit i = 1 iff byte i in "{}[]:,"

// Carryless multiply by all-ones (~0ULL) computes prefix XOR in 1 CPU op!
// Turns pairs of quote bits into contiguous 1-runs covering string interiors.
uint64_t in_string  = _mm_cvtsi128_si64(
    _mm_clmulepi64_si128(_mm_set_epi64x(0, quote_mask), _mm_set1_epi64x(-1), 0));
in_string ^= prev_iter_ends_in_string;                     // carry parity from prior 64B chunk

uint64_t structural = struct_raw & ~in_string;             // drop '{', ',' inside strings
while (structural) {
    tape[len++] = base_offset + __builtin_ctzll(structural);
    structural &= structural - 1;                          // clear lowest set bit (BLSR)
}`}
                steps={[
                  {
                    title: 'Vectorized Character Classification',
                    lines: [2, 3],
                    tag: 'AVX2 / NEON',
                    explanation:
                      'SIMD instructions (VPCMPEQB / PSHUFB nibble lookup) classify all 64 bytes in parallel, producing compact 64-bit masks for quotes and JSON structural delimiters.',
                  },
                  {
                    title: 'Prefix-XOR via PCLMULQDQ (1 Instruction)',
                    lines: [7, 9],
                    tag: 'Branchless Mask',
                    explanation:
                      'Carryless multiplication of quote_mask by 0xFFFF...FFFF toggles parity at every quote bit in O(1)—identifying every byte inside a string literal without branching!',
                  },
                  {
                    title: 'Bit-Scan Structural Offsets into Flat Tape',
                    lines: [11, 15],
                    tag: 'tzcnt + BLSR',
                    explanation:
                      'Masking out string interiors leaves exact structural token offsets, extracted via trailing-zero count (__builtin_ctzll) and x &= x - 1 into a cache-friendly uint32_t tape.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two-stage pipeline diagram from left to right: <strong>Input</strong> feeds 64 raw JSON
                bytes at a time into vector registers (two 32 B x86 <strong>AVX2</strong> lanes or four 16 B ARM{' '}
                <strong>NEON</strong> lanes). <strong>Stage 1</strong> classifies every byte without{' '}
                <code>if/else</code> branches, then runs a single carryless-multiply instruction (<code>PCLMULQDQ</code>{' '}
                by all-1s) to compute a prefix XOR that lights up 1-bits inside quoted strings—filtering out false braces
                like <code>&quot;&#123;a&#125;&quot;</code> and writing only true structural token indices to a flat tape.
              </p>
              <p>
                <strong>Stage 2</strong> walks that flat tape lazily on demand with zero heap allocations. Traditional
                parsers run <code>switch (*p)</code> inside a tight loop; on unpredictable JSON payloads, modern
                out-of-order CPUs suffer <code>15–20 cycle</code> branch-misprediction pipeline flushes every few bytes,
                whereas <code>simdjson</code> parses at <code>&lt; 1</code> cycle per input byte!
              </p>
            </>
          ),
          references: [
            {
              label: 'Parsing Gigabytes of JSON per Second',
              authors: 'Geoff Langdale, Daniel Lemire',
              venue: 'VLDB Journal 28(6)',
              year: 2019,
            },
          ],
        },
        {
          id: 'protobuf-vs-flatbuffers-sota',
          title: 'Wire Anatomy & 2024–2026 SOTA: Protobuf vs. FlatBuffers / Cap’n Proto / Arrow',
          subtitle:
            'Choosing between wire compactness (Protobuf) and zero-allocation random field access (FlatBuffers, Cap’n Proto, rkyv, simdjson 3.x, Parquet/Arrow)',
          tag: 'Internals & SOTA · Wire Formats',
          fragments: 1,
          takeaway:
            'Use Protobuf when network egress bytes dominate; use FlatBuffers, Cap’n Proto, or simdjson On-Demand when CPU deserialization and GC pressure dominate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.7rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Protobuf (TLV + Varints)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Layout:</strong> Field tag + wire type + LEB128 varint / length-delimited bytes.
                    </div>
                    <div>
                      <strong>Strength:</strong> Smallest raw wire footprint; strong forward/backward schema evolution.
                    </div>
                    <div>
                      <strong>Cost:</strong> Must decode entire payload sequentially and allocate heap message fields
                      (even if handler only checks <code>user_id</code>).
                    </div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    FlatBuffers / Cap’n Proto / rkyv
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Layout:</strong> Aligned little-endian structs + relative <code>vtable</code> offsets.
                    </div>
                    <div>
                      <strong>Strength:</strong> <code>0 ns</code> parse; <code>O(1)</code> field access straight from{' '}
                      <code>mmap()</code> or socket buffer with zero allocations.
                    </div>
                    <div>
                      <strong>Trade-off:</strong> ~15–25% larger raw wire size (alignment padding + vtables) before{' '}
                      <code>zstd</code>/LZ4 framing.
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="2024–2026 Vectorized Zero-Copy Decoders (simdjson 3.x & Arrow/Parquet)">
                  In 2024–2026, <strong><code>simdjson</code> 3.x On-Demand</strong> compiles field lookups directly into
                  zero-allocation C++/Rust/Go-CGO cursors—skipping unused nested objects at <code>&gt; 3.5 GB/s</code>. For
                  analytical RPCs and DataFrames, <strong>Apache Arrow IPC</strong> and <strong>Parquet</strong>{' '}
                  decoders align columnar buffers to 64-byte SIMD boundaries so query engines filter compressed columns
                  without row-wise object deserialization.
                </Callout>
              </Fragment>
              <CheckQuestion
                scenario="An ad-tech bidder receives 80 KiB JSON or Protobuf bids at 25,000 req/s, inspects only 3 fields (bid_floor, geo_id, slot_size), and rejects 92% of bids in < 200 μs. Currently, full JSON DOM parsing burns 65% of cluster CPU."
                prompt="Which deserialization strategy delivers the largest CPU & GC reduction while preserving JSON compatibility if external partners require JSON?"
                options={[
                  {
                    id: 'a',
                    label: 'Use simdjson On-Demand (or FlatBuffers for internal hops) to index structure branchlessly and extract only the 3 needed fields with zero DOM heap allocations',
                    detail: 'On-Demand walks only the 3 accessed keys on the Stage 1 tape, skipping 98% of the 80 KiB document with zero mallocs.',
                  },
                  {
                    id: 'b',
                    label: 'Parse into a full JSON DOM map first, then call free() manually after reading the 3 fields',
                    detail: 'Full DOM parsing still allocates thousands of heap objects and branches per character.',
                  },
                  {
                    id: 'c',
                    label: 'Switch external partners to unbuffered split write() without TCP_NODELAY so packets arrive smaller',
                    detail: 'Split writes without TCP_NODELAY trigger 40 ms Delayed-ACK stalls and do not fix JSON parsing CPU.',
                  },
                  {
                    id: 'd',
                    label: 'Increase SO_RCVBUF to 64 MiB so JSON strings decompress automatically inside the Linux kernel',
                    detail: 'Kernel socket buffers store raw TCP bytes and never parse or decompress JSON.',
                  },
                ]}
                correctId="a"
                explanation="When a hot service reads only 3 fields out of an 80 KiB document, simdjson On-Demand runs Stage 1 branchless SIMD indexing at >3.5 GB/s and lets Stage 2 jump over unread subtrees with zero DOM allocations. Internally, switching to FlatBuffers/Cap’n Proto goes even further with O(1) offset reads directly off the receive buffer."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two cards at the top of the slide: <strong>Protobuf</strong> shrinks wire bytes using{' '}
                <strong>Tag-Length-Value (TLV)</strong> headers and <strong>LEB128 varints</strong> (variable-length
                integers), yet still forces sequential scanning and heap allocation for every nested message.{' '}
                <strong>FlatBuffers / Cap’n Proto / rkyv</strong> pay ~15–25% alignment padding so you can jump to the 3
                fields you care about in <code>O(1)</code> with zero parsing!
              </p>
              <p>
                Always validate untrusted network bytes before dereferencing offsets in zero-copy formats: FlatBuffers
                provides a <code>Verifier</code> pass and Rust <code>rkyv</code> provides <code>check_bytes</code>{' '}
                (bytecheck) to guarantee adversarial offset tables cannot read out-of-bounds memory.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'warmup-tail-and-kernel-zerocopy',
      number: '5.1.3',
      title: 'JIT/Startup Warm-Up P99 Amplification & Kernel Zero-Copy (kTLS / SEND_ZC)',
      depth: 'internals',
      summary:
        'How cold JIT tiers, lazy classloading, and empty TCP/TLS pools amplify P99 during autoscaling bursts, and 2024–2026 zero-copy kernel paths via kTLS, MSG_ZEROCOPY, and io_uring IORING_OP_SEND_ZC.',
      prerequisites: ['Section 5.1.2 (Serialization & Zero-Copy Formats)'],
      terms: [
        'JIT Warm-Up Tail Amplification',
        'Kernel TLS (kTLS)',
        'MSG_ZEROCOPY',
        'IORING_OP_SEND_ZC',
      ],
      slides: [
        {
          id: 'startup-jit-warmup-p99',
          title: 'Advanced Trade-Offs: Start-Up & JIT Warm-Up vs. P99 Tail Amplification',
          subtitle:
            'Tracing why Kubernetes Horizontal Pod Autoscaler (HPA) scale-outs often worsen fleet P99 for 20–45 seconds after pod readiness',
          tag: 'Internals · Cold-Start Tail Cliff',
          fragments: 1,
          takeaway:
            'Adding cold pods during a traffic spike routes live requests through uncompiled JIT bytecode, empty TLS/DB pools, and cold DNS/ARP caches—spiking fleet P99.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Autoscaled JVM / Go / Node Pod Lifecycle Under Live Traffic"
                columns={['Subsystem State', 'Value at Phase', 'Latency / Impact']}
                steps={[
                  {
                    label: 't = 0 s (Cold Pod Admitted)',
                    summary:
                      'Kubernetes readiness probe passes `/healthz` before business paths are exercised; first live RPCs hit every cold cache simultaneously.',
                    status: 'fault',
                    state: {
                      'JIT Tier': 'Tier 0 Interpreter + classload',
                      'TCP / TLS / DB Pool': '0 pooled conns (full 3-way + TLS)',
                      'Allocator / Slab': 'Demand-zero page faults (minor)',
                      'Pod P99 Latency': '480 ms (77× steady-state!)',
                    },
                  },
                  {
                    label: 't = 5 s (C1 + OSR Compiling)',
                    summary:
                      'Hot JSON/Protobuf loops trigger Tier-1 C1 & On-Stack Replacement (OSR) compilation; JIT compiler threads compete for vCPU.',
                    status: 'normal',
                    state: {
                      'JIT Tier': 'Tier 1 C1 + compiler CPU spike',
                      'TCP / TLS / DB Pool': '50% warm (re-handshaking bursts)',
                      'Allocator / Slab': 'TLABs warming, initial GC young gen',
                      'Pod P99 Latency': '95 ms (15× steady-state)',
                    },
                  },
                  {
                    label: 't = 28 s (Steady-State C2 / Warm)',
                    summary:
                      'Tier-2 C2 inlines SIMD/serialization loops, pools hold persistent kTLS/HTTP2 sockets, and page tables are resident.',
                    status: 'ok',
                    state: {
                      'JIT Tier': 'Tier 2 C2 inlined native code',
                      'TCP / TLS / DB Pool': '100% persistent keep-alive',
                      'Allocator / Slab': 'Warm slabs + 0 page faults',
                      'Pod P99 Latency': '6.2 ms (SLO healthy ✓)',
                    },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Defeating Cold-Start P99 Amplification">
                  Never mark a newly scaled pod <code>Ready</code> after a trivial <code>/healthz</code> HTTP 200. Run
                  an internal <strong>synthetic warm-up replay</strong> (exercising serialization, TLS pools, and
                  critical query paths) before opening the Kubernetes readiness gate, or adopt{' '}
                  <strong>JVM AppCDS / CRaC / AOT Native Images</strong> to pre-bake compiled code!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the 3-step lifecycle above: at <code>t = 0 s</code>, Kubernetes passes a naive{' '}
                <code>/healthz</code> check and immediately sends live customer RPCs to a cold pod running in the Tier-0
                interpreter with empty TLS/DB pools—producing <code>480 ms</code> P99 (77× slower than steady state!).
                At <code>t = 5 s</code>, Tier-1 C1 and On-Stack Replacement (OSR) compilation burn extra vCPU while pools
                re-handshake; only by <code>t = 28 s</code> does Tier-2 C2 native code settle at <code>6.2 ms</code>.
              </p>
              <p>
                Under Little’s Law and order-statistic percentiles, even if new pods only represent <code>10%</code> of
                fleet capacity, routing <code>10%</code> of requests through a <code>480 ms</code> cold-start path
                guarantees that fleet-wide P99 jumps straight to <code>~480 ms</code>!
              </p>
            </>
          ),
        },
        {
          id: 'ktls-msg-zerocopy-iouring-sendzc',
          title: '2024–2026 Kernel Networking SOTA: kTLS, MSG_ZEROCOPY & io_uring SEND_ZC',
          subtitle:
            'Eliminating user↔kernel buffer copies and AES-GCM user-space encryption overhead on high-throughput data planes',
          tag: '2024–2026 SOTA · Zero-Copy Networking',
          fragments: 1,
          takeaway:
            'kTLS enables zero-copy sendfile() on encrypted sockets; MSG_ZEROCOPY / io_uring SEND_ZC pays off only for large (>= 10 KiB) payloads where DMA avoids memcpy more cheaply than page pinning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.7rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Kernel TLS (kTLS) + sendfile()
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Problem:</strong> User-space TLS (OpenSSL/BoringSSL) forces copying kernel page-cache
                      files into user RAM to encrypt, then copying ciphertext back into kernel socket buffers.
                    </div>
                    <div>
                      <strong>Fix:</strong> Handshake in user space, pass session keys via{' '}
                      <code>setsockopt(SOL_TLS)</code>, and let kernel/NIC hardware offload AES-GCM/ChaCha20 during{' '}
                      <code>sendfile()</code> / <code>splice()</code>.
                    </div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. MSG_ZEROCOPY &amp; io_uring SEND_ZC
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Mechanism:</strong> Linux <code>IORING_OP_SEND_ZC</code> (6.0+) and{' '}
                      <code>MSG_ZEROCOPY</code> pin user pages and let the NIC DMA directly from user memory, emitting a
                      second CQE notification once safe to reuse buffers.
                    </div>
                    <div>
                      <strong>Payload Threshold:</strong> Only beats <code>memcpy</code> at{' '}
                      <code>&gt;= 10 KiB</code> (best at <code>64 KiB+</code>); tiny RPCs lose to page-pinning +
                      notification overhead!
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="When Zero-Copy Is Slower Than memcpy()">
                  Pinning user pages (<code>get_user_pages</code>), tracking reference counts, and processing an extra
                  completion notification costs roughly <code>~500–1,000 ns</code> per send. Copying a <code>256 B</code>{' '}
                  RPC into an already-warm socket buffer takes <code>~15 ns</code>. Always reserve{' '}
                  <code>MSG_ZEROCOPY</code> / <code>IORING_OP_SEND_ZC</code> for bulk streaming/media/replication buffers
                  <code>&gt;= 10 KiB</code>!
                </Callout>
              </Fragment>
              <CheckQuestion
                scenario="A team enables MSG_ZEROCOPY on a microservice sending 256-byte gRPC heartbeats and small status replies at 150,000 RPS. Instead of dropping, CPU usage rises by +22% and tail latency worsens."
                prompt="Why did MSG_ZEROCOPY degrade performance on 256-byte RPCs?"
                options={[
                  {
                    id: 'a',
                    label: 'MSG_ZEROCOPY forces TCP_NODELAY off and triggers 40 ms Delayed-ACK timers on every packet',
                    detail: 'MSG_ZEROCOPY does not toggle Nagle or Delayed-ACK timers.',
                  },
                  {
                    id: 'b',
                    label: 'MSG_ZEROCOPY requires running simdjson inside the NIC hardware before DMA',
                    detail: 'NIC DMA transfers raw bytes without parsing JSON.',
                  },
                  {
                    id: 'c',
                    label: 'Linux disables SO_SNDBUF completely when MSG_ZEROCOPY is passed',
                    detail: 'Socket send accounting still applies to zero-copy sk_buff references.',
                  },
                  {
                    id: 'd',
                    label: 'Page pinning (get_user_pages), skb frag tracking, and async completion notifications cost far more CPU than copying 256 bytes',
                    detail: 'Zero-copy send only wins above ~10 KiB where avoiding bulk DRAM memcpy outweighs page-pinning and notification overhead.',
                  },
                ]}
                correctId="d"
                explanation="Kernel zero-copy send (MSG_ZEROCOPY / io_uring IORING_OP_SEND_ZC) avoids memcpy by pinning user pages and issuing a completion notification when NIC DMA finishes. For 256 B payloads, copying into kernel sk_buff memory takes ~15 ns, whereas page pinning + extra error-queue/CQE completion handling costs hundreds of nanoseconds—making zero-copy strictly slower below ~10 KiB."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two kernel mechanisms above: <strong>kTLS + sendfile()</strong> moves symmetric
                encryption (AES-GCM/ChaCha20) into kernel/NIC hardware so static files flow straight from OS Page Cache
                to the wire without user-space double copies. Meanwhile, <strong>MSG_ZEROCOPY</strong> and{' '}
                <strong>io_uring SEND_ZC</strong> target bulk streaming buffers <code>&gt;= 10 KiB</code>, where
                avoiding DRAM <code>memcpy</code> beats the ~500–1,000 ns cost of pinning user pages and handling async
                completion notifications.
              </p>
              <p>
                Notice how <code>io_uring</code> registered buffers (<code>IORING_REGISTER_BUFFERS</code>) pair cleanly
                with <code>IORING_OP_SEND_ZC</code>: pre-pinning a fixed ring of 64 KiB DMA slabs once at startup
                amortizes <code>get_user_pages()</code> across millions of bulk network transfers.
              </p>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: MSG_ZEROCOPY & Kernel TLS (kTLS)',
              authors: 'Linux Networking Maintainers',
              venue: 'docs.kernel.org/networking/{msg_zerocopy,tls}.html',
              year: 2024,
            },
          ],
        },
      ],
    },
  ],
};
