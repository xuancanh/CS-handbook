import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';
import { BorrowCheckerAliasLab } from './labs/BorrowCheckerAliasLab';

function SubstructuralTypesSvg() {
  const rows = [
    {
      name: 'Unrestricted (Standard)',
      weak: '✓ Drop freely',
      contr: '✓ Duplicate freely',
      uses: '0, 1, or ∞ times',
      ex: 'Java, Go, Haskell (needs GC / RC)',
      tone: 'muted' as const,
    },
    {
      name: 'Affine (Rust Move Types)',
      weak: '✓ Drop via RAII',
      contr: '✗ No silent copy',
      uses: 'At most 1× (≤ 1)',
      ex: 'Rust Box<T>, File, &mut T',
      tone: 'accent' as const,
    },
    {
      name: 'Linear (Session / LinearHaskell)',
      weak: '✗ Must consume!',
      contr: '✗ No silent copy',
      uses: 'Exactly 1× (= 1)',
      ex: 'MustDrop tokens, session channels',
      tone: 'purple' as const,
    },
    {
      name: 'Relevant',
      weak: '✗ Must use ≥ 1',
      contr: '✓ Duplicate freely',
      uses: 'At least 1× (≥ 1)',
      ex: 'Unused-variable error / resource audit',
      tone: 'ok' as const,
    },
  ];

  const toneColors = (t: 'muted' | 'accent' | 'purple' | 'ok') => {
    if (t === 'accent') return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', fg: 'var(--accent)' };
    if (t === 'purple') return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', fg: 'var(--purple)' };
    if (t === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', fg: 'var(--ok)' };
    return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', fg: 'var(--text-muted)' };
  };

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Taxonomy of substructural type systems showing Weakening (drop) and Contraction (duplicate) rules across Unrestricted, Affine, Linear, and Relevant types"
    >
      <rect x="12" y="10" width="796" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Substructural Lattice: Restricting Gentzen’s Weakening (Drop) &amp; Contraction (Duplicate)
      </text>
      <text x="28" y="48" fontSize="9.6" fill="var(--text-muted)">
        Garbage Collection (GC) / Reference Counting (RC) vs. Resource Acquisition Is Initialization (RAII) static ownership
      </text>

      {/* Column headers */}
      <text x="34" y="68" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        TYPE SYSTEM
      </text>
      <text x="260" y="68" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        WEAKENING (DROP)
      </text>
      <text x="404" y="68" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CONTRACTION (DUP)
      </text>
      <text x="546" y="68" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CARDINALITY
      </text>
      <text x="654" y="68" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        EXAMPLE
      </text>

      {rows.map((r, idx) => {
        const y = 76 + idx * 34;
        const c = toneColors(r.tone);
        return (
          <g key={r.name}>
            <rect x="26" y={y} width="768" height="28" rx="6" fill={c.fill} stroke={c.stroke} strokeWidth="1.2" />
            <text x="34" y={y + 18} fontSize="10" fontWeight="700" fill={c.fg}>
              {r.name}
            </text>
            <text x="260" y={y + 18} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.weak}
            </text>
            <text x="404" y={y + 18} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.contr}
            </text>
            <text x="546" y={y + 18} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={c.fg}>
              {r.uses}
            </text>
            <text x="654" y={y + 18} fontSize="9.2" fill="var(--text-secondary)">
              {r.ex}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ExclusivityXorMutabilitySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Rust Aliasing XOR Mutability invariant contrasting shared immutable borrows (&T) against exclusive mutable borrows (&mut T) and preventing Vec iterator invalidation"
    >
      {/* Left: Shared Readers */}
      <rect x="12" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        Mode A: Aliasing Without Mutation (&amp;T — Shared)
      </text>
      <text x="28" y="48" fontSize="9.6" fill="var(--text-muted)">
        &amp;T implements Copy: unlimited concurrent readers, zero writers
      </text>

      <rect x="28" y="64" width="110" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="83" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        r1: &amp;Vec
      </text>
      <rect x="150" y="64" width="110" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="205" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        r2: &amp;Vec
      </text>
      <rect x="272" y="64" width="110" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="327" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        r3: &amp;Vec
      </text>

      <rect x="28" y="114" width="354" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="205" y="131" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Heap Buffer: [ 10, 20, 30 ] (Frozen — Read-Only)
      </text>
      <text x="205" y="145" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        v.push(40) rejected at compile time while r1..r3 are live!
      </text>

      <rect x="28" y="162" width="354" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="205" y="178" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Prevents C++ Iterator Invalidation &amp; Data Races
      </text>
      <text x="205" y="191" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        No writer can reallocate the backing buffer underneath readers
      </text>

      {/* Right: Exclusive Writer */}
      <rect x="420" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        Mode B: Mutation Without Aliasing (&amp;mut T — Exclusive)
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        &amp;mut T is affine (moved/reborrowed, never Copy): 1 active path
      </text>

      <rect x="436" y="64" width="166" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="519" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w1: &amp;mut Vec (ACTIVE)
      </text>

      <rect x="616" y="64" width="174" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="703" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        r_elem: &amp;i32 (BLOCKED)
      </text>

      <rect x="436" y="114" width="354" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="131" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Heap Buffer: Reallocates [ 10, 20, 30, 40 ] Safely
      </text>
      <text x="613" y="145" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Compiler guarantees w1 is the SOLE reachable handle to buffer
      </text>

      <rect x="436" y="162" width="354" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="613" y="178" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Optimizer Bonus: LLVM emits `noalias` on &amp;mut T
      </text>
      <text x="613" y="191" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Registers cache *w1 across calls without alias reload stalls
      </text>
    </svg>
  );
}

function PoloniusProblemCase3Svg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Polonius path-sensitive loan tracking solving NLL Problem Case 3 in conditional return from HashMap::get_mut"
    >
      <defs>
        <marker id="pol-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="pol-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: CFG Split */}
      <rect x="12" y="10" width="388" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.6" fontWeight="700" fill="var(--text)">
        A. NLL Problem Case #3 (Conditional Return CFG)
      </text>
      <text x="28" y="48" fontSize="9.5" fill="var(--text-muted)">
        Loan L0 (&amp;mut map) created at match; only 1 arm returns it!
      </text>

      <rect x="100" y="60" width="212" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="206" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P0: match map.get_mut(&amp;k)
      </text>
      <text x="206" y="89" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Issues Loan L0 into origin &apos;v
      </text>

      <line x1="154" y1="94" x2="104" y2="118" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#pol-arr-purple)" />
      <line x1="258" y1="94" x2="308" y2="118" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#pol-arr-ok)" />

      <rect x="26" y="122" width="156" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="104" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Some(v) =&gt; return v
      </text>
      <text x="104" y="156" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        &apos;v flows into &apos;ret (L0 live)
      </text>

      <rect x="224" y="122" width="160" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="304" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        None =&gt; fallthrough
      </text>
      <text x="304" y="156" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        v unused; L0 dead here!
      </text>

      <rect x="224" y="174" width="160" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="304" y="193" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        map.insert(k, default)
      </text>

      {/* Right: NLL vs Polonius */}
      <rect x="414" y="10" width="394" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="430" y="32" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        B. Why NLL Rejects &amp; Polonius Accepts
      </text>
      <text x="430" y="48" fontSize="9.5" fill="var(--text-muted)">
        Region-as-point-set (NLL) vs. Origin-contains-loan Datalog (Polonius)
      </text>

      <rect x="430" y="62" width="362" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="442" y="80" fontSize="10" fontWeight="700" fill="var(--danger)">
        1. NLL (2018): Coarse Outlives Constraint &apos;v: &apos;ret
      </text>
      <text x="442" y="96" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &apos;ret is a caller lifetime (active at ALL CFG points in fn!)
      </text>
      <text x="442" y="112" fontSize="9.2" fill="var(--text-secondary)">
        → &apos;v inherits &apos;ret → L0 appears live on None path → E0499!
      </text>

      <rect x="430" y="136" width="362" height="68" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="442" y="154" fontSize="10" fontWeight="700" fill="var(--ok)">
        2. Polonius: Flow-Sensitive Origin Sets Per CFG Edge
      </text>
      <text x="442" y="170" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        subset(&apos;v, &apos;ret) holds ONLY inside Some(v) block, NOT None!
      </text>
      <text x="442" y="186" fontSize="9.1" fill="var(--text-secondary)">
        → origin_contains_loan_on_entry(P_insert, O, L0) = false → OK!
      </text>
    </svg>
  );
}

function StackedBorrowsSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Stacked Borrows execution trace showing borrow stack pushes for raw pointers and Undefined Behavior in Miri when an invalidated tag is dereferenced"
    >
      {/* Step 1 */}
      <rect x="12" y="10" width="252" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Derive p1 from &amp;mut x
      </text>
      <text x="26" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        p1 = &amp;mut x as *mut i32
      </text>

      <rect x="28" y="64" width="220" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="138" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [TOP] Tag #1: SRW (p1)
      </text>
      <text x="138" y="95" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        SharedReadWrite (SRW)
      </text>

      <rect x="28" y="112" width="220" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="138" y="129" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [0] Tag #0: Unique (x)
      </text>
      <text x="138" y="143" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Root owner tag
      </text>

      <text x="138" y="180" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Stack grows upward per reborrow
      </text>

      {/* Step 2 */}
      <rect x="284" y="10" width="252" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="298" y="31" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Reborrow &amp;mut x for p2
      </text>
      <text x="298" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        p2 = &amp;mut x as *mut i32
      </text>

      <rect x="300" y="64" width="220" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="410" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        [TOP] Tag #2: SRW (p2)
      </text>
      <text x="410" y="95" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Newly pushed via #0
      </text>

      <rect x="300" y="112" width="220" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="410" y="129" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ✗ Tag #1 POPPED!
      </text>
      <text x="410" y="143" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Using #0 evicts items above #0
      </text>

      <rect x="300" y="160" width="220" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="410" y="177" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [0] Tag #0: Unique (x)
      </text>
      <text x="410" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Parent touched to create p2
      </text>

      {/* Step 3 */}
      <rect x="556" y="10" width="252" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="570" y="31" fontSize="11" fontWeight="700" fill="var(--danger)">
        3. Write *p1 = 1 → Miri UB!
      </text>
      <text x="570" y="46" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Mid-level IR Interpreter (Miri)
      </text>

      <rect x="572" y="64" width="220" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="682" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Undefined Behavior (UB)
      </text>
      <text x="682" y="100" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Tag #1 missing from stack!
      </text>
      <text x="682" y="115" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Stack only contains [#0, #2]
      </text>

      <rect x="572" y="138" width="220" height="60" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="682" y="156" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Why Miri Matters for LLVM
      </text>
      <text x="682" y="172" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        LLVM assumes noalias across #1/#2
      </text>
      <text x="682" y="187" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        and may reorder *p1 and *p2!
      </text>
    </svg>
  );
}

