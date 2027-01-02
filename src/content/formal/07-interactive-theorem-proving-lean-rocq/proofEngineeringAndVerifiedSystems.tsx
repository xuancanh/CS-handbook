import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { CurryHowardDependentTypeLab } from './labs/CurryHowardDependentTypeLab';

function NeuroSymbolicLeanSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2024-2026 Neuro-Symbolic Proof Synthesis loop where an LLM proposes tactics and Lean 4 kernel rejects hallucinations or confirms QED"
    >
      <defs>
        <marker id="ns-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ns-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>
      <rect x="12" y="8" width="796" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2024–2026 SOTA: Neuro-Symbolic Proof Synthesis (LLM Generator + Deterministic Lean 4 Kernel)
      </text>

      <rect x="26" y="54" width="212" height="118" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="132" y="75" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        1. Neural Prover / Search
      </text>
      <text x="132" y="96" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        AlphaProof / DeepSeek-Prover
      </text>
      <text x="132" y="114" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Tree search + RL over tactics
      </text>
      <text x="132" y="132" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Proposes candidate lemmas
      </text>
      <text x="132" y="154" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Untrusted (may hallucinate!)
      </text>

      <line x1="238" y1="92" x2="298" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ns-arr)" />
      <text x="268" y="82" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Tactics
      </text>

      <line x1="298" y1="138" x2="244" y2="138" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ns-err)" />
      <text x="271" y="154" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Goal Error
      </text>

      <rect x="304" y="54" width="240" height="118" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="424" y="75" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        2. Lean 4 / Pantograph Verifier
      </text>
      <text x="424" y="97" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Elaborate + Kernel Check
      </text>
      <text x="424" y="116" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Returns exact remaining subgoals
      </text>
      <text x="424" y="135" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        or rejects invalid type/axiom
      </text>
      <text x="424" y="155" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0% Hallucinated Proofs Pass!
      </text>

      <line x1="544" y1="113" x2="594" y2="113" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ns-arr)" />

      <rect x="600" y="54" width="194" height="118" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="697" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        3. Certified Theorem
      </text>
      <text x="697" y="99" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Zero sorryAx allowed
      </text>
      <text x="697" y="119" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Checked by ~10k-LOC kernel
      </text>
      <text x="697" y="144" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Machine-Checked QED ✓
      </text>
    </svg>
  );
}

const CEDAR_LEAN_CODE = `-- AWS Cedar Authorization Semantics & Validator Soundness (Lean 4)
def isAuthorized (request : Request) (entities : Entities) (policies : Policies) : Bool :=
  let denies := policies.any (fun p => p.effect == .forbid && satisfied p request entities)
  let allows := policies.any (fun p => p.effect == .permit && satisfied p request entities)
  allows && !denies

-- Verified theorem: Explicit forbid ALWAYS overrides permit (checked by Lean kernel)
theorem forbid_overrides_permit (r : Request) (e : Entities) (ps : Policies) (p : Policy)
    (hp : p ∈ ps) (heff : p.effect = .forbid) (hsat : satisfied p r e = true) :
    isAuthorized r e ps = false := by
  simp [isAuthorized]
  exact Or.inr ⟨p, hp, heff, hsat⟩`;

