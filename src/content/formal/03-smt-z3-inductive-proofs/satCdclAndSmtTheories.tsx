import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function DpllVsTruthTableSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive 2^n truth-table enumeration versus Davis-Putnam-Logemann-Loveland (DPLL) decision tree with Boolean Constraint Propagation"
    >
      {/* Left: Naive 2^n search */}
      <rect x="12" y="10" width="380" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Naive Truth Table: Full 2^n Exponential Branching
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Evaluates all 16 assignments for 4 vars even after early conflict
      </text>

      <circle cx="202" cy="76" r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="202" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x1
      </text>

      <line x1="190" y1="86" x2="124" y2="112" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="214" y1="86" x2="280" y2="112" stroke="var(--border-strong)" strokeWidth="1.4" />

      <circle cx="116" cy="122" r="13" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="116" y="126" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        x2
      </text>
      <circle cx="288" cy="122" r="13" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="288" y="126" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        x2
      </text>

      {[66, 116, 166, 238, 288, 338].map((cx, i) => (
        <g key={cx}>
          <line
            x1={i < 3 ? 116 : 288}
            y1="135"
            x2={cx}
            y2="158"
            stroke="var(--border)"
            strokeWidth="1.2"
          />
          <rect x={cx - 16} y="158" width="32" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x={cx} y="171" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
            x3,x4
          </text>
        </g>
      ))}
      <text x="202" y="195" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Wastes work exploring falsified subtrees (100+ vars = infeasible)
      </text>

      {/* Right: DPLL with Unit Propagation */}
      <rect x="412" y="10" width="396" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="428" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. DPLL Search + Boolean Constraint Propagation (BCP)
      </text>
      <text x="428" y="49" fontSize="10" fill="var(--text-muted)">
        Formula: (x1 ∨ x2) ∧ (¬x1 ∨ x3) ∧ (¬x3 ∨ x4) ∧ (¬x2 ∨ ¬x4)
      </text>

      <rect x="434" y="64" width="112" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="490" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Decide x1 = T
      </text>

      <line x1="546" y1="80" x2="578" y2="80" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="580" y="64" width="102" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="631" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unit: x3 = T
      </text>
      <text x="631" y="91" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        from (¬x1 ∨ x3)
      </text>

      <line x1="682" y1="80" x2="704" y2="80" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="706" y="64" width="90" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="751" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unit: x4 = T
      </text>
      <text x="751" y="91" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        from (¬x3 ∨ x4)
      </text>

      <line x1="751" y1="96" x2="751" y2="122" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="646" y="124" width="150" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="721" y="140" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unit: x2 = F → SAT!
      </text>
      <text x="721" y="152" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        from (¬x2 ∨ ¬x4)
      </text>

      <rect x="434" y="124" width="196" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="532" y="143" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        1 Decision + 3 Forced Units
      </text>
      <text x="532" y="159" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Zero backtracking needed here!
      </text>
      <text x="532" y="174" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Model: x1=T, x2=F, x3=T, x4=T
      </text>
    </svg>
  );
}

function CdclImplicationGraphSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Conflict-Driven Clause Learning (CDCL) implication graph with First Unique Implication Point (1-UIP) cut and non-chronological backjumping"
    >
      <defs>
        <marker id="cdcl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cdcl-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="cdcl-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Level bands */}
      <rect x="12" y="10" width="166" height="198" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="95" y="29" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Decision Level 1
      </text>

      <rect x="188" y="10" width="144" height="198" rx="9" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="260" y="29" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Level 2 (Unrelated)
      </text>

      <rect x="342" y="10" width="466" height="198" rx="9" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="575" y="29" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Decision Level 3 (Current Branch → Conflict κ)
      </text>

      {/* Level 1 node */}
      <rect x="36" y="88" width="118" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="95" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x1 = True
      </text>
      <text x="95" y="120" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Decide @ L1
      </text>

      {/* Level 2 node */}
      <rect x="206" y="54" width="108" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="260" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        y = True
      </text>
      <text x="260" y="86" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Decide @ L2 (skipped!)
      </text>

      {/* Level 3 nodes */}
      <rect x="362" y="50" width="104" height="38" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="414" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x3 = True
      </text>
      <text x="414" y="82" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Decide @ L3
      </text>

      {/* Propagated 1-UIP node */}
      <line x1="466" y1="69" x2="508" y2="69" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cdcl-arr)" />
      <text x="487" y="61" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        C1
      </text>

      <rect x="514" y="46" width="112" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.1" />
      <text x="570" y="65" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x4 = True
      </text>
      <text x="570" y="81" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        1-UIP Bottleneck
      </text>

      {/* Cut line */}
      <line x1="646" y1="38" x2="646" y2="174" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="652" y="52" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1-UIP Cut
      </text>

      {/* Propagated x5 */}
      <line x1="626" y1="74" x2="678" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cdcl-arr)" />
      <text x="660" y="75" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        C2
      </text>

      <rect x="684" y="74" width="108" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="738" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x5 = False
      </text>
      <text x="738" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Unit @ L3
      </text>

      {/* Conflict node */}
      <rect x="682" y="138" width="112" height="40" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.9" />
      <text x="738" y="156" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Conflict κ (C3)
      </text>
      <text x="738" y="170" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (¬x1 ∨ ¬x4 ∨ x5)
      </text>

      {/* Conflict incoming edges */}
      <line x1="738" y1="112" x2="738" y2="134" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#cdcl-err)" />
      <line x1="598" y1="90" x2="680" y2="148" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#cdcl-err)" />
      <path d="M 154 110 C 310 156, 480 162, 678 158" fill="none" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#cdcl-err)" />

      {/* Backjump arrow */}
      <path d="M 552 92 C 420 198, 220 198, 95 130" fill="none" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#cdcl-ok)" />
      <rect x="234" y="178" width="292" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="380" y="193" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Learn (¬x1 ∨ ¬x4) · Backjump L3 → L1 (flip x4=F)
      </text>
    </svg>
  );
}

function DpllTLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DPLL(T) architecture showing Boolean abstraction, CDCL SAT engine, Theory Solver consistency check, and Theory Lemma feedback loop"
    >
      <defs>
        <marker id="dpllt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dpllt-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="dpllt-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        DPLL(T) Feedback Loop: CDCL Proposes Boolean Atoms; Theory Solver Enforces Domain Axioms
      </text>

      {/* Step 1: Boolean Abstraction */}
      <rect x="26" y="54" width="186" height="122" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="119" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        1. Boolean Skeleton
      </text>
      <text x="119" y="96" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        p1 ↔ (a = b)
      </text>
      <text x="119" y="114" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        p2 ↔ (f(a) = f(b))
      </text>
      <text x="119" y="132" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        p3 ↔ (x + 1 ≤ y)
      </text>
      <text x="119" y="156" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Theory atoms → SAT vars
      </text>

      <line x1="212" y1="115" x2="254" y2="115" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#dpllt-arr)" />

      {/* Step 2: CDCL Core */}
      <rect x="260" y="48" width="214" height="134" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="367" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. CDCL SAT Core
      </text>
      <text x="367" y="91" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Assigns partial model:
      </text>
      <text x="367" y="109" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{ p1 = T, p2 = F, ... }'}
      </text>
      <rect x="276" y="124" width="182" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="367" y="142" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Watches theory lemmas too!
      </text>
      <text x="367" y="157" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Learns (¬p1 ∨ p2) on conflict
      </text>

      {/* Top edge: Partial Assignment -> T-Solver */}
      <line x1="474" y1="84" x2="546" y2="84" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#dpllt-arr)" />
      <text x="510" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Assign
      </text>

      {/* Bottom edge: T-Conflict / T-Propagate -> CDCL */}
      <line x1="546" y1="146" x2="480" y2="146" stroke="var(--danger)" strokeWidth="1.9" markerEnd="url(#dpllt-err)" />
      <text x="513" y="138" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T-Lemma
      </text>

      {/* Step 3: Theory Solver */}
      <rect x="552" y="48" width="238" height="134" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="671" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        3. Theory Solver (T-Solver)
      </text>
      <text x="671" y="90" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        EUF / Simplex / BitVectors / Arrays
      </text>
      <rect x="568" y="102" width="206" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="671" y="122" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        T-Propagate: a=b ⇒ f(a)=f(b)
      </text>
      <rect x="568" y="140" width="206" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="671" y="160" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T-Conflict: ¬(p1 ∧ ¬p2)
      </text>
    </svg>
  );
}

const Z3_VERIFY_PY = `from z3 import Int, BitVec, BitVecVal, Solver, ULT, UGT, sat, unsat

# 1. Unbounded Integer (LIA) model of buffer bounds check
off_i, len_i = Int('off_i'), Int('len_i')
s_lia = Solver()
s_lia.add(off_i >= 0, off_i < 1024, len_i > 0)
s_lia.add(off_i + len_i < 1024)
s_lia.add(len_i > 1024)  # Can attacker request > 1024 bytes?
print("LIA result:", s_lia.check())  # -> unsat (FALSE SAFETY!)

# 2. Exact 32-bit unsigned BitVector (QF_BV) model
off, length = BitVec('off', 32), BitVec('length', 32)
buf_sz = BitVecVal(1024, 32)
s_bv = Solver()
s_bv.add(ULT(off, buf_sz), UGT(length, 0))
s_bv.add(ULT(off + length, buf_sz))  # C wraparound bug!
s_bv.add(UGT(length, buf_sz))        # Attack goal: len > 1024

if s_bv.check() == sat:
    m = s_bv.model()
    print("EXPLOIT FOUND:", m[off], m[length])`;