export const ownershipLifetimesAndBorrowsTopic: Topic = {
  id: 'ownership-lifetimes-and-borrows',
  number: '7.2',
  title: 'Substructural Types, Borrow Checking & Aliasing Models',
  summary:
    'From Affine and Linear substructural type rules to Rust’s Aliasing XOR Mutability invariant, Non-Lexical Lifetimes (NLL), Polonius origin dataflow, and Stacked Borrows / Tree Borrows UB detection in Miri.',
  status: 'ready',
  sections: [
    {
      id: 'substructural-types-ownership-sec',
      number: '7.2.1',
      title: 'Substructural Type Systems: Affine, Linear & Ownership',
      depth: 'concept',
      summary:
        'Dropping Contraction and Weakening in Gentzen sequent calculus to prevent use-after-free and double-free statically without Garbage Collection (GC).',
      prerequisites: ['Type soundness (Progress & Preservation, Chapter 4)'],
      terms: [
        'Substructural Type System',
        'Affine Type',
        'Linear Type',
        'Weakening & Contraction',
        'Aliasing XOR Mutability',
      ],
      slides: [
        {
          id: 'substructural-types-structural-rules',
          title: 'Substructural Type Systems: Linear vs. Affine Resource Rules',
          subtitle: 'Restricting Weakening (discarding) and Contraction (duplicating) turns types into compile-time memory proofs',
          tag: 'Concept · Substructural Types',
          fragments: 0,
          takeaway:
            'Linear types require consuming values exactly once (no Weakening, no Contraction); Affine types (like Rust move types) allow implicit dropping via RAII while forbidding silent duplication (at most once).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SubstructuralTypesSvg />

              <Derivation
                title="Gentzen Structural Rules & Why Rust Chose Affine Over Strict Linear"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Contraction (Duplication): Γ, x:A, y:A ⊢ e  ⇒  Γ, z:A ⊢ e[z/x, z/y]',
                    tex: '\\text{Drop Contraction} \\implies \\text{move semantics (at most 1 live owner of } z\\text{)}',
                    note: 'Without Contraction, passing a non-Copy value transfers ownership once; double-free becomes unrepresentable in safe code.',
                  },
                  {
                    label: 'Weakening (Discarding): Γ ⊢ e  ⇒  Γ, x:A ⊢ e',
                    tex: '\\text{Keep Weakening (Affine)} \\implies \\text{implicit } \\texttt{Drop::drop}(x) \\text{ at scope exit / panic}',
                    note: 'Resource Acquisition Is Initialization (RAII) inserts deterministic destructor calls automatically on early returns or stack unwinding.',
                  },
                  {
                    label: 'Strict Linear (Drop Weakening Too): Use x Exactly Once',
                    tex: '\\Gamma_1 \\vdash e_1 : A \\multimap B \\quad \\Gamma_2 \\vdash e_2 : A \\implies \\Gamma_1, \\Gamma_2 \\vdash e_1\\,e_2 : B',
                    note: 'Linear types guarantee a transaction or one-shot channel is NEVER forgotten, but panic unwinding breaks strict linearity unless paired with explicit destructors.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Jean-Yves Girard&apos;s <strong>Linear Logic</strong> (1987) revealed that standard intuitionistic logic
                silently assumes two structural bookkeeping rules: <em>Contraction</em> (use a hypothesis multiple times)
                and <em>Weakening</em> (ignore a hypothesis). By splitting the context into disjoint partitions{' '}
                <code>Γ₁, Γ₂</code> instead of sharing <code>Γ</code>, types suddenly model physical resources (memory
                buffers, file descriptors, locks, network protocols)!
              </p>
              <p>
                <strong>Practical gap:</strong> Strictly linear types are awkward in systems languages with exceptions or
                panics (<code>?</code> early return would violate "must consume"!). Thus Rust uses an{' '}
                <strong>affine</strong> core enhanced with <code>#[must_use]</code> lints and RAII <code>Drop</code>,
                while languages like Haskell (<code>LinearTypes</code>) and Austral explore explicit linear protocols.
              </p>
            </>
          ),
          terms: ['Substructural Type System', 'Affine Type', 'Linear Type', 'Weakening & Contraction'],
          references: [
            {
              label: 'Linear Logic',
              authors: 'Girard, J.-Y.',
              venue: 'Theoretical Computer Science, 50(1), pp. 1–101',
              year: 1987,
            },
            {
              label: 'Substructural Type Systems (Chapter 1 of Advanced Topics in Types and Programming Languages)',
              authors: 'Walker, D.',
              venue: 'MIT Press',
              year: 2005,
            },
          ],
        },
        {
          id: 'rust-ownership-and-exclusivity',
          title: 'Ownership, Move Semantics & Aliasing XOR Mutability',
          subtitle: 'Shared reads (&T) and exclusive writes (&mut T) eliminate iterator invalidation and data races at compile time',
          tag: 'Concept · Exclusivity Invariant',
          fragments: 2,
          takeaway:
            'Every memory bug from aliasing mutable state collapses under one invariant: at any program point, a location may have many &T readers OR one &mut T writer—never both.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ExclusivityXorMutabilitySvg />

              <Fragment index={1}>
                <Callout kind="invariant" title="Aliasing XOR Mutability (Single-Threaded & Multi-Threaded)">
                  Notice that <code>&amp;mut T</code> is not merely "mutable"—it is <strong>exclusive</strong> (unaliased).
                  Because no other handle can read or write through a conflicting path while <code>&amp;mut T</code> is live,
                  even single-threaded bugs like <code>Vec</code> reallocation invalidating an element pointer, enum
                  tag-switching mid-match, or comparator re-entrancy become impossible in safe Rust!
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="research" title="RustBelt Soundness Proof: Semantic Types + Separation Logic">
                  Standard syntactic Progress &amp; Preservation (Chapter 4) cannot verify <code>unsafe</code> internals
                  like <code>RefCell&lt;T&gt;</code>, <code>Mutex&lt;T&gt;</code>, or <code>Arc&lt;T&gt;</code>. Jung et al.
                  (POPL 2018) built <strong>RustBelt</strong> in Iris (higher-order concurrent separation logic), proving
                  ownership invariants semantically so interior mutability preserves global safety!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the exclusivity diagram above: on the left, any number of shared immutable
                references (<code>&amp;T</code>) may alias the same memory safely because none of them can mutate or
                reallocate it. On the right, a single mutable reference (<code>&amp;mut T</code>) holds exclusive
                access—preventing iterator invalidation, union tag tearing, and data races simultaneously.
              </p>
              <p>
                Think of <code>&amp;T</code> and <code>&amp;mut T</code> as compile-time reader–writer locks with zero
                runtime atomic instructions! When a type implements <code>UnsafeCell&lt;T&gt;</code> (e.g.,{' '}
                <code>Cell</code>, <code>RefCell</code>, <code>Mutex</code>, <code>AtomicUsize</code>), it opts out of
                shallow immutability under <code>&amp;T</code> by restoring the exclusivity check at runtime (dynamically
                via borrow flags or hardware locks).
              </p>
            </>
          ),
          terms: ['Aliasing XOR Mutability', 'RustBelt'],
          references: [
            {
              label: 'RustBelt: Securing the Foundations of the Rust Programming Language',
              authors: 'Jung, R., Jourdan, J.-H., Krebbers, R. & Dreyer, D.',
              venue: 'ACM POPL (PACMPL 2), Article 66',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-substructural-ownership',
          title: 'Diagnostic Check: Linear vs. Affine Types & Exclusivity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Affine types permit Weakening (implicit Drop) while forbidding Contraction (duplication); strict Linear types forbid both and require explicit consumption.',
          visual: (
            <CheckQuestion
              scenario="A systems language wants to prevent double-free bugs statically without Garbage Collection (GC), while still allowing early `return Err(e)` statements to clean up local `File` handles automatically."
              prompt="Which substructural discipline fits this design, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Strict Linear types — because Weakening drops File implicitly on early return',
                  detail: 'Linear types allow implicit dropping while preventing duplication.',
                },
                {
                  id: 'b',
                  label: 'Affine types — forbidding Contraction (no silent copies) while retaining Weakening via deterministic RAII Drop',
                  detail: 'Values are used at most once, and scope exit / unwinding invokes Drop::drop automatically.',
                },
                {
                  id: 'c',
                  label: 'Relevant types — allowing Contraction so multiple owners can free File concurrently',
                  detail: 'Relevant types forbid Weakening and encourage shared aliasing.',
                },
                {
                  id: 'd',
                  label: 'Unrestricted types with #[must_use] — because ownership is purely a runtime check',
                  detail: 'Unrestricted types prevent double-free without removing Contraction.',
                },
              ]}
              correctId="b"
              explanation="Removing Contraction guarantees each non-Copy resource has a single owner (at most one use -> no double-free), while keeping Weakening lets the compiler insert deterministic RAII `Drop::drop` calls whenever a variable goes out of scope early (such as on `?` error propagation or panic unwinding). Strict Linear types forbid Weakening too, meaning early returns would be rejected unless every live resource were explicitly consumed along every error path."
            />
          ),
          notes: (
            <>
              <p>
                Keep the crisp mnemonics straight: <strong>Linear = 1</strong> (neither Weakening nor Contraction),{' '}
                <strong>Affine ≤ 1</strong> (Weakening ✓, Contraction ✗), <strong>Relevant ≥ 1</strong> (Weakening ✗,
                Contraction ✓), and <strong>Unrestricted = 0..∞</strong> (both ✓).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'nll-and-polonius-sec',
      number: '7.2.2',
      title: 'Borrow Checker Lifetimes: Lexical → NLL → Polonius',
      depth: 'mechanism',
      summary:
        'How Rust moved from syntactic lexical scopes to Control-Flow Graph (CFG) Non-Lexical Lifetimes (NLL), why NLL rejects Problem Case #3, and how Polonius solves it with origin-loan dataflow.',
      prerequisites: ['Section 7.2.1 (Aliasing XOR Mutability)', 'Basic Control-Flow Graph (CFG) intuition'],
      terms: [
        'Non-Lexical Lifetimes (NLL)',
        'Control-Flow Graph (CFG)',
        'Mid-level Intermediate Representation (MIR)',
        'Polonius',
        'Problem Case #3',
      ],
      slides: [
        {
          id: 'lexical-vs-nll-lifetimes',
          title: 'From Lexical Scopes to Non-Lexical Lifetimes (NLL)',
          subtitle: 'Modeling lifetimes as Mid-level Intermediate Representation (MIR) Control-Flow Graph (CFG) point sets',
          tag: 'Mechanism · NLL Borrow Checker',
          fragments: 0,
          takeaway:
            'Pre-2018 Lexical Lifetimes tied borrows to AST curly braces; Non-Lexical Lifetimes (NLL) compute liveness and outlives constraints directly on the MIR Control-Flow Graph so loans end immediately after their last use.',
          visual: (
            <CodeWalkthrough
              title="Lexical Lifetimes vs. Non-Lexical Lifetimes (NLL) on MIR CFG"
              filename="nll_lifetimes.rs"
              language="rust"
              code={`fn nll_demo(mut data: Vec<i32>) {
    let r = &mut data[0]; // Loan L0 starts (region 'r)
    *r += 10;             // Last use of r!
    // Pre-2018 Lexical: 'r lived until '}' -> ERROR!
    // Rust 2018+ NLL: r is dead -> L0 released here!
    data.push(42);        // Needs &mut data: Compiles!
    let slice = &data[..];
    println!("{:?}", slice);
} // Drop(data) runs here`}
              steps={[
                {
                  title: 'Loan Creation & Outlives Graph',
                  lines: [1, 2],
                  tag: 'MIR loan',
                  explanation:
                    'Borrowing &mut data[0] creates a loan L0 associated with region variable \'r. In Mid-level Intermediate Representation (MIR), every point in the Control-Flow Graph (CFG) tracks which regions must stay live.',
                },
                {
                  title: 'Last Use Kills Liveness of r',
                  lines: [3],
                  tag: 'liveness',
                  explanation:
                    'After *r += 10 executes, dataflow liveness analysis determines that variable r is never read or dropped again. Under Non-Lexical Lifetimes (NLL), \'r stops expanding along subsequent CFG edges.',
                },
                {
                  title: 'Lexical False Positive vs. NLL Acceptance',
                  lines: [4, 5, 6],
                  tag: 'NLL win',
                  explanation:
                    'Before Rust 2018, lifetimes were tied to Abstract Syntax Tree (AST) lexical scopes, keeping \'r alive until line 9 and rejecting data.push(42). NLL sees \'r does not contain line 6, so loan L0 does not conflict with &mut data.',
                },
                {
                  title: 'Scope-Exit Drop Still Checked as a Use',
                  lines: [7, 8, 9],
                  tag: 'dropck',
                  explanation:
                    'If a borrowed struct implements a custom Drop destructor (#[may_dangle] checks aside), dropping it at "}" counts as a use of its lifetime region, keeping its borrow alive until the drop point.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how Non-Lexical Lifetimes (NLL, RFC 2094) required lowering borrow checking from the syntactic
                Abstract Syntax Tree (AST) down to the <strong>Mid-level Intermediate Representation (MIR)</strong>{' '}
                Control-Flow Graph (CFG). Each region <code>&apos;a</code> is solved as the smallest set of CFG points
                satisfying:
              </p>
              <ol>
                <li>
                  <strong>Liveness constraints:</strong> Every CFG point where a reference of type{' '}
                  <code>&amp;&apos;a T</code> is live (used later or dropped) belongs to <code>&apos;a</code>.
                </li>
                <li>
                  <strong>Outlives constraints (<code>&apos;a: &apos;b</code>):</strong> Whenever an assignment or function
                  call requires <code>&apos;a</code> to outlive <code>&apos;b</code> at point <code>P</code>,{' '}
                  <code>&apos;a</code> must include every point reachable from <code>P</code> within <code>&apos;b</code>.
                </li>
              </ol>
            </>
          ),
          terms: ['Non-Lexical Lifetimes (NLL)', 'Mid-level Intermediate Representation (MIR)', 'Control-Flow Graph (CFG)'],
          references: [
            {
              label: 'Rust RFC 2094: Non-lexical lifetimes (NLL)',
              authors: 'Matsakis, N.',
              venue: 'Rust Lang RFCs',
              year: 2017,
            },
            {
              label: 'Oxide: The Essence of Rust',
              authors: 'Weiss, A., Gierczak, O., Patterson, D. & Ahmed, A.',
              venue: 'arXiv:1903.00982',
              year: 2019,
            },
          ],
        },
        {
          id: 'polonius-nll-problem-case-3',
          title: 'NLL’s Blind Spot (Problem Case #3) & Polonius Origin Dataflow',
          subtitle: 'Why representing lifetimes as CFG point sets breaks on conditional returns, and how Polonius tracks loans per edge',
          tag: 'Mechanism · Polonius',
          fragments: 0,
          takeaway:
            'NLL conflates a region with a single global CFG point set so returning a borrow on one branch leaks it onto sibling branches; Polonius tracks origin-contains-loan relations per CFG point, accepting Problem Case #3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PoloniusProblemCase3Svg />

              <Derivation
                title="Polonius Formulation: From Region Point-Sets to Origin-Loan Dataflow"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Loans & Origins Replace Point-Set Lifetimes',
                    tex: '\\text{Origin } O \\subseteq \\mathcal{P}(\\text{Loan}), \\quad L_0 = \\text{borrow}(\\&\\text{mut } map)',
                    note: 'Instead of asking "which CFG points belong to \'r?", Polonius asks "which Loans can Origin O currently point to at CFG point P?"',
                  },
                  {
                    label: '2. Edge-Specific Subset Constraints',
                    tex: '\\text{subset}(P_{\\text{Some}},\\, O_v,\\, O_{\\text{ret}}) \\quad \\land \\quad \\neg\\,\\text{subset}(P_{\\text{None}},\\, O_v,\\, O_{\\text{ret}})',
                    note: 'The outlives relation O_v ⊆ O_ret is recorded ONLY inside the Some(v) arm where `return v` executes—never on the None branch!',
                  },
                  {
                    label: '3. Datalog Fixpoint: origin_contains_loan_on_entry(P, O, L)',
                    tex: '\\text{loan\\_live\\_at}(P, L) \\iff \\exists O.\\; \\text{origin\\_live\\_on\\_entry}(P, O) \\land \\text{origin\\_contains\\_loan\\_on\\_entry}(P, O, L)',
                    note: 'At map.insert(k, default) on the None path, O_ret is live (it is the return region), yet O_ret contains ∅ on that path—so L0 is dead and insert succeeds!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Every Rust systems programmer eventually hits <strong>NLL Problem Case #3</strong> when writing an entry
                cache lookup (`match map.get_mut(&amp;k)` returning `Some(v)` early and inserting on `None`). Without
                Polonius, you have to work around it with `if map.contains_key(&amp;k) &#123; return map.get_mut(&amp;k).unwrap(); &#125;`
                (doing two hash lookups!) or the `entry` API.
              </p>
              <p>
                <strong>Polonius</strong> (Matsakis 2018; actively evolving toward `rustc -Zpolonius=next` using
                location-insensitive/sensitive Datalog and placeholder graphs) eliminates Problem Case #3 cleanly by
                propagating sets of loans along CFG edges instead of collapsing a lifetime into a single set of points.
              </p>
            </>
          ),
          terms: ['Polonius', 'Problem Case #3'],
          references: [
            {
              label: 'An Alias-Based Formulation of the Borrow Checker (Polonius)',
              authors: 'Matsakis, N.',
              venue: 'Small Cult Following / Rust Internals Design',
              year: 2018,
            },
            {
              label: 'A Lightweight Formalism for Reference Lifetimes and Borrowing in Rust',
              authors: 'Pearce, D. J.',
              venue: 'ACM TOPLAS, 43(1), Article 3',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-nll-polonius',
          title: 'Diagnostic Check: Non-Lexical Lifetimes vs. Polonius',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'NLL fails on Problem Case #3 because an outlives constraint into a caller return lifetime infects the entire function CFG, whereas Polonius restricts loan flow to the specific returning branch.',
          visual: (
            <CheckQuestion
              scenario="In `fn lookup_or_init(m: &mut HashMap<u64, String>, k: u64) -> &mut String`, the `Some(v)` arm executes `return v;` and the `None` arm falls through to `m.insert(k, String::new());`."
              prompt="Why does Rust’s Non-Lexical Lifetimes (NLL) checker reject `m.insert(...)` while Polonius accepts it?"
              options={[
                {
                  id: 'a',
                  label: 'NLL only checks Abstract Syntax Tree (AST) lexical blocks, whereas Polonius lowers code to MIR Control-Flow Graphs',
                  detail: 'NLL lacks MIR CFG support completely.',
                },
                {
                  id: 'b',
                  label: 'Polonius lowers &mut HashMap into a runtime RefCell borrow guard exclusively on the None fallthrough',
                  detail: 'Polonius inserts runtime borrow counters on fallthrough.',
                },
                {
                  id: 'c',
                  label: 'NLL forbids returning &mut references from any match arm once a fallback None branch also exists',
                  detail: 'Any match returning a mutable reference is invalid in NLL.',
                },
                {
                  id: 'd',
                  label: 'NLL leaks return-region \'ret across None, whereas Polonius tracks per-edge loans so L0 dies before m.insert',
                  detail: 'Polonius separates the Some(v) return edge from the None fallthrough edge.',
                },
              ]}
              correctId="d"
              explanation="NLL already runs on the MIR CFG (so Option A is false), and it allows returning `&mut` from a `match` when no subsequent mutation occurs on `None` (Option C is false). NLL’s limitation on Problem Case #3 is that `'ret` is a free/caller region active at every point in the function; constraining `'v: 'ret` forces `'v` (and its loan `L0`) to include all points of `'ret`, spilling onto the `None` branch! Polonius solves this by tracking which loans an origin can contain at each CFG point, proving `L0` never reaches `m.insert` on the `None` path."
            />
          ),
          notes: (
            <>
              <p>
                Observe how both NLL and Polonius uphold the exact same memory-safety invariant: at{' '}
                <code>m.insert(k, ...)</code>, no live reference into <code>m</code> actually exists at runtime. Polonius
                is strictly more expressive (fewer false positives) without weakening soundness!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'stacked-tree-borrows-miri-sec',
      number: '7.2.3',
      title: 'Unsafe Rust, Stacked & Tree Borrows & Miri UB Detection',
      depth: 'sota',
      summary:
        'What happens when raw pointers bypass the borrow checker in unsafe Rust, how Stacked Borrows and Tree Borrows define aliasing Undefined Behavior (UB), and tracing borrows interactively in BorrowCheckerAliasLab.',
      prerequisites: ['Section 7.2.2 (NLL & Polonius)', 'Raw pointers (*const T, *mut T)'],
      terms: [
        'Undefined Behavior (UB)',
        'Miri (MIR Interpreter)',
        'Stacked Borrows',
        'Tree Borrows',
        'Protector',
      ],
      slides: [
        {
          id: 'unsafe-rust-miri-stacked-borrows',
          title: 'Unsafe Rust, Stacked Borrows & Aliasing UB in Miri',
          subtitle: 'How the Mid-level Intermediate Representation Interpreter (Miri) enforces borrow-tag stacks across raw pointers',
          tag: 'Internals · Stacked Borrows',
          fragments: 2,
          takeaway:
            'Safe Rust proves aliasing statically, but unsafe raw pointers still obey runtime provenance rules: Stacked Borrows maintains a per-byte tag stack and flags popped-tag accesses as Undefined Behavior (UB) in Miri.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StackedBorrowsSvg />

              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Raw Pointer Aliasing Causes Real Miscompilations">
                  The Low-Level Virtual Machine (LLVM) backend receives <code>noalias</code> metadata on Rust{' '}
                  <code>&amp;mut T</code> arguments. Even inside an <code>unsafe</code> block, deriving two raw pointers
                  sequentially via <code>&amp;mut x</code> and interleaving writes violates the exclusivity promise—allowing
                  LLVM to hoist loads or reorder stores unless you split borrows cleanly or use{' '}
                  <code>UnsafeCell</code> / <code>*mut T</code> provenance derived from one shared root!
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="How Miri Detects Aliasing UB Deterministically">
                  The Mid-level Intermediate Representation Interpreter (<strong>Miri</strong>) attaches a provenance tag
                  to every pointer value and a borrow stack to every allocated byte. Each tag carries a permission—
                  <code>Unique</code>, <code>SharedReadWrite</code> (<code>SRW</code>), <code>SharedReadOnly</code>, or{' '}
                  <code>Disabled</code>—and a <strong>Protector</strong> while inside a function call, trapping instantly
                  when an evicted tag is dereferenced.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A common misconception is that <code>unsafe &#123; ... &#125;</code> "turns off Rust&apos;s aliasing
                rules." In reality, <code>unsafe</code> only turns off the <em>static borrow checker&apos;s proof
                requirement</em>; the underlying operational semantics still demand that references never alias illegally!
              </p>
              <p>
                <strong>How to fix the <code>p1</code>/<code>p2</code> bug in real Rust:</strong> Derive both raw pointers
                from a single <code>let root = &amp;mut x as *mut i32;</code> (or{' '}
                <code>std::ptr::addr_of_mut!(x)</code>) rather than creating a second <code>&amp;mut x</code> reference
                that pops <code>p1</code>&apos;s <code>SharedReadWrite</code> tag!
              </p>
            </>
          ),
          terms: ['Undefined Behavior (UB)', 'Miri (MIR Interpreter)', 'Stacked Borrows', 'Protector'],
          references: [
            {
              label: 'Stacked Borrows: An Aliasing Model for Rust',
              authors: 'Jung, R., Dang, H.-H., Kang, J. & Dreyer, D.',
              venue: 'ACM POPL (PACMPL 4), Article 41',
              year: 2020,
            },
          ],
        },
        {
          id: 'tree-borrows-evolution',
          title: 'State of the Art: From Stacked Borrows to Tree Borrows',
          subtitle: 'Replacing linear borrow stacks with a tag tree and a 4-state permission automaton (Reserved, Active, Frozen, Disabled)',
          tag: 'SOTA · Tree Borrows (PLDI 2025)',
          fragments: 0,
          takeaway:
            'Tree Borrows replaces Stacked Borrows’ rigid pop-on-parent-access stack with a parent-child tag tree and a Reserved state, eliminating false-positive UB on two-phase borrows and sibling reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Tree Borrows Per-Node Permission Automaton (Villani et al., PLDI 2025)"
                columns={['Node State', 'Allowed Accesses & Transitions', 'Key Advantage Over Stacked Borrows']}
                steps={[
                  {
                    label: '1. Reserved',
                    summary: 'Initial state of a new mutable borrow (&mut T) before its first write.',
                    status: 'normal',
                    state: {
                      'Child Read / Foreign Read': 'Allowed! Child stays Reserved (tolerates v.len() in v.push(v.len()))',
                      'Child Write': 'Promotes node Reserved → Active (and freezes/disables siblings)',
                      'Foreign Write (via parent/sibling)': 'Transitions node Reserved → Disabled (conflicting mutation)',
                    },
                  },
                  {
                    label: '2. Active',
                    summary: 'Exclusive write permission after the mutable borrow performs a write.',
                    status: 'ok',
                    state: {
                      'Child Read or Write': 'Allowed (stays Active)',
                      'Foreign Read (parent/sibling)': 'Transitions Active → Frozen (read-only allowed; no future writes)',
                      'Foreign Write (parent/sibling)': 'Transitions Active → Disabled (immediate invalidation)',
                    },
                  },
                  {
                    label: '3. Frozen',
                    summary: 'Shared read-only state (also the initial state of &T shared borrows).',
                    status: 'normal',
                    state: {
                      'Child Read or Foreign Read': 'Allowed (multiple Frozen readers coexist)',
                      'Child Write': 'Undefined Behavior (UB) if Frozen (no mutation through &T)',
                      'Foreign Write (non-ancestor/sibling)': 'Transitions Frozen → Disabled (unless protected)',
                    },
                  },
                  {
                    label: '4. Disabled',
                    summary: 'Terminal invalidated state; any subsequent read or write through this tag is UB.',
                    status: 'fault',
                    state: {
                      'Child Read or Write': 'Miri Undefined Behavior (UB) trap!',
                      'Protected Node Conflict': 'Foreign write/read conflicting with a function-call Protector is instant UB',
                      'Global Guarantee': 'Preserves LLVM noalias optimizations while cutting false positives on real crates',
                    },
                  },
                ]}
              />

              <Callout kind="research" title="Stacked Borrows vs. Tree Borrows in Miri Today">
                Stacked Borrows (2020) was too strict on two idioms common in production Rust: (1){' '}
                <strong>two-phase borrows</strong> like <code>vec.push(vec.len())</code>, and (2) reading through an
                ancestor <code>&amp;T</code> before a raw pointer derived from <code>&amp;mut T</code> ever writes.
                <strong>Tree Borrows</strong> (Villani, Hostert, Dreyer &amp; Jung, PLDI 2025; available via{' '}
                <code>MIRIFLAGS="-Zmiri-tree-borrows"</code>) solves both via the lazy <code>Reserved</code> state and
                a tree hierarchy, while still justifying LLVM&apos;s <code>noalias</code> optimizations in Coq/Rocq!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Why was a <strong>tree</strong> needed instead of a stack? In Stacked Borrows, all tags derived from a
                location sit in a single total order. If two sibling raw pointers are created or read in an unexpected
                order, touching the parent pops everything above it—even when neither pointer actually performed a
                conflicting write!
              </p>
              <p>
                In <strong>Tree Borrows</strong>, parent–child derivation forms an explicit tree. An access through node{' '}
                <code>A</code> classifies every other node <code>B</code> in the tree as either a <em>child/descendant</em>{' '}
                (relative local access) or a <em>foreign</em> node (via a common ancestor or sibling), applying exact
                local state transitions without needlessly killing uninvolved subtrees.
              </p>
            </>
          ),
          terms: ['Tree Borrows', 'Reserved State', 'Protector'],
          references: [
            {
              label: 'Tree Borrows',
              authors: 'Villani, N., Hostert, J., Dreyer, D. & Jung, R.',
              venue: 'ACM PLDI (PACMPL 9), pp. 1–25',
              year: 2025,
            },
            {
              label: 'Stacked Borrows: An Aliasing Model for Rust',
              authors: 'Jung, R., Dang, H.-H., Kang, J. & Dreyer, D.',
              venue: 'ACM POPL (PACMPL 4), Article 41',
              year: 2020,
            },
          ],
        },
        {
          id: 'borrow-checker-alias-lab',
          title: 'Interactive Lab: Borrow Checker, Polonius & Aliasing Tracer',
          subtitle: 'Predict–Observe–Explain (POE) at Step 0: trace NLL, Polonius Problem Case #3, Stacked Borrows UB, and Tree Borrows Reserved state',
          tag: 'Interactive Lab · POE Tracer',
          fragments: 0,
          takeaway:
            'NLL ends loans at last CFG use, Polonius tracks edge-specific loan sets, Stacked Borrows pops overwritten raw-pointer tags, and Tree Borrows’ Reserved state preserves two-phase borrows.',
          visual: <BorrowCheckerAliasLab />,
          notes: (
            <>
              <p>
                Step through all four presets using Predict → Observe → Explain (POE):
              </p>
              <ol>
                <li>
                  <strong>NLL Last-Use Release:</strong> Watch loan <code>L0</code> die in MIR right after{' '}
                  <code>*r += 5</code> so <code>println!</code> reads <code>x</code> before <code>&#125;</code>.
                </li>
                <li>
                  <strong>Polonius Problem Case #3:</strong> Compare NLL&apos;s coarse global <code>&apos;ret</code>{' '}
                  region against Polonius&apos;s empty loan set on the <code>None</code> branch.
                </li>
                <li>
                  <strong>Stacked Borrows UB:</strong> Observe taking a second <code>&amp;mut x</code> pop Tag #1 off
                  the borrow stack, triggering a deterministic Miri UB trap at <code>*p1 = 1</code>.
                </li>
                <li>
                  <strong>Tree Borrows Reserved:</strong> Trace <code>v.push(v.len())</code> as child #1 stays{' '}
                  <code>Reserved</code> during sibling #2&apos;s read, then promotes to <code>Active</code> on push.
                </li>
              </ol>
            </>
          ),
          terms: ['Non-Lexical Lifetimes (NLL)', 'Polonius', 'Stacked Borrows', 'Tree Borrows'],
        },
        {
          id: 'check-aliasing-stacked-tree-borrows',
          title: 'Diagnostic Check: Stacked Borrows, Tree Borrows & Miri UB',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.3',
          fragments: 0,
          takeaway:
            'Deriving a second &mut pops prior raw-pointer tags under Stacked Borrows (causing Miri UB on later use), whereas Tree Borrows’ Reserved state lets two-phase borrows tolerate reads before the first write.',
          visual: (
            <CheckQuestion
              scenario="An `unsafe` function executes `let p1 = &mut x as *mut i32; let p2 = &mut x as *mut i32; unsafe { *p1 = 10; *p2 = 20; }`. Separately, safe code runs `v.push(v.len())`."
              prompt="How does Miri classify both programs under Stacked Borrows vs. Tree Borrows?"
              options={[
                {
                  id: 'a',
                  label: 'Both programs pass Miri cleanly because unsafe blocks disable aliasing checks on *mut i32',
                  detail: 'Raw pointers have no provenance tags once cast from &mut.',
                },
                {
                  id: 'b',
                  label: '*p1 = 10 is valid under Stacked Borrows, while v.push(v.len()) triggers UB in Tree Borrows',
                  detail: 'Stacked Borrows allows interleaved raw &mut derivations, and Tree Borrows forbids two-phase borrows.',
                },
                {
                  id: 'c',
                  label: '*p1 = 10 triggers Miri UB (p2 invalidates p1), while Tree Borrows keeps v.push in Reserved',
                  detail: 'Both models catch the overlapping &mut x reborrow UB, and Tree Borrows’ Reserved state resolves the two-phase borrow.',
                },
                {
                  id: 'd',
                  label: 'Polonius statically rejects v.push(v.len()) during MIR borrow checking before Miri executes',
                  detail: 'Two-phase borrows are rejected statically by Polonius.',
                },
              ]}
              correctId="c"
              explanation="Casting `&mut x` to `p2` creates a fresh `&mut x` from the root owner, which immediately invalidates `p1`’s tag (popping `p1` in Stacked Borrows; disabling `p1` on `p2`’s creation/write or reborrow conflict in Tree Borrows)—so writing `*p1 = 10` afterwards is Undefined Behavior in Miri. Meanwhile, `v.push(v.len())` is a classic two-phase borrow where `&mut v` is evaluated before `v.len()` reads `v`: Tree Borrows models this cleanly by initializing the receiver borrow in `Reserved`, allowing `v.len()` to read without invalidating it, and promoting `Reserved -> Active` only when `Vec::push` writes."
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle difference between <em>unsafe</em> raw-pointer aliasing bugs (which Rust&apos;s static
                borrow checker cannot catch inside <code>unsafe</code> blocks, so <strong>Miri</strong> catches them
                dynamically) and <em>safe</em> two-phase borrows (which Rustc explicitly allows and Tree Borrows models
                natively without ad-hoc special cases).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
