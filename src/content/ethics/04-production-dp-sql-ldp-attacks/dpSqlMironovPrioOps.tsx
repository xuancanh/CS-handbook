import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { DpSqlThresholdMironovLab } from './labs/DpSqlThresholdMironovLab';

function DpSqlPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DP-SQL execution pipeline showing contribution bounding, keyset tau-thresholding, and calibrated noise addition"
    >
      <defs>
        <marker id="sqlArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="24" width="176" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="102" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. User Contribution Cap
      </text>
      <text x="102" y="66" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        L₀ = max groups/user
      </text>
      <text x="102" y="83" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        L∞ = clamp value [L, U]
      </text>
      <text x="102" y="106" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Reservoir-sample rows per
      </text>
      <text x="102" y="120" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        privacy_unit (user_id)
      </text>

      <line x1="190" y1="81" x2="218" y2="81" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sqlArrow)" />

      <rect x="222" y="24" width="186" height="114" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="315" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        2. Per-User Pre-Agg
      </text>
      <text x="315" y="66" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Aggregate per (user_id, key)
      </text>
      <text x="315" y="83" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        BEFORE global GROUP BY
      </text>
      <text x="315" y="106" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Bounds L₁ / L₂ sensitivity
      </text>
      <text x="315" y="120" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        even across SQL JOINs
      </text>

      <line x1="408" y1="81" x2="436" y2="81" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sqlArrow)" />

      <rect x="440" y="24" width="186" height="114" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="533" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        3. Noise + τ-Threshold
      </text>
      <text x="533" y="66" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Add Lap(Δ₁/ε) or N(0,σ²)
      </text>
      <text x="533" y="83" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        DROP key if noisy_cnt &lt; τ
      </text>
      <text x="533" y="106" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Prevents 1 unique user from
      </text>
      <text x="533" y="120" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        revealing a secret group key!
      </text>

      <line x1="626" y1="81" x2="654" y2="81" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sqlArrow)" />

      <rect x="658" y="24" width="148" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="732" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        4. Safe Release
      </text>
      <text x="732" y="68" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Debit Privacy Odometer
      </text>
      <text x="732" y="86" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Emit noisy keys &amp; sums
      </text>
      <text x="732" y="108" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--ok)">
        (ε, δ)-DP guaranteed
      </text>

      {/* Bottom Engine Comparison */}
      <rect x="14" y="154" width="792" height="66" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Production DP-SQL Engines: Same Core Math, Different Execution Layers
      </text>
      <text x="410" y="194" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        • Tumult Analytics (Spark + zCDP, Census/IRS)   • Google DP / ZetaSQL (Privacy on Beam + τ-threshold)   • Chorus (SQL Rewriter on standard DBs)
      </text>
      <text x="410" y="210" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        All three forbid unbounded GROUP BY without public keysets or δ-calibrated τ-thresholding
      </text>
    </svg>
  );
}

