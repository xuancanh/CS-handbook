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
    'See why a compromised app running as Alice can still steal Alice’s files under DAC/RBAC, learn core MAC/IFC/lattice definitions on canvas, prove why general Access Matrix safety is undecidable (HRU), and derive Bell–LaPadula, Biba, and Clark–Wilson invariants.',
  status: 'ready',
  sections: [
    {
      id: 'dac-hru-blp-biba-clark-wilson',
      number: '4.1.1',
      title: 'From DAC Failure to HRU Undecidability, BLP/Biba Lattices & Clark–Wilson',
      depth: 'concept',
      summary:
        'Start from a concrete confused-deputy leak, define DAC, MAC, IFC, labels, and security lattices, then progress through HRU undecidability, BLP/Biba duality, and commercial transaction integrity.',
      prerequisites: ['3.1.1', 'sec-01-threat-modeling (Confused Deputy)'],
      terms: [
        'Discretionary Access Control (DAC)',
        'Mandatory Access Control (MAC)',
        'Information Flow Control (IFC)',
        'Security Lattice',
        'Label',
        'Harrison–Ruzzo–Ullman (HRU) Theorem',
        'Bell–LaPadula (BLP) Model',
        'Biba Integrity Model',
        'Clark–Wilson Model',
      ],
      slides: [
        {
          id: 'why-dac-rbac-fail-exfiltration',
          title: 'Why DAC & RBAC Cannot Stop a Compromised App From Leaking Your Secrets',
          subtitle: 'Ambient user identity lets a trojan viewer read Alice’s secret file and email or upload it out',
          tag: '4.1 · Concept · On-Ramp & DAC Limits',
          fragments: 1,
          takeaway:
            'Under Discretionary Access Control (DAC) and standard RBAC, any program launched as Alice inherits Alice’s full permissions—so a compromised app can read Alice’s secret file and send it out without breaking a single permission check.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">The Plain-English Problem</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      Suppose Alice opens an untrusted invoice PDF in a desktop viewer that turns out to be buggy or malicious. Because the OS runs that viewer as <strong>user Alice</strong>, the viewer inherits every permission Alice owns—so it can silently open Alice&apos;s private key file and email or upload a copy to an attacker. That is the <strong>confused deputy</strong> problem: a program is tricked (or hijacked) into abusing its caller&apos;s authority.
                    </p>
                  </div>
                  <SequenceDiagram
                    title="Worked Trace: Compromised PDF Viewer Stealing Alice’s Secret File Under DAC / RBAC"
                    actors={[
                      { id: 'alice', label: 'User: alice', sublabel: 'uid=1000' },
                      { id: 'viewer', label: 'PDF Viewer', sublabel: 'Runs as uid=1000' },
                      { id: 'fs', label: 'OS Kernel', sublabel: 'DAC + network check' },
                    ]}
                    steps={[
                      {
                        from: 'alice',
                        to: 'viewer',
                        label: '1. Launch viewer on untrusted_invoice.pdf',
                        detail: 'OS spawns the viewer with uid=1000 and all of Alice’s Role-Based Access Control (RBAC) roles.',
                      },
                      {
                        from: 'viewer',
                        to: 'fs',
                        label: '2. Read ~/.ssh/id_ed25519 (Alice’s secret file)',
                        detail: 'File mode is 0600 (owner-only). DAC checks uid=1000 == owner → ALLOWED.',
                        kind: 'fault',
                      },
                      {
                        from: 'viewer',
                        to: 'fs',
                        label: '3. Email or write copy to /tmp/public_drop',
                        detail: 'DAC lets owner Alice send outbound mail or create world-readable files (0644) → ALLOWED.',
                        kind: 'fault',
                      },
                      {
                        from: 'fs',
                        to: 'alice',
                        label: '4. Secret leaked — zero DAC or RBAC rules broken!',
                        detail: 'Because the OS checked WHO launched the app instead of WHERE secret data may flow, RBAC also fails if the session holds both read_keys and send_mail.',
                        kind: 'fault',
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.65rem',
                    }}
                  >
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                      <div className="panel-box-title">DAC vs. MAC (Who Sets the Rules)</div>
                      <p style={{ fontSize: '0.78rem', margin: 0, lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                        <strong>DAC (Discretionary Access Control):</strong> Resource owners decide who may access their files (e.g., POSIX <code>chmod</code> or file ACLs). Compromised apps inherit the owner&apos;s discretion.<br />
                        <strong>MAC (Mandatory Access Control):</strong> The kernel or security administrator enforces global, non-bypassable rules that neither users nor hijacked apps can weaken.
                      </p>
                    </div>
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                      <div className="panel-box-title">IFC, Labels &amp; Security Lattice</div>
                      <p style={{ fontSize: '0.78rem', margin: 0, lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                        <strong>IFC (Information Flow Control):</strong> Tracks how data propagates <em>inside</em> code after a file is opened, blocking secret values from influencing public outputs.<br />
                        <strong>Label:</strong> A sensitivity tag attached to a subject or object (e.g., <code>Public</code>, <code>Secret</code>, <code>TopSecret</code>).<br />
                        <strong>Security Lattice:</strong> A fixed hierarchy of labels ordered by &ldquo;can flow to&rdquo; (<code>⊑</code>), used so policy rules stay simple and verifiable.
                      </p>
                    </div>
                  </div>
                  <Callout kind="invariant" title="Key Intuition Before the Math">
                    A <strong>partial order</strong> (<code>⊑</code>) simply means every label compares to itself, two distinct labels cannot beat each other, and ordering chains transitively (<code>Public ⊑ Secret ⊑ TopSecret</code>)—while unrelated tags like <code>&#123;Payroll&#125;</code> and <code>&#123;HR&#125;</code> can remain incomparable. A <strong>lattice</strong> adds a unique <strong>least upper bound</strong> (<code>⊔</code>, the lowest label that covers both inputs, like <code>&#123;Payroll&#125; ⊔ &#123;HR&#125; = &#123;Payroll, HR&#125;</code>).
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the sequence diagram from top to bottom and trace what the operating system actually checks at each arrow. At step 1, Alice opens an untrusted PDF, so the kernel creates a viewer process stamped with her user ID (<code>uid=1000</code>). Notice the flaw hiding right there: the viewer is not asking to act <em>only</em> as a PDF renderer—it carries all of Alice&apos;s ambient authority.
              </p>
              <p>
                At step 2, when hidden exploit code inside the PDF opens Alice&apos;s SSH private key, the kernel sees <code>uid=1000</code> matches the file owner and allows the read. At step 3, when that same code emails the bytes out or drops a world-readable copy in <code>/tmp/public_drop</code>, the kernel sees Alice is allowed to send mail and write files, so it allows that too. Nothing was hacked inside the kernel—every single permission check passed!
              </p>
              <p>
                Now study the five definitions below the diagram before moving on: <strong>DAC</strong> lets owners set permissions, <strong>MAC</strong> lets the kernel lock rules above users, <strong>IFC</strong> tracks where data flows after opening, <strong>labels</strong> tag sensitivity, and a <strong>security lattice</strong> arranges those labels so we can prove leaks are impossible. Skipping beyond DAC to MAC/IFC is what breaks the exfiltration chain.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title">On-Canvas Definition: HRU Protection Model</div>
                    <p style={{ fontSize: '0.79rem', margin: 0, lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                      <strong>HRU (Harrison–Ruzzo–Ullman)</strong> models any permission system as a table called an <strong>Access Matrix</strong> <code>M[s, o]</code>: rows are <em>subjects</em> (users/processes), columns are <em>objects</em> (files/resources), and each cell lists rights (like <code>read</code>, <code>write</code>, <code>own</code>). A policy is <strong>decidable</strong> if an algorithm can always finish and correctly answer &ldquo;yes&rdquo; or &ldquo;no&rdquo;; it is <strong>undecidable</strong> if no general algorithm can exist (just like the Halting Problem).
                    </p>
                  </div>
                  <Derivation
                    title="Proof Sketch: HRU Safety Undecidability (Harrison, Ruzzo & Ullman, 1976)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Define the HRU Protection System',
                        tex: '\\text{State } Q = (S, O, M), \\quad M[s, o] \\subseteq R, \\quad \\text{Commands } \\alpha(\\vec{x}): \\mathbf{if}\\; \\bigwedge c_i \\;\\mathbf{then}\\; op_1;\\dots;op_k',
                        note: 'State Q holds subject set S, object set O, and matrix M with rights from R. Commands check conditions cᵢ and run primitive ops: enter/delete right r, or create/destroy a subject or object.',
                      },
                      {
                        label: 'Safety Question',
                        tex: '\\text{Is } (Q_0, r) \\text{ safe?} \\iff \\nexists\\, Q_0 \\xrightarrow{*} Q_k \\text{ creating a cell } r \\in M[s, o] \\text{ without authorization}',
                        note: 'Read ∄ as "there does not exist." We ask whether ANY chain of allowed commands from start state Q₀ can eventually copy right r into an unauthorized cell.',
                      },
                      {
                        label: 'Turing Machine Tape Simulation',
                        tex: '\\text{Tape cell } i \\mapsto \\text{Subject/Object } s_i; \\quad \\text{Head state } q \\in M[s_i, s_i]; \\quad \\text{Create } s_{n+1} \\text{ to grow tape}',
                        note: 'Because conditional commands can create new subjects/objects and enter rights based on existing cells, an HRU matrix can mimic every step of an arbitrary Turing Machine.',
                      },
                      {
                        label: 'Undecidability & Decidable Restrictions',
                        tex: '\\text{TM halts} \\iff r_{\\text{leak}} \\text{ entered into } M \\quad \\Longrightarrow \\quad \\text{General HRU Safety is Undecidable}',
                        note: 'If you could always decide HRU safety, you could solve the Halting Problem—impossible! Escapes: mono-operational HRU (1 op per command), Take-Grant graphs O(V+E), Typed Access Matrix, or fixed MAC lattices.',
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="research" title="Why HRU Motivates Fixed MAC Lattices">
                  Because arbitrary self-modifying permission rules cannot be verified automatically for all future states, auditors cannot prove a sprawling enterprise ACL graph will never escalate later. Restricting policies to a fixed <strong>security lattice</strong> (like BLP/Biba), limiting each command to one primitive op (<strong>mono-operational HRU</strong>), or using graph-restricted rules (<strong>Take-Grant</strong>) makes safety checking fast and decidable.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps one by one, clicking each reveal to check your intuition before moving on. Step 1 simply gives names to the permission table: <code>S</code> is who can act, <code>O</code> is what gets accessed, and <code>M[s, o]</code> is the list of allowed actions. Notice the subtle power hidden in commands <code>α</code>: they can inspect cells and conditionally create new rows, columns, and rights.
              </p>
              <p>
                Step 2 states the exact safety question a security auditor wants answered: starting from today&apos;s matrix <code>Q₀</code>, can any sequence of legal commands ever leak a right <code>r</code> (like <code>read</code> on a secret file) to an unintended subject? Step 3 shows the bad news: because commands can create new tape cells and write state symbols into diagonal cells <code>M[sᵢ, sᵢ]</code>, HRU policies are expressive enough to simulate any computer program (a Turing Machine).
              </p>
              <p>
                Step 4 closes the trap: deciding whether a leak right <code>r_leak</code> ever appears is equivalent to solving the Halting Problem, so no universal verifier can exist. If teams skip restricting policy expressiveness—letting cloud IAM scripts grant and delegate roles arbitrarily—auditors lose any mathematical guarantee that escalation paths do not exist.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                    <div className="panel-box-title">Bell–LaPadula (BLP, 1973) — Confidentiality</div>
                    <MathFormula
                      tex="L = (\text{Level} \times \mathcal{P}(\text{Compartments}),\; \sqsubseteq)"
                      display
                    />
                    <p style={{ fontSize: '0.78rem', margin: '0.3rem 0 0', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                      <code>𝒫</code> means &ldquo;all subsets of compartments.&rdquo; Dominance <MathFormula tex="(l_1, C_1) \sqsubseteq (l_2, C_2)" /> holds iff <MathFormula tex="l_1 \le l_2 \land C_1 \subseteq C_2" />.<br />
                      <strong>Simple Security (No Read Up):</strong> <MathFormula tex="L(S) \sqsupseteq L(O)" />.<br />
                      <strong>*-Property (No Write Down):</strong> <MathFormula tex="L(S) \sqsubseteq L(O)" />.<br />
                      <strong>Worked check (S = Secret):</strong> Read <code>Public</code> ✓, Read <code>TopSecret</code> ✗, Write <code>TopSecret</code> ✓, Write <code>Public</code> ✗.
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Biba Integrity (1977) — Trustworthiness</div>
                    <MathFormula
                      tex="I(S) \sqsubseteq I(O) \text{ (read)}, \quad I(S) \sqsupseteq I(O) \text{ (write)}"
                      display
                    />
                    <p style={{ fontSize: '0.78rem', margin: '0.3rem 0 0', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                      Flips BLP to stop untrusted data from polluting trusted code or files.<br />
                      <strong>Simple Integrity (No Read Down):</strong> trusted subjects never consume untrusted inputs.<br />
                      <strong>*-Integrity (No Write Up):</strong> untrusted processes cannot overwrite high-integrity targets (used in Windows <strong>MIC</strong>, Mandatory Integrity Control).<br />
                      <strong>Worked check (S = High):</strong> Read <code>Signed</code> ✓, Read <code>Untrusted</code> ✗, Write <code>Low</code> ✓, Write <code>Kernel</code> ✗.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the SVG side by side, starting with the green solid arrows (allowed) and then the dashed red arrows (blocked). On the left panel (<strong>Bell–LaPadula, BLP</strong>), picture the middle box <code>Subject S</code> as a process cleared at <code>Secret</code>. Solid green arrows push data <em>upward</em>: reading <code>Unclassified</code> pulls low data up to Secret (safe), and writing <code>Top Secret</code> pushes Secret data up higher (safe). Dashed red arrows try to pull data <em>downward</em> and are blocked: reading <code>Top Secret</code> leaks upward info into a lower process, and writing to <code>Unclassified</code> leaks Secret bytes to the public.
              </p>
              <p>
                Now flip your mental arrow for the right panel (<strong>Biba</strong>). Here vertical height means <em>trustworthiness</em>, not secrecy. Clean, signed data flows strictly downward: a trusted app can read higher-integrity kernel code and write low-integrity logs, yet it is forbidden from reading untrusted network bytes (no read down) or letting untrusted code modify kernel binaries (no write up). Notice why BLP and Biba are independent: a public kernel binary is <em>Low Confidentiality</em> yet <em>High Integrity</em>.
              </p>
              <p>
                Also watch out for what breaks if a check is skipped: dropping BLP&apos;s <code>*-Property</code> lets a Trojan dump secrets into <code>Public</code>, while dropping <strong>Tranquility</strong> (forbidding arbitrary mid-run label downgrades) lets malware relabel a secret file down before copying it.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title">On-Canvas Acronym Legend: Four Building Blocks</div>
                    <p style={{ fontSize: '0.78rem', margin: 0, lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                      <strong>UDI</strong> (<em>Unconstrained Data Item</em>): raw, untrusted input (e.g., an API JSON payload). &nbsp;·&nbsp;
                      <strong>CDI</strong> (<em>Constrained Data Item</em>): protected data that must obey business invariants (e.g., bank ledger balances). &nbsp;·&nbsp;
                      <strong>TP</strong> (<em>Transformation Procedure</em>): audited code allowed to validate UDIs and update CDIs. &nbsp;·&nbsp;
                      <strong>IVP</strong> (<em>Integrity Verification Procedure</em>): audit check confirming all CDIs remain consistent.
                    </p>
                  </div>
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
                        summary: 'Even an admin cannot edit CDI tables with a raw SQL editor bypassing certified TPs (Certification Rules C1–C5).',
                        state: {
                          'Data Item': 'CDI: ledger_balances',
                          'Allowed Procedure': 'Ad-hoc UPDATE attempted -> REJECTED',
                          'Ledger State (CDI)': 'Preserved by TP-only access triple (User, TP, CDI)',
                        },
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Clark–Wilson in Modern Engineering">
                  Commercial engineering rarely labels every database row <code>Top Secret</code>; instead, it enforces <strong>Clark–Wilson triples</strong> <code>(Principal, Transformation Procedure, CDI)</code>: Kubernetes admission controllers plus signed GitOps PRs (with 2-person approval, i.e., <strong>Separation of Duty</strong> so the author cannot self-approve) are the sole <code>TP</code> allowed to mutate production cluster state (<code>CDI</code>), while unreviewed edits (<code>UDI</code>) are rejected.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four states in the trace above to see why businesses needed a model beyond BLP and Biba. Military models label secrecy or trust on files, whereas banks and SaaS teams care about <em>valid transactions</em>: debits must equal credits, and one person should never both initiate and approve a wire transfer.
              </p>
              <p>
                In step 1 (<code>UDI Ingestion</code>), untrusted JSON cannot touch the ledger directly—it enters only through a filtering <code>TP</code>. In step 2 (<code>IVP Baseline</code>), the auditor procedure proves the existing <code>CDI</code> ledger sums cleanly to $1,000,000. In step 3 (<code>Well-Formed TP</code>), the certified transfer code verifies <code>approver != requester</code> (<strong>Separation of Duty</strong>), moves $500 atomically so total balance stays unchanged, and writes an append-only audit record.
              </p>
              <p>
                Step 4 shows what breaks if you skip the TP-only access rule: giving even a senior engineer raw SQL <code>UPDATE</code> access on the ledger table bypasses validation, breaks auditability, and silently destroys double-entry invariants.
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
              Take this check in two small steps so you never miss a lattice question under exam pressure. First write down the BLP write rule: <code>L(S) ⊑ L(O)</code> ("no write down"). Next check <em>both</em> parts independently: (a) is the subject&apos;s hierarchical level less than or equal to the object&apos;s level, and (b) is the subject&apos;s compartment set a subset (<code>⊆</code>) of the object&apos;s compartment set? In operation (1), <code>Secret ≤ Secret</code> and <code>&#123;Payroll&#125; ⊆ &#123;Payroll, HR&#125;</code> both pass. In operation (2), <code>Secret</code> is higher than <code>Confidential</code>, so skipping the level check would create a classic write-down leak.
            </p>
          ),
        },
      ],
    },
  ],
};
