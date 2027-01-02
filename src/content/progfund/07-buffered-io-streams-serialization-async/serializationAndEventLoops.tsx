import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, SequenceDiagram } from '@/primitives';
import { BufferedIoEventLoopLab } from './labs/BufferedIoEventLoopLab';

export const serializationAndEventLoopsTopic: Topic = {
  id: 'serialization-and-event-loops',
  number: '7.2',
  title: 'Serialization Traps & Single-Threaded Event Loops',
  summary:
    'JSON & binary serialization pitfalls, non-blocking async/await event loops, blocking head-of-line stalls, interactive lab, and 2024–2026 SOTA.',
  status: 'ready',
  sections: [
    {
      id: 'serialization-traps',
      number: '7.2.1',
      title: 'JSON & Binary Serialization Traps',
      depth: 'mechanism',
      summary: 'Five subtle bugs that silently corrupt data crossing process, language, or CPU boundaries.',
      terms: ['Endianness', 'IEEE-754', 'MAX_SAFE_INTEGER', 'NaN', 'Schema evolution', 'Serialization'],
      slides: [
        {
          id: 'pf7-ser-primer',
          title: 'Five Data Traps When Bytes Leave Your Process',
          subtitle: 'In-memory structs cannot simply be memcpy’d across languages, CPUs, or versions',
          tag: 'Serialization Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. JSON 64-bit Integer Loss</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                    JavaScript <code className="mono">Number</code> is IEEE-754 float64, exact only up to <code className="mono">2^53 - 1</code> (<code className="mono">9007199254740991</code>). Snowflake ID <code className="mono">9007199254740993</code> silently rounds to <code className="mono">...992</code>!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. Endianness &amp; Struct Padding</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                    x86 is little-endian; network protocols are big-endian. Writing a raw C struct also leaks compiler alignment padding bytes (uninitialized RAM!).
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">3. Money in Floats &amp; Non-Standard NaN</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                      <code className="mono">0.1 + 0.2 == 0.30000000000000004</code>. Store currency as integer cents/minor units or decimals. Also RFC 8259 JSON forbids <code className="mono">NaN</code>/<code className="mono">Infinity</code>!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">4. Schema Evolution &amp; Untrusted Code</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                      Ignore unknown fields for forward compatibility (rolling deploys). <strong>Never</strong> deserialize untrusted bytes with Python <code className="mono">pickle</code> or Java ObjectInputStream (instant RCE!).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Wire Format Rule of Thumb">
                  Encode 64-bit IDs as <strong>strings</strong> in JSON APIs (e.g., <code className="mono">&quot;id&quot;: &quot;9007199254740993&quot;</code>), money as <strong>integers + currency code</strong>, and timestamps as <strong>ISO-8601 UTC</strong> or explicit Unix epoch units.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>Every one of these bugs has caused real outages. Twitter/Stripe/Discord encode 64-bit snowflake IDs as strings in JSON specifically to prevent JavaScript browsers from rounding two distinct user IDs to the exact same number.</p>
          ),
        },
        {
          id: 'pf7-ser-code',
          title: 'Code Walkthrough: Safe vs. Broken Serialization',
          subtitle: 'Comparing naive raw dumps against explicit, cross-language wire encodings',
          tag: 'Code Trace',
          visual: (
            <CodeWalkthrough
              title="Catching Serialization Bugs Before Production"
              filename="wire.py"
              language="python"
              code={`import json, math

# BAD: pickle on network bytes executes arbitrary code!
# obj = pickle.loads(untrusted_bytes)

# GOOD: strict JSON rejecting NaN/Infinity + string 64-bit IDs
payload = {
    "order_id": str(9007199254740993),  # safe in JS/Python/Go
    "amount_cents": 1999,               # exact integer ($19.99)
    "currency": "USD",
}
wire = json.dumps(payload, allow_nan=False).encode("utf-8")

# Always validate schema & reject unexpected NaN/huge depth
decoded = json.loads(wire.decode("utf-8"))
assert math.isfinite(decoded["amount_cents"])`}
              steps={[
                {
                  title: 'Never Use Code-Executing Deserializers on Untrusted Input',
                  lines: [3, 4],
                  tag: 'RCE',
                  explanation: 'pickle, YAML.load (unsafe), and Java serialization can instantiate arbitrary classes and run shell commands while merely parsing input.',
                },
                {
                  title: 'Stringify 64-Bit IDs & Use Integer Minor Units',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'PRECISION',
                  explanation: 'Survives round-tripping through JS float64, Go int64, Rust i64, and SQL BIGINT with zero precision loss.',
                },
                {
                  title: 'Strict RFC 8259 + Explicit UTF-8',
                  lines: [12, 15, 16],
                  tag: 'STRICT',
                  explanation: 'allow_nan=False ensures strict JSON parsers (Go, Rust serde_json, Postgres jsonb) never choke on Python NaN literals.',
                },
              ]}
            />
          ),
          notes: (
            <p>Also watch out for <strong>duplicate JSON keys</strong> (<code className="mono">{`{"role":"user","role":"admin"}`}</code>): different parsers pick first vs. last key — a classic authorization bypass when an API gateway and backend disagree!</p>
          ),
        },
        {
          id: 'pf7-check-ser',
          title: 'Quick Check: JSON Precision Trap',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt={'A Go backend returns JSON {"user_id": 9007199254740993} to a browser JavaScript client. What happens when the browser calls JSON.parse()?'}
              options={[
                { id: 'a', label: 'The client receives 9007199254740992 (silently corrupted by IEEE-754 float64 rounding!)' },
                { id: 'b', label: 'JavaScript converts it into a BigInt automatically' },
                { id: 'c', label: 'JSON.parse throws a RangeError immediately' },
                { id: 'd', label: 'JSON truncates the number to 32 bits' },
              ]}
              correctId="a"
              explanation="JavaScript Numbers are IEEE-754 double-precision floats with 53 bits of significand precision. Integers above 2^53 - 1 lose their least significant bit silently unless serialized as strings."
            />
          ),
          notes: (
            <p>Even worse: two consecutive database rows (<code className="mono">...992</code> and <code className="mono">...993</code>) collide onto the same ID in the browser cache — silently serving User A&apos;s edits to User B.</p>
          ),
        },
      ],
    },
    {
      id: 'event-loops-async-await',
      number: '7.2.2',
      title: 'Single-Threaded Event Loops & async/await',
      depth: 'internals',
      summary: 'How one thread multiplexes thousands of I/O waits without blocking, interactive event-loop lab, Little’s Law math, and 2024–2026 SOTA.',
      terms: ['Event loop', 'epoll / kqueue', 'async / await', 'Head-of-line blocking', 'Microtask', 'io_uring'],
      slides: [
        {
          id: 'pf7-loop-seq',
          title: 'How One Thread Handles 10,000 Waiting Connections',
          subtitle: 'async/await does NOT make CPU faster — it stops one thread from sitting idle during I/O',
          tag: 'Mechanism',
          visual: (
            <SequenceDiagram
              title="Non-Blocking Event Loop Cycle (Node / Python asyncio / Tokio)"
              actors={[
                { id: 'loop', label: 'Event Loop', sublabel: '1 JS/Py thread' },
                { id: 'req1', label: 'Task A', sublabel: 'await db.query()' },
                { id: 'req2', label: 'Task B', sublabel: 'await http.get()' },
                { id: 'os', label: 'OS Kernel', sublabel: 'epoll / kqueue' },
              ]}
              steps={[
                { from: 'loop', to: 'req1', label: 'run Task A until await', detail: 'Task A starts SQL query, hits await, and yields control cleanly.' },
                { from: 'req1', to: 'os', label: 'register fd 7 (non-blocking)', detail: 'Kernel watches socket fd 7 in background; thread does NOT sleep on fd 7!' },
                { from: 'loop', to: 'req2', label: 'run Task B immediately', detail: 'While DB responds, Task B parses headers and sends its HTTP request.' },
                { from: 'os', to: 'loop', label: 'epoll_wait -> fd 7 ready!', kind: 'return', detail: 'OS wakes loop with ready descriptors (O(1) per ready event).' },
                { from: 'loop', to: 'req1', label: 'resume Task A after await', kind: 'return', detail: 'Task A finishes with the SQL rows and sends the response!' },
              ]}
            />
          ),
          notes: (
            <p><strong>Cooperative multitasking:</strong> An <code className="mono">await</code> is an explicit yield point. Between two <code className="mono">await</code>s, NO other task can interrupt your code — which eliminates many data races, <em>provided</em> you never call a blocking function (like <code className="mono">time.sleep</code>, sync file I/O, or a 500 ms regex/JSON loop) on the loop thread!</p>
          ),
        },
        {
          id: 'pf7-interactive-lab',
          title: 'Interactive Lab: Buffering, Framing & Event Loop Stalls',
          subtitle: 'Switch between Buffer & Framing and Event Loop to observe stalls live',
          tag: 'Hands-On Lab',
          visual: <BufferedIoEventLoopLab />,
          notes: (
            <div>
              <p>Try both tabs:</p>
              <ol>
                <li>In <strong>Buffer &amp; Framing</strong>: shrink the buffer from 4 KiB to 1 B and watch syscalls explode to 65,536. Then feed the 3 split TCP chunks to see the carry buffer reassemble all 3 JSON frames cleanly while naive parsing fails.</li>
                <li>In <strong>Event Loop</strong>: run <strong>Non-Blocking async/await</strong> and step +40 ms three times — all 3 tasks finish by t=120 ms. Now click <strong>Blocking Call</strong> and watch the 40 ms healthcheck starve while <code className="mono">GET /report</code> hogs the loop!</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'pf7-blocking-math',
          title: 'Formal Model: Event Loop Throughput & Head-of-Line Stall',
          subtitle: 'Why a single 50 ms CPU block caps an entire server at 20 req/s',
          tag: 'Formal Bound',
          visual: (
            <Derivation
              title="Single-Threaded Loop Capacity & Stall Amplification"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define Variables',
                  tex: 't_{\\text{cpu}} = \\text{CPU time per req on loop}, \\quad \\lambda = \\text{arrival rate (req/s)}, \\quad W_{\\text{io}} = \\text{I/O wait}',
                  note: 'Non-blocking I/O overlaps W_io across requests, so throughput depends on t_cpu — NOT W_io!',
                },
                {
                  label: 'Little’s Law (Concurrent In-Flight)',
                  tex: 'N_{\\text{inflight}} = \\lambda \\cdot (t_{\\text{cpu}} + W_{\\text{io}}), \\qquad \\lambda_{\\max} \\le \\frac{1}{t_{\\text{cpu}}}',
                  note: 'Example: If t_cpu = 0.5 ms, one loop handles up to 2,000 req/s even if each DB call waits 50 ms (100 concurrent sockets open).',
                },
                {
                  label: 'Catastrophic Blocking Call',
                  tex: 't_{\\text{cpu}} = 50\\text{ ms (sync hash/JSON)} \\implies \\lambda_{\\max} \\le \\frac{1}{0.05} = 20\\text{ req/s!}',
                  note: 'One accidental blocking call shrinks throughput 100× and pushes p99 latency into seconds for every connected user.',
                },
              ]}
            />
          ),
          notes: (
            <p><strong>Fix for CPU-heavy work on an event loop:</strong> offload compression, hashing, image resizing, and huge JSON parsing to a bounded worker thread pool (or separate process) so the main loop stays responsive in sub-millisecond ticks.</p>
          ),
        },
        {
          id: 'pf7-sota-check',
          title: '2024–2026 SOTA & Quick Retrieval Check',
          subtitle: 'Modern async runtimes, io_uring, structured concurrency, and cancellation safety',
          tag: 'SOTA + Check',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="research" title="2024–2026 State of the Art">
                <strong>Linux <code className="mono">io_uring</code></strong> replaces per-op syscalls with shared submission/completion ring buffers — unifying truly async file <em>and</em> network I/O. <strong>Structured concurrency</strong> (<code className="mono">asyncio.TaskGroup</code> in Python 3.11+, <code className="mono">Tokio JoinSet</code>, Swift <code className="mono">TaskGroup</code>) guarantees child tasks never leak past their parent scope. Watch out for <strong>cancellation safety</strong>: cancelling an <code className="mono">await</code> mid-frame can drop already-read bytes unless your reader buffers state cleanly.
              </Callout>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="An async Python (FastAPI/asyncio) endpoint calls requests.get('https://slow-api.internal') which takes 2 seconds. What happens to 50 other users hitting a tiny /health endpoint during those 2 seconds?"
                  options={[
                    { id: 'a', label: 'asyncio automatically converts requests.get into non-blocking I/O' },
                    { id: 'b', label: 'Python spawns 50 OS threads so /health stays at 1 ms' },
                    { id: 'c', label: 'The entire event loop stalls for 2 seconds because requests.get is synchronous — /health times out too!' },
                    { id: 'd', label: 'Only POST requests are blocked; GET requests bypass the loop' },
                  ]}
                  correctId="c"
                  explanation="Declaring a function 'async def' does NOT make blocking libraries asynchronous! Synchronous requests.get blocks the single event loop thread for 2 full seconds, freezing every timer, heartbeat, and concurrent request. Use httpx.AsyncClient (or run blocking calls in a worker pool)."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p><strong>Staff triage tip:</strong> Always measure <em>event loop lag</em> (scheduled 10 ms timer actual firing delay). If CPU is low yet p99 latency spikes, event loop lag immediately catches blocking sync calls or huge GC pauses.</p>
          ),
        },
      ],
    },
  ],
};
