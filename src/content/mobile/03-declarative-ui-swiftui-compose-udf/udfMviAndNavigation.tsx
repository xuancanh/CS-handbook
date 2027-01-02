import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, SequenceDiagram } from '@/primitives';
import { ComposeSlotSwiftUiGraphLab } from './labs/ComposeSlotSwiftUiGraphLab';

function UdfLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Unidirectional Data Flow (UDF) and MVI cycle: UI emits Intent, Reducer/ViewModel updates immutable State and emits Effects, UI re-renders"
    >
      <defs>
        <marker id="udfArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <text x="410" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        Unidirectional Data Flow (UDF / MVI): State Flows Down, Events Flow Up
      </text>

      <rect x="44" y="64" width="180" height="84" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="134" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Declarative UI</text>
      <text x="134" y="116" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">SwiftUI / Compose</text>
      <text x="134" y="132" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Pure render(UiState)</text>

      <rect x="320" y="64" width="180" height="84" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="410" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">Store / ViewModel</text>
      <text x="410" y="116" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Reducer + Async UseCases</text>
      <text x="410" y="132" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Serializes mutations</text>

      <rect x="596" y="64" width="180" height="84" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="686" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">Immutable UiState</text>
      <text x="686" y="116" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">StateFlow / @Observable</text>
      <text x="686" y="132" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Single Source of Truth</text>

      {/* Forward arrows */}
      <line x1="224" y1="106" x2="316" y2="106" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#udfArr)" />
      <text x="270" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Event / Intent</text>

      <line x1="500" y1="106" x2="592" y2="106" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#udfArr)" />
      <text x="546" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">reduce(s, e)</text>

      {/* Return state loop */}
      <path d="M 686 148 L 686 196 L 134 196 L 134 152" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#udfArr)" />
      <text x="410" y="188" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        State Flows Down → Triggers Scoped Re-Render (Re-Entrant Safe!)
      </text>

      <text x="410" y="226" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        One-shot feedback (snackbars, navigation): model as state + explicit ack (`consumed(id)`) to avoid lost events during rotation!
      </text>
    </svg>
  );
}

function NavigationBackStackSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Type-safe Navigation back stack representation comparing SwiftUI NavigationStack path and Jetpack Compose NavBackStack"
    >
      <text x="410" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        Type-Safe Data-Driven Navigation Back Stack
      </text>

      {/* Stack items */}
      <rect x="44" y="64" width="160" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="124" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">HomeKey</text>
      <text x="124" y="114" textAnchor="middle" fontSize="10" fill="var(--text-muted)">index 0 (root)</text>

      <rect x="236" y="64" width="160" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="316" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">OrderListKey</text>
      <text x="316" y="114" textAnchor="middle" fontSize="10" fill="var(--text-muted)">index 1 (synthetic)</text>

      <rect x="428" y="64" width="176" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.8" />
      <text x="516" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">OrderDetailKey(42)</text>
      <text x="516" y="114" textAnchor="middle" fontSize="10" fill="var(--purple)">TOP (visible screen)</text>

      <rect x="634" y="64" width="146" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="707" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Saved to Disk</text>
      <text x="707" y="114" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Codable / @Serializable</text>

      <text x="220" y="104" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-faint)">→</text>
      <text x="412" y="104" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-faint)">→</text>
      <text x="618" y="104" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-faint)">→</text>

      <rect x="44" y="160" width="736" height="62" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="62" y="185" fontSize="11.5" fontWeight="700" fill="var(--text)">Why Serializable Keys Beat Passing Heavy Objects or String Routes:</text>
      <text x="62" y="205" fontSize="11" fill="var(--text-secondary)">• Deep link https://shop.example/orders/42 constructs [HomeKey, OrderListKey, OrderDetailKey(42)] so Back returns cleanly to Orders!</text>
    </svg>
  );
}

