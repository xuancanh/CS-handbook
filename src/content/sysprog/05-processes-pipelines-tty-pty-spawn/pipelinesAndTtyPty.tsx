import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { PipelineTtyJobControlLab } from './labs/PipelineTtyJobControlLab';

function PipelineFdWiringSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three-stage shell pipeline cmd1 | cmd2 | cmd3 showing pipe1 and pipe2 FD rewiring and closing unused parent write ends so EOF fires"
    >
      <defs>
        <marker id="plArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Parent shell bar */}
      <rect x="16" y="10" width="788" height="44" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        Parent Shell MUST close(pipe1[0]), close(pipe1[1]), close(pipe2[0]), close(pipe2[1])!
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        If Parent keeps pipe1[1] open, cmd2 NEVER receives EOF when cmd1 exits!
      </text>

      {/* Stage 1 */}
      <rect x="18" y="76" width="188" height="126" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="112" y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Child 1: cmd1
      </text>
      <text x="112" y="120" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        fd 0 ← tty
      </text>
      <text x="112" y="138" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        fd 1 → pipe1[1] (dup3)
      </text>
      <text x="112" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        closes pipe1[0], pipe1[1]
      </text>
      <text x="112" y="176" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        before execve(&quot;cmd1&quot;)
      </text>

      {/* Pipe 1 */}
      <rect x="230" y="114" width="84" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="272" y="134" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        pipe1
      </text>
      <text x="272" y="150" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        64 KiB ring
      </text>

      {/* Stage 2 */}
      <rect x="338" y="76" width="188" height="126" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="432" y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Child 2: cmd2
      </text>
      <text x="432" y="120" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        fd 0 ← pipe1[0] (dup3)
      </text>
      <text x="432" y="138" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        fd 1 → pipe2[1] (dup3)
      </text>
      <text x="432" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        closes pipe1[1], pipe2[0]
      </text>
      <text x="432" y="176" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        (plus O_CLOEXEC on raw fds)
      </text>

      {/* Pipe 2 */}
      <rect x="550" y="114" width="84" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="592" y="134" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        pipe2
      </text>
      <text x="592" y="150" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        64 KiB ring
      </text>

      {/* Stage 3 */}
      <rect x="658" y="76" width="146" height="126" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="731" y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Child 3: cmd3
      </text>
      <text x="731" y="120" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        fd 0 ← pipe2[0]
      </text>
      <text x="731" y="138" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        fd 1 → tty
      </text>
      <text x="731" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        closes pipe2[1]
      </text>
      <text x="731" y="176" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        waits for EOF!
      </text>

      <path d="M 206 138 L 228 138" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#plArrow)" />
      <path d="M 314 138 L 336 138" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#plArrow)" />
      <path d="M 526 138 L 548 138" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#plArrow)" />
      <path d="M 634 138 L 656 138" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#plArrow)" />
    </svg>
  );
}

function PtyArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pseudo-terminal architecture connecting tmux or sshd on PTY master through kernel N_TTY line discipline to bash on PTY slave /dev/pts/N"
    >
      <defs>
        <marker id="ptyR" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ptyL" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 10 1 L 0 5 L 10 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="18" y="24" width="218" height="162" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="127" y="49" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Multiplexer / Daemon
      </text>
      <text x="127" y="67" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        sshd, tmux, xterm, docker exec
      </text>
      <rect x="34" y="84" width="186" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="127" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PTY Master FD (/dev/ptmx)
      </text>
      <text x="127" y="126" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        posix_openpt(O_RDWR|O_NOCTTY)
      </text>
      <text x="127" y="144" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ioctl(master, TIOCSWINSZ)
      </text>
      <text x="127" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Pumps raw bytes ↔ network/GUI
      </text>

      {/* Kernel Line Discipline */}
      <rect x="294" y="24" width="232" height="162" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="410" y="49" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Kernel N_TTY Line Discipline
      </text>
      <text x="410" y="70" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Applies struct termios rules:
      </text>
      <text x="410" y="94" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        • ICANON: buffer until \n, ^H
      </text>
      <text x="410" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        • ECHO: reflect bytes to master
      </text>
      <text x="410" y="134" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        • ISIG: 0x03 → SIGINT to FG PGID
      </text>
      <text x="410" y="154" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        • OPOST: \n → \r\n translation
      </text>
      <text x="410" y="174" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        SIGWINCH sent on window resize
      </text>

      {/* PTY Slave */}
      <rect x="584" y="24" width="218" height="162" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="693" y="49" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Interactive Session
      </text>
      <text x="693" y="67" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        bash, vim, top, sudo (isatty == 1)
      </text>
      <rect x="600" y="84" width="186" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="693" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PTY Slave (/dev/pts/N)
      </text>
      <text x="693" y="126" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        setsid() + ioctl(TIOCSCTTY)
      </text>
      <text x="693" y="144" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        dup3(slave, 0/1/2, 0)
      </text>
      <text x="693" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Thinks it owns a real hardware TTY!
      </text>

      <path d="M 238 92 L 292 92" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ptyR)" />
      <path d="M 238 122 L 292 122" fill="none" stroke="var(--ok)" strokeWidth="2" markerStart="url(#ptyL)" />
      <path d="M 528 92 L 582 92" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ptyR)" />
      <path d="M 528 122 L 582 122" fill="none" stroke="var(--ok)" strokeWidth="2" markerStart="url(#ptyL)" />
    </svg>
  );
}

