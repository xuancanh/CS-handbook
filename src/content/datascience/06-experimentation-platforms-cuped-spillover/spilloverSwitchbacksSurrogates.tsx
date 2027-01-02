import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
} from '@/primitives';
import { CupedSrmSwitchbackLab } from './labs/CupedSrmSwitchbackLab';

function SpilloverDesignsSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of user-level cannibalization bias, cluster and ego-cluster randomization, and temporal switchbacks with washout"
    >
      {/* Panel 1: User-level SUTVA failure */}
      <rect x="12" y="10" width="254" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="139" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. User-Level A/B (Cannibalization)
      </text>
      <text x="139" y="45" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Shared scarce supply violates SUTVA
      </text>
      <rect x="30" y="64" width="90" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="75" y="86" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">Treated Rider</text>
      <rect x="158" y="64" width="90" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="203" y="86" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">Control Rider</text>
      <rect x="86" y="120" width="106" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="139" y="141" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">1 Shared Driver</text>
      <line x1="75" y1="102" x2="115" y2="118" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="203" y1="102" x2="163" y2="118" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="26" y="164" width="226" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="139" y="182" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--danger)">
        Control loses ride → 2× fake lift!
      </text>

      {/* Panel 2: Ego-Cluster & Geo Cluster */}
      <rect x="283" y="10" width="254" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="410" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        2. Cluster &amp; Ego-Cluster Designs
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Isolate interference inside cluster boundary
      </text>
      {/* Cluster A */}
      <circle cx="352" cy="106" r="42" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="352" cy="106" r="10" fill="var(--accent)" />
      <circle cx="332" cy="86" r="5" fill="var(--accent)" />
      <circle cx="372" cy="92" r="5" fill="var(--accent)" />
      <circle cx="342" cy="126" r="5" fill="var(--accent)" />
      <text x="352" y="158" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">Ego Cluster (T)</text>

      {/* Cluster B */}
      <circle cx="468" cy="106" r="42" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <circle cx="468" cy="106" r="10" fill="var(--text-muted)" />
      <circle cx="448" cy="90" r="5" fill="var(--text-muted)" />
      <circle cx="486" cy="118" r="5" fill="var(--text-muted)" />
      <text x="468" y="158" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">Ego Cluster (C)</text>

      <rect x="297" y="164" width="226" height="30" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="410" y="182" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--teal)">
        SE scales by 1/√G (G = # clusters)
      </text>

      {/* Panel 3: Switchback */}
      <rect x="554" y="10" width="254" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="681" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        3. Switchback Design (Time Blocks)
      </text>
      <text x="681" y="45" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Flip entire market T / C across time windows
      </text>
      {[
        { x: 568, lbl: 'T', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { x: 614, lbl: 'W', fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
        { x: 642, lbl: 'C', fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' },
        { x: 688, lbl: 'W', fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
        { x: 716, lbl: 'C', fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' },
        { x: 762, lbl: 'T', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
      ].map((b, i) => (
        <g key={i}>
          <rect
            x={b.x}
            y="78"
            width={b.lbl === 'W' ? 22 : 42}
            height="46"
            rx="5"
            fill={b.fill}
            stroke={b.stroke}
            strokeWidth="1.5"
          />
          <text
            x={b.x + (b.lbl === 'W' ? 11 : 21)}
            y="105"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="var(--text)"
          >
            {b.lbl}
          </text>
        </g>
      ))}
      <text x="681" y="146" textAnchor="middle" fontSize="8.4" fill="var(--warn)">
        W = Washout / Burn-in (discards carryover)
      </text>
      <rect x="568" y="164" width="226" height="30" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="681" y="182" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--purple)">
        Uses Newey–West / block-clustered SEs
      </text>
    </svg>
  );
}

function SurrogateIndexSvg() {
  return (
    <svg
      viewBox="0 0 820 195"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Athey Surrogate Index DAG vs broken clickbait direct effect bypassing short-term surrogates"
    >
      <defs>
        <marker id="surrArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      {/* Left: Valid Surrogate Index */}
      <rect x="14" y="10" width="388" height="175" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        A. Valid Surrogate Index (Prentice + Comparability)
      </text>
      <text x="30" y="45" fontSize="9" fill="var(--text-muted)">
        Multiple 14-day signals S₁, S₂, S₃ mediate ALL long-term impact on Y_12mo
      </text>

      <rect x="30" y="88" width="76" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="68" y="110" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Exp T</text>

      <rect x="150" y="58" width="112" height="26" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="206" y="75" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--teal)">S₁: Week-2 Sessions</text>
      <rect x="150" y="92" width="112" height="26" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="206" y="109" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--teal)">S₂: Feature Breadth</text>
      <rect x="150" y="126" width="112" height="26" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="206" y="143" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--teal)">S₃: Latency / Errors</text>

      <rect x="302" y="84" width="84" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="344" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Y_12mo</text>
      <text x="344" y="118" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">LTV / Churn</text>

      <line x1="108" y1="98" x2="147" y2="72" stroke="var(--text-secondary)" strokeWidth="1.6" markerEnd="url(#surrArr)" />
      <line x1="108" y1="106" x2="147" y2="105" stroke="var(--text-secondary)" strokeWidth="1.6" markerEnd="url(#surrArr)" />
      <line x1="108" y1="114" x2="147" y2="139" stroke="var(--text-secondary)" strokeWidth="1.6" markerEnd="url(#surrArr)" />
      <line x1="264" y1="72" x2="299" y2="96" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#surrArr)" />
      <line x1="264" y1="105" x2="299" y2="106" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#surrArr)" />
      <line x1="264" y1="139" x2="299" y2="116" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#surrArr)" />

      {/* Right: Broken Surrogate Paradox */}
      <rect x="418" y="10" width="388" height="175" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--danger)">
        B. Surrogate Failure: Direct Bypass &amp; Unmeasured U
      </text>
      <text x="434" y="45" fontSize="9" fill="var(--text-muted)">
        Clickbait boosts 7-day clicks (+12%) while silently hurting 90-day trust (−4%)!
      </text>

      <rect x="436" y="88" width="84" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="478" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">Clickbait T</text>

      <rect x="572" y="62" width="106" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="625" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">7-day Clicks S (+)</text>

      <rect x="710" y="88" width="82" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="751" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">Y_90d (−)</text>

      <line x1="522" y1="98" x2="569" y2="80" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#surrArr)" />
      <line x1="680" y1="80" x2="708" y2="98" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#surrArr)" />
      {/* Direct negative bypass */}
      <path d="M 478 126 Q 614 166 744 126" fill="none" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="5 3" markerEnd="url(#surrArr)" />
      <text x="614" y="166" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Broken Surrogacy: direct negative path T → Y_90d!
      </text>
    </svg>
  );
}

