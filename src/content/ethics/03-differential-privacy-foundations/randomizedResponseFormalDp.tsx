import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function RandomizedResponseSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Warner randomized response two-coin protocol providing plausible deniability for sensitive survey responses"
    >
      <defs>
        <marker id="rrArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Respondent Truth */}
      <rect x="16" y="72" width="150" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="91" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        True Secret Bit
      </text>
      <text x="91" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        x ∈ &#123;Yes, No&#125;
      </text>
      <text x="91" y="138" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Never leaves user&apos;s head
      </text>

      <line x1="166" y1="114" x2="206" y2="114" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#rrArrow)" />

      {/* Coin 1 */}
      <rect x="210" y="54" width="194" height="120" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="307" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Step 1: Flip Private Coin 1
      </text>
      <text x="307" y="100" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Heads (p = 1/2): Tell the TRUTH
      </text>
      <text x="307" y="120" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Tails (1-p = 1/2): Ignore x,
      </text>
      <text x="307" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        go to Coin 2!
      </text>
      <text x="307" y="160" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Coin flip unseen by surveyor
      </text>

      {/* Branches */}
      <line x1="404" y1="88" x2="452" y2="56" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#rrArrow)" />
      <line x1="404" y1="138" x2="452" y2="162" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#rrArrow)" />

      {/* Branch A: Truth */}
      <rect x="456" y="20" width="184" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="548" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Report True Answer (x)
      </text>
      <text x="548" y="61" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Happens 50% of the time
      </text>
      <text x="548" y="77" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Preserves population signal
      </text>

      {/* Branch B: Coin 2 */}
      <rect x="456" y="124" width="184" height="84" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="548" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Step 2: Flip Coin 2 (50/50)
      </text>
      <text x="548" y="166" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Heads (1/2) → Say &ldquo;Yes&rdquo;
      </text>
      <text x="548" y="182" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Tails (1/2) → Say &ldquo;No&rdquo;
      </text>
      <text x="548" y="198" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Grants plausible deniability!
      </text>

      {/* Surveyor Output */}
      <line x1="640" y1="56" x2="674" y2="104" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="640" y1="166" x2="674" y2="124" stroke="var(--border-strong)" strokeWidth="1.6" />
      <rect x="674" y="66" width="132" height="96" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="740" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Recorded Output
      </text>
      <text x="740" y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        P(Yes|Yes) = 3/4
      </text>
      <text x="740" y="132" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        P(Yes|No) = 1/4
      </text>
      <text x="740" y="150" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Ratio = 3 = e^(ln 3)
      </text>
    </svg>
  );
}

function NeighboringEnvelopeSvg() {
  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Differential privacy neighboring worlds D and D prime with overlapping output probability distributions bounded by e to the epsilon and additive delta"
    >
      {/* Left: Two Neighboring Worlds */}
      <rect x="14" y="20" width="230" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="129" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Database D (Includes Alice)
      </text>
      <text x="129" y="62" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        [Bob, Carol, ..., Alice]
      </text>
      <text x="129" y="82" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Randomized mechanism M(D)
      </text>

      <rect x="14" y="124" width="230" height="84" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="129" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Neighbor D&apos; (Alice Removed)
      </text>
      <text x="129" y="166" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        [Bob, Carol, ...] (differs by 1 row)
      </text>
      <text x="129" y="186" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Randomized mechanism M(D&apos;)
      </text>

      {/* Center: Output Probability Ratio Envelope */}
      <rect x="272" y="20" width="534" height="188" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="539" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Indistinguishability Guarantee Across Every Possible Output Set S
      </text>

      {/* Stylized overlapping curves */}
      <path
        d="M 305 162 Q 410 42 515 162"
        fill="var(--accent-soft)"
        fillOpacity="0.65"
        stroke="var(--accent)"
        strokeWidth="2.4"
      />
      <path
        d="M 355 162 Q 460 42 565 162"
        fill="var(--purple-soft)"
        fillOpacity="0.55"
        stroke="var(--purple)"
        strokeWidth="2.4"
        strokeDasharray="6 3"
      />
      <line x1="295" y1="162" x2="585" y2="162" stroke="var(--border-strong)" strokeWidth="1.4" />

      <text x="410" y="182" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Adversary sees output r and tries to guess: D or D&apos;?
      </text>

      {/* Right Box inside panel */}
      <rect x="596" y="62" width="194" height="124" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="693" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        DP Ratio Bound
      </text>
      <text x="693" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        P[M(D)∈S] ≤ e^ε · P[M(D&apos;)∈S]
      </text>
      <text x="693" y="124" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        + δ (catastrophic tail)
      </text>
      <text x="693" y="148" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Small ε → curves nearly overlap
      </text>
      <text x="693" y="164" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Alice&apos;s presence barely shifts odds
      </text>
    </svg>
  );
}

