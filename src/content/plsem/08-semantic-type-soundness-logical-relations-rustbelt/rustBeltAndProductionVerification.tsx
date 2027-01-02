import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { SemanticSoundnessLab } from './labs/SemanticSoundnessLab';

function RustBeltGhostLifetimeSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="RustBelt semantic interpretation in Iris showing Ghost Lifetime tokens, persistent shared borrow invariants, exclusive mutable borrow tokens, and unsafe library encapsulation"
    >
      <defs>
        <marker id="rb-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="rb-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        RustBelt / Iris Semantic Contracts: Ghost Lifetimes (κ) &amp; Borrow Protocols
      </text>
      <text x="28" y="48" fontSize="8.9" fill="var(--text-muted)">
        Every Rust type maps to an Iris predicate over ownership tokens, ghost lifetimes, and shared atomic invariants
      </text>

      {/* Box 1: Owned T */}
      <rect x="28" y="64" width="234" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="145" y="84" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Own: ⟦T⟧(v)
      </text>
      <text x="145" y="102" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        Full exclusive ownership of memory
      </text>
      <text x="145" y="118" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        Send(T) / Sync(T) predicates
      </text>
      <text x="145" y="134" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Can move, mutate, or drop T
      </text>

      <line x1="262" y1="106" x2="296" y2="106" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#rb-arr-acc)" />
      <text x="279" y="96" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--accent)">
        borrow
      </text>

      {/* Box 2: &mut 'a T */}
      <rect x="302" y="64" width="238" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="421" y="84" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Mut Borrow: ⟦&amp;&apos;a mut T⟧
      </text>
      <text x="421" y="102" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        Ghost lifetime κ + exclusive borrow
      </text>
      <text x="421" y="118" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        &amp;^κ(ℓ ↦ ⟦T⟧)  [unique access]
      </text>
      <text x="421" y="134" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        When κ dies ⇒ returns ⟦T⟧ to owner!
      </text>

      <line x1="540" y1="106" x2="574" y2="106" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#rb-arr-ok)" />
      <text x="557" y="96" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--ok)">
        freeze
      </text>

      {/* Box 3: &'a T */}
      <rect x="580" y="64" width="212" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="686" y="84" textAnchor="middle" fontSize="10.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared: ⟦&amp;&apos;a T⟧
      </text>
      <text x="686" y="102" textAnchor="middle" fontSize="8.0" fill="var(--text-secondary)">
        Persistent (duplicable!) protocol
      </text>
      <text x="686" y="118" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--accent)">
        □ (κ alive ⇒ Share(T))
      </text>
      <text x="686" y="134" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Mutex / RefCell / Arc share safely
      </text>

      {/* Bottom strip */}
      <rect x="28" y="162" width="764" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="410" y="180" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Key Insight: &amp;&apos;a T is Persistent (□) yet NOT Always Read-Only!
      </text>
      <text x="410" y="194" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        For T = i32, Share(i32) = read-only; for T = Mutex&lt;U&gt;, Share(Mutex&lt;U&gt;) = atomic lock invariant protecting ⟦U⟧!
      </text>
    </svg>
  );
}

