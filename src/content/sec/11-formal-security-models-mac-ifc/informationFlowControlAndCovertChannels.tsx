import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

const IMPLICIT_FLOW_CODE = `// Lattice L = { Low, High }, Low <= High
// secret_bit : High int
// low_out    : Low int

int leak_explicit(int secret_bit) {
    // Caught by BOTH dynamic taint & static IFC:
    low_out = secret_bit;        // High -> Low REJECTED
    return low_out;
}

int leak_implicit(int secret_bit) {
    // pc starts at Low
    if (secret_bit == 1) {       // Guard is High -> pc becomes High!
        low_out = 1;             // Literal 1 is Low, BUT pc == High!
    } else {                     // pc == High in else-branch too!
        low_out = 0;             // Dynamic data-only taint MISSES this!
    }
    // pc returns to Low after branch join
    return low_out;              // Attacker learns secret_bit == low_out
}`;

export const informationFlowControlAndCovertChannelsTopic: Topic = {
  id: 'information-flow-control-and-covert-channels',
  number: '4.2',
  title: 'Information Flow Control (IFC), Non-Interference & Covert Channels',
  summary:
    'Formalize Goguen–Meseguer Non-Interference, track explicit vs. implicit control-flow leaks with program-counter (pc) labels, and bound storage and timing covert channels.',
  status: 'ready',
  sections: [
    {
      id: 'non-interference-implicit-and-covert-channels',
      number: '4.2.1',
      title: 'Non-Interference, Taint Tracking, Implicit Flows & Timing Channels',
      depth: 'mechanism',
      summary:
        'See why access control checks at open() time cannot stop post-read leaks inside code, and how static IFC plus constant-time execution close explicit, implicit, and timing channels.',
      prerequisites: ['4.1.1'],
      terms: [
        'Information Flow Control (IFC)',
        'Non-Interference',
        'Program Counter (pc) Label',
        'Implicit Control-Flow Leak',
        'Covert Channel',
        'Declassification',
      ],
      slides: [
        {
          id: 'non-interference-formalism',
          title: 'Goguen–Meseguer Non-Interference: End-to-End Flow Guarantees',
          subtitle: 'Access control gates who reads a byte; Non-Interference governs where that byte can influence outputs',
          tag: '4.2 · Foundations · Non-Interference',
          fragments: 1,
          takeaway:
            'Non-Interference holds iff varying High inputs never changes any Low-observable output—eliminating leaks even after a program legitimately reads High data.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="Formal Non-Interference & Termination Sensitivity (Goguen & Meseguer, 1982)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Low-Equivalence Relation',
                      tex: 's_1 \\approx_L s_2 \\iff \\forall x \\in \\text{Vars}.\\; L(x) \\sqsubseteq L \\implies s_1(x) = s_2(x)',
                      note: 'Two memory states are Low-equivalent if they agree on all Low (public) variables, regardless of High secrets.',
                    },
                    {
                      label: 'Termination-Insensitive Non-Interference (TINI)',
                      tex: '\\forall s_1, s_2.\\; s_1 \\approx_L s_2 \\land \\llbracket P \\rrbracket(s_1)\\!\\downarrow\\; \\land \\llbracket P \\rrbracket(s_2)\\!\\downarrow \\implies \\llbracket P \\rrbracket(s_1) \\approx_L \\llbracket P \\rrbracket(s_2)',
                      note: 'If two runs start with identical Low inputs and both terminate, their Low outputs must be identical.',
                    },
                    {
                      label: 'Termination Channel Leak (Why TINI Is Weaker)',
                      tex: '\\mathbf{while}\\; (h = 1)\\; \\mathbf{skip};\\; l := 1 \\quad \\text{(loops forever iff } h = 1\\text{)}',
                      note: 'A single-bit termination channel leaks 1 bit per execution; Termination-Sensitive NI (TSNI) forbids High-guarded divergence.',
                    },
                    {
                      label: 'Controlled Declassification (Escape Hatch)',
                      tex: '\\text{auth\\_ok} := \\mathbf{declassify}(h_{\\text{pw}} == h_{\\text{input}},\\; \\text{High} \\to \\text{Low})',
                      note: 'Real systems intentionally leak 1 bit (password match) via audited declassify() pins while proving Non-Interference elsewhere.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Why Traditional Access Control Needs IFC">
                  Once a legitimate analytics job opens a High-confidentiality salary table and a Low-confidentiality public dashboard, OS-level <code>open()</code> checks have finished their job. <strong>Information Flow Control (IFC)</strong> tracks every variable and branch inside the computation itself so High values cannot propagate into Low outputs without an explicit, audited <code>declassify()</code> boundary.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Denning (1976) first proved that static IFC type systems can verify lattice security at compile time: every assignment <MathFormula tex="x := e" /> checks <MathFormula tex="L(e) \sqsubseteq L(x)" />.
              </p>
              <p>
                Notice how controlled <strong>declassification</strong> (and its dual for integrity, <strong>endorsement</strong>) makes IFC practical: an authentication service legitimately checks a secret password hash and outputs a 1-bit boolean <code>login_ok</code>, or encrypts High plaintext into Low ciphertext. What IFC forbids is accidental, un-audited leakage of the raw secret.
              </p>
            </>
          ),
          references: [
            {
              label: 'Security Policies and Security Models',
              authors: 'J. A. Goguen, J. Meseguer',
              venue: 'IEEE Symposium on Security and Privacy (S&P)',
              year: 1982,
            },
            {
              label: 'A Lattice Model of Secure Information Flow',
              authors: 'D. E. Denning',
              venue: 'Communications of the ACM (CACM), Vol. 19, No. 5',
              year: 1976,
            },
          ],
        },
        {
          id: 'taint-tracking-vs-implicit-control-flow',
          title: 'Dynamic Taint Tracking vs. Implicit Control-Flow Leaks (pc Labels)',
          subtitle: 'Why tracking data values alone misses branch-encoded secrets',
          tag: '4.2 · Internals · Implicit Flows',
          fragments: 1,
          takeaway:
            'Dynamic taint tracking flags explicit flows (low = high) at runtime, but misses implicit control-flow leaks unless static or hybrid program-counter (pc) labels are tracked across branches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Explicit Flow vs. Implicit Control-Flow Leak in IFC"
                  filename="ifc_implicit_flow.c"
                  language="c"
                  code={IMPLICIT_FLOW_CODE}
                  steps={[
                    {
                      title: 'Explicit Data Flow (Caught Everywhere)',
                      lines: [5, 6, 7, 8],
                      tag: 'Explicit Flow',
                      explanation:
                        'Direct assignment low_out = secret_bit transfers the High taint tag onto low_out. Both dynamic taint engines (like TaintDroid) and static IFC reject writing High data to a Low sink.',
                    },
                    {
                      title: 'Branch Guard Raises Program Counter Label (pc)',
                      lines: [12, 13],
                      tag: 'pc Elevation',
                      explanation:
                        'When control branches on secret_bit == 1, the value of secret_bit is never copied to the right-hand side—yet whether execution takes line 14 or line 16 reveals secret_bit. Static IFC sets pc = pc_entry ⊔ L(secret_bit) = High.',
                    },
                    {
                      title: 'Why Dynamic Data Taint Misses Lines 14 & 16',
                      lines: [14, 15, 16, 17],
                      tag: 'Implicit Trap',
                      explanation:
                        'Literals 1 and 0 carry Low taint at runtime. A purely dynamic engine sees low_out = 1 (Low constant) and permits the write—leaking 1 bit per call (or a full AES key across 128 iterations!).',
                    },
                    {
                      title: 'Static IFC Typing Rule (Volpano–Smith–Irvine)',
                      lines: [14, 16, 18, 19],
                      tag: 'pc ⊑ L(target)',
                      explanation:
                        'Static IFC requires pc ⊔ L(rhs) ⊑ L(x) at every assignment. Because pc = High inside both branches and L(low_out) = Low, the compiler rejects lines 14 and 16 before the binary ever runs.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Not-Taken Branch Laundering & Exception Channels">
                  Dynamic <code>pc</code> tracking also has a notorious soundness bug if implemented naively: if <code>low_out</code> is initialized to <code>0</code> and only modified inside <code>if (secret_bit == 1) &#123; low_out = 1; &#125;</code>, then when <code>secret_bit == 0</code>, the branch isn&apos;t taken—yet observing <code>low_out == 0</code> still leaks <code>secret_bit == 0</code>! That is why sound IFC requires <strong>static analysis</strong> of both taken and untaken branches (as in <strong>Jif</strong> or <strong>SecVerilog</strong>) or strict <strong>no-sensitive-upgrade</strong> rules in dynamic systems (Laminar / LIO).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Exceptions, array out-of-bounds traps, and short-circuit boolean evaluation (<code>secret && side_effect()</code>) are all implicit control-flow channels. Static IFC type systems (Volpano, Smith, and Irvine, 1996) lift <code>pc</code> across every conditional, loop guard, and exception handler whose condition depends on High data.
              </p>
              <p>
                In modern browser and mobile security, dynamic taint tracking (e.g., Android TaintDroid or Node/Python taint plugins) remains super useful for catching accidental SQLi/SSRF/PII exfiltration at low overhead—just never mistake dynamic taint for Non-Interference against an active adversary!
              </p>
            </>
          ),
        },
        {
          id: 'covert-channels-and-capacity-bounds',
          title: 'Storage, Timing & Microarchitectural Covert Channel Bounds',
          subtitle: 'Measuring residual channel capacity when shared hardware or OS state leaks bits',
          tag: '4.2 · Trade-Offs · Covert Channels',
          fragments: 1,
          takeaway:
            'Even with perfect MAC and static IFC over program variables, shared OS metadata and CPU microarchitecture create covert channels bounded by Shannon mutual information.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Representative Covert Channel Bandwidths vs. Auditing Thresholds (Log Scale)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'CPU L1/LLC Cache Timing (Flush+Reload)',
                      sublabel: 'Shared LLC / SMT core without partitioning or constant-time code',
                      value: 2500000,
                      displayValue: '~2.5 Mbps',
                      tone: 'danger',
                    },
                    {
                      label: 'Shared /proc, Disk Quota & Lock-File Storage Channel',
                      sublabel: 'Unisolated kernel namespace / shared filesystem metadata',
                      value: 4000,
                      displayValue: '~4 kbps',
                      tone: 'warn',
                    },
                    {
                      label: 'TCSEC Orange Book Audit Trigger Threshold',
                      sublabel: 'Historical High-Assurance (B2/B3) covert channel auditing floor',
                      value: 100,
                      displayValue: '100 bps',
                      tone: 'accent',
                    },
                    {
                      label: 'TCSEC B3/A1 Maximum Tolerated Residual Channel',
                      sublabel: 'Target after noise injection, scheduling isolation & partitioning',
                      value: 1,
                      displayValue: '<= 1 bps',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Channel capacity C = max I(X; Y) bits/sec. Modern Spectre/Meltdown and cache side-channels achieve megabits/sec across shared cores unless hardware/microVM boundaries isolate execution."
                />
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
                    <div className="panel-box-title">Storage vs. Timing Channels</div>
                    <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>
                      <strong>Storage Channels:</strong> Sender modulates a shared OS attribute (file existence, PID allocation rate, disk-full error, socket backlog) and receiver polls it. Mitigated by per-tenant namespaces and quotas.<br />
                      <strong>Timing Channels:</strong> Sender modulates execution time, CPU cache occupancy, or branch predictor state. Mitigated by constant-time crypto, core pinning, or microVMs.
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Information-Theoretic Bound</div>
                    <MathFormula
                      tex="C = \max_{p(x)} I(X; Y) \;\; (\text{bits per observation})"
                      display
                    />
                    <p style={{ fontSize: '0.8rem', margin: '0.3rem 0 0', color: 'var(--text-secondary)' }}>
                      Adding random timer jitter lowers <MathFormula tex="I(X; Y)" /> per sample, but an attacker who repeats the query <MathFormula tex="N" /> times still recovers the secret at rate <MathFormula tex="O(\sqrt{N})" /> unless execution is truly secret-independent.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Lampson (1973) originally coined the term <em>confinement problem</em> and covert channels: a legitimate service given a secret cannot even leak it via CPU usage, disk space, or packet timing if a colluding receiver is watching.
              </p>
              <p>
                In cryptographic engineering, constant-time programming (zero secret-dependent branches and zero secret-dependent memory indexing, verified with tools like <code>ctgrind</code> or <code>dudect</code>) directly enforces timing-channel Non-Interference at the instruction level.
              </p>
            </>
          ),
        },
        {
          id: 'check-sec-4-2',
          title: 'Retrieval Check · Section 4.2',
          tag: 'Check · Section 4.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An analytics sandbox attaches dynamic taint labels to every runtime value read from a Secret table, blocking any write to a Public file if the written byte carries a Secret taint tag. An adversary inside the sandbox executes: for (i = 0; i < 8; i++) { if ((secret_byte >> i) & 1) write_public('1'); else write_public('0'); }"
              prompt="Why does the dynamic data-only taint engine allow all 8 bits of secret_byte to leak?"
              options={[
                {
                  id: 'a',
                  label: 'Because bitwise shift (>>) clears dynamic taint tags in C',
                },
                {
                  id: 'b',
                  label: 'Because write_public() implicitly declassifies strings shorter than 2 bytes',
                },
                {
                  id: 'c',
                  label: 'Because the characters "1" and "0" are Low literals and data-only taint ignores the High program-counter (pc) label',
                  detail: 'Each bit is encoded via control-flow selection rather than copying bytes of secret_byte',
                },
                {
                  id: 'd',
                  label: 'Because Bell–LaPadula permits writing up into Public files',
                },
              ]}
              correctId="c"
              explanation="Dynamic value-only taint tracking marks values derived from data operations, so literal constants '1' and '0' remain untainted (Low). Because the branch condition (secret_byte >> i) & 1 governs which literal is written, the secret flows through control flow (an implicit flow). Closing this requires tracking a program-counter (pc) label across branches."
            />
          ),
          notes: (
            <p>
              This exact contrast—explicit data taint vs. implicit control-flow taint—is why static IFC type systems and capability-isolated execution environments separate untrusted code from sensitive secrets structurally.
            </p>
          ),
        },
      ],
    },
  ],
};
