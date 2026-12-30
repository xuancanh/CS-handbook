import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function BlpVsBibaLatticeSvg() {
  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dual lattice comparison of Bell-LaPadula confidentiality model (no read up, no write down) and Biba integrity model (no read down, no write up)"
    >
      <defs>
        <marker id="mac-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mac-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="mac-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left Panel: Bell-LaPadula */}
      <rect x="12" y="10" width="400" height="290" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="212" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Bell-LaPadula (BLP): Confidentiality Lattice
      </text>
      <text x="212" y="51" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Information flows ONLY UPWARD (Low -&gt; High)
      </text>

      <rect x="122" y="66" width="180" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="212" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Top Secret (High)
      </text>

      <rect x="122" y="138" width="180" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="212" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Subject S (Secret)
      </text>
      <text x="212" y="170" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--accent)">
        Active Process Level
      </text>

      <rect x="122" y="216" width="180" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="212" y="238" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unclassified (Low)
      </text>

      {/* BLP Allowed arrows */}
      <line x1="150" y1="216" x2="150" y2="180" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#mac-arr-ok)" />
      <text x="84" y="200" textAnchor="middle" fontSize="8.0" fontWeight="650" fill="var(--ok)">
        Read Down OK
      </text>
      <line x1="150" y1="138" x2="150" y2="104" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#mac-arr-ok)" />
      <text x="84" y="123" textAnchor="middle" fontSize="8.0" fontWeight="650" fill="var(--ok)">
        Write Up OK
      </text>

      {/* BLP Blocked arrows */}
      <line x1="274" y1="102" x2="274" y2="136" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#mac-arr-danger)" />
      <text x="342" y="123" textAnchor="middle" fontSize="8.0" fontWeight="650" fill="var(--danger)">
        No Read Up (ss)
      </text>
      <line x1="274" y1="178" x2="274" y2="214" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#mac-arr-danger)" />
      <text x="342" y="200" textAnchor="middle" fontSize="8.0" fontWeight="650" fill="var(--danger)">
        No Write Down (*)
      </text>

      <rect x="28" y="264" width="368" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="212" y="280" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Read: L(S) &gt;= L(O) | Write (*): L(S) &lt;= L(O)
      </text>

      {/* Right Panel: Biba */}
      <rect x="428" y="10" width="400" height="290" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="628" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Biba Integrity Model: Dual Lattice
      </text>
      <text x="628" y="51" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Data integrity flows ONLY DOWNWARD (High -&gt; Low)
      </text>

      <rect x="538" y="66" width="180" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="628" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Kernel / Signed (High)
      </text>

      <rect x="538" y="138" width="180" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="628" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Subject S (App)
      </text>
      <text x="628" y="170" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--accent)">
        Trusted Integrity Level
      </text>

      <rect x="538" y="216" width="180" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="628" y="238" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Untrusted Net (Low)
      </text>

      {/* Biba Allowed arrows */}
      <line x1="566" y1="102" x2="566" y2="136" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#mac-arr-ok)" />
      <text x="498" y="123" textAnchor="middle" fontSize="8.0" fontWeight="650" fill="var(--ok)">
        Read Up OK
      </text>
      <line x1="566" y1="178" x2="566" y2="214" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#mac-arr-ok)" />
      <text x="498" y="200" textAnchor="middle" fontSize="8.0" fontWeight="650" fill="var(--ok)">
        Write Down OK
      </text>

      {/* Biba Blocked arrows */}
      <line x1="690" y1="216" x2="690" y2="180" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#mac-arr-danger)" />
      <text x="758" y="200" textAnchor="middle" fontSize="8.0" fontWeight="650" fill="var(--danger)">
        No Read Down
      </text>
      <line x1="690" y1="138" x2="690" y2="104" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#mac-arr-danger)" />
      <text x="758" y="123" textAnchor="middle" fontSize="8.0" fontWeight="650" fill="var(--danger)">
        No Write Up
      </text>

      <rect x="444" y="264" width="368" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="628" y="280" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Read: I(S) &lt;= I(O) | Write: I(S) &gt;= I(O)
      </text>
    </svg>
  );
}

