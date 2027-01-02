import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function ScientificLoopSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Scientific debugging cycle: Reproduce, Hypothesize, Predict, Experiment and Bisect, Fix and Add Regression Test"
    >
      <defs>
        <marker id="pf8Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {[
        { x: 20, title: '1. Reproduce', sub: 'Smallest failing', sub2: 'input or test', bg: 'var(--purple-soft)', bd: 'var(--purple)', fg: 'var(--purple)' },
        { x: 176, title: '2. Hypothesize', sub: 'One falsifiable', sub2: 'root-cause claim', bg: 'var(--accent-soft)', bd: 'var(--accent)', fg: 'var(--accent)' },
        { x: 332, title: '3. Experiment', sub: 'Bisect / inspect', sub2: 'cut space in half', bg: 'var(--teal-soft)', bd: 'var(--teal)', fg: 'var(--teal)' },
        { x: 488, title: '4. Verify Fix', sub: 'Explain the exact', sub2: 'mechanism', bg: 'var(--warn-soft)', bd: 'var(--warn)', fg: 'var(--warn)' },
        { x: 644, title: '5. Guardrail', sub: 'Regression test', sub2: '+ invariant check', bg: 'var(--ok-soft)', bd: 'var(--ok)', fg: 'var(--ok)' },
      ].map((b, i) => (
        <g key={b.title}>
          <rect x={b.x} y="42" width="134" height="92" rx="10" fill={b.bg} stroke={b.bd} strokeWidth="1.8" />
          <text x={b.x + 67} y="74" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={b.fg}>{b.title}</text>
          <text x={b.x + 67} y="98" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">{b.sub}</text>
          <text x={b.x + 67} y="116" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">{b.sub2}</text>
          {i < 4 && (
            <line x1={b.x + 134} y1="88" x2={b.x + 152} y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pf8Arrow)" />
          )}
        </g>
      ))}

      {/* Feedback loop */}
      <path d="M 399 134 C 399 178, 243 178, 243 140" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="5 3" markerEnd="url(#pf8Arrow)" />
      <text x="321" y="186" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Disproved? Discard guess &amp; tighten hypothesis
      </text>
    </svg>
  );
}

