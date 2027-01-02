import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
} from '@/primitives';

function SrpActorsSvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram showing one God Employee class serving three conflicting actors versus three cohesive modules aligned by axis of change"
    >
      <defs>
        <marker id="srpRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="srpOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: One tangled class */}
      <rect x="20" y="18" width="350" height="198" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="195" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        3 Actors -&gt; 1 Tangled Class (SRP Violated)
      </text>

      <rect x="38" y="64" width="90" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="83" y="84" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
        CFO (Pay)
      </text>
      <rect x="38" y="108" width="90" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="83" y="128" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
        COO (Hours)
      </text>
      <rect x="38" y="152" width="90" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="83" y="172" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
        CTO (DB)
      </text>

      <rect x="184" y="66" width="166" height="118" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="267" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Employee
      </text>
      <text x="267" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        calculatePay()
      </text>
      <text x="267" y="135" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        reportHours()
      </text>
      <text x="267" y="154" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        saveToSql()
      </text>
      <text x="267" y="173" textAnchor="middle" fontSize="9.5" fill="var(--danger)">
        shared regularHours()!
      </text>

      <path d="M 128 80 L 180 96" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#srpRed)" />
      <path d="M 128 124 L 180 124" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#srpRed)" />
      <path d="M 128 168 L 180 152" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#srpRed)" />

      {/* Right: Split by actor */}
      <rect x="410" y="18" width="350" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="585" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        1 Actor -&gt; 1 Module (Axis of Change)
      </text>

      <rect x="428" y="64" width="84" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="470" y="84" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
        CFO
      </text>
      <rect x="428" y="108" width="84" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="470" y="128" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
        COO
      </text>
      <rect x="428" y="152" width="84" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="470" y="172" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">
        CTO
      </text>

      <rect x="556" y="64" width="184" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="648" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        PayCalculator
      </text>
      <rect x="556" y="108" width="184" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="648" y="128" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        HourReporter
      </text>
      <rect x="556" y="152" width="184" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="648" y="172" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        EmployeeRepository
      </text>

      <path d="M 512 80 L 552 80" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#srpOk)" />
      <path d="M 512 124 L 552 124" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#srpOk)" />
      <path d="M 512 168 L 552 168" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#srpOk)" />
      <text x="585" y="203" textAnchor="middle" fontSize="10" fill="var(--ok)">
        Each shares plain EmployeeData DTO — zero merge conflicts
      </text>
    </svg>
  );
}

function DipArrowSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram showing Dependency Inversion Principle inverting the compile-time dependency arrow through a policy-owned interface"
    >
      <defs>
        <marker id="dipRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dipOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Direct concrete dependency */}
      <rect x="20" y="18" width="350" height="178" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="195" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Without DIP (Policy Depends on Detail)
      </text>
      <rect x="85" y="62" width="220" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="195" y="85" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        CheckoutPolicy (High-Level)
      </text>
      <rect x="85" y="138" width="220" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="195" y="161" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        StripeHttpClient (Low-Level)
      </text>
      <path d="M 195 100 L 195 134" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#dipRed)" />
      <text x="260" y="121" fontSize="9.5" fill="var(--danger)">
        imports directly
      </text>

      {/* Right: Inverted */}
      <rect x="410" y="18" width="350" height="178" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="585" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        With DIP (Both Depend on Abstraction)
      </text>
      <rect x="430" y="62" width="146" height="40" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="503" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        CheckoutPolicy
      </text>
      <rect x="602" y="62" width="138" height="40" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="671" y="79" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        PaymentPort
      </text>
      <text x="671" y="93" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        &lt;&lt;interface&gt;&gt;
      </text>
      <rect x="592" y="138" width="158" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="671" y="161" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        StripeHttpClient
      </text>
      <path d="M 576 82 L 598 82" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dipOk)" />
      <path d="M 671 138 L 671 106" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#dipOk)" />
      <text x="503" y="158" textAnchor="middle" fontSize="10" fill="var(--ok)">
        Dependency arrow points UP
      </text>
      <text x="503" y="172" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        toward policy-owned port!
      </text>
    </svg>
  );
}