export const udfMviAndNavigationTopic: Topic = {
  id: 'udf-mvi-and-navigation',
  number: '3.2',
  title: 'Unidirectional Data Flow (UDF/MVI), Navigation Stacks & Interactive Lab',
  summary:
    'Architecting race-free UDF/MVI state loops, why Channel/SharedFlow one-shot events drop during rotation, serializable navigation back stacks with synthetic deep-link history, and the live lab.',
  status: 'ready',
  sections: [
    {
      id: 'sec-3-2-1-udf',
      number: '3.2.1',
      title: 'UDF / MVI Architecture & One-Shot Event Pitfalls',
      depth: 'mechanism',
      summary:
        'Unidirectional data flow makes async UI predictable, testable, and resilient to out-of-order network responses and lifecycle gaps.',
      terms: ['UDF', 'MVI', 'Reducer', 'UiState', 'State-Backed Event', 'flatMapLatest'],
      slides: [
        {
          id: 'm3-s9-udf-loop',
          title: 'UDF / MVI: Single Source of Truth',
          subtitle: 'One immutable UiState struct replaces scattered LiveData/Published booleans that disagree with each other.',
          tag: 'Architecture',
          takeaway: 'Use sealed/enum states (Loading | Success | Error) to make impossible UI states unrepresentable.',
          visual: <UdfLoopSvg />,
          notes: (
            <>
              <p>
                Notice how UDF mirrors Chapter 3.1&apos;s declarative rule: instead of pushing three separate streams
                (<code>isLoading</code>, <code>items</code>, <code>errorText</code>) that can briefly contradict each
                other, model one immutable <code>UiState</code> sealed type. Every user tap sends an{' '}
                <strong>Event/Intent</strong> up into the Store/ViewModel, which runs a pure reducer and publishes a
                brand-new snapshot down.
              </p>
            </>
          ),
        },
        {
          id: 'm3-s10-event-race',
          title: 'Race Conditions & One-Shot Events (Channel vs. State)',
          subtitle: 'Why fire-and-forget SharedFlow / Channel events silently disappear during background/rotation!',
          tag: 'Sequence',
          takeaway: 'Prefer state-backed events with explicit acknowledgement (id + consumed) for critical UX like payments or navigation.',
          visual: (
            <SequenceDiagram
              title="Why Unbuffered SharedFlow Drops a Navigation Event"
              actors={[
                { id: 'vm', label: 'ViewModel', sublabel: 'Survives rotation' },
                { id: 'bus', label: 'SharedFlow(replay=0)', sublabel: 'No persistence' },
                { id: 'ui', label: 'UI Collector', sublabel: 'Stopped on rotate' },
              ]}
              steps={[
                {
                  from: 'ui',
                  to: 'vm',
                  label: '1. Tap Pay',
                  detail: 'User taps Pay and immediately rotates phone / switches apps while API runs.',
                },
                {
                  from: 'ui',
                  to: 'bus',
                  label: '2. Lifecycle Stops',
                  detail: 'repeatOnLifecycle(STARTED) cancels collection while screen is rotating/stopped.',
                  kind: 'fault',
                },
                {
                  from: 'vm',
                  to: 'bus',
                  label: '3. Emit NavigateToReceipt',
                  detail: 'Payment succeeds! ViewModel emits one-shot event into SharedFlow with 0 active collectors.',
                  kind: 'fault',
                },
                {
                  from: 'bus',
                  to: 'ui',
                  label: '4. Event LOST Forever!',
                  detail: 'When UI restarts 120 ms later, SharedFlow replay=0 has already dropped the event—user stays stuck on Pay!',
                  kind: 'fault',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This is one of the most celebrated Android/iOS production bug patterns (highlighted in official Google
                architecture guidance): <code>Channel</code> can deliver twice or drop on process death, and{' '}
                <code>SharedFlow(replay=0)</code> drops silently whenever zero collectors are active (step 3).
              </p>
              <p>
                <strong>Robust fix:</strong> Store <code>pendingEvent: ReceiptEvent(txId)?</code> right inside{' '}
                <code>UiState</code> (or persisted state!). The UI handles it when resumed and immediately sends{' '}
                <code>Event.ReceiptShown(txId)</code> to clear it. Also cancel stale search-typeahead calls using{' '}
                <code>flatMapLatest</code> / Swift structured concurrency task cancellation so a slow query for
                &ldquo;ap&rdquo; never overwrites a fast query for &ldquo;apple&rdquo;!
              </p>
            </>
          ),
        },
        {
          id: 'm3-s11-udf-check',
          title: 'Retrieval Check: Async Search Race & Event Delivery',
          subtitle: 'Verify the exact mechanism that prevents stale responses from flickering over newer results.',
          tag: 'Check',
          takeaway: 'Cancel previous in-flight work or guard state reduction with a monotonic request ID.',
          visual: (
            <CheckQuestion
              prompt="A user types 'a' (response takes 800 ms) then 'ab' (response takes 150 ms). Without cancellation, which bug occurs in a naive ViewModel?"
              options={[
                { id: 'a', label: 'The stale response for "a" arrives 650 ms later and overwrites the newer "ab" results on screen!' },
                { id: 'b', label: 'The app runs out of Binder buffer space immediately' },
                { id: 'c', label: 'The Compose Slot Table reverses the characters to "ba"' },
                { id: 'd', label: 'SwiftUI deletes the SearchBar structural identity' },
              ]}
              correctId="a"
              explanation="Out-of-order HTTP responses are classic async UI races. Fix them using switchMap/flatMapLatest (Kotlin Coroutines) or cancelling the previous Task (Swift Concurrency), plus validating the response query/requestId before reducing into UiState."
            />
          ),
          notes: (
            <>
              <p>
                Even when cancelling the client task, always keep a cheap <code>if (response.query != state.query) return</code>{' '}
                guard in case the response crossed the finish line right as cancellation fired.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sec-3-2-2-navigation',
      number: '3.2.2',
      title: 'Type-Safe Navigation Back Stacks & Interactive Lab',
      depth: 'mechanism',
      summary:
        'Model navigation stacks as serializable typed keys (SwiftUI NavigationStack vs. Compose Navigation / Navigation 3), synthesize clean deep-link back stacks, and explore the live lab.',
      terms: ['NavigationStack', 'NavigationPath', 'NavBackStack', 'Synthetic Back Stack', 'Process-Death Restore'],
      slides: [
        {
          id: 'm3-s12-nav-stack',
          title: 'Data-Driven Navigation Back Stacks',
          subtitle: 'Treat your back stack as just another piece of serializable UDF state containing lightweight IDs.',
          tag: 'Navigation',
          fragments: 2,
          takeaway: 'Never pass full mutable entity graphs in navigation routes—pass typed IDs so stacks survive process death!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <NavigationBackStackSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">SwiftUI NavigationStack</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Bind to <code>@State var path: [Route]</code> (or <code>NavigationPath</code> for heterogeneous
                      routes). Encode/decode <code>path.codableRepresentation</code> into <code>@SceneStorage</code>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Compose Navigation (2.8+ / Nav 3)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Replace brittle string routes (<code>&quot;orders/&#123;id&#125;&quot;</code>) with{' '}
                      <code>@Serializable</code> Kotlin data classes/objects—compile-time checked &amp; directly
                      user-owned stack state in Navigation 3 (2025+).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly navigation ties back to <strong>Chapter 1</strong>: if your back stack holds only
                tiny serializable keys (e.g., <code>OrderDetailKey(orderId = 42)</code>), restoring the entire multi-tab
                stack after LMKD/Jetsam process death takes a few hundred bytes—well below Android&apos;s 1 MB Binder
                limit.
              </p>
              <p>
                For multi-tab apps (Home / Search / Profile), maintain one independent stack per tab so switching tabs
                preserves scroll position and deep navigation state cleanly.
              </p>
            </>
          ),
        },
        {
          id: 'm3-s13-lab',
          title: 'Interactive Lab: Compose Slot Table vs. SwiftUI AttributeGraph',
          subtitle: 'Watch O(1) gap-buffer edits, _ConditionalContent resets, and unkeyed list state corruption live!',
          tag: 'Lab',
          takeaway: 'Uncheck Explicit Identity and prepend a row to see positional state steal Ada\'s count in real time.',
          visual: <ComposeSlotSwiftUiGraphLab />,
          notes: (
            <>
              <p>
                Try both modes:
              </p>
              <ol>
                <li>
                  In <strong>Compose Slot Table</strong> mode, click <em>Hide Banner</em> / <em>Show Banner</em> and
                  watch the dashed <code>GAP</code> expand and shrink right at the cursor without touching the trailing
                  item slots.
                </li>
                <li>
                  Switch to <strong>SwiftUI AttributeGraph</strong>, uncheck <em>Explicit Identity</em>, and click{' '}
                  <em>Prepend Row to List</em>—watch the newly added row steal <code>localCount = 1</code> from Ada!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'm3-s14-check',
          title: 'Retrieval Check: Back Stack Serialization & Deep Links',
          subtitle: 'Confirm best practices for passing arguments across screens.',
          tag: 'Check',
          takeaway: 'Pass IDs in routes and synthesize logical parent screens when entering from a deep link.',
          visual: (
            <CheckQuestion
              prompt="A push notification deep-links straight into Order #42. Which navigation design delivers the BEST UX and survives process death cleanly?"
              options={[
                { id: 'a', label: 'Serialize the entire 200 KB Order + LineItems object into the navigation route Bundle' },
                { id: 'b', label: 'Push only OrderDetail(42) with an empty back stack so Back exits the entire app immediately' },
                { id: 'c', label: 'Build a synthetic stack [Home, Orders, OrderDetail(42)] holding only tiny serializable IDs, fetching Order #42 from cache/DB' },
                { id: 'd', label: 'Keep navigation exclusively inside a global static singleton array outside SavedStateHandle' },
              ]}
              correctId="c"
              explanation="Constructing a synthetic back stack with lightweight typed IDs [Home, Orders, OrderDetail(42)] avoids Android's 1 MB Binder cap (unlike option a), survives process death (unlike option d), and ensures pressing Back walks logically up to Orders instead of dumping the user to the launcher (unlike option b)."
            />
          ),
          notes: (
            <>
              <p>
                Every piece of Chapter 3 reinforces one engineering habit: <strong>tiny serializable state + explicit
                identity + single source of truth</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
