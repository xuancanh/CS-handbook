import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart, SequenceDiagram } from '@/primitives';

function BufferingLayersSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="User-space buffer batching tiny 1-byte reads into single 4 KiB syscall crossings against the kernel page cache"
    >
      <defs>
        <marker id="pf7Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pf7Ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="24" y="24" width="215" height="172" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="131" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">Your App Loop</text>
      <rect x="44" y="74" width="175" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="131" y="95" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">next_byte()</text>
      <text x="131" y="112" textAnchor="middle" fontSize="10" fill="var(--text-muted)">~2 ns RAM read</text>
      <text x="131" y="156" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="var(--purple)">4,096 tiny reads</text>
      <text x="131" y="176" textAnchor="middle" fontSize="10" fill="var(--text-muted)">stay inside User Space</text>

      <rect x="290" y="24" width="215" height="172" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="397" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">User Buffer (4 KiB)</text>
      <rect x="310" y="74" width="175" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="397" y="95" textAnchor="middle" fontSize="11.2" fontFamily="var(--font-mono)" fill="var(--ok)">BufReader / FILE*</text>
      <text x="397" y="112" textAnchor="middle" fontSize="10" fill="var(--text-muted)">pos=0 .. end=4096</text>
      <text x="397" y="156" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="var(--ok)">Only 1 syscall!</text>
      <text x="397" y="176" textAnchor="middle" fontSize="10" fill="var(--text-muted)">refills 4,096 B at once</text>

      <rect x="556" y="24" width="220" height="172" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="666" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--warn)">Kernel Space (Ring 0)</text>
      <rect x="578" y="74" width="176" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="666" y="95" textAnchor="middle" fontSize="11.2" fontFamily="var(--font-mono)" fill="var(--text)">Page Cache / NIC</text>
      <text x="666" y="112" textAnchor="middle" fontSize="10" fill="var(--text-muted)">~300–1,000 ns trap</text>
      <text x="666" y="156" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="var(--warn)">Disk / Socket I/O</text>
      <text x="666" y="176" textAnchor="middle" fontSize="10" fill="var(--text-muted)">copy_to_user() once</text>

      {/* Boundary line */}
      <line x1="530" y1="14" x2="530" y2="206" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="530" y="216" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">User | Kernel</text>

      <path d="M 219 97 L 284 97" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#pf7Ok)" />
      <path d="M 485 97 L 550 97" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#pf7Arrow)" />
    </svg>
  );
}

