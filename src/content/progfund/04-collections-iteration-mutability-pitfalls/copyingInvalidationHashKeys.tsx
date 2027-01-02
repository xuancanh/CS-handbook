import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';

function ShallowDeepCopySvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Object graph comparing shallow copy sharing nested objects versus deep copy cloning the entire graph"
    >
      {/* Shallow Copy */}
      <rect x="20" y="16" width="356" height="164" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="198" y="38" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Shallow Copy ({'{ ...cfg }'} / list.copy())
      </text>
      <rect x="38" y="54" width="110" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="93" y="78" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">orig.tags</text>
      <rect x="246" y="54" width="110" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="301" y="78" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">copy.tags</text>
      <rect x="108" y="114" width="180" height="46" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="198" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">SHARED [&quot;prod&quot;]</text>
      <text x="198" y="151" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">Mutating copy leaks into orig!</text>

      {/* Deep Copy */}
      <rect x="404" y="16" width="356" height="164" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="582" y="38" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Deep Copy (structuredClone / deepcopy)
      </text>
      <rect x="422" y="54" width="110" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="477" y="78" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">orig.tags</text>
      <rect x="630" y="54" width="110" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="685" y="78" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">copy.tags</text>
      <rect x="422" y="114" width="110" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="477" y="141" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">[&quot;prod&quot;] #1</text>
      <rect x="630" y="114" width="110" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="685" y="141" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">[&quot;prod&quot;] #2</text>
    </svg>
  );
}

