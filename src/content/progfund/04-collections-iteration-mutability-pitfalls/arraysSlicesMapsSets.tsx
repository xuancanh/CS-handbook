import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
} from '@/primitives';
import { IteratorInvalidationLab } from './labs/IteratorInvalidationLab';

function SliceHeaderSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Slice header containing pointer, length, and capacity pointing into a shared contiguous backing array"
    >
      <defs>
        <marker id="slArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="20" y="26" width="220" height="122" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="130" y="49" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">Slice Header (24 Bytes)</text>
      <text x="38" y="76" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">ptr = &amp;backing[1]</text>
      <text x="38" y="99" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">len = 2  (visible items)</text>
      <text x="38" y="122" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">cap = 3  (spare tail!)</text>

      <line x1="240" y1="72" x2="365" y2="72" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#slArrow)" />

      <text x="530" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Contiguous Backing Array (Heap)
      </text>
      {[
        { x: 290, idx: 0, val: '10', bg: 'var(--bg-subtle)', bd: 'var(--border-strong)', tag: 'arr only' },
        { x: 374, idx: 1, val: '20', bg: 'var(--accent-soft)', bd: 'var(--accent)', tag: 's[0]' },
        { x: 458, idx: 2, val: '30', bg: 'var(--accent-soft)', bd: 'var(--accent)', tag: 's[1]' },
        { x: 542, idx: 3, val: '40', bg: 'var(--warn-soft)', bd: 'var(--warn)', tag: 'cap tail' },
        { x: 626, idx: 4, val: '—', bg: 'var(--bg-subtle)', bd: 'var(--border)', tag: 'beyond' },
      ].map((c) => (
        <g key={c.idx}>
          <rect x={c.x} y="48" width="76" height="72" rx="6" fill={c.bg} stroke={c.bd} strokeWidth="1.5" />
          <text x={c.x + 38} y="66" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">[{c.idx}]</text>
          <text x={c.x + 38} y="92" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{c.val}</text>
          <text x={c.x + 38} y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">{c.tag}</text>
        </g>
      ))}
      <text x="530" y="150" textAnchor="middle" fontSize="9.6" fill="var(--danger)">
        Writing s[0] mutates arr[1]. Appending to s overwrites arr[3] until cap is exceeded!
      </text>
    </svg>
  );
}

function HashTableContractSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Hash table bucket lookup showing key hashing modulo capacity and the Eq/Hash contract"
    >
      <rect x="20" y="26" width="210" height="126" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="125" y="50" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">Input Key k</text>
      <text x="125" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">&quot;alice&quot;</text>
      <text x="125" y="112" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">Must satisfy:</text>
      <text x="125" y="128" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">a == b ⇒ h(a) == h(b)</text>

      <rect x="276" y="46" width="186" height="86" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="369" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Hash + Modulo</text>
      <text x="369" y="102" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">bucket = hash(k) % M</text>

      <rect x="510" y="22" width="250" height="136" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="635" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Bucket Array (load ≤ 0.75)</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="528" y={54 + i * 24} width="214" height="19" rx="4" fill={i === 2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={i === 2 ? 'var(--ok)' : 'var(--border)'} />
          <text x="540" y={67 + i * 24} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">[{i}]</text>
          <text x="572" y={67 + i * 24} fontSize="9.2" fontFamily="var(--font-mono)" fill={i === 2 ? 'var(--ok)' : 'var(--text-faint)'}>
            {i === 2 ? '"alice" → user_42' : 'empty'}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const arraysSlicesMapsSetsTopic: Topic = {
  id: 'arrays-slices-maps-sets',
  number: '4.1',
  title: 'Arrays, Slices/Views, Hash Maps & Sets',
  summary:
    'Understand slice-header aliasing, amortized doubling, hash-map equality contracts, and cache-friendly collection choices.',
  status: 'ready',
  sections: [
    {
      id: 'arrays-and-slices',
      number: '4.1.1',
      title: 'Contiguous Arrays, Dynamic Arrays & Slices/Views',
      depth: 'concept',
      summary: 'A slice is NOT a copy — it is a 3-word window {ptr, len, cap} staring into someone else’s backing array.',
      terms: ['slice', 'view', 'backing array', 'capacity', 'amortized doubling'],
      slides: [
        {
          id: 'pf-4-1-1-primer',
          title: 'Slice Headers: Cheap Zero-Copy Views With Aliasing Teeth',
          subtitle: 'In Go, Rust, C++ std::span, and NumPy, slicing runs in O(1) — sharing the same memory.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Never assume a slice is isolated: modifying it can corrupt its parent array — or retain a giant buffer in memory!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SliceHeaderSvg />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Hidden Memory Leak: Sub-Slicing a 100 MB Buffer">
                  If you keep a 4-byte Go slice <code>id := bigBuf[10:14]</code> (or old Java 6 <code>substring()</code>), the garbage collector cannot free the entire 100 MB <code>bigBuf</code> because the slice header still points into it! Copy small substrings explicitly when discarding large parents.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look at the three fields in the blue box: <code>ptr</code> points to the start of the slice, <code>len</code> is how many elements you can safely index, and <code>cap</code> is how much spare backing memory sits behind it. In Go, appending inside <code>cap</code> writes directly into the parent array — and appending past <code>cap</code> silently allocates a brand-new array and detaches! (Use Go’s 3-index slice <code>arr[1:3:3]</code> to cap capacity and prevent parent overwrites.)
            </p>
          ),
        },
        {
          id: 'pf-4-1-1-check',
          title: 'Quick Check: Dynamic Array Amortized Append',
          subtitle: 'Verify why doubling capacity keeps append O(1) amortized.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="A dynamic array starts with capacity 1 and grows by +10 slots on every resize (instead of doubling). What is the total time to append N items?"
              options={[
                { id: 'a', label: 'O(N) — still linear amortized' },
                { id: 'b', label: 'O(N log N)' },
                { id: 'c', label: 'O(N²) — copies 10 + 20 + 30 + … + N elements!' },
                { id: 'd', label: 'O(1)' },
              ]}
              correctId="c"
              explanation="Constant-step growth triggers N/10 resizes copying an average of N/2 items each time → O(N²) total work. Geometric growth (1.5× or 2×) makes the sum of copies a geometric series bounded by 2N → O(1) amortized."
            />
          ),
          notes: (
            <p>
              Classic interview and production insight: <code>realloc</code> growth must be <strong>multiplicative</strong> (typically 2× in Go/C++ libstdc++ or 1.5× in MSVC/Rust/Python patterns), never additive.
            </p>
          ),
        },
      ],
    },
    {
      id: 'maps-sets-contracts',
      number: '4.1.2',
      title: 'Hash Maps & Sets: Usage Contracts & Complexity',
      depth: 'mechanism',
      summary: 'Average O(1) lookups rely strictly on the Eq + Hash contract and bounded load factor.',
      terms: ['hash map', 'hash set', 'load factor', 'collision', 'Eq/Hash contract'],
      slides: [
        {
          id: 'pf-4-1-2-contract',
          title: 'The Sacred Contract of Hash Maps & Sets',
          subtitle: 'Hash lookup computes a bucket index once at insert and expects the exact same hash forever.',
          tag: 'Visual Diagram',
          takeaway: 'Two equal keys MUST always produce the same hash — and hashes must never change while inside the table.',
          visual: <HashTableContractSvg />,
          notes: (
            <p>
              Notice the mathematical rule inside the purple box: <code>a == b ⇒ hash(a) == hash(b)</code>. (The reverse is NOT required — unequal keys can collide in the same bucket, resolved via probing or chaining.) As the table fills past its <strong>load factor</strong> (typically 0.75–0.875), it resizes and rehashes every entry so average lookup stays <code>O(1)</code>.
            </p>
          ),
        },
        {
          id: 'pf-4-1-2-chart',
          title: 'Lookup Latency Comparison (100,000 Elements)',
          subtitle: 'Why picking the right collection beats micro-optimizing syntax by 1000×.',
          tag: 'Metric Chart',
          visual: (
            <MetricChart
              title="Approximate Lookup Comparisons for n = 100,000 (Log Scale)"
              defaultScale="log"
              items={[
                { label: 'Hash Map / Set', sublabel: 'O(1) expected (1–2 probes)', value: 2, displayValue: '~1–2 ops', tone: 'ok' },
                { label: 'Sorted Array / B-Tree', sublabel: 'O(log n) binary search', value: 17, displayValue: '~17 ops', tone: 'accent' },
                { label: 'Unsorted Array / List', sublabel: 'O(n) linear scan (avg n/2)', value: 50000, displayValue: '~50,000 ops', tone: 'danger' },
              ]}
              footnote="Replacing an O(n) list.includes() inside a loop with a Set turns O(n²) timeouts into instant O(n) passes."
            />
          ),
          notes: (
            <p>
              One of the fastest real-world performance wins in code review is spotting <code>for x in users: if x in blocked_list:</code> and converting <code>blocked_list</code> into a <code>set</code> once before the loop!
            </p>
          ),
        },
      ],
    },
    {
      id: 'cache-locality-choice',
      number: '4.1.3',
      title: 'Memory Layout, Cache Locality & Choosing Collections',
      depth: 'internals',
      summary: 'Contiguous arrays beat pointer-chasing linked lists by 10×–100× on modern CPUs because of 64-byte cache lines.',
      terms: ['cache line', 'spatial locality', 'contiguous memory', 'BTreeMap', 'deque'],
      slides: [
        {
          id: 'pf-4-1-3-matrix',
          title: 'Collection Selection Matrix (Contract & Locality)',
          subtitle: 'Match the access pattern and ordering contract to the right container.',
          tag: 'Decision Matrix',
          visual: (
            <div className="panel-box">
              <p className="panel-box-title">When to Reach for Each Standard Container</p>
              <div className="kv-list">
                <div className="kv-row"><strong>Array / Vec / List</strong><span>Default sequence! O(1) index, best CPU cache prefetch, O(1) push/pop back</span></div>
                <div className="kv-row"><strong>Deque / Ring Buffer</strong><span>FIFO queues &amp; sliding windows: O(1) push/pop at BOTH ends</span></div>
                <div className="kv-row"><strong>HashMap / HashSet</strong><span>Fastest membership &amp; key-value lookup, unordered (O(1) avg)</span></div>
                <div className="kv-row"><strong>BTreeMap / SortedSet</strong><span>Ordered keys &amp; range queries (<code>[a..b]</code>), predictable O(log n)</span></div>
                <div className="kv-row"><strong>Linked List</strong><span>Rarely optimal in practice — poor cache locality (1 miss per node)</span></div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Modern CPUs load memory in <strong>64-byte cache lines</strong>. Iterating a contiguous <code>Vec&lt;int32&gt;</code> reads 16 integers per cache miss with hardware prefetching firing ahead of you. Traversing a linked list chases random heap pointers — stalling ~100–200 cycles per node!
            </p>
          ),
        },
      ],
    },
    {
      id: 'collections-lab-section',
      number: '4.1.4',
      title: 'Interactive Lab: Aliasing, Invalidation & Hash Corruption',
      depth: 'sota',
      summary: 'Trigger slice detachment, forward-delete skipping, and ghost hash-table entries interactively.',
      terms: ['interactive lab', 'slice aliasing', 'iterator invalidation', 'hash key'],
      slides: [
        {
          id: 'pf-4-1-4-lab',
          title: 'Interactive Lab: Collections & Mutability Pitfalls',
          subtitle: 'Experience all three classic production bugs safely inside one lab.',
          tag: 'Interactive Lab',
          visual: <IteratorInvalidationLab />,
          notes: (
            <p>
              Walk through all three tabs: (1) click <strong>s[0] = 99</strong> then <strong>append(s, next)</strong> twice to watch a slice first corrupt its parent array and then silently detach; (2) step through <strong>Forward i++</strong> to watch the second <code>"B"</code> survive deletion; (3) mutate <code>key.name</code> to <code>"admin"</code> and hit <strong>map.get(key)</strong> to create a ghost entry!
            </p>
          ),
        },
      ],
    },
  ],
};