export const bufferedIoAndFramingTopic: Topic = {
  id: 'buffered-io-and-framing',
  number: '7.1',
  title: 'Buffered I/O, Byte Streams & Framing',
  summary:
    'Why unbuffered 1-byte syscalls are orders of magnitude slower, user-space buffers, partial reads, and newline vs. length-prefixed framing.',
  status: 'ready',
  sections: [
    {
      id: 'buffered-vs-unbuffered',
      number: '7.1.1',
      title: 'Unbuffered Syscalls vs. User-Space Buffering',
      depth: 'concept',
      summary: 'A self-contained 4-slide arc showing why crossing the user-kernel boundary once per byte destroys throughput.',
      terms: ['System call', 'Buffer', 'Flush', 'Page cache', 'Amortization'],
      slides: [
        {
          id: 'pf7-vocab-primer',
          title: 'Why Reading a File 1 Byte at a Time Is 500× Slower',
          subtitle: 'The bottleneck is not reading RAM — it is crossing into the OS kernel on every call',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Always wrap raw file/socket descriptors in a buffered reader/writer (e.g., 4–64 KiB) and remember to flush before closing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <strong>The puzzle:</strong> Reading a 10 MB text file with <code className="mono">read(fd, &amp;ch, 1)</code> takes seconds, while <code className="mono">read(fd, buf, 4096)</code> finishes in milliseconds — even though both read the exact same 10 million bytes from RAM!
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Vocabulary (1/2)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.55 }}>
                      <li><strong>System call (syscall):</strong> Controlled jump from user code into the OS kernel (Ring 0) to touch files, sockets, or clocks. Costs ~0.3–1 microsecond per call.</li>
                      <li><strong>Buffer:</strong> A plain byte array in your own program&apos;s RAM that batches many tiny reads or writes together.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Vocabulary (2/2)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.55 }}>
                      <li><strong>Flush:</strong> Forcing buffered outgoing bytes to be pushed down to the OS kernel right now (critical for logs, prompts, and RPC requests!).</li>
                      <li><strong>Byte stream:</strong> Ordered sequence of bytes with <em>no</em> built-in message boundaries (TCP, pipes, files).</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Forgetting to Flush!">
                  If a CLI prints <code className="mono">Enter password:</code> without a newline or <code className="mono">fflush(stdout)</code>, or a writer exits abruptly without flushing, the data sits trapped inside the user-space buffer and never reaches the screen or disk.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>Even if the file is already hot in the OS kernel&apos;s page cache, every raw <code className="mono">read()</code> must save CPU registers, switch privilege rings, validate the file descriptor, copy data, and switch back. Buffering amortizes that fixed crossing cost across thousands of bytes.</p>
          ),
        },
        {
          id: 'pf7-buffer-svg',
          title: 'Visualizing User-Space Buffering Across the Kernel Boundary',
          subtitle: '4,095 reads stay inside cheap RAM; only 1 read crosses the red dashed wall',
          tag: 'Visual Mental Model',
          visual: <BufferingLayersSvg />,
          notes: (
            <div>
              <p>Read the diagram from left to right:</p>
              <ol>
                <li>Your parser keeps calling <code className="mono">next_byte()</code> inside the purple box — a normal array index (<code className="mono">buf[pos++]</code>) taking ~2 nanoseconds.</li>
                <li>Only when <code className="mono">pos == end</code> (buffer empty) does <code className="mono">BufReader</code> make a single <code className="mono">read(fd, buf, 4096)</code> syscall across the dashed User|Kernel line to refill the entire chunk at once.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'pf7-syscall-math',
          title: 'Worked Example: Syscalls for a 64 KiB File (65,536 Bytes)',
          subtitle: 'Comparing 1 B, 64 B, 4 KiB, and 64 KiB buffer sizes',
          tag: 'Worked Example',
          visual: (
            <MetricChart
              title="Total read() Syscalls Needed for 65,536 Bytes (Log Scale)"
              defaultScale="log"
              items={[
                { label: '1 B unbuffered (naive loop)', sublabel: '1 syscall per byte (~33 ms overhead @ 0.5 us/call)', value: 65536, displayValue: '65,536 calls', tone: 'danger' },
                { label: '64 B tiny buffer', sublabel: '1,024 kernel crossings (~0.5 ms)', value: 1024, displayValue: '1,024 calls', tone: 'warn' },
                { label: '4 KiB standard page buffer', sublabel: 'Matches OS VM page size (~8 us)', value: 16, displayValue: '16 calls', tone: 'teal' },
                { label: '64 KiB bulk copy buffer', sublabel: 'Single read for whole file (~1 us)', value: 1, displayValue: '1 call', tone: 'ok' },
              ]}
              footnote="Beyond ~64–256 KiB, diminishing returns kick in and huge buffers waste L1/L2 CPU cache."
            />
          ),
          notes: (
            <p>Arithmetic check: <code className="mono">65,536 / 4,096 = 16</code> syscalls — a <strong>4,096× reduction</strong> in kernel crossings with just 4 KiB of RAM! Standard libraries pick 4 KiB–8 KiB by default (<code className="mono">BUFSIZ</code> in C, <code className="mono">BufReader</code> in Rust, <code className="mono">io.BufferedReader</code> in Python).</p>
          ),
        },
        {
          id: 'pf7-check-buffer',
          title: 'Quick Check: Unbuffered Logging & Flushing',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="A Python CLI prints 'Step 1...' with print('Step 1...', end='') and immediately calls a 10-second task, but nothing appears in the terminal until the task finishes. Why?"
              options={[
                { id: 'a', label: 'stdout is line-buffered on TTYs and block-buffered on pipes; without a newline or flush=True, text stays in the user buffer' },
                { id: 'b', label: 'The OS kernel refuses to render strings shorter than 4 KiB' },
                { id: 'c', label: 'Python pauses all prints during garbage collection' },
                { id: 'd', label: 'print() runs on a background daemon thread after main exits' },
              ]}
              correctId="a"
              explanation="Standard output is typically line-buffered when attached to an interactive terminal and block-buffered (4–8 KiB) when piped to a file or container logger. Passing flush=True or emitting a newline pushes the bytes across the syscall boundary immediately."
            />
          ),
          notes: (
            <p>That exact buffering rule also explains why log files in Docker containers sometimes look empty right before a crash unless you run Python with <code className="mono">-u</code> (unbuffered) or flush logs explicitly.</p>
          ),
        },
      ],
    },
    {
      id: 'partial-reads-framing',
      number: '7.1.2',
      title: 'Byte Streams, Partial Reads & Framing Protocols',
      depth: 'mechanism',
      summary: 'Why one send() rarely equals one recv(), and how newline-delimited (NDJSON) vs. length-prefixed framing reconstructs messages reliably.',
      terms: ['Partial read', 'Framing', 'NDJSON', 'Length-prefixed', 'Short write', 'EOF'],
      slides: [
        {
          id: 'pf7-framing-seq',
          title: 'Sequence Diagram: TCP Splits and Coalesces Your Messages',
          subtitle: 'Assuming one recv() equals one JSON message works locally and explodes on the internet',
          tag: 'Stream Hazard',
          visual: (
            <SequenceDiagram
              title="Why Stream Protocols Need Explicit Framing"
              actors={[
                { id: 'tx', label: 'Sender', sublabel: '2 JSON msgs' },
                { id: 'tcp', label: 'TCP / Pipe', sublabel: 'Raw byte stream' },
                { id: 'rx', label: 'Naive Receiver', sublabel: 'JSON.parse(chunk)' },
                { id: 'good', label: 'Framed Receiver', sublabel: 'Carry buffer + \\n' },
              ]}
              steps={[
                { from: 'tx', to: 'tcp', label: 'send("{\\"id\\":1}\\n")', detail: 'Sender writes message 1 (9 bytes).' },
                { from: 'tx', to: 'tcp', label: 'send("{\\"id\\":2}\\n")', detail: 'Sender writes message 2 (9 bytes).' },
                { from: 'tcp', to: 'rx', label: 'recv() -> "{\\"id\\":1}\\n{\\"id\\""', kind: 'fault', detail: 'Coalesced + split! Chunk has 1.5 messages. Naive JSON.parse throws SyntaxError!' },
                { from: 'tcp', to: 'good', label: 'append to carry buffer', detail: 'Framed receiver splits on \\n -> emits "{\\"id\\":1}", keeps "{\\"id\\"" in carry buffer.' },
                { from: 'tcp', to: 'good', label: 'recv() -> ":2}\\n"', kind: 'return', detail: 'Joins carry + new chunk -> "{\\"id\\":2}\\n" -> emits message 2 cleanly!' },
              ]}
            />
          ),
          notes: (
            <p><strong>Golden rule of sockets and pipes:</strong> <code className="mono">read()</code> returning fewer bytes than requested is <em>normal</em>, not an error. Only <code className="mono">read() == 0</code> means EOF (peer closed cleanly); <code className="mono">read() &lt; 0</code> checks <code className="mono">EINTR</code>/<code className="mono">EAGAIN</code>.</p>
          ),
        },
        {
          id: 'pf7-framing-code',
          title: 'Code Walkthrough: Newline vs. Length-Prefixed Framing',
          subtitle: 'Always cap maximum frame length so an attacker cannot OOM your server!',
          tag: 'Code Trace',
          visual: (
            <CodeWalkthrough
              title="Safe Length-Prefixed Frame Reader (Python)"
              filename="framing.py"
              language="python"
              code={`import struct

MAX_FRAME = 1024 * 1024  # 1 MiB safety cap!

def read_exact(sock, n: int) -> bytes:
    buf = bytearray()
    while len(buf) < n:
        chunk = sock.recv(n - len(buf))
        if not chunk:
            raise EOFError("peer closed mid-frame")
        buf.extend(chunk)
    return bytes(buf)

def read_frame(sock) -> bytes:
    (length,) = struct.unpack("!I", read_exact(sock, 4))
    if length > MAX_FRAME:
        raise ValueError(f"frame too large: {length}")
    return read_exact(sock, length)`}
              steps={[
                {
                  title: 'Loop Until Exactly n Bytes Arrive',
                  lines: [5, 6, 7, 8, 12],
                  tag: 'PARTIAL',
                  explanation: 'A single recv(n) can return anywhere from 1 byte to n bytes. Looping until len(buf) == n handles arbitrary fragmentation safely.',
                },
                {
                  title: 'Detect Truncated Streams (EOF)',
                  lines: [9, 10],
                  tag: 'EOF',
                  explanation: 'An empty bytes object b"" means the sender hung up. Failing explicitly prevents infinite loops or silently processing half a message.',
                },
                {
                  title: 'Big-Endian Header (!I) + DoS Size Cap',
                  lines: [3, 15, 16, 17],
                  tag: 'SECURITY',
                  explanation: '"!I" decodes an unsigned 4-byte network-byte-order (big-endian) length. Checking length > MAX_FRAME stops a malicious 0xFFFFFFFF header from trying to allocate 4 GiB of RAM!',
                },
              ]}
            />
          ),
          notes: (
            <p><strong>When to pick which:</strong> Use <strong>newline framing (NDJSON)</strong> for human-readable logs and CLI pipes where payloads don&apos;t contain raw newlines (remember JSON escapes literal newlines as <code className="mono">\n</code>). Use <strong>length-prefixed binary framing</strong> for arbitrary binary payloads (images, protobuf, RPC) where any byte value may appear.</p>
          ),
        },
        {
          id: 'pf7-check-framing',
          title: 'Quick Check: Handling Partial Writes & Reads',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Your code calls sock.recv(1024) on a TCP socket where the peer sent a single 1024-byte message. What is guaranteed?"
              options={[
                { id: 'a', label: 'recv() always returns all 1024 bytes in one call' },
                { id: 'b', label: 'recv() returns 0 bytes only when the message is complete' },
                { id: 'c', label: 'TCP automatically preserves JSON object boundaries' },
                { id: 'd', label: 'recv() may return anywhere from 1 to 1024 bytes; you must loop until your frame delimiter or expected length arrives' },
              ]}
              correctId="d"
              explanation="TCP is an unstructured byte stream. Packets may be segmented by MTU, delayed, or coalesced by Nagle/kernel buffers. Always frame messages explicitly and loop on partial reads (and partial writes)."
            />
          ),
          notes: (
            <p>Same rule applies when writing! <code className="mono">write()</code> / <code className="mono">send()</code> can return fewer bytes than you passed — use <code className="mono">write_all()</code> / <code className="mono">sendall()</code> loops in production code.</p>
          ),
        },
      ],
    },
  ],
};
