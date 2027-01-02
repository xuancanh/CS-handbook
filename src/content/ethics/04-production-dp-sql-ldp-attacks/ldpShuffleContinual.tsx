import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';

function TrustModelsSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Central Differential Privacy, Local Differential Privacy, and Shuffle-Model Privacy Amplification"
    >
      {/* 1. Central DP */}
      <rect x="14" y="16" width="252" height="218" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="140" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Central DP (Trusted Curator)
      </text>
      <text x="140" y="60" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Users send raw xᵢ → Trusted DB
      </text>
      <text x="140" y="78" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Curator adds noise ONCE to Σxᵢ
      </text>
      <rect x="30" y="96" width="220" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="140" y="115" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Error: O(1 / ε) (Lowest noise!)
      </text>
      <text x="140" y="131" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Single noise draw for all n users
      </text>
      <text x="140" y="170" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--warn)">
        Trust assumption: server is not
      </text>
      <text x="140" y="185" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--warn)">
        subpoenaed or breached pre-noise
      </text>

      {/* 2. Local DP */}
      <rect x="284" y="16" width="252" height="218" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="410" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Local DP (Untrusted Server)
      </text>
      <text x="410" y="60" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Each device perturbs xᵢ locally (ε₀)
      </text>
      <text x="410" y="78" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Server sees only noisy reports yᵢ
      </text>
      <rect x="300" y="96" width="220" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="410" y="115" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Error: O(√n / ε₀) (High noise!)
      </text>
      <text x="410" y="131" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        n independent noise terms sum up
      </text>
      <text x="410" y="170" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--ok)">
        Trust: zero trust in collector
      </text>
      <text x="410" y="185" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Needs huge n (millions of devices)
      </text>

      {/* 3. Shuffle Model */}
      <rect x="554" y="16" width="252" height="218" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="680" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Shuffle Model (ESA / Amplification)
      </text>
      <text x="680" y="60" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Device adds mild ε₀ noise → Oblivious
      </text>
      <text x="680" y="78" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Shuffler strips IDs &amp; permutes batch
      </text>
      <rect x="570" y="96" width="220" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="680" y="115" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Central ε ≈ O(e^(ε₀/2) / √n)
      </text>
      <text x="680" y="131" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Best of both worlds at medium n!
      </text>
      <text x="680" y="170" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--text-secondary)">
        Trust: non-colluding Shuffler
      </text>
      <text x="680" y="185" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        (OHTTP / TEE / Prochlo / Prio)
      </text>
    </svg>
  );
}

function BinaryTreeMechanismSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Binary-tree mechanism for continual observation over 8 time steps using dyadic partial-sum nodes"
    >
      {/* Level 0: Root [1..8] */}
      <rect x="330" y="14" width="140" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="400" y="35" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Node [1..8]
      </text>

      {/* Level 1 */}
      <rect x="150" y="70" width="150" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="225" y="91" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [1..4] ✓ (Used for t=7)
      </text>
      <rect x="500" y="70" width="150" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="575" y="91" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [5..8]
      </text>

      <line x1="365" y1="48" x2="245" y2="70" stroke="var(--border-strong)" />
      <line x1="435" y1="48" x2="555" y2="70" stroke="var(--border-strong)" />

      {/* Level 2 */}
      <rect x="64" y="126" width="110" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="119" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">[1..2]</text>

      <rect x="246" y="126" width="110" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="301" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">[3..4]</text>

      <rect x="434" y="126" width="130" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="499" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [5..6] ✓ (t=7)
      </text>

      <rect x="614" y="126" width="110" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="669" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">[7..8]</text>

      <line x1="190" y1="104" x2="125" y2="126" stroke="var(--border)" />
      <line x1="255" y1="104" x2="300" y2="126" stroke="var(--border)" />
      <line x1="540" y1="104" x2="500" y2="126" stroke="var(--border)" />
      <line x1="605" y1="104" x2="665" y2="126" stroke="var(--border)" />

      {/* Level 3: Leaves 1..8 */}
      {[1, 2, 3, 4, 5, 6, 7, 8].map((t, i) => {
        const x = 44 + i * 92;
        const active = t === 7;
        return (
          <g key={t}>
            <rect
              x={x}
              y={180}
              width="74"
              height="30"
              rx="5"
              fill={active ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={active ? 'var(--ok)' : 'var(--border)'}
              strokeWidth={active ? 2 : 1}
            />
            <text
              x={x + 37}
              y={199}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight={active ? 700 : 500}
              fontFamily="var(--font-mono)"
              fill={active ? 'var(--ok)' : 'var(--text-secondary)'}
            >
              t={t} {active ? '✓' : ''}
            </text>
          </g>
        );
      })}

      <text x="400" y="232" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Prefix Sum S(7) = Node[1..4] + Node[5..6] + Node[7..7] → Only 3 noisy nodes (log₂T), NEVER 7!
      </text>
    </svg>
  );
}

