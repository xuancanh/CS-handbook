import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

function FdRedirectionOrderSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of left-to-right dup2 file descriptor table mutations for 2>&1 >/dev/null versus >/dev/null 2>&1"
    >
      {/* Left card: broken */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="206" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Broken: cmd 2&gt;&amp;1 &gt;/dev/null
      </text>

      <rect x="26" y="46" width="166" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="109" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Step 1: 2&gt;&amp;1  (dup2(1, 2))
      </text>
      <text x="36" y="81" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">fd 1 → /dev/pts/3</text>
      <text x="36" y="96" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">fd 2 → /dev/pts/3 (copy fd1)</text>

      <rect x="216" y="46" width="170" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="301" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Step 2: &gt;/dev/null
      </text>
      <text x="226" y="81" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">fd 1 → /dev/null</text>
      <text x="226" y="96" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">fd 2 → /dev/pts/3 (STILL TTY!)</text>

      <line x1="192" y1="77" x2="216" y2="77" stroke="var(--border-strong)" strokeWidth="1.6" />

      <rect x="26" y="122" width="360" height="72" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="143" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Why: dup2(oldfd, newfd) copies the Open File Description pointer!
      </text>
      <text x="206" y="161" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Redirecting fd 1 afterward does NOT retroactively update fd 2.
      </text>
      <text x="206" y="177" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        (Intentional only when piping stderr: cmd 2&gt;&amp;1 &gt;/dev/null | grep ERR)
      </text>

      {/* Right card: fixed */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="614" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Correct: cmd &gt;/dev/null 2&gt;&amp;1
      </text>

      <rect x="434" y="46" width="166" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="517" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Step 1: &gt;/dev/null
      </text>
      <text x="444" y="81" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">fd 1 → /dev/null</text>
      <text x="444" y="96" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">fd 2 → /dev/pts/3</text>

      <rect x="624" y="46" width="170" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="709" y="63" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Step 2: 2&gt;&amp;1  (dup2(1, 2))
      </text>
      <text x="634" y="81" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">fd 1 → /dev/null</text>
      <text x="634" y="96" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">fd 2 → /dev/null (BOTH SILENT)</text>

      <line x1="600" y1="77" x2="624" y2="77" stroke="var(--border-strong)" strokeWidth="1.6" />

      <rect x="434" y="122" width="360" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="143" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Both fd 1 and fd 2 Share the /dev/null Open File Description
      </text>
      <text x="614" y="161" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        POSIX sh: always write &gt;file 2&gt;&amp;1 (or Bash shorthand &amp;&gt;file).
      </text>
      <text x="614" y="177" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Note: redirections execute AFTER pipelines (`|`) wire stdout!
      </text>
    </svg>
  );
}

