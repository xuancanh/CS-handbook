import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart } from '@/primitives';

function TechDebtQuadrantSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Martin Fowler Technical Debt Quadrant separating Reckless vs Prudent and Deliberate vs Inadvertent debt"
    >
      <rect x="12" y="10" width="776" height="225" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="400" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Martin Fowler&apos;s Technical Debt Quadrant (Cunningham Metaphor vs. Reckless Cruft)
      </text>

      {/* Axis labels */}
      <text x="400" y="54" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
        DELIBERATE (Conscious Trade-off)
      </text>
      <text x="400" y="226" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
        INADVERTENT (Unintended Discovery)
      </text>
      <text x="26" y="138" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)" transform="rotate(-90 26 138)">
        RECKLESS
      </text>
      <text x="774" y="138" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)" transform="rotate(90 774 138)">
        PRUDENT
      </text>

      {/* 4 Quadrants */}
      <rect x="52" y="64" width="340" height="72" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="222" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Reckless + Deliberate (Pure Cruft)
      </text>
      <text x="222" y="105" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        &quot;We don&apos;t have time for design or tests.&quot;
      </text>
      <text x="222" y="122" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Unbounded interest; slows delivery even in week 2.
      </text>

      <rect x="408" y="64" width="340" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="578" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Prudent + Deliberate (Strategic Debt)
      </text>
      <text x="578" y="105" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        &quot;Ship now to hit market window &amp; pay principal next sprint.&quot;
      </text>
      <text x="578" y="122" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Bounded, tracked, explicit payback plan.
      </text>

      <rect x="52" y="144" width="340" height="68" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="222" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Reckless + Inadvertent (Skill Gap)
      </text>
      <text x="222" y="185" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        &quot;What&apos;s layering / SQL indexing / idempotency?&quot;
      </text>
      <text x="222" y="201" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Solved via design review, golden paths &amp; mentorship.
      </text>

      <rect x="408" y="144" width="340" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="578" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Prudent + Inadvertent (Cunningham&apos;s Original!)
      </text>
      <text x="578" y="185" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        &quot;Now we know how we SHOULD have modeled it.&quot;
      </text>
      <text x="578" y="201" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Inevitable domain learning—pay down on touched hotspots.
      </text>
    </svg>
  );
}