export const solidAndGraspPrinciplesTopic: Topic = {
  id: 'solid-and-grasp-principles',
  number: '3.1',
  title: 'SOLID, GRASP & Law of Demeter',
  summary:
    'Understanding SRP as one actor/axis of change, applying OCP/ISP/DIP without over-abstraction, mapping GRASP heuristics, and eliminating Law of Demeter train wrecks.',
  status: 'ready',
  sections: [
    {
      id: 'ood-s3-1-srp-cohesion',
      number: '3.1.1',
      title: 'Cohesion, Coupling & SRP as Axis of Change',
      depth: 'concept',
      summary:
        'Why Single Responsibility Principle is NOT "do only one tiny thing" — it means serving one stakeholder group (one reason to change).',
      terms: ['Cohesion', 'Coupling', 'SRP', 'Axis of Change'],
      slides: [
        {
          id: 'ood-3-1-1-primer',
          title: 'The Most Misunderstood Principle in Software Design',
          subtitle: 'Why SRP means "one reason to change" rather than "one function per file"',
          tag: 'Motivation & Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">The Production Merge Disaster</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Finance asks to tweak overtime math in <code>Employee.calculatePay()</code>. The
                    developer extracts a &ldquo;clean&rdquo; shared helper{' '}
                    <code>regularHours()</code>. Overnight, Operations&apos; time-tracking report
                    breaks because <code>reportHours()</code> silently called the same helper!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Plain-English Vocabulary Primer</div>
                  <div className="kv-list">
                    <div>
                      <strong>Cohesion:</strong> how strongly the pieces inside one module belong
                      together (want: <strong>high</strong>).
                    </div>
                    <div>
                      <strong>Coupling:</strong> how heavily two modules depend on each other&apos;s
                      details (want: <strong>low</strong>).
                    </div>
                    <div>
                      <strong>SRP (Single Responsibility Principle):</strong> a module should be
                      responsible to one, and only one, actor (source of requirement changes).
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Common Trap: Over-Fragmentation">
                  SRP does <em>not</em> mean turning one cohesive 80-line class into 20 tiny
                  4-line files. Splitting things that always change together actually{' '}
                  <strong>decreases cohesion</strong> and multiplies jumping between files.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Robert C. Martin later clarified SRP with the phrase: &ldquo;Gather together the
              things that change for the same reasons. Separate those things that change for
              different reasons.&rdquo; When two teams keep causing Git merge conflicts in the exact
              same file, that file is almost certainly violating SRP.
            </p>
          ),
        },
        {
          id: 'ood-3-1-2-svg',
          title: 'Visualizing SRP: Separating Conflicting Actors',
          subtitle: 'Moving from one fragile God class to three independent actor-aligned modules',
          tag: 'Visual Model',
          visual: <SrpActorsSvg />,
          notes: (
            <>
              <p>
                On the left, the CFO, COO, and CTO all funnel edits into one{' '}
                <code>Employee</code> class. A change for payroll risks breaking attendance reports
                or SQL migrations simply because they share code and helpers inside the same box.
              </p>
              <p>
                On the right, each actor owns a focused module operating over a plain{' '}
                <code>EmployeeData</code> record. Now the CFO&apos;s overtime rule change cannot
                accidentally corrupt the COO&apos;s hours report — and both teams ship without
                stepping on each other&apos;s pull requests.
              </p>
            </>
          ),
        },
        {
          id: 'ood-3-1-3-worked',
          title: 'Hand-Worked Example: Splitting an Invoice Service',
          subtitle: 'Grouping four candidate methods by who requests changes to them',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Axis-of-Change Audit on InvoiceManager</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Method</th>
                    <th>Actor Requesting Changes</th>
                    <th>Target Module</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">computeTax(lineItems)</td>
                    <td>Accounting / Tax Compliance</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>InvoicePricing</td>
                  </tr>
                  <tr>
                    <td className="mono">applyDiscount(coupon)</td>
                    <td>Accounting / Pricing Policy</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>InvoicePricing</td>
                  </tr>
                  <tr>
                    <td className="mono">renderPdf(invoice)</td>
                    <td>Design / Brand Marketing</td>
                    <td className="mono" style={{ color: 'var(--accent)' }}>InvoicePdfRenderer</td>
                  </tr>
                  <tr>
                    <td className="mono">saveToPostgres(invoice)</td>
                    <td>Platform / Database Engineering</td>
                    <td className="mono" style={{ color: 'var(--purple)' }}>InvoiceRepository</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Notice that <code>computeTax()</code> and <code>applyDiscount()</code> stay{' '}
              <strong>together</strong> in <code>InvoicePricing</code> because they share the same
              business actor and frequently change together when tax/discount rules evolve. Good
              cohesion groups related rules; it does not atomize blindly.
            </p>
          ),
        },
        {
          id: 'ood-3-1-4-check',
          title: 'Retrieval Check: Identifying the True SRP Axis',
          subtitle: 'Diagnose why two methods belong apart even if they share a noun',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Which symptom best indicates that a class violates the Single Responsibility Principle (SRP)?"
              options={[
                {
                  id: 'a',
                  label: 'The class has more than three methods.',
                  detail: 'Method count is arbitrary; a cohesive value object can have 10 small helpers.',
                },
                {
                  id: 'b',
                  label: 'The class uses private helper functions.',
                  detail: 'Private helpers inside a single actor boundary improve readability.',
                },
                {
                  id: 'c',
                  label: 'Unrelated teams (e.g., billing policy, HTML templating, and SQL schema) routinely edit the same file and break each other.',
                  detail: 'Multiple independent axes of change colliding in one module.',
                },
                {
                  id: 'd',
                  label: 'The class stores two immutable fields instead of one.',
                  detail: 'A DateRange needs both start and end to preserve its invariant.',
                },
              ]}
              correctId="c"
              explanation="SRP tracks axes of change (stakeholders/actors), not line counts. When unrelated teams repeatedly collide in one file, split along those actor boundaries."
            />
          ),
          notes: (
            <p>
              Use Git commit history as a diagnostic! Tools like <em>CodeScene</em> literally flag
              files that churn across unrelated Jira epics as SRP hotspots.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s3-2-ocp-isp-dip-grasp',
      number: '3.1.2',
      title: 'OCP, ISP, DIP & GRASP Heuristics',
      depth: 'mechanism',
      summary:
        'How Open-Closed, Interface Segregation, and Dependency Inversion plug together — paired with Craig Larman’s practical GRASP responsibility rules.',
      terms: ['OCP', 'ISP', 'DIP', 'GRASP'],
      slides: [
        {
          id: 'ood-3-2-1-dip-svg',
          title: 'Dependency Inversion (DIP) Flips the Arrow',
          subtitle: 'High-level business policy owns the interface; low-level I/O plugs into it',
          tag: 'Visual Model',
          visual: <DipArrowSvg />,
          notes: (
            <>
              <p>
                Notice the subtle difference between runtime control flow and{' '}
                <strong>compile-time dependency direction</strong>. At runtime,{' '}
                <code>CheckoutPolicy</code> still calls <code>StripeHttpClient</code>. At compile
                time, however, <code>StripeHttpClient</code> imports and implements{' '}
                <code>PaymentPort</code>, which lives alongside <code>CheckoutPolicy</code>!
              </p>
              <p>
                That single flip unlocks <strong>OCP</strong> (add Adyen or PayPal by writing a new
                plugin class, zero edits to checkout) and keeps unit tests completely free of HTTP
                and SQL libraries.
              </p>
            </>
          ),
        },
        {
          id: 'ood-3-2-2-code',
          title: 'Code Walkthrough: ISP + DIP in Python',
          subtitle: 'Splitting a fat Worker interface into tiny focused protocols owned by the caller',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="DIP + ISP with Focused Python Protocols"
              filename="checkout.py"
              language="python"
              code={`from typing import Protocol

# Tiny caller-owned port (ISP: only what Checkout needs!)
class PaymentPort(Protocol):
    def charge(self, order_id: str, cents: int) -> str: ...

class CheckoutService:
    def __init__(self, payments: PaymentPort) -> None:
        self._payments = payments

    def complete_order(self, order_id: str, total_cents: int) -> str:
        if total_cents <= 0:
            raise ValueError("total must be positive")
        return self._payments.charge(order_id, total_cents)

# Low-level adapter depends UP on the contract shape
class StripeAdapter:
    def charge(self, order_id: str, cents: int) -> str:
        return f"stripe_tx_{order_id}_{cents}"`}
              steps={[
                {
                  title: 'Interface Segregation (ISP): 1-method port',
                  lines: [4, 5],
                  explanation:
                    'CheckoutService only asks for charge() — not refund(), exportCsv(), or rotateWebhookKey(). Clients never depend on methods they do not call.',
                  tag: 'ISP',
                },
                {
                  title: 'Dependency Inversion (DIP): constructor injection',
                  lines: [7, 8, 9],
                  explanation:
                    'CheckoutService never imports Stripe or requests. Any implementation (or test fake) can be supplied at startup.',
                  tag: 'DIP',
                },
                {
                  title: 'Open-Closed (OCP): add new providers without edits',
                  lines: [17, 18, 19],
                  explanation:
                    'Adding AdyenAdapter or FakePaymentPort requires zero changes to CheckoutService.',
                  tag: 'OCP',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look how tightly SRP, OCP, ISP, and DIP reinforce one another: small segregated
              interfaces (ISP) let high-level policies depend on stable abstractions (DIP), which
              in turn lets you add new implementations without editing core policy (OCP).
            </p>
          ),
        },
        {
          id: 'ood-3-2-3-grasp',
          title: 'GRASP Quick Matrix: Who Should Own Each Method?',
          subtitle: 'Five practical heuristics from Craig Larman for day-to-day responsibility assignment',
          tag: 'GRASP Reference',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Core GRASP Patterns (General Responsibility Assignment)</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Pattern</th>
                    <th>One-Line Question It Answers</th>
                    <th>Concrete Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Information Expert</td>
                    <td>Who already holds the data needed?</td>
                    <td><code>Order.total()</code> sums its own line items.</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Creator</td>
                    <td>Who aggregates or initializes object X?</td>
                    <td><code>Order.addLine(sku, qty)</code> constructs <code>LineItem</code>.</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Controller</td>
                    <td>What handles a system-level request?</td>
                    <td><code>CheckoutHandler</code> coordinates domain objects.</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Pure Fabrication</td>
                    <td>Where does logic go if no domain object fits?</td>
                    <td><code>InvoiceRepository</code> handles SQL outside <code>Invoice</code>.</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Protected Variations</td>
                    <td>How do we shield code from likely change?</td>
                    <td>Wrap volatile vendor SDKs behind a stable port.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              While SOLID tells you what <em>good structure</em> looks like, GRASP answers the
              everyday question you hit staring at a blank editor: <em>&ldquo;Which class should
              this new method live on?&rdquo;</em> Start with Information Expert; reach for Pure
              Fabrication when adding persistence or I/O would bloat a clean domain entity.
            </p>
          ),
        },
        {
          id: 'ood-3-2-4-check',
          title: 'Retrieval Check: Interface Segregation & DIP',
          subtitle: 'Choose the best fix for a bloated repository interface',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="A single fat Store interface has 18 methods (reads, writes, admin backups, billing exports). A ReadOnlyAnalytics job only needs getOrderCount(), yet must stub out 17 unused methods. Which principle solves this directly?"
              options={[
                {
                  id: 'a',
                  label: 'Add a default method returning null for the other 17 methods.',
                  detail: 'Hides the coupling and invites silent runtime bugs.',
                },
                {
                  id: 'b',
                  label: 'Merge ReadOnlyAnalytics into the Store class itself.',
                  detail: 'Violates SRP and mixes analytics with storage.',
                },
                {
                  id: 'c',
                  label: 'Keep the 18-method interface because fewer interfaces always mean cleaner code.',
                  detail: 'Forces unnecessary recompiles and painful mocks on every client.',
                },
                {
                  id: 'd',
                  label: 'Apply ISP: extract a focused OrderMetricsReader interface containing only getOrderCount().',
                  detail: 'Clients depend strictly on the narrow capability they actually call.',
                },
              ]}
              correctId="d"
              explanation="Interface Segregation (ISP) says clients should not be forced to depend on methods they do not use. Extracting a narrow reader port shrinks test doubles from 18 methods down to 1."
            />
          ),
          notes: (
            <p>
              Bonus rule of thumb: if you ever write a mock in a unit test and find yourself
              throwing <code>NotImplementedError</code> on 5+ unused methods, ISP is gently tapping
              you on the shoulder.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s3-3-law-of-demeter',
      number: '3.1.3',
      title: 'Law of Demeter & Train-Wreck Coupling',
      depth: 'internals',
      summary:
        'Why reaching through chains of getters leaks internal object graphs, and distinguishing true Demeter violations from fluent builders and pure data pipelines.',
      terms: ['Law of Demeter', 'Train Wreck', 'Tell Dont Ask'],
      slides: [
        {
          id: 'ood-3-3-1-svg',
          title: 'Avoiding Train-Wreck Reach-Through Chains',
          subtitle: 'Talk to your immediate friends, not strangers hiding three hops away',
          tag: 'Visual Model',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Train Wreck (Tight Structural Coupling)
                </div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    fontSize: '0.78rem',
                    overflowX: 'auto',
                  }}
                >
{`// Caller knows 4 internal classes!
const zip = order
  .getCustomer()
  .getPrimaryAddress()
  .getPostalCode()
  .getValue();`}
                </pre>
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Rename or split <code>Address</code> anywhere inside <code>Customer</code> and
                  every distant caller shatters with null checks and refactors.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Tell, Don&apos;t Ask (Hidden Navigation)
                </div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    fontSize: '0.78rem',
                    overflowX: 'auto',
                  }}
                >
{`// Caller talks to ONE direct neighbor
const zip = order.shippingPostalCode();

// Inside Order:
// return this.destination.postalCode();`}
                </pre>
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Changing how <code>Order</code> stores shipping addresses now affects only{' '}
                  <code>Order</code> itself.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the nuance: method chaining is <strong>NOT</strong> automatically a Law of
              Demeter violation! Fluent builders (<code>query.where(...).limit(10)</code>) and
              immutable collection pipelines (<code>items.filter(...).map(...)</code>) return the
              same abstract type step by step. Demeter warns specifically about traversing{' '}
              <em>different domain object internals</em> via chained getters.
            </p>
          ),
        },
        {
          id: 'ood-3-3-2-rules',
          title: 'The Four Permitted Friends of Method m on Object o',
          subtitle: 'Exact checklist for deciding whether a call obeys Law of Demeter',
          tag: 'Checklist',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">A Method m() Inside Object o Should Only Call Methods On:</div>
              <div className="kv-list" style={{ fontSize: '0.85rem' }}>
                <div>
                  <strong>1. Itself:</strong> <code>this.helper()</code>
                </div>
                <div>
                  <strong>2. Its direct parameters:</strong> <code>param.doWork()</code>
                </div>
                <div>
                  <strong>3. Objects it creates locally:</strong> <code>const tmp = new Spec(); tmp.verify();</code>
                </div>
                <div>
                  <strong>4. Its direct component fields:</strong> <code>this.repo.save()</code>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Keep balance in mind: blindly adding 40 one-line forwarding wrappers just to eliminate
              dots creates &ldquo;middle-man bloat.&rdquo; Apply Demeter strictly across{' '}
              <strong>behavioral module boundaries</strong> (Entities, Services, Aggregates); feel
              free to read nested fields on plain immutable DTOs and JSON configs.
            </p>
          ),
        },
        {
          id: 'ood-3-3-3-check',
          title: 'Retrieval Check: True Demeter Violation vs. Fluent Pipeline',
          subtitle: 'Distinguish structural train wrecks from safe fluent APIs',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Which line of code is a genuine Law of Demeter violation that couples a caller to deep internal structure?"
              options={[
                {
                  id: 'a',
                  label: 'wallet.getOwner().getProfile().getBankLink().debit(50)',
                  detail: 'Reaches through four distinct domain objects to mutate a distant balance.',
                },
                {
                  id: 'b',
                  label: 'orders.filter(o => o.paid).map(o => o.total).reduce((a, b) => a + b, 0)',
                  detail: 'Standard collection pipeline transforming values of a known sequence type.',
                },
                {
                  id: 'c',
                  label: 'new HttpRequestBuilder().method("POST").timeoutMs(500).build()',
                  detail: 'Fluent builder returning `this` on every step.',
                },
                {
                  id: 'd',
                  label: 'logger.info("order paid", { orderId })',
                  detail: 'Single direct call to an injected neighbor.',
                },
              ]}
              correctId="a"
              explanation="Chaining getters across wallet -> owner -> profile -> bankLink exposes the entire internal object graph and lets a caller debit an internal account directly. Replace with wallet.debit(50)."
            />
          ),
          notes: (
            <p>
              Notice how nicely Law of Demeter complements Chapter 1 encapsulation: when you tell{' '}
              <code>wallet.debit(50)</code> instead of drilling inside it, <code>wallet</code> stays
              free to enforce balance invariants and swap its internal bank representation anytime.
            </p>
          ),
        },
      ],
    },
  ],
};
