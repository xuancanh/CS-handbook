import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function AliasingVsHeapletSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of classical global-heap Hoare aliasing failure versus partial-heaplet Separation Logic disjoint union"
    >
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Classical Hoare Logic Breaks on Pointers: Aliasing vs. Partial-Heaplet Ownership
      </text>

      {/* Left: Classical Hoare Failure */}
      <rect x="26" y="46" width="376" height="152" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="42" y="67" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        A. Classical Hoare Logic (Global Heap Array)
      </text>
      <text x="42" y="87" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        *x = 1;  *y = 2;  assert(*x == 1);
      </text>

      <rect x="42" y="100" width="166" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="125" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x = 0x100, y = 0x100
      </text>
      <text x="125" y="134" textAnchor="middle" fontSize="8.2" fill="var(--danger)">
        Aliased! Same cell
      </text>

      <rect x="220" y="100" width="166" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="303" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        *y = 2 clobbers *x!
      </text>
      <text x="303" y="134" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Requires O(n^2) x != y clauses
      </text>

      <text x="42" y="170" fontSize="8.8" fill="var(--text-secondary)">
        Global wp(store(H, y, 2)) forces case-splits on every pointer pair.
      </text>
      <text x="42" y="185" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Local reasoning fails: every write can mutate distant specs!
      </text>

      {/* Right: Separation Logic */}
      <rect x="418" y="46" width="376" height="152" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="67" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Separation Logic (Disjoint Heaplets ⊎)
      </text>
      <text x="434" y="87" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Pre: (x ↦ 0) * (y ↦ 0)   [dom(h1) ∩ dom(h2) = ∅]
      </text>

      <rect x="434" y="100" width="150" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="509" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        h1 = [0x100 → 1]
      </text>
      <text x="509" y="134" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Exclusive token x ↦ 1
      </text>

      <text x="598" y="126" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        ⊎
      </text>

      <rect x="614" y="100" width="164" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="696" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        h2 = [0x200 → 2]
      </text>
      <text x="696" y="134" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Exclusive token y ↦ 2
      </text>

      <text x="434" y="170" fontSize="8.8" fill="var(--text-secondary)">
        Disjointness is built into *: x = y is impossible when (x ↦ _ * y ↦ _).
      </text>
      <text x="434" y="185" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Post: (x ↦ 1) * (y ↦ 2) ⇒ *x == 1 ∧ *y == 2!
      </text>
    </svg>
  );
}

function FrameAndCslSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Reynolds and O'Hearn Frame Rule preserving disjoint frame R and Concurrent Separation Logic resource invariant transfer across lock and unlock"
    >
      <defs>
        <marker id="sl-fr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Frame Rule Soundness &amp; Concurrent Separation Logic (CSL) Resource Invariant Transfer
      </text>

      {/* Left: Frame Rule */}
      <rect x="26" y="46" width="376" height="152" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="42" y="66" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. Frame Rule: {'{P} c {Q} ⇒ {P * R} c {Q * R}'}
      </text>

      <rect x="42" y="80" width="108" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="96" y="101" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P (Footprint)
      </text>
      <text x="96" y="118" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        c reads/writes P
      </text>

      <line x1="150" y1="105" x2="188" y2="105" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#sl-fr-arr)" />
      <text x="169" y="96" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        c
      </text>

      <rect x="194" y="80" width="100" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="244" y="101" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Q (Post)
      </text>
      <text x="244" y="118" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Updated cells
      </text>

      <rect x="306" y="80" width="82" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="347" y="101" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Frame R
      </text>
      <text x="347" y="118" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Untouched!
      </text>

      <text x="42" y="156" fontSize="8.6" fill="var(--text-secondary)">
        Sound because c is fault-avoiding on P: c never touches dom(R).
      </text>
      <text x="42" y="173" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Side condition: mod(c) ∩ fv(R) = ∅ (stack vars not mutated)
      </text>

      {/* Right: CSL Lock Invariant */}
      <rect x="418" y="46" width="376" height="152" rx="8" fill="var(--bg-subtle)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="434" y="66" fontSize="10" fontWeight="700" fill="var(--teal)">
        2. CSL Resource Invariant: Mutex m Owns R
      </text>

      <rect x="434" y="82" width="96" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="482" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Thread: emp
      </text>
      <text x="482" y="118" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Before lock(m)
      </text>

      <line x1="530" y1="106" x2="572" y2="106" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#sl-fr-arr)" />
      <text x="551" y="96" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        lock(m)
      </text>

      <rect x="578" y="82" width="96" height="48" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="626" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Thread: R
      </text>
      <text x="626" y="118" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Mutate safely
      </text>

      <line x1="674" y1="106" x2="714" y2="106" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#sl-fr-arr)" />
      <text x="694" y="96" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        unlock
      </text>

      <rect x="720" y="82" width="60" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="750" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        emp
      </text>
      <text x="750" y="118" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        R back
      </text>

      <text x="434" y="156" fontSize="8.6" fill="var(--text-secondary)">
        Disjoint Concurrency: {'{P1} c1 {Q1} ∧ {P2} c2 {Q2} ⇒ {P1 * P2} c1 || c2 {Q1 * Q2}'}
      </text>
      <text x="434" y="173" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--teal)">
        Channels transfer heap ownership P across send(ch, v) / recv(ch)!
      </text>
    </svg>
  );
}

