import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

function ToctouVsOpenatSvg() {
  return (
    <svg
      viewBox="0 0 820 180"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="TOCTOU path symlink race in classic lstat plus open vs atomic dirfd traversal with openat(O_NOFOLLOW) and openat2(RESOLVE_BENEATH)"
    >
      {/* Left: Vulnerable path */}
      <rect x="14" y="12" width="388" height="156" rx="10" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="208" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Vulnerable: Path-Based TOCTOU Race
      </text>
      <text x="28" y="58" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1. lstat(&quot;/tmp/work/file&quot;, &amp;st) → regular file!
      </text>
      <text x="28" y="82" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2. [Attacker swaps /tmp/work → symlink to /etc]
      </text>
      <text x="28" y="106" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        3. open(&quot;/tmp/work/file&quot;, O_WRONLY)
      </text>
      <text x="28" y="132" fontSize="8.5" fill="var(--danger)">
        → Overwrites /etc/file! Path re-walked from root!
      </text>

      {/* Right: Safe openat / openat2 */}
      <rect x="418" y="12" width="388" height="156" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="612" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Safe: Anchor dirfd + openat() / openat2()
      </text>
      <text x="432" y="58" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1. dfd = open(&quot;/tmp/work&quot;, O_DIRECTORY|O_NOFOLLOW)
      </text>
      <text x="432" y="82" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. dfd pins INODE (renaming path cannot escape!)
      </text>
      <text x="432" y="106" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        3. openat(dfd, &quot;file&quot;, O_WRONLY|O_NOFOLLOW)
      </text>
      <text x="432" y="132" fontSize="8.5" fill="var(--ok)">
        → Or openat2(..., RESOLVE_BENEATH | RESOLVE_NO_SYMLINKS)
      </text>
    </svg>
  );
}

