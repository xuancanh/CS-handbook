import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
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
        h2 = [0x104 → 2]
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

const VOCAB_PRIMER: Array<{ term: string; def: string }> = [
  {
    term: 'Heaplet',
    def: 'A small finite partial map h : Loc ⇀ Val covering only the memory cells owned by one assertion or function.',
  },
  {
    term: 'Disjoint Union (⊎)',
    def: 'Merging two heaplets h1 and h2 only when their domains do not overlap: dom(h1) ∩ dom(h2) = ∅.',
  },
  {
    term: 'Points-To (x ↦ v)',
    def: 'Singleton ownership assertion: this heaplet contains exclusively address x, and cell x stores value v.',
  },
  {
    term: 'Separating Conjunction (*)',
    def: 'P * Q means memory splits into two disjoint heaplets where one satisfies P and the other satisfies Q.',
  },
  {
    term: 'Magic Wand (-*)',
    def: 'Separating implication: P -* Q is a promise that joining any disjoint heaplet satisfying P yields Q.',
  },
  {
    term: 'Frame Rule',
    def: 'Lets a local proof {P} c {Q} carry any untouched disjoint memory R automatically: {P * R} c {Q * R}.',
  },
  {
    term: 'CSL',
    def: 'Concurrent Separation Logic: extends Separation Logic with disjoint parallel threads and mutex invariants.',
  },
  {
    term: 'Bi-Abduction',
    def: 'Solves A * M ⊢ B * F to infer both missing caller precondition M (antiframe) and untouched leftover F (frame).',
  },
  {
    term: 'Fractional Permission (π)',
    def: 'A share π in (0, 1] on x ↦ v: any π > 0 allows concurrent reads, while full π = 1 is required to write or free.',
  },
  {
    term: 'PCM',
    def: 'Partial Commutative Monoid: an algebraic rulebook defining which logical tokens can combine validly.',
  },
  {
    term: 'Ghost State',
    def: 'Zero-byte proof-only state (epochs, tickets, maps) tracking program protocols without changing machine code.',
  },
  {
    term: 'UAF',
    def: 'Use-After-Free: reading or writing through a pointer after free() has already released its memory cell.',
  },
  {
    term: 'ABA',
    def: 'Lock-free Compare-and-Swap bug where a freed address is reallocated so pointer equality hides a state change.',
  },
  {
    term: 'TCB',
    def: 'Trusted Computing Base: the small set of unverified code, axioms, or tools whose bugs could break soundness.',
  },
];