export const formalModelsAndUndecidabilityTopic: Topic = {
  id: 'formal-models-and-undecidability',
  number: '4.1',
  title: 'Formal Security Models: DAC Limits, HRU Undecidability, BLP, Biba & Clark–Wilson',
  summary:
    'Understand why Discretionary Access Control (DAC) and RBAC fail against confused-deputy exfiltration, prove why general Access Matrix safety is undecidable (HRU), and derive Bell–LaPadula, Biba, and Clark–Wilson invariants.',
  status: 'ready',
  sections: [
    {
      id: 'dac-hru-blp-biba-clark-wilson',
      number: '4.1.1',
      title: 'From DAC Failure to HRU Undecidability, BLP/Biba Lattices & Clark–Wilson',
      depth: 'concept',
      summary:
        'Contrast discretionary ownership with mandatory security lattices and commercial transaction integrity invariants.',
      prerequisites: ['3.1.1', 'sec-01-threat-modeling (Confused Deputy)'],
      terms: [
        'Discretionary Access Control (DAC)',
        'Mandatory Access Control (MAC)',
        'Harrison–Ruzzo–Ullman (HRU) Theorem',
        'Bell–LaPadula (BLP) Model',
        'Biba Integrity Model',
        'Clark–Wilson Model',
      ],
      slides: [
        {
          id: 'why-dac-rbac-fail-exfiltration',
          title: 'Why DAC & RBAC Cannot Stop Confused-Deputy Exfiltration',
          subtitle: 'Ambient user identity lets a compromised reader abuse every permission the human holds',
          tag: '4.1 · Concept · DAC Limits',
          fragments: 1,
          takeaway:
            'Under Discretionary Access Control (DAC) and standard RBAC, any program running as user Alice inherits Alice’s full permissions—allowing a Trojan binary to copy private secrets to public locations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="Hand-Traceable DAC Failure: Tainted PDF Viewer Exfiltrating secret.key"
                  actors={[
                    { id: 'alice', label: 'User: alice', sublabel: 'uid=1000' },
                    { id: 'viewer', label: 'PDF Viewer', sublabel: 'Runs with uid=1000' },
                    { id: 'fs', label: 'POSIX Kernel', sublabel: 'DAC chmod check' },
                  ]}
                  steps={[
                    {
                      from: 'alice',
                      to: 'viewer',
                      label: '1. Launch viewer on untrusted_invoice.pdf',
                      detail: 'OS spawns viewer process inheriting uid=1000 and all of Alice’s Role-Based Access Control (RBAC) roles.',
                    },
                    {
                      from: 'viewer',
                      to: 'fs',
                      label: '2. Trojan payload calls open("~/.ssh/id_ed25519")',
                      detail: 'File is chmod 0600 owned by uid=1000. Kernel DAC sees uid=1000 == owner and grants read.',
                      kind: 'fault',
                    },
                    {
                      from: 'viewer',
                      to: 'fs',
                      label: '3. Payload writes copy to /tmp/public_drop (chmod 0644)',
                      detail: 'DAC lets owner Alice create world-readable files or transfer ownership/ACLs at her discretion.',
                      kind: 'fault',
                    },
                    {
                      from: 'fs',
                      to: 'alice',
                      label: '4. Secret leaked without breaking any DAC rule!',
                      detail: 'Even RBAC fails if the process has both "read_keys" and "write_tmp" permissions simultaneously.',
                      kind: 'fault',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="DAC vs. Mandatory Access Control (MAC)">
                  In <strong>Discretionary Access Control (DAC)</strong>, resource owners decide who may access objects (e.g., POSIX <code>chmod</code> / ACLs). Because untrusted code runs with the invoking user&apos;s ambient authority, DAC cannot confine a malicious or confused deputy. <strong>Mandatory Access Control (MAC)</strong> enforces system-wide, non-bypassable policy rules attached by the kernel or security administrator that neither users nor compromised applications can relax.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle trap engineers fall into: Role-Based Access Control (RBAC) cleans up administration, but if a service or user session holds read access to sensitive data and write access to an external sink (network socket, shared bucket, or <code>/tmp</code>), a single parser bug or malicious dependency turns that process into an exfiltration conduit.
              </p>
              <p>
                To guarantee that secrets never cross a boundary regardless of application bugs, we need formal models that reason about <em>all reachable states</em> and <em>all permitted information flows</em>.
              </p>
            </>
          ),
        },
        {
          id: 'hru-safety-undecidability',
          title: 'Harrison–Ruzzo–Ullman (HRU, 1976): Why General Matrix Safety Is Undecidable',
          subtitle: 'You cannot build a universal static analyzer for arbitrary ACL-mutation rules',
          tag: '4.1 · Foundations · HRU Theorem',
          fragments: 1,
          takeaway:
            'HRU proves that deciding whether an arbitrary Access Matrix protection system can ever leak right r to an untrusted subject is undecidable by reduction from the Halting Problem.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="Proof Sketch: HRU Safety Undecidability (Harrison, Ruzzo & Ullman, 1976)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Define the HRU Protection System',
                      tex: '\\text{State } Q = (S, O, M), \\quad M[s, o] \\subseteq R, \\quad \\text{Commands } \\alpha(\\vec{x}): \\mathbf{if}\\; \\bigwedge c_i \\;\\mathbf{then}\\; op_1;\\dots;op_k',
                      note: 'Primitive operations include enter r into M[s,o], delete r, create/destroy subject or object.',
                    },
                    {
                      label: 'Safety Question',
                      tex: '\\text{Is } (Q_0, r) \\text{ safe?} \\iff \\nexists\\, Q_0 \\xrightarrow{*} Q_k \\text{ creating a cell } r \\in M[s, o] \\text{ without authorization}',
                      note: 'We ask whether any sequence of authorized matrix commands can ever leak right r.',
                    },
                    {
                      label: 'Turing Machine Tape Simulation',
                      tex: '\\text{Tape cell } i \\mapsto \\text{Subject/Object } s_i; \\quad \\text{Head state } q \\in M[s_i, s_i]; \\quad \\text{Create } s_{n+1} \\text{ to grow tape}',
                      note: 'Using HRU conditional commands with create-object/enter-right, an HRU matrix encodes an arbitrary Turing Machine configuration.',
                    },
                    {
                      label: 'Undecidability & Decidable Restrictions',
                      tex: '\\text{TM halts} \\iff r_{\\text{leak}} \\text{ entered into } M \\quad \\Longrightarrow \\quad \\text{General HRU Safety is Undecidable}',
                      note: 'Escapes: Mono-operational HRU (decidable), Take-Grant graphs O(V+E), Typed Access Matrix, or static MAC lattices.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="research" title="Why HRU Motivates Fixed MAC Lattices">
                  If arbitrary permission-granting policies cannot even be verified for safety at design time, auditors cannot prove an enterprise ACL graph won&apos;t accidentally escalate later. Restricting policies to a fixed partial order—a <strong>security lattice</strong>—or statically typed capability rules makes safety verification trivial and decidable.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In practice, HRU explains why large, organically mutated cloud IAM and Active Directory ACL environments resist formal proof: once principals can create objects, delegate roles, and mutate policies conditionally, reachability explodes.
              </p>
              <p>
                Decidable subsets avoid general Turing completeness—for example, <strong>Take-Grant</strong> systems run in linear graph time, <strong>AWS Cedar</strong> restricts policy expressiveness to remain SMT-verifiable, and <strong>Bell–LaPadula / Biba</strong> fix security labels onto a finite lattice.
              </p>
            </>
          ),
          references: [
            {
              label: 'Protection in Operating Systems',
              authors: 'M. A. Harrison, W. L. Ruzzo, J. D. Ullman',
              venue: 'Communications of the ACM (CACM), Vol. 19, No. 8',
              year: 1976,
            },
          ],
        },
        {
          id: 'bell-lapadula-and-biba-lattices',
          title: 'Bell–LaPadula (Confidentiality) vs. Biba (Integrity) Lattices',
          subtitle: 'Exact algebraic duality over security clearances and compartments (L, ⊑)',
          tag: '4.1 · Foundations · BLP & Biba',
          fragments: 1,
          takeaway:
            'Bell–LaPadula forbids reading up and writing down to protect confidentiality; Biba flips the inequality to forbid reading down and writing up to protect integrity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <BlpVsBibaLatticeSvg />
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Bell–LaPadula (BLP, 1973)</div>
                    <MathFormula
                      tex="L = (\text{Level} \times \mathcal{P}(\text{Compartments}),\; \sqsubseteq)"
                      display
                    />
                    <p style={{ fontSize: '0.8rem', margin: '0.35rem 0 0', color: 'var(--text-secondary)' }}>
                      <strong>Simple Security (No Read Up):</strong> <MathFormula tex="L(S) \sqsupseteq L(O)" />.<br />
                      <strong>*-Property (No Write Down):</strong> <MathFormula tex="L(S) \sqsubseteq L(O)" />.<br />
                      Dominance <MathFormula tex="(l_1, C_1) \sqsubseteq (l_2, C_2) \iff l_1 \le l_2 \land C_1 \subseteq C_2" />.
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Biba Integrity (1977)</div>
                    <MathFormula
                      tex="I(S) \sqsubseteq I(O) \text{ (read)}, \quad I(S) \sqsupseteq I(O) \text{ (write)}"
                      display
                    />
                    <p style={{ fontSize: '0.8rem', margin: '0.35rem 0 0', color: 'var(--text-secondary)' }}>
                      <strong>Simple Integrity (No Read Down):</strong> trusted subjects never consume untrusted inputs.<br />
                      <strong>*-Integrity (No Write Up):</strong> untrusted processes cannot corrupt high-integrity data (used in Windows <strong>MIC</strong>!).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the critical real-world subtlety in Bell–LaPadula: <strong>Tranquility</strong> (labels cannot arbitrarily change mid-execution, preventing label-downgrade laundering) and <strong>Trusted Subjects</strong> (explicitly audited components like an encrypting diode or sanitizing gateway that are exempted from the *-Property under strict review).
              </p>
              <p>
                Also note how <strong>BLP and Biba are orthogonal</strong>: a public, widely distributed kernel binary has <em>Low Confidentiality</em> (everyone can read it) yet <em>High Integrity</em> (only signed release pipelines may write it). Windows Mandatory Integrity Control (MIC) uses Biba&apos;s <em>no write up</em> to stop a Low-integrity browser renderer from injecting messages into a Medium/High-integrity desktop process.
              </p>
            </>
          ),
          references: [
            {
              label: 'Secure Computer System: Unified Exposition and Multics Interpretation',
              authors: 'D. E. Bell, L. J. LaPadula',
              venue: 'MITRE Technical Report MTR-2997',
              year: 1976,
            },
            {
              label: 'Integrity Considerations for Secure Computer Systems',
              authors: 'K. J. Biba',
              venue: 'MITRE Technical Report ESD-TR-76-372',
              year: 1977,
            },
          ],
        },
        {
          id: 'clark-wilson-commercial-integrity',
          title: 'Clark–Wilson (1987): Commercial Integrity & Transformation Procedures',
          subtitle: 'Bridging mathematical labels to well-formed business transactions and Separation of Duty',
          tag: '4.1 · Mechanism · Clark–Wilson',
          fragments: 1,
          takeaway:
            'Clark–Wilson models commercial integrity via Constrained Data Items (CDIs) modified exclusively through audited Transformation Procedures (TPs) with Separation of Duty.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Clark–Wilson Transaction Pipeline: Turning Untrusted Input into Verified Ledger State"
                  columns={['Component / Rule', 'Concrete State', 'Transition']}
                  steps={[
                    {
                      label: 'UDI Ingestion',
                      status: 'normal',
                      summary: 'Unconstrained Data Item (UDI) arrives from an untrusted user/API request before validation.',
                      state: {
                        'Data Item': 'UDI: raw_transfer_json ($500, acctA -> acctB)',
                        'Allowed Procedure': 'TP_ingest_filter() only',
                        'Ledger State (CDI)': 'Locked — direct write by user FORBIDDEN',
                      },
                    },
                    {
                      label: 'IVP Baseline',
                      status: 'ok',
                      summary: 'Integrity Verification Procedure (IVP) confirms all Constrained Data Items (CDIs) satisfy domain invariants.',
                      state: {
                        'Data Item': 'CDI: ledger_balances (Sum = $1,000,000)',
                        'Allowed Procedure': 'IVP_reconcile() -> PASS',
                        'Ledger State (CDI)': 'Valid invariant: debits == credits',
                      },
                    },
                    {
                      label: 'Well-Formed TP',
                      status: 'ok',
                      summary: 'A certified Transformation Procedure (TP) validates the UDI, enforces Separation of Duty (SoD), and atomically updates CDIs.',
                      state: {
                        'Data Item': 'CDI: acctA (-$500), acctB (+$500)',
                        'Allowed Procedure': 'TP_transfer(approver != requester)',
                        'Ledger State (CDI)': 'Invariant preserved + append-only audit log',
                      },
                    },
                    {
                      label: 'Direct Edit Blocked',
                      status: 'fault',
                      summary: 'Even an admin cannot edit CDI tables with a raw SQL editor bypassing certified TPs (Certification Rule C1–C5).',
                      state: {
                        'Data Item': 'CDI: ledger_balances',
                        'Allowed Procedure': 'Ad-hoc UPDATE attempted -> REJECTED',
                        'Ledger State (CDI)': 'Preserved by TP-only access triple (User, TP, CDI)',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Clark–Wilson in Modern Engineering">
                  Commercial engineering rarely labels every database row <code>Top Secret</code>; instead, it enforces <strong>Clark–Wilson triples</strong> <code>(Principal, Transformation Procedure, CDI)</code>: Kubernetes admission controllers + signed GitOps PRs (with 2-person approval Separation of Duty) are the sole <code>TP</code> allowed to mutate production cluster state (<code>CDI</code>), while unreviewed developer edits (<code>UDI</code>) are blocked.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Clark–Wilson (1987) filled a huge gap left by Bell–LaPadula and Biba: banks, hospitals, and SaaS platforms care about <strong>well-formed transactions</strong> (e.g., double-entry accounting invariants and multi-party approval) rather than military clearance hierarchies.
              </p>
              <p>
                Its two core mechanisms—<strong>Certification Rules</strong> (auditing that every <code>TP</code> preserves <code>CDI</code> invariants and writes an append-only log) and <strong>Enforcement Rules</strong> (binding users only to specific <code>(TP, CDI)</code> triples and enforcing Separation of Duty so the author of a PR cannot approve it)—map directly onto modern CI/CD and financial controls.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Comparison of Commercial and Military Computer Security Policies',
              authors: 'D. D. Clark, D. R. Wilson',
              venue: 'IEEE Symposium on Security and Privacy (S&P)',
              year: 1987,
            },
          ],
        },
        {
          id: 'check-sec-4-1',
          title: 'Retrieval Check · Section 4.1',
          tag: 'Check · Section 4.1',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A process holds clearance (Secret, {Payroll}) under strict Bell–LaPadula (no Trusted Subject exemption) and attempts two operations: (1) write to an object labeled (Secret, {Payroll, HR}), and (2) write to an object labeled (Confidential, {Payroll})."
              prompt="Which operations does the Bell–LaPadula *-Property permit?"
              options={[
                {
                  id: 'a',
                  label: 'Both (1) and (2) are permitted because both share {Payroll}',
                },
                {
                  id: 'b',
                  label: 'Only (1) is permitted; (2) is a write-down and is blocked',
                  detail: 'L(S) ⊑ L(O) holds for (Secret, {Payroll}) ⊑ (Secret, {Payroll, HR}), but fails for Confidential',
                },
                {
                  id: 'c',
                  label: 'Only (2) is permitted because Confidential is lower than Secret',
                },
                {
                  id: 'd',
                  label: 'Neither is permitted because the compartment sets are not identical',
                },
              ]}
              correctId="b"
              explanation="Under BLP's *-Property (no write down), a subject S may write to object O iff L(S) ⊑ L(O), meaning level(S) ≤ level(O) AND compartments(S) ⊆ compartments(O). For (1), Secret ≤ Secret and {Payroll} ⊆ {Payroll, HR}, so writing up to a stricter compartment is allowed. For (2), Secret > Confidential, so writing down is blocked to stop secret leakage."
            />
          ),
          notes: (
            <p>
              Verify both halves of lattice dominance: numeric/hierarchical level AND subset inclusion over the compartment set.
            </p>
          ),
        },
      ],
    },
  ],
};