export const proofEngineeringAndVerifiedSystemsTopic: Topic = {
  id: 'proof-engineering-verified-systems',
  number: '7.2',
  title: 'Proof Engineering, Production Systems & Staff Decision ROI',
  summary:
    'Manage proof maintenance and brittle scripts, enforce CI axiom hygiene (sorry / Admitted), contrast Proof by Reflection (bv_decide) with SMT hammers, examine 2024–2026 production systems (AWS Cedar in Lean 4, Fiat-Crypto/HACL*, CompCert/seL4, neuro-symbolic LLM+Lean), and audit TCB boundaries.',
  status: 'ready',
  sections: [
    {
      id: 'proof-maintenance-axioms-reflection',
      number: '7.2.1',
      title: 'Proof Maintenance, Axiom Hygiene & Proof Reflection vs. SMT Hammers',
      depth: 'internals',
      summary:
        'Address the 5×–20× proof-engineering maintenance cost, audit sorry / Admitted and custom axioms via #print axioms, and compare Proof by Reflection (bv_decide LRAT certificates) against SMT hammers (lean-auto, Sledgehammer).',
      prerequisites: ['Topic 7.1 (Curry–Howard, Tactics, Termination & De Bruijn TCB)'],
      terms: [
        'Proof Rot',
        'Axiom Hygiene (sorryAx / Admitted)',
        'Proof by Reflection',
        'LRAT Certificate',
        'SMT Hammer (lean-auto / Sledgehammer)',
      ],
      slides: [
        {
          id: 'axiom-hygiene-and-proof-rot',
          title: 'Proof Engineering Reality: Maintenance Burden & Axiom Hygiene',
          subtitle: 'Why brittle tactical scripts break on refactors—and how a single hidden sorry or Admitted voids an entire verification suite',
          tag: 'Advanced Concepts · Proof Hygiene',
          fragments: 0,
          takeaway:
            'Robust proof engineering avoids brittle positional tactics (cases h; apply ...) in favor of simp lemmas and structural automation—and gates CI on #print axioms so zero sorryAx / Admitted holes leak.',
          visual: (
            <StateTrace
              title="CI Axiom & Proof-Health Audit Trace (Lean 4 #print axioms / Rocq Print Assumptions)"
              columns={['Proof Artifact', 'Kernel Dependency Check', 'CI Verdict']}
              steps={[
                {
                  label: '1. Brittle Tactic Script ("Proof Rot")',
                  summary: 'Adding 1 constructor field breaks 40 manual cases/exact steps across downstream modules.',
                  status: 'normal',
                  state: {
                    'Failure Mode': 'Maintainer fatigue & stalled code refactors',
                    'Mitigation': 'Named hypotheses, @[simp] lemmas, Aesop/omega',
                  },
                },
                {
                  label: '2. Hidden sorry / Admitted in Helper',
                  summary: 'lemma aux ends in sorry; top-level theorem safe looks clean but silently inherits sorryAx!',
                  status: 'fault',
                  state: {
                    '#print axioms safe': '[propext, Classical.choice, sorryAx]',
                    'CI Gate': 'FAIL! Any proof depending on sorryAx is void',
                  },
                },
                {
                  label: '3. Unverified axiom Over-Specification',
                  summary: 'Declaring axiom fast_mul : ∀ x y, x * y = 0 introduces logical inconsistency (0 = 1).',
                  status: 'fault',
                  state: {
                    '#print axioms safe': '[..., fast_mul]',
                    'CI Gate': 'FAIL! Custom axioms outside standard whitelist',
                  },
                },
                {
                  label: '4. Clean Verified Build (lean4checker)',
                  summary: 'All axioms belong strictly to Lean’s standard constructive/classical core.',
                  status: 'ok',
                  state: {
                    '#print axioms safe': '[propext, Classical.choice, Quot.sound]',
                    'CI Gate': 'PASS ✓ (Verified by independent kernel)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Shipping a formal proof is only half the battle; keeping it green across product changes is where real
                teams stumble. <strong>Proof rot</strong> sets in when scripts rely on positional, fragile tactic chains
                such as unnamed <code>cases</code> splits or numbered hypothesis selectors: adding a single field to a
                record type can shatter dozens of downstream proofs overnight. Disciplined teams treat proofs like
                production code—naming hypotheses explicitly, curating small reusable <code>@[simp]</code> lemmas, and
                delegating routine algebra to <code>omega</code> or <code>Aesop</code> so proofs survive refactors.
              </p>
              <p>
                Even more critical is <strong>axiom hygiene</strong>, the very first thing a Staff security reviewer
                checks in any Lean 4 or Rocq repository. A 50,000-line verification suite with a single forgotten{' '}
                <code>sorry</code> (Lean) or <code>Admitted</code> (Rocq) hidden in a helper module—or one sloppy custom{' '}
                <code>axiom</code> that contradicts arithmetic—proves <em>nothing at all</em>. Because{' '}
                <code>sorry</code> elaborates to the axiom <code>sorryAx : ∀ α, α</code>, it silently taints every
                top-level theorem that depends on it transitively.
              </p>
              <p>
                That is why serious projects enforce an automated CI gate running <code>#print axioms</code> (or Rocq&rsquo;s{' '}
                <code>Print Assumptions</code>) plus an independent checker like <code>lean4checker</code>, rejecting
                any build that pulls in anything outside the standard core (<code>propext</code>,{' '}
                <code>Classical.choice</code>, <code>Quot.sound</code>).
              </p>
            </>
          ),
          terms: ['Proof Rot', 'Axiom Hygiene (sorryAx / Admitted)'],
        },
        {
          id: 'reflection-vs-smt-hammers',
          title: 'Proof by Reflection (bv_decide) vs. SMT Hammers (lean-auto, Sledgehammer)',
          subtitle: 'Harnessing C++ SAT/SMT speed inside Lean 4 and Isabelle without adding 100k lines of solver code to the TCB',
          tag: 'Deep Trade-Offs · Scaling Automation',
          fragments: 2,
          takeaway:
            'Proof by Reflection runs a verified checker (or LRAT certificate verifier) inside the kernel, whereas SMT Hammers query external ATP/SMT solvers and reconstruct kernel-checked proofs—both preserve the tiny TCB.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Proof by Reflection &amp; bv_decide (LRAT)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Instead of building a huge tactic proof term per arithmetic/SAT step, <strong>reflection</strong>{' '}
                    reifies syntax into an AST and runs a <em>kernel-verified decision function</em> (e.g.,{' '}
                    <code>ring</code>, <code>decide</code>). In <strong>Lean 4.12+</strong>,{' '}
                    <code>bv_decide</code> calls external C++ <strong>CaDiCaL</strong> on bitvector goals, receives an{' '}
                    <strong>LRAT</strong> UNSAT certificate, and replays it through a verified Lean LRAT checker—solving
                    64-bit bit-twiddling identities in milliseconds with <strong>zero solver trust</strong>!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. SMT Hammers (Sledgehammer, lean-auto, CoqHammer)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    When goals mix quantified lemmas across large math/system libraries, <strong>hammers</strong> select
                    relevant premises, query Z3 / CVC5 / Vampire / E, and use the solver&rsquo;s unsat core to
                    reconstruct a valid native proof inside the ITP kernel (<code>metis</code>, <code>duper</code>,{' '}
                    <code>smt</code>). If reconstruction fails, the theorem is rejected—no unverified solver trust!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In pure SMT-based program verifiers—such as Boogie, Dafny, or Verus, where Z3 checks verification
                conditions directly—the SMT solver itself sits inside the Trusted Computing Base. If Z3 has a soundness
                bug, it can silently mark a broken program as verified. Proof assistants refuse to pay that trust cost,
                yet they still want C++ SAT and SMT speed. Two complementary techniques deliver both.
              </p>
              <p>
                <strong>Proof by reflection</strong> works by converting a logical goal into a compact data structure
                (reification) and evaluating a kernel-verified checker over it. Rather than generating millions of
                individual rewrite steps for a 64-bit bitmask identity, Lean 4&rsquo;s <code>bv_decide</code> bit-blasts
                the goal to CNF, invokes the fast C++ SAT solver <strong>CaDiCaL</strong> to find an unsatisfiability
                proof, and then runs a verified Lean checker over the returned <strong>LRAT certificate</strong>. A bug
                in CaDiCaL simply produces an invalid certificate that the kernel rejects.
              </p>
              <p>
                <strong>SMT hammers</strong> (<code>Sledgehammer</code> in Isabelle, <code>lean-auto</code> in Lean 4,{' '}
                <code>CoqHammer</code> in Rocq) shine when proofs span large libraries of quantified lemmas. They ask
                external solvers like Z3, CVC5, or Vampire which lemmas suffice, then reconstruct an explicit native
                proof inside the kernel—so the external solver stays strictly an untrusted oracle.
              </p>
            </>
          ),
          terms: ['Proof by Reflection', 'LRAT Certificate', 'SMT Hammer (lean-auto / Sledgehammer)'],
          references: [
            {
              label: 'Sledgehammer: Judgement Day',
              authors: 'Sascha Böhme, Tobias Nipkow',
              venue: 'IJCAR (LNCS 6173)',
              year: 2010,
            },
            {
              label: 'Verified Bit-Blasting with CaDiCaL & LRAT in Lean 4 (bv_decide)',
              authors: 'Henrik Böving, Tobias Grosser, et al.',
              venue: 'Lean 4 Standard Library / FMCAD',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-reflection-and-axioms',
          title: 'Diagnostic Check: Proof Reflection vs. Trusted Oracles & Axiom Hygiene',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Certificate-checked reflection (bv_decide + LRAT) and proof-reconstructing hammers keep external SAT/SMT solvers outside the TCB, while #print axioms catches transitive sorryAx holes.',
          visual: (
            <CheckQuestion
              scenario="A team replaces a slow manual induction in Lean 4 with bv_decide, which invokes external C++ CaDiCaL to verify a 64-bit cryptographic bitmask theorem. A security auditor asks whether a hypothetical bug in CaDiCaL could silently certify an invalid theorem."
              prompt="What is the auditor’s accurate assessment of bv_decide’s Trusted Computing Base (TCB)?"
              options={[
                {
                  id: 'a',
                  label: 'CaDiCaL is outside the TCB: it must emit an LRAT proof certificate that a verified Lean checker validates inside the kernel—a CaDiCaL bug fails certificate checking rather than certifying a falsehood',
                  detail: 'Only the Lean kernel and the proven-sound LRAT reflection theorem sit inside the TCB.',
                },
                {
                  id: 'b',
                  label: 'Yes: any C++ SAT solver invoked by a tactic automatically becomes part of the Lean kernel TCB',
                  detail: 'Unlike oracle-trusting SMT verifiers, bv_decide requires an explicit LRAT certificate checked by the kernel.',
                },
                {
                  id: 'c',
                  label: 'No, because Lean 4 compiles CaDiCaL into a sorryAx axiom that guarantees safety',
                  detail: 'sorryAx indicates an unproven hole and must never appear in a verified theorem.',
                },
                {
                  id: 'd',
                  label: 'Only if #print axioms prints Classical.choice',
                  detail: 'Classical.choice is a standard mathematical axiom in Lean, unrelated to CaDiCaL.',
                },
              ]}
              correctId="a"
              explanation="Proof by reflection with certificates separates search from verification: CaDiCaL (hundreds of thousands of lines of C++) searches for an UNSAT proof and outputs an LRAT trace. Lean's kernel executes a small, verified LRAT checker over that trace—so if CaDiCaL ever has a bug, the invalid trace is rejected by the kernel."
            />
          ),
          notes: (
            <>
              <p>
                Notice how decisively certificate checking answers skeptical security auditors. Unlike an oracle-trusting
                pipeline where a 200,000-line C++ SAT solver must be assumed bug-free, <code>bv_decide</code> treats
                CaDiCaL as completely untrusted: it only accepts an answer once a compact, verified LRAT checker confirms
                every resolution step inside Lean&rsquo;s kernel.
              </p>
              <p>
                As a bonus tip when reading audit output, do not confuse standard mathematical axioms like{' '}
                <code>Classical.choice</code> with verification holes like <code>sorryAx</code>. Classical axioms are
                expected in most Lean 4 math and systems proofs; <code>sorryAx</code> is the red flag that must never
                reach production.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-cedar-fiat-compcert-llm',
      number: '7.2.2',
      title: '2024–2026 SOTA: AWS Cedar in Lean 4, Fiat-Crypto/HACL*, CompCert/seL4 & LLM+Lean',
      depth: 'sota',
      summary:
        'Study landmark production systems verified in proof assistants: AWS Cedar verified in Lean 4 (OOPSLA 2024), Fiat-Crypto and HACL* shipping in BoringSSL/Firefox/Linux, CompCert & seL4, and 2024–2026 neuro-symbolic LLM + Lean 4 proof synthesis.',
      prerequisites: ['Section 7.2.1 (Proof Reflection, Hammers & Axiom Hygiene)'],
      terms: [
        'AWS Cedar (Lean 4)',
        'Fiat-Crypto',
        'HACL* / EverCrypt',
        'CompCert',
        'seL4 Microkernel',
        'Neuro-Symbolic Proof Synthesis',
      ],
      slides: [
        {
          id: 'aws-cedar-fiat-compcert-sel4',
          title: 'Production Proof Assistants: AWS Cedar, Fiat-Crypto, HACL*, CompCert & seL4',
          subtitle: 'Verified code running inside billions of browsers, Linux kernels, cloud authorization engines, and aerospace systems',
          tag: 'State of the Art (2024–2026)',
          fragments: 2,
          takeaway:
            'Proof assistants ship real production code: AWS verified Cedar’s authorization engine in Lean 4 (OOPSLA 2024), while Fiat-Crypto and HACL* generate constant-time crypto running in Chrome, Firefox, Go, and Linux.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="AWS Cedar (OOPSLA 2024): Lean 4 Specification Proving Explicit-Deny Authorization Soundness"
                filename="cedar_authz.lean"
                language="rust"
                code={CEDAR_LEAN_CODE}
                steps={[
                  {
                    title: 'Executable Reference Semantics in Lean 4',
                    lines: [2, 3, 4, 5],
                    tag: 'Lean 4 Spec',
                    explanation:
                      'AWS wrote Cedar’s formal semantics directly as executable Lean 4 functions—then ran millions of differential property tests comparing Rust production code against compiled Lean 4!',
                  },
                  {
                    title: 'Machine-Checked Authorization Theorem',
                    lines: [8, 9, 10, 11, 12],
                    tag: 'Kernel Proof',
                    explanation:
                      'The Lean 4 kernel proves key invariants (explicit forbid overrides permit, schema validation soundness) for all possible policies and requests—complementing SMT policy analysis.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Verified Crypto in Billions of Devices: Fiat-Crypto &amp; HACL*</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Fiat-Crypto</strong> (MIT / Google, IEEE S&amp;P 2019) synthesizes verified finite-field
                      arithmetic in Rocq/Coq and extracts C/Go/Rust shipped inside <strong>BoringSSL</strong> (Chrome,
                      Cloudflare), Go stdlib, and the Linux kernel. <strong>HACL*</strong> / <strong>EverCrypt</strong>{' '}
                      (INRIA / Microsoft, CCS 2017) proves functional correctness, memory safety, and constant-time
                      side-channel freedom in F*—powering <strong>Firefox NSS</strong> and Linux WireGuard/crypto.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Verified Toolchains &amp; OS Kernels: CompCert &amp; seL4</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>CompCert</strong> (Leroy, CACM 2009) is a Rocq-verified optimizing C compiler proving
                      semantic preservation from C source to assembly (used in Airbus/nuclear safety-critical code).{' '}
                      <strong>seL4</strong> (Klein et al., SOSP 2009) proved functional correctness and
                      confidentiality/integrity of an OS microkernel in Isabelle/HOL down to ARM/RISC-V binaries.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Interactive theorem proving is no longer confined to university seminars; you almost certainly executed
                formally verified code today when opening a browser tab or calling a cloud API. <strong>Fiat-Crypto</strong>{' '}
                uses Rocq to prove large-integer modular arithmetic correct once and then synthesizes fast C, Go, and
                Rust routines shipped inside BoringSSL, Go&rsquo;s standard library, and the Linux kernel.{' '}
                <strong>HACL*</strong> and <strong>EverCrypt</strong> go a step further in F*, proving memory safety and
                constant-time execution (preventing secret-dependent timing leaks) for cryptographic primitives running in
                Firefox NSS and WireGuard.
              </p>
              <p>
                At the systems infrastructure layer, <strong>CompCert</strong> eliminated miscompilation bugs from a
                realistic optimizing C compiler by proving semantic preservation in Rocq, while <strong>seL4</strong>{' '}
                proved functional correctness and isolation properties of an OS microkernel in Isabelle/HOL all the way
                to compiled ARM and RISC-V machine code.
              </p>
              <p>
                The newest landmark is <strong>AWS Cedar</strong> (OOPSLA 2024). AWS chose <strong>Lean 4</strong>{' '}
                because it is simultaneously a theorem prover <em>and</em> a fast compiled language—enabling{' '}
                <strong>Verification-Guided Development</strong> where the Lean specification proves core security
                invariants like <code>forbid_overrides_permit</code> while acting as a differentially fuzzed test oracle
                against the production Rust authorization engine.
              </p>
            </>
          ),
          terms: ['AWS Cedar (Lean 4)', 'Fiat-Crypto', 'HACL* / EverCrypt', 'CompCert', 'seL4 Microkernel'],
          references: [
            {
              label: 'Cedar: A New Language for Expressive, Fast, Safe, and Analyzable Authorization',
              authors: 'Joseph W. Cutler, Craig Disselkoen, Aaron Eline, Shaobo He, Kyle Headley, Michael Hicks, Kesha Hietala, John Kastner, Anwar Mamat, Darin McAdams, Matt McCutchen, Neha Rungta, Emina Torlak, Andrew Wells',
              venue: 'ACM OOPSLA',
              year: 2024,
            },
            {
              label: 'Simple High-Level Code for Cryptographic Arithmetic — With Proofs, Without Compromises (Fiat-Crypto)',
              authors: 'Andres Erbsen, Jade Philipoom, Jason Gross, Robert Sloan, Adam Chlipala',
              venue: 'IEEE Symposium on Security and Privacy (S&P)',
              year: 2019,
            },
            {
              label: 'HACL*: A Verified Modern Cryptographic Library',
              authors: 'Jean-Karim Zinzindohoué, Karthikeyan Bhargavan, Jonathan Protzenko, Benjamin Beurdouche',
              venue: 'ACM CCS',
              year: 2017,
            },
            {
              label: 'Formal Verification of a Realistic Compiler (CompCert)',
              authors: 'Xavier Leroy',
              venue: 'Communications of the ACM',
              year: 2009,
            },
            {
              label: 'seL4: Formal Verification of an OS Kernel',
              authors: 'Gerwin Klein, Kevin Elphinstone, Gernot Heiser, June Andronick, et al.',
              venue: 'ACM SOSP',
              year: 2009,
            },
          ],
        },
        {
          id: 'neuro-symbolic-llm-lean4',
          title: '2024–2026 SOTA: Neuro-Symbolic LLM + Lean 4 Proof Synthesis',
          subtitle: 'Combining Large Language Model intuition with kernel-enforced zero-hallucination verification',
          tag: 'State of the Art (2024–2026) · AI + Formal',
          fragments: 2,
          takeaway:
            'LLMs hallucinate when generating unverified prose or code—but paired with Lean 4’s kernel (e.g., AlphaProof, DeepSeek-Prover, Pantograph), every generated proof is deterministically checked and repaired until QED.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NeuroSymbolicLeanSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Lean 4 Became the AI Proof Standard</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unlike natural-language math or unverified code generation, Lean 4 provides an{' '}
                      <strong>exact machine reward signal</strong>: at every tactic step, the kernel reports precise
                      remaining subgoals and rejects any invalid deduction. Systems like{' '}
                      <strong>AlphaProof</strong> (IMO 2024 silver-medal performance) and{' '}
                      <strong>DeepSeek-Prover</strong> use reinforcement learning + tree search directly against Lean 4!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Autoformalization Caveat: Specs Still Need Humans</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An LLM can safely synthesize a <em>proof</em> because the Lean kernel catches every wrong proof.
                      However, the kernel <strong>cannot</strong> check if the <em>theorem statement itself</em> matches
                      human intent (a vacuous spec is trivial to prove!). Reviewing specs and auditing{' '}
                      <code>#print axioms</code> remains a core Staff engineer responsibility.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Large language models have a famous weakness: left unchecked, they hallucinate plausible-sounding steps
                that collapse under scrutiny. In informal math or ordinary software engineering, catching those subtle
                errors requires painstaking human review or incomplete test suites. Pairing an LLM with Lean 4 flips
                that dynamic completely—turning the De Bruijn kernel into a flawless, tireless referee that gives exact
                step-by-step reward feedback at every tactic call.
              </p>
              <p>
                That exact feedback loop explains why systems like <strong>AlphaProof</strong> (achieving IMO 2024
                silver-medal performance) and <strong>DeepSeek-Prover</strong> standardized on Lean 4 paired with fast
                interaction harnesses like Pantograph. Models explore candidate tactic branches with tree search and
                reinforcement learning; invalid steps are pruned instantly, and any finished script that passes the
                ~10k-LOC kernel with zero <code>sorryAx</code> is mathematically sound—zero hallucinated proofs escape.
              </p>
              <p>
                Keep one vital boundary sharp as a reviewer: <strong>proof synthesis</strong> can safely be delegated
                to untrusted AI, but <strong>specification accuracy</strong> cannot. The kernel verifies that the proof
                matches the theorem statement, never that the theorem statement matches your real-world security intent.
              </p>
            </>
          ),
          terms: ['Neuro-Symbolic Proof Synthesis'],
        },
      ],
    },
    {
      id: 'staff-roi-tcb-extraction-lab',
      number: '7.2.3',
      title: 'ITP vs. SMT vs. Model Checking ROI, TCB Audits & Interactive Lab',
      depth: 'sota',
      summary:
        'Decide when to choose Interactive Theorem Proving over SMT or Model Checking, audit extraction/FFI TCB boundaries for verified crypto and parsers, and explore Curry–Howard, termination, LRAT reflection, and axiom hygiene in CurryHowardDependentTypeLab.',
      prerequisites: ['Section 7.1.1–7.2.2 (Dependent Types, Reflection, Cedar, Fiat-Crypto & Neuro-Symbolic)'],
      terms: ['Verification ROI Matrix', 'FFI & Extraction TCB Boundary', 'Predict-Observe-Explain (POE)'],
      slides: [
        {
          id: 'itp-smt-mc-roi-and-tcb-audit',
          title: 'Staff Decision Framework: Choosing ITP vs. SMT vs. Model Checking & Auditing TCBs',
          subtitle: 'Matching engineering budget to assurance level—and checking every seam where extracted C/Rust meets the real world',
          tag: 'Production Applications · ROI & TCB Audits',
          fragments: 2,
          takeaway:
            'Pay the 5×–15× ITP proof investment only for high-leverage, slow-changing kernels (crypto primitives, authz engines, compilers, microkernels); use SMT/Model Checking elsewhere, and audit every FFI/compiler seam.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Typical Engineering Proof-to-Code Ratio & Assurance Scope Across Formal Methods"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'TLA+ / Stateright (Protocol Design)',
                    sublabel: '0.2×–1× spec lines; catches concurrency/distributed races fast',
                    value: 15,
                    displayValue: 'Lowest Effort · Finite/Bounded',
                    tone: 'teal',
                  },
                  {
                    label: 'Z3 SMT / Verus (Policy & Systems)',
                    sublabel: '1×–4× annotation lines; automated bitvector, array & linear checks',
                    value: 40,
                    displayValue: 'Medium Effort · SMT TCB',
                    tone: 'ok',
                  },
                  {
                    label: 'Lean 4 (Cedar / bv_decide)',
                    sublabel: '3×–8× lines; executable specs + reflection + tiny ~10k kernel',
                    value: 70,
                    displayValue: 'High Assurance · Tiny TCB',
                    tone: 'accent',
                  },
                  {
                    label: 'Rocq / Isabelle (CompCert / seL4)',
                    sublabel: '8×–20× lines; full binary/compiler/crypto extraction proofs',
                    value: 95,
                    displayValue: 'Max Assurance · 10–20× Cost',
                    tone: 'warn',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Auditing the Extraction &amp; FFI TCB Boundary</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When extracting verified crypto (Fiat-Crypto) or parsers into Rust/C, audit four seams:
                      (1) <strong>Axiom gate</strong> (zero <code>sorryAx</code>/<code>Admitted</code>), (2){' '}
                      <strong>Hardware/ABI assumptions</strong> (endianness, constant-time instructions not eliminated by
                      LLVM), (3) <strong>FFI marshaling glue</strong> (length/null checks before passing slices into
                      verified C), and (4) <strong>Spec fidelity</strong> via differential fuzzing.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. When NOT to Use an ITP</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Never reach for Lean 4 or Rocq on rapidly churning business CRUD logic, distributed timeout tuning
                      (use <strong>TLA+ / Stateright</strong>), or stateless JSON firewall/IAM policy diffing (use{' '}
                      <strong>Z3 / Zelkova</strong>). Save ITPs for compact, catastrophic-blast-radius primitives!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every formal method sits on a clear cost-versus-assurance curve. Protocol model checkers such as{' '}
                <strong>TLA+</strong> and <strong>Stateright</strong> explore concurrent message interleavings across
                bounded clusters at very low specification cost, making them ideal for catching distributed consensus
                and lease bugs early. Automated SMT verifiers such as <strong>Z3</strong> (used in IAM policy diffing
                like AWS Zelkova) and <strong>Verus</strong> sit in the middle: fast, automatic, and affordable for
                policies and systems code, though you trust the SMT solver inside the TCB.
              </p>
              <p>
                Interactive theorem provers earn their 5×–20× proof-to-code budget only on compact, slow-changing cores
                with catastrophic blast radius: elliptic-curve arithmetic, authorization evaluators, optimizing
                compilers, and OS microkernels. Best-in-class teams combine tools pragmatically—writing executable Lean
                4 specs to prove deep invariants while running differential fuzzers against production Rust, and
                reserving TLA+ for distributed protocols.
              </p>
              <p>
                Whenever extracted verified C or Rust joins an unverified host application, inspect the seams
                ruthlessly: confirm zero forbidden axioms, check that compiler optimizations did not break constant-time
                guarantees, and validate every length and null check across the FFI marshaling boundary.
              </p>
            </>
          ),
          terms: ['Verification ROI Matrix', 'FFI & Extraction TCB Boundary'],
        },
        {
          id: 'interactive-lab-curry-howard',
          title: 'Interactive Lab: Curry–Howard, Termination, LRAT Reflection & Axiom Hygiene',
          subtitle:
            'Predict-Observe-Explain (POE) across 4 kernel verification workflows: Π/Σ type checking, Vec vs. infinite-loop rejection, CaDiCaL LRAT reflection, and CI #print axioms audits',
          tag: 'State of the Art (SOTA) · Interactive Lab',
          fragments: 0,
          takeaway:
            'A tiny De Bruijn kernel makes theorem proving modular: untrusted tactics, SAT solvers, and LLMs can generate proofs at scale while kernel type-checking, totality, and axiom hygiene guarantee soundness.',
          visual: <CurryHowardDependentTypeLab />,
          notes: (
            <>
              <p>
                Use this interactive lab to turn the core invariants of Chapter 7 into concrete muscle memory. Before
                stepping through each workflow, lock in a prediction first—seeing where your intuition disagrees with
                the kernel is the fastest way to internalize how dependent type checkers actually behave.
              </p>
              <ol>
                <li>
                  <strong>Curry–Howard Π/Σ:</strong> Watch the tiny kernel accept a well-typed dependent lambda and
                  reject a mismatched return type, proving tactics carry zero trust.
                </li>
                <li>
                  <strong>Vec &amp; Termination:</strong> Compare structural recursion on <code>Vec α n</code> against an
                  infinite loop trying to inhabit <code>False</code>.
                </li>
                <li>
                  <strong>TCB &amp; LRAT Reflection:</strong> Trace how <code>bv_decide</code> keeps CaDiCaL and LLMs
                  strictly outside the TCB through verified LRAT replay.
                </li>
                <li>
                  <strong>Axiom Hygiene:</strong> Catch a hidden transitive <code>sorryAx</code> using{' '}
                  <code>#print axioms</code> in CI.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-final-itp-synthesis',
          title: 'Diagnostic Check: Selecting ITP vs. SMT vs. Model Checking & Auditing TCBs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.3',
          fragments: 0,
          takeaway:
            'Reserve ITPs (Lean 4 / Rocq) for compact, high-assurance algebraic, compiler, or authorization cores; audit both #print axioms and the FFI/extraction boundary.',
          visual: (
            <CheckQuestion
              scenario="A Principal Security Architect must verify three systems: (1) a new 1,200-line elliptic-curve finite-field arithmetic library written for TLS handshakes, (2) a distributed consensus lease protocol across 5 nodes, and (3) daily customer IAM JSON firewall rules."
              prompt="Which verification architecture assigns each system to the right formal engine and properly guards the TCB?"
              options={[
                {
                  id: 'a',
                  label: 'Verify the 1,200-line finite-field arithmetic in Rocq/Lean 4 (Fiat-Crypto style extraction + #print axioms + FFI bounds audit), check the 5-node lease protocol in TLA+/Stateright, and diff IAM rules with Z3 SMT',
                  detail: 'Non-linear modular arithmetic needs ITP induction; protocol concurrency fits TLA+/Stateright; stateless policy diffing fits Z3 SMT.',
                },
                {
                  id: 'b',
                  label: 'Verify all three systems exclusively in Alloy with scope 4',
                  detail: 'Alloy scope 4 cannot handle 256-bit modular cryptography or arbitrary JSON IAM strings.',
                },
                {
                  id: 'c',
                  label: 'Ask Z3 alone to prove 256-bit elliptic-curve correctness automatically without induction, and use Lean 4 with sorry for the lease protocol',
                  detail: 'Z3 times out on non-linear 256-bit modular field proofs, and sorry voids any Lean theorem.',
                },
                {
                  id: 'd',
                  label: 'Write 15,000 lines of Rocq proofs for daily IAM policy edits so every policy change waits days for manual proof maintenance',
                  detail: 'Zelkova-style SMT solves IAM policy equivalence in milliseconds automatically.',
                },
              ]}
              correctId="a"
              explanation="This matches each formal method to its mathematical sweet spot: finite-field cryptographic arithmetic requires non-linear algebraic induction and constant-time extraction (Fiat-Crypto / HACL* in Rocq/F*/Lean 4, guarded by #print axioms and FFI checks); distributed lease protocols fit temporal state-space exploration (TLA+ / Stateright); and stateless IAM policy diffs run automatically in Z3 SMT."
            />
          ),
          notes: (
            <>
              <p>
                Strong formal methods architecture is never about picking one favorite tool and forcing every problem
                through it. Finite-field elliptic-curve arithmetic is small, slow-changing, and relies on non-linear
                modular algebra where SMT stalls—making it the textbook ROI win for Rocq or Lean 4 paired with{' '}
                <code>#print axioms</code> CI checks and FFI seam audits. Meanwhile, distributed lease races belong to
                TLA+ or Stateright, and daily stateless IAM policy diffs belong to fast, automated Z3 SMT.
              </p>
              <p>
                Congratulations on completing Chapter 7! You now understand dependent types, the De Bruijn TCB, proof
                reflection, neuro-symbolic proving, and how to match formal tools to real engineering budgets.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
