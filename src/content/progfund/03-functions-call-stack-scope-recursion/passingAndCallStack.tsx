import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { CallStackClosureLab } from './labs/CallStackClosureLab';

function PassingSemanticsSvg() {
  return (
    <svg
      viewBox="0 0 780 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Memory diagram comparing Pass by Value, Pass by Reference, and Pass by Sharing across caller and callee stack frames and heap objects"
    >
      {/* By Value */}
      <rect x="16" y="16" width="238" height="172" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="135" y="38" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">Pass by Value (Copy)</text>
      <rect x="34" y="54" width="90" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="79" y="72" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">caller a</text>
      <text x="79" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[1, 2]</text>
      <rect x="146" y="54" width="90" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="191" y="72" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">callee x</text>
      <text x="191" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">[1, 2]</text>
      <text x="135" y="132" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Two separate copies.</text>
      <text x="135" y="150" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Mutate? Caller unchanged.</text>
      <text x="135" y="166" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Reassign? Caller unchanged.</text>

      {/* By Reference */}
      <rect x="271" y="16" width="238" height="172" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="390" y="38" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">Pass by Reference (Alias)</text>
      <rect x="304" y="54" width="172" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="390" y="72" textAnchor="middle" fontSize="9.2" fill="var(--warn)">caller a  ===  callee x</text>
      <text x="390" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">same memory slot</text>
      <text x="390" y="132" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">One slot, two names (C++ T&amp;).</text>
      <text x="390" y="150" textAnchor="middle" fontSize="9.2" fill="var(--warn)">Mutate? Caller SEES change.</text>
      <text x="390" y="166" textAnchor="middle" fontSize="9.2" fill="var(--warn)">Reassign? Caller REBOUND!</text>

      {/* By Sharing */}
      <rect x="526" y="16" width="238" height="172" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="645" y="38" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">Pass by Sharing (Py/JS/Java)</text>
      <rect x="546" y="50" width="84" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="588" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">a → 0xA1</text>
      <rect x="658" y="50" width="84" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="700" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">x → 0xA1</text>
      <rect x="586" y="92" width="118" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="645" y="110" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">heap 0xA1: [1, 2]</text>
      <text x="645" y="140" textAnchor="middle" fontSize="9.2" fill="var(--ok)">Mutate? Caller SEES change.</text>
      <text x="645" y="158" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Reassign? Caller UNCHANGED!</text>
    </svg>
  );
}

function StackFrameLayoutSvg() {
  return (
    <svg
      viewBox="0 0 780 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="x86-64 call stack frame layout showing parameters, return address, saved frame pointer RBP, local variables, and stack pointer RSP growing downward"
    >
      <text x="390" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Typical Call-Stack Frame (Growing Downward Toward Lower Addresses)
      </text>

      {[
        { y: 38, bg: 'var(--bg-subtle)', bd: 'var(--border-strong)', fg: 'var(--text)', label: 'Caller Frame (e.g. main)', note: 'High address (0x7fff_…_1040)' },
        { y: 74, bg: 'var(--accent-soft)', bd: 'var(--accent-border)', fg: 'var(--accent)', label: 'Return Address (pushed by CALL)', note: 'Where CPU jumps on RET' },
        { y: 110, bg: 'var(--purple-soft)', bd: 'var(--purple-border)', fg: 'var(--purple)', label: 'Saved Caller RBP (Frame Pointer)', note: '← RBP points here' },
        { y: 146, bg: 'var(--ok-soft)', bd: 'var(--ok-border)', fg: 'var(--ok)', label: 'Callee Local Variables & Saved Regs', note: 'int tmp; char buf[32];' },
        { y: 182, bg: 'var(--danger-soft)', bd: 'var(--danger-border)', fg: 'var(--danger)', label: 'Red Zone / Next Frame Space (unallocated)', note: '← RSP points at top of used stack' },
      ].map((r) => (
        <g key={r.label}>
          <rect x="130" y={r.y} width="350" height="30" rx="5" fill={r.bg} stroke={r.bd} strokeWidth="1.4" />
          <text x="305" y={r.y + 19} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={r.fg}>{r.label}</text>
          <text x="498" y={r.y + 19} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">{r.note}</text>
        </g>
      ))}
      <line x1="92" y1="44" x2="92" y2="206" stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="86,198 98,198 92,210" fill="var(--accent)" />
      <text x="80" y="130" textAnchor="end" fontSize="9.6" fontWeight="700" fill="var(--accent)">grows</text>
      <text x="80" y="143" textAnchor="end" fontSize="9.6" fontWeight="700" fill="var(--accent)">down</text>
    </svg>
  );
}

