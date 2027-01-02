import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { AbstractInterpCegarLab } from './labs/AbstractInterpCegarLab';

function CegarPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four-stage Counterexample-Guided Abstraction Refinement (CEGAR) loop with SMT feasibility and Craig interpolation"
    >
      <defs>
        <marker id="cegar-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cegar-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Counterexample-Guided Abstraction Refinement (CEGAR): SLAM &amp; CPAchecker Architecture
      </text>

      {/* Box 1: Predicate Abstraction */}
      <rect x="28" y="52" width="166" height="66" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="111" y="72" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        1. Abstract Model
      </text>
      <text x="111" y="88" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        P = {'{p1, ..., pk}'}
      </text>
      <text x="111" y="104" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Boolean program B(P)
      </text>

      <line x1="194" y1="85" x2="226" y2="85" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cegar-arr)" />

      {/* Box 2: Model Checker */}
      <rect x="232" y="52" width="166" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="315" y="72" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
        2. Finite Model Check
      </text>
      <text x="315" y="88" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        No error path ⇒ SAFE!
      </text>
      <text x="315" y="104" textAnchor="middle" fontSize="7.4" fill="var(--danger)">
        Error path π̂ ⇒ Check!
      </text>

      <line x1="398" y1="85" x2="430" y2="85" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#cegar-warn)" />

      {/* Box 3: SMT Feasibility */}
      <rect x="436" y="52" width="174" height="66" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="523" y="72" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        3. SMT Path Feasibility
      </text>
      <text x="523" y="88" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        SAT ⇒ REAL BUG TRACE
      </text>
      <text x="523" y="104" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        UNSAT ⇒ Spurious path!
      </text>

      <line x1="610" y1="85" x2="642" y2="85" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cegar-arr)" />

      {/* Box 4: Interpolation Refinement */}
      <rect x="648" y="52" width="144" height="66" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="720" y="72" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        4. Refine (Interpolant)
      </text>
      <text x="720" y="88" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Learn p_new from UNSAT
      </text>
      <text x="720" y="104" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        P′ = P ∪ {'{p_new}'}
      </text>

      {/* Feedback loop */}
      <path d="M 720 118 L 720 156 L 111 156 L 111 122" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cegar-arr)" />
      <rect x="240" y="142" width="340" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="158" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--accent)">
        Lazy Abstraction: refine only states along spurious π̂
      </text>

      <text x="28" y="194" fontSize="8" fill="var(--text-secondary)">
        Key property: every refinement strictly eliminates π̂; terminates when B(P) proves SAFE or a SAT real counterexample is found.
      </text>
    </svg>
  );
}

function EbpfTnumBoundsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux kernel eBPF verifier struct bpf_reg_state combining tnum bitmask and signed/unsigned 64-bit and 32-bit interval bounds"
    >
      <defs>
        <marker id="ebpf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Linux Kernel eBPF Verifier: struct bpf_reg_state Reduced Product (tnum × 64/32-bit Intervals)
      </text>

      {/* Left: tnum */}
      <rect x="28" y="46" width="256" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="156" y="65" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        1. Tristate Number (struct tnum)
      </text>
      <text x="156" y="84" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        u64 value;  /* known bits */
      </text>
      <text x="156" y="100" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        u64 mask;   /* 1 = unknown bit */
      </text>
      <rect x="44" y="112" width="224" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="156" y="128" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        (x &amp; ~mask) == value
      </text>
      <text x="156" y="142" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Tracks alignment &amp; bit masks!
      </text>

      {/* Bidirectional sync arrows */}
      <line x1="286" y1="88" x2="342" y2="88" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ebpf-arr)" />
      <line x1="344" y1="118" x2="288" y2="118" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ebpf-arr)" />
      <text x="315" y="80" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--ok)">
        sync
      </text>

      {/* Middle: 64-bit & 32-bit intervals */}
      <rect x="346" y="46" width="246" height="114" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="469" y="65" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--teal)">
        2. Dual Signed/Unsigned Intervals
      </text>
      <text x="469" y="85" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        [smin_value, smax_value] (s64)
      </text>
      <text x="469" y="102" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        [umin_value, umax_value] (u64)
      </text>
      <text x="469" y="119" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        [s32_min, s32_max], [u32_min, u32_max]
      </text>
      <text x="469" y="142" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Prevents signed/unsigned wraparound gaps!
      </text>

      {/* Right: Packet Pointer Check */}
      <rect x="612" y="46" width="180" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="702" y="65" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        3. Pointer Safety Gate
      </text>
      <text x="702" y="88" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ptr = data + off
      </text>
      <text x="702" y="106" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ptr + umax &lt;= range
      </text>
      <text x="702" y="126" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Check smin ≥ 0 &amp;&amp;
      </text>
      <text x="702" y="142" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        off + sz ≤ data_end
      </text>

      <text x="28" y="188" fontSize="8" fill="var(--text-secondary)">
        Every ALU/jump updates both domains via __update_reg_bounds() &amp; __reg_bound_offset()—proving memory safety on syscall load!
      </text>
    </svg>
  );
}

const KANI_RINGBUF_RUST = `// AWS Kani: Bit-Precise Verification of a Power-of-2 Ring Buffer Index
#[cfg(kani)]
#[kani::proof]
#[kani::unwind(9)] // Bounds loop unrolling to max 8 steps + 1 exit check
fn verify_ring_push_pop() {
    let cap: usize = 8;
    let mut head: usize = kani::any();
    let mut tail: usize = kani::any();
    kani::assume(head < cap && tail < cap); // Precondition hygiene!

    let n: usize = kani::any();
    kani::assume(n <= 8);
    for _ in 0..n {
        let next_head = (head + 1) & (cap - 1); // Bitwise wraparound!
        if next_head != tail {
            head = next_head;
        }
        kani::assert(head < cap, "head must remain strictly within ring capacity");
    }
}`;

