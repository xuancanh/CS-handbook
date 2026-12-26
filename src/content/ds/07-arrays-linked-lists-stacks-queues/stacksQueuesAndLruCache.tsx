import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { LinearStructuresLruLab } from './labs/LinearStructuresLruLab';

function CallStackAndRpnSvg() {
  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Hardware LIFO Call Stack frames with Stack Pointer and Frame Pointer alongside Reverse Polish Notation operand stack evaluation"
    >
      {/* Left: Hardware Call Stack */}
      <rect x="12" y="8" width="400" height="206" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="26" y="29" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Hardware Call Stack (Last-In, First-Out · Grows Downward)
      </text>
      <text x="26" y="45" fontSize="9.6" fill="var(--text-muted)">
        Each call pushes Return Address, saved Frame Pointer (FP), &amp; locals
      </text>

      {[
        { title: 'main() Frame', detail: 'locals: x=3, y=4 · high addr 0x7FFF00', tone: 'normal' as const },
        { title: 'parse() Frame', detail: 'ret -> main+0x18 · saved FP · tok="+"', tone: 'teal' as const },
        { title: 'eval() Frame (Active)', detail: 'ret -> parse+0x2C · Stack Pointer (SP)', tone: 'ok' as const },
      ].map((f, idx) => {
        const y = 58 + idx * 48;
        const fill =
          f.tone === 'ok'
            ? 'var(--ok-soft)'
            : f.tone === 'teal'
            ? 'var(--teal-soft)'
            : 'var(--bg-subtle)';
        const stroke =
          f.tone === 'ok'
            ? 'var(--ok)'
            : f.tone === 'teal'
            ? 'var(--teal)'
            : 'var(--border-strong)';
        return (
          <g key={f.title}>
            <rect x="28" y={y} width="322" height="40" rx="6" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x="40" y={y + 16} fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {f.title}
            </text>
            <text x="40" y={y + 32} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {f.detail}
            </text>
          </g>
        );
      })}
      <text x="360" y="178" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        &lt;- SP
      </text>

      {/* Right: RPN Evaluation */}
      <rect x="428" y="8" width="400" height="206" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="442" y="29" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Reverse Polish Notation (RPN): &quot;3 4 + 2 *&quot;
      </text>
      <text x="442" y="45" fontSize="9.6" fill="var(--text-muted)">
        Parenthesis-free evaluation: operands push, operators pop 2 &amp; push 1
      </text>

      {[
        { step: '1. Token "3", "4"', stack: '[ 3, 4 ]', note: 'Push operands' },
        { step: '2. Operator "+"', stack: '[ 7 ]', note: 'Pop 4, 3 -> push 3+4=7' },
        { step: '3. Token "2"', stack: '[ 7, 2 ]', note: 'Push operand 2' },
        { step: '4. Operator "*"', stack: '[ 14 ]', note: 'Pop 2, 7 -> push 7*2=14' },
      ].map((row, idx) => {
        const y = 58 + idx * 38;
        const isFinal = idx === 3;
        return (
          <g key={row.step}>
            <rect
              x="442"
              y={y}
              width="372"
              height="31"
              rx="6"
              fill={isFinal ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isFinal ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth="1.3"
            />
            <text x="454" y={y + 19} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.step}
            </text>
            <text x="615" y={y + 19} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {row.stack}
            </text>
            <text x="802" y={y + 19} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {row.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CircularRingQueueSvg() {
  const slots = [
    { idx: 0, val: 'E', role: 'tail-1', tone: 'ok' as const },
    { idx: 1, val: '-', role: 'tail (next write)', tone: 'accent' as const },
    { idx: 2, val: '-', role: 'free', tone: 'empty' as const },
    { idx: 3, val: '-', role: 'free', tone: 'empty' as const },
    { idx: 4, val: 'A', role: 'head (front)', tone: 'warn' as const },
    { idx: 5, val: 'B', role: 'used', tone: 'ok' as const },
    { idx: 6, val: 'C', role: 'used', tone: 'ok' as const },
    { idx: 7, val: 'D', role: 'wraps to 0 ->', tone: 'ok' as const },
  ];
  return (
    <svg
      viewBox="0 0 840 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Circular array queue of capacity 8 showing head at index 4 and tail wrapping past index 7 to index 1 via bitmask & 7"
    >
      <rect x="12" y="8" width="816" height="194" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Circular Array Ring Buffer (cap = 8 = 2³, mask = 7): head = 4, tail = 1, size = 5 [A, B, C, D, E]
      </text>
      <text x="814" y="29" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Wrap: (idx + 1) &amp; 7 (0 shifts!)
      </text>

      {slots.map((s) => {
        const x = 28 + s.idx * 99;
        const fill =
          s.tone === 'warn'
            ? 'var(--warn-soft)'
            : s.tone === 'accent'
            ? 'var(--accent-soft)'
            : s.tone === 'ok'
            ? 'var(--ok-soft)'
            : 'var(--bg-subtle)';
        const stroke =
          s.tone === 'warn'
            ? 'var(--warn)'
            : s.tone === 'accent'
            ? 'var(--accent)'
            : s.tone === 'ok'
            ? 'var(--ok)'
            : 'var(--border-strong)';
        return (
          <g key={`ring-${s.idx}`}>
            <text x={x + 44} y="56" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              slot[{s.idx}]
            </text>
            <rect x={x} y="64" width="88" height="44" rx="6" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x={x + 44} y="91" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {s.val}
            </text>
            <text x={x + 44} y="126" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {s.role}
            </text>
          </g>
        );
      })}

      <rect x="26" y="142" width="788" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="161" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        push_back(X): buf[tail] = X; tail = (tail + 1) &amp; mask;  |  pop_front(): v = buf[head]; head = (head + 1) &amp; mask;
      </text>
      <text x="420" y="179" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        push_front(Y): head = (head - 1) &amp; mask; buf[head] = Y;  |  cap = 2^p =&gt; mask = cap - 1
      </text>
    </svg>
  );
}

const MONO_STACK_CODE = `def next_greater_elements(nums: list[int]) -> list[int]:
    n = len(nums)
    ans = [-1] * n
    stack = []  # stores indices i with nums[stack[0]] >= nums[stack[1]] >= ...

    for i, val in enumerate(nums):
        # Pop every unresolved index strictly smaller than val
        while stack and nums[stack[-1]] < val:
            idx = stack.pop()
            ans[idx] = val
        stack.append(i)

    return ans`;

const MONO_STACK_STEPS = [
  {
    title: 'Initialize Result & Decreasing Index Stack',
    lines: [1, 2, 3, 4],
    tag: 'Setup',
    explanation:
      'Store indices (not raw values!) in stack so we can write ans[idx] directly in O(1), handle duplicate values cleanly, and compute distances like (i - idx) when needed.',
  },
  {
    title: 'Cascade Resolution on Larger Arrival',
    lines: [6, 7, 8, 9, 10],
    tag: 'Monotonic Invariant',
    explanation:
      'While stack top index has value < val, val is guaranteed to be the FIRST element to its right that exceeds it—so we pop idx and record ans[idx] = val.',
  },
  {
    title: 'Push Current Index & Unresolved Tail',
    lines: [11, 13],
    tag: 'Amortized O(1)',
    explanation:
      'Push i onto stack, restoring the monotonic non-increasing invariant. Any index still left on stack at loop end has no greater element to its right and keeps ans[idx] = -1.',
  },
];

const SLIDING_WINDOW_TRACE = [
  {
    label: 'i=0 (val=8)',
    summary: 'Deque empty -> push index 0. Window not yet size k=3.',
    status: 'normal' as const,
    state: {
      'Window [i-2..i]': '[8]',
      'Deque Indices (front->back)': '[0 (8)]',
      'Front Expiration': 'none',
      'Back Pops': '0',
      'Window Max': 'pending (i < 2)',
    },
  },
  {
    label: 'i=1 (val=3)',
    summary: '3 <= 8 -> monotonic decreasing invariant holds; push index 1.',
    status: 'normal' as const,
    state: {
      'Window [i-2..i]': '[8, 3]',
      'Deque Indices (front->back)': '[0 (8), 1 (3)]',
      'Front Expiration': 'none',
      'Back Pops': '0',
      'Window Max': 'pending (i < 2)',
    },
  },
  {
    label: 'i=2 (val=5)',
    summary: '5 > 3 so index 1 can never win again -> pop_back(1), push 2. First full window max = A[0] = 8.',
    status: 'ok' as const,
    state: {
      'Window [i-2..i]': '[8, 3, 5]',
      'Deque Indices (front->back)': '[0 (8), 2 (5)]',
      'Front Expiration': 'none',
      'Back Pops': '1 (popped idx 1: val 3)',
      'Window Max': '8  (A[dq[0]])',
    },
  },
  {
    label: 'i=3 (val=2)',
    summary: 'Window starts at 3 - 3 + 1 = 1! Front index 0 < 1 expired -> pop_front(0). Push 3 (2 <= 5). Max = A[2] = 5.',
    status: 'fault' as const,
    state: {
      'Window [i-2..i]': '[3, 5, 2]',
      'Deque Indices (front->back)': '[2 (5), 3 (2)]',
      'Front Expiration': 'pop_front(0) — 8 left window!',
      'Back Pops': '0',
      'Window Max': '5  (A[dq[0]])',
    },
  },
  {
    label: 'i=4 (val=9)',
    summary: '9 >= 2 and 9 >= 5 -> pop_back(3), pop_back(2), push 4. Max = A[4] = 9.',
    status: 'ok' as const,
    state: {
      'Window [i-2..i]': '[5, 2, 9]',
      'Deque Indices (front->back)': '[4 (9)]',
      'Front Expiration': 'none',
      'Back Pops': '2 (popped idx 3, idx 2)',
      'Window Max': '9  (A[dq[0]])',
    },
  },
];

const LRU_CACHE_CODE = `class Node:
    def __init__(self, key: int = 0, val: int = 0):
        self.key, self.val = key, val
        self.prev: Node | None = None
        self.next: Node | None = None

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.map: dict[int, Node] = {}
        self.head, self.tail = Node(), Node()  # dummy sentinels
        self.head.next, self.tail.prev = self.tail, self.head

    def _unlink(self, node: Node) -> None:
        node.prev.next = node.next
        node.next.prev = node.prev

    def _push_front(self, node: Node) -> None:
        node.prev, node.next = self.head, self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        if key not in self.map:
            return -1
        node = self.map[key]
        self._unlink(node)       # O(1) detach from current slot
        self._push_front(node)   # O(1) promote to MRU (head.next)
        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.map:
            node = self.map[key]
            node.val = value
            self._unlink(node)
            self._push_front(node)
            return
        if len(self.map) == self.cap:
            victim = self.tail.prev  # O(1) LRU victim
            self._unlink(victim)
            del self.map[victim.key] # requires storing key inside Node!
        fresh = Node(key, value)
        self.map[key] = fresh
        self._push_front(fresh)`;

const LRU_CODE_STEPS = [
  {
    title: 'Sentinel Anchors + HashMap Index',
    lines: [8, 9, 10, 11, 12],
    tag: 'Invariant',
    explanation:
      'self.map maps each key to its exact DLL Node reference. Permanent dummy head and tail sentinels keep head.next (MRU) and tail.prev (LRU) non-null for every capacity >= 1.',
  },
  {
    title: 'O(1) Unlink & Front Splice Helpers',
    lines: [14, 15, 16, 18, 19, 20, 21],
    tag: '0 Null Checks',
    explanation:
      '_unlink detaches any real node in 2 writes; _push_front inserts immediately after self.head in 4 writes. Neither helper inspects size or checks for None.',
  },
  {
    title: 'get(key): Lookup + Promote to MRU',
    lines: [23, 24, 25, 26, 27, 28, 29],
    tag: 'O(1) Read',
    explanation:
      'Hash lookup finds the node in O(1); _unlink + _push_front moves it to head.next without changing self.map[key] because the Node object never moves in memory.',
  },
  {
    title: 'put(key, val): Update-Promote & Tail Eviction',
    lines: [31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44],
    tag: 'O(1) Write/Evict',
    explanation:
      'Crucial detail: updating an existing key MUST also promote it to head.next! On full-capacity insert, victim = self.tail.prev is unlinked and removed from self.map using victim.key (why Node stores key, not only val).',
  },
];

const LRU_STATE_STEPS = [
  {
    label: 'Init (cap=2)',
    summary: 'Dummy head and tail linked directly; HashMap empty.',
    status: 'normal' as const,
    state: {
      'DLL Order (MRU->LRU)': 'HEAD <-> TAIL',
      'HashMap Keys': '{}',
      'Last Op Cost': 'O(1) init',
    },
  },
  {
    label: 'put(1, 10)',
    summary: 'Insert key 1 at head.next.',
    status: 'ok' as const,
    state: {
      'DLL Order (MRU->LRU)': 'HEAD <-> [1:10] <-> TAIL',
      'HashMap Keys': '{ 1 -> node(1) }',
      'Last Op Cost': '1 map insert + 4 ptr writes',
    },
  },
  {
    label: 'put(2, 20)',
    summary: 'Insert key 2 at head.next; key 1 becomes tail.prev (LRU).',
    status: 'ok' as const,
    state: {
      'DLL Order (MRU->LRU)': 'HEAD <-> [2:20] <-> [1:10] <-> TAIL',
      'HashMap Keys': '{ 1 -> node(1), 2 -> node(2) }',
      'Last Op Cost': '1 map insert + 4 ptr writes',
    },
  },
  {
    label: 'get(1) -> 10',
    summary: 'Hit on key 1 promotes [1:10] to MRU; [2:20] shifts to LRU victim slot!',
    status: 'normal' as const,
    state: {
      'DLL Order (MRU->LRU)': 'HEAD <-> [1:10] <-> [2:20] <-> TAIL',
      'HashMap Keys': '{ 1 -> node(1), 2 -> node(2) }',
      'Last Op Cost': '1 map lookup + 6 ptr writes',
    },
  },
  {
    label: 'put(3, 30)',
    summary: 'Capacity full (2 == 2): evict tail.prev ([2:20]), delete map[2], splice [3:30] at head.next.',
    status: 'fault' as const,
    state: {
      'DLL Order (MRU->LRU)': 'HEAD <-> [3:30] <-> [1:10] <-> TAIL',
      'HashMap Keys': '{ 1 -> node(1), 3 -> node(3) }  (2 evicted!)',
      'Last Op Cost': '1 map erase + 1 map insert + 6 ptr writes',
    },
  },
  {
    label: 'put(1, 99)',
    summary: 'Key 1 exists: update val=99 in place and promote [1:99] ahead of [3:30].',
    status: 'ok' as const,
    state: {
      'DLL Order (MRU->LRU)': 'HEAD <-> [1:99] <-> [3:30] <-> TAIL',
      'HashMap Keys': '{ 1 -> node(1), 3 -> node(3) }',
      'Last Op Cost': '1 map lookup + 6 ptr writes',
    },
  },
];

export const stacksQueuesAndLruCacheTopic: Topic = {
  id: 'stacks-queues-and-lru-cache',
  number: '1.2',
  title: 'LIFO Stacks, FIFO Queues, Deques & The O(1) LRU Cache',
  summary:
    'LIFO stacks (call frames, RPN evaluation, O(n) monotonic NGE stacks), FIFO queues & circular array deques (sliding-window maximum), and combining HashMap + DLL into an O(1) LRU Cache alongside SOTA eviction.',
  status: 'ready',
  sections: [
    {
      id: 'lifo-stacks-and-monotonic',
      number: '1.2.1',
      title: 'LIFO Stacks: Call Frames, RPN & Monotonic Next-Greater-Element',
      depth: 'mechanism',
      summary:
        'Connect Last-In, First-Out (LIFO) discipline from hardware CPU call stacks and Reverse Polish Notation (RPN) calculators to O(n) amortized Monotonic Next-Greater-Element (NGE) stacks.',
      prerequisites: ['1.1.1 Static vs. Dynamic Contiguous Arrays'],
      terms: [
        'Last-In, First-Out (LIFO)',
        'Stack Frame',
        'Reverse Polish Notation (RPN)',
        'Monotonic Stack',
        'Next Greater Element (NGE)',
      ],
      slides: [
        {
          id: 'lifo-stack-call-frames-rpn',
          title: 'LIFO Discipline: Hardware Call Stacks & Reverse Polish Notation',
          subtitle: 'Last-In, First-Out (LIFO) restricts mutations to one end—giving O(1) push/pop for CPU execution frames and postfix parsers',
          tag: 'Concept · LIFO Discipline',
          fragments: 2,
          takeaway:
            'A Last-In, First-Out (LIFO) stack runs push/pop/peek in O(1) on a contiguous array tail, powering CPU call frames, bracket validation, and Reverse Polish Notation (RPN) evaluation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CallStackAndRpnSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. CPU Call Frames: Stack Pointer (SP) &amp; Frame Pointer (FP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every function call pushes a frame containing its return address, saved{' '}
                      <strong>Frame Pointer (FP)</strong>, and local variables, bumping the hardware{' '}
                      <strong>Stack Pointer (SP)</strong> in a single instruction (<code>sub rsp, N</code> on x86-64).
                      Infinite recursion exhausts the OS stack guard page (<code>SIGSEGV</code> stack overflow).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Reverse Polish Notation (RPN) &amp; Bracket Invariant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <strong>Reverse Polish Notation (RPN)</strong> (postfix expressions, JVM/WebAssembly operand
                      stacks), operators follow their operands, removing precedence ambiguity and parentheses. Similarly,
                      validating nested brackets <code>([&#123;&#125;])</code> pushes openers and enforces that every
                      closer matches the most recent unclosed opener at <code>stack[-1]</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why a contiguous dynamic array (<code>std::vector</code> / <code>Vec</code>) is almost always a
                better backing store for a stack than a linked list: all mutations happen at the array tail (no shifts!),
                so <code>push</code> and <code>pop</code> enjoy <code>O(1)</code> amortized time plus contiguous L1D
                cache locality.
              </p>
              <Callout kind="production" title="Converting Deep Recursion to an Explicit Heap Stack">
                Operating systems cap thread stacks (typically 8 MiB on Linux <code>ulimit -s</code>, 1–2 MiB on macOS,
                or 2 KiB initial goroutine stacks). Traversing a skewed million-node tree recursively overflows the
                hardware call stack—whereas an explicit heap-allocated <code>Vec</code> stack scales to gigabytes.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Computer Systems: A Programmer’s Perspective (3rd ed.)',
              authors: 'Bryant, R. E. & O’Hallaron, D. R.',
              venue: 'Pearson, Ch. 3.7 (Procedures & Stack Frames)',
              year: 2015,
            },
            {
              label: 'Algol 60 Translation: An Algol 60 Translator for the X1',
              authors: 'Dijkstra, E. W.',
              venue: 'Mathematisch Centrum, Amsterdam (Shunting-yard / RPN Stack)',
              year: 1961,
            },
          ],
        },
        {
          id: 'monotonic-stack-nge-amortized',
          title: 'Monotonic Stacks: Next Greater Element (NGE) in O(n) Amortized',
          subtitle: 'Maintaining a sorted suffix of unresolved indices resolves Next Greater Element (NGE) queries in a single linear pass',
          tag: 'Mechanism · Amortized O(n)',
          fragments: 0,
          takeaway:
            'Even with an inner while loop, a Monotonic Stack executes at most 2n push+pop operations across n elements because every index enters once and exits at most once.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Monotonic Decreasing Index Stack for Next Greater Element (NGE)"
                filename="next_greater.py"
                language="python"
                code={MONO_STACK_CODE}
                steps={MONO_STACK_STEPS}
              />
              <Derivation
                title="Aggregate & Potential Proof: Why the Nested while Loop Is O(n), Not O(n²)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Count Total Pushes Across All Iterations',
                    tex: '\\sum_{i=0}^{n-1} \\text{pushes}(i) = n',
                    note: 'The outer for-loop appends each index i exactly once.',
                  },
                  {
                    label: 'Bound Total Pops Using Element Lifetimes',
                    tex: '\\sum_{i=0}^{n-1} \\text{pops}(i) \\le \\sum_{i=0}^{n-1} \\text{pushes}(i) = n',
                    note: 'An index can only be popped if it is on the stack, and once popped it is never re-pushed!',
                  },
                  {
                    label: 'Total Work & Amortized Cost per Element',
                    tex: 'T(n) = \\text{pushes} + \\text{pops} \\le 2n \\implies \\frac{T(n)}{n} \\le 2 = O(1)\\text{ amortized}',
                    note: 'One large arrival can trigger Θ(n) pops in a single step, but total work across the array is strictly linear.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>monotonic stack</strong> generalizes directly to three foundational problems:
              </p>
              <ul>
                <li>
                  <strong>Next Greater / Smaller Element (NGE / NSE):</strong> Stock span, daily warmer temperatures,
                  compiler register liveness intervals.
                </li>
                <li>
                  <strong>Largest Rectangle in Histogram:</strong> Maintaining a strictly increasing height stack
                  computes each bar’s maximal left and right span in <code>O(n)</code> total time.
                </li>
                <li>
                  <strong>1-Pass Trapping Rain Water:</strong> A decreasing stack accumulates horizontal water layers as
                  higher right walls pop shorter basins.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press, Ch. 16.1 (Aggregate Method for Stack Operations)',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-monotonic-stack-complexity',
          title: 'Diagnostic Check: Monotonic Stack Lifetime & Complexity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Because each index is pushed once and popped at most once, total stack operations across n elements are bounded by 2n (O(n) total), and storing indices handles duplicates and spans.',
          visual: (
            <CheckQuestion
              scenario="An engineer writes next_greater_elements(nums) with a for loop over n = 100,000 prices and an inner while (stack && nums[stack[-1]] < nums[i]) stack.pop(). In a benchmark, the 99,999th element pops 99,998 items in one step."
              prompt="Why is the worst-case total runtime of next_greater_elements across ALL n elements still O(n) rather than O(n²)—and why must the stack store indices rather than raw values?"
              options={[
                {
                  id: 'a',
                  label: 'Inner while runs O(log n) steps via binary search; indices avoid integer overflow',
                  detail: 'Monotonic order lets pop() skip half the stack on each arrival.',
                },
                {
                  id: 'b',
                  label: 'Total pops stay <= n/2; values cannot be popped twice once sorted',
                  detail: 'Storing indices is optional unless prices exceed 64-bit integers.',
                },
                {
                  id: 'c',
                  label: 'Worst-case total runtime actually IS O(n²) when input is strictly increasing',
                  detail: 'Every iteration must re-scan all earlier elements before pushing.',
                },
                {
                  id: 'd',
                  label: 'Every index is pushed once and popped at most once (<= 2n ops total); indices identify exact positions for duplicates & ans[idx]',
                  detail: 'A single Θ(n) cascade leaves the stack nearly empty, so future pops cannot repeat.',
                },
              ]}
              correctId="d"
              explanation="Each index i ∈ [0, n) enters the stack once and leaves at most once—never re-entering. Thus total pushes + pops <= 2n, proving O(n) total time (even though one step can pop Θ(n) items). Storing indices rather than raw values lets us assign ans[idx] in O(1), distinguish duplicate values, and compute distances like (i - idx)."
            />
          ),
          notes: (
            <p>
              Note that a strictly increasing input triggers 1 pop per step (total <code>n - 1</code> pops), while a
              strictly decreasing input followed by one maximum triggers 0 pops until the final <code>n - 1</code>{' '}
              cascade—both stay strictly under <code>2n</code> operations!
            </p>
          ),
        },
      ],
    },
    {
      id: 'fifo-queues-and-circular-deques',
      number: '1.2.2',
      title: 'FIFO Queues, Circular Array Deques & Sliding-Window Maximum',
      depth: 'internals',
      summary:
        'Contrast naive O(n) front-shift queues against power-of-two Circular Array Deques and two-stack queues, then apply monotonic deques to O(n) Sliding-Window Maximum.',
      prerequisites: ['1.2.1 LIFO Stacks: Call Frames, RPN & Monotonic Next-Greater-Element'],
      terms: [
        'First-In, First-Out (FIFO)',
        'Double-Ended Queue (Deque)',
        'Circular Array Ring Buffer',
        'Monotonic Deque',
        'Sliding-Window Maximum',
      ],
      slides: [
        {
          id: 'fifo-queue-and-circular-ring',
          title: 'FIFO Queues & Circular Array Deques (Avoiding O(n) Front Shifts)',
          subtitle: 'First-In, First-Out (FIFO) queues and Double-Ended Queues (Deques) achieve O(1) end mutations by wrapping head/tail around a ring',
          tag: 'Internals · Ring & Segmented Deque',
          fragments: 2,
          takeaway:
            'Never implement a FIFO queue with array.shift() (O(n) per dequeue -> O(n²) BFS); wrap head and tail modulo a power-of-two ring buffer for O(1) push/pop at both ends.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CircularRingQueueSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. The O(n²) Front-Shift Trap vs. Two-Stack Queue
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Calling Python <code>list.pop(0)</code> or JS <code>arr.shift()</code> copies all remaining{' '}
                      <code>n - 1</code> elements on every dequeue—turning a 100k-node Breadth-First Search (BFS) into 5
                      billion shifts! Alternatively, a <strong>Two-Stack Queue</strong> pushes onto <code>in_stack</code>{' '}
                      and lazily reverses into <code>out_stack</code> when empty (amortized <code>O(1)</code>), though a
                      ring deque gives true <code>O(1)</code> without reversal bursts.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Rust VecDeque Ring vs. C++ std::deque Chunks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Rust <code>VecDeque</code> / Python <code>collections.deque</code>:</strong>{' '}
                      <code>VecDeque</code> uses a contiguous power-of-two circular buffer (<code>&amp; (cap - 1)</code>),
                      doubling and unwrapping only on overflow; Python <code>deque</code> uses a DLL of 64-element
                      blocks. <strong>C++ <code>std::deque</code></strong> uses a map of fixed-size chunks (e.g., 512 B
                      in libstdc++), sacrificing 1 extra pointer dereference to keep existing element pointers stable on
                      push/pop!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle full-vs-empty ambiguity in fixed-capacity circular rings: if <code>head == tail</code>{' '}
                means &quot;empty&quot;, then filling all <code>cap</code> slots would also wrap <code>tail</code> back
                to <code>head</code>! Production ring buffers solve this cleanly in one of two ways:
              </p>
              <ul>
                <li>
                  <strong>Track <code>len</code> (or <code>head_seq, tail_seq</code> monotonic counters):</strong>{' '}
                  <code>size = tail_seq - head_seq</code> distinguishes empty (<code>0</code>) from full (
                  <code>cap</code>), indexing via <code>seq &amp; (cap - 1)</code>. (Previewed in Chapter 2 for
                  lock-free Single-Producer Single-Consumer rings!)
                </li>
                <li>
                  <strong>Reserve 1 sentinel slot:</strong> Empty iff <code>head == tail</code>; full iff{' '}
                  <code>((tail + 1) &amp; mask) == head</code> (holds at most <code>cap - 1</code> items).
                </li>
              </ul>
              <Callout kind="invariant" title="Power-of-Two Wrap Arithmetic">
                For any <code>cap = 2^k</code>, <code>(idx - 1) &amp; (cap - 1)</code> wraps <code>0</code> cleanly to{' '}
                <code>cap - 1</code> in unsigned arithmetic—whereas C/C++ signed modulo <code>(-1) % cap</code> yields{' '}
                <code>-1</code> and causes an out-of-bounds read!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Art of Computer Programming, Vol. 1 (3rd ed.)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley, Sec. 2.2.1–2.2.2 (Queues, Deques & Circular Lists)',
              year: 1997,
            },
            {
              label: 'Introduction to Algorithms (4th ed.)',
              authors: 'Cormen, T. H. et al.',
              venue: 'MIT Press, Ch. 10.1 (Queues)',
              year: 2022,
            },
          ],
        },
        {
          id: 'monotonic-deque-sliding-window',
          title: 'Monotonic Deques: O(n) Sliding-Window Maximum',
          subtitle: 'Combining front expiration (pop_front) with back dominance pruning (pop_back) solves all n - k + 1 windows in linear time',
          tag: 'Mechanism · Sliding Window',
          fragments: 2,
          takeaway:
            'A Monotonic Decreasing Deque keeps only indices that are both inside the [i - k + 1, i] window and not dominated by a newer larger element—answering every window maximum in O(1) amortized.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Worked Trace: Sliding-Window Maximum on A = [8, 3, 5, 2, 9], k = 3"
                columns={['Invariant / Metric', 'Current Value', 'Transition']}
                steps={SLIDING_WINDOW_TRACE}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why Front Needs pop_front() (Stack Alone Fails!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A monotonic stack can prune dominated smaller elements at the back, but it cannot evict{' '}
                      <code>8</code> at index <code>0</code> once the window slides past index <code>0</code> at{' '}
                      <code>i = 3</code>. Only a Double-Ended Queue (Deque) gives <code>O(1)</code> eviction at{' '}
                      <em>both</em> ends!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Back Pruning Beats a O(n log k) Heap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A lazy-deletion binary heap (Chapter 7) solves sliding-window maximum in{' '}
                      <code>O(n log k)</code>, whereas the monotonic deque pops each dominated element at most once from
                      the back and expired element at most once from the front—cutting total work to{' '}
                      <code>&le; 2n = O(n)</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the exact order of operations at each step <code>i</code>:
              </p>
              <ol>
                <li>
                  <strong>Expire front:</strong> <code>if dq and dq[0] &lt;= i - k: dq.popleft()</code>
                </li>
                <li>
                  <strong>Prune dominated back:</strong>{' '}
                  <code>while dq and nums[dq[-1]] &lt;= nums[i]: dq.pop()</code>
                </li>
                <li>
                  <strong>Push &amp; read max:</strong> <code>dq.append(i)</code>; if <code>i &gt;= k - 1</code>, emit{' '}
                  <code>nums[dq[0]]</code>.
                </li>
              </ol>
              <p>
                In real-time telemetry and trading systems, this exact pattern tracks rolling{' '}
                <code>k</code>-second peak latency, max bid/ask spikes, or bounded dynamic-programming transitions (
                <em>Monotonic Queue DP Optimization</em>) with zero logarithmic overhead.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lru-cache-and-sota-eviction',
      number: '1.2.3',
      title: 'O(1) LRU Cache Synthesis, Modern SOTA Eviction & Interactive Lab',
      depth: 'sota',
      summary:
        'Fuse HashMap + Sentinel Doubly Linked List into an O(1) Least Recently Used (LRU) cache, analyze Sleator–Tarjan competitiveness, explore 2024–2026 SOTA (W-TinyLFU & S3-FIFO), and experiment in the POE Lab.',
      prerequisites: [
        '1.1.2 Singly, Doubly & Circular Linked Lists with Dummy Sentinels',
        '1.2.2 FIFO Queues, Circular Array Deques & Sliding-Window Maximum',
      ],
      terms: [
        'Least Recently Used (LRU)',
        'Most Recently Used (MRU)',
        'Scan Pollution',
        'W-TinyLFU',
        'S3-FIFO',
      ],
      slides: [
        {
          id: 'lru-cache-architecture-and-code',
          title: 'Composite Architecture: HashMap + Sentinel DLL = O(1) LRU Cache',
          subtitle: 'Neither HashMap nor Doubly Linked List (DLL) solves Least Recently Used (LRU) alone—composing them gives O(1) lookup, Most Recently Used (MRU) promotion, and tail eviction',
          tag: 'Synthesis · Composite Data Structure',
          fragments: 0,
          takeaway:
            'HashMap<Key, Node*> locates any entry in O(1) while a sentinel Doubly Linked List maintains exact MRU-to-LRU recency with O(1) unlink and tail eviction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="O(1) Least Recently Used (LRU) Cache with Dummy Head/Tail Sentinels"
                filename="lru_cache.py"
                language="python"
                code={LRU_CACHE_CODE}
                steps={LRU_CODE_STEPS}
              />
              <Derivation
                title="Complexity & Sleator–Tarjan (1985) Competitive Ratio Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Per-Operation Time Complexity',
                    tex: 'T_{\\text{get}} = O(1)_{\\text{hash}} + 6\\text{ ptr writes} = O(1), \\quad T_{\\text{put}} = O(1)_{\\text{hash}} + \\le 10\\text{ ptr writes} = O(1)',
                    note: 'Expected O(1) hash lookup (Ch 3–4) paired with deterministic worst-case O(1) list rewiring.',
                  },
                  {
                    label: 'Why Node Must Store Both Key and Value',
                    tex: '\\text{evict}() \\implies \\text{victim} = \\text{tail.prev} \\implies \\text{del map}[\\text{victim.key}]',
                    note: 'Without victim.key stored inside the DLL node, deleting the evicted entry from the HashMap would require an O(n) scan!',
                  },
                  {
                    label: 'Sleator–Tarjan Online Competitiveness (k vs. h)',
                    tex: '\\text{Misses}_{\\text{LRU}}(k) \\le \\frac{k}{k - h + 1} \\cdot \\text{Misses}_{\\text{OPT}}(h) + \\text{const}',
                    note: 'An online LRU cache of size k incurs at most k/(k - h + 1) times the misses of an omniscient offline optimal cache of size h <= k.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Every data-structure composition relies on an <strong>interface bridge</strong>: here, the{' '}
                <code>HashMap</code> holds direct object references (or arena indices) to stable <code>DLL</code> nodes,
                while each <code>DLL</code> node holds its <code>key</code> back to delete from the <code>HashMap</code>{' '}
                upon eviction.
              </p>
              <Callout kind="invariant" title="Why Python OrderedDict / LinkedHashMap Exist">
                Java <code>LinkedHashMap(cap, 0.75f, true)</code> and Python <code>collections.OrderedDict</code>{' '}
                implement this exact <code>HashMap + DLL</code> hybrid natively in their standard libraries! Still,
                implementing it cleanly from scratch reveals why <code>victim.key</code>, <code>put()</code> promotion on
                overwrite, and sentinel initialization are non-negotiable invariants.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Amortized Efficiency of List Update and Paging Rules',
              authors: 'Sleator, D. D. & Tarjan, R. E.',
              venue: 'Communications of the ACM, 28(2), pp. 202–208',
              year: 1985,
              note: 'Proves the k/(k - h + 1) competitive ratio of LRU against offline OPT.',
            },
            {
              label: 'Introduction to Algorithms (4th ed.)',
              authors: 'Cormen, T. H. et al.',
              venue: 'MIT Press, Ch. 10–11 (Linked Lists & Hash Tables)',
              year: 2022,
            },
          ],
        },
        {
          id: 'lru-state-trace-and-failure-modes',
          title: 'LRU Trace, Sequential Scan Pollution & Multi-Core Lock Contention',
          subtitle: 'Why textbooks stop at HashMap + Doubly Linked List (DLL)—and where pure Least Recently Used (LRU) / Most Recently Used (MRU) tracking breaks in production',
          tag: 'Internals · Production Failure Modes',
          fragments: 2,
          takeaway:
            'Pure LRU suffers sequential scan pollution, global mutex contention on every read hit, and ~64–80 B/item metadata bloat—motivating approximated LRU and multi-queue policies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Capacity-2 LRU Trace: Hit Promotion, Eviction & Overwrite Promotion"
                columns={['Structure / Metric', 'Current Value', 'Transition']}
                steps={LRU_STATE_STEPS}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Scan Pollution &amp; Read-Amplified Lock Contention
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Scan Pollution:</strong> A one-time sequential table scan of <code>C</code> cold keys
                      flushes every hot working-set key out of a capacity-<code>C</code> pure LRU cache!{' '}
                      <strong>Lock Contention:</strong> Because <code>get()</code> mutates global{' '}
                      <code>head.next</code> pointers, read-heavy workloads serialize behind a single cache mutex—which
                      is why Memcached shards slabs and Linux splits Active/Inactive lists.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Memory Overhead &amp; Redis 24-Bit Approximated LRU
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In a 64-bit process, storing a separate HashMap bucket + 2 DLL pointers (16 B) + key copy +
                      allocator headers adds <strong>~64–80 B per cached entry</strong>. To cut Random-Access Memory
                      (RAM) waste and pointer writes, <strong>Redis</strong> uses zero DLL pointers: each object header
                      holds a 24-bit <code>lru</code> timestamp, and eviction samples <code>maxmemory-samples</code>{' '}
                      (default 5) random keys, evicting the oldest!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Real database buffer pools (PostgreSQL clock-sweep, InnoDB midpoint insertion, ARC) also shield hot pages
                from sequential scans:
              </p>
              <ul>
                <li>
                  <strong>MySQL InnoDB Midpoint Insertion:</strong> Inserts newly read pages at the{' '}
                  <code>3/8</code> midpoint of the LRU list (between <em>young</em> and <em>old</em> sublists) and only
                  promotes them to the young head if accessed again after <code>innodb_old_blocks_time</code> (1,000 ms)
                  —preventing `mysqldump` table scans from trashing the hot index cache.
                </li>
                <li>
                  <strong>ARC (Adaptive Replacement Cache, Megiddo &amp; Modha 2003):</strong> Balances recency (L1)
                  and frequency (L2) dynamically using ghost lists.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'ARC: A Self-Tuning, Low Overhead Replacement Cache',
              authors: 'Megiddo, N. & Modha, D. S.',
              venue: 'USENIX Conference on File and Storage Technologies (FAST), pp. 115–130',
              year: 2003,
            },
          ],
        },
        {
          id: 'sota-eviction-2024-2026',
          title: 'State of the Art (2024–2026): W-TinyLFU & S3-FIFO Eviction',
          subtitle: 'Modern caches replace global LRU lists with Windowed Tiny Least Frequently Used (W-TinyLFU) and Three-Queue FIFO Eviction (S3-FIFO)',
          tag: 'SOTA · Eviction & Lock-Free Hits',
          fragments: 2,
          takeaway:
            'W-TinyLFU (Caffeine) guards main storage with a compact Count-Min frequency filter, while S3-FIFO (SOSP 2023) beats LRU miss ratios using three pointer-free FIFO queues with zero per-hit lock writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Per-Entry Eviction Metadata Overhead (64-Bit Systems, Typical Production Designs)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Pure HashMap + DLL LRU (2 ptrs + bucket + alloc)',
                    sublabel: '16 B prev/next + ~16 B map node + allocator overhead',
                    value: 48,
                    displayValue: '~32–64 B / item',
                    tone: 'danger',
                  },
                  {
                    label: 'W-TinyLFU (Windowed Tiny Least Frequently Used)',
                    sublabel: 'Segmented LRU + 4-bit Count-Min Sketch (~1–2 B/item filter) · Java Caffeine / Go Ristretto',
                    value: 20,
                    displayValue: '~16–24 B / item',
                    tone: 'accent',
                  },
                  {
                    label: 'Redis Approximated LRU (24-bit clock)',
                    sublabel: '3 B timestamp in robj header, 0 DLL pointers (samples 5 keys)',
                    value: 3,
                    displayValue: '3 B / item (0 ptrs)',
                    tone: 'teal',
                  },
                  {
                    label: 'S3-FIFO (Three-Queue FIFO Eviction, SOSP 2023)',
                    sublabel: 'Small + Main + Ghost FIFOs · 2-bit freq counter per entry, zero DLL pointers',
                    value: 0.25,
                    displayValue: '2 bits / item (scan-resistant!)',
                    tone: 'ok',
                  },
                ]}
                footnote="Cutting eviction pointers shrinks RAM footprint AND avoids exclusive cache-line writes on every read hit."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. W-TinyLFU (Java Caffeine, Go Ristretto)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Places a tiny 1% LRU admission window in front of a segmented main cache and uses a{' '}
                      <strong>4-bit Count-Min Sketch</strong> (Chapter 10) to reject one-hit wonders before they evict
                      frequently accessed hot keys. Reads buffer promotion events in thread-local ring buffers to avoid
                      mutex contention.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. S3-FIFO (Yang et al., SOSP 2023 / 2024–2026 Adoption)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Uses <strong>three static FIFO queues</strong>: Small (10% capacity), Main (90%), and a tiny
                      key-hash Ghost queue. New items enter Small; on eviction, items with a 2-bit hit counter{' '}
                      <code>&gt; 0</code> promote to Main while one-hit scans go straight to Ghost! Cache hits only
                      increment a 2-bit counter (no pointer moves), matching or beating LRU hit ratios at higher core
                      counts.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Evaluated across 6,594 production cache traces from Twitter, Alibaba, Tencent, and Wikimedia in Yang et
                al. (SOSP &apos;23), <strong>S3-FIFO</strong> achieved lower miss ratios than LRU and ARC on most
                workloads while delivering multi-core scalability nearly matching lock-free FIFO—proving that simple{' '}
                <strong>FIFO queues + 2-bit frequency bits</strong> can outperform complex DLLs when combined cleanly!
              </p>
              <Callout kind="research" title="Why One-Hit-Wonder Filtering Dominates Web Traces">
                In real web and CDN traces, 50–80% of objects are requested only once (ZIPF heavy tails plus crawler
                scans). Both W-TinyLFU and S3-FIFO treat the small entry queue as a filter so one-hit objects never
                pollute the main hot cache.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'TinyLFU: A Highly Efficient Cache Admission Policy',
              authors: 'Einziger, G., Friedman, R., & Manes, B.',
              venue: 'ACM Transactions on Storage (TOS), 13(4), Article 35',
              year: 2017,
            },
            {
              label: 'FIFO Queues Are All You Need for Cache Eviction',
              authors: 'Yang, J., Zhang, Y., Qiu, Z., Yue, Y., & Rashmi, K. V.',
              venue: 'Proceedings of the 29th ACM Symposium on Operating Systems Principles (SOSP ’23)',
              year: 2023,
            },
          ],
        },
        {
          id: 'linear-structures-lru-lab-slide',
          title: 'Interactive Lab: O(1) LRU Cache & Monotonic Stack/Deque',
          subtitle: 'Predict → Observe → Explain (POE) across sentinel Doubly Linked List (DLL) promotion, overwrite edge cases, Next Greater Element (NGE) cascades, and circular sliding windows',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through exact pointer splices, HashMap lookups, and monotonic pop cascades builds rock-solid intuition for O(1) LRU and O(n) linear-structure invariants.',
          visual: <LinearStructuresLruLab />,
          notes: (
            <p>
              Commit to a Step-0 prediction on every preset before advancing! In <strong>Mode A</strong>, test both{' '}
              <code>get(K3)</code> promotion and <code>put(K1, 99)</code> overwrite promotion, plus the{' '}
              <code>capacity = 1</code> sentinel edge case. In <strong>Mode B</strong>, trace both the monotonic stack
              cascade on <code>[4, 2, 1, 5, 3]</code> and front-expiration + back-pruning on the circular ring deque.
            </p>
          ),
        },
        {
          id: 'check-lru-and-sota-eviction',
          title: 'Diagnostic Check: O(1) LRU Cache Mechanics & SOTA Eviction',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.3',
          fragments: 0,
          takeaway:
            'O(1) LRU requires HashMap<Key, Node*> + Sentinel DLL storing keys inside nodes and promoting on put() hits, while S3-FIFO avoids read-hit pointer writes and scan pollution.',
          visual: (
            <CheckQuestion
              scenario="A team implements a Least Recently Used (LRU) cache using HashMap<Key, Node*> + Doubly Linked List (DLL), forgetting to promote on put(existing_key) hits, and deploys it behind 32 worker threads receiving a daily sequential backup scan."
              prompt="Which pair accurately identifies BOTH the correctness bug in their implementation AND why S3-FIFO handles this workload better than pure LRU?"
              options={[
                {
                  id: 'a',
                  label: 'Bug: victim.val must be hashed; S3-FIFO uses a Binary Search Tree for O(log n) scans',
                  detail: 'Storing value inside the HashMap eliminates DLL nodes during eviction.',
                },
                {
                  id: 'b',
                  label: 'Bug: dummy sentinels break at cap=2; S3-FIFO promotes every hit to a single global DLL head',
                  detail: 'Global DLL head promotion removes 2-bit counters and boosts sequential hit rate.',
                },
                {
                  id: 'c',
                  label: 'Bug: put() overwrites leave existing nodes stale near TAIL.prev; S3-FIFO filters one-hit scans in Small FIFO and avoids DLL pointer writes on read hits',
                  detail: 'Updating an existing key must unlink + push_front; S3-FIFO uses 2-bit counters and static FIFOs.',
                },
                {
                  id: 'd',
                  label: 'Bug: HashMap lookups take O(n) unless sorted; S3-FIFO stores all entries in one contiguous array',
                  detail: 'Contiguous array shifts run faster than HashMap lookups under 32 threads.',
                },
              ]}
              correctId="c"
              explanation="In an O(1) LRU cache, both get(key) AND put(existing_key, new_val) count as recency accesses and must unlink + push_front(node) to HEAD.next; forgetting promotion on put() overwrites leaves hot updated keys near TAIL.prev for premature eviction. At scale, pure LRU flushes hot items during sequential scans and serializes threads mutating HEAD.next—whereas S3-FIFO isolates one-hit scan keys in a 10% Small FIFO queue and records hits via a 2-bit counter with zero DLL pointer rewires."
            />
          ),
          notes: (
            <p>
              With arrays, sentinel linked lists, LIFO/monotonic stacks, circular ring deques, and the composite{' '}
              <code>HashMap + DLL</code> LRU cache mastered, Chapter 2 dives beneath the abstraction into 64-byte CPU
              cache lines, Structure-of-Arrays (SoA), false sharing, and Roaring Bitmaps!
            </p>
          ),
        },
      ],
    },
  ],
};
