import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function StdioVsKernelLayersSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four-layer I/O stack: Userspace FILE* buffer inside glibc/libc, per-process kernel FD table, shared Open File Description with f_pos, and VFS Inode"
    >
      <defs>
        <marker id="stArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {[
        {
          x: 12,
          w: 192,
          title: '1. Userspace FILE*',
          sub: 'libc heap buffer (4-8 KiB)',
          d1: 'fprintf() copies to RAM',
          d2: 'Cloned by fork() COW!',
          d3: 'Flushed on \\n / full / exit()',
          tone: 'purple',
        },
        {
          x: 224,
          w: 178,
          title: '2. FD Table (Kernel)',
          sub: 'Per-process int fd',
          d1: '0 stdin · 1 stdout · 2 stderr',
          d2: 'FD_CLOEXEC flag per slot',
          d3: 'fileno(fp) extracts int fd',
          tone: 'accent',
        },
        {
          x: 422,
          w: 192,
          title: '3. Open File Desc (OFD)',
          sub: 'Kernel struct file',
          d1: 'Stores f_pos (cursor offset)',
          d2: 'f_flags (O_APPEND, O_NONBLOCK)',
          d3: 'Shared across fork() & dup()',
          tone: 'teal',
        },
        {
          x: 634,
          w: 174,
          title: '4. VFS Inode & Page Cache',
          sub: 'Filesystem / Pipe / Sock',
          d1: 'i_size, permissions, locks',
          d2: 'Dirty pages flushed to disk',
          d3: 'One inode per path on disk',
          tone: 'ok',
        },
      ].map((b, i) => (
        <g key={b.title}>
          <rect x={b.x} y="14" width={b.w} height="170" rx="9" fill="var(--bg-subtle)" stroke={`var(--${b.tone})`} strokeWidth="1.6" />
          <rect x={b.x + 10} y="24" width={b.w - 20} height="28" rx="5" fill={`var(--${b.tone}-soft)`} stroke={`var(--${b.tone})`} />
          <text x={b.x + b.w / 2} y="42" textAnchor="middle" fontSize="9.1" fontWeight="700" fill={`var(--${b.tone})`}>
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y="70" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.sub}
          </text>
          <line x1={b.x + 12} y1="82" x2={b.x + b.w - 12} y2="82" stroke="var(--border)" />
          <text x={b.x + b.w / 2} y="106" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
            {b.d1}
          </text>
          <text x={b.x + b.w / 2} y="130" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
            {b.d2}
          </text>
          <text x={b.x + b.w / 2} y="154" textAnchor="middle" fontSize="8.3" fontWeight="650" fill={`var(--${b.tone})`}>
            {b.d3}
          </text>
          {i < 3 && (
            <line
              x1={b.x + b.w}
              y1="98"
              x2={b.x + b.w + 18}
              y2="98"
              stroke="var(--accent)"
              strokeWidth="2"
              markerEnd="url(#stArr)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export const fdsAndStdioBufferingTopic: Topic = {
  id: 'fds-and-stdio-buffering',
  number: '3.1',
  title: 'Kernel FDs vs. Userspace FILE* (stdio) Buffering & fork() Traps',
  summary:
    'Separate kernel File Descriptors and Open File Descriptions from libc userspace FILE* buffering (_IOFBF, _IOLBF, _IONBF), avoid mixing stdio with raw write(), and prevent fork() double-flush corruption.',
  status: 'ready',
  sections: [
    {
      id: 'stdio-buffering-modes-and-syscalls',
      number: '3.1.1',
      title: 'Why Userspace FILE* Exists: Syscall Amortization & Buffering Modes',
      depth: 'concept',
      summary:
        'Understand why calling fputc() 1 million times takes milliseconds instead of a quarter-second, and why stdout behaves differently in a terminal versus a Docker log pipe.',
      terms: ['FILE*', 'stdio', '_IOFBF', '_IOLBF', '_IONBF', 'setvbuf', 'fflush', 'isatty', 'fileno'],
      slides: [
        {
          id: 'stdio-problem-and-vocabulary-primer',
          title: 'The Syscall Cost Problem & 6 Essential I/O Vocabulary Terms',
          subtitle: 'Why write(fd, &c, 1) 1M times takes ~280 ms while fputc() takes ~2 ms — and why piped logs stall.',
          tag: 'Problem & Vocabulary',
          fragments: 1,
          takeaway: 'Kernel File Descriptors and Open File Descriptions live in Ring 0; stdio FILE* adds a Ring 3 heap buffer to amortize syscall traps across thousands of tiny writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Motivating Puzzle: 140x Speedup &amp; Missing Piped Logs
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Looping <code>write(fd, &amp;c, 1)</code> 1,000,000 times takes <strong>~280 ms</strong>, whereas{' '}
                  <code>fputc(c, fp)</code> takes only <strong>~2 ms</strong>. Worse, a service whose{' '}
                  <code>printf()</code> logs stream live in a terminal suddenly stalls for minutes (or vanishes on{' '}
                  <code>SIGKILL</code>) when piped to <code>./worker | tee app.log</code>. Understanding the boundary
                  between userspace memory and kernel structures explains both.
                </p>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. System Call (Ring 3 → Ring 0)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      A CPU privilege trap from unprivileged userspace (Ring 3) into the OS kernel (Ring 0) and back
                      (~100–300 ns each). Crossing this boundary once per byte is what makes unbuffered loops slow.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2. File Descriptor (int fd)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      A small non-negative integer (<code>0</code>=stdin, <code>1</code>=stdout, <code>2</code>=stderr)
                      indexing a process&apos;s private kernel slot table. Holds per-slot flags like{' '}
                      <code>FD_CLOEXEC</code>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      3. Open File Description (OFD)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      The kernel <code>struct file</code> created by <code>open()</code>. Stores the shared byte cursor{' '}
                      <code>f_pos</code> and status flags (<code>O_APPEND</code>, <code>O_NONBLOCK</code>); shared
                      across <code>dup()</code> and <code>fork()</code>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      4. VFS Inode
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      The kernel&apos;s filesystem object for a specific file, pipe, or socket. Holds file size (
                      <code>i_size</code>), permissions, owner UID, and advisory lock lists—independent of path names.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      5. Kernel Page Cache
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      RAM pages owned by the kernel backing open files. A <code>write()</code> syscall copies data into
                      dirty page-cache pages in RAM; disk flush happens asynchronously unless <code>fsync()</code> runs.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      6. Userspace FILE* (stdio) Buffer
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      A C library (<code>glibc</code>/<code>musl</code>) struct in process heap RAM holding an{' '}
                      <code>int fd</code> plus a 4–8 KiB staging buffer so thousands of <code>fputc()</code> calls batch
                      into one <code>write()</code>.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before tracing buffering bugs, separate <strong>where each layer lives</strong>. Your process executes
                in Ring 3 (userspace), where C&apos;s <code>FILE*</code> pointer and its 4–8 KiB heap buffer live. Every
                time you call <code>write()</code> or <code>read()</code>, the CPU must execute a{' '}
                <code>syscall</code> trap into Ring 0 (kernel space), validate arguments, and return—costing roughly
                100–300 nanoseconds even when writing just 1 byte into the kernel Page Cache.
              </p>
              <p>
                Inside the kernel, an open file has three distinct levels: your per-process{' '}
                <strong>File Descriptor</strong> (<code>int fd</code>), the <strong>Open File Description</strong> (
                <code>struct file</code>, which tracks the current read/write offset <code>f_pos</code>), and the
                underlying <strong>VFS Inode</strong> + <strong>Page Cache</strong>. Because <code>FILE*</code> sits
                purely in userspace RAM <em>above</em> <code>int fd</code>, the kernel has zero visibility into
                unflushed bytes sitting inside <code>FILE*</code>!
              </p>
            </>
          ),
        },
        {
          id: 'four-layer-io-and-buffering-modes',
          title: 'The 4-Layer I/O Stack, Buffering Modes & isatty(1)',
          subtitle: 'How stdio batches tiny writes in userspace RAM and switches stdout mode when piped.',
          tag: 'Mental Model',
          fragments: 1,
          takeaway: 'FILE* wraps an int fd with a userspace heap buffer; stdout switches automatically from _IOLBF (TTY) to _IOFBF (pipe/file) via isatty(1) on its very first write.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StdioVsKernelLayersSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      _IOFBF (Full Buffered)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Flushes ONLY when the 4–8 KiB buffer fills, <code>fflush(fp)</code> is called, or{' '}
                      <code>fclose(fp)</code>/<code>exit()</code> runs. Default for regular files AND piped{' '}
                      <code>stdout</code> (<code>isatty(1) == 0</code>)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      _IOLBF (Line Buffered)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Flushes whenever a newline <code>\n</code> is written OR buffer fills. Default ONLY when{' '}
                      <code>isatty(1) == 1</code> (interactive terminal)—explaining why piped logs stall!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      _IONBF (Unbuffered)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Every <code>fprintf</code> / <code>fwrite</code> immediately issues <code>write(fd, ...)</code>.
                      Default for <code>stderr</code> (fd 2) so crash diagnostics appear even if the process aborts!
                    </p>
                  </div>
                </Fragment>
              </div>
              <MetricChart
                title="Worked Benchmark: Writing 1,000,000 Single Bytes (Unbuffered write() vs. Buffered FILE*)"
                defaultScale="log"
                items={[
                  {
                    label: 'Buffered fwrite / BufWriter (8 KiB chunks)',
                    sublabel: '1,000,000 / 8,192 ≈ 122 write() syscalls total',
                    value: 2,
                    displayValue: '~2 ms',
                    tone: 'ok',
                  },
                  {
                    label: 'Unbuffered write(fd, &c, 1) loop',
                    sublabel: '1,000,000 Ring 3 ↔ Ring 0 syscall transitions',
                    value: 280,
                    displayValue: '~280 ms (140x slower)',
                    tone: 'danger',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk the 4-layer diagram from left to right:</strong>
              </p>
              <ol>
                <li>
                  <strong>Start on the far left (Box 1, Userspace FILE*):</strong> When your C code calls{' '}
                  <code>fprintf()</code> or <code>fputc()</code>, libc does <em>not</em> immediately enter the kernel.
                  Instead, it copies bytes into a 4–8 KiB heap buffer inside your process&apos;s own address space. Notice
                  the warning line: because this buffer lives in userspace RAM, <code>fork()</code> clones it via
                  Copy-on-Write!
                </li>
                <li>
                  <strong>Follow the arrow right to Box 2 (FD Table):</strong> Only when the buffer flushes (on{' '}
                  <code>\n</code>, full buffer, <code>fflush()</code>, or <code>exit()</code>) does libc extract the
                  integer descriptor via <code>fileno(fp)</code> and issue a <code>write(fd, ...)</code> syscall. The
                  kernel looks up <code>fd</code> in this process&apos;s private FD Table (where slot 0 is stdin, 1 is
                  stdout, 2 is stderr, and <code>FD_CLOEXEC</code> lives).
                </li>
                <li>
                  <strong>Follow the arrow to Box 3 (Open File Description):</strong> Your FD slot points to a kernel{' '}
                  <code>struct file</code> (the OFD), which tracks the shared read/write offset <code>f_pos</code> and
                  open status flags like <code>O_APPEND</code> or <code>O_NONBLOCK</code>. Multiple processes after{' '}
                  <code>fork()</code> or descriptors from <code>dup()</code> share this exact OFD.
                </li>
                <li>
                  <strong>End at Box 4 (VFS Inode &amp; Page Cache):</strong> Finally, the OFD directs bytes into the
                  VFS Inode&apos;s kernel Page Cache pages (for regular files), a pipe ring buffer, or a socket buffer.
                </li>
              </ol>
              <p>
                <strong>Why piped logs stall &amp; how the math works:</strong> On your very first write to{' '}
                <code>stdout</code>, glibc calls <code>isatty(1)</code>. In an interactive terminal,{' '}
                <code>isatty(1)</code> returns <code>1</code>, so <code>stdout</code> selects <code>_IOLBF</code> and
                flushes on every <code>\n</code>. Under systemd or <code>./worker | tee app.log</code>, fd 1 is a pipe
                (<code>isatty(1) == 0</code>), so glibc silently picks <code>_IOFBF</code> (8 KiB full buffering). Writing
                1,000,000 single bytes drops from 1,000,000 syscalls (~280 ms) to just{' '}
                <code>ceil(1,000,000 / 8,192) = 123</code> syscalls (~2 ms), at the cost that partial 8 KiB log batches
                sit unprinted in userspace RAM until full!
              </p>
            </>
          ),
        },
        {
          id: 'fork-double-flush-and-setvbuf-rules',
          title: 'The fork() Double-Flush Corruption & Mixing FILE* with Raw write()',
          subtitle: 'Why printf("hi") before fork() prints "hihi", and why Rust BufWriter avoids the trap.',
          tag: 'Worked Trace & Fix',
          takeaway: 'Always call fflush(NULL) before fork() and exit child failure paths with _exit() (never exit()); never mix buffered fprintf(fp) with raw write(fileno(fp)) without flushing first.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div style={{ minWidth: 0 }}>
                <StateTrace
                  title="fork() Without fflush() Trace (Stdout Piped → _IOFBF)"
                  columns={['Step', 'Userspace Buffer / File', 'Outcome']}
                  steps={[
                    {
                      label: 'printf("JOB_START ")',
                      summary: 'No newline (or piped _IOFBF): 10 bytes sit in Parent libc FILE* heap buffer; kernel OFD f_pos = 0.',
                      status: 'normal',
                      state: {
                        'Parent FILE* buf': '"JOB_START " (10 B)',
                        'Kernel OFD f_pos': '0 B',
                        'File on disk': '"" (empty!)',
                      },
                    },
                    {
                      label: 'pid = fork()',
                      summary: 'Kernel clones Parent address space (COW)—including the dirty userspace FILE* buffer!',
                      status: 'fault',
                      state: {
                        'Parent FILE* buf': '"JOB_START " (10 B)',
                        'Child FILE* buf': '"JOB_START " (10 B CLONED!)',
                        'File on disk': '""',
                      },
                    },
                    {
                      label: 'Child calls exit(0)',
                      summary: 'C runtime atexit handlers flush Child FILE* buffer into shared OFD #1!',
                      status: 'fault',
                      state: {
                        'Child FILE* buf': 'flushed → exit',
                        'Kernel OFD f_pos': '10 B',
                        'File on disk': '"JOB_START "',
                      },
                    },
                    {
                      label: 'Parent calls exit(0)',
                      summary: 'Parent also flushes its own copy of the cloned buffer → DOUBLE OUTPUT!',
                      status: 'fault',
                      state: {
                        'Parent FILE* buf': 'flushed → exit',
                        'Kernel OFD f_pos': '20 B',
                        'File on disk': '"JOB_START JOB_START " (CORRUPT!)',
                      },
                    },
                  ]}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <CodeWalkthrough
                  title="Safe C & Rust Buffering Hygiene"
                  filename="stdio_fork_safe.c"
                  language="c"
                  code={`#include <stdio.h>
#include <unistd.h>

int main(void) {
    // Call setvbuf BEFORE any I/O on stdout!
    setvbuf(stdout, NULL, _IOLBF, 0);
    printf("parent init\\n");

    fflush(NULL); // Flush ALL open output FILE* streams!
    pid_t pid = fork();
    if (pid == 0) {
        // Child: if execve fails, use _exit() to skip stdio flush!
        execlp("true", "true", NULL);
        _exit(127);
    }
    return 0;
}`}
                  steps={[
                    {
                      title: 'Force line buffering before first I/O',
                      lines: [5, 6],
                      tag: 'setvbuf',
                      explanation:
                        'POSIX states setvbuf() MUST be called after opening the stream and BEFORE any other operation on it—calling it mid-stream is Undefined Behavior!',
                    },
                    {
                      title: 'Flush all streams prior to fork()',
                      lines: [9, 10],
                      tag: 'fflush(NULL)',
                      explanation:
                        'fflush(NULL) flushes every open output stream in the process so the child inherits empty stdio buffers.',
                    },
                    {
                      title: '_exit() vs exit() in forked child',
                      lines: [13, 14],
                      tag: '_exit(127)',
                      explanation:
                        'If execlp fails (or in any forked worker), calling _exit() terminates via syscall directly without running atexit or flushing inherited FILE* buffers.',
                    },
                  ]}
                />
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the left trace step by step:</strong> In Step 1, <code>printf(&quot;JOB_START &quot;)</code>{' '}
                copies 10 bytes into the Parent&apos;s userspace <code>FILE*</code> heap buffer, leaving kernel{' '}
                <code>f_pos</code> at 0. In Step 2, <code>fork()</code> duplicates the Parent&apos;s virtual memory via
                Copy-on-Write—so the Child inherits an identical 10-byte copy of <code>&quot;JOB_START &quot;</code> in
                its own userspace buffer! When the Child exits via <code>exit(0)</code> in Step 3, libc&apos;s{' '}
                <code>atexit</code> cleanup flushes those 10 bytes into the shared kernel OFD (<code>f_pos</code> moves to
                10). In Step 4, the Parent calls <code>exit(0)</code> and flushes <em>its</em> copy too—producing{' '}
                <code>&quot;JOB_START JOB_START &quot;</code>!
              </p>
              <p>
                The right panel shows the three-part C defense: call <code>setvbuf()</code> before any I/O, call{' '}
                <code>fflush(NULL)</code> immediately before <code>fork()</code>, and exit child error paths with{' '}
                <code>_exit()</code> (which invokes the kernel exit syscall directly without flushing stdio).
              </p>
              <p>
                Notice also how Rust&apos;s <code>std::io::Stdout</code> and <code>BufWriter&lt;W&gt;</code> behave:
              </p>
              <ul>
                <li>
                  <code>std::io::stdout()</code> uses a <code>LineWriter</code> wrapping stdout (flushes on <code>\n</code>{' '}
                  even in pipes, protected by a mutex).
                </li>
                <li>
                  <code>BufWriter::new(file)</code> buffers in Rust heap memory; its <code>Drop</code> flushes on drop
                  but silently discards flush errors—so always call <code>writer.flush()?</code> explicitly before
                  returning success on critical files.
                </li>
              </ul>
              <Callout kind="pitfall" title="Never Mix Buffered FILE* and Raw write(fileno(fp))">
                If you pass <code>fileno(fp)</code> to <code>write()</code>, <code>lseek()</code>, or{' '}
                <code>sendfile()</code> while bytes remain in <code>fp</code>&apos;s userspace buffer, the raw syscall
                mutates the kernel OFD offset directly—interleaving bytes out of order! Always <code>fflush(fp)</code>{' '}
                first (or use raw POSIX FDs exclusively).
              </Callout>
            </>
          ),
        },
        {
          id: 'check-stdio-fork-buffering',
          title: 'Retrieval Check: Pipe Buffering & fork() Double-Flush',
          subtitle: 'Diagnose why an audit log binary duplicates lines only when redirected to a file.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario='A C daemon writes "header: v1\\n" with printf(), immediately calls fork() without fflush(), and both parent and child eventually exit via return 0 / exit(0). When tested interactively in a terminal, "header: v1" appears ONCE; when run under cron as ./daemon > out.log, "header: v1" appears TWICE in out.log.'
              prompt="Why does the bug happen ONLY when stdout is redirected to out.log?"
              options={[
                {
                  id: 'a',
                  label: 'The Linux kernel duplicates every write() syscall to regular files during fork().',
                  detail: 'Kernel write() executes once immediately; it does not buffer in userspace.',
                },
                {
                  id: 'b',
                  label: 'O_APPEND causes fork() children to replay the parent’s previous write.',
                  detail: 'O_APPEND only moves f_pos to EOF atomically per write().',
                },
                {
                  id: 'c',
                  label: 'Cron executes the binary twice unless FD_CLOEXEC is set on stdout.',
                  detail: 'Cron invokes the command once; FD_CLOEXEC only closes FDs on execve().',
                },
                {
                  id: 'd',
                  label: 'In a terminal (isatty == 1), stdout is _IOLBF so "\\n" flushed before fork(); redirected to out.log, stdout switched to _IOFBF so "header: v1\\n" stayed in the FILE* buffer, got cloned by fork(), and was flushed twice on exit().',
                  detail: 'Interactive TTY vs redirected file changes default stdio buffering from line-buffered to full-buffered.',
                },
              ]}
              correctId="d"
              explanation="glibc inspects isatty(1) on first write to stdout. On a terminal, stdout is line-buffered (_IOLBF), so the trailing '\\n' flushed the buffer before fork(). Redirected to out.log, stdout becomes fully buffered (_IOFBF), leaving 'header: v1\\n' inside the userspace FILE* buffer across fork(), where both parent and child flush their COW copy on exit()."
            />
          ),
          notes: (
            <p>
              Another classic clue in operations: if a Python or C CLI tool outputs nothing when piped (
              <code>./tool | grep err</code>) until it exits, running <code>stdbuf -oL ./tool</code> (which injects{' '}
              <code>libstdbuf.so</code> via <code>LD_PRELOAD</code> and calls <code>setvbuf()</code> before{' '}
              <code>main()</code>) restores line buffering dynamically without recompiling.
            </p>
          ),
        },
      ],
    },
  ],
};