const EBPF_VERIFIER_C = `// Linux eBPF XDP Packet Parser: Why Verifier Rejects Signed Spill vs. Safe Fix
SEC("xdp")
int parse_hdr(struct xdp_md *ctx) {
    void *data = (void *)(long)ctx->data;
    void *data_end = (void *)(long)ctx->data_end;
    struct ethhdr *eth = data;
    if ((void *)(eth + 1) > data_end) return XDP_PASS;

    int off = *(int *)eth;          // Signed load: smin = INT_MIN, smax = INT_MAX!
    // BUG: if (off > 64) checks upper bound ONLY -> smin stays negative!
    // REJECTED: "R1 min value is negative, either use unsigned index or check >= 0"
    if (off < 0 || off > 64) return XDP_DROP; // Fix 1: explicit signed bounds [0, 64]

    __u32 uoff = (__u32)off & 0x3f;           // Fix 2: tnum mask=0x3f, umax=63!
    if (data + sizeof(*eth) + uoff + 4 > data_end) return XDP_DROP;
    return XDP_PASS;
}`;

export const cegarCbmcAndProductionVerificationTopic: Topic = {
  id: 'cegar-cbmc-production-verification',
  number: '4.2',
  title: 'CEGAR, Bit-Precise CBMC/Kani & eBPF Production Verification',
  summary:
    'Explore Counterexample-Guided Abstraction Refinement (CEGAR) in SLAM/CPAchecker, bit-precise SSA bounded software model checking (CBMC/Kani), precision/blowup/unwinding failure modes, and 2024–2026 SOTA across Kani, Astrée/Frama-C/Infer, and the Linux eBPF verifier.',
  status: 'ready',
  sections: [
    {
      id: 'cegar-predicate-abstraction-cbmc',
      number: '4.2.1',
      title: 'CEGAR Predicate Abstraction (SLAM/CPAchecker) & Bit-Precise CBMC/Kani',
      depth: 'mechanism',
      summary:
        'Trace how CEGAR combines Boolean predicate abstraction with SMT feasibility checks and Craig interpolation, and how CBMC / AWS Kani compile loops and machine integers into bit-precise Static Single Assignment (SSA) SAT/SMT queries.',
      prerequisites: ['Topic 4.1 (Galois Connections, Widening & Abstract Domains)'],
      terms: [
        'Predicate Abstraction',
        'CEGAR',
        'Craig Interpolation',
        'Spurious Counterexample',
        'Static Single Assignment (SSA)',
        'Bit-Precise Model Checking',
      ],
      slides: [
        {
          id: 'cegar-slam-cpachecker-loop',
          title: 'CEGAR Predicate Abstraction: Refining Away Spurious Paths',
          subtitle:
            'How Microsoft SLAM and CPAchecker automatically discover just the relational predicates needed to prove safety',
          tag: 'Mechanisms · CEGAR',
          fragments: 0,
          takeaway:
            'CEGAR starts with a coarse Boolean predicate abstraction, validates any error path with an exact SMT solver, and uses Craig interpolation on infeasible paths to add only the missing predicates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CegarPipelineSvg />
              <SequenceDiagram
                title="CEGAR Trace on Kernel Lock Protocol (do { lock(); ... } while (new != old);)"
                actors={[
                  { id: 'abs', label: 'Boolean Model', sublabel: 'Predicates P' },
                  { id: 'mc', label: 'Model Checker', sublabel: 'SLAM / CPA' },
                  { id: 'smt', label: 'SMT Oracle', sublabel: 'Path Formula' },
                  { id: 'itp', label: 'Interpolator', sublabel: 'Refine P' },
                ]}
                steps={[
                  {
                    from: 'abs',
                    to: 'mc',
                    label: 'P0 = {locked}',
                    detail: 'Initial abstraction tracks locked only; new != old becomes nondeterministic *.',
                  },
                  {
                    from: 'mc',
                    to: 'smt',
                    label: 'Spurious trace π̂',
                    detail: 'Model checker sees path: lock() → old=new → assume(new!=old) → double lock()!',
                    kind: 'fault',
                  },
                  {
                    from: 'smt',
                    to: 'itp',
                    label: 'UNSAT (Infeasible!)',
                    detail: 'SMT checks (old_0 = new_0) ∧ (new_0 ≠ old_0) and returns UNSAT.',
                  },
                  {
                    from: 'itp',
                    to: 'abs',
                    label: 'Add predicate (new == old)',
                    detail: 'Craig interpolant extracts p1 ≡ (new == old); re-running Model Checker proves SAFE!',
                    kind: 'return',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Classic numeric domains like Intervals and Octagons commit to a fixed geometric shape before reading a
                single line of code. <strong>Predicate Abstraction</strong> (Graf &amp; Saïdi 1997) takes a different
                route: it builds a finite Boolean model out of a small set of yes/no facts{' '}
                <MathFormula tex="\mathcal{P} = \{p_1, \dots, p_k\}" />—such as <code>locked == 1</code>,{' '}
                <code>new == old</code>, or <code>len &lt;= cap</code>—treating any unmodeled branch condition as a
                nondeterministic coin flip (<code>*</code>). Whenever the model checker finds an error path through that
                coarse model, it hands the exact path constraints to an SMT solver, which answers <strong>SAT</strong>{' '}
                if a real concrete input can follow the path or <strong>UNSAT</strong> if the path is mathematically
                impossible.
              </p>
              <Callout kind="research" title="Craig Interpolation & Lazy Abstraction">
                Given an infeasible path split into prefix <MathFormula tex="A" /> and suffix <MathFormula tex="B" />{' '}
                such that <MathFormula tex="A \land B \equiv \bot" /> (impossible), a{' '}
                <strong>Craig Interpolant</strong> <MathFormula tex="I" /> acts as a compact summary of the
                contradiction: <MathFormula tex="A \implies I" />, <MathFormula tex="I \land B \implies \bot" />, and{' '}
                <MathFormula tex="I" /> mentions only variables shared between <MathFormula tex="A" /> and{' '}
                <MathFormula tex="B" />. Tools like <strong>BLAST</strong> and <strong>CPAchecker</strong> apply
                interpolants lazily per CFG node rather than globally, sidestepping an exponential{' '}
                <MathFormula tex="2^{|\mathcal{P}|}" /> state blowup.
              </Callout>
            </>
          ),
          terms: ['Predicate Abstraction', 'CEGAR', 'Craig Interpolation', 'Spurious Counterexample'],
          references: [
            {
              label: 'Counterexample-Guided Abstraction Refinement',
              authors: 'Clarke, E., Grumberg, O., Jha, S., Lu, Y., & Veith, H.',
              venue: 'Computer Aided Verification (CAV), LNCS 1855, pp. 154–169',
              year: 2000,
            },
            {
              label: 'Automatic Predicate Abstraction of C Programs (SLAM)',
              authors: 'Ball, T., Majumdar, R., Millstein, T., & Rajamani, S. K.',
              venue: 'ACM PLDI',
              year: 2001,
            },
          ],
        },
        {
          id: 'cbmc-kani-ssa-bitvector',
          title: 'Bit-Precise Software Model Checking (CBMC / AWS Kani)',
          subtitle:
            'Unrolling loops into Static Single Assignment (SSA) bitvector constraints to verify exact machine arithmetic and Rust UB',
          tag: 'Mechanisms · Bit-Precise BMC',
          fragments: 2,
          takeaway:
            'CBMC and AWS Kani unroll loops to bound k, convert control flow into guarded SSA bitvector equations (QF_BV), and ask a SAT/SMT solver for an exact bit-level violation trace.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="AWS Kani Bit-Precise Proof Harness on Power-of-2 Ring Buffer"
                filename="ringbuf_kani.rs"
                language="rust"
                code={KANI_RINGBUF_RUST}
                steps={[
                  {
                    title: '1. Entry & Unwind Bound',
                    lines: [2, 3, 4],
                    explanation:
                      '#[kani::proof] marks a symbolic verification entry point; #[kani::unwind(9)] unrolls the for loop up to 8 iterations plus the exit condition check.',
                  },
                  {
                    title: '2. Symbolic Inputs & Preconditions',
                    lines: [6, 7, 8, 9],
                    explanation:
                      'kani::any() creates unconstrained 64-bit symbolic bitvectors for head, tail, and n; kani::assume(...) restricts initial states to valid indices < cap.',
                  },
                  {
                    title: '3. Bit-Precise SSA Unrolling & Assert',
                    lines: [13, 14, 15, 18],
                    explanation:
                      'GotoC lowers (head + 1) & (cap - 1) into exact 64-bit two’s-complement SSA bitvectors—handling wraparound, overflow, and pointer bounds with zero integer-vs-real mismatch!',
                  },
                ]}
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. SSA Path-Condition Encoding
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <strong>Static Single Assignment (SSA)</strong>, every variable write gets a fresh name, and
                      merged branches become conditional <code>φ</code>-selects:{' '}
                      <MathFormula tex="x_3 = \text{ite}(c, x_1, x_2)" /> (&ldquo;if <MathFormula tex="c" /> then{' '}
                      <MathFormula tex="x_1" /> else <MathFormula tex="x_2" />&rdquo;). Each assertion becomes a query{' '}
                      <MathFormula tex="C \land \neg P" /> asking whether a bad state is reachable.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      2. Bitvector Fidelity (QF_BV) vs. Real Math
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Unlike unbounded mathematical integers (<MathFormula tex="\mathbb{Z}" />), <strong>CBMC</strong>{' '}
                      and <strong>Kani</strong> emit quantifier-free bitvectors (<code>QF_BV</code>), modeling{' '}
                      <code>u32</code>/<code>i64</code> wraparound, bitwise masks, union type-punning, and pointer bounds
                      bit-for-bit!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Under the hood, <strong>CBMC</strong> and <strong>AWS Kani</strong> turn ordinary systems code into one
                giant Boolean satisfiability problem. Kani hooks directly into the Rust compiler&apos;s Mid-Level
                Intermediate Representation (<strong>MIR</strong>, the simplified control-flow graph produced right
                before LLVM code generation), translates each statement into CBMC&apos;s <em>Goto-program</em> IR, and
                automatically inserts safety checks for Undefined Behavior such as dangling pointers, slice
                out-of-bounds indexing, alignment violations, integer overflow, and panics.
              </p>
              <p>
                After unrolling loops up to the chosen bound <MathFormula tex="k" />, the backend converts the entire
                program into Static Single Assignment (SSA) equations over fixed-width two&apos;s-complement bitvectors
                (<code>QF_BV</code>, meaning Boolean combinations of machine-word arithmetic with no quantifiers). It
                then hands the negated property <MathFormula tex="C \land \neg P" /> to a modern SAT solver such as{' '}
                <strong>CaDiCaL</strong> or <strong>MiniSat</strong>: a SAT result yields an exact concrete failing
                input trace, while an UNSAT result proves no bug exists along any execution within bound{' '}
                <MathFormula tex="k" />.
              </p>
            </>
          ),
          terms: ['Static Single Assignment (SSA)', 'Bit-Precise Model Checking'],
          references: [
            {
              label: 'A Tool for Checking ANSI-C Programs (CBMC)',
              authors: 'Clarke, E., Kroening, D., & Lerda, F.',
              venue: 'TACAS, LNCS 2988, pp. 168–176',
              year: 2004,
            },
          ],
        },
        {
          id: 'check-cegar-vs-cbmc',
          title: 'Diagnostic Check: CEGAR Refinement vs. CBMC Bitvector Unrolling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'CEGAR abstracts unbounded programs into finite Boolean predicates and learns missing invariants via Craig interpolation on spurious traces; CBMC/Kani encodes bounded unrolled paths directly as bit-precise SSA bitvectors.',
          visual: (
            <CheckQuestion
              scenario="A verifier for C drivers uses predicate abstraction and finds an error path init -> check -> crash in its Boolean model. When it sends the concrete path constraints along that exact trace to an SMT solver, the solver returns UNSAT."
              prompt="What does UNSAT mean for this trace, and how does CEGAR proceed?"
              options={[
                {
                  id: 'a',
                  label: 'The concrete path is reachable and proves a real kernel crash; stop verification immediately',
                  detail: 'A concrete bug requires the path formula to be SAT (a concrete assignment witnesses the crash).',
                },
                {
                  id: 'b',
                  label: 'CBMC must increase --unwind by 1 until the formula becomes SAT',
                  detail: 'This describes bounded unrolling; CEGAR refines an over-approximate predicate abstraction.',
                },
                {
                  id: 'c',
                  label: 'The abstract counterexample is spurious; extract a Craig interpolant from the UNSAT proof to refine the predicate set',
                  detail: 'Interpolants supply the missing relation (e.g., x != 0) that blocks the infeasible trace on the next iteration.',
                },
                {
                  id: 'd',
                  label: 'The program has an infinite ascending chain; replace the Boolean abstraction with Intervals',
                  detail: 'Predicate abstraction over finite P always terminates its finite model check; refinement targets path infeasibility.',
                },
              ]}
              correctId="c"
              explanation="When the concrete path formula is UNSAT, no real machine execution can follow that sequence of branches—the trace is a spurious artifact of missing predicates. CEGAR computes a Craig interpolant from the UNSAT proof and adds the new predicate(s) so the next abstract model check eliminates that spurious path."
            />
          ),
          notes: (
            <>
              <p>
                Keep the two meanings of <code>UNSAT</code> cleanly separated when reading solver output. In{' '}
                <strong>CBMC and Kani</strong>, the solver inspects the entire unrolled program formula{' '}
                <MathFormula tex="\Phi \land \neg \text{Prop}" />, so <code>UNSAT</code> is a victory verdict proving
                no violation exists within bound <MathFormula tex="k" />. In <strong>CEGAR</strong>, by contrast,{' '}
                <code>UNSAT</code> applies to a single candidate counterexample trace <MathFormula tex="\hat{\pi}" />:
                it proves that alarm was spurious and drives Craig interpolation to sharpen the predicate set before the
                next model-checking pass runs.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'algorithmic-cliffs-divergence-unwinding',
      number: '4.2.2',
      title: 'Precision Collapse, Exponential Blowup, CEGAR Divergence & Unwinding Soundness',
      depth: 'internals',
      summary:
        'Diagnose the four central failure cliffs of automated program analyzers: precision collapse across joins, O(n³)/2ⁿ domain blowup, CEGAR infinite predicate divergence loops, and CBMC/Kani loop-unwinding soundness boundaries.',
      prerequisites: ['Section 4.2.1 (CEGAR & CBMC/Kani SSA Unrolling)'],
      terms: [
        'Precision Collapse',
        'Refinement Divergence',
        'Unwinding Assertion',
        'Bounded Soundness Boundary',
      ],
      slides: [
        {
          id: 'four-analyzer-failure-cliffs',
          title: 'Algorithmic Cliffs: Why Static Analyzers False-Alarm, Spin, or Miss Bugs',
          subtitle:
            'Understanding the exact mathematical boundary where each family breaks in real codebases',
          tag: 'Advanced Concepts · Failure Modes',
          fragments: 2,
          takeaway:
            'Non-relational joins collapse coupled invariants; relational Polyhedra explode in O(2ⁿ); naive CEGAR diverges on unbounded counters; and CBMC/Kani is unsound beyond bound k unless unwinding assertions pass.',
          visual: (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.85rem',
              }}
            >
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                    1. Precision Collapse vs. Domain Blowup
                  </div>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Intervals (<MathFormula tex="O(n)" />):</strong> Fast enough for 100k-line kernels, yet a
                    single branch join or <code>while</code> widening loses relational guards (<code>i == j</code>,{' '}
                    <code>err != 0 =&gt; ptr == NULL</code>), drowning teams in false positives.
                  </p>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Octagons / Polyhedra:</strong> Octagons climb as <MathFormula tex="O(n^3)" /> and Polyhedra
                    hit <MathFormula tex="O(2^n)" /> Chernikova vertex blowup once variable packs exceed ~8–20 symbols.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                    2. CEGAR Divergence &amp; Unwinding Cliffs
                  </div>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>CEGAR Refinement Divergence:</strong> On <code>x = 0; while (*) x++; assert(x &gt;= 0);</code>,
                    naive path-based interpolation learns <code>x != 0</code>, then <code>x != 1</code>,{' '}
                    <code>x != 2</code>, ... forever unless loop acceleration / quantified invariants find{' '}
                    <code>x &gt;= 0</code>!
                  </p>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Kani / CBMC Unwinding Boundary:</strong> Without <strong>unwinding assertions</strong>,
                    stopping a loop at bound <MathFormula tex="k" /> silently discards iteration{' '}
                    <MathFormula tex="k+1" />—turning a verifier into an unsound under-approximation!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every automated verifier hits a characteristic mathematical cliff when pushed onto real-world systems
                code. Non-relational Interval analyzers stay fast even on huge codebases, yet their branch joins collapse
                coupled invariants and flood engineers with false positives. Upgrading to relational Octagons or Convex
                Polyhedra rescues precision, only to run into cubic or exponential solver blowup whenever too many
                variables interact. Meanwhile, CEGAR avoids fixed geometric shapes altogether, yet naive interpolation
                can spin forever learning one concrete exception at a time (<code>x != 0</code>, <code>x != 1</code>,{' '}
                <code>x != 2</code>) instead of generalizing to <code>x &gt;= 0</code>.
              </p>
              <p>
                For bounded model checkers like <strong>CBMC</strong> and <strong>Kani</strong>, the danger is quiet
                rather than noisy: loops must stop unrolling at some finite bound <MathFormula tex="k" />. Enabling{' '}
                <strong>unwinding assertions</strong> (<code>--unwinding-assertions</code> in CBMC, enabled by default in
                Kani whenever <code>#[kani::unwind(N)]</code> is set) injects an explicit <code>assert(!loop_cond)</code>{' '}
                after iteration <MathFormula tex="k" />, guaranteeing that an insufficient bound fails loudly instead of
                hiding deeper executions.
              </p>
              <Callout kind="pitfall" title="Silent Truncation with --no-unwinding-assertions">
                If an engineer silences an unwinding failure by passing <code>--no-unwinding-assertions</code> (or by
                inserting an artificial <code>kani::assume(iterations &lt; k)</code>), any bug triggered on iteration{' '}
                <MathFormula tex="k+1" /> becomes an invisible <strong>false negative</strong>. Only when the unwinding
                assertion itself cannot be violated does bounded checking upgrade into a complete proof for that loop.
              </Callout>
            </>
          ),
          terms: ['Precision Collapse', 'Refinement Divergence', 'Unwinding Assertion', 'Bounded Soundness Boundary'],
        },
        {
          id: 'unwinding-soundness-trace',
          title: 'State Trace: Unwinding Soundness Boundary in Kani / CBMC',
          subtitle:
            'Tracing a 5-iteration TLV frame parser under unwind=4 (unsafe vs. unwinding assertion) vs. unwind=6 (full proof)',
          tag: 'Internals · Unwinding Gate',
          fragments: 0,
          takeaway:
            'Unwinding assertions turn CBMC/Kani’s finite unrolling into an explicit soundness alarm: if the loop condition can still be true at iteration k, verification fails instead of silently missing iteration k+1.',
          visual: (
            <StateTrace
              title="Loop: for i in 0..len { parse(buf[i]); } where len <= 5 (bug if i == 4)"
              columns={['Kani / CBMC Mode', 'Bound & Guard State', 'Verification Verdict']}
              steps={[
                {
                  label: '1. Unwind=4 (No Assert)',
                  status: 'fault',
                  summary:
                    'Unrolls i = 0,1,2,3 only and truncates paths where i == 4 with assume(!loop_cond).',
                  state: {
                    'Iterations Checked': 'i ∈ {0, 1, 2, 3}  (stops before bug at i = 4!)',
                    'Unwinding Check': 'DISABLED (--no-unwinding-assertions)',
                    Verdict: 'FALSE PASS! Silent False Negative on i == 4',
                  },
                },
                {
                  label: '2. Unwind=4 (Assert ON)',
                  status: 'normal',
                  summary:
                    'Checks i = 0,1,2,3 AND evaluates assert(!(i < len)) at i = 4—catching the insufficient bound!',
                  state: {
                    'Iterations Checked': 'i ∈ {0, 1, 2, 3}',
                    'Unwinding Check': 'assert(!(4 < 5))  ⇒  VIOLATED (SAT)',
                    Verdict: 'UNWINDING ASSERTION FAILED (Soundness Preserved!)',
                  },
                },
                {
                  label: '3. Unwind=6 (Complete Proof)',
                  status: 'ok',
                  summary:
                    'Covers all i ∈ {0..4}, detects bug if present, or proves both property and !(5 < len) safe.',
                  state: {
                    'Iterations Checked': 'i ∈ {0, 1, 2, 3, 4} + exit at i = 5',
                    'Unwinding Check': 'assert(!(5 < len))  ⇒  HOLDS (UNSAT)',
                    Verdict: 'BOUNDED = FULL SOUND PROOF for len ≤ 5!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step 2 illustrates why unwinding assertions are the guardrail that separates real verification from
                wishful thinking. When <code>Kani</code> prints <code>unwinding assertion loop 0: FAILURE</code>, it is
                not reporting a bug inside your parser—it is honestly flagging that at least one valid input can keep
                the loop running past iteration 4. Notice why the complete proof in Step 3 uses{' '}
                <code>unwind(6)</code> rather than <code>unwind(5)</code>: the loop runs up to 5 body iterations (
                <code>i = 0..4</code>), and the verifier needs one extra slot at <code>i = 5</code> to evaluate and
                prove the loop-exit condition <code>!(5 &lt; len)</code>.
              </p>
              <p>
                Connect this right back to Section 4.1.1: turning off unwinding assertions converts a bounded verifier
                into an <strong>under-approximation</strong> that silently skips <code>i = 4</code> and produces a
                false green build. To restore soundness, either raise <code>#[kani::unwind(N)]</code> above the true
                maximum trip count plus one, or add a justified protocol precondition matching the real caller contract.
              </p>
            </>
          ),
          terms: ['Unwinding Assertion', 'Bounded Soundness Boundary'],
        },
        {
          id: 'check-divergence-and-unwinding',
          title: 'Diagnostic Check: CEGAR Divergence & Unwinding Soundness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Passing CBMC/Kani without unwinding assertions proves nothing past bound k; CEGAR diverges on unbounded counters unless interpolation generalizes a quantified or inductive threshold predicate.',
          visual: (
            <CheckQuestion
              scenario="A Rust engineer verifies a packet parser using Kani on slices up to 16 bytes. To make CI faster, they set #[kani::unwind(4)] and disable unwinding assertions (--no-unwinding-assertions). The CI check turns green."
              prompt="Why is that green check dangerous, and what happens if they instead re-enable unwinding assertions at unwind(4)?"
              options={[
                {
                  id: 'a',
                  label: 'Disabling unwinding assertions makes Kani switch from SAT to Interval widening, producing false positives',
                  detail: 'Kani does not switch to Interval widening; disabling unwinding assertions truncates longer executions.',
                },
                {
                  id: 'b',
                  label: 'Without unwinding assertions, packets of length 5–16 are silently truncated (false negatives); re-enabling them makes Kani fail with an unwinding assertion error until unwind >= 17',
                  detail: 'With unwinding assertions enabled, Kani checks !(loop_cond) after iteration 4 and rejects the insufficient bound.',
                },
                {
                  id: 'c',
                  label: 'A green check at unwind(4) inductively proves safety for all packet lengths up to 16 via Craig interpolation',
                  detail: 'BMC unrolling without induction/IC3 cannot extrapolate from depth 4 to depth 16.',
                },
                {
                  id: 'd',
                  label: 'Re-enabling unwinding assertions forces Kani into a CEGAR refinement loop that diverges forever',
                  detail: 'Kani is a bounded SSA bitvector model checker, not a CEGAR predicate-abstraction loop.',
                },
              ]}
              correctId="b"
              explanation="Disabling unwinding assertions silently drops every execution trace that exceeds 4 loop iterations, masking any out-of-bounds panic or UB on bytes 5..16. Re-enabling unwinding assertions checks assert(!loop_cond) at iteration 4—failing immediately so the engineer knows to set #[kani::unwind(17)] (16 iterations + 1 exit check)."
            />
          ),
          notes: (
            <>
              <p>
                Always treat a green BMC or Kani run with disabled unwinding assertions as <em>bounded testing</em>, not
                a proof of safety. Without that exit assertion, increasing slice length from 4 to 16 bytes quietly hides
                every failure on bytes 5 through 16. Likewise, keep in mind that each verification family guards against
                a different risk: Kani prevents silent loop truncation via unwinding assertions, while CEGAR tools
                prevent infinite refinement loops by pairing interpolation with widening, loop acceleration, or
                generalized threshold predicates.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-kani-astree-infer-ebpf',
      number: '4.2.3',
      title: '2024–2026 SOTA: Kani, Astrée/Frama-C/Infer & Linux eBPF Verifier',
      depth: 'sota',
      summary:
        'Survey 2024–2026 industrial deployment of AWS Kani (Rust std & s2n-quic), Astrée/Frama-C/Meta Infer continuous analysis, and the Linux kernel eBPF verifier’s real-time tnum + smin/smax/umin/umax reduced product—and practice debugging verifier rejections.',
      prerequisites: [
        'Section 4.1.1–4.2.2 (Galois Connections, Octagons, CEGAR, CBMC/Kani Unwinding)',
      ],
      terms: [
        'AWS Kani',
        'Astrée / Frama-C',
        'Tristate Numbers (tnum)',
        'Linux eBPF Verifier',
        'Reduced Product (tnum × Bounds)',
      ],
      slides: [
        {
          id: 'sota-ebpf-kani-astree-infer',
          title: '2024–2026 SOTA: Kani, Astrée/Frama-C/Infer & Linux eBPF Verifier',
          subtitle:
            'How abstract interpretation and bit-precise BMC guard cloud kernels, Rust standard libraries, and billion-line CI pipelines',
          tag: 'SOTA · 2024–2026 Production',
          fragments: 3,
          takeaway:
            'Production static verification spans AWS Kani (bit-precise Rust std/s2n-quic proofs), Astrée/Frama-C/Infer (CI abstract interpretation), and the Linux eBPF verifier (real-time tnum × interval reduced product).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EbpfTnumBoundsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. AWS Kani (Rust 2024–2026)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Used across <strong>AWS <code>s2n-quic</code></strong>, <strong>Firecracker</strong>, and the{' '}
                      <strong>Rust Standard Library (<code>verify-rust-std</code>)</strong> initiative to verify{' '}
                      <code>unsafe</code> slice, pointer, and SIMD invariants bit-precisely via MIR → CBMC.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      2. Astrée / Frama-C / Infer
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Astrée</strong> &amp; <strong>Frama-C Eva</strong> combine Intervals, Octagons, and
                      Congruences for zero-alarm C avionics/embedded proofs; <strong>Meta Infer</strong> runs
                      interprocedural abstract interpretation + bi-abduction on every mobile/backend diff in CI.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      3. Linux Kernel eBPF Verifier
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every <code>bpf()</code> load runs an in-kernel abstract interpreter pairing{' '}
                      <strong>Tristate Numbers (<code>tnum</code>)</strong> with 64/32-bit{' '}
                      <code>smin/smax/umin/umax</code> bounds—proven sound via formal mechanization (Vishwanathan et
                      al., CGO 2022).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Far from remaining textbook theory, these exact frameworks guard production systems every day.{' '}
                <strong>AWS Kani</strong> verifies memory safety across <code>unsafe</code> Rust in{' '}
                <code>s2n-quic</code>, Firecracker, and the standard library, while <strong>Astrée</strong>,{' '}
                <strong>Frama-C</strong>, and <strong>Meta Infer</strong> run abstract interpretation at scale inside
                aerospace certification and continuous mobile/backend CI.
              </p>
              <p>
                Perhaps the most widely executed abstract interpreter on Earth lives right inside{' '}
                <code>kernel/bpf/verifier.c</code>: every Kubernetes networking plugin, DDoS filter, and observability
                probe loaded into Linux must pass its millisecond-scale register analysis before JIT compilation.
              </p>
              <Callout kind="production" title="Why eBPF Tracks Both tnum AND 4 Interval Pairs">
                A 64-bit register can hold an offset masked with <code>&amp; 0x3F</code> (best captured by{' '}
                <code>tnum</code> bitmasks, where each bit is known 0, known 1, or unknown) and then compared via signed{' '}
                <code>if (off &lt; 0)</code> or unsigned <code>if (uoff &gt; 64)</code> branches (best captured by{' '}
                <code>[smin, smax]</code> and <code>[umin, umax]</code>). Synchronizing all five domains in a{' '}
                <strong>Reduced Product</strong> keeps bounds razor-tight without false rejections or wraparound bugs.
              </Callout>
            </>
          ),
          terms: [
            'AWS Kani',
            'Astrée / Frama-C',
            'Tristate Numbers (tnum)',
            'Linux eBPF Verifier',
            'Reduced Product (tnum × Bounds)',
          ],
          references: [
            {
              label: 'Sound, Precise, and Fast Abstract Interpretation with Tristate Numbers',
              authors: 'Vishwanathan, H., Shachnai, M., Narayana, S., & Nagarakatte, S.',
              venue: 'IEEE/ACM International Symposium on Code Generation and Optimization (CGO)',
              year: 2022,
            },
            {
              label: 'A Static Analyzer for Large Safety-Critical Software (Astrée)',
              authors: 'Blanchet, B., Cousot, P., Cousot, R., Feret, J., Mauborgne, L., Miné, A., Monniaux, D., & Rival, X.',
              venue: 'ACM PLDI',
              year: 2003,
            },
            {
              label: 'Moving Fast with Software Verification (Facebook Infer)',
              authors: 'Calcagno, C., Distefano, D., Dubreil, J., Gabi, D., et al.',
              venue: 'NASA Formal Methods (NFM)',
              year: 2015,
            },
          ],
        },
        {
          id: 'debugging-ebpf-and-kani-harnesses',
          title: 'Principal Practice: Debugging eBPF Verifier Rejections & Kani Harnesses',
          subtitle:
            'Reading kernel verifier register logs (tnum + smin/umax) and avoiding compiler register-reload/vacuous-assume pitfalls',
          tag: 'Production · Diagnostics & Harnesses',
          fragments: 0,
          takeaway:
            'When the eBPF verifier rejects a valid bounds check, check whether signed arithmetic, stack spills, or compiler optimization broke the link between the checked register and the pointer offset; in Kani, audit kani::assume() to avoid vacuous proofs.',
          visual: (
            <CodeWalkthrough
              title="Debugging Linux eBPF XDP Packet-Bounds Rejection & Reduced-Product Fix"
              filename="xdp_bounds_fix.c"
              language="c"
              code={EBPF_VERIFIER_C}
              steps={[
                {
                  title: '1. Packet Boundary Guard',
                  lines: [4, 5, 6, 7],
                  explanation:
                    'Checking (void *)(eth + 1) > data_end establishes pkt_ptr range [0, sizeof(*eth)] in bpf_reg_state.',
                },
                {
                  title: '2. Signed Load Trap (smin = INT_MIN)',
                  lines: [9, 10, 11, 12],
                  explanation:
                    'If code checks only if (off > 64), smin_value stays negative (INT_MIN)! Adding off < 0 || off > 64 tightens both [smin, smax] = [0, 64] and [umin, umax] = [0, 64].',
                },
                {
                  title: '3. Bitmask + Pointer Range Check',
                  lines: [14, 15, 16],
                  explanation:
                    'Masking (__u32)off & 0x3f forces tnum.mask = 0x3f and umax = 63 in one ALU instruction—surviving even aggressive LLVM register reloads before data + ... > data_end!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Debugging a rejected eBPF program becomes far less mysterious once you read the verifier log as a dump
                of abstract register states. Whenever LLVM spills a checked variable to the stack or sign-extends a
                32-bit value into 64 bits, the verifier can lose the link between the register you guarded and the copy
                added to <code>ctx-&gt;data</code>. Using explicit unsigned types (<code>__u32</code>), applying a tight
                bitmask (<code>&amp; 0x3f</code>), and checking bounds directly on the offset register immediately
                before pointer arithmetic keeps <code>tnum</code> and <code>umax</code> tightly synchronized.
              </p>
              <p>
                A parallel hygiene rule governs <strong>Kani</strong> proof harnesses: never combine contradictory{' '}
                <code>kani::assume(...)</code> preconditions (for example assuming <code>len &gt; 10</code> in one
                helper and <code>len &lt; 5</code> in another). When the path condition collapses to <code>false</code>,
                every downstream <code>kani::assert</code> passes vacuously without testing a single execution! Always
                pair non-trivial harnesses with a quick sanity check—such as a reachability witness or{' '}
                <code>#[kani::should_panic]</code> test—confirming that valid inputs genuinely reach the assertion.
              </p>
            </>
          ),
        },
        {
          id: 'interactive-lab-abstract-interp-cegar',
          title: 'Interactive Lab: Widening/Narrowing, Octagons, CEGAR & eBPF tnum/Bounds',
          subtitle:
            'Predict–Observe–Explain (POE) across Interval loops, Octagon diagonal proofs, CEGAR Craig interpolation, and Linux eBPF register states',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Hands-on mastery: step through Widening/Narrowing convergence, see Intervals fail where Octagons prove i == j, watch CEGAR eliminate spurious traces, and observe eBPF tnum × bounds reduction.',
          visual: <AbstractInterpCegarLab />,
          notes: (
            <>
              <p>
                Take a moment to walk through all four scenarios using the Predict–Observe–Explain rhythm: committing to
                an answer before stepping forward surfaces any lingering gaps in your mental model. In the first preset,
                watch how widening (<MathFormula tex="\nabla" />) halts an unbounded climb immediately at{' '}
                <code>[0, +∞)</code> and how a single narrowing (<MathFormula tex="\Delta" />) pass snaps the upper
                bound right back down to <code>[0, 10]</code>.
              </p>
              <p>
                In the second preset, spot the impossible corner <code>(i = 0, j = 64)</code> inside the Interval box
                that disappears once the Octagon keeps <MathFormula tex="j - i \le 0" />. Then watch the CEGAR preset
                turn an SMT <code>UNSAT</code> verdict into a Craig interpolant that eliminates a spurious alarm, and
                finish on the Linux eBPF register state to see how <code>if (R2 &lt; 32)</code> feeds back into{' '}
                <code>tnum.mask</code> to clear bit 5 from <code>0x3F</code> down to <code>0x1F</code>.
              </p>
            </>
          ),
        },
        {
          id: 'check-final-abstract-interp-synthesis',
          title: 'Synthesis Check: Selecting Abstract Interpretation, CEGAR, or Kani',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.3',
          fragments: 0,
          takeaway:
            'Use Abstract Interpretation (eBPF verifier / Astrée / Infer) for fast, unbounded sound analysis, CEGAR for path-sensitive property refinement, and CBMC/Kani for bit-precise verification of unsafe Rust/C modules.',
          visual: (
            <CheckQuestion
              scenario="A Principal Systems Engineer designs the verification gate for two artifacts: (1) an untrusted XDP packet filter loaded dynamically into the Linux kernel on production routers, and (2) an unsafe Rust SIMD/ring-buffer decoder in a QUIC transport crate."
              prompt="Which pair of verification engines matches the soundness, bit-precision, and latency requirements of (1) and (2)?"
              options={[
                {
                  id: 'a',
                  label: '(1) Linux eBPF Verifier (tnum × smin/smax/umin/umax reduced product) for millisecond in-kernel safety; (2) AWS Kani (MIR → CBMC SSA bitvectors + unwinding assertions) for unsafe Rust UB & wraparound',
                  detail: 'In-kernel eBPF verifies bounds in O(1) per instruction on load, while Kani checks exact bit-level Rust UB & arithmetic wraparound in CI.',
                },
                {
                  id: 'b',
                  label: '(1) Convex Polyhedra Chernikova solver inside the kernel syscall path; (2) Non-relational Signs domain on Rust MIR',
                  detail: 'Polyhedra can blow up exponentially inside the kernel, and Signs cannot verify bit-level ring wraparound or slice bounds.',
                },
                {
                  id: 'c',
                  label: '(1) Kani with --no-unwinding-assertions at unwind=2 inside the kernel; (2) Random fuzzing only for unsafe Rust pointers',
                  detail: 'Disabled unwinding assertions are unsound, and fuzzing is an under-approximation that misses rare UB.',
                },
                {
                  id: 'd',
                  label: '(1) Unbounded CEGAR with full Craig interpolation on every packet arrival; (2) Explicit-state TLC model checking on 64-bit SIMD lanes',
                  detail: 'CEGAR cannot run per packet or risk divergence in the kernel, and TLC explodes on 64-bit registers.',
                },
              ]}
              correctId="a"
              explanation="The Linux kernel eBPF verifier executes a fast, sound reduced product of tristate numbers (tnum) and 64/32-bit signed/unsigned intervals directly at program load time. For unsafe Rust parsers and ring buffers, AWS Kani translates MIR to CBMC SSA bitvectors—checking exact two's-complement wraparound, alignment, and Rust UB with unwinding assertions guarding loop bounds."
            />
          ),
          notes: (
            <>
              <p>
                Strong verification engineering matches each tool&apos;s strengths to the job rather than forcing one
                hammer onto every nail. Reach for <strong>Abstract Interpretation</strong> (eBPF, Astrée, Infer) when
                you need fast, sound, unbounded analysis across large programs or strict load-time latency budgets;
                reach for <strong>CEGAR</strong> when tricky path-sensitive control logic requires discovering missing
                predicates lazily; and reach for <strong>CBMC or Kani</strong> when exact two&apos;s-complement
                arithmetic and low-level <code>unsafe</code> memory safety must be verified bit for bit. Next, in{' '}
                <strong>Chapter 5</strong>, we open the hood on the CDCL SAT and DPLL(T) SMT solvers powering these
                verifiers.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
