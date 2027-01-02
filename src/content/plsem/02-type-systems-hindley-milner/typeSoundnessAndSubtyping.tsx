import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function StaticVsDynamicSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Static type checking rejecting ill-typed expressions at compile time versus dynamic type tag checks failing at runtime"
    >
      <defs>
        <marker id="ts-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ts-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Static Type Soundness */}
      <rect x="14" y="10" width="386" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        A. Static Type Checker (Compile-Time Gate)
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        Proves Γ ⊢ e : τ over the Abstract Syntax Tree (AST) before execution
      </text>

      <rect x="30" y="64" width="136" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="98" y="83" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        if c then 1 else true
      </text>
      <text x="98" y="99" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        unexecuted branch
      </text>

      <line x1="166" y1="86" x2="210" y2="86" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ts-arr-ok)" />

      <rect x="216" y="64" width="168" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="300" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        REJECTED ✗ (Int ≠ Bool)
      </text>
      <text x="300" y="99" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        even if c is always true
      </text>

      <rect x="30" y="122" width="354" height="82" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="44" y="142" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        No Stuck States (Milner 1978)
      </text>
      <text x="44" y="160" fontSize="9.6" fill="var(--text-secondary)">
        Every accepted program satisfies Progress + Preservation:
      </text>
      <text x="44" y="177" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        (⊢ e : τ ∧ e →* e′) ⇒ e′ ∈ Value ∨ ∃e″. e′ → e″
      </text>
      <text x="44" y="194" fontSize="9.2" fill="var(--text-muted)">
        Over-approximates: rejects some safe programs to stay decidable
      </text>

      {/* Right: Dynamic Type Checking */}
      <rect x="420" y="10" width="386" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--warn)">
        B. Dynamic Tag Checks (Runtime Execution)
      </text>
      <text x="436" y="49" fontSize="9.1" fill="var(--text-muted)">
        Values carry runtime tags; checks run only when executed
      </text>

      <rect x="436" y="64" width="136" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="504" y="83" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        if c then 1 else &quot;a&quot;
      </text>
      <text x="504" y="99" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        starts running!
      </text>

      <line x1="572" y1="86" x2="616" y2="86" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#ts-arr-warn)" />

      <rect x="622" y="64" width="168" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="706" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Runtime TypeError
      </text>
      <text x="706" y="99" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        only if c==false + &quot;+&quot; runs
      </text>

      <rect x="436" y="122" width="354" height="82" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="450" y="142" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Safe Dynamic vs. Unsound (C / Unsafe Casts)
      </text>
      <text x="450" y="160" fontSize="9.6" fill="var(--text-secondary)">
        • Python / JavaScript: trapped TypeError (memory-safe, late failure)
      </text>
      <text x="450" y="177" fontSize="9" fill="var(--text-secondary)">
        • C unchecked casts: no tags → UB / memory corruption
      </text>
      <text x="450" y="194" fontSize="9.2" fill="var(--text-muted)">
        Note: Rice’s Theorem forbids exact static checking of arbitrary semantics
      </text>
    </svg>
  );
}

function StructuralVsNominalSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Nominal typing comparing type names versus Structural typing comparing record field shapes versus Duck typing checking methods at runtime"
    >
      {/* Left: Nominal */}
      <rect x="12" y="10" width="256" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Nominal Typing
      </text>
      <text x="26" y="47" fontSize="9.5" fill="var(--text-muted)">
        Java, Rust structs, C++, Haskell data
      </text>
      <rect x="24" y="60" width="232" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="34" y="79" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        struct Meters(f64);
      </text>
      <text x="34" y="96" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        struct Seconds(f64);
      </text>
      <text x="34" y="109" fontSize="8.8" fill="var(--text-muted)">
        Identical memory layout, distinct names
      </text>
      <rect x="24" y="124" width="232" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="34" y="143" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Meters ≠ Seconds (Error ✗)
      </text>
      <text x="34" y="162" fontSize="9.4" fill="var(--text-secondary)">
        Equivalence requires declared name.
      </text>
      <text x="34" y="178" fontSize="9.4" fill="var(--text-secondary)">
        Prevents domain unit mixups!
      </text>

      {/* Middle: Structural */}
      <rect x="282" y="10" width="256" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="296" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Structural Typing
      </text>
      <text x="296" y="47" fontSize="9.5" fill="var(--text-muted)">
        TypeScript, Go interfaces, OCaml objects
      </text>
      <rect x="294" y="60" width="232" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="304" y="79" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        type Vec2 = &#123; x: number; y: number &#125;
      </text>
      <text x="304" y="96" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        type Point = &#123; x: number; y: number &#125;
      </text>
      <text x="304" y="109" fontSize="8.8" fill="var(--text-muted)">
        Checked statically by member shape
      </text>
      <rect x="294" y="124" width="232" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="304" y="143" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Vec2 ≡ Point (Compatible ✓)
      </text>
      <text x="304" y="162" fontSize="9.4" fill="var(--text-secondary)">
        Zero-ceremony composition across crates.
      </text>
      <text x="304" y="178" fontSize="9.4" fill="var(--text-secondary)">
        Risk: accidental semantic collisions.
      </text>

      {/* Right: Duck Typing */}
      <rect x="552" y="10" width="256" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="566" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        3. Duck Typing (Dynamic)
      </text>
      <text x="566" y="47" fontSize="9.5" fill="var(--text-muted)">
        Python, Ruby, JavaScript (untyped)
      </text>
      <rect x="564" y="60" width="232" height="54" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="574" y="79" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        def move(obj): return obj.x + 1
      </text>
      <text x="574" y="96" fontSize="9.4" fill="var(--text-secondary)">
        No static shape check at call site
      </text>
      <text x="574" y="109" fontSize="8.8" fill="var(--text-muted)">
        Resolved dynamically on property lookup
      </text>
      <rect x="564" y="124" width="232" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="574" y="143" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Missing .x → AttributeError
      </text>
      <text x="574" y="162" fontSize="9.4" fill="var(--text-secondary)">
        Only checks fields actually touched on
      </text>
      <text x="574" y="178" fontSize="9.4" fill="var(--text-secondary)">
        the executed path at runtime.
      </text>
    </svg>
  );
}

function RecordSubtypingSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Width subtyping where a record with more fields is a subtype of a record with fewer fields, and Depth subtyping over immutable fields"
    >
      <defs>
        <marker id="sub-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Width Subtyping */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Width Subtyping (More Fields = Subtype)
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Every {`{x, y}`} value satisfies every obligation of {`{x}`}
      </text>

      <rect x="30" y="66" width="154" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="107" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Subtype S
      </text>
      <text x="107" y="104" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &#123; x: Int, y: Int &#125;
      </text>

      <line x1="184" y1="95" x2="232" y2="95" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sub-arr-ok)" />
      <text x="208" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        &lt;:
      </text>

      <rect x="236" y="66" width="148" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="310" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Supertype T
      </text>
      <text x="310" y="104" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &#123; x: Int &#125;
      </text>

      <rect x="30" y="138" width="354" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="44" y="158" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Contravariant Set Inclusion Intuition:
      </text>
      <text x="44" y="177" fontSize="9.4" fill="var(--text-secondary)">
        More constraints (must have x AND y) ⇒ smaller set of values (S ⊆ T)!
      </text>

      {/* Right: Depth Subtyping */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Depth Subtyping (Immutable Fields Only!)
      </text>
      <text x="436" y="49" fontSize="9.6" fill="var(--text-muted)">
        If field p is read-only and Cat &lt;: Animal, record covariantly refines p
      </text>

      <rect x="436" y="66" width="154" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="513" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Subtype S
      </text>
      <text x="513" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &#123; pet: Cat &#125;
      </text>

      <line x1="590" y1="95" x2="638" y2="95" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sub-arr-ok)" />
      <text x="614" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        &lt;:
      </text>

      <rect x="642" y="66" width="148" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="716" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Supertype T
      </text>
      <text x="716" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        &#123; pet: Animal &#125;
      </text>

      <rect x="436" y="138" width="354" height="54" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="450" y="158" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Warning: Fails for Mutable Fields!
      </text>
      <text x="450" y="177" fontSize="8.9" fill="var(--text-secondary)">
        If pet were writable, a caller could write a Dog into Cat!
      </text>
    </svg>
  );
}

function FunctionVarianceSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Function subtyping showing contravariant parameter requirement T1 subtype S1 and covariant return requirement S2 subtype T2"
    >
      <defs>
        <marker id="fnv-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fnv-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Substitutability Test: Caller Expects T₁ → T₂, We Supply Implementation S₁ → S₂
      </text>

      {/* Caller arg T1 */}
      <rect x="28" y="54" width="166" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="111" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Caller passes arg: T₁
      </text>
      <text x="111" y="95" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        e.g. Dog
      </text>

      <line x1="194" y1="83" x2="278" y2="83" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fnv-arr-acc)" />
      <rect x="200" y="55" width="72" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1" />
      <text x="236" y="69" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        T₁ &lt;: S₁
      </text>

      {/* Impl S1 -> S2 */}
      <rect x="284" y="48" width="248" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="408" y="69" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Supplied Function S₁ → S₂
      </text>
      <text x="408" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Animal → PersianCat
      </text>
      <text x="408" y="106" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        accepts wider input, returns narrower output
      </text>

      <line x1="532" y1="83" x2="616" y2="83" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fnv-arr-ok)" />
      <rect x="538" y="55" width="72" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1" />
      <text x="574" y="69" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        S₂ &lt;: T₂
      </text>

      {/* Caller expects T2 */}
      <rect x="622" y="54" width="170" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="707" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Caller expects: T₂
      </text>
      <text x="707" y="95" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        e.g. Cat
      </text>

      {/* Bottom Rule Pills */}
      <rect x="28" y="136" width="376" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
      <text x="42" y="156" fontSize="10" fontWeight="700" fill="var(--accent)">
        Contravariant Parameter (Arrow Flips: T₁ &lt;: S₁)
      </text>
      <text x="42" y="172" fontSize="9.3" fill="var(--text-secondary)">
        Handler accepting ANY Animal safely handles the caller’s Dog!
      </text>

      <rect x="416" y="136" width="376" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1" />
      <text x="430" y="156" fontSize="10" fontWeight="700" fill="var(--ok)">
        Covariant Return (Same Direction: S₂ &lt;: T₂)
      </text>
      <text x="430" y="172" fontSize="9.3" fill="var(--text-secondary)">
        Returning a PersianCat satisfies a caller expecting any Cat!
      </text>
    </svg>
  );
}

function MutableVarianceTrapSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Covariant mutable array trap allowing a Dog to be written into a Cat array, causing runtime failure versus sound invariance"
    >
      <defs>
        <marker id="mut-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Unsound Covariant Array (Java/C# historical trade-off) */}
      <rect x="14" y="10" width="446" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Covariant Mutable Array Trap (Java Animal[] = new Cat[1])
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Write (set) is a contravariant consumer; Read (get) is a covariant producer
      </text>

      <rect x="30" y="64" width="144" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="102" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Cat[] cats = ...
      </text>
      <text x="102" y="99" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        heap tag: Cat[]
      </text>

      <line x1="174" y1="86" x2="220" y2="86" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#mut-arr-bad)" />
      <text x="197" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        alias
      </text>

      <rect x="224" y="64" width="218" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="333" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Animal[] a = cats;
      </text>
      <text x="333" y="99" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        a[0] = new Dog(); // CRASH!
      </text>

      <rect x="30" y="120" width="412" height="54" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1" />
      <text x="44" y="139" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Broken Static Soundness → Runtime ArrayStoreException
      </text>
      <text x="44" y="157" fontSize="9.2" fill="var(--text-secondary)">
        Java/C# pay a dynamic store check on every reference-array write to stay memory-safe!
      </text>

      {/* Right: Sound Invariance */}
      <rect x="476" y="10" width="330" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="492" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Sound Variance Rule (Invariance)
      </text>
      <text x="492" y="48" fontSize="9.5" fill="var(--text-muted)">
        Rust &amp;mut T, Java List&lt;T&gt;, OCaml ref
      </text>

      <rect x="492" y="64" width="298" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="641" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        get: () → T (covariant) ∧ set: T → () (contra)
      </text>
      <text x="641" y="101" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        S &lt;: T ∧ T &lt;: S  ⇒  S ≡ T (INVARIANT)
      </text>

      <rect x="492" y="122" width="298" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="506" y="141" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Zero Runtime Cost:
      </text>
      <text x="506" y="158" fontSize="9.2" fill="var(--text-secondary)">
        Compiler rejects alias at compile time; zero tag checks!
      </text>
    </svg>
  );
}

