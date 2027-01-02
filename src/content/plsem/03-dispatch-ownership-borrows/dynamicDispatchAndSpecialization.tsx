import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';

function StaticVsDynamicDispatchSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Static Monomorphization compiling separate direct calls versus Dynamic Dispatch using a virtual method table (vtable) indirect call"
    >
      <defs>
        <marker id="disp-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="disp-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Static Monomorphization */}
      <rect x="12" y="10" width="388" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        A. Static Dispatch (Monomorphization · AOT)
      </text>
      <text x="28" y="48" fontSize="9.8" fill="var(--text-muted)">
        Ahead-Of-Time (AOT) compiler stamps N concrete copies in IR
      </text>

      <rect x="28" y="64" width="134" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="95" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        render::&lt;Circle&gt;
      </text>
      <text x="95" y="99" textAnchor="middle" fontSize="9.2" fill="var(--ok)">
        Direct call / inlined!
      </text>

      <rect x="28" y="118" width="134" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="95" y="137" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        render::&lt;Rect&gt;
      </text>
      <text x="95" y="153" textAnchor="middle" fontSize="9.2" fill="var(--ok)">
        Direct call / inlined!
      </text>

      <line x1="162" y1="86" x2="218" y2="86" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#disp-arr-ok)" />
      <line x1="162" y1="140" x2="218" y2="140" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#disp-arr-ok)" />

      <rect x="224" y="64" width="160" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="304" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Circle::area
      </text>
      <text x="304" y="99" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Zero indirection
      </text>

      <rect x="224" y="118" width="160" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="304" y="137" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Rect::area
      </text>
      <text x="304" y="153" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Zero indirection
      </text>

      <rect x="28" y="174" width="356" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="206" y="190" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Trade-off: Binary code bloat (O(types × fns)) + slower compile
      </text>
      <text x="206" y="203" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Requires concrete type known statically; no heterogeneous Vec&lt;T&gt;
      </text>

      {/* Right: Dynamic Dispatch */}
      <rect x="420" y="10" width="388" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        B. Dynamic Dispatch (vtable · Runtime Polymorphism)
      </text>
      <text x="436" y="48" fontSize="9.8" fill="var(--text-muted)">
        Single Intermediate Representation (IR) body loads target via vtable
      </text>

      <rect x="436" y="72" width="136" height="78" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="504" y="93" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        render(&amp;dyn Draw)
      </text>
      <text x="504" y="112" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        call [vtable + 24]
      </text>
      <text x="504" y="131" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1 compiled copy
      </text>

      <line x1="572" y1="111" x2="620" y2="111" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#disp-arr-acc)" />

      <rect x="626" y="64" width="166" height="98" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="709" y="82" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Virtual Method Table (vtable)
      </text>
      <rect x="636" y="90" width="146" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="709" y="104" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [+0..16] drop / size / align
      </text>
      <rect x="636" y="114" width="146" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="709" y="128" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        [+24] &amp;Circle::area
      </text>
      <rect x="636" y="138" width="146" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="709" y="151" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [+32] &amp;Circle::draw
      </text>

      <rect x="436" y="174" width="356" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="614" y="190" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Trade-off: Indirect call blocks inlining + stresses CPU BTB
      </text>
      <text x="614" y="203" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Central Processing Unit (CPU) Branch Target Buffer (BTB) predicts target
      </text>
    </svg>
  );
}

