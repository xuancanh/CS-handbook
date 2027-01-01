import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';

function ExpansionPipelineSvg() {
  const stages = [
    { num: '1', label: 'Brace', sub: '{a,b}', tone: 'var(--text-muted)', bg: 'var(--bg-subtle)' },
    { num: '2', label: 'Tilde', sub: '~user', tone: 'var(--text-muted)', bg: 'var(--bg-subtle)' },
    { num: '3', label: 'Parameter', sub: '$VAR', tone: 'var(--accent)', bg: 'var(--accent-soft)' },
    { num: '4', label: 'Cmd Sub', sub: '$(...)', tone: 'var(--accent)', bg: 'var(--accent-soft)' },
    { num: '5', label: 'Arith', sub: '$((...))', tone: 'var(--purple)', bg: 'var(--purple-soft)' },
    { num: '6', label: 'Split (IFS)', sub: 'spaces/tab', tone: 'var(--danger)', bg: 'var(--danger-soft)' },
    { num: '7', label: 'Globbing', sub: '* ? [...]', tone: 'var(--danger)', bg: 'var(--danger-soft)' },
    { num: '8', label: 'Quote Rm', sub: 'execve()', tone: 'var(--ok)', bg: 'var(--ok-soft)' },
  ];

  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="POSIX shell 8-step expansion order showing why double quotes suppress word splitting and pathname globbing before execve"
    >
      <rect x="8" y="8" width="804" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Strict POSIX Shell Expansion Pipeline (Left → Right Before execve())
      </text>

      {stages.map((s, idx) => {
        const x = 18 + idx * 99;
        return (
          <g key={s.num}>
            <rect x={x} y="48" width="88" height="68" rx="7" fill={s.bg} stroke={s.tone} strokeWidth="1.4" />
            <text x={x + 44} y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={s.tone}>
              {s.num}. {s.label}
            </text>
            <text x={x + 44} y="86" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {s.sub}
            </text>
            <text x={x + 44} y="104" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
              {idx >= 5 && idx <= 6 ? 'Unquoted ONLY' : idx === 7 ? 'Final argv[]' : 'In "..." ok'}
            </text>
            {idx < stages.length - 1 && (
              <line x1={x + 88} y1="82" x2={x + 99} y2="82" stroke="var(--border-strong)" strokeWidth="1.5" />
            )}
          </g>
        );
      })}

      {/* Annotation bars */}
      <rect x="216" y="132" width="286" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="359" y="150" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Double Quotes &quot;...&quot; Allow Stages 3–5
      </text>
      <text x="359" y="166" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Single Quotes &apos;...&apos; Suppress Stages 1–7 Completely
      </text>

      <rect x="512" y="132" width="188" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="606" y="150" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Danger Zone (6 &amp; 7)
      </text>
      <text x="606" y="166" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Bypassed when &quot;$VAR&quot; is quoted
      </text>
    </svg>
  );
}