export const typeSoundnessAndSubtypingTopic: Topic = {
  id: 'type-soundness-and-subtyping',
  number: '4.1',
  title: 'Type Soundness, Structural vs. Nominal Types & Subtyping Variance',
  summary:
    'Formalize static type soundness via Progress and Preservation, compare Structural vs. Nominal type equivalence, and derive Subtyping Variance rules that prevent mutable container corruption.',
  status: 'ready',
  sections: [
    {
      id: 'type-soundness-progress-preservation',
      number: '4.1.1',
      title: 'Type Systems & Soundness: Progress + Preservation',
      depth: 'concept',
      summary:
        'Understand what "well-typed programs cannot go wrong" means mathematically: ruling out stuck operational-semantics states via Progress and Preservation.',
      prerequisites: ['Chapter 2: Small-Step Operational Semantics'],
      terms: [
        'Type Soundness',
        'Stuck State',
        'Progress Theorem',
        'Preservation (Subject Reduction)',
        'Canonical Forms Lemma',
        'Structural Typing',
        'Nominal Typing',
        'Duck Typing',
      ],
      slides: [
        {
          id: 'static-vs-dynamic-soundness',
          title: 'Type Soundness: "Well-Typed Programs Cannot Go Wrong"',
          subtitle: 'Eliminating stuck operational-semantics states statically before a single instruction runs',
          tag: 'Concept · Soundness',
          fragments: 2,
          takeaway:
            'A static type system is sound with respect to its operational semantics if every well-typed closed program either evaluates to a value or runs forever—never reaching a stuck error state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                className="panel-box"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Start Here · Vocabulary Primer (What Types Actually Prove)
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  A <strong>type system</strong> is a set of horizontal-bar inference rules (Ch 1) that checks{' '}
                  <MathFormula tex="\Gamma \vdash e : \tau" /> <em>before</em> execution. A program reaches a{' '}
                  <strong>stuck state</strong> when it is not a finished value yet no operational rule (Ch 2) applies—such
                  as <code>1 + true</code>. <strong>Type soundness</strong> guarantees well-typed programs never hit
                  stuck states. By <strong>Rice’s Theorem</strong>, no automatic checker can decide every runtime
                  property exactly—so static type checkers conservatively reject some safe programs (like{' '}
                  <code>if true then 1 else &quot;a&quot;</code>).
                </p>
              </div>
              <StaticVsDynamicSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. What "Going Wrong" Means Formally</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In small-step semantics (Chapter 2), a closed term <MathFormula tex="e" /> is{' '}
                      <strong>stuck</strong> if <MathFormula tex="e \notin \text{Value}" /> yet no reduction rule
                      applies (<MathFormula tex="e \not\to" />), such as <code>1 + true</code> or calling an integer
                      like a function <code>(5)(2)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. What Standard Types Do NOT Guarantee
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unless extended with termination/refinement checks, standard sound types do{' '}
                      <strong>not</strong> prevent infinite loops, division by zero, out-of-bounds panics, or logic
                      bugs. Soundness means <em>undefined/stuck operations never execute</em>—and by Rice’s Theorem,
                      sound static checkers must conservatively reject some safe programs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Robin Milner’s 1978 slogan—"Well-typed programs cannot go wrong"—was originally proved via{' '}
                <strong>denotational semantics</strong> (a special error element <MathFormula tex="\mathbf{wrong}" />{' '}
                excluded from every type’s denotation). In 1994, Andrew Wright and Matthias Felleisen reformulated type
                soundness purely syntactically using small-step operational semantics, making soundness proofs routine
                for languages with exceptions, references, and polymorphism.
              </p>
              <Callout kind="pitfall" title="Type Safety ≠ Memory Safety Without Bounds/Alias Checks">
                C has a static type checker, yet it is <strong>unsound</strong> because pointer arithmetic, unchecked
                casts, and dangling stack pointers allow well-typed C programs to read arbitrary memory (Undefined
                Behavior). Conversely, Python has no static type gate, yet it is <strong>memory-safe</strong> because
                every primitive operation checks runtime type tags and traps mismatches with <code>TypeError</code>.
              </Callout>
            </>
          ),
          terms: ['Type Soundness', 'Stuck State'],
          references: [
            {
              label: 'A Theory of Type Polymorphism in Programming',
              authors: 'Milner, R.',
              venue: 'Journal of Computer and System Sciences, 17(3), pp. 348–375',
              year: 1978,
            },
            {
              label: 'Types and Programming Languages (TAPL), Ch. 8',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press',
              year: 2002,
            },
          ],
        },
        {
          id: 'progress-and-preservation',
          title: 'Progress & Preservation: The Two Pillars of Type Soundness',
          subtitle: 'Proving by induction that types stay invariant across every reduction step',
          tag: 'Concept · Soundness Proof',
          fragments: 0,
          takeaway:
            'Progress ensures a well-typed term is never stuck right now; Preservation ensures taking a step never loses well-typedness—together proving every reachable state is safe.',
          visual: (
            <Derivation
              title="Syntactic Type Soundness via Progress + Preservation (Wright & Felleisen 1994)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Canonical Forms Lemma (Connecting Types to Value Shapes)',
                  tex: '\\vdash v : \\text{Bool} \\implies v \\in \\{\\text{true}, \\text{false}\\}, \\qquad \\vdash v : \\tau_1 \\to \\tau_2 \\implies v = \\lambda x:\\tau_1.\\, e',
                  note: 'Values of a given type have a guaranteed syntactic form, so elimination forms (if, application) always match a valid reduction rule.',
                },
                {
                  label: 'Theorem 1 — Progress (Not Stuck Today)',
                  tex: '\\vdash e : \\tau \\implies (e \\in \\text{Value}) \\;\\lor\\; (\\exists e\'.\\; e \\to e\')',
                  note: 'Proved by structural induction on the typing derivation ⊢ e : τ. If e is not already a value, at least one evaluation rule fires.',
                },
                {
                  label: 'Theorem 2 — Preservation / Subject Reduction (Safe Tomorrow)',
                  tex: '(\\Gamma \\vdash e : \\tau \\;\\land\\; e \\to e\') \\implies \\Gamma \\vdash e\' : \\tau',
                  note: 'Proved by induction on ⊢ e : τ (using the Substitution Lemma for β-reduction). Taking a runtime step preserves the term’s type.',
                },
                {
                  label: 'Corollary — Multi-Step Type Soundness (Inductive Safety)',
                  tex: '(\\vdash e : \\tau \\;\\land\\; e \\to^* e\') \\implies (e\' \\in \\text{Value}) \\;\\lor\\; (\\exists e\'\'.\\; e\' \\to e\'\')',
                  note: 'Apply Preservation inductively across n steps to get ⊢ e′ : τ, then apply Progress to guarantee e′ is either a final value or can keep stepping!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>both</strong> theorems are indispensable:
              </p>
              <ul>
                <li>
                  <strong>Progress alone fails</strong> if a single step produces an ill-typed term (e.g.,{' '}
                  <code>if true then 1 else false</code> initially has type? No, imagine a buggy rule reducing an{' '}
                  <code>Int</code> to <code>true</code>—the next step <code>1 + true</code> would get stuck!).
                </li>
                <li>
                  <strong>Preservation alone fails</strong> if a well-typed term has no evaluation rule at all (e.g.,
                  forgetting the <code>E-IfFalse</code> rule leaves <code>if false then 1 else 2</code> well-typed yet
                  stuck!).
                </li>
              </ul>
              <Callout kind="invariant" title="Preservation with Subtyping & Mutable Stores">
                In languages with <strong>subtyping</strong>, Preservation generalizes to{' '}
                <MathFormula tex="\Gamma \vdash e' : \tau'" /> with <MathFormula tex="\tau' <: \tau" /> (the stepped
                term may have a <em>more specific</em> subtype). With a mutable heap store{' '}
                <MathFormula tex="\sigma" />, Preservation quantifies over a{' '}
                <strong>store typing</strong> <MathFormula tex="\Sigma' \supseteq \Sigma" /> so newly allocated heap
                cells remain well-typed forever.
              </Callout>
            </>
          ),
          terms: ['Progress Theorem', 'Preservation (Subject Reduction)', 'Canonical Forms Lemma'],
          references: [
            {
              label: 'A Syntactic Approach to Type Soundness',
              authors: 'Wright, A. K. & Felleisen, M.',
              venue: 'Information and Computation, 115(1), pp. 38–94',
              year: 1994,
            },
          ],
        },
        {
          id: 'structural-vs-nominal-typing',
          title: 'Structural vs. Nominal vs. Duck Typing',
          subtitle: 'Does type compatibility depend on declared names or on structural shape?',
          tag: 'Concept · Equivalence',
          fragments: 2,
          takeaway:
            'Nominal typing enforces domain boundaries by declared name/brand; Structural typing checks member shape statically; Duck typing defers member checks to runtime lookup.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StructuralVsNominalSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Nominal Newtypes &amp; Zero-Cost Safety</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Rust’s <code>struct UserId(u64)</code> and Haskell’s <code>newtype</code> create nominal
                      distinctions with <strong>zero runtime memory overhead</strong>: two identical <code>u64</code>{' '}
                      layouts cannot be accidentally swapped, preventing Mars Climate Orbiter unit bugs at compile
                      time.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Structural Interfaces &amp; Branded Types</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Go interfaces and TypeScript types match structurally without explicit <code>implements</code>{' '}
                      declarations, decoupling producer and consumer modules. When TypeScript authors need nominal
                      safety, they simulate it via phantom <strong>brand tags</strong> (<code>__brand: &quot;USD&quot;</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A frequent misconception conflates <strong>structural typing</strong> with <strong>duck typing</strong>.
                TypeScript and OCaml’s object system are <strong>statically typed and structural</strong>: the compiler
                verifies every required field and method signature across the entire program before execution. Python
                and Ruby are <strong>dynamically duck-typed</strong>: a function <code>f(obj)</code> never rejects an
                argument until the exact line <code>obj.quack()</code> executes at runtime.
              </p>
              <Callout kind="production" title="Go Interfaces & Structural Dispatch Costs">
                Because a Go struct does not declare which interfaces it implements up front, converting a concrete
                struct to an interface builds a two-word fat pointer <code>(itable_ptr, data_ptr)</code> at the
                conversion site, caching the structural method lookup table (<code>itable</code>) per{' '}
                <code>(ConcreteType, Interface)</code> pair at runtime or link time.
              </Callout>
            </>
          ),
          terms: ['Structural Typing', 'Nominal Typing', 'Duck Typing'],
          references: [
            {
              label: 'Types and Programming Languages (TAPL), Ch. 19.3',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press',
              year: 2002,
            },
            {
              label: 'On Understanding Types, Data Abstraction, and Polymorphism',
              authors: 'Cardelli, L. & Wegner, P.',
              venue: 'ACM Computing Surveys, 17(4), pp. 471–523',
              year: 1985,
            },
          ],
        },
        {
          id: 'check-soundness-nominal',
          title: 'Diagnostic Check: Progress, Preservation & Structural vs. Nominal',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Both Progress and Preservation are required for type soundness; breaking Preservation lets a well-typed step produce an ill-typed term that gets stuck later.',
          visual: (
            <CheckQuestion
              scenario="A language designers' team proves Theorem 1 (Progress) for every well-typed closed expression ⊢ e : τ, but accidentally forgets to verify Preservation for one heap-update rule, allowing a step ⟨e, σ⟩ → ⟨e', σ'⟩ to overwrite an Int slot with a Bool."
              prompt="What runtime failure becomes possible even though Progress was proved?"
              options={[
                {
                  id: 'a',
                  label: 'Every program diverges into an infinite loop immediately on step 1',
                  detail: 'Missing Preservation turns finite reductions into non-termination.',
                },
                {
                  id: 'b',
                  label: 'A well-typed program can step to an ill-typed state e′ that later gets stuck (e.g., Bool + 1)',
                  detail: 'Progress only holds for well-typed states; once Preservation fails, e′ has no type and Progress no longer protects subsequent steps.',
                },
                {
                  id: 'c',
                  label: 'The compiler becomes nominal instead of structural',
                  detail: 'Preservation controls name vs. shape equivalence.',
                },
                {
                  id: 'd',
                  label: 'Nothing can go wrong because Progress alone proves no state can ever get stuck',
                  detail: 'Progress already quantifies over all reachable states automatically.',
                },
              ]}
              correctId="b"
              explanation="Progress only guarantees that a WELL-TYPED term e (⊢ e : τ) is a value or can take one step. Without Preservation, taking a step can produce an ill-typed term e′ (or corrupt store σ′) where ⊢ e′ : τ′ no longer holds—so on a later step, e′ can reach a stuck state like `true + 1`!"
            />
          ),
          notes: (
            <p>
              This exact failure mode—Progress holding on initial terms while Preservation fails on mutable heap
              aliases—is precisely what happened in early unsound polymorphic reference systems before Wright’s Value
              Restriction (Section 4.2.2) and in naive covariant mutable arrays (Section 4.1.2).
            </p>
          ),
        },
      ],
    },
    {
      id: 'subtyping-and-variance',
      number: '4.1.2',
      title: 'Subtyping, Liskov Substitution & Variance',
      depth: 'mechanism',
      summary:
        'Master the subsumption rule, Liskov Substitution Principle (LSP), contravariant function arguments, covariant returns, and why mutable containers must be invariant.',
      prerequisites: ['Section 4.1.1 (Progress & Preservation)'],
      terms: [
        'Subtyping (S <: T)',
        'Subsumption Rule',
        'Liskov Substitution Principle (LSP)',
        'Covariance',
        'Contravariance',
        'Invariance',
      ],
      slides: [
        {
          id: 'subtyping-lsp-records',
          title: 'Subtyping (S <: T), Liskov Substitution Principle (LSP) & Records',
          subtitle: 'Safe substitutability: anywhere a T is expected, an S can be passed without breaking the caller',
          tag: 'Mechanism · Subtyping',
          fragments: 2,
          takeaway:
            'S <: T means every value of S satisfies all behavioral and structural expectations of T—so adding record fields (width) or refining read-only fields (depth) produces a subtype.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RecordSubtypingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Subsumption Rule &amp; Liskov (1994)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Typing connects to subtyping via <strong>T-Sub</strong>:{' '}
                      <MathFormula tex="\frac{\Gamma \vdash e : S \quad S <: T}{\Gamma \vdash e : T}" />. The{' '}
                      <strong>Liskov Substitution Principle (LSP)</strong> extends this from syntax to invariants: if
                      subtype <code>Square</code> weakens or breaks <code>Rectangle</code>’s behavioral postconditions
                      (e.g., mutating <code>width</code> secretly changes <code>height</code>), substitution is unsound!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Bottom (⊥ / Never) &amp; Top (⊤ / Any)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In the subtyping lattice, <strong>Top</strong> (<code>unknown</code> in TypeScript,{' '}
                      <code>Object</code>/<code>Any</code>) is a supertype of everything (<MathFormula tex="\forall T.\; T <: \top" />
                      ). <strong>Bottom</strong> (Rust <code>!</code>, TypeScript <code>never</code>) is a subtype of
                      everything (<MathFormula tex="\forall T.\; \bot <: T" />)—which is why a diverging{' '}
                      <code>panic!()</code> or <code>return</code> expression fits inside any expected return type!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>never</code> / <code>!</code> sits at the bottom of the subtype hierarchy: a function
                that never returns (always loops or panics) vacuously satisfies any caller expectation on its return
                value, because no return value is ever observed!
              </p>
              <Callout kind="invariant" title="Width + Depth + Permutation Record Subtyping">
                In record calculi, subtyping is reflexive (<MathFormula tex="T <: T" />) and transitive (
                <MathFormula tex="S <: U \land U <: T \implies S <: T" />
                ). Adding fields (width), reordering fields (permutation), and covariantly narrowing{' '}
                <em>immutable</em> fields (depth) all preserve soundness because the consumer only reads existing
                fields.
              </Callout>
            </>
          ),
          terms: ['Subtyping (S <: T)', 'Subsumption Rule', 'Liskov Substitution Principle (LSP)'],
          references: [
            {
              label: 'A Behavioral Notion of Subtyping',
              authors: 'Liskov, B. H. & Wing, J. M.',
              venue: 'ACM TOPLAS, 16(6), pp. 1811–1841',
              year: 1994,
            },
            {
              label: 'A Semantics of Multiple Inheritance',
              authors: 'Cardelli, L.',
              venue: 'Information and Computation, 76(2–3), pp. 138–164',
              year: 1988,
            },
          ],
        },
        {
          id: 'function-subtyping-variance',
          title: 'Function Subtyping: Contravariant Inputs, Covariant Outputs',
          subtitle: 'Why arrows flip direction on arguments (T₁ <: S₁) and preserve direction on returns (S₂ <: T₂)',
          tag: 'Mechanism · Variance',
          fragments: 0,
          takeaway:
            'A function S₁ → S₂ can substitute for T₁ → T₂ iff it demands LESS (T₁ <: S₁, contravariant) and promises MORE (S₂ <: T₂, covariant).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FunctionVarianceSvg />
              <Derivation
                title="Deriving Arrow Subtyping (S₁ → S₂) <: (T₁ → T₂) from Application Preservation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Goal: Caller Expects f : T₁ → T₂, We Supply g : S₁ → S₂',
                    tex: '\\text{Caller builds } f(x) \\text{ where } \\Gamma \\vdash x : T_1 \\text{ and expects result } : T_2',
                    note: 'By T-Sub, substituting g for f is sound iff g(x) type-checks and returns a subtype of T₂.',
                  },
                  {
                    label: 'Input Position (Contravariance — Flip the Inequality)',
                    tex: '\\Gamma \\vdash x : T_1 \\;\\land\\; T_1 <: S_1 \\implies \\Gamma \\vdash x : S_1 \\quad (\\text{safe to pass } x \\text{ to } g)',
                    note: 'g must accept at least everything the caller might pass! If caller passes Dog (T₁), g accepting Animal (S₁) works; g demanding Poodle would crash on a Husky.',
                  },
                  {
                    label: 'Output Position (Covariance — Keep the Inequality)',
                    tex: '\\Gamma \\vdash g(x) : S_2 \\;\\land\\; S_2 <: T_2 \\implies \\Gamma \\vdash g(x) : T_2 \\quad (\\text{safe for caller})',
                    note: 'g’s actual return S₂ must be at least as specific as T₂. Returning PersianCat (S₂) satisfies a caller expecting Cat (T₂).',
                  },
                  {
                    label: 'S-Arrow Subtyping Rule (Pierce TAPL §15.2)',
                    tex: '\\frac{T_1 <: S_1 \\qquad S_2 <: T_2}{S_1 \\to S_2 \\;<:\\; T_1 \\to T_2}',
                    note: 'Mnemonic: "Be liberal in what you accept (contravariant), conservative in what you emit (covariant)."',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                What happens with <strong>higher-order functions</strong> (a function taking a callback)? Notice that
                variance flips <em>twice</em> (negative × negative = positive)!
              </p>
              <p>
                Suppose <code>applyToCat(cb: Cat → String)</code> takes a callback <code>cb</code>. Here{' '}
                <code>cb</code> is in a contravariant position, and <code>cb</code>’s parameter <code>Cat</code> is in
                a contravariant position inside <code>cb</code>! Two flips make <code>Cat</code>{' '}
                <strong>covariant</strong> relative to <code>applyToCat</code>’s parameter: passing{' '}
                <code>cb : PersianCat → String</code> is <em>unsafe</em> (<code>applyToCat</code> might pass a{' '}
                <code>SiameseCat</code>), whereas passing <code>cb : Animal → String</code> is safe (and wait—Wait:
                <code>Animal → String &lt;: Cat → String</code>, so <code>applyToCat</code> taking <code>Animal → String</code>{' '}
                accepts fewer callbacks than one taking <code>Cat → String</code>, which makes <code>(Cat → String) → Int</code>{' '}
                a subtype of <code>(PersianCat → String) → Int</code>!). Checking sign parity (count arrows to the left
                of <code>→</code>) always gives the exact variance!
              </p>
            </>
          ),
          terms: ['Covariance', 'Contravariance'],
          references: [
            {
              label: 'Types and Programming Languages (TAPL), Ch. 15.2',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press',
              year: 2002,
            },
          ],
        },
        {
          id: 'mutable-container-invariance',
          title: 'The Mutable Container Trap: Why Array<Cat> <: Array<Animal> Is Unsound',
          subtitle: 'Reading is covariant, writing is contravariant—together they force strict invariance',
          tag: 'Mechanism · Invariance',
          fragments: 0,
          takeaway:
            'Any type constructor F<T> that supports both reading T (covariant) and writing T (contravariant) MUST be invariant: F<S> <: F<T> holds only if S ≡ T.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MutableVarianceTrapSvg />
              <CodeWalkthrough
                title="Rust Lifetime Variance: Covariant &amp;'a T vs. Invariant &amp;'a mut T"
                filename="variance_soundness.rs"
                language="rust"
                code={`// Subtyping in Rust comes from lifetimes: 'static <: 'a (lives longer = subtype!)
fn read_covariant<'a>(r: &'a str) -> &'a str { r }

fn overwrite_trap<'a>(target: &mut &'a str, val: &'a str) {
    *target = val; // writes a short-lived &'a str into target!
}

fn demo<'short>(s: &'short str) {
    let mut long: &'static str = "forever";
    // read_covariant(&long) compiles: &'static str <: &'short str (COVARIANT)
    let _ok: &'short str = read_covariant(long);

    // overwrite_trap(&mut long, s);  // COMPILE ERROR!
    // If &mut T were covariant, &mut &'static str <: &mut &'short str
    // would overwrite \`long\` with \`s\` and dangle after \`demo\` returns!
}`}
                steps={[
                  {
                    title: "Rust's Subtype Lattice: 'long <: 'short",
                    tag: 'Lifetime Subtyping',
                    lines: [1, 2],
                    explanation:
                      "In Rust, a longer lifetime 'static can substitute anywhere a shorter lifetime 'a is expected, so &'static str <: &'a str.",
                  },
                  {
                    title: 'Shared Reference &T Is Covariant',
                    tag: 'Covariance',
                    lines: [10, 11],
                    explanation:
                      "Because &'a str is read-only, passing &'static str where &'short str is expected is completely sound: reading a forever-valid string during 'short never dangles.",
                  },
                  {
                    title: 'Mutable Reference &mut T Must Be Invariant',
                    tag: 'Invariance',
                    lines: [4, 5, 6, 13, 14, 15],
                    explanation:
                      'overwrite_trap writes val: &\'short str through target. If &mut T were covariant, target could alias &mut &\'static str and leave `long` pointing to freed `s`! Rust makes &mut T invariant over T to reject this statically.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Historical context: when Java 1.0 (1995) and C# 1.0 launched without generics, they made arrays{' '}
                <strong>covariant</strong> (<code>String[] &lt;: Object[]</code>) so utility methods like{' '}
                <code>Arrays.sort(Object[])</code> could accept any object array. The price was a runtime store check (
                <code>ArrayStoreException</code>) on every array write—and when Java 5 added generics, the designers
                learned the lesson and made <code>List&lt;T&gt;</code> <strong>invariant</strong> (using{' '}
                <em>use-site variance</em> wildcards <code>? extends T</code> for read-only covariance and{' '}
                <code>? super T</code> for write-only contravariance).
              </p>
              <Callout kind="production" title="Declaration-Site vs. Use-Site Variance in Modern Languages">
                <ul>
                  <li>
                    <strong>Declaration-site variance</strong> (Scala <code>+T</code>/<code>-T</code>, Kotlin{' '}
                    <code>out T</code>/<code>in T</code>, C# <code>out</code>/<code>in</code>): library authors mark
                    read-only producers covariant and write-only consumers contravariant once on the interface.
                  </li>
                  <li>
                    <strong>TypeScript caveat:</strong> TypeScript intentionally makes method parameters{' '}
                    <strong>bivariant</strong> (and arrays covariant) for ergonomics unless <code>strictFunctionTypes</code>{' '}
                    is enabled on function-type properties!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Invariance', 'Covariance', 'Contravariance'],
          references: [
            {
              label: 'Types and Programming Languages (TAPL), Ch. 15.5 (References)',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press',
              year: 2002,
            },
            {
              label: 'The Rustonomicon: Subtyping and Variance',
              authors: 'The Rust Project Developers',
              venue: 'doc.rust-lang.org/nomicon/subtyping.html',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-subtyping-variance',
          title: 'Diagnostic Check: Function Subtyping & Container Variance',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Functions are contravariant in arguments and covariant in return types; mutable references/containers supporting both read and write are strictly invariant.',
          visual: (
            <CheckQuestion
              scenario="Given Animal :> Dog :> Puppy and Bird <: Animal. A higher-order function `register` expects a callback of type `(Dog) -> Animal`."
              prompt="Which callback type is a VALID subtype of `(Dog) -> Animal` (safe to pass to `register`), assuming strict sound subtyping?"
              options={[
                {
                  id: 'a',
                  label: '(Puppy) -> Dog',
                  detail: 'Both input and output are narrowed covariantly.',
                },
                {
                  id: 'b',
                  label: 'MutCell<Dog> -> Animal (if MutCell is covariant)',
                  detail: 'Covariant mutable cells preserve soundness everywhere.',
                },
                {
                  id: 'c',
                  label: '(Puppy) -> Animal',
                  detail: 'Parameter Puppy <: Dog safely handles any Dog passed by register.',
                },
                {
                  id: 'd',
                  label: '(Animal) -> Dog',
                  detail: 'Parameter Animal :> Dog (contravariant) accepts any Dog, and return Dog <: Animal (covariant) satisfies any caller expecting Animal.',
                },
              ]}
              correctId="d"
              explanation="By S-Arrow, (S₁ → S₂) <: (Dog → Animal) requires Dog <: S₁ (contravariant input: S₁ must be Dog or a supertype like Animal) AND S₂ <: Animal (covariant output: S₂ must be Animal or a subtype like Dog). Option A and C fail because a callback expecting `Puppy` would crash if `register` passes an adult `Dog`!"
            />
          ),
          notes: (
            <p>
              Notice how checking concrete instances prevents confusion: <code>register</code> promises to pass a{' '}
              <code>Dog</code> (say, a <code>Bulldog</code>) to your callback, and promises to treat whatever your
              callback returns as an <code>Animal</code>. Only <code>(Animal) -&gt; Dog</code> can safely accept any{' '}
              <code>Dog</code> and return a valid <code>Animal</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
