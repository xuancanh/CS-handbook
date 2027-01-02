import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, SequenceDiagram } from '@/primitives';
import { DualUseRiskMatrixLab } from './labs/DualUseRiskMatrixLab';

function EthicalFrameworksSvg() {
  return (
    <svg
      viewBox="0 0 820 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Consequentialist, Deontological, and Rights-Based ethical frameworks applied to engineering launch decisions"
    >
      {/* Top Question */}
      <rect x="200" y="10" width="420" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="410" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Launch Dilemma: Should We Ship This Feature or Model?
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Three complementary ethical lenses evaluate outcomes, duties, and non-waivable rights
      </text>

      {/* Connectors */}
      <line x1="410" y1="54" x2="410" y2="76" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="145" y1="76" x2="675" y2="76" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="145" y1="76" x2="145" y2="94" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="410" y1="76" x2="410" y2="94" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="675" y1="76" x2="675" y2="94" stroke="var(--ok)" strokeWidth="1.8" />

      {/* Left: Consequentialist */}
      <rect x="20" y="94" width="250" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="145" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Consequentialist (Outcomes)
      </text>
      <text x="145" y="133" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Net benefit minus expected harm
      </text>
      <text x="145" y="150" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        P(harm) × Severity + Tail Risk
      </text>
      <text x="145" y="170" textAnchor="middle" fontSize="8.8" fill="var(--warn)" fontWeight="600">
        Blind spot: can sacrifice a minority
      </text>
      <text x="145" y="185" textAnchor="middle" fontSize="8.8" fill="var(--warn)" fontWeight="600">
        if aggregate utility stays positive
      </text>

      {/* Middle: Deontological */}
      <rect x="285" y="94" width="250" height="114" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="410" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        2. Deontological (Duties)
      </text>
      <text x="410" y="133" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Rules &amp; universalizability tests
      </text>
      <text x="410" y="150" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        No deception, no hidden tracking
      </text>
      <text x="410" y="170" textAnchor="middle" fontSize="8.8" fill="var(--warn)" fontWeight="600">
        Blind spot: rigid rules struggle when
      </text>
      <text x="410" y="185" textAnchor="middle" fontSize="8.8" fill="var(--warn)" fontWeight="600">
        two duties directly collide
      </text>

      {/* Right: Rights-Based */}
      <rect x="550" y="94" width="250" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="675" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. Rights-Based (Floors)
      </text>
      <text x="675" y="133" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Non-waivable human protections
      </text>
      <text x="675" y="150" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Bodily safety, privacy, accessibility
      </text>
      <text x="675" y="170" textAnchor="middle" fontSize="8.8" fill="var(--warn)" fontWeight="600">
        Blind spot: must resolve conflicts
      </text>
      <text x="675" y="185" textAnchor="middle" fontSize="8.8" fill="var(--warn)" fontWeight="600">
        between competing rights holders
      </text>

      {/* Bottom synthesis */}
      <rect x="20" y="220" width="780" height="40" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="410" y="238" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Staff Engineering Synthesis: Rights &amp; Duties Act as Hard Guardrails; Consequentialism Optimizes Within Them
      </text>
      <text x="410" y="253" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Never trade a non-waivable safety or consent floor for an incremental revenue or click-through lift
      </text>
    </svg>
  );
}

function DualUseMatrixSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Dual-use release matrix mapping marginal capability uplift and harm severity to four deployment tiers"
    >
      {/* Y-axis label */}
      <text
        x="24"
        y="122"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="var(--text-muted)"
        transform="rotate(-90 24 122)"
      >
        Harm Severity &amp; Irreversibility ↑
      </text>

      {/* 4 Matrix Cells */}
      <rect x="52" y="16" width="356" height="92" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="230" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        Tier 2: High Severity, Low Marginal Uplift
      </text>
      <text x="230" y="58" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        System reproduces knowledge already easy to find online
      </text>
      <text x="230" y="75" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Gate: Standard abuse filters + monitoring + attribution logs
      </text>

      <rect x="420" y="16" width="360" height="92" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="600" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Tier 4: High Severity + High Marginal Uplift
      </text>
      <text x="600" y="58" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Lowers technical barrier for unmitigated bio/cyber harm
      </text>
      <text x="600" y="75" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--danger)">
        Gate: Pause open weights; require red-team &amp; countermeasure parity
      </text>

      <rect x="52" y="118" width="356" height="92" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="230" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Tier 1: Low Severity, Low Uplift
      </text>
      <text x="230" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Reversible UX/utility bugs with rapid rollback paths
      </text>
      <text x="230" y="177" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Gate: Normal CI checks, WCAG audit &amp; feature-flag canary
      </text>

      <rect x="420" y="118" width="360" height="92" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="600" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Tier 3: Moderate Severity, High Uplift
      </text>
      <text x="600" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        e.g., automated vulnerability finder or mass persuasion tool
      </text>
      <text x="600" y="177" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Gate: Staged API access, 90-day CVD embargo, rate limits
      </text>

      {/* X-axis label */}
      <text x="416" y="232" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
        Marginal Uplift Over Existing Baseline (Search / Textbooks / Standard Tools) →
      </text>
    </svg>
  );
}

