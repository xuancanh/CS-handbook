import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';

function BayesianVsBanditSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Bayesian A/B Beta-Binomial posterior expected loss versus Thompson Sampling dynamic traffic allocation"
    >
      {/* Left: Bayesian A/B */}
      <rect x="14" y="10" width="386" height="194" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="207" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Bayesian A/B Testing (50/50 Fixed Split)
      </text>
      <text x="207" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Prior Beta(α₀, β₀) + Data (k, n−k) -&gt; Posterior Beta(α₀+k, β₀+n−k)
      </text>

      <rect x="34" y="66" width="346" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="207" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Decision Metrics: P(p_B &gt; p_A) AND Expected Loss
      </text>
      <text x="207" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        E[Loss(ship B)] = E[max(p_A − p_B, 0)] &lt; ε
      </text>

      <rect x="34" y="136" width="346" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="207" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Best when you want stationary parameter inference,
      </text>
      <text x="207" y="173" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        calibrated CIs, and regret-bounded launch decisions.
      </text>

      {/* Right: Thompson Sampling */}
      <rect x="420" y="10" width="386" height="194" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="613" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Thompson Sampling Bandit (Dynamic Allocation)
      </text>
      <text x="613" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Sample θ_k ~ Posterior_k for each arm, serve argmax_k θ_k
      </text>

      <rect x="440" y="66" width="160" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="520" y="86" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Explore &amp; Exploit
      </text>
      <text x="520" y="105" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Shifts traffic fast away
      </text>
      <text x="520" y="118" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        from losing variants
      </text>

      <rect x="626" y="66" width="160" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="706" y="86" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        Warning: Non-Stationary!
      </text>
      <text x="706" y="105" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Time-of-day shifts create
      </text>
      <text x="706" y="118" textAnchor="middle" fontSize="8.6" fill="var(--danger)">
        Simpson bias if unadjusted!
      </text>

      <rect x="440" y="136" width="346" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="613" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Best for transient optimization (headlines, promo banners)
      </text>
      <text x="613" y="173" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        where minimizing regret beats measuring exact lift.
      </text>
    </svg>
  );
}

