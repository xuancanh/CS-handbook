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
      <text x="390" y="180" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        var: hoisted + initialized to undefined | function: full body
      </text>
      <text x="390" y="193" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        let/const: hoisted to Env Record, UNINITIALIZED in TDZ → RefError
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
        Why One Tiny Event Listener Leaks 4 MiB + a Detached DOM Subtree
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
      <text x="410" y="179" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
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
      <text x="410" y="183" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Safe Dictionary: Object.create(null) skips Object.prototype (immune to __proto__ pollution)
      </text>
    </svg>
  );
}

function HiddenClassAndPrototypePollutionSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="V8 Hidden Class Map Inline Cache transitions from monomorphic to megamorphic alongside Prototype Pollution attack and defense"
    >
      {/* Left: V8 Hidden Classes & IC */}
      <rect x="12" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. V8 Hidden Class (Map) &amp; Inline Cache (IC)
      </text>
      <text x="28" y="48" fontSize="9" fill="var(--text-muted)">
        Consistent field order shares 1 Map shape for O(1) offset loads
      </text>

      <rect x="28" y="64" width="356" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="42" y="81" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Monomorphic (1 Map shape)
      </text>
      <text x="42" y="95" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 pointer check → direct memory offset load (fastest!)
      </text>

      <rect x="28" y="110" width="356" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="42" y="127" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Polymorphic (2–4 Map shapes)
      </text>
      <text x="42" y="141" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Linear check across 2–4 shapes (e.g. optional fields)
      </text>

      <rect x="28" y="156" width="356" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="42" y="173" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Megamorphic (&gt;4 shapes or __proto__ write)
      </text>
      <text x="42" y="188" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        IC misses → slow global hash-table lookup every call
      </text>

      {/* Right: Prototype Pollution */}
      <rect x="420" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        B. Prototype Pollution Hazard &amp; Defense
      </text>
      <text x="436" y="48" fontSize="9" fill="var(--text-muted)">
        Untrusted JSON keys can hijack Object.prototype if merged blindly
      </text>

      <rect x="436" y="64" width="356" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="450" y="83" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Attack: target[&quot;__proto__&quot;][&quot;isAdmin&quot;] = true
      </text>
      <text x="450" y="99" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Mutates shared Object.prototype! Now EVERY plain object
      </text>
      <text x="450" y="113" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {'({})'} inherits user.isAdmin === true across the app!
      </text>

      <rect x="436" y="134" width="356" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="450" y="153" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Defense: Guard Keys or Drop Object.prototype
      </text>
      <text x="450" y="169" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1) Check Object.hasOwn(src, k) &amp; reject __proto__
      </text>
      <text x="450" y="184" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2) Store dynamic keys in new Map() or Object.create(null)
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
      <text x="380" y="48" fontSize="9" fill="var(--text-muted)">
        Drains Microtask Queue 100% FIFO (even nested ones!) before Paint / Macrotask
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
      <text x="586" y="186" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Pitfall: Uncaught rejection fires unhandledrejection (crashes Node!)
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
        'Understand why variables outlive function returns, Creation vs. Execution Phases, Temporal Dead Zone (TDZ) ReferenceErrors, heap-allocated Lexical Environment Records, and why shared V8 Contexts cause detached DOM subtree memory leaks.',
      terms: [
        'Execution Context',
        'Lexical Environment Record',
        'Temporal Dead Zone (TDZ)',
        'Closure',
      ],
      slides: [
        {
          id: 'why-scopes-and-closures-matter',
          title: 'Why Variables Outlive Function Calls: Vocabulary Primer & Worked Examples',
          subtitle:
            'A zero-jargon on-ramp to Execution Contexts, Stack vs. Heap memory, and closures before tracing frames',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'A function frame pops off the Call Stack as soon as it returns, so JavaScript keeps any variable captured by an inner function alive in a heap Lexical Environment.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ borderColor: 'var(--accent-border)', background: 'var(--bg-elevated)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Core Intuition: Why Do Closures Exist?
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Imagine calling <code>makeCounter()</code> to create a <code>count = 0</code> variable and returning an{' '}
                  <code>increment()</code> click handler. <code>makeCounter()</code> finishes in microseconds—yet when a
                  user clicks a button ten minutes later, <code>increment()</code> still reads and updates{' '}
                  <code>count</code>! To make that possible without leaking everything globally, JavaScript separates{' '}
                  <strong>short-lived execution frames</strong> (Call Stack) from{' '}
                  <strong>long-lived variable dictionaries</strong> (Heap Lexical Environments).
                </p>
              </div>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    1. On-Canvas Vocabulary Primer (Zero External Lookup Needed)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                    <div>
                      <strong>Execution Context:</strong> The runtime record for one active script or function call—storing
                      its active line pointer (<strong>instruction pointer</strong>), its <code>this</code> binding
                      (the object a method acts on, defaulting to <code>globalThis</code> in non-strict top-level code),
                      and a link to its local variables.
                    </div>
                    <div>
                      <strong>Call Stack vs. Heap:</strong> The <strong>Call Stack</strong> is a Last-In, First-Out
                      (LIFO) stack of active function frames (pushed on call, popped on return). The{' '}
                      <strong>Heap</strong> is long-lived object memory where captured variables survive after return.
                    </div>
                    <div>
                      <strong>Lexical Environment Record ([[Environment]]):</strong> The scope dictionary mapping variable
                      names to values; every function stores a hidden <code>[[Environment]]</code> pointer to the scope
                      where it was <em>written</em>.
                    </div>
                    <div>
                      <strong>Hoisting &amp; Temporal Dead Zone (TDZ):</strong> Registering declarations before line 1 runs.{' '}
                      <code>var</code> initializes to <code>undefined</code>; <code>let</code>/<code>const</code> exist
                      from block entry but remain uninitialized in the <strong>TDZ</strong> until their line runs.
                    </div>
                    <div>
                      <strong>Garbage Collection (GC) Root:</strong> Always-reachable starting pointers (global variables,
                      active Call Stack frames, and registered browser listeners); anything unreachable from a GC Root
                      is freed automatically.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2a. Worked Example: TDZ Shadowing
                    </div>
                    <pre className="mono" style={{ margin: 0, fontSize: '0.76rem', overflowX: 'auto' }}>
                      {`let x = 1; // outer binding\n{\n  // Inner x is hoisted into block TDZ!\n  console.log(x); // ReferenceError (NOT 1)\n  let x = 2;\n}`}
                    </pre>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2b. Worked Example: makeCounter() Closure
                    </div>
                    <pre className="mono" style={{ margin: 0, fontSize: '0.76rem', overflowX: 'auto' }}>
                      {`function makeCounter() {\n  let count = 0; // promoted to Heap Env!\n  return () => ++count; // keeps [[Environment]]\n}\nconst inc = makeCounter(); // makeCounter pops\ninc(); // 1  |  inc(); // 2`}
                    </pre>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read this slide from top to bottom before jumping into engine internals on the next two slides. First,
                notice the core puzzle: when <code>makeCounter()</code> finishes and its Call Stack frame is popped,
                normally every local variable inside it would vanish.
              </p>
              <p>
                Walk through the <strong>Vocabulary Primer</strong>: the Call Stack handles <em>control flow</em> (which
                function is running right now, tracked by its instruction pointer and <code>this</code> binding), while
                Heap Lexical Environment Records handle <em>variable storage</em> whenever an inner function needs those
                variables later. Because Garbage Collection only frees objects unreachable from a <strong>GC Root</strong>,
                storing <code>inc</code> in a variable keeps <code>makeCounter</code>’s environment alive via{' '}
                <code>inc.[[Environment]]</code>.
              </p>
              <p>
                Finally, trace the two tiny snippets at the bottom: in <strong>2a</strong>, inner <code>let x = 2</code>{' '}
                is registered at block entry (hoisted) in an uninitialized TDZ state, so reading <code>x</code> one line
                earlier throws <code>ReferenceError</code> instead of falling back to outer <code>x = 1</code>. In{' '}
                <strong>2b</strong>, <code>inc()</code> mutates the same heap <code>count</code> slot across calls,
                printing <code>1</code> then <code>2</code>—which we trace step-by-step in Slide 3.
              </p>
            </>
          ),
          terms: ['Execution Context', 'Lexical Environment Record', 'Temporal Dead Zone (TDZ)', 'Closure'],
        },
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
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Two-Phase Context Initialization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      During the <strong>Creation Phase</strong>, the engine scans declarations before executing line 1:
                      <code>var</code> is bound and initialized to <code>undefined</code>, function declarations bind
                      their full body, and <code>let</code>/<code>const</code> are registered as{' '}
                      <strong>uninitialized</strong>. Each frame also records its <code>this</code> binding (
                      <code>globalThis</code> at top level in non-strict scripts, or <code>undefined</code> in strict
                      functions) and active <strong>instruction pointer</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. The Temporal Dead Zone (TDZ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Reading a <code>let</code> or <code>const</code> variable between block entry and its initializer
                      line hits the <strong>TDZ</strong> and throws a <code>ReferenceError</code>—even if an outer
                      scope defines the same identifier, preventing subtle uninitialized-read bugs during the Execution
                      Phase.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two halves of the diagram: <strong>Box A (left)</strong> shows the{' '}
                <strong>Call Stack</strong>, which grows upward as Last-In, First-Out (LIFO) frames—<code>Frame 0</code>{' '}
                is the Global Execution Context (with <code>this: globalThis</code>), and above it sits the active{' '}
                <code>inner()</code> frame tracking its instruction pointer and <code>LexEnv</code> link to{' '}
                <code>Heap #2</code>.
              </p>
              <p>
                <strong>Box B (right)</strong> shows why closures work: <code>outerFn()</code> has already popped off the
                Call Stack, yet its <strong>Lexical Environment Record</strong> (<code>Env #1</code> holding{' '}
                <code>count: 42</code>) remains alive on the Heap because <code>Env #2</code>’s outer{' '}
                <code>[[Environment]]</code> pointer links to <code>Env #1</code>. The yellow strip at the bottom
                contrasts the Creation Phase rules: <code>var</code> starts at <code>undefined</code>, functions bind
                their full body, and <code>let</code>/<code>const</code> sit uninitialized in the TDZ until their
                declaration line executes.
              </p>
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
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.75rem', borderColor: 'var(--border-strong)', background: 'var(--bg-subtle)' }}
              >
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>Quick Terms Used Below:</strong> <code>MiB</code> = mebibytes (1 MiB = 1,048,576 bytes);{' '}
                  <code>Uint8Array</code> = raw fixed-length byte array; <strong>V8 Context</strong> = V8 engine’s
                  heap fixed-slot array storing all captured variables for a scope;{' '}
                  <strong>Detached DOM Subtree</strong> = elements removed from the visible page that stay pinned in RAM
                  if JS retains even one child node; <code>AbortController</code> = browser cancellation handle whose{' '}
                  <code>signal</code> auto-removes event listeners on <code>.abort()</code> (detailed in Section 3.1.3).
                </div>
              </div>
              <ClosureRetentionLeakSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <CodeWalkthrough
                    title="Walkthrough: Shared V8 Context Retention Bug"
                    filename="row-handlers.js"
                    language="c"
                    code={CLOSURE_LEAK_CODE}
                    steps={[
                      {
                        title: '1. Allocate 4 MiB Buffer + DOM Node',
                        lines: [2, 3],
                        tag: 'Scope Bindings',
                        explanation:
                          'hugePayload (4 MiB Uint8Array) and rowEl (DOM element) are declared inside attachRowHandlers.',
                      },
                      {
                        title: '2. Ephemeral Closure Captures hugePayload',
                        lines: [6, 7],
                        tag: 'Context Promotion',
                        explanation:
                          'Because logStats closes over hugePayload, V8 promotes hugePayload into a shared heap Context slot—even though logStats finishes immediately!',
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
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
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
                Follow the retention chain in the SVG from left to right: a live <code>window.resize</code> listener acts
                as a <strong>GC Root</strong> pointing to the <code>onClick</code> closure. Even though{' '}
                <code>onClick</code> only references <code>rowEl</code>, V8 packs every captured variable in{' '}
                <code>attachRowHandlers</code> into a single shared <strong>V8 Context</strong> fixed-slot array (
                <code>slot[0]: rowEl</code> and <code>slot[1]: hugePayload</code>). As a result, both the 4 MiB{' '}
                <code>Uint8Array</code> and <code>rowEl</code>’s entire <strong>detached DOM subtree</strong> stay
                pinned in memory even after the row is removed from the page.
              </p>
              <p>
                Next, step through both interactive primitives below the SVG. In <strong>row-handlers.js</strong>,
                observe line 6: calling the short-lived <code>logStats()</code> promotes <code>hugePayload</code> into
                the shared Context, and line 11 forgets to remove the <code>window</code> listener. Then step through{' '}
                <strong>StateTrace</strong> for <code>makeCounter()</code> to contrast intentional retention: when{' '}
                <code>makeCounter()</code> pops, <code>inc.[[Environment]]</code> keeps <code>Heap Env #1</code> alive
                so calls <code>#1</code> and <code>#2</code> advance <code>count</code> from <code>0 → 1 → 2</code>.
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
              explanation="1) Because init() and onKey() share the same outer lexical scope, V8 places captured bindings from setupPanel() into a single shared Context object—so the live window keydown listener pins parseCache until the listener is removed. 2) Inner let mode is hoisted to the block's Lexical Environment in an uninitialized state (TDZ), shadowing outer const mode and throwing ReferenceError when accessed before initialization."
            />
          ),
          notes: (
            <>
              <p>
                Separating <code>init()</code> into a helper function or setting <code>parseCache = null</code> after
                initialization breaks the retention edge cleanly, while keeping <code>let</code> declarations at the top
                of their block avoids TDZ traps.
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
        'Master [[Prototype]] delegation chains, shadowing vs. Object.create(null) security dictionaries, V8 Hidden Class shapes and Inline Caches (IC), Prototype Pollution defense, and the strict 4-rule this call-site precedence hierarchy vs. lexical arrow capture.',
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
            'Own-property vs. prototype lookup, write-shadowing traps, and null-prototype dictionaries',
          tag: 'Mechanism · Object Model',
          fragments: 2,
          takeaway:
            'Property reads walk the internal [[Prototype]] chain up to null, whereas writes create own properties on the receiver; Object.create(null) omits Object.prototype entirely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PrototypeChainLookupSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. [[Prototype]] Reads vs. Write Shadowing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every JS object holds a hidden <code>[[Prototype]]</code> link to a fallback object. Reading{' '}
                      <code>u.role</code> walks that chain until found or <code>null</code>. Assigning{' '}
                      <code>u.role = &apos;admin&apos;</code> creates an <strong>own</strong> property on <code>u</code>{' '}
                      (shadowing <code>User.prototype.role</code>), whereas mutating a shared prototype array (
                      <code>u.tags.push(&apos;x&apos;)</code>) mutates the prototype seen by <em>every</em> instance!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Null-Prototype Dictionaries: Object.create(null)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A plain literal <code>{'{}'}</code> automatically inherits <code>Object.prototype</code> methods
                      like <code>toString</code>, <code>constructor</code>, and the legacy <code>__proto__</code>{' '}
                      accessor. Calling <code>Object.create(null)</code> sets <code>[[Prototype]] = null</code>,
                      creating a pure key-value map with zero inherited keys.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the horizontal chain in the SVG from left to right: <code>u = new User()</code> only has an{' '}
                <strong>own</strong> property <code>name = &quot;Lin&quot;</code>. When code reads <code>u.role</code>,
                the engine misses on <code>u</code>, follows <code>[[Prototype]]</code> to <code>User.prototype</code>,
                and finds <code>role: &quot;member&quot;</code>. If a lookup misses there too (such as{' '}
                <code>u.toString()</code>), it continues to <code>Object.prototype</code>, whose own{' '}
                <code>[[Prototype]]</code> is <code>null</code> (terminating the search with <code>undefined</code>).
              </p>
              <p>
                In the two panels below, notice the asymmetry between reads and writes: assigning a primitive{' '}
                <code>u.role = &apos;admin&apos;</code> writes an own property onto <code>u</code> without altering{' '}
                <code>User.prototype</code>, whereas reading a prototype-owned array <code>u.tags</code> and calling{' '}
                <code>.push()</code> mutates the shared array across all instances. ES6 <code>class</code> methods live
                on <code>ClassName.prototype</code>, while constructor fields become own properties.
              </p>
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
          ],
        },
        {
          id: 'v8-hidden-classes-ic-and-prototype-pollution',
          title: 'V8 Hidden Classes (Maps), Inline Caches (IC) & Prototype Pollution',
          subtitle:
            'How object shape stability drives O(1) monomorphic property loads and how untrusted keys hijack Object.prototype',
          tag: 'Mechanism · Engine & Security',
          fragments: 2,
          takeaway:
            'Consistent property initialization order keeps V8 Inline Caches monomorphic (O(1) offset loads), while untrusted dynamic keys must be isolated in new Map() or Object.create(null) to block Prototype Pollution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HiddenClassAndPrototypePollutionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. V8 Hidden Classes (Maps) &amp; Inline Caches (IC)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      V8 assigns every object shape an internal descriptor called a <strong>Hidden Class (Map)</strong>{' '}
                      mapping property names to fixed byte offsets. An <strong>Inline Cache (IC)</strong> at a property
                      read remembers that Map: <strong>monomorphic</strong> (1 shape) loads in <code>O(1)</code>;{' '}
                      <strong>polymorphic</strong> (2–4 shapes) checks a short list; <strong>megamorphic</strong> (&gt;4
                      shapes, or mutating <code>__proto__</code>) falls back to a slow hash-table lookup.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Prototype Pollution &amp; Production Defense
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If an application recursively merges untrusted JSON containing <code>&quot;__proto__&quot;</code>{' '}
                      into a plain <code>{'{}'}</code>, the <code>Object.prototype.__proto__</code> setter redirects
                      writes onto <code>Object.prototype</code> itself—polluting every object in the process! Defend by
                      checking <code>Object.hasOwn(src, key)</code>, rejecting <code>__proto__</code>/
                      <code>constructor</code>, or using <code>new Map()</code> / <code>Object.create(null)</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through <strong>Panel A (left)</strong> of the SVG: JavaScript objects look like dynamic dictionaries
                in source code, but V8 avoids dictionary lookups by grouping objects created with identical property
                names in the same order under a shared <strong>Hidden Class (Map)</strong>. Always initialize all
                instance fields inside your <code>constructor()</code> in a fixed order (even setting missing fields to{' '}
                <code>null</code>) so call sites stay <strong>monomorphic</strong> instead of degrading through{' '}
                <strong>polymorphic</strong> to <strong>megamorphic</strong> (Chapter 4 connects megamorphic IC misses to
                TurboFan Just-In-Time deoptimizations).
              </p>
              <p>
                Then trace <strong>Panel B (right)</strong>: because plain objects inherit <code>__proto__</code> from{' '}
                <code>Object.prototype</code>, an attacker sending <code>{'{"__proto__": {"isAdmin": true}}'}</code> into
                a naive <code>deepMerge(target, payload)</code> function writes <code>isAdmin = true</code> directly
                onto <code>Object.prototype</code>. Every object in the tab then suddenly reads{' '}
                <code>user.isAdmin === true</code>! Using <code>new Map()</code> or <code>Object.create(null)</code>{' '}
                completely removes <code>Object.prototype</code> from the lookup chain.
              </p>
              <Callout kind="production" title="Prototype Pollution Checklist">
                Never index user-controlled keys onto plain <code>{'{}'}</code> objects without verifying{' '}
                <code>Object.hasOwn(obj, key)</code> and blocking <code>__proto__</code>, <code>constructor</code>, and{' '}
                <code>prototype</code>—or prefer <code>new Map()</code> for arbitrary string keys.
              </Callout>
            </>
          ),
          terms: ['Prototype Chain ([[Prototype]])', 'Object.create(null)'],
          references: [
            {
              label: 'V8 Blog — Fast Properties in V8 (Hidden Classes & Inline Caches)',
              authors: 'Camillo Bruni',
              venue: 'v8.dev/blog/fast-properties',
              year: 2017,
            },
            {
              label: 'OWASP — Prototype Pollution Prevention',
              authors: 'OWASP Foundation',
              venue: 'cheatsheetseries.owasp.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'this-binding-4-rules-and-arrows',
          title: 'The 4 this Call-Site Binding Rules & Arrow Function Lexical Capture',
          subtitle:
            'Strict precedence order (new > explicit > implicit > default) vs. Application Programming Interface (API) callbacks',
          tag: 'Mechanism · Call-Site Resolution',
          fragments: 2,
          takeaway:
            'For regular functions, this is determined dynamically at the call site by strict precedence (new > call/apply/bind > obj.fn() > default); arrow functions capture outer this lexically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.75rem', borderColor: 'var(--border-strong)', background: 'var(--bg-subtle)' }}
              >
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>Runtime Terminology:</strong> <strong>ES modules</strong> (modern <code>import</code>/
                  <code>export</code> files) always run in <strong>strict mode</strong> (where unbound <code>this</code>{' '}
                  is <code>undefined</code> rather than leaking <code>globalThis</code> as in legacy{' '}
                  <strong>sloppy mode</strong>). Regular functions receive a dynamic <code>[[ThisValue]]</code> receiver
                  slot at call time; arrow functions have no <code>[[ThisValue]]</code> slot and instead look up{' '}
                  <code>this</code> lexically. <strong>JSX</strong> (JavaScript XML) is React’s HTML-like template
                  syntax (e.g., <code>onClick={'{this.handleClick}'}</code>).
                </div>
              </div>
              <CodeWalkthrough
                title="Tracing All 4 this Precedence Rules + Arrow Lexical Capture"
                filename="this-rules.js"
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
                      'Arrow functions have NO [[ThisValue]] slot of their own. readArrow inside an object literal captures the enclosing module/function this (undefined in ES modules), NOT widget!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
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
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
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
                Step through all 5 steps of <strong>this-rules.js</strong> from bottom precedence (#4) up to highest
                precedence (#1), then contrast with arrow functions. Notice the key mental shift: for a regular
                function, ignore <em>where it was written</em> and inspect <em>how the call site looks</em>. Calling{' '}
                <code>detached()</code> has no dot receiver (Rule 4 → <code>undefined</code> in strict ES modules);{' '}
                <code>widget.readId()</code> has <code>widget</code> to the left of the dot (Rule 3);{' '}
                <code>.call()</code>/<code>.bind()</code> explicitly pass <code>{'{ id: ... }'}</code> (Rule 2); and{' '}
                <code>new Bound()</code> beats even <code>.bind()</code> by allocating a fresh empty <code>{'{}'}</code>{' '}
                (Rule 1).
              </p>
              <p>
                In Step 5, <code>readArrow</code> does the exact opposite: arrow functions skip all 4 call-site rules
                because they lack an internal <code>[[ThisValue]]</code> slot, resolving <code>this</code> up the
                lexical <code>[[Environment]]</code> chain just like any ordinary closure variable. That is also why
                React class components historically required <code>this.handleClick = this.handleClick.bind(this)</code>{' '}
                or arrow class fields: JSX <code>onClick={'{this.handleClick}'}</code> passes a detached function
                reference, losing the implicit receiver when React later invokes it.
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
              explanation="1) Arrow function run captures the enclosing ES module top-level this (which is undefined), and .call() cannot rebind an arrow function's lexical this, returning undefined via optional chaining. 2) Detached const fn = svc.check; fn() drops the implicit receiver in strict mode, so this is undefined and reading this.name throws a TypeError. 3) Object.create(null) sets [[Prototype]] to null, so cfg.toString is undefined rather than Object.prototype.toString."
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
        'Trace Promise Finite-State Machines, synchronous executors vs. FIFO Microtask Queue drain ahead of Macrotasks, worked execution traces, async/await compiler desugaring into resumable continuations, and AbortController race-free fetch cancellation.',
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
          title: 'Callbacks, Promise Finite-State Machines (FSM) & Event Loop Turn Rules',
          subtitle:
            'Immutable pending → settled transitions and why the Microtask Checkpoint drains before Macrotasks',
          tag: 'Internals · Concurrency Model',
          fragments: 2,
          takeaway:
            'Promise executors run synchronously and settle at most once; .then/.catch continuations join the FIFO Microtask Queue, which drains completely at the Microtask Checkpoint before any Macrotask or paint.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PromiseMicrotaskQueueSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Promise FSM Guarantees (No &quot;Zalgo&quot;)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Raw callbacks inverted trust—a third-party helper could fire 0 times, 5 times, or unpredictably
                      synchronously vs. asynchronously. A Promise starts <code>pending</code>, runs its executor{' '}
                      <strong>synchronously</strong>, transitions <strong>at most once</strong> to{' '}
                      <code>fulfilled</code> or <code>rejected</code>, and always schedules <code>.then()</code>/
                      <code>.catch()</code> handlers asynchronously as <strong>Microtasks</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Microtask Checkpoint vs. Macrotask Queue
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Macrotasks</strong> (<code>setTimeout</code>, network/disk Input/Output [<code>I/O</code>],
                      clicks, and <code>requestAnimationFrame</code> [<code>rAF</code>] frame callbacks) execute one
                      task per Event Loop turn. <strong>Microtasks</strong> (<code>Promise.then</code>,{' '}
                      <code>queueMicrotask</code>) drain <strong>100% FIFO</strong> at the{' '}
                      <strong>Microtask Checkpoint</strong> immediately when the Call Stack empties—before any paint or
                      next Macrotask!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both halves of the SVG. In <strong>Part A (left)</strong>, a Promise is a 3-state
                Finite-State Machine: it begins <code>pending</code> while the executor function runs synchronously on
                the Call Stack. The first call to <code>resolve(value)</code> or <code>reject(reason)</code> locks the
                state permanently; any second call is silently ignored.
              </p>
              <p>
                In <strong>Part B (right)</strong>, follow the numbered Event Loop phases left to right: (1) synchronous
                Call Stack code runs to completion; (2) at the <strong>Microtask Checkpoint</strong>, every queued
                Microtask (<code>.then</code>, <code>await</code> continuations, <code>queueMicrotask</code>) drains in
                First-In, First-Out (FIFO) order—including new microtasks pushed during the drain; (3) only once the
                Microtask Queue is empty does the browser paint or pick the next single <strong>Macrotask</strong> (such
                as <code>setTimeout</code>, <code>I/O</code>, or <code>requestAnimationFrame</code>). Note the red footer
                warning: leaving a rejected Promise without a rejection handler triggers <code>unhandledrejection</code>{' '}
                (and terminates Node.js by default).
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
          id: 'microtask-vs-macrotask-worked-trace',
          title: 'Worked Trace: Call Stack, FIFO Microtasks, Starvation & Combinators',
          subtitle:
            'Hand-tracing sync → Promise.then / queueMicrotask → setTimeout ordering and failure hazards',
          tag: 'Internals · Worked Execution Trace',
          fragments: 2,
          takeaway:
            'Draining every Microtask FIFO—including newly enqueued ones—before the next Macrotask explains both exact log order and why recursive microtasks freeze UI painting.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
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
                        detail: 'Executor runs SYNCHRONOUSLY on Call Stack; resolve() marks state fulfilled.',
                      },
                      {
                        from: 'stack',
                        to: 'micro',
                        label: '.then(onFulfilled)',
                        detail: 'Enqueues onFulfilled into Microtask Queue (never runs synchronously!).',
                      },
                      {
                        from: 'micro',
                        to: 'stack',
                        label: 'Microtask Checkpoint',
                        detail: 'When Call Stack empties, Event Loop drains ALL microtasks FIFO before Macrotasks or painting.',
                        kind: 'return',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <StateTrace
                    title="Worked Trace: log('1'); setTimeout('2'); Promise.then('3'); queueMicrotask('4'); log('5');"
                    columns={['Queue / Output', 'Contents', 'Status']}
                    steps={[
                      {
                        label: '1. Sync Call Stack',
                        summary: "Runs log('1'), schedules '2' (Macrotask), '3' & '4' (Microtasks), runs log('5').",
                        state: {
                          'Call Stack': "log('1') ... log('5') → pops",
                          'Microtask Queue': "['3' (.then), '4' (queueMicrotask)]",
                          'Macrotask Queue': "['2' (setTimeout)]",
                          'Console Output': '1, 5',
                        },
                      },
                      {
                        label: '2. Microtask Checkpoint (FIFO)',
                        summary: "Call Stack is empty → drains '3' then '4' completely before touching Macrotasks.",
                        status: 'ok',
                        state: {
                          'Call Stack': "runs '3', then '4'",
                          'Microtask Queue': '[] (empty!)',
                          'Macrotask Queue': "['2' (waiting)]",
                          'Console Output': '1, 5, 3, 4',
                        },
                      },
                      {
                        label: '3. Next Macrotask Turn',
                        summary: "Browser may paint if needed, then pops 1 Macrotask ('2') into Call Stack.",
                        status: 'ok',
                        state: {
                          'Call Stack': "runs '2' → pops",
                          'Microtask Queue': '[]',
                          'Macrotask Queue': '[]',
                          'Console Output': '1, 5, 3, 4, 2',
                        },
                      },
                    ]}
                  />
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Microtask Starvation & Promise Combinators">
                <strong>Microtask Starvation:</strong> A recursive loop{' '}
                <code>Promise.resolve().then(loop)</code> keeps re-filling the Microtask Queue inside the checkpoint,
                starving rendering and user clicks forever (use <code>setTimeout</code> or <code>scheduler.yield()</code>{' '}
                to yield to the browser). <strong>Combinators:</strong> Use <code>Promise.allSettled()</code> when
                partial failures are valid; <code>Promise.all()</code> fails fast on first rejection without cancelling
                sibling HTTP requests; <code>Promise.race()</code> settles with the first settled promise.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through both visualizations side by side. First, <strong>SequenceDiagram (left)</strong> shows the
                lifecycle of a single Event Loop turn: <code>setTimeout(cb, 0)</code> registers a callback in the
                Macrotask Queue and returns immediately; <code>new Promise(exec)</code> runs its executor synchronously on
                the Call Stack; <code>.then()</code> pushes a continuation to the Microtask Queue; and finally the{' '}
                <strong>Microtask Checkpoint</strong> drains the Microtask Queue back onto the Call Stack.
              </p>
              <p>
                Second, step through <strong>StateTrace (right)</strong> on the concrete 5-statement snippet. Notice why{' '}
                <code>1, 5</code> prints first (both are synchronous), why <code>3, 4</code> runs next in strict FIFO
                enqueue order during Step 2 (even though <code>setTimeout(..., 0)</code> was registered earlier on line
                2!), and why <code>2</code> runs last in Step 3. Chapter 4 connects this exact turn structure to browser{' '}
                <code>requestAnimationFrame</code> and VSync frame timing.
              </p>
            </>
          ),
          terms: ['Promise Finite-State Machine (FSM)', 'Microtask Queue'],
        },
        {
          id: 'async-await-desugaring-and-abortcontroller',
          title: 'async/await Resumable State Machines & AbortController Race Cancellation',
          subtitle:
            'Desugaring await continuations and cancelling stale HyperText Transfer Protocol (HTTP) fetches',
          tag: 'Internals · Async Control Flow',
          fragments: 2,
          takeaway:
            'async/await compiles into a resumable state machine where every await suspends execution and queues the remainder as a Microtask; AbortController prevents out-of-order fetch races.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Race-Free Typeahead Search via AbortController"
                filename="search-abort.js"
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
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. How async/await Desugars in V8
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The engine lowers an <code>async function</code> into a resumable{' '}
                      <strong>AsyncFunctionObject</strong> state machine on the heap with a state tag (
                      <code>state = 0</code> before first <code>await</code>, <code>state = 1</code> after). Even{' '}
                      <code>await 42</code> wraps <code>Promise.resolve(42)</code> and unconditionally yields—code after{' '}
                      <code>await</code> <em>always</em> resumes as a Microtask.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. AbortController &amp; DOMException Mechanics
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>new AbortController()</code> produces a linked <code>signal</code> passed into{' '}
                      <code>fetch(..., {'{ signal }'})</code> or <code>addEventListener</code>. Calling{' '}
                      <code>.abort()</code> aborts the underlying browser HTTP stream and rejects its Promise with a{' '}
                      <strong>DOMException</strong> whose <code>.name === &apos;AbortError&apos;</code>—letting the
                      catch block distinguish deliberate cancellation from genuine network failures.
                    </p>
                  </div>
                </Fragment>
              </div>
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
                Walk through <strong>search-abort.js</strong> step by step: on every keystroke, lines 4–6 call{' '}
                <code>activeController?.abort()</code> to cancel any superseded request before allocating a fresh{' '}
                <code>AbortController</code>. On line 9, <code>fetch(...)</code> begins synchronously, then{' '}
                <code>await</code> suspends <code>searchUsers</code>, saves its local variables (<code>query</code>,{' '}
                <code>signal</code>) inside a heap <code>AsyncFunctionObject</code> (Panel 1), and returns a pending
                Promise to the caller.
              </p>
              <p>
                When the HTTP response returns—or when a newer keystroke calls <code>.abort()</code>—the continuation
                resumes in the FIFO Microtask Queue at line 10 or jumps into <code>catch (err)</code> on lines 12–14.
                As Panel 2 explains, an aborted fetch rejects with a <code>DOMException</code> named{' '}
                <code>AbortError</code>, which line 13 ignores cleanly while still rethrowing real server or network
                errors. Finally, review the Callout to avoid accidental sequential <code>await</code> waterfalls.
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
              explanation="1) '1' runs synchronously. 2) setTimeout queues '2' as a Macrotask. 3) The new Promise executor runs synchronously, printing '3' and queuing '4' in the Microtask Queue. 4) Calling g() prints '5' synchronously, then suspends at await, queuing '6' in the Microtask Queue behind '4'. 5) '7' completes the Call Stack. 6) Microtask Queue drains FIFO: '4', then '6'. 7) Macrotask '2' runs last."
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
