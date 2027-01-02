import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function StackVsHeapSvg() {
  return (
    <svg
      viewBox="0 0 800 290"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of LIFO call stack frames growing downward and dynamically allocated heap blocks with explicit pointers"
    >
      <defs>
        <marker id="pf5Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pf5Danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Stack Column */}
      <rect x="28" y="20" width="320" height="248" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="188" y="46" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--purple)">
        Call Stack (LIFO · Fast Pointer Bump)
      </text>

      <rect x="52" y="64" width="272" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="188" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Frame: main()  [0x7ff0 .. 0x7fd0]
      </text>
      <text x="188" y="104" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        count = 3 (4 B) | p = 0x2040 (8 B)
      </text>

      <rect x="52" y="134" width="272" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="188" y="155" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Frame: parse() [0x7fd0 .. 0x7fb0]
      </text>
      <text x="188" y="175" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        idx = 12 (8 B) | tmp = 0x20c0 (8 B)
      </text>

      <text x="188" y="220" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--purple)">
        SP moves down 1 instruction (sub rsp, 32)
      </text>
      <text x="188" y="242" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Auto-reclaimed the instant parse() returns!
      </text>

      {/* Heap Column */}
      <rect x="448" y="20" width="324" height="248" rx="10" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="610" y="46" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--teal)">
        Heap Arena (Flexible Lifetime · Allocator)
      </text>

      <rect x="476" y="68" width="268" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="610" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Header (8 B) + buf_A (64 B) @ 0x2040
      </text>
      <text x="610" y="108" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--ok)">
        LIVE · survives parse() return
      </text>

      <rect x="476" y="142" width="268" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="610" y="162" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Header (8 B) + tmp_buf (128 B) @ 0x20c0
      </text>
      <text x="610" y="182" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--danger)">
        Must be freed explicitly (or by GC / Drop)
      </text>

      <text x="610" y="224" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--teal)">
        Freelist / slab search + metadata overhead
      </text>
      <text x="610" y="244" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Size decided at runtime; can outlive its caller.
      </text>

      {/* Pointers connecting stack to heap */}
      <path d="M 324 100 C 390 100, 398 96, 470 96" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#pf5Arrow)" />
      <text x="398" y="89" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        p
      </text>

      <path d="M 324 170 C 392 170, 400 170, 470 170" fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="4 3" markerEnd="url(#pf5Danger)" />
      <text x="398" y="162" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        tmp
      </text>
    </svg>
  );
}

function AliasingFaultSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Two stack pointers aliasing one heap block, causing a dangling pointer and use-after-free when freed through one alias"
    >
      <defs>
        <marker id="pf5AliasOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pf5AliasBad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="30" y="34" width="160" height="54" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="110" y="57" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">p = 0x3000</text>
      <text x="110" y="75" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">calls free(p)</text>

      <rect x="30" y="128" width="160" height="54" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="110" y="151" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">q = 0x3000</text>
      <text x="110" y="169" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">still looks non-NULL!</text>

      <rect x="310" y="54" width="230" height="106" rx="10" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="2" strokeDasharray="6 4" />
      <text x="425" y="84" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">Heap @ 0x3000 (FREED)</text>
      <text x="425" y="108" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Step 1: free(p) releases slot</text>
      <text x="425" y="128" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Step 2: next malloc() reuses it!</text>
      <text x="425" y="146" textAnchor="middle" fontSize="10.5" fill="var(--danger)">Now holds DIFFERENT struct bytes</text>

      <rect x="595" y="64" width="180" height="86" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="685" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">Silent Corruption</text>
      <text x="685" y="114" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">q-&gt;is_admin reads</text>
      <text x="685" y="132" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">new object&apos;s field!</text>

      <path d="M 190 61 L 304 88" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pf5AliasOk)" />
      <path d="M 190 155 L 304 128" fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#pf5AliasBad)" />
      <path d="M 540 107 L 589 107" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#pf5AliasBad)" />
    </svg>
  );
}

