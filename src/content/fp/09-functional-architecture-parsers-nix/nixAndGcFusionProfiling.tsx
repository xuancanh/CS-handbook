import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';

function NixStoreDagSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Nix immutable build DAG hashing source, compiler, and flags into content-addressed store paths with atomic symlink switch for instant rollback"
    >
      <rect x="20" y="24" width="165" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="102" y="51" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">src/ (sha256)</text>

      <rect x="20" y="82" width="165" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="102" y="109" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">gcc-14 (store path)</text>

      <rect x="20" y="140" width="165" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="102" y="167" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--warn)">flags: -O2 -&gt; -O3</text>

      <line x1="185" y1="47" x2="262" y2="95" stroke="var(--text-faint)" strokeWidth="1.5" />
      <line x1="185" y1="105" x2="262" y2="105" stroke="var(--text-faint)" strokeWidth="1.5" />
      <line x1="185" y1="163" x2="262" y2="115" stroke="var(--warn)" strokeWidth="1.8" />

      <rect x="266" y="64" width="230" height="82" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.8" />
      <text x="381" y="92" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">Pure Sandboxed Builder</text>
      <text x="381" y="113" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">no network, no /usr/lib leaks</text>
      <text x="381" y="131" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--purple)">hash(inputs) -&gt; output path</text>

      <line x1="496" y1="105" x2="544" y2="75" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="496" y1="105" x2="544" y2="138" stroke="var(--accent)" strokeWidth="1.8" />

      <rect x="548" y="38" width="232" height="54" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="664" y="61" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">/nix/store/a1b2-app (-O2)</text>
      <text x="664" y="79" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">old version kept for rollback</text>

      <rect x="548" y="112" width="232" height="54" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="664" y="135" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">/nix/store/9f8e-app (-O3)</text>
      <text x="664" y="153" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">atomic symlink flips live!</text>
    </svg>
  );
}

