import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart } from '@/primitives';

function DeforestationSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between unfused pipeline allocating two intermediate lists in heap and fused single-pass build/foldr loop with zero intermediate lists"
    >
      <defs>
        <marker id="fp02ArrBad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="fp02ArrOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top row: Unfused */}
      <rect x="20" y="16" width="760" height="86" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="40" y="38" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        UNFUSED (3 loops, 2 intermediate heap lists allocated &amp; garbage-collected)
      </text>
      <rect x="40" y="50" width="90" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="85" y="72" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">[1..N]</text>
      <line x1="130" y1="68" x2="162" y2="68" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fp02ArrBad)" />
      <rect x="166" y="50" width="130" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="231" y="72" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--danger)">Temp List A (evens)</text>
      <line x1="296" y1="68" x2="328" y2="68" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fp02ArrBad)" />
      <rect x="332" y="50" width="142" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="403" y="72" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--danger)">Temp List B (doubled)</text>
      <line x1="474" y1="68" x2="506" y2="68" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fp02ArrBad)" />
      <rect x="510" y="50" width="108" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="564" y="72" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">fold (+) 0</text>
      <text x="698" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">O(N) allocs</text>

      {/* Bottom row: Fused */}
      <rect x="20" y="122" width="760" height="86" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="40" y="144" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        FUSED / DEFORESTED (1 tight loop, 0 intermediate lists — pure math rewrite!)
      </text>
      <rect x="40" y="156" width="90" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="85" y="178" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">[1..N]</text>
      <line x1="130" y1="174" x2="178" y2="174" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fp02ArrOk)" />
      <rect x="182" y="152" width="380" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="372" y="178" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        for x: if even(x) then acc += 2 * x
      </text>
      <line x1="562" y1="174" x2="606" y2="174" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fp02ArrOk)" />
      <rect x="610" y="156" width="146" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="683" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">0 Temp Lists (O(1))</text>
    </svg>
  );
}