function MironovLsbAttackSvg() {
  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Mironov 2012 floating-point attack showing disjoint IEEE-754 output grids for naive float64 Laplace versus overlapping integer discrete Laplace"
    >
      {/* Left: Vulnerable float64 */}
      <rect x="14" y="16" width="386" height="198" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="207" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Vulnerable: Naive float64 Laplace (Mironov 2012)
      </text>
      <text x="207" y="56" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Adds float64(c) + (-b·sgn(u)·ln(1-2|u|))
      </text>

      {/* Grid visualization */}
      <line x1="36" y1="98" x2="378" y2="98" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[60, 110, 160, 210, 260, 310, 355].map((x, idx) => (
        <g key={x}>
          <circle cx={x} cy={88} r={4.5} fill={idx % 2 === 0 ? 'var(--accent)' : 'transparent'} stroke="var(--accent)" strokeWidth="1.5" />
          <circle cx={x + 14} cy={110} r={4.5} fill={idx % 2 === 1 ? 'var(--purple)' : 'transparent'} stroke="var(--purple)" strokeWidth="1.5" />
        </g>
      ))}
      <text x="207" y="75" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Possible float64 outputs for c = 100 (blue dots)
      </text>
      <text x="207" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        Possible float64 outputs for c&apos; = 101 (offset purple dots!)
      </text>

      <rect x="30" y="148" width="354" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="207" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Some float64 values y have P(M(100)=y) &gt; 0 AND P(M(101)=y) = 0!
      </text>
      <text x="207" y="186" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Ratio = p / 0 = ∞ → Pure ε-DP completely destroyed!
      </text>

      {/* Right: Safe Discrete / Snapping */}
      <rect x="420" y="16" width="386" height="198" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="613" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Safe: Snapping / Exact Discrete Laplace &amp; Gaussian
      </text>
      <text x="613" y="56" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Sample directly over integers Z (or snap to power-of-2 grid)
      </text>

      <line x1="442" y1="98" x2="784" y2="98" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[470, 518, 566, 614, 662, 710, 758].map((x) => (
        <g key={x}>
          <circle cx={x} cy={88} r={4.5} fill="var(--accent)" />
          <circle cx={x} cy={110} r={4.5} fill="var(--purple)" />
        </g>
      ))}
      <text x="613" y="75" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        c = 100 maps onto exact integer grid Z
      </text>
      <text x="613" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        c&apos; = 101 maps onto the IDENTICAL integer grid Z!
      </text>

      <rect x="436" y="148" width="354" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="613" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Every integer z has non-zero probability under BOTH c and c&apos;
      </text>
      <text x="613" y="186" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Ratio strictly ≤ e^ε everywhere (OpenDP / Canonne–Kamath–Steinke)
      </text>
    </svg>
  );
}