export const spilloverSwitchbacksSurrogatesTopic: Topic = {
  id: 'ds-06-spillover-switchbacks-surrogates',
  number: '6.2',
  title: 'SUTVA Violations, Switchbacks, Cluster Designs & Long-Term Surrogates',
  summary:
    'Detecting and solving marketplace cannibalization and social network spillover via Switchbacks, Geo/Cluster and Ego-Cluster randomization, Multiple Randomization Designs, and Athey–Chetty Surrogate Indices—plus CupedSrmSwitchbackLab.',
  status: 'ready',
  sections: [
    {
      id: 'ds-06-spillover-designs',
      number: '6.2.1',
      title: 'SUTVA Violations: Cannibalization, Network Spillover, Switchbacks & Clusters',
      depth: 'internals',
      summary:
        'Why standard user-level A/B tests fail in two-sided marketplaces and social graphs—and how Switchbacks, Cluster, Ego-Cluster, and Two-Sided randomization restore causal validity.',
      prerequisites: ['Section 5.1.1 (SUTVA)', 'Section 6.1.1 (Experimentation Platforms)'],
      terms: [
        'SUTVA Interference & Marketplace Cannibalization',
        'Direct vs. Spillover Treatment Effects',
        'Switchback Experiment & Washout',
        'Cluster & Ego-Cluster Randomization',
        'Two-Sided / Multiple Randomization Designs (MRD)',
      ],
      slides: [
        {
          id: 'ds-06-spillover-primer',
          title: 'When User Randomization Lies: SUTVA Violations & Design Vocabulary',
          subtitle:
            'Understanding cannibalization in marketplaces and interference in social networks',
          tag: 'Internals · Primer',
          fragments: 2,
          takeaway:
            'Whenever treated and control units compete for shared inventory or message one another on a social graph, user-level A/B double-counts transfers as net growth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: Why Did Our +10% Lift Vanish at 100% Rollout?</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  A ride-hailing or vacation-rental marketplace gives 50% of listings a "SuperBoost" badge. In a user/listing-level
                  A/B test, boosted listings get <strong>+10%</strong> more bookings (<MathFormula tex="p < 10^{-6}" />). Yet when
                  rolled out to 100% of listings, total marketplace bookings change by <strong>0%</strong>! Why? Because total
                  demand was fixed—boosted listings merely stole bookings from Control listings!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Interference &amp; Estimand Vocabulary</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Marketplace Cannibalization:</strong> Supply- or demand-constrained competition where lifting
                        Treatment pushes Control down (<MathFormula tex="Y_i(T_i, \mathbf{T}_{-i})" /> depends on others’ arms).
                      </li>
                      <li>
                        <strong>Total Treatment Effect (TTE):</strong> True global launch impact comparing 100% Treated vs. 0%
                        Treated—what the business actually cares about!
                      </li>
                      <li>
                        <strong>Network Spillover:</strong> Treated user shares a new video/call feature with a Control friend,
                        lifting Control too (attenuating naive A/B toward zero!).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Interference-Proof Designs
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Switchback Design:</strong> Randomizes entire markets across <em>time blocks</em> (e.g., 2-hour
                        windows T vs. C), discarding brief <strong>washout</strong> periods to kill temporal carryover.
                      </li>
                      <li>
                        <strong>Cluster / Ego-Cluster:</strong> Groups densely connected graph neighbors (or whole cities) into
                        one randomization unit so interactions stay inside the cluster.
                      </li>
                      <li>
                        <strong>Two-Sided / MRD (Bajari et al.):</strong> Jointly randomizes buyers and sellers (or edge
                        buckets) to separate direct vs. spillover effects!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the two opposite directions of SUTVA bias:
              </p>
              <ul>
                <li>
                  <strong>Zero-sum cannibalization</strong> (fixed drivers/hotels/ad slots) creates <strong>positive false
                  alarms</strong>—Treatment steals from Control, so <MathFormula tex="\bar{Y}_T - \bar{Y}_C" /> is{' '}
                  <em>twice</em> the stolen transfer!
                </li>
                <li>
                  <strong>Positive social spillover</strong> (collaborative docs, referral invites, video calls) creates{' '}
                  <strong>false negatives</strong>—Control users benefit from Treated friends, shrinking{' '}
                  <MathFormula tex="\bar{Y}_T - \bar{Y}_C" /> below the true 100%-rollout TTE!
                </li>
              </ul>
            </>
          ),
          terms: [
            'SUTVA Interference & Marketplace Cannibalization',
            'Direct vs. Spillover Treatment Effects',
            'Switchback Experiment & Washout',
            'Cluster & Ego-Cluster Randomization',
          ],
        },
        {
          id: 'ds-06-spillover-designs-svg',
          title: 'Visualizing Cannibalization, Ego-Clusters & Switchback Blocks',
          subtitle:
            'How changing the unit of randomization trades statistical power against interference bias',
          tag: 'Internals · Visual',
          takeaway:
            'Cluster and switchback designs shrink effective sample size from N users to G clusters or B time blocks, demanding CUPED/pre-period regression to restore power.',
          visual: <SpilloverDesignsSvg />,
          notes: (
            <>
              <p>
                Compare the three panels:
              </p>
              <ol>
                <li>
                  <strong>Panel 1 (User-Level A/B):</strong> Two riders compete for 1 driver. Giving priority to the Treated
                  rider awards them the ride while pushing Control’s fulfillment to 0%—manufacturing fake lift.
                </li>
                <li>
                  <strong>Panel 2 (Cluster / Ego-Cluster):</strong> LinkedIn’s Ego-Cluster design selects an "ego" user plus
                  their tight 1-hop neighborhood and assigns the whole cluster to T or C, keeping social interactions internal.
                  Caution: graph hubs still leak across cluster boundaries unless weighted by cluster exposure saturation!
                </li>
                <li>
                  <strong>Panel 3 (Switchback):</strong> Ideal for pricing, dispatch, and ETA algorithms in physical markets.
                  Choose block length <MathFormula tex="\ge 2\times" /> the marketplace memory/fulfillment cycle (e.g., 60–120
                  minutes for delivery, 1 day for hotel search) and trim washout boundaries so an order placed in block{' '}
                  <MathFormula tex="k" /> doesn’t bleed into block <MathFormula tex="k+1" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ds-06-spillover-worked-math',
          title: 'Worked Toy Marketplace: Exact 100% Cannibalization Math & Switchback SEs',
          subtitle:
            'Calculating how naive user-level A/B fabricates a +50% lift when true market capacity is capped, plus HAC variance for switchbacks',
          tag: 'Internals · Worked Math',
          fragments: 2,
          takeaway:
            'In a capped-supply market, buyer-only and seller-only splits give different biased numbers; comparing them via Multiple Randomization Designs (MRD) measures exact cannibalization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">A. 2-Rider, 1-Driver Toy Marketplace</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Suppose every period has 1 Treated rider, 1 Control rider, and <strong>1 Driver</strong> (max 1 ride total):<br />
                      • <strong>At 0% rollout:</strong> Each rider has 50% chance → <MathFormula tex="\bar{Y}_C = 0.50" />, Total = 1.<br />
                      • <strong>At 100% rollout:</strong> Still only 1 driver → each gets 50% → True{' '}
                      <MathFormula tex="\text{TTE} = \mathbf{0.00}" />!<br />
                      • <strong>50/50 User-Level A/B (boosted Treated wins 75% of ties):</strong>{' '}
                      <MathFormula tex="\bar{Y}_T = 0.75,\ \bar{Y}_C = 0.25 \implies \hat{\tau}_{\text{AB}} = 0.75 - 0.25 = \mathbf{+0.50}" />{' '}
                      (+100% relative lift—pure mirage!).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      B. Switchback &amp; MRD Variance Rules
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      1. <strong>Never compute user-level SEs in a Switchback!</strong> If 50,000 rides happen across 28 two-hour
                      blocks, effective <MathFormula tex="N" /> is <strong>28 blocks</strong>, not 50,000 rides. Aggregate each
                      block into one summary row and use <strong>Newey–West HAC</strong> or permutation randomization inference
                      (Bojinov, Simchi-Levi &amp; Zhao 2023).<br />
                      2. <strong>Multiple Randomization Design (MRD):</strong> Randomize simultaneously on a{' '}
                      <MathFormula tex="(\text{Buyer}, \text{Seller})" /> grid; compare buyer-side vs. seller-side saturation
                      cells to measure cannibalization directly in one test!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the 2-rider, 1-driver toy model exposes why user-level A/B fails in supply-constrained markets:
                the driver cap holds <MathFormula tex="\bar{Y}_T + \bar{Y}_C = 1.0" /> constant, so any +0.25 gain for Treatment
                forces a −0.25 drop in Control, producing a +0.50 difference when true TTE is 0.00!
              </p>
            </>
          ),
          terms: ['Two-Sided / Multiple Randomization Designs (MRD)'],
        },
        {
          id: 'ds-06-spillover-check',
          title: 'Designing Interference-Aware Experiments & Retrieval Check',
          subtitle:
            'Choosing between Switchback, Cluster, Ego-Cluster, and User-Level designs across product surfaces',
          tag: 'Internals · Check',
          takeaway:
            'Match randomization unit to the interference boundary: user-level when supply/graph is uncoupled, switchback for fast local dispatch, geo/ego-cluster for persistent habit or graph features.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Production Design Selection Matrix</div>
                <table className="state-trace-table" style={{ fontSize: '0.79rem' }}>
                  <thead>
                    <tr>
                      <th>Surface / Mechanism</th>
                      <th>Interference Channel</th>
                      <th>Recommended Design</th>
                      <th>Primary Trade-Off</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Checkout button color</td>
                      <td>None (independent users)</td>
                      <td>User-level A/B + CUPED</td>
                      <td>Highest power, zero spillover</td>
                    </tr>
                    <tr>
                      <td>Courier dispatch / surge pricing</td>
                      <td>Shared real-time drivers (short memory)</td>
                      <td>City × Time Switchback + Washout</td>
                      <td>Eliminates cannibalization; power = # blocks</td>
                    </tr>
                    <tr>
                      <td>Messaging / Group chat feature</td>
                      <td>Social graph 1-hop edges</td>
                      <td>Ego-Cluster or Graph-Cut Clusters</td>
                      <td>Captures viral spillover; requires cluster SEs</td>
                    </tr>
                    <tr>
                      <td>TV/Brand awareness or B2B account</td>
                      <td>Multi-week habit + geo competition</td>
                      <td>Geo-Cluster DID / Synthetic Control</td>
                      <td>Low cluster count (G = 20–50); slow runtime</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <CheckQuestion
                prompt="A food-delivery marketplace tests a new Courier Dispatch AI using a 14-day city-hour Switchback (switching T and C every 60 minutes across 10 cities = 3,360 city-hour blocks). The analyst computes a standard two-sample t-test over 400,000 individual orders and reports p = 0.0001. What is wrong with this p-value?"
                scenario="400,000 orders clustered inside 3,360 time-correlated 1-hour switchback blocks."
                options={[
                  {
                    id: 'a',
                    label: 'Orders inside the same city-hour block are positively correlated and treatment was assigned at the block level—ignoring clustering & serial carryover severely understates SEs and inflates false positives.',
                  },
                  { id: 'b', label: 'Switchbacks can only be analyzed with Callaway–Sant’Anna DID.' },
                  { id: 'c', label: '60-minute blocks always double-count cannibalization unless riders are also hashed.' },
                  { id: 'd', label: '400,000 orders is too small for a normal approximation; use Fisher exact test.' },
                ]}
                correctId="a"
                explanation="Because treatment is assigned at the city-hour block level (and adjacent blocks share carryover drivers/orders), individual orders inside a block are NOT independent draws. Treating N = 400,000 instead of B = 3,360 correlated blocks drastically underestimates variance. Aggregate to block-level outcomes and apply block-clustered / Newey–West HAC standard errors or randomization inference over the assignment schedule."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Also watch out for <strong>multi-day learning / user frustration</strong> in switchbacks: if flipping a rider’s
                UI or price every 60 minutes breaks user trust or triggers long-term habit formation, temporal switchbacks cannot
                measure long-run effects—use Geo-Cluster randomization or Synthetic Control instead.
              </p>
            </>
          ),
          references: [
            {
              label: 'Design and Analysis of Switchback Experiments',
              authors: 'I. Bojinov, D. Simchi-Levi & J. Zhao',
              venue: 'Management Science, 69(7): 3759–3777',
              year: 2023,
              note: 'Derives optimal switchback block lengths, carryover boundaries, and randomization inference.',
            },
          ],
        },
      ],
    },
    {
      id: 'ds-06-surrogates-lab',
      number: '6.2.2',
      title: 'Long-Term Surrogates & Interactive Experimentation Lab',
      depth: 'sota',
      summary:
        'Bridging the gap between 14-day A/B tests and 12-month LTV/retention via Prentice Criteria, Athey–Chetty Surrogate Indices, and experimenting interactively in CupedSrmSwitchbackLab.',
      prerequisites: ['Section 6.1.2 (CUPED/CUPAC)', 'Section 6.2.1 (Experiment Designs)'],
      terms: [
        'Prentice Criteria for Surrogates',
        'Surrogate Index (Athey et al.)',
        'Surrogacy & Comparability Assumptions',
        'Surrogate Paradox',
      ],
      slides: [
        {
          id: 'ds-06-surrogate-primer',
          title: 'Predicting 12-Month LTV in 14 Days: Surrogate Vocabulary',
          subtitle:
            'Why single short-term proxy metrics fail—and how multi-signal Surrogate Indices estimate long-term causal lift',
          tag: 'SOTA · Primer',
          fragments: 2,
          takeaway:
            'A single short-term click metric often fails Prentice’s Surrogacy condition; combining diverse early behavioral signals into a Surrogate Index improves identification—but never replaces periodic long-term holdouts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: We Cannot Run Every A/B Test for 12 Months</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Product teams want to maximize 12-month Customer Lifetime Value (LTV) or annual subscription renewal, yet
                  typical A/B tests last only 14–28 days. If you optimize purely for Day-7 clicks, clickbait wins. How do
                  Netflix, Spotify, and Meta estimate 12-month impact from a 14-day experiment?
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Surrogate Identification Terms</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Surrogate Index (Athey et al. 2019):</strong> A weighted predictor{' '}
                        <MathFormula tex="\hat{\mu}(S_i) = \hat{\mathbb{E}}[Y_{\text{long}} \mid S_i, X_i]" /> trained on
                        historical data mapping a <em>vector</em> of short-term metrics <MathFormula tex="S_i" /> (retention,
                        breadth, errors) to <MathFormula tex="Y_{\text{long}}" />.
                      </li>
                      <li>
                        <strong>Surrogacy Condition:</strong> <MathFormula tex="Y_{\text{long}} \perp T \mid (S, X)" /> — ALL
                        long-term treatment effects flow through the observed short-term bundle <MathFormula tex="S" />.
                      </li>
                      <li>
                        <strong>Comparability:</strong> Historical relation <MathFormula tex="P(Y_{\text{long}} \mid S, X)" />{' '}
                        still holds in the new experiment.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Single Proxies Fail (Surrogate Paradox)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Even when <MathFormula tex="S" /> correlates strongly with <MathFormula tex="Y_{\text{long}}" /> in
                      historical data, an experiment can raise <MathFormula tex="S" /> while <em>harming</em>{' '}
                      <MathFormula tex="Y_{\text{long}}" /> (the <strong>Surrogate Paradox</strong>)—for instance, aggressive
                      pop-up ads boost 7-day ad revenue <MathFormula tex="S" /> while driving 90-day user churn!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle difference between <strong>CUPED</strong> and a <strong>Surrogate Index</strong>: CUPED uses{' '}
                <em>pre-experiment</em> covariates <MathFormula tex="X" /> strictly to reduce variance on an already-observed{' '}
                <MathFormula tex="Y" />. By contrast, a Surrogate Index uses <em>post-experiment short-term</em> outcomes{' '}
                <MathFormula tex="S" /> to <strong>impute an unobserved long-term</strong> outcome <MathFormula tex="Y_{\text{long}}" />!
              </p>
              <Callout kind="production" title="Calibration With Long-Term Holdouts">
                Maintain a small 1%–2% <strong>long-term holdout</strong> (or periodic 90-day validation tests) so you can
                continuously verify Comparability and re-train the Surrogate Index weights when user behavior shifts.
              </Callout>
            </>
          ),
          terms: [
            'Prentice Criteria for Surrogates',
            'Surrogate Index (Athey et al.)',
            'Surrogacy & Comparability Assumptions',
            'Surrogate Paradox',
          ],
        },
        {
          id: 'ds-06-surrogate-svg',
          title: 'Surrogate Index DAG vs. Direct-Bypass Failure Mode',
          subtitle:
            'Visualizing why rich multi-dimensional short-term surrogates outperform single proxy KPIs',
          tag: 'SOTA · Visual',
          takeaway:
            'Surrogacy fails whenever treatment opens a direct path T → Y_long (like trust erosion or notification fatigue) not captured in S.',
          visual: <SurrogateIndexSvg />,
          notes: (
            <>
              <p>
                Look at Panel A vs. Panel B:
              </p>
              <ul>
                <li>
                  In <strong>Panel A</strong>, including negative/quality signals (<MathFormula tex="S_3" /> latency, hide/mute
                  rates, session depth) alongside positive engagement (<MathFormula tex="S_1, S_2" />) helps block direct
                  bypass paths so <MathFormula tex="Y_{\text{12mo}} \perp T \mid S" /> holds much more closely.
                </li>
                <li>
                  In <strong>Panel B</strong>, if the surrogate model only watches 7-day clicks, it completely misses the
                  dashed red direct arrow (user annoyance → uninstall at Week 6).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The Surrogate Index: Combining Short-Term Proxies to Estimate Long-Term Treatment Effects More Rapidly and Precisely',
              authors: 'S. Athey, R. Chetty, G. W. Imbens & H. Kang',
              venue: 'NBER Working Paper 26463',
              year: 2019,
              note: 'Formalizes Surrogacy + Comparability conditions for multi-proxy long-term estimation.',
            },
          ],
        },
        {
          id: 'ds-06-interactive-lab-slide',
          title: 'Interactive Experimentation Platform Lab & Final Mastery Check',
          subtitle:
            'Test SRM χ² forensics, CUPED sample-size speedup, and marketplace cannibalization vs. switchbacks live',
          tag: 'Lab · Interactive',
          takeaway:
            'Trustworthy experimentation requires clean hash-bucketing + SRM gates, CUPED/CUPAC variance reduction, interference-aware designs, and validated long-term surrogates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CupedSrmSwitchbackLab />

              <CheckQuestion
                prompt="A streaming platform validates a 14-day Surrogate Index (trained on 2023 historical data using watch-hours S₁ and homepage clicks S₂) to predict 12-month subscriber retention. In 2025, an AI Auto-Play feature boosts S₁ (+8%) and S₂ (+5%), so the Surrogate Index predicts +1.8% 12-month retention. Yet a 6-month holdout shows −0.9% actual retention! Which assumption failed?"
                scenario="AI Auto-Play increases short-term watch hours by playing trailers automatically when idle."
                options={[
                  { id: 'a', label: 'Positivity failed because 100% of users had nonzero propensity.' },
                  { id: 'b', label: 'SRM χ² invalidated the 14-day watch-hour difference.' },
                  {
                    id: 'c',
                    label: 'Surrogacy / Comparability failed: Auto-Play inflated S₁ artificially (passive idle playback) and eroded satisfaction via a direct negative path bypassing S₁, S₂.',
                  },
                  { id: 'd', label: 'CUPED θ* was negative, flipping the sign of the Surrogate Index.' },
                ]}
                correctId="c"
                explanation="Goodhart's Law meets Surrogacy failure! Historical 2023 data reflected active intentional watch hours (S₁ -> high retention). Auto-Play changed the data-generating meaning of S₁ (passive idle playback) and caused subscriber annoyance directly hurting retention—violating both Surrogacy (T -> Y_long directly) and Comparability (P(Y_long | S) shifted)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Experiment across all three tabs of <strong>CupedSrmSwitchbackLab</strong>:
              </p>
              <ul>
                <li>
                  <strong>SRM Forensics:</strong> See how even a 51.9% / 48.1% split across 20,000 users explodes to{' '}
                  <MathFormula tex="\chi^2 = 28.88" /> (<MathFormula tex="p < 10^{-7}" />).
                </li>
                <li>
                  <strong>CUPED / CUPAC:</strong> Drag <MathFormula tex="\rho" /> from 0.00 to 0.85 and watch the green CUPED
                  95% CI shrink sharply past zero without shifting the mean!
                </li>
                <li>
                  <strong>Cannibalization &amp; Switchback:</strong> Contrast naive user-level A/B’s inflated cannibalization
                  lift against an unbiased Switchback design.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