export const copyingInvalidationHashKeysTopic: Topic = {
  id: 'copying-invalidation-hash-keys',
  number: '4.2',
  title: 'Shallow/Deep Copy, Iterator Invalidation & Mutable Hash Keys',
  summary:
    'Defend against nested-reference aliasing, mutation-during-iteration crashes and skipped elements, and silent hash-table ghost entries.',
  status: 'ready',
  sections: [
    {
      id: 'shallow-vs-deep-copy',
      number: '4.2.1',
      title: 'Shallow Copy vs. Deep Copy & Reference Aliasing',
      depth: 'concept',
      summary: 'Object spread {...obj} and list.copy() clone only ONE level — nested arrays and maps remain silently shared.',
      terms: ['shallow copy', 'deep copy', 'structuredClone', 'structural sharing'],
      slides: [
        {
          id: 'pf-4-2-1-svg',
          title: 'Why Cloning Only the Outer Box Leaks Mutations',
          subtitle: 'Every nested object reference inside a shallow copy points back to the original child.',
          tag: 'Visual Diagram',
          fragments: 1,
          takeaway: 'Know whether your clone API is shallow ({...x}, slice(), copy()) or deep (structuredClone, deepcopy).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ShallowDeepCopySvg />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Classic Python Default-Argument & [[0]*3]*3 Traps">
                  In Python, <code>grid = [[0] * 3] * 3</code> creates THREE references to the <em>exact same inner list</em>! Setting <code>grid[0][0] = 9</code> mutates all three rows simultaneously. Always use <code>[[0] * 3 for _ in range(3)]</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Left box: <code>const copy = &#123; ...orig &#125;</code> allocates a fresh outer object, yet copies the <em>pointer</em> to <code>tags</code>. Pushing <code>"staging"</code> onto <code>copy.tags</code> silently alters production <code>orig.tags</code>! Deep cloning (<code>structuredClone(orig)</code> in modern JS, <code>copy.deepcopy</code> in Python, <code>.clone()</code> in Rust) duplicates nested objects recursively — and handles cycles safely unlike naive <code>JSON.parse(JSON.stringify(x))</code>, which also drops <code>Date</code>, <code>Map</code>, <code>Set</code>, and <code>undefined</code>!
            </p>
          ),
        },
        {
          id: 'pf-4-2-1-check',
          title: 'Quick Check: Nested Copy Mutation',
          subtitle: 'Trace the exact state after modifying a shallow copy.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="const a = { items: [1, 2] }; const b = { ...a }; b.items.push(3); — What is a.items?"
              options={[
                { id: 'a', label: '[1, 2]' },
                { id: 'b', label: '[1, 2, 3]' },
                { id: 'c', label: 'undefined' },
                { id: 'd', label: 'Throws TypeError' },
              ]}
              correctId="b"
              explanation="Object spread {...a} performs a shallow copy, so a.items and b.items point to the same array instance. Pushing 3 through b.items is immediately visible on a.items."
            />
          ),
          notes: (
            <p>
              Whenever you update nested state (React/Redux/configs), clone every object along the path you modify — or use <code>structuredClone</code> when copying arbitrary detached snapshots.
            </p>
          ),
        },
      ],
    },
    {
      id: 'iterator-invalidation',
      number: '4.2.2',
      title: 'Iterator Invalidation & Mutation-During-Iteration',
      depth: 'mechanism',
      summary: 'Mutating a collection while iterating either skips elements silently, throws ConcurrentModificationException, or causes dangling-pointer UB.',
      terms: ['iterator invalidation', 'fail-fast', 'modCount', 'retain', 'erase-remove'],
      slides: [
        {
          id: 'pf-4-2-2-trace',
          title: 'Three Failure Modes When Mutating Inside a Loop',
          subtitle: 'Different languages range from silent skipping to immediate memory corruption.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Mutating a Collection During Iteration Across Languages"
              columns={['Language / Pattern', 'Failure Mode', 'Severity']}
              steps={[
                {
                  label: 'JS/Py index delete',
                  summary: 'Elements shift left while index increments → SKIPS neighbors',
                  status: 'fault',
                  state: { Trigger: 'for i: arr.splice(i,1)', Effect: 'Silent missed deletes', Fix: 'filter() or reverse loop' },
                },
                {
                  label: 'Java/Python dict/set',
                  summary: 'Fail-fast modCount check catches structural change',
                  status: 'normal',
                  state: { Trigger: 'remove() inside for-each', Effect: 'ConcurrentModificationException / RuntimeError', Fix: 'it.remove() or iterate copy' },
                },
                {
                  label: 'C++ std::vector',
                  summary: 'push_back reallocates buffer → iterator points to FREED RAM!',
                  status: 'fault',
                  state: { Trigger: 'v.push_back() in range-for', Effect: 'Use-after-free UB / crash!', Fix: 'Collect additions or reserve()' },
                },
                {
                  label: 'Rust borrow checker',
                  summary: 'Compile error prevents aliasing & mutation simultaneously',
                  status: 'ok',
                  state: { Trigger: 'for x in &v { v.push(1); }', Effect: 'Rejected at compile time!', Fix: 'v.retain(|x| keep(x))' },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through all four rows! Notice the spectrum of safety: JavaScript silently skips elements; Java and Python abort loudly via fail-fast counters; C++ invokes undefined behavior (reading freed heap memory after reallocation); and Rust turns the entire bug class into a compile-time error!
            </p>
          ),
        },
        {
          id: 'pf-4-2-2-code',
          title: 'Safe In-Place Filtering: C Erase-Remove / Two-Pointer Pattern',
          subtitle: 'Delete matching items in O(n) time and O(1) extra space without invalidating anything.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Safe O(n) In-Place Compaction (C)"
              filename="compact.c"
              language="c"
              code={`#include <stddef.h>

// Safe O(n) two-pointer compaction (same algorithm as Rust Vec::retain)
size_t remove_value(int *arr, size_t n, int target) {
    size_t write = 0;
    for (size_t read = 0; read < n; read++) {
        if (arr[read] != target) {
            arr[write++] = arr[read];
        }
    }
    return write;  // New logical length!
}`}
              steps={[
                {
                  title: 'Separate read and write cursors',
                  lines: [5, 6],
                  explanation: 'read scans every original element exactly once. write trails behind (always write <= read), so unvisited elements are never overwritten.',
                  tag: 'Invariant',
                },
                {
                  title: 'Zero shifting, zero skipping',
                  lines: [7, 8, 11],
                  explanation: 'Unlike repeated erase() calls that cost O(n²) shifting, compaction runs strictly in O(n) and returns the new length cleanly.',
                  tag: 'O(n) Time',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Every high-level <code>retain()</code> / <code>std::erase_if</code> method implements this exact two-pointer compaction under the hood — strictly <code>O(n)</code>, zero skipped elements, zero invalidated pointers!
            </p>
          ),
        },
      ],
    },
    {
      id: 'mutable-hash-keys',
      number: '4.2.3',
      title: 'Mutable Hash-Key Corruption & HashDoS Defense',
      depth: 'internals',
      summary: 'Mutating a key after inserting it into a HashMap/Set strands it in the wrong bucket — creating a ghost entry.',
      terms: ['mutable hash key', 'ghost entry', 'frozen dataclass', 'HashDoS', 'SipHash'],
      slides: [
        {
          id: 'pf-4-2-3-code',
          title: 'How Mutable Objects Break Python Sets & Dicts',
          subtitle: 'If a field used by __hash__ changes after insertion, lookups probe the wrong bucket forever.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Mutable Key Corruption vs. Frozen Dataclass (Python)"
              filename="hash_key.py"
              language="python"
              code={`from dataclasses import dataclass

# BAD: Mutable object whose hash changes when name changes!
class BadUser:
    def __init__(self, name): self.name = name
    def __eq__(self, other): return self.name == other.name
    def __hash__(self): return hash(self.name)

u = BadUser("alice")
s = {u}
u.name = "admin"
print(u in s)   # False! (Ghost entry still inside list(s)!)

# GOOD: Immutable value object — hash is stable for life.
@dataclass(frozen=True)
class UserKey:
    name: str`}
              steps={[
                {
                  title: 'Insertion picks bucket for "alice"',
                  lines: [9, 10],
                  explanation: 'The set computes hash("alice") and places u into bucket #B1.',
                  tag: 'Insert',
                },
                {
                  title: 'Mutating creates a ghost entry',
                  lines: [11, 12],
                  explanation: 'u in s now computes hash("admin"), probes bucket #B2, and returns False — even though list(s) still contains u!',
                  tag: 'Corruption',
                },
                {
                  title: 'Immutability enforces the contract',
                  lines: [15, 16, 17],
                  explanation: 'frozen=True forbids attribute reassignment and auto-generates consistent __eq__ and __hash__.',
                  tag: 'Fix',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This is why Python forbids putting <code>list</code> or <code>dict</code> inside a <code>set</code> — they are mutable! Whenever you define a custom key type in Python, Java, or Rust, make every field participating in equality and hashing strictly immutable. Also beware <strong>HashDoS</strong>: if a server hashes user strings with a deterministic function, attackers craft thousands of colliding keys to degrade <code>O(1)</code> maps into <code>O(n²)</code> CPU freezes. Modern runtimes defend with randomized per-process seeds (Python hash randomization, Rust <code>SipHash</code>, Go per-map seeds).
            </p>
          ),
        },
        {
          id: 'pf-4-2-3-check',
          title: 'Quick Check: Hash-Key Mutability & Contracts',
          subtitle: 'Verify the single rule that prevents ghost entries permanently.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Which custom key design is guaranteed NOT to create ghost entries in a HashMap or HashSet?"
              options={[
                { id: 'a', label: 'Use a mutable list as the key' },
                { id: 'b', label: 'Override __hash__ to depend on object memory id while __eq__ compares mutable fields' },
                { id: 'c', label: 'Make all fields participating in equality and hashing strictly immutable' },
                { id: 'd', label: 'Return a constant 42 from hash() for every object' },
              ]}
              correctId="c"
              explanation="Immutable key fields guarantee hash(k) never changes after insertion, preserving the invariant a == b => hash(a) == hash(b). Constant hash() avoids ghost entries only by degrading every map operation to O(n)!"
            />
          ),
          notes: (
            <p>
              Notice option (d): technically legal by the Eq/Hash contract, yet catastrophic for performance because every single entry piles into bucket 42!
            </p>
          ),
        },
      ],
    },
    {
      id: 'collections-sota-triage',
      number: '4.2.4',
      title: 'Modern Collections (2024–2026) & Staff Triage',
      depth: 'sota',
      summary: 'SwissTable flat hash maps (Rust hashbrown, Go 1.24), ownership-checked iterators, and fast triage.',
      terms: ['SwissTable', 'Go 1.24', 'hashbrown', 'structuredClone', 'triage'],
      slides: [
        {
          id: 'pf-4-2-4-sota',
          title: '2024–2026 Collection Advances & Staff Production Triage',
          subtitle: 'SIMD-probed flat hash maps and ownership rules define modern standard libraries.',
          tag: 'SOTA & Triage',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">2024–2026 SOTA Highlights</p>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>SwissTable Maps</strong></span><span>SIMD 16-slot control-byte probing (Abseil, Rust <code>hashbrown</code>, <strong>Go 1.24</strong>)</span></div>
                  <div className="kv-row"><span><strong>structuredClone</strong></span><span>Standard deep-copy across browsers, Node, Deno, Bun</span></div>
                  <div className="kv-row"><span><strong>SipHash / RapidHash</strong></span><span>Fast HashDoS-resistant randomized hashing by default</span></div>
                  <div className="kv-row"><span><strong>Borrow-checked Iter</strong></span><span>Rust enforces zero iterator invalidation at compile time</span></div>
                </div>
              </div>
              <div className="panel-box">
                <p className="panel-box-title">Production Symptom → Root Cause</p>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Memory stays huge after slice</strong></span><span>Tiny sub-slice pins large backing buffer</span></div>
                  <div className="kv-row"><span><strong>Items mysteriously un-deleted</strong></span><span>Forward index delete skipped shifted item</span></div>
                  <div className="kv-row"><span><strong>Key in list(map) yet get()=None</strong></span><span>Mutated field used in key’s hash</span></div>
                  <div className="kv-row"><span><strong>Config edit affects prod object</strong></span><span>Shallow copy leaked nested reference</span></div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Congratulations on completing Chapters 1–4 of <strong>Programming Fundamentals</strong>! From raw bits and IEEE 754 floats, through UTF-8 and linear-time regex, to call stacks, closures, slices, iterators, and SwissTable hash maps — you now command the exact mental models that separate surface syntax memorizers from Staff-level engineers.
            </p>
          ),
        },
      ],
    },
  ],
};