export const passingAndCallStackTopic: Topic = {
  id: 'passing-and-call-stack',
  number: '3.1',
  title: 'Parameter Passing, Call-Stack Frames & Stack Overflow',
  summary:
    'Settle the pass-by-value vs. reference vs. sharing debate permanently, trace real stack-frame lifecycles, and understand guard pages and stack-overflow limits.',
  status: 'ready',
  sections: [
    {
      id: 'evaluation-strategies',
      number: '3.1.1',
      title: 'Functions, Parameters & Evaluation Strategies',
      depth: 'concept',
      summary: 'Why assigning x = [9] inside Python or JavaScript does nothing to the caller, while x.push(9) mutates it immediately.',
      terms: ['pass by value', 'pass by reference', 'pass by sharing', 'aliasing'],
      slides: [
        {
          id: 'pf-3-1-1-primer',
          title: 'The Three Parameter-Passing Models Explained Visually',
          subtitle: 'Most confusion comes from conflating "mutating an object" with "rebinding a variable."',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Python, Java, and JS are strictly pass-by-value of object references ("call by sharing").',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PassingSemanticsSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="One-Line Litmus Test">
                  Try writing <code>swap(a, b)</code> as a plain function! If <code>swap</code> can swap the caller’s variables <code>a</code> and <code>b</code> directly (like C++ <code>void swap(int&amp; x, int&amp; y)</code>), the language has true <strong>pass-by-reference</strong>. Python, Java, JS, and Go cannot do that.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look closely at the third box (<strong>Pass by Sharing</strong>). When you pass a list <code>a</code> to a function in Python, Java, or JavaScript, the runtime copies the <em>pointer/reference</em> <code>0xA1</code> by value into parameter <code>x</code>. Therefore: mutating the object at <code>0xA1</code> (e.g., <code>x.append(99)</code>) is visible to the caller, while reassigning <code>x = [9]</code> only updates <code>x</code>’s private copy of the pointer — leaving caller <code>a</code> untouched!
            </p>
          ),
        },
        {
          id: 'pf-3-1-1-check',
          title: 'Quick Check: Pass by Sharing Behavior',
          subtitle: 'Predict the output without guessing.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="In Python: def f(xs): xs.append(3); xs = [99] — After running data = [1, 2]; f(data), what is data?"
              options={[
                { id: 'a', label: '[1, 2]' },
                { id: 'b', label: '[99]' },
                { id: 'c', label: '[1, 2, 99]' },
                { id: 'd', label: '[1, 2, 3]' },
              ]}
              correctId="d"
              explanation="xs.append(3) mutates the shared list object referenced by both data and xs, turning it into [1, 2, 3]. Reassigning xs = [99] only rebinds the local name xs; data still points to [1, 2, 3]."
            />
          ),
          notes: (
            <p>
              Remember the two-step distinction: <code>.append()</code> changes the <em>object</em>; <code>=</code> changes the <em>variable binding</em>. That clears up 95% of beginner bugs in Python, Java, and JS!
            </p>
          ),
        },
      ],
    },
    {
      id: 'call-stack-lifecycle',
      number: '3.1.2',
      title: 'Call-Stack Frame Lifecycle & ABI Mechanics',
      depth: 'mechanism',
      summary: 'How the CPU pushes return addresses, allocates locals in O(1), and unwinds frames cleanly in LIFO order.',
      terms: ['stack frame', 'activation record', 'SP', 'FP', 'return address', 'LIFO'],
      slides: [
        {
          id: 'pf-3-1-2-layout',
          title: 'Anatomy of a Call-Stack Frame (Activation Record)',
          subtitle: 'Allocating local variables is a single CPU subtraction: SUB RSP, 64.',
          tag: 'Visual Diagram',
          takeaway: 'Every function call pushes a LIFO frame; returning pops it instantaneously — no GC needed.',
          visual: <StackFrameLayoutSvg />,
          notes: (
            <p>
              Each thread gets one contiguous region of virtual memory called its <strong>call stack</strong>. Because function calls are strictly Last-In, First-Out (LIFO), allocating locals never searches a free list — the CPU just decrements the stack pointer <code>RSP</code> (since x86-64/ARM64 stacks grow downward). When the function executes <code>RET</code>, it pops the saved return address into the instruction pointer and resumes right after the caller’s <code>CALL</code> instruction.
            </p>
          ),
        },
        {
          id: 'pf-3-1-2-seq',
          title: 'Sequence: Calling main() → foo() → bar() → Return',
          subtitle: 'Step through how control and return values move across stack frames.',
          tag: 'Sequence Diagram',
          visual: (
            <SequenceDiagram
              title="LIFO Call & Return Handshake"
              actors={[
                { id: 'main', label: 'main()', sublabel: 'Frame #1' },
                { id: 'foo', label: 'foo(5)', sublabel: 'Frame #2' },
                { id: 'bar', label: 'bar(10)', sublabel: 'Frame #3' },
              ]}
              steps={[
                { from: 'main', to: 'foo', label: 'CALL foo(5)', detail: 'Arg in RDI, pushes return addr main+0x18', cost: '~2 ns' },
                { from: 'foo', to: 'bar', label: 'CALL bar(10)', detail: 'Allocates local tmp, pushes return addr foo+0x22', cost: '~2 ns' },
                { from: 'bar', to: 'foo', label: 'RET 20', detail: 'Places 20 in RAX, pops bar frame', kind: 'return', cost: '~2 ns' },
                { from: 'foo', to: 'main', label: 'RET 25', detail: 'Adds 5, places 25 in RAX, pops foo frame', kind: 'return', cost: '~2 ns' },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how tiny the cost is: on modern x86-64/ARM64 ABIs, the first 6–8 integer arguments pass straight through CPU registers (<code>RDI, RSI, RDX…</code>), and return addresses are predicted by a dedicated hardware Return Stack Buffer (RSB) in just a couple of cycles.
            </p>
          ),
        },
        {
          id: 'pf-3-1-2-state',
          title: 'Register Trace: Stack Pointer Across Call & Return',
          subtitle: 'Watch SP and frame depth move symmetrically.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="SP / FP Transitions (64-byte frames)"
              columns={['Register / State', 'Value', 'Transition']}
              steps={[
                { label: 'In main()', summary: 'Before calling helper()', status: 'normal', state: { RSP: '0x7000', RBP: '0x7040', Depth: '1' } },
                { label: 'Prologue', summary: 'CALL pushed 8B retAddr; prologue saved RBP & locals', status: 'normal', state: { RSP: '0x6FB8', RBP: '0x6FF0', Depth: '2' } },
                { label: 'Epilogue', summary: 'LEAVE + RET restores main RBP & RSP exactly', status: 'ok', state: { RSP: '0x7000', RBP: '0x7040', Depth: '1' } },
              ]}
            />
          ),
          notes: (
            <p>
              That exact symmetry — <code>RSP = 0x7000</code> before call, <code>RSP = 0x7000</code> after return — is why stack memory never fragments! However, any pointer to a stack-local variable becomes a <strong>dangling pointer</strong> the instant the epilogue runs.
            </p>
          ),
        },
      ],
    },
    {
      id: 'stack-overflow-limits',
      number: '3.1.3',
      title: 'Stack Overflow, Guard Pages & Platform Limits',
      depth: 'internals',
      summary: 'Why stacks are finite, how OS guard pages catch overflow cleanly, and how giant local arrays trigger sudden crashes.',
      terms: ['stack overflow', 'guard page', 'SIGSEGV', 'recursion limit', 'stack clash'],
      slides: [
        {
          id: 'pf-3-1-3-limits',
          title: 'Typical Stack Size Limits Across Runtimes',
          subtitle: 'Stacks are much smaller than the heap — deep recursion or huge stack buffers run out fast.',
          tag: 'Comparison',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <p className="panel-box-title">Default Stack Sizes &amp; Behavior</p>
                <div className="kv-list">
                  <div className="kv-row"><strong>Linux main thread</strong><span className="mono">8 MiB (ulimit -s) → SIGSEGV on overflow</span></div>
                  <div className="kv-row"><strong>Windows thread</strong><span className="mono">1 MiB default reserve</span></div>
                  <div className="kv-row"><strong>Java JVM thread</strong><span className="mono">1 MiB (-Xss) → StackOverflowError</span></div>
                  <div className="kv-row"><strong>Python recursion</strong><span className="mono">~1,000 frames (sys.getrecursionlimit) → RecursionError</span></div>
                  <div className="kv-row"><strong>Go goroutine</strong><span className="mono">Starts at 2 KiB, dynamically grows up to 1 GiB!</span></div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Hidden Stack-Overflow Cause: Huge Local Arrays">
                  Allocating <code>uint8_t buf[2 * 1024 * 1024];</code> on the stack in a worker thread with a 1 MiB stack overflows instantly on function call #1 — even with zero recursion! Put large buffers on the heap (<code>malloc</code> / <code>Vec</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Operating systems place an unmapped <strong>guard page</strong> (<code>PROT_NONE</code>) directly below each thread stack. When your code overflows by a few bytes, touching that page raises a hardware page fault translated into <code>SIGSEGV</code> (or a managed exception). If a giant local array jumps completely <em>over</em> the guard page into heap memory, that attack is called a <strong>stack clash</strong> — mitigated by modern compilers emitting stack-probe loops per 4 KiB page.
            </p>
          ),
        },
        {
          id: 'pf-3-1-3-code',
          title: 'Two Classic Stack-Overflow Triggers (C)',
          subtitle: 'Spot both unbounded recursion and frame-size amplification.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Missing Base Case & Giant Local Buffer (C)"
              filename="stack_boom.c"
              language="c"
              code={`// Trigger 1: Missing or unreachable base case
int bad_depth(int n) {
    if (n == 0) return 0;      // Never reached if n starts at -1!
    return 1 + bad_depth(n - 1);
}

// Trigger 2: Giant stack frame amplifies recursion 64,000x
void process_node(Node *node) {
    char scratch[65536];       // 64 KiB PER FRAME -> crashes at depth ~128!
    (void)scratch;
    if (node->next) process_node(node->next);
}`}
              steps={[
                {
                  title: 'Check inequality, not equality',
                  lines: [2, 3, 4],
                  explanation: 'Using n <= 0 instead of n == 0 prevents negative inputs from recursing through billions of frames until SIGSEGV.',
                  tag: 'Guard',
                },
                {
                  title: 'Frame bloat kills recursion depth',
                  lines: [8, 9, 11],
                  explanation: 'With an 8 MiB stack and 64 KiB locals per call, only 128 linked-list nodes crash the thread. Move scratch buffers to the heap or iterate!',
                  tag: 'Frame Size',
                },
              ]}
            />
          ),
          notes: (
            <p>
              In production systems, parsing untrusted nested JSON, ASTs, or XML with naive recursion is a trivial Denial-of-Service vector: a 5,000-deep <code>[[[[...]]]]</code> payload crashes the server thread immediately. Enforce explicit depth limits or rewrite traversal using an explicit heap stack!
            </p>
          ),
        },
      ],
    },
    {
      id: 'stack-lab-section',
      number: '3.1.4',
      title: 'Interactive Lab: Call Stack, Passing & Closures',
      depth: 'sota',
      summary: 'Watch stack frames push/pop, trigger a guard-page overflow, compare passing modes, and invoke loop closures live.',
      terms: ['interactive lab', 'call stack', 'closure'],
      slides: [
        {
          id: 'pf-3-1-4-lab',
          title: 'Interactive Lab: Call Stack, Passing Semantics & Closures',
          subtitle: 'Switch across all three tabs to build visceral intuition for runtime memory.',
          tag: 'Interactive Lab',
          visual: <CallStackClosureLab />,
          notes: (
            <p>
              Try hitting <strong>Play</strong> on <code>fact(4)</code> first, then switch to <strong>Stack Overflow</strong> to watch the guard page catch frame #7. Next, jump to Tab 2 and compare <code>xs.push(99)</code> vs <code>xs = [9]</code> under <strong>Pass by Sharing</strong>. Finally, try Tab 3 before moving to Topic 3.2!
            </p>
          ),
        },
      ],
    },
  ],
};
