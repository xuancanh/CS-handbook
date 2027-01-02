import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';
import { AdtLensPrismLab } from './labs/AdtLensPrismLab';

function LensPrismSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between a Lens focusing on exactly 1 field of a product type and a Prism focusing on 0 or 1 branch of a sum type"
    >
      <defs>
        <marker id="fp03OptArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fp03PrArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Lens */}
      <rect x="20" y="18" width="365" height="190" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="202" y="44" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent)">
        Lens&lt;S, A&gt; — Product Field (Always 1)
      </text>

      <rect x="44" y="68" width="128" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="108" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Whole S (Record)</text>
      <rect x="58" y="102" width="100" height="22" rx="4" fill="var(--bg-subtle)" />
      <text x="108" y="117" textAnchor="middle" fontSize="10" fill="var(--text-muted)">name: String</text>
      <rect x="58" y="130" width="100" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="108" y="145" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">city: String</text>

      <line x1="172" y1="141" x2="244" y2="122" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fp03OptArr)" />
      <text x="208" y="118" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--accent)">get / set</text>

      <rect x="248" y="92" width="112" height="50" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="304" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Part A</text>
      <text x="304" y="131" textAnchor="middle" fontSize="10" fill="var(--text-muted)">guaranteed present</text>

      <text x="202" y="188" textAnchor="middle" fontSize="10.8" fill="var(--text-muted)">
        get : S -&gt; A     |     set : (A, S) -&gt; S
      </text>

      {/* Right: Prism */}
      <rect x="415" y="18" width="365" height="190" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="597" y="44" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--purple)">
        Prism&lt;S, A&gt; — Sum Branch (0 or 1)
      </text>

      <rect x="439" y="68" width="128" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="503" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Whole S (Enum)</text>
      <rect x="453" y="102" width="100" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="503" y="117" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">Card(last4)</text>
      <rect x="453" y="130" width="100" height="22" rx="4" fill="var(--bg-subtle)" />
      <text x="503" y="145" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Cash (miss)</text>

      <line x1="567" y1="113" x2="639" y2="113" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#fp03PrArr)" />
      <text x="603" y="103" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--purple)">preview?</text>

      <rect x="643" y="92" width="112" height="50" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="699" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Option&lt;A&gt;</text>
      <text x="699" y="131" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Some(a) or None</text>

      <text x="597" y="188" textAnchor="middle" fontSize="10.8" fill="var(--text-muted)">
        preview : S -&gt; Option&lt;A&gt;   |   review : A -&gt; S
      </text>
    </svg>
  );
}