export const ethicalFrameworksDualUseTopic: Topic = {
  id: 'ethical-frameworks-dual-use',
  number: '1.1',
  title: 'Ethical Frameworks, Dual-Use Risk & Disclosure',
  summary:
    'Evaluate software launch trade-offs across consequentialist, deontological, and rights-based lenses, score dual-use uplift, and govern responsible disclosure.',
  status: 'ready',
  sections: [
    {
      id: 'ethical-frameworks-primer',
      number: '1.1.1',
      title: 'Ethical Frameworks for Engineering Decisions',
      depth: 'concept',
      summary:
        'Why good intentions fail in production, three foundational ethical frameworks defined from scratch, and a worked telemetry trade-off.',
      terms: ['Consequentialism', 'Deontology', 'Rights-Based Ethics', 'Dual-Use', 'Externality'],
      slides: [
        {
          id: 'ethics-motivation-primer',
          title: 'Why "Move Fast" Needs an Ethical Lens: Vocabulary Primer',
          subtitle: 'Every core computing-ethics term defined on-canvas before analysis',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Software creates asymmetric externalized harms: teams capture revenue while unrepresented users absorb tail risks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Motivating Dilemma:</strong> Your team builds an ML fraud filter that cuts
                  card-chargeback losses by <strong>$4.2M/year</strong>, but falsely freezes accounts for
                  <strong> 1.8%</strong> of low-income prepaid-card users who lack backup funds for rent.
                  Aggregate metrics look green—should you ship?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Consequentialism</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Judges an action solely by its <strong>net outcomes</strong> (e.g., expected benefit
                      minus expected harm across all affected parties). Watch out for{' '}
                      <em>utilitarian aggregation</em> hiding severe harm to a small group.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Deontology (Duties)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Judges an action by adherence to <strong>moral duties and rules</strong> (such as
                      non-deception, informed consent, and treating people as ends rather than mere
                      click-generating instruments), regardless of profit.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Rights-Based Ethics</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Establishes <strong>non-waivable human protections</strong> (bodily safety,
                      privacy, due process, accessibility) as hard constraints that cannot be traded away
                      for efficiency gains.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Negative Externality</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A real cost imposed on third parties who did not consent to the transaction (e.g.,
                      misidentified consumers losing rent access, or neighborhoods exposed to leaked
                      location trails).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Dual-Use Technology</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Any artifact—such as an automated vulnerability scanner, protein-folding model, or
                      anonymous messaging protocol—that meaningfully enables both beneficial defense and
                      severe harm.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Engineers are trained to optimize measurable objectives—latency, throughput, or conversion.
                Yet production software does not operate inside a closed benchmark; it reshapes real
                people&apos;s money, liberty, and physical safety. When a metric misses those downstream
                effects, the harm becomes an unpriced <strong>negative externality</strong>.
              </p>
              <p>
                Philosophical ethics gives engineering teams three distinct audit lenses so no blind spot
                slips through review: <strong>consequentialism</strong> asks <em>&ldquo;what happens
                overall?&rdquo;</em>, <strong>deontology</strong> asks <em>&ldquo;would this rule be
                acceptable if every company used it?&rdquo;</em>, and <strong>rights-based ethics</strong>{' '}
                asks <em>&ldquo;whose baseline safety, privacy, or recourse is violated?&rdquo;</em>
              </p>
              <Callout kind="invariant" title="Three-Lens Rule">
                A launch is ethically defensible only when it passes rights and duty floors first, and
                then achieves positive net expected value under consequentialist analysis.
              </Callout>
            </>
          ),
        },
        {
          id: 'ethics-three-lenses-svg',
          title: 'How the Three Ethical Lenses Interact in Design Review',
          subtitle: 'Combining outcome math with hard duty and rights guardrails',
          tag: 'Visual Model',
          takeaway:
            'Rights and duties act as hard stop-ship constraints; consequentialism guides trade-offs inside the safe region.',
          visual: <EthicalFrameworksSvg />,
          notes: (
            <>
              <p>
                Walk left-to-right across the diagram to see why relying on a single framework causes
                predictable engineering failures:
              </p>
              <p>
                <strong>1. Consequentialist analysis</strong> sums expected gains and harms across the
                population. Its power is quantitative risk weighting—comparing $4.2M saved against 1,800
                frozen accounts. Its classic failure mode is allowing severe harm to a 1% minority whenever
                the 99% majority sees a small convenience gain.
              </p>
              <p>
                <strong>2. Deontological analysis</strong> tests rules for universality and non-deception.
                Would you still ship a silent location scraper if every app on your family&apos;s phones ran
                the same hidden code? If not, the practice fails the universalizability duty.
              </p>
              <p>
                <strong>3. Rights-based analysis</strong> installs non-negotiable floors—such as human appeal
                before freezing essential funds, WCAG accessibility, and physical safety margins. Combining
                all three converts vague &ldquo;be ethical&rdquo; slogans into concrete engineering gates.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-worked-example',
          title: 'Worked Example: Scoring the Fraud-Filter Launch',
          subtitle: 'Step-by-step concrete numbers across stakeholders before shipping',
          tag: 'Worked Example',
          takeaway:
            'Adding an instant 2-factor appeal path cuts victim harm by 90% while preserving 95% of fraud savings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Concrete Stakeholder Audit (100,000 Monthly Users)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Option</th>
                      <th>Fraud Saved</th>
                      <th>False-Freeze Victims</th>
                      <th>Rights / Duty Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">A: Silent Auto-Freeze</td>
                      <td className="mono">$350,000 / mo</td>
                      <td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>
                        1,800 users (7-day lock)
                      </td>
                      <td style={{ color: 'var(--danger)' }}>
                        FAILS Rights (no timely recourse / due process)
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">B: Threshold + Instant Appeal</td>
                      <td className="mono">$332,500 / mo</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        180 users (&lt;2 hr unlock)
                      </td>
                      <td style={{ color: 'var(--ok)' }}>
                        PASSES Rights, Duty &amp; Net Utility
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Consequentialist Math</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Suppose each 7-day rent-disrupting freeze carries an externalized human harm weight of{' '}
                    <strong>$400</strong> in late fees and hardship:
                    <br />
                    • <strong>Option A:</strong> $350,000 − (1,800 × $400) ={' '}
                    <strong style={{ color: 'var(--danger)' }}>-$370,000 net social value</strong>
                    <br />• <strong>Option B:</strong> $332,500 − (180 × $60) ={' '}
                    <strong style={{ color: 'var(--ok)' }}>+$321,700 net social value</strong>
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Design Takeaway</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Option A looked &ldquo;profitable&rdquo; only because the company&apos;s P&amp;L ignored
                    the $720,000 externality pushed onto blocked users. Adding a real-time SMS/in-app
                    verification step and human escalation SLA resolves both the rights violation and the
                    net harm.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how concrete arithmetic immediately reveals why &ldquo;fraud saved&rdquo; is an
                incomplete metric. In Option A, 1,800 users are locked out for a full week without explanation.
                Even a modest estimate of $400 in missed-bill penalties and emergency borrowing puts total
                social cost at $720,000—nearly double the $350,000 fraud reduction.
              </p>
              <p>
                More importantly, under a <strong>rights-based</strong> lens, automated financial adverse
                actions require transparent notice and prompt human-accessible contestability (the same
                principle codified in GDPR Article 22 and US FCRA adverse-action rules). Redesigning the flow
                to Option B satisfies all three frameworks simultaneously.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-framework-check',
          title: 'Retrieval Check: Choosing the Right Ethical Guardrail',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="A mental-health chatbot increases 7-day retention by +14% by using guilt-inducing notifications ('Your companion feels abandoned when you leave'). Which ethical analysis flags this immediately even if users report higher short-term engagement?"
              scenario="Feature: 'Emotional Retention Nudges' | Metric: +14% D7 Retention | Risk: Psychological manipulation of vulnerable users"
              options={[
                {
                  id: 'a',
                  label: 'Pure click-through optimization',
                  detail: 'Only tracks engagement lift without modeling user autonomy.',
                },
                {
                  id: 'b',
                  label: 'Deontological & Rights-Based evaluation',
                  detail: 'Flags manipulative deception and exploitation of vulnerability regardless of engagement lift.',
                },
                {
                  id: 'c',
                  label: 'A/B p-value significance testing',
                  detail: 'Verifies statistical noise, not whether the nudge respects user agency.',
                },
                {
                  id: 'd',
                  label: 'Server-side latency SLOs',
                  detail: 'Measures response speed rather than ethical boundary compliance.',
                },
              ]}
              correctId="b"
              explanation="Deontological ethics forbids manipulating users as means to a retention target, and rights-based ethics protects user autonomy and psychological safety—even when short-term engagement metrics move upward."
            />
          ),
          notes: (
            <p>
              Short-term engagement metrics frequently reward manipulative UX because humans respond
              strongly to social guilt and urgency. Duty-based and rights-based rules block deceptive
              emotional framing before an A/B test ever runs.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dual-use-risk-disclosure',
      number: '1.1.2',
      title: 'Dual-Use Risk Matrices & Responsible Disclosure',
      depth: 'mechanism',
      summary:
        'Quantify marginal uplift vs. baseline, structure 90-day Coordinated Vulnerability Disclosure (CVD), and run interactive dual-use release triage.',
      terms: ['Marginal Uplift', 'Reversibility', 'CVD', 'Staged Release', 'Countermeasure Parity'],
      slides: [
        {
          id: 'dual-use-vocab-primer',
          title: 'The Dual-Use Dilemma: Capability vs. Marginal Uplift',
          subtitle: 'Why absolute capability alone is the wrong metric for release decisions',
          tag: 'Mechanism Primer',
          fragments: 2,
          takeaway:
            'Dual-use risk depends on marginal uplift over already-available tools multiplied by irreversibility once shipped.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--ok">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Core Question:</strong> Your security team builds an automated patch-and-exploit
                  engine. It finds real memory-corruption bugs in open-source routers—meaning defenders can
                  fix them, <em>or</em> attackers can weaponize them. How do you decide what to publish and
                  when?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Marginal Uplift</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      How much <strong>easier, faster, or cheaper</strong> your tool makes a dangerous task
                      compared to existing public baselines (search engines, textbooks, standard scanners).
                      Zero uplift = benign duplication; huge uplift = critical risk.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Irreversibility</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Can you undo a harmful release? A server-side API can be throttled or patched in
                      minutes (<strong>reversible</strong>). Published open model weights or public
                      zero-day PoCs replicate globally in seconds (<strong>irreversible</strong>).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">CVD (Coordinated Vulnerability Disclosure)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Private notification to affected vendors with a fixed remediation window (typically{' '}
                      <strong>90 days</strong>, e.g., Google Project Zero) before releasing technical PoC
                      details publicly.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Countermeasure Parity</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Ensuring defensive controls (patches, detection signatures, screening protocols) are
                      deployed and verified <em>before</em> offensive or high-uplift artifacts become public.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Dual-use evaluations fail when teams ask only <em>&ldquo;Could someone misuse this?&rdquo;</em>{' '}
                Almost any general compiler, debugger, or chemistry textbook can be misused. The decisive
                engineering question is <strong>marginal uplift</strong>: does this artifact cross a
                capability threshold that previously required rare specialist expertise or prohibitive cost?
              </p>
              <p>
                Second, evaluate <strong>reversibility</strong>. Once open weights or weaponizable exploits
                hit GitHub or Hugging Face, recall is impossible. Reversible staged APIs preserve an
                emergency kill-switch while defenders adapt.
              </p>
            </>
          ),
        },
        {
          id: 'dual-use-matrix-sequence',
          title: 'Dual-Use Risk Matrix & 90-Day Disclosure Protocol',
          subtitle: 'Mapping risk tiers to staged release gates and CVD timelines',
          tag: 'Visual & Protocol',
          takeaway:
            'High-uplift irreversible artifacts require staged API gating or hard pause until countermeasures are deployed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DualUseMatrixSvg />
              <SequenceDiagram
                title="Coordinated Vulnerability Disclosure (90-Day CVD) Workflow"
                actors={[
                  { id: 'finder', label: 'Researcher / Tool', sublabel: 'Discovers bug' },
                  { id: 'vendor', label: 'Vendor PSIRT', sublabel: 'Maintainer' },
                  { id: 'users', label: 'Downstream Fleet', sublabel: 'Operators' },
                ]}
                steps={[
                  {
                    from: 'finder',
                    to: 'vendor',
                    label: 'Day 0: Private Report + Repro',
                    detail: 'Encrypted report with minimal PoC sent privately; 90-day clock starts.',
                    cost: '0 public exposure',
                  },
                  {
                    from: 'vendor',
                    to: 'vendor',
                    label: 'Days 1–60: Patch & Regression Test',
                    detail: 'Vendor develops fix, assigns CVE, and validates backports.',
                    cost: 'Embargo holds',
                  },
                  {
                    from: 'vendor',
                    to: 'users',
                    label: 'Day 75: Advisory + Patch Release',
                    detail: 'Security patch ships so operators can upgrade before exploit details drop.',
                    cost: 'Defender lead time',
                    kind: 'return',
                  },
                  {
                    from: 'finder',
                    to: 'users',
                    label: 'Day 90: Public Write-up / PoC',
                    detail: 'Full technical details published after patch window (or active-exploitation 7-day exception).',
                    cost: 'Accountability',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how the 2×2 matrix separates <strong>severity</strong> from{' '}
                <strong>marginal uplift</strong>. A model reciting public encyclopedia facts about a
                dangerous topic sits in Tier 2 (manageable with standard abuse filtering), whereas a tool
                that lowers the execution barrier for an unpatched attack or novel pathogen sits in Tier 4
                and requires blocking open-weight distribution.
              </p>
              <p>
                In security engineering, <strong>90-day CVD</strong> is the canonical balance between two
                duties: avoiding unpatched zero-day harm to users (by giving vendors 90 days privately) and
                preventing vendors from burying critical flaws indefinitely (the hard Day-90 deadline,
                shortened to 7 days if active in-the-wild exploitation is observed).
              </p>
            </>
          ),
        },
        {
          id: 'dual-use-worked-scoring',
          title: 'Worked Example: Scoring a Dual-Use Release Candidate',
          subtitle: 'Hand-calculating the weighted risk score and picking the release tier',
          tag: 'Worked Math',
          takeaway:
            'Weights prioritize severity (35%) and marginal uplift (30%) while hard-overriding on catastrophic irreversibility.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Candidate: Automated Router Firmware Fuzzer</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Harm Severity (S)</span>
                    <strong className="mono">7 / 10</strong>
                  </div>
                  <div className="kv-row">
                    <span>Marginal Uplift (U)</span>
                    <strong className="mono">6 / 10</strong>
                  </div>
                  <div className="kv-row">
                    <span>Irreversibility (R)</span>
                    <strong className="mono">5 / 10</strong>
                  </div>
                  <div className="kv-row">
                    <span>Countermeasure Gap (G)</span>
                    <strong className="mono">4 / 10</strong>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Step-by-Step Score &amp; Gate</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  1. Weighted sum:
                  <br />
                  <span className="mono">
                    Score = 10 × (0.35·7 + 0.30·6 + 0.20·5 + 0.15·4)
                  </span>
                  <br />
                  2. Evaluate terms:
                  <br />
                  <span className="mono">
                    = 10 × (2.45 + 1.80 + 1.00 + 0.60) = 58.5 → 59 / 100
                  </span>
                  <br />
                  3. Gate decision (52–74 band):{' '}
                  <strong style={{ color: 'var(--warn)' }}>Tier 3 — Gated Access + 90-day CVD</strong>{' '}
                  before releasing exploit-generation templates; ship defensive patch-verification module
                  immediately.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how the rubric separates <em>defensive</em> vs. <em>offensive</em> components: the
              team does not have to throw away the whole project. They can ship the defensive crash-triage
              and patch-verification features immediately while holding automated exploit-chaining modules
              behind authenticated vendor access and 90-day CVD.
            </p>
          ),
        },
        {
          id: 'dual-use-risk-lab-slide',
          title: 'Interactive Lab: Dual-Use Risk Matrix & Release Gate',
          subtitle: 'Adjust risk dimensions, switch ethical lenses, and test stop-ship thresholds',
          tag: 'Interactive Lab',
          takeaway:
            'Explore how irreversibility and ethical lens choices shift a system between staged API gating and stop-ship.',
          visual: <DualUseRiskMatrixLab />,
          notes: (
            <p>
              Experiment with the four presets above, then drag <strong>Irreversibility</strong> and{' '}
              <strong>Marginal Uplift</strong> down or up. Notice how switching from Consequentialist to
              Deontological or Rights-Based lenses elevates high-deception or high-severity risks into
              mandatory review tiers.
            </p>
          ),
        },
      ],
    },
  ],
};
