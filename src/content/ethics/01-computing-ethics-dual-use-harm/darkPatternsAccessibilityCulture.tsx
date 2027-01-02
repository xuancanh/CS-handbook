import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function DarkPatternsAccessibilitySvg() {
  return (
    <svg
      viewBox="0 0 820 255"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of deceptive dark patterns and accessibility exclusion versus ethical symmetric UX"
    >
      {/* Left: Dark Pattern & Exclusion */}
      <rect x="16" y="14" width="382" height="226" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="207" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Deceptive &amp; Exclusionary UX (Anti-Patterns)
      </text>

      <rect x="34" y="52" width="346" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="207" y="71" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Roach Motel / Asymmetric Friction (7:1 Ratio)
      </text>
      <text x="207" y="88" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        1-click signup; 7-screen cancel + phone call during business hours
      </text>

      <rect x="34" y="110" width="346" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="207" y="129" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Confirmshaming &amp; Pre-Checked Telemetry
      </text>
      <text x="207" y="146" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        &ldquo;No, I prefer paying full price&rdquo; + hidden third-party data opt-in
      </text>

      <rect x="34" y="168" width="346" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="207" y="187" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Accessibility Exclusion (WCAG Failure)
      </text>
      <text x="207" y="204" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        &lt;div onclick&gt; unlabeled close icon, 2.1:1 contrast, focus trap
      </text>

      {/* Right: Ethical & Inclusive UX */}
      <rect x="422" y="14" width="382" height="226" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="613" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Symmetric &amp; Accessible UX (Ethical Baseline)
      </text>

      <rect x="440" y="52" width="346" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="613" y="71" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Click-to-Cancel Parity (1:1 Friction Ratio)
      </text>
      <text x="613" y="88" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Cancellation takes &le; steps and time as enrollment in same channel
      </text>

      <rect x="440" y="110" width="346" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="613" y="129" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Neutral Consent &amp; Clear Defaults
      </text>
      <text x="613" y="146" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Equal visual weight for Accept/Reject; privacy-preserving defaults
      </text>

      <rect x="440" y="168" width="346" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="613" y="187" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        WCAG 2.2 AA &amp; Assistive Parity
      </text>
      <text x="613" y="204" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        &ge;4.5:1 contrast, semantic &lt;button&gt;, full keyboard &amp; screen reader nav
      </text>
    </svg>
  );
}

function IncentiveConflictLoopSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Institutional incentive conflict loop showing how local metric pressure leads to normalization of deviance"
    >
      <defs>
        <marker id="icArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="20" y="34" width="170" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="105" y="59" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Narrow KPI Pressure
      </text>
      <text x="105" y="77" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        &ldquo;Hit +8% ship velocity
      </text>
      <text x="105" y="91" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        or +5% Q3 conversion&rdquo;
      </text>

      <line x1="190" y1="70" x2="224" y2="70" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#icArrow)" />

      <rect x="228" y="34" width="176" height="72" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="316" y="59" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        2. Silent Safety Waiver
      </text>
      <text x="316" y="77" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        &ldquo;Skip red-team / a11y
      </text>
      <text x="316" y="91" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        just for this release&rdquo;
      </text>

      <line x1="404" y1="70" x2="438" y2="70" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#icArrow)" />

      <rect x="442" y="34" width="176" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="530" y="59" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        3. No Immediate Crash
      </text>
      <text x="530" y="77" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Team gets praised; shortcut
      </text>
      <text x="530" y="91" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        becomes &ldquo;new normal&rdquo;
      </text>

      <line x1="618" y1="70" x2="652" y2="70" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#icArrow)" />

      <rect x="656" y="34" width="128" height="72" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="720" y="59" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        4. Tail Failure
      </text>
      <text x="720" y="77" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Outage, breach,
      </text>
      <text x="720" y="91" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        or fatal defect
      </text>

      {/* Bottom countermeasure bar */}
      <rect x="20" y="136" width="764" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="402" y="159" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Structural Antidotes: Independent Stop-the-Line Authority + Automated Policy Gates + Blameless Dissent
      </text>
      <text x="402" y="180" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Safety engineers must NOT report solely to the release-schedule owner; automated CI gates block missing checks
      </text>
    </svg>
  );
}

