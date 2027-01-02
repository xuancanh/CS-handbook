import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, StateTrace } from '@/primitives';

function DeclarativeVocabSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between imperative manual view mutation and declarative UI = f(State) rendering"
    >
      <rect x="20" y="20" width="372" height="206" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="206" y="48" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--danger)">
        Imperative (UIKit / XML Views)
      </text>
      <rect x="40" y="68" width="332" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <text x="54" y="88" fontSize="11.5" fontWeight="700" fill="var(--text)">Manual Delta Mutations</text>
      <text x="54" y="103" fontSize="10.5" fill="var(--text-muted)">label.text = ..., spinner.isHidden = true, btn.enabled = ...</text>
      <rect x="40" y="124" width="332" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <text x="54" y="144" fontSize="11.5" fontWeight="700" fill="var(--danger)">State Drift Bugs (n² Transitions)</text>
      <text x="54" y="159" fontSize="10.5" fill="var(--text-muted)">Forgot to hide error banner when retry succeeds!</text>
      <text x="206" y="202" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Engineers manually transition every edge between states.
      </text>

      <rect x="428" y="20" width="372" height="206" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="614" y="48" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ok)">
        Declarative (SwiftUI / Compose)
      </text>
      <rect x="448" y="68" width="332" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1" />
      <text x="462" y="88" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">UI = f(State)</text>
      <text x="462" y="103" fontSize="10.5" fill="var(--text-muted)">Describe the screen for any single state value.</text>
      <rect x="448" y="124" width="332" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1" />
      <text x="462" y="144" fontSize="11.5" fontWeight="700" fill="var(--ok)">Runtime Computes Minimal Update</text>
      <text x="462" y="159" fontSize="10.5" fill="var(--text-muted)">AttributeGraph (iOS) / Slot Table (Android) skips unchanged subtrees.</text>
      <text x="614" y="202" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Impossible to leave stale error UI visible on success!
      </text>
    </svg>
  );
}

function AttributeGraphSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="SwiftUI AttributeGraph directed acyclic graph propagating dirty invalidation only along changed state edges"
    >
      <defs>
        <marker id="agArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="agArrDirty" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <text x="410" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        SwiftUI AttributeGraph (Lazy Pull-Based Dependency DAG)
      </text>

      {/* State Nodes */}
      <rect x="30" y="60" width="160" height="54" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.8" />
      <text x="110" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">@Observable count</text>
      <text x="110" y="102" textAnchor="middle" fontSize="10" fill="var(--danger)">MUTATED (Dirty Flag)</text>

      <rect x="30" y="160" width="160" height="54" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="110" y="184" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">@Observable theme</text>
      <text x="110" y="202" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Clean (Unchanged)</text>

      {/* Middle View Bodies */}
      <rect x="275" y="60" width="205" height="54" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="377" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">CounterBadge.body</text>
      <text x="377" y="102" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Marked Dirty → Re-evaluated</text>

      <rect x="275" y="160" width="205" height="54" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="377" y="184" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">HeavyChart.body</text>
      <text x="377" y="202" textAnchor="middle" fontSize="10" fill="var(--ok)">SKIPPED! (Not observing count)</text>

      {/* Render / DisplayList */}
      <rect x="570" y="98" width="220" height="84" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="680" y="128" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Layout &amp; DisplayList</text>
      <text x="680" y="148" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Updates only CounterBadge</text>
      <text x="680" y="166" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Committed to CoreAnimation</text>

      <line x1="190" y1="87" x2="271" y2="87" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#agArrDirty)" />
      <line x1="190" y1="187" x2="271" y2="187" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#agArr)" />
      <line x1="480" y1="87" x2="566" y2="128" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#agArrDirty)" />
      <line x1="480" y1="187" x2="566" y2="152" stroke="var(--text-muted)" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#agArr)" />

      <text x="410" y="246" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Identity ties each AttributeGraph node to persistent @State storage across body re-evaluations.
      </text>
    </svg>
  );
}

function SlotTableGapBufferSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Jetpack Compose flat Slot Table backed by a Gap Buffer enabling O(1) amortized local insertions and removals"
    >
      <text x="410" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        Compose Slot Table: Flat Contiguous Array + Movable Gap Buffer
      </text>

      {/* Array cells */}
      <rect x="28" y="64" width="108" height="62" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="82" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Header</text>
      <text x="82" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">slot[0]</text>

      <rect x="142" y="64" width="108" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="196" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">remember(x)</text>
      <text x="196" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">slot[1]</text>

      {/* GAP */}
      <rect x="256" y="64" width="224" height="62" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="6 4" />
      <text x="368" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-faint)">EMPTY GAP (Cursor Here)</text>
      <text x="368" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">gapStart=2 .. gapEnd=4</text>

      <rect x="486" y="64" width="144" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="558" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Footer Group</text>
      <text x="558" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">slot[4] (logical 2)</text>

      <rect x="636" y="64" width="154" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="713" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Text(&quot;Pay&quot;)</text>
      <text x="713" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">slot[5] (logical 3)</text>

      {/* Notes */}
      <rect x="28" y="150" width="762" height="74" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="48" y="176" fontSize="12" fontWeight="700" fill="var(--text)">Why Not a Heap Tree of Objects (Like DOM)??</text>
      <text x="48" y="196" fontSize="11" fill="var(--text-secondary)">• Cache-friendly flat IntArray/ObjectArray: sequential read/write during composition → huge CPU L1 hit rate.</text>
      <text x="48" y="214" fontSize="11" fill="var(--text-secondary)">• Local insert (e.g., if/else toggle): write directly into gapStart++ in O(1). Moving gap is O(n) only when editing distant sites.</text>
    </svg>
  );
}

const SNAPSHOT_MVCC_CODE = `# Simplified Jetpack Compose Snapshot State (MVCC read/write observer sets)
class SnapshotState:
    def __init__(self, initial):
        self._value = initial
        self.readers = set()   # RecomposeScope objects that read this state

    def read(self, current_scope):
        if current_scope is not None:
            self.readers.add(current_scope)   # Auto-track fine-grained dependency!
        return self._value

    def write(self, new_val):
        if new_val == self._value:
            return []  # Structural equality skip!
        self._value = new_val
        # Invalidate ONLY scopes that actually read this specific state slot
        dirty_scopes = list(self.readers)
        self.readers.clear()
        return dirty_scopes`;