function FatPointerVsVptrSvg() {
  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Memory layout comparison between C++ embedded virtual pointer (vptr) inside the object versus Rust dyn Trait 16-byte fat pointer"
    >
      <defs>
        <marker id="abi-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="abi-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: C++ Embedded vptr */}
      <rect x="12" y="10" width="388" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.8" fontWeight="700" fill="var(--purple)">
        A. C++ / Java Object-Embedded Virtual Pointer (vptr)
      </text>
      <text x="28" y="48" fontSize="9.8" fill="var(--text-muted)">
        Thin pointer (8 B on 64-bit); hidden vptr baked into every object
      </text>

      {/* C++ thin pointer */}
      <rect x="28" y="72" width="110" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="83" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shape* p
      </text>
      <text x="83" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        8 B thin ptr
      </text>

      <line x1="138" y1="94" x2="178" y2="94" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#abi-arr-purple)" />

      {/* C++ object */}
      <rect x="184" y="64" width="198" height="86" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="283" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Circle Object (24 B)
      </text>
      <rect x="194" y="87" width="178" height="20" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="283" y="101" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        [+0] vptr → Circle_vtable
      </text>
      <rect x="194" y="111" width="178" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="283" y="130" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [+8] radius: f64 (data)
      </text>

      {/* C++ vtable */}
      <rect x="184" y="164" width="198" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="283" y="182" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Circle_vtable (static .rodata)
      </text>
      <text x="283" y="198" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [TypeInfo | ~Circle | area]
      </text>
      <text x="283" y="214" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        2-hop load: *( *(p) + slot )
      </text>

      {/* Right: Rust Fat Pointer */}
      <rect x="420" y="10" width="388" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        B. Rust &amp;dyn Trait Fat Pointer (16 B Reference)
      </text>
      <text x="436" y="48" fontSize="9.8" fill="var(--text-muted)">
        Application Binary Interface (ABI) splits data_ptr and vtable_ptr
      </text>

      {/* Rust fat pointer */}
      <rect x="436" y="68" width="142" height="78" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="507" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &amp;dyn Draw (16 B)
      </text>
      <rect x="444" y="92" width="126" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="507" y="107" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        data_ptr (8 B)
      </text>
      <rect x="444" y="118" width="126" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="507" y="133" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        vtable_ptr (8 B)
      </text>

      <line x1="578" y1="103" x2="622" y2="94" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#abi-arr-acc)" />
      <line x1="578" y1="129" x2="622" y2="176" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#abi-arr-acc)" />

      {/* Rust concrete data */}
      <rect x="628" y="66" width="164" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="710" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Circle &#123; radius: f64 &#125;
      </text>
      <text x="710" y="101" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        8 B ONLY — Zero vptr!
      </text>
      <text x="710" y="116" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        No overhead for static calls
      </text>

      {/* Rust vtable */}
      <rect x="628" y="140" width="164" height="84" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="710" y="158" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        &lt;Circle as Draw&gt;::vtable
      </text>
      <text x="710" y="175" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        drop | size:8 | align:8
      </text>
      <text x="710" y="191" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        area: &amp;Circle::area
      </text>
      <text x="710" y="210" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        Enables post-hoc trait impls!
      </text>
    </svg>
  );
}

function MultipleDispatchLatticeSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Single Dispatch using only the receiver object versus Julia Multiple Dispatch resolving across the tuple of all argument runtime types"
    >
      <defs>
        <marker id="md-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="md-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Single Dispatch */}
      <rect x="12" y="10" width="356" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.6" fontWeight="700" fill="var(--text)">
        A. Single Dispatch (Object-Oriented Programming, OOP)
      </text>
      <text x="28" y="48" fontSize="9.6" fill="var(--text-muted)">
        Call x.collide(y) dispatches ONLY on runtime type of x
      </text>

      <rect x="28" y="66" width="324" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="190" y="85" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x.collide(y)  →  x.vtable.collide(x, y)
      </text>
      <text x="190" y="101" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        y’s dynamic type is erased/static unless double-dispatched
      </text>

      <rect x="28" y="124" width="324" height="82" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="190" y="143" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Visitor Pattern Workaround (Double Dispatch)
      </text>
      <text x="190" y="160" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1) x.collide(y) dispatches on x → calls y.hit_by_X(x)
      </text>
      <text x="190" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2) y.hit_by_X(x) dispatches on y → 2 vtable hops!
      </text>
      <text x="190" y="194" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Breaks extensibility when adding new subclasses
      </text>

      {/* Right: Julia Multiple Dispatch */}
      <rect x="384" y="10" width="424" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="400" y="32" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        B. Multiple Dispatch (Julia JIT · Tuple Specificity)
      </text>
      <text x="400" y="48" fontSize="9.6" fill="var(--text-muted)">
        Just-In-Time (JIT) compiler resolves Tuple&#123;typeof(x), typeof(y)&#125;
      </text>

      {/* Top general method */}
      <rect x="516" y="62" width="160" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="596" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        f(::Number, ::Number)
      </text>

      {/* Two incomparable specializations */}
      <line x1="560" y1="94" x2="486" y2="118" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#md-arr-acc)" />
      <line x1="632" y1="94" x2="706" y2="118" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#md-arr-acc)" />

      <rect x="402" y="120" width="168" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="486" y="140" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        f(::Int64, ::Number)
      </text>

      <rect x="622" y="120" width="168" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="706" y="140" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        f(::Number, ::Int64)
      </text>

      {/* Ambiguity call */}
      <line x1="486" y1="152" x2="544" y2="174" stroke="var(--warn)" strokeWidth="1.5" markerEnd="url(#md-arr-warn)" />
      <line x1="706" y1="152" x2="648" y2="174" stroke="var(--warn)" strokeWidth="1.5" markerEnd="url(#md-arr-warn)" />

      <rect x="434" y="176" width="324" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="596" y="191" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        f(1, 2) → MethodError: ambiguous!
      </text>
      <text x="596" y="204" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Fix: define tie-breaker f(::Int64, ::Int64) (strictly more specific)
      </text>
    </svg>
  );
}

