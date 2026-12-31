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
      prerequisites: ['Processes and execve(argv) from OS Fundamentals'],
      terms: ['tokenization', 'word splitting', 'IFS', 'pathname expansion', 'globbing', 'quote removal'],
      slides: [
        {
          id: 'why-unquoted-var-breaks',
          title: 'First Principles: Unquoted $VAR Breaks Filenames & Triggers Globs',
          subtitle: 'The kernel execve() takes a flat char *argv[] array—the shell constructs that array via post-expansion splitting.',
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
                Unlike Python or C where a string variable <code>file</code> passed to <code>os.unlink(file)</code>{' '}
                is always transmitted verbatim as one argument, a POSIX shell parses syntax first and builds an{' '}
                <code>argv[]</code> string array dynamically through ordered rewrite passes.
              </p>
              <p>
                Specifically, if <code>FILE</code> contains whitespace or glob characters (<code>*</code>,{' '}
                <code>?</code>, <code>[...]</code>), leaving <code>$FILE</code> unquoted invites two distinct bugs:
                <strong>word splitting</strong> on <code>$IFS</code> (defaulting to space, tab, newline) and{' '}
                <strong>pathname expansion</strong> against the current directory.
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
                POSIX specifies a strict left-to-right expansion ordering for each command word:
              </p>
              <ol>
                <li><strong>Brace expansion</strong> (Bash/Zsh extension, non-POSIX): <code>{'file_{a,b}.txt'}</code> runs before variables! That is why <code>{'{1..$N}'}</code> fails in Bash—<code>$N</code> has not expanded yet.</li>
                <li><strong>Tilde expansion</strong> (<code>~</code> / <code>~user</code>): Only triggers when unquoted at the start of a word (or after <code>=</code>/<code>:</code> in assignments). <code>&quot;~/dir&quot;</code> stays literal!</li>
                <li><strong>Parameter &amp; Variable expansion</strong> (<code>$VAR</code>, <code>{'${VAR:-default}'}</code>, <code>{'${VAR:?err}'}</code>), <strong>Command substitution</strong> (<code>$(cmd)</code>), and <strong>Arithmetic</strong> (<code>$((x+1))</code>) proceed left-to-right.</li>
                <li><strong>Word Splitting (<code>IFS</code>)</strong>: Splits ONLY the unquoted results of step 3–5. Literal characters outside expansions are not re-split.</li>
                <li><strong>Pathname Expansion (Globbing)</strong>: Replaces unquoted words containing <code>*</code>, <code>?</code>, <code>[...]</code> with sorted matching filenames (or keeps the literal pattern if 0 matches unless <code>shopt -s nullglob</code> is set in Bash).</li>
                <li><strong>Quote Removal</strong>: Strips syntactic <code>&apos;</code>, <code>&quot;</code>, and <code>\</code> that were part of the original word before calling <code>execve()</code>.</li>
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
          id: 'subshell-variable-loss-trace',
          title: 'Why `cmd | while read` Silently Loses Variable Mutations',
          subtitle: 'Each stage in a POSIX pipeline executes in a forked child process with Copy-on-Write private memory.',
          tag: 'State Trace',
          takeaway: 'In Bash (by default) and Dash, every side of a pipe `|` runs inside a child subshell; variable writes inside the loop modify the child’s private COW memory and vanish when the loop exits.',
          visual: (
            <StateTrace
              title="Memory & PID Trace: `printf 'a\nb\n' | while read line; do count=$((count+1)); done`"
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
