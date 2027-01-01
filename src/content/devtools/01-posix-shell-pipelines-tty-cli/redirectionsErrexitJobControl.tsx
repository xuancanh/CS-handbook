import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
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
  title: 'FD Redirection Order, set -euo pipefail Traps & PTY Job Control',
  summary:
    'Master left-to-right dup2() FD evaluation, diagnose why POSIX disables set -e inside functions tested by if/|| and how SIGPIPE breaks pipefail, and trace TTY/PTY N_TTY line disciplines and foreground process groups.',
  status: 'ready',
  sections: [
    {
      id: 'fd-redirection-order',
      number: '1.2.1',
      title: 'FD Redirection Ordering (2>&1 >/dev/null vs >/dev/null 2>&1)',
      depth: 'internals',
      summary:
        'Map shell redirections directly to left-to-right open() and dup2() calls inside the forked child before execve().',
      prerequisites: ['Topic 1.1'],
      terms: ['dup2', 'file descriptor', 'Open File Description', 'stdout', 'stderr', 'pipe ordering'],
      slides: [
        {
          id: 'fd-table-and-dup2-primer',
          title: 'File Descriptors, Open File Descriptions & dup2()',
          subtitle: 'How the kernel links small integers (0, 1, 2) to open files and why dup2() copies pointers, not names.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Each process holds an array of File Descriptor slots (0=stdin, 1=stdout, 2=stderr) pointing to kernel Open File Descriptions (OFDs); dup2(oldfd, newfd) copies the OFD pointer currently in oldfd into slot newfd.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Process FD Table → Kernel OFD → Device/File
                  </div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.76rem', whiteSpace: 'pre-wrap' }}>
{`Process FD Table (per process)
  fd 0 (stdin)  ──▶ [OFD #1: /dev/pts/3 (read)]
  fd 1 (stdout) ──▶ [OFD #2: /dev/pts/3 (write)]
  fd 2 (stderr) ──▶ [OFD #2: /dev/pts/3 (write)]`}
                  </pre>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    A <strong>File Descriptor (FD)</strong> is just an index in a per-process table. Each slot points to a
                    kernel <strong>Open File Description (OFD)</strong> storing the current file offset, read/write mode,
                    and underlying file or terminal device.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    What &gt;file and 2&gt;&amp;1 Actually Do
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <code>&gt;/dev/null</code> calls <code>open(&quot;/dev/null&quot;, O_WRONLY|...)</code> and points{' '}
                      <code>fd 1</code> at that new OFD.
                    </li>
                    <li>
                      <code>2&gt;&amp;1</code> calls <code>dup2(1, 2)</code>: it makes slot <code>2</code> point to{' '}
                      <em>the exact OFD that slot <code>1</code> points to right now</em>.
                    </li>
                    <li>
                      Crucial rule: <code>dup2(1, 2)</code> copies a pointer snapshot—it does <strong>not</strong>{' '}
                      link slot 2 permanently to slot 1!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['File Descriptor', 'Open File Description', 'dup2', 'open()'],
          notes: (
            <>
              <p>
                Start with the diagram on the left: every Unix process starts with three default slots in its{' '}
                <strong>File Descriptor (FD) table</strong>—<code>0</code> (standard input), <code>1</code> (standard
                output), and <code>2</code> (standard error)—all initially pointing to your terminal&apos;s{' '}
                <strong>Open File Description (OFD)</strong>.
              </p>
              <p>
                Now look at the right card: when you write shell redirections like <code>&gt;file</code> or{' '}
                <code>2&gt;&amp;1</code>, the forked child process executes them as sequential <code>open()</code> and{' '}
                <code>dup2(oldfd, newfd)</code> syscalls right before <code>execve()</code>. Because{' '}
                <code>dup2(1, 2)</code> simply copies the pointer inside slot <code>1</code> into slot <code>2</code> at
                that instant, the order in which you write redirections completely changes the final wiring.
              </p>
            </>
          ),
        },
        {
          id: 'dup2-left-to-right',
          title: 'Redirections Are Imperative dup2() Mutations Left-to-Right',
          subtitle: 'Why swapping 2>&1 and >/dev/null completely flips where stderr goes.',
          tag: 'FD Internals',
          takeaway: 'Shell redirections are evaluated strictly left-to-right in the child process after pipeline pipes are wired: 2>&1 points fd 2 to whatever fd 1 points to AT THAT EXACT INSTANT.',
          visual: <FdRedirectionOrderSvg />,
          terms: ['dup2', '2>&1', '>/dev/null', 'stderr'],
          notes: (
            <>
              <p>
                Walk through the left red box (<code>cmd 2&gt;&amp;1 &gt;/dev/null</code>) first, from Step 1 to Step 2:
                initially both <code>fd 1</code> and <code>fd 2</code> point to the terminal (<code>/dev/pts/3</code>).
                Step 1 (<code>2&gt;&amp;1</code>) calls <code>dup2(1, 2)</code>, copying <code>/dev/pts/3</code> into{' '}
                <code>fd 2</code>. Step 2 (<code>&gt;/dev/null</code>) then re-points <code>fd 1</code> to{' '}
                <code>/dev/null</code>—leaving <code>fd 2</code> still pointing at the terminal!
              </p>
              <p>
                Now look at the right green box (<code>cmd &gt;/dev/null 2&gt;&amp;1</code>): Step 1 moves{' '}
                <code>fd 1</code> to <code>/dev/null</code> first, and Step 2 (<code>dup2(1, 2)</code>) copies that{' '}
                <code>/dev/null</code> pointer into <code>fd 2</code>. Both streams are now silenced together.
              </p>
              <Callout kind="production" title="Intended Trick: Filtering ONLY stderr Through a Pipe">
                Writing <code>cmd 2&gt;&amp;1 &gt;/dev/null | rg &quot;ERROR&quot;</code> works specifically because{' '}
                <code>|</code> wires <code>fd 1</code> to the pipe <em>before</em> command redirections execute: step 1
                copies the pipe write-end onto <code>fd 2</code>, and step 2 redirects original stdout (<code>fd 1</code>)
                to <code>/dev/null</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'fd-worked-pipeline-filtering',
          title: 'Worked Trace: Piping Only stderr & Saving Extra FDs',
          subtitle: 'Hand-trace fd [0, 1, 2, 3] across a pipe + 2>&1 >/dev/null and exec 3>&1.',
          tag: 'Worked Trace',
          takeaway: 'Pipes wire fd 1 before per-command redirections run, so cmd 2>&1 >/dev/null | rg ERR sends only stderr into the pipe; saving fd 1 to fd 3 (exec 3>&1) lets scripts log to both stdout and a side channel.',
          visual: (
            <StateTrace
              title="FD Table Trace: cmd 2>&1 >/dev/null | rg ERR"
              columns={['FD Slot', 'Target Target', 'Why']}
              steps={[
                {
                  label: '0. Initial Child',
                  summary: 'Before pipeline or redirections, cmd inherits terminal PTY on FDs 0, 1, 2.',
                  status: 'normal',
                  state: {
                    'fd 0 (stdin)': '/dev/pts/3',
                    'fd 1 (stdout)': '/dev/pts/3',
                    'fd 2 (stderr)': '/dev/pts/3',
                  },
                },
                {
                  label: '1. Pipe (|) Wired',
                  summary: 'Shell evaluates pipeline | FIRST: fd 1 now points to the kernel pipe write-end.',
                  status: 'normal',
                  state: {
                    'fd 0 (stdin)': '/dev/pts/3',
                    'fd 1 (stdout)': 'pipe:[4821] (to rg stdin)',
                    'fd 2 (stderr)': '/dev/pts/3',
                  },
                },
                {
                  label: '2. Redir 2>&1',
                  summary: 'dup2(1, 2) copies fd 1 (the pipe write-end!) into fd 2.',
                  status: 'normal',
                  state: {
                    'fd 0 (stdin)': '/dev/pts/3',
                    'fd 1 (stdout)': 'pipe:[4821] (to rg stdin)',
                    'fd 2 (stderr)': 'pipe:[4821] (to rg stdin)',
                  },
                },
                {
                  label: '3. Redir >/dev/null',
                  summary: 'open("/dev/null") replaces fd 1 only—leaving fd 2 attached to the pipe for rg!',
                  status: 'ok',
                  state: {
                    'fd 0 (stdin)': '/dev/pts/3',
                    'fd 1 (stdout)': '/dev/null (discarded)',
                    'fd 2 (stderr)': 'pipe:[4821] (filtered by rg!)',
                  },
                },
              ]}
            />
          ),
          terms: ['pipe ordering', 'dup2', 'fd 3', 'stderr filtering'],
          notes: (
            <>
              <p>
                Trace this table row by row to see why the order <code>|</code> then <code>2&gt;&amp;1</code> then{' '}
                <code>&gt;/dev/null</code> isolates <code>stderr</code> cleanly:
              </p>
              <ol>
                <li>In Step 1, the shell creates the pipe for <code>| rg ERR</code> and points <code>cmd</code>&apos;s <code>fd 1</code> to <code>pipe:[4821]</code>.</li>
                <li>In Step 2, <code>2&gt;&amp;1</code> copies <code>pipe:[4821]</code> onto <code>fd 2</code>.</li>
                <li>In Step 3, <code>&gt;/dev/null</code> discards <code>fd 1</code> (stdout), so <code>rg</code> receives <em>only</em> <code>cmd</code>&apos;s error stream on its stdin.</li>
              </ol>
              <p>
                In Bash scripts, you can also use extra FD numbers like <code>3</code> (<code>exec 3&gt;&amp;1</code>) to
                save original stdout before redirecting <code>1</code> to a log file, then write status summaries back to
                FD <code>3</code> (<code>echo &quot;done&quot; &gt;&amp;3</code>).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'set-euo-pipefail-traps',
      number: '1.2.2',
      title: 'set -euo pipefail Subtle Traps (if, ||, Subshells & SIGPIPE)',
      depth: 'internals',
      summary:
        'Uncover the three failure modes that catch even Senior engineers off-guard in strict Bash scripts.',
      prerequisites: ['Section 1.2.1'],
      terms: ['errexit', 'nounset', 'pipefail', 'SIGPIPE', 'inherit_errexit', 'PIPESTATUS'],
      slides: [
        {
          id: 'what-strict-mode-flags-do',
          title: 'What set -euo pipefail Actually Switches On',
          subtitle: 'Understand the four independent shell flags before exploring their hidden POSIX edge cases.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'set -euo pipefail combines three separate options: -e (abort on non-zero status), -u (abort on unset variables), and -o pipefail (propagate non-zero exit codes from any pipeline stage, not just the last).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Default POSIX Shell Behavior (Permissive)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>Failed commands log an error and the script keeps executing the next line anyway.</li>
                    <li>Unset variables like <code>$TYPO_DIR</code> expand silently to empty string <code>&quot;&quot;</code> (turning <code>rm -rf &quot;$TYPO_DIR/&quot;*</code> into <code>rm -rf /*</code>!).</li>
                    <li>A pipeline <code>dump_db | gzip</code> returns <code>gzip</code>&apos;s exit code (<code>0</code>) even if <code>dump_db</code> crashed!</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    The Strict-Mode Flags (e, u, pipefail)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li><strong><code>-e</code> (<code>errexit</code>):</strong> Exit immediately if a simple command exits non-zero (unless tested by <code>if</code>/<code>||</code>/<code>&amp;&amp;</code>).</li>
                    <li><strong><code>-u</code> (<code>nounset</code>):</strong> Treat reading an unset variable as an immediate error.</li>
                    <li><strong><code>-o pipefail</code>:</strong> Pipeline exit status becomes the rightmost non-zero stage (or <code>0</code> if all succeeded).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['errexit', 'nounset', 'pipefail', 'exit status'],
          notes: (
            <>
              <p>
                By default, Unix shells optimize for interactive typing, not unattended automation: if one command fails
                or a variable name is misspelled, the shell prints a warning and cheerfully moves to the next line.
              </p>
              <p>
                Read the right box to see why engineers add <code>set -euo pipefail</code> at the top of scripts:{' '}
                <code>-e</code> (<code>errexit</code>) stops on failure, <code>-u</code> (<code>nounset</code>) catches
                undefined variables before they collapse paths, and <code>-o pipefail</code> prevents a trailing{' '}
                <code>| gzip</code> or <code>| tee</code> from hiding an upstream crash. Next, we inspect the four subtle
                traps where <code>set -euo pipefail</code> behaves differently from what most engineers expect.
              </p>
            </>
          ),
        },
        {
          id: 'errexit-disabled-traps',
          title: 'Four Hidden Failure Modes of set -euo pipefail',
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
      title: 'PTY Line Discipline, Job Control (SIGINT/SIGTSTP) & SIGHUP',
      depth: 'internals',
      summary:
        'Trace how a keystroke like Ctrl-C travels through the pseudo-terminal (PTY) N_TTY line discipline to become SIGINT for the foreground process group—not the shell itself.',
      prerequisites: ['Sections 1.1–1.2.2'],
      terms: ['PTY', 'N_TTY', 'line discipline', 'termios', 'tcgetpgrp', 'SIGINT', 'SIGTSTP', 'SIGHUP', 'SIGTTIN'],
      slides: [
        {
          id: 'pty-master-slave-and-pgid',
          title: 'PTY Pairs, Line Discipline & Foreground Process Groups',
          subtitle: 'Define pseudo-terminals (master/slave), canonical vs raw mode, and PGIDs before tracing Ctrl-C.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Every terminal emulator connects to your shell via a kernel PTY master/slave pair; the N_TTY line discipline inside the kernel decides whether bytes like Ctrl-C are buffered for read() or turned into signals (SIGINT) for the foreground Process Group ID (PGID).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    PTY Master/Slave &amp; N_TTY Line Discipline
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>PTY (Pseudo-Terminal):</strong> A kernel character-device pair: the terminal app (or{' '}
                      <code>sshd</code>) holds the <strong>PTY master</strong> FD, while the shell&apos;s FDs{' '}
                      <code>0/1/2</code> attach to the <strong>PTY slave</strong> (e.g. <code>/dev/pts/3</code>).
                    </li>
                    <li>
                      <strong><code>N_TTY</code> line discipline:</strong> Kernel code sitting between master and slave
                      configured via <code>termios</code> flags (<strong>canonical mode</strong> buffers whole lines and
                      handles Backspace; <strong>raw mode</strong> passes every byte immediately to <code>vim</code>/<code>fzf</code>).
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Process Groups (PGID) &amp; Job-Control Signals
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>PGID (Process Group ID):</strong> All processes in one pipeline (e.g., <code>find | rg</code>)
                      share one PGID so signals hit the whole pipeline together. Only one PGID owns the terminal foreground
                      (<code>tcsetpgrp()</code>).
                    </li>
                    <li>
                      <strong>Kernel-generated signals:</strong> <code>SIGINT</code> (<code>Ctrl-C</code> interrupt),{' '}
                      <code>SIGTSTP</code> (<code>Ctrl-Z</code> suspend), <code>SIGTTIN</code> (background job tries to
                      read PTY), and <code>SIGHUP</code> (terminal/SSH closed).
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['PTY master/slave', 'N_TTY', 'termios', 'PGID', 'SIGINT', 'SIGTSTP', 'SIGTTIN', 'SIGHUP'],
          notes: (
            <>
              <p>
                Before looking at the signal sequence on the next slide, check the two halves of how Unix terminals work:
              </p>
              <p>
                On the left card, your GUI terminal (or <code>ssh</code> session) does not talk directly to{' '}
                <code>bash</code> or <code>rg</code>. It writes keystrokes to a <strong>PTY master</strong> FD; the
                kernel&apos;s <strong><code>N_TTY</code> line discipline</strong> processes those bytes (editing
                backspaces in canonical mode or converting special control bytes like <code>0x03</code>), and delivers
                output to the <strong>PTY slave</strong> (<code>/dev/pts/N</code>).
              </p>
              <p>
                On the right card, the shell groups every process in a running pipeline under a single{' '}
                <strong>Process Group ID (PGID)</strong> and tells the kernel which PGID is currently in the foreground.
                That way, pressing <code>Ctrl-C</code> kills the running pipeline—not the shell itself!
              </p>
            </>
          ),
        },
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
          title: 'Retrieval Check: FD Redirection, errexit & Job Control',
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