export const rustBeltAndProductionVerificationTopic: Topic = {
  id: 'rustbelt-sota-and-production-audits',
  number: '6.2',
  title: 'RustBelt, Tree Borrows / Verus / Aeneas & Unsafe Audits',
  summary:
    'How RustBelt models Ghost Lifetimes and shared/mutable invariant protocols in Iris/Rocq to encapsulate RefCell, Mutex, and Arc; historical Rust std soundness bugs uncovered (#41622, #51780) and step-index vs. optimizer limits; 2024–2026 Tree Borrows, Verus, and Aeneas; and production unsafe/FFI auditing with Miri.',
  status: 'ready',
  sections: [
    {
      id: 'rustbelt-iris-encapsulation-sec',
      number: '6.2.1',
      title: 'Semantic Encapsulation in RustBelt / Iris & Real Stdlib Bugs',
      depth: 'internals',
      summary:
        'Using Ghost Lifetimes (κ) and shared vs. mutable invariant protocols in Iris to verify RefCell, Mutex, and Arc—plus the real soundness bugs RustBelt caught in Rust’s standard library and the limits of step-indexed semantics against compiler optimizations.',
      prerequisites: [
        'Section 6.1.2 (Step-Indexed Logical Relations & ▷)',
        'Basic Rust traits: Send, Sync, &T, &mut T, UnsafeCell',
      ],
      terms: [
        'RustBelt (λ_Rust)',
        'Ghost Lifetime (κ)',
        'Persistent Modality (□)',
        'Send / Sync Semantic Contracts',
        'Rust Issue #41622 (MutexGuard Sync)',
        'Rust Issue #51780 (Arc::get_mut)',
      ],
      slides: [
        {
          id: 'rustbelt-ghost-lifetimes-protocols',
          title: 'RustBelt / Iris: Ghost Lifetimes (κ) & Interior Mutability Protocols',
          subtitle: 'Reinterpreting &apos;a, &amp;T, and &amp;mut T as concurrent ghost-state protocols rather than syntactic alias rules',
          tag: 'Internals · RustBelt / Iris',
          fragments: 2,
          takeaway:
            'RustBelt models each lifetime &apos;a as a ghost token κ and interprets shared references ⟦&amp;&apos;a T⟧ as persistent protocols—allowing Mutex&lt;T&gt;, RefCell&lt;T&gt;, and Arc&lt;T&gt; to mutate safely behind &amp;T.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <RustBeltGhostLifetimeSvg />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Ghost Lifetimes (κ) &amp; Borrow Recovery
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Iris, a Rust lifetime <code>&apos;a</code> becomes a <strong>ghost lifetime token</strong>{' '}
                      <MathFormula tex="\kappa" />. Lending <code>&amp;&apos;a mut T</code> transfers unique ownership of{' '}
                      <MathFormula tex="\llbracket T \rrbracket" /> into the borrow logic guarded by{' '}
                      <MathFormula tex="\kappa" />: while <MathFormula tex="\kappa" /> is alive, the borrower owns{' '}
                      <MathFormula tex="T" />; the instant <MathFormula tex="\kappa" /> expires, a ghost-update
                      obligation hands <MathFormula tex="\llbracket T \rrbracket" /> back to the lender!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Why <code>&amp;T</code> Means &ldquo;Shareable&rdquo;, Not &ldquo;Immutable&rdquo;
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      RustBelt interprets <code>⟦&amp;&apos;a T⟧</code> using Iris’s <strong>persistence modality</strong>{' '}
                      (<MathFormula tex="\Box" />): copyable across threads/aliases! For <code>i32</code>, sharing means
                      read-only bytes; for <code>Mutex&lt;U&gt;</code>, sharing grants permission to run atomic CAS on the
                      lock bit—winner temporarily extracts unique <MathFormula tex="\llbracket U \rrbracket" /> inside{' '}
                      <code>MutexGuard</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this explains why Rust renamed <code>&amp;T</code> from &ldquo;immutable
                reference&rdquo; to <strong>&ldquo;shared reference&rdquo;</strong>! Under RustBelt’s semantic contract,{' '}
                <code>&amp;T</code> guarantees <em>thread/alias shareability</em> via a persistent protocol; whether
                mutation is permitted depends entirely on the protocol installed inside <code>T</code> (e.g.{' '}
                <code>RefCell</code> uses non-atomic single-thread state; <code>Mutex</code> uses an atomic lock;{' '}
                <code>Arc</code> uses an atomic reference count).
              </p>
            </>
          ),
          terms: ['RustBelt (λ_Rust)', 'Ghost Lifetime (κ)', 'Persistent Modality (□)'],
          references: [
            {
              label: 'RustBelt: Securing the Foundations of the Rust Programming Language',
              authors: 'Jung, R., Jourdan, J.-H., Krebbers, R. & Dreyer, D.',
              venue: 'ACM POPL (PACMPL 2), Article 66',
              year: 2018,
            },
            {
              label: 'Iris from the Ground Up: A Modular Foundation for Higher-Order Concurrent Separation Logic',
              authors: 'Jung, R., Krebbers, R., Jourdan, J.-H., Bizjak, A., Birkedal, L. & Dreyer, D.',
              venue: 'Journal of Functional Programming (JFP), 28, e20',
              year: 2018,
            },
          ],
        },
        {
          id: 'rustbelt-protocols-and-std-bugs',
          title: 'Real Unsoundness Bugs Caught by RustBelt in Rust std (#41622 & #51780)',
          subtitle: 'When formal semantic proofs fail on standard library code, they expose genuine Undefined Behavior in production Rust',
          tag: 'Internals · Real Stdlib Bugs',
          fragments: 0,
          takeaway:
            'Attempting to verify std in Iris/Rocq uncovered real soundness holes—including MutexGuard<Cell<T>> incorrectly implementing Sync (#41622) and Arc::get_mut using Relaxed instead of Acquire (#51780).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Two Historical Rust std Soundness Bugs Exposed by RustBelt Semantic Proofs"
                columns={['Component / Issue', 'Unsound Mechanism', 'Semantic Root Cause & Fix']}
                steps={[
                  {
                    label: 'Bug 1: MutexGuard<Cell<T>> (#41622)',
                    summary: 'Pre-fix std implemented Sync for MutexGuard<T> whenever T: Send (instead of T: Sync).',
                    status: 'fault',
                    state: {
                      'Bad Impl': 'impl<T: Send> Sync for MutexGuard<\'_, T>',
                      'Exploit': 'Mutex<Cell<i32>> → &MutexGuard shared via rayon::join → concurrent Cell::set()!',
                      'Data Race': 'Cell<i32> is Send yet !Sync (non-atomic writes race across threads = UB)',
                      'Stdlib Fix': 'Change bound to `impl<T: Sync> Sync for MutexGuard<\'_, T>` ✓',
                    },
                  },
                  {
                    label: 'Bug 2: Arc::get_mut (#51780)',
                    summary: 'Arc::drop decremented strong count with Release, yet Arc::get_mut checked uniqueness with Relaxed!',
                    status: 'fault',
                    state: {
                      'Bad Load': 'self.inner().strong.load(Relaxed) == 1',
                      'Exploit': 'Thread A writes *arc, drops (Release); Thread B sees count==1 (Relaxed) on ARM',
                      'Data Race': 'Relaxed load lacks happens-before edge → stale reads / race on &mut T!',
                      'Stdlib Fix': 'Upgrade uniqueness check to Acquire ordering (Release → Acquire sync) ✓',
                    },
                  },
                  {
                    label: 'Why Syntactic Checking Missed Both',
                    summary: 'Both bugs passed rustc borrow checking cleanly because unsafe blocks opted out of syntactic proof.',
                    status: 'ok',
                    state: {
                      'Trait Bound Bug': 'Syntactic typechecker blindly trusted `unsafe impl Sync`',
                      'Ordering Bug': 'Borrow checker has zero model of ARM/POWER relaxed memory',
                      'RustBelt Lesson': 'Proof obligation in Iris rejected BOTH until bounds & Acquire fences matched ⟦τ⟧!',
                      'Verdict': 'Patched in upstream Rust stdlib before causing silent production corruption ✓',
                    },
                  },
                ]}
              />

              <Callout kind="pitfall" title="Step-Index Exhaustion vs. Real Compiler Optimizations">
                Watch a subtle limitation of pure step-indexed operational models! Step-indexed soundness proves that for
                every finite <MathFormula tex="k" />, the unoptimized source operational semantics (<MathFormula tex="\lambda_{\text{Rust}}" />{' '}
                or MIR) never gets stuck. However, <strong>real compiler optimizations</strong> (like LLVM hoisting loads
                using <code>noalias</code> or deleting dead stores) operate on an IR with stronger Undefined Behavior
                assumptions—which is why RustBelt later had to be paired with aliasing models like{' '}
                <strong>Stacked/Tree Borrows</strong> to prove LLVM-style optimizations sound too!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how remarkable #41622 was: nobody had written a malicious exploit in the wild yet, yet by trying to
                discharge the Iris proof obligation for <code>⟦MutexGuard&lt;T&gt;⟧</code>, the RustBelt authors hit a
                literal mathematical brick wall—their proof of <code>Sync</code> required{' '}
                <code>⟦T⟧</code> to satisfy <code>Sync</code>, not <code>Send</code>! Following that failed proof step
                led directly to a 10-line safe Rust program using <code>Mutex&lt;Cell&lt;i32&gt;&gt;</code> that
                triggered a real data race.
              </p>
              <p>
                Similarly, #51780 arose when extending RustBelt to weak memory models (<strong>RustBelt Meets Relaxed
                Memory</strong>, Dang et al., POPL 2020): relaxed atomics lacked the <code>Acquire</code> fence needed to
                transfer non-atomic ownership of <code>T</code> from dropping threads to <code>Arc::get_mut</code>.
              </p>
            </>
          ),
          terms: [
            'Rust Issue #41622 (MutexGuard Sync)',
            'Rust Issue #51780 (Arc::get_mut)',
            'Send / Sync Semantic Contracts',
          ],
          references: [
            {
              label: 'RustBelt Meets Relaxed Memory',
              authors: 'Dang, H.-H., Jourdan, J.-H., Kaiser, J.-O. & Dreyer, D.',
              venue: 'ACM POPL (PACMPL 4), Article 34',
              year: 2020,
            },
          ],
        },
        {
          id: 'check-rustbelt-std-bugs',
          title: 'Diagnostic Check: RustBelt Protocols & Stdlib Soundness Holes',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'RustBelt models &T as concurrent shareability (Sync) rather than immutability, catching both missing Sync trait bounds (MutexGuard<Cell<T>>) and missing Acquire/Release fences (Arc::get_mut).',
          visual: (
            <CheckQuestion
              scenario="An engineer implements a custom lock guard `MyGuard<'a, T>` wrapping `*mut T` (obtained after acquiring a spinlock) and writes `unsafe impl<T: Send> Sync for MyGuard<'_, T> {}` because moving `T` across threads is safe."
              prompt="Why is `unsafe impl<T: Send> Sync for MyGuard<'_, T>` unsound according to RustBelt’s semantic contracts?"
              options={[
                {
                  id: 'a',
                  label: 'Because Mutex/Spinlock guards must never implement Sync even when T is AtomicU64',
                  detail: 'When T: Sync (like AtomicU64), sharing &MyGuard across threads IS semantically sound.',
                },
                {
                  id: 'b',
                  label: 'Because T: Send forbids Mutex from locking on a background OS thread',
                  detail: 'Send allows moving values to another thread; the bug here concerns Sync (&MyGuard sharing).',
                },
                {
                  id: 'c',
                  label: 'Because step-indexing forces all spinlocks to drop within k = 1 steps',
                  detail: 'Step-indexing allows arbitrary wait loops and does not cause trait-bound unsoundness.',
                },
                {
                  id: 'd',
                  label: 'Because &MyGuard<T> can be shared across threads and dereferences to &T; if T is Send yet !Sync (like Cell<i32>), multiple threads can call Cell::set concurrently without synchronization, causing a data race',
                  detail: 'Exactly Rust issue #41622: MyGuard<T>: Sync requires T: Sync, not merely T: Send!',
                },
              ]}
              correctId="d"
              explanation="Having a lock guard guarantees the lock was acquired once, NOT that concurrent shared accesses through `&MyGuard<T>` are serialized! Because `&MyGuard<T>` lets any thread holding a shared reference obtain `&T`, sharing `&MyGuard<Cell<i32>>` across two threads lets both call `Cell::set` concurrently—a classic non-atomic data race (Rust #41622). Semantically, `MyGuard<T>: Sync` requires `T: Sync`."
            />
          ),
          notes: (
            <>
              <p>
                Notice the general rule for smart pointers and guards: if a wrapper exposes <code>&amp;T</code> via{' '}
                <code>Deref</code> without re-synchronizing on every read, its <code>Sync</code> bound{' '}
                <em>must</em> require <code>T: Sync</code>!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-tree-borrows-verus-aeneas-sec',
      number: '6.2.2',
      title: '2024–2026 SOTA: Tree Borrows, Verus & Aeneas Functional Translation',
      depth: 'sota',
      summary:
        'Surveying the 2024–2026 frontier in Rust verification and aliasing semantics: Tree Borrows (PLDI 2025) formalizing aliasing & LLVM optimizations in Rocq/Iris, Verus (OOPSLA 2023 / SOSP 2024) scaling SMT verification with linear ghost types, and Aeneas translating safe Rust MIR into pure functional Lean 4 / Rocq code.',
      prerequisites: [
        'Section 6.2.1 (RustBelt / Iris)',
        'Chapter 5 (SMT Refinement Types & Lean 4 overview)',
      ],
      terms: [
        'Tree Borrows (PLDI 2025)',
        'Verus Linear Ghost Types',
        'Aeneas (LLBC Functional Translation)',
        'Compiler Optimization Soundness',
      ],
      slides: [
        {
          id: 'sota-tree-borrows-verus-aeneas',
          title: '2024–2026 SOTA: Three Complementary Frontiers in Rust Verification',
          subtitle: 'Formalizing aliasing models (Tree Borrows), scaling SMT ghost proofs (Verus), and eliminating heap logic for safe Rust (Aeneas)',
          tag: 'SOTA · 2024–2026 Research & Tooling',
          fragments: 2,
          takeaway:
            'Modern Rust verification splits cleanly by trust boundary: Tree Borrows proves unsafe aliasing & LLVM optimizations sound in Rocq, Verus scales concurrent systems proofs via linear ghost types + Z3, and Aeneas compiles safe Rust into pure Lean 4 functions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Verification Effort vs. Automation Across the 2024–2026 Rust Stack (Relative Proof Automation)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'RustBelt / Iris (Rocq)',
                    sublabel: 'Verifies arbitrary unsafe atomics, Mutex, Arc & aliasing models (Tree Borrows); highest manual proof cost.',
                    value: 25,
                    displayValue: 'Max Expressiveness · Manual Proof',
                    tone: 'purple',
                  },
                  {
                    label: 'Aeneas (LLBC → Lean 4 / Rocq)',
                    sublabel: 'Ho & Protzenko: translates safe Rust MIR symbolically to pure functional Lean 4 — zero heap/pointer logic!',
                    value: 68,
                    displayValue: 'Pure Functional · No Heap Logic',
                    tone: 'accent',
                  },
                  {
                    label: 'Verus (Linear Ghost + Z3)',
                    sublabel: 'Lattuada et al. (OOPSLA 2023 / SOSP 2024): SMT-checked systems invariants + tracked ghost permissions.',
                    value: 84,
                    displayValue: 'High SMT Automation · Concurrent Rust',
                    tone: 'ok',
                  },
                  {
                    label: 'Miri + Tree Borrows (PLDI 2025)',
                    sublabel: 'Dynamic UB detector (-Zmiri-tree-borrows): 54% fewer false positives than Stacked Borrows on 30k crates.',
                    value: 96,
                    displayValue: 'Push-Button Dynamic UB Audit',
                    tone: 'teal',
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Tree Borrows (Villani, Hostert, Dreyer, Jung — PLDI 2025)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Built on Iris/Rocq foundations, <strong>Tree Borrows</strong> (PLDI 2025 Distinguished Paper)
                      replaces Stacked Borrows’ rigid stack with a parent–child tag tree and lazy <code>Reserved</code>{' '}
                      permissions. Tested across the top 30,000 <code>crates.io</code> packages, it eliminates{' '}
                      <strong>54% of false-positive UB rejections</strong> while proving LLVM <code>noalias</code> and
                      read-read reorderings sound! (Chapter 7 traces its 4-state automaton in detail.)
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Verus &amp; Aeneas: Bypassing Raw Separation Logic
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Verus</strong> (SOSP 2024) pairs Rust’s affine ownership with linear{' '}
                      <code>tracked</code> ghost types so Z3 verifies concurrent lock-free allocators and OS page tables
                      automatically. Meanwhile <strong>Aeneas</strong> (Ho &amp; Protzenko, ICFP 2022–2025) translates
                      safe Rust MIR via Low-Level Borrow Calculus (<code>LLBC</code>) into pure functional{' '}
                      <strong>Lean 4</strong> functions (using backward functions for <code>&amp;mut</code> borrows)—zero
                      raw addresses needed!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Aeneas</strong> complements <strong>RustBelt</strong>! For safe Rust code (crypto
                primitives, parsers, B-trees), Aeneas avoids Separation Logic completely by turning mutable borrows{' '}
                <code>fn inc(x: &amp;mut u32)</code> into pure state-returning backward functions in Lean 4. Whenever a
                project drops down to <code>unsafe</code> atomics or raw pointers—such as a custom allocator or lock-free
                ring buffer—you use <strong>Verus</strong> (linear ghost permissions) or <strong>Iris/RustBelt</strong>{' '}
                instead!
              </p>
            </>
          ),
          terms: ['Tree Borrows (PLDI 2025)', 'Verus Linear Ghost Types', 'Aeneas (LLBC Functional Translation)'],
          references: [
            {
              label: 'Tree Borrows',
              authors: 'Villani, N., Hostert, J., Dreyer, D. & Jung, R.',
              venue: 'ACM PLDI (PACMPL 9), Distinguished Paper Award',
              year: 2025,
            },
            {
              label: 'Verus: A Practical Foundation for Systems Verification',
              authors: 'Lattuada, A., Hance, T., Bosamiya, J., Brun, M., Cho, C., Levey, H., ... & Parno, B.',
              venue: 'ACM SOSP 2024 (building on OOPSLA 2023)',
              year: 2024,
            },
            {
              label: 'Aeneas: Rust Verification by Functional Translation',
              authors: 'Ho, S. & Protzenko, J.',
              venue: 'ACM ICFP (PACMPL 6), Article 116',
              year: 2022,
            },
          ],
        },
        {
          id: 'verus-vs-aeneas-translation-walkthrough',
          title: 'How Aeneas & Verus Model Mutable Borrows Without Manual Separation Logic',
          subtitle: 'Comparing LLBC backward-function translation (Aeneas) vs. tracked linear ghost tokens (Verus)',
          tag: 'SOTA · Translation & Ghost Proofs',
          fragments: 2,
          takeaway:
            'Aeneas turns safe &mut borrows into pure functional forward + backward return values in Lean 4, while Verus lets unsafe/concurrent Rust thread explicit `tracked` ghost permissions verified by Z3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Comparing Safe Rust → Aeneas (Lean 4) vs. Unsafe/Concurrent Rust → Verus"
                language="rust"
                code={`// 1. Safe Rust input to Aeneas (LLBC):
fn choose_mut(b: bool, x: &mut u32, y: &mut u32) -> &mut u32 {
    if b { x } else { y }
}
// Aeneas translates to PURE Lean 4 forward + backward function:
//   choose_mut_fwd(b, x, y) -> if b then x else y
//   choose_mut_back(b, x, y, ret') -> if b then (ret', y) else (x, ret')

// 2. Verus linear ghost permission (tracked) for verified raw pointer / concurrency:
// fn write_ptr(ptr: *mut u64, tracked perm: &mut PointsTo<u64>, val: u64)
//     requires old(perm).ptr() == ptr
//     ensures perm.ptr() == ptr && perm.value() == val`}
                steps={[
                  {
                    lines: [1, 2, 3, 4],
                    title: '1. Safe Mutable Borrow Returning &mut u32',
                    explanation:
                      'Returning one of two `&mut` borrows (`if b { x } else { y }`) is tricky in raw heap logic because the caller updates whichever variable was selected when the borrow ends!',
                  },
                  {
                    lines: [5, 6, 7],
                    title: '2. Aeneas Backward Function (Pure Lean 4)',
                    explanation:
                      'Because LLBC knows safe Rust borrows are exclusive, Aeneas splits `choose_mut` into a forward value and a pure backward closure taking the updated value `ret\'` and returning `(x\', y\')`—zero pointers or heap invariants in Lean!',
                  },
                  {
                    lines: [9, 10, 11, 12],
                    title: '3. Verus Tracked Linear Ghost Tokens',
                    explanation:
                      'When code drops below safe Rust into raw pointers or lock-free concurrency, Verus introduces zero-cost `tracked` `PointsTo<T>` ghost tokens checked linearly by rustc and verified by Z3!',
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <Callout kind="research" title="When Aeneas Cannot Translate Directly">
                    Aeneas assumes the input is <strong>safe Rust</strong> obeying Rust’s borrow semantics (or calls a
                    small verified library of functional primitives). Code with arbitrary raw pointer aliasing or lock-free
                    atomics falls outside pure LLBC functional translation and stays the domain of{' '}
                    <strong>Verus</strong> or <strong>RustBelt/Iris</strong>.
                  </Callout>
                </Fragment>

                <Fragment index={2}>
                  <Callout kind="production" title="Production Impact (2024–2026)">
                    Real teams already deploy both: Microsoft/Cryspen verify high-assurance post-quantum crypto (like
                    ML-KEM/Kyber implementations in Rust via Aeneas/Eurydice/F*), while Verus powers verified systems
                    code including concurrent storage engines and VM/page-table kernels (SOSP 2024).
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the deep unification with everything we learned in Chapters 4–6: <strong>Aeneas</strong> turns
                safe Rust’s substructural borrow guarantees into a <em>pure functional theorem-proving bridge</em>,
                eliminating heap separation logic for pure algorithmic crates, while <strong>Verus</strong> turns
                Rust’s affine type checker into a linear proof checker for <em>ghost separation permissions</em> (like{' '}
                <code>PointsTo&lt;T&gt;</code>) that vanish completely at compile time.
              </p>
              <p>
                Trace the three steps in the walkthrough above: forward execution computes the chosen mutable slot,
                Aeneas&apos;s backward closure applies the caller&apos;s mutation back to the original tuple{' '}
                <code>(x&apos;, y&apos;)</code> purely, and Verus handles the unsafe/raw-pointer layer when aliasing
                leaves safe Rust&apos;s borrow rules.
              </p>
            </>
          ),
          terms: ['Aeneas (LLBC Functional Translation)', 'Verus Linear Ghost Types'],
        },
        {
          id: 'check-sota-tree-borrows-aeneas-verus',
          title: 'Diagnostic Check: Choosing Between RustBelt/Iris, Verus, Aeneas & Tree Borrows',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Aeneas eliminates heap reasoning for safe Rust via pure functional backward translation, Verus pairs linear ghost tokens with Z3 for unsafe/concurrent systems code, and Tree Borrows validates aliasing & LLVM optimizations.',
          visual: (
            <CheckQuestion
              scenario="A team has two modules: (1) a 100% safe Rust elliptic-curve arithmetic library whose functional correctness against a Lean 4 math spec must be proved, and (2) an `unsafe` lock-free ring buffer whose aliasing UB and memory ordering must be checked."
              prompt="Which pairing of 2024–2026 tools best matches Module (1) and Module (2)?"
              options={[
                {
                  id: 'a',
                  label: 'Use Wright–Felleisen syntactic Progress on Module (2) and Miri on Module (1) to prove Lean 4 math equivalence',
                  detail: 'Miri tests concrete runs rather than proving functional equivalence to a Lean spec, and syntactic Progress fails on unsafe.',
                },
                {
                  id: 'b',
                  label: 'Use Aeneas for Module (1) to translate safe MIR into pure Lean 4 functions without heap logic, and Miri (Tree Borrows) + Verus/Iris semantic invariants for Module (2)',
                  detail: 'Aeneas targets safe functional correctness in Lean 4; Tree Borrows/Verus/Iris handle unsafe aliasing & concurrency.',
                },
                {
                  id: 'c',
                  label: 'Use Aeneas for Module (2) because LLBC translates arbitrary relaxed-memory CAS loops into pure Lean functions automatically',
                  detail: 'Aeneas targets safe Rust borrowing, not arbitrary lock-free raw pointer atomics.',
                },
                {
                  id: 'd',
                  label: 'Use Stacked Borrows in Verus to disable LLVM optimizations across both modules',
                  detail: 'Stacked/Tree Borrows are aliasing models (implemented in Miri/Rocq), not Verus flags to disable LLVM.',
                },
              ]}
              correctId="b"
              explanation="For 100% safe Rust (Module 1), Aeneas translates Rust MIR (via LLBC forward/backward functions) into pure functional Lean 4 code, avoiding raw heap/pointer reasoning completely while proving equivalence to mathematical specs. For unsafe concurrent/aliasing code (Module 2), Miri under Tree Borrows dynamically catches pointer provenance UB, while Verus (tracked ghost tokens + Z3) or Iris/RustBelt proves the concurrent semantic invariants."
            />
          ),
          notes: (
            <>
              <p>
                Knowing <em>which boundary</em> each tool owns is a classic Staff/Principal architecture decision: don’t
                pay manual Iris proof costs for safe pure math, and don’t rely on safe-Rust translation when auditing raw
                atomics!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'production-unsafe-audit-lab-sec',
      number: '6.2.3',
      title: 'Auditing Unsafe Rust & FFI Soundness Boundaries (+ Interactive Lab)',
      depth: 'sota',
      summary:
        'Applying semantic safety invariants, panic/unwind safety checks, Send/Sync & atomic ordering audits, and Miri under Tree Borrows to real unsafe Rust and C/C++ FFI boundaries—followed by hands-on exploration in SemanticSoundnessLab.',
      prerequisites: ['Sections 6.2.1–6.2.2'],
      terms: [
        'Safety Invariant vs. Validity Invariant',
        'Panic / Unwind Safety',
        'FFI Soundness Boundary',
        'Miri (-Zmiri-tree-borrows)',
      ],
      slides: [
        {
          id: 'auditing-unsafe-ffi-boundaries',
          title: 'Production Workflow: Auditing Unsafe Rust & C/FFI Soundness Boundaries',
          subtitle: 'Turning RustBelt semantic theory into a concrete 4-step code-review & CI verification checklist',
          tag: 'Production · Staff Audit Protocol',
          fragments: 2,
          takeaway:
            'Every `unsafe` module exports a safe semantic contract: audit the module boundary, verify panic/unwind safety, check Send/Sync & Acquire/Release fences, and run Miri under Tree Borrows in CI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Auditing a Real Unsafe FFI / Raw-Buffer Soundness Boundary"
                language="rust"
                code={`pub struct FfiPacketBuf { ptr: *mut u8, len: usize } // Private fields!
// SAFETY INVARIANT (Module Boundary):
//   ptr != null, owned exclusively (valid for [0..len)), allocated by ffi_alloc,
//   and freed exactly once in Drop via ffi_free(ptr, len).
impl FfiPacketBuf {
    pub fn write_with<F: FnOnce(&mut [u8])>(&mut self, f: F) {
        // Check 1: Is slice valid & initialized before passing &mut [u8] to user f?
        let slice = unsafe { std::slice::from_raw_parts_mut(self.ptr, self.len) };
        f(slice); // Check 2: What if user closure f PANICS? (Unwind safety!)
    }
}
// Check 3: Unsafe Send/Sync bounds — does C library allow cross-thread Drop/access?
unsafe impl Send for FfiPacketBuf {} // ONLY if ffi_free is thread-safe!
// Check 4: Run MIRIFLAGS="-Zmiri-tree-borrows" cargo +nightly miri test`}
                steps={[
                  {
                    lines: [1, 2, 3, 4],
                    title: '1. Seal the Soundness Boundary & State Safety Invariant',
                    explanation:
                      'Keep `ptr` and `len` private! If any field is `pub`, safe callers can mutate `len = 999999` and break the semantic invariant `⟦FfiPacketBuf⟧`.',
                  },
                  {
                    lines: [6, 7, 8, 9],
                    title: '2. Audit Validity, Aliasing & Panic/Unwind Safety',
                    explanation:
                      '`from_raw_parts_mut` requires initialized bytes, non-null aligned `ptr`, and `len <= isize::MAX`. If `f(slice)` panics, `FfiPacketBuf` must still be in a droppable, non-double-freed state (leak-amplification vs. UB)!',
                  },
                  {
                    lines: [12, 13, 14],
                    title: '3. Audit Send/Sync, Atomics & Run Miri (-Zmiri-tree-borrows)',
                    explanation:
                      'Never slap `unsafe impl Send/Sync` blindly (remember #41622!): verify C allocator thread-safety and run pure-Rust unit tests under Miri Tree Borrows (and Loom for concurrency) in CI.',
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <Callout kind="invariant" title="Safety Invariant vs. Validity Invariant">
                    Notice Ralf Jung’s classic distinction: a type’s <strong>validity invariant</strong> (what LLVM/rustc
                    assumes instantaneously—e.g. a <code>bool</code> is <code>0</code> or <code>1</code>; a{' '}
                    <code>&amp;T</code> is aligned &amp; non-null) must hold at <em>every</em> instruction, whereas its{' '}
                    <strong>safety invariant</strong> (<MathFormula tex="\llbracket \tau \rrbracket" />—e.g.{' '}
                    <code>str</code> is valid UTF-8) may be temporarily broken inside private <code>unsafe</code> code as
                    long as it is restored before returning or unwinding!
                  </Callout>
                </Fragment>

                <Fragment index={2}>
                  <Callout kind="production" title="Watch the Classic Panic-Unwind Trap!">
                    Suppose an <code>unsafe</code> function copies a <code>T</code> out via <code>ptr::read(slot)</code>,
                    calls a user closure <code>f(t) -&gt; T</code>, and plans to write the result back with{' '}
                    <code>ptr::write(slot, new_t)</code>. If <code>f</code> <strong>panics</strong>, stack unwinding
                    drops BOTH the moved <code>t</code> AND the original bytes still sitting in <code>slot</code>—an
                    instant double-free! Always use a drop-guard or <code>ManuallyDrop</code> / abort-on-panic pattern.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step audit on the code listing above whenever reviewing an <code>unsafe</code> PR:
                (1) keep raw pointers private so callers cannot violate the module&apos;s safety invariant; (2) check
                alignment, initialization, and <strong>panic/unwind safety</strong> before handing mutable references to
                user closures; (3) justify every <code>unsafe impl Send/Sync</code> explicitly (remembering #41622); and
                (4) run pure-Rust logic under <code>MIRIFLAGS=&quot;-Zmiri-tree-borrows&quot;</code> in CI.
              </p>
              <p>
                For C/C++ FFI boundaries where Miri cannot execute foreign assembly directly, isolate the C ABI behind
                a minimal shim, fuzz the safe Rust wrapper with <code>cargo-fuzz</code> + AddressSanitizer (
                <code>-Zsanitizer=address</code>), and pair concurrency tests with Loom!
              </p>
            </>
          ),
          terms: [
            'Safety Invariant vs. Validity Invariant',
            'Panic / Unwind Safety',
            'FFI Soundness Boundary',
            'Miri (-Zmiri-tree-borrows)',
          ],
        },
        {
          id: 'semantic-soundness-lab-slide',
          title: 'Interactive Lab: Step-Indexing, RustBelt Protocols, Std Bugs & Tree Borrows',
          subtitle:
            "Predict–Observe–Explain (POE) at Step 0: trace Landin's Knot step-indexing, RefCell protocol invariants, MutexGuard<Cell> #41622, and Tree Borrows unsafe audits",
          tag: 'Interactive Lab · 4 Presets',
          fragments: 0,
          takeaway:
            'Hands-on exploration of step-indexed cycle breaking (k → k−1), RustBelt RefCell invariant protocols, real Rust std bug #41622, and single-root Tree Borrows audits.',
          visual: <SemanticSoundnessLab />,
          notes: (
            <>
              <p>
                Try predicting all four presets at Step 0 before stepping through:
              </p>
              <ol>
                <li>
                  <strong>Step-Indexed Landin&apos;s Knot:</strong> Watch <code>k = 3 → 2 → 1 → 0</code> break
                  higher-order heap circularity via <code>▷</code>.
                </li>
                <li>
                  <strong>RustBelt RefCell Protocol:</strong> Trace <code>borrow_state: 0 → -1 → 0</code> transferring
                  exclusive ownership out of and back into the shared invariant.
                </li>
                <li>
                  <strong>RustBelt Bug (#41622):</strong> Observe why <code>T: Send</code> failed to prevent a data race
                  in <code>MutexGuard&lt;Cell&lt;i32&gt;&gt;</code> until patched to <code>T: Sync</code>.
                </li>
                <li>
                  <strong>Unsafe Audit &amp; Tree Borrows:</strong> Contrast an aliased <code>&amp;mut *p</code> reborrow
                  trap against a single-root disjoint pointer split.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Step-Indexed Logical Relations',
            'RustBelt (λ_Rust)',
            'Rust Issue #41622 (MutexGuard Sync)',
            'Miri (-Zmiri-tree-borrows)',
          ],
        },
        {
          id: 'check-unsafe-audit-panic-safety',
          title: 'Diagnostic Check: Auditing Unsafe Boundaries & Panic Safety',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.3',
          fragments: 0,
          takeaway:
            'An unsafe boundary is only semantically sound if its safety invariant holds along EVERY exit path—including stack unwinding during user-closure panics.',
          visual: (
            <CheckQuestion
              scenario="An engineer writes a safe helper `pub fn replace_with<T>(slot: &mut T, f: impl FnOnce(T) -> T)` implemented via `unsafe { let old = ptr::read(slot); let new = f(old); ptr::write(slot, new); }`."
              prompt="Why does this `unsafe` wrapper violate RustBelt’s semantic soundness contract even though single-threaded normal execution appears to work?"
              options={[
                {
                  id: 'a',
                  label: 'Because ptr::read is only allowed inside async functions under Tree Borrows',
                  detail: 'Tree Borrows permits ptr::read in synchronous functions when aliasing & initialization hold.',
                },
                {
                  id: 'b',
                  label: 'Because T must implement Sync before ptr::write can compile',
                  detail: 'ptr::write has no Sync requirement.',
                },
                {
                  id: 'c',
                  label: 'Because if user closure f(old) panics, stack unwinding drops old AND then the caller drops slot (which still holds a bitwise copy of old), causing a double-free in 100% safe client code!',
                  detail: 'Panic unwinding leaves slot logically uninitialized yet still droppable—classic unwind unsoundness!',
                },
                {
                  id: 'd',
                  label: 'Because FnOnce is always Rank-2 polymorphic and hits Wells (1999) undecidability',
                  detail: 'FnOnce(T) -> T is standard Rank-1 trait polymorphism.',
                },
              ]}
              correctId="c"
              explanation="Under normal non-panicking execution, `ptr::write(slot, new)` overwrites the old bytes without running the old destructor, so everything looks fine. However, safe Rust callers can pass a closure `f` that panics! During stack unwinding, `f` drops `old`, and then the caller drops `slot`—running `T::drop` TWICE on the same underlying value (double-free UB). Production crates like `take_mut` solve this by catching/aborting on panic or installing a drop guard."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly Chapter 6 bridges Type Theory (Chapters 4–5) to Chapter 7 (Ownership, Dynamic Dispatch
                &amp; Tree Borrows): semantic type soundness explains <em>why</em> Rust’s ownership/borrow rules (Ch 7)
                compose safely with <code>unsafe</code> library primitives!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