export const redirectionsErrexitJobControlTopic: Topic = {
  id: 'redirections-errexit-job-control',
  number: '1.2',
  title: 'FD Redirection Order, `set -euo pipefail` Traps & PTY Job Control',
  summary:
    'Master left-to-right dup2() FD evaluation, diagnose why POSIX disables set -e inside functions tested by if/|| and how SIGPIPE breaks pipefail, and trace TTY/PTY N_TTY line disciplines and foreground process groups.',
  status: 'ready',
  sections: [
    {
      id: 'fd-redirection-order',
      number: '1.2.1',
      title: 'FD Redirection Ordering (`2>&1 >/dev/null` vs `>/dev/null 2>&1`)',
      depth: 'internals',
      summary:
        'Map shell redirections directly to left-to-right open() and dup2() calls inside the forked child before execve().',
      prerequisites: ['Topic 1.1', '3-level kernel FD table (fd -> OFD -> inode)'],
      terms: ['dup2', 'file descriptor', 'stdout', 'stderr', 'pipe ordering'],
      slides: [
        {
          id: 'dup2-left-to-right',
          title: 'Redirections Are Imperative `dup2()` Mutations Left-to-Right',
          subtitle: 'Why swapping `2>&1` and `>/dev/null` completely flips where stderr goes.',
          tag: 'FD Internals',
          takeaway: 'Shell redirections are evaluated strictly left-to-right in the child process after pipeline pipes are wired: `2>&1` points fd 2 to whatever fd 1 points to AT THAT EXACT INSTANT.',
          visual: <FdRedirectionOrderSvg />,
          terms: ['dup2', '2>&1', '>/dev/null', 'stderr'],
          notes: (
            <>
              <p>
                A common misconception is that <code>2&gt;&amp;1</code> creates a symbolic alias &ldquo;stderr follows stdout
                forever.&rdquo; In reality, the shell forks a child process and executes redirections sequentially as{' '}
                <code>open()</code> + <code>dup2(oldfd, newfd)</code> syscalls right before <code>execve()</code>:
              </p>
              <ul>
                <li><code>cmd &gt;/dev/null 2&gt;&amp;1</code>: First <code>fd 1</code> is bound to <code>/dev/null</code>; then <code>dup2(1, 2)</code> binds <code>fd 2</code> to the same <code>/dev/null</code> Open File Description. Both are silenced.</li>
                <li><code>cmd 2&gt;&amp;1 &gt;/dev/null</code>: First <code>dup2(1, 2)</code> binds <code>fd 2</code> to the current stdout (e.g., terminal or pipe!); then <code>fd 1</code> is moved to <code>/dev/null</code>. Stderr still writes to the terminal or pipe!</li>
              </ul>
              <Callout kind="production" title="Intended Trick: Filtering ONLY stderr Through a Pipe">
                Writing <code>cmd 2&gt;&amp;1 &gt;/dev/null | rg &quot;ERROR&quot;</code> works specifically because{' '}
                <code>|</code> wires <code>fd 1</code> to the pipe <em>before</em> command redirections execute: step 1
                copies the pipe write-end onto <code>fd 2</code>, and step 2 redirects original stdout (<code>fd 1</code>)
                to <code>/dev/null</code>.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'set-euo-pipefail-traps',
      number: '1.2.2',
      title: '`set -euo pipefail` Subtle Traps (`if`, `||`, Subshells & SIGPIPE)',
      depth: 'internals',
      summary:
        'Uncover the three failure modes that catch even Senior engineers off-guard in strict Bash scripts.',
      prerequisites: ['Section 1.2.1'],
      terms: ['errexit', 'nounset', 'pipefail', 'SIGPIPE', 'inherit_errexit', 'PIPESTATUS'],
      slides: [
        {
          id: 'errexit-disabled-traps',
          title: 'Four Hidden Failure Modes of `set -euo pipefail`',
          subtitle: 'Why POSIX errexit silently turns itself off in conditionals, subshells, and variable captures.',
          tag: 'Failure Modes',
          fragments: 2,
          takeaway: '`set -e` is disabled inside ANY function called in an `if`/`&&`/`||` condition, subshells like `$(...)` drop `-e` unless `inherit_errexit` is enabled, and `pipefail` fails scripts on benign `SIGPIPE` (exit 141).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Trap 1: Conditionals Disable `-e` Recursively
                  </div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}>
{`set -e
deploy() {
  false            # DOES NOT EXIT!
  rm -rf /tmp/old  # STILL RUNS!
}
if ! deploy; then echo "failed"; fi`}
                  </pre>
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    POSIX disables <code>-e</code> for the <em>entire call tree</em> of any command tested by{' '}
                    <code>if</code>, <code>while</code>, <code>!</code>, <code>&amp;&amp;</code>, or <code>||</code>.
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Trap 2: Subshell Drop &amp; `((i++))` Exit 1
                  </div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}>
{`set -e
i=0
((i++))   # Evaluates to 0 -> exit code 1 -> ABORTS!
x=$(false; echo "still echoed!") # Needs shopt -s inherit_errexit`}
                  </pre>
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Arithmetic <code>((0))</code> returns exit status 1. Pre-increment <code>((++i))</code> avoids zero-value exit.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ gridColumn: '1 / -1' }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Trap 3: `pipefail` + Early Reader Exit = `SIGPIPE` (Exit 141)
                  </div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}>
{`set -euo pipefail
# grep -q exits 0 immediately on first match and closes pipe fd[0]!
# Stream producer (zcat / yes / rg) writes to broken pipe -> kernel sends SIGPIPE -> exit 128+13 = 141!
zcat huge.log.gz | grep -q "READY"   # Pipe fails with 141 even though "READY" WAS FOUND!`}
                  </pre>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['errexit', 'inherit_errexit', 'SIGPIPE', 'pipefail', 'exit 141'],
          notes: (
            <>
              <p>
                <code>set -euo pipefail</code> is famous for failing unpredictably in large scripts because POSIX{' '}
                <code>set -e</code> has counter-intuitive legacy rules:
              </p>
              <ul>
                <li>
                  <strong>Conditional suppression:</strong> In <code>deploy || rollback</code> or{' '}
                  <code>if deploy; then ...</code>, Bash suspends <code>errexit</code> inside <code>deploy</code>{' '}
                  <em>and every helper function it invokes</em>. Guard critical lines explicitly with{' '}
                  <code>cmd || return 1</code>.
                </li>
                <li>
                  <strong>Command-substitution inheritance:</strong> In Bash &ge; 4.4, <code>$(...)</code> drops{' '}
                  <code>-e</code> unless you explicitly set <code>shopt -s inherit_errexit</code>.
                </li>
                <li>
                  <strong><code>SIGPIPE</code> under <code>pipefail</code>:</strong> Commands like <code>head -n 1</code>{' '}
                  or <code>grep -q</code> exit early once satisfied. If the upstream producer is still writing (&gt;64 KiB
                  kernel pipe buffer), the kernel delivers <code>SIGPIPE</code> (exit <code>128 + 13 = 141</code>), turning
                  a successful search into a script crash.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'hardened-bash-header',
          title: 'Walkthrough: Hardened Production Bash Script Header',
          subtitle: 'Handling inherit_errexit, ERR traps, and bounded pipelines safely.',
          tag: 'Production Recipe',
          visual: (
            <CodeWalkthrough
              title="Staff-Grade Bash Strict Mode & Diagnostics"
              filename="strict_runner.sh"
              language="bash"
              code={`#!/usr/bin/env bash
set -Eeuo pipefail
shopt -s inherit_errexit 2>/dev/null || true

trap 'echo "ERR at \${BASH_SOURCE[0]}:\${LINENO} (\${FUNCNAME[0]:-main}): \$BASH_COMMAND" >&2' ERR

check_ready() {
  # Explicit propagation survives even inside \`if check_ready; then\`
  curl -fsS --max-time 3 http://localhost:8080/health || return 1
  echo "healthy"
}`}
              steps={[
                {
                  title: '-E (errtrace) + -euo pipefail',
                  lines: [2],
                  explanation: '-E ensures ERR traps fire inside functions, command substitutions, and subshells instead of being silently dropped.',
                  tag: 'errtrace',
                },
                {
                  title: 'inherit_errexit',
                  lines: [3],
                  explanation: 'Forces $(...) command substitutions to inherit set -e (Bash 4.4+); fallback || true keeps older macOS Bash 3.2 happy.',
                  tag: 'Subshell',
                },
                {
                  title: 'Line-accurate ERR diagnostic trap',
                  lines: [5],
                  explanation: 'Logs exact source file, line number, function name, and failing command to stderr before aborting.',
                  tag: 'Observability',
                },
                {
                  title: 'Explicit || return 1 inside functions',
                  lines: [7, 9],
                  explanation: 'Defeats the POSIX rule that disables set -e when a caller writes `if check_ready; then` or `check_ready || retry`.',
                  tag: 'Invariant',
                },
              ]}
            />
          ),
          terms: ['errtrace', 'inherit_errexit', 'BASH_LINENO', 'ERR trap'],
          notes: (
            <p>
              For complex orchestration (&gt;100 lines, JSON APIs, concurrent retries), switching from Bash to Python or
              Go eliminates subshell/IFS traps entirely—reserve shell for process glue and short deterministic pipelines.
            </p>
          ),
        },
      ],
    },
    {
      id: 'tty-pty-job-control',
      number: '1.2.3',
      title: 'PTY Line Discipline, Job Control (`SIGINT`/`SIGTSTP`) & `SIGHUP`',
      depth: 'internals',
      summary:
        'Trace how a keystroke like Ctrl-C travels through the pseudo-terminal (PTY) N_TTY line discipline to become SIGINT for the foreground process group—not the shell itself.',
      prerequisites: ['OS Signals & Process Groups'],
      terms: ['PTY', 'N_TTY', 'line discipline', 'termios', 'tcgetpgrp', 'SIGINT', 'SIGTSTP', 'SIGHUP', 'SIGTTIN'],
      slides: [
        {
          id: 'pty-ctrl-c-sequence',
          title: 'What Actually Happens When You Press Ctrl-C or Ctrl-Z?',
          subtitle: 'The kernel N_TTY line discipline translates raw bytes into process-group signals via tcgetpgrp().',
          tag: 'Kernel Sequence',
          takeaway: 'Terminal drivers—not the application—generate SIGINT (Ctrl-C) and SIGTSTP (Ctrl-Z) inside the kernel N_TTY line discipline when ISIG is enabled, targeting the foreground process group (PGID) set by the shell via tcsetpgrp().',
          visual: (
            <SequenceDiagram
              title="Ctrl-C Keystroke → PTY Master/Slave → Foreground Process Group"
              actors={[
                { id: 'term', label: 'Terminal / SSH', sublabel: 'PTY Master fd' },
                { id: 'ldisc', label: 'Kernel N_TTY', sublabel: 'termios ISIG/ICANON' },
                { id: 'shell', label: 'Bash / Zsh', sublabel: 'Session Leader' },
                { id: 'fg', label: 'FG Pipeline', sublabel: 'PGID = 4200' },
              ]}
              steps={[
                {
                  from: 'shell',
                  to: 'ldisc',
                  label: 'setpgid() + tcsetpgrp(4200)',
                  detail: 'When launching `find | rg`, the shell places pipeline processes into PGID 4200 and hands foreground control of the PTY to PGID 4200.',
                  cost: '2 syscalls',
                },
                {
                  from: 'term',
                  to: 'ldisc',
                  label: 'write(ptm, 0x03)',
                  detail: 'Terminal emulator or sshd writes raw byte 0x03 (ETX / Ctrl-C) into the PTY master FD.',
                  cost: '1 write()',
                },
                {
                  from: 'ldisc',
                  to: 'fg',
                  label: 'kill(-4200, SIGINT)',
                  detail: 'With termios ISIG active, N_TTY intercepts 0x03 (never buffering it for read()!), looks up foreground PGID 4200, and broadcasts SIGINT to EVERY process in that group.',
                  kind: 'fault',
                  cost: 'Signal broadcast',
                },
                {
                  from: 'fg',
                  to: 'shell',
                  label: 'waitpid(-1, WUNTRACED)',
                  detail: 'Pipeline processes terminate (or stop on Ctrl-Z / SIGTSTP). Shell wakes from waitpid(), reclaims foreground via tcsetpgrp(shell_pgid), and prints prompt.',
                  kind: 'return',
                },
              ]}
            />
          ),
          terms: ['PTY master/slave', 'N_TTY', 'ISIG', 'ICANON', 'tcsetpgrp', 'PGID'],
          notes: (
            <>
              <p>
                Every interactive terminal (GNOME Terminal, iTerm2, VS Code, <code>ssh</code>, <code>tmux</code>) pairs a{' '}
                <strong>PTY master</strong> file descriptor held by the terminal emulator with a{' '}
                <strong>PTY slave</strong> (<code>/dev/pts/N</code>) attached to stdin/stdout/stderr of your shell.
              </p>
              <p>
                Between them sits the kernel&apos;s <strong><code>N_TTY</code> line discipline</strong> configured via{' '}
                <code>termios</code> flags:
              </p>
              <ul>
                <li><strong>Canonical mode (<code>ICANON</code>)</strong>: Buffers input line-by-line, handling Backspace/<code>^W</code>/<code>^U</code> inside the kernel until Enter (<code>\n</code>). Interactive editors like <code>vim</code> or <code>fzf</code> switch to <strong>raw mode</strong> (<code>-icanon -echo -isig</code>) to read single keystrokes immediately.</li>
                <li><strong>Signal generation (<code>ISIG</code>)</strong>: Translates <code>0x03</code> (<code>^C</code>) to <code>SIGINT</code>, <code>0x1C</code> (<code>^\</code>) to <code>SIGQUIT</code> (core dump), and <code>0x1A</code> (<code>^Z</code>) to <code>SIGTSTP</code>—broadcasting to the <strong>foreground process group</strong> (<code>tcgetpgrp</code>).</li>
                <li><strong>Background I/O traps (<code>SIGTTIN</code> / <code>SIGTTOU</code>)</strong>: If a background job tries to <code>read()</code> from the PTY (or <code>write()</code> when <code>TOSTOP</code> is set), the kernel suspends it with <code>SIGTTIN</code>/<code>SIGTTOU</code> so it doesn&apos;t steal keystrokes from the foreground app!</li>
                <li><strong><code>SIGHUP</code> cascade</strong>: Closing the PTY master (e.g., SSH disconnect) sends <code>SIGHUP</code> to the session leader (shell), which propagates <code>SIGHUP</code> to all active jobs unless detached via <code>nohup</code>, <code>disown</code>, or a new session (<code>setsid</code>).</li>
              </ul>
              <Callout kind="production" title="Why `Ctrl-C` Sometimes Freezes or Fails Over SSH/Docker">
                If a container runs an app as PID 1 without allocating a TTY (<code>docker run</code> without <code>-it</code>)
                or the app ignores/masks signals without an interactive <code>ISIG</code> PTY, <code>^C</code> either kills
                your local <code>ssh</code> client or sends nothing to the remote worker. Conversely, if a crashed TUI leaves
                your terminal in raw/no-echo mode, run <code>stty sane</code> (or <code>reset</code>) to restore{' '}
                <code>ICANON | ECHO | ISIG</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-fd-pipefail-pty',
          title: 'Retrieval Check: FD Redirection, `errexit` & Job Control',
          subtitle: 'Diagnose three production shell/TTY behaviors in one triage check.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A CI script runs `set -euo pipefail`. Inside it, `if validate_logs; then echo ok; fi` calls `validate_logs()`, which executes `false` on line 2 and `deploy_prod` on line 3. Meanwhile, an interactive user launches `cat &` in the background on a PTY."
              prompt="What happens to `deploy_prod` and to the background `cat &` process?"
              options={[
                {
                  id: 'a',
                  label: 'set -e aborts at `false` before `deploy_prod`; `cat &` reads empty EOF immediately',
                  detail: 'set -e always aborts on any non-zero command anywhere',
                },
                {
                  id: 'b',
                  label: 'deploy_prod runs because functions ignore set -e globally; `cat &` receives SIGHUP',
                  detail: 'Functions never obey set -e even outside conditionals',
                },
                {
                  id: 'c',
                  label: '`deploy_prod` STILL RUNS because `validate_logs` is inside an `if` condition (disabling `-e` recursively); `cat &` is stopped by `SIGTTIN` when it tries to read the PTY from a background PGID',
                  detail: 'POSIX suspends errexit inside conditionals, and N_TTY stops background PTY readers with SIGTTIN',
                },
                {
                  id: 'd',
                  label: '`deploy_prod` is skipped via inherit_errexit; `cat &` receives SIGINT from N_TTY',
                  detail: 'inherit_errexit applies to if-clauses',
                },
              ]}
              correctId="c"
              explanation="POSIX mandates that `set -e` is disabled throughout the entire compound command tested by `if`, `while`, `&&`, or `||`—including inside functions invoked by that test—so `false` does NOT abort `validate_logs()`, and `deploy_prod` dangerously executes! Separately, because `cat &` runs in a background process group (`PGID != tcgetpgrp(pty)`), its `read(0, ...)` from the PTY triggers the kernel N_TTY driver to send `SIGTTIN`, suspending the job (`Stopped`) until foregrounded with `fg`."
            />
          ),
          terms: ['errexit', 'SIGTTIN', 'tcgetpgrp', 'background job'],
          notes: (
            <p>
              Always write <code>cmd || return 1</code> inside functions called by conditionals, and redirect stdin from{' '}
              <code>&lt;/dev/null</code> when launching background daemons from an interactive terminal.
            </p>
          ),
        },
      ],
    },
  ],
};