const BIABDUCTION_CODE = `// Symbolic heap step for: void free_pair(Node *x, Node *y)
// Caller symbolic state A: (x |-> 10) * (z |-> 99)
// Callee spec B (free_pair): pre = (x |-> _) * (y |-> _), post = emp

// Step 1: Match spatial atoms from A against B
//   (x |-> 10) in A cancels (x |-> _) in B

// Step 2: Frame inference (leftover in A not needed by B)
//   F = (z |-> 99)

// Step 3: Abduction (missing in A but demanded by B)
//   M = (y |-> _)

// Result: A * M  |-  B * F
//   ((x |-> 10) * (z |-> 99)) * (y |-> _)  |-  ((x |-> _) * (y |-> _)) * (z |-> 99)
// Caller postcondition after free_pair(x, y): emp * F  =  (z |-> 99)`;

export const separationLogicAndFrameRuleTopic: Topic = {
  id: 'separation-logic-frame-rule',
  number: '5.1',
  title: 'Separation Logic, Frame Rule & Concurrent Ownership',
  summary:
    'Move from global-heap aliasing failures to partial-heaplet ownership (⊎), Separating Conjunction (*), Magic Wand (-*), Reynolds/O’Hearn Frame Rule soundness, Concurrent Separation Logic (CSL), Bi-Abduction, Fractional Permissions, and Iris ghost state.',
  status: 'ready',
  sections: [
    {
      id: 'hoare-aliasing-partial-heaplets',
      number: '5.1.1',
      title: 'Why Classical Hoare Logic Fails on Aliased Pointers & Partial Heaplets',
      depth: 'concept',
      summary:
        'Trace a two-line pointer snippet (`*x = 1; *y = 2`) to see why global-heap Hoare logic collapses under pointer aliasing, and introduce partial heaplets, the points-to assertion (`x ↦ v`), and disjoint union (`⊎`).',
      prerequisites: [
        'formal-03-smt-z3 (Chapter 4: Hoare Triples {P} c {Q}, Weakest Preconditions & McCarthy Array Axioms)',
      ],
      terms: [
        'Pointer Aliasing',
        'Heaplet (Partial Heap)',
        'Points-To Predicate (x ↦ v)',
        'Empty Heap (emp)',
        'Disjoint Union (⊎)',
      ],
      slides: [
        {
          id: 'aliasing-trap-and-heaplet-intuition',
          title: 'The Aliasing Explosion vs. Local Heaplet Ownership',
          subtitle:
            'Why `*x = 1; *y = 2` defeats naive Hoare assignment—and how splitting memory into disjoint heaplets restores local reasoning',
          tag: 'Basics -> First-Principles Intuition',
          fragments: 2,
          takeaway:
            'Classical Hoare logic treats the heap as one giant global array `H`, forcing quadratic `x ≠ y` alias guards; Separation Logic models each assertion as owning a small partial heaplet `h : Loc ⇀ Val`.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AliasingVsHeapletSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Global Array Trap (McCarthy store)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With a single global heap <MathFormula tex="H" />, <MathFormula tex="*y := 2" /> produces{' '}
                      <MathFormula tex="\text{store}(H, y, 2)" />. Reading <MathFormula tex="*x" /> afterward forces a
                      branch <MathFormula tex="\text{ite}(x = y,\, 2,\, H[x])" />—for <MathFormula tex="n" /> pointers,
                      case splits explode exponentially!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Partial Heaplet &amp; Points-To (<MathFormula tex="x \mapsto v" />)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>heaplet</strong> is a finite partial map <MathFormula tex="h : \text{Loc} \rightharpoonup \text{Val}" />.{' '}
                      The singleton assertion <MathFormula tex="x \mapsto v" /> means:{' '}
                      <em>&ldquo;My heaplet has domain <MathFormula tex="\{x\}" /> and maps <MathFormula tex="x" /> to <MathFormula tex="v" />.&rdquo;</em>{' '}
                      Meanwhile, <MathFormula tex="\text{emp}" /> owns the empty domain <MathFormula tex="\emptyset" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle shift from Chapter 4: in classical Hoare logic, an assertion{' '}
                <MathFormula tex="x = y" /> is <em>pure</em> (it depends only on stack variables). In{' '}
                <strong>Separation Logic</strong> (Reynolds 2002; O&rsquo;Hearn, Reynolds &amp; Yang 2001), assertions
                also carry <strong>spatial ownership</strong> of specific heap addresses.
              </p>
              <Callout kind="invariant" title="Ownership Means Exclusive Footprint Right">
                Saying <MathFormula tex="h \models x \mapsto 1" /> does not merely assert &ldquo;address{' '}
                <code>x</code> happens to hold <code>1</code> in global RAM.&rdquo; It asserts{' '}
                <MathFormula tex="\text{dom}(h) = \{x\}" /> and <MathFormula tex="h(x) = 1" />: this thread/function
                holds the sole linear permission to read, write, or <code>free(x)</code>.
              </Callout>
            </>
          ),
          terms: ['Heaplet (Partial Heap)', 'Points-To Predicate (x ↦ v)', 'Empty Heap (emp)'],
          references: [
            {
              label: 'Separation Logic: A Logic for Shared Mutable Data Structures',
              authors: 'John C. Reynolds',
              venue: 'IEEE LICS',
              year: 2002,
            },
            {
              label: 'Local Reasoning about Programs that Alter Data Structures',
              authors: 'Peter W. O’Hearn, John C. Reynolds, Hongseok Yang',
              venue: 'CSL (LNCS 2142)',
              year: 2001,
            },
          ],
        },
        {
          id: 'check-aliasing-heaplets',
          title: 'Diagnostic Check: Disjoint Heaplets & Points-To Semantics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'In Separation Logic, `x ↦ 1 * y ↦ 2` inherently forbids `x = y` because disjoint union requires `dom(h1) ∩ dom(h2) = ∅`.',
          visual: (
            <CheckQuestion
              scenario="A C function `void swap(int *x, int *y)` has the Separation Logic precondition `(x ↦ a) * (y ↦ b)` and runs `{ int t = *x; *x = *y; *y = t; }`."
              prompt="What happens if a caller tries to invoke `swap(p, p)` with both arguments aliased to the same pointer `p`?"
              options={[
                {
                  id: 'a',
                  label: 'The precondition is satisfied because `(p ↦ a) * (p ↦ a)` just duplicates the same single heap cell',
                  detail: 'Separating conjunction * is NOT classical conjunction ∧; two disjoint heaplets cannot share address p.',
                },
                {
                  id: 'b',
                  label: 'The precondition `(p ↦ a) * (p ↦ b)` is UNSATISFIABLE (false), statically rejecting the aliased call `swap(p, p)`',
                  detail: 'Because dom({p}) ∩ dom({p}) = {p} ≠ ∅, no heaplet h can split as h1 ⊎ h2 with both owning p.',
                },
                {
                  id: 'c',
                  label: 'The XOR trick `*x ^= *y; *y ^= *x; *x ^= *x;` works cleanly even when `x == y`',
                  detail: 'Actually XOR swap zeroes out `*p` when `x == y`—another classic aliasing bug!',
                },
                {
                  id: 'd',
                  label: 'Separation Logic automatically inserts a runtime `if (x == y) return;` check',
                  detail: 'Separation Logic is a static program logic, not a runtime sanitizer.',
                },
              ]}
              correctId="b"
              explanation="Separating conjunction `P * Q` requires splitting the heaplet into two DISJOINT pieces `h1 ⊎ h2`. Since `p ↦ a` demands `dom(h1) = {p}` and `p ↦ b` demands `dom(h2) = {p}`, their domains overlap (`{p} ∩ {p} ≠ ∅`), making `(p ↦ a) * (p ↦ b)` identically false. Thus any verified call to `swap` is guaranteed `x ≠ y` without explicit inequality annotations."
            />
          ),
          notes: (
            <>
              <p>
                Contrast this with classical conjunction <MathFormula tex="\land" />: in Separation Logic,{' '}
                <MathFormula tex="(x \mapsto a) \land (y \mapsto b)" /> <em>does</em> allow <MathFormula tex="x = y" />{' '}
                (when <MathFormula tex="a = b" />), whereas <MathFormula tex="(x \mapsto a) * (y \mapsto b)" />{' '}
                enforces <MathFormula tex="x \neq y" /> automatically!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'separating-conjunction-wand-frame-csl',
      number: '5.1.2',
      title: 'Separating Conjunction (*), Magic Wand (-*), Frame Rule & CSL',
      depth: 'mechanism',
      summary:
        'Define partial-heaplet semantics for `*` and `-*`, prove why the Reynolds/O’Hearn Frame Rule is sound under fault-avoiding small-footprint semantics, and extend to Concurrent Separation Logic (CSL) lock and channel invariants.',
      prerequisites: ['Section 5.1.1 (Partial Heaplets & Points-To Ownership)'],
      terms: [
        'Separating Conjunction (P * Q)',
        'Magic Wand (P -* Q)',
        'Frame Rule',
        'Safety Monotonicity',
        'Concurrent Separation Logic (CSL)',
        'Resource Invariant',
      ],
      slides: [
        {
          id: 'sep-conjunction-and-magic-wand',
          title: 'Formal Semantics: Separating Conjunction (*) & Magic Wand (-*)',
          subtitle: 'Algebraic connectives over disjoint heaplets—plus how Magic Wand captures partial traversals and callbacks',
          tag: 'Foundations & Formal Theory',
          fragments: 2,
          takeaway:
            '`P * Q` splits a heaplet into two disjoint pieces; its adjoint `P -* Q` (Magic Wand) represents "if you give me a disjoint `P`, together we form `Q`"—ideal for list zippers and borrowing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Heaplet Semantics of Separation Logic Connectives (h1 ⊥ h2 ⇔ dom(h1) ∩ dom(h2) = ∅)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Empty & Singleton Heaplets',
                    tex: 'h \\models \\text{emp} \\iff \\text{dom}(h) = \\emptyset \\qquad h \\models (x \\mapsto v) \\iff \\text{dom}(h) = \\{x\\} \\land h(x) = v',
                    note: 'Exact-footprint semantics ("precise" assertions): x ↦ v owns ONLY cell x—nothing extra.',
                  },
                  {
                    label: '2. Separating Conjunction (P * Q)',
                    tex: 'h \\models P * Q \\iff \\exists h_1, h_2.\\; (h_1 \\perp h_2) \\land (h = h_1 \\uplus h_2) \\land (h_1 \\models P) \\land (h_2 \\models Q)',
                    note: 'Monoid with unit `emp`: P * emp ⊣⊢ P, commutative (P * Q ⊣⊢ Q * P), associative.',
                  },
                  {
                    label: '3. Magic Wand / Separating Implication (P -* Q)',
                    tex: 'h \\models (P \\mathrel{-\\!*} Q) \\iff \\forall h\'.\\; (h \\perp h\' \\land h\' \\models P) \\implies (h \\uplus h\') \\models Q',
                    note: 'Currying adjoint: (P * R ⊢ Q) ⇔ (R ⊢ P -* Q). Eliminates via Modus Ponens: P * (P -* Q) ⊢ Q.',
                  },
                  {
                    label: '4. Inductive Linked-List Segment Example',
                    tex: '\\text{List}(\\text{nil}) \\equiv \\text{emp}, \\qquad \\text{List}(x) \\equiv \\exists v, n.\\; (x \\mapsto (v, n)) * \\text{List}(n)',
                    note: 'Every node in List(x) is pairwise disjoint—statistically ruling out cycles unless using segment predicates!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Magic Wand (<MathFormula tex="P \mathrel{-\!*} Q" />) Matters in Practice</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose a function traverses a B-tree or linked list to node <code>cur</code> and yields a
                      mutable reference to <code>cur</code>. The caller temporarily holds{' '}
                      <MathFormula tex="(\text{cur} \mapsto v)" /> together with the <strong>wand</strong>{' '}
                      <MathFormula tex="(\text{cur} \mapsto v') \mathrel{-\!*} \text{Tree}(\text{root})" />: once the
                      borrow ends, Modus Ponens restores the full tree!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Non-Linear Intuitionistic Trap</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unlike classical logic, <MathFormula tex="P \not\vdash P * P" /> (no contraction/duplication for
                      linear resources!) and in exact (classical) separation logic <MathFormula tex="P * Q \not\vdash P" />{' '}
                      (no weakening, unless we wrap <MathFormula tex="* \text{true}" /> or use intuitionistic Iris).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the algebraic beauty: <MathFormula tex="(\text{Assertion}, *, \text{emp})" /> forms a{' '}
                <strong>commutative monoid</strong>, and <MathFormula tex="\mathrel{-\!*}" /> is the{' '}
                <strong>residual / exponential</strong> making Separation Logic a{' '}
                <strong>Bunched Implications (BI)</strong> logic (O&rsquo;Hearn &amp; Pym 1999).
              </p>
            </>
          ),
          terms: ['Separating Conjunction (P * Q)', 'Magic Wand (P -* Q)'],
          references: [
            {
              label: 'The Logic of Bunched Implications',
              authors: 'Peter W. O’Hearn, David J. Pym',
              venue: 'Bulletin of Symbolic Logic',
              year: 1999,
            },
          ],
        },
        {
          id: 'frame-rule-and-csl-invariants',
          title: 'Soundness of the Frame Rule & Concurrent Separation Logic (CSL)',
          subtitle: 'Proving modular functions once on small footprints—and scaling to multi-threaded locks & channels',
          tag: 'Canonical Theorems · Frame Rule & CSL',
          fragments: 2,
          takeaway:
            'Fault-avoiding Hoare triples satisfy Safety Monotonicity and the Frame Property, making Reynolds/O’Hearn’s Frame Rule sound—and enabling Concurrent Separation Logic (CSL) to verify parallel threads compositionally.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FrameAndCslSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Fault-Avoiding Triples Guarantee Frame Soundness</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Separation Logic, <MathFormula tex="\{P\}\, c\, \{Q\}" /> means <strong>c never faults</strong>{' '}
                      (no segfault/out-of-bounds read/write) from any heap <MathFormula tex="h \models P" />. By{' '}
                      <strong>Safety Monotonicity</strong>, adding disjoint heap <MathFormula tex="h_R \models R" />{' '}
                      cannot introduce a fault; by the <strong>Frame Property</strong>, every step of{' '}
                      <MathFormula tex="c" /> only alters <MathFormula tex="h_P" /> and leaves <MathFormula tex="h_R" />{' '}
                      byte-for-byte identical!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. CSL: Disjoint Concurrency &amp; Resource Invariants</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      O&rsquo;Hearn (2004) &amp; Brookes (2004) proved that if <MathFormula tex="c_1" /> and{' '}
                      <MathFormula tex="c_2" /> own disjoint heaplets (<MathFormula tex="P_1 * P_2" />), they can run{' '}
                      in parallel with <strong>zero interference</strong>. Shared data lives inside a{' '}
                      <strong>mutex resource invariant <MathFormula tex="R" /></strong>: <code>lock(m)</code> transfers{' '}
                      <MathFormula tex="R" /> into the thread; <code>unlock(m)</code> must give <MathFormula tex="R" /> back!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did classical Hoare logic fail to get a Frame Rule? Because in classical Hoare logic, you could write
                a command that probes an unmentioned address (e.g., <code>if (alloc_or_read(z))</code>) or assume
                address allocation is non-local. Making dereferencing unowned memory a <strong>hard fault</strong>{' '}
                (which valid triples forbid!) is what makes Yang &amp; O&rsquo;Hearn&rsquo;s (2002) Frame Rule soundness
                theorem work!
              </p>
              <Callout kind="research" title="Side Condition on Stack Variables: mod(c) ∩ fv(R) = ∅">
                If thread <code>c</code> mutates a stack variable <code>z</code> mentioned inside <code>R</code> (e.g.{' '}
                <code>z := z + 1</code> while <code>R ≡ z ↦ 5</code>), then <code>R</code> can break even without
                touching <code>dom(R)</code>! Production systems treat stack variables as <em>variables-as-resource</em>{' '}
                (Bornat et al.) or keep them immutable (SSA).
              </Callout>
            </>
          ),
          terms: ['Frame Rule', 'Safety Monotonicity', 'Concurrent Separation Logic (CSL)', 'Resource Invariant'],
          references: [
            {
              label: 'A Semantic Basis for Local Reasoning',
              authors: 'Hongseok Yang, Peter W. O’Hearn',
              venue: 'FoSSaCS (LNCS 2303)',
              year: 2002,
            },
            {
              label: 'Resources, Concurrency, and Local Reasoning (CSL)',
              authors: 'Peter W. O’Hearn',
              venue: 'Theoretical Computer Science (TCS)',
              year: 2007,
            },
            {
              label: 'A Semantics for Concurrent Separation Logic',
              authors: 'Stephen Brookes',
              venue: 'Theoretical Computer Science (TCS)',
              year: 2007,
            },
          ],
        },
        {
          id: 'check-frame-and-csl',
          title: 'Diagnostic Check: Frame Rule & CSL Resource Invariant Transfer',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'In CSL, a mutex invariant `R` belongs to the lock when unlocked and moves exclusively into the owning thread between `lock(m)` and `unlock(m)`—so threads cannot touch `R` outside the critical section.',
          visual: (
            <CheckQuestion
              scenario="A mutex `m` protects resource invariant `R ≡ (head ↦ p) * (p ↦ 42)`. Thread T1 holds local frame `F ≡ (q ↦ 7)` (disjoint from `R`), calls `lock(m)`, reads `*p`, writes `*p := 99`, and calls `unlock(m)`."
              prompt="Which statement accurately describes ownership inside T1 and why T2 cannot race on `p`?"
              options={[
                {
                  id: 'a',
                  label: 'T1 holds `F * R` inside the critical section; `unlock(m)` returns `R` (with `p ↦ 99`) to `m` while T1 retains `F`, and T2 cannot mention `p` until it acquires `m`',
                  detail: 'Ownership of R transfers cleanly at lock/unlock boundaries, while disjoint frame F remains untouched in T1.',
                },
                {
                  id: 'b',
                  label: 'T1 only acquires `head ↦ p`, while `p ↦ 42` remains globally readable by T2 without locking',
                  detail: 'Both cells belong to R, so neither head nor p is accessible without holding m.',
                },
                {
                  id: 'c',
                  label: 'T1 duplicates `R` on `lock(m)` so both `m` and T1 own `p ↦ 99` forever afterward',
                  detail: 'Ownership is linear—if both T1 and m kept R, a subsequent thread acquiring m would race with T1.',
                },
                {
                  id: 'd',
                  label: 'The Frame Rule cannot apply to `q ↦ 7` because `m` is shared across threads',
                  detail: 'Framing preserves `q ↦ 7` in T1 across `lock(m)`, `*p := 99`, and `unlock(m)` precisely because `q ∉ dom(R)`.',
                },
              ]}
              correctId="a"
              explanation="In Concurrent Separation Logic (CSL), `lock(m)` has spec `{emp} lock(m) {R}` and `unlock(m)` has spec `{R} unlock(m) {emp}`. Framing with T1's private state `F = (q ↦ 7)` yields `{F} lock(m) {F * R}`. Inside the critical section T1 mutates `p` (updating `R` to `(head ↦ p) * (p ↦ 99)`), and `unlock(m)` consumes `R` back into the lock, leaving T1 with `F`."
            />
          ),
          notes: (
            <>
              <p>
                Notice how <strong>pointer transfer</strong> works naturally in CSL too: if T1 swaps <code>head</code> to
                point to <code>q</code> and forgets <code>p</code> inside <code>R</code>, T1 can release{' '}
                <code>(head ↦ q) * (q ↦ 7)</code> back to the lock and keep <code>p ↦ 99</code> privately—zero
                copies, zero races!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'biabduction-fractional-iris',
      number: '5.1.3',
      title: 'Bi-Abduction (Meta Infer), Fractional Permissions & Iris Ghost State',
      depth: 'internals',
      summary:
        'See how Meta Infer automates Separation Logic via compositional Bi-Abduction (`A * M ⊢ B * F`), how Fractional Permissions (`π ∈ (0, 1]`) enable parallel shared reads without data races, and how Iris unifies higher-order ghost state, view shifts, and impredicative invariants.',
      prerequisites: ['Section 5.1.2 (Frame Rule & CSL Resource Invariants)'],
      terms: [
        'Local-Footprint Reasoning',
        'Bi-Abduction (Antiframe & Frame)',
        'Meta Infer',
        'Fractional Permissions (π)',
        'Iris Logic',
        'Partial Commutative Monoid (PCM)',
        'View Shift (⇒)',
      ],
      slides: [
        {
          id: 'bi-abduction-meta-infer',
          title: 'Scaling to 10M+ LOC: Local Footprints & Bi-Abduction (Meta Infer)',
          subtitle: 'Computing missing preconditions (Antiframe M) and preserved leftovers (Frame F) bottom-up without whole-program invariants',
          tag: 'Core Mechanisms · Bi-Abduction',
          fragments: 0,
          takeaway:
            'Bi-Abduction solves `A * M ⊢ B * F` at every call site—discovering both the missing precondition `M` a caller must supply and the leftover frame `F` untouched by the callee.',
          visual: (
            <CodeWalkthrough
              title="Symbolic Execution with Bi-Abduction (Calcagno, Distefano, O'Hearn & Yang)"
              filename="bi_abduction_step.txt"
              language="c"
              code={BIABDUCTION_CODE}
              steps={[
                {
                  title: 'Caller State A & Callee Precondition B',
                  lines: [2, 3],
                  tag: 'Entailment',
                  explanation:
                    'At a call site, the analyzer holds symbolic heap A = (x ↦ 10) * (z ↦ 99), while the callee summary requires B = (x ↦ _) * (y ↦ _). Notice A has extra cell z, but lacks y!',
                },
                {
                  title: 'Cancel Common Footprint & Infer Frame F',
                  lines: [5, 6, 8, 9],
                  tag: 'Frame F',
                  explanation:
                    'First match (x ↦ 10) against (x ↦ _). The remaining cell (z ↦ 99) in A is not needed by the callee, so Frame Inference sets F = (z ↦ 99).',
                },
                {
                  title: 'Abduct Missing Antiframe M',
                  lines: [11, 12],
                  tag: 'Antiframe M',
                  explanation:
                    'The unmatched requirement (y ↦ _) in B cannot be derived from A alone. Abduction guesses the minimal missing resource M = (y ↦ _) and propagates it up as a caller requirement!',
                },
                {
                  title: 'Apply Postcondition & Continue Compositional Analysis',
                  lines: [14, 15, 16],
                  tag: 'Summary',
                  explanation:
                    'Because A * M ⊢ B * F holds, the caller consumes B, replaces it with callee postcondition (emp), and keeps Frame F = (z ↦ 99)—analyzing functions independently in parallel.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Meta Infer</strong> (Calcagno et al., POPL 2009 / JACM 2011; Distefano et al., CACM 2019)
                turned Separation Logic from an interactive theorem-proving tool into an industrial static analyzer
                running on every diff across tens of millions of lines of C, C++, Java, and Objective-C at Meta.
              </p>
              <Callout kind="production" title="Why Bi-Abduction Scales Linearly Across Codebases">
                Instead of analyzing callers + callees together in one giant SMT query, Infer analyzes each function
                bottom-up along the call graph to synthesize compact pre/post summaries. Each function summary only
                mentions its <strong>local footprint</strong>—recomputing only changed functions on incremental CI diffs!
              </Callout>
            </>
          ),
          terms: ['Local-Footprint Reasoning', 'Bi-Abduction (Antiframe & Frame)', 'Meta Infer'],
          references: [
            {
              label: 'Compositional Shape Analysis by Means of Bi-Abduction',
              authors: 'Cristiano Calcagno, Dino Distefano, Peter W. O’Hearn, Hongseok Yang',
              venue: 'ACM POPL / Journal of the ACM',
              year: 2011,
            },
            {
              label: 'Scaling Static Analyses at Facebook (Meta Infer)',
              authors: 'Dino Distefano, Manuel Fähndrich, Francesco Logozzo, Peter W. O’Hearn',
              venue: 'Communications of the ACM',
              year: 2019,
            },
          ],
        },
        {
          id: 'fractional-permissions-and-iris',
          title: 'Fractional Permissions & Iris: Higher-Order Ghost State & View Shifts',
          subtitle: 'Moving from exclusive heap cells to shared read permissions, user-defined PCM ghost protocols, and impredicative invariants',
          tag: 'Internals · Fractional & Iris',
          fragments: 2,
          takeaway:
            'Fractional permissions `x ↦[π] v` allow arbitrary concurrent reads whenever `π > 0` while reserving writes for `π = 1`; Iris generalizes ownership to any Partial Commutative Monoid (PCM) with ghost state, view shifts, and masked invariants.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Fractional Permissions (Boyland 2003) & Iris Ghost Monoid Core"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Fractional Splitting & Recombining (π ∈ (0, 1])',
                    tex: '(x \\overset{\\pi_1 + \\pi_2}{\\mapsto} v) \\;\\dashv\\vdash\\; (x \\overset{\\pi_1}{\\mapsto} v) * (x \\overset{\\pi_2}{\\mapsto} v)',
                    note: 'Reading *x requires only π > 0; mutating *x := w or free(x) strictly requires full π = 1.',
                  },
                  {
                    label: '2. Why Write + Concurrent Read Is Impossible',
                    tex: '\\forall \\pi_1, \\pi_2 > 0.\\; (x \\overset{\\pi_1}{\\mapsto} v) * (x \\overset{\\pi_2}{\\mapsto} w) \\implies (\\pi_1 + \\pi_2 \\le 1) \\land (v = w)',
                    note: 'If Thread 1 holds π = 1 for writing, NO other thread can hold any π > 0 share—statistically ruling out races!',
                  },
                  {
                    label: '3. Iris Ghost State via Partial Commutative Monoids (PCMs)',
                    tex: '\\text{own}\\; \\gamma\\; (a \\cdot b) \\;\\dashv\\vdash\\; \\text{own}\\; \\gamma\\; a * \\text{own}\\; \\gamma\\; b \\qquad \\text{valid}(a \\cdot b)',
                    note: 'Ghost location γ tracks logical protocol tokens (tickets, epochs, monotone counters) with zero runtime bytes.',
                  },
                  {
                    label: '4. Iris Invariants & View Shifts (Fancy Updates)',
                    tex: '\\iota : P^{\\mathcal{N}} \\qquad\\qquad P \\Rrightarrow_{\\mathcal{E}_1,\\, \\mathcal{E}_2} Q',
                    note: 'Opening invariant ι removes N from mask E (preventing re-entrant double-opening) for one atomic step.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Iris Uses Step-Indexed Impredicative Invariants</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In higher-order languages (closures, Rust trait objects, locks inside heap structs), an invariant{' '}
                      <MathFormula tex="P" /> may assert ownership of <em>another invariant</em> or a stored function
                      specification. Naive recursion creates Russell-style circularity; <strong>Iris</strong> uses
                      step-indexing (<MathFormula tex="\triangleright P" />, &ldquo;later&rdquo;) to make impredicative
                      invariants mathematically sound!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Ghost State &amp; View Shifts (<MathFormula tex="P \Rrightarrow Q" />)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>view shift</strong> updates logical ghost state (e.g., recording in an authoritative
                      ghost map that a lock-free queue node was logically dequeued) without executing physical CPU
                      instructions—bridging physical atomics (CAS) to abstract linearizability specs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Iris</strong> (Jung, Swasey, Sieczkowski, Svendsen, Turon, Birkedal, Dreyer — POPL
                2015 / JFP 2018) collapses dozens of ad-hoc concurrency logics (Rely-Guarantee, CAP, TaDA, FCSL) into
                just two primitives: <strong>ghost ownership over user-chosen PCMs</strong> (<code>own γ a</code>) and{' '}
                <strong>impredicative invariants</strong> (<MathFormula tex="\iota : P^{\mathcal{N}}" />).
              </p>
            </>
          ),
          terms: ['Fractional Permissions (π)', 'Iris Logic', 'Partial Commutative Monoid (PCM)', 'View Shift (⇒)'],
          references: [
            {
              label: 'Iris from the Ground Up: A Modular Foundation for Higher-Order Concurrent Separation Logic',
              authors: 'Ralf Jung, Robbert Krebbers, Jacques-Henri Jourdan, Aleš Bizjak, Lars Birkedal, Derek Dreyer',
              venue: 'Journal of Functional Programming (JFP)',
              year: 2018,
            },
            {
              label: 'Checking Interference with Fractional Permissions',
              authors: 'John Boyland',
              venue: 'SAS (LNCS 2694)',
              year: 2003,
            },
          ],
        },
        {
          id: 'check-biabduction-and-fractional',
          title: 'Diagnostic Check: Bi-Abduction & Fractional Permissions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.3',
          fragments: 0,
          takeaway:
            'Bi-abduction decomposes mismatches into Antiframe M (missing caller requirement) and Frame F (preserved leftover); fractional permissions permit concurrent reads for π > 0 and require π = 1 for writes.',
          visual: (
            <CheckQuestion
              scenario="Suppose caller symbolic state is `A = (p ↦[0.5] 10) * (q ↦[1.0] 20)`, and a helper function `mutate_p(p)` requires full write ownership `B = (p ↦[1.0] _)`."
              prompt="Under fractional bi-abduction `A * M ⊢ B * F`, what missing Antiframe `M` and leftover Frame `F` are needed?"
              options={[
                {
                  id: 'a',
                  label: 'Antiframe M = (p ↦[0.5] 10) and Frame F = (q ↦[1.0] 20)',
                  detail: 'Adding the remaining 0.5 share completes p’s permission to 1.0 for write, while q stays untouched in Frame F.',
                },
                {
                  id: 'b',
                  label: 'Antiframe M = emp and Frame F = (p ↦[0.5] 10) * (q ↦[1.0] 20)',
                  detail: 'With M = emp, p only has 0.5 permission—insufficient to satisfy B’s full 1.0 write requirement.',
                },
                {
                  id: 'c',
                  label: 'Antiframe M = (q ↦[1.0] 20) and Frame F = (p ↦[0.5] 10)',
                  detail: 'This swaps M and F: q is already present in A, whereas p is missing 0.5.',
                },
                {
                  id: 'd',
                  label: 'Fractional permissions allow `p ↦[0.5] 10` to mutate `*p` directly without any Antiframe',
                  detail: 'Any mutation or deallocation strictly requires π = 1.0.',
                },
              ]}
              correctId="a"
              explanation="The caller already holds half permission `p ↦[0.5] 10` and full ownership `q ↦[1.0] 20`. Because `mutate_p(p)` demands `p ↦[1.0] _`, the missing piece (Antiframe `M`) is the remaining half `p ↦[0.5] 10` so `0.5 + 0.5 = 1.0`. Cell `q` is irrelevant to `mutate_p` and passes around the call in Frame `F = (q ↦[1.0] 20)`."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly fractional arithmetic integrates with separating conjunction: if two threads share a
                read-only lookup table, each holds <MathFormula tex="1/2" /> (or existential <MathFormula tex="\exists \pi > 0" />
                ), and neither can accidentally mutate or free the table!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