export const dpSqlMironovPrioOpsTopic: Topic = {
  id: 'dp-sql-mironov-prio-ops',
  number: '4.2',
  title: 'DP-SQL Engines, Floating-Point Attacks & Distributed Ops',
  summary:
    'Design safe DP-SQL queries with contribution bounding and tau-thresholding, defeat Mironov IEEE-754 LSB leaks with discrete samplers, and operate Prio/DAP and privacy budget SLOs.',
  status: 'ready',
  sections: [
    {
      id: 'dp-sql-engines-thresholding',
      number: '4.2.1',
      title: 'DP-SQL Engines, Contribution Bounding & τ-Thresholding',
      depth: 'internals',
      summary:
        'How Tumult Analytics, Google DP, and Chorus prevent rare-key disclosure via per-user clamping and partition thresholding.',
      terms: ['Contribution Bounding', 'Tau-Thresholding', 'Public Keyset', 'Tumult Analytics', 'Google DP', 'Chorus'],
      slides: [
        {
          id: 'dp-sql-primer',
          title: 'Why GROUP BY Leaks Even With Laplace Noise: DP-SQL Primer',
          subtitle: 'Partition selection, contribution bounding, and the three major DP-SQL engines',
          tag: 'Internals Primer',
          fragments: 2,
          takeaway:
            'In SQL, the mere presence or absence of a GROUP BY key leaks an individual unless keys are public or pass a delta-calibrated tau-threshold.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Rare-Group Leak:</strong> Suppose an analyst runs{' '}
                  <code>SELECT diagnosis, COUNT(*) + Lap(2) FROM patients GROUP BY diagnosis</code>. If
                  only <strong>1 patient</strong> in the whole hospital has <code>Ebola</code>, the query
                  emits row <code>(&ldquo;Ebola&rdquo;, 0.4)</code> when they are in the DB—and omits the
                  row completely when they are absent! The <em>key&apos;s existence</em> breaks DP with{' '}
                  <span className="mono">ε = ∞</span>!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">τ-Thresholding (Partition Selection)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When group keys are <strong>private</strong> (discovered from data, not a public
                      catalog), DP-SQL engines add noise to each partition&apos;s count and{' '}
                      <strong>drop any partition below threshold τ</strong>, calibrated so a single-user
                      group survives with probability at most <span className="mono">δ</span>!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Contribution Bounding (L₀ &amp; L∞)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      One user might trigger 500 rows across 20 categories! Engines enforce{' '}
                      <strong>L₀</strong> (max distinct groups per user) and{' '}
                      <strong>L∞</strong> (max value per group per user) <em>before</em> global
                      aggregation.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Tumult Analytics</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Python/Apache Spark engine built for scale (US Census, IRS). Uses{' '}
                      <strong>zCDP</strong>, explicit public <code>KeySet</code>s or DP thresholding, and
                      automated join sensitivity tracking.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Google DP / ZetaSQL</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Powers <em>Privacy on Beam</em> and Google COVID mobility reports. Rewrites SQL
                      <code>SELECT WITH DIFFERENTIAL_PRIVACY</code> with per-user clamping &amp;{' '}
                      <code>τ</code>-partition selection.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Chorus (Uber / Academic)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A database-agnostic <strong>SQL query rewriter</strong> that injects clipping and
                      noise SQL clauses in front of existing warehouses (Postgres, Presto, Spark) without
                      rewriting the storage engine.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Public KeySets</strong> (known upfront from domain standards, like the 50
                US States or ICD-10 diagnosis codes) are strictly better than data-driven{' '}
                <code>GROUP BY</code> whenever available: with a fixed public KeySet, you output every key
                (even noisy counts near 0), spending <strong>zero δ</strong> on partition discovery!
              </p>
              <p>
                Whenever keys <em>are</em> private (search queries, URL paths, custom tags), you MUST use{' '}
                <code>τ</code>-thresholding (costing <span className="mono">(ε, δ)</span>) so single-user
                secrets cannot leak merely by appearing in the output table.
              </p>
            </>
          ),
        },
        {
          id: 'dp-sql-pipeline-svg',
          title: 'Inside a DP-SQL Execution Pipeline',
          subtitle: 'From per-user reservoir clamping to sensitivity-tracked aggregation and tau-filtering',
          tag: 'Visual Architecture',
          takeaway:
            'Always aggregate per (user_id, group_key) first—otherwise SQL JOINs and multi-row users shatter sensitivity bounds.',
          visual: <DpSqlPipelineSvg />,
          notes: (
            <p>
              Follow Stages 1 → 4 carefully. Stage 2 (<strong>Per-User Pre-Aggregation</strong>) is what
              separates real DP-SQL engines from naive scripts: if Alice has 100 rows in{' '}
              <code>orders</code>, you must clamp and sum Alice&apos;s own rows inside her{' '}
              <code>user_id</code> partition <em>before</em> combining across users—otherwise a single
              join explosion could multiply sensitivity by 100× silently!
            </p>
          ),
        },
        {
          id: 'tau-threshold-worked-check',
          title: 'Worked Math: Calibrating τ-Thresholding & Retrieval Check',
          subtitle: 'Exact formula for dropping single-user partitions under (epsilon, delta)-DP',
          tag: 'Worked Math & Check',
          takeaway:
            'With L0=1, epsilon=0.5, and delta=10^-6, a partition needs noisy count >= 28.6 to survive safely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Partition Survival Threshold Formula</div>
                  <MathFormula
                    tex="\tau = L_0 + \frac{L_0}{\varepsilon}\ln\!\left(\frac{L_0}{\delta}\right)"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    • <span className="mono">L₀</span>: max distinct partitions 1 user can touch
                    <br />• <span className="mono">ε</span>: Laplace partition-selection budget
                    <br />• <span className="mono">δ</span>: max allowed probability that a 1-user
                    partition leaks (<span className="mono">δ ≪ 1/n</span>)
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Worked Numerical Example</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Given <span className="mono">L₀ = 1</span>, <span className="mono">ε = 0.5</span>,{' '}
                    <span className="mono">δ = 10⁻⁶</span>:
                    <br />
                    1. <span className="mono">ln(1 / 10⁻⁶) = ln(10⁶) ≈ 13.815</span>
                    <br />
                    2. <span className="mono">τ = 1 + (1 / 0.5) · 13.815 = 1 + 27.63 = 28.63</span>
                    <br />
                    3. Any group with noisy count <span className="mono">&lt; 28.63</span> is dropped! A
                    1-user secret group crosses 28.63 with prob{' '}
                    <span className="mono">≤ 10⁻⁶</span>.
                  </p>
                </div>
              </div>

              <CheckQuestion
                prompt="A data scientist runs a DP-SQL query over a clickstream table where each user can visit up to L_0 = 3 distinct URLs, using epsilon = 0.5 per query. They keep the single-partition threshold tau = 28.6 calculated for L_0 = 1. What happens?"
                scenario="Actual max groups/user L_0 = 3 | Configured Laplace scale b = 1/0.5 = 2 and tau = 28.6 (assumes L_0 = 1)"
                options={[
                  {
                    id: 'a',
                    label: 'Nothing changes; SQL GROUP BY automatically enforces L_0 = 1',
                    detail: 'Standard SQL GROUP BY emits every key a user touches without clamping.',
                  },
                  {
                    id: 'b',
                    label: 'Utility improves because larger L_0 cancels Laplace noise',
                    detail: 'Larger L_0 increases sensitivity and noise, not cancellation.',
                  },
                  {
                    id: 'c',
                    label: 'Both sensitivity and failure risk spike: a single user affects 3 buckets (3x sensitivity), blowing past epsilon = 0.5 and exceeding the delta tail cap',
                    detail: 'True Laplace scale must be L_0/epsilon = 6.0 and tau must scale with L_0!',
                  },
                  {
                    id: 'd',
                    label: 'Post-processing invariance automatically absorbs L_0 = 3',
                    detail: 'Input multiplicity changes sensitivity before noise addition, not post-processing.',
                  },
                ]}
                correctId="c"
                explanation="Without explicit L_0 contribution bounding in the query engine, one user appearing in 3 groups triples sensitivity (scale b must be 3/0.5 = 6, not 2) and triples the chance one of their unique groups exceeds threshold tau. Always enforce L_0 clamping before aggregation!"
              />
            </div>
          ),
          notes: (
            <p>
              Notice how intuitive the threshold math is: the Laplace tail beyond distance{' '}
              <span className="mono">t</span> decays as <span className="mono">e^(-t/b)</span>. Setting{' '}
              <span className="mono">t = b · ln(1/δ)</span> makes a 1-user group (&ldquo;true count =
              1&rdquo;) jump past <span className="mono">1 + t</span> with probability at most{' '}
              <span className="mono">δ</span>! (Tighter exact two-sided constants yield{' '}
              <span className="mono">1 + b · ln(1/(2δ))</span> for pure <span className="mono">L₀=1</span>.)
            </p>
          ),
        },
        {
          id: 'dp-sql-code-walkthrough',
          title: 'Code Walkthrough: ZetaSQL / Privacy-on-Beam DP-SQL Rewrite',
          subtitle: 'Inspecting how contribution clamping and tau-thresholding compile into SQL',
          tag: 'Code Walkthrough',
          takeaway:
            'Every safe DP-SQL query declares its privacy unit (user_id), per-user clamping, and partition survival threshold.',
          visual: (
            <CodeWalkthrough
              title="DP-SQL Contribution Bounding & Partition Thresholding (SQL)"
              filename="clinic_visits_dp.sql"
              language="sql"
              code={`-- Logical DP-SQL (Google DP / ZetaSQL style)
SELECT WITH DIFFERENTIAL_PRIVACY
  OPTIONS(epsilon = 0.5, delta = 1e-6, privacy_unit_column = 'patient_id',
          max_groups_contributed = 1)
  diagnosis,
  COUNT(patient_id) AS dp_patient_count,
  SUM(visit_cost, contribution_bounds_per_group => (0, 500)) AS dp_cost_sum
FROM hospital_visits
GROUP BY diagnosis
HAVING dp_patient_count >= 29; -- engine-enforced tau-thresholding`}
              steps={[
                {
                  title: 'Bind Privacy Unit & L_0 Budget',
                  lines: [2, 3, 4],
                  tag: 'Unit & L0',
                  explanation:
                    'Declares patient_id as the unit of protection (not raw row_id!) and caps each patient to max_groups_contributed = 1 diagnosis partition (L_0 = 1).',
                },
                {
                  title: 'Clamp Per-User Contribution Value (L_inf)',
                  lines: [6, 7],
                  tag: 'Value Clamping',
                  explanation:
                    'Clips each patient visit_cost into public bounds [0, 500] after per-patient pre-aggregation so no outlier shifts SUM sensitivity beyond 500.',
                },
                {
                  title: 'Enforce Engine-Calibrated Tau-Thresholding',
                  lines: [9, 10],
                  tag: 'Partition Filter',
                  explanation:
                    'Only diagnosis keys surviving the DP tau-threshold (~28.6 for eps=0.5, delta=1e-6) are emitted, preventing single-patient disease disclosure.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Compare this DP-SQL declaration to standard SQL: notice that the privacy guarantee is{' '}
              <em>auditable directly in the query syntax</em>—any reviewer can immediately inspect{' '}
              <code>epsilon</code>, <code>delta</code>, <code>privacy_unit_column</code>,{' '}
              <code>max_groups_contributed</code>, and <code>contribution_bounds_per_group</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'mironov-prio-budget-ops',
      number: '4.2.2',
      title: 'Mironov Floating-Point LSB Attacks, Prio/DAP & Budget Ops',
      depth: 'sota',
      summary:
        'Why IEEE-754 float64 samplers leak secrets, discrete Gaussian/Laplace fixes, Prio/DAP distributed aggregation, and DP budget exhaustion operations.',
      terms: ['Mironov LSB Attack', 'Snapping Mechanism', 'Discrete Gaussian', 'Prio / IETF DAP', 'Privacy Odometer Ops'],
      slides: [
        {
          id: 'mironov-prio-primer',
          title: 'When Textbook Math Breaks on Real CPUs: Internals & Ops Primer',
          subtitle: 'IEEE-754 mantissa gaps, Prio/DAP split-trust aggregation, and budget SLOs',
          tag: 'SOTA Primer',
          fragments: 2,
          takeaway:
            'Even mathematically proven DP algorithms leak completely if implemented with naive IEEE-754 floats or unmanaged query budgets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Mironov&apos;s Bombshell (CCS 2012):</strong> Textbooks write{' '}
                  <code>x + (-b * sgn(u) * ln(1 - 2|u|))</code>. On real 64-bit IEEE-754 hardware,{' '}
                  <code>u</code> only takes finitely many values and floating-point addition rounds onto
                  sparse bit grids—meaning an attacker inspecting the <strong>lowest mantissa bits
                  (LSBs)</strong> can tell <span className="mono">c = 100</span> from{' '}
                  <span className="mono">c&apos; = 101</span> with 100% certainty (<span className="mono">ε = ∞</span>)!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">The Fixes: Snapping &amp; Discrete Samplers</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Snapping Mechanism (Mironov 2012):</strong> Clamps and rounds noisy floats
                      explicitly onto a fixed power-of-2 grid.
                      <br />
                      <strong>Discrete Laplace &amp; Discrete Gaussian (Canonne–Kamath–Steinke 2020):</strong>{' '}
                      Used in <code>OpenDP</code> &amp; <code>US Census 2020</code>—samples exact integers
                      over <span className="mono">ℤ</span> using integer/rational arithmetic, zero float64
                      arithmetic ever!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Prio &amp; IETF DAP (Distributed Aggregation)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      What if you want Central DP&apos;s <span className="mono">O(1/ε)</span> accuracy{' '}
                      <em>without</em> trusting a single central server? Clients secret-share reports
                      across <strong>two non-colluding servers (Leader + Helper)</strong> using{' '}
                      <code>Prio</code>/<code>DAP</code> (Mozilla, Apple/Google Exposure Notifications),
                      and only the final aggregate sum receives Central DP noise! (See Cryptography book
                      for ZK/SNIP proof internals.)
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">DP Budget Exhaustion Operations</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Once a dataset&apos;s annual privacy odometer hits zero, analysts cannot keep querying
                    the same static user cohort forever. Production ops manage exhaustion via{' '}
                    <strong>(1) epoch rotation</strong> (fresh user cohorts/windows),{' '}
                    <strong>(2) cached DP materialized views</strong> (paying privacy once, serving 10,000
                    dashboard loads via free post-processing), and{' '}
                    <strong>(3) DP synthetic data</strong>!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how deep Mironov&apos;s insight is: floating-point precision is <em>non-uniform</em>{' '}
                (numbers near 0 have tiny spacing <span className="mono">2⁻¹⁰⁷⁴</span>, while numbers near
                100 have spacing <span className="mono">2⁻⁴⁶</span>). When you add a small float noise
                value to <span className="mono">100.0</span> vs <span className="mono">101.0</span>,
                different inputs land on non-overlapping sets of representable doubles!
              </p>
              <p>
                <strong>Rule of thumb:</strong> NEVER roll your own DP noise sampler with{' '}
                <code>np.random.laplace</code> or <code>math.log</code> in production—use audited
                exact-arithmetic samplers in <code>OpenDP</code> or <code>Google DP</code>!
              </p>
            </>
          ),
        },
        {
          id: 'mironov-lsb-svg',
          title: 'Visualizing Mironov IEEE-754 Grid Leakage vs. Discrete Samplers',
          subtitle: 'Why naive float64 breaks support overlap and exact integer sampling restores it',
          tag: 'Visual Internals',
          takeaway:
            'Epsilon-DP fails if ANY output y has zero probability under D prime and positive probability under D.',
          visual: <MironovLsbAttackSvg />,
          notes: (
            <p>
              Look at the blue and purple dots on the left: for pure <span className="mono">ε</span>-DP to
              hold, the ratio <span className="mono">P(M(100) = y) / P(M(101) = y)</span> must be bounded
              by <span className="mono">e^ε</span> for <em>every</em> output <span className="mono">y</span>.
              If a floating-point bit pattern <span className="mono">y</span> is reachable from{' '}
              <span className="mono">100</span> yet unreachable from <span className="mono">101</span>, the
              denominator is <code>0</code>—meaning <span className="mono">ε = ∞</span>! Exact integer
              samplers over <span className="mono">ℤ</span> guarantee identical support everywhere.
            </p>
          ),
        },
        {
          id: 'discrete-sampler-and-prio-seq',
          title: 'Discrete Laplace Code & Prio/IETF DAP Split-Trust Sequence',
          subtitle: 'Exact integer noise implementation plus Leader/Helper distributed aggregation',
          tag: 'Code & Protocol',
          takeaway:
            'Exact discrete samplers avoid floating-point mantissa math; Prio/DAP pairs MPC/SNIPs with Central DP noise.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Exact Integer Discrete Laplace Sampler (Two-Sided Geometric, Python)"
                filename="discrete_laplace.py"
                language="python"
                code={`import math, secrets

def sample_bernoulli_exp(num: int, den: int) -> bool:
    # Exact coin flip for exp(-num/den) using integer comparisons (OpenDP / CKS20)
    # Simplified pedagogical wrapper: never add float64 noise to integer counts!
    p_accept = math.exp(-num / den)
    return secrets.randbelow(2**53) / (2**53) < p_accept

def discrete_laplace_count(true_count: int, scale_int: int) -> int:
    # Sample Z ~ DLap(scale_int) as difference of two Geometric random variables
    # Output stays strictly in integer domain Z (identical support for c and c+1)
    p = 1.0 - math.exp(-1.0 / scale_int)
    def geom():
        k = 0
        while secrets.randbelow(2**53) / (2**53) >= p:
            k += 1
        return k
    return true_count + (geom() - geom())`}
                steps={[
                  {
                    title: 'Stay Strictly in Integer Domain Z',
                    lines: [9, 10, 11],
                    tag: 'Zero Float Add',
                    explanation:
                      'Discrete Laplace (also called Two-Sided Geometric) outputs an integer directly so true_count + noise never creates IEEE-754 mantissa gaps.',
                  },
                  {
                    title: 'Symmetric Difference of Two Geometrics',
                    lines: [12, 13, 14, 15, 16, 17, 18],
                    tag: 'DLap(s)',
                    explanation:
                      'G1 - G2 has probability proportional to exp(-|z|/scale_int) for every integer z, satisfying exact pure (1/scale_int)-DP over Z. (Production OpenDP uses rational-only Bernoulli_exp for zero float dependencies anywhere.)',
                  },
                ]}
              />

              <SequenceDiagram
                title="IETF DAP / Prio Split-Trust Telemetry + Central DP"
                actors={[
                  { id: 'client', label: 'Client Device', sublabel: 'Holds raw x_i' },
                  { id: 'leader', label: 'Leader Aggregator', sublabel: 'Org A' },
                  { id: 'helper', label: 'Helper Aggregator', sublabel: 'Non-colluding Org B' },
                ]}
                steps={[
                  {
                    from: 'client',
                    to: 'leader',
                    label: '1. Secret Share #1 + ZK Validity Proof',
                    detail: 'Client splits x_i = s1 + s2; Leader sees only random share s1 (learns 0 about x_i).',
                    cost: '1-bit / bounded check',
                  },
                  {
                    from: 'client',
                    to: 'helper',
                    label: '2. Encrypted Share #2 (relayed via Leader)',
                    detail: 'Helper decrypts only share s2; verifies bounded input range via Prio/VDAF without seeing x_i.',
                    cost: 'Zero raw exposure',
                  },
                  {
                    from: 'leader',
                    to: 'helper',
                    label: '3. Combine Partial Sums + Add Central DP Noise',
                    detail: 'Leader & Helper sum their shares over the batch, combine Σs1 + Σs2, and add O(1/ε) Central DP noise!',
                    cost: 'O(1/ε) error + split trust',
                    kind: 'return',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <strong>Prio / IETF DAP</strong> complements our privacy stack (while
                leaving the underlying cryptographic VDAF/MPC proofs to the Cryptography book):
              </p>
              <p>
                • Neither Leader nor Helper ever learns an individual device&apos;s raw value{' '}
                <span className="mono">xᵢ</span> (assuming they do not collude), giving{' '}
                <strong>Local-DP-like trust</strong>.
                <br />• Yet noise is added <em>only once</em> to the final batch sum, achieving{' '}
                <strong>Central-DP accuracy</strong> (<span className="mono">O(1/ε)</span> instead of{' '}
                <span className="mono">O(√n/ε)</span>)!
              </p>
            </>
          ),
        },
        {
          id: 'budget-exhaustion-ops-check',
          title: 'DP Budget Exhaustion Operations & Retrieval Check',
          subtitle: 'Keeping production analytics running safely when privacy budgets approach their SLO cap',
          tag: 'Production Ops & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Staff Playbook: Operating a Finite Privacy Budget</div>
                <div className="lab-grid-2">
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>1. Materialize &amp; Cache DP Views:</strong> Compute a noisy DP cube once
                    (<span className="mono">ε = 1.0</span>) and serve 10,000 BI dashboard queries from the
                    noisy cube at <strong>0 extra ε</strong> (Post-Processing).
                    <br />
                    <strong>2. Prevent Analyst Budget-Fishing:</strong> Do not let analysts re-run failed
                    exploratory queries on production data until one looks significant—provide a{' '}
                    <strong>synthetic/public sandbox</strong> for query debugging first!
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>3. Windowed Cohort Rotation:</strong> Bound user-level budgets per rolling
                    window (e.g., <span className="mono">ε ≤ 2.0</span> per user-month) with explicit
                    disclosure of multi-month longitudinal limits.
                    <br />
                    <strong>4. Fail-Closed Odometer:</strong> When the privacy ledger hits 100%, reject
                    raw-data queries automatically rather than silently downgrading noise.
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="Your telemetry platform publishes an hourly count of crashed sessions using a textbook float64 sampler: noisy = float(count) + (-b * sign(u) * math.log(1 - 2*abs(u))). A security researcher shows they can distinguish count=500 from count=501 with high probability by inspecting the 64-bit IEEE-754 mantissa bits. How should you fix this?"
                scenario="Bug: Mironov (2012) IEEE-754 floating-point LSB leakage | Impact: breaks pure epsilon-DP"
                options={[
                  {
                    id: 'a',
                    label: 'Round the float64 output to 2 decimal places in Python string formatting',
                    detail: 'Formatting after non-uniform float addition can still leave unequal bin counts across float boundaries unless carefully snapped.',
                  },
                  {
                    id: 'b',
                    label: 'Increase epsilon from 0.5 to 5.0',
                    detail: 'Larger epsilon reduces noise and weakens privacy further without fixing float grid gaps.',
                  },
                  {
                    id: 'c',
                    label: 'Switch from secrets.randbelow to numpy.random.laplace',
                    detail: 'NumPy also uses float64 addition and MT19937/PCG64, retaining IEEE-754 grid leakage.',
                  },
                  {
                    id: 'd',
                    label: 'Replace float64 Laplace with an audited Discrete Laplace / Discrete Gaussian sampler over Z (or Mironov Snapping Mechanism) from OpenDP',
                    detail: 'Exact integer/grid sampling eliminates float64 mantissa discontinuities so c and c+1 share identical support.',
                  },
                ]}
                correctId="d"
                explanation="Mironov (2012) proved naive float64 noise breaks epsilon-DP because representable IEEE-754 values differ between c and c+1. Using audited Discrete Laplace / Discrete Gaussian samplers over integers Z (Canonne-Kamath-Steinke 2020, implemented in OpenDP) or the Snapping Mechanism completely removes mantissa grid gaps."
              />
            </div>
          ),
          notes: (
            <p>
              Notice how all four layers of Chapter 4 fit together in production: <strong>DP-SQL</strong>{' '}
              bounds user contributions and thresholds rare keys; <strong>Discrete Samplers</strong>{' '}
              protect implementation bit-patterns; <strong>Prio/DAP</strong> removes single-server raw
              exposure; and <strong>Privacy Odometers + Materialized DP Views</strong> prevent budget
              exhaustion!
            </p>
          ),
        },
        {
          id: 'dp-sql-mironov-lab-slide',
          title: 'Interactive Lab: DP-SQL Thresholding & Mironov Float64 LSBs',
          subtitle: 'Switch between SQL partition selection and IEEE-754 mantissa inspection',
          tag: 'Interactive Lab',
          takeaway:
            'Test how L0 contribution bounds raise tau-thresholding and inspect float64 hex bits vs integer discrete sampling.',
          visual: <DpSqlThresholdMironovLab />,
          notes: (
            <p>
              Explore both tabs: in <strong>Tab 1 (DP-SQL τ-Thresholding)</strong>, raise{' '}
              <code>L₀</code> from 1 to 3 and notice how <code>τ</code> jumps—dropping rare partitions so
              unique patients never leak via group keys. In <strong>Tab 2 (Mironov Float64 LSBs)</strong>,
              click <strong>Sample Output</strong> in both modes to compare raw 64-bit IEEE-754 hex
              outputs against clean integer discrete outputs.
            </p>
          ),
        },
      ],
    },
  ],
};