export const stackHeapAndLifetimesTopic: Topic = {
  id: 'stack-heap-and-lifetimes',
  number: '5.1',
  title: 'Stack, Heap, Pointers & Memory Faults',
  summary:
    'Where variables live in virtual memory, byte-level stack frame arithmetic, pointer aliasing, dangling pointers, use-after-free, and double-free bugs.',
  status: 'ready',
  sections: [
    {
      id: 'stack-vs-heap-basics',
      number: '5.1.1',
      title: 'Stack Frames vs. Heap Allocations',
      depth: 'concept',
      summary: 'A 4-slide self-contained foundation: motivating problem, memory model vocabulary, diagram walkthrough, and concrete byte-offset calculation.',
      terms: ['Stack frame', 'Heap', 'Pointer', 'Lifetime', 'Aliasing', 'Stack overflow'],
      slides: [
        {
          id: 'pf5-vocab-primer',
          title: 'Why Programs Need Two Different Memory Regions',
          subtitle: 'Every variable answers two questions: how big is it, and how long must it live?',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Use the stack when size is known and lifetime ends with the function; use the heap when size is dynamic or the value must outlive its creator.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <strong>The puzzle:</strong> Suppose your function reads a user-uploaded JSON file whose size is unknown until runtime, then returns the parsed object to its caller. Where can those bytes safely live after the function returns?
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Vocabulary (1/2)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                      <li><strong>Address:</strong> A numeric byte index into a process&apos;s private virtual memory (e.g. <code className="mono">0x7ff0</code>).</li>
                      <li><strong>Pointer:</strong> A variable whose value is an address (8 bytes on 64-bit CPUs).</li>
                      <li><strong>Lifetime:</strong> The time window from allocation until memory is reclaimed and reusable.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Vocabulary (2/2)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                      <li><strong>Stack (LIFO):</strong> Last-In, First-Out scratchpad. Each function call pushes one <em>stack frame</em>; returning pops it instantly.</li>
                      <li><strong>Heap:</strong> Large pool for dynamic-size or long-lived data requested via an allocator (<code className="mono">malloc</code>, <code className="mono">new</code>, <code className="mono">Box</code>).</li>
                      <li><strong>Aliasing:</strong> Two or more pointers holding the exact same memory address.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="No Prior Knowledge Required">
                  Every byte in your running program lives in either <strong>static globals</strong> (fixed for the whole process), the <strong>stack</strong> (automatic function scope), or the <strong>heap</strong> (explicit lifetime).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>If a function puts its local variables in a fixed-size stack frame, returning from that function instantly erases that frame for the next call. That is why returning the address of a local array breaks immediately.</p>
              <p>The heap solves the opposite constraint: it lets a value outlive the function that built it, or grow to a size discovered only at runtime (like reading a 20 MB file). The price is that someone — you, a reference counter, a garbage collector, or a compiler borrow checker — must guarantee the heap block is freed once and never touched again.</p>
            </div>
          ),
        },
        {
          id: 'pf5-stack-heap-diagram',
          title: 'Visualizing Stack Frames Pointing Into the Heap',
          subtitle: 'The handle (pointer) usually sits on the stack; the payload sits on the heap',
          tag: 'Visual Mental Model',
          visual: <StackVsHeapSvg />,
          notes: (
            <div>
              <p><strong>Walk the diagram left to right:</strong></p>
              <ol>
                <li>On the left, <strong>main()</strong> owns stack frame <code className="mono">[0x7ff0 .. 0x7fd0]</code> containing two locals: an integer <code className="mono">count = 3</code> (lives directly on the stack) and a pointer <code className="mono">p = 0x2040</code> (just an 8-byte address!).</li>
                <li>When <strong>main()</strong> calls <strong>parse()</strong>, the CPU simply subtracts 32 bytes from the Stack Pointer (<code className="mono">SP</code>). Allocation took one clock cycle — zero searching!</li>
                <li>On the right, <code className="mono">buf_A</code> lives on the heap at <code className="mono">0x2040</code> with a small allocator header right before it storing its size and state. Even after <strong>parse()</strong> returns and its stack frame vanishes, <code className="mono">buf_A</code> remains completely valid because <strong>main()</strong> still holds <code className="mono">p = 0x2040</code>.</li>
                <li>Notice the dashed red arrow: if <strong>parse()</strong> forgets to free <code className="mono">tmp_buf</code> before returning, <code className="mono">tmp</code> disappears with the stack frame — leaving 128 bytes stranded on the heap with zero pointers pointing to it. That is a <strong>memory leak</strong>.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'pf5-worked-bytes',
          title: 'Worked Example: Counting Exact Bytes on Stack vs. Heap',
          subtitle: 'A tiny 3-step hand calculation with real 64-bit sizes',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Tiny Program: Allocate a 4-element int array (16 bytes)</div>
                <pre className="mono" style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
{`int main(void) {
  int stack_arr[4] = {10, 20, 30, 40};     // Case A: stack
  int *heap_arr = malloc(4 * sizeof(int)); // Case B: heap
  // Assume 64-bit Linux: sizeof(int)=4, sizeof(void*)=8, alignment=16B
}`}
                </pre>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Case A: Stack Array</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.55 }}>
                      Payload = <code className="mono">4 × 4 B = 16 B</code><br />
                      Metadata = <code className="mono">0 B</code><br />
                      Total RAM = <strong>16 bytes</strong><br />
                      Alloc time = <strong>~1 cycle</strong> (SP decrement)<br />
                      Cache hops = <strong>0</strong> (direct frame offset)
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Case B: Heap Array</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.55 }}>
                      Stack ptr <code className="mono">heap_arr</code> = <code className="mono">8 B</code><br />
                      Allocator header = <code className="mono">8 B</code> (glibc chunk size)<br />
                      Payload (16 B aligned) = <code className="mono">16 B</code><br />
                      Min total RAM = <strong>32 bytes</strong> (2× overhead!)<br />
                      Cache hops = <strong>1</strong> (dereference ptr → heap)
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.82rem' }}>
                  <strong>Bonus limit check:</strong> Default Linux thread stack is <strong>8 MiB</strong>. Putting <code className="mono">char buf[16 * 1024 * 1024]</code> on the stack causes an instant <strong>stack overflow (SIGSEGV)</strong> — large or unbounded buffers belong on the heap!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>Doing the byte math once builds lasting intuition. For a tiny 16-byte array, heap allocation doubles the RAM footprint (32 bytes vs. 16 bytes) and adds a pointer indirection that can miss the CPU L1 cache.</p>
              <p>On the other hand, the stack is strictly bounded (typically 1–8 MiB per thread, and even smaller on embedded devices or deep recursion). Every recursive frame consumes stack space until it hits the unmapped guard page, triggering a hardware page fault translated into a stack overflow crash.</p>
            </div>
          ),
        },
        {
          id: 'pf5-check-stack-heap',
          title: 'Quick Check: Where Should It Live?',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Which allocation pattern is GUARANTEED to invoke Undefined Behavior in C?"
              scenario={`int *make_id(void) {\n  int id = 42;\n  return &id;\n}`}
              options={[
                { id: 'a', label: 'Returning a pointer to heap memory allocated with malloc(sizeof(int))' },
                { id: 'b', label: 'Returning the address (&id) of a non-static local stack variable' },
                { id: 'c', label: 'Returning an int by value (return id;)' },
                { id: 'd', label: 'Passing &id downward into a callee function that uses it before returning' },
              ]}
              correctId="b"
              explanation="When make_id() returns, its stack frame is popped and can be overwritten by the very next function call. Returning &id hands the caller a dangling stack pointer. Returning by value copies 42 into a register, and passing &id downward is safe because the parent frame outlives the callee."
            />
          ),
          notes: (
            <p>Notice the golden rule of lifetimes: <strong>borrowing downward</strong> (caller gives child a pointer to caller&apos;s stack frame) is completely safe, because stack frames pop in strict LIFO order. <strong>Returning upward</strong> (child gives caller a pointer to child&apos;s stack frame) is always broken.</p>
          ),
        },
      ],
    },
    {
      id: 'pointers-aliasing-faults',
      number: '5.1.2',
      title: 'Aliasing, Dangling Pointers, UAF & Double-Free',
      depth: 'mechanism',
      summary: 'How two pointers sharing one heap address turn a single free() into silent memory corruption or exploitable Use-After-Free.',
      terms: ['Dangling pointer', 'Use-After-Free', 'Double-free', 'Buffer overflow', 'Sanitizer'],
      slides: [
        {
          id: 'pf5-aliasing-diagram',
          title: 'Aliasing Turns One free() Into a Loaded Trap',
          subtitle: 'Freeing memory never updates other pointers that remember the old address',
          tag: 'Mechanism',
          visual: <AliasingFaultSvg />,
          notes: (
            <div>
              <p>A pointer is just a raw integer address — it has no built-in knowledge of whether the bytes at that address are still alive. When <code className="mono">p</code> and <code className="mono">q</code> both store <code className="mono">0x3000</code>, they are <strong>aliases</strong>.</p>
              <p>Calling <code className="mono">free(p)</code> marks chunk <code className="mono">0x3000</code> as reusable inside the allocator&apos;s freelist. Even if you dutifully write <code className="mono">p = NULL;</code>, the alias <code className="mono">q</code> still holds <code className="mono">0x3000</code>. When a later <code className="mono">malloc()</code> hands that exact address to a completely different object (say, a user profile), reading <code className="mono">q-&gt;is_admin</code> silently reads unrelated bytes — a <strong>Use-After-Free (UAF)</strong> vulnerability.</p>
            </div>
          ),
        },
        {
          id: 'pf5-uaf-code',
          title: 'Code Walkthrough: Three Classic C Memory Faults',
          subtitle: 'Step through Use-After-Free, Double-Free, and 1-byte Heap Overflow',
          tag: 'Code Trace',
          visual: (
            <CodeWalkthrough
              title="Three Bugs That Pass Smoke Tests and Crash in Prod"
              filename="bugs.c"
              language="c"
              code={`typedef struct { int id; int is_admin; } User;

void demo_bugs(void) {
  User *p = malloc(sizeof(User));
  p->id = 7; p->is_admin = 0;
  User *q = p;              // alias created

  free(p);                  // p and q BOTH dangle now!
  p = NULL;                 // only clears p, NOT q

  User *next = malloc(sizeof(User)); // may reuse 0x3000
  next->id = 99; next->is_admin = 1;

  if (q->is_admin) {        // USE-AFTER-FREE (reads next!)
    grant_root();
  }
  free(q);                  // DOUBLE-FREE (corrupts freelist)
}`}
              steps={[
                {
                  title: 'Allocate & Create Alias',
                  lines: [4, 5, 6],
                  tag: 'ALIAS',
                  explanation: 'p and q hold the identical address 0x3000. Both point to User{id:7, is_admin:0}.',
                },
                {
                  title: 'free(p) Leaves q Dangling',
                  lines: [8, 9],
                  tag: 'DANGLING',
                  explanation: 'Setting p = NULL prevents reusing p, yet q still points to freed address 0x3000.',
                },
                {
                  title: 'Allocator Reuses the Same Slot',
                  lines: [11, 12],
                  tag: 'REUSE',
                  explanation: 'Fast slab/tcache allocators return the most recently freed same-size chunk (LIFO for L1 cache warmth), so next gets 0x3000!',
                },
                {
                  title: 'Silent Privilege Escalation (UAF)',
                  lines: [14, 15],
                  tag: 'EXPLOIT',
                  explanation: 'q->is_admin reads next->is_admin == 1 without crashing! In production browsers and kernels, UAF is the #1 high-severity vulnerability class.',
                },
                {
                  title: 'Double-Free Corrupts Metadata',
                  lines: [17],
                  tag: 'CORRUPTION',
                  explanation: 'Freeing 0x3000 twice inserts the same chunk into the freelist twice, allowing two future objects to overlap in live memory.',
                },
              ]}
            />
          ),
          notes: (
            <p>Click through each step in the snippet. Notice the scariest property of C memory bugs: <strong>they rarely crash right where the bug happened</strong>. Because the allocator returns a valid writable page, the process keeps running with corrupted state until much later — or an attacker weaponizes the overlap.</p>
          ),
        },
        {
          id: 'pf5-uaf-statetrace',
          title: 'State Trace: Watching Address 0x3000 Change Owners',
          subtitle: 'Every transition across the allocator freelist and live aliases',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Heap Slot 0x3000 Lifecycle Trace"
              columns={['Location / Variable', 'Value', 'Transition']}
              steps={[
                {
                  label: 'malloc(p)',
                  summary: 'Fresh 8-byte User allocated at 0x3000.',
                  status: 'normal',
                  state: {
                    'p (stack)': '0x3000',
                    'q (stack)': '(uninit)',
                    'next (stack)': '(uninit)',
                    'slot 0x3000': 'LIVE {id:7, admin:0}',
                    'freelist': '[]',
                  },
                },
                {
                  label: 'q = p (alias)',
                  summary: 'Two live variables now share the same address.',
                  status: 'normal',
                  state: {
                    'p (stack)': '0x3000',
                    'q (stack)': '0x3000',
                    'next (stack)': '(uninit)',
                    'slot 0x3000': 'LIVE {id:7, admin:0}',
                    'freelist': '[]',
                  },
                },
                {
                  label: 'free(p); p = NULL',
                  summary: 'Slot returns to freelist, but q still points at 0x3000!',
                  status: 'fault',
                  state: {
                    'p (stack)': 'NULL',
                    'q (stack)': '0x3000 (DANGLING)',
                    'next (stack)': '(uninit)',
                    'slot 0x3000': 'FREED (tcache head)',
                    'freelist': '[0x3000]',
                  },
                },
                {
                  label: 'malloc(next)',
                  summary: 'Allocator pops 0x3000 from tcache for the new admin object.',
                  status: 'fault',
                  state: {
                    'p (stack)': 'NULL',
                    'q (stack)': '0x3000 (STALE ALIAS!)',
                    'next (stack)': '0x3000',
                    'slot 0x3000': 'LIVE {id:99, admin:1}',
                    'freelist': '[]',
                  },
                },
                {
                  label: 'read q->is_admin',
                  summary: 'Dangling read silently returns 1 from next instead of crashing.',
                  status: 'fault',
                  state: {
                    'p (stack)': 'NULL',
                    'q (stack)': '0x3000 -> reads admin=1!',
                    'next (stack)': '0x3000',
                    'slot 0x3000': 'LIVE {id:99, admin:1}',
                    'freelist': '[]',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>Modern allocators such as glibc&apos;s <code className="mono">tcache</code> intentionally reuse the most recently freed chunk immediately so it stays hot in the CPU L1 cache. That great performance optimization is exactly what makes Use-After-Free deterministic and exploitable.</p>
          ),
        },
        {
          id: 'pf5-check-uaf',
          title: 'Quick Check: Why Setting p = NULL Is Not Enough',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="After free(p); p = NULL;, why can a program still suffer a Use-After-Free?"
              options={[
                { id: 'a', label: 'NULL is a valid writable heap address on 64-bit Linux' },
                { id: 'b', label: 'free() ignores pointers inside structs' },
                { id: 'c', label: 'Other alias pointers copied from p still hold the freed address' },
                { id: 'd', label: 'Setting p = NULL prevents the allocator from reclaiming the chunk' },
              ]}
              correctId="c"
              explanation="p = NULL only zeroes the single local variable p. Any copy of that address stored in another variable, linked list, callback closure, or cache map remains non-NULL and dangling — reading or writing through it is Use-After-Free."
            />
          ),
          notes: (
            <p>Nulling freed pointers is good hygiene against reusing <em>that exact variable</em>, never a proof of memory safety. Real memory safety requires preventing dangling aliases altogether — the job of the four reclamation models in Section 5.2.</p>
          ),
        },
      ],
    },
  ],
};