export const bayesianAbBanditsTopic: Topic = {
  id: 'bayesian-ab-and-thompson-sampling',
  number: '3.3',
  title: 'Bayesian A/B Testing & Thompson Sampling',
  summary:
    'Beta-Binomial posterior updating, Expected Loss vs. ROPE decision rules, Thompson Sampling bandits, and why adaptive bandits bias naive frequentist p-values.',
  status: 'ready',
  sections: [
    {
      id: 'bayesian-ab-thompson',
      number: '3.3.1',
      title: 'Bayesian A/B Decisions & Thompson Sampling Bandits',
      depth: 'mechanism',
      summary:
        'From prior/posterior updating and Expected Loss calculations to multi-armed bandit exploration and adaptive bias caveats.',
      terms: ['Bayesian A/B', 'Beta-Binomial', 'Expected Loss', 'ROPE', 'Thompson Sampling', 'Adaptive Bias'],
      slides: [
        {
          id: 'bayesian-ab-primer',
          title: 'From p-Values to Decision Risk: Bayesian A/B & Bandits',
          subtitle: 'Posterior probabilities, Expected Loss, ROPE, and Thompson Sampling defined clearly',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Bayesian A/B stops when Expected Loss falls below a tolerable business epsilon—not just when P(B > A) looks high.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Motivating Need:</strong> A promo banner runs only for Black Friday weekend (48
                  hours). Waiting two weeks for 80% frequentist power wastes the entire sale! You need
                  two tools: (1) a decision rule balancing cost of a wrong ship (<strong>Bayesian A/B</strong>),
                  and (2) dynamic traffic shifting toward winners (<strong>Thompson Sampling</strong>).
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Bayesian A/B Primitives</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Prior <MathFormula tex="P(\theta)" />:</strong> Historical conversion belief
                      before the test (e.g., <MathFormula tex="\text{Beta}(\alpha_0, \beta_0)" />).
                      <br />
                      <strong>Posterior <MathFormula tex="P(\theta \mid \text{data})" />:</strong> Updated
                      belief after observing <MathFormula tex="k" /> conversions in{' '}
                      <MathFormula tex="n" /> trials.
                      <br />
                      <strong>Expected Loss:</strong>{' '}
                      <MathFormula tex="\mathbb{E}[\max(\theta_A - \theta_B, 0)]" /> — average lift
                      forfeited if you ship B when A was actually better!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">ROPE &amp; Thompson Sampling</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>ROPE (Region of Practical Equivalence):</strong> Narrow band{' '}
                      <MathFormula tex="[-\delta, +\delta]" /> around zero deemed practically trivial
                      (e.g., <MathFormula tex="\pm 0.1\%" />).
                      <br />
                      <strong>Thompson Sampling:</strong> Probability-matching bandit—draw one sample{' '}
                      <MathFormula tex="\tilde{\theta}_k \sim \text{Posterior}_k" /> per arm for each
                      visitor and pick <MathFormula tex="\arg\max_k \tilde{\theta}_k" />!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Does Bayesian A/B Let You Peek Freely? Subtlety!">
                  Under a truly calibrated, fixed prior, posterior credible intervals stay valid at
                  arbitrary stopping times <em>in the Bayesian sense</em> (given the prior). However,
                  if you use vague/flat priors and stop aggressively whenever{' '}
                  <MathFormula tex="P(B > A) > 0.95" />, your <em>frequentist</em> false-positive
                  rate under <MathFormula tex="H_0" /> still inflates (~15–20%)! Stopping on{' '}
                  <strong>Expected Loss &lt; ε</strong> (say <MathFormula tex="0.05\%" />) or using
                  informative skeptical priors bounds both regret and false ships.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Expected Loss</strong> beats raw &ldquo;Chance to Beat All&rdquo; (
                <MathFormula tex="P(\theta_B > \theta_A)" />). Suppose Variant B has a 96% chance of
                being +0.01% better, or a 4% chance of having a -5% regression bug. Expected Loss multiplies
                the probability of being wrong by the <em>magnitude</em> of the downside—blocking risky
                bets that look fine on raw win-probability alone.
              </p>
            </>
          ),
        },
        {
          id: 'bayesian-vs-bandit-svg',
          title: 'Bayesian A/B vs. Thompson Sampling Architecture',
          subtitle: 'Separating inference goals (fixed 50/50 split) from regret minimization (adaptive)',
          tag: 'Visual Model',
          takeaway:
            'Use fixed-allocation Bayesian A/B for permanent product changes; use Thompson Sampling for ephemeral campaigns.',
          visual: <BayesianVsBanditSvg />,
          notes: (
            <>
              <p>
                Look at the warning box inside Thompson Sampling: if traffic allocation shifts from 50/50
                on Friday morning to 90/10 on Saturday night (when conversion rates naturally dip), a
                naive pooled mean of Variant B absorbs more low-converting Saturday traffic—creating
                Simpson&apos;s Paradox and negatively biasing the winner! Always log the exact assignment
                propensity <MathFormula tex="p_t" /> (or stratify by time blocks) if you analyze bandit
                logs offline.
              </p>
            </>
          ),
        },
        {
          id: 'beta-binomial-worked',
          title: 'Worked Hand Calculation: Beta-Binomial Update & Expected Loss',
          subtitle: 'Exact conjugate posterior update and regret comparison on two small arms',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Conjugate Beta(α₀, β₀) updates in O(1) by literally adding successes to α₀ and failures to β₀.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Prior Belief: Beta(α₀ = 2, β₀ = 18) &rarr; Prior Mean = 2 / 20 = 10.0%
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Suppose historical signup conversion averages 10% (worth ~20 pseudo-observations).
                  Now run a quick pilot of <MathFormula tex="n = 80" /> users per arm:
                </p>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Step-by-Step Posterior Update</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Control A observes 8 / 80 conversions (72 non-converts):</span>
                      <span className="mono">
                        Posterior A = Beta(2+8, 18+72) = Beta(10, 90) &rarr; Mean = 10.0%, SD = 2.99%
                      </span>
                    </div>
                    <div className="kv-row">
                      <span>Treatment B observes 14 / 80 conversions (66 non-converts):</span>
                      <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                        Posterior B = Beta(2+14, 18+66) = Beta(16, 84) &rarr; Mean = 16.0%, SD = 3.65%
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Monte Carlo Expected Loss Check (Normal Approx Intuition)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Posterior difference <MathFormula tex="\Delta = \theta_B - \theta_A" /> has mean{' '}
                    <MathFormula tex="+6.0\text{ pp}" /> and SD{' '}
                    <MathFormula tex="\sqrt{2.99^2 + 3.65^2} = 4.72\text{ pp}" />. Thus{' '}
                    <MathFormula tex="P(\theta_B > \theta_A) \approx \Phi(6.0/4.72) = \mathbf{89.8\%}" />,
                    and Expected Loss of shipping B is{' '}
                    <MathFormula tex="\mathbb{E}[\max(-\Delta, 0)] \approx \mathbf{0.27\text{ pp}}" />.
                    If your risk threshold is <MathFormula tex="\varepsilon = 0.20\text{ pp}" />, keep
                    collecting data before shipping!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how natural the prior regularization was: raw conversion in Treatment B was{' '}
                <code>14 / 80 = 17.5%</code>, and the skeptical <code>Beta(2, 18)</code> prior gently
                pulled it down toward <code>16.0%</code>—shrinking extreme small-sample spikes
                automatically (the exact Bayesian fix for Gelman–Carlin Type M exaggeration!).
              </p>
            </>
          ),
        },
        {
          id: 'thompson-code-check',
          title: 'Thompson Sampling Code & Synthesis Check',
          subtitle: 'Implementing Beta-Bernoulli Thompson Sampling and spotting adaptive-test bias',
          tag: 'Code & Check',
          takeaway:
            'Adaptive bandit logs require logged propensities (IPW) for unbiased downstream inference—naive sample means suffer negative bias.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Beta-Bernoulli Thompson Sampling & Expected Loss"
                filename="thompson_ab.py"
                language="python"
                code={`import numpy as np

def thompson_select(alphas, betas, rng):
    # Draw one sample from each arm's Beta posterior and pick the winner
    draws = rng.beta(alphas, betas)
    return int(np.argmax(draws))

def bayesian_expected_loss(alpha_a, beta_a, alpha_b, beta_b, n_mc=50_000, seed=0):
    rng = np.random.default_rng(seed)
    theta_a = rng.beta(alpha_a, beta_a, size=n_mc)
    theta_b = rng.beta(alpha_b, beta_b, size=n_mc)
    prob_b_wins = np.mean(theta_b > theta_a)
    loss_choose_b = np.mean(np.maximum(theta_a - theta_b, 0.0))
    return prob_b_wins, loss_choose_b`}
                steps={[
                  {
                    title: 'Probability matching in 2 lines',
                    lines: [3, 6],
                    tag: 'Bandit Policy',
                    explanation:
                      'Drawing once from each posterior automatically assigns arm k proportional to the posterior probability that arm k is optimal—balancing exploration and exploitation with zero tuning hyperparameters.',
                  },
                  {
                    title: 'Monte Carlo Expected Loss',
                    lines: [8, 14],
                    tag: 'Decision Rule',
                    explanation:
                      'Computes both P(B > A) and exact expected regret E[max(theta_A - theta_B, 0)] directly from posterior draws.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="You run a Thompson Sampling bandit across 3 homepage headlines for 5 days, and Headline C wins 75% of total traffic. Your PM now wants a naive frequentist t-test and unadjusted sample mean difference comparing Headline C vs. Headline A from the bandit logs. Why is that biased?"
                options={[
                  {
                    id: 'a',
                    label: 'Because Thompson Sampling always gives equal 33% traffic to every headline',
                  },
                  {
                    id: 'b',
                    label: 'Because adaptive allocation stops early on arms with unlucky early draws (negative adaptive bias) and shifts shares across time-of-day shifts—requiring IPW / logged propensity weighting',
                  },
                  {
                    id: 'c',
                    label: 'Because Beta priors cannot be used with binary click outcomes',
                  },
                  {
                    id: 'd',
                    label: 'Because t-tests require at least 10 arms',
                  },
                ]}
                correctId="b"
                explanation="In adaptive bandits, arms with bad early noise receive fewer future samples (getting 'locked in' below their true mean, creating downward bias on losers), and shifting traffic weights over non-stationary time windows induces Simpson's Paradox. Valid offline inference from bandit logs requires Inverse Propensity Weighting (using logged assignment probabilities) or Doubly Robust estimators."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that final insight (Nie et al., 2018; Hadad et al., 2021): adaptive bandit
                algorithms intentionally optimize <em>cumulative reward</em>, not <em>statistical power
                on losing arms</em>. Whenever you need clean causal estimates across all variants—or plan
                to keep a feature permanently for years—a fixed-split experiment (with mSPRT or CUPED) is
                usually far safer than a bandit.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