export const posixIoShortCountsAndDirsTopic: Topic = {
  id: 'posix-io-short-counts-and-dirs',
  number: '3.2',
  title: 'Short Counts, pread/pwrite, Vectored writev & Safe Directory Traversal',
  summary:
    'Write bug-free read_exact/write_all loops against EINTR and partial transfers, use pread/pwrite for multithreaded positional I/O, coalesce headers via readv/writev, and defeat TOCTOU symlink races with openat/openat2.',
  status: 'ready',
  sections: [
    {
      id: 'short-counts-pread-writev',
      number: '3.2.1',
      title: 'Short Counts (read_exact/write_all), pread/pwrite & Scatter-Gather I/O',
      depth: 'mechanism',
      summary:
        'Why POSIX read() and write() legally transfer fewer bytes than requested, how to write exact retry loops in C and Rust, and when pread()/writev() outperform lseek()/write().',
      prerequisites: ['Topic 3.1 (Kernel FDs vs. FILE*)'],
      terms: ['short count', 'EINTR', 'read_exact', 'write_all', 'pread', 'pwrite', 'readv', 'writev', 'iovec', 'IOV_MAX'],
      slides: [
        {
          id: 'short-counts-and-posix-io-primer',
          title: 'Short Counts & Positional/Vectored I/O: Problem & Vocabulary',
          subtitle: 'Why read(fd, buf, 4096) can legally return 73 bytes, and why lseek() + read() corrupts multithreaded servers.',
          tag: 'Problem & Vocabulary',
          fragments: 1,
          takeaway: 'POSIX read()/write() treat count as a maximum, never a promise; pread()/pwrite() eliminate shared f_pos races, and readv()/writev() coalesce disjoint buffers in one syscall.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Two Production Puzzles in Raw POSIX I/O
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>1.</strong> Why can <code>read(fd, buf, 4096)</code> legally return <strong>73 bytes</strong>{' '}
                  instead of 4,096—causing naive parsers to read uninitialized stack garbage?{' '}
                  <strong>2.</strong> Why does calling <code>lseek(fd, off, SEEK_SET)</code> followed by{' '}
                  <code>read(fd, buf, len)</code> silently return another thread&apos;s data in a worker pool?
                </p>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Short Count (0 &lt; n &lt; N)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      A legal partial transfer where <code>read()</code> or <code>write()</code> moves fewer than{' '}
                      <code>N</code> bytes (pipes, TCP socket watermarks, signals, or Linux&apos;s{' '}
                      <code>0x7ffff000</code> ~2 GiB <code>MAX_RW_COUNT</code> cap).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. EINTR (Interrupted Syscall)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Returned as <code>-1</code> with <code>errno == EINTR</code> when a signal arrives before any byte
                      moves. It is <strong>not</strong> a fatal error—your loop must retry immediately.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      3. EOF (read() == 0)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Signals true End-of-File (pipe writer closed, TCP FIN, or cursor at disk EOF). Distinct from a short
                      count (<code>n &gt; 0</code>) or error (<code>n == -1</code>).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      4. O_NONBLOCK / EAGAIN
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      In non-blocking mode, <code>read()</code>/<code>write()</code> returns <code>-1</code> with{' '}
                      <code>errno == EAGAIN</code> (or <code>EWOULDBLOCK</code>) when the socket buffer is empty/full—so
                      event loops must yield instead of busy-spinning.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      5. Atomic pread() / pwrite()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Positional I/O syscalls that accept an explicit byte <code>offset</code> argument without reading or
                      mutating the shared Open File Description cursor <code>f_pos</code>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      6. Vectored readv() / writev()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Scatter-gather I/O transferring an array of <code>struct iovec</code>{' '}
                      <code>(iov_base, iov_len)</code> buffers in one atomic syscall, up to{' '}
                      <code>IOV_MAX</code> (1,024 on Linux).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Many developers test file I/O on a small local SSD file, observe <code>read(fd, buf, 4096)</code> return{' '}
                <code>4096</code>, and assume the kernel guarantees full transfers. In reality, POSIX defines the{' '}
                <code>count</code> argument as an <strong>upper bound</strong>, not a minimum. On a pipe or TCP socket,
                the kernel immediately hands you whatever bytes are sitting in the kernel buffer (say, 73 bytes) rather than
                stalling for the remaining 4,023 bytes.
              </p>
              <p>
                Similarly, because all threads in a process share the same Open File Description (and therefore the same{' '}
                <code>f_pos</code> cursor), splitting a seek and a read across two separate syscalls (
                <code>lseek()</code> then <code>read()</code>) creates a classic race window. The six primitives on this
                card form the foundation of reliable C and Rust systems I/O.
              </p>
            </>
          ),
        },
        {
          id: 'short-counts-read-exact-write-all',
          title: 'Exact Retry Loops (write_all / read_exact) & Worked Byte Trace',
          subtitle: 'Assuming read(fd, buf, 4096) == 4096 works on small local files and silently corrupts pipes, sockets, and >2 GiB reads.',
          tag: 'Code & Trace',
          fragments: 1,
          takeaway: 'Always track pointer p and remaining bytes rem in a retry loop (retrying EINTR, checking EOF == 0 on reads, and yielding on EAGAIN for O_NONBLOCK FDs).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div style={{ minWidth: 0 }}>
                  <CodeWalkthrough
                    title="C: Exact Retry Loops (EINTR + Short Count Safe)"
                    filename="io_exact.c"
                    language="c"
                    code={`#include <errno.h>
#include <unistd.h>

ssize_t write_all(int fd, const void *buf, size_t len) {
    const uint8_t *p = buf;
    size_t rem = len;
    while (rem > 0) {
        ssize_t n = write(fd, p, rem);
        if (n < 0) {
            if (errno == EINTR) continue; // Signal interrupted
            return -1; // EPIPE, EAGAIN (if nonblock), EIO...
        }
        p += n;
        rem -= (size_t)n;
    }
    return (ssize_t)len;
}`}
                    steps={[
                      {
                        title: 'Handle EINTR explicitly',
                        lines: [9, 10, 11],
                        tag: 'EINTR',
                        explanation:
                          'If a signal handler without SA_RESTART (or a stop/continue/timeout) interrupts before any byte moves, write() returns -1 with errno == EINTR. Retry immediately!',
                      },
                      {
                        title: 'Advance pointer on partial transfer',
                        lines: [13, 14],
                        tag: 'Short Count',
                        explanation:
                          'A TCP send buffer or pipe may accept only 400 of 1,000 bytes before returning n = 400. Advance p += n, decrement rem -= n, and loop!',
                      },
                    ]}
                  />
                </div>
                <div style={{ minWidth: 0 }}>
                  <CodeWalkthrough
                    title="Rust: std::io Read::read_exact & Write::write_all"
                    filename="io_exact.rs"
                    language="rust"
                    code={`use std::io::{self, Read, Write};

fn send_frame<W: Write>(w: &mut W, frame: &[u8]) -> io::Result<()> {
    // Automatically retries ErrorKind::Interrupted (EINTR) & short writes!
    w.write_all(frame)
}

fn recv_hdr<R: Read>(r: &mut R) -> io::Result<[u8; 16]> {
    let mut hdr = [0u8; 16];
    // Returns UnexpectedEof if stream closes before 16 B!
    r.read_exact(&mut hdr)?;
    Ok(hdr)
}`}
                    steps={[
                      {
                        title: 'Rust std::io handles EINTR + short writes in write_all',
                        lines: [3, 4, 5],
                        tag: 'write_all',
                        explanation:
                          'Never confuse w.write(buf) (single syscall, CAN return partial Ok(n)!) with w.write_all(buf) (loops until all bytes written or non-EINTR error).',
                      },
                      {
                        title: 'read_exact distinguishes partial EOF',
                        lines: [8, 9, 10, 11],
                        tag: 'read_exact',
                        explanation:
                          'Unlike read() returning Ok(0) silently at EOF, read_exact() fails with ErrorKind::UnexpectedEof if fewer than 16 bytes arrive.',
                      },
                    ]}
                  />
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Small-Number Worked Trace: write_all(fd, buf, 1000) Over a Congested Pipe
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.4rem' }}>
                    <div><strong>Start:</strong> p = buf + 0, rem = 1000</div>
                    <div><strong>Iter 1:</strong> write() → n = 400 ⇒ p = buf + 400, rem = 600</div>
                    <div><strong>Iter 2:</strong> write() → -1 (EINTR) ⇒ continue! p = buf + 400, rem = 600</div>
                    <div><strong>Iter 3:</strong> write() → n = 600 ⇒ p = buf + 1000, rem = 0 (done!)</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the C loop and the 1,000-byte worked trace:</strong> Suppose you want to send a
                1,000-byte message starting at <code>buf</code>. Initially, <code>p = buf + 0</code> and{' '}
                <code>rem = 1000</code>. On Iteration 1, the pipe only has 400 bytes of free ring-buffer space, so{' '}
                <code>write(fd, p, 1000)</code> writes 400 bytes and returns <code>n = 400</code>. The loop advances{' '}
                <code>p += 400</code> and updates <code>rem = 600</code>. On Iteration 2, a profiling timer signal hits,
                so <code>write()</code> returns <code>-1</code> with <code>errno == EINTR</code>; the <code>if</code>{' '}
                check catches <code>EINTR</code> and retries without touching <code>p</code> or <code>rem</code>. On
                Iteration 3, the reader drains the pipe and <code>write()</code> moves the final 600 bytes, bringing{' '}
                <code>rem</code> to <code>0</code> and exiting cleanly.
              </p>
              <p>
                <strong>Five real causes of short counts on Linux:</strong> (1) <code>EINTR</code> before/during transfer,
                (2) pipes &amp; FIFOs returning whatever bytes are currently buffered, (3) TCP sockets hitting the kernel
                send/receive buffer watermark, (4) reaching EOF on <code>read()</code>, and (5) Linux&apos;s{' '}
                <code>MAX_RW_COUNT</code> cap of <code>0x7ffff000</code> bytes (~2 GiB minus 4 KiB) on any single{' '}
                <code>read()</code> or <code>write()</code> syscall—even on local NVMe files!
              </p>
              <Callout kind="pitfall" title="Non-Blocking I/O (O_NONBLOCK) & EAGAIN">
                On <code>O_NONBLOCK</code> sockets/pipes, <code>write_all()</code> cannot spin in a tight{' '}
                <code>while</code> loop when <code>errno == EAGAIN</code> / <code>EWOULDBLOCK</code>—it would burn 100%
                CPU! Instead, save your progress offset (<code>p - buf</code>) in your connection state struct and yield
                back to <code>epoll</code>/<code>kqueue</code>/<code>io_uring</code> until <code>EPOLLOUT</code> fires.
              </Callout>
            </>
          ),
        },
        {
          id: 'pread-pwrite-and-readv-writev',
          title: 'Lock-Free Positional I/O (pread/pwrite) & Scatter-Gather (readv/writev)',
          subtitle: 'Eliminate lseek()+read() multithreaded races and coalesce frame headers + payloads in a single syscall.',
          tag: 'Positional & Vectored I/O',
          fragments: 1,
          takeaway: 'pread/pwrite pass an explicit offset without touching OFD f_pos (safe across threads); readv/writev transfer up to IOV_MAX (1024) disjoint buffers atomically in one syscall.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="Why lseek() + read() Races Across Threads — and How pread() Fixes It"
                actors={[
                  { id: 't1', label: 'Worker Thread 1', sublabel: 'wants offset 4096' },
                  { id: 't2', label: 'Worker Thread 2', sublabel: 'wants offset 8192' },
                  { id: 'ofd', label: 'Shared OFD #1', sublabel: 'single f_pos!' },
                ]}
                steps={[
                  {
                    from: 't1',
                    to: 'ofd',
                    label: 'lseek(fd, 4096, SEEK_SET)',
                    detail: 'Thread 1 sets shared OFD.f_pos = 4096.',
                  },
                  {
                    from: 't2',
                    to: 'ofd',
                    label: 'lseek(fd, 8192, SEEK_SET) [PREEMPT!]',
                    detail: 'OS schedules Thread 2 before Thread 1 calls read(): overwrites OFD.f_pos = 8192!',
                    kind: 'fault',
                  },
                  {
                    from: 't1',
                    to: 'ofd',
                    label: 'read(fd, buf, 4096) → READS WRONG PAGE 8192!',
                    detail: 'Thread 1 silently reads Thread 2’s page! Data corruption without any error return.',
                    kind: 'fault',
                  },
                  {
                    from: 't1',
                    to: 'ofd',
                    label: 'Fix: pread(fd, buf, 4096, 4096) / FileExt::read_at',
                    detail: 'Atomic offset passed in syscall register r10; OFD.f_pos is never read or modified—zero locks needed!',
                    kind: 'return',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                    Vectored Scatter-Gather: readv() / writev() &amp; preadv2() / pwritev2()
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Example: send a <strong>16 B stack header</strong> (<code>iov[0] = &#123;hdr, 16&#125;</code>) + a{' '}
                    <strong>4,096 B heap payload</strong> (<code>iov[1] = &#123;body, 4096&#125;</code>). Two separate{' '}
                    <code>write()</code> calls cost 2 syscalls (and over TCP without <code>TCP_CORK</code>, can trigger
                    a 40 ms Nagle + Delayed-ACK stall!). Calling <code>writev(fd, iov, 2)</code> sends all 4,112 bytes in{' '}
                    <strong>1 atomic syscall</strong> (up to <code>IOV_MAX = 1024</code> slices on Linux; Rust:{' '}
                    <code>IoSlice</code> / <code>write_vectored</code>). Linux also adds{' '}
                    <code>preadv2(RWF_NOWAIT)</code> for non-blocking page-cache reads!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the SequenceDiagram step by step:</strong> Notice all three actors at the top—Worker
                Thread 1, Worker Thread 2, and the single <strong>Shared OFD #1</strong> whose <code>f_pos</code> cursor
                both threads share. In Step 1, Thread 1 moves <code>OFD.f_pos</code> to <code>4096</code>. Before Thread
                1 can call <code>read()</code>, the OS preempts it in Step 2 and runs Thread 2, which calls{' '}
                <code>lseek(fd, 8192)</code> and overwrites the shared cursor to <code>8192</code>. In Step 3, Thread 1
                resumes and calls <code>read()</code>—silently reading page 8192 instead of page 4096 with zero error
                indication!
              </p>
              <p>
                In Step 4, replacing the pair with <code>pread(fd, buf, 4096, 4096)</code> (or Rust{' '}
                <code>std::os::unix::fs::FileExt::read_at</code>) passes the offset directly in a syscall register. The
                kernel reads from offset 4096 without ever reading or modifying <code>OFD.f_pos</code>, letting dozens of
                threads read concurrently from one FD with zero userspace mutexes. (Note: just like <code>read()</code>,{' '}
                <code>pread()</code>/<code>writev()</code> can still return short counts on large transfers, so loop
                advancing offset or <code>iovec</code> slices when needed.)
              </p>
              <p>
                <strong>Caveat with <code>pwrite()</code> + <code>O_APPEND</code> on Linux:</strong> POSIX specifies{' '}
                <code>pwrite()</code> writes at <code>offset</code> ignoring <code>O_APPEND</code>, yet on Linux{' '}
                <code>pwrite()</code> to a file opened with <code>O_APPEND</code> still appends to EOF (a documented
                Linux deviation in <code>pwrite(2)</code>). Never combine <code>O_APPEND</code> with{' '}
                <code>pwrite()</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'safe-directory-traversal-toctou',
      number: '3.2.2',
      title: 'Safe Directory Traversal & Stopping TOCTOU Symlink Races',
      depth: 'internals',
      summary:
        'Handle opendir/readdir d_type == DT_UNKNOWN safely, defeat symlink-swap TOCTOU vulnerabilities with openat(O_DIRECTORY | O_NOFOLLOW), and adopt Linux openat2() RESOLVE_* flags.',
      prerequisites: ['Section 3.2.1 (POSIX I/O)'],
      terms: ['opendir', 'readdir', 'DT_UNKNOWN', 'TOCTOU', 'openat', 'O_DIRECTORY', 'O_NOFOLLOW', 'openat2', 'RESOLVE_BENEATH'],
      slides: [
        {
          id: 'toctou-and-dirfd-vocabulary-primer',
          title: 'Directory Traversal Races: Problem & Security Vocabulary',
          subtitle: 'Why string paths let concurrent attackers escape sandboxes between lstat() and open() — and how dirfd pins the inode.',
          tag: 'Problem & Vocabulary',
          fragments: 1,
          takeaway: 'String paths re-traverse every directory component from root on every syscall; pinning a directory inode with dirfd + openat()/openat2() closes symlink-swap races.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                  Motivating Security Failure: Escaping /srv/extract/job42/
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Suppose a privileged backup agent checks <code>lstat(&quot;/tmp/work/file&quot;, &amp;st)</code> to
                  verify it is not a symlink, and microseconds later calls <code>open(&quot;/tmp/work/file&quot;, O_WRONLY)</code>.
                  Even with <code>O_NOFOLLOW</code>, an attacker can still overwrite <code>/etc/passwd</code>! Why—and
                  how do modern container runtimes stop it?
                </p>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. TOCTOU Race
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <strong>Time-of-Check to Time-of-Use:</strong> A window between two separate syscalls (check{' '}
                      <code>lstat()</code> then use <code>open()</code>) where an attacker alters the filesystem path.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Symlink-Swap Attack
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Swapping an <em>intermediate</em> directory (<code>/tmp/work</code>) for a symlink to{' '}
                      <code>/etc</code> between check and use—redirecting the second syscall outside the sandbox.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      3. Directory FD (dirfd)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      An open FD pinning a directory&apos;s kernel VFS inode. Renaming or replacing parent path strings
                      cannot move an already-open <code>dirfd</code> to a different directory.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      4. O_DIRECTORY &amp; O_NOFOLLOW
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <code>O_DIRECTORY</code> fails unless the target is a directory (<code>ENOTDIR</code>);{' '}
                      <code>O_NOFOLLOW</code> fails if the <em>final</em> component is a symlink (<code>ELOOP</code>).
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      5. openat() &amp; openat2()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <code>openat(dirfd, name, flags)</code> resolves relative to <code>dirfd</code>. Linux 5.6{' '}
                      <code>openat2()</code> adds <code>RESOLVE_BENEATH</code> to forbid escaping <code>dirfd</code> in
                      any component.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      6. d_type == DT_UNKNOWN
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Optional hint in <code>readdir()</code>&apos;s <code>struct dirent</code>. Older XFS, NFSv3, and
                      FUSE return <code>DT_UNKNOWN</code>, requiring a fallback <code>fstatat()</code> check.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why are string paths inherently dangerous in privileged daemons (tar extractors, container runtimes,
                backup agents)? Every time you pass a string like <code>&quot;/tmp/work/sub/file&quot;</code> to{' '}
                <code>lstat()</code> or <code>open()</code>, the kernel starts at root (<code>/</code>) and walks{' '}
                <code>tmp</code> → <code>work</code> → <code>sub</code> → <code>file</code> all over again. Even if{' '}
                <code>O_NOFOLLOW</code> is passed, POSIX only applies <code>O_NOFOLLOW</code> to the{' '}
                <em>very last component</em> (<code>file</code>)—intermediate symlinks like <code>work → /etc</code> are
                still silently followed!
              </p>
              <p>
                The fundamental fix is switching from <strong>string-based lookup</strong> to{' '}
                <strong>capability-style directory FDs (<code>dirfd</code>)</strong>: open the root directory once, pin
                its inode, and step one component at a time with <code>openat()</code> (or let Linux&apos;s{' '}
                <code>openat2()</code> enforce confinement across all components inside the kernel).
              </p>
            </>
          ),
        },
        {
          id: 'toctou-openat-and-readdir-traps',
          title: 'Defeating TOCTOU Races with dirfd Anchors (openat / fstatat / openat2)',
          subtitle: 'Compare vulnerable string re-walks against inode-pinned traversal, readdir DT_UNKNOWN fallbacks, and Linux openat2().',
          tag: 'Security & Filesystems',
          fragments: 1,
          takeaway: 'Never chain lstat(path) + open(path); traverse component-by-component with openat(dirfd, name, O_NOFOLLOW | O_DIRECTORY), handle DT_UNKNOWN via fstatat, or use Linux openat2(RESOLVE_BENEATH).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ToctouVsOpenatSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      The readdir() d_type == DT_UNKNOWN Trap
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li><code>struct dirent</code> includes <code>d_type</code> (<code>DT_REG</code>, <code>DT_DIR</code>, <code>DT_LNK</code>) as an optimization so <code>find</code>/<code>walkdir</code> skips <code>stat()</code>.</li>
                      <li><strong>Portability Trap:</strong> POSIX does not mandate <code>d_type</code>, and filesystems like older XFS configs, NFSv3, or FUSE return <code>DT_UNKNOWN</code>!</li>
                      <li>Always fall back to <code>fstatat(dirfd(dir), ent-&gt;d_name, &amp;st, AT_SYMLINK_NOFOLLOW)</code> when <code>d_type == DT_UNKNOWN</code>.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2024–2026 Linux SOTA: openat2() &amp; RESOLVE_* Flags
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>Introduced in Linux 5.6 (<code>SYS_openat2</code>, wrapped via glibc/syscall/<code>openat2</code> crate), solving multi-component path traversal atomically in-kernel!</li>
                      <li><code>RESOLVE_BENEATH</code>: Forbids escaping <code>dirfd</code> via <code>..</code> or absolute symlinks (<code>/etc/passwd</code>).</li>
                      <li><code>RESOLVE_NO_SYMLINKS</code> + <code>RESOLVE_NO_MAGICLINKS</code>: Blocks symlinks AND <code>/proc/self/fd/*</code> magic-link escapes inside container runtimes (Docker/runc CVE class!).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk the comparison diagram Left vs. Right:</strong>
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Vulnerable TOCTOU Race):</strong> In Step 1, <code>lstat(&quot;/tmp/work/file&quot;)</code>{' '}
                  walks the string from root and reports a safe regular file. In Step 2 (the race window), a local
                  attacker renames <code>/tmp/work</code> and replaces it with a symlink pointing to <code>/etc</code>.
                  In Step 3, <code>open(&quot;/tmp/work/file&quot;)</code> walks the string from root again, follows the
                  new symlink at <code>/tmp/work</code>, and silently overwrites <code>/etc/file</code>!
                </li>
                <li>
                  <strong>Right Panel (Safe dirfd + openat / openat2):</strong> In Step 1, the daemon opens{' '}
                  <code>/tmp/work</code> with <code>O_DIRECTORY | O_NOFOLLOW</code>, obtaining <code>dfd</code>. In Step
                  2, <code>dfd</code> pins that exact directory inode inside the kernel—even if an attacker renames{' '}
                  <code>/tmp/work</code> afterward, <code>dfd</code> still refers to the original directory. In Step 3,{' '}
                  <code>openat(dfd, &quot;file&quot;, O_WRONLY | O_NOFOLLOW)</code> resolves only the single child
                  name inside that pinned inode (or <code>openat2()</code> with{' '}
                  <code>RESOLVE_BENEATH | RESOLVE_NO_SYMLINKS</code> walks multi-component subpaths without ever leaving{' '}
                  <code>dfd</code>).
                </li>
              </ul>
              <Callout kind="production" title="Note on O_NOFOLLOW Semantics">
                <code>openat(dfd, &quot;foo/bar&quot;, O_NOFOLLOW)</code> ONLY checks the <em>final</em> component (
                <code>bar</code>), NOT intermediate components like <code>foo</code>! Either walk one component at a time
                using <code>O_DIRECTORY | O_NOFOLLOW</code>, or use Linux&apos;s <code>openat2()</code> with{' '}
                <code>RESOLVE_NO_SYMLINKS</code> to enforce no-symlinks across every path component.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-posix-io-and-toctou',
          title: 'Retrieval Check: Short Counts, pread & TOCTOU Directory Traversal',
          subtitle: 'Identify why a privileged archive extractor leaked file writes outside its sandbox directory.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A backup service extracts untrusted user tarballs into /srv/extract/<job_id>/ by checking lstat(full_path) for symlinks and then calling open(full_path, O_WRONLY | O_CREAT | O_NOFOLLOW, 0644)."
              prompt="How can a concurrent local user or crafted archive still escape /srv/extract/<job_id>/?"
              options={[
                {
                  id: 'a',
                  label: 'O_NOFOLLOW only rejects a symlink in the final path component, AND lstat()+open() has a TOCTOU window where an intermediate directory component can be swapped for a symlink; fix by pinning a dirfd and walking one component at a time with openat(..., O_NOFOLLOW | O_DIRECTORY) or openat2(RESOLVE_BENEATH | RESOLVE_NO_SYMLINKS).',
                  detail: 'open() re-walks intermediate path components on every call.',
                },
                {
                  id: 'b',
                  label: 'Because write() can return a short count, partial writes jump to the parent directory.',
                  detail: 'Short write() counts stay on the same open FD; they never alter path resolution.',
                },
                {
                  id: 'c',
                  label: 'pread() modifies OFD.f_pos across threads, shifting the target directory.',
                  detail: 'pread() never alters f_pos and operates on an already-opened FD, not paths.',
                },
                {
                  id: 'd',
                  label: 'readdir() always follows symlinks when d_type is DT_REG.',
                  detail: 'readdir() reads directory entries; DT_REG indicates a regular file, not a symlink.',
                },
              ]}
              correctId="a"
              explanation="Two classic flaws interact here: (1) lstat()+open() is a classic TOCTOU race where an intermediate path component can be replaced between the two syscalls, and (2) O_NOFOLLOW in open()/openat() only refuses a trailing symlink—intermediate symlinks in a/b/c are still followed! Pinning an anchor dirfd and traversing single components with O_NOFOLLOW (or using Linux openat2 with RESOLVE_BENEATH | RESOLVE_NO_SYMLINKS) closes the escape completely."
            />
          ),
          notes: (
            <p>
              Note also in Rust: the standard library&apos;s <code>std::fs</code> path APIs historically wrapped
              string-based <code>open()</code>, which is why security-critical Rust crates like <code>cap-std</code>{' '}
              and <code>openat2</code> wrap capability-style <code>Dir</code> FDs and{' '}
              <code>openat2(RESOLVE_BENEATH)</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
