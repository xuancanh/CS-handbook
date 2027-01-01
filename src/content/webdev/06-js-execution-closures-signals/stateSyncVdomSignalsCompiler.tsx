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
import { JsClosureAndSignalsLab } from './labs/JsClosureAndSignalsLab';

const STALE_HOOK_CODE = `function PollingBadge() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      // BUG: reads count from Render #0 Lexical Environment (always 0!)
      setCount(count + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []); // empty deps -> effect never re-subscribes

  // FIX: functional updater reads latest queued state inside Fiber!
  // setCount((prev) => prev + 1);
  return <span>{count}</span>;
}`;

const STAFF_DIAGNOSTIC_CLI = `# 1. Verify React Compiler (babel-plugin-react-compiler) build output
npx react-compiler-healthcheck@latest --src "src/**/*.{ts,tsx}"

# 2. Check V8 Heap Snapshot retainers in Chrome DevTools Console:
#    Memory tab -> Take Snapshot -> Filter "Detached"
#    Inspect Retainers: Detached HTMLDivElement <- Context <- resize listener

# 3. Audit Long Animation Frames (LoAF > 50 ms) live in DevTools Console:
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log('LoAF ms:', entry.duration, entry.scripts);
  }
}).observe({ type: 'long-animation-frame', buffered: true });`;

function ImperativeExplosionSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of O(k squared) imperative DOM transition patching versus O(1) declarative View = f(State) rendering"
    >
      {/* Left: Imperative O(k^2) */}
      <rect x="12" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Imperative DOM Mutation: O(k²) Transition Matrix
      </text>
      <text x="28" y="48" fontSize="9.1" fill="var(--text-muted)">
        With k UI states, manual patch code must handle every pair Sᵢ → Sⱼ
      </text>

      <rect x="34" y="68" width="96" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="82" y="89" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Loading
      </text>

      <rect x="158" y="68" width="96" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="89" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Error
      </text>

      <rect x="282" y="68" width="96" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="330" y="89" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Empty
      </text>

      <line x1="130" y1="80" x2="158" y2="80" stroke="var(--danger)" strokeWidth="1.5" />
      <line x1="158" y1="90" x2="130" y2="90" stroke="var(--danger)" strokeWidth="1.5" />
      <line x1="254" y1="80" x2="282" y2="80" stroke="var(--danger)" strokeWidth="1.5" />
      <line x1="282" y1="90" x2="254" y2="90" stroke="var(--danger)" strokeWidth="1.5" />
      <path d="M 82 102 Q 206 138 330 102" fill="none" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />

      <rect x="28" y="138" width="356" height="50" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="159" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Missing 1 edge leaves stale spinner + disabled button!
      </text>
      <text x="206" y="175" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        4 booleans = 16 states → 240 pairwise transitions to debug
      </text>

      {/* Right: Declarative View = f(State) */}
      <rect x="420" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Declarative UI: View = f(State) Reconciliation
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
        Describe target tree for each state; runtime computes minimal diff
      </text>

      <rect x="438" y="72" width="106" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="491" y="92" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        State S
      </text>
      <text x="491" y="106" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        single source
      </text>

      <line x1="546" y1="94" x2="578" y2="94" stroke="var(--ok)" strokeWidth="1.8" />

      <rect x="580" y="72" width="104" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="632" y="92" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Diff Engine
      </text>
      <text x="632" y="106" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        VDOM / Signal
      </text>

      <line x1="686" y1="94" x2="714" y2="94" stroke="var(--ok)" strokeWidth="1.8" />

      <rect x="716" y="72" width="76" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="754" y="92" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        DOM
      </text>
      <text x="754" y="106" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        in sync
      </text>

      <rect x="436" y="138" width="356" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="159" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        O(k) complexity: UI is a pure projection of current state
      </text>
      <text x="614" y="175" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Preserves focus, scroll offset &amp; CSS transitions automatically
      </text>
    </svg>
  );
}

function VdomFiberWorkLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="React Fiber double-buffered linked tree with child, sibling, and return pointers splitting Render Phase and Commit Phase"
    >
      <defs>
        <marker id="fib-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        React Fiber Architecture: Linked-List Tree + Interruptible 5 ms Render Phase
      </text>
      <text x="26" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Each Fiber node stores child / sibling / return pointers so traversal pauses &amp; resumes without Call Stack recursion
      </text>

      {/* Fiber Linked Tree Left */}
      <rect x="26" y="62" width="386" height="134" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="81" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Double-Buffered workInProgress Fiber Tree
      </text>

      <rect x="148" y="90" width="136" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="216" y="108" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        AppFiber
      </text>

      <line x1="184" y1="118" x2="106" y2="142" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#fib-arr)" />
      <text x="122" y="132" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">child</text>

      <rect x="38" y="144" width="112" height="34" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="94" y="165" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        HeaderFiber
      </text>

      <line x1="152" y1="161" x2="196" y2="161" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#fib-arr)" />
      <text x="174" y="154" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">sibling</text>

      <rect x="200" y="144" width="198" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="299" y="165" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ListFiber (flags: Update)
      </text>

      {/* Render vs Commit Right */}
      <rect x="430" y="62" width="180" height="134" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="520" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Render Phase
      </text>
      <text x="444" y="104" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Pure, interruptible
      </text>
      <text x="444" y="122" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Yields at &gt;5 ms slice
      </text>
      <text x="444" y="140" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Urgent typing preempts
      </text>
      <text x="444" y="158" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Builds Effect flags
      </text>
      <text x="444" y="182" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        Zero DOM writes yet!
      </text>

      <rect x="624" y="62" width="170" height="134" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="709" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Commit Phase
      </text>
      <text x="638" y="104" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Synchronous, atomic
      </text>
      <text x="638" y="122" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Swaps current root
      </text>
      <text x="638" y="140" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • Runs DOM mutations
      </text>
      <text x="638" y="158" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • useLayoutEffect sync
      </text>
      <text x="638" y="182" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        • useEffect after paint
      </text>
    </svg>
  );
}

function SignalDagPushPullSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Diamond Signal Directed Acyclic Graph showing naive eager push glitch versus 2-phase Push-Pull glitch-free propagation"
    >
      {/* Left: Naive Eager Push Glitch */}
      <rect x="12" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Naive Eager Push: Diamond Glitch (Evaluates D Twice!)
      </text>
      <text x="28" y="48" fontSize="9.1" fill="var(--text-muted)">
        Updating A=2 pushes B=4 → D immediately sees inconsistent (B=4, C=11)!
      </text>

      <line x1="184" y1="90" x2="128" y2="114" stroke="var(--danger)" strokeWidth="1.4" />
      <line x1="228" y1="90" x2="284" y2="114" stroke="var(--danger)" strokeWidth="1.4" />
      <line x1="128" y1="142" x2="180" y2="164" stroke="var(--danger)" strokeWidth="1.4" />
      <line x1="284" y1="142" x2="232" y2="164" stroke="var(--danger)" strokeWidth="1.4" />

      <rect x="148" y="60" width="116" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="206" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A: 1 → 2
      </text>

      <rect x="52" y="114" width="140" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="122" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B = A*2 → 4
      </text>

      <rect x="220" y="114" width="140" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="290" y="132" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        C = A+10 (still 11!)
      </text>

      <rect x="92" y="164" width="228" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="206" y="185" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        D = 4+11 = 15 (GLITCH!), then 16
      </text>

      {/* Right: Push-Pull 2-Phase */}
      <rect x="420" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        B. 2-Phase Push–Pull (SolidJS, Svelte 5, TC39 Signals)
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
        1) Push DIRTY/CHECK flags down DAG · 2) Pull values lazily on read
      </text>

      <line x1="592" y1="90" x2="536" y2="114" stroke="var(--teal)" strokeWidth="1.4" />
      <line x1="636" y1="90" x2="692" y2="114" stroke="var(--teal)" strokeWidth="1.4" />
      <line x1="536" y1="142" x2="588" y2="164" stroke="var(--teal)" strokeWidth="1.4" />
      <line x1="692" y1="142" x2="640" y2="164" stroke="var(--teal)" strokeWidth="1.4" />

      <rect x="556" y="60" width="116" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="614" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A: 1 → 2 (Push)
      </text>

      <rect x="460" y="114" width="140" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="530" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B [DIRTY] → pull 4
      </text>

      <rect x="628" y="114" width="140" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="698" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        C [DIRTY] → pull 12
      </text>

      <rect x="492" y="164" width="244" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="614" y="185" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        D [CHECK] pulls B &amp; C → 16 (1 eval!)
      </text>
    </svg>
  );
}

