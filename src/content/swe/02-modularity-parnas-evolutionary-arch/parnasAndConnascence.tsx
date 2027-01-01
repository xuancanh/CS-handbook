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

function ParnasKwicComparisonSvg() {
  return (
    <svg
      viewBox="0 0 840 282"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Parnas 1972 KWIC decomposition: Chronological Flowchart leaking packed array format across 4 modules versus Information Hiding encapsulating each volatile secret"
    >
      {/* Left: Chronological Flowchart */}
      <rect x="12" y="10" width="398" height="224" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="211" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Chronological Flowchart (Temporal)
      </text>
      <text x="211" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Decomposed by execution order: Input → Shift → Sort → Output
      </text>

      <rect x="26" y="64" width="176" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="114" y="86" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Input (char[][])
      </text>

      <rect x="218" y="64" width="176" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="306" y="86" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Circular Shift
      </text>

      <rect x="26" y="110" width="176" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="114" y="132" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Alphabetizer
      </text>

      <rect x="218" y="110" width="176" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="306" y="132" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        4. Output Formatter
      </text>

      <rect x="26" y="160" width="368" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--danger)" strokeDasharray="4 3" />
      <text x="210" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Shared Secret Leak: Packed Memory Array Layout
      </text>
      <text x="210" y="201" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Changing in-RAM char[] to disk/mmap breaks ALL 4 modules!
      </text>

      {/* Right: Parnas Information Hiding */}
      <rect x="430" y="10" width="398" height="224" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="629" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Parnas (1972) Information Hiding
      </text>
      <text x="629" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Each module hides one likely-to-change design decision (&ldquo;secret&rdquo;)
      </text>

      <rect x="444" y="64" width="178" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="533" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        LineStorage
      </text>
      <text x="533" y="102" textAnchor="middle" fontSize="8.2" fill="var(--text)">
        Secret: RAM vs. mmap/Disk
      </text>

      <rect x="636" y="64" width="178" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="725" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        CircularShifter
      </text>
      <text x="725" y="102" textAnchor="middle" fontSize="8.2" fill="var(--text)">
        Secret: Materialize vs. Index
      </text>

      <rect x="444" y="126" width="178" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="533" y="146" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Alphabetizer
      </text>
      <text x="533" y="164" textAnchor="middle" fontSize="8.2" fill="var(--text)">
        Secret: Lazy vs. Eager Sort
      </text>

      <rect x="636" y="126" width="178" height="52" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="725" y="146" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        MasterControl + IO
      </text>
      <text x="725" y="164" textAnchor="middle" fontSize="8.2" fill="var(--text)">
        Secret: Parsing &amp; Format
      </text>

      <rect x="444" y="188" width="370" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="629" y="208" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Swap RAM layout or lazy index → ONLY 1 module edited; API stable
      </text>

      {/* Bottom On-Canvas Glossary Strip */}
      <rect x="12" y="244" width="816" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="263" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        <tspan fontWeight="700" fill="var(--text)">KWIC</tspan> = Key Word In Context (rotates words in lines for indexing) ·{' '}
        <tspan fontWeight="700" fill="var(--text)">mmap</tspan> = Memory-Mapped File I/O (OS maps disk file pages into virtual RAM)
      </text>
    </svg>
  );
}

const CONNASCENCE_REFACTOR_CODE = `# BEFORE: Strong cross-module Connascence (CoP + CoM + CoE)
def calc_invoice(cust_id, region_code, amt_cents, discount_flag):
    # CoP (Position): swapping region_code & cust_id compiles silently!
    # CoM (Meaning): discount_flag == 2 means "Enterprise 15% off"
    ...

def process_order(billing):
    billing.set_tax_region("EU")     # CoE (Execution order): MUST precede quote()!
    return billing.quote(101, "EU", 5000, 2)

# AFTER: Weakened to Static Name (CoN) & Type (CoT) at module boundary
class DiscountTier(Enum):
    NONE = "none"
    ENTERPRISE_15 = "enterprise_15"

def quote_invoice(*, customer: CustomerId, region: Region,
                  amount: Money, tier: DiscountTier) -> InvoiceQuote:
    # CoE eliminated: region passed explicitly as value, zero hidden order state
    # CoP eliminated: keyword-only args; CoM eliminated: explicit Enum type
    ...`;