export const opticsLensesPrismsTopic: Topic = {
  id: 'optics-lenses-prisms',
  number: '3.2',
  title: 'Optics: Lenses, Prisms & Composable Immutable Updates',
  summary:
    'Solve the deeply nested immutable record update problem cleanly by turning field getters/setters (Lenses) and sum-type branch matchers (Prisms) into first-class composable values.',
  status: 'ready',
  sections: [
    {
      id: 'sec-fp03-optics',
      number: '3.2.1',
      title: 'Lenses, Prisms & Algebraic Laws',
      depth: 'mechanism',
      summary:
        'Compose getters, setters, and optional branch matches without pyramids of object spread syntax.',
      terms: ['Optic', 'Lens', 'Prism', 'Affine traversal', 'Lens laws', 'Profunctor optics'],
      slides: [
        {
          id: 'fp03-s6-optics-motivation',
          title: 'The Nested Immutable Update Pain — and Why Optics Exist',
          subtitle: 'Updating one field 4 levels deep without mutation gets ugly fast.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Optics package reading and immutable updating into a single reusable value that composes cleanly with (∘).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Without Optics (Spread Pyramid)</div>
                <pre className="mono" style={{ margin: 0, fontSize: '0.78rem', lineHeight: 1.5, overflowX: 'auto' }}>{`const next = {
  ...order,
  customer: {
    ...order.customer,
    address: {
      ...order.customer.address,
      city: 'Zurich'
    }
  }
};`}</pre>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>With Composed Lenses (One Readable Line)</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>{`const orderCity = customerLens ∘ addressLens ∘ cityLens;
const next = set(orderCity, 'Zurich', order);
const cur  = view(orderCity, order);`}</pre>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Everyone who has written Redux reducers or immutable React state updates knows the pain on top! A <strong>Lens</strong>{' '}
                is simply a first-class, immutable pair of <code className="mono">(get, set)</code> that composes cleanly with ordinary
                function composition.
              </p>
            </div>
          ),
        },
        {
          id: 'fp03-s7-lens-prism-svg',
          title: 'Lens (Product) vs. Prism (Sum): Duals of Each Other',
          subtitle: 'One focuses into a guaranteed struct field; the other matches an optional enum variant.',
          tag: 'Visual Diagram',
          visual: <LensPrismSvg />,
          notes: (
            <div>
              <p>
                Look how cleanly Optics mirror Section 3.1:
              </p>
              <ul>
                <li><strong>Lens</strong> = optic for <strong>Product types</strong> (records/structs). Field <code className="mono">A</code> is guaranteed to exist inside <code className="mono">S</code>.</li>
                <li><strong>Prism</strong> = optic for <strong>Sum types</strong> (enums/tagged unions). Branch <code className="mono">A</code> might NOT match the current value of <code className="mono">S</code>, so <code className="mono">preview</code> returns <code className="mono">Option&lt;A&gt;</code>, while <code className="mono">review</code> wraps an <code className="mono">A</code> back into <code className="mono">S</code>.</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'fp03-s8-lens-laws',
          title: 'The Three Well-Behaved Lens Laws',
          subtitle: 'A Lens is only trustworthy when get and set stay strictly consistent.',
          tag: 'Formal Theory',
          visual: (
            <Derivation
              title="The 3 Lens Laws (for whole s : S, part a, b : A)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Get-Put (put back what you got)',
                  tex: '\\text{set}(\\text{get}(s),\\, s) = s',
                  note: 'Reading a field and writing that exact value back must leave the outer structure s completely unchanged.',
                },
                {
                  label: '2. Put-Get (you get back what you put)',
                  tex: '\\text{get}(\\text{set}(a,\\, s)) = a',
                  note: 'After storing a into s, immediately reading it back must yield a (no silent truncation or dropped writes).',
                },
                {
                  label: '3. Put-Put (last write wins)',
                  tex: '\\text{set}(b,\\, \\text{set}(a,\\, s)) = \\text{set}(b,\\, s)',
                  note: 'Setting a and then overwriting with b equals setting b directly (no hidden counters or history appended).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                These three laws catch subtle bugs automatically during property-based testing (QuickCheck / Hypothesis). For instance,
                a "lens" that appends to a log or clamps out-of-range numbers violates Put-Get or Put-Put!
              </p>
              <p>
                Bonus fact: in Haskell's <code className="mono">lens</code> and <code className="mono">optics</code> libraries,
                <strong>van Laarhoven</strong> and <strong>profunctor</strong> encodings let Lenses, Prisms, and Traversals all compose
                using ordinary function composition (<code className="mono">.</code>)!
              </p>
            </div>
          ),
        },
        {
          id: 'fp03-s9-interactive-lab',
          title: 'Interactive Lab: Compose Lens ∘ Lens ∘ Prism ∘ Lens Live',
          subtitle: 'Toggle between Card and Cash variants and watch immutable snapshots stay safely isolated.',
          tag: 'Interactive Lab',
          visual: <AdtLensPrismLab />,
          notes: (
            <div>
              <p>
                Try clicking <strong>set next city</strong> while <strong>Card</strong> is active: notice the left snapshot stays{' '}
                <code className="mono">"London"</code> forever while the right snapshot updates cleanly. Now click{' '}
                <strong>Switch Payment: Card -&gt; Cash</strong> and try <strong>preview</strong> or <strong>set next city</strong>:
                because the <code className="mono">_Card</code> Prism misses, the operation returns <code className="mono">None</code> /
                no-op with zero null-pointer exceptions!
              </p>
            </div>
          ),
        },
        {
          id: 'fp03-s10-check-and-callout',
          title: 'Retrieval Check & Modern Optics Landscape',
          subtitle: 'Which optic fits a JSON API payload with optional nested arrays?',
          tag: 'Check & SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CheckQuestion
                prompt="You compose a Lens focusing on order.payment (always present) with a Prism matching Payment::Card (may be Cash instead). What does reading through the composed optic return?"
                options={[
                  { id: 'a', label: 'A guaranteed value (it throws a runtime error on Cash)' },
                  { id: 'b', label: 'Option<Card> — Some when Card matches, None when Cash' },
                  { id: 'c', label: 'A pair (Payment, Card) always containing both variants' },
                  { id: 'd', label: 'A boolean indicating whether the order was paid' },
                ]}
                correctId="b"
                explanation="Composing a Lens (always 1 target) with a Prism (0 or 1 target) produces an Affine Traversal (Optional), which focuses on 0 or 1 element — returning Option<Card> on read and acting as a safe no-op on update when the variant does not match."
              />

              <Callout kind="production" title="Where Optics Live in Everyday Production Code">
                You see optics in <strong>jq</strong> (JSON path pipelines), <strong>fp-ts / monocle-ts</strong> (TypeScript),{' '}
                <strong>Monocle / Quicklens</strong> (Scala), <strong>optics / lens</strong> (Haskell), and <strong>Immer</strong>{' '}
                (which simulates scoped lenses via JS Proxies to preserve structural sharing under ergonomic imperative syntax).
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the optics hierarchy forms a diamond: an <strong>Iso</strong> (lossless 1-to-1) is both a Lens and a
                Prism; a <strong>Lens</strong> and a <strong>Prism</strong> both compose down to an <strong>Affine Traversal</strong> (0 or 1);
                and adding list focus turns it into a full <strong>Traversal</strong> (0..N elements).
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