export const techDebtEconomicsAndHotspotsTopic: Topic = {
  id: 'tech-debt-economics-and-hotspots',
  number: '6.1',
  title: 'Technical Debt Economics & Hotspot Prioritization',
  summary:
    'Ward Cunningham’s original learning metaphor vs. reckless cruft, Fowler’s 2×2 Debt Quadrant, and quantifying interest-rate ROI via Git Churn × Cognitive Coupling.',
  status: 'ready',
  sections: [
    {
      id: 'cunningham-metaphor-and-quadrant',
      number: '6.1.1',
      title: 'Cunningham’s Debt Metaphor vs. Reckless Cruft',
      depth: 'concept',
      summary:
        'Technical debt is an intentional or learning-driven financial instrument—not an excuse for untested sloppy code—and carries zero interest unless the module changes.',
      terms: ['Technical Debt', 'Ward Cunningham', 'Fowler Debt Quadrant', 'Principal vs Interest'],
      slides: [
        {
          id: 'cunningham-debt-primer',
          title: 'Cunningham’s Debt Metaphor: Principal, Interest & Option Value',
          subtitle: 'Borrowing intentionally to ship and learn today is debt; writing sloppy untested code is cruft.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'True technical debt buys real-world learning speed (option value) and charges zero interest until you edit the module.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Ward Cunningham’s 1992 WyCash Metaphor</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  While building the WyCash portfolio system in 1992, Ward Cunningham needed a financial analogy to explain
                  refactoring to non-technical stakeholders. Shipping code that reflects your <em>best current partial
                  understanding</em> of a problem is like taking out a loan: it lets you ship earlier and learn from real
                  users—provided you later refactor as domain clarity arrives.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Debt Mechanics vs. Pure Cruft</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Principal:</strong> One-time engineering cost to refactor a module cleanly once the domain is clear.
                      <br />
                      <strong>Interest Rate:</strong> Extra hours, friction, and bug risk paid on <em>every future edit</em> while the shortcut remains.
                      <br />
                      <strong>Cruft:</strong> Sloppy, untested spaghetti code with <em>zero</em> learning or speed payoff—pure drag from week 1.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Worked Example: Option Value in Billing</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Overbuild (10 wks):</strong> Build a generic multi-currency ledger on day 1. If the product pivots in week 4, all 10 weeks are wasted.
                      <br />
                      <strong>Strategic Debt (2 wks):</strong> Ship clean single-currency USD billing first. If it flops, throw it away and never pay principal! If it succeeds, repay principal before adding EUR/GBP.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the crucial distinction Cunningham later emphasized: his metaphor was{' '}
                <strong>never an excuse to skip tests or clean boundaries</strong>. You can write clean, well-tested
                single-currency code in 2 weeks (prudent debt) versus untestable global-state hacks (cruft).
              </p>
              <ul>
                <li>
                  <strong>Principal</strong> is the cost to migrate from the simple assumption (USD-only integer cents) to
                  the richer model (multi-currency ledger with FX rates and rounding rules).
                </li>
                <li>
                  <strong>Interest Rate</strong> is the ongoing tax per change: if USD billing never changes, interest is
                  0%. The moment product asks for EUR, GBP, and JPY, every new feature hacks around the USD assumption
                  and interest spikes.
                </li>
                <li>
                  <strong>Option Value</strong> is why smart teams defer speculative generality: if the market rejects
                  your product, you never have to repay the loan.
                </li>
              </ul>
            </>
          ),
          references: [
            { label: 'The WyCash Portfolio Management System (Experience Report)', authors: 'Ward Cunningham', venue: 'OOPSLA', year: 1992 },
          ],
        },
        {
          id: 'debt-quadrant-slide',
          title: 'Strategic Borrowing vs. Unbounded Cruft',
          subtitle: 'Shipping today’s best domain model is prudent debt; skipping tests and boundaries is reckless cruft.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'Debt that sits in an untouched module costs zero interest; debt inside a high-churn core compounds every single PR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TechDebtQuadrantSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Cunningham (OOPSLA 1992)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Ward Cunningham coined the metaphor to explain to finance stakeholders why shipping code reflecting
                      current partial understanding accelerates learning—<em>provided</em> you later refactor as domain
                      clarity arrives (&quot;paying down principal&quot;).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Principal vs. Interest Rate</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Principal:</strong> engineering cost to refactor cleanly.
                      <br />
                      <strong>Interest:</strong> extra hours/bugs paid on <em>every subsequent change</em> because of the
                      debt. High-principal + zero-interest code should be left alone!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Martin Fowler’s 2×2 quadrant separates intentional trade-offs from accidental messes across two axes
                (<strong>Prudent vs. Reckless</strong> and <strong>Deliberate vs. Inadvertent</strong>):
              </p>
              <ul>
                <li>
                  <strong>Reckless + Deliberate (Pure Cruft, top-left):</strong>{' '}
                  <em>&quot;We don&apos;t have time for design or tests.&quot;</em> Unbounded interest that slows delivery
                  from week 2 with zero option value.
                </li>
                <li>
                  <strong>Prudent + Deliberate (Strategic Debt, top-right):</strong>{' '}
                  <em>&quot;Ship now to hit market window &amp; pay principal next sprint.&quot;</em> Conscious, bounded
                  trade-off with a tracked payback plan (such as USD-only launch billing).
                </li>
                <li>
                  <strong>Reckless + Inadvertent (Skill Gap, bottom-left):</strong>{' '}
                  <em>&quot;What&apos;s layering / SQL indexing / idempotency?&quot;</em> Accidental fragility caused by
                  missing engineering practices; solved through design reviews, golden paths, and mentorship.
                </li>
                <li>
                  <strong>Prudent + Inadvertent (Cunningham&apos;s Original, bottom-right):</strong>{' '}
                  <em>&quot;Now we know how we SHOULD have modeled it.&quot;</em> Inevitable domain learning discovered
                  only after shipping real code—pay principal down only when that module becomes an active hotspot.
                </li>
              </ul>
              <p>
                Calling every ugly function &quot;technical debt&quot; muddles prioritization. True debt has{' '}
                <strong>economic option value</strong>; cruft is negative leverage from day one.
              </p>
            </>
          ),
          references: [
            { label: 'The WyCash Portfolio Management System (Experience Report)', authors: 'Ward Cunningham', venue: 'OOPSLA', year: 1992 },
            { label: 'TechnicalDebtQuadrant', authors: 'Martin Fowler', venue: 'martinfowler.com', year: 2009 },
          ],
        },
        {
          id: 'debt-metaphor-check',
          title: 'Retrieval Check: When Should You NOT Pay Down Debt?',
          subtitle: 'Apply financial interest-rate thinking to a messy legacy reporting script.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 1,200-line legacy CSV tax-export script written in 2019 has ugly global variables and zero modularity, but its spec hasn't changed in 4 years and nobody plans to edit it."
              prompt="From a technical debt economics perspective, what is the right decision?"
              options={[
                { id: 'a', label: 'Dedicate 2 sprints immediately to rewrite it in clean hexagonal architecture' },
                {
                  id: 'b',
                  label: 'Leave it alone (zero churn = zero ongoing interest), adding only a lightweight characterization test if an upstream schema touches it',
                  detail: 'Refactoring high-principal, zero-interest code destroys engineering ROI.',
                },
                { id: 'c', label: 'Delete it without checking whether finance cron jobs still invoke it' },
                { id: 'd', label: 'Rewrite it whenever any engineer has 30 minutes of spare time without tests' },
              ]}
              correctId="b"
              explanation="Technical debt only charges interest when a module is changed or triggers incidents. An ugly, stable module untouched for 4 years charges ~0% interest—spending 2 sprints refactoring it yields negative ROI compared to fixing active hotspots."
            />
          ),
          notes: (
            <>
              <p>
                Great Staff Engineers resist the urge to polish dead corners of the repo just because the code looks
                dated. Spend refactor capital exclusively where <strong>interest is actively compounding</strong>:
              </p>
              <ul>
                <li>
                  <strong>Why Option A fails:</strong> Spending 2 sprints on a module untouched for 4 years pays high
                  principal to eliminate ~0% ongoing interest—negative ROI.
                </li>
                <li>
                  <strong>Why Option C fails:</strong> Deleting without telemetry risks breaking hidden finance cron jobs
                  (see Section 6.3.2 on tombstone metrics).
                </li>
                <li>
                  <strong>Why Option D fails:</strong> Opportunistic edits to legacy code without tests introduce silent
                  regressions (see Section 6.2.1 on characterization tests).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'quantifying-hotspots-and-roi',
      number: '6.1.2',
      title: 'Quantifying Maintenance Tax: Churn × Coupling Hotspots',
      depth: 'mechanism',
      summary:
        'Using Git commit churn multiplied by cyclomatic/cognitive coupling to rank debt payback ROI instead of arguing subjectively about "clean code."',
      terms: ['Code Hotspot', 'Git Churn', 'Maintenance Tax', 'Payback Period'],
      slides: [
        {
          id: 'hotspot-roi-derivation',
          title: 'Interest-Rate Math: Churn × Coupling & Break-Even ROI',
          subtitle: 'Combine VCS commit history with structural complexity to compute exact payback weeks.',
          tag: 'Forensic Metrics',
          visual: (
            <Derivation
              title="Tech Debt Interest Rate & Refactor Break-Even Formula"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Annualized Interest (Maintenance Tax) of module m',
                  tex: '\\text{Interest}(m) = f_{\\text{churn}}(m) \\times \\Delta t_{\\text{drag}}(m) + \\text{MTTR}_{\\text{inc}}(m) \\cdot p_{\\text{bug}}(m)',
                  note: 'Variables: f_churn(m) = edits/changes per year (git log); Δt_drag(m) = extra engineering hours lost per change due to coupling/flaky tests; MTTR_inc(m) = mean hours to resolve an incident in m; p_bug(m) = expected incidents/year from m.',
                },
                {
                  label: 'Worked example: Hot checkout module vs. cold PDF exporter',
                  tex: '\\text{Interest}(\\text{checkout}) = 150\\,\\text{commits/yr} \\times 1.8\\,\\text{h} = 270\\,\\text{eng-hrs/yr}',
                  note: 'Assuming negligible incidents (p_bug ≈ 0) for direct drag comparison: PDF exporter is 4 commits/yr × 4.0h = 16 eng-hrs/yr—17× lower urgency!',
                },
                {
                  label: 'Refactor Payback Horizon (Principal / Interest Saved)',
                  tex: 'T_{\\text{payback}}(m) = \\frac{C_{\\text{refactor}}(m)}{\\eta \\cdot \\text{Interest}(m)}',
                  note: 'Variables: C_refactor(m) = one-time refactor principal (hours); η ∈ (0, 1] = fraction of drag eliminated; T_payback(m) = years to break even. With C_refactor = 60h and η = 0.65 (175h/yr saved), T_payback = 60 / 175 ≈ 4.1 months!',
                },
                {
                  label: 'Prioritization rule for engineering roadmaps',
                  tex: '\\text{Rank by } \\frac{\\eta \\cdot \\text{Interest}(m) + \\text{Product Velocity Unlocked}}{C_{\\text{refactor}}(m)}',
                  note: 'Higher ratio = shorter T_payback and greater net capacity unlocked. Pitch stakeholders with payback months and incident reduction—never abstract "code cleanliness" complaints.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Adam Tornhill (<em>Your Code as a Crime Scene</em>) popularized forensic VCS analysis: static complexity
                metrics alone (e.g., SonarQube cyclomatic complexity warnings) generate thousands of false-positive
                priorities because they treat dead files identically to core business bottlenecks.
              </p>
              <p>
                Multiplying <strong>Git Churn</strong> (change frequency) by <strong>Coupling / Complexity</strong>{' '}
                isolates the true 2–5% of files consuming 50%+ of engineering drag.
              </p>
              <Callout kind="production" title="Pitching Refactors to Product & Finance Leadership">
                Never ask PMs for a &quot;20% tech debt sprint&quot; with zero metrics. Frame it via ROI:{' '}
                <em>&quot;<code>pricing_engine.py</code> was edited 42 times last quarter, adding ~2h tax per PR plus 3
                sev-2 incidents. Investing 3 eng-days pays itself back inside 6 weeks and halves onboarding time.&quot;</em>
              </Callout>
            </>
          ),
          references: [
            { label: 'Your Code as a Crime Scene', authors: 'Adam Tornhill', venue: 'Pragmatic Bookshelf', year: 2015 },
          ],
        },
        {
          id: 'hotspot-chart',
          title: 'Hotspot Ranking: Why Churn Dominates Static Complexity',
          subtitle: 'Compare five modules by quarterly Maintenance Tax (Churn × Drag).',
          tag: 'Telemetry',
          visual: (
            <MetricChart
              title="Quarterly Maintenance Tax (Git Churn × Coupling Drag Hours)"
              defaultScale="linear"
              items={[
                { label: 'checkout/pricing_engine.py', sublabel: '38 edits/qtr × 2.0h drag — #1 Refactor Target', value: 76, displayValue: '76 hrs/qtr', tone: 'danger' },
                { label: 'auth/session_bridge.py', sublabel: '22 edits/qtr × 1.5h drag — #2 Refactor Target', value: 33, displayValue: '33 hrs/qtr', tone: 'warn' },
                { label: 'billing/invoice_sync.py', sublabel: '14 edits/qtr × 1.2h drag', value: 16.8, displayValue: '16.8 hrs/qtr', tone: 'accent' },
                { label: 'legacy/pdf_export_2018.py', sublabel: '2 edits/qtr × 3.5h drag — Ugly, but cold!', value: 7.0, displayValue: '7.0 hrs/qtr', tone: 'ok' },
                { label: 'cli/seed_fixtures.py', sublabel: '1 edit/qtr × 0.5h drag', value: 0.5, displayValue: '0.5 hrs/qtr', tone: 'teal' },
              ]}
              footnote="Even though pdf_export_2018.py has the worst per-edit coupling (3.5h), checkout/pricing_engine.py burns 11× more engineering time per quarter!"
            />
          ),
          notes: (
            <>
              <p>
                Running a quick <code>git log --since=&quot;90 days ago&quot; --name-only</code> script paired with a
                coupling proxy (file line count, indentation depth, or cross-module imports) takes 10 seconds and
                immediately surfaces your highest-ROI targets.
              </p>
              <p>
                Notice the inversion that traps teams relying only on static linters: <code>legacy/pdf_export_2018.py</code>{' '}
                has the worst per-edit coupling (<code>3.5h</code> drag), yet only 2 edits/quarter give it{' '}
                <code>7.0 hrs/qtr</code> of tax. Meanwhile, <code>checkout/pricing_engine.py</code> has moderate drag (
                <code>2.0h</code>) multiplied by 38 edits/quarter—burning <strong>76 hrs/qtr</strong> (11× higher ROI!).
              </p>
            </>
          ),
        },
        {
          id: 'hotspot-check',
          title: 'Retrieval Check: Computing Refactor Payback',
          subtitle: 'Choose the highest-ROI refactor under a fixed 40-hour sprint budget.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="You have 40 engineering hours to pay down debt. Module A has 40 changes/quarter with 1.5h extra drag per change (refactor cost: 40h, cuts drag by 66%). Module B has 2 changes/quarter with 5h drag per change (refactor cost: 40h, cuts drag by 100%)."
              prompt="Which module yields the faster break-even payback period?"
              options={[
                { id: 'a', label: 'Module B, because its per-change drag (5h) and 100% drag reduction are higher' },
                { id: 'b', label: 'Both break even in exactly 1 quarter' },
                {
                  id: 'c',
                  label: 'Module A: saves 40 × 1.5 × 0.66 = ~40 hrs EVERY quarter (1-quarter payback!) vs. Module B saving only 10 hrs/quarter (4-quarter payback)',
                  detail: 'High churn multiplies savings repeatedly every quarter.',
                },
                { id: 'd', label: 'Neither—split 20h on A and 20h on B without finishing either' },
              ]}
              correctId="c"
              explanation="Module A saves ~40 eng-hours per quarter, paying back its 40-hour refactor cost in just 3 months and returning 120+ net hours over Year 1. Module B saves only 10 hours/quarter (1 full year just to break even)."
            />
          ),
          notes: (
            <>
              <p>
                Plug both candidates directly into the payback formula (<code>C_refactor = 40h</code>):
              </p>
              <ul>
                <li>
                  <strong>Module A (Option C):</strong> <code>40 × 1.5h × 0.66 ≈ 39.6 hrs/qtr</code> saved →{' '}
                  <code>T_payback = 40 / 39.6 ≈ 1.0 quarter</code> (returns ~120 net hours over Year 1).
                </li>
                <li>
                  <strong>Module B (Option A):</strong> <code>2 × 5h × 1.00 = 10 hrs/qtr</code> saved →{' '}
                  <code>T_payback = 40 / 10 = 4.0 quarters</code> (1 full year just to break even).
                </li>
                <li>
                  <strong>Split 20h/20h (Option D):</strong> Partially refactoring two modules without finishing either
                  leaves both carrying WIP overhead and zero drag removed!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