export const parnasAndConnascenceTopic: Topic = {
  id: 'swe-02-parnas-connascence',
  number: '2.1',
  title: 'Parnas Information Hiding, Coupling Metrics & Connascence Taxonomy',
  summary:
    'Decomposing systems by likely-to-change design decisions (Parnas 1972) rather than chronological flowcharts, mastering all 9 forms of Static and Dynamic Connascence, and quantifying boundary health with Instability/Abstractness metrics.',
  status: 'ready',
  sections: [
    {
      id: 'swe-02-parnas-1972',
      number: '2.1.1',
      title: 'Parnas (1972) Information Hiding vs. Chronological Decomposition',
      depth: 'concept',
      summary:
        'Why dividing code along execution steps leaks shared data structures across every boundary, and how hiding volatile secrets isolates change.',
      terms: ['Information Hiding', 'KWIC Case Study', 'Temporal Decomposition', 'Module Secret'],
      slides: [
        {
          id: 'swe-02-s1a-modularity-primer',
          title: 'First Principles: What Is a Module & What Should It Hide?',
          subtitle: 'Before splitting files or packages, define what a boundary actually protects',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'A good module is a wall around one volatile design decision, exposing only stable domain operations so internals can change without breaking callers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Five Core Terms in Plain English</div>
                <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>Module</span>
                    <span>An independent unit of code and team work assignment—not merely a random file or folder.</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>Information Hiding</span>
                    <span>Keeping internal data structures and algorithms private behind a small public contract.</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>Volatile Design Secret</span>
                    <span>Any choice likely to change later: storage layout, vendor SDK, tax rule, or sort algorithm.</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>Interface vs. Impl</span>
                    <span>Interface = the stable promise callers rely on; Implementation = the swappable internals behind it.</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>Temporal Decomposition</span>
                    <span>Splitting code by execution order (&ldquo;Step 1, then Step 2, then Step 3&rdquo;) instead of by hidden secrets.</span>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Broken: 3-Step Order Pipeline (Temporal)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Suppose you split checkout into <span className="mono">Step1Parse → Step2Validate → Step3Save</span>.
                      All 3 steps inspect raw <span className="mono">order.items[]</span> fields directly. Changing{' '}
                      <span className="mono">price</span> from float dollars to integer cents forces edits in all 3 steps!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Fixed: Secret-Based Modules (Parnas)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Encapsulate money representation inside a <span className="mono">Money</span> /{' '}
                      <span className="mono">OrderDraft</span> module exposing <span className="mono">total()</span> and{' '}
                      <span className="mono">addItem()</span>. Now changing float to integer cents touches only 1 module.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="The Deciding Question for Any Module Boundary">
                  Do not ask &ldquo;What happens first, second, third?&rdquo; Ask: &ldquo;If we change how this data is
                  stored, encoded, or computed next quarter, how many files or teams must edit their code?&rdquo;
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                New engineers naturally organize programs like a recipe: Step 1 reads input, Step 2 validates, Step 3
                writes to the database. That works on day one, because the data structure in memory is fresh in
                everyone&apos;s head.
              </p>
              <p>
                The trouble starts on day ninety. Because Step 1, Step 2, and Step 3 all pass around the same concrete
                data structure, none of them can evolve independently. David Parnas proved in 1972 that the secret to
                reusable, low-blast-radius software is drawing boundaries around <strong>what is likely to change</strong>,
                not around chronological flowchart steps.
              </p>
            </div>
          ),
        },
        {
          id: 'swe-02-s1-kwic',
          title: 'The KWIC Proof: Secrets vs. Flowchart Steps',
          subtitle: 'David Parnas (CACM 1972): Every module is characterized by its knowledge of a design decision which it hides from all others',
          tag: 'Foundations',
          fragments: 2,
          takeaway:
            'Decompose around volatile design decisions (storage, algorithms, vendor APIs), never around the chronological order of steps in a workflow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ParnasKwicComparisonSvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Panel A (Temporal) Breaks</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In Panel A, <span className="mono">Input</span> fills a packed <span className="mono">char[][]</span>{' '}
                      array, and <span className="mono">CircularShift</span>, <span className="mono">Alphabetizer</span>,
                      and <span className="mono">Output</span> all index straight into those raw memory offsets. One
                      storage change breaks every box.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Panel B (Work Assignments) Holds</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Parnas framed modules as <strong>independent human work assignments</strong>. Team A can swap{' '}
                      <span className="mono">LineStorage</span> from RAM arrays to an <span className="mono">mmap</span>{' '}
                      disk file without notifying Team B, because callers only use <span className="mono">char(line, pos)</span>.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Parnas Decomposition Criterion">
                  List the design decisions most likely to change (database engine, third-party payment gateway, pricing
                  table format, wire encoding). Draw one module boundary around each secret so its interface exposes{' '}
                  <em>only stable domain operations</em>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through Panel A vs. Panel B step by step:
              </p>
              <ol>
                <li>
                  <strong>What KWIC does:</strong> A Key Word In Context (KWIC) indexer reads lines of text, generates
                  every circular word rotation of each line, sorts all rotations alphabetically, and prints the index.
                </li>
                <li>
                  <strong>Panel A (Chronological):</strong> Each stage corresponds to a flowchart box. To avoid copying
                  strings, Stage 1 packs characters into a core memory array and Stages 2–4 read that array directly. The
                  memory format is a <em>shared secret</em> leaked everywhere.
                </li>
                <li>
                  <strong>Panel B (Parnas 1972):</strong> <code>LineStorage</code> owns how lines live in RAM or on disk
                  via <code>mmap</code>; <code>CircularShifter</code> owns whether shifts are materialized upfront or
                  stored as tiny <code>(line_idx, word_offset)</code> index pairs; <code>Alphabetizer</code> owns
                  eager vs. lazy sorting; <code>MasterControl + IO</code> owns parsing and formatting. Each module can
                  change its secret without recompiling or breaking the others.
                </li>
              </ol>
            </div>
          ),
          references: [
            {
              label: 'On the Criteria To Be Used in Decomposing Systems into Modules',
              authors: 'David L. Parnas',
              venue: 'Communications of the ACM, Vol. 15, No. 12',
              year: 1972,
            },
          ],
        },
        {
          id: 'swe-02-s1b-kwic-worked-change',
          title: 'Worked Change-Impact Audit: 3 Real Requirement Changes',
          subtitle: 'Tracing exact blast radius across Chronological (Panel A) vs. Parnas (Panel B) designs',
          tag: 'Worked Trace',
          fragments: 1,
          takeaway:
            'Under realistic requirement changes, chronological decomposition breaks 4/4 modules while Parnas decomposition isolates each edit to 1/4 module.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto' }}>
                <div className="panel-box-title">Change-Impact Matrix (KWIC Architecture Stress Test)</div>
                <table className="state-trace-table" style={{ width: '100%', fontSize: '0.79rem' }}>
                  <thead>
                    <tr>
                      <th>Volatile Requirement Change</th>
                      <th style={{ color: 'var(--danger)' }}>A. Chronological (Flowchart)</th>
                      <th style={{ color: 'var(--ok)' }}>B. Parnas Information Hiding</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>1. Storage:</strong> Move lines from in-RAM <span className="mono">char[][]</span> to
                        disk-backed <span className="mono">mmap</span> index
                      </td>
                      <td>
                        <strong style={{ color: 'var(--danger)' }}>4 / 4 broken:</strong> Input, Shifter, Alphabetizer,
                        and Output all index raw RAM arrays directly.
                      </td>
                      <td>
                        <strong style={{ color: 'var(--ok)' }}>1 / 4 touched:</strong> Only{' '}
                        <span className="mono">LineStorage</span> changes; <span className="mono">wordCount()</span> and{' '}
                        <span className="mono">char()</span> interfaces hold.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>2. Shift Representation:</strong> Replace eager copied shift strings with lazy{' '}
                        <span className="mono">(line_idx, offset)</span> pointers
                      </td>
                      <td>
                        <strong style={{ color: 'var(--danger)' }}>3–4 / 4 broken:</strong> Shifter output table format
                        changes, breaking Alphabetizer &amp; Output readers.
                      </td>
                      <td>
                        <strong style={{ color: 'var(--ok)' }}>1 / 4 touched:</strong> Only{' '}
                        <span className="mono">CircularShifter</span> changes internals behind{' '}
                        <span className="mono">shiftChar(id, pos)</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>3. Sort Policy:</strong> Switch from raw ASCII byte order to locale-aware Unicode collation
                      </td>
                      <td>
                        <strong style={{ color: 'var(--danger)' }}>3–4 / 4 broken:</strong> Alphabetizer assumes fixed
                        1-byte ASCII offsets; Input/Output encoding leaks collide.
                      </td>
                      <td>
                        <strong style={{ color: 'var(--ok)' }}>1 / 4 touched:</strong> Only{' '}
                        <span className="mono">Alphabetizer</span> swaps its comparator; storage and shifter stay blind to
                        collation rules.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="How to Run a Change-Impact Audit in Design Reviews">
                  Before approving an RFC or folder structure, write down the top 3 changes product or infrastructure
                  will likely demand over the next 12 months (new payment provider, multi-currency rounding, read-replica
                  routing). Trace how many modules each change touches—if the answer is &ldquo;all of them,&rdquo; your
                  boundaries are temporal, not Parnas-modular.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through each row of the matrix carefully:
              </p>
              <ul>
                <li>
                  <strong>Change 1 (RAM to disk/mmap):</strong> When the input grows too large for memory, Panel A
                  collapses because every module assumed array indexing in RAM. Panel B isolates the swap inside{' '}
                  <code>LineStorage</code>.
                </li>
                <li>
                  <strong>Change 2 (Eager vs. lazy shifts):</strong> Copying every circular rotation explodes memory by a
                  factor equal to the words per line. Switching to <code>(line_idx, offset)</code> tuples saves RAM, and
                  in Panel B only <code>CircularShifter</code> ever knew whether shifts were stored or computed on the
                  fly.
                </li>
                <li>
                  <strong>Change 3 (ASCII to locale sort):</strong> Collation rules (treating <code>é</code> near{' '}
                  <code>e</code>, ignoring case) belong purely to <code>Alphabetizer</code> in Panel B, whereas Panel
                  A tangled byte-level assumptions across input, shift, and sort.
                </li>
              </ul>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-02-connascence-taxonomy',
      number: '2.1.2',
      title: 'Coupling, Cohesion & Meilir Page-Jones’s Connascence Taxonomy',
      depth: 'mechanism',
      summary:
        'Moving beyond vague "loose coupling" by classifying all 5 Static and 4 Dynamic forms of Connascence and refactoring strong runtime coupling into weak compile-time contracts.',
      terms: ['Connascence', 'Static Connascence', 'Dynamic Connascence', 'Cohesion'],
      slides: [
        {
          id: 'swe-02-s2a-coupling-cohesion-primer',
          title: 'Primer: Coupling, Cohesion & What Connascence Actually Means',
          subtitle: 'Replacing vague "this feels tightly coupled" design-review feedback with an exact diagnostic test',
          tag: 'Concept Primer',
          fragments: 2,
          takeaway:
            'Two components are connascent if changing one forces you to change the other to keep the system correct; Static coupling is caught early, Dynamic coupling fails in production.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Three Foundational Ideas</div>
                <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>Coupling</span>
                    <span>How strongly two separate modules depend on each other&apos;s details (cross-boundary dependency).</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>Cohesion</span>
                    <span>How closely related the responsibilities <em>inside</em> a single module are (change together for one reason).</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>Connascence</span>
                    <span>
                      Latin for &ldquo;born together&rdquo;: components A and B are connascent if modifying A forces
                      modifying B to preserve correctness.
                    </span>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Static Connascence (Lexical / Compile-Time)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Discoverable by reading source code, running a compiler/typechecker, or using a linter. Example:
                      renaming a function or changing an argument type causes a fast build error before code ever ships.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Dynamic Connascence (Runtime Execution)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Invisible to the compiler—only manifests when code executes in a specific sequence, timing window,
                      or shared mutable state. Example: forgetting <span className="mono">init()</span> before{' '}
                      <span className="mono">run()</span> compiles cleanly and crashes at 2 AM.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Why Connascence Beats Vague Coupling Talk">
                  Saying &ldquo;Module A and B are coupled&rdquo; tells nobody what to fix. Saying &ldquo;Module A and B
                  share Dynamic Execution Connascence (CoE) and Static Meaning Connascence (CoM)&rdquo; points directly
                  to the refactor.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why Meilir Page-Jones coined Connascence in 1992: &ldquo;coupling&rdquo; is a scalar buzzword
                (&ldquo;high&rdquo; vs. &ldquo;low&rdquo;), whereas real codebases have completely different kinds of
                dependencies.
              </p>
              <p>
                Always ask two questions about any dependency between two pieces of code: (1) If I change one, does the
                other break? (2) Does the compiler catch that break immediately, or does it lurk silently until runtime
                concurrency or production traffic hits it? That distinction separates Static from Dynamic connascence.
              </p>
            </div>
          ),
        },
        {
          id: 'swe-02-s2-nine-connascence',
          title: 'All 9 Forms of Connascence (5 Static + 4 Dynamic)',
          subtitle: 'Ordered from weakest and safest (CoN) to strongest and most hazardous (CoI)',
          tag: 'Taxonomy',
          fragments: 2,
          takeaway:
            'Dynamic connascence (Execution, Timing, Value, Identity) is far more dangerous than Static connascence because compilers cannot catch it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Static Connascence (Lexical / Compile-Time)</div>
                  <div className="kv-list" style={{ fontSize: '0.76rem' }}>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>1. Name (CoN)</span>
                      <span>
                        <span className="mono">user.email</span> — agree on identifier name (weakest)
                      </span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>2. Type (CoT)</span>
                      <span>
                        <span className="mono">charge(amt: Money)</span> — agree on parameter/return type
                      </span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>3. Meaning (CoM)</span>
                      <span>
                        <span className="mono">if status == 2: # Backordered</span> — magic constants
                      </span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>4. Position (CoP)</span>
                      <span>
                        <span className="mono">mkUser(&quot;Ada&quot;, &quot;a@x&quot;, true, false)</span> — arg order
                      </span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>5. Algorithm (CoA)</span>
                      <span>
                        <span className="mono">hmac_sha256(k, msg)</span> — producer &amp; verifier match
                      </span>
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Dynamic Connascence (Runtime Execution)</div>
                  <div className="kv-list" style={{ fontSize: '0.76rem' }}>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>6. Execution (CoE)</span>
                      <span>
                        <span className="mono">c.connect(); c.send()</span> — call sequence matters
                      </span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>7. Timing (CoTm)</span>
                      <span>
                        <span className="mono">put(k, ttl=50ms); sleep(10ms)</span> — race / timing
                      </span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>8. Value (CoV)</span>
                      <span>
                        <span className="mono">order.total == sum(items)</span> — cross-table invariant
                      </span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>9. Identity (CoI)</span>
                      <span>
                        <span className="mono">a.cache is b.cache</span> — must mutate exact same object
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Compiler Catchability Divide</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Levels <strong>1–2 (CoN, CoT)</strong> are verified automatically by compilers and IDEs. Levels{' '}
                    <strong>3–5 (CoM, CoP, CoA)</strong> sit in source code—you can spot them with grep or code review,
                    though swapping two <span className="mono">int</span> args still compiles. Levels{' '}
                    <strong>6–9 (CoE, CoTm, CoV, CoI)</strong> are runtime-only and require execution traces, integration
                    tests, or production outages to uncover.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="The Silent Failure Trap of CoP + CoM">
                  Positional arguments of the same primitive type (like <span className="mono">create(cust_id, org_id)</span>)
                  plus magic numbers (<span className="mono">flag == 2</span>) compile cleanly when miswired—and silently
                  corrupt billing or permissions data until a customer files a ticket.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through all 9 forms in ascending strength so you can spot each one in real PRs:
              </p>
              <ol>
                <li>
                  <strong>CoN (Name):</strong> Unavoidable baseline—to call <code>user.email</code>, both sides agree on{' '}
                  <code>email</code>.
                </li>
                <li>
                  <strong>CoT (Type):</strong> Slightly stronger—both agree <code>amount</code> is <code>Money</code>,
                  which IDE refactors handle cleanly.
                </li>
                <li>
                  <strong>CoM (Meaning):</strong> Magic numbers or sentinel strings (<code>status == 2</code>,{' '}
                  <code>&quot;N/A&quot;</code>) where two files silently agree on what a value means.
                </li>
                <li>
                  <strong>CoP (Position):</strong> Positional function arguments, tuple unpacks, or CSV columns where
                  reordering breaks callers.
                </li>
                <li>
                  <strong>CoA (Algorithm):</strong> Token signer and verifier must share the exact same hash/canonicalization
                  algorithm.
                </li>
                <li>
                  <strong>CoE (Execution):</strong> Order of calls matters (e.g., <code>set_tax_region()</code> before{' '}
                  <code>quote()</code>).
                </li>
                <li>
                  <strong>CoTm (Timing):</strong> Correctness depends on wall-clock timing, TTL expiry, or async task
                  racing.
                </li>
                <li>
                  <strong>CoV (Value):</strong> Two separate fields, caches, or databases must hold matching values
                  (e.g., denormalized <code>order.total</code> and line-item sum).
                </li>
                <li>
                  <strong>CoI (Identity):</strong> Two modules must hold a pointer to the <em>exact same</em> mutable
                  singleton or cache instance in memory—the strongest, hardest-to-test coupling.
                </li>
              </ol>
            </div>
          ),
          references: [
            {
              label: 'Comparing Techniques by Means of Encapsulation and Connascence',
              authors: 'Meilir Page-Jones',
              venue: 'Communications of the ACM, Vol. 35, No. 9',
              year: 1992,
            },
          ],
        },
        {
          id: 'swe-02-s2b-weakening-refactor',
          title: 'Weakening Strong Connascence: Worked Refactoring',
          subtitle: 'Converting runtime Execution (CoE), Meaning (CoM), and Position (CoP) into compile-time Name (CoN) & Type (CoT)',
          tag: 'Code Walkthrough',
          fragments: 2,
          takeaway:
            'Strong cross-boundary connascence can almost always be systematically weakened into explicit types, keyword fields, and stateless values.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Weakening Connascence Across Module Boundaries"
                filename="billing_boundary.py"
                language="python"
                code={CONNASCENCE_REFACTOR_CODE}
                steps={[
                  {
                    title: '1. Strong Static Coupling (CoP + CoM)',
                    lines: [1, 2, 3, 4, 5],
                    tag: 'Static Hazard',
                    explanation:
                      'Swapping region_code and cust_id compiles silently (CoP), and integer 2 is an undocumented magic code for Enterprise 15% off (CoM).',
                  },
                  {
                    title: '2. Hidden Temporal Coupling (CoE)',
                    lines: [7, 8, 9],
                    tag: 'Dynamic Hazard',
                    explanation:
                      'Calling billing.quote() before billing.set_tax_region("EU") silently uses stale tax state—a classic Dynamic Execution (CoE) bug.',
                  },
                  {
                    title: '3. Weakening to Name (CoN) & Type (CoT)',
                    lines: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
                    tag: 'Refactored',
                    explanation:
                      'DiscountTier Enum turns CoM into CoT; keyword-only parameters (*) turn CoP into CoN; passing region into quote_invoice() eliminates CoE completely.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">The Connascence Weakening Playbook</div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>CoP → CoN</span>
                      <span>Replace positional parameter lists with keyword-only args or named request DTO structs.</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>CoM → CoT</span>
                      <span>Replace magic integers/strings with explicit <span className="mono">Enum</span> or tagged union types.</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>CoE → CoT/CoN</span>
                      <span>Eliminate hidden setter state by passing required context directly into the pure function call.</span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Cohesion as the Dual of Coupling">
                  High cohesion means elements that change for the same business reason sit together inside one module,
                  allowing strong connascence (e.g., CoA or CoE) to remain safely <em>local</em> while crossing module
                  boundaries only as weak CoN/CoT contracts.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Step through <code>billing_boundary.py</code> carefully:
              </p>
              <ol>
                <li>
                  <strong>Lines 2–4:</strong> Notice how <code>calc_invoice</code> takes four untyped positional arguments.
                  A caller passing <code>("EU", 101, 5000, 2)</code> instead of <code>(101, "EU", 5000, 2)</code> might
                  only fail at runtime—or worse, charge the wrong account.
                </li>
                <li>
                  <strong>Lines 7–9:</strong> <code>process_order</code> relies on hidden mutable state inside{' '}
                  <code>billing</code>. Nothing in the signature tells the next developer that{' '}
                  <code>set_tax_region</code> must precede <code>quote</code>.
                </li>
                <li>
                  <strong>Lines 12–20:</strong> By introducing <code>DiscountTier</code>, distinct domain types (
                  <code>CustomerId</code>, <code>Region</code>, <code>Money</code>), and Python&apos;s{' '}
                  <code>*</code> keyword-only separator, every bug class above becomes a fast compile-time or static
                  type-check error.
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-02-connascence-calculus-metrics',
      number: '2.1.3',
      title: 'Connascence Calculus (Strength × Locality × Degree) & Package Metrics',
      depth: 'internals',
      summary:
        'Scoring architectural coupling along Strength, Locality, and Degree, applying Page-Jones’s refactoring laws, and evaluating Instability (I), Abstractness (A), and Distance from Main Sequence (D).',
      terms: ['Strength x Locality x Degree', 'Afferent Coupling', 'Efferent Coupling', 'Main Sequence Distance'],
      slides: [
        {
          id: 'swe-02-s3a-calculus-axes-primer',
          title: 'The 3 Axes of Connascence & Page-Jones’s 3 Rules',
          subtitle: 'Why context determines whether coupling is harmless or catastrophic',
          tag: 'Calculus Primer',
          fragments: 2,
          takeaway:
            'Strong connascence inside a private helper (high locality, degree 1) is harmless cohesion; even moderate connascence across 12 services (low locality, high degree) is dangerous.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Three Axes &amp; Three Refactoring Rules</div>
                <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>1. Strength</span>
                    <span>How hard the coupling is to fix safely (CoN weakest → CoI strongest).</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>2. Locality</span>
                    <span>How far apart the coupled pieces sit: same function &lt; same module &lt; cross-module &lt; cross-service.</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>3. Degree</span>
                    <span>How many callers or sites share that dependency (1 caller vs. 40 callers).</span>
                  </div>
                  <div className="kv-row">
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>Page-Jones Rules</span>
                    <span>
                      (1) Encapsulate to cut overall connascence; (2) weaken any connascence crossing boundaries; (3)
                      strong connascence <em>inside</em> a boundary is fine!
                    </span>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Harmless: Local CoP (Degree = 1)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A private <span className="mono">_swap(arr, i, j)</span> helper inside one 40-line sorting module
                      uses positional args (<span className="mono">CoP</span>) with <span className="mono">degree = 1</span>.
                      Zero cross-module risk—do not over-engineer it!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Catastrophic: Cross-Service CoM (Degree = 12)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Magic <span className="mono">status == 2</span> (<span className="mono">CoM</span>) interpreted
                      independently by <span className="mono">12</span> separate services. Renumbering status codes
                      requires a 12-team lockstep deploy!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Strong Inside = Cohesion; Strong Outside = Fragility">
                  Never refactor local coupling blindly. Focus your refactoring budget where{' '}
                  <strong>Strength × Degree</strong> crosses a module or service boundary (low locality).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                A common beginner mistake after learning Connascence is trying to eliminate every positional parameter in
                private 5-line helpers. That wastes effort and adds boilerplate without reducing system risk.
              </p>
              <p>
                Page-Jones&apos;s three-axis calculus (<strong>Strength × Locality × Degree</strong>) tells you where
                to spend engineering time: high strength + low locality (across module/service walls) + high degree
                (many callers) is where production incidents happen.
              </p>
            </div>
          ),
        },
        {
          id: 'swe-02-s3-calculus-metrics',
          title: 'Martin’s Stability–Abstractness Metrics & Risk Multipliers',
          subtitle: 'Quantifying incoming vs. outgoing package dependencies with worked numbers',
          tag: 'Internals & Metrics',
          fragments: 1,
          takeaway:
            'Healthy cores sit near the Main Sequence (A + I = 1): heavily depended-on modules (low I) should be abstract/interface-heavy (high A) so concrete implementations can evolve.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Derivation
                  title="Quantitative Module Coupling & Main Sequence Distance"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Instability (I) from Ca & Ce',
                      tex: 'I = \\frac{C_e}{C_a + C_e} = \\frac{1}{3 + 1} = 0.25',
                      note: 'Ca = incoming dependents (who imports me); Ce = outgoing dependencies (who I import). Example: 3 callers, 1 dependency -> I = 0.25 (fairly stable).',
                    },
                    {
                      label: '2. Abstractness (A) of Module Surface',
                      tex: 'A = \\frac{N_{\\text{abstract/interfaces}}}{N_{\\text{total types}}} = \\frac{2}{8} = 0.25',
                      note: 'Pure interfaces/traits have A = 1; all concrete classes have A = 0. Example: 2 interfaces out of 8 types -> A = 0.25.',
                    },
                    {
                      label: '3. Distance from Main Sequence (D)',
                      tex: 'D = |A + I - 1| = |0.25 + 0.25 - 1| = 0.50',
                      note: 'Healthy modules sit near A + I = 1 (D ≈ 0). If A had been 0.75 with I = 0.25, then D = |0.75 + 0.25 - 1| = 0.00 (ideal!).',
                    },
                  ]}
                />

                <MetricChart
                  title="Connascence Risk Multipliers (Rule of Thumb)"
                  defaultScale="linear"
                  items={[
                    { label: 'Name (CoN) · Local · deg=2', value: 2, displayValue: 'Risk 2 (Ideal)', tone: 'ok' },
                    { label: 'Type (CoT) · Cross-Mod · deg=5', value: 10, displayValue: 'Risk 10', tone: 'accent' },
                    { label: 'Meaning (CoM) · Cross-Mod · deg=9', value: 27, displayValue: 'Risk 27', tone: 'warn' },
                    { label: 'Execution (CoE) · Cross-Mod · deg=6', value: 54, displayValue: 'Risk 54', tone: 'danger' },
                    { label: 'Identity/Timing · Cross-Svc · deg=8', value: 100, displayValue: 'Risk 100+', tone: 'danger' },
                  ]}
                  footnote="Risk grows with Strength (CoN..CoI) x Degree (callers) / Locality (same fn < same module < cross-service)."
                />
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="Stable Dependencies & Stable Abstractions Principles">
                  Depend in the direction of stability (<MathFormula tex="I" /> should decrease along dependency arrows).
                  Modules with high incoming fan-in (<MathFormula tex="C_a \gg C_e" />, so <MathFormula tex="I \to 0" />)
                  must expose stable interfaces (<MathFormula tex="A \to 1" />) rather than concrete database structs.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                A quick mnemonic for Robert C. Martin&apos;s package metrics:
              </p>
              <ul>
                <li>
                  <strong>Afferent (<MathFormula tex="C_a" />):</strong> <em>A</em>rriving arrows—how many outside
                  modules import this module. High <MathFormula tex="C_a" /> makes a module hard to change because many
                  callers depend on it.
                </li>
                <li>
                  <strong>Efferent (<MathFormula tex="C_e" />):</strong> <em>E</em>xiting arrows—how many outside modules
                  this module imports. High <MathFormula tex="C_e" /> gives a module many reasons to break when
                  upstreams change.
                </li>
                <li>
                  <strong>Worked Check:</strong> If a module has <MathFormula tex="C_a = 3, C_e = 1" />, then{' '}
                  <MathFormula tex="I = 1 / 4 = 0.25" />. To sit on the Main Sequence (<MathFormula tex="A + I = 1" />),
                  it should have <MathFormula tex="A \approx 0.75" /> (mostly stable interfaces). With only{' '}
                  <MathFormula tex="A = 0.25" />, its distance <MathFormula tex="D = 0.50" /> signals rising rigidity.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-02-s3b-zones-and-check',
          title: 'Zone of Pain vs. Zone of Uselessness & Diagnostic Check',
          subtitle: 'Recognizing architectural failure extremes on the Abstractness–Instability plane',
          tag: 'Diagnosis & Check',
          fragments: 1,
          takeaway:
            'Concrete packages with massive incoming fan-in (D ≈ 1 near A=0, I=0) trap teams in the Zone of Pain; unused pure-interface packages (A=1, I=1) rot in the Zone of Uselessness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Two Failure Zones on the Abstractness–Instability Plane</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                    fontSize: '0.79rem',
                  }}
                >
                  <div
                    style={{
                      minWidth: 0,
                      padding: '0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--danger-soft)',
                      border: '1px solid var(--danger-border)',
                    }}
                  >
                    <strong style={{ color: 'var(--danger)' }}>Zone of Pain (A = 0, I = 0, D = 1)</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.5 }}>
                      A rigid, concrete utility or shared DB-entity package with massive <MathFormula tex="C_a" />{' '}
                      (everybody imports it) and zero abstraction. Any schema or helper tweak cascades across the
                      entire repository.
                    </div>
                  </div>
                  <div
                    style={{
                      minWidth: 0,
                      padding: '0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--warn-soft)',
                      border: '1px solid var(--warn-border)',
                    }}
                  >
                    <strong style={{ color: 'var(--warn)' }}>Zone of Uselessness (A = 1, I = 1, D = 1)</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.5 }}>
                      Over-engineered abstract factories and interfaces that nothing depends on (<MathFormula tex="C_a = 0" />).
                      Pure indirection tax without any real consumer or variation point.
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  prompt="A payments monolith has a shared concrete DbRowUtils package (A = 0.05) that 22 downstream domain modules import directly (Ca = 22, Ce = 1). Which diagnosis and remedy follow directly from Connascence and Martin's Main Sequence?"
                  scenario="Quarterly architecture health audit on a 400k-LOC backend."
                  options={[
                    {
                      id: 'a',
                      label:
                        'It sits in the Zone of Pain (I = 0.04, A = 0.05, D = 0.91); invert dependencies behind stable domain interfaces or encapsulate storage secrets inside owning Parnas modules.',
                    },
                    { id: 'b', label: 'It sits in the Zone of Uselessness; delete the interfaces to raise A to 1.0.' },
                    { id: 'c', label: 'Convert DbRowUtils into a standalone HTTP microservice immediately to cut Ca to 0.' },
                    { id: 'd', label: 'Replace all named fields in DbRowUtils with positional tuple returns to shrink payload size.' },
                  ]}
                  correctId="a"
                  explanation="With Ca = 22 and Ce = 1, Instability I = 1/(22+1) = 0.043 (maximally depended-upon) while Abstractness A = 0.05 (concrete), giving D = |0.05 + 0.043 - 1| = 0.91 (Zone of Pain). Extracting it to an HTTP service without hiding data secrets just turns compile-time coupling into network-coupled distributed monolith pain."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Step-by-step arithmetic for the <code>DbRowUtils</code> audit:
              </p>
              <ol>
                <li>
                  <strong>Compute Instability:</strong> <MathFormula tex="I = C_e / (C_a + C_e) = 1 / (22 + 1) = 1 / 23 \approx 0.043" />.
                  Near-zero <MathFormula tex="I" /> means 22 modules break if this package changes.
                </li>
                <li>
                  <strong>Check Abstractness:</strong> <MathFormula tex="A = 0.05" /> means 95% of its types are concrete
                  classes/structs rather than stable interfaces.
                </li>
                <li>
                  <strong>Compute Main Sequence Distance:</strong>{' '}
                  <MathFormula tex="D = |A + I - 1| = |0.05 + 0.043 - 1| = |-0.907| \approx 0.91" />. Since{' '}
                  <MathFormula tex="A \approx 0" /> and <MathFormula tex="I \approx 0" />, it is deep inside the{' '}
                  <strong>Zone of Pain</strong>.
                </li>
                <li>
                  <strong>Why B, C, D fail:</strong> (B) Deleting interfaces lowers <MathFormula tex="A" /> toward 0, not
                  1; (C) Turning a shared DB helper into an HTTP service multiplies latency without fixing data
                  ownership; (D) Positional tuples upgrade weak <code>CoN</code> into brittle <code>CoP</code>.
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
  ],
};