export const dynamicDispatchAndSpecializationTopic: Topic = {
  id: 'dynamic-dispatch-and-specialization',
  number: '7.1',
  title: 'Dynamic Dispatch, Fat Pointers & Multiple Dispatch',
  summary:
    'How compilers trade code size for indirection across static monomorphization, C++ vptr vs. Rust dyn Trait fat pointers, object safety rules, and Julia’s JIT multiple dispatch + Polymorphic Inline Caches (PIC).',
  status: 'ready',
  sections: [
    {
      id: 'static-vs-dynamic-dispatch-sec',
      number: '7.1.1',
      title: 'Static Monomorphization vs. Dynamic Dispatch (vtable & Fat Pointers)',
      depth: 'concept',
      summary:
        'Resolving polymorphic method calls at compile time (monomorphization) versus runtime via Virtual Method Tables (vtable), comparing C++ embedded vptr objects against Rust dyn Trait fat pointers.',
      prerequisites: ['Parametric & existential polymorphism (Chapters 4–5)', 'Basic stack/heap pointer layout'],
      terms: [
        'Monomorphization',
        'Virtual Method Table (vtable)',
        'Fat Pointer (dyn Trait)',
        'Virtual Pointer (vptr)',
        'Object Safety (dyn-compatibility)',
      ],
      slides: [
        {
          id: 'static-vs-dynamic-dispatch',
          title: 'Static Monomorphization vs. Dynamic Dispatch (vtable)',
          subtitle: 'Every polymorphic call chooses between Ahead-Of-Time (AOT) specialization and runtime indirect branching',
          tag: 'Concept · Polymorphic Dispatch',
          fragments: 2,
          takeaway:
            'Static monomorphization trades binary size and compile time for zero-cost direct calls and inlining; dynamic dispatch shares one compiled body via a vtable indirect jump.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Start Here · Vocabulary Primer (Finding Code at Runtime)
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  When one function works for many types (<code>area(shape)</code>), the compiler chooses between two
                  execution layouts: <strong>Monomorphization</strong> (<strong>Ahead-Of-Time, AOT</strong> stamping of
                  one specialized machine-code copy per concrete type) or a{' '}
                  <strong>Virtual Method Table (vtable)</strong> (one shared table of function pointers indexed at
                  runtime). In hardware, the CPU’s <strong>Branch Target Buffer (BTB)</strong> tries to predict where
                  indirect jumps land—mispredictions stall the pipeline by ~14–20 cycles!
                </p>
              </div>
              <StaticVsDynamicDispatchSvg />

              <Fragment index={1}>
                <Callout kind="invariant" title="Monomorphization Cost vs. Heterogeneous Collections">
                  Ahead-Of-Time (AOT) monomorphization stamps a distinct machine-code specialization per concrete type
                  in Intermediate Representation (IR), unlocking constant propagation and inlining—but cannot store mixed
                  concrete types inside a single contiguous <code>Vec&lt;T&gt;</code> because every element must share one
                  static size.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Why Indirect Calls Matter on Modern CPUs">
                  A Virtual Method Table (<code>vtable</code>) call performs a dependent pointer load plus an indirect branch
                  (<code>call [rax + offset]</code>). On modern Central Processing Units (CPUs), if a loop mixes types
                  unpredictably, the Branch Target Buffer (BTB) mispredicts (~14–20 cycles), and the static optimizer cannot
                  inline across the unknown callee boundary.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 4, we saw <strong>parametric polymorphism</strong> (<code>fn id&lt;T&gt;(x: T) -&gt; T</code>)
                and <strong>subtype polymorphism</strong> (<code>Circle &lt;: Shape</code>) at the type-checking level. Once
                the type checker accepts a program, the compiler must decide <em>how machine code locates the concrete
                implementation</em> at a call site:
              </p>
              <ul>
                <li>
                  <strong>Static Dispatch (Monomorphization):</strong> Used by Rust generics (<code>impl Trait</code>), C++
                  templates, and MLton. The compiler substitutes each concrete type argument and emits specialized machine
                  code. Zero runtime overhead, full inlining, but increases instruction-cache (I-cache) footprint.
                </li>
                <li>
                  <strong>Dynamic Dispatch (<code>vtable</code>):</strong> Used by Object-Oriented Programming (OOP)
                  virtual methods in C++/Java and Rust trait objects (<code>&amp;dyn Trait</code>). The caller compiles once
                  against an abstract function-pointer table and resolves the target address at runtime.
                </li>
              </ul>
            </>
          ),
          terms: ['Monomorphization', 'Virtual Method Table (vtable)', 'Branch Target Buffer (BTB)'],
          references: [
            {
              label: 'On Understanding Types, Data Abstraction, and Polymorphism',
              authors: 'Cardelli, L. & Wegner, P.',
              venue: 'ACM Computing Surveys, 17(4), pp. 471–523',
              year: 1985,
            },
            {
              label: 'The Direct Cost of Virtual Function Calls in C++',
              authors: 'Driesen, K. & Hölzle, U.',
              venue: 'ACM OOPSLA, pp. 306–323',
              year: 1996,
            },
          ],
        },
        {
          id: 'vtable-abi-and-fat-pointers',
          title: 'ABI Layouts: C++ Embedded vptr vs. Rust dyn Trait Fat Pointers',
          subtitle: 'Storing the vtable pointer in the reference instead of the object decouples data layout from polymorphism',
          tag: 'Internals · ABI Layout',
          fragments: 2,
          takeaway:
            'C++ embeds a vptr inside every polymorphic object (thin pointers, intrusive layout); Rust pairs data_ptr and vtable_ptr inside a 16-byte fat pointer, keeping concrete structs zero-overhead and enabling retroactive trait impls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FatPointerVsVptrSvg />

              <Fragment index={1}>
                <Callout kind="production" title="Retroactive Trait Impls Without Changing Struct ABI">
                  Because Rust&apos;s Application Binary Interface (ABI) puts the Virtual Pointer (<code>vptr</code>) inside
                  the <code>&amp;dyn Trait</code> fat pointer rather than inside <code>Circle</code>, a downstream crate can
                  implement a new trait for an existing struct (<code>i32</code> or <code>Circle</code>) without altering its
                  memory layout or adding 8 bytes to every value in <code>Vec&lt;Circle&gt;</code>.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Object Safety (dyn-Compatibility) Rule">
                  A trait <code>T</code> can become <code>dyn T</code> only if every dynamically callable method has a fixed,
                  type-erased signature in the <code>vtable</code>: it cannot be generic (<code>fn foo&lt;U&gt;(&amp;self)</code>
                  would require infinitely many <code>vtable</code> slots) and cannot take or return <code>Self</code> by value
                  without a <code>where Self: Sized</code> opt-out (since <code>dyn T</code> is unsized).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the trade-off in pointer width vs. object width:
              </p>
              <ul>
                <li>
                  <strong>C++ / Java (Thin Reference, Fat Object):</strong> Every polymorphic object carries an 8-byte{' '}
                  <code>vptr</code> header. Passing <code>Shape*</code> across Foreign Function Interface (FFI) or storing
                  a pointer takes 8 bytes, and multiple inheritance requires pointer adjustments (<code>this</code> thunks).
                </li>
                <li>
                  <strong>Rust / Go interfaces (Thin Object, Fat Pointer):</strong> Concrete values carry zero hidden headers.
                  Turning <code>&amp;Circle</code> into <code>&amp;dyn Draw</code> (unsized coercion) widens the reference
                  from 8 bytes to 16 bytes: <code>(data_ptr, vtable_ptr)</code>. The <code>vtable</code> also stores{' '}
                  <code>drop_in_place</code>, <code>size</code>, and <code>align</code> so <code>Box&lt;dyn Draw&gt;</code>{' '}
                  knows how many bytes to free when dropped!
                </li>
              </ul>
            </>
          ),
          terms: ['Fat Pointer (dyn Trait)', 'Virtual Pointer (vptr)', 'Object Safety (dyn-compatibility)'],
          references: [
            {
              label: 'The Design and Evolution of C++ (Chapter 3 & 12: Virtual Functions & ABI)',
              authors: 'Stroustrup, B.',
              venue: 'Addison-Wesley',
              year: 1994,
            },
            {
              label: 'The Rust Reference: Trait Objects & Dynamically Sized Types (DST)',
              authors: 'The Rust Project Developers',
              venue: 'doc.rust-lang.org/reference/types/trait-object.html',
              year: 2024,
            },
          ],
        },
      ],
    },
    {
      id: 'vtable-and-multiple-dispatch-sec',
      number: '7.1.2',
      title: 'Trait Object Mechanics, Julia Multiple Dispatch & Inline Caches',
      depth: 'mechanism',
      summary:
        'Stepping through Rust static vs. dyn Trait codegen, Julia’s symmetric multiple dispatch method table and ambiguity errors, and Polymorphic Inline Cache (PIC) state transitions.',
      prerequisites: ['Section 7.1.1 (vtable vs. Monomorphization)'],
      terms: [
        'Multiple Dispatch',
        'Method Specificity Lattice',
        'Polymorphic Inline Cache (PIC)',
        'Whole-Program Devirtualization (WPD)',
      ],
      slides: [
        {
          id: 'rust-dyn-trait-walkthrough',
          title: 'Code Walkthrough: impl Trait Generics vs. Box<dyn Trait>',
          subtitle: 'Tracing monomorphized codegen, unsized coercion to a fat pointer, and why non-dyn-safe traits fail',
          tag: 'Mechanism · Rust Dispatch',
          fragments: 0,
          takeaway:
            'Use impl Trait / generics when types are known statically for inlined zero-cost loops; use Box<dyn Trait> when collections or plugin boundaries erase concrete types behind a 16-byte fat pointer.',
          visual: (
            <CodeWalkthrough
              title="Static Generics vs. Dynamic Trait Objects in Rust"
              filename="dispatch_demo.rs"
              language="rust"
              code={`trait Draw {
    fn area(&self) -> f64;
    // Generic method would break dyn Draw:
    // fn tag<T>(&self, t: T);
}
struct Circle { r: f64 }
impl Draw for Circle {
    fn area(&self) -> f64 { 3.14 * self.r * self.r }
}
fn render_static<T: Draw>(item: &T) -> f64 {
    item.area() // Direct call; monomorphized per T
}
fn render_dyn(item: &dyn Draw) -> f64 {
    item.area() // Loads (item.vtable.area)(item.data)
}
fn scene(c: Circle, b: Box<dyn Draw>) {
    let items: Vec<Box<dyn Draw>> = vec![Box::new(c), b];
    for it in &items { render_dyn(&**it); }
}`}
              steps={[
                {
                  title: 'Object-Safe Trait Contract',
                  lines: [1, 2, 3, 4, 5],
                  tag: 'dyn-safe',
                  explanation:
                    'Draw::area takes &self and returns f64—a fixed signature that fits in one vtable slot. Adding a generic method fn tag<T> without where Self: Sized would prevent compiling dyn Draw because a vtable cannot hold unbounded instantiations.',
                },
                {
                  title: 'Zero-Overhead Concrete Struct',
                  lines: [6, 7, 8, 9],
                  tag: 'layout',
                  explanation:
                    'Circle is strictly 8 bytes (one f64). Unlike C++ classes with virtual methods, implementing Draw adds zero hidden vptr fields to Circle itself.',
                },
                {
                  title: 'Static Monomorphization Path',
                  lines: [10, 11, 12],
                  tag: 'AOT',
                  explanation:
                    'render_static::<Circle> generates a specialized copy where item.area() is a direct call and typically inlines straight to 3.14 * r * r.',
                },
                {
                  title: 'Dynamic vtable Indirection Path',
                  lines: [13, 14, 15],
                  tag: 'vtable',
                  explanation:
                    'render_dyn receives a 16-byte fat pointer (&dyn Draw) containing (data_ptr, vtable_ptr). Calling item.area() fetches the function pointer from the vtable slot and passes data_ptr as self.',
                },
                {
                  title: 'Heterogeneous Collection via Unsizing',
                  lines: [16, 17, 18, 19],
                  tag: 'heap',
                  explanation:
                    'Box::new(c) coerces Box<Circle> (8 B) into Box<dyn Draw> (16 B fat pointer), allowing mixed shapes inside one Vec<Box<dyn Draw>>.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A subtle detail in line 18: <code>&amp;**it</code> dereferences <code>&amp;Box&lt;dyn Draw&gt;</code> to{' '}
                <code>dyn Draw</code> and reborrows a <code>&amp;dyn Draw</code> fat pointer (copying the 16-byte{' '}
                <code>(data_ptr, vtable_ptr)</code> pair onto the register/stack for <code>render_dyn</code>).
              </p>
              <p>
                Also note how <code>where Self: Sized</code> lets a trait include helper generic methods (such as{' '}
                <code>Iterator::map</code>) while remaining <code>dyn</code>-compatible: methods guarded by{' '}
                <code>Self: Sized</code> are simply omitted from the <code>vtable</code> and unavailable through{' '}
                <code>dyn Trait</code>.
              </p>
            </>
          ),
          terms: ['Unsized Coercion', 'Fat Pointer (dyn Trait)'],
        },
        {
          id: 'single-vs-multiple-dispatch',
          title: 'Single Dispatch vs. Multiple Dispatch (Julia) & Method Specificity',
          subtitle: 'Dispatching on all argument runtime types eliminates the Visitor pattern while exposing diamond ambiguities',
          tag: 'Mechanism · Julia Dispatch',
          fragments: 2,
          takeaway:
            'Multiple dispatch selects the unique most-specific method over the entire argument-type tuple; Julia JIT-specializes concrete tuples into LLVM IR and rejects incomparable diamonds with a MethodError.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MultipleDispatchLatticeSvg />

              <Fragment index={1}>
                <Callout kind="production" title="Julia’s Secret: JIT Specialization Per Argument Tuple">
                  Julia uses dynamic types, yet runs numerical kernels at C speed because its Just-In-Time (JIT) compiler
                  infers concrete argument types at each call site from the Abstract Syntax Tree (AST) and compiles a
                  monomorphized Low-Level Virtual Machine (LLVM) machine-code specialization for{' '}
                  <code>Tuple&#123;Matrix&#123;Float64&#125;, Vector&#123;Float64&#125;&#125;</code>!
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Symmetric Ambiguity vs. Left-to-Right Precedence">
                  Because multiple dispatch treats all argument positions symmetrically, defining both{' '}
                  <code>f(::Int64, ::Number)</code> and <code>f(::Number, ::Int64)</code> creates an incomparable lattice
                  diamond at <code>f(1, 2)</code>. Unlike Common Lisp CLOS (which prioritizes left-to-right), Julia raises
                  an explicit ambiguity error until a joint specialization <code>f(::Int64, ::Int64)</code> is provided.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Philip Wadler framed the <strong>Expression Problem</strong> as wanting to add both <em>new data types</em>{' '}
                and <em>new operations</em> without recompiling existing code. Single-dispatch OOP makes adding new
                subclasses easy, while Functional Programming (FP) pattern matching makes adding new operations easy.{' '}
                <strong>Multiple dispatch</strong> solves both directions natively by placing methods in an open generic
                function table indexed by the Cartesian product of argument types.
              </p>
              <p>
                <strong>Method invalidation risk:</strong> In Julia, loading a new package that defines a more specific
                method (<code>f(::Int64, ::Int64)</code>) can invalidate previously JIT-compiled callers that assumed{' '}
                <code>f(::Int64, ::Number)</code> was the sole target—requiring backedge tracking in the runtime!
              </p>
            </>
          ),
          terms: ['Multiple Dispatch', 'Method Specificity Lattice', 'Method Invalidation'],
          references: [
            {
              label: 'Julia: A Fresh Approach to Numerical Computing',
              authors: 'Bezanson, J., Edelman, A., Karpinski, S. & Shah, V. B.',
              venue: 'SIAM Review, 59(1), pp. 65–98',
              year: 2017,
            },
            {
              label: 'World Age in Julia: Optimizing Method Dispatch in the Presence of Eval',
              authors: 'Belyakova, J., Chung, B., Gelernter, J., Hoffman, J., Vitek, J. & Zappa Nardelli, F.',
              venue: 'ACM OOPSLA (PACMPL 4)',
              year: 2020,
            },
          ],
        },
        {
          id: 'inline-caching-and-devirtualization',
          title: 'Polymorphic Inline Caches (PIC) & Whole-Program Devirtualization',
          subtitle: 'How JIT runtimes and AOT compilers collapse virtual dispatch back into direct calls',
          tag: 'Internals · Dispatch Optimization',
          fragments: 0,
          takeaway:
            'Inline Caches (ICs) speculate on observed runtime types (monomorphic → polymorphic → megamorphic), while AOT Whole-Program Devirtualization (WPD) eliminates vtable loads statically when only one subtype exists.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Inline Cache (IC) State Machine at a Dynamic Call Site (V8 / HotSpot / Julia)"
                columns={['IC State / Mechanism', 'Runtime Behavior', 'Transition Trigger']}
                steps={[
                  {
                    label: '0. Uninitialized',
                    summary: 'First execution has never observed any receiver/argument type tag at this call site.',
                    status: 'normal',
                    state: {
                      'Cache Stub': 'Empty (points to slow runtime lookup)',
                      'Fast Path Guards': '0 type checks',
                      'Dispatch Cost': '~20–80 cycles (full method table / vtable walk)',
                    },
                  },
                  {
                    label: '1. Monomorphic IC',
                    summary: 'Only 1 concrete type (e.g., Circle) seen. Guard checks type tag; speculative JIT can inline callee!',
                    status: 'ok',
                    state: {
                      'Cache Stub': 'if obj.shape == Circle -> call Circle::area',
                      'Fast Path Guards': '1 branch (predicts ~99% hit -> zero stall)',
                      'Dispatch Cost': '~1–2 cycles (or 0 cycles if JIT-inlined)',
                    },
                  },
                  {
                    label: '2. Polymorphic IC (PIC)',
                    summary: '2–4 concrete types observed (Circle, Rect). Call site chains small inline type-tag comparisons.',
                    status: 'normal',
                    state: {
                      'Cache Stub': 'if Circle -> A; else if Rect -> B; else miss',
                      'Fast Path Guards': '2–4 sequential tag checks',
                      'Dispatch Cost': '~3–6 cycles (avoids global hash table)',
                    },
                  },
                  {
                    label: '3. Megamorphic Fallback',
                    summary: 'More than 4 distinct types seen; stub stops growing and falls back to global hash / vtable dispatch.',
                    status: 'fault',
                    state: {
                      'Cache Stub': 'Deoptimized -> shared megamorphic lookup cache',
                      'Fast Path Guards': 'Overflowed (polymorphic guard cap exceeded)',
                      'Dispatch Cost': '~15–40 cycles (indirect jump, no inlining)',
                    },
                  },
                ]}
              />

              <Callout kind="production" title="TTFX Trade-Off vs. AOT Whole-Program Devirtualization (WPD)">
                Julia&apos;s aggressive specialization per concrete argument tuple avoids megamorphic slowdowns inside loops
                but creates <strong>Time-To-First-X (TTFX)</strong> compilation latency (seconds to JIT-compile huge call
                graphs on first invocation). Conversely, Ahead-Of-Time (AOT) compilers like the Low-Level Virtual
                Machine (LLVM) run <strong>Whole-Program Devirtualization (WPD)</strong> under Link-Time Optimization
                (LTO): if a closed class hierarchy has only one concrete override, LLVM rewrites{' '}
                <code>call [vtable]</code> directly into a static call!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Hölzle, Chambers, and Ungar (1991) introduced <strong>Polymorphic Inline Caches (PICs)</strong> for Self,
                showing that recording multiple receiver types directly in generated machine stubs turned dynamic dispatch
                into fast guarded branches <em>and</em> gave the optimizing compiler exact type-feedback profiles for
                speculative inlining.
              </p>
              <p>
                Today, HotSpot JVM, V8 (JavaScript), PyPy, and Julia all rely on variations of Monomorphic/Polymorphic
                Inline Caches—while profile-guided AOT compilers (<code>rustc</code> + PGO, Clang ThinLTO WPD) insert a
                guarded direct call (<code>if vptr == &amp;Circle_vtable call Circle::area else call [vtable]</code>) to
                capture the same speedup without a JIT!
              </p>
            </>
          ),
          terms: [
            'Polymorphic Inline Cache (PIC)',
            'Time-To-First-X (TTFX)',
            'Whole-Program Devirtualization (WPD)',
          ],
          references: [
            {
              label: 'Optimizing Dynamically-Typed Object-Oriented Languages With Polymorphic Inline Caches',
              authors: 'Hölzle, U., Chambers, C. & Ungar, D.',
              venue: 'ECOOP (LNCS 512), pp. 21–38',
              year: 1991,
            },
          ],
        },
        {
          id: 'check-dispatch-and-vtables',
          title: 'Diagnostic Check: Fat Pointers, Object Safety & Multiple Dispatch',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Generic trait methods prevent fixed-size vtable construction (violating dyn-compatibility), and Julia rejects incomparable multi-argument specializations with an ambiguity MethodError.',
          visual: (
            <CheckQuestion
              scenario="A Rust trait `trait Codec { fn encode<W: Write>(&self, w: &mut W); }` is used in `let list: Vec<Box<dyn Codec>> = vec![];`. Separately, in Julia someone defines `op(a::Number, b::Int)` and `op(a::Int, b::Number)` without defining `op(a::Int, b::Int)`, and calls `op(3, 4)`."
              prompt="What happens in BOTH languages?"
              options={[
                {
                  id: 'a',
                  label: 'Rust rejects dyn Codec (generic encode<W> is not dyn-compatible), and Julia throws a MethodError ambiguity on op(3, 4)',
                  detail: 'A Rust vtable has a fixed number of slots and cannot store unbounded <W> instantiations; Julia treats (Int, Number) and (Number, Int) as symmetric and incomparable.',
                },
                {
                  id: 'b',
                  label: 'Rust compiles Box<dyn Codec> by embedding a 16-byte vptr inside each struct, and Julia picks op(a::Int, b::Number) left-to-right',
                  detail: 'Rust uses embedded vptrs and Julia resolves ties left-to-right like CLOS.',
                },
                {
                  id: 'c',
                  label: 'Rust uses a Polymorphic Inline Cache (PIC) to monomorphize encode<W> at runtime, while Julia falls back to static dispatch',
                  detail: 'Rust embeds a JIT stub inside Box<dyn Codec> for generic methods.',
                },
                {
                  id: 'd',
                  label: 'Both compile cleanly because Box<dyn Codec> automatically boxes <W> into &dyn Write and Julia picks the newest definition',
                  detail: 'The compiler rewrites generic parameters into trait objects implicitly.',
                },
              ]}
              correctId="a"
              explanation="In Rust, a `dyn Codec` fat pointer points to a static, fixed-layout `vtable` in `.rodata`. Because `encode<W: Write>` is parameterized over an unbounded set of concrete `W` types, the compiler cannot build a finite `vtable` unless you replace `<W: Write>` with `&mut dyn Write` or bound `where Self: Sized`. In Julia, `(Int, Number)` and `(Number, Int)` sit at incomparable positions in the product subtype lattice for `(3, 4)::(Int, Int)`, so Julia raises a symmetric ambiguity MethodError rather than silently picking left-to-right."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option B mixes up two distinct designs: C++ embeds the <code>vptr</code> inside the object
                (and still forbids virtual template methods for the exact same fixed-vtable reason!), whereas Rust places{' '}
                <code>vtable_ptr</code> inside the 16-byte fat pointer. And Common Lisp CLOS uses left-to-right precedence
                to break ties, whereas Julia treats ambiguity as an explicit runtime/compile error so mathematical
                operators like <code>*(::Matrix, ::Number)</code> remain symmetric and bug-free.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