const TERMIOS_RAW_CODE = `#include <termios.h>
#include <unistd.h>

static struct termios g_saved_tio;

void restore_tty(void) {
    tcsetattr(STDIN_FILENO, TCSAFLUSH, &g_saved_tio);
}

int enter_raw_mode_with_timeout(void) {
    if (!isatty(STDIN_FILENO)) return -1;
    if (tcgetattr(STDIN_FILENO, &g_saved_tio) < 0) return -1;

    struct termios raw = g_saved_tio;
    // Clears ICANON, ECHO, ISIG, IEXTEN, IXON, ICRNL, OPOST, sets CS8
    cfmakeraw(&raw);

    // Non-blocking / timed read semantics: return >= 1 byte immediately OR after 100ms
    raw.c_cc[VMIN]  = 0;
    raw.c_cc[VTIME] = 1; // Tenths of a second (1 = 100 ms)

    // TCSAFLUSH waits for output drain & discards unread queued input
    return tcsetattr(STDIN_FILENO, TCSAFLUSH, &raw);
}`;

export const pipelinesAndTtyPtyTopic: Topic = {
  id: 'pipelines-sessions-tty-pty',
  number: '5.2',
  title: 'Multi-Stage Pipelines, Job Control, termios & PTY Pairs',
  summary:
    'Wire multi-stage pipelines without EOF deadlocks, manage sessions, process groups, and foreground tcsetpgrp job control, switch termios canonical/raw modes, and build PTY master/slave pairs.',
  status: 'ready',
  sections: [
    {
      id: 'multi-stage-pipeline-wiring',
      number: '5.2.1',
      title: 'Multi-Stage Shell Pipeline Wiring & SIGPIPE Backpressure',
      depth: 'mechanism',
      summary:
        'Connect N commands via N-1 pipes using exact dup3/close ordering so EOF propagates cleanly and early-exit consumers trigger SIGPIPE/EPIPE.',
      terms: ['pipe2', 'dup3', 'EOF', 'SIGPIPE', 'EPIPE', 'pipeline'],
      slides: [
        {
          id: 'pipeline-primer',
          title: 'Why Pipelines Deadlock on Missing close() & How Pipes Signal EOF',
          subtitle: 'Why does cmd1 | cmd2 | cmd3 hang forever if one close() is missing—and how does yes | head -n 5 stop instantly?',
          tag: 'Vocabulary Primer',
          takeaway: 'A pipe reader sees EOF only when the kernel write-end reference count hits zero across ALL processes, while a writer hitting zero open readers gets SIGPIPE or EPIPE.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Motivating Problem: Two Opposite Pipeline Mysteries
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  In a shell pipeline <code>cmd1 | cmd2 | cmd3</code>, a single forgotten <code>close()</code> in the
                  parent shell causes <code>cmd2</code> and <code>cmd3</code> to hang forever even after <code>cmd1</code>{' '}
                  exits. Conversely, in <code>yes | head -n 5</code>, <code>yes</code> prints infinitely—yet the moment{' '}
                  <code>head</code> finishes 5 lines, <code>yes</code> stops within milliseconds! Both behaviors come
                  directly from kernel <code>struct file</code> reference counts on the pipe&apos;s two ends.
                </p>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Pipe &amp; FD Rewiring Primitives
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row">
                      <span>Kernel Pipe</span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        64 KiB circular ring buffer in kernel RAM with a read end (<code>p[0]</code>) and write end (<code>p[1]</code>)
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>struct file</code> <code>f_count</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Kernel reference count tracking how many open FDs across ALL processes still point to that pipe end
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>pipe2(p, O_CLOEXEC)</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Atomically allocates a pipe with close-on-exec set so raw pipe FDs never leak across <code>execve()</code>
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>dup3(old, new, 0)</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Rewires FD <code>0</code> (stdin) or <code>1</code> (stdout) to a pipe end and clears <code>FD_CLOEXEC</code> on that target FD
                      </span>
                    </div>
                  </div>
                </div>

                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    End-of-Stream &amp; Backpressure Rules
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row">
                      <span><code>EOF</code> (<code>read() == 0</code>)</span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Returned to pipe readers ONLY when the buffer is empty AND write-end <code>f_count == 0</code>
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>SIGPIPE</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Signal delivered to a writer calling <code>write()</code> when read-end <code>f_count == 0</code> (default: terminate)
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><code>EPIPE</code></span>
                      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                        Error returned by <code>write()</code> (<code>-1</code>) if <code>SIGPIPE</code> is ignored via <code>SIG_IGN</code> or <code>MSG_NOSIGNAL</code>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['pipe2', 'dup3', 'f_count', 'EOF', 'SIGPIPE', 'EPIPE'],
          notes: (
            <>
              <p>
                As covered in Chapter 3, an integer file descriptor in a process table points to a shared kernel{' '}
                <code>struct file</code> open file description, which carries a reference count (<code>f_count</code>).
                When <code>fork()</code> duplicates a process&apos;s FD table, every inherited FD increments the
                underlying <code>struct file</code>&apos;s <code>f_count</code> by 1.
              </p>
              <p>
                For a pipe, the kernel tracks two separate <code>f_count</code> values: one for the read end and one for
                the write end. A reader calling <code>read(p[0], ...)</code> cannot tell <em>which</em> process might
                still write to the pipe—it only knows whether <code>write f_count &gt; 0</code>. If even one spare copy
                of <code>p[1]</code> remains open in the parent shell or a sibling child, the kernel assumes more bytes
                could arrive later and puts the reader to sleep instead of returning <code>0</code> (<code>EOF</code>).
                Conversely, as soon as every reader closes <code>p[0]</code> (<code>read f_count == 0</code>), the
                next <code>write()</code> immediately triggers <code>SIGPIPE</code> (or <code>EPIPE</code>), stopping
                runaway producers like <code>yes</code>.
              </p>
            </>
          ),
        },
        {
          id: 'pipeline-eof-wiring',
          title: 'Worked 3-Stage Pipeline: Why Parent Write-End Close Is Mandatory',
          subtitle: 'A pipe reader receives EOF (read() == 0) ONLY when every open descriptor to the pipe’s write end across ALL processes reaches zero.',
          tag: 'Pipeline Wiring',
          fragments: 1,
          takeaway: 'Close each pipe’s write FD in BOTH the parent shell and every downstream child immediately after dup3(), or downstream grep/wc commands hang forever waiting for EOF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PipelineFdWiringSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      The O_CLOEXEC + dup3() Pipeline Pattern
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Create every pipe with <code>pipe2(p, O_CLOEXEC)</code>. Inside each child before{' '}
                      <code>execve()</code>, call <code>dup3(p[0], 0, 0)</code> and <code>dup3(q[1], 1, 0)</code>{' '}
                      (clearing <code>FD_CLOEXEC</code> on FDs 0 and 1 only!). Even if you forget a manual{' '}
                      <code>close()</code> on raw pipe FDs inside the child, <code>execve()</code> closes them
                      automatically—as long as the <strong>parent</strong> closes its copies!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Rolling 1-Pipe-At-A-Time Shell Loop
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An N-stage pipeline only needs <code>prev_read_fd</code> carried between iterations: fork stage{' '}
                      <code>i</code>, close <code>prev_read_fd</code> and <code>curr_pipe[1]</code> in the parent right
                      after spawning, and set <code>prev_read_fd = curr_pipe[0]</code>. Peak parent pipe FDs stay
                      constant at 3 regardless of N!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['pipe2', 'dup3', 'O_CLOEXEC', 'EOF', 'reference count'],
          notes: (
            <>
              <p>
                Walk through the diagram from left to right and trace <code>pipe1</code>&apos;s write-end{' '}
                <code>f_count</code> at every step:
              </p>
              <p>
                <strong>1.</strong> The parent shell creates <code>pipe1</code> via <code>pipe2(pipe1, O_CLOEXEC)</code>{' '}
                (<code>pipe1[1]</code> write <code>f_count = 1</code>), then forks <strong>Child 1 (cmd1)</strong>{' '}
                (<code>f_count = 2</code>) and <strong>Child 2 (cmd2)</strong> (<code>f_count = 3</code>).
                <br />
                <strong>2.</strong> Look at the amber bar at the top: the Parent Shell immediately calls{' '}
                <code>close(pipe1[0])</code> and <code>close(pipe1[1])</code> (<code>f_count</code> drops to{' '}
                <code>2</code>).
                <br />
                <strong>3.</strong> Inside Child 1, <code>dup3(pipe1[1], 1, 0)</code> wires <code>fd 1</code> to{' '}
                <code>pipe1</code>&apos;s write end, and closing raw <code>pipe1[0]</code>/<code>pipe1[1]</code> leaves
                Child 1 holding just <code>fd 1</code>. Inside Child 2, <code>dup3(pipe1[0], 0, 0)</code> wires{' '}
                <code>fd 0</code> to read from <code>pipe1</code>, and Child 2 closes its inherited{' '}
                <code>pipe1[1]</code> (or <code>execve()</code> auto-closes it because of <code>O_CLOEXEC</code>),
                dropping write <code>f_count</code> to <code>1</code>.
                <br />
                <strong>4.</strong> Now <em>only</em> Child 1&apos;s <code>fd 1</code> holds <code>pipe1</code>&apos;s
                write end! When <code>cmd1</code> finishes and exits, write <code>f_count</code> hits <code>0</code>,
                Child 2&apos;s <code>read(0)</code> returns <code>0</code> (<code>EOF</code>), Child 2 closes{' '}
                <code>pipe2[1]</code> as it exits, and Child 3 receives <code>EOF</code> cleanly.
              </p>
            </>
          ),
        },
        {
          id: 'sigpipe-and-epipe',
          title: 'Early Consumer Exit: SIGPIPE & EPIPE Backpressure',
          subtitle: 'How "yes | head -n 5" terminates cleanly in milliseconds instead of spinning forever.',
          tag: 'Backpressure',
          fragments: 1,
          takeaway: 'Writing to a pipe or socket whose read-end count is zero delivers SIGPIPE (default: terminate process) or returns -1 (EPIPE) if SIGPIPE is ignored.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Shell CLI Pipelines (Default SIGPIPE)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    In <code>yes | head -n 5</code>, <code>head</code> reads 5 lines and exits, dropping the pipe
                    reader refcount to 0. On <code>yes</code>&apos;s very next <code>write()</code>, the kernel raises{' '}
                    <code>SIGPIPE</code>, killing <code>yes</code> immediately without needing cooperative shutdown code.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Network Daemons (Ignore SIGPIPE!)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    If a client disconnects mid-response, writing to that TCP socket raises <code>SIGPIPE</code> and
                    crashes your entire server! Production servers set <code>signal(SIGPIPE, SIG_IGN)</code> at startup
                    (or pass <code>MSG_NOSIGNAL</code> to <code>send()</code>) so failed writes safely return{' '}
                    <code>-1</code> with <code>errno = EPIPE</code>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['SIGPIPE', 'EPIPE', 'MSG_NOSIGNAL', 'SIG_IGN'],
          notes: (
            <>
              <p>
                Notice how the same kernel rule serves two completely different environments depending on signal
                disposition. In the left blue card (CLI pipelines), <code>SIGPIPE</code> has its default action
                (terminate). That means an infinite producer like <code>yes</code> or <code>cat big.log</code> does not
                need custom IPC cancellation logic when piped to <code>head -n 5</code>: as soon as <code>head</code>{' '}
                exits and the pipe&apos;s read-end <code>f_count</code> hits <code>0</code>, the kernel terminates{' '}
                <code>yes</code> on its next <code>write()</code>.
              </p>
              <p>
                In the right red card (network servers), that default kill behavior is catastrophic: a single browser tab
                closing mid-download would send <code>SIGPIPE</code> when your server calls <code>write()</code> on that
                socket, terminating the entire daemon! Always install <code>signal(SIGPIPE, SIG_IGN)</code> at daemon
                startup or use <code>send(..., MSG_NOSIGNAL)</code> so broken sockets return <code>-1</code> with{' '}
                <code>errno = EPIPE</code> for normal per-connection cleanup. (Note: Rust&apos;s runtime ignores{' '}
                <code>SIGPIPE</code> by default for safety—though if a parent sets <code>SIG_IGN</code> and forgets to
                restore <code>SIG_DFL</code> before exec&apos;ing CLI tools, those tools must check for{' '}
                <code>EPIPE</code> errors themselves.)
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sessions-pgids-termios-pty',
      number: '5.2.2',
      title: 'Sessions, Process Groups, Job Control, termios & PTY Pairs',
      depth: 'internals',
      summary:
        'Coordinate setsid, setpgid, and tcsetpgrp foreground job control, configure canonical vs. raw termios flags, and wire PTY master/slave descriptors.',
      terms: ['setsid', 'setpgid', 'tcsetpgrp', 'SIGTSTP', 'SIGTTIN', 'SIGTTOU', 'termios', 'cfmakeraw', 'posix_openpt', 'TIOCGPTPEER'],
      slides: [
        {
          id: 'job-control-state-trace',
          title: 'Sessions (setsid), Process Groups (setpgid) & Foreground tcsetpgrp',
          subtitle: 'How the kernel routes Ctrl+C, Ctrl+Z, and background TTY reads across pipelines.',
          tag: 'Job Control',
          takeaway: 'A Session groups processes sharing one Controlling Terminal; at most one Process Group (PGID) owns the foreground via tcsetpgrp() and receives TTY signals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Session (SID)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Top-level container created by <code>setsid()</code> linking a login shell and all its jobs to at
                    most one controlling terminal (<code>/dev/pts/3</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Process Group (PGID)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    A pipeline of processes (<code>ls | grep</code>) sharing one <code>PGID</code> via{' '}
                    <code>setpgid()</code> so <code>Ctrl+C</code> or <code>Ctrl+Z</code> hits the entire job together.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Controlling TTY (tty-&gt;pgrp)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Kernel pointer on the TTY naming the single foreground <code>PGID</code> (set via{' '}
                    <code>tcsetpgrp()</code>) allowed to read keystrokes and receive TTY signals.
                  </p>
                </div>
              </div>

              <StateTrace
                title="Shell Launching & Suspending a Foreground Pipeline"
                columns={['Kernel / TTY Field', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: '1. Shell Idle at Prompt',
                    summary: 'Login shell (PID 100) called setsid() at login; owns session SID 100 and foreground PGID 100 on /dev/pts/3.',
                    status: 'normal',
                    state: {
                      'Session ID (SID)': '100 (controlling TTY: /dev/pts/3)',
                      'tty->pgrp (Foreground)': '100 (bash)',
                      'Pipeline PGID 200': 'not created yet',
                      'Process states': 'PID 100 Running',
                    },
                  },
                  {
                    label: '2. Shell Forks Pipeline (setpgid) + tcsetpgrp(200)',
                    summary: 'Both parent and child call setpgid(pid, 200) (avoiding the fork race!) and shell transfers foreground via tcsetpgrp(tty, 200).',
                    status: 'ok',
                    state: {
                      'Session ID (SID)': '100 (controlling TTY: /dev/pts/3)',
                      'tty->pgrp (Foreground)': '200 (ls | grep)',
                      'Pipeline PGID 200': 'PID 201 (ls), PID 202 (grep)',
                      'Process states': 'PID 100 waitpid; PGID 200 Running',
                    },
                  },
                  {
                    label: '3. User Presses Ctrl+Z (0x1A)',
                    summary: 'Kernel line discipline broadcasts SIGTSTP to every process in tty->pgrp (200). Shell waitpid(WUNTRACED) wakes and reclaims tcsetpgrp(100).',
                    status: 'normal',
                    state: {
                      'Session ID (SID)': '100 (controlling TTY: /dev/pts/3)',
                      'tty->pgrp (Foreground)': '100 (reclaimed by bash)',
                      'Pipeline PGID 200': 'PID 201, PID 202 (Stopped)',
                      'Process states': 'PID 100 Running; PGID 200 TASK_STOPPED',
                    },
                  },
                  {
                    label: '4. Background Job Reads TTY (bg %1)',
                    summary: 'Shell sends SIGCONT to PGID 200 while keeping tty->pgrp = 100. If PID 201 calls read(STDIN), kernel stops PGID 200 with SIGTTIN!',
                    status: 'fault',
                    state: {
                      'Session ID (SID)': '100 (controlling TTY: /dev/pts/3)',
                      'tty->pgrp (Foreground)': '100 (bash)',
                      'Pipeline PGID 200': 'PID 201 read(tty) while PGID != tty->pgrp',
                      'Process states': 'PGID 200 Stopped (SIGTTIN)',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['setsid', 'setpgid', 'tcsetpgrp', 'WUNTRACED', 'SIGTSTP', 'SIGTTIN', 'SIGTTOU'],
          notes: (
            <>
              <p>
                Step through the four states in the trace above. In <strong>Step 1</strong>, <code>bash</code> sits at
                its prompt as both session leader (<code>SID = 100</code>) and foreground owner (<code>tty-&gt;pgrp = 100</code>).
                In <strong>Step 2</strong>, when you run <code>ls | grep</code>, the shell puts both children into a new
                process group <code>PGID = 200</code> and hands the terminal foreground to them via{' '}
                <code>tcsetpgrp(tty, 200)</code>. Notice the classic <strong>setpgid race</strong>: after{' '}
                <code>fork()</code>, parent and child race to schedule, so production shells call{' '}
                <code>setpgid(child_pid, pgid)</code> in <em>both</em> parent and child (ignoring <code>EACCES</code>{' '}
                after <code>execve</code>) or use <code>POSIX_SPAWN_SETPGROUP</code>.
              </p>
              <p>
                In <strong>Step 3</strong>, pressing <code>Ctrl+Z</code> makes the kernel broadcast{' '}
                <code>SIGTSTP</code> to every member of <code>tty-&gt;pgrp</code> (both PID 201 and PID 202), pausing the
                pipeline; the shell&apos;s <code>waitpid(..., WUNTRACED)</code> wakes up and reclaims{' '}
                <code>tcsetpgrp(tty, 100)</code> so your prompt returns. In <strong>Step 4</strong>, if you resume the
                job in the background (<code>bg %1</code> sends <code>SIGCONT</code> while keeping{' '}
                <code>tty-&gt;pgrp = 100</code>) and PID 201 tries to call <code>read(STDIN)</code> from the TTY, the
                kernel blocks it with <code>SIGTTIN</code> so background jobs cannot steal interactive keystrokes!
              </p>
              <Callout kind="invariant" title="Daemonizing with setsid()">
                A daemon calls <code>setsid()</code> (after <code>fork()</code> so the caller is not already a process
                group leader, which would return <code>EPERM</code>) to enter a brand-new session with{' '}
                <strong>no controlling terminal</strong>—making it immune to SIGHUP/Ctrl+C from the launching shell.
              </Callout>
            </>
          ),
        },
        {
          id: 'termios-canonical-vs-raw',
          title: 'termios Line Discipline: Canonical vs. Raw Non-Blocking Input',
          subtitle: 'Why fgets() waits for Enter and why Ctrl+C disappears inside vim or ssh.',
          tag: 'Terminal ABI',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderLeft: '4px solid var(--purple)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', marginBottom: '0.2rem' }}>
                  Kernel N_TTY Line Discipline &amp; struct termios Flags
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <code>struct termios</code> configures how the kernel&apos;s <code>N_TTY</code> line discipline
                  processes bytes before your app reads them: <code>ICANON</code> (buffer &amp; edit lines until{' '}
                  <code>\n</code>), <code>ECHO</code> (mirror typed characters), <code>ISIG</code> (convert{' '}
                  <code>0x03</code>/<code>0x1A</code> into <code>SIGINT</code>/<code>SIGTSTP</code>), and{' '}
                  <code>VMIN</code>/<code>VTIME</code> (non-canonical byte/timer thresholds).
                </div>
              </div>

              <CodeWalkthrough
                title="Switching termios Between Canonical Mode and Raw Timed Input"
                filename="tty_raw.c"
                language="c"
                code={TERMIOS_RAW_CODE}
                steps={[
                  {
                    title: 'Save original termios before mutating',
                    lines: [11, 12],
                    tag: 'Cleanup Safety',
                    explanation:
                      'Always verify isatty() and snapshot tcgetattr(). Leaving a user terminal in raw mode after a crash breaks their shell echo/Enter keys—restore inside atexit() and cleanup handlers.',
                  },
                  {
                    title: 'Disable line buffering, echo, and ISIG with cfmakeraw()',
                    lines: [16],
                    tag: 'Raw Flags',
                    explanation:
                      'cfmakeraw() clears ICANON (line editing), ECHO, ISIG (Ctrl+C/Ctrl+Z signal generation), and OPOST (LF->CRLF), delivering every keystroke byte immediately.',
                  },
                  {
                    title: 'Tune VMIN / VTIME non-canonical read thresholds',
                    lines: [19, 20],
                    tag: 'Non-Blocking',
                    explanation:
                      'VMIN=0, VTIME=1 (100 ms) makes read() return immediately if bytes are waiting or return 0 after 100 ms; VMIN=1, VTIME=0 blocks until at least 1 byte arrives.',
                  },
                  {
                    title: 'Apply via tcsetattr(TCSAFLUSH)',
                    lines: [23],
                    tag: 'Commit',
                    explanation:
                      'TCSANOW applies immediately, TCSADRAIN waits for pending output to drain, and TCSAFLUSH waits for output drain AND flushes stale unread input.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['termios', 'N_TTY', 'ICANON', 'ISIG', 'ECHO', 'cfmakeraw', 'VMIN', 'VTIME', 'TCSAFLUSH'],
          notes: (
            <>
              <p>
                Walk through <code>tty_raw.c</code> step by step. By default, a terminal starts in{' '}
                <strong>canonical mode</strong> (<code>ICANON | ECHO | ISIG</code>): the kernel&apos;s{' '}
                <code>N_TTY</code> line discipline holds keystrokes inside a kernel buffer, handles Backspace locally,
                and wakes your <code>read()</code> / <code>fgets()</code> call only after the user presses Enter.
              </p>
              <p>
                Full-screen editors (<code>vim</code>), multiplexers, and SSH clients need single-keystroke arrows and
                want to forward <code>0x03</code> (Ctrl+C) over the wire rather than killing themselves locally. Calling{' '}
                <code>cfmakeraw(&amp;raw)</code> strips <code>ICANON</code>, <code>ECHO</code>, <code>ISIG</code>, and{' '}
                <code>OPOST</code>, while <code>VMIN=0, VTIME=1</code> configures a 100 ms read timeout. Always restore{' '}
                <code>g_saved_tio</code> on exit, re-enable <code>raw.c_lflag |= ISIG</code> if you still want local{' '}
                <code>Ctrl+C</code> signals, and query terminal dimensions on <code>SIGWINCH</code> via{' '}
                <code>ioctl(fd, TIOCGWINSZ, &amp;ws)</code>.
              </p>
            </>
          ),
        },
        {
          id: 'pty-master-slave-pairs',
          title: 'Pseudo-Terminals (PTYs): Powering ssh, tmux & Containers',
          subtitle: 'Interactive programs like vim, top, and sudo refuse to act interactively over plain pipes—they require a kernel PTY pair.',
          tag: 'PTY Internals',
          fragments: 1,
          takeaway: 'A PTY pairs a master FD (/dev/ptmx) held by tmux/sshd/docker with a slave TTY (/dev/pts/N) holding a full kernel line discipline so child programs see isatty() == 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PtyArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      PTY Master Setup (/dev/ptmx)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      1. <code>mfd = posix_openpt(O_RDWR | O_NOCTTY | O_CLOEXEC);</code>
                      <br />
                      2. <code>grantpt(mfd); unlockpt(mfd);</code>
                      <br />
                      3. Open slave safely via <code>sfd = ioctl(mfd, TIOCGPTPEER, O_RDWR | O_NOCTTY)</code> (Linux
                      4.13+, avoids <code>ptsname()</code> path races!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      PTY Slave Setup (/dev/pts/N) Before execve()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Inside child: call <code>setsid()</code> (new session), acquire controlling terminal via{' '}
                      <code>ioctl(sfd, TIOCSCTTY, 0)</code>, wire <code>dup3(sfd, 0/1/2, 0)</code>, close{' '}
                      <code>mfd</code> &amp; <code>sfd</code>, and forward window sizes with <code>TIOCSWINSZ</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['PTY', 'posix_openpt', 'grantpt', 'unlockpt', 'TIOCGPTPEER', 'TIOCSCTTY', 'TIOCSWINSZ'],
          notes: (
            <>
              <p>
                Read <code>PtyArchitectureSvg</code> from left to right. Start at the <strong>blue box</strong> on the
                left: a terminal emulator, <code>sshd</code>, <code>tmux</code>, or <code>docker exec -it</code> opens
                the <strong>PTY Master FD</strong> (<code>/dev/ptmx</code>) and pumps raw bytes between the network or
                GUI window and the kernel. Follow the top blue arrow into the <strong>purple middle box</strong>: the
                kernel&apos;s <code>N_TTY</code> line discipline applies <code>termios</code> rules (buffering lines in{' '}
                <code>ICANON</code>, echoing bytes back along the lower green arrow to the master, or translating{' '}
                <code>0x03</code> into <code>SIGINT</code> when <code>ISIG</code> is set).
              </p>
              <p>
                Continue right into the <strong>green box</strong>: the child shell (<code>bash</code>, <code>vim</code>,{' '}
                <code>sudo</code>) reads and writes the <strong>PTY Slave</strong> (<code>/dev/pts/N</code>) via FDs 0,
                1, and 2. Because the slave is a real TTY device node, <code>isatty(1)</code> returns <code>1</code>!
                Without a PTY (over a plain pipe), <code>libc</code>&apos;s <code>stdout</code> switches from{' '}
                <strong>line buffering</strong> to <strong>4 KiB block buffering</strong>, passwords typed into{' '}
                <code>sudo</code> echo in cleartext, and <code>vim</code>/<code>less</code> fail with &quot;Output is
                not to a terminal&quot;. Closing the PTY master delivers <code>SIGHUP</code> to the slave foreground
                process group.
              </p>
            </>
          ),
        },
        {
          id: 'check-tty-job-control',
          title: 'Retrieval Check: Pipeline Hang & Background SIGTTIN Stop',
          subtitle: 'Identify why a custom shell hangs on pipeline EOF and why background jobs freeze unexpectedly.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You wrote a mini-shell in C that launches 'cat | wc -l' in the background ('cat | wc -l &'). You notice two bugs: (1) cat stops immediately with 'Stopped (tty input)' even though you never pressed Ctrl+Z, and (2) when you kill cat, wc -l STILL hangs forever without printing 0."
              prompt="Which pair of explanations accurately accounts for BOTH behaviors?"
              options={[
                {
                  id: 'a',
                  label: '(1) cat sits in a background PGID != tcgetpgrp(tty), so reading STDIN triggers kernel SIGTTIN; (2) the parent shell kept the pipe write-end FD open, preventing wc -l from seeing EOF',
                  detail: 'Background TTY reads deliver SIGTTIN; pipe EOF requires zero open write-end FDs across ALL processes',
                },
                {
                  id: 'b',
                  label: '(1) cat received SIGPIPE from wc -l; (2) wc -l needs setsid() to detect pipe EOF',
                  detail: 'SIGPIPE pauses processes in TASK_STOPPED',
                },
                {
                  id: 'c',
                  label: '(1) Canonical mode blocks background jobs with SIGTSTP; (2) wc -l requires O_NONBLOCK on pipe[0]',
                  detail: 'ICANON stops background reads with SIGTSTP',
                },
                {
                  id: 'd',
                  label: '(1) TIOCGPTPEER stopped cat; (2) dup3() duplicated EOF into the parent shell',
                  detail: 'dup3() leaks EOF flags',
                },
              ]}
              correctId="a"
              explanation="When a background process group (PGID != tcgetpgrp(tty)) attempts read() from the controlling terminal, the kernel stops the entire background job with SIGTTIN so background commands cannot race with the shell prompt for keystrokes. Meanwhile, wc -l stays blocked on read(STDIN) because the parent shell forgot to close its inherited copy of the pipe write-end FD—keeping kernel pipe write refcount > 0 even after cat died."
            />
          ),
          terms: ['SIGTTIN', 'tcgetpgrp', 'EOF', 'pipe write refcount'],
          notes: (
            <p>
              Trace both bugs separately before answering: Bug (1) is about <em>TTY ownership</em> (<code>PGID</code> vs{' '}
              <code>tcgetpgrp(tty)</code>), and Bug (2) is about <em>pipe write-end reference counting</em>. To allow
              background jobs to run without blocking on TTY input, shells redirect background <code>stdin</code> from{' '}
              <code>/dev/null</code> or leave <code>cat</code> stopped until the user brings it forward with{' '}
              <code>fg</code> (<code>tcsetpgrp()</code> + <code>kill(-pgid, SIGCONT)</code>).
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-process-tty-lab',
      number: '5.2.3',
      title: '2024–2026 SOTA, Production Triage & Interactive Lab',
      depth: 'sota',
      summary:
        'Apply close_range() FD sanitization, Linux 6.2+ TIOCSTI container hardening, production process/FD triage recipes, and simulate pipeline & TTY job control.',
      terms: ['close_range', 'CLOSE_RANGE_CLOEXEC', 'TIOCSTI', 'tpgid', 'lsof', 'strace'],
      slides: [
        {
          id: 'sota-process-tty-2026',
          title: '2024–2026 SOTA & Staff Production Diagnostics',
          subtitle: 'Fast O(open FDs) close_range(), TIOCSTI sandbox hardening, and instant job-control/zombie triage.',
          tag: 'SOTA & Triage',
          fragments: 1,
          takeaway: 'Use close_range(3, ~0U, CLOSE_RANGE_CLOEXEC) instead of looping up to RLIMIT_NOFILE, harden containers against TIOCSTI TTY injection, and triage with ps tpgid + lsof.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Verified Linux &amp; Container SOTA
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>close_range(3, ~0U, CLOSE_RANGE_CLOEXEC)</code> (Linux 5.9 / 5.11+):</strong>{' '}
                      Replaces slow <code>for (fd=3; fd&lt;1048576; fd++) close(fd)</code> loops inside{' '}
                      <code>systemd</code>, Python, and container runtimes—walks only populated kernel FD slots!
                    </li>
                    <li>
                      <strong><code>CONFIG_LEGACY_TIOCSTI=n</code> (Linux 6.2+):</strong> Disables legacy{' '}
                      <code>ioctl(TIOCSTI)</code> keystroke injection into a shared TTY by default, mitigating classic{' '}
                      <code>su</code>/<code>sudo</code>/sandbox escape attacks unless <code>CAP_SYS_ADMIN</code> is
                      held.
                    </li>
                    <li>
                      <strong><code>TIOCGPTPEER</code> &amp; <code>clone3(CLONE_PIDFD)</code>:</strong> Modern runtimes
                      (<code>crun</code>, <code>runc</code>, <code>systemd</code>) open PTY slaves without{' '}
                      <code>/dev/pts</code> path races and supervise helpers without global <code>SIGCHLD</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Staff Production Triage Recipes
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Inspect Session / PGID / Foreground TTY:</strong>{' '}
                      <code>ps -eo pid,ppid,pgid,sid,tpgid,stat,comm</code> — spot zombies (<code>Z</code>), stopped
                      background TTY readers (<code>T</code>), and whether <code>pgid == tpgid</code>.
                    </li>
                    <li>
                      <strong>Find Leaked Pipe Write-Ends Causing Hangs:</strong>{' '}
                      <code>lsof | grep pipe</code> or inspect <code>ls -l /proc/&lt;pid&gt;/fd</code> to find which
                      unrelated child still holds the same pipe inode open!
                    </li>
                    <li>
                      <strong>Trace Spawn &amp; FD Inheritance Live:</strong>{' '}
                      <code>strace -f -e trace=clone,clone3,vfork,execve,pipe2,dup3,close_range ./app</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['close_range', 'CLOSE_RANGE_CLOEXEC', 'TIOCSTI', 'tpgid', 'lsof'],
          notes: (
            <>
              <p>
                Walk through the left purple card for modern Linux kernel hardening and performance fixes. First, if a
                Docker container suddenly develops multi-millisecond <code>spawn()</code> latency when{' '}
                <code>RLIMIT_NOFILE</code> is raised to 1,048,576 (or 1073741816 in newer systemd defaults), an older
                runtime is iterating <code>close(fd)</code> up to <code>RLIMIT_NOFILE</code> instead of calling{' '}
                <code>close_range(3, ~0U, CLOSE_RANGE_CLOEXEC)</code>, which scales with the number of actually open FDs.
                Second, <code>CONFIG_LEGACY_TIOCSTI=n</code> (Linux 6.2+) closes a decades-old privilege-escalation bug
                where a sandboxed child sharing your TTY could push fake shell commands into the TTY input buffer!
              </p>
              <p>
                On the right green card, keep those three production diagnostic commands handy: <code>ps</code> with{' '}
                <code>tpgid</code> immediately reveals whether a process is a zombie (<code>Z</code>), stopped on{' '}
                <code>SIGTTIN</code>/<code>SIGTSTP</code> (<code>T</code>), or sitting outside the foreground group (
                <code>pgid != tpgid</code>), while <code>lsof | grep pipe</code> pinpoints which process still holds a
                leaked pipe write-end inode.
              </p>
            </>
          ),
        },
        {
          id: 'lab-pipeline-tty-job-control',
          title: 'Interactive Lab: Pipeline FD Wiring & TTY Job Control',
          subtitle: 'Break and fix pipe write-end close discipline, switch tcsetpgrp foreground PGIDs, and trigger SIGTTIN/SIGINT/SIGTSTP.',
          tag: 'Interactive Lab',
          visual: <PipelineTtyJobControlLab />,
          terms: ['Pipeline Lab', 'TTY Job Control', 'tcsetpgrp', 'SIGTTIN'],
          notes: (
            <>
              <p>
                Try two concrete experiments in the interactive simulator above. First, in the{' '}
                <strong>Pipeline FD Wiring</strong> tab, uncheck &quot;Parent closes pipe1[1]&quot; and click{' '}
                <strong>Run Pipeline</strong>: notice how the leaked write refcount stays at <code>1</code> after{' '}
                <code>ls</code> exits, hanging <code>grep</code> forever. Re-check it and uncheck{' '}
                <code>grep closes inherited pipe1[1]</code> to verify that <em>any</em> unclosed copy—even in a child—causes
                the same EOF deadlock.
              </p>
              <p>
                Second, switch to the <strong>TTY Job Control &amp; termios</strong> tab, move foreground ownership via{' '}
                <code>tcsetpgrp</code> to <strong>PGID 100 (Shell)</strong>, and click{' '}
                <strong>Job 200 read(TTY)</strong> to trigger <code>SIGTTIN</code>. Then flip back to{' '}
                <strong>PGID 200 (Pipeline)</strong> and test <code>Ctrl+C</code> / <code>Ctrl+Z</code> alongside{' '}
                <code>Canonical</code> vs. <code>Raw (cfmakeraw)</code> mode.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
