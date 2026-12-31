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
          <text x={b.x + b.w / 2} y="42" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={`var(--${b.tone})`}>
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
        'Understand why calling `fputc()` 1 million times takes milliseconds instead of half a second, and why `stdout` behaves differently in a terminal vs. a Docker log pipe.',
      terms: ['FILE*', 'stdio', '_IOFBF', '_IOLBF', '_IONBF', 'setvbuf', 'fflush', 'isatty', 'fileno'],
      slides: [
        {
          id: 'four-layer-io-and-buffering-modes',
          title: 'Userspace FILE* vs. Kernel FD/OFD: The 4th Layer of POSIX I/O',
          subtitle: 'Every syscall crosses Ring 3 → Ring 0 (~100–300 ns); stdio batches tiny writes in userspace RAM to amortize traps.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'FILE* is a userspace wrapper holding an int fd plus a heap buffer; stdout switches automatically from _IOLBF (TTY) to _IOFBF (pipe/file) via isatty() at first write!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StdioVsKernelLayersSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      _IOFBF (Full Buffered)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Flushes ONLY when the 4–8 KiB buffer fills, <code>fflush(fp)</code> is called, or{' '}
                      <code>fclose(fp)</code>/<code>exit()</code> runs. Default for regular files AND piped{' '}
                      <code>stdout</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      _IOLBF (Line Buffered)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Flushes whenever a newline <code>\n</code> is written OR buffer fills. Default ONLY when{' '}
                      <code>isatty(1)</code> is true (interactive terminal)—explaining why piped logs stall!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      _IONBF (Unbuffered)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Every <code>fprintf</code> / <code>fwrite</code> immediately issues <code>write(fd, ...)</code>.
                      Default for <code>stderr</code> (fd 2) so crash diagnostics appear even if the process aborts!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a classic production surprise: you run <code>./worker</code> in your terminal and log lines appear
                live every second. You deploy it under systemd or <code>./worker | tee app.log</code>, and suddenly logs
                appear in 4 KiB bursts every 2 minutes (or disappear completely on <code>SIGKILL</code>)! Why? Because on
                the first write to <code>stdout</code>, glibc checks <code>isatty(1)</code>; a pipe or file fails{' '}
                <code>isatty()</code>, silently flipping <code>stdout</code> from <code>_IOLBF</code> to{' '}
                <code>_IOFBF</code>!
              </p>
              <MetricChart
                title="Cost of Writing 1,000,000 Single Bytes (Unbuffered write() vs. Buffered FILE*)"
                defaultScale="log"
                items={[
                  { label: 'Buffered fwrite / BufWriter (8 KiB chunks)', sublabel: '~122 write() syscalls total', value: 2, displayValue: '~2 ms', tone: 'ok' },
                  { label: 'Unbuffered write(fd, &c, 1) loop', sublabel: '1,000,000 Ring 3 ↔ Ring 0 transitions', value: 280, displayValue: '~280 ms (140x slower)', tone: 'danger' },
                ]}
              />
            </>
          ),
        },
        {
          id: 'fork-double-flush-and-setvbuf-rules',
          title: 'The fork() Double-Flush Corruption & Mixing FILE* with Raw write()',
          subtitle: 'Why `printf("hi")` before `fork()` prints `"hihi"`, and why Rust `BufWriter` avoids the trap.',
          tag: 'Footgun & Fix',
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
                        'POSIX states `setvbuf()` MUST be called after opening the stream and BEFORE any other operation on it—calling it mid-stream is Undefined Behavior!',
                    },
                    {
                      title: 'Flush all streams prior to fork()',
                      lines: [9, 10],
                      tag: 'fflush(NULL)',
                      explanation:
                        '`fflush(NULL)` flushes every open output stream in the process so the child inherits empty stdio buffers.',
                    },
                    {
                      title: '_exit() vs exit() in forked child',
                      lines: [13, 14],
                      tag: '_exit(127)',
                      explanation:
                        'If `execlp` fails (or in any forked worker), calling `_exit()` terminates via syscall directly without running `atexit` or flushing inherited `FILE*` buffers.',
                    },
                  ]}
                />
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Rust&apos;s <code>std::io::Stdout</code> and <code>BufWriter&lt;W&gt;</code> differ from C{' '}
                <code>stdio</code>:
              </p>
              <ul>
                <li>
                  <code>std::io::stdout()</code> uses a <code>LineWriter</code> wrapping stdout (flushes on <code>\n</code>{' '}
                  even in pipes, though wrapped in a mutex!).
                </li>
                <li>
                  <code>BufWriter::new(file)</code> buffers in Rust heap memory; its <code>Drop</code> flushes on drop
                  (silently ignoring flush errors—so always call <code>writer.flush()?</code> explicitly before returning
                  success on critical files!).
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
              scenario={`A C daemon writes "header: v1\\n" with printf(), immediately calls fork() without fflush(), and both parent and child eventually exit via return 0 / exit(0). When tested interactively in a terminal, "header: v1" appears ONCE; when run under cron as \`./daemon > out.log\`, "header: v1" appears TWICE in out.log.`}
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
              Another classic clue: if a Python or C CLI tool outputs nothing when piped (`./tool | grep err`) until it
              exits, `stdbuf -oL ./tool` (which injects `libstdbuf.so` via `LD_PRELOAD` and calls `setvbuf`!) restores
              line buffering dynamically.
            </p>
          ),
        },
      ],
    },
  ],
};
