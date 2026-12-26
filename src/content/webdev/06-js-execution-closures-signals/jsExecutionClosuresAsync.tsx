import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

const CLOSURE_LEAK_CODE = `function attachRowHandlers(rowId) {
  const hugePayload = new Uint8Array(4 * 1024 * 1024); // 4 MiB buffer
  const rowEl = document.getElementById(rowId);

  // Closure A uses hugePayload, then finishes
  const logStats = () => console.log(hugePayload.byteLength);
  logStats();

  // Closure B only touches rowEl, YET shares the same V8 Context!
  const onClick = () => rowEl.classList.toggle('active');
  window.addEventListener('resize', onClick); // never removed!
}`;

const THIS_BINDING_CODE = `const widget = {
  id: 'panel-1',
  readId() { return this.id; },
  readArrow: () => this?.id,
};

const detached = widget.readId;
detached();                          // Rule 4 (default): undefined (strict)
widget.readId();                     // Rule 3 (implicit): 'panel-1'
widget.readId.call({ id: 'modal' }); // Rule 2 (explicit): 'modal'
const Bound = widget.readId.bind({ id: 'bound' });
new Bound();                         // Rule 1 (new): {} -> undefined
widget.readArrow();                  // Arrow: skips call-site! captures outer this`;

const ABORT_RACE_CODE = `let activeController = null;

async function searchUsers(query) {
  activeController?.abort(); // cancel prior in-flight HTTP request
  activeController = new AbortController();
  const { signal } = activeController;

  try {
    const res = await fetch('/api/users?q=' + encodeURIComponent(query), { signal });
    const data = await res.json();
    renderResults(data); // guaranteed latest query only!
  } catch (err) {
    if (err.name === 'AbortError') return; // expected cancellation
    throw err;
  }
}`;

function ExecutionContextAndLexicalEnvSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Call Stack Execution Context frames pointing to Heap-allocated Lexical Environment Records and outer environment links"
    >
      <defs>
        <marker id="ec-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ec-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Left: Call Stack (LIFO) */}
      <rect x="12" y="10" width="320" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Call Stack (LIFO Execution Frames)
      </text>
      <text x="28" y="48" fontSize="9.3" fill="var(--text-muted)">
        Tracks active instruction pointer + this binding
      </text>

      <rect x="28" y="64" width="288" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="42" y="84" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Top Frame: inner()
      </text>
      <text x="42" y="101" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        this: undefined · LexEnv → Heap #2
      </text>

      <rect x="28" y="134" width="288" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="42" y="154" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Frame 0: Global Execution Context
      </text>
      <text x="42" y="171" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        this: globalThis · LexEnv → Global Env
      </text>
      <text x="42" y="187" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        var = undefined; let/const = &lt;TDZ&gt;
      </text>

      {/* Right: Heap Lexical Environments */}
      <rect x="360" y="10" width="448" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="376" y="32" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        B. Heap Lexical Environment Records (Survive Pop!)
      </text>
      <text x="376" y="48" fontSize="9.3" fill="var(--text-muted)">
        Outer pointer ([[Environment]]) links scopes lexically at author time
      </text>

      {/* Env #2 */}
      <rect x="376" y="64" width="194" height="64" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="388" y="83" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Env #2 (inner)
      </text>
      <text x="388" y="100" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        step: 1 (const)
      </text>
      <text x="388" y="116" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        outer → Env #1 (outerFn)
      </text>

      {/* Env #1 */}
      <rect x="598" y="64" width="194" height="64" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="610" y="83" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Env #1 (outerFn popped!)
      </text>
      <text x="610" y="100" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        count: 42 (captured)
      </text>
      <text x="610" y="116" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        outer → Global Env
      </text>

      {/* Arrows */}
      <line x1="318" y1="93" x2="372" y2="93" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ec-arr)" />
      <line x1="570" y1="96" x2="594" y2="96" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#ec-teal)" />

      {/* TDZ Summary Strip */}
      <rect x="376" y="144" width="416" height="56" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="390" y="164" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Creation Phase vs. Execution Phase (Hoisting Rule)
      </text>
      <text x="390" y="180" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        var: hoisted + initialized to undefined | function: hoisted w/ body
      </text>
      <text x="390" y="193" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        let/const: hoisted to Env Record, UNINITIALIZED in TDZ → ReferenceError
      </text>
    </svg>
  );
}

function ClosureRetentionLeakSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="V8 shared Context retention graph showing how one live resize listener pins a 4 MiB Uint8Array and detached DOM node"
    >
      <defs>
        <marker id="leak-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Why One Tiny Event Listener Leaks 4 MiB + a Detached Document Object Model (DOM) Subtree
      </text>
      <text x="26" y="46" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        V8 places ALL variables captured by ANY closure in a scope into ONE shared heap Context object
      </text>

      {/* GC Root */}
      <rect x="26" y="72" width="144" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="98" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        GC Root
      </text>
      <text x="98" y="114" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        window.resize
      </text>
      <text x="98" y="128" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (live listener)
      </text>

      <line x1="172" y1="106" x2="210" y2="106" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#leak-arr)" />

      {/* onClick Closure */}
      <rect x="214" y="72" width="150" height="68" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="289" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        onClick Closure
      </text>
      <text x="289" y="114" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Only reads rowEl,
      </text>
      <text x="289" y="128" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        NOT hugePayload!
      </text>

      <line x1="366" y1="106" x2="404" y2="106" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#leak-arr)" />

      {/* Shared V8 Context */}
      <rect x="408" y="64" width="194" height="84" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="505" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Shared V8 Context
      </text>
      <text x="422" y="104" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        slot[0]: rowEl (DOM)
      </text>
      <text x="422" y="121" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        slot[1]: hugePayload (4 MiB)
      </text>
      <text x="422" y="137" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (captured by dead logStats!)
      </text>

      <line x1="604" y1="106" x2="642" y2="106" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#leak-arr)" />

      {/* Retained Objects */}
      <rect x="646" y="64" width="148" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="720" y="86" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Pinned in Heap
      </text>
      <text x="720" y="106" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        4 MiB Uint8Array
      </text>
      <text x="720" y="122" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        + Detached &lt;div&gt;
      </text>
      <text x="720" y="137" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        tree cannot be freed!
      </text>

      <rect x="26" y="160" width="768" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="179" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fix: AbortController signal cleanup on unmount + isolate or null hugePayload once logStats() finishes
      </text>
    </svg>
  );
}

function PrototypeChainLookupSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Prototype chain lookup from user instance through User.prototype and Object.prototype to null versus Object.create(null)"
    >
      <defs>
        <marker id="pchain-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        [[Prototype]] Delegation Chain vs. Object.create(null) Null-Prototype Dictionary
      </text>
      <text x="26" y="46" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Reads walk [[Prototype]] upward; writes ALWAYS create/update an OWN property on the receiver (shadowing!)
      </text>

      {/* Instance */}
      <rect x="26" y="64" width="180" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="116" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        const u = new User()
      </text>
      <text x="40" y="104" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        own: name = &quot;Lin&quot;
      </text>
      <text x="40" y="120" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        u.role? miss → walk
      </text>
      <text x="40" y="136" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--teal)">
        [[Prototype]]
      </text>

      <line x1="208" y1="106" x2="246" y2="106" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#pchain-arr)" />

      {/* User.prototype */}
      <rect x="250" y="64" width="190" height="84" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="345" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        User.prototype
      </text>
      <text x="264" y="104" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        role: &quot;member&quot; (HIT!)
      </text>
      <text x="264" y="120" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        login() {'{ ... }'}
      </text>
      <text x="264" y="136" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [[Prototype]] →
      </text>

      <line x1="442" y1="106" x2="480" y2="106" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#pchain-arr)" />

      {/* Object.prototype */}
      <rect x="484" y="64" width="194" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="581" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Object.prototype
      </text>
      <text x="498" y="104" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        toString(), hasOwnProperty()
      </text>
      <text x="498" y="120" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        __proto__ getter/setter
      </text>
      <text x="498" y="136" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        [[Prototype]] → null
      </text>

      <line x1="680" y1="106" x2="714" y2="106" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#pchain-arr)" />

      {/* null */}
      <rect x="718" y="82" width="76" height="48" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="756" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        null
      </text>

      {/* Bottom comparison */}
      <rect x="26" y="162" width="768" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="183" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Security Map: const dict = Object.create(null) skips Object.prototype entirely (safe against __proto__ pollution)
      </text>
    </svg>
  );
}

function PromiseMicrotaskQueueSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Promise Finite-State Machine and Event Loop turn draining Microtask Queue before next Macrotask"
    >
      {/* Left: Promise FSM */}
      <rect x="12" y="10" width="332" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Promise Finite-State Machine (FSM)
      </text>
      <text x="28" y="48" fontSize="9.1" fill="var(--text-muted)">
        Executor runs SYNCHRONOUSLY; once settled, state is immutable
      </text>

      <rect x="108" y="64" width="140" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="178" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        pending
      </text>

      <line x1="146" y1="96" x2="96" y2="128" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="210" y1="96" x2="260" y2="128" stroke="var(--danger)" strokeWidth="1.6" />

      <rect x="28" y="128" width="136" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="96" y="147" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        fulfilled (value)
      </text>
      <text x="96" y="163" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        queues .then()
      </text>

      <rect x="192" y="128" width="136" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="260" y="147" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        rejected (reason)
      </text>
      <text x="260" y="163" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        queues .catch()
      </text>

      <text x="178" y="194" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2nd resolve()/reject() call is silently ignored
      </text>

      {/* Right: Event Loop Tick */}
      <rect x="364" y="10" width="444" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="380" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        B. Event Loop Turn: Microtask Checkpoint Rule
      </text>
      <text x="380" y="48" fontSize="9.1" fill="var(--text-muted)">
        Entire Microtask Queue drains FIFO (even newly pushed microtasks!) before Paint / Macrotask
      </text>

      <rect x="380" y="64" width="128" height="92" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="444" y="84" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Call Stack
      </text>
      <text x="444" y="104" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Run sync code
      </text>
      <text x="444" y="120" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        until empty
      </text>
      <text x="444" y="142" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (incl. Promise body)
      </text>

      <rect x="522" y="64" width="136" height="92" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="590" y="84" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. Microtasks
      </text>
      <text x="590" y="104" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Promise.then
      </text>
      <text x="590" y="120" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        await resumes
      </text>
      <text x="590" y="142" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Loop can starve UI!
      </text>

      <rect x="672" y="64" width="120" height="92" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="732" y="84" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Macrotask
      </text>
      <text x="732" y="104" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        setTimeout
      </text>
      <text x="732" y="120" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        I/O, click, rAF
      </text>
      <text x="732" y="142" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 task per turn
      </text>

      <rect x="380" y="168" width="412" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="586" y="186" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Pitfall: Uncaught rejected Promise fires unhandledrejection (crashes Node.js process!)
      </text>
    </svg>
  );
}

