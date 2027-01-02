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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title">On-Canvas Definitions: Non-Interference, TINI &amp; TSNI</div>
                    <p style={{ fontSize: '0.78rem', margin: 0, lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                      <strong>Non-Interference:</strong> Changing any secret (<code>High</code>) input can <em>never</em> change any public (<code>Low</code>) output an attacker can observe. &nbsp;·&nbsp;
                      <strong>TINI</strong> (<em>Termination-Insensitive Non-Interference</em>): guarantees this for runs that finish, ignoring infinite loops. &nbsp;·&nbsp;
                      <strong>TSNI</strong> (<em>Termination-Sensitive Non-Interference</em>): stronger—also forbids secret-dependent hangs or divergence.
                    </p>
                  </div>
                  <Derivation
                    title="Formal Non-Interference & Termination Sensitivity (Goguen & Meseguer, 1982)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Low-Equivalence Relation',
                        tex: 's_1 \\approx_L s_2 \\iff \\forall x \\in \\text{Vars}.\\; L(x) \\sqsubseteq L \\implies s_1(x) = s_2(x)',
                        note: 'Read ∀ as "for all." Two memory states s₁ and s₂ are Low-equivalent (≈ₗ) if every public (Low) variable holds the exact same value, no matter how secret (High) variables differ.',
                      },
                      {
                        label: 'Termination-Insensitive Non-Interference (TINI)',
                        tex: '\\forall s_1, s_2.\\; s_1 \\approx_L s_2 \\land \\llbracket P \\rrbracket(s_1)\\!\\downarrow\\; \\land \\llbracket P \\rrbracket(s_2)\\!\\downarrow \\implies \\llbracket P \\rrbracket(s_1) \\approx_L \\llbracket P \\rrbracket(s_2)',
                        note: 'Read ⟦P⟧(s) as "the final state after running program P on s," and ↓ as "finishes (terminates)." If both runs start with matching Low inputs and finish, their Low outputs must match.',
                      },
                      {
                        label: 'Termination Channel Leak (Why TINI Is Weaker)',
                        tex: '\\mathbf{while}\\; (h = 1)\\; \\mathbf{skip};\\; l := 1 \\quad \\text{(loops forever iff } h = 1\\text{)}',
                        note: 'If secret h = 1, the program hangs forever; if h = 0, it prints l = 1. Watching whether the call finishes leaks 1 bit—so TSNI forbids High-guarded loops that may fail to terminate.',
                      },
                      {
                        label: 'Controlled Declassification (Escape Hatch)',
                        tex: '\\text{auth\\_ok} := \\mathbf{declassify}(h_{\\text{pw}} == h_{\\text{input}},\\; \\text{High} \\to \\text{Low})',
                        note: 'Real apps intentionally release tiny facts (like true/false password match) via audited declassify() pins; its integrity twin is endorse(), marking validated input as trusted.',
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Why Traditional Access Control Needs IFC">
                  Once a legitimate analytics job opens both a <code>High</code> salary table and a <code>Low</code> public dashboard, OS-level <code>open()</code> checks have finished their job. <strong>Information Flow Control (IFC)</strong> checks every variable and branch inside the computation itself so <code>High</code> values cannot steer <code>Low</code> outputs without an explicit, audited <code>declassify()</code> boundary.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of this derivation as a strict &ldquo;spot the difference&rdquo; game. Step 1 defines <strong>Low-equivalence</strong>: take two runs of your program where an attacker sets the exact same public inputs, while you quietly swap in a completely different secret key or password. Step 2 (<strong>TINI</strong>) says that if both runs finish, an attacker staring at the public outputs must see identical results—otherwise the secret interfered with the public view.
              </p>
              <p>
                Now notice Step 3&apos;s clever loophole: what if one run finishes and the other hangs forever? The single loop <code>while (h = 1) skip;</code> leaks one bit of secret <code>h</code> purely through termination, which is why high-assurance systems care about the stronger <strong>TSNI</strong> guarantee.
              </p>
              <p>
                Finally, Step 4 shows why real software needs a controlled escape hatch. If you skip <strong>declassification</strong> boundaries—scattering ad-hoc boolean checks or raw error dumps across the codebase—you lose track of how many secret bits escape per request. Auditing every <code>declassify()</code> pin keeps intentional leaks tiny and explicit.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
                    <div className="panel-box-title">On-Canvas Definitions: pc Label &amp; Least Upper Bound (⊔)</div>
                    <p style={{ fontSize: '0.77rem', margin: 0, lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                      <strong><code>pc</code> (program counter label):</strong> A hidden sensitivity label tracking the highest label of <em>every enclosing <code>if</code>/<code>while</code> condition</em> that led execution to the current line. &nbsp;·&nbsp;
                      <strong><code>⊔</code> (least upper bound / join):</strong> Returns the lowest label at least as sensitive as both inputs (e.g., <code>Low ⊔ High = High</code>).
                    </p>
                  </div>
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
                </div>
              </Fragment>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
                    <div className="panel-box-title">Worked Trace: if (secret_bit == 1) low_out = 1; else low_out = 0;</div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                          <th style={{ padding: '0.2rem 0.35rem' }}>Input</th>
                          <th style={{ padding: '0.2rem 0.35rem' }}>Branch Taken</th>
                          <th style={{ padding: '0.2rem 0.35rem' }}>pc Label</th>
                          <th style={{ padding: '0.2rem 0.35rem' }}>Data Taint Check</th>
                          <th style={{ padding: '0.2rem 0.35rem' }}>Static IFC (pc ⊔ rhs ⊑ Low)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td style={{ padding: '0.22rem 0.35rem' }}>secret = 1</td>
                          <td style={{ padding: '0.22rem 0.35rem' }}>then: low_out = 1</td>
                          <td style={{ padding: '0.22rem 0.35rem', color: 'var(--warn)' }}>High</td>
                          <td style={{ padding: '0.22rem 0.35rem', color: 'var(--danger)' }}>ALLOW (lit 1 is Low!)</td>
                          <td style={{ padding: '0.22rem 0.35rem', color: 'var(--ok)' }}>REJECT (High ⋢ Low)</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.22rem 0.35rem' }}>secret = 0</td>
                          <td style={{ padding: '0.22rem 0.35rem' }}>else: low_out = 0</td>
                          <td style={{ padding: '0.22rem 0.35rem', color: 'var(--warn)' }}>High</td>
                          <td style={{ padding: '0.22rem 0.35rem', color: 'var(--danger)' }}>ALLOW (lit 0 is Low!)</td>
                          <td style={{ padding: '0.22rem 0.35rem', color: 'var(--ok)' }}>REJECT (High ⋢ Low)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <Callout kind="pitfall" title="Not-Taken Branch Laundering & Exception Channels">
                    Even if you track <code>pc</code> dynamically at runtime, skipping the untaken branch is unsafe: if <code>low_out</code> starts at <code>0</code> and code runs <code>if (secret_bit == 1) &#123; low_out = 1; &#125;</code>, then when <code>secret_bit == 0</code>, the branch never executes—yet observing <code>low_out == 0</code> still reveals <code>secret_bit == 0</code>! Sound IFC therefore analyzes <strong>both</strong> branches statically (e.g., <strong>Jif</strong>, <strong>SecVerilog</strong>) or enforces strict <strong>no-sensitive-upgrade</strong> rules dynamically.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the code from top to bottom and compare the two functions directly. Lines 5–8 (<code>leak_explicit</code>) are the easy case: <code>secret_bit</code> sits right on the assignment&apos;s right-hand side, so any runtime taint tracker flags the High tag flowing into <code>low_out</code>.
              </p>
              <p>
                Now focus on lines 12–19 (<code>leak_implicit</code>) together with the worked two-row trace table underneath. Notice that neither literal <code>1</code> nor literal <code>0</code> ever touched <code>secret_bit</code> in memory! So a naive data-only taint engine shrugs and permits both writes—letting the attacker read <code>low_out</code> and recover <code>secret_bit</code> perfectly, one bit per call.
              </p>
              <p>
                To close that leak, static IFC lifts the hidden <strong><code>pc</code> label</strong> to <code>Low ⊔ High = High</code> as soon as execution enters either branch of line 13, and checks <code>pc ⊔ L(rhs) ⊑ L(low_out)</code> on both lines 14 and 16. Skipping the untaken branch—or ignoring exceptions and short-circuit <code>&amp;&amp;</code>—lets implicit leaks sneak right back in.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
                    <div className="panel-box-title">On-Canvas Definition: Covert Channel &amp; Mutual Information</div>
                    <p style={{ fontSize: '0.77rem', margin: 0, lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                      <strong>Covert Channel:</strong> Any unintended communication path that piggybacks on shared OS metadata or hardware timing to bypass security labels. &nbsp;·&nbsp;
                      <strong>Shannon Mutual Information <code>I(X; Y)</code>:</strong> Measures in bits how much observing receiver signal <code>Y</code> reduces uncertainty about secret <code>X</code> (<code>0</code> bits = zero leak).
                    </p>
                  </div>
                  <MetricChart
                    title="Representative Covert Channel Bandwidths vs. Auditing Thresholds (Log Scale)"
                    defaultScale="log"
                    items={[
                      {
                        label: 'CPU L1/LLC Cache Timing (Flush+Reload)',
                        sublabel: 'Shared LLC / SMT core (Hyper-Threading) without partitioning or constant-time code',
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
                        sublabel: 'Classic 1985 U.S. DoD high-assurance (B2/B3) covert channel audit floor',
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
                </div>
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
                    <p style={{ fontSize: '0.78rem', margin: 0, lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                      <strong>Storage Channels:</strong> Sender alters a shared OS attribute (file existence, PID allocation rate, disk-full error, socket backlog) and receiver polls it. Mitigated by per-tenant namespaces and quotas.<br />
                      <strong>Timing Channels:</strong> Sender modulates execution time, CPU cache occupancy, or branch predictor state. Mitigated by constant-time crypto, core pinning, or microVMs.
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Information-Theoretic Bound</div>
                    <MathFormula
                      tex="C = \max_{p(x)} I(X; Y) \;\; (\text{bits per observation})"
                      display
                    />
                    <p style={{ fontSize: '0.78rem', margin: '0.3rem 0 0', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                      Adding random timer jitter lowers <MathFormula tex="I(X; Y)" /> per sample, yet an attacker who repeats the query <MathFormula tex="N" /> times still averages out the noise and recovers the secret unless execution time is truly independent of secrets.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pay attention to the <strong>logarithmic scale</strong> on the bar chart: each step from top to bottom drops by orders of magnitude, not small linear amounts. A shared-cache attack like <strong>Flush+Reload</strong> (where a spy times whether a shared memory line reloads fast from cache or slow from RAM) can leak at roughly 2.5 megabits per second—fast enough to steal keys or documents in milliseconds.
              </p>
              <p>
                Compare that to the two lower benchmarks from the classic <strong>TCSEC Orange Book</strong> (the 1985 U.S. DoD high-assurance grading standard): auditing triggers at 100 bps, and top assurance targets 1 bps or less. Even when OS namespaces block storage channels like shared <code>/proc</code> or lock files, timing channels slip right past program-level IFC because the CPU itself is shared.
              </p>
              <p>
                What breaks if teams just add random sleep jitter? Attackers simply repeat the request and average out zero-mean noise—only true constant-time code (no secret-dependent branches or table lookups, checked with tools like <code>ctgrind</code> or <code>dudect</code>) or dedicated core/microVM isolation eliminates the leak.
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
              Trace just the first loop iteration (<code>i = 0</code>) by hand to lock this concept in permanently. Suppose the lowest bit of <code>secret_byte</code> is <code>1</code>. The <code>if</code> condition is tainted <code>High</code>, so it selects the <code>then</code> arm—and calls <code>write_public(&apos;1&apos;)</code>. What taint tag is attached to the hard-coded character literal <code>&apos;1&apos;</code>? None! It is <code>Low</code>. Without a <code>pc</code> label remembering that execution stepped inside a secret-dependent branch, repeating the loop 8 times cleanly reconstructs every single bit of <code>secret_byte</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
