import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { SmtZ3ProofLab } from './labs/SmtZ3ProofLab';

function HoareRulesSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Core Hoare Logic proof rules for Assignment, Sequence, Conditional, While Loop Invariant, and Consequence"
    >
      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Hoare Logic Proof System: Deriving {'{P} c {Q}'} Compositely From Statement Rules
      </text>

      {/* Rule 1: Assignment */}
      <rect x="24" y="46" width="246" height="64" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="147" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. Assignment Axiom (Backward)
      </text>
      <text x="147" y="84" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{ Q[x := e] }  x := e  { Q }'}
      </text>
      <text x="147" y="100" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Substitute e for every free x in Q
      </text>

      {/* Rule 2: Sequence */}
      <rect x="286" y="46" width="248" height="64" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="410" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        2. Sequential Composition
      </text>
      <text x="410" y="82" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{P} c1 {R}  ∧  {R} c2 {Q}'}
      </text>
      <line x1="318" y1="89" x2="502" y2="89" stroke="var(--teal)" strokeWidth="1.2" />
      <text x="410" y="103" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{P} c1; c2 {Q}'}
      </text>

      {/* Rule 3: Conditional */}
      <rect x="550" y="46" width="246" height="64" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="673" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        3. Conditional (if B then c1 else c2)
      </text>
      <text x="673" y="82" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{P ∧ B} c1 {Q}  ∧  {P ∧ ¬B} c2 {Q}'}
      </text>
      <line x1="576" y1="89" x2="770" y2="89" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="673" y="103" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{P} if B then c1 else c2 {Q}'}
      </text>

      {/* Rule 4: While Loop */}
      <rect x="24" y="122" width="440" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="244" y="140" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        4. While Loop Rule (Requires Loop Invariant I)
      </text>
      <text x="244" y="157" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{I ∧ B} body {I}   ⇒   {I} while B do body {I ∧ ¬B}'}
      </text>
      <text x="244" y="174" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Note: proves partial correctness; add ranking variant V ≥ 0 for termination!
      </text>

      {/* Rule 5: Consequence */}
      <rect x="480" y="122" width="316" height="62" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="638" y="140" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        5. Rule of Consequence (SMT Bridge!)
      </text>
      <text x="638" y="157" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        {'(P ⇒ P′)  ∧  {P′} c {Q′}  ∧  (Q′ ⇒ Q)'}
      </text>
      <text x="638" y="174" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Strengthen pre P, weaken post Q via Z3 validity
      </text>
    </svg>
  );
}

function LoopInductionVsBmcSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Bounded Model Checking unrolling up to k steps versus an Inductive Loop Invariant proving all unbounded iterations"
    >
      <defs>
        <marker id="loop-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="loop-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: BMC Unrolling */}
      <rect x="12" y="10" width="356" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Bounded Model Checking (BMC): Finite k Unrolling
      </text>
      <rect x="28" y="54" width="66" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="61" y="75" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Iter 0
      </text>
      <line x1="94" y1="71" x2="118" y2="71" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#loop-arr)" />
      <rect x="122" y="54" width="66" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="155" y="75" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Iter 1
      </text>
      <line x1="188" y1="71" x2="212" y2="71" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#loop-arr)" />
      <rect x="216" y="54" width="66" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="249" y="75" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ... k
      </text>
      <rect x="294" y="54" width="60" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="324" y="75" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        k+1 ?
      </text>
      <rect x="28" y="108" width="326" height="62" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="191" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Unrolling proves NO bugs up to k — NOT unbounded safety!
      </text>
      <text x="191" y="148" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        If loop runs n = 1,000,000 times, k=16 misses overflow at 17
      </text>

      {/* Right: Inductive Cut */}
      <rect x="384" y="10" width="424" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="400" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Inductive Loop Invariant I: 3 Acyclic SMT Checks Cover All n ≥ 0
      </text>

      <rect x="402" y="52" width="114" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="459" y="71" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        1. Initiation
      </text>
      <text x="459" y="89" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        P ⇒ I
      </text>

      <line x1="516" y1="78" x2="540" y2="78" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#loop-ok)" />

      <rect x="544" y="52" width="126" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="607" y="71" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        2. Consecution
      </text>
      <text x="607" y="89" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        I ∧ B ⇒ wp(body, I)
      </text>

      <line x1="670" y1="78" x2="694" y2="78" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#loop-ok)" />

      <rect x="698" y="52" width="94" height="52" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="745" y="71" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        3. Exit
      </text>
      <text x="745" y="89" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        I ∧ ¬B ⇒ Q
      </text>

      <rect x="402" y="118" width="390" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="597" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Loop vanishes! Each obligation is loop-free → decidable in Z3
      </text>
      <text x="597" y="156" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Connects directly to IC3/PDR (Ch 3): both find an inductive invariant I
      </text>
    </svg>
  );
}

function CrashHoareLogicSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Crash Hoare Logic execution showing normal postcondition Q, arbitrary crash state C from disk reordering, and recovery postcondition R"
    >
      <defs>
        <marker id="chl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="chl-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="chl-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Crash Hoare Logic (CHL) Spec: {'{P}  op  {Q}  //  C'}   +   {'{C}  recover()  {R}'}
      </text>

      {/* Precondition P */}
      <rect x="28" y="72" width="112" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="84" y="96" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Pre: P
      </text>
      <text x="84" y="114" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Valid FS on disk
      </text>

      <line x1="140" y1="101" x2="182" y2="101" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#chl-arr)" />

      {/* Disk op with dirty cache */}
      <rect x="188" y="54" width="214" height="94" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="295" y="74" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        op(): Write-Ahead Log
      </text>
      <text x="295" y="93" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        write(b1); write(b2); fsync()
      </text>
      <rect x="204" y="104" width="182" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="295" y="124" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        Dirty cache reorders subset of writes!
      </text>

      {/* Normal path -> Q */}
      <line x1="402" y1="78" x2="546" y2="68" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#chl-ok)" />
      <text x="474" y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        No Crash
      </text>
      <rect x="552" y="46" width="234" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="669" y="66" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Post: Q (Committed State)
      </text>
      <text x="669" y="81" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        All blocks flushed &amp; invariant holds
      </text>

      {/* Crash path -> C -> recover -> R */}
      <line x1="402" y1="126" x2="454" y2="148" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#chl-err)" />
      <text x="414" y="154" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        ⚡ Power Cut
      </text>

      <rect x="460" y="120" width="124" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="522" y="142" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Crash Cond: C
      </text>
      <text x="522" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        ∃ subset S ⊆ dirty
      </text>

      <line x1="584" y1="149" x2="622" y2="149" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#chl-arr)" />

      <rect x="628" y="120" width="158" height="58" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="707" y="141" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        recover() ⇒ R
      </text>
      <text x="707" y="159" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Old or new state, never torn!
      </text>
    </svg>
  );
}

function AwsZelkovaPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="AWS Zelkova SMT policy verification pipeline translating IAM policies into string automata and IP bitvector constraints solved by Z3 and CVC4"
    >
      <defs>
        <marker id="zel-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Amazon Web Services (AWS) Zelkova: Proving IAM Policy Subsumption at Cloud Scale
      </text>

      {/* Policies */}
      <rect x="26" y="54" width="176" height="116" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="114" y="75" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        1. IAM JSON Policies
      </text>
      <text x="114" y="97" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        P_new(req) vs P_ref(req)
      </text>
      <text x="114" y="116" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Allow / Explicit Deny rules
      </text>
      <text x="114" y="133" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Wildcards, Condition keys
      </text>
      <text x="114" y="150" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Query: ∃ req: P_new ∧ ¬P_ref
      </text>

      <line x1="202" y1="112" x2="238" y2="112" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#zel-arr)" />

      {/* SMT Encoding */}
      <rect x="244" y="54" width="212" height="116" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="350" y="75" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        2. Multi-Theory SMT Formula
      </text>
      <rect x="258" y="86" width="184" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="350" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Strings/DFA: s3:Get* on ARN
      </text>
      <rect x="258" y="126" width="184" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="350" y="146" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        BitVec(32/128): IP CIDR masks
      </text>

      <line x1="456" y1="112" x2="492" y2="112" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#zel-arr)" />

      {/* Portfolio Solvers */}
      <rect x="498" y="54" width="134" height="116" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="565" y="75" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        3. SMT Portfolio
      </text>
      <text x="565" y="100" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Z3 + CVC4/cvc5
      </text>
      <text x="565" y="120" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Parallel race +
      </text>
      <text x="565" y="136" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        cross-check models
      </text>

      <line x1="632" y1="112" x2="664" y2="112" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#zel-arr)" />

      {/* Outcome */}
      <rect x="670" y="54" width="124" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="732" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        UNSAT → SAFE
      </text>
      <text x="732" y="93" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        P_new ⊆ P_ref ∀ req
      </text>

      <rect x="670" y="118" width="124" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="732" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        SAT → LEAK!
      </text>
      <text x="732" y="157" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Concrete witness req
      </text>
    </svg>
  );
}

