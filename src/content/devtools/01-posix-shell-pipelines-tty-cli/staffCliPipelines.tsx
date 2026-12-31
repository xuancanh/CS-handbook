import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { ShellPipelineQuotingLab } from './labs/ShellPipelineQuotingLab';

export const staffCliPipelinesTopic: Topic = {
  id: 'staff-cli-pipelines',
  number: '1.3',
  title: 'Staff CLI Pipeline Engineering: `ripgrep`, `fd`, `jq`, `awk` & `xargs -0`',
  summary:
    'Combine modern SIMD/mmap search tools (`ripgrep`, `fd`), streaming structured processors (`jq`, `awk`), NUL-delimited `xargs -0`, and deterministic exit-code contracts—plus an interactive shell quoting, FD, and pipeline trap lab.',
  status: 'ready',
  sections: [
    {
      id: 'modern-cli-architecture',
      number: '1.3.1',
      title: 'Why `ripgrep` & `fd` Outperform `grep`/`find` by 10–100x',
      depth: 'sota',
      summary:
        'Dissect the systems engineering inside ripgrep (`rg`) and `fd`: SIMD literal prefilters (Teddy / AVX2 memchr), adaptive mmap vs read(), .gitignore DFA pruning, and lock-free parallel directory traversal.',
      prerequisites: ['Topic 1.1', 'Topic 1.2'],
      terms: ['ripgrep', 'SIMD', 'Teddy', 'memchr', 'mmap', 'fd', 'ignore crate'],
      slides: [
        {
          id: 'ripgrep-vs-grep-internals',
          title: 'Inside `ripgrep` (`rg`) & `fd`: Algorithms That Beat Naive Traversal',
          subtitle: 'Speed comes from doing LESS work (skipping ignored subtrees + SIMD literal prefilters), not just multithreading.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway: '`ripgrep` reaches multi-GB/s scan speeds by combining lock-free parallel directory walking (`ignore` crate), `.gitignore` DFA pruning, AVX2/NEON `memchr` + Teddy multi-literal SIMD prefilters, and adaptive `mmap` vs `read()` selection.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0} focusMode="highlight">
                <MetricChart
                  title="Representative Monorepo Search Latency (100k Files, ~1.2 GiB Cold/Warm Mix)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'ripgrep (`rg -n "TokenErr"`)',
                      sublabel: 'Parallel walk + .gitignore prune + SIMD memchr/Teddy',
                      value: 95,
                      displayValue: '~95 ms',
                      tone: 'ok',
                    },
                    {
                      label: 'git grep (`git grep -n "TokenErr"`)',
                      sublabel: 'Index-guided tracked files only (parallel workers)',
                      value: 210,
                      displayValue: '~210 ms',
                      tone: 'accent',
                    },
                    {
                      label: 'GNU grep (`grep -rn "TokenErr" .`)',
                      sublabel: 'Single-threaded + enters node_modules/.git/target',
                      value: 4800,
                      displayValue: '~4.8 s',
                      tone: 'warn',
                    },
                    {
                      label: 'find . -exec grep {} +',
                      sublabel: 'Sequential stat() + repeated fork/execve() batches',
                      value: 11200,
                      displayValue: '~11.2 s',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Illustrative relative scale on NVMe SSD; actual timings depend on page-cache warmth and .gitignore density."
                />
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Smart Pruning + Parallel Walk
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Both <code>rg</code> and <code>fd</code> compile <code>.gitignore</code> / <code>.ignore</code>{' '}
                      rules once and skip entire subtrees (<code>node_modules/</code>, <code>.git/</code>,{' '}
                      <code>target/</code>) before calling <code>stat()</code> on inner files, using a work-stealing
                      parallel directory walker.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. SIMD Prefilters &amp; Adaptive `mmap`
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of running a regex state machine per byte, <code>rg</code> extracts literal substrings
                      via <code>aho-corasick</code> (Teddy SIMD) or AVX2/NEON <code>memchr</code>, jumping directly
                      to candidate lines—and chooses <code>mmap()</code> for large single files vs fixed buffers for
                      many small files to avoid TLB shootdowns!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Teddy SIMD', 'aho-corasick', 'memchr', 'mmap', 'TLB shootdown'],
          notes: (
            <>
              <p>
                A subtle systems insight from Andrew Gallant (author of <code>ripgrep</code>): blindly calling{' '}
                <code>mmap()</code> on 100,000 small files is actually <em>slower</em> than reusing a single 64 KiB
                heap buffer with <code>read()</code>, because each <code>mmap()</code> + <code>munmap()</code> pair
                modifies kernel VMAs and triggers TLB invalidations. <code>rg</code> dynamically switches strategies
                based on workload size and falls back cleanly on streams/pipes.
              </p>
              <Callout kind="production" title="Watch Out for `.gitignore` Blind Spots During Incident Triage">
                By default, <code>rg</code> and <code>fd</code> skip hidden files (<code>.*</code>) and gitignored
                directories (like <code>/var/log</code> or build artifacts). When hunting secrets, logs, or generated
                manifests in production, pass <code>-uu</code> (<code>--no-ignore --hidden</code>) or <code>-uuu</code>{' '}
                (also searches binary files) so ignored artifacts aren&apos;t silently skipped!
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'composable-production-pipelines',
      number: '1.3.2',
      title: 'Null-Delimited `xargs -0`, `jq`, `awk` & Deterministic Exit Codes',
      depth: 'sota',
      summary:
        'Build injection-proof parallel file pipelines and single-pass JSON/log aggregation with deterministic exit status contracts.',
      prerequisites: ['Section 1.3.1'],
      terms: ['xargs -0', 'NUL delimiter', 'jq -e', 'awk', 'exit codes'],
      slides: [
        {
          id: 'staff-pipeline-patterns',
          title: 'Production Pipeline Craft: `fd -0` + `xargs -0` + `jq` + `awk`',
          subtitle: 'Zero-injection filename transport, streaming JSON filtering, and exact exit-code semantics.',
          tag: 'Production Recipe',
          visual: (
            <CodeWalkthrough
              title="Injection-Safe Parallel Log Triage & Exit-Code Contracts"
              filename="triage_pipeline.sh"
              language="bash"
              code={`#!/usr/bin/env bash
set -euo pipefail

# 1) NUL-delimited parallel search (safe for spaces, quotes, newlines in filenames)
fd -e json -0 . ./artifacts | xargs -0 -r -P 8 rg --null -l '"status":500' \\
  | xargs -0 -r jq -r '[input_filename, .trace_id, .latency_ms] | @tsv' \\
  | awk -F'\\t' '$3 > 250 { count[$1]++; sum[$1]+=$3 }
                END { for (f in count) printf "%s\\t%d\\t%.1fms\\n", f, count[f], sum[f]/count[f] }'

# 2) Deterministic exit codes in CI gates:
# grep / rg: 0 = match, 1 = no match, 2 = I/O or regex syntax error!
status=0
rg -q "FATAL_CORRUPTION" ./service.log || status=$?
case "$status" in
  0) echo "Fatal corruption detected!" >&2; exit 1 ;;
  1) echo "Clean: zero fatal markers" ;;
  *) echo "rg failed with operational error ($status)" >&2; exit "$status" ;;
esac`}
              steps={[
                {
                  title: 'NUL-delimited fan-out (fd -0 | xargs -0 -P 8)',
                  lines: [5],
                  explanation: '0x00 (NUL) is the ONLY byte forbidden in POSIX filenames. -0 / --null eliminates space, quote, and newline injection; -r skips execution if stdin is empty; -P 8 runs 8 worker processes in parallel.',
                  tag: 'Zero Injection',
                },
                {
                  title: 'Streaming jq projection to TSV',
                  lines: [6],
                  explanation: 'jq -r with @tsv emits tab-separated raw strings (escaping embedded tabs/newlines cleanly) ready for single-pass awk aggregation.',
                  tag: 'jq',
                },
                {
                  title: 'Single-pass awk associative aggregation',
                  lines: [7, 8],
                  explanation: 'awk computes per-file counts and mean latency in O(1) memory per unique file key—no Python interpreter startup or sorting needed.',
                  tag: 'awk',
                },
                {
                  title: 'Distinguishing "no match" (1) from "tool error" (2)',
                  lines: [12, 13, 14, 15, 16, 17],
                  explanation: 'In grep/rg, exit 1 means 0 matches while exit 2 means unreadable file or bad regex. Using `if ! rg -q ...` blindly treats permission errors as "clean"!',
                  tag: 'Exit Contract',
                },
              ]}
            />
          ),
          terms: ['xargs -0 -r -P', 'jq @tsv', 'jq -e', 'exit status 0/1/2'],
          notes: (
            <>
              <p>
                Notice two crucial Staff-level habits in automated pipelines:
              </p>
              <ul>
                <li>
                  <strong>Always check tool-specific exit codes:</strong> <code>grep</code>/<code>rg</code> return{' '}
                  <code>0</code> (matched), <code>1</code> (zero matches), <code>2</code> (error). Similarly,{' '}
                  <code>jq -e</code> returns <code>0</code> when the last output is truthy, <code>1</code> when{' '}
                  <code>false</code>/<code>null</code>, <code>4</code> when no output, and <code>2</code>/<code>3</code>/<code>5</code>{' '}
                  on parse/system error. Never let <code>set -e</code> or a naive <code>!</code> mask operational errors!
                </li>
                <li>
                  <strong>Use <code>xargs -0</code> + <code>--</code> everywhere:</strong> Legacy{' '}
                  <code>find ... | xargs cmd</code> invokes a quote-parsing tokenizer in <code>xargs</code> that breaks
                  on apostrophes (<code>O&apos;Reilly.txt</code>), spaces, and newlines. Always pair{' '}
                  <code>find -print0</code> / <code>fd -0</code> / <code>rg --null</code> with <code>xargs -0 -r</code>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'lab-shell-pipeline-quoting',
          title: 'Interactive Lab: Expansion Phases, FD Order & Pipeline Traps',
          subtitle: 'Experiment with quoted vs unquoted $VAR, left-to-right dup2() redirections, subshell variable loss, and pipefail/xargs traps.',
          tag: 'Interactive Lab',
          visual: <ShellPipelineQuotingLab />,
          terms: ['word splitting', 'dup2', 'subshell', 'pipefail', 'SIGPIPE', 'xargs -0'],
          notes: (
            <p>
              Walk through all three tabs in the lab: observe how unquoted <code>$FILE</code> expands into multiple{' '}
              <code>argv[]</code> slots, step through <code>2&gt;&amp;1 &gt;/dev/null</code> one <code>dup2()</code> at a
              time, and verify why <code>while read</code> on the right of a pipe loses state unless rewritten with
              process substitution or <code>lastpipe</code>.
            </p>
          ),
        },
        {
          id: 'check-cli-pipeline-triage',
          title: 'Retrieval Check: Safe Parallel Pipelines & Exit Contracts',
          subtitle: 'Spot the silent failure in a log-scanning CI gate.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario={`A CI check runs:\n\nif ! rg -q "PANIC" /var/log/protected.log; then\n  echo "PASS: No panics"\nfi\n\nLater, another job runs:\nfind ./uploads -type f | xargs rm -f`}
              prompt="Which pair of production failures can occur in these two snippets?"
              options={[
                {
                  id: 'a',
                  label: 'rg -q always exits 2 on empty files; xargs rm -f fails only when >100 files exist',
                  detail: 'Empty files are considered errors by rg',
                },
                {
                  id: 'b',
                  label: 'rg -q runs in a subshell because of `if`; xargs automatically enables -0 when stdin is a pipe',
                  detail: 'xargs auto-detects NUL bytes from pipes',
                },
                {
                  id: 'c',
                  label: '`if ! rg ...` crashes due to set -e; find prints NUL-separated paths by default',
                  detail: 'find defaults to -print0 on Linux',
                },
                {
                  id: 'd',
                  label: 'Permission denied on /var/log/protected.log makes rg exit 2, which `!` turns into 0 (false-PASS); and unquoted whitespace/quotes/newlines in ./uploads filenames break `xargs rm -f` (fix: capture rg status 0/1/2+ and use `find -print0 | xargs -0 -r rm -f --`)',
                  detail: 'Logical negation conflates exit 1 (no match) with exit 2 (I/O error); plain xargs parses quotes/whitespace',
                },
              ]}
              correctId="d"
              explanation="Logical negation `!` converts ANY non-zero exit code (both 1 = 'not found' and 2 = 'EACCES permission denied / missing file') into 0 (success), silently passing a broken CI gate! Always inspect `$?` explicitly so exit 2+ aborts. Likewise, `find | xargs` parses spaces, newlines, and quotes as argument separators, enabling filename injection; pair `-print0` with `xargs -0 -r` and `--`."
            />
          ),
          terms: ['exit code 2', 'permission denied', 'find -print0', 'xargs -0'],
          notes: (
            <p>
              Defensive CLI pipelines treat <code>0</code>, <code>1</code>, and <code>&ge;2</code> distinctly and
              transport arbitrary filenames exclusively over NUL-delimited streams.
            </p>
          ),
        },
      ],
    },
  ],
};