export const swiftuiAndComposeInternalsTopic: Topic = {
  id: 'swiftui-and-compose-internals',
  number: '3.1',
  title: 'SwiftUI AttributeGraph vs. Compose Slot Table & Snapshot State',
  summary:
    'From imperative mutation bugs to declarative UI = f(State), SwiftUI structural vs. explicit identity & Observation, and Jetpack Compose Gap-Buffer Slot Table & MVCC Snapshot state.',
  status: 'ready',
  sections: [
    {
      id: 'sec-3-1-1-declarative',
      number: '3.1.1',
      title: 'Why Declarative UI? Motivation & Core Vocabulary',
      depth: 'concept',
      summary:
        'Start from zero: why manual view mutation explodes with UI state bugs, what positional/structural identity actually means, and how both SwiftUI and Compose minimize updates.',
      terms: ['Declarative UI', 'Structural Identity', 'Positional Memoization', 'Recomposition', 'View Value'],
      slides: [
        {
          id: 'm3-s1-vocab',
          title: 'Imperative Mutation vs. Declarative UI = f(State)',
          subtitle: 'Every screen with k boolean flags has 2^k possible states—imperative code has 2^(2k) transitions!',
          tag: 'Primer',
          takeaway: 'Declarative UI eliminates state-drift bugs by making the runtime synchronize the rendered tree from a single state snapshot.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DeclarativeVocabSvg />
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">View != Screen Pixel</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A SwiftUI <code>View</code> struct or Compose <code>@Composable</code> call is a lightweight
                    description—<em>not</em> a heavy heap-allocated UIKit/Android View object.
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Identity</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    How the runtime knows &ldquo;this button on frame 2 is the <em>same</em> logical button from frame
                    1&rdquo; so its animation and <code>@State</code> / <code>remember</code> survive!
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Skipping</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Re-running only the tiny leaf functions whose inputs or observed state values actually changed.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose a checkout screen has 4 flags: <code>isLoading</code>, <code>hasError</code>,{' '}
                <code>couponApplied</code>, and <code>isOffline</code>. That is 16 states and <strong>240 pairwise
                transitions</strong>. Imperative code inevitably forgets one edge (e.g., spinner hidden, error toast
                still stuck over the success button).
              </p>
              <p>
                With declarative UI, you write a pure description <code>render(state)</code>. Both SwiftUI and Jetpack
                Compose run fast incremental engines underneath so describing the whole screen feels simple while
                updating the real pixels stays <code>O(changed nodes)</code>.
              </p>
            </>
          ),
        },
        {
          id: 'm3-s2-check',
          title: 'Retrieval Check: Value Description vs. Persistent Identity',
          subtitle: 'Verify the core mental model before diving into AttributeGraph and Slot Table internals.',
          tag: 'Check',
          takeaway: 'Never allocate heavy network/DB objects directly inside a View body or Composable without state storage.',
          visual: (
            <CheckQuestion
              prompt="Why can SwiftUI call a View struct's body or Compose re-invoke a @Composable function dozens of times per second without leaking memory or destroying animations?"
              options={[
                { id: 'a', label: 'The OS pauses garbage collection until the user closes the app' },
                { id: 'b', label: 'SwiftUI and Compose compile Views directly into static HTML/CSS' },
                { id: 'c', label: 'View values / function calls are cheap stack-friendly descriptions; persistent identity and state live out-of-band in AttributeGraph / Slot Table nodes' },
                { id: 'd', label: 'Every re-evaluation discards the entire process and restarts cleanly' },
              ]}
              correctId="c"
              explanation="SwiftUI structs and Compose calls are lightweight blueprints. The actual long-lived @State / remember values, scroll offsets, and animation timers live inside the runtime's AttributeGraph (SwiftUI) or Slot Table (Compose), matched across renders by identity."
            />
          ),
          notes: (
            <>
              <p>
                Because <code>body</code> / <code>@Composable</code> may execute unpredictably whenever observed state
                ticks, keep them <strong>pure, fast, and side-effect free</strong>!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sec-3-1-2-swiftui-ag',
      number: '3.1.2',
      title: 'SwiftUI AttributeGraph & Structural Identity',
      depth: 'internals',
      summary:
        'How SwiftUI builds a lazy pull-based dependency DAG, why if/else creates distinct _ConditionalContent identities that wipe @State, and why Swift 5.9+ @Observable beats legacy ObservableObject.',
      terms: ['AttributeGraph', '_ConditionalContent', 'Structural Identity', 'Explicit Identity', '@Observable', 'AnyView'],
      slides: [
        {
          id: 'm3-s3-ag-dag',
          title: 'SwiftUI AttributeGraph: Lazy Dirty Propagation',
          subtitle: 'SwiftUI does not diff a massive virtual DOM tree—it evaluates a typed dependency graph.',
          tag: 'Internals',
          takeaway: 'With @Observable (Swift 5.9+), only the exact View reading a mutated property is marked dirty.',
          visual: <AttributeGraphSvg />,
          notes: (
            <>
              <p>
                Unlike React&apos;s classic virtual DOM reconciliation, SwiftUI relies on an internal C++ framework
                called <strong>AttributeGraph</strong>. Each node stores a lazy computation (e.g., a View&apos;s{' '}
                <code>body</code>, a geometry frame, or a <code>@State</code> slot).
              </p>
              <p>
                When <code>count</code> changes, AttributeGraph marks only downstream nodes dirty (red edge). Nodes
                that read only <code>theme</code> (like <code>HeavyChart.body</code>) stay clean and are never
                re-invoked!
              </p>
            </>
          ),
        },
        {
          id: 'm3-s4-structural-id',
          title: 'Structural Identity & the _ConditionalContent Reset Trap',
          subtitle: 'In SwiftUI, the compile-time View type encodes WHERE a view sits in the tree.',
          tag: 'Identity',
          takeaway: 'Branching with if/else destroys @State and breaks animations; prefer inert modifiers when identity should persist.',
          visual: (
            <StateTrace
              title="if/else Branching vs. Modifier Stability"
              columns={['Pattern', 'Type Signature', 'Identity Effect']}
              steps={[
                {
                  label: '1. if/else Style',
                  status: 'fault',
                  summary: 'Wrapping the same TextField in `if isCompact { TextField().padding(4) } else { TextField().padding(16) }`.',
                  state: {
                    'Static Type': '_ConditionalContent<ModifiedA, ModifiedB>',
                    'When isCompact flips': 'Tears down Branch A, creates Branch B',
                    '@State / Focus': 'WIPED! Keyboard dismisses unexpectedly!',
                    'Animation': 'Cross-fade instead of smooth padding slide',
                  },
                },
                {
                  label: '2. Modifier Ternary',
                  status: 'ok',
                  summary: 'Keeping ONE view: `TextField().padding(isCompact ? 4 : 16)`.',
                  state: {
                    'Static Type': 'ModifiedContent<TextField, PaddingLayout>',
                    'When isCompact flips': 'SAME identity node updated in place',
                    '@State / Focus': 'PRESERVED! Cursor & keyboard stay active!',
                    'Animation': 'Smooth 120 Hz interpolated layout transition',
                  },
                },
                {
                  label: '3. AnyView Anti-Pattern',
                  status: 'fault',
                  summary: 'Type-erasing with AnyView hides structural type info from AttributeGraph.',
                  state: {
                    'Static Type': 'AnyView (opaque runtime box)',
                    'When branch changes': 'Forces expensive dynamic diffing / rebuild',
                    '@State / Focus': 'Often resets unpredictably',
                    'Fix': 'Use @ViewBuilder or generic View params',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This single concept explains 80% of mysterious SwiftUI bugs! Because SwiftUI compiles <code>if/else</code>{' '}
                into <code>_ConditionalContent&lt;TrueContent, FalseContent&gt;</code>, flipping the condition tells
                AttributeGraph &ldquo;Branch A vanished; mount a brand-new Branch B.&rdquo;
              </p>
              <Callout kind="production">
                <strong>Swift 5.9+ <code>@Observable</code> vs. legacy <code>ObservableObject</code>:</strong>{' '}
                <code>ObservableObject</code> uses a single <code>objectWillChange</code> publisher—mutating <em>any</em>{' '}
                <code>@Published</code> field invalidates every observing View. <code>@Observable</code> tracks
                reads <em>per stored property</em> inside <code>withObservationTracking</code>, cutting wasted body
                evaluations dramatically.
              </Callout>
            </>
          ),
        },
        {
          id: 'm3-s5-swiftui-check',
          title: 'Retrieval Check: SwiftUI Identity & AnyView',
          subtitle: 'Spot why typing focus drops when switching between compact and regular layouts.',
          tag: 'Check',
          takeaway: 'Use ternary modifiers over if/else when toggling visual attributes on the same logical view.',
          visual: (
            <CheckQuestion
              prompt="A user types in a SwiftUI TextField inside `if isExpanded { TextField(...).border(.blue) } else { TextField(...).border(.gray) }`. Every time isExpanded flips, focus is lost and the keyboard closes. Why?"
              options={[
                { id: 'a', label: 'CoreAnimation kills all TextField responders on border color changes' },
                { id: 'b', label: 'SwiftUI interprets the if/else as two distinct _ConditionalContent identities, destroying the old TextField node and mounting a new one' },
                { id: 'c', label: 'SwiftUI garbage-collects Strings every 16 ms' },
                { id: 'd', label: 'The .border modifier resets the device Secure Enclave' },
              ]}
              correctId="b"
              explanation="Using if/else produces _ConditionalContent<A, B>. Toggling isExpanded destroys node A (and its focus/state) and inserts node B. Fix it by writing a single TextField(...).border(isExpanded ? .blue : .gray) so structural identity stays constant."
            />
          ),
          notes: (
            <>
              <p>
                Rule of thumb: use <code>if/else</code> only when two branches represent genuinely{' '}
                <em>different</em> UI components (e.g., Loading spinner vs. Content list). For styling or layout
                tweaks on the same component, use conditional modifiers.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sec-3-1-3-compose-slot',
      number: '3.1.3',
      title: 'Jetpack Compose Gap-Buffer Slot Table & Snapshot State',
      depth: 'internals',
      summary:
        'How the Compose compiler rewrites functions to read/write a flat contiguous Gap-Buffer Slot Table, how MVCC Snapshot state triggers scoped recomposition, and Strong Skipping Mode.',
      terms: ['Slot Table', 'Gap Buffer', 'Composer', 'Snapshot State', 'MVCC', 'Strong Skipping Mode'],
      slides: [
        {
          id: 'm3-s6-slot-table',
          title: 'Compose Slot Table: Flat Array + Gap Buffer (O(1) Local Edits)',
          subtitle: 'Borrowed from text editors: keep one movable empty gap inside a contiguous array.',
          tag: 'Internals',
          takeaway: 'Every Composable call emits groups & remember slots directly into one cache-friendly flat array.',
          visual: <SlotTableGapBufferSvg />,
          notes: (
            <>
              <p>
                When you annotate a Kotlin function with <code>@Composable</code>, the Compose compiler plugin inserts
                an implicit <code>$composer: Composer</code> parameter and compile-time integer group keys. At runtime,
                executing your UI walks sequentially through a <strong>flat Slot Table</strong>—zero linked-node pointer
                chasing!
              </p>
              <p>
                Just like a text editor typing in the middle of a file, inserting a banner at the current cursor simply
                writes into <code>gapStart++</code> in <strong>O(1)</strong> without shifting the rest of the array!
              </p>
            </>
          ),
        },
        {
          id: 'm3-s7-snapshot-code',
          title: 'Snapshot State (MVCC) & Scoped Recomposition',
          subtitle: 'How MutableState<T> records which exact RecomposeScope read it without manual subscribe() calls.',
          tag: 'Code Model',
          takeaway: 'Compose isolates concurrent reads/writes using MVCC Snapshots and notifies only scopes that actually read mutated slots.',
          visual: (
            <CodeWalkthrough
              title="Mental Model: Compose Snapshot Read/Write Tracking"
              filename="snapshot_model.py"
              language="python"
              code={SNAPSHOT_MVCC_CODE}
              steps={[
                {
                  title: 'Automatic read tracking',
                  lines: [7, 8, 9, 10],
                  tag: 'Read',
                  explanation:
                    'Reading state.value inside a @Composable automatically registers the enclosing RecomposeScope as an observer—zero boilerplate listeners.',
                },
                {
                  title: 'Equality short-circuit',
                  lines: [12, 13, 14],
                  tag: 'Skip',
                  explanation:
                    'Writing an equal value (default structural equality policy) emits zero invalidations.',
                },
                {
                  title: 'Fine-grained invalidation',
                  lines: [16, 17, 18, 19],
                  tag: 'Scope',
                  explanation:
                    'Only the exact scopes that read that slot are scheduled to re-run on the next Choreographer frame.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Look how cleanly Compose solves <strong>Compose&apos;s 3 phases</strong>:
                <em>Composition</em> (what UI) → <em>Layout</em> (where/size) → <em>Drawing</em> (pixels). If you read
                an animated scroll offset strictly inside a <code>Modifier.offset &#123; ... &#125;</code> lambda
                (Layout phase) or <code>drawBehind &#123; ... &#125;</code> (Draw phase), you skip Composition
                altogether—cutting frame work by 5–10×!
              </p>
              <Callout kind="research">
                <strong>2024–2026 SOTA — Strong Skipping Mode:</strong> Enabled by default in Kotlin 2.0.20+ Compose,
                it lets restartable composables skip even with <em>unstable</em> parameter types (like standard{' '}
                <code>List&lt;T&gt;</code>) by comparing them via instance identity (<code>===</code>) while keeping
                <code>equals()</code> for stable types, and auto-remembering lambdas!
              </Callout>
            </>
          ),
        },
        {
          id: 'm3-s8-compose-check',
          title: 'Retrieval Check: Slot Table & Unkeyed List Bugs',
          subtitle: 'Verify why prepending to an unkeyed list scrambles per-row remembered state.',
          tag: 'Check',
          takeaway: 'Always supply stable domain keys (`key(item.id)` / `items(key = { it.id })`) for dynamic lists.',
          visual: (
            <CheckQuestion
              prompt="A LazyColumn displays 50 rows, each holding a `remember { mutableStateOf(false) }` checkbox, WITHOUT passing `key = { item.id }`. A new item is prepended at index 0. What happens?"
              options={[
                { id: 'a', label: 'Compose crashes immediately with SlotTableCorruptionException' },
                { id: 'b', label: 'The Gap Buffer refuses to insert at index 0 and drops the new item' },
                { id: 'c', label: 'The OS terminates the app via LMKD' },
                { id: 'd', label: 'Positional identity ties every checkbox slot to index 0, 1, 2... so the newly inserted item steals the old row 0 checked state and every subsequent row shifts!' },
              ]}
              correctId="d"
              explanation="Without an explicit key(), Compose identifies sibling calls by their call-site key + loop index position. Prepending shifts every item down by one index, so the remembered state stays pinned to the old slot indices."
            />
          ),
          notes: (
            <>
              <p>
                Notice this exact same positional/key bug exists in SwiftUI&apos;s <code>ForEach</code> when you pass{' '}
                <code>id: \.self</code> on duplicate values or iterate by array index <code>0..&lt;items.count</code>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