export const stateSyncVdomSignalsCompilerTopic: Topic = {
  id: 'state-sync-vdom-signals-compiler',
  number: '3.2',
  title: 'State Synchronization: Virtual DOM vs. Fine-Grained Signals & React Compiler',
  summary:
    'Understand why imperative DOM updates suffer O(k²) transition bugs, how Virtual DOM heuristic reconciliation reduces O(n³) tree edit distance to O(n) Fiber work loops, how stale hook closures arise, and how 2024–2026 Fine-Grained Signals (SolidJS, Svelte 5 Runes, TC39 Signals) and React Compiler eliminate redundant re-renders.',
  status: 'ready',
  sections: [
    {
      id: 'vdom-reconciliation-fiber-stale-closures',
      number: '3.2.1',
      title: 'State Synchronization, Virtual DOM (VDOM) Reconciliation & Stale Hook Closures',
      depth: 'mechanism',
      summary:
        'See why imperative DOM mutation collapses at scale, derive the O(n) VDOM reconciliation heuristics vs. O(n³) optimal tree edit distance, trace React Fiber interruptible rendering, and eliminate stale closure bugs in useEffect.',
      prerequisites: ['Topic 3.1 (Closures & Execution Contexts)'],
      terms: [
        'Virtual Document Object Model (VDOM)',
        'O(n) Heuristic Reconciliation',
        'React Fiber',
        'Stale Closure',
      ],
      slides: [
        {
          id: 'why-imperative-dom-fails',
          title: 'Why Imperative Document Object Model (DOM) Mutation Fails State Consistency',
          subtitle:
            'From O(k²) manual DOM patches and lost focus to declarative User Interface (UI) View = f(State)',
          tag: 'Mechanism · State Sync Problem',
          fragments: 2,
          takeaway:
            'Imperative DOM updates require O(k²) pairwise transition code across k UI states; declarative UI makes the DOM a pure O(k) projection of state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ImperativeExplosionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Naive Full innerHTML Replacement Also Fails
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      JavaScript state lives in V8 heap objects, whereas the browser’s DOM lives in C++ rendering-engine
                      nodes (<strong>Blink</strong> in Chrome/Edge, <strong>Gecko</strong> in Firefox). Wiping{' '}
                      <code>root.innerHTML = renderHTML(state)</code> avoids missed patches, but destroys text-input
                      cursor focus, resets scroll position, cancels Cascading Style Sheets (CSS) transitions, and forces
                      full HTML parsing + listener re-attachment on every keystroke.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. The Declarative Contract (VDOM vs. Signals)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Developers write pure descriptions of the target UI for any state <code>S</code>. Either a{' '}
                      <strong>Virtual DOM (VDOM)</strong> diff engine compares lightweight JS trees to patch the live
                      DOM, or a fine-grained <strong>Signal</strong> (a reactive value cell that notifies only its
                      direct DOM subscribers) updates the exact text node or attribute while preserving node identity.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two halves of the SVG from left to right. In <strong>Panel A (left)</strong>, an
                imperative UI with <code>k</code> states (such as <code>Loading</code>, <code>Error</code>,{' '}
                <code>Empty</code>, or 4 independent booleans giving <code>2⁴ = 16</code> states) requires explicit
                DOM-patching logic for every <code>Sᵢ → Sⱼ</code> arrow (<code>16 × 15 = 240</code> transitions).
                Forgetting just one edge leaves a spinner spinning next to an error banner.
              </p>
              <p>
                In <strong>Panel B (right)</strong>, declarative UI turns rendering into a pure projection{' '}
                <code>View = f(State)</code>: you describe the screen for each state <code>S</code> (<code>O(k)</code>
                ), and a reconciliation or reactive runtime bridges your V8 JS state to C++ Blink/Gecko DOM nodes without
                tearing down existing inputs or scroll offsets as naive <code>innerHTML</code> replacement does.
              </p>
            </>
          ),
          terms: ['Virtual Document Object Model (VDOM)'],
        },
        {
          id: 'vdom-heuristic-diff-and-fiber',
          title: 'Virtual Document Object Model (VDOM) O(n) Diffing & React Fiber Work Loops',
          subtitle:
            'Collapsing O(n³) tree edit distance via type/key heuristics and slicing Central Processing Unit (CPU) work to preserve 60 Frames Per Second (FPS)',
          tag: 'Mechanism · Reconciliation & Fiber',
          fragments: 2,
          takeaway:
            'Two domain heuristics turn O(n³) optimal tree diffing into O(n) Fiber reconciliation, while linked-list Fibers let React pause Render work every 5 ms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.75rem', borderColor: 'var(--border-strong)', background: 'var(--bg-subtle)' }}
              >
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>Fiber &amp; Frame Terms:</strong> <strong>Double-Buffered</strong> trees keep the live
                  on-screen tree (<code>current</code>) separate from the off-screen draft (<code>workInProgress</code>
                  ) until Commit swaps them atomically. <strong>Effect flags</strong> (e.g., <code>Update</code>) tag
                  which Fibers need DOM writes. During Commit, <code>useLayoutEffect</code> runs synchronously{' '}
                  <em>before</em> paint while <code>useEffect</code> runs <em>after</em> paint. <strong>VSync</strong>{' '}
                  is the display’s ~16.6 ms refresh tick (60 FPS); <code>useTransition</code> marks low-priority updates
                  so React yields every ~5 ms (like the browser’s <code>scheduler.yield()</code> API).{' '}
                  <strong>Zhang–Shasha</strong> is the classical <code>O(n³)</code> dynamic-programming algorithm for
                  optimal labeled-tree edit distance.
                </div>
              </div>
              <VdomFiberWorkLoopSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <Derivation
                    title="Derivation: Why VDOM Diffing Is O(n), Not O(n³)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'General Tree Edit Distance Bound',
                        tex: 'T_{\\text{optimal}}(n) = \\mathcal{O}(n^3) \\quad (\\text{Zhang–Shasha, } n=1000 \\Rightarrow 10^9\\text{ ops})',
                        note: 'Finding minimum edits between two arbitrary labeled trees is way too slow for a 16.6 ms (60 FPS) frame.',
                      },
                      {
                        label: 'Heuristic 1: Type Change = Subtree Tear-Down',
                        tex: '\\text{tag}(u_{\\text{old}}) \\neq \\text{tag}(u_{\\text{new}}) \\implies \\text{unmount}(u_{\\text{old}}) + \\text{mount}(u_{\\text{new}})',
                        note: 'React never searches across tree depths to move a <div> into a <span>; mismatched node types stop recursion at O(1).',
                      },
                      {
                        label: 'Heuristic 2: Stable key Sibling Hash Map',
                        tex: '\\text{Map}\\langle\\text{key} \\to \\text{OldFiber}\\rangle \\implies \\mathcal{O}(1)\\text{ lookup} \\implies T_{\\text{VDOM}}(n) = \\mathcal{O}(n)',
                        note: 'Stable keys match reordered siblings in O(n) total time, preserving DOM identity and input focus.',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Array Index key={'{i}'} Breaks State
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Prepending a row at index <code>0</code> shifts every existing item’s index from <code>i</code> to{' '}
                      <code>i + 1</code>. Reconciliation sees <code>key=0</code> in both trees, reuses the old Fiber’s
                      DOM <code>&lt;input&gt;</code> state on the wrong item, and performs <code>O(n)</code> unnecessary
                      updates. Always use stable database IDs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three regions of <strong>VdomFiberWorkLoopSvg</strong>: on the left, each{' '}
                <code>Fiber</code> node is a heap object linked by <code>child</code>, <code>sibling</code>, and{' '}
                <code>return</code> (parent) pointers rather than Call Stack recursion. That lets React pause work
                after ~5 ms in <strong>1. Render Phase</strong> (middle box) when urgent typing arrives via{' '}
                <code>useTransition</code>, resume later, and tag dirty nodes with <strong>Effect flags</strong> like{' '}
                <code>Update</code>—all with zero DOM writes yet. Once Render completes, <strong>2. Commit Phase</strong>{' '}
                (right box) swaps <code>current</code> and <code>workInProgress</code> atomically, applies DOM changes,
                runs <code>useLayoutEffect</code> synchronously before paint, and schedules <code>useEffect</code> after
                paint.
              </p>
              <p>
                Below the diagram, step through the 3-step <strong>Derivation</strong> showing how two React heuristics
                collapse Zhang–Shasha <code>O(n³)</code> tree edit distance down to <code>O(n)</code>, and compare with
                the warning box on why array-index keys break stateful siblings on prepend. Chapter 4 examines VSync
                frame budgets and <code>scheduler.yield()</code> in full detail.
              </p>
            </>
          ),
          terms: ['O(n) Heuristic Reconciliation', 'React Fiber'],
          references: [
            {
              label: 'Simple Fast Algorithms for the Editing Distance Between Trees and Related Problems',
              authors: 'Kaizhong Zhang & Dennis Shasha',
              venue: 'SIAM Journal on Computing, 18(6)',
              year: 1989,
            },
            {
              label: 'React Docs — Preserving and Resetting State & Reconciliation',
              authors: 'React Core Team',
              venue: 'react.dev/learn/preserving-and-resetting-state',
              year: 2025,
            },
          ],
        },
        {
          id: 'stale-closures-in-hooks-and-effects',
          title: 'Stale Closures in Hooks & useEffect Dependency Array Traps',
          subtitle:
            'Connecting Topic 3.1 Lexical Environments directly to React function components',
          tag: 'Mechanism · Hooks & Closures',
          fragments: 2,
          takeaway:
            'Every React render executes the component function in a brand-new Lexical Environment; callbacks created with stale [] dependencies remain permanently bound to old const values.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.75rem', borderColor: 'var(--border-strong)', background: 'var(--bg-subtle)' }}
              >
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>Hook Primitives:</strong> <code>useState</code> stores reactive component state across
                  renders; <code>useEffect</code> registers a post-paint side effect and cleanup function that re-runs
                  only when items in its dependency array change; <code>useRef</code> holds a persistent mutable{' '}
                  <code>{'{ current }'}</code> box that does <em>not</em> trigger re-renders; and{' '}
                  <code>useEffectEvent</code> extracts non-reactive reads so an effect sees fresh state without
                  restarting its subscription.
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div style={{ minWidth: 0 }}>
                    <CodeWalkthrough
                      title="Stale Closure Bug vs. Functional Updater Fix"
                      filename="polling-badge.js"
                      language="c"
                      code={STALE_HOOK_CODE}
                      steps={[
                        {
                          title: '1. Render #0 Binds const count = 0',
                          lines: [2],
                          tag: 'Lexical Env #0',
                          explanation:
                            'In Render #0, count is a plain const number 0 inside Render #0’s Lexical Environment.',
                        },
                        {
                          title: '2. Empty [] Pins Render #0 Callback',
                          lines: [4, 5, 6, 7, 10],
                          tag: 'Stale Capture',
                          explanation:
                            'Because deps is [], setInterval runs once and permanently captures count = 0. Every second it computes setCount(0 + 1) = 1 forever!',
                        },
                        {
                          title: '3. Fix: Functional State Updater',
                          lines: [13],
                          tag: 'Latest Queue',
                          explanation:
                            'setCount(prev => prev + 1) enqueues an updater function on the Fiber update queue; React passes the latest committed state without reading the closure’s stale count.',
                        },
                      ]}
                    />
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div style={{ minWidth: 0 }}>
                    <StateTrace
                      title="Hand-Trace: Render Lexical Environments vs. Timer"
                      columns={['Component / Heap', 'Value', 'Transition']}
                      steps={[
                        {
                          label: 'Render #0 (Mount)',
                          summary: 'useEffect(..., []) registers interval callback closing over Render #0 Env (count = 0).',
                          state: {
                            'Render #0 Env': 'count = 0 (pinned by timer)',
                            'Active Render Env': 'Env #0',
                            'Displayed UI': '<span>0</span>',
                          },
                        },
                        {
                          label: 'Tick 1 (t = 1s)',
                          summary: 'Timer calls setCount(0 + 1). Render #1 runs with count = 1, allocating NEW Env #1.',
                          state: {
                            'Render #0 Env': 'count = 0 (still pinned!)',
                            'Active Render Env': 'Env #1 (count = 1)',
                            'Displayed UI': '<span>1</span>',
                          },
                        },
                        {
                          label: 'Tick 2 (t = 2s)',
                          summary: 'Timer STILL points to Env #0! Calls setCount(0 + 1) → UI stays stuck at 1.',
                          status: 'fault',
                          state: {
                            'Render #0 Env': 'count = 0 (stale read!)',
                            'Active Render Env': 'Env #1 (count = 1)',
                            'Displayed UI': '<span>1</span> (stuck!)',
                          },
                        },
                      ]}
                    />
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through <strong>polling-badge.js (left)</strong> and <strong>StateTrace (right)</strong> together
                to connect Topic 3.1 closures directly to React hooks. On Mount (Render #0), <code>useState(0)</code>{' '}
                binds <code>const count = 0</code> inside Render #0’s Lexical Environment. Because <code>useEffect</code>{' '}
                passes an empty <code>[]</code> dependency array, <code>setInterval</code> registers once and pins Render
                #0’s environment via <code>[[Environment]]</code>.
              </p>
              <p>
                At Tick 1, <code>setCount(0 + 1)</code> triggers Render #1—which creates a <em>brand-new</em> Lexical
                Environment <code>Env #1</code> with <code>count = 1</code>, leaving Render #0’s <code>count = 0</code>{' '}
                untouched! At Tick 2 (fault row), the timer still reads <code>Env #0</code> and calls{' '}
                <code>setCount(0 + 1)</code> again, freezing the badge at <code>1</code>. Switching to the functional
                updater <code>setCount(prev =&gt; prev + 1)</code> (line 13), reading from a mutable{' '}
                <code>useRef</code>, or adopting <code>useEffectEvent</code> fixes the bug without tearing down the
                timer.
              </p>
              <Callout kind="pitfall" title="Missing Cleanup Causes Async Race Conditions Too">
                Just like Topic 3.1.3’s typeahead search, an async <code>useEffect</code> fetching{' '}
                <code>/api/item/{'{id}'}</code> without an <code>AbortController</code> cleanup function can resolve
                out-of-order and overwrite item <code>B</code> with stale item <code>A</code>!
              </Callout>
            </>
          ),
          terms: ['Stale Closure'],
        },
        {
          id: 'check-vdom-keys-and-stale-closures',
          title: 'Diagnostic Check: VDOM Key Stability & Hook Stale Closures',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'Array index keys corrupt stateful sibling components on prepend/reorder, while omitted effect dependencies freeze closures at initial render bindings.',
          visual: (
            <CheckQuestion
              scenario="A todo list renders <TodoRow key={index} /> using the array index, where each row holds an uncontrolled <input defaultValue='' />. User types 'Draft' into row 0, then prepends a new item at index 0. Separately, a child component runs useEffect(() => { const id = setInterval(() => setTicks(ticks + 1), 1000); return () => clearInterval(id); }, [])."
              prompt="What happens to the typed 'Draft' text and the ticks counter?"
              options={[
                {
                  id: 'a',
                  label: "'Draft' moves cleanly to index 1; ticks increments 0 → 1 → 2 → 3",
                  detail: 'React tracks DOM inputs by content and auto-updates closure bindings on each render.',
                },
                {
                  id: 'b',
                  label: "'Draft' is deleted completely; ticks throws ReferenceError after unmount",
                  detail: 'Prepending forces full O(n³) tree replacement.',
                },
                {
                  id: 'c',
                  label: "'Draft' stays on the new item at index 0; ticks increments normally via microtask batching",
                  detail: 'Index keys bind DOM nodes by position, while intervals always read latest Fiber state.',
                },
                {
                  id: 'd',
                  label: "'Draft' stays stuck on the newly prepended item at index 0, and ticks freezes at 1 due to the stale Render #0 closure",
                  detail: 'key={index} reuses the DOM <input> at position 0; [] captures count=0 forever.',
                },
              ]}
              correctId="d"
              explanation="1) Because key={index} matches old position 0 to new position 0, Fiber reuses the existing DOM <input> (which holds the uncontrolled 'Draft' value) for the brand-new item! 2) Because useEffect has [] dependencies, the interval callback permanently captures ticks = 0 from Render #0's Lexical Environment and calls setTicks(0 + 1) every second."
            />
          ),
          notes: (
            <>
              <p>
                Fixing both takes two surgical invariants: stable entity IDs for <code>key</code>, and{' '}
                <code>setTicks(t =&gt; t + 1)</code> for state updates inside long-lived subscriptions.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-signals-and-react-compiler',
      number: '3.2.2',
      title: '2024–2026 SOTA: Fine-Grained Signals & React Compiler Memoization',
      depth: 'sota',
      summary:
        'Explore 2024–2026 UI reactivity SOTA: Fine-Grained Signals (SolidJS, Svelte 5 Runes, TC39 Signals) with 2-phase Push–Pull glitch-free DAG evaluation versus React Compiler (react-forget) SSA build-time memoization.',
      prerequisites: ['Section 3.2.1 (VDOM Reconciliation & Fiber)'],
      terms: [
        'Fine-Grained Signals',
        'Push–Pull Glitch-Free DAG',
        'TC39 Signals Proposal',
        'React Compiler (react-forget)',
      ],
      slides: [
        {
          id: 'fine-grained-signals-push-pull-dag',
          title: '2024–2026 State-of-the-Art (SOTA): Fine-Grained Signals & Topological Push–Pull DAG',
          subtitle:
            'SolidJS, Svelte 5 Runes, and the Ecma Technical Committee 39 (TC39) Signals Directed Acyclic Graph (DAG)',
          tag: 'SOTA · Fine-Grained Reactivity',
          fragments: 2,
          takeaway:
            'Signals bypass VDOM diffing altogether by maintaining a runtime dependency DAG: 2-phase Push–Pull evaluation marks DIRTY/CHECK first, then pulls lazily for zero diamond glitches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SignalDagPushPullSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Auto-Tracking Runtime DAG (Components Run Once!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>Directed Acyclic Graph (DAG)</strong> wires signal sources to derived computations and
                      DOM bindings with no circular loops, ensuring a clean <strong>topological sort</strong> (parents
                      always settle before children). In <strong>SolidJS</strong>, <strong>Svelte 5 Runes</strong>{' '}
                      (explicit compiler-recognized <code>$state</code>, <code>$derived</code>, <code>$effect</code>{' '}
                      primitives), and the <strong>TC39 Signals</strong> proposal, reading a signal inside an effect
                      auto-registers edges so component setup functions run <strong>once</strong> on mount.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Push–Pull Eliminates Diamond Glitches
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Phase 1 (Push):</strong> Writing <code>A.set(2)</code> marks direct children{' '}
                      <code>DIRTY</code> and deeper descendants <code>CHECK</code> without running code.{' '}
                      <strong>Phase 2 (Pull):</strong> Effects pull <code>D</code>, which checks <code>B</code> and{' '}
                      <code>C</code> first—guaranteeing <code>D</code> runs <strong>at most once</strong> per transaction
                      and halts downstream work if <code>Object.is(oldVal, newVal)</code> (strict value equality, where{' '}
                      <code>NaN === NaN</code>) returns <code>true</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast both halves of <strong>SignalDagPushPullSvg</strong> on the classic diamond dependency{' '}
                <code>A → (B, C) → D</code>. In <strong>Panel A (left)</strong>, naive eager push propagates{' '}
                <code>A = 2</code> immediately down the left branch (<code>B = 4</code>) and triggers <code>D</code>{' '}
                before <code>C</code> updates from <code>11</code> to <code>12</code>—producing a temporary{' '}
                <strong>diamond glitch</strong> (<code>D = 15</code>) before a second evaluation fixes it to{' '}
                <code>16</code>.
              </p>
              <p>
                In <strong>Panel B (right)</strong>, 2-phase Push–Pull solves this cleanly: Phase 1 pushes{' '}
                <code>DIRTY</code> flags to <code>B</code> and <code>C</code> and <code>CHECK</code> to <code>D</code>{' '}
                without executing user code. Phase 2 then pulls <code>D</code> lazily, forcing <code>B</code> (4) and{' '}
                <code>C</code> (12) to resolve first so <code>D</code> evaluates <strong>exactly once</strong> (
                <code>16</code>), and stops propagation early whenever <code>Object.is</code> reports an unchanged value.
                Below, Panel 1 highlights SolidJS, Svelte 5 Runes, and TC39 Signals (<code>Signal.State</code> /{' '}
                <code>Signal.Computed</code>).
              </p>
              <Callout kind="research" title="Dynamic Conditional Branches">
                Because Signal subscriptions are tracked dynamically during each read (not statically once), an effect{' '}
                <code>if (show()) read(b); else read(c);</code> automatically unsubscribes from <code>b</code> when{' '}
                <code>show()</code> flips to <code>false</code>!
              </Callout>
            </>
          ),
          terms: ['Fine-Grained Signals', 'Push–Pull Glitch-Free DAG', 'TC39 Signals Proposal'],
          references: [
            {
              label: 'TC39 Signals Proposal (Stage 1) — Standardized State & Computed Push-Pull Graph',
              authors: 'Daniel Ehrenberg, Rob Eisenberg, Milos Djermanovic et al.',
              venue: 'github.com/tc39/proposal-signals',
              year: 2025,
            },
            {
              label: 'Svelte 5 Runes & Fine-Grained Reactivity Architecture',
              authors: 'Rich Harris & Dominic Gannaway',
              venue: 'svelte.dev/docs/svelte/what-are-runes',
              year: 2024,
            },
          ],
        },
        {
          id: 'react-compiler-vs-signals-tradeoffs',
          title: 'React Compiler (react-forget) Build-Time Memoization vs. Fine-Grained Signals',
          subtitle:
            'Static Single Assignment (SSA) reactive dataflow analysis inserting automatic $[k] JavaScript XML (JSX) memo slots',
          tag: 'SOTA · Compiler vs. Runtime DAG',
          fragments: 2,
          takeaway:
            'React Compiler preserves View = f(State) semantics while auto-memoizing subtrees via SSA analysis, whereas Signals skip VDOM traversal entirely in O(dirty_consumers).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Single Leaf Cell Update Cost in a 10,000-Row Data Grid (Relative Work)"
                defaultScale="log"
                items={[
                  {
                    label: 'Unmemoized VDOM Subtree',
                    sublabel: 'Re-executes owner + diffs 10,000 Fibers',
                    value: 10000,
                    displayValue: '10,000 Fiber nodes (~14 ms)',
                    tone: 'danger',
                  },
                  {
                    label: 'React Compiler (react-forget)',
                    sublabel: 'Build-time $[k] skip + O(log n) path / owner',
                    value: 120,
                    displayValue: '~120 checks (~0.4 ms)',
                    tone: 'accent',
                  },
                  {
                    label: 'Fine-Grained Signal DAG',
                    sublabel: '1 TextNode.data write, 0 VDOM diff',
                    value: 1,
                    displayValue: '1 DOM binding (~0.02 ms)',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative scaling comparison: React Compiler eliminates O(n) sibling re-renders without manual useMemo, while Signals eliminate component re-execution entirely."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. How React Compiler Works (Build Time)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      React Compiler lowers JSX functions into a <strong>High-Level Intermediate Representation (HIR)</strong>{' '}
                      control-flow graph in <strong>Static Single Assignment (SSA)</strong> form—where every variable is
                      assigned once so dataflow is explicit. Verifying the Rules of React (pure renders, immutable
                      props/state), it automatically replaces manual <code>useMemo</code> and <code>React.memo</code>{' '}
                      wrappers with <code>useMemoCache(N)</code> slots (<code>if ($[0] !== x) {'{ ... }'}</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Architectural Trade-Off Matrix
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>React Compiler:</strong> Keeps natural plain-JS values (no <code>.value</code> or{' '}
                      <code>count()</code> getter traps), enables React Concurrent transitions/Server-Side Rendering
                      (SSR) streaming, but still re-runs the component owning changing state.{' '}
                      <strong>Signals:</strong> Zero component re-renders and minimal memory overhead, at the cost of
                      explicit reactive wrappers/runes and manual ownership disposal.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Inspect the log-scale <strong>MetricChart</strong> first: updating a single leaf cell inside a
                10,000-row grid forces an unmemoized VDOM tree to diff ~10,000 Fibers (~14 ms, nearly blowing the 16.6 ms
                frame budget). <strong>React Compiler</strong> cuts that to ~120 fast <code>$[k]</code> cache-slot checks
                (~0.4 ms) without manual <code>useMemo</code>/<code>React.memo</code> boilerplate, while a{' '}
                <strong>Fine-Grained Signal DAG</strong> skips VDOM traversal entirely and mutates 1 DOM text node
                (~0.02 ms).
              </p>
              <p>
                Next, read <strong>Panels 1 and 2</strong> to understand <em>how</em> and <em>when</em> to pick each
                architecture. React Compiler analyzes HIR in SSA form at build time—and gracefully bails out on a single
                component if it violates the Rules of React (for example, mutating a prop object in place or reading{' '}
                <code>ref.current</code> during render) without breaking the rest of the app. Signals eliminate
                component re-execution completely, trading plain-JS value ergonomics for explicit getter calls or compiler
                runes.
              </p>
            </>
          ),
          terms: ['React Compiler (react-forget)'],
          references: [
            {
              label: 'React Docs — React Compiler (Architecture & Rules of React)',
              authors: 'React Core Team (Meta)',
              venue: 'react.dev/learn/react-compiler',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-signals-vs-react-compiler',
          title: 'Diagnostic Check: Push–Pull Signal DAGs vs. React Compiler',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            '2-phase Push–Pull Signal graphs prevent diamond glitches via DIRTY/CHECK marking before lazy pulling, while React Compiler inserts build-time memo-cache slots.',
          visual: (
            <CheckQuestion
              scenario="A high-frequency telemetry dashboard renders a diamond computation: price = Signal(100), tax = computed(() => price() * 0.1), total = computed(() => price() + tax()), and an effect logging total()."
              prompt="When price updates from 100 to 200, how does a Push–Pull Signal engine avoid logging the intermediate glitched total (200 + 10 = 210), and how does React Compiler differ?"
              options={[
                {
                  id: 'a',
                  label: 'Push–Pull runs total immediately when price changes, then cancels the console log with AbortController',
                  detail: 'Signals run eagerly and roll back side effects if a second edge arrives.',
                },
                {
                  id: 'b',
                  label: 'Push–Pull marks tax DIRTY and total CHECK first without running them, then lazily pulls tax (20) before evaluating total ONCE (220); React Compiler instead inserts build-time $[k] memo checks around VDOM component renders',
                  detail: 'Separating dirty-marking from lazy pull evaluation guarantees glitch-free topological order.',
                },
                {
                  id: 'c',
                  label: 'Push–Pull re-renders the whole VDOM tree via Fiber 5 ms slices; React Compiler compiles Signals into WebAssembly',
                  detail: 'Both systems rely on Fiber tree reconciliation.',
                },
                {
                  id: 'd',
                  label: 'Push–Pull evaluates total twice (210 then 220) but hides 210 inside requestAnimationFrame',
                  detail: 'Diamond graphs always evaluate twice per source write.',
                },
              ]}
              correctId="b"
              explanation="1) In a 2-phase Push–Pull Signal graph (SolidJS, Svelte 5 Runes, TC39 Signals), writing price only pushes DIRTY/CHECK flags down the DAG. When the observer pulls total, total checks its upstream dependencies (price and tax), causing tax to recompute 20 first—so total executes ONCE with consistent values 200 + 20 = 220. 2) React Compiler works at build time via SSA dataflow analysis, inserting useMemoCache ($[k]) checks to skip unchanged VDOM subtree re-renders while preserving plain JS values."
            />
          ),
          notes: (
            <>
              <p>
                Notice that even if <code>tax</code> rounded to the same value (e.g., an upstream threshold didn’t
                change), the Pull phase verifies <code>Object.is(oldTax, newTax)</code> and skips downstream
                recomputation completely!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'staff-applications-lab-synthesis',
      number: '3.2.3',
      title: 'Staff/Principal Applications, Interactive Lab & Chapter Synthesis',
      depth: 'sota',
      summary:
        'Apply Staff-level sizing math (Fiber tree RAM vs. Signal edges, 16.6 ms / 60 FPS frame budgets), run CLI/DevTools diagnostics (react-compiler-healthcheck, Detached DOM retainers, LoAF), explore JsClosureAndSignalsLab, and pass the final retrieval check.',
      prerequisites: [
        'Section 3.1 (Closures, Prototypes & Async Microtasks)',
        'Section 3.2.1 (VDOM & Fiber)',
        'Section 3.2.2 (Signals & React Compiler)',
      ],
      terms: [
        'Long Animation Frames (LoAF)',
        'Fiber Double-Buffering Memory',
        'Effect Ownership Scope',
      ],
      slides: [
        {
          id: 'staff-sizing-math-and-cli-diagnostics',
          title: 'Staff/Principal Playbook: Sizing Math, Command-Line Interface (CLI) & Failure Modes',
          subtitle:
            'Fiber Random-Access Memory (RAM) budgets, 60 Frames Per Second (FPS) slicing, Long Animation Frames (LoAF), and Garbage Collection (GC) leak audits',
          tag: 'SOTA · Staff / Principal Apps',
          fragments: 2,
          takeaway:
            'Budget ~400 B per double-buffered Fiber node (~4 MB for 5,000 nodes), audit React Compiler bailouts via CLI, and catch detached DOM closure leaks + LoAF stalls in DevTools.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ minWidth: 0 }}>
                <CodeWalkthrough
                  title="Staff Diagnostics: React Compiler CLI, Heap Retainers & LoAF Observer"
                  filename="staff-ui-audit.sh"
                  language="bash"
                  code={STAFF_DIAGNOSTIC_CLI}
                  steps={[
                    {
                      title: '1. Audit React Compiler Eligibility via CLI',
                      lines: [1, 2],
                      tag: 'Build Telemetry',
                      explanation:
                        'react-compiler-healthcheck scans your codebase for Rules-of-React violations (in-place state mutation, impure render reads) that force the compiler to skip memoization.',
                    },
                    {
                      title: '2. Catch Detached DOM Closure Leaks',
                      lines: [4, 5, 6],
                      tag: 'Heap Sizing',
                      explanation:
                        'Taking two Chrome DevTools Heap Snapshots across route navigation and filtering "Detached" exposes exact V8 Context retainer chains holding dead DOM trees.',
                    },
                    {
                      title: '3. Monitor Long Animation Frames (LoAF) in Production',
                      lines: [8, 9, 10, 11, 12, 13],
                      tag: '2024–2026 Telemetry',
                      explanation:
                        'The 2024+ Long Animation Frames (LoAF) Application Programming Interface (API) flags frame-blocking main-thread work (>50 ms from event/render start to frame presentation) and attributes stalls to specific JavaScript (JS) scripts, microtask storms, or synchronous Virtual DOM (VDOM) commits.',
                    },
                  ]}
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Production Sizing Math (Memory &amp; Frame Budget)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>Double-Buffered Fiber RAM:</strong> ~200–400 B per Fiber × 2 buffers (<code>current</code>{' '}
                      + <code>workInProgress</code>). A <code>5,000</code>-node screen consumes{' '}
                      <code>~2–4 MB</code> of Fiber metadata alone—virtualize lists &gt;<code>100</code> rows!
                      <br />• <strong>Frame Budget &amp; Web Vitals:</strong> <code>16.6 ms</code> at 60 FPS (
                      <code>8.3 ms</code> at 120 Hz); Fiber yields every <code>5 ms</code>. Track stalls with{' '}
                      <strong>Real-User Monitoring (RUM)</strong> (live browser telemetry) to keep{' '}
                      <strong>Interaction to Next Paint (INP)</strong> (click-to-frame responsiveness) &le;{' '}
                      <code>200 ms</code>, and keep object shapes consistent so V8’s optimizing{' '}
                      <strong>TurboFan Just-In-Time (JIT)</strong> compiler avoids deoptimizations.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Three Real-World Reactivity Failure Modes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>1. Orphan Signal Effects:</strong> Creating <code>effect()</code> outside an explicit
                      reactive ownership boundary (SolidJS <code>createRoot</code> / Vue <code>effectScope</code>) leaks
                      subscriptions forever.
                      <br />
                      <strong>2. Microtask Storms:</strong> Infinite Signal/<code>useEffect</code> feedback loops drain
                      the Microtask Queue until the tab freezes.
                      <br />
                      <strong>3. Inline Object Props:</strong> Passing unmemoized <code>style={'{{}}'}</code> without
                      React Compiler defeats <code>React.memo</code> shallow prop equality.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all 3 blocks of <strong>staff-ui-audit.sh</strong> to link build checks, memory leaks, and
                live production telemetry: Step 1 runs <code>react-compiler-healthcheck</code> to catch Rules-of-React
                bailouts at build time; Step 2 filters Chrome DevTools Heap Snapshots for <code>&quot;Detached&quot;</code>{' '}
                to catch V8 shared-Context closure leaks from Section 3.1.1; and Step 3 attaches a{' '}
                <code>PerformanceObserver</code> for <strong>Long Animation Frames (LoAF)</strong> (&gt;50 ms) to
                pinpoint exact scripts stalling frames in Real-User Monitoring (RUM).
              </p>
              <p>
                Then review the two panels below: <strong>Panel 1</strong> gives concrete sizing numbers (200–400 B × 2
                Fiber buffers = 2–4 MB per 5,000 nodes, 16.6 ms / 8.3 ms frame budgets, and the 200 ms Interaction to Next
                Paint [INP] Core Web Vitals budget), while <strong>Panel 2</strong> summarizes the three top production
                failure modes—orphan Signal effects outside <code>createRoot</code>/<code>effectScope</code>, microtask
                feedback storms, and unmemoized inline props breaking <code>React.memo</code>. Chapter 4 deep-dives
                browser VSync frame timing, V8 Hidden Classes/Inline Caches &amp; TurboFan JIT deoptimizations, and LoAF
                telemetry.
              </p>
            </>
          ),
          terms: [
            'Long Animation Frames (LoAF)',
            'Fiber Double-Buffering Memory',
            'Effect Ownership Scope',
          ],
          references: [
            {
              label: 'Chrome for Developers — Long Animation Frames API (LoAF)',
              authors: 'Barry Pollard & Noam Rosenthal',
              venue: 'developer.chrome.com/docs/web-platform/long-animation-frames',
              year: 2024,
            },
          ],
        },
        {
          id: 'js-closure-and-signals-lab',
          title: 'Interactive Predict → Observe → Explain (POE) Lab: Closures, Prototypes, Async & Signals',
          subtitle:
            'Predict at Step 0 before tracing Lexical Environment retention, 4-rule this binding, Microtask FIFO drain, and VDOM vs. Push–Pull Signal DAGs',
          tag: 'Interactive Lab · Synthesis',
          fragments: 0,
          takeaway:
            'Step through all 4 scenarios from Step 0 (Predict) to Step 3 (Verdict) to connect V8 runtime mechanics directly to UI reactivity architectures.',
          visual: <JsClosureAndSignalsLab />,
          notes: (
            <>
              <p>
                Walk through every preset in <strong>Step 0 → Step 3</strong> order:
              </p>
              <ol>
                <li>
                  <strong>Closure &amp; Stale Trap:</strong> Observe how Render #0’s Lexical Environment remains immutable
                  and pinned by an un-cleaned timer.
                </li>
                <li>
                  <strong>Prototype &amp; this:</strong> Verify why <code>new</code> (Precedence #1, invoking{' '}
                  <code>[[Construct]]</code>) overrides <code>.bind()</code> (Precedence #2).
                </li>
                <li>
                  <strong>Async Microtasks:</strong> Trace why synchronous code and pre-<code>await</code> lines run
                  first, followed by FIFO Microtasks before <code>setTimeout</code>.
                </li>
                <li>
                  <strong>VDOM vs. Signal DAG:</strong> Compare <code>O(subtree)</code> VDOM Fiber diffing (and React
                  Compiler <code>$[k]</code> cache slots) against 2-phase Push–Pull diamond DAG evaluation (
                  <code>DIRTY</code>/<code>CHECK</code> → single pull).
                </li>
              </ol>
            </>
          ),
          terms: ['Closure', 'Prototype Chain ([[Prototype]])', 'Push–Pull Glitch-Free DAG'],
        },
        {
          id: 'check-chapter-synthesis-js-signals',
          title: 'Concluding Retrieval Check: Closures, AbortController & Reactivity Architecture',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.3',
          fragments: 0,
          takeaway:
            'Combine AbortController race cancellation, shared-Context leak awareness, and Push–Pull Signal / React Compiler principles when diagnosing production UI incidents.',
          visual: (
            <CheckQuestion
              scenario="A production search page suffers three simultaneous bugs: (1) typing 'abc' sometimes displays results for 'ab' when the earlier request returns slower; (2) navigating away leaves 40 MiB of detached DOM rows in Chrome Heap Snapshots pinned by a window scroll closure that shares a scope with a cached CSV blob; (3) updating one row's price badge re-renders all 2,000 rows in the React table."
              prompt="Which root-cause fix set resolves all three incidents cleanly?"
              options={[
                {
                  id: 'a',
                  label: '(1) Abort previous fetch via AbortController signal; (2) remove window listener on unmount + isolate/null large scope buffers; (3) enable React Compiler / row memoization or move leaf cells to Fine-Grained Signals',
                  detail: 'Cancels stale network races, breaks V8 shared-Context GC roots, and eliminates O(n) unmemoized subtree re-renders.',
                },
                {
                  id: 'b',
                  label: '(1) Switch fetch to setTimeout(..., 0); (2) replace let with var so variables are garbage-collected; (3) replace stable row IDs with key={index}',
                  detail: 'Timers do not cancel in-flight HTTP, var leaks to function scope, and index keys corrupt row state.',
                },
                {
                  id: 'c',
                  label: '(1) Wrap fetch in new Promise; (2) use Object.create(null) for DOM nodes; (3) disable Fiber time slicing',
                  detail: 'Wrapping fetch adds no cancellation, DOM nodes cannot use Object.create(null), and disabling slicing worsens INP.',
                },
                {
                  id: 'd',
                  label: '(1) Use Promise.all; (2) convert listener to arrow function to prevent closure capture; (3) force root.innerHTML replacement',
                  detail: 'Arrow functions still capture outer Lexical Environments, and innerHTML destroys focus/state.',
                },
              ]}
              correctId="a"
              explanation="(1) AbortController cancels superseded HTTP requests so stale slow responses throw AbortError and never overwrite newer UI state. (2) Unregistering the window listener (via AbortController or removeEventListener) and isolating/nulling the large CSV buffer breaks the GC root retaining the V8 shared Context and detached DOM tree. (3) Enabling React Compiler (or memoizing rows / adopting Fine-Grained Signals) stops a single leaf update from re-rendering all 2,000 table rows."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 3! You now have an end-to-end mental model spanning V8 Lexical
                Environments, <code>[[Prototype]]</code>/<code>this</code>, Microtask state machines, Virtual DOM
                Fiber reconciliation, and 2024–2026 Fine-Grained Signals &amp; React Compiler optimization. Next,
                Chapter 4 deep-dives browser Event Loop VSync frame budgets, V8 Hidden Classes/Inline Caches &amp;
                Orinoco Garbage Collection, and Core Web Vitals instrumentation with Long Animation Frames (LoAF).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