export const shellParsingExpansionTopic: Topic = {
  id: 'shell-parsing-expansion',
  number: '1.1',
  title: 'Shell Parsing, Expansion Phases & Subshell Scope',
  summary:
    'Understand the POSIX shell as a tokenizing macro processor before execve(): exact 8-step expansion order, why unquoted $VAR fractures filenames and triggers unintended globbing, and why pipeline subshells discard variable mutations.',
  status: 'ready',
  sections: [
    {
      id: 'shell-as-macro-processor',
      number: '1.1.1',
      title: 'Why the Shell Is Not a Typed Language: Words, Quoting & Expansion Order',
      depth: 'concept',
      summary:
        'See how tokenization precedes variable substitution, why unquoted $VAR triggers IFS word splitting and pathname globbing, and how quoting preserves argv[] boundaries.',
      prerequisites: ['Basic familiarity with running commands in a terminal'],
      terms: ['shell', 'execve', 'argv', 'environment variables', 'tokenization', 'word splitting', 'IFS', 'pathname expansion', 'globbing', 'file descriptor', 'subshell', 'PTY'],
      slides: [
        {
          id: 'what-a-shell-actually-does',
          title: 'What a Unix Command-Line Shell Actually Does',
          subtitle: 'A shell is a text-line parser and process launcher—not a typed programming language.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'Every command you type is a raw line of text. The shell slices it into words, expands variables and wildcards, wires file descriptors (0, 1, 2), and calls the OS kernel syscall execve(path, argv[], envp[]) with an array of discrete strings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    The Kernel Contract: execve(path, argv[], envp[])
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    When you run a command in a terminal, the operating system kernel does <strong>not</strong> parse a
                    flat sentence like <code>&quot;rm 2026 Q4.csv&quot;</code>. Instead, the kernel&apos;s{' '}
                    <code>execve(path, argv[], envp[])</code> system call requires three explicit inputs:
                    (1) <code>path</code>, the executable binary on disk (e.g. <code>/bin/rm</code>);
                    (2) <code>argv[]</code>, an array of discrete string arguments (<code>[&quot;rm&quot;, &quot;2026 Q4.csv&quot;]</code>); and
                    (3) <code>envp[]</code>, an array of <strong>environment variables</strong>—key-value settings such as{' '}
                    <code>PATH=/usr/bin:/bin</code> (where to look up command names) or <code>HOME=/Users/ada</code> inherited by child processes.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Shell Text Rewrites Before execve()
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>IFS word splitting:</strong> <code>IFS</code> (<em>Internal Field Separator</em>, defaulting to space, tab, newline) chops unquoted variable text into separate <code>argv[]</code> elements.
                      </li>
                      <li>
                        <strong>Wildcard globbing (<code>*.csv</code>):</strong> Unquoted patterns containing <code>*</code>, <code>?</code>, or <code>[...]</code> are replaced by matching filenames from disk before the program starts.
                      </li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      I/O Streams, Subshells &amp; Terminals
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Standard FDs (File Descriptors):</strong> Small integers identifying open streams—<code>0 stdin</code> (input), <code>1 stdout</code> (normal output), <code>2 stderr</code> (error output).
                      </li>
                      <li>
                        <strong>Subshell:</strong> A forked child copy of the shell with its own isolated memory; variable changes inside it never flow back to the parent.
                      </li>
                      <li>
                        <strong>TTY / PTY:</strong> The terminal (<em>teletype</em> / <em>pseudo-terminal</em>) device pair linking your keyboard and screen window to the shell&apos;s FDs and turning <code>Ctrl-C</code> into a process signal.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['execve', 'argv[]', 'envp[]', 'IFS', 'globbing', 'stdin/stdout/stderr', 'subshell', 'TTY/PTY'],
          notes: (
            <>
              <p>
                Before studying shell bugs, anchor yourself on one mental model: a Unix shell (<code>bash</code>,{' '}
                <code>zsh</code>, <code>sh</code>) sits between the text you type on your terminal (<strong>PTY</strong>)
                and the operating system&apos;s program-loading syscall, <code>execve()</code>.
              </p>
              <p>
                Notice the top panel first: a program like <code>ls</code> or <code>rm</code> never sees the raw string
                you typed. It receives a pre-split array of strings called <code>argv[]</code> plus an array of{' '}
                <strong>environment variables</strong> called <code>envp[]</code> (for instance, <code>PATH</code> tells
                the shell which directories to search for <code>ls</code>), alongside three pre-opened I/O channels called{' '}
                <strong>standard File Descriptors</strong> (<code>0 stdin</code>, <code>1 stdout</code>,{' '}
                <code>2 stderr</code>).
              </p>
              <p>
                Now look at the two bottom boxes: to build <code>argv[]</code> from a single line of text, the shell runs
                automatic text rewrites—chopping unquoted expansions on <strong><code>IFS</code></strong> (space, tab,
                newline) and expanding unquoted wildcard patterns like <code>*.csv</code> (<strong>globbing</strong>)—and
                launches separate worker copies (<strong>subshells</strong>) whenever you group commands in{' '}
                <code>(...)</code> or connect them with pipes (<code>|</code>). Every subtle shell bug in production
                comes from forgetting one of these steps.
              </p>
            </>
          ),
        },
        {
          id: 'trace-text-to-execve',
          title: 'Worked Trace: From Typed Text Line to OS execve()',
          subtitle: 'Follow one concrete command line step-by-step from PTY input to kernel process launch.',
          tag: 'Worked Trace',
          takeaway: 'Before any binary runs, the shell tokenizes the command line, sets up redirections on FDs 0/1/2, substitutes $VAR, splits unquoted text on IFS, expands *.csv globs against disk, and finally calls execve() with argv[].',
          visual: (
            <StateTrace
              title="Step-by-Step Trace: DIR=reports; ls -l $DIR/*.csv 2>err.log"
              columns={['Stage', 'Current Command State', 'Resulting Effect']}
              steps={[
                {
                  label: '1. PTY Input',
                  summary: 'Terminal window sends raw characters over the PTY slave (/dev/pts/1) to the waiting shell.',
                  status: 'normal',
                  state: {
                    'Current Text': 'ls -l $DIR/*.csv 2>err.log',
                    'Target FDs': '0=PTY, 1=PTY, 2=PTY',
                    'argv[] Built': '(not yet tokenized)',
                  },
                },
                {
                  label: '2. Tokenize & Redirect',
                  summary: 'Shell splits syntax tokens and peels off 2>err.log so FD 2 (stderr) will point to err.log.',
                  status: 'normal',
                  state: {
                    'Current Text': 'words: ["ls", "-l", "$DIR/*.csv"]',
                    'Target FDs': '0=PTY, 1=PTY, 2=err.log (open O_WRONLY)',
                    'argv[] Built': '["ls", "-l", "$DIR/*.csv"]',
                  },
                },
                {
                  label: '3. $DIR + IFS Split',
                  summary: 'Parameter $DIR expands from shell memory to "reports". No IFS spaces inside "reports", so word count stays 3.',
                  status: 'normal',
                  state: {
                    'Current Text': '["ls", "-l", "reports/*.csv"]',
                    'Target FDs': '0=PTY, 1=PTY, 2=err.log',
                    'argv[] Built': '["ls", "-l", "reports/*.csv"]',
                  },
                },
                {
                  label: '4. Wildcard Globbing',
                  summary: 'Shell scans directory reports/ for *.csv and replaces the unquoted pattern with sorted matches.',
                  status: 'normal',
                  state: {
                    'Current Text': '["ls", "-l", "reports/q1.csv", "reports/q2.csv"]',
                    'Target FDs': '0=PTY, 1=PTY, 2=err.log',
                    'argv[] Built': '4 discrete strings',
                  },
                },
                {
                  label: '5. PATH Lookup & execve()',
                  summary: 'Shell searches envp PATH, finds /bin/ls, forks a child, applies FD 2, and invokes execve().',
                  status: 'ok',
                  state: {
                    'Current Text': 'execve("/bin/ls", argv, envp)',
                    'Target FDs': '0=PTY, 1=PTY, 2=err.log',
                    'argv[] Built': '["ls", "-l", "reports/q1.csv", "reports/q2.csv"]',
                  },
                },
              ]}
            />
          ),
          terms: ['tokenization', 'PATH lookup', 'execve', 'globbing', 'stderr'],
          notes: (
            <>
              <p>
                Walk down the five rows of this trace from top to bottom. Suppose you first set a shell variable{' '}
                <code>DIR=reports</code> and then type <code>ls -l $DIR/*.csv 2&gt;err.log</code> on your terminal:
              </p>
              <ol>
                <li><strong>Step 1 (PTY Input):</strong> Your terminal window delivers the raw line of text to the shell over the PTY device.</li>
                <li><strong>Step 2 (Tokenize &amp; Redirect):</strong> The shell breaks the line on unquoted spaces into command words and recognizes <code>2&gt;err.log</code> as a redirection operator for File Descriptor 2 (<code>stderr</code>), leaving three command words.</li>
                <li><strong>Step 3 (<code>$DIR</code> + <code>IFS</code> Split):</strong> The shell looks up <code>DIR</code> (<code>reports</code>) and checks <code>IFS</code> (space/tab/newline) to see if the expanded text should split into more words. Here <code>reports</code> has no spaces, so it stays one word: <code>reports/*.csv</code>.</li>
                <li><strong>Step 4 (Wildcard Globbing):</strong> Because <code>*.csv</code> is unquoted, the shell reads the <code>reports/</code> directory on disk and expands the pattern into two sorted arguments: <code>reports/q1.csv</code> and <code>reports/q2.csv</code>. Notice <code>ls</code> itself never implements <code>*</code>—the shell did it!</li>
                <li><strong>Step 5 (<code>PATH</code> Lookup &amp; <code>execve()</code>):</strong> Finally, the shell consults the <code>PATH</code> environment variable to resolve <code>ls</code> to <code>/bin/ls</code>, wires FD 2 to <code>err.log</code> in a forked child process, and calls <code>execve(&quot;/bin/ls&quot;, [&quot;ls&quot;, &quot;-l&quot;, &quot;reports/q1.csv&quot;, &quot;reports/q2.csv&quot;], envp)</code>.</li>
              </ol>
              <p>
                Now see what happens in the next slide when a variable itself happens to contain a space and a{' '}
                <code>*</code> character!
              </p>
            </>
          ),
        },
        {
          id: 'why-unquoted-var-breaks',
          title: 'The Classic Trap: Unquoted $VAR Breaks Filenames & Triggers Globs',
          subtitle: 'Because IFS splitting and globbing run AFTER $VAR substitution, an unquoted filename variable fractures into unintended argv[] entries.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'In POSIX shells, variable values are NOT atomic strings: unless wrapped in double quotes ("$VAR"), the result of $VAR is immediately re-tokenized by IFS and expanded as filesystem globs.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Broken: Unquoted $FILE
                  </div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.78rem', whiteSpace: 'pre-wrap' }}>
{`FILE="2026 Q4 *.csv"
rm $FILE

# Step 3 ($FILE):   rm 2026 Q4 *.csv
# Step 6 (IFS):     ["rm", "2026", "Q4", "*.csv"]
# Step 7 (Glob):    ["rm", "2026", "Q4", "a.csv", "b.csv"]`}
                  </pre>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Deletes unrelated <code>a.csv</code> and <code>b.csv</code>, and fails on missing files <code>2026</code> and <code>Q4</code>!
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Safe: Double-Quoted &quot;$FILE&quot;
                  </div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.78rem', whiteSpace: 'pre-wrap' }}>
{`FILE="2026 Q4 *.csv"
rm -- "$FILE"

# Step 3 ($FILE):   rm -- "2026 Q4 *.csv"
# Step 6 (IFS):     SKIPPED (quoted)
# Step 7 (Glob):    SKIPPED (quoted)
# Step 8 (QuoteRm): ["rm", "--", "2026 Q4 *.csv"]`}
                  </pre>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Adding <code>--</code> also blocks filenames starting with <code>-</code> (e.g. <code>-rf</code>) from being parsed as CLI flags.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['word splitting', 'IFS', 'pathname globbing', 'end-of-options --'],
          notes: (
            <>
              <p>
                Look closely at the two side-by-side boxes above. In Python or C, passing a variable <code>file</code> to{' '}
                <code>os.unlink(file)</code> always transmits that exact string as a single argument. In a POSIX shell,
                however, <code>rm $FILE</code> first substitutes the contents of <code>FILE</code> in Step 3, and{' '}
                <em>then</em> feeds those unquoted bytes through Step 6 (<code>IFS</code> word splitting) and Step 7
                (wildcard globbing).
              </p>
              <p>
                Follow the left red box line-by-line: <code>FILE=&quot;2026 Q4 *.csv&quot;</code> turns into{' '}
                <code>rm 2026 Q4 *.csv</code>, splits on spaces into 4 elements, and globs <code>*.csv</code> into{' '}
                <code>a.csv</code> and <code>b.csv</code>—deleting completely unrelated files! Now follow the right green
                box: wrapping <code>&quot;$FILE&quot;</code> in double quotes skips Steps 6 and 7 completely, so Step 8
                (Quote Removal) hands <code>execve()</code> the exact 3-element array{' '}
                <code>[&quot;rm&quot;, &quot;--&quot;, &quot;2026 Q4 *.csv&quot;]</code>.
              </p>
              <Callout kind="pitfall" title="Option Injection via Filenames Starting with '-'">
                Even <code>rm &quot;$FILE&quot;</code> is vulnerable if <code>FILE=&quot;-rf&quot;</code> or{' '}
                <code>FILE=&quot;--no-preserve-root&quot;</code>! Always pass the POSIX end-of-options sentinel{' '}
                <code>--</code> (or prefix relative paths with <code>./</code>) before user- or filesystem-derived arguments.
              </Callout>
            </>
          ),
        },
        {
          id: 'posix-expansion-pipeline',
          title: 'The Exact POSIX 8-Phase Expansion Order',
          subtitle: 'Token recognition happens ONCE; expansions execute in a strict non-reentrant pipeline.',
          tag: 'Formal Order',
          takeaway: 'Because shell tokenization happens BEFORE parameter expansion, quotes inside a variable value (VAR="\'a b\'") are treated as literal characters, not syntax—which is why eval is dangerous and arrays are mandatory in Bash/Zsh.',
          visual: <ExpansionPipelineSvg />,
          terms: ['tilde expansion', 'parameter expansion', 'command substitution', 'arithmetic expansion', 'IFS', 'quote removal'],
          notes: (
            <>
              <p>
                Read the diagram from left to right starting at Box 1 (<code>Brace</code>) and ending at Box 8
                (<code>Quote Rm → execve()</code>). Every command word marches strictly once through these eight phases:
              </p>
              <ol>
                <li><strong>Brace expansion</strong> (Bash/Zsh extension, non-POSIX): <code>{'file_{a,b}.txt'}</code> runs before variables! That is why <code>{'{1..$N}'}</code> fails in Bash—<code>$N</code> has not expanded yet.</li>
                <li><strong>Tilde expansion</strong> (<code>~</code> / <code>~user</code>): Only triggers when unquoted at the start of a word (or after <code>=</code>/<code>:</code> in assignments). <code>&quot;~/dir&quot;</code> stays literal!</li>
                <li><strong>Parameter &amp; Variable expansion</strong> (<code>$VAR</code>, <code>{'${VAR:-default}'}</code>, <code>{'${VAR:?err}'}</code>), <strong>Command substitution</strong> (<code>$(cmd)</code>), and <strong>Arithmetic</strong> (<code>$((x+1))</code>) proceed left-to-right (Stages 3–5, shown in blue/purple).</li>
                <li><strong>Word Splitting (<code>IFS</code>)</strong> (Stage 6, red): Splits ONLY the unquoted results of Stages 3–5. Notice the blue bar below Stages 3–5: double quotes <code>&quot;...&quot;</code> allow Stages 3–5 while skipping the red Danger Zone (Stages 6 &amp; 7).</li>
                <li><strong>Pathname Expansion (Globbing)</strong> (Stage 7, red): Replaces unquoted words containing <code>*</code>, <code>?</code>, <code>[...]</code> with sorted matching filenames (or keeps the literal pattern if 0 matches unless <code>shopt -s nullglob</code> is set in Bash).</li>
                <li><strong>Quote Removal</strong> (Stage 8, green): Strips syntactic <code>&apos;</code>, <code>&quot;</code>, and <code>\</code> that were part of the original word before calling <code>execve()</code>. Single quotes <code>&apos;...&apos;</code> suppress Stages 1–7 completely.</li>
              </ol>
              <Callout kind="invariant" title="Why Bash Arrays Exist (Instead of String-Packed Flags)">
                Never store flags in a scalar string like <code>FLAGS=&quot;--msg &apos;hi there&apos;&quot;</code> and run{' '}
                <code>cmd $FLAGS</code>: quote removal does not re-parse quotes introduced by variable expansion, so{' '}
                <code>cmd</code> receives <code>&quot;&apos;hi&quot;</code> and <code>&quot;there&apos;&quot;</code>! Use a Bash/Zsh array:{' '}
                <code>flags=(--msg &quot;hi there&quot;); cmd &quot;${'{flags[@]}'}&quot;</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'quoting-and-array-walkthrough',
          title: 'Defensive Parameter Guards & Bash Array Walkthrough',
          subtitle: 'Replacing fragile unquoted strings with fail-fast parameter guards and zero-loss arrays.',
          tag: 'Code Pattern',
          visual: (
            <CodeWalkthrough
              title="Safe Script Argument & Path Handling"
              filename="safe_cleanup.sh"
              language="bash"
              code={`#!/usr/bin/env bash
set -euo pipefail

target_dir="\${1:?usage: safe_cleanup.sh <dir>}"
# Build command flags as an array (never a flat string!)
rg_flags=(--hidden --glob '!.git' --null)

# Safe empty-glob handling in Bash
shopt -s nullglob
logs=("\${target_dir}"/*.log)

if (( \${#logs[@]} > 0 )); then
  rm -f -- "\${logs[@]}"
fi`}
              steps={[
                {
                  title: 'Fail-fast positional guard',
                  lines: [4],
                  explanation: '"${1:?message}" aborts immediately with a diagnostic on stderr if $1 is unset or empty—preventing catastrophic empty-variable path collapse.',
                  tag: 'Guard',
                },
                {
                  title: 'Structured flag array',
                  lines: [6],
                  explanation: 'Arrays preserve exact element boundaries across spaces and glob characters without invoking eval or word splitting.',
                  tag: 'Array',
                },
                {
                  title: 'Preventing literal-glob fallback with nullglob',
                  lines: [9, 10],
                  explanation: 'Without nullglob, an unmatched *.log expands to the literal string "*.log". With nullglob, logs=() is cleanly empty (0 elements).',
                  tag: 'Globbing',
                },
                {
                  title: 'Guarded array expansion',
                  lines: [12, 13],
                  explanation: 'Check ${#logs[@]} > 0 (since set -u in older Bash < 4.4 treats empty "${logs[@]}" as unbound), and always pass -- before "${logs[@]}".',
                  tag: 'execve()',
                },
              ]}
            />
          ),
          terms: ['nullglob', 'parameter guard', 'Bash arrays', 'set -u'],
          notes: (
            <p>
              Notice how combining <code>{'${1:?...}'}</code>, <code>shopt -s nullglob</code>, arrays, and{' '}
              <code>--</code> eliminates all four classic quoting disasters: empty-var path collapse, space splitting,
              unmatched literal globs, and dash-prefixed option injection.
            </p>
          ),
        },
      ],
    },
    {
      id: 'subshells-and-pipelines',
      number: '1.1.2',
      title: 'Subshell Isolation & Pipeline Variable-Loss Traps',
      depth: 'mechanism',
      summary:
        'Trace how fork() isolates pipeline stages into separate address spaces—causing cmd | while read to silently lose variable updates—and compare POSIX-portable vs modern fixes.',
      prerequisites: ['Section 1.1.1'],
      terms: ['subshell', 'fork', 'pipeline', 'process substitution', 'lastpipe', 'here-string'],
      slides: [
        {
          id: 'what-is-a-subshell-and-pipe',
          title: 'What Are Subshells and Kernel Pipes?',
          subtitle: 'Every pipeline stage and (...) block runs inside a forked child process with Copy-on-Write private memory.',
          tag: 'Core Concept',
          fragments: 1,
          takeaway: 'A subshell is a forked child copy of the shell process; because child processes only copy pages on write (COW), any variable assignment inside a subshell or pipeline stage stays invisible to the parent shell.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    fork() + Copy-on-Write (COW) Isolation
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    When the shell spawns a <strong>subshell</strong> via the OS <code>fork()</code> syscall, the child
                    starts with an identical snapshot of variables and open file descriptors. Under{' '}
                    <strong>Copy-on-Write (COW)</strong>, the kernel shares read-only memory pages until one process
                    writes to a variable—at which point the child gets a private copy of that page. When the child exits,
                    its private variables vanish.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Three Syntax Forms That Spawn Subshells
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li><code>( cd /tmp &amp;&amp; make )</code> — explicit parentheses create a subshell (contrast <code>{'{ cd /tmp; }'}</code> which runs in-process).</li>
                    <li><code>out=$(helper_fn)</code> — command substitution captures stdout over a kernel <strong>pipe</strong> from a child subshell.</li>
                    <li><code>cmd1 | cmd2</code> — a pipeline creates a unidirectional kernel byte buffer (<code>pipe2()</code>) connecting <code>cmd1</code>&apos;s FD <code>1</code> to <code>cmd2</code>&apos;s FD <code>0</code>, forking each stage in Bash/Dash.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['fork', 'Copy-on-Write', 'subshell', 'pipe2', 'command substitution'],
          notes: (
            <>
              <p>
                Begin on the left card: whenever a shell cannot run a piece of syntax inside its own single process—for
                example because two commands must run concurrently across a pipe—it calls <code>fork()</code> to create a
                child process called a <strong>subshell</strong>. Thanks to <strong>Copy-on-Write (COW)</strong>, the
                child inherits your variables cheaply, but any write to a variable creates a private copy in the child
                that disappears on <code>exit()</code>.
              </p>
              <p>
                Now read the right card for the three everyday triggers: explicit parentheses <code>(...)</code>, command
                substitutions <code>$(...)</code>, and pipeline stages separated by <code>|</code>. Understanding this
                single OS rule immediately explains why counters inside <code>cmd | while read</code> reset to zero!
              </p>
            </>
          ),
        },
        {
          id: 'subshell-variable-loss-trace',
          title: 'Why cmd | while read Silently Loses Variable Mutations',
          subtitle: 'Each stage in a POSIX pipeline executes in a forked child process with Copy-on-Write private memory.',
          tag: 'State Trace',
          takeaway: 'In Bash (by default) and Dash, every side of a pipe | runs inside a child subshell; variable writes inside the loop modify the child’s private COW memory and vanish when the loop exits.',
          visual: (
            <StateTrace
              title="Memory & PID Trace: printf 'a\nb\n' | while read line; do count=$((count+1)); done"
              columns={['Scope / Process', 'count Value', 'Kernel Mechanism']}
              steps={[
                {
                  label: '1. Parent Init',
                  summary: 'Parent shell PID 100 initializes count=0 before creating the pipeline.',
                  status: 'normal',
                  state: {
                    'Parent Shell (PID 100)': 'count = 0',
                    'Pipe FDs (pipe2)': 'not created',
                    'Child Subshell (PID 102)': 'does not exist',
                  },
                },
                {
                  label: '2. pipe2() + fork()',
                  summary: 'Parent creates pipe FDs and forks PID 101 (printf) and PID 102 (while loop).',
                  status: 'normal',
                  state: {
                    'Parent Shell (PID 100)': 'count = 0 (waiting)',
                    'Pipe FDs (pipe2)': 'PID 101 fd[1] -> PID 102 fd[0]',
                    'Child Subshell (PID 102)': 'count = 0 (COW copy)',
                  },
                },
                {
                  label: '3. Loop Iterations',
                  summary: 'PID 102 reads "a" and "b", incrementing its OWN COW copy of count to 2.',
                  status: 'fault',
                  state: {
                    'Parent Shell (PID 100)': 'count = 0 (UNTOUCHED)',
                    'Pipe FDs (pipe2)': 'EOF reached on fd[0]',
                    'Child Subshell (PID 102)': 'count = 2 (private COW page)',
                  },
                },
                {
                  label: '4. Child exit() & Reap',
                  summary: 'PID 102 exits; its private address space is freed. Parent prints count=0!',
                  status: 'fault',
                  state: {
                    'Parent Shell (PID 100)': 'count = 0 (BUG: data lost!)',
                    'Pipe FDs (pipe2)': 'closed',
                    'Child Subshell (PID 102)': 'terminated (reaped)',
                  },
                },
                {
                  label: '5. Fix: < <(cmd)',
                  summary: 'Using `while read ...; done < <(printf ...)` keeps the while loop in PID 100!',
                  status: 'ok',
                  state: {
                    'Parent Shell (PID 100)': 'count = 2 (mutated directly!)',
                    'Pipe FDs (pipe2)': '/dev/fd/63 -> parent stdin',
                    'Child Subshell (PID 101)': 'only printf runs in child',
                  },
                },
              ]}
            />
          ),
          terms: ['subshell', 'Copy-on-Write', 'process substitution', 'lastpipe'],
          notes: (
            <>
              <p>
                POSIX explicitly permits a shell to run <em>any</em> or <em>all</em> commands in a pipeline inside
                subshells. Bash and Dash fork a subshell for every pipeline stage by default, whereas <strong>Zsh</strong>{' '}
                and <strong>KornShell (ksh93)</strong> run the <em>last</em> command of a pipeline in the current shell.
              </p>
              <p>
                Even subtle things trigger hidden subshells:
              </p>
              <ul>
                <li><code>( cd /tmp && make )</code> — explicit subshell parentheses <code>(...)</code> fork; <code>{'{ cd /tmp && make; }'}</code> runs in the current shell.</li>
                <li><code>val=$(compute_and_set_global)</code> — command substitution runs in a subshell; any global variables mutated inside <code>compute_and_set_global</code> are lost.</li>
                <li><code>cmd | while IFS= read -r line</code> — use <strong>process substitution</strong> <code>done &lt; &lt;(cmd)</code> (Bash/Zsh), a temp FIFO, or in Bash 4.2+ scripts: <code>set +m; shopt -s lastpipe</code>.</li>
              </ul>
              <Callout kind="production" title="Always Use `IFS= read -r` in Shell Loops">
                Plain <code>read line</code> strips leading/trailing whitespace via <code>$IFS</code> AND treats trailing
                backslashes <code>\</code> as line continuations! For exact line fidelity, always write{' '}
                <code>while IFS= read -r line; do ...</code> (or <code>IFS= read -r -d &apos;&apos;</code> for NUL-delimited streams).
              </Callout>
            </>
          ),
        },
        {
          id: 'check-quoting-subshell',
          title: 'Retrieval Check: Expansion Order & Pipeline Subshells',
          subtitle: 'Predict the exact stdout and exit behavior of a broken shell script.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario={`In Bash 5.2 (default options), you run:\n\ntotal=0\nprintf 'alpha beta\\ngamma\\n' | while read line; do\n  total=$((total + 1))\n  set -- $line\n  echo "words=$#"\ndone\necho "total=$total"`}
              prompt="What is printed to stdout?"
              options={[
                {
                  id: 'a',
                  label: 'words=1, words=1, total=2',
                  detail: 'read splits nothing and while runs in parent shell',
                },
                {
                  id: 'b',
                  label: 'words=2, words=1, total=0',
                  detail: 'Unquoted $line undergoes IFS word splitting in set --, and total=0 because while ran in a pipeline subshell',
                },
                {
                  id: 'c',
                  label: 'words=1, words=1, total=0',
                  detail: 'set -- $line preserves spaces in $line',
                },
                {
                  id: 'd',
                  label: 'words=2, words=1, total=2',
                  detail: 'Bash always runs the last pipeline command in the parent process',
                },
              ]}
              correctId="b"
              explanation="Two independent mechanisms interact here: (1) Because $line is unquoted in `set -- $line`, IFS word splitting splits 'alpha beta' into two positional arguments ($#=2) and 'gamma' into one ($#=1). (2) Because the while loop sits on the right-hand side of a pipe `|` in default Bash (without shopt -s lastpipe), it executes in a forked child subshell; incrementing total modifies the child's COW copy, leaving the parent shell's total=0."
            />
          ),
          terms: ['IFS', 'subshell', 'set --', 'positional parameters'],
          notes: (
            <p>
              To preserve <code>total=2</code> while keeping <code>&quot;$line&quot;</code> unsplit, rewrite as{' '}
              <code>while IFS= read -r line; do ...; done &lt; &lt;(printf &apos;alpha beta\ngamma\n&apos;)</code> and
              quote <code>&quot;$line&quot;</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