export const hoareLogicAndInductiveVerificationTopic: Topic = {
  id: 'hoare-logic-and-inductive-verification',
  number: '5.2',
  title: 'Hoare Logic, Weakest Preconditions & Inductive Crash-Safety',
  summary:
    'Bridge program semantics to Z3 SMT queries via Hoare triples {P} c {Q}, Dijkstra’s Weakest Precondition (WP) calculus, inductive loop invariants, Crash Hoare Logic (CHL) for storage systems, and AWS Zelkova cloud policy verification.',
  status: 'ready',
  sections: [
    {
      id: 'hoare-triples-wp-vcgen',
      number: '5.2.1',
      title: 'Hoare Triples {P} c {Q}, Weakest Preconditions & Loop Invariants',
      depth: 'concept',
      summary:
        'Connect imperative code to SMT solvers using Hoare Triples {P} c {Q}, backward Weakest Precondition (WP) Verification Condition Generation (VCGen), and inductive loop invariants (Initiation, Consecution, Exit).',
      prerequisites: ['Topic 5.1 (DPLL(T) SMT, Z3 Solver, Int & Array Theories)'],
      terms: [
        'Hoare Triple',
        'Partial vs. Total Correctness',
        'Weakest Precondition (WP)',
        'Verification Condition (VC)',
        'Loop Invariant',
        'Initiation / Consecution / Exit',
      ],
      slides: [
        {
          id: 'hoare-logic-axioms',
          title: 'Hoare Triples {P} c {Q}: Partial vs. Total Correctness & Proof Rules',
          subtitle: 'Every imperative statement transforms logical assertions—turning code correctness into a mechanical proof tree',
          tag: 'Concept · Program Logics',
          fragments: 2,
          takeaway:
            'A Hoare Triple {P} c {Q} asserts that if precondition P holds before executing c and c terminates, postcondition Q holds afterward; assignment works backward by substitution Q[x := e].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HoareRulesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Partial {'{P} c {Q}'} vs. Total [P] c [Q]</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Partial correctness</strong> (<MathFormula tex="\{P\}\;c\;\{Q\}" />) requires{' '}
                      <MathFormula tex="Q" /> <em>if</em> <MathFormula tex="c" /> terminates (analogous to safety in Ch 1–2).{' '}
                      <strong>Total correctness</strong> (<MathFormula tex="[P]\;c\;[Q]" />) additionally requires
                      termination via a well-founded <em>ranking variant</em> <MathFormula tex="V \in \mathbb{N}" /> that
                      strictly decreases on every loop iteration.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Why Assignment Works Backward</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      To guarantee <code>x &gt; 5</code> <em>after</em> running <code>x := x + 1</code>, we simply
                      substitute <code>x + 1</code> for <code>x</code> in the postcondition: <code>x + 1 &gt; 5</code>{' '}
                      (i.e. <code>x &gt; 4</code>). Forward assignment requires existential quantifiers over old values,
                      whereas backward substitution stays quantifier-free!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Tony Hoare (1969) gave programming languages an axiomatic semantics where each statement type has a
                sound inference rule. Notice how cleanly the rules compose:
              </p>
              <ul>
                <li>
                  <strong>No State Enumeration:</strong> Unlike explicit-state model checking, Hoare logic reasons{' '}
                  <em>symbolically</em> over infinite sets of states described by predicates <MathFormula tex="P, Q" />.
                </li>
                <li>
                  <strong>Consequence Bridges to SMT:</strong> Whenever a proof rule produces a syntactic formula{' '}
                  <MathFormula tex="P'" /> and we know precondition <MathFormula tex="P" />, the{' '}
                  <strong>Rule of Consequence</strong> emits a pure logical implication <MathFormula tex="P \implies P'" />{' '}
                  for Z3 to check.
                </li>
              </ul>
            </>
          ),
          terms: ['Hoare Triple', 'Partial vs. Total Correctness'],
          references: [
            {
              label: 'An Axiomatic Basis for Computer Programming',
              authors: 'C. A. R. Hoare',
              venue: 'Communications of the ACM',
              year: 1969,
            },
            {
              label: 'Assigning Meanings to Programs',
              authors: 'Robert W. Floyd',
              venue: 'Proceedings of Symposia in Applied Mathematics',
              year: 1967,
            },
          ],
        },
        {
          id: 'weakest-precondition-derivation',
          title: 'Weakest Precondition (WP) Calculus & Verification Condition (VC) Generation',
          subtitle: 'Dijkstra’s wp(c, Q) predicate transformer compiles code + specs into a single SMT query P ∧ ¬wp(c, Q)',
          tag: 'Mechanism · VCGen Pipeline',
          fragments: 0,
          takeaway:
            'Weakest Precondition (WP) propagates postcondition Q backward through assignments and branches; Verification Condition Generation (VCGen) proves {P} c {Q} iff P ∧ ¬wp(c, Q) is UNSAT in Z3.',
          visual: (
            <Derivation
              title="Weakest Precondition (WP) Derivation for: if (x < 0) { x := -x } else { x := x + 1 }  { x > 0 }"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Target Postcondition Q',
                  tex: 'Q \\;\\equiv\\; (x > 0)',
                  note: 'We want to prove {True} if (x < 0) { x := -x } else { x := x + 1 } {x > 0} for all unbounded Ints x.',
                },
                {
                  label: 'Then-Branch Backward Assignment',
                  tex: '\\text{wp}(x := -x,\\; x > 0) \\;=\\; (-x > 0) \\;\\equiv\\; (x < 0)',
                  note: 'Apply the Assignment Axiom backward: replace every occurrence of x in Q with -x.',
                },
                {
                  label: 'Else-Branch Backward Assignment',
                  tex: '\\text{wp}(x := x + 1,\\; x > 0) \\;=\\; (x + 1 > 0) \\;\\equiv\\; (x \\ge 0)',
                  note: 'Over Int, x + 1 > 0 simplifies to x >= 0 (note: over BitVec(32), INT_MAX + 1 would wrap!).',
                },
                {
                  label: 'Conditional WP & Verification Condition (VC)',
                  tex: '\\text{wp}(\\text{if } (x < 0) \\dots,\\; Q) \\;=\\; ((x < 0) \\Rightarrow (x < 0)) \\land (\\neg(x < 0) \\Rightarrow (x \\ge 0)) \\;\\equiv\\; \\text{True}',
                  note: 'VCGen sends P ∧ ¬wp(c, Q) ≡ True ∧ ¬True ≡ False to Z3 → UNSAT! The program is proven for all ℤ.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Edsger Dijkstra (1975) turned Hoare logic into an algorithm by defining the{' '}
                <strong>Weakest Precondition (WP)</strong> transformer <MathFormula tex="\text{wp}(c, Q)" />—the most
                permissive set of initial states from which executing <MathFormula tex="c" /> is guaranteed to end in{' '}
                <MathFormula tex="Q" />.
              </p>
              <Callout kind="production" title="How Production Verifiers (Dafny, Boogie, Why3, Viper) Use WP">
                Tools like Microsoft Dafny / Boogie do not search for Hoare proof trees manually. They desugar procedures
                into loop-free Passive / Static Single Assignment form, run <strong>Verification Condition Generation
                (VCGen)</strong> via <MathFormula tex="\text{wp}" />, and ask Z3 whether{' '}
                <MathFormula tex="P \land \neg \text{wp}(c, Q)" /> is <code>UNSAT</code>.
              </Callout>
            </>
          ),
          terms: ['Weakest Precondition (WP)', 'Verification Condition (VC)'],
          references: [
            {
              label: 'Guarded Commands, Nondeterminacy and Formal Derivation of Programs',
              authors: 'Edsger W. Dijkstra',
              venue: 'Communications of the ACM',
              year: 1975,
            },
            {
              label: 'Weakest-Precondition of Unstructured Programs',
              authors: 'Mike Barnett, K. Rustan M. Leino',
              venue: 'ACM SIGPLAN–SIGSOFT Workshop (PASTE)',
              year: 2005,
            },
          ],
        },
        {
          id: 'loop-invariant-induction-cut',
          title: 'Loops & Inductive Proofs: Initiation, Consecution, and Exit',
          subtitle: 'Replacing unbounded Bounded Model Checking (BMC) with 3 acyclic SMT checks—and why invariants fail if too weak',
          tag: 'Mechanism · Inductive Invariants',
          fragments: 0,
          takeaway:
            'A loop invariant I breaks circularity into three loop-free Z3 checks (Initiation, Consecution, Exit); if I is too weak, Z3 returns a spurious SAT state during Consecution or Exit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LoopInductionVsBmcSvg />
              <StateTrace
                title="Z3 Proof Trace: Proving `i := 0; while (i < n) { a[i] := 0; i := i + 1; }` Satisfies `(i == n) ∧ ∀k ∈ [0, n): a[k] == 0`"
                columns={['Proof Attempt', 'Z3 Obligation & Verdict', 'Diagnosis']}
                steps={[
                  {
                    label: 'Too Weak: I = (0 ≤ i ≤ n)',
                    summary: 'Passes Initiation and Consecution, but FAILS Exit (I ∧ i ≥ n ⇒ Q): Z3 invents a[0] = 99!',
                    status: 'fault',
                    state: {
                      'Initiation (n ≥ 0 ⇒ I)': 'UNSAT (holds at i = 0)',
                      'Consecution (I ∧ i < n ⇒ I′)': 'UNSAT (0 ≤ i+1 ≤ n)',
                      'Exit (I ∧ ¬(i < n) ⇒ Q)': 'SAT! Counterexample: n=1, i=1, a[0]=99',
                    },
                  },
                  {
                    label: 'Missing Bound: I = ∀k < i: a[k] == 0',
                    summary: 'Passes Initiation and Consecution, but FAILS Exit for `i == n` because `i` can start at `n + 5`!',
                    status: 'fault',
                    state: {
                      'Initiation (n ≥ 0 ⇒ I)': 'UNSAT (vacuous for k < 0)',
                      'Consecution (I ∧ i < n ⇒ I′)': 'UNSAT (store(a,i,0) preserves ∀k < i+1)',
                      'Exit (I ∧ i ≥ n ⇒ i == n ∧ ...)': 'SAT! Counterexample: n=2, i=7 (unreachable!)',
                    },
                  },
                  {
                    label: 'Inductive I*: (0 ≤ i ≤ n) ∧ ∀k < i: a[k] == 0',
                    summary: 'All three loop-free Verification Conditions return UNSAT in Z3—proven for EVERY n ≥ 0!',
                    status: 'ok',
                    state: {
                      'Initiation (n ≥ 0 ⇒ I*)': 'UNSAT (proven!)',
                      'Consecution (I* ∧ i < n ⇒ I*′)': 'UNSAT (proven via McCarthy Array RoW!)',
                      'Exit (I* ∧ i ≥ n ⇒ i == n ∧ ∀k < n: a[k] == 0)': 'UNSAT (0 ≤ i ≤ n ∧ i ≥ n forces i == n!)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Students often ask: <em>&ldquo;If a candidate invariant is true on every reachable iteration, why did Z3
                reject it?&rdquo;</em> Because <strong>Consecution</strong> and <strong>Exit</strong> check{' '}
                <em>every state satisfying <MathFormula tex="I" /></em>—not just states reachable from{' '}
                <code>Init</code>!
              </p>
              <p>
                When <MathFormula tex="I" /> is too weak (forgetting <code>0 &lt;= i &lt;= n</code>), Z3 picks an
                unreachable state like <code>i = 7, n = 2</code> that satisfies <MathFormula tex="I \land \neg B" />{' '}
                but violates <MathFormula tex="Q" />. Strengthening <MathFormula tex="I" /> cuts away those spurious
                unreachable states—the exact same principle behind <strong>IC3/PDR</strong> frame strengthening in
                Chapter 3!
              </p>
            </>
          ),
          terms: ['Loop Invariant', 'Initiation / Consecution / Exit', 'Bounded Model Checking (BMC)'],
          references: [
            {
              label: 'SAT-Based Model Checking without Unrolling (IC3)',
              authors: 'Aaron R. Bradley',
              venue: 'VMCAI',
              year: 2011,
            },
          ],
        },
        {
          id: 'check-wp-and-invariants',
          title: 'Diagnostic Check: Weakest Precondition & Inductive Strengthening',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Inductive loop invariants must be strong enough to block unreachable counterexamples at both Consecution and Exit, yet weak enough to hold at Initiation.',
          visual: (
            <CheckQuestion
              scenario="You want to verify `{x >= 0} while (x > 0) { x := x - 1; } {x == 0}` using Hoare logic and Z3. You propose the candidate invariant `I ≡ True` (which trivially holds at Initiation and Consecution)."
              prompt="Which of the three Hoare loop verification conditions fails in Z3 with `I ≡ True`, and what minimal inductive invariant fixes it?"
              options={[
                {
                  id: 'a',
                  label: 'Exit (`I ∧ ¬(x > 0) ⇒ x == 0`) fails with e.g. x = -5; fix with `I ≡ (x >= 0)`',
                  detail: 'True ∧ x <= 0 allows negative x; x >= 0 ∧ x <= 0 forces x == 0 and survives x := x - 1 when x > 0.',
                },
                {
                  id: 'b',
                  label: 'Initiation (`x >= 0 ⇒ True`) fails; fix with `I ≡ (x > 0)`',
                  detail: 'Every state satisfies True, while x > 0 fails at loop exit when x reaches 0.',
                },
                {
                  id: 'c',
                  label: 'Consecution (`True ∧ x > 0 ⇒ True`) fails; fix by unrolling 100 steps',
                  detail: 'Unrolling only verifies bounded executions and does not fix an inductive invariant.',
                },
                {
                  id: 'd',
                  label: 'All three checks pass with `I ≡ True`, proving partial and total correctness',
                  detail: 'I ≡ True is far too weak at Exit to entail the postcondition x == 0.',
                },
              ]}
              correctId="a"
              explanation="With `I ≡ True`, Initiation (`x >= 0 => True`) and Consecution (`True /\ x > 0 => True`) hold trivially, but Exit (`True /\ x <= 0 => x == 0`) fails in Z3 with any negative counterexample such as `x = -5`. Choosing `I ≡ (x >= 0)` satisfies Initiation (`x >= 0 => x >= 0`), Consecution (`x >= 0 /\ x > 0 => x - 1 >= 0` over integers), and Exit (`x >= 0 /\ x <= 0 => x == 0`)."
            />
          ),
          notes: (
            <>
              <p>
                Notice also why <strong>total correctness</strong> holds here: <code>V(x) = x</code> is bounded below by{' '}
                <code>0</code> on <code>I ≡ (x &gt;= 0)</code> and strictly decreases by 1 each iteration.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'inductive-crash-safety-zelkova-sota',
      number: '5.2.2',
      title: 'Inductive Crash-Safety (CHL/FSCQ), AWS Zelkova & Z3 Proof Lab',
      depth: 'sota',
      summary:
        'Apply SMT and inductive invariants to real systems: Crash Hoare Logic (CHL) for power-loss-safe storage in FSCQ, Amazon Web Services (AWS) Zelkova for Identity and Access Management (IAM) policy verification, and the interactive SmtZ3ProofLab.',
      prerequisites: ['Section 5.2.1 (Hoare Triples, WP, Inductive Invariants)'],
      terms: [
        'Crash Hoare Logic (CHL)',
        'FSCQ File System',
        'Write-Ahead Log (WAL)',
        'AWS Zelkova',
        'IAM Policy Subsumption',
        'Portfolio SMT Solving',
      ],
      slides: [
        {
          id: 'crash-hoare-logic-fscq',
          title: 'Crash-Safe Storage Verification: Crash Hoare Logic (CHL) & FSCQ',
          subtitle: 'Extending Hoare triples with power-loss Crash Conditions C and recovery proofs in the Crash-Safe Verified File System (FSCQ)',
          tag: 'State of the Art (SOTA) · Verified Storage',
          fragments: 2,
          takeaway:
            'Crash Hoare Logic ({P} op {Q} // C plus {C} recover() {R}) models disk write buffering explicitly so SMT/proof-assistant checks catch torn metadata updates before deployment.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CrashHoareLogicSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Volatile Page Cache &amp; Reordered Disks</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Operating System (OS) kernels and disk controllers buffer writes in RAM and flush blocks out of
                      order until an explicit <strong>File Sync Flush (fsync)</strong> barrier. In{' '}
                      <strong>Crash Hoare Logic (CHL)</strong>, an un-flushed write expands the set of reachable crash
                      states using SMT Array theory: any subset of dirty blocks may survive power loss.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Write-Ahead Log (WAL) Commit Ordering</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      To keep a <strong>Write-Ahead Log (WAL)</strong> crash-safe, <strong>FSCQ</strong> proves that
                      log data blocks are written and flushed via <code>fsync</code> <em>before</em> the commit header
                      block is written. If power fails mid-append, <code>recover()</code> sees either the un-committed
                      old state or the fully flushed log—never a torn pointer to garbage blocks.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Traditional Hoare logic assumes a program runs uninterrupted from start to finish. Storage engines,
                databases, and file systems (like ext4, SQLite, RocksDB) face a harsher adversarial model: power can
                cut out between any two disk sector writes!
              </p>
              <Callout kind="research" title="FSCQ (SOSP 2015) & Symbolic Crash Checking (Yggdrasil / Ferrite)">
                <strong>FSCQ</strong> (Chen et al., MIT CSAIL) introduced Crash Hoare Logic in Coq to certify an entire
                POSIX-like file system with zero crash-consistency bugs. Follow-up tools like{' '}
                <strong>Yggdrasil</strong> (OSDI 2016) replaced manual Coq tactics with <strong>Z3</strong> SMT
                queries over BitVectors and Arrays, achieving push-button automated crash-safety proofs for file systems!
              </Callout>
            </>
          ),
          terms: ['Crash Hoare Logic (CHL)', 'FSCQ File System', 'Write-Ahead Log (WAL)'],
          references: [
            {
              label: 'Using Crash Hoare Logic for Certifying the FSCQ File System',
              authors: 'Haogang Chen, Daniel Ziegler, Tej Chajed, Adam Chlipala, M. Frans Kaashoek, Nickolai Zeldovich',
              venue: 'ACM SOSP',
              year: 2015,
            },
            {
              label: 'Push-Button Verification of File Systems via Crash Refinement (Yggdrasil)',
              authors: 'Helgi Sigurbjarnarson, James Bornholt, Emina Torlak, Xi Wang',
              venue: 'USENIX OSDI',
              year: 2016,
            },
          ],
        },
        {
          id: 'aws-zelkova-iam-smt',
          title: 'Cloud-Scale SMT in Production: AWS Zelkova & IAM Policy Proofs',
          subtitle: 'Amazon Web Services (AWS) Zelkova runs billions of SMT checks over Identity and Access Management (IAM) and Simple Storage Service (S3) policies',
          tag: 'State of the Art (SOTA) · Cloud Security',
          fragments: 2,
          takeaway:
            'Zelkova proves whether a new IAM policy is strictly no more permissive than a reference policy by asking Z3/CVC4 whether (P_new ∧ ¬P_ref) is UNSAT across string regexes and IP bitvectors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AwsZelkovaPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Multi-Theory Policy Semantics</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Cloud policies combine resource wildcards (<code>arn:aws:s3:::prod-*</code>) with{' '}
                      <strong>Classless Inter-Domain Routing (CIDR)</strong> IP blocks (<code>10.0.0.0/16</code>).
                      Zelkova compiles wildcards into <strong>Deterministic Finite Automaton (DFA)</strong> / SMT String
                      constraints and CIDR masks into 32/128-bit <code>BitVec</code> range checks.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Subsumption, Public-Bucket Detection &amp; Portfolio</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      To detect if an <strong>S3</strong> bucket policy allows public access, Zelkova fixes a reference
                      policy <MathFormula tex="P_{\text{auth}}" /> requiring authenticated organization principals and
                      asks Z3/CVC4 for a request allowed by <MathFormula tex="P_{\text{bucket}} \land \neg P_{\text{auth}}" />.
                      Running a portfolio of solvers cuts tail latency across over a billion daily queries!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why testing IAM policies with unit tests fails: there are infinitely many possible ARN strings and{' '}
                <MathFormula tex="2^{32}" /> / <MathFormula tex="2^{128}" /> source IP addresses, plus subtle interactions
                between <code>Allow</code>, <code>Explicit Deny</code>, and <code>NotAction</code> clauses.
              </p>
              <Callout kind="production" title="AWS Zelkova: Symbolic Verification Without Changing User Code">
                Customers write ordinary JSON IAM/S3 policies—no formal annotations required. Zelkova powers AWS IAM
                Access Analyzer and S3 Block Public Access checks by turning policy comparison into pure SMT satisfiability
                queries (<MathFormula tex="\exists \text{req}: P_{\text{new}}(\text{req}) \land \neg P_{\text{ref}}(\text{req})" />).
              </Callout>
            </>
          ),
          terms: ['AWS Zelkova', 'IAM Policy Subsumption', 'Portfolio SMT Solving'],
          references: [
            {
              label: 'Semantic-based Automated Reasoning for AWS Access Policies using SMT',
              authors: 'John Backes, Pauline Bolignano, Byron Cook, Catherine Dodge, Andrew Gacek, Kasper Luckow, Neha Rungta, Oksana Tkachuk, Carsten Varming',
              venue: 'FMCAD',
              year: 2018,
            },
            {
              label: 'A Billion SMT Queries a Day',
              authors: 'Neha Rungta',
              venue: 'CAV',
              year: 2022,
            },
          ],
        },
        {
          id: 'interactive-lab-smt-z3-proof',
          title: 'Interactive Lab: CDCL 1-UIP, DPLL(T), BitVectors & Crash Invariants',
          subtitle: 'Predict–Observe–Explain (POE) across 1-UIP clause learning, EUF congruence conflicts, BitVec(32) overflow, and WAL crash safety',
          tag: 'State of the Art (SOTA) · Interactive Lab',
          fragments: 0,
          takeaway:
            'Predict before stepping: 1-UIP jumps over irrelevant decision levels, DPLL(T) blocks invalid Boolean models with theory lemmas, BitVec(32) catches wraparound missed by Int, and Crash Hoare Logic exposes unflushed disk orderings.',
          visual: <SmtZ3ProofLab />,
          notes: (
            <>
              <p>Walk through all 4 scenarios in the lab:</p>
              <ol>
                <li>
                  <strong>CDCL 1-UIP Backjump:</strong> Watch how resolving backward from conflict{' '}
                  <MathFormula tex="\kappa" /> stops at bottleneck <code>x4</code> and jumps from Level 3 straight to
                  Level 1—skipping unrelated Level 2.
                </li>
                <li>
                  <strong>DPLL(T) EUF Conflict:</strong> See how CDCL satisfies the Boolean skeleton while the EUF
                  Theory Solver rejects <MathFormula tex="a = b \land f(a) \neq f(b)" /> via lemma{' '}
                  <code>(¬p1 ∨ p2)</code>.
                </li>
                <li>
                  <strong>BitVec(32) vs. LIA:</strong> Observe why unbounded <code>Int</code> certifies an unsafe C
                  guard as <code>UNSAT</code> while <code>BitVec(32)</code> finds an exact modular-wraparound exploit.
                </li>
                <li>
                  <strong>Crash-Safety Invariant:</strong> Inspect how flushing <code>hdr_len</code> before{' '}
                  <code>log[tail]</code> lets Z3 construct a concrete power-loss counterexample.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-crash-safety-zelkova',
          title: 'Diagnostic Check: Crash Hoare Logic & AWS Zelkova Policy Proofs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Crash Hoare Logic requires proving recovery from arbitrary subsets of unflushed writes, and AWS Zelkova proves policy subsumption by verifying P_new ∧ ¬P_ref is UNSAT.',
          visual: (
            <CheckQuestion
              scenario="A cloud security team replaces a strict reference IAM policy `P_ref` with a refactored policy `P_new` and uses an AWS Zelkova-style SMT check over `P_new(req) ∧ ¬P_ref(req)`."
              prompt="What does an `UNSAT` verdict from Z3/CVC4 prove here—and what would a `SAT` verdict give the team?"
              options={[
                {
                  id: 'a',
                  label: 'UNSAT proves P_new denies every request; SAT proves P_new and P_ref are identical',
                  detail: 'UNSAT means no request exists where P_new allows and P_ref denies; it does not mean P_new denies everything.',
                },
                {
                  id: 'b',
                  label: 'UNSAT means the SMT solver timed out on regex wildcards and needs a smaller scope k',
                  detail: 'Zelkova models unbounded strings/automata and bitvectors; UNSAT is a mathematical proof, not a timeout.',
                },
                {
                  id: 'c',
                  label: 'UNSAT proves P_ref is strictly more restrictive than empty; SAT means P_new is safe',
                  detail: 'A SAT model satisfies P_new ∧ ¬P_ref, which is an unauthorized privilege escalation witness!',
                },
                {
                  id: 'd',
                  label: 'UNSAT proves ∀req: P_new(req) ⇒ P_ref(req) (no escalation); SAT yields a concrete leaked request',
                  detail: 'If no request can be allowed by P_new while denied by P_ref, P_new is guaranteed no more permissive than P_ref.',
                },
              ]}
              correctId="d"
              explanation="Checking satisfiability of `P_new(req) ∧ ¬P_ref(req)` is the exact logical negation of universal implication `∀req: P_new(req) ⇒ P_ref(req)`. When Z3/CVC4 returns `UNSAT`, no request exists that `P_new` allows and `P_ref` denies—proving zero privilege escalation across all strings and IPs. When `SAT`, the SMT model gives a concrete `(principal, action, resource, sourceIP)` counterexample demonstrating the leak."
            />
          ),
          notes: (
            <>
              <p>
                Across all five foundational chapters of Formal Methods—Logic &amp; Transition Invariants (Ch 1), Temporal
                Logic/TLA+ (Ch 2), Alloy &amp; IC3/PDR (Ch 3), Abstract Interpretation, CEGAR &amp; CBMC/Kani (Ch 4),
                and CDCL SAT, DPLL(T)/Z3, Hoare/Crash Logic (Ch 5)—the same
                unifying principle governs automated reasoning:
                encode correctness as an assertion whose negation is handed to a solver, so <code>UNSAT</code> yields
                a mathematical proof and <code>SAT</code> yields an actionable counterexample trace!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