export const jsExecutionClosuresAsyncTopic: Topic = {
  id: 'js-execution-closures-async',
  number: '3.1',
  title: 'JavaScript Execution Contexts, Closures, Prototypes & Async Semantics',
  summary:
    'Trace how JavaScript allocates Execution Contexts on the Call Stack and Lexical Environments on the heap, why shared V8 closure Contexts leak DOM subtrees, how [[Prototype]] and the 4 this call-site rules resolve, and how Promises and async/await desugar onto the FIFO Microtask Queue.',
  status: 'ready',
  sections: [
    {
      id: 'execution-contexts-and-closures',
      number: '3.1.1',
      title: 'Execution Contexts, Lexical Environments & Heap-Allocated Closures',
      depth: 'concept',
      summary:
        'Understand Creation vs. Execution Phases, Temporal Dead Zone (TDZ) ReferenceErrors, heap-allocated Lexical Environment Records, and why shared V8 Contexts cause detached DOM subtree memory leaks.',
      terms: [
        'Execution Context',
        'Lexical Environment Record',
        'Temporal Dead Zone (TDZ)',
        'Closure',
      ],
      slides: [
        {
          id: 'execution-context-and-tdz',
          title: 'JavaScript (JS) Execution Contexts, Call Stack & Temporal Dead Zone (TDZ)',
          subtitle:
            'Last-In, First-Out (LIFO) call frames, Creation vs. Execution Phases, and Lexical Environment Records',
          tag: 'Concept · Runtime Model',
          fragments: 2,
          takeaway:
            'Every function call pushes a LIFO frame onto the Call Stack, while captured bindings live in heap-allocated Lexical Environment Records initialized in two phases.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ExecutionContextAndLexicalEnvSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Two-Phase Context Initialization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      During the <strong>Creation Phase</strong>, the engine scans declarations before running line 1:
                      <code>var</code> is bound and initialized to <code>undefined</code>, function declarations bind
                      their full body, and <code>let</code>/<code>const</code> are registered as{' '}
                      <strong>uninitialized</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. The Temporal Dead Zone (TDZ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Reading a <code>let</code> or <code>const</code> variable between block entry and its initializer
                      line hits the <strong>TDZ</strong> and throws a <code>ReferenceError</code>—even if an outer
                      scope defines the same identifier, preventing subtle uninitialized-read bugs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A common misconception is that &quot;<code>let</code> and <code>const</code> are not hoisted.&quot;
                They <em>are</em> hoisted into their block’s <strong>Lexical Environment Record</strong> during the
                Creation Phase! You can verify this with:
              </p>
              <pre className="mono" style={{ fontSize: '0.78rem' }}>
                {`let x = 'outer';\n{\n  console.log(x); // ReferenceError (NOT 'outer'!), because inner x shadows outer x in TDZ\n  let x = 'inner';\n}`}
              </pre>
              <Callout kind="invariant" title="Lexical vs. Dynamic Scoping">
                JavaScript uses <strong>lexical (static) scoping</strong>: each function stores an internal{' '}
                <code>[[Environment]]</code> slot pointing to the Lexical Environment where it was <em>defined</em>, not
                where it is called.
              </Callout>
            </>
          ),
          terms: ['Execution Context', 'Lexical Environment Record', 'Temporal Dead Zone (TDZ)'],
          references: [
            {
              label: 'ECMAScript Language Specification (ECMA-262) — Section 9: Executable Code and Execution Contexts',
              authors: 'Ecma Technical Committee 39 (TC39)',
              venue: 'tc39.es/ecma262',
              year: 2025,
            },
          ],
        },
        {
          id: 'closures-heap-retention-and-dom-leaks',
          title: 'Closures: Heap-Allocated Contexts & Detached Document Object Model (DOM) Leaks',
          subtitle:
            'Hand-tracing captured outer bindings and why V8 JavaScript Engine shared Contexts pin DOM subtrees in Garbage Collection (GC)',
          tag: 'Concept · Memory & Closures',
          fragments: 2,
          takeaway:
            'A closure pairs a function with a heap reference to its outer Lexical Environment (materialized in V8 as a heap Context slot array); V8 shares one Context object across sibling closures in the same scope, causing surprising DOM leaks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ClosureRetentionLeakSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <CodeWalkthrough
                    title="Walkthrough: Shared V8 Context Retention Bug"
                    filename="row-handlers.c"
                    language="c"
                    code={CLOSURE_LEAK_CODE}
                    steps={[
                      {
                        title: '1. Allocate 4 MiB Buffer + DOM Node',
                        lines: [2, 3],
                        tag: 'Scope Bindings',
                        explanation:
                          'hugePayload (4 MiB) and rowEl (DOM element) are declared inside attachRowHandlers.',
                      },
                      {
                        title: '2. Ephemeral Closure Captures hugePayload',
                        lines: [6, 7],
                        tag: 'Context Promotion',
                        explanation:
                          'Because logStats closes over hugePayload, V8 promotes hugePayload into a heap Context—even though logStats finishes immediately!',
                      },
                      {
                        title: '3. Long-Lived Listener Pins EVERYTHING',
                        lines: [10, 11],
                        tag: 'Memory Leak',
                        explanation:
                          'onClick only touches rowEl, yet shares the same V8 Context slot array as logStats. Until window.removeEventListener or AbortController.abort() runs, GC cannot free hugePayload OR the detached DOM subtree!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <StateTrace
                    title="Trace: Hand-Tracing makeCounter() Heap Env"
                    columns={['Binding / Frame', 'State', 'Status']}
                    steps={[
                      {
                        label: 'makeCounter() called',
                        summary: 'Creates Env #1 { count: 0 } on heap and returns inc() pointing to Env #1.',
                        state: {
                          'Call Stack': 'makeCounter() → pops',
                          'Heap Env #1': '{ count: 0 }',
                          'inc.[[Environment]]': '→ Heap Env #1',
                        },
                      },
                      {
                        label: 'inc() #1',
                        summary: 'New frame pushes, mutates Env #1.count from 0 → 1, then pops.',
                        status: 'ok',
                        state: {
                          'Call Stack': 'inc() → returns 1',
                          'Heap Env #1': '{ count: 1 }',
                          'inc.[[Environment]]': '→ Heap Env #1',
                        },
                      },
                      {
                        label: 'inc() #2',
                        summary: 'Reads updated Env #1.count = 1 and increments to 2.',
                        status: 'ok',
                        state: {
                          'Call Stack': 'inc() → returns 2',
                          'Heap Env #1': '{ count: 2 }',
                          'inc.[[Environment]]': '→ Heap Env #1',
                        },
                      },
                    ]}
                  />
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In the <strong>V8 JavaScript Engine</strong>, an ECMAScript Lexical Environment Record whose bindings
                are captured by an inner function is allocated on the heap as a <code>Context</code> object (a
                fixed-slot array storing those captured variables). Notice why this leak is so insidious in Single-Page
                Applications (SPAs): even if the user navigates away and the component removes <code>rowEl</code> from
                the visible document, <code>rowEl</code> retains a parent/child pointer chain to its entire{' '}
                <strong>detached DOM subtree</strong>.
              </p>
              <Callout kind="pitfall" title="Classic V8 Shared-Context Retention Trap">
                In V8, two inner closures created in the same outer function share a single heap <code>Context</code>{' '}
                allocation. If Closure A captures a large object and finishes, while Closure B stays registered on{' '}
                <code>window</code>, <code>document</code>, or a global store, Closure B keeps Closure A’s objects alive
                until Closure B itself is garbage-collected. Always register global listeners with{' '}
                <code>{'{ signal: controller.signal }'}</code> and abort on unmount.
              </Callout>
            </>
          ),
          terms: ['Closure', 'Detached DOM Subtree Leak'],
          references: [
            {
              label: 'V8 Blog — Grokking V8 Closures for Fun (and Profit?)',
              authors: 'Vyacheslav Egorov',
              venue: 'mrale.ph / V8 Internals',
              year: 2012,
            },
            {
              label: 'MDN Web Docs — Closures & Memory Management',
              authors: 'Mozilla Contributors',
              venue: 'developer.mozilla.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-closures-tdz-leaks',
          title: 'Diagnostic Check: Lexical Environments, TDZ & Shared Closure Leaks',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'Sibling closures in the same outer scope share one heap Context in V8, while let/const remain uninitialized in the TDZ until their declaration executes.',
          visual: (
            <CheckQuestion
              scenario="Inside setupPanel(), you allocate a 10 MiB parseCache buffer used only by a one-time init() closure, and register a window 'keydown' listener callback onKey() that only reads panelId (a string). Meanwhile, inside a child block { console.log(mode); let mode = 'fast'; }, an outer const mode = 'safe' exists."
              prompt="When setupPanel() returns and the block runs, what happens to parseCache in V8 Garbage Collection and what does console.log(mode) do?"
              options={[
                {
                  id: 'a',
                  label: "parseCache is freed immediately when init() finishes; console.log(mode) prints 'safe'",
                  detail: 'V8 frees per-closure variables independently and falls back to outer mode before let runs.',
                },
                {
                  id: 'b',
                  label: 'parseCache stays pinned by onKey() via the shared V8 Context; console.log(mode) throws ReferenceError (TDZ)',
                  detail: 'Sibling closures share one Context object; inner let mode shadows outer mode and sits in TDZ.',
                },
                {
                  id: 'c',
                  label: 'parseCache stays pinned; console.log(mode) prints undefined',
                  detail: 'let initializes to undefined during the Creation Phase just like var.',
                },
                {
                  id: 'd',
                  label: 'Both throw ReferenceError because setupPanel() popped off the Call Stack',
                  detail: 'Once a function frame pops, all local variables become inaccessible to closures.',
                },
              ]}
              correctId="b"
              explanation="1) Because init() and onKey() share the same outer lexical scope, V8 places captured bindings from setupPanel() into a single shared Context object—so the live window keydown listener pins parseCache until the listener is removed. 2) Inner `let mode` is hoisted to the block's Lexical Environment in an uninitialized state (TDZ), shadowing outer `const mode` and throwing ReferenceError when accessed before initialization."
            />
          ),
          notes: (
            <>
              <p>
                Separating <code>init()</code> into a helper function or setting <code>parseCache = null</code> after
                initialization breaks the retention edge cleanly.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'prototype-chain-and-this-binding',
      number: '3.1.2',
      title: 'Prototype Chain Lookup & The 4 this Call-Site Binding Rules',
      depth: 'mechanism',
      summary:
        'Master [[Prototype]] delegation chains, shadowing vs. Object.create(null) security dictionaries, V8 Hidden Class shapes, and the strict 4-rule this call-site precedence hierarchy vs. lexical arrow capture.',
      prerequisites: ['Section 3.1.1 (Execution Contexts & Closures)'],
      terms: [
        'Prototype Chain ([[Prototype]])',
        'Object.create(null)',
        'this Call-Site Binding',
        'Arrow Function Lexical this',
      ],
      slides: [
        {
          id: 'prototype-chain-and-null-proto',
          title: 'Prototype Chain ([[Prototype]]) Delegation & Object.create(null)',
          subtitle:
            'Own-property vs. prototype lookup, write-shadowing traps, and V8 Inline Cache (IC) object shapes',
          tag: 'Mechanism · Object Model',
          fragments: 2,
          takeaway:
            'Property reads walk the [[Prototype]] chain up to null, whereas writes create own properties on the receiver; Object.create(null) creates prototype-pollution-proof lookup maps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PrototypeChainLookupSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Shadowing &amp; Shared Mutation Pitfall
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Assigning <code>u.role = &apos;admin&apos;</code> creates an <strong>own</strong> property on{' '}
                      <code>u</code>, leaving <code>User.prototype.role</code> untouched. However, mutating a shared
                      reference on the prototype (<code>u.tags.push(&apos;x&apos;)</code>) mutates the prototype array
                      seen by <em>every</em> instance!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. V8 Hidden Classes &amp; Inline Caches (IC)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      V8 assigns each object shape a hidden class (<code>Map</code>). Initializing fields in a fixed
                      constructor order keeps call sites <strong>monomorphic</strong> (<code>O(1)</code> fixed-offset
                      load); mutating <code>__proto__</code> at runtime invalidates ICs and degrades lookups.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                ES6 <code>class</code> syntax is clean syntactic sugar over prototype delegation—methods on{' '}
                <code>class User</code> live on <code>User.prototype</code>, while instance fields inside{' '}
                <code>constructor()</code> become own properties on each instance. (Here, a <strong>Hidden Class</strong>{' '}
                is V8’s internal shape descriptor mapping property names to fixed memory offsets, and an{' '}
                <strong>Inline Cache (IC)</strong> remembers that offset at the property-access site; Chapter 4 examines
                how megamorphic IC misses trigger V8 Just-In-Time (JIT) compiler deoptimizations.)
              </p>
              <Callout kind="production" title="Prototype Pollution Defense">
                Never index user-controlled keys (e.g., JSON keys from an HTTP payload) onto plain{' '}
                <code>{'{}'}</code> objects without checking <code>Object.hasOwn(obj, key)</code>—or better yet, store
                dynamic dictionaries in <code>new Map()</code> or <code>Object.create(null)</code> so keys like{' '}
                <code>&quot;__proto__&quot;</code> or <code>&quot;constructor&quot;</code> cannot collide with{' '}
                <code>Object.prototype</code>.
              </Callout>
            </>
          ),
          terms: ['Prototype Chain ([[Prototype]])', 'Object.create(null)'],
          references: [
            {
              label: 'ECMA-262 — Section 10.1: Ordinary Object Internal Methods & [[Prototype]]',
              authors: 'Ecma Technical Committee 39 (TC39)',
              venue: 'tc39.es/ecma262',
              year: 2025,
            },
            {
              label: 'V8 Blog — Fast Properties in V8 (Hidden Classes & Inline Caches)',
              authors: 'Camillo Bruni',
              venue: 'v8.dev/blog/fast-properties',
              year: 2017,
            },
          ],
        },
        {
          id: 'this-binding-4-rules-and-arrows',
          title: 'The 4 this Call-Site Binding Rules & Arrow Function Lexical Capture',
          subtitle:
            'Strict precedence order (new &gt; explicit &gt; implicit &gt; default) vs. Application Programming Interface (API) callbacks',
          tag: 'Mechanism · Call-Site Resolution',
          fragments: 2,
          takeaway:
            'For regular functions, this is determined dynamically at the call site by strict precedence (new > call/apply/bind > obj.fn() > default); arrow functions capture outer this lexically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Tracing All 4 this Precedence Rules + Arrow Lexical Capture"
                filename="this-rules.c"
                language="c"
                code={THIS_BINDING_CODE}
                steps={[
                  {
                    title: 'Rule 4 — Default Binding (Detached Method)',
                    lines: [7, 8],
                    tag: 'Precedence #4',
                    explanation:
                      'Assigning const detached = widget.readId strips the receiver object. Calling detached() in strict mode (all ES modules!) binds this = undefined (TypeError on this.id).',
                  },
                  {
                    title: 'Rule 3 — Implicit Receiver Binding',
                    lines: [9],
                    tag: 'Precedence #3',
                    explanation:
                      'widget.readId() has an immediate left-hand dot receiver (widget), so this binds to widget and returns "panel-1".',
                  },
                  {
                    title: 'Rule 2 — Explicit call / apply / bind',
                    lines: [10, 11],
                    tag: 'Precedence #2',
                    explanation:
                      '.call({ id: "modal" }) and .bind({ id: "bound" }) explicitly override any implicit receiver.',
                  },
                  {
                    title: 'Rule 1 — new Constructor Overrides bind()',
                    lines: [12],
                    tag: 'Precedence #1',
                    explanation:
                      'Calling new Bound() creates a fresh empty instance {} linked to readId.prototype, overriding .bind()! Because {} has no id, this.id is undefined.',
                  },
                  {
                    title: 'Arrow Function — Lexical [[Environment]] Capture',
                    lines: [4, 13],
                    tag: 'No Dynamic this',
                    explanation:
                      'Arrow functions have NO [[ThisValue]] of their own. readArrow inside an object literal captures the enclosing module/function this (undefined in ES modules), NOT widget!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Precedence Summary Ladder
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>1. new fn()</code> &gt; <code>2. fn.call / apply / bind</code> &gt;{' '}
                      <code>3. obj.fn()</code> &gt; <code>4. fn()</code> (<code>undefined</code> in strict mode,{' '}
                      <code>globalThis</code> in sloppy mode).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. DOM Listener &amp; Class Method Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Passing <code>btn.addEventListener(&apos;click&apos;, panel.toggle)</code> invokes{' '}
                      <code>toggle</code> with <code>this === btn</code> (DOM API overrides implicit binding)! Fix with
                      an arrow wrapper or <code>panel.toggle.bind(panel)</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did React class components historically require <code>this.handleClick = this.handleClick.bind(this)</code>{' '}
                in constructors? Because JSX <code>onClick={'{this.handleClick}'}</code> passes a detached function
                reference—losing the implicit <code>this</code> receiver when React invokes the callback!
              </p>
            </>
          ),
          terms: ['this Call-Site Binding', 'Arrow Function Lexical this'],
          references: [
            {
              label: 'ECMA-262 — Section 13.3.6: Function Calls & ResolveThisBinding',
              authors: 'Ecma Technical Committee 39 (TC39)',
              venue: 'tc39.es/ecma262',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-prototype-and-this',
          title: 'Diagnostic Check: [[Prototype]] Lookup & this Binding Precedence',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'Arrow functions lock lexical this at definition time (ignoring .call()), while Object.create(null) omits Object.prototype entirely.',
          visual: (
            <CheckQuestion
              scenario="An ES module defines: const cfg = Object.create(null); cfg.env = 'prod'; and an object svc = { name: 'Auth', run: () => this?.name, check() { return this.name; } }."
              prompt="What do svc.run.call({ name: 'Billing' }), const fn = svc.check; fn(), and cfg.toString return?"
              options={[
                {
                  id: 'a',
                  label: "undefined (arrow ignores .call), TypeError (strict detached fn() has this === undefined), and undefined (no Object.prototype)",
                  detail: 'Arrow functions capture module this (undefined), detached strict calls bind undefined, and null-prototype objects lack toString.',
                },
                {
                  id: 'b',
                  label: "'Billing', 'Auth', and '[object Object]'",
                  detail: '.call overrides arrows, detached functions remember svc, and Object.create(null) inherits Object.prototype.',
                },
                {
                  id: 'c',
                  label: "'Auth', undefined, and TypeError on cfg.toString()",
                  detail: 'Object literal arrows bind to svc automatically.',
                },
                {
                  id: 'd',
                  label: "undefined, 'Auth', and '[object Object]'",
                  detail: 'Detached check() retains implicit binding through closure.',
                },
              ]}
              correctId="a"
              explanation="1) Arrow function run captures the enclosing ES module top-level this (which is undefined), and .call() cannot rebind an arrow function's lexical this, returning undefined via optional chaining. 2) Detached `const fn = svc.check; fn()` drops the implicit receiver in strict mode, so `this` is undefined and reading `this.name` throws a TypeError. 3) `Object.create(null)` sets `[[Prototype]]` to `null`, so `cfg.toString` is `undefined` rather than `Object.prototype.toString`."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <code>Object.create(null)</code> eliminates prototype-chain surprises for hash tables,
                while ES modules enforce strict mode automatically.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'async-promises-microtasks-abort',
      number: '3.1.3',
      title: 'Async Semantics: Promises, Microtask Queue Ordering & async/await State Machines',
      depth: 'internals',
      summary:
        'Trace Promise Finite-State Machines, synchronous executors vs. FIFO Microtask Queue drain ahead of Macrotasks, async/await compiler desugaring into resumable continuations, and AbortController race-free fetch cancellation.',
      prerequisites: [
        'Section 3.1.1 (Lexical Environments & Closures)',
        'Section 3.1.2 (Prototype Chain & this Call-Site Binding)',
      ],
      terms: [
        'Promise Finite-State Machine (FSM)',
        'Microtask Queue',
        'async/await State Machine',
        'AbortController',
      ],
      slides: [
        {
          id: 'promises-and-microtask-ordering',
          title: 'Callbacks, Promise Finite-State Machines (FSM) & Microtask Queue Ordering',
          subtitle:
            'First-In, First-Out (FIFO) Microtask drain before Macrotasks and unhandled rejection hazards',
          tag: 'Internals · Concurrency Model',
          fragments: 2,
          takeaway:
            'Promise executor bodies run synchronously; .then/.catch continuations enqueue into the FIFO Microtask Queue, which drains completely before any Macrotask or paint.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PromiseMicrotaskQueueSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <SequenceDiagram
                    title="Trace: Sync Executor vs. Microtask vs. Macrotask"
                    actors={[
                      { id: 'stack', label: 'Call Stack', sublabel: 'Sync' },
                      { id: 'micro', label: 'Microtask Q', sublabel: 'FIFO' },
                      { id: 'macro', label: 'Macrotask Q', sublabel: 'Timer' },
                    ]}
                    steps={[
                      {
                        from: 'stack',
                        to: 'macro',
                        label: 'setTimeout(cb, 0)',
                        detail: 'Registers timer callback in Macrotask Queue; does NOT execute now.',
                      },
                      {
                        from: 'stack',
                        to: 'stack',
                        label: 'new Promise(exec)',
                        detail: 'Executor function runs SYNCHRONOUSLY right inside Call Stack; calling resolve() marks state fulfilled.',
                      },
                      {
                        from: 'stack',
                        to: 'micro',
                        label: '.then(onFulfilled)',
                        detail: 'Schedules onFulfilled into Microtask Queue (never executes synchronously!).',
                      },
                      {
                        from: 'micro',
                        to: 'stack',
                        label: 'Drain Microtask Queue',
                        detail: 'As soon as Call Stack empties, Event Loop drains ALL microtasks FIFO before touching Macrotasks or painting.',
                        kind: 'return',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Unhandled Rejections &amp; Starvation Traps
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                      <div>
                        <strong>Silent Bug → Crash:</strong> Returning a rejected Promise without <code>.catch()</code>{' '}
                        or <code>try/catch</code> fires <code>unhandledrejection</code> in browsers and terminates Node.js
                        (v15+ default).
                      </div>
                      <div>
                        <strong>Microtask Starvation:</strong> A recursive function scheduling{' '}
                        <code>Promise.resolve().then(loop)</code> drains infinitely inside Step 2, freezing browser
                        painting and input forever!
                      </div>
                      <div>
                        <strong>Combinators:</strong> Use <code>Promise.allSettled()</code> when partial failures are
                        valid; <code>Promise.all()</code> fails fast on first rejection (without cancelling siblings!).
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Self-contained scheduling model:</strong> JavaScript executes one synchronous Call Stack at a
                time. External events and timers (<code>setTimeout</code>, network I/O, user clicks) wait in the{' '}
                <strong>Macrotask (Task) Queue</strong>, one task per turn, whereas Promise callbacks (
                <code>.then</code>/<code>.catch</code>/<code>.finally</code> and <code>queueMicrotask</code>) enter a
                high-priority <strong>First-In, First-Out (FIFO) Microtask Queue</strong>. Immediately after the Call
                Stack empties—at the <em>Microtask Checkpoint</em>—the runtime drains <strong>every</strong> queued
                microtask (including newly enqueued ones) before yielding to the next Macrotask or browser paint
                (Chapter 4 traces full browser <code>requestAnimationFrame</code> and VSync frame timing).
              </p>
              <p>
                Callbacks inverted control of trust (a third-party SDK could call your callback 0 times, 5 times, or
                synchronously vs. asynchronously—releasing &quot;Zalgo&quot;). Promises guarantee{' '}
                <strong>at-most-once settlement</strong> and <strong>always-asynchronous microtask delivery</strong>{' '}
                for <code>.then()</code> handlers.
              </p>
            </>
          ),
          terms: ['Promise Finite-State Machine (FSM)', 'Microtask Queue'],
          references: [
            {
              label: 'ECMA-262 — Section 27.2: Promise Objects & HostEnqueuePromiseJob',
              authors: 'Ecma Technical Committee 39 (TC39)',
              venue: 'tc39.es/ecma262',
              year: 2025,
            },
            {
              label: 'HTML Standard — Event Loops & Perform a Microtask Checkpoint',
              authors: 'WHATWG',
              venue: 'html.spec.whatwg.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'async-await-desugaring-and-abortcontroller',
          title: 'async/await Resumable State Machines & AbortController Race Cancellation',
          subtitle:
            'Desugaring await continuations and cancelling stale HyperText Transfer Protocol (HTTP) fetches',
          tag: 'Internals · Async Control Flow',
          fragments: 0,
          takeaway:
            'async/await compiles into a resumable state machine where every await suspends execution and queues the remainder as a Microtask; AbortController prevents out-of-order fetch races.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Race-Free Typeahead Search via AbortController"
                filename="search-abort.c"
                language="c"
                code={ABORT_RACE_CODE}
                steps={[
                  {
                    title: '1. Abort Previous In-Flight Request',
                    lines: [4, 5, 6],
                    tag: 'Cancellation',
                    explanation:
                      'Before launching query N+1, calling activeController.abort() cancels query N at the browser network stack so stale slow responses never overwrite newer results.',
                  },
                  {
                    title: '2. Suspend at await fetch(..., { signal })',
                    lines: [9, 10],
                    tag: 'State Machine Yield',
                    explanation:
                      'Code before fetch() runs synchronously. At await, the async frame saves local registers into a heap AsyncFunctionObject, returns a pending Promise, and yields the Call Stack.',
                  },
                  {
                    title: '3. Resume on Microtask & Guard AbortError',
                    lines: [11, 12, 13],
                    tag: 'Error Hygiene',
                    explanation:
                      'When fetch settles, the continuation resumes in the Microtask Queue. Aborted requests reject with DOMException("AbortError"), which we swallow cleanly while rethrowing real errors.',
                  },
                ]}
              />
              <Callout kind="production" title="Avoid Sequential await Waterfalls">
                Writing <code>const a = await fetchA(); const b = await fetchB();</code> serializes two independent{' '}
                <code>150 ms</code> round trips into <code>300 ms</code>. Launch independent promises concurrently with{' '}
                <code>const [a, b] = await Promise.all([fetchA({'{ signal }'}), fetchB({'{ signal }'})])</code> and
                apply <code>AbortSignal.timeout(5000)</code> or <code>AbortSignal.any([userSignal, timeoutSignal])</code>{' '}
                in modern 2024–2026 runtimes!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Under the hood in V8, an <code>async function</code> allocates an internal generator-like state machine
                with a numeric state tag (e.g., <code>state = 0</code> before first <code>await</code>,{' '}
                <code>state = 1</code> after). Even <code>await 42</code> (a non-Promise primitive) wraps{' '}
                <code>Promise.resolve(42)</code> and unconditionally suspends to a microtask—so code <em>after</em>{' '}
                <code>await</code> always runs asynchronously.
              </p>
            </>
          ),
          terms: ['async/await State Machine', 'AbortController'],
          references: [
            {
              label: 'V8 Blog — Faster Async Functions and Promises',
              authors: 'Maya Lekova & Benedikt Meurer',
              venue: 'v8.dev/blog/fast-async',
              year: 2018,
            },
            {
              label: 'MDN Web Docs — AbortController & AbortSignal.any()',
              authors: 'Mozilla Contributors',
              venue: 'developer.mozilla.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-async-microtask-order',
          title: 'Diagnostic Check: Promise Executor, async/await & Microtask Ordering',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.3',
          fragments: 0,
          takeaway:
            'new Promise executor runs synchronously, code after await resumes via the FIFO Microtask Queue, and setTimeout(0) waits for the next Macrotask turn.',
          visual: (
            <CheckQuestion
              scenario="Execute: console.log('1'); setTimeout(() => console.log('2'), 0); new Promise((res) => { console.log('3'); res(); }).then(() => console.log('4')); async function g() { console.log('5'); await Promise.resolve(); console.log('6'); } g(); console.log('7');"
              prompt="What is the exact console log sequence?"
              options={[
                {
                  id: 'a',
                  label: '1 → 3 → 5 → 6 → 7 → 4 → 2',
                  detail: 'async function g() finishes line 6 synchronously before returning to line 7.',
                },
                {
                  id: 'b',
                  label: '1 → 7 → 3 → 5 → 4 → 6 → 2',
                  detail: 'new Promise executor defers 3 into the Microtask Queue.',
                },
                {
                  id: 'c',
                  label: '1 → 3 → 5 → 7 → 4 → 6 → 2',
                  detail: 'Sync executor (3) and pre-await (5) run on Call Stack; Microtasks (4, 6) drain FIFO before Macrotask (2).',
                },
                {
                  id: 'd',
                  label: '1 → 2 → 3 → 5 → 7 → 4 → 6',
                  detail: 'setTimeout(..., 0) executes immediately before Promise callbacks.',
                },
              ]}
              correctId="c"
              explanation="1) '1' runs synchronously. 2) setTimeout queues '2' as a Macrotask. 3) The new Promise executor runs synchronously, printing '3' and queuing '4' in the Microtask Queue. 4) Calling g() prints '5' synchronously, then suspends at `await`, queuing '6' in the Microtask Queue behind '4'. 5) '7' completes the Call Stack. 6) Microtask Queue drains FIFO: '4', then '6'. 7) Macrotask '2' runs last."
            />
          ),
          notes: (
            <>
              <p>
                Notice how async semantics bridge straight into Topic 3.2: React batching,{' '}
                <code>queueMicrotask</code> scheduling, and stale closures inside <code>async</code> effect callbacks all
                depend on this exact execution model.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