export const nixAndGcFusionProfilingTopic: Topic = {
  id: 'nix-and-gc-fusion-profiling',
  number: '9.2',
  title: 'Immutable Builds (Nix) & GC / Fusion Profiling',
  summary:
    'Treat software builds as pure functions over cryptographic hashes with Nix, eliminate intermediate list allocations through deforestation and stream fusion, and triage heap leaks with modern profiling and Perceus FBIP.',
  status: 'ready',
  sections: [
    {
      id: 'sec-9-2-1-nix-builds',
      number: '9.2.1',
      title: 'Content-Addressed Immutable Builds: Nix',
      depth: 'mechanism',
      summary:
        'See how treating a build as a pure function into /nix/store/<hash>-name eliminates "works on my machine", enables atomic rollbacks, and powers reproducible CI caches.',
      terms: ['Nix', 'derivation', '/nix/store', 'input-addressed', 'content-addressed', 'closure'],
      slides: [
        {
          id: 's-9-2-1-motivation',
          title: 'Builds as Pure Functions: Nix Vocabulary Primer',
          subtitle: 'If packages mutate /usr/lib in place, two apps cannot safely depend on different versions.',
          fragments: 2,
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">The Imperative Build Drift Problem</div>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Traditional installers mutate shared directories like <code>/usr/lib</code> or global caches. A
                    build succeeds on your laptop purely because an old library happened to sit on disk — and fails on
                    CI or rolls back half-broken.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Concepts</div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.6 }}>
                      <li><strong>Derivation (<code>.drv</code>):</strong> pure build recipe listing exact inputs, scripts, and outputs.</li>
                      <li><strong>Store Path:</strong> immutable directory <code>/nix/store/&lt;hash&gt;-name</code>; multiple versions coexist peacefully.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Input vs. Content-Addressed</div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.6 }}>
                      <li><strong>Input-addressed (classic):</strong> hash comes from build inputs.</li>
                      <li><strong>Content-addressed (CA-derivations):</strong> hash comes from output bytes — skips downstream rebuilds when a comment changes!</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Nix is literally <strong>functional programming applied to DevOps and build engineering</strong>: every
              dependency is an explicit parameter, builds execute in an isolated sandbox with no network, and outputs
              are immutable values in the store.
            </p>
          ),
        },
        {
          id: 's-9-2-1-diagram',
          title: 'Visualizing the Nix Store DAG & Atomic Symlink Rollback',
          subtitle: 'Old and new versions live side-by-side forever until garbage-collected.',
          visual: <NixStoreDagSvg />,
          notes: (
            <p>
              Switching to a new deployment (or rolling back a broken one) is a single <strong>atomic symlink swap</strong>.
              And because every store path is cryptographically determined by its inputs, CI binary caches let
              developers download prebuilt artifacts securely instead of compiling from scratch!
            </p>
          ),
        },
        {
          id: 's-9-2-1-flake',
          title: 'Reading a Minimal Nix Flake Expression',
          subtitle: 'Lockfiles pin exact source revisions just like Cargo.lock or package-lock.json.',
          visual: (
            <CodeWalkthrough
              title="Minimal Nix Flake (Reproducible Dev + Build)"
              filename="flake.nix"
              language="bash"
              code={`{
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-24.11";

  outputs = { self, nixpkgs }:
    let pkgs = nixpkgs.legacyPackages.x86_64-linux;
    in {
      packages.x86_64-linux.default = pkgs.hello;
      devShells.x86_64-linux.default = pkgs.mkShell {
        packages = [ pkgs.rustc pkgs.cargo ];
      };
    };
}`}
              steps={[
                {
                  title: 'Explicit pinned inputs',
                  lines: [2, 2],
                  explanation: 'flake.lock pins the exact Git commit hash so every engineer and CI runner gets identical compilers.',
                },
                {
                  title: 'Outputs is a pure function',
                  lines: [4, 10],
                  explanation: 'Maps inputs directly to reproducible packages and isolated dev shells.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              A <strong>closure</strong> of a package is the transitive set of all <code>/nix/store</code> paths it
              references. Copying that closure produces a minimal, bit-for-bit reproducible Docker/OCI image without
              dragging along bloated base layers!
            </p>
          ),
        },
        {
          id: 's-9-2-1-check',
          title: 'Quick Check: Content-Addressed Advantage',
          subtitle: 'Identify the unique speedup of CA-derivations over classic input-addressed Nix.',
          visual: (
            <CheckQuestion
              prompt="You edit a comment in a C library so the compiler emits the EXACT SAME binary bytes as before. What does a content-addressed (CA) Nix build avoid?"
              options={[
                { id: 'a', label: 'Hashing the source file', detail: 'Sources are still hashed to detect edits.' },
                { id: 'b', label: 'Rebuilding every downstream package that depends on that library', detail: 'Since output hash is unchanged, downstream inputs stay identical!' },
                { id: 'c', label: 'Running the sandboxed compiler once', detail: 'It still rebuilds the library once to verify identical output.' },
                { id: 'd', label: 'Using /nix/store completely', detail: 'CA builds still store outputs immutably in /nix/store.' },
              ]}
              correctId="b"
              explanation="Classic input-addressed builds cascade rebuilds whenever any input hash changes. CA-derivations hash the resulting output bytes — so identical binaries early-cutoff the entire downstream build DAG!"
            />
          ),
          notes: (
            <p>
              Bazel calls this same optimization <strong>early cutoff</strong>: stop propagating invalidation the
              moment a build step produces identical output bytes.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-9-2-2-gc-fusion',
      number: '9.2.2',
      title: 'GC Allocation, Stream Fusion & Space-Leak Profiling',
      depth: 'internals',
      summary:
        'Eliminate intermediate list garbage via deforestation/fusion, derive a fused loop by hand, compare heap allocation rates, and learn Staff profiling triage (GHC RTS, foldl\' strictness, Perceus FBIP).',
      terms: ['deforestation', 'stream fusion', 'nursery GC', 'space leak', 'foldl\'', 'Perceus FBIP'],
      slides: [
        {
          id: 's-9-2-2-derivation',
          title: 'Stream Fusion: Turning 3 Intermediate Lists Into 1 Tight Loop',
          subtitle: 'Every variable defined inline: xs = input list, p = predicate, f = transform, acc = running sum.',
          visual: (
            <Derivation
              title="Deforestation / Fusion of sum . map (+1) . filter even"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Naive Pipeline (3 passes, 2 intermediate lists)',
                  tex: '\\text{sum}\\big(\\text{map}(+1,\\; \\text{filter}(\\text{even},\\; xs))\\big)',
                  note: 'Allocates a fresh filtered list, then allocates a fresh mapped list, then sums and discards both into the minor GC nursery.',
                },
                {
                  label: '2. Rewrite into foldr (producer-consumer form)',
                  tex: '\\text{foldr}\\big(\\lambda x\\,\\text{acc}.\\; \\text{if } \\text{even}(x) \\text{ then } (x+1) + \\text{acc} \\text{ else } \\text{acc},\\; 0,\\; xs\\big)',
                  note: 'Compiler rewrite rules (e.g., GHC foldr/build fusion or Rust Iterator adapters) inline filter and map directly into the consumer step.',
                },
                {
                  label: '3. Strict Loop (0 heap allocations!)',
                  tex: '\\text{while } x \\in xs:\\; \\text{if } x \\bmod 2 = 0:\\; \\text{acc} \\leftarrow \\text{acc} + x + 1',
                  note: 'Zero cons cells allocated on the heap; runs straight in CPU registers with L1 prefetching!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              High-level functional pipelines look declarative, yet with <strong>deforestation / stream fusion</strong>{' '}
              (GHC <code>RULES</code>, Rust zero-cost <code>Iterator</code>, Scala/JVM JIT escape analysis), they
              compile down to the exact same tight register loop a C programmer writes by hand!
            </p>
          ),
        },
        {
          id: 's-9-2-2-metrics',
          title: 'Heap Allocation Profile: Naive Lists vs. Fused Strict Loop',
          subtitle: 'Illustrative bytes allocated when summing 1,000,000 boxed 64-bit integers.',
          visual: (
            <MetricChart
              title="Heap Bytes Allocated per 1M-Element Pipeline (lower = less GC pressure)"
              defaultScale="log"
              items={[
                { label: 'Fused Strict Unboxed Loop', sublabel: 'Runs in CPU registers', value: 0.1, displayValue: '~0 B (register only)', tone: 'ok' },
                { label: 'Rust Iterator / GHC Fused Stream', sublabel: 'Single pass, minimal frame', value: 1, displayValue: '<1 KB', tone: 'teal' },
                { label: 'Lazy foldl (THUNK LEAK!)', sublabel: '1M nested (+) thunks before eval', value: 64000, displayValue: '~64 MB + stack risk!', tone: 'danger' },
                { label: 'Unfused Boxed Linked Lists (2 intermediates)', sublabel: 'Cons cells + boxed Ints', value: 48000, displayValue: '~48 MB nursery churn', tone: 'warn' },
              ]}
              footnote="Illustrative allocation figures on 64-bit runtimes (typical 24–32 B per cons cell + thunk/box overhead)."
            />
          ),
          notes: (
            <p>
              Generational nursery GCs (GHC, JVM, OCaml) are remarkably fast at reclaiming dead short-lived boxes —
              what <em>really</em> kills latency is <strong>surviving thunks</strong> (like lazy <code>foldl</code>)
              that get promoted into the old generation and cause multi-hundred-millisecond major GC pauses!
            </p>
          ),
        },
        {
          id: 's-9-2-2-triage',
          title: 'Staff Profiling Triage & 2024–2026 Perceus FBIP',
          subtitle: 'How to diagnose real FP memory regressions in minutes.',
          visual: (
            <div style={{ display: 'grid', gap: 10 }}>
              <Callout kind="production" title="First-Line Profilers">
                <strong>GHC (Haskell):</strong> run with <code>+RTS -s</code> (check GC % and allocation rate MB/s) and{' '}
                <code>+RTS -hc</code> / <code>eventlog2html</code> for live heap residency curves.{' '}
                <strong>OCaml 5:</strong> use <code>statmemprof</code> allocation sampling. Always replace lazy{' '}
                <code>foldl</code> with strict <code>foldl&apos;</code>!
              </Callout>
              <Callout kind="research" title="2024–2026 SOTA: Perceus & Functional-But-In-Place (FBIP)">
                Languages like <strong>Koka</strong> and <strong>Lean 4</strong> use compile-time reference counting
                (Perceus) to reuse immutable constructors <em>in place</em> whenever their refcount is 1 — achieving
                zero-GC, predictable C-like memory performance while staying 100% pure!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Congratulations on completing Chapters 6–9 of Functional Programming! You now have the full vertical stack:
              from Monads and Transformers, through persistent Okasaki structures and Zippers, to fiber-safe Effect
              runtimes, backpressured FS2 streams, zero-copy parsers, Elm/TEA UIs, Nix builds, and GC fusion profiling.
            </p>
          ),
        },
        {
          id: 's-9-2-2-check',
          title: 'Quick Check: Why foldl Leaks Space in Lazy Languages',
          subtitle: 'Identify the exact root cause of the infamous thunk buildup.',
          visual: (
            <CheckQuestion
              prompt="Why does running lazy `foldl (+) 0 [1..10000000]` spike memory and crash with stack overflow in Haskell, while strict `foldl'` runs in constant O(1) space?"
              options={[
                { id: 'a', label: 'foldl uses recursion whereas foldl\' uses a hash table', detail: 'Both are tail-recursive list folds.' },
                { id: 'b', label: 'foldl copies the entire input list on every step', detail: 'Neither copies the input list.' },
                { id: 'c', label: 'Lazy foldl builds a chain of 10M unevaluated (+) thunks in the accumulator instead of reducing them immediately', detail: 'foldl\' forces the accumulator at each step!' },
                { id: 'd', label: 'foldl disables stream fusion permanently', detail: 'The leak occurs even without intermediate lists.' },
              ]}
              correctId="c"
              explanation="Lazy foldl constructs (((0+1)+2)+...+10M) as 10 million deferred heap thunks, only forcing them at the very end. Strict foldl' forces the accumulator on every element, keeping memory usage constant at O(1)."
            />
          ),
          notes: (
            <p>
              Rule of thumb for lazy FP code reviews: suspect any accumulator that is not forced strictly (bang
              pattern <code>!acc</code> or <code>seq</code>) on every loop iteration.
            </p>
          ),
        },
      ],
    },
  ],
};