export const separationLogicAndFrameRuleTopic: Topic = {
  id: 'separation-logic-frame-rule',
  number: '6.1',
  title: 'Separation Logic, Frame Rule & Concurrent Ownership',
  summary:
    'Move from global-heap aliasing failures to partial-heaplet ownership (⊎), Separating Conjunction (*), Magic Wand (-*), Reynolds/O’Hearn Frame Rule soundness, Concurrent Separation Logic (CSL), Bi-Abduction, Fractional Permissions, and Iris ghost state.',
  status: 'ready',
  sections: [
    {
      id: 'hoare-aliasing-partial-heaplets',
      number: '6.1.1',
      title: 'Why Classical Hoare Logic Fails on Aliased Pointers & Partial Heaplets',
      depth: 'concept',
      summary:
        'Trace a two-line pointer snippet (*x = 1; *y = 2) to see why global-heap Hoare logic collapses under pointer aliasing, work through a concrete two-address heaplet trace, and build a complete vocabulary primer.',
      prerequisites: [
        'formal-03-smt-z3 (Chapter 5: Hoare Triples {P} c {Q}, Weakest Preconditions & McCarthy Array Axioms)',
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
            'Why *x = 1; *y = 2 defeats naive Hoare assignment—and how splitting memory into disjoint heaplets restores local reasoning',
          tag: 'Basics -> First-Principles Intuition',
          fragments: 2,
          takeaway:
            'Classical Hoare logic treats the heap as one giant global array H, forcing quadratic x ≠ y alias guards; Separation Logic models each assertion as owning a small partial heaplet h : Loc ⇀ Val.',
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
                As a quick refresher on the classical baseline (Hoare triples and array models from Chapter 5): a Hoare
                triple <MathFormula tex="\{P\}\, c\, \{Q\}" /> states that if precondition <MathFormula tex="P" /> holds
                before command <MathFormula tex="c" /> runs, then postcondition <MathFormula tex="Q" /> holds after it
                terminates. Classical verifiers model all of RAM as one global array <MathFormula tex="H" />, using
                McCarthy&rsquo;s <code>store(H, y, 2)</code> and <code>select(H, x)</code> axioms where writing to{' '}
                <code>y</code> must ask at every subsequent read whether <code>x == y</code>.
              </p>
              <p>
                That global view works cleanly for local scalar variables, which never alias one another. The instant
                pointers enter the language, every write becomes a potential long-distance bomb: proving that{' '}
                <code>*y = 2</code> preserves an invariant about a linked list ten function calls away forces you to
                thread explicit <MathFormula tex="y \neq p_i" /> disequalities for every single node{' '}
                <MathFormula tex="p_i" /> in the program.
              </p>
              <p>
                <strong>Separation Logic</strong> (Reynolds 2002; O&rsquo;Hearn, Reynolds &amp; Yang 2001) fixes this
                at the root by changing what an assertion talks about. Instead of describing all of RAM, each formula
                owns a tiny <strong>partial heaplet</strong>—just the cells a piece of code is actually permitted to
                touch. Unmentioned cells are not merely forgotten; they are <em>forbidden</em> to be dereferenced,
                turning memory isolation from a tedious global proof obligation into a compositional algebra.
              </p>
              <Callout kind="invariant" title="Ownership Means Exclusive Footprint Right">
                Saying <MathFormula tex="h \models x \mapsto 1" /> does not merely assert &ldquo;address{' '}
                <code>x</code> happens to hold <code>1</code> in global RAM.&rdquo; It asserts{' '}
                <MathFormula tex="\text{dom}(h) = \{x\}" /> and <MathFormula tex="h(x) = 1" />: this thread or
                function holds the sole linear permission to read, write, or <code>free(x)</code>.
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
          id: 'worked-heaplet-disjoint-union-trace',
          title: 'Worked 2-Address Trace & Chapter 6 Vocabulary Primer',
          subtitle:
            'Stepping through 0x100 → 1 and 0x104 → 2 under both aliasing (x == y) and disjoint ownership (x != y), plus every core symbol defined in plain English',
          tag: 'Worked Example & Glossary',
          fragments: 2,
          takeaway:
            'Concrete 2-cell trace: under aliasing (x = y = 0x100), *y = 2 silently overwrites *x; under disjoint union ⊎, dom({0x100}) ∩ dom({0x104}) = ∅ guarantees both cells stay isolated.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Two-Address Heap Trace: *x = 1; *y = 2; assert(*x == 1)"
                columns={['Pointer Setup', 'Heaplet Effect', 'Assertion Verdict']}
                steps={[
                  {
                    label: 'Case A1 · Initial (Aliased)',
                    summary: 'Both x and y hold address 0x100 in a single global array H.',
                    status: 'normal',
                    state: {
                      'Pointers': 'x = 0x100, y = 0x100',
                      'Heap State': '{0x100 ↦ 0, 0x104 ↦ 0}',
                      'SL Check': 'x ↦ 0 * y ↦ 0 is FALSE (overlap at 0x100)',
                    },
                  },
                  {
                    label: 'Case A2 · After *x = 1; *y = 2',
                    summary: 'Writing through y overwrites the exact same slot 0x100 that x reads.',
                    status: 'fault',
                    state: {
                      'After *x = 1': 'H = {0x100 ↦ 1, 0x104 ↦ 0}',
                      'After *y = 2': 'H = {0x100 ↦ 2, 0x104 ↦ 0}',
                      'assert(*x == 1)': 'FAIL: *x reads 2, not 1!',
                    },
                  },
                  {
                    label: 'Case B1 · Initial (Disjoint)',
                    summary: 'Separation Logic splits the 2-cell heap into h1 = {0x100 ↦ 0} and h2 = {0x104 ↦ 0}.',
                    status: 'ok',
                    state: {
                      'Pointers': 'x = 0x100, y = 0x104',
                      'Disjoint Union': 'h = h1 ⊎ h2  (dom ∩ = ∅)',
                      'SL Precondition': '(x ↦ 0) * (y ↦ 0) HOLDS',
                    },
                  },
                  {
                    label: 'Case B2 · After *x = 1; *y = 2',
                    summary: '*x = 1 touches only h1; *y = 2 touches only h2. Neither write can disturb the other.',
                    status: 'ok',
                    state: {
                      'After *x = 1': 'h1 = {0x100 ↦ 1}, h2 = {0x104 ↦ 0}',
                      'After *y = 2': 'h1 = {0x100 ↦ 1}, h2 = {0x104 ↦ 2}',
                      'assert(*x == 1)': 'PASS: (x ↦ 1) * (y ↦ 2)',
                    },
                  },
                ]}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer (Part 1: Core Ownership)</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '0.28rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      {VOCAB_PRIMER.slice(0, 7).map((item) => (
                        <div key={item.term} style={{ lineHeight: 1.38 }}>
                          <strong style={{ color: 'var(--text)' }}>{item.term}:</strong> {item.def}
                        </div>
                      ))}
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vocabulary Primer (Part 2: Automation &amp; Concurrency)</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '0.28rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      {VOCAB_PRIMER.slice(7).map((item) => (
                        <div key={item.term} style={{ lineHeight: 1.38 }}>
                          <strong style={{ color: 'var(--text)' }}>{item.term}:</strong> {item.def}
                        </div>
                      ))}
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two-address trace row by row before diving into formal symbols. When RAM has just two
                cells—<code>0x100</code> and <code>0x104</code>—everything about Separation Logic becomes concrete. In
                Case A, both variables point to <code>0x100</code>, so the global heap satisfies{' '}
                <code>*x = 1</code> for only one instant before <code>*y = 2</code> silently replaces the value at{' '}
                <code>0x100</code> with <code>2</code>. Notice that even if you tried to state the Separation Logic
                precondition <MathFormula tex="(x \mapsto 0) * (y \mapsto 0)" /> in Case A, it would immediately evaluate
                to <strong>false</strong> because no single cell can belong to both sides of a disjoint union{' '}
                <MathFormula tex="\uplus" />.
              </p>
              <p>
                In Case B, <code>x = 0x100</code> owns <MathFormula tex="h_1 = \{0x100 \mapsto 0\}" /> while{' '}
                <code>y = 0x104</code> owns <MathFormula tex="h_2 = \{0x104 \mapsto 0\}" />. Because their domains are
                disjoint, each update rewrites only its own single-entry map: <MathFormula tex="h_1" /> moves from{' '}
                <code>0</code> to <code>1</code> while <MathFormula tex="h_2" /> stays frozen, and then{' '}
                <MathFormula tex="h_2" /> moves from <code>0</code> to <code>2</code> while <MathFormula tex="h_1" />{' '}
                stays frozen. Recombining <MathFormula tex="h_1 \uplus h_2" /> yields{' '}
                <code>{'{0x100 ↦ 1, 0x104 ↦ 2}'}</code> with zero alias checks!
              </p>
              <p>
                Keep the 14-term Vocabulary Primer handy as your self-contained field guide for the rest of this
                chapter. Every later theorem—from the Frame Rule and Bi-Abduction in Meta Infer to Iris ghost epochs in
                RustBelt and linear <code>PointsToRaw</code> tokens in Verus—is built by recombining those exact terms.
                Whenever you see an unfamiliar acronym such as <strong>PCM</strong>, <strong>UAF</strong>,{' '}
                <strong>ABA</strong>, or <strong>TCB</strong>, pause and connect it back to one concrete question:
                &ldquo;Which piece of state owns permission to perform this step, and can anyone else touch it?&rdquo;
              </p>
            </>
          ),
          terms: [
            'Heaplet (Partial Heap)',
            'Disjoint Union (⊎)',
            'Points-To Predicate (x ↦ v)',
            'Separating Conjunction (*)',
            'Magic Wand (-*)',
          ],
        },
        {
          id: 'check-aliasing-heaplets',
          title: 'Diagnostic Check: Disjoint Heaplets & Points-To Semantics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'In Separation Logic, x ↦ 1 * y ↦ 2 inherently forbids x = y because disjoint union requires dom(h1) ∩ dom(h2) = ∅.',
          visual: (
            <CheckQuestion
              scenario="A C function void swap(int *x, int *y) has the Separation Logic precondition (x ↦ a) * (y ↦ b) and runs { int t = *x; *x = *y; *y = t; }."
              prompt="What happens if a caller tries to invoke swap(p, p) with both arguments aliased to the same pointer p?"
              options={[
                {
                  id: 'a',
                  label: 'The precondition is satisfied because (p ↦ a) * (p ↦ a) just duplicates the same single heap cell',
                  detail: 'Separating conjunction * is NOT classical conjunction ∧; two disjoint heaplets cannot share address p.',
                },
                {
                  id: 'b',
                  label: 'The precondition (p ↦ a) * (p ↦ b) is UNSATISFIABLE (false), statically rejecting the aliased call swap(p, p)',
                  detail: 'Because dom({p}) ∩ dom({p}) = {p} ≠ ∅, no heaplet h can split as h1 ⊎ h2 with both owning p.',
                },
                {
                  id: 'c',
                  label: 'The XOR trick *x ^= *y; *y ^= *x; *x ^= *x; works cleanly even when x == y',
                  detail: 'Actually XOR swap zeroes out *p when x == y—another classic aliasing bug!',
                },
                {
                  id: 'd',
                  label: 'Separation Logic automatically inserts a runtime if (x == y) return; check',
                  detail: 'Separation Logic is a static program logic, not a runtime sanitizer.',
                },
              ]}
              correctId="b"
              explanation="Separating conjunction P * Q requires splitting the heaplet into two DISJOINT pieces h1 ⊎ h2. Since p ↦ a demands dom(h1) = {p} and p ↦ b demands dom(h2) = {p}, their domains overlap ({p} ∩ {p} ≠ ∅), making (p ↦ a) * (p ↦ b) identically false. Thus any verified call to swap is guaranteed x ≠ y without explicit inequality annotations."
            />
          ),
          notes: (
            <>
              <p>
                This diagnostic highlights the single sharpest difference between classical conjunction{' '}
                <MathFormula tex="\land" /> and separating conjunction <MathFormula tex="*" />. Under classical{' '}
                <MathFormula tex="\land" />, asserting <MathFormula tex="(x \mapsto a) \land (y \mapsto b)" /> allows
                both formulas to inspect the exact same cell whenever <MathFormula tex="x = y" /> and{' '}
                <MathFormula tex="a = b" />. Under <MathFormula tex="*" />, duplicating ownership of one cell is
                impossible—so the call <code>swap(p, p)</code> is rejected statically before the body is even stepped.
              </p>
              <p>
                Distractors (a) and (d) reveal common misconceptions: <MathFormula tex="*" /> does not mean &ldquo;and
                maybe alias,&rdquo; and Separation Logic emits no hidden runtime branch. Notice also how this
                explains Rust&rsquo;s famous rule forbidding two simultaneous <code>&amp;mut T</code> references to the
                same value: Rust&rsquo;s borrow checker enforces a lightweight syntactic version of disjoint ownership.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'separating-conjunction-wand-frame-csl',
      number: '6.1.2',
      title: 'Separating Conjunction (*), Magic Wand (-*), Frame Rule & CSL',
      depth: 'mechanism',
      summary:
        'Define partial-heaplet semantics for * and -* in plain English with concrete examples, prove why the Reynolds/O’Hearn Frame Rule is sound under fault-avoiding small-footprint semantics, and extend to Concurrent Separation Logic (CSL) lock and channel invariants.',
      prerequisites: ['Section 6.1.1 (Partial Heaplets & Points-To Ownership)'],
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
          subtitle: 'Algebraic connectives over disjoint heaplets—with plain-English meanings and a concrete 2-cell example',
          tag: 'Foundations & Formal Theory',
          fragments: 2,
          takeaway:
            'P * Q splits a heaplet into two disjoint pieces; its adjoint P -* Q (Magic Wand) represents "if you give me a disjoint P, together we form Q"—ideal for list zippers and borrowing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Heaplet Semantics of Separation Logic Connectives (h1 ⊥ h2 means dom(h1) ∩ dom(h2) = ∅)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Empty & Singleton Heaplets (emp, x ↦ v)',
                    tex: 'h \\models \\text{emp} \\iff \\text{dom}(h) = \\emptyset \\qquad h \\models (x \\mapsto v) \\iff \\text{dom}(h) = \\{x\\} \\land h(x) = v',
                    note: 'Plain English: emp owns zero bytes; x ↦ v owns ONLY address x holding v—nothing extra.',
                  },
                  {
                    label: '2. Disjointness & Separating Conjunction (P * Q)',
                    tex: 'h \\models P * Q \\iff \\exists h_1, h_2.\\; (h_1 \\perp h_2) \\land (h = h_1 \\uplus h_2) \\land (h_1 \\models P) \\land (h_2 \\models Q)',
                    note: 'Example: h = {0x100 ↦ 10, 0x104 ↦ 20} splits into h1 = {0x100 ↦ 10} ⊎ h2 = {0x104 ↦ 20}, proving (0x100 ↦ 10) * (0x104 ↦ 20).',
                  },
                  {
                    label: '3. Magic Wand / Separating Implication (P -* Q)',
                    tex: 'h \\models (P \\mathrel{-\\!*} Q) \\iff \\forall h\'.\\; (h \\perp h\' \\land h\' \\models P) \\implies (h \\uplus h\') \\models Q',
                    note: 'Example: h = {0x104 ↦ 20} satisfies (0x100 ↦ 10) -* ((0x100 ↦ 10) * (0x104 ↦ 20)): supply cell 0x100 and you get both cells back.',
                  },
                  {
                    label: '4. Inductive Linked-List Example',
                    tex: '\\text{List}(\\text{nil}) \\equiv \\text{emp}, \\qquad \\text{List}(x) \\equiv \\exists v, n.\\; (x \\mapsto (v, n)) * \\text{List}(n)',
                    note: 'Because * forbids overlap, every node in List(x) lives at a distinct address—ruling out hidden cycles automatically!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Magic Wand (<MathFormula tex="P \mathrel{-\!*} Q" />) Matters in Practice</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Plain English: a wand is a <strong>ticket to reassemble a data structure</strong>. Suppose you walk
                      a B-tree to node <code>cur</code> and lend a mutable reference{' '}
                      <MathFormula tex="(\text{cur} \mapsto v)" />. The rest of the tree becomes the wand{' '}
                      <MathFormula tex="(\text{cur} \mapsto v') \mathrel{-\!*} \text{Tree}(\text{root})" />: when the
                      caller returns the updated node, Modus Ponens (<MathFormula tex="P * (P \mathrel{-\!*} Q) \vdash Q" />)
                      snaps the full tree back together.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Symbol Cheat-Sheet &amp; Substructural Rules</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="h_1 \perp h_2" /> means &ldquo;no shared addresses&rdquo;;{' '}
                      <MathFormula tex="h_1 \uplus h_2" /> means &ldquo;merge those disjoint maps.&rdquo; Unlike
                      classical logic, resources cannot be cloned (<MathFormula tex="P \not\vdash P * P" />, no
                      contraction) and in exact Separation Logic cannot be silently dropped (
                      <MathFormula tex="P * Q \not\vdash P" />, catching memory leaks!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause to translate every symbol in the derivation into everyday speech. Write{' '}
                <MathFormula tex="h \models P" /> as &ldquo;heaplet <MathFormula tex="h" /> pays for assertion{' '}
                <MathFormula tex="P" />.&rdquo; Then <MathFormula tex="\text{emp}" /> is an empty wallet,{' '}
                <MathFormula tex="x \mapsto v" /> is a deed for the single house at address <code>x</code> holding{' '}
                <code>v</code>, <MathFormula tex="h_1 \perp h_2" /> says two deeds cover completely separate lots, and{' '}
                <MathFormula tex="h_1 \uplus h_2" /> bundles those two non-overlapping deeds into one combined estate.
              </p>
              <p>
                Take the tiny concrete heap <MathFormula tex="h = \{0x100 \mapsto 10,\, 0x104 \mapsto 20\}" />. It
                satisfies <MathFormula tex="(0x100 \mapsto 10) * (0x104 \mapsto 20)" /> because we can split it into{' '}
                <MathFormula tex="h_1 = \{0x100 \mapsto 10\}" /> and <MathFormula tex="h_2 = \{0x104 \mapsto 20\}" />.
                Meanwhile, <MathFormula tex="h_2" /> alone satisfies the <strong>Magic Wand</strong>{' '}
                <MathFormula tex="(0x100 \mapsto 10) \mathrel{-\!*} ((0x100 \mapsto 10) * (0x104 \mapsto 20))" />: it is
                a &ldquo;holey&rdquo; two-cell heap waiting for someone to plug in the missing cell{' '}
                <code>0x100</code>. That exact pattern models Rust borrows, functional zippers, and callback framing.
              </p>
              <p>
                Algebraically, <MathFormula tex="(\text{Assertion}, *, \text{emp})" /> forms a{' '}
                <strong>commutative monoid</strong> (associative, commutative, unit <MathFormula tex="\text{emp}" />),
                and <MathFormula tex="\mathrel{-\!*}" /> is its residual adjoint: proving{' '}
                <MathFormula tex="P * R \vdash Q" /> is identical to proving{' '}
                <MathFormula tex="R \vdash P \mathrel{-\!*} Q" />. That pairing makes Separation Logic an instance of
                the <strong>Logic of Bunched Implications (BI)</strong> (O&rsquo;Hearn &amp; Pym 1999)—combining
                classical logic for pure facts with linear resource accounting for memory.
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
                The <strong>Frame Rule</strong> is the crown jewel of Separation Logic because it finally delivers
                true <em>local reasoning</em>: you verify a function <code>inc(x)</code> once against its tiny
                footprint <MathFormula tex="\{x \mapsto v\}\; \text{inc}(x)\; \{x \mapsto v+1\}" />, and every caller
                automatically preserves whatever huge data structure <MathFormula tex="R" /> (a cache, a B-tree, ten
                million user records) sits elsewhere in memory. Without the Frame Rule, every caller would have to
                re-prove the body of <code>inc(x)</code> inside its own giant context.
              </p>
              <p>
                Why did classical Hoare logic fail to get a Frame Rule? Because in a total-heap model, nothing stops a
                command from probing an unmentioned address or relying on which addresses are currently unallocated.
                Making dereferencing an unowned cell a <strong>hard fault</strong>—and defining valid triples as
                <em>fault-avoiding</em>—unlocks Yang &amp; O&rsquo;Hearn&rsquo;s (2002) two semantic pillars:
                <strong>Safety Monotonicity</strong> (extra memory never causes a new crash) and the{' '}
                <strong>Frame Property</strong> (if a program didn&rsquo;t need extra memory to run safely, it leaves
                that extra memory completely untouched).
              </p>
              <p>
                <strong>Concurrent Separation Logic (CSL)</strong> pushes that exact same insight into multi-threading.
                If two threads hold disjoint heaplets <MathFormula tex="P_1 * P_2" />, they can interleave instructions
                in any order with zero data races. When threads must communicate, a mutex <code>m</code> or channel{' '}
                <code>ch</code> acts as a custodian holding a <strong>resource invariant</strong>{' '}
                <MathFormula tex="R" />: acquiring the lock moves <MathFormula tex="R" /> into your thread&rsquo;s
                private heaplet, and releasing the lock demands that you restore and hand <MathFormula tex="R" /> back.
              </p>
              <Callout kind="research" title="Side Condition on Stack Variables: mod(c) ∩ fv(R) = ∅">
                If command <code>c</code> mutates a stack variable <code>z</code> mentioned inside <code>R</code> (for
                example, <code>z := z + 1</code> while <code>R ≡ z ↦ 5</code>), then <code>R</code> breaks even without
                touching <code>dom(R)</code>! Production systems avoid this by treating stack variables as{' '}
                <em>variables-as-resource</em> (Bornat et al.) or keeping them immutable in SSA form.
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
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'In CSL, a mutex invariant R belongs to the lock when unlocked and moves exclusively into the owning thread between lock(m) and unlock(m)—so threads cannot touch R outside the critical section.',
          visual: (
            <CheckQuestion
              scenario="A mutex m protects resource invariant R ≡ (head ↦ p) * (p ↦ 42). Thread T1 holds local frame F ≡ (q ↦ 7) (disjoint from R), calls lock(m), reads *p, writes *p := 99, and calls unlock(m)."
              prompt="Which statement accurately describes ownership inside T1 and why T2 cannot race on p?"
              options={[
                {
                  id: 'a',
                  label: 'T1 holds F * R inside the critical section; unlock(m) returns R (with p ↦ 99) to m while T1 retains F, and T2 cannot mention p until it acquires m',
                  detail: 'Ownership of R transfers cleanly at lock/unlock boundaries, while disjoint frame F remains untouched in T1.',
                },
                {
                  id: 'b',
                  label: 'T1 only acquires head ↦ p, while p ↦ 42 remains globally readable by T2 without locking',
                  detail: 'Both cells belong to R, so neither head nor p is accessible without holding m.',
                },
                {
                  id: 'c',
                  label: 'T1 duplicates R on lock(m) so both m and T1 own p ↦ 99 forever afterward',
                  detail: 'Ownership is linear—if both T1 and m kept R, a subsequent thread acquiring m would race with T1.',
                },
                {
                  id: 'd',
                  label: 'The Frame Rule cannot apply to q ↦ 7 because m is shared across threads',
                  detail: 'Framing preserves q ↦ 7 in T1 across lock(m), *p := 99, and unlock(m) precisely because q ∉ dom(R).',
                },
              ]}
              correctId="a"
              explanation="In Concurrent Separation Logic (CSL), lock(m) has spec {emp} lock(m) {R} and unlock(m) has spec {R} unlock(m) {emp}. Framing with T1's private state F = (q ↦ 7) yields {F} lock(m) {F * R}. Inside the critical section T1 mutates p (updating R to (head ↦ p) * (p ↦ 99)), and unlock(m) consumes R back into the lock, leaving T1 with F."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly ownership transfer models real systems programming: between{' '}
                <code>lock(m)</code> and <code>unlock(m)</code>, T1 temporarily combines its private frame{' '}
                <MathFormula tex="F" /> with the lock&rsquo;s invariant <MathFormula tex="R" />. Even better,{' '}
                <strong>dynamic ownership transfer</strong> works effortlessly: if T1 redirects <code>head</code> to
                point to <code>q</code>, T1 can release <MathFormula tex="(head \mapsto q) * (q \mapsto 7)" /> back
                into the mutex and walk away privately owning <MathFormula tex="p \mapsto 99" />—moving an entire
                object across threads with zero copying and zero races.
              </p>
              <p>
                Options (b) and (c) fail because CSL treats the entire resource invariant <MathFormula tex="R" /> as
                an indivisible linear bundle moved out of the mutex pool on acquire, never duplicated. And (d) misses
                the main payoff of framing: thread-local data <code>q</code> stays untouched precisely because{' '}
                <code>q</code> is disjoint from <code>R</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'biabduction-fractional-iris',
      number: '6.1.3',
      title: 'Bi-Abduction (Meta Infer), Fractional Permissions & Iris Ghost State',
      depth: 'internals',
      summary:
        'See how Meta Infer automates Separation Logic via compositional Bi-Abduction (A * M ⊢ B * F), how Fractional Permissions (π ∈ (0, 1]) enable parallel shared reads without data races, and how Iris unifies higher-order ghost state, view shifts, and impredicative invariants.',
      prerequisites: ['Section 6.1.2 (Frame Rule & CSL Resource Invariants)'],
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
            'Bi-Abduction solves A * M ⊢ B * F at every call site—discovering both the missing precondition M a caller must supply and the leftover frame F untouched by the callee.',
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
                Early Separation Logic required human engineers to hand-write every precondition and loop invariant—fine
                for a 200-line linked-list module, impossible for a 20-million-line mobile app or backend service.
                <strong>Bi-Abduction</strong> (Calcagno, Distefano, O&rsquo;Hearn &amp; Yang, POPL 2009 / JACM 2011)
                solved that bottleneck by asking a brilliantly symmetric question at every statement and call site:
                given what we currently own (<MathFormula tex="A" />) and what the next step demands (
                <MathFormula tex="B" />), what extra assumption (<MathFormula tex="M" />, the{' '}
                <strong>antiframe</strong>) must we borrow from our caller, and what leftover state (
                <MathFormula tex="F" />, the <strong>frame</strong>) survives untouched?
              </p>
              <p>
                In the walkthrough above, cell <code>x</code> cancels cleanly between <MathFormula tex="A" /> and{' '}
                <MathFormula tex="B" />. Cell <code>z</code> is not needed by <code>free_pair(x, y)</code>, so it slides
                effortlessly into Frame <MathFormula tex="F" />. Cell <code>y</code> is missing from{' '}
                <MathFormula tex="A" />, so Infer <em>abducts</em> Antiframe <MathFormula tex="M = (y \mapsto \_)" />{' '}
                and records it as a precondition requirement on the caller. Repeating this across every basic block
                synthesizes compact, self-contained pre/post <strong>summaries</strong> for each function.
              </p>
              <Callout kind="production" title="Why Bi-Abduction Scales Linearly Across Codebases">
                Instead of merging callers and callees into one giant whole-program constraint query, Meta Infer
                analyzes functions bottom-up along the call graph (Distefano et al., CACM 2019). Each summary mentions
                only that function&rsquo;s <strong>local footprint</strong>—so incremental CI only re-analyzes the
                functions touched by a pull request and their immediate callers!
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
          subtitle: 'Plain-English mechanics for shared read permissions (π), user-defined PCM ghost protocols, and fancy update view shifts',
          tag: 'Internals · Fractional & Iris',
          fragments: 2,
          takeaway:
            'Fractional permissions x ↦[π] v allow arbitrary concurrent reads whenever π > 0 while reserving writes for π = 1; Iris generalizes ownership to any Partial Commutative Monoid (PCM) with ghost state, view shifts, and masked invariants.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Fractional Permissions (Boyland 2003) & Iris Ghost Monoid Core"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Fractional Splitting & Recombining (π ∈ (0, 1])',
                    tex: '(x \\overset{\\pi_1 + \\pi_2}{\\mapsto} v) \\;\\dashv\\vdash\\; (x \\overset{\\pi_1}{\\mapsto} v) * (x \\overset{\\pi_2}{\\mapsto} v)',
                    note: 'Concrete example: split x ↦[1] 42 into x ↦[1/2] 42 * x ↦[1/2] 42 so two threads can both read 42 safely.',
                  },
                  {
                    label: '2. Why Write + Concurrent Read Is Impossible',
                    tex: '\\forall \\pi_1, \\pi_2 > 0.\\; (x \\overset{\\pi_1}{\\mapsto} v) * (x \\overset{\\pi_2}{\\mapsto} w) \\implies (\\pi_1 + \\pi_2 \\le 1) \\land (v = w)',
                    note: 'Writing *x := w or free(x) requires π = 1; no other thread can hold any π > 0 share at the same time.',
                  },
                  {
                    label: '3. Iris Ghost State via Partial Commutative Monoids (PCMs)',
                    tex: '\\text{own}\\; \\gamma\\; (a \\cdot b) \\;\\dashv\\vdash\\; \\text{own}\\; \\gamma\\; a * \\text{own}\\; \\gamma\\; b \\qquad \\text{valid}(a \\cdot b)',
                    note: 'Plain English: PCM = algebraic rulebook for combining 0-byte proof tokens (tickets, epochs, maps) at ghost name γ.',
                  },
                  {
                    label: '4. Iris Invariants & View Shift / Fancy Update (≡∗)',
                    tex: '\\iota : P^{\\mathcal{N}} \\qquad\\qquad P \\Rrightarrow_{\\mathcal{E}_1,\\, \\mathcal{E}_2} Q \\quad (\\text{Iris: } P \\mathrel{\\Rrightarrow} Q \\text{ / } \\equiv\\!*)',
                    note: 'View shift (≡∗ or ⇒): update ghost tokens logically with 0 CPU instructions; mask E stops opening invariant ι twice!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Step-Indexed Impredicative Invariants (<MathFormula tex="\triangleright P" />)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In higher-order languages (closures, Rust trait objects, locks stored inside heap structs), an
                      invariant <MathFormula tex="P" /> may own <em>another invariant</em> or a stored function spec.
                      Naive self-reference causes paradoxes; <strong>Iris</strong> attaches a &ldquo;later&rdquo;
                      modality <MathFormula tex="\triangleright P" /> (meaning &ldquo;<MathFormula tex="P" /> holds one
                      execution step from now&rdquo;) to make circular invariants mathematically sound!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Concrete Ghost State &amp; View Shift Example</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Imagine verifying a lock-free &ldquo;run-once&rdquo; initializer. Define a 3-state PCM:{' '}
                      <code>Pending · Pending = INVALID</code>, <code>Pending</code> can transition to{' '}
                      <code>Done</code> via a <strong>view shift</strong> (<MathFormula tex="\equiv\!*" />), and{' '}
                      <code>Done · Done = Done</code> (duplicable forever!). That 0-byte token proves the initializer
                      executes at most once—without adding a single extra runtime variable!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Basic Separation Logic gives each cell an all-or-nothing deed: either you own 100% of <code>x</code> or
                you own nothing. That immediately blocks harmless parallel reads of an immutable config table!
                <strong>Fractional Permissions</strong> (Boyland 2003) generalize ownership from a boolean to a
                fraction <MathFormula tex="\pi \in (0, 1]" />: think of <MathFormula tex="\pi = 1" /> as holding all
                shares of stock in address <code>x</code>. You can split a whole share into{' '}
                <code>1/2 + 1/2</code> (or <code>1/N</code> for <MathFormula tex="N" /> worker threads), letting every
                holder read safely while guaranteeing nobody can mutate or free <code>x</code> until all shares rejoin
                to <code>1</code>.
              </p>
              <p>
                <strong>Iris</strong> (Jung et al., POPL 2015 / JFP 2018) takes an even bigger leap: instead of
                hard-coding one permission algebra for heap cells, it lets the proof author plug in <em>any</em>{' '}
                <strong>Partial Commutative Monoid (PCM)</strong>—a tiny mathematical rulebook specifying which
                logical tokens are compatible (<code>valid(a · b)</code>) and how they merge (<code>a · b</code>).
                Fractional permissions, exclusive locks, monotonic generation counters, and one-shot initialization
                tokens are all just different PCMs plugged into the exact same predicate{' '}
                <MathFormula tex="\text{own}\;\gamma\;a" />!
              </p>
              <p>
                Finally, an Iris <strong>view shift</strong> (written <MathFormula tex="\equiv\!*" /> in Rocq/Iris or{' '}
                <MathFormula tex="\Rrightarrow" /> in papers) captures a purely logical state transition: updating
                ghost tokens—such as flipping a ghost flag from <code>Pending</code> to <code>Done</code> right when a
                hardware CAS succeeds—without emitting a single CPU instruction. Invariant masks{' '}
                <MathFormula tex="\mathcal{E}" /> simply cross each opened invariant <MathFormula tex="\iota" /> off a
                temporary checklist so a proof can never cheat by opening the same lock invariant twice in one atomic
                step.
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
          tag: 'Retrieval Check · Section 6.1.3',
          fragments: 0,
          takeaway:
            'Bi-abduction decomposes mismatches into Antiframe M (missing caller requirement) and Frame F (preserved leftover); fractional permissions permit concurrent reads for π > 0 and require π = 1 for writes.',
          visual: (
            <CheckQuestion
              scenario="Suppose caller symbolic state is A = (p ↦[0.5] 10) * (q ↦[1.0] 20), and a helper function mutate_p(p) requires full write ownership B = (p ↦[1.0] _)."
              prompt="Under fractional bi-abduction A * M ⊢ B * F, what missing Antiframe M and leftover Frame F are needed?"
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
                  label: 'Fractional permissions allow p ↦[0.5] 10 to mutate *p directly without any Antiframe',
                  detail: 'Any mutation or deallocation strictly requires π = 1.0.',
                },
              ]}
              correctId="a"
              explanation="The caller already holds half permission p ↦[0.5] 10 and full ownership q ↦[1.0] 20. Because mutate_p(p) demands p ↦[1.0] _, the missing piece (Antiframe M) is the remaining half p ↦[0.5] 10 so 0.5 + 0.5 = 1.0. Cell q is irrelevant to mutate_p and passes around the call in Frame F = (q ↦[1.0] 20)."
            />
          ),
          notes: (
            <>
              <p>
                This question tests both halves of the section at once: how bi-abduction separates what is{' '}
                <em>missing</em> (<MathFormula tex="M" />) from what is <em>left over</em> (<MathFormula tex="F" />),
                and how fractional arithmetic governs read versus write rights. Because the caller holds{' '}
                <MathFormula tex="0.5" /> on <code>p</code>, only another <MathFormula tex="0.5" /> holding the
                agreeing value <code>10</code> is needed to reassemble full write ownership <MathFormula tex="1.0" />.
              </p>
              <p>
                Look at why the distractors break down: option (b) leaves <code>p</code> stuck at half permission,
                which cannot legally mutate <code>*p</code>; option (c) reverses frame and antiframe, pretending{' '}
                <code>q</code> is missing when <code>q</code> is actually untouched; and option (d) destroys data-race
                freedom—if <MathFormula tex="0.5" /> could write, two threads could write simultaneously!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