export const satCdclAndSmtTheoriesTopic: Topic = {
  id: 'sat-cdcl-and-smt-theories',
  number: '5.1',
  title: 'CDCL SAT Solvers & DPLL(T) SMT in Z3',
  summary:
    'How modern SAT engines turn exponential backtracking into CDCL with 1-UIP clause learning, how DPLL(T) combines CDCL with EUF, Linear Arithmetic, Bitvectors, and Arrays, and how to model real integer-overflow bugs in Python Z3.',
  status: 'ready',
  sections: [
    {
      id: 'cdcl-sat-dpll-uip',
      number: '5.1.1',
      title: 'From DPLL Backtracking to CDCL SAT & 1-UIP Clause Learning',
      depth: 'mechanism',
      summary:
        'Trace Conjunctive Normal Form (CNF) Boolean Satisfiability (SAT) from Tseitin encoding and Davis–Putnam–Logemann–Loveland (DPLL) unit propagation to Conflict-Driven Clause Learning (CDCL), First Unique Implication Point (1-UIP) cuts, Two-Watched Literals (2WL), and non-chronological backjumping.',
      prerequisites: [
        'formal-04-logic-transitions (Chapter 1: Propositional & Predicate Logic)',
        'formal-02-alloy-mc (Chapter 3: Kodkod SAT compilation, boolean formulas, bounded scopes)',
        'formal-08-abstract-interp-cbmc (Chapter 4: CEGAR SMT Feasibility & CBMC/Kani Bitvector Queries)',
      ],
      terms: [
        'Boolean Satisfiability (SAT)',
        'Conjunctive Normal Form (CNF)',
        'Tseitin Transformation',
        'Davis–Putnam–Logemann–Loveland (DPLL)',
        'Boolean Constraint Propagation (BCP)',
        'Conflict-Driven Clause Learning (CDCL)',
        'First Unique Implication Point (1-UIP)',
        'Two-Watched Literals (2WL)',
        'VSIDS',
      ],
      slides: [
        {
          id: 'sat-cnf-and-dpll',
          title: 'Boolean Satisfiability (SAT), Conjunctive Normal Form (CNF) & DPLL',
          subtitle: 'Every finite verification query compiles to CNF clauses—and Davis–Putnam–Logemann–Loveland (DPLL) prunes 2^n trees via unit propagation',
          tag: 'Mechanism · SAT Foundations',
          fragments: 2,
          takeaway:
            'Tseitin transformation converts any circuit or formula to linear-size CNF, and DPLL replaces blind truth-table search with forced Boolean Constraint Propagation (BCP).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DpllVsTruthTableSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Tseitin Transformation → Linear CNF</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Distributing arbitrary Boolean gates directly into <strong>Conjunctive Normal Form (CNF)</strong>{' '}
                      can blow up exponentially. Tseitin introduces one fresh auxiliary variable per gate (
                      <MathFormula tex="g \leftrightarrow (a \land b)" /> becomes 3 small clauses), preserving
                      equisatisfiability in <MathFormula tex="O(n)" /> size.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Unit Propagation (BCP) &amp; Pure Literals</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Whenever a clause has all literals false except one unassigned literal <MathFormula tex="\ell" />,
                      <strong> Boolean Constraint Propagation (BCP)</strong> forces <MathFormula tex="\ell = \text{True}" />{' '}
                      without branching. Pure literals (appearing with only one polarity) can be fixed immediately.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 3, Alloy/Kodkod and Bounded Model Checking (BMC) reduced finite graph and transition queries
                to <strong>Boolean Satisfiability (SAT)</strong>. Despite SAT being NP-complete in the worst case, modern
                solvers routinely decide industrial formulas with millions of clauses in seconds.
              </p>
              <p>
                The first breakthrough was the <strong>Davis–Putnam–Logemann–Loveland (DPLL)</strong> algorithm (1962):
                instead of enumerating <MathFormula tex="2^n" /> assignments, DPLL alternates between heuristic{' '}
                <em>decisions</em> and exhaustive <em>unit propagation</em>. When a conflict occurs (a clause becomes
                empty under the partial assignment), chronological DPLL flips the most recent decision.
              </p>
              <Callout kind="pitfall" title="Why Chronological DPLL Thrashing Fails at Scale">
                Suppose decision <code>x1 = T</code> at level 1 and decision <code>x99 = T</code> at level 50 combine
                to cause a contradiction, while decisions at levels 2..49 are completely irrelevant. Chronological DPLL
                wastes <MathFormula tex="2^{48}" /> steps re-exploring levels 2..49 before ever reconsidering{' '}
                <code>x1</code>!
              </Callout>
            </>
          ),
          terms: [
            'Boolean Satisfiability (SAT)',
            'Conjunctive Normal Form (CNF)',
            'Davis–Putnam–Logemann–Loveland (DPLL)',
            'Boolean Constraint Propagation (BCP)',
          ],
          references: [
            {
              label: 'A Machine Program for Theorem-Proving',
              authors: 'Martin Davis, George Logemann, Donald Loveland',
              venue: 'Communications of the ACM',
              year: 1962,
            },
            {
              label: 'On the Complexity of Derivation in Propositional Calculus',
              authors: 'Grigori Tseitin',
              venue: 'Studies in Constructive Mathematics and Mathematical Logic',
              year: 1968,
            },
          ],
        },
        {
          id: 'cdcl-implication-graph-1uip',
          title: 'CDCL: Implication Graphs, 1-UIP Clauses & Non-Chronological Backjumping',
          subtitle: 'Conflict-Driven Clause Learning (CDCL) turns every dead-end into a First Unique Implication Point (1-UIP) lemma and jumps over irrelevant levels',
          tag: 'Mechanism · Modern SAT Core',
          fragments: 2,
          takeaway:
            'By resolving the conflict backward to the First Unique Implication Point (1-UIP), CDCL learns a compact asserting clause, backjumps directly to the second-highest decision level, and avoids repeating the same failure.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CdclImplicationGraphSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Implication Graph &amp; 1-UIP Cut</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every propagated node stores its <em>reason clause</em>. A <strong>Unique Implication Point (UIP)</strong>{' '}
                      at the current decision level is any node dominating all paths from the level&apos;s decision to
                      conflict <MathFormula tex="\kappa" />. Stopping resolution at the{' '}
                      <strong>First UIP (1-UIP)</strong> yields the shortest, most reusable learned clause{' '}
                      <MathFormula tex="(\neg x_1 \lor \neg x_4)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Two-Watched Literals (2WL) &amp; VSIDS</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of scanning every clause on each assignment, <strong>Two-Watched Literals (2WL)</strong>{' '}
                      tracks only 2 non-false literals per clause (triggering BCP only when a watched literal becomes
                      false—with zero work on backtrack!). <strong>Variable State Independent Decaying Sum (VSIDS)</strong>{' '}
                      bumps scores of conflict-involved variables so decisions focus on active bottlenecks.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Conflict-Driven Clause Learning (CDCL)</strong> (Marques-Silva &amp; Sakallah 1996; Moskewicz et
                al. 2001) revolutionized SAT by turning every conflict from wasted work into permanent knowledge:
              </p>
              <ol>
                <li>
                  <strong>Conflict Resolution:</strong> Starting from the falsified conflict clause, iteratively resolve
                  against the reason clause of the most recently assigned literal at the current decision level.
                </li>
                <li>
                  <strong>1-UIP Stopping Criterion:</strong> Stop as soon as the resolvent contains{' '}
                  <em>exactly one literal</em> from the current decision level. That single literal becomes the{' '}
                  <strong>asserting literal</strong> after backjumping.
                </li>
                <li>
                  <strong>Non-Chronological Backjumping:</strong> Compute the <em>assertion level</em> = highest decision
                  level among all <em>other</em> literals in the learned clause (0 if unit). Jump straight back to that
                  level—skipping unrelated branches like Level 2—where the learned clause immediately unit-propagates!
                </li>
              </ol>
              <Callout kind="invariant" title="Why 2WL Makes Backjumping Almost Free">
                When CDCL backjumps from Level 50 down to Level 1, it simply unassigns variables on the trail without
                updating watched-literal pointers! Two non-false literals before unassignment remain non-false after
                unassignment.
              </Callout>
            </>
          ),
          terms: [
            'Conflict-Driven Clause Learning (CDCL)',
            'First Unique Implication Point (1-UIP)',
            'Two-Watched Literals (2WL)',
            'VSIDS',
          ],
          references: [
            {
              label: 'GRASP: A Search Algorithm for Propositional Satisfiability',
              authors: 'João P. Marques-Silva, Karem A. Sakallah',
              venue: 'IEEE Transactions on Computers (ICCAD 1996)',
              year: 1999,
            },
            {
              label: 'Chaff: Engineering an Efficient SAT Solver',
              authors: 'Matthew W. Moskewicz, Conor F. Madigan, Ying Zhao, Lintao Zhang, Sharad Malik',
              venue: 'DAC',
              year: 2001,
            },
          ],
        },
        {
          id: 'check-cdcl-1uip',
          title: 'Diagnostic Check: 1-UIP Clause Learning & Backjumping',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'CDCL backjumps to the highest decision level among the non-asserting literals in the 1-UIP learned clause, immediately unit-propagating the flipped 1-UIP literal.',
          visual: (
            <CheckQuestion
              scenario="A CDCL solver makes decisions: Level 1 (a=T), Level 2 (b=T), Level 3 (c=T), Level 4 (d=T), Level 5 (e=T). At Level 5, BCP hits conflict κ. Resolving backward to the 1-UIP produces the learned clause (¬a ∨ ¬p) where `a` was decided at Level 1 and `p` was propagated at Level 5."
              prompt="Which decision level does CDCL backjump to next, and what happens immediately upon landing there?"
              options={[
                {
                  id: 'a',
                  label: 'Backtrack chronologically to Level 4 and flip d = F',
                  detail: 'CDCL ignores the learned clause assertion level and tries Level 4 next.',
                },
                {
                  id: 'b',
                  label: 'Backjump directly to Level 1 and immediately unit-propagate p = F',
                  detail: 'Since a=T at Level 1 falsifies ¬a, (¬a ∨ ¬p) becomes unit and forces ¬p.',
                },
                {
                  id: 'c',
                  label: 'Backjump to Level 0 because learned clauses always reset all decisions',
                  detail: 'All learned clauses force a full restart to Level 0 before propagating.',
                },
                {
                  id: 'd',
                  label: 'Stay at Level 5 and invert e = F while keeping Levels 2–4 intact',
                  detail: 'Resolution stops at the decision node e rather than the 1-UIP p.',
                },
              ]}
              correctId="b"
              explanation="The assertion level of a learned clause is the highest decision level among all literals EXCEPT the single current-level 1-UIP literal (here, ¬p at Level 5). The only other literal is ¬a at Level 1, so CDCL backjumps straight from Level 5 to Level 1—skipping Levels 2, 3, and 4—where ¬a is false and (¬a ∨ ¬p) immediately unit-propagates p = False."
            />
          ),
          notes: (
            <>
              <p>
                Notice how 1-UIP backjumping guarantees progress: the learned clause is <em>asserting</em> at the
                target level, forcing the 1-UIP variable to flip polarity without ever re-entering the failed subspace.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dpll-t-smt-theories-z3',
      number: '5.1.2',
      title: 'DPLL(T) Satisfiability Modulo Theories & Z3 Solver Architecture',
      depth: 'mechanism',
      summary:
        'Lift Boolean CDCL into Satisfiability Modulo Theories (SMT) via Davis–Putnam–Logemann–Loveland Modulo Theories (DPLL(T)), examine the core theories (EUF, Linear Arithmetic, Bitvectors, Arrays), and verify integer-overflow bugs in Python Z3.',
      prerequisites: ['Section 5.1.1 (CDCL SAT, 1-UIP clauses, BCP)'],
      terms: [
        'Satisfiability Modulo Theories (SMT)',
        'DPLL(T)',
        'Theory Solver (T-Solver)',
        'Equality with Uninterpreted Functions (EUF)',
        'Congruence Closure',
        'Linear Integer Arithmetic (LIA)',
        'Quantifier-Free Bitvectors (QF_BV)',
        'McCarthy Array Axioms',
        'Nelson–Oppen Combination',
      ],
      slides: [
        {
          id: 'dpll-t-architecture',
          title: 'DPLL(T): Coupling a CDCL Core with Domain Theory Solvers',
          subtitle: 'Satisfiability Modulo Theories (SMT) via Davis–Putnam–Logemann–Loveland Modulo Theories (DPLL(T)) keeps Boolean search fast while enforcing mathematical axioms lazily',
          tag: 'Mechanism · SMT Architecture',
          fragments: 2,
          takeaway:
            'DPLL(T) abstracts theory predicates into Boolean SAT variables, lets CDCL solve the Boolean skeleton, and queries a Theory Solver (T-Solver) that feeds back T-Propagations and T-Conflict lemmas.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DpllTLoopSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Lazy DPLL(T) Beats Eager Bit-Blasting</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <em>Eager</em> SMT compiles every integer or array axiom into CNF upfront, exploding clause counts.{' '}
                      <strong>Lazy DPLL(T)</strong> lets CDCL reason over Boolean skeletons at millions of props/sec,
                      invoking the <strong>Theory Solver (T-Solver)</strong> incrementally and adding only the minimal{' '}
                      <em>T-conflict lemmas</em> actually triggered during search.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Nelson–Oppen Theory Combination</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Real formulas mix theories, e.g., <MathFormula tex="f(x + 1) \neq f(y) \land x + 1 = y" />. Under{' '}
                      <strong>Nelson–Oppen</strong>, signature-disjoint theories (<strong>Equality with Uninterpreted
                      Functions (EUF)</strong> and arithmetic) communicate via shared-variable{' '}
                      <em>interface equalities</em>—requiring two hypotheses: <strong>(a) stably-infinite</strong>{' '}
                      theories (every satisfiable formula has an infinite model, so finite-domain <code>QF_BV</code> needs
                      polite/shiny extensions) and <strong>(b) convexity</strong> (otherwise non-convex{' '}
                      <code>QF_LIA</code>/<code>Arrays</code> must exchange disjunctions of equalities / case-split).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pure SAT cannot natively express <MathFormula tex="x + y &gt; 10 \land a[i] = 42" /> without
                finite bit-widths. <strong>Satisfiability Modulo Theories (SMT)</strong> asks whether a first-order
                formula has a satisfying assignment <em>modulo</em> fixed background theories{' '}
                <MathFormula tex="\mathcal{T}" />.
              </p>
              <p>
                <strong>DPLL(T)</strong> (Nieuwenhuis, Oliveras &amp; Tinelli 2006) integrates CDCL and theory solvers
                tightly:
              </p>
              <ul>
                <li>
                  <strong>T-Propagate:</strong> Before CDCL guesses, the T-Solver deduces implied theory literals
                  (e.g., <MathFormula tex="x = y \land y = z \implies x = z" />).
                </li>
                <li>
                  <strong>T-Conflict &amp; Backjump:</strong> When a partial assignment violates{' '}
                  <MathFormula tex="\mathcal{T}" />, the T-Solver returns a conflict clause (like{' '}
                  <MathFormula tex="\neg(a = b) \lor (f(a) = f(b))" />) and CDCL runs standard 1-UIP analysis to
                  backjump!
                </li>
              </ul>
              <Callout kind="invariant" title="Mandatory Nelson–Oppen Hypotheses: Stably-Infinite &amp; Convex">
                Classical Nelson–Oppen combination is sound and complete only when the component theories are{' '}
                <strong>(a) stably-infinite</strong> (every satisfiable formula admits an infinite model—why fixed-width{' '}
                <code>QF_BV</code> requires polite or shiny combination) and <strong>(b) convex</strong> (entailing a
                disjunction of equalities forces entailing one disjunct—why non-convex <code>QF_LIA</code> and{' '}
                <code>Arrays</code> must propagate equality disjunctions and case-split inside CDCL).
              </Callout>
            </>
          ),
          terms: [
            'Satisfiability Modulo Theories (SMT)',
            'DPLL(T)',
            'Theory Solver (T-Solver)',
            'Nelson–Oppen Combination',
          ],
          references: [
            {
              label: 'Solving SAT and SAT Modulo Theories: From an Abstract DPLL Procedure to DPLL(T)',
              authors: 'Robert Nieuwenhuis, Albert Oliveras, Cesare Tinelli',
              venue: 'Journal of the ACM (JACM)',
              year: 2006,
            },
            {
              label: 'Simplification by Cooperating Decision Procedures',
              authors: 'Greg Nelson, Derek C. Oppen',
              venue: 'ACM Transactions on Programming Languages and Systems (TOPLAS)',
              year: 1979,
            },
          ],
        },
        {
          id: 'smt-core-theories',
          title: 'The Core SMT Theories: EUF, Linear Arithmetic, Bitvectors & Arrays',
          subtitle: 'Choosing the right theory determines both solver speed (polynomial vs. NP-hard) and hardware fidelity',
          tag: 'Mechanism · SMT-LIB Logics',
          fragments: 2,
          takeaway:
            'EUF uses O(n log n) Congruence Closure, LRA/LIA use Simplex and branch-and-bound, QF_BV models exact wraparound arithmetic, and Arrays enforce McCarthy Read-Over-Write axioms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. EUF &amp; Linear Arithmetic (LRA / LIA)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Equality with Uninterpreted Functions (EUF):</strong> Only axiom is congruence{' '}
                        <MathFormula tex="x = y \implies f(x) = f(y)" />. Solved in <MathFormula tex="O(n \log n)" /> via{' '}
                        <strong>Congruence Closure</strong> over a Directed Acyclic Graph (DAG).
                      </li>
                      <li>
                        <strong>Linear Real / Integer Arithmetic (LRA / LIA):</strong> Constraints{' '}
                        <MathFormula tex="\sum c_i x_i \le b" />. The <code>QF_LRA</code> decision problem is{' '}
                        <MathFormula tex="\in \mathsf{P}" /> (via Ellipsoid / Interior-Point Methods (IPM)), though
                        solvers run incremental <strong>Simplex</strong> (worst-case exponential pivoting, fast in
                        practice); <code>QF_LIA</code> adds Gomory cuts &amp; branch-and-bound (NP-complete).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Bitvectors (QF_BV) &amp; McCarthy Arrays
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Quantifier-Free Bitvectors (QF_BV):</strong> Exact machine-word semantics modulo{' '}
                        <MathFormula tex="2^w" /> (signed/unsigned wrap, shifts, masks). Fixed 32/64-bit{' '}
                        <code>QF_BV</code> is <strong>NP-complete</strong> via word-level rewrites + bit-blasting to
                        SAT (<code>NEXPTIME</code>-complete only when widths <MathFormula tex="w" /> are binary-encoded
                        in the input).
                      </li>
                      <li>
                        <strong>Arrays (Read-Over-Write, RoW):</strong> Functional memory{' '}
                        <code>select(A, i)</code> and <code>store(A, i, v)</code> obeying{' '}
                        <MathFormula tex="i = j \implies \text{select}(\text{store}(A, i, v), j) = v" /> and{' '}
                        <MathFormula tex="i \neq j \implies \text{select}(\text{store}(A, i, v), j) = \text{select}(A, j)" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <MetricChart
                title="Decision Complexity & Solver Algorithm Trade-Off Across Theories"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'EUF (Congruence Closure)',
                    sublabel: 'O(n log n) DAG union-find; abstracts hash/crypto funcs',
                    value: 20,
                    displayValue: 'O(n log n) · P',
                    tone: 'ok',
                  },
                  {
                    label: 'QF_LRA (Real Linear Arithmetic)',
                    sublabel: 'Decision problem in P (Ellipsoid/IPM); SMT uses incremental Simplex',
                    value: 42,
                    displayValue: 'P (Simplex: exp worst)',
                    tone: 'teal',
                  },
                  {
                    label: 'QF_LIA (Integer Linear)',
                    sublabel: 'Simplex + Gomory cuts + branch-and-bound',
                    value: 72,
                    displayValue: 'NP-complete',
                    tone: 'warn',
                  },
                  {
                    label: 'QF_BV (Fixed 32/64-bit Words)',
                    sublabel: 'Word rewrites + bit-blasting to SAT (NEXPTIME iff binary-encoded width)',
                    value: 88,
                    displayValue: 'NP-complete',
                    tone: 'danger',
                  },
                ]}
                footnote="Fixed-width (32/64-bit) or unary-width QF_BV is NP-complete; NEXPTIME-completeness applies only when bit-widths are binary-encoded in the input (Kovásznai, Fröhlich & Biere). Non-linear integer arithmetic (NIA) is undecidable (Hilbert's 10th Problem)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Choosing the right SMT theory is an engineering decision just as critical as choosing a data structure:
              </p>
              <ul>
                <li>
                  <strong>EUF Abstraction:</strong> When verifying a pipeline or compiler pass, replacing an expensive
                  32-bit ALU or cryptographic hash with an uninterpreted function <MathFormula tex="f" /> avoids
                  bit-blasting while still proving structural equivalence!
                </li>
                <li>
                  <strong>Complexity Nuances (LRA &amp; QF_BV):</strong> Do not conflate algorithm worst-case bounds with
                  decision complexity: <code>QF_LRA</code> is in <MathFormula tex="\mathsf{P}" /> (via Ellipsoid / IPM),
                  even though DPLL(T) uses Dual Simplex (exponential worst-case pivoting, incremental in practice).
                  Likewise, fixed 32/64-bit <code>QF_BV</code> is <strong>NP-complete</strong>; it only jumps to{' '}
                  <strong>NEXPTIME-complete</strong> when bit-widths are binary-encoded in the input.
                </li>
                <li>
                  <strong>LIA vs. QF_BV Trap:</strong> In C/Rust systems code, <code>uint32_t x + 1 &gt; x</code> is{' '}
                  <em>false</em> when <code>x == 0xFFFFFFFF</code>. Modeling C integers with unbounded <code>Int</code>{' '}
                  (LIA) silently misses wraparound exploits; <code>BitVec(32)</code> catches them immediately.
                </li>
              </ul>
            </>
          ),
          terms: [
            'Equality with Uninterpreted Functions (EUF)',
            'Congruence Closure',
            'Linear Integer Arithmetic (LIA)',
            'Quantifier-Free Bitvectors (QF_BV)',
            'McCarthy Array Axioms',
          ],
          references: [
            {
              label: 'A Fast Algorithm for DPLL(T) Simplex in SMT',
              authors: 'Bruno Dutertre, Leonardo de Moura',
              venue: 'CAV',
              year: 2006,
            },
            {
              label: 'Fast Congruence Closure and Extensions',
              authors: 'Robert Nieuwenhuis, Albert Oliveras',
              venue: 'Information and Computation',
              year: 2007,
            },
          ],
        },
        {
          id: 'z3-python-walkthrough',
          title: 'Z3 SMT Solver in Python: Catching a 32-Bit Overflow Bounds Bypass',
          subtitle: 'Using the Z3 Python Application Programming Interface (API) to contrast false LIA safety against a concrete BitVec(32) exploit model',
          tag: 'Mechanism · Z3 Python API',
          fragments: 0,
          takeaway:
            'Switching a 2-line Z3 model from Int (unbounded LIA) to BitVec(32) (exact unsigned wraparound) turns a false UNSAT safety check into a concrete SAT exploit witness.',
          visual: (
            <CodeWalkthrough
              title="Z3 Python API: Integer Overflow Bounds Check"
              filename="verify_bounds.py"
              language="python"
              code={Z3_VERIFY_PY}
              steps={[
                {
                  title: 'Import Z3 Sorts & Unsigned BitVector Ops',
                  lines: [1],
                  tag: 'API Setup',
                  explanation:
                    'Import unbounded Int, fixed-width BitVec, Solver, and explicit unsigned comparisons ULT/UGT (critical because standard `<` and `>` on Z3 BitVec default to signed two’s-complement comparisons!).',
                },
                {
                  title: 'False Safety Under Unbounded Int (LIA)',
                  lines: [4, 5, 6, 7, 8, 9],
                  tag: 'LIA Trap',
                  explanation:
                    'With unbounded mathematical integers, off >= 0 and off + len < 1024 mathematically forbid len > 1024. Z3 returns `unsat`, giving a false proof of memory safety.',
                },
                {
                  title: 'Exact 32-Bit BitVector Constraints (QF_BV)',
                  lines: [12, 13, 14, 15, 16, 17],
                  tag: 'BitVec(32)',
                  explanation:
                    'Modeling `off` and `length` as 32-bit registers encodes modulo-2^32 addition. We assert the C guard `ULT(off + length, 1024)` alongside the attack condition `UGT(length, 1024)`.',
                },
                {
                  title: 'Extract Concrete Exploit Witness via s_bv.model()',
                  lines: [19, 20, 21],
                  tag: 'Counterexample',
                  explanation:
                    'Z3 bit-blasts the 32-bit adder to CDCL, returns `sat`, and synthesizes a concrete model such as `off = 1000, length = 4294967264 (0xFFFFFFE0)` where `off + length == 968 < 1024`.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice a subtle Z3 Python API rule on line 15: for <code>BitVec</code>, Python&apos;s overloaded{' '}
                <code>&lt;</code> and <code>&gt;</code> operators generate <strong>signed</strong> comparisons (
                <code>bvslt</code> / <code>bvsgt</code>). For C <code>size_t</code> or <code>uint32_t</code> bounds
                checks, you must use <code>ULT</code> (unsigned less-than) and <code>UGT</code> (unsigned greater-than)!
              </p>
              <Callout kind="production" title="Incremental Solving with push() / pop() in Z3">
                When checking thousands of paths or loop iterations in Z3, avoid rebuilding a fresh <code>Solver()</code>{' '}
                every time. Use <code>s.push()</code> / <code>s.pop()</code> so Z3 keeps its learned CDCL clauses and
                Simplex tableaux warm across queries.
              </Callout>
            </>
          ),
          terms: ['Z3 SMT Solver', 'Z3 Python API'],
          references: [
            {
              label: 'Z3: An Efficient SMT Solver',
              authors: 'Leonardo de Moura, Nikolaj Bjørner',
              venue: 'TACAS',
              year: 2008,
            },
          ],
        },
        {
          id: 'check-smt-theories-z3',
          title: 'Diagnostic Check: DPLL(T) Theory Conflicts & BitVector vs. LIA',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'In Z3, BitVec(32) models modular 2^32 wraparound and signed vs. unsigned operators (`ULT` vs `<`), whereas `Int` assumes unbounded arithmetic with no overflow.',
          visual: (
            <CheckQuestion
              scenario="An engineer models a C `uint32_t` bounds check `if (off + len < 1024)` using Z3 `Int('off'), Int('len')` and asserts `off >= 0, len > 0`. Z3 returns `unsat` when searching for `len > 1024`, so the engineer declares the C code overflow-free."
              prompt="Why is this Z3 `unsat` result unsound for the compiled C binary, and how does DPLL(T) behave if switched to `BitVec(32)` with `ULT`?"
              options={[
                {
                  id: 'a',
                  label: 'Z3 Int defaults to 16-bit signed arithmetic and misses 32-bit values',
                  detail: 'Int actually models unbounded mathematical integers ℤ with zero wraparound.',
                },
                {
                  id: 'b',
                  label: 'DPLL(T) cannot check inequalities over BitVec(32) without Nelson–Oppen',
                  detail: 'QF_BV is a single self-contained bitvector logic handled via rewriting + SAT.',
                },
                {
                  id: 'c',
                  label: 'Int ignores mod 2^32 wraparound; BitVec(32) + ULT returns SAT with an overflow witness',
                  detail: 'Wraparound lets off + len wrap below 1024 even when len > 1024.',
                },
                {
                  id: 'd',
                  label: 'EUF congruence closure merges off and len into one equivalence class',
                  detail: 'EUF handles uninterpreted functions f(x), not arithmetic overflow.',
                },
              ]}
              correctId="c"
              explanation="Z3's `Int` sort lives in Linear Integer Arithmetic (LIA) over unbounded ℤ, where `off >= 0 ∧ off + len < 1024` makes `len > 1024` impossible (`unsat`). Compiling C `uint32_t` executes modulo-2^32 arithmetic (`QF_BV`). Using `BitVec(32)` with unsigned `ULT`/`UGT` finds a `sat` exploit witness where `off + len` wraps past `2^32 - 1` back below `1024`."
            />
          ),
          notes: (
            <>
              <p>
                Always verify that your SMT sort matches the hardware execution semantics of the target language:
                Python arbitrary-precision ints correspond to <code>Int</code> (LIA), whereas C/Rust fixed-width ints
                correspond to <code>BitVec(32)</code> / <code>BitVec(64)</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