export const darkPatternsAccessibilityCultureTopic: Topic = {
  id: 'dark-patterns-accessibility-culture',
  number: '1.2',
  title: 'Dark Patterns, Accessibility & Safety Culture',
  summary:
    'Identify coercive UX dark patterns and WCAG exclusion, quantify friction asymmetry, and diagnose institutional incentive failures.',
  status: 'ready',
  sections: [
    {
      id: 'dark-patterns-accessibility',
      number: '1.2.1',
      title: 'Dark Patterns & Accessibility Exclusion',
      depth: 'mechanism',
      summary:
        'Deceptive UX taxonomies, WCAG 2.2 AA accessibility obligations, friction-ratio audits, and regulatory enforcement.',
      terms: ['Dark Pattern', 'Roach Motel', 'Confirmshaming', 'WCAG 2.2 AA', 'Friction Symmetry'],
      slides: [
        {
          id: 'dark-patterns-primer',
          title: 'When UX Coerces or Excludes: Vocabulary Primer',
          subtitle: 'Dark patterns manipulate consent; inaccessible UI locks out disabled users',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Dark patterns convert short-term user confusion into revenue while degrading long-term trust and legal compliance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Motivating Incident:</strong> A streaming platform celebrates a{' '}
                  <strong>+6.4%</strong> drop in monthly churn. Audit reveals the &ldquo;Cancel
                  Membership&rdquo; control was moved into an unlabeled icon with 2.0:1 gray-on-gray
                  contrast and a 6-screen survey—locking out keyboard/screen-reader users completely.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Roach Motel &amp; Friction Asymmetry</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Making it effortless to enter a state (1-click subscribe or consent) while imposing
                      disproportionate hurdles (multi-page mazes, phone-only support) to exit.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Confirmshaming &amp; Trick Wording</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Using guilt framing (<em>&ldquo;No thanks, I hate saving money&rdquo;</em>) or
                      double-negative checkboxes to steer users away from privacy or opt-out choices.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Forced Continuity &amp; Sneaking</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Quietly auto-billing after a &ldquo;free trial&rdquo; without notice, or adding
                      pre-checked insurance/telemetry items during checkout.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Accessibility Exclusion (WCAG 2.2 AA Baseline)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    More than <strong>1 in 6 people</strong> globally experience significant disability.
                    Shipping clickable <code>&lt;div&gt;</code> tags without keyboard focus, missing{' '}
                    <code>aria-label</code>s, or low text contrast (&lt;4.5:1) is not a minor cosmetic
                    bug—it systematically excludes assistive-tech users from banking, healthcare, and
                    consent controls.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Harry Brignull coined <strong>dark patterns</strong> in 2010 to name interfaces engineered
                to trick users into actions they would not freely choose—such as buying add-ons, sharing
                personal contacts, or staying subscribed. When combined with A/B testing, deceptive flows
                often look like &ldquo;wins&rdquo; on 7-day retention dashboards because confused users
                give up before completing cancellation.
              </p>
              <p>
                Accessibility exclusion frequently overlaps with dark patterns: low-contrast &ldquo;Reject
                All&rdquo; links, tiny 12×12 px close targets, and keyboard traps disproportionately block
                elderly, motor-impaired, and visually impaired users from exercising privacy and financial
                controls.
              </p>
            </>
          ),
        },
        {
          id: 'dark-patterns-svg-compare',
          title: 'Dark Patterns vs. Symmetric & Accessible Design',
          subtitle: 'Visual architecture of consent symmetry and WCAG 2.2 AA parity',
          tag: 'Visual Comparison',
          takeaway:
            'Design parity requires equal visual prominence and equal click-cost for opting out vs. opting in.',
          visual: <DarkPatternsAccessibilitySvg />,
          notes: (
            <>
              <p>
                Compare the left and right columns row by row:
              </p>
              <p>
                <strong>Row 1 (Friction Ratio):</strong> Measure clicks, wall-clock seconds, and channel
                switches. Ethical subscription design enforces a <strong>1:1 channel and step parity</strong>:
                if you subscribed online in 2 clicks, you must be able to cancel online in &le;2 steps.
              </p>
              <p>
                <strong>Row 2 (Choice Architecture):</strong> Regulatory frameworks—including the{' '}
                <strong>EU Digital Services Act (DSA Art. 25)</strong>, GDPR consent rules, and the{' '}
                <strong>FTC Click-to-Cancel</strong> rule—explicitly prohibit making &ldquo;Accept
                All&rdquo; a bright primary button while burying &ldquo;Reject&rdquo; inside a secondary
                settings tree.
              </p>
              <p>
                <strong>Row 3 (WCAG 2.2 AA):</strong> Use native semantic HTML (<code>&lt;button&gt;</code>,{' '}
                <code>&lt;a href&gt;</code>), minimum <strong>4.5:1</strong> contrast for normal text
                (<strong>3:1</strong> for large text and UI components), minimum <strong>24×24 CSS px</strong>{' '}
                target spacing (WCAG 2.2 SC 2.5.8), and visible keyboard focus rings.
              </p>
            </>
          ),
        },
        {
          id: 'dark-patterns-worked-audit',
          title: 'Worked Audit: Quantifying Friction Symmetry & Contrast',
          subtitle: 'Concrete UX telemetry and accessibility check on a checkout consent banner',
          tag: 'Worked Audit',
          takeaway:
            'Simple numeric thresholds turn subjective UI reviews into deterministic CI/design-gate checks.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Pre-Launch UX &amp; Accessibility Gate Audit</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Audit Dimension</th>
                    <th>Measured Before Fix</th>
                    <th>Required Gate Threshold</th>
                    <th>Fixed State</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">Friction Ratio (Exit / Entry Steps)</td>
                    <td className="mono" style={{ color: 'var(--danger)' }}>7 / 1 = 7.0×</td>
                    <td className="mono">&le; 1.5× (same channel)</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>2 / 2 = 1.0×</td>
                  </tr>
                  <tr>
                    <td className="mono">Consent Button Contrast</td>
                    <td className="mono" style={{ color: 'var(--danger)' }}>2.1 : 1 (#aaa on #eee)</td>
                    <td className="mono">&ge; 4.5 : 1 (WCAG AA)</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>7.4 : 1</td>
                  </tr>
                  <tr>
                    <td className="mono">Interactive Target Size</td>
                    <td className="mono" style={{ color: 'var(--danger)' }}>14 × 14 px</td>
                    <td className="mono">&ge; 24 × 24 px (WCAG 2.2)</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>36 × 36 px</td>
                  </tr>
                  <tr>
                    <td className="mono">Keyboard Tab &amp; Escape Exit</td>
                    <td className="mono" style={{ color: 'var(--danger)' }}>Trapped in modal</td>
                    <td className="mono">0 traps; Esc closes cleanly</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>Pass (axe-core 0 err)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Notice how every row converts an ethical requirement into a measurable CI artifact. Contrast
              ratios, target bounding boxes, and keyboard focus traps can all be verified automatically in
              Playwright + <code>axe-core</code> before a PR merges, while friction symmetry can be enforced
              in product-spec checklists.
            </p>
          ),
        },
        {
          id: 'dark-patterns-check',
          title: 'Retrieval Check: Diagnosing Dark Patterns vs. Benign Friction',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="Which UI pattern is an example of beneficial ('positive') safety friction rather than a deceptive dark pattern?"
              scenario="Comparing four confirmation dialogs in a production web application"
              options={[
                {
                  id: 'a',
                  label: 'Requiring users to call customer support to cancel a web-purchased plan',
                  detail: 'Channel-switching asymmetry designed to suppress cancellations.',
                },
                {
                  id: 'b',
                  label: 'Labeling the opt-out button "No, I prefer to stay insecure"',
                  detail: 'Confirmshaming using emotional guilt to bias user choice.',
                },
                {
                  id: 'c',
                  label: 'Asking the user to type a repository name before permanently deleting production data',
                  detail: 'Symmetric, transparent confirmation protecting against irreversible accidental loss.',
                },
                {
                  id: 'd',
                  label: 'Pre-checking "Share telemetry with ad partners" in collapsed settings',
                  detail: 'Sneaking / privacy-intrusive default violating informed consent.',
                },
              ]}
              correctId="c"
              explanation="Confirmation friction is ethical when it is transparent, neutral, and protects the user's own explicit goal against irreversible accidents (like deleting a production database). It becomes a dark pattern when it serves the vendor against the user's intent."
            />
          ),
          notes: (
            <p>
              Distinguishing <em>protective friction</em> from <em>coercive friction</em> comes down to
              alignment: whose interest does the extra step serve? Typing a repo name before permanent
              deletion protects the user; hiding a cancel button protects vendor revenue.
            </p>
          ),
        },
      ],
    },
    {
      id: 'incentive-conflicts-safety-culture',
      number: '1.2.2',
      title: 'Institutional Incentive Conflicts & Engineering Safety Culture',
      depth: 'internals',
      summary:
        'How Goodhart OKRs and normalization of deviance erode safety barriers, plus organizational and CI controls that sustain dissent.',
      terms: ['Goodhart Law', 'Normalization of Deviance', 'Diffusion of Responsibility', 'Stop-the-Line'],
      slides: [
        {
          id: 'safety-culture-primer',
          title: 'Why Good Engineers Ship Bad Systems: Incentive Primer',
          subtitle: 'Organizational failure modes that silently override technical standards',
          tag: 'Internals Primer',
          fragments: 2,
          takeaway:
            'Catastrophes rarely stem from one rogue developer; they emerge when local incentives reward silent shortcuts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Organizational Paradox:</strong> Postmortems of major engineering disasters
                  almost always find engineers who <em>knew</em> about the flaw weeks or months earlier—yet
                  the product shipped anyway. Why?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Goodhart&apos;s Law on OKRs</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <em>&ldquo;When a measure becomes a target, it ceases to be a good measure.&rdquo;</em>{' '}
                      Tying bonuses solely to launch dates or CTR incentivizes hiding safety defects or
                      gaming engagement.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Normalization of Deviance</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Coined by Diane Vaughan (Challenger disaster): each unpunished safety shortcut teaches
                      the team that the rule was &ldquo;excessive,&rdquo; shifting the baseline closer to
                      catastrophe.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Diffusion of Responsibility</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When ML, Infra, Product, and Legal each assume <em>&ldquo;another team owns final
                      harm review,&rdquo;</em> nobody exercises stop-ship authority.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Principal-Agent &amp; Reporting-Line Conflict</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    If the safety/privacy reviewer&apos;s promotion and performance rating depend directly on
                    a Product VP whose bonus depends on hitting Friday&apos;s launch date, dissent carries
                    personal career risk. Healthy safety cultures give safety reviewers an{' '}
                    <strong>independent escalation path</strong> (Andon cord / Stop-the-Line authority).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Treating ethics purely as individual character (&ldquo;just hire virtuous engineers&rdquo;)
                fails in real organizations. If an organization punishes missed launch deadlines loudly
                while treating long-term privacy or safety risk as invisible, rational individuals drift
                toward silence.
              </p>
              <p>
                <strong>Normalization of deviance</strong> is especially insidious in software: if a team
                bypasses a privacy-budget review or canary soak test once under deadline pressure and
                nothing breaks that week, bypassing checks becomes standard operating procedure—until a
                rare edge case turns fatal or leaks millions of records.
              </p>
            </>
          ),
        },
        {
          id: 'incentive-loop-svg',
          title: 'The Incentive Conflict Loop & Structural Antidotes',
          subtitle: 'How KPI pressure turns one-off waivers into systemic tail failures',
          tag: 'Visual Model',
          takeaway:
            'Automated policy gates and independent safety sign-off break the normalization loop before tail failure.',
          visual: <IncentiveConflictLoopSvg />,
          notes: (
            <>
              <p>
                Follow the four-stage loop across the top: narrow KPI pressure triggers a &ldquo;temporary&rdquo;
                waiver; absence of an immediate outage reinforces the shortcut; and cumulative waivers
                remove all defensive redundancy before a tail-event strikes.
              </p>
              <p>
                Look at the green structural antidote bar at the bottom: effective organizations do not rely
                on heroics. They enforce <strong>independent reporting lines</strong> for safety/security
                reviewers, <strong>automated CI policy gates</strong> that cannot be silently toggled off
                without logged executive sign-off, and <strong>blameless near-miss postmortems</strong>{' '}
                that reward catching hazards early.
              </p>
            </>
          ),
        },
        {
          id: 'normalization-state-trace',
          title: 'State Trace: How a Safety Boundary Erodes Across Four Sprints',
          subtitle: 'Step through a realistic release pipeline as unreviewed waivers accumulate',
          tag: 'State Trace',
          takeaway:
            'Every unlogged waiver removes one layer of defense-in-depth until a routine input triggers a breach.',
          visual: (
            <StateTrace
              title="Normalization of Deviance in a Telemetry Release Pipeline"
              columns={['Control / Metric', 'Current State', 'Transition']}
              steps={[
                {
                  label: 'Sprint 1 Baseline',
                  summary: 'All privacy, accessibility, and dual-use checks enforced automatically.',
                  status: 'ok',
                  state: {
                    'PII Scrubbing Gate': 'ENFORCED (CI block)',
                    'A11y Contrast Check': 'ENFORCED (axe-core)',
                    'Dual-Use / Harm Signoff': 'Required (Indep. Reviewer)',
                    'Incident Risk': 'LOW (3 defensive layers)',
                  },
                },
                {
                  label: 'Sprint 4 Deadline Waiver',
                  summary: 'PM requests temporary override on PII schema check to meet partner demo.',
                  status: 'normal',
                  state: {
                    'PII Scrubbing Gate': 'BYPASSED (--skip-privacy flag)',
                    'A11y Contrast Check': 'ENFORCED (axe-core)',
                    'Dual-Use / Harm Signoff': 'Required (Indep. Reviewer)',
                    'Incident Risk': 'ELEVATED (1st silent gap)',
                  },
                },
                {
                  label: 'Sprint 9 Metric Pressure',
                  summary: 'No incident occurred in Sprint 4, so skip-flag becomes default in CI template.',
                  status: 'normal',
                  state: {
                    'PII Scrubbing Gate': 'DISABLED BY DEFAULT',
                    'A11y Contrast Check': 'WARNING ONLY (non-blocking)',
                    'Dual-Use / Harm Signoff': 'Self-approved by feature lead',
                    'Incident Risk': 'HIGH (all independent gates gone)',
                  },
                },
                {
                  label: 'Sprint 14 Breach',
                  summary: 'New debug field logs raw location + email to public analytics bucket.',
                  status: 'fault',
                  state: {
                    'PII Scrubbing Gate': 'DISABLED BY DEFAULT',
                    'A11y Contrast Check': 'WARNING ONLY (non-blocking)',
                    'Dual-Use / Harm Signoff': 'Self-approved by feature lead',
                    'Incident Risk': 'CRITICAL BREACH (4.1M records exposed)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through Sprints 1 → 4 → 9 → 14. Notice that Sprint 4 felt harmless because no bug
              occurred during the demo. By Sprint 9, <em>self-approval</em> replaced independent review—a
              classic governance failure where the same person racing toward a bonus evaluates their own
              safety risk.
            </p>
          ),
        },
        {
          id: 'policy-gate-code-walkthrough',
          title: 'Production Pattern: Automated Release-Gate & Waiver Audit',
          subtitle: 'Enforcing non-silent ethics, accessibility, and privacy checks in CI/CD',
          tag: 'Code Walkthrough',
          takeaway:
            'Make overrides expensive, time-bounded, and cryptographically logged to independent reviewers.',
          visual: (
            <CodeWalkthrough
              title="Release Gate Policy Engine (Python)"
              filename="release_gate.py"
              language="python"
              code={`def evaluate_release(pr_meta, checks):
    # 1. Hard rights/safety invariants cannot be self-waived
    if checks.a11y_errors > 0 or checks.pii_leak_detected:
        return GateResult(allow=False, reason="Hard safety/a11y violation")

    # 2. High dual-use uplift requires independent reviewer sign-off
    if pr_meta.dual_use_score >= 52:
        if not pr_meta.indep_reviewer or pr_meta.indep_reviewer == pr_meta.author:
            return GateResult(allow=False, reason="Independent safety review required")

    # 3. Any temporary waiver must expire and page governance channel
    if pr_meta.waiver is not None:
        if pr_meta.waiver.ttl_days > 14 or not pr_meta.waiver.vp_ack:
            return GateResult(allow=False, reason="Waiver expired or unacknowledged")
        audit_log.emit("WAIVER_USED", pr_meta.id, pr_meta.waiver)

    return GateResult(allow=True, reason="All ethical & safety gates passed")`}
              steps={[
                {
                  title: 'Block Hard Rights & Safety Violations',
                  lines: [2, 3, 4],
                  tag: 'Hard Floor',
                  explanation:
                    'Accessibility errors and unredacted PII leaks fail closed automatically—no feature-owner override flag exists.',
                },
                {
                  title: 'Enforce Separation of Duties',
                  lines: [6, 7, 8, 9],
                  tag: 'Governance',
                  explanation:
                    'Checks both that dual-use sign-off exists AND that the reviewer is distinct from the PR author, blocking self-certification.',
                },
                {
                  title: 'Time-Bound & Audit-Log Waivers',
                  lines: [11, 12, 13, 14, 15],
                  tag: 'Anti-Deviance',
                  explanation:
                    'Any exception has a hard 14-day TTL and emits an immutable audit event so temporary workarounds cannot quietly become permanent.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Good governance turns principles into <strong>code invariants</strong>. Requiring{' '}
                <code>indep_reviewer != author</code> prevents self-approval, and bounding waiver TTLs to 14
                days directly counteracts normalization of deviance.
              </p>
              <Callout kind="production" title="Andon Cord Culture">
                Pair automated gates with explicit cultural protection: any engineer who triggers a
                stop-the-line hold for a verified safety or privacy defect should receive recognition in
                performance reviews—not blame for delaying a launch.
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