export const scientificDebuggingAndBacktracesTopic: Topic = {
  id: 'scientific-debugging-and-backtraces',
  number: '8.1',
  title: 'Scientific Bisection, Breakpoints & Backtraces',
  summary:
    'Turning panic-driven guessing into systematic binary bisection, minimal reproducers, breakpoints/watchpoints, and reading stack backtraces.',
  status: 'ready',
  sections: [
    {
      id: 'scientific-method-bisection',
      number: '8.1.1',
      title: 'Scientific Method & Binary Bisection',
      depth: 'concept',
      summary: 'A 4-slide foundation on reproducing bugs, halving suspect commit/input ranges, and finding regressions in O(log N) steps.',
      terms: ['Minimal reproducer', 'Binary bisection', 'Delta debugging', 'Flaky test', 'Regression'],
      slides: [
        {
          id: 'pf8-vocab-primer',
          title: 'Why Guessing Bugs Wastes Hours — and Bisection Saves Days',
          subtitle: 'Debugging is not intuition magic; it is hypothesis testing over state and time',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Never edit code to "see if it fixes it." First shrink the failing case, then bisect the search space in half at each step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <strong>The scenario:</strong> A billing job started rounding totals down after 1,000 commits merged this month. Checking commits one by one takes days; checking the midpoint cuts the hunt to <strong>10 runs</strong> (<code className="mono">⌈log₂ 1000⌉ = 10</code>)!
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Vocabulary (1/2)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.55 }}>
                      <li><strong>Minimal reproducer (MRE):</strong> Smallest input, config, or snippet that reliably triggers the bug.</li>
                      <li><strong>Binary bisection (<code className="mono">git bisect</code>):</strong> Testing the middle commit between known-good and known-bad to halve the suspect window every run.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Vocabulary (2/2)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.55 }}>
                      <li><strong>Delta debugging:</strong> Same halving idea applied to <em>inputs</em> (delete half of a crashing JSON file until only the triggering line remains).</li>
                      <li><strong>Flaky test:</strong> A check that sometimes passes and sometimes fails on identical code — poisons bisection unless repeated or stabilized!</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Change One Variable at a Time">
                  If you tweak three flags and rebuild simultaneously, even when the bug disappears you still cannot prove which change fixed it — or whether it merely went latent.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>Notice the dual power of bisection: it works on <strong>time</strong> (<code className="mono">git bisect</code> across commits), <strong>space</strong> (comment out half a pipeline or split a crashing input file), and <strong>systems</strong> (is the bad byte already wrong leaving the browser, at the proxy, or leaving the DB?).</p>
          ),
        },
        {
          id: 'pf8-loop-svg',
          title: 'The 5-Step Scientific Debugging Loop',
          subtitle: 'Every experiment must falsify half of the remaining possibilities',
          tag: 'Visual Mental Model',
          visual: <ScientificLoopSvg />,
          notes: (
            <div>
              <p>Walk the loop from left to right:</p>
              <ol>
                <li><strong>Reproduce:</strong> Automated failing command = instant feedback loop. No reproducer = blindfolded debugging.</li>
                <li><strong>Hypothesize:</strong> State one clear prediction (e.g. &ldquo;If the parser drops trailing bytes, adding a newline makes it pass&rdquo;).</li>
                <li><strong>Experiment:</strong> Bisect commits, inputs, or add a targeted breakpoint/log to prove or disprove that single claim.</li>
                <li><strong>Verify Fix:</strong> Never stop at &ldquo;it stopped crashing&rdquo; — explain the exact mechanism!</li>
                <li><strong>Guardrail:</strong> Commit a permanent regression test so that bug can never silently return.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'pf8-worked-bisect',
          title: 'Worked Example: Bisecting 12 Commits in 4 Steps',
          subtitle: 'Watching the suspect window collapse 12 → 6 → 3 → 2 → 1',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="git bisect Over Commits c1 (GOOD) .. c12 (BAD) — Hidden Culprit: c9"
              columns={['Bisection Field', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Start',
                  summary: 'c1 known good, c12 known bad. 11 unknown commits remain.',
                  status: 'normal',
                  state: { 'good (lo)': 'c1', 'bad (hi)': 'c12', 'midpoint': 'c6', 'remaining': '11 commits', 'result': 'init' },
                },
                {
                  label: 'Test c6',
                  summary: 'Test PASSES on c6 -> c1..c6 are innocent; culprit is in (c6, c12].',
                  status: 'ok',
                  state: { 'good (lo)': 'c6', 'bad (hi)': 'c12', 'midpoint': 'c9', 'remaining': '6 commits', 'result': 'GOOD' },
                },
                {
                  label: 'Test c9',
                  summary: 'Test FAILS on c9 -> culprit is in (c6, c9].',
                  status: 'fault',
                  state: { 'good (lo)': 'c6', 'bad (hi)': 'c9', 'midpoint': 'c7', 'remaining': '3 commits', 'result': 'BAD' },
                },
                {
                  label: 'Test c7',
                  summary: 'Test PASSES on c7 -> only c8 or c9 can be the culprit.',
                  status: 'ok',
                  state: { 'good (lo)': 'c7', 'bad (hi)': 'c9', 'midpoint': 'c8', 'remaining': '2 commits', 'result': 'GOOD' },
                },
                {
                  label: 'Test c8',
                  summary: 'Test PASSES on c8 -> window collapses! First bad commit is c9.',
                  status: 'ok',
                  state: { 'good (lo)': 'c8', 'bad (hi)': 'c9', 'midpoint': 'DONE', 'remaining': 'FOUND: c9', 'result': 'GOOD -> c9 BAD!' },
                },
              ]}
            />
          ),
          notes: (
            <p>Even better: <code className="mono">git bisect run ./repro.sh</code> automates the entire binary search hands-free while you grab coffee! Just make sure <code className="mono">repro.sh</code> exits <strong>125</strong> when a commit fails to compile so git skips unbuildable revisions cleanly.</p>
          ),
        },
        {
          id: 'pf8-check-bisect',
          title: 'Quick Check: Bisection Complexity',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="You have 1,024 commits between last month's passing release and today's failing main branch. Assuming a deterministic reproducer, how many tests does git bisect need in the worst case?"
              options={[
                { id: 'a', label: '512 tests (half the history)' },
                { id: 'b', label: '32 tests (square root of 1,024)' },
                { id: 'c', label: '1,023 tests (every commit once)' },
                { id: 'd', label: '10 tests (log₂(1,024) = 10)' },
              ]}
              correctId="d"
              explanation="Each binary bisection probe cuts the remaining commit window in half: 1024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1, requiring exactly 10 probes."
            />
          ),
          notes: (
            <p>That logarithmic payoff is staggering: doubling the repository history from 1,000 to 2,000 commits adds only <strong>one single extra test</strong>!</p>
          ),
        },
      ],
    },
    {
      id: 'breakpoints-and-backtraces',
      number: '8.1.2',
      title: 'Breakpoints, Watchpoints & Reading Backtraces',
      depth: 'mechanism',
      summary: 'How debuggers pause execution (int3 0xCC & hardware watchpoints), reading stack backtraces bottom-up, and core dumps with DWARF symbols.',
      terms: ['Breakpoint', 'Watchpoint', 'Backtrace', 'Core dump', 'DWARF symbols', 'int3 (0xCC)'],
      slides: [
        {
          id: 'pf8-dbg-code',
          title: 'Code Walkthrough: Inspecting a Crash Backtrace in gdb',
          subtitle: 'Always compile with debug symbols (-g) so addresses translate to real lines',
          tag: 'Debugger Trace',
          visual: (
            <CodeWalkthrough
              title="Reading a Production Core Dump Backtrace"
              filename="gdb_session.sh"
              language="bash"
              code={`# 1. Open binary + captured core dump (no live repro needed!)
gdb ./server core.4122

# 2. Print full stack backtrace from crash upward
(gdb) bt
#0  0x00401824 in strlen () from /lib/libc.so.6
#1  0x0040219c in format_user (u=0x7ffc10) at src/user.c:44
#2  0x00402810 in handle_req (req=0x602040) at src/http.c:119

# 3. Jump to YOUR frame (not libc!) and inspect locals
(gdb) frame 1
(gdb) print u->name
$1 = 0x0   # <-- NULL pointer passed to strlen()!

# 4. Catch silent memory corruption immediately:
(gdb) watch -l session->is_admin`}
              steps={[
                {
                  title: 'Post-Mortem Core Dump Inspection',
                  lines: [2],
                  tag: 'CORE',
                  explanation: 'A core dump freezes the exact process memory and CPU registers at the moment of SIGSEGV so you can debug a rare crash offline.',
                },
                {
                  title: 'Walk Up the Backtrace Past libc',
                  lines: [5, 6, 7, 8],
                  tag: 'BT',
                  explanation: 'Frame #0 is almost never the bug (here strlen just dereferenced NULL). Walk upward to the first frame in YOUR codebase (frame #1: src/user.c:44).',
                },
                {
                  title: 'Inspect Locals in Frame #1',
                  lines: [11, 12, 13],
                  tag: 'INSPECT',
                  explanation: 'u->name is 0x0 (NULL). Missing validation or uninitialized field upstream caused strlen(NULL) to segfault.',
                },
                {
                  title: 'Hardware Watchpoint for Mysterious Writes',
                  lines: [16],
                  tag: 'WATCH',
                  explanation: 'A software breakpoint pauses on an instruction (CPU executes patched 0xCC int3 byte). A hardware watchpoint pauses the instant ANY code modifies a specific memory address!',
                },
              ]}
            />
          ),
          notes: (
            <p><strong>Pro tip for release binaries:</strong> Keep debug symbols (<code className="mono">-g</code>) in a separate stripped debuginfo file (not shipped to tiny containers if you care about size) so you can still symbolize production stack traces and core dumps without guessing raw hex offsets.</p>
          ),
        },
        {
          id: 'pf8-check-watchpoint',
          title: 'Quick Check: Choosing the Right Debugger Primitive',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="A boolean field session->is_admin flips from 0 to 1 somewhere inside a 50,000-line program, and you have no idea which function writes to it. Which debugger feature catches the culprit instantly?"
              options={[
                { id: 'a', label: 'A software breakpoint on main()' },
                { id: 'b', label: 'A hardware data watchpoint on &session->is_admin' },
                { id: 'c', label: 'Stepping forward line-by-line with next' },
                { id: 'd', label: 'Recompiling with -O3 optimizations' },
              ]}
              correctId="b"
              explanation="A hardware data watchpoint uses CPU debug registers (x86 DR0–DR3) to halt execution the exact cycle any instruction writes to that memory address — immediately revealing the offending stack frame."
            />
          ),
          notes: (
            <p>Watchpoints are the fastest way to catch stray pointer writes, buffer overflows corrupting adjacent fields, and unexpected shared-state mutations.</p>
          ),
        },
      ],
    },
  ],
};