export const unfoldsAndFusionTopic: Topic = {
  id: 'unfolds-and-fusion',
  number: '2.2',
  title: 'Unfolds (Anamorphisms) & Deforestation / Fusion Laws',
  summary:
    'The exact mirror image of folding builds data from a seed value (unfold), and equational fusion laws eliminate intermediate lists so compositional pipelines run at hand-written loop speed.',
  status: 'ready',
  sections: [
    {
      id: 'sec-fp02-unfolds-fusion',
      number: '2.2.1',
      title: 'Unfolds & Single-Pass Shortcut Fusion',
      depth: 'internals',
      summary:
        'Generate lists/streams with unfoldr, prove map/filter fusion laws, and understand GHC foldr/build and Rust stream fusion.',
      terms: [
        'Unfold (anamorphism)',
        'Hylomorphism',
        'Deforestation',
        'foldr/build fusion',
        'Stream fusion',
      ],
      slides: [
        {
          id: 'fp02-s7-unfold-primer',
          title: 'Fold Collapses Data — Unfold Grows Data from a Seed',
          subtitle: 'Meet the exact dual of fold: turning one small seed state into an entire sequence.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Every generator/producer (range, paginate, Fibonacci, chunks) is an unfold from a tiny state seed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Fold (Catamorphism)</div>
                  <div className="mono" style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                    List&lt;A&gt;  ---&gt;  B
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <strong>Consumes</strong> a list and shrinks it down to one summary value <code className="mono">B</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Unfold (Anamorphism)</div>
                  <div className="mono" style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                    Seed  ---&gt;  List&lt;A&gt;
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <strong>Produces</strong> a list from a seed state using <code className="mono">step(s) -&gt; None | Some(val, nextSeed)</code>.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">Worked Hand Example: range(1, 3) via unfold</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>{`step(n) = if n > 3 then None else Some(n, n + 1)
seed = 1 -> Some(1, 2) -> emits 1
seed = 2 -> Some(2, 3) -> emits 2
seed = 3 -> Some(3, 4) -> emits 3
seed = 4 -> None       -> stops!   Result: [1, 2, 3]`}</pre>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--teal-soft)', borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Hylomorphism = Unfold Followed by Fold</div>
                  <p style={{ margin: 0, fontSize: '0.82rem' }}>
                    Quicksort, mergesort, and evaluating <code className="mono">sum(range(1, N))</code> are all{' '}
                    <strong>hylomorphisms</strong>: grow a structure from a seed, then immediately fold it down. Fusion deletes the
                    middle structure completely!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of real backend engineering: paginating an HTTP API with a cursor token (<code className="mono">next_cursor</code>)
                is literally an <strong>unfold</strong>! The seed is the cursor string; returning <code className="mono">None</code> stops
                pagination cleanly. Pair an unfold with a fold and you get the classic producer-consumer pipeline.
              </p>
            </div>
          ),
        },
        {
          id: 'fp02-s8-deforestation-diagram',
          title: 'Deforestation: Deleting Intermediate "Trees" (Lists)',
          subtitle: 'Philip Wadler named this optimization after eliminating intermediate data structures between pipeline stages.',
          tag: 'Visual Diagram',
          visual: <DeforestationSvg />,
          notes: (
            <div>
              <p>
                Look at the top vs. bottom pipeline. Both compute the exact same number! In the top version, every stage allocates a
                brand-new linked list in the heap only for the very next stage to read it once and throw it away to the garbage collector.
              </p>
              <p>
                In the bottom version, <strong>deforestation</strong> (also called <strong>fusion</strong>) mathematically cancels the
                producer (<code className="mono">build</code>) against the consumer (<code className="mono">foldr</code>), fusing all three
                stages into one tight CPU loop with zero heap allocation.
              </p>
            </div>
          ),
        },
        {
          id: 'fp02-s9-fusion-derivation',
          title: 'Formal Proof: The foldr/build Shortcut Fusion Rule',
          subtitle: 'The single rewrite rule powering GHC Haskell list fusion since 1993.',
          tag: 'Formal Theory',
          visual: (
            <Derivation
              title="Deriving Single-Pass map(g) . map(f) and foldr/build Cancellation"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Abstract list producer (build)',
                  tex: '\\text{build}(g) = g(\\text{Cons},\\, \\text{Nil})',
                  note: 'Here g is a polymorphic list builder that works with ANY replacement constructors (c, n) — not just Cons and Nil.',
                },
                {
                  label: 'The foldr/build Fusion Law',
                  tex: '\\text{foldr}(k,\\, z,\\, \\text{build}(g)) = g(k,\\, z)',
                  note: 'Instead of allocating Cons nodes and immediately tearing them down with foldr(k, z), pass k and z directly into g!',
                },
                {
                  label: 'Map Fusion Corollary (zero temp list)',
                  tex: '\\text{map}(g,\\, \\text{map}(f,\\, xs)) = \\text{map}(g \\circ f,\\, xs)',
                  note: 'Two map passes collapse into one pass applying g(f(x)) to each element x.',
                },
                {
                  label: 'Filter Fusion Corollary',
                  tex: '\\text{filter}(q,\\, \\text{filter}(p,\\, xs)) = \\text{filter}(\\lambda x.\\, p(x) \\land q(x),\\, xs)',
                  note: 'Two filter passes merge into a single predicate check using short-circuit logical AND.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Pause and admire the sheer elegance of step 2: <code className="mono">foldr k z (build g) = g k z</code>.
                How can a compiler be 100% certain that <code className="mono">g</code> never peeks at or duplicates the concrete list?
                <strong>Parametricity!</strong> Because <code className="mono">g</code> must work for <em>any</em> abstract constructor pair{' '}
                <code className="mono">(c, n)</code>, the type system itself proves <code className="mono">g</code> only builds elements via{' '}
                <code className="mono">c</code> and terminates via <code className="mono">n</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'fp02-s10-sota-and-check',
          title: 'Modern SOTA (Stream Fusion, SIMD) & Retrieval Check',
          subtitle: 'How GHC, Rust, Polars, and DuckDB push fusion into vectorized machine code.',
          tag: 'SOTA & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Heap Bytes Allocated: sum . map (*2) . filter even on 1M Int64s"
                defaultScale="log"
                items={[
                  {
                    label: 'Unfused eager pipeline (2 temp arrays)',
                    sublabel: 'filter allocates ~4 MB + map allocates ~4 MB',
                    value: 8388608,
                    displayValue: '8.0 MB',
                    tone: 'danger',
                  },
                  {
                    label: 'Unfused linked list (cons cells)',
                    sublabel: '~32 bytes per node on 64-bit runtime',
                    value: 32000000,
                    displayValue: '32.0 MB',
                    tone: 'danger',
                  },
                  {
                    label: 'Fused loop (GHC vector / Rust Iterator)',
                    sublabel: 'scalar accumulator held in CPU register rax',
                    value: 1,
                    displayValue: '0 B (O(1))',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative heap allocation comparison; log scale keeps 0 B visible at baseline floor."
              />

              <Callout kind="research" title="2024–2026 SOTA: Beyond foldr/build">
                GHC's <code>foldr/build</code> struggles to fuse <code>zip</code> (two inputs at once). <strong>Stream Fusion</strong>{' '}
                (used in Haskell <code>vector</code>, Rust's <code>Iterator</code> state machines, and Scala's <code>strymonas</code>)
                represents sequences as pull-based <code>(State, Step)</code> machines — fusing <code>zip</code>, <code>filter</code>,{' '}
                <code>map</code>, and <code>flatMap</code> into flat vectorized loops.
              </Callout>

              <CheckQuestion
                prompt="Which algebraic law lets a compiler fuse filter(q, filter(p, xs)) into a single pass over xs?"
                options={[
                  { id: 'a', label: 'filter(q, filter(p, xs)) = filter(x => p(x) && q(x), xs)' },
                  { id: 'b', label: 'filter(q, filter(p, xs)) = filter(x => p(x) || q(x), xs)' },
                  { id: 'c', label: 'filter(q, filter(p, xs)) = map(q, filter(p, xs))' },
                  { id: 'd', label: 'filter(q, filter(p, xs)) = unfoldr(p, xs)' },
                ]}
                correctId="a"
                explanation="An element survives both filter(p) and filter(q) if and only if p(x) is true AND q(x) is true. Logical conjunction (with short-circuiting so q(x) only runs when p(x) passes) yields the exact same elements in a single pass."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the subtle detail in <code className="mono">p(x) &amp;&amp; q(x)</code>: short-circuit order preserves semantics
                if <code className="mono">p</code> guards a partial check (like <code className="mono">x != 0 &amp;&amp; 10 / x &gt; 2</code>)!
                That kind of precision is why compiler fusion rules are formally proven before shipping.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