export const ldpShuffleContinualTopic: Topic = {
  id: 'ldp-shuffle-continual',
  number: '4.1',
  title: 'Local DP, Shuffle Amplification & Continual Observation',
  summary:
    'Compare Central DP, Local DP (LDP), and Shuffle-model privacy amplification, and scale continual streaming metrics via the Binary-Tree Mechanism and user-level bounds.',
  status: 'ready',
  sections: [
    {
      id: 'central-ldp-shuffle',
      number: '4.1.1',
      title: 'Central vs. Local DP & Shuffle-Model Privacy Amplification',
      depth: 'mechanism',
      summary:
        'Trust-model trade-offs, why LDP error scales as sqrt(n), and how an anonymous Shuffler bridges the accuracy gap.',
      terms: ['Central DP', 'Local DP (LDP)', 'Shuffler', 'Privacy Amplification by Shuffling'],
      slides: [
        {
          id: 'ldp-shuffle-primer',
          title: 'What If Users Do Not Trust Your Server? Trust Models Primer',
          subtitle: 'Central DP vs. Local DP vs. the Shuffle Model defined clearly',
          tag: 'Mechanism Primer',
          fragments: 2,
          takeaway:
            'Removing trust in the central collector inflates error by sqrt(n), which anonymous shuffling recovers back down near Central DP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Trust Dilemma:</strong> Central DP assumes the database owner never leaks
                  or gets hacked before adding noise. For browser telemetry (Chrome RAPPOR) or keyboard
                  analytics (Apple LDP), users want protection <em>before</em> data ever hits company
                  servers. What is the price?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Central DP</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Users send exact values to a <strong>trusted curator</strong>, who aggregates and
                      adds noise once. Count error is tiny: <span className="mono">O(1/ε)</span>,
                      independent of population size <span className="mono">n</span>!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Local DP (LDP)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Every user perturbs their own report on-device with <span className="mono">ε₀</span>{' '}
                      (e.g., Randomized Response). Even a compromised server sees only noise—but{' '}
                      <span className="mono">n</span> noisy reports add variance{' '}
                      <span className="mono">O(n/ε₀²)</span>, giving count error{' '}
                      <span className="mono">O(√n / ε₀)</span>!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Shuffle Model (ESA)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Devices send <span className="mono">ε₀</span>-LDP reports through an{' '}
                      <strong>oblivious Shuffler</strong> (Encode–Shuffle–Analyze) that strips IP/IDs
                      and randomly permutes all <span className="mono">n</span> messages before the
                      server sees them.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Privacy Amplification by Shuffling (Erlingsson et al. 2019; Feldman et al. 2021)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Because the analyzer only sees an <em>unordered multiset</em> of reports from{' '}
                    <span className="mono">n</span> users, each user hides inside the crowd of{' '}
                    <span className="mono">n-1</span> other noisy reports! A weak local budget like{' '}
                    <span className="mono">ε₀ = 2.0</span> amplifies into a strong central guarantee{' '}
                    <span className="mono">ε_central ≈ O(e^(ε₀/2) √(ln(1/δ)/n))</span>—shrinking as{' '}
                    <span className="mono">1/√n</span>!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Understanding why LDP has <span className="mono">O(√n)</span> error is pure statistics: if
                10,000 devices each flip a coin adding independent variance <span className="mono">σ²</span>,
                the sum of 10,000 independent variances is <span className="mono">10,000 · σ²</span>, so
                standard deviation scales as <span className="mono">√10,000 · σ = 100σ</span>!
              </p>
              <p>
                That explains why early LDP deployments (Apple macOS/iOS telemetry, Google RAPPOR) needed
                millions of daily users—and why the <strong>Shuffle Model</strong> became foundational for
                smaller cohorts of 10k–100k users.
              </p>
            </>
          ),
        },
        {
          id: 'trust-models-svg',
          title: 'Comparing Central, Local, and Shuffle Privacy Architectures',
          subtitle: 'Where noise enters, what the server observes, and how error scales with n',
          tag: 'Visual Architecture',
          takeaway:
            'Shuffle DP lets devices run lightweight local perturbation while achieving near-Central utility via anonymous mixing.',
          visual: <TrustModelsSvg />,
          notes: (
            <p>
              Compare the trust boundaries across the three columns. In Column 1 (Central DP), a breach
              inside the analytics warehouse exposes raw inputs before noise is applied. In Column 2
              (LDP), the warehouse can be completely untrusted, at the cost of <span className="mono">√n</span>{' '}
              higher error. In Column 3 (Shuffle DP), separating the <em>Shuffler</em> (which strips
              metadata and permutes encrypted ciphertexts, e.g., via OHTTP relays or TEEs) from the{' '}
              <em>Analyzer</em> gives strong central privacy even with modest per-device noise.
            </p>
          ),
        },
        {
          id: 'shuffle-worked-numbers',
          title: 'Worked Example: Error & Amplification at n = 10,000 Devices',
          subtitle: 'Exact numerical comparison of Central DP, pure LDP, and Shuffle DP',
          tag: 'Worked Math',
          takeaway:
            'At n=10,000, pure LDP at ε=0.5 has ±212 error (unusable for rare events), while Shuffle DP cuts error >20x.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Count Error (StdDev on n = 10,000 Users) for Target Central ε ≤ 0.5"
                defaultScale="log"
                items={[
                  {
                    label: 'Central DP (Laplace, ε = 0.5)',
                    sublabel: 'StdDev = √2 / 0.5 = 2.83 users',
                    value: 2.83,
                    displayValue: '±2.8 users',
                    tone: 'ok',
                  },
                  {
                    label: 'Shuffle DP (Local ε₀ = 3.0 → Central ε ≈ 0.25 at δ=10⁻⁶)',
                    sublabel: 'Shuffler amplifies ε₀=3.0 by ~12×; StdDev ≈ √n · 0.21',
                    value: 21.0,
                    displayValue: '±21.0 users',
                    tone: 'accent',
                  },
                  {
                    label: 'Pure Local DP (No Shuffler, ε₀ = 0.5)',
                    sublabel: 'StdDev = √(n · p(1-p)) / (2p-1) ≈ 2.12 × √10,000',
                    value: 212.0,
                    displayValue: '±212.0 users',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: Pure LDP at ε₀=0.5 has ~75× larger error than Central DP at n=10,000, drowning out any feature used by <2% of users."
              />

              <div className="panel-box">
                <div className="panel-box-title">How Amplification Math Works (Feldman–McMillan–Talwar 2021)</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Each user sends a <span className="mono">ε₀ = 3.0</span> LDP report (meaning 95% truth,
                  5% random). Because <span className="mono">n = 10,000</span> shuffled reports contain
                  ~500 random &ldquo;blanket&rdquo; clones of every possible answer, a single target
                  user&apos;s report is statistically drowned in those ~500 random clones—amplifying{' '}
                  <span className="mono">ε₀ = 3.0</span> down to{' '}
                  <strong className="mono" style={{ color: 'var(--ok)' }}>ε_central ≈ 0.25</strong>{' '}
                  (at <span className="mono">δ = 10⁻⁶</span>)!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Look at the intuitive &ldquo;clone blanket&rdquo; interpretation from Feldman et al. (2021):
              at <span className="mono">ε₀ = 3.0</span>, a single user&apos;s report is almost deterministic
              (low noise on-device, so aggregate variance is tiny). Yet across 10,000 shuffled users, the
              5% noise from the <em>other 9,999 users</em> creates a thick statistical blanket hiding any
              one user!
            </p>
          ),
        },
        {
          id: 'ldp-shuffle-check',
          title: 'Retrieval Check: Choosing Central, Local, or Shuffle DP',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="A browser telemetry system collects daily crash counts for 400 rare driver extensions across 50,000 active laptops. Each laptop runs Randomized Response locally at epsilon_0 = 0.4 and sends reports directly (with user IP/session ID attached) to the analytics DB. What goes wrong?"
              scenario="n = 50,000 laptops | Pure LDP (epsilon_0 = 0.4) | Rare bug affects ~150 laptops (0.3%)"
              options={[
                {
                  id: 'a',
                  label: 'Pure LDP noise (StdDev ~ sqrt(50,000)/0.4 ~ 560 laptops) completely drowns out the 150-laptop bug signal—and keeping session IDs prevents shuffle amplification',
                  detail: 'LDP variance scales with n, burying rare 0.3% cohorts unless you strip IDs via a Shuffler and use higher local epsilon_0.',
                },
                {
                  id: 'b',
                  label: 'Randomized Response cannot encode binary crash flags',
                  detail: 'Binary flags are literally Warner RR’s original use case.',
                },
                {
                  id: 'c',
                  label: 'epsilon_0 = 0.4 violates delta << 1/n',
                  detail: 'Pure LDP has delta = 0.',
                },
                {
                  id: 'd',
                  label: '50,000 laptops exceeds IEEE-754 float64 precision',
                  detail: '50,000 is tiny compared to 2^53.',
                },
              ]}
              correctId="a"
              explanation="With epsilon_0 = 0.4 pure LDP on n = 50,000 devices, standard error on counts is ~560—nearly 4x larger than the 150-laptop signal! Switching to an Oblivious Shuffler (stripping session IDs) lets devices use epsilon_0 = 2.5 (low local noise) while amplifying to strong central privacy."
            />
          ),
          notes: (
            <p>
              Also notice the second flaw in the prompt: attaching a persistent session ID prevents
              repeated daily queries from benefiting from shuffling and turns sequential daily reports
              into user-level composition (<span className="mono">T · ε₀</span>).
            </p>
          ),
        },
      ],
    },
    {
      id: 'continual-observation-user-bounds',
      number: '4.1.2',
      title: 'Continual Observation (Binary-Tree Mechanism) & User-Level Bounds',
      depth: 'internals',
      summary:
        'Publish daily running metrics without linear budget drain using dyadic binary trees, and bound multi-event user sensitivity.',
      terms: ['Event-Level DP', 'User-Level DP', 'Continual Observation', 'Binary-Tree Mechanism', 'Contribution Bounding'],
      slides: [
        {
          id: 'continual-obs-primer',
          title: 'The Streaming Dashboard Trap: Continual Observation Primer',
          subtitle: 'Event-level vs. user-level DP and why daily snapshots drain budgets fast',
          tag: 'Internals Primer',
          fragments: 2,
          takeaway:
            'Publishing a running metric every day for T days costs O(T) naively—but only O((log T)^3/2) using a binary tree of partial sums.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Dashboard Problem:</strong> Your product dashboard publishes cumulative
                  signups every single day for 1 year (<span className="mono">T = 365</span> days). If you
                  publish a fresh <span className="mono">ε₀ = 0.2</span> noisy total each day, Alice&apos;s
                  Day-1 signup affects <em>all 365 outputs</em>—draining{' '}
                  <span className="mono">365 × 0.2 = 73.0</span> total <span className="mono">ε</span>!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Event-Level vs. User-Level DP</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Event-Level DP</strong> hides <em>one click or login</em> (weak if Bob logs
                      in 500 times!). <strong>User-Level DP</strong> hides <em>all events from Bob</em>{' '}
                      across the entire window—requiring explicit per-user contribution clamping (e.g., max{' '}
                      <span className="mono">k</span> events per user).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Continual Observation (Dwork et al. 2010; Chan–Shi–Song 2011)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Instead of adding fresh noise to the entire prefix <span className="mono">[1..t]</span>{' '}
                      daily, decompose any prefix into at most{' '}
                      <span className="mono">⌈log₂ T⌉</span> dyadic tree nodes so each day touches only{' '}
                      <strong>log₂ T</strong> nodes in total!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Two-Way Payoff of the Binary-Tree Mechanism</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    1. <strong>Privacy savings:</strong> Each single day&apos;s input <span className="mono">x_t</span>{' '}
                    belongs to exactly <span className="mono">⌈log₂ T⌉ + 1</span> tree nodes (one leaf +
                    its ancestors), so composition scales with <span className="mono">log T</span> instead
                    of <span className="mono">T</span>!
                    <br />
                    2. <strong>Accuracy savings:</strong> Any cumulative prefix sum <span className="mono">S(t)</span>{' '}
                    sums at most <span className="mono">log₂ T</span> noisy nodes, keeping error{' '}
                    <span className="mono">O((log T)^1.5 / ε)</span>! (Modern DP-SGD also uses{' '}
                    <strong>Matrix Factorization</strong> generalizations of this tree for correlated epochs.)
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the crucial distinction between <strong>Event-Level</strong> and{' '}
                <strong>User-Level</strong> DP: in real production systems (clickstreams, telemetry, LLM
                prompt logs), a power user can generate 10,000 rows while an average user generates 3.
                Event-level DP protects only a single click—meaning an adversary still sees the user&apos;s
                overall habit!
              </p>
              <p>
                Always state your <strong>privacy unit</strong> explicitly: row-level, user-day-level, or
                full user-level (bounded by <span className="mono">L₀</span> days / <span className="mono">L₁</span>{' '}
                events).
              </p>
            </>
          ),
        },
        {
          id: 'binary-tree-svg',
          title: 'Anatomy of the Binary-Tree Mechanism (T = 8 Steps)',
          subtitle: 'Dyadic interval decomposition keeps both sensitivity and prefix variance logarithmic',
          tag: 'Visual Architecture',
          takeaway:
            'Every leaf t sits under only log2(T)+1 ancestors, and every prefix sum [1..t] uses at most log2(T) nodes.',
          visual: <BinaryTreeMechanismSvg />,
          notes: (
            <>
              <p>
                Trace two properties directly on the diagram:
              </p>
              <p>
                <strong>Property 1 (Sensitivity = Tree Height):</strong> Suppose Bob&apos;s single event
                occurs at <span className="mono">t = 5</span>. Which tree nodes include{' '}
                <span className="mono">t = 5</span>? Only its ancestors: leaf <code>[5..5]</code>,{' '}
                <code>[5..6]</code>, <code>[5..8]</code>, and root <code>[1..8]</code>—just{' '}
                <strong>4 nodes</strong> (height <span className="mono">log₂(8)+1</span>), regardless of how
                many queries we read!
              </p>
              <p>
                <strong>Property 2 (Prefix Sum Cost):</strong> At day <span className="mono">t = 7</span>,
                we write <span className="mono">7</span> in binary (<span className="mono">111₂ = 4 + 2 + 1</span>)
                and sum just 3 pre-noised tree nodes: <code>[1..4] + [5..6] + [7..7]</code>. We never
                re-noise old days!
              </p>
            </>
          ),
        },
        {
          id: 'binary-tree-worked-math',
          title: 'Worked Example: T = 512 Days (Tree vs. Naive) & User Sensitivity',
          subtitle: 'Hand-computing error reduction and multi-day user contribution bounds',
          tag: 'Worked Math',
          takeaway:
            'At T = 512 days, binary-tree continual counting reduces error variance by >50x compared to daily independent noise.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Continual Sum at T = 512 Days (ε = 1.0)</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Naive Daily Release (512 independent queries):</strong>
                  <br />• Budget per day: <span className="mono">ε₀ = 1.0 / 512 ≈ 0.00195</span>
                  <br />• Scale per day: <span className="mono">b = 512</span> → StdDev{' '}
                  <span className="mono">√2 · 512 ≈ 724</span> (if summing 512 daily diffs: StdDev{' '}
                  <span className="mono">√512 · 724 ≈ 16,380</span>!)
                  <br />
                  <br />
                  <strong>Binary-Tree Mechanism (Depth h = log₂(512) + 1 = 10):</strong>
                  <br />• Budget per tree level: <span className="mono">ε_node = 1.0 / 10 = 0.10</span>
                  <br />• Node Laplace scale: <span className="mono">b = 10</span> (StdDev{' '}
                  <span className="mono">14.14</span>)
                  <br />• Prefix <span className="mono">S(t)</span> sums &le; 9 nodes → total StdDev{' '}
                  <strong style={{ color: 'var(--ok)' }}>≤ √9 · 14.14 ≈ 42.4</strong> (<strong>386× lower
                  error!</strong>)
                </p>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Converting Event-Level to User-Level (k Max Days)</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  What if one user can trigger events on up to <span className="mono">k = 4</span> distinct
                  days (and up to 1 event/day)?
                  <br />
                  1. Enforce a per-user cap in ETL: keep at most <span className="mono">k = 4</span>{' '}
                  events per <code>user_id</code>.
                  <br />
                  2. Global tree L1 sensitivity multiplies by at most <span className="mono">k</span>:{' '}
                  <span className="mono">Δ₁ = k · (log₂ T + 1) = 4 · 10 = 40</span>.
                  <br />
                  3. Node scale becomes <span className="mono">b = 40 / 1.0 = 40</span> (StdDev{' '}
                  <span className="mono">≤ √9 · √2 · 40 ≈ 170</span>)—achieving strict{' '}
                  <strong>User-Level ε=1.0 DP</strong>!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how clean that scaling is: even when upgrading from single-event protection to{' '}
              <strong>full user-level DP</strong> across 512 days (clamped at <span className="mono">k=4</span>{' '}
              contributions), the Binary-Tree Mechanism keeps cumulative count error around ±170 instead of
              tens of thousands.
            </p>
          ),
        },
        {
          id: 'continual-obs-check',
          title: 'Retrieval Check: Binary-Tree Prefix & User-Level Sensitivity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="In an 8-step Binary-Tree Mechanism (leaves t=1..8), how many pre-noised tree nodes are summed to publish the cumulative count S(6) = x_1 + ... + x_6, and how many tree nodes in the entire tree are affected if a single event at t=3 changes by +1?"
              scenario="Tree over T=8 steps: Root [1..8], Level-1 [1..4],[5..8], Level-2 [1..2],[3..4],[5..6],[7..8], Leaves [1]..[8]"
              options={[
                {
                  id: 'a',
                  label: 'Prefix S(6) sums 6 leaves; t=3 affects 8 nodes',
                  detail: 'Summing all 6 leaves ignores the dyadic internal nodes.',
                },
                {
                  id: 'b',
                  label: 'Prefix S(6) sums 2 nodes ([1..4] + [5..6]); changing t=3 affects 4 ancestor nodes ([3], [3..4], [1..4], [1..8])',
                  detail: '6 in binary is 110_2 (4 + 2 = 2 dyadic intervals), and tree height is log2(8) + 1 = 4.',
                },
                {
                  id: 'c',
                  label: 'Prefix S(6) sums 1 node; t=3 affects 1 leaf',
                  detail: 'S(6) is not a single power-of-2 node, and ancestors above t=3 must also stay updated.',
                },
                {
                  id: 'd',
                  label: 'Prefix S(6) sums 3 nodes; t=3 affects 6 nodes',
                  detail: '6 = 4 + 2 uses only two dyadic intervals, not three.',
                },
              ]}
              correctId="b"
              explanation="Writing 6 in binary gives 110_2 = 4 + 2, so S(6) = Node[1..4] + Node[5..6] (just 2 noisy nodes!). Meanwhile, a single event at leaf t=3 sits inside 4 nested dyadic intervals: [3..3], [3..4], [1..4], and [1..8] (height log2(8)+1 = 4)."
            />
          ),
          notes: (
            <p>
              Binary representation tells you the exact node count for any prefix <span className="mono">S(t)</span>:
              it equals the Hamming weight (number of <code>1</code>-bits) in <span className="mono">t</span>!
            </p>
          ),
        },
      ],
    },
  ],
};
