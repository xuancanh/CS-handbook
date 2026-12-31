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
          id: 'short-counts-read-exact-write-all',
          title: 'Why POSIX read()/write() Return Short Counts — and Exact Retry Loops',
          subtitle: 'Assuming `read(fd, buf, 4096) == 4096` works on small local files and silently corrupts pipes, sockets, and >2 GiB reads.',
          tag: 'POSIX I/O Invariant',
          takeaway: 'POSIX permits read()/write() to transfer 1..N-1 bytes (pipes, TCP windows, signal EINTR, or Linux 2 GiB cap); always loop until N bytes complete or EOF/fatal errno occurs.',
          visual: (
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
                        'If a signal handler without `SA_RESTART` (or a stop/continue/timeout) interrupts before any byte moves, `write` returns `-1` with `errno == EINTR`. Retry immediately!',
                    },
                    {
                      title: 'Advance pointer on partial transfer',
                      lines: [13, 14],
                      tag: 'Short Count',
                      explanation:
                        'A TCP send buffer or pipe may accept only 1,400 of 8,192 bytes before returning `n = 1400`. Advance `p += n`, decrement `rem -= n`, and loop!',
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
                        'Never confuse `w.write(buf)` (single syscall, CAN return partial `Ok(n)`!) with `w.write_all(buf)` (loops until all bytes written or non-EINTR error).',
                    },
                    {
                      title: 'read_exact distinguishes partial EOF',
                      lines: [8, 9, 10, 11],
                      tag: 'read_exact',
                      explanation:
                        'Unlike `read()` returning `Ok(0)` silently at EOF, `read_exact()` fails with `ErrorKind::UnexpectedEof` if fewer than 16 bytes arrive.',
                    },
                  ]}
                />
              </div>
            </div>
          ),
          notes: (
            <>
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
                CPU! Instead, track the partial progress offset in your state machine and yield back to{' '}
                <code>epoll</code>/<code>kqueue</code>/<code>io_uring</code> until <code>EPOLLOUT</code> fires.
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
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Vectored Scatter-Gather (`readv` / `writev` &amp; `preadv2` / `pwritev2`)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Suppose you have a 16-byte header on the stack and a 4 KiB payload in a separate heap buffer. Two{' '}
                    <code>write()</code> calls cost 2 syscalls (and over TCP without <code>TCP_CORK</code>, can trigger a
                    40 ms Nagle + Delayed-ACK stall!). Passing <code>struct iovec iov[2]</code> to{' '}
                    <code>writev(fd, iov, 2)</code> sends both atomically in 1 syscall (up to <code>IOV_MAX = 1024</code>{' '}
                    on Linux; Rust: <code>IoSlice</code> / <code>write_vectored</code>). Linux also adds{' '}
                    <code>preadv2(RWF_NOWAIT)</code> for non-blocking page-cache reads!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Caveat with <code>pwrite()</code> + <code>O_APPEND</code> on Linux:</strong> POSIX specifies{' '}
              <code>pwrite()</code> writes at <code>offset</code> ignoring <code>O_APPEND</code>, yet on Linux{' '}
              <code>pwrite()</code> to a file opened with <code>O_APPEND</code> still appends to EOF (known Linux
              deviation documented in <code>pwrite(2)</code>)! Never combine <code>O_APPEND</code> with{' '}
              <code>pwrite()</code>.
            </p>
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
          id: 'toctou-openat-and-readdir-traps',
          title: 'Defeating TOCTOU Races with dirfd Anchors (openat / fstatat / openat2)',
          subtitle: 'String paths are vulnerable to concurrent rename/symlink swaps between check and use; directory FDs pin the inode.',
          tag: 'Security & Filesystems',
          fragments: 1,
          takeaway: 'Never chain lstat(path) + open(path); traverse component-by-component with openat(dirfd, name, O_NOFOLLOW | O_DIRECTORY), handle DT_UNKNOWN via fstatat, or use Linux openat2(RESOLVE_BENEATH).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ToctouVsOpenatSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      The `readdir()` `d_type == DT_UNKNOWN` Trap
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
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2024–2026 Linux SOTA: `openat2()` &amp; `RESOLVE_*` Flags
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
                Every privileged daemon (tar extractors, container runtimes, artifact unpackers, backup agents) that
                walks untrusted directories MUST use <code>openat(dirfd, ...)</code> rather than concatenating strings
                like <code>&quot;/var/spool/work/&quot; + entry</code>. Why? Because string paths re-traverse every
                directory component from root on every syscall—allowing an attacker to swap an intermediate directory for
                a symlink to <code>/etc</code> between <code>lstat()</code> (Time of Check) and <code>open()</code>{' '}
                (Time of Use)!
              </p>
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
              scenario="A backup service extracts untrusted user tarballs into `/srv/extract/<job_id>/` by checking `lstat(full_path)` for symlinks and then calling `open(full_path, O_WRONLY | O_CREAT | O_NOFOLLOW, 0644)`."
              prompt="How can a concurrent local user or crafted archive still escape `/srv/extract/<job_id>/`?"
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
              explanation="Two classic flaws interact here: (1) lstat()+open() is a classic TOCTOU race where an intermediate path component can be replaced between the two syscalls, and (2) O_NOFOLLOW in open()/openat() only refuses a trailing symlink—intermediate symlinks in `a/b/c` are still followed! Pinning an anchor dirfd and traversing single components with O_NOFOLLOW (or using Linux openat2 with RESOLVE_BENEATH | RESOLVE_NO_SYMLINKS) closes the escape completely."
            />
          ),
          notes: (
            <p>
              Note also in Rust: the standard library&apos;s <code>std::fs</code> path APIs historically wrapped
              string-based <code>open()</code>, which is why security-critical Rust crates like <code>cap-std</code>{' '}
              and <code>openat2</code> wrap capability-style <code>Dir</code> FDs and <code>openat2(RESOLVE_BENEATH)</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
