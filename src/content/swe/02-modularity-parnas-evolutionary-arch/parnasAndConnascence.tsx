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
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Parnas 1972 KWIC decomposition: Chronological Flowchart leaking packed array format across 4 modules versus Information Hiding encapsulating each volatile secret"
    >
      {/* Left: Chronological Flowchart */}
      <rect x="14" y="12" width="384" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="206" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Chronological Flowchart (Temporal)
      </text>
      <text x="206" y="50" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Decomposed by execution order: Input → Shift → Sort → Output
      </text>

      <rect x="30" y="64" width="166" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="113" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Input (reads char[][])
      </text>

      <rect x="216" y="64" width="166" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="299" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Circular Shift
      </text>

      <rect x="30" y="114" width="166" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="113" y="136" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Alphabetizer
      </text>

      <rect x="216" y="114" width="166" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="299" y="136" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        4. Output Formatter
      </text>

      <rect x="30" y="166" width="352" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--danger)" strokeDasharray="4 3" />
      <text x="206" y="186" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Shared Secret Leak: Packed Memory Array Layout
      </text>
      <text x="206" y="204" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Changing storage from in-RAM char[] to disk-backed index breaks ALL 4 modules!
      </text>

      {/* Right: Parnas Information Hiding */}
      <rect x="420" y="12" width="386" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="613" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Parnas (1972) Information Hiding
      </text>
      <text x="613" y="50" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Each module hides one likely-to-change design decision (&ldquo;secret&rdquo;)
      </text>

      <rect x="436" y="64" width="170" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="521" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        LineStorage
      </text>
      <text x="521" y="102" textAnchor="middle" fontSize="8.3" fill="var(--text)">
        Secret: RAM vs. Disk layout
      </text>

      <rect x="620" y="64" width="170" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="705" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        CircularShifter
      </text>
      <text x="705" y="102" textAnchor="middle" fontSize="8.3" fill="var(--text)">
        Secret: Materialize vs. Index
      </text>

      <rect x="436" y="130" width="170" height="54" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="521" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Alphabetizer
      </text>
      <text x="521" y="168" textAnchor="middle" fontSize="8.3" fill="var(--text)">
        Secret: Lazy vs. Eager Sort
      </text>

      <rect x="620" y="130" width="170" height="54" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="705" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        MasterControl + IO
      </text>
      <text x="705" y="168" textAnchor="middle" fontSize="8.3" fill="var(--text)">
        Secret: Parsing &amp; Formatting
      </text>

      <rect x="436" y="194" width="354" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="212" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Change RAM layout or lazy indexing → ONLY 1 module edited; interfaces stable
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
          id: 'swe-02-s1-kwic',
          title: 'The KWIC Proof: Secrets vs. Flowchart Steps',
          subtitle: 'David Parnas (CACM 1972): "Every module is characterized by its knowledge of a design decision which it hides from all others"',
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
                    <div className="panel-box-title">Why Temporal Decomposition Fails</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Splitting an order pipeline into <span className="mono">Step1Parse → Step2Validate → Step3Save</span>{' '}
                      looks neat on a whiteboard, but every step must know the exact internal layout of the order
                      payload. A single schema tweak forces coordinated edits across every step.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Modules as Work Assignments</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Parnas framed modules not just as runtime files, but as <strong>independent human work assignments</strong>.
                      If Team A cannot swap <span className="mono">LineStorage</span> from in-memory arrays to an mmap
                      index without telling Team B, the module boundary failed.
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
                In the classic 1972 KWIC (Key Word In Context) problem, the program reads lines, computes all circular
                word shifts, sorts them alphabetically, and prints the index. Notice that in Parnas&apos;s second
                decomposition, <code>CircularShifter</code> does not even have to store shifted strings in RAM—it can
                hide an <code>(line_idx, word_offset)</code> pair behind the exact same query interface{' '}
                <code>char(shift_id, pos)</code>. That freedom to trade space for time inside one module without
                recompiling callers is the essence of information hiding.
              </p>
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
          id: 'swe-02-s2-nine-connascence',
          title: 'All 9 Forms of Connascence (Static & Dynamic Hierarchy)',
          subtitle: 'Two components are connascent if a change in one requires modifying the other to preserve correctness',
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
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>1. Name (CoN)</span>
                      <span>Must agree on identifier/field name (weakest)</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>2. Type (CoT)</span>
                      <span>Must agree on parameter/return type</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>3. Meaning (CoM)</span>
                      <span>Magic values: <span className="mono">status == 2</span> = Backordered</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>4. Position (CoP)</span>
                      <span>Positional args/CSV columns: <span className="mono">fn(a, b, c)</span></span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>5. Algorithm (CoA)</span>
                      <span>Producer &amp; verifier must share exact hash/HMAC</span>
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Dynamic Connascence (Runtime Execution)</div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>6. Execution (CoE)</span>
                      <span>Order matters: <span className="mono">init()</span> must precede <span className="mono">run()</span></span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>7. Timing (CoTm)</span>
                      <span>Race windows, cache TTLs, async sleep hacks</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>8. Value (CoV)</span>
                      <span>Distributed invariants across fields/DBs</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>9. Identity (CoI)</span>
                      <span>Must reference the exact same mutable instance</span>
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <CodeWalkthrough
                  title="Weakening Connascence Across Module Boundaries"
                  filename="billing_boundary.py"
                  language="python"
                  code={CONNASCENCE_REFACTOR_CODE}
                  steps={[
                    {
                      title: 'Hidden Positional, Meaning & Execution Coupling',
                      lines: [1, 2, 3, 4, 5, 6, 7, 8, 9],
                      tag: 'Strong Coupling',
                      explanation:
                        'Callers break silently if two adjacent arguments are swapped (CoP), if integer 2 changes meaning (CoM), or if set_tax_region() is forgotten before quote() (CoE).',
                    },
                    {
                      title: 'Weakening to Name (CoN) & Type (CoT)',
                      lines: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
                      tag: 'Refactored',
                      explanation:
                        'Keyword-only parameters turn CoP into CoN; DiscountTier Enum turns CoM into CoT; passing region into quote_invoice() eliminates temporal CoE completely.',
                    },
                  ]}
                />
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
                Introduced by Meilir Page-Jones (1992 / 1996, <em>What Every Programmer Should Know About Object-Oriented
                Design</em>), Connascence gives engineers a precise vocabulary to replace hand-wavy &ldquo;this feels
                coupled&rdquo; feedback in design reviews. Notice the bright dividing line between levels 1–5 (discoverable
                by static analysis or reading source) and levels 6–9 (only observable at runtime, often under load or
                concurrency).
              </p>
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
          id: 'swe-02-s3-calculus-metrics',
          title: 'The 3 Axes of Connascence & Martin’s Stability–Abstractness Metrics',
          subtitle: 'Strong connascence is harmless inside a 30-line module and catastrophic across 12 services',
          tag: 'Internals & Metrics',
          fragments: 2,
          takeaway:
            'Minimize connascence risk across boundaries by reducing Strength (Dynamic -> Static -> Name), keeping strong coupling Local, and limiting Degree (fan-out).',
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
                      label: '1. Instability (I) from Afferent/Efferent Edges',
                      tex: 'I = \\frac{C_e}{C_a + C_e} \\in [0, 1]',
                      note: 'Ca = incoming dependents (responsibilities); Ce = outgoing dependencies. I=0 is maximally stable (hard to change); I=1 is maximally instable.',
                    },
                    {
                      label: '2. Abstractness (A) of Module Surface',
                      tex: 'A = \\frac{N_{\\text{abstract/interfaces}}}{N_{\\text{total types}}} \\in [0, 1]',
                      note: 'Pure interfaces/traits have A=1; concrete implementation modules have A=0.',
                    },
                    {
                      label: '3. Distance from Main Sequence (D)',
                      tex: 'D = |A + I - 1| \\in [0, 1]',
                      note: 'Healthy modules sit near A + I = 1 (D ≈ 0): stable cores are abstract; concrete edges are volatile.',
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
                <div className="panel-box">
                  <div className="panel-box-title">Two Failure Zones on the Abstractness–Instability Plane</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.65rem',
                      fontSize: '0.79rem',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ color: 'var(--danger)' }}>Zone of Pain (A = 0, I = 0, D = 1):</strong>
                      <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        A rigid, concrete utility or shared DB-entity module with massive <MathFormula tex="C_a" /> (everybody
                        imports it) and zero abstraction. Any change cascades across the entire repo.
                      </div>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ color: 'var(--warn)' }}>Zone of Uselessness (A = 1, I = 1, D = 1):</strong>
                      <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        Over-engineered abstract factories and interfaces that nothing depends on (<MathFormula tex="C_a = 0" />).
                        Pure indirection tax without any variation point.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <CheckQuestion
                  prompt="A payments monolith has a shared concrete `DbRowUtils` package (`A = 0.05`) that 22 downstream domain modules import directly (`Ca = 22, Ce = 1`). Which diagnosis and remedy follow directly from Connascence and Martin's Main Sequence?"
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
                  explanation="With Ca = 22 and Ce = 1, Instability I = 1/(22+1) = 0.043 (maximally stable/depended-upon) while Abstractness A = 0.05 (concrete), giving D = |0.05 + 0.043 - 1| = 0.91 (Zone of Pain). Extracting it to an HTTP service without hiding data secrets just turns compile-time coupling into network-coupled distributed monolith pain."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how Connascence and Robert C. Martin&apos;s Stability Metrics reinforce each other:
              </p>
              <ul>
                <li>
                  <strong>Stable Dependencies Principle:</strong> Depend in the direction of stability (<MathFormula tex="I" />{' '}
                  should decrease along dependency arrows).
                </li>
                <li>
                  <strong>Connascence Locality Rule:</strong> Having <code>CoA</code> (shared algorithm) between two
                  private helpers inside <code>LineStorage</code> is totally fine—high locality keeps blast radius near
                  zero. Having <code>CoA</code> or <code>CoM</code> duplicated across 9 separate microservices is a
                  ticking outage.
                </li>
              </ul>
            </div>
          ),
        },
      ],
    },
  ],
};