export const randomizedResponseFormalDpTopic: Topic = {
  id: 'randomized-response-formal-dp',
  number: '3.1',
  title: 'Randomized Response & Formal Differential Privacy',
  summary:
    'Derive plausible deniability from Warner randomized response, master pure epsilon-DP and (epsilon, delta)-DP, and compare Renyi DP (RDP) with zero-Concentrated DP (zCDP).',
  status: 'ready',
  sections: [
    {
      id: 'plausible-deniability-warner',
      number: '3.1.1',
      title: 'Plausible Deniability & Warner Randomized Response',
      depth: 'concept',
      summary:
        'Why adding calibrated randomness at collection time protects individuals while recovering accurate population statistics.',
      terms: ['Plausible Deniability', 'Randomized Response', 'Likelihood Ratio', 'Debiasing Estimator'],
      slides: [
        {
          id: 'rr-vocab-primer',
          title: 'How Do You Measure Sensitive Behavior Without Knowing Anyone Truth?',
          subtitle: 'Vocabulary primer for randomized algorithms and plausible deniability',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'By injecting known coin-flip randomness before storing answers, each person gains plausible deniability while the aggregate average remains recoverable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--ok">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Survey Dilemma (Warner, 1965):</strong> Suppose an employer wants to know
                  what fraction of 1,000 engineers experienced burnout or violated a compliance rule.
                  If people answer directly, anyone saying &ldquo;Yes&rdquo; risks retaliation—even if
                  names are stripped later (Chapter 2 linkage!). How can we collect truth in aggregate
                  while protecting every individual?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Plausible Deniability</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Even if an attacker compromises the entire database and sees Bob&apos;s recorded
                      response is <code>&ldquo;Yes&rdquo;</code>, Bob can credibly say:{' '}
                      <em>&ldquo;My private coin came up Tails and forced me to say Yes!&rdquo;</em>
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Randomized Response (RR)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Each respondent flips a secret coin before answering. Because the <em>noise
                      distribution</em> is known to the analyst, random flips cancel out in expectation
                      across many respondents.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Likelihood Ratio</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      The ratio <span className="mono">P(Output=&ldquo;Yes&rdquo; | True=Yes) / P(Output=&ldquo;Yes&rdquo; | True=No)</span>.
                      If this ratio is bounded (never infinity!), an observer can never prove a
                      respondent&apos;s true bit with certainty.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Debiasing Estimator</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      An algebraic formula that subtracts expected coin-flip bias from the observed
                      fraction of &ldquo;Yes&rdquo; reports to recover an unbiased estimate of the true
                      population rate.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the profound paradigm shift from Chapter 2 to Chapter 3. In Chapter 2, privacy was
                treated as a property of a deterministic table (&ldquo;every row blends into{' '}
                <span className="mono">k</span> rows&rdquo;). That failed whenever an attacker brought
                extra auxiliary data or asked overlapping sums.
              </p>
              <p>
                In 1965, sociologist Stanley Warner invented <strong>Randomized Response</strong>—the
                first mechanism to define privacy as a property of the <em>randomized process</em> itself.
                Because the process can output &ldquo;Yes&rdquo; whether your secret is Yes or No, no
                auxiliary table can ever turn a recorded &ldquo;Yes&rdquo; into 100% proof.
              </p>
            </>
          ),
        },
        {
          id: 'rr-diagram-svg',
          title: 'Visualizing the Two-Coin Randomized Response Protocol',
          subtitle: 'Tracing every probability branch from secret truth to recorded answer',
          tag: 'Visual Model',
          takeaway:
            'Truth happens 50% of the time and a fair coin decides the other 50%, yielding a 3:1 likelihood ratio.',
          visual: <RandomizedResponseSvg />,
          notes: (
            <>
              <p>
                Trace both branches of the two-coin protocol carefully:
              </p>
              <p>
                • <strong>If your true bit is Yes:</strong> Half the time Coin 1 is Heads, so you tell the
                truth (&ldquo;Yes&rdquo;). The other half of the time Coin 1 is Tails, and Coin 2 lands
                Heads half of <em>that</em> time (<span className="mono">1/2 × 1/2 = 1/4</span>), so you
                also say &ldquo;Yes.&rdquo; Total probability of saying Yes ={' '}
                <span className="mono">1/2 + 1/4 = 3/4</span>.
              </p>
              <p>
                • <strong>If your true bit is No:</strong> Coin 1 Heads makes you tell the truth (&ldquo;No&rdquo;).
                The ONLY way you say &ldquo;Yes&rdquo; is Coin 1 Tails (1/2) AND Coin 2 Heads (1/2), giving{' '}
                <span className="mono">1/4</span>. Notice how the ratio <span className="mono">(3/4) / (1/4) = 3</span>{' '}
                is finite and exact!
              </p>
            </>
          ),
        },
        {
          id: 'rr-worked-derivation',
          title: 'Worked Math: Debiasing 100 Responses & Computing Privacy Loss',
          subtitle: 'Step-by-step algebra from observed Yes rate to unbiased true prevalence and epsilon',
          tag: 'Worked Math',
          takeaway:
            'With 50/50 two-coin RR, true fraction = 2 * observed_Yes - 0.5, and privacy loss is epsilon = ln(3) ≈ 1.099.',
          visual: (
            <Derivation
              title="Warner Two-Coin Randomized Response Derivation & Worked Example"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Forward Probability of Saying "Yes"',
                  tex: 'p_{\\text{obs}} = \\Pr[Y=1] = \\frac{3}{4}\\pi + \\frac{1}{4}(1 - \\pi) = \\frac{1}{4} + \\frac{1}{2}\\pi',
                  note: 'Here pi is the unknown true fraction of "Yes" in the population, and p_obs is the expected fraction of observed "Yes" answers.',
                },
                {
                  label: 'Unbiased Estimator (Solving for pi)',
                  tex: '\\hat{\\pi} = 2\\hat{p}_{\\text{obs}} - 0.5',
                  note: 'Inverting the linear equation removes the 25% random-Yes floor and scales the 50% truthful signal back to 100%.',
                },
                {
                  label: 'Concrete Survey Example (N = 100 Respondents)',
                  tex: '40\\text{ say Yes} \\implies \\hat{p}_{\\text{obs}} = 0.40 \\implies \\hat{\\pi} = 2(0.40) - 0.5 = 0.30\\; (30\\%)',
                  note: 'Wait: 25 random Yes responses came from Coin 2 (~25 out of 50 Tails), plus ~15 truthful Yes responses out of 50 Heads -> 15 / 50 = 30% true prevalence!',
                },
                {
                  label: 'Exact Differential Privacy Loss (epsilon)',
                  tex: '\\frac{\\Pr[Y=1 \\mid x=1]}{\\Pr[Y=1 \\mid x=0]} = \\frac{3/4}{1/4} = 3 = e^{\\varepsilon} \\implies \\varepsilon = \\ln(3) \\approx 1.099',
                  note: 'The symmetric ratio for Y=0 is also (3/4)/(1/4) = 3, so this two-coin protocol satisfies pure (ln 3)-Local Differential Privacy.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through lines 1–4. Notice that every individual respondent gets exact mathematical
              protection: observing &ldquo;Yes&rdquo; multiplies the adversary&apos;s posterior odds by at
              most <strong>3×</strong> (corresponding to <span className="mono">ε = ln 3 ≈ 1.099</span>),
              never infinity—while the analyst still recovers <strong>30%</strong> cleanly! (Note the
              trade-off: variance scales with <span className="mono">1/N</span>, so <span className="mono">N=100</span>{' '}
              has a standard error around ±9.8 percentage points, shrinking to ±0.98 pp at{' '}
              <span className="mono">N=10,000</span>.)
            </p>
          ),
        },
        {
          id: 'rr-check',
          title: 'Retrieval Check: Randomized Response Estimator & Variance',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="You run the exact 50/50 two-coin Randomized Response protocol (Coin 1: truth w.p. 0.5; Coin 2: 50/50 Yes/No) on N = 1,000 people and observe 350 'Yes' responses. What is your unbiased estimate of the true 'Yes' fraction in the population?"
              scenario="Protocol: P(Yes|Yes)=3/4, P(Yes|No)=1/4 | N = 1,000 | Observed 'Yes' = 350 (0.35)"
              options={[
                {
                  id: 'a',
                  label: '20% (0.20)',
                  detail: 'pi_hat = 2 * 0.35 - 0.5 = 0.70 - 0.50 = 0.20.',
                },
                {
                  id: 'b',
                  label: '35% (0.35)',
                  detail: 'Raw observed rate forgets to subtract the 25% Coin-2 Yes floor.',
                },
                {
                  id: 'c',
                  label: '10% (0.10)',
                  detail: '0.35 - 0.25 forgets to rescale by 1 / 0.5 = 2.',
                },
                {
                  id: 'd',
                  label: '70% (0.70)',
                  detail: '2 * 0.35 forgets to subtract the random 0.50 Coin-2 term.',
                },
              ]}
              correctId="a"
              explanation="Using pi_hat = 2 * p_obs - 0.5: with p_obs = 350/1000 = 0.35, we get 2(0.35) - 0.5 = 0.20 (20%). Intuitively, ~250 people said Yes purely from Coin 2, leaving ~100 truthful Yes answers among the ~500 people whose Coin 1 landed Heads (100/500 = 20%)."
            />
          ),
          notes: (
            <p>
              Sanity-check edge cases in your head: if <span className="mono">π = 0%</span>, observed Yes
              is 25% (<span className="mono">2·0.25 - 0.5 = 0</span>); if <span className="mono">π = 100%</span>,
              observed Yes is 75% (<span className="mono">2·0.75 - 0.5 = 1</span>).
            </p>
          ),
        },
      ],
    },
    {
      id: 'formal-dp-rdp-zcdp',
      number: '3.1.2',
      title: 'Formal ε-DP, (ε, δ)-DP, Rényi DP (RDP) & zCDP',
      depth: 'mechanism',
      summary:
        'Neighboring database definitions, pure vs. approximate DP, why delta must be << 1/n, and modern RDP and zCDP accounting families.',
      terms: ['Neighboring Databases', 'Pure epsilon-DP', 'Approximate (epsilon, delta)-DP', 'Renyi DP (RDP)', 'zCDP'],
      slides: [
        {
          id: 'formal-dp-primer',
          title: 'From Coin Flips to General Algorithms: Formal DP Primer',
          subtitle: 'Every formal Differential Privacy variant defined cleanly before equations',
          tag: 'Mechanism Primer',
          fragments: 2,
          takeaway:
            'Differential Privacy promises that adding, removing, or changing any one user barely alters the probability of any output.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--ok">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Dwork–McSherry–Nissim–Smith (2006) Breakthrough:</strong> Instead of hiding
                  rows in syntactic equivalence classes, constrain the <em>algorithm</em>{' '}
                  <span className="mono">M</span> so an observer seeing its output cannot tell whether
                  Alice&apos;s record was in the database (<span className="mono">D</span>) or omitted (
                  <span className="mono">D&apos;</span>).
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Neighboring Databases (D ~ D&apos;)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Two datasets differing in <strong>at most one individual&apos;s data</strong>—either
                      by adding/removing one record (<em>unbounded DP</em>) or replacing one record with
                      another (<em>bounded DP</em>). Always state which unit (&ldquo;1 row&rdquo; vs
                      &ldquo;1 user&rdquo;) is protected!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Pure ε-DP vs. Approximate (ε, δ)-DP</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Pure ε-DP</strong> bounds output odds by <span className="mono">e^ε</span>{' '}
                      everywhere (zero exceptions). <strong>(ε, δ)-DP</strong> allows a tiny failure
                      probability <span className="mono">δ</span> (e.g. Gaussian tails), enabling tighter
                      composition across thousands of ML/SQL steps.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Rényi Differential Privacy (RDP, Mironov 2017)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Measures privacy loss using <strong>Rényi divergence of order α &gt; 1</strong>{' '}
                      between <span className="mono">M(D)</span> and <span className="mono">M(D&apos;)</span>.
                      Why engineers love it: independent steps simply <strong>add</strong> their RDP
                      epsilons cleanly, giving sharp Gaussian/DP-SGD bounds!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Zero-Concentrated DP (zCDP, Bun &amp; Steinke 2016)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A single scalar parameter <span className="mono">ρ</span> (rho) that bounds Rényi
                      divergence for <em>all</em> orders <span className="mono">α &gt; 1</span>{' '}
                      simultaneously (<span className="mono">D_α ≤ ρα</span>). Used by the{' '}
                      <strong>2020 US Census</strong> and <strong>Tumult Analytics</strong>.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Differential Privacy solves the auxiliary-data nightmare of Chapter 2: the bound
                holds for <em>every</em> pair of neighboring databases <span className="mono">D, D&apos;</span>{' '}
                and <em>every</em> output event <span className="mono">S</span>—regardless of what voter
                rolls, IMDb reviews, or future datasets the adversary already owns!
              </p>
              <Callout kind="pitfall" title="The Fatal delta >= 1/n Mistake">
                Never set <span className="mono">δ</span> near or above <span className="mono">1/n</span>{' '}
                (where <span className="mono">n</span> is dataset size)! A mechanism that literally
                publishes 1 random user&apos;s raw unmasked record with probability{' '}
                <span className="mono">δ = 1/n</span> satisfies <span className="mono">(0, 1/n)-DP</span>{' '}
                mathematically—yet blatantly violates privacy. Always enforce{' '}
                <span className="mono">δ ≪ 1/n</span> (typically <span className="mono">10⁻⁵</span> to{' '}
                <span className="mono">10⁻⁹</span>).
              </Callout>
            </>
          ),
        },
        {
          id: 'dp-neighboring-envelope-svg',
          title: 'Visualizing Neighboring Worlds & Indistinguishability',
          subtitle: 'How the e^epsilon envelope limits Bayesian inference about any single individual',
          tag: 'Visual Model',
          takeaway:
            'Smaller epsilon forces M(D) and M(D prime) to overlap tightly, bounding how much any output shifts an attacker prior.',
          visual: <NeighboringEnvelopeSvg />,
          notes: (
            <>
              <p>
                Look at the overlapping curves in the right panel. When the blue curve (<span className="mono">M(D)</span>,
                Alice in the study) and the dashed purple curve (<span className="mono">M(D&apos;)</span>,
                Alice absent) almost overlap, an adversary observing output <span className="mono">r</span>{' '}
                gains almost no evidence about whether Alice participated or what her record held.
              </p>
              <p>
                What does <span className="mono">ε</span> mean intuitively? Remember the Bayesian odds rule:
                posterior odds equal prior odds times the likelihood ratio. Because the likelihood ratio is
                capped at <span className="mono">e^ε</span>, an attacker&apos;s belief about Alice can
                shift by at most a factor of <span className="mono">e^ε</span> (e.g., at{' '}
                <span className="mono">ε = 0.1</span>, <span className="mono">e^0.1 ≈ 1.105</span>, only
                a 10.5% odds nudge; at <span className="mono">ε = 10</span>, <span className="mono">e^10 ≈ 22,026×</span>,
                virtually zero protection!).
              </p>
            </>
          ),
        },
        {
          id: 'dp-formal-equations-inline',
          title: 'Formal Definitions: Every Variable Defined Beside Each Equation',
          subtitle: 'Pure DP, Approximate DP, Renyi DP, and zCDP side-by-side',
          tag: 'Formal Theory',
          takeaway:
            'RDP and zCDP replace worst-case e^epsilon caps with sub-Gaussian privacy-loss moments that compose like variance.',
          visual: (
            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">1. Pure &amp; Approximate DP</div>
                <MathFormula
                  tex="\Pr[\mathcal{M}(D) \in S] \le e^{\varepsilon}\,\Pr[\mathcal{M}(D') \in S] + \delta"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  • <span className="mono">M</span>: randomized algorithm/query engine
                  <br />• <span className="mono">D, D&apos;</span>: neighboring datasets (differ by 1 user)
                  <br />• <span className="mono">S</span>: any subset of possible outputs
                  <br />• <span className="mono">ε ≥ 0</span>: privacy-loss bound (pure DP sets{' '}
                  <span className="mono">δ = 0</span>)
                  <br />• <span className="mono">δ ∈ [0,1)</span>: tiny tail-exception probability (require{' '}
                  <span className="mono">δ ≪ 1/n</span>)
                </p>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">2. Rényi DP &amp; zCDP</div>
                <MathFormula
                  tex="D_\alpha\big(\mathcal{M}(D)\,\|\,\mathcal{M}(D')\big) \le \varepsilon_{\text{RDP}} \quad (\text{or } \rho\alpha \text{ for zCDP})"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  • <span className="mono">D_α(P ‖ Q)</span>: Rényi divergence of order{' '}
                  <span className="mono">α &gt; 1</span>
                  <br />• <span className="mono">ε_RDP</span>: Rényi divergence cap at order{' '}
                  <span className="mono">α</span>
                  <br />• <span className="mono">ρ ≥ 0</span>: zCDP concentration parameter (holds for{' '}
                  <em>all</em> <span className="mono">α &gt; 1</span>)
                  <br />• <strong>Conversion to (ε, δ)-DP:</strong>
                  <br />
                  <MathFormula tex="\varepsilon(\delta) = \rho + 2\sqrt{\rho\ln(1/\delta)}" />
                  <br />
                  (where <span className="mono">ln(1/δ)</span> converts tail tolerance{' '}
                  <span className="mono">δ</span> into final <span className="mono">ε</span>).
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do modern privacy frameworks (Google DP, OpenDP, Opacus, Tumult Analytics) compute
                budgets in <strong>RDP</strong> or <strong>zCDP</strong> internally and convert to{' '}
                <span className="mono">(ε, δ)</span> only at the end?
              </p>
              <p>
                Because of the square root in{' '}
                <span className="mono">ε(δ) = ρ + 2√(ρ ln(1/δ))</span>! Under <span className="mono">k</span>{' '}
                independent Gaussian queries, <span className="mono">ρ_total = k · ρ_0</span> grows linearly
                in <span className="mono">k</span>, so the converted <span className="mono">ε</span> grows
                only as <span className="mono">√k</span> instead of <span className="mono">k</span>—saving
                massive accuracy on deep pipelines!
              </p>
            </>
          ),
        },
        {
          id: 'dp-variants-worked-table',
          title: 'Worked Comparison: Pure DP vs. zCDP Conversion Numbers',
          subtitle: 'Hand-calculating rho-to-(epsilon, delta) conversion at k=100 Gaussian steps',
          tag: 'Worked Math',
          takeaway:
            'Converting k=100 Gaussian queries via zCDP cuts total epsilon dramatically compared to naive linear addition.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">
                Worked Example: 100 Sequential Gaussian Queries (Δ₂ = 1, σ = 10, δ = 10⁻⁵)
              </div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Accounting Method</th>
                    <th>Formula</th>
                    <th>Computed Total ε</th>
                    <th>Interpretation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">Single-Step Gaussian ρ₀</td>
                    <td className="mono">ρ₀ = (Δ₂ / σ)² / 2 = (0.1)² / 2</td>
                    <td className="mono">ρ₀ = 0.005</td>
                    <td>Exact zCDP cost of 1 Gaussian step</td>
                  </tr>
                  <tr>
                    <td className="mono">Naive Basic Composition</td>
                    <td className="mono">100 × ε_single (ε₀≈0.485)</td>
                    <td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>
                      ε ≈ 48.5
                    </td>
                    <td>Grossly overestimates privacy loss!</td>
                  </tr>
                  <tr className="state-trace-row ok">
                    <td className="mono">zCDP Composition (100 steps)</td>
                    <td className="mono">ρ = 100·0.005 = 0.50 → 0.50 + 2√(0.5·11.51)</td>
                    <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                      ε ≈ 5.30 (at δ=10⁻⁵)
                    </td>
                    <td>9× tighter budget—exact same noise σ=10!</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Look closely at that result: we did <strong>not</strong> change the algorithm or add more
              noise—both rows describe the exact same <span className="mono">σ = 10</span> Gaussian
              queries! Tighter mathematical accounting via <code>zCDP</code> proved an{' '}
              <span className="mono">ε = 5.30</span> guarantee instead of <span className="mono">48.5</span>,
              unlocking 9× more utility for the same privacy promise.
            </p>
          ),
        },
        {
          id: 'formal-dp-check',
          title: 'Retrieval Check: Choosing Safe δ and Interpreting ε',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="An engineer deploys an (epsilon, delta)-DP pipeline over a hospital cohort of n = 2,000 patients and sets epsilon = 1.0, delta = 0.01 to get smaller Gaussian noise. Why does a privacy reviewer immediately block this configuration?"
              scenario="Cohort size n = 2,000 | Configured parameters: epsilon = 1.0, delta = 0.01 (1%)"
              options={[
                {
                  id: 'a',
                  label: 'epsilon = 1.0 is impossible for Gaussian noise',
                  detail: 'Gaussian noise works cleanly at epsilon = 1.0 when delta is properly small.',
                },
                {
                  id: 'b',
                  label: 'delta must always equal 0.5 for symmetry',
                  detail: 'delta = 0.5 would allow leaking half the database trivially.',
                },
                {
                  id: 'c',
                  label: 'delta = 0.01 is 20x larger than 1/n = 0.0005, allowing catastrophic leakage of ~20 patients with zero DP protection',
                  detail: 'Require delta << 1/n (e.g., delta <= 1e-6 for n = 2,000).',
                },
                {
                  id: 'd',
                  label: 'Pure DP requires delta > epsilon',
                  detail: 'Pure DP sets delta = 0.',
                },
              ]}
              correctId="c"
              explanation="In (epsilon, delta)-DP, delta is the probability of catastrophic failure where the e^epsilon guarantee need not hold. Setting delta >= 1/n allows releasing up to delta*n = 0.01 * 2000 = 20 raw records verbatim! Always enforce delta << 1/n (for n=2,000, delta <= 10^-6)."
            />
          ),
          notes: (
            <p>
              Memorize this operational invariant: <strong>always verify δ ≪ 1/n</strong> in every DP
              config review. Any PR setting <code>delta = 1e-2</code> or <code>1e-3</code> on datasets
              with thousands or millions of users is broken.
            </p>
          ),
        },
      ],
    },
  ],
};
