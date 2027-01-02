import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function FiltrationTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Filtration F0 subset F1 subset F2 tree for a fair coin flip martingale"
    >
      {/* Left: Filtration Nested Partitions */}
      <rect x="10" y="10" width="404" height="192" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        A. Information Filtration: ℱ₀ ⊆ ℱ₁ ⊆ ℱ₂ (2 Fair Coin Flips)
      </text>
      <text x="24" y="45" fontSize="8.1" fill="var(--text-muted)">
        Sample space Ω = &#123;HH, HT, TH, TT&#125;; each coin pays +$1 (H) or −$1 (T)
      </text>

      {/* t=0 root */}
      <rect x="28" y="64" width="102" height="118" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="79" y="82" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ℱ₀ (t = 0)
      </text>
      <text x="79" y="106" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &#123;HH,HT,TH,TT&#125;
      </text>
      <text x="79" y="128" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        M₀ = $10
      </text>
      <text x="79" y="148" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        E[M₁|ℱ₀] = 10
      </text>

      {/* t=1 split */}
      <rect x="148" y="64" width="112" height="54" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="204" y="82" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        ℱ₁: H· = &#123;HH,HT&#125;
      </text>
      <text x="204" y="102" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        M₁ = $11 (p=½)
      </text>

      <rect x="148" y="128" width="112" height="54" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="204" y="146" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ℱ₁: T· = &#123;TH,TT&#125;
      </text>
      <text x="204" y="166" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        M₁ = $9 (p=½)
      </text>

      {/* t=2 atoms */}
      {[
        { y: 64, lbl: 'HH: M₂=$12', color: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' },
        { y: 95, lbl: 'HT: M₂=$10', color: 'var(--teal)', bg: 'var(--bg-subtle)', bd: 'var(--border)' },
        { y: 128, lbl: 'TH: M₂=$10', color: 'var(--warn)', bg: 'var(--bg-subtle)', bd: 'var(--border)' },
        { y: 159, lbl: 'TT: M₂=$8', color: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' },
      ].map((atom) => (
        <g key={atom.lbl}>
          <rect x="278" y={atom.y} width="120" height="23" rx="4" fill={atom.bg} stroke={atom.bd} />
          <text x="338" y={atom.y + 15} textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill={atom.color}>
            {atom.lbl}
          </text>
        </g>
      ))}

      {/* Right: Three Regimes */}
      <rect x="428" y="10" width="382" height="192" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="442" y="30" fontSize="10.4" fontWeight="700" fill="var(--text)">
        B. Martingale Classification by Conditional Drift
      </text>

      <rect x="442" y="46" width="354" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="454" y="64" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Martingale (Fair Game):  E[M_&#123;t+1&#125; | ℱ_t] = M_t
      </text>
      <text x="454" y="80" fontSize="7.6" fill="var(--text-secondary)">
        Best forecast of tomorrow’s wealth given all history ℱ_t is today’s M_t
      </text>

      <rect x="442" y="98" width="354" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="454" y="116" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Submartingale (Favorable):  E[M_&#123;t+1&#125; | ℱ_t] ≥ M_t
      </text>
      <text x="454" y="132" fontSize="7.6" fill="var(--text-secondary)">
        Upward drift (e.g., S_t² or convex f(M_t) by Jensen’s inequality!)
      </text>

      <rect x="442" y="150" width="354" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="454" y="167" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Supermartingale (Unfavorable):  E[M_&#123;t+1&#125; | ℱ_t] ≤ M_t
      </text>
      <text x="454" y="182" fontSize="7.6" fill="var(--text-secondary)">
        Nonnegative supermartingales power Ville’s inequality &amp; e-processes!
      </text>
    </svg>
  );
}

function InspectionParadoxSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Residual life triangle diagram showing why length-biased arrival wait averages E[S squared] over 2 E[S]"
    >
      {/* Left: Residual Life Sawtooth */}
      <rect x="10" y="10" width="440" height="185" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        A. Residual Waiting Time W(t) Sawtooth (Renewal Reward Area)
      </text>
      <text x="24" y="45" fontSize="8" fill="var(--text-muted)">
        Each inter-arrival interval of length S_k contributes area ½·S_k² to ∫₀ᵀ W(t) dt
      </text>

      <line x1="36" y1="152" x2="430" y2="152" stroke="var(--border-strong)" strokeWidth="1.3" />
      {/* Short triangle S1 = 2.5m */}
      <polygon points="44,152 44,132 76,152" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="60" y="166" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--teal)">
        2.5m
      </text>
      {/* Short triangle S2 = 2.5m */}
      <polygon points="76,152 76,132 108,152" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="92" y="166" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--teal)">
        2.5m
      </text>
      {/* Huge triangle S3 = 40m */}
      <polygon points="108,152 108,62 416,152" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="262" y="166" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        S₃ = 40m gap (area = ½·40² = 800, 99.6% of total wait-area!)
      </text>
      <text x="220" y="96" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Area = ½ S_k²
      </text>

      <text x="230" y="184" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Time-Avg E[W] = (∑ ½ S_k²) / (∑ S_k) → E[S²] / (2·E[S])
      </text>

      {/* Right: Algebra Box */}
      <rect x="464" y="10" width="346" height="185" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="478" y="30" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        B. Hand-Traceable Proof of Length Bias
      </text>

      <rect x="478" y="46" width="318" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="490" y="63" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Schedule: 80% × 2.5 min + 20% × 40 min
      </text>
      <text x="490" y="79" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E[S] = 0.8(2.5) + 0.2(40) = 2 + 8 = 10.0 min
      </text>

      <rect x="478" y="98" width="318" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="490" y="115" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        E[S²] = 0.8(6.25) + 0.2(1600) = 5 + 320 = 325
      </text>
      <text x="490" y="131" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        E[W] = E[S²]/(2E[S]) = 325 / 20 = 16.25 min!
      </text>

      <rect x="478" y="150" width="318" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="637" y="171" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        E[W] = (E[S]/2)·(1 + C_v²) = 5·(1 + 2.25) = 16.25m
      </text>
    </svg>
  );
}

function PastaProofSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="PASTA theorem showing Poisson arrivals see time averages while periodic batches fail PASTA"
    >
      {/* Left: Poisson Arrivals */}
      <rect x="10" y="10" width="390" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        A. PASTA Holds: Poisson Arrivals (Lack of Anticipation)
      </text>
      <text x="24" y="46" fontSize="8" fill="var(--text-muted)">
        Future Poisson increment N(t+h) − N(t) ⊥ Past system state X(t)
      </text>

      <rect x="26" y="60" width="358" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="205" y="79" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P(X(t)=k | N(t+h)−N(t) ≥ 1) = P(X(t)=k)
      </text>
      <text x="205" y="95" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Arrival-instant queue distribution π_k^arr ≡ Time-average π_k
      </text>

      <rect x="26" y="114" width="358" height="60" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="133" fontSize="7.9" fontWeight="700" fill="var(--text)">
        Why M/G/1 Pollaczek–Khinchine Needed PASTA (Ch 5):
      </text>
      <text x="38" y="149" fontSize="7.6" fill="var(--text-secondary)">
        An arriving job sees E[L] jobs ahead (Little’s Law time-avg) plus
      </text>
      <text x="38" y="164" fontSize="7.6" fill="var(--text-secondary)">
        residual service time E[R_S] = E[S²]/(2E[S]) of the active job!
      </text>

      {/* Right: Non-Poisson Failure */}
      <rect x="420" y="10" width="390" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        B. PASTA Fails: Deterministic D/D/1 or Batched Cron
      </text>
      <text x="434" y="46" fontSize="8" fill="var(--text-muted)">
        Arrivals anticipate low/high queue state when inter-arrivals aren’t memoryless
      </text>

      <rect x="436" y="60" width="358" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="615" y="79" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        D/D/1 (λ=0.5, μ=1.0): Time-Avg L = 0.50, Arrival Sees L = 0!
      </text>
      <text x="615" y="95" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Every job arrives every 2s after 1s service finishes → always sees empty!
      </text>

      <rect x="436" y="114" width="358" height="60" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="448" y="133" fontSize="7.9" fontWeight="700" fill="var(--warn)">
        Production Telemetry Trap (Synchronized Cron Probes):
      </text>
      <text x="448" y="149" fontSize="7.6" fill="var(--text-secondary)">
        Fixed 60s health probes miss sub-second GC pauses or collide with
      </text>
      <text x="448" y="164" fontSize="7.6" fill="var(--text-secondary)">
        minute-boundary batch crons. Fix: randomize probe intervals (Poisson)!
      </text>
    </svg>
  );
}

function VilleAndAzumaSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Markov inequality, Ville maximal inequality for supermartingales, and Azuma-Hoeffding concentration"
    >
      {/* Left: Ville's Inequality */}
      <rect x="10" y="10" width="390" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        A. Ville’s Maximal Inequality (Markov Across All Time t!)
      </text>
      <text x="24" y="45" fontSize="8" fill="var(--text-muted)">
        If M_t ≥ 0 is a supermartingale (E[M_&#123;t+1&#125;|ℱ_t] ≤ M_t):
      </text>

      <rect x="26" y="58" width="358" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="205" y="77" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        P( sup_&#123;t ≥ 0&#125; M_t ≥ λ ) ≤ E[M₀] / λ
      </text>
      <text x="205" y="93" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Stronger than Markov! Bounds the ENTIRE running maximum simultaneously
      </text>

      <rect x="26" y="112" width="358" height="62" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="130" fontSize="7.9" fontWeight="700" fill="var(--text)">
        Why E-Values / Always-Valid Tests Love Ville:
      </text>
      <text x="38" y="146" fontSize="7.6" fill="var(--text-secondary)">
        Set M₀ = 1 and λ = 1/α (e.g., 20 for α = 0.05). Even if a human peeks
      </text>
      <text x="38" y="162" fontSize="7.6" fill="var(--text-secondary)">
        every millisecond and stops the instant M_t ≥ 20, false alarm ≤ 5%!
      </text>

      {/* Right: Azuma-Hoeffding */}
      <rect x="420" y="10" width="390" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        B. Azuma–Hoeffding: Concentration Without Independence
      </text>
      <text x="434" y="45" fontSize="8" fill="var(--text-muted)">
        If |M_t − M_&#123;t−1&#125;| ≤ c_t almost surely for martingale M_t:
      </text>

      <rect x="436" y="58" width="358" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="615" y="77" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        P(M_n − M₀ ≥ ε) ≤ exp( −ε² / (2 ∑_&#123;t=1&#125;ⁿ c_t²) )
      </text>
      <text x="615" y="93" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Same sub-Gaussian tail as Ch 4 Hoeffding, now on DEPENDENT steps!
      </text>

      <rect x="436" y="112" width="358" height="62" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="448" y="130" fontSize="7.9" fontWeight="700" fill="var(--text)">
        CS &amp; ML Payoff (Doob Martingale + McDiarmid):
      </text>
      <text x="448" y="146" fontSize="7.6" fill="var(--text-secondary)">
        Set M_t = E[f(X₁,…,X_n) | ℱ_t]: chromatic number of G(n,p), bin-packing
      </text>
      <text x="448" y="162" fontSize="7.6" fill="var(--text-secondary)">
        cost, or SGD generalization stability concentrate at O(√n)!
      </text>
    </svg>
  );
}

export const martingalesStoppingAndRenewalTheoryTopic: Topic = {
  id: 'probstat-09-martingales-renewal',
  number: '6.1',
  title: 'Filtrations, Martingales, Stopping Times & Renewal Theory',
  summary:
    'From fair-game gambling intuition and the Inspection Paradox through Stopping Times, Wald’s Identity, Elementary Renewal & PASTA proofs, to Doob’s Optional Stopping traps, Ville’s Inequality, and Azuma–Hoeffding.',
  status: 'ready',
  sections: [
    {
      id: 'filtrations-martingales-inspection-paradox',
      number: '6.1.1',
      title: 'Fair Games, Filtrations ℱ_t & The Inspection Paradox',
      depth: 'concept',
      summary:
        'Formalize accumulating information via filtrations ℱ_t, classify martingales vs. sub/supermartingales, and resolve why waiting for a bus averages longer than half the mean headway.',
      prerequisites: [
        'Chapter 2 (probstat-01-bayes): Conditional Expectation & Tower Law',
        'Chapter 3 (probstat-02-distributions): Variance & Heavy-Tail Skewness',
      ],
      terms: [
        'Filtration (ℱ_t)',
        'Martingale',
        'Submartingale & Supermartingale',
        'Tower Property (Law of Iterated Expectations)',
        'Inspection Paradox',
      ],
      slides: [
        {
          id: 'filtrations-and-martingales-intuition',
          title: 'Filtrations ℱ_t, Fair Games & The Martingale Property',
          subtitle: 'Information grows monotonically over time; a fair game has zero expected future drift given everything observed so far',
          tag: 'Concept · Stage 1',
          fragments: 2,
          takeaway:
            'A process M_t is a martingale with respect to filtration ℱ_t iff M_t is ℱ_t-measurable, E[|M_t|] < ∞, and E[M_{t+1} | ℱ_t] = M_t.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FiltrationTreeSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Three Axioms of a Martingale <MathFormula tex="(M_t, \mathcal{F}_t)" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      (i) <strong>Adapted:</strong> <MathFormula tex="M_t" /> is known at time <MathFormula tex="t" /> (
                      <MathFormula tex="\mathcal{F}_t" />-measurable); (ii) <strong>Integrable:</strong>{' '}
                      <MathFormula tex="\mathbb{E}[|M_t|] &lt; \infty" />; (iii){' '}
                      <strong>Fair-game conditional expectation:</strong>{' '}
                      <MathFormula tex="\mathbb{E}[M_{t+1} \mid \mathcal{F}_t] = M_t" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Tower Property Keeps Expectation Constant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By the Law of Total Expectation (Tower Law),{' '}
                      <MathFormula tex="\mathbb{E}[M_t] = \mathbb{E}[\mathbb{E}[M_t \mid \mathcal{F}_{t-1}]] = \mathbb{E}[M_{t-1}] = \dots = \mathbb{E}[M_0]" />{' '}
                      for every fixed horizon <MathFormula tex="t" />—even when increments <MathFormula tex="M_{t+1}-M_t" />{' '}
                      are correlated in variance!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <strong>filtration tree diagram above</strong> from left (<MathFormula tex="t=0" />) to
                right (<MathFormula tex="t=2" />): suppose you flip a fair coin (+1 for Heads, −1 for Tails) starting at
                bankroll <MathFormula tex="M_0 = 0" />. At <MathFormula tex="t=0" />, your information set{' '}
                <MathFormula tex="\mathcal{F}_0" /> knows nothing yet—all 4 future paths live in one group. At{' '}
                <MathFormula tex="t=1" />, the first coin splits the world into two branches (Heads vs. Tails), so{' '}
                <MathFormula tex="\mathcal{F}_1" /> remembers the first flip. At <MathFormula tex="t=2" />,{' '}
                <MathFormula tex="\mathcal{F}_2" /> knows both flips. A <strong>filtration</strong>{' '}
                <MathFormula tex="\mathcal{F}_0 \subseteq \mathcal{F}_1 \subseteq \dots \subseteq \mathcal{F}_t" />{' '}
                simply formalizes "accumulating history with no forgetting."
              </p>
              <p>
                Look at the three martingale rules on the left card below the tree: (i) <strong>adapted</strong> means
                you can compute <MathFormula tex="M_t" /> from history <MathFormula tex="\mathcal{F}_t" /> alone (no
                peeking ahead); (ii) <strong>integrable</strong> (<MathFormula tex="\mathbb{E}[|M_t|] &lt; \infty" />)
                ensures averages are finite; and (iii) <strong>fair game</strong> means given everything observed so far,
                your best forecast of tomorrow’s value equals today’s value:{' '}
                <MathFormula tex="\mathbb{E}[M_{t+1} \mid \mathcal{F}_t] = M_t" /> (e.g., if <MathFormula tex="M_1 = +1" />,
                tomorrow is +2 or 0 with equal 50% chance, averaging +1).
              </p>
              <p>
                Quick inline reminder of the <strong>Tower Property (Law of Total Expectation)</strong> shown on the
                right card: averaging conditional averages recovers the unconditional average,{' '}
                <MathFormula tex="\mathbb{E}[\mathbb{E}[Y \mid \mathcal{F}_t]] = \mathbb{E}[Y]" />. Because{' '}
                <MathFormula tex="\mathbb{E}[M_t \mid \mathcal{F}_{t-1}] = M_{t-1}" />, taking outer expectations peels
                one step at a time back to <MathFormula tex="\mathbb{E}[M_t] = \mathbb{E}[M_0]" />!
              </p>
              <Callout kind="invariant" title="Doob Martingale: Turning ANY Function Into a Martingale">
                For any integrable target <MathFormula tex="Y = f(X_1,\dots,X_n)" />, define{' '}
                <MathFormula tex="M_t = \mathbb{E}[Y \mid \mathcal{F}_t]" />. By the Tower Property,{' '}
                <MathFormula tex="\mathbb{E}[M_{t+1}\mid \mathcal{F}_t] = \mathbb{E}[\mathbb{E}[Y\mid \mathcal{F}_{t+1}]\mid \mathcal{F}_t] = \mathbb{E}[Y\mid \mathcal{F}_t] = M_t" />.
                Every sequential forecast update is automatically a martingale!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Probability with Martingales',
              authors: 'D. Williams',
              venue: 'Cambridge University Press, Ch. 9–10',
              year: 1991,
              note: 'Canonical measure-theoretic and intuitive treatment of filtrations and martingales.',
            },
          ],
        },
        {
          id: 'inspection-paradox-bus-waiting',
          title: 'The Inspection Paradox: Why Bus Waits Exceed Half the Mean',
          subtitle: 'Random arrivals sample intervals proportionally to their length, turning headway variance C_v² into extra wait',
          tag: 'Concept · Stage 1',
          fragments: 2,
          takeaway:
            'Under random uniform inspection of a renewal process with inter-arrival S, the expected residual wait is E[S²]/(2E[S]) = (E[S]/2)(1 + C_v²), strictly above E[S]/2 whenever Var(S) > 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <InspectionParadoxSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Length-Biased Interval Selection
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If 4 short 2.5-min buses and 1 long 40-min bus cycle repeatedly, the mean headway is{' '}
                      <MathFormula tex="(4\cdot 2.5 + 40)/5 = 10\text{ min}" />. Yet the single 40-min gap spans{' '}
                      <MathFormula tex="40/50 = 80\%" /> of the hour! A rider arriving at a random clock time lands in the
                      40-min gap 80% of the time.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Exact Residual-Life Formula
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Conditioned on landing in an interval of length <MathFormula tex="s" />, uniform arrival gives
                      remaining wait <MathFormula tex="s/2" />. Weighting by length <MathFormula tex="s/\mathbb{E}[S]" />{' '}
                      yields <MathFormula tex="\mathbb{E}[W] = \frac{\mathbb{E}[S^2]}{2\mathbb{E}[S]} = \frac{\mathbb{E}[S]}{2}(1 + C_v^2)" />
                      —the exact same <MathFormula tex="(1+C_v^2)/2" /> factor driving <MathFormula tex="M/G/1" /> Pollaczek–Khinchine!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the <strong>timeline bar in the diagram above</strong>: there are four short 2.5-minute gaps
                and only one long 40-minute gap, repeating every 50 minutes. A naive reader averages the 5 gap numbers
                to get <MathFormula tex="\mathbb{E}[S] = 10\text{ min}" /> and guesses a random rider waits half of that
                (5 min). Look visually at how much horizontal width the 40-minute gap occupies: <strong>80% of the
                entire timeline!</strong> A random rider is 4× more likely to land inside that giant gap than all four
                short gaps combined.
              </p>
              <p>
                Here <MathFormula tex="C_v^2 = \mathrm{Var}(S) / (\mathbb{E}[S])^2" /> is the dimensionless{' '}
                <strong>squared coefficient of variation</strong> (it equals 0 for constant gaps, 1 for Exponential
                gaps, and &gt;1 for bursty gaps). Notice how the formula{' '}
                <MathFormula tex="\mathbb{E}[W] = \frac{\mathbb{E}[S]}{2}(1 + C_v^2)" /> demystifies two surprises:
                (1) a Poisson/Exponential stream (<MathFormula tex="C_v^2 = 1" />) gives expected wait{' '}
                <MathFormula tex="\frac{\mathbb{E}[S]}{2}(1 + 1) = \mathbb{E}[S]" /> (still a full 10-minute wait, NOT
                5 minutes—matching memorylessness!), and (2) sampling active RPC connections or user sessions at a random
                wall-clock snapshot over-samples long-running tail sessions by factor{' '}
                <MathFormula tex="s / \mathbb{E}[S]" />!
              </p>
              <Callout kind="pitfall" title="Sampling Bias in Profilers & Session Snapshots">
                Taking a periodic snapshot of active database queries or TCP flows does NOT sample uniformly over queries—it
                samples proportional to query duration! A 10-second outlier query is 1,000× more likely to appear in a random
                stack-dump than a 10-ms query.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Introduction to Probability Models (11th ed., Ch. 7: Renewal Theory)',
              authors: 'S. M. Ross',
              venue: 'Academic Press',
              year: 2014,
              note: 'Length-biased sampling, residual life, and the Inspection Paradox.',
            },
          ],
        },
        {
          id: 'check-filtrations-inspection',
          title: 'Diagnostic Check: Filtrations, Martingales & Inspection Paradox',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Length-biased inspection turns headway variance C_v² directly into expected waiting time E[W] = (E[S]/2)(1 + C_v²).',
          visual: (
            <CheckQuestion
              scenario="A service health-check arrives as a Poisson stream (Exponential gaps with mean E[S] = 10 ms, so C_v² = 1). Meanwhile, a separate telemetry trace has deterministic 10 ms gaps (C_v² = 0), and a third has bimodal gaps (90% × 2 ms, 10% × 82 ms; E[S] = 10 ms)."
              prompt="If an external observer picks a uniformly random timestamp, what are the expected remaining waits E[W] until the next event across the three traces?"
              options={[
                {
                  id: 'a',
                  label: '5 ms for all three traces, because every trace averages E[S] = 10 ms',
                  detail: 'Uniform arrival always averages half the mean inter-arrival interval.',
                },
                {
                  id: 'b',
                  label: '5.0 ms (Deterministic), 10.0 ms (Poisson), and 33.8 ms (Bimodal)',
                  detail: 'Deterministic: 100/20 = 5.0 ms; Poisson (C_v²=1): 5·(1+1) = 10.0 ms; Bimodal: E[S²] = 0.9(4) + 0.1(6724) = 676 → 676/20 = 33.8 ms.',
                },
                {
                  id: 'c',
                  label: '10.0 ms (Deterministic), 5.0 ms (Poisson), and 82.0 ms (Bimodal)',
                  detail: 'Memorylessness cuts Poisson wait in half relative to deterministic arrivals.',
                },
                {
                  id: 'd',
                  label: '5.0 ms (Deterministic), 5.0 ms (Poisson), and 16.4 ms (Bimodal)',
                  detail: 'Poisson memorylessness cancels variance so it matches deterministic wait.',
                },
              ]}
              correctId="b"
              explanation="Apply E[W] = E[S²]/(2E[S]) = (E[S]/2)(1 + C_v²). Deterministic (C_v²=0): 5.0 ms. Poisson/Exponential (C_v²=1): 5·(1+1) = 10.0 ms (which also matches memorylessness!). Bimodal: E[S] = 0.9(2)+0.1(82) = 10 ms, E[S²] = 0.9(4)+0.1(6724) = 3.6 + 672.4 = 676 ms², so E[W] = 676 / 20 = 33.8 ms."
            />
          ),
          notes: (
            <>
              <p>
                Notice how <MathFormula tex="\mathbb{E}[W] = 33.8\text{ ms}" /> is nearly <strong>3.4×</strong> the full
                10 ms mean headway and <strong>6.8×</strong> the naive 5 ms guess—purely from 10% tail gaps!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'stopping-times-wald-renewal-pasta',
      number: '6.1.2',
      title: 'Stopping Times, Wald’s Identity, Renewal Theorems & PASTA',
      depth: 'mechanism',
      summary:
        'Distinguish causal stopping times from future-peeking oracle times, prove Wald’s First Identity, state the Elementary Renewal & Renewal Reward theorems, and prove PASTA.',
      prerequisites: ['Section 6.1.1 (Filtrations & Inspection Paradox)'],
      terms: [
        'Stopping Time (τ)',
        "Wald's Identity",
        'Elementary Renewal Theorem',
        'Renewal Reward Theorem',
        'PASTA (Poisson Arrivals See Time Averages)',
      ],
      slides: [
        {
          id: 'stopping-times-and-wald-identity',
          title: 'Causal Stopping Times τ & Proof of Wald’s Identity',
          subtitle: 'You may decide to stop at time t using only ℱ_t—never peeking ahead at X_{t+1}',
          tag: 'Mechanism · Stage 2',
          fragments: 2,
          takeaway:
            'A random time τ is a stopping time iff {τ ≤ t} ∈ ℱ_t for every t; for i.i.d. increments X_i with E[|X_1|] < ∞ and E[τ] < ∞, Wald’s Identity gives E[∑_{i=1}^τ X_i] = E[τ]·E[X_1].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Proof of Wald’s First Identity via Indicator Measurability"
                steps={[
                  {
                    label: 'Rewrite random sum as an infinite series',
                    tex: '\\sum_{i=1}^{\\tau} X_i = \\sum_{i=1}^{\\infty} X_i \\cdot \\mathbf{1}\\{\\tau \\ge i\\}',
                    note: 'The indicator 1{τ ≥ i} = 1 − 1{τ ≤ i − 1} equals 1 iff we have NOT stopped before step i.',
                  },
                  {
                    label: 'Use stopping-time causality (no peeking!)',
                    tex: '\\{\\tau \\ge i\\} = \\{\\tau \\le i-1\\}^c \\in \\mathcal{F}_{i-1} \\;\\implies\\; \\mathbf{1}\\{\\tau \\ge i\\} \\perp X_i',
                    note: 'Because stopping before i depends only on X₁,…,X_{i-1}, it is completely independent of future i.i.d. draw X_i!',
                  },
                  {
                    label: 'Swap expectation & sum (Fubini, since E[τ] < ∞)',
                    tex: '\\mathbb{E}\\!\\left[\\sum_{i=1}^{\\tau} X_i\\right] = \\sum_{i=1}^{\\infty} \\mathbb{E}[X_i]\\,\\mathbb{P}(\\tau \\ge i) = \\mathbb{E}[X_1]\\sum_{i=1}^{\\infty} \\mathbb{P}(\\tau \\ge i) = \\mathbb{E}[\\tau]\\,\\mathbb{E}[X_1]',
                    note: 'Tail-sum formula ∑_{i≥1} P(τ ≥ i) = E[τ] closes the proof in one line!',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Valid Stopping Times (<MathFormula tex="\{\tau \le t\} \in \mathcal{F}_t" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • First time retry latency <MathFormula tex="L_t &lt; 50\text{ ms}" /> or{' '}
                      <MathFormula tex="t = 5" />.<br />
                      • First hitting time <MathFormula tex="\tau = \inf\{t : M_t \ge A\text{ or } M_t \le 0\}" />.<br />
                      • Note: <MathFormula tex="X_1 + \dots + X_\tau" /> works for randomized retries when{' '}
                      <MathFormula tex="\tau" /> is geometric!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Non-Stopping Times (Oracle Peeking!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <em>"Stop one step BEFORE the first failure"</em> (<MathFormula tex="\tau_{\text{fail}} - 1" />):
                      requires seeing <MathFormula tex="X_{t+1}" />, so{' '}
                      <MathFormula tex="\{\tau \le t\} \notin \mathcal{F}_t" />!<br />
                      • <em>"Last peak of a random walk in [0, T]"</em>: violates causality and breaks Wald’s Identity!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the 3-step derivation above by noticing what the indicator variable{' '}
                <MathFormula tex="\mathbf{1}\{\tau \ge i\}" /> does: it equals <code>1</code> if we are still playing on
                step <MathFormula tex="i" />, and <code>0</code> if we already stopped earlier. Because a valid stopping
                time <MathFormula tex="\tau" /> cannot peek into the future, knowing whether we stopped before step{' '}
                <MathFormula tex="i" /> depends <em>only</em> on steps <MathFormula tex="1 \dots i-1" />—making it
                completely independent of the fresh draw <MathFormula tex="X_i" />!
              </p>
              <p>
                Quick small-number check: suppose each RPC retry fails independently with probability{' '}
                <MathFormula tex="p = 0.5" /> and takes mean latency <MathFormula tex="\mathbb{E}[X_1] = 20\text{ ms}" />.
                The attempt count <MathFormula tex="\tau \sim \text{Geom}(0.5)" /> is a valid stopping time (you know
                whether to stop the moment you see a response!) with mean{' '}
                <MathFormula tex="\mathbb{E}[\tau] = \frac{1}{1-0.5} = 2" /> attempts. Wald’s Identity immediately gives
                expected total latency <MathFormula tex="\mathbb{E}[\tau]\cdot\mathbb{E}[X_1] = 2 \times 20 = 40\text{ ms}" />—even
                though <MathFormula tex="\tau" /> itself is random and correlated with the retry outcomes!
              </p>
            </>
          ),
          references: [
            {
              label: 'Sequential Tests of Statistical Hypotheses',
              authors: 'A. Wald',
              venue: 'Annals of Mathematical Statistics, 16(2)',
              year: 1945,
              note: 'Original derivation of Wald’s fundamental identity for stopped random sums.',
            },
          ],
        },
        {
          id: 'renewal-theorems-and-pasta-proof',
          title: 'Elementary Renewal Theorem, Renewal Reward & Proving PASTA',
          subtitle: 'Why Poisson arrivals see exact time-average congestion while periodic batches induce severe observation bias',
          tag: 'Mechanism · Stage 3',
          fragments: 2,
          takeaway:
            'By Renewal Reward, long-run rate equals E[Reward]/E[Inter-arrival]; PASTA holds because Poisson increments N(t+h)−N(t) are independent of history ℱ_t.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PastaProofSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Elementary Renewal &amp; Renewal Reward Theorems
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="N(t) = \max\{n : \sum_{k=1}^n S_k \le t\}" /> count renewals with i.i.d. gaps{' '}
                      <MathFormula tex="S_k &gt; 0" />. The <strong>Elementary Renewal Theorem</strong> proves{' '}
                      <MathFormula tex="\lim_{t\to\infty}\frac{\mathbb{E}[N(t)]}{t} = \frac{1}{\mathbb{E}[S_1]}" />. With
                      cycle rewards <MathFormula tex="R_k" />,{' '}
                      <MathFormula tex="\lim_{t\to\infty}\frac{R(t)}{t} = \frac{\mathbb{E}[R_1]}{\mathbb{E}[S_1]}" /> a.s.!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Two-Line Proof of PASTA (Wolff 1982)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="A(t, t+h)" /> indicate a Poisson(<MathFormula tex="\lambda" />) arrival in{' '}
                      <MathFormula tex="[t, t+h)" />. Because Poisson increments are <em>independent</em> of{' '}
                      <MathFormula tex="\mathcal{F}_t" /> (Lack of Anticipation Assumption, LAA),{' '}
                      <MathFormula tex="\mathbb{P}(X(t)=k \mid A(t,t+h)) = \frac{\mathbb{P}(X(t)=k)\mathbb{P}(A)}{\mathbb{P}(A)} = \mathbb{P}(X(t)=k)" />
                      ! Taking <MathFormula tex="h\to 0" /> and time-averaging proves{' '}
                      <MathFormula tex="\pi^{\text{arr}}_k = \pi^{\text{time}}_k" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the <strong>PASTA diagram above</strong> side by side: a <em>renewal process</em> counts events{' '}
                <MathFormula tex="N(t)" /> separated by independent, identically distributed gaps{' '}
                <MathFormula tex="S_1, S_2, \dots &gt; 0" />, and if each cycle earns a reward <MathFormula tex="R_k" />,
                the long-run reward per unit time simply equals <MathFormula tex="\mathbb{E}[R_1]/\mathbb{E}[S_1]" />.
                Now ask: what queue depth does an arriving request observe? If arrivals are <strong>Poisson</strong>,
                their future increments are completely independent of the current system state (the{' '}
                <strong>Lack of Anticipation Assumption, LAA</strong>), so arriving customers take an unbiased random
                snapshot of the wall-clock timeline!
              </p>
              <p>
                Pause to appreciate <strong>Wolff’s PASTA theorem (1982)</strong>: it does <em>not</em> require the
                service system to be Markovian! Even for an arbitrary <MathFormula tex="M/G/1" /> or{' '}
                <MathFormula tex="M/G/c/K" /> queue with non-exponential service times, as long as arrivals form a
                Poisson process independent of future service randomness (LAA), the fraction of arriving customers finding
                the system in state <MathFormula tex="k" /> equals the long-run wall-clock fraction of time the system
                spends in state <MathFormula tex="k" />.
              </p>
              <Callout kind="production" title="Using Renewal Reward for Retry-Cost & Cache-Eviction Budgeting">
                Suppose a server processes requests for <MathFormula tex="U_k \sim \text{Exp}(\gamma)" /> uptime before a
                crash requiring <MathFormula tex="D_k" /> downtime (<MathFormula tex="\mathbb{E}[D]=5\text{ min}" />).
                Renewal Reward immediately gives steady-state availability{' '}
                <MathFormula tex="\frac{\mathbb{E}[U]}{\mathbb{E}[U]+\mathbb{E}[D]}" />—no Markov assumption on{' '}
                <MathFormula tex="D_k" /> needed!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Poisson Arrivals See Time Averages',
              authors: 'R. W. Wolff',
              venue: 'Operations Research, 30(2): 223–231',
              year: 1982,
              note: 'Proved PASTA under the Lack of Anticipation Assumption via martingale stochastic integration.',
            },
          ],
        },
        {
          id: 'check-wald-renewal-pasta',
          title: 'Diagnostic Check: Stopping Times, Wald’s Identity & PASTA',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'PASTA requires independent future increments (LAA), while Wald’s Identity requires stopping-time measurability and E[τ] < ∞.',
          visual: (
            <CheckQuestion
              scenario="A distributed storage team measures cluster queue depth Q(t) in two ways: (1) an automated Poisson probe firing at random exponential intervals (λ = 2/sec), and (2) a fixed-cadence monitor firing every 500 ms exactly alongside a 500 ms metrics-flush cron."
              prompt="Which statement about the two measurements and Wald’s Identity is mathematically correct?"
              options={[
                {
                  id: 'a',
                  label: 'Both probes recover the exact time-average queue depth π_k because both average 2 samples per second',
                  detail: 'Equal sampling rate guarantees equal observed queue-depth distributions.',
                },
                {
                  id: 'b',
                  label: 'Neither probe satisfies PASTA unless Q(t) itself is a pure M/M/1 Markov queue',
                  detail: 'PASTA requires exponential service times in addition to Poisson arrivals.',
                },
                {
                  id: 'c',
                  label: 'The Poisson probe satisfies PASTA (seeing exact time-average π_k regardless of service distribution), whereas the 500 ms probe violates LAA and sees biased cron-flush bursts',
                  detail: 'Poisson lack-of-anticipation guarantees arrival-average equals time-average for any service/state dynamics; synchronized periodic probes alias onto periodic spikes.',
                },
                {
                  id: 'd',
                  label: 'Wald’s Identity fails for Poisson probes because exponential inter-arrivals have memory',
                  detail: 'Wald’s Identity applies only to deterministic stopping times.',
                },
              ]}
              correctId="c"
              explanation="PASTA (Wolff 1982) holds for arbitrary system dynamics as long as the probing/arrival process is Poisson (independent future increments, LAA). Fixed 500 ms probes are deterministic and phase-locked with the 500 ms flush cron, severely biasing observed queue depth!"
            />
          ),
          notes: (
            <>
              <p>
                This is why modern observability agents (eBPF profilers, Prometheus jittered scrapers, and Chaos
                probes) add randomized exponential/uniform jitter to avoid lockstep aliasing with periodic jobs.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'doob-ost-ville-azuma-hoeffding',
      number: '6.1.3',
      title: 'Doob’s Optional Stopping Theorem, Ville’s Inequality & Azuma–Hoeffding',
      depth: 'internals',
      summary:
        'Master the three sufficient conditions of Doob’s Optional Stopping Theorem (OST), diagnose Gambler’s Ruin & unbounded stopping traps, and apply Ville’s Inequality and Azuma–Hoeffding.',
      prerequisites: ['Section 6.1.2 (Stopping Times & Wald’s Identity)'],
      terms: [
        "Doob's Optional Stopping Theorem (OST)",
        "Gambler's Ruin",
        "Ville's Maximal Inequality",
        'Azuma–Hoeffding Inequality',
      ],
      slides: [
        {
          id: 'doob-ost-and-gamblers-ruin',
          title: 'Doob’s Optional Stopping Theorem (OST) & Three Integrability Traps',
          subtitle: 'When does E[M_τ] = E[M_0] hold—and how does unbounded τ let a fair game appear to print money?',
          tag: 'Internals · Stage 3/4',
          fragments: 2,
          takeaway:
            'Doob’s OST guarantees E[M_τ] = E[M_0] if ANY of three conditions holds: (1) τ ≤ N bounded, (2) E[τ] < ∞ and bounded increments |M_{t+1}−M_t| ≤ c, or (3) uniformly bounded |M_{t∧τ}| ≤ C.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Exact Gambler’s Ruin & Expected Duration via Doob OST"
                steps={[
                  {
                    label: 'Symmetric walk S_t ∈ [0, N] starting at k',
                    tex: 'S_0 = k, \\quad S_{t+1} = S_t \\pm 1 \\text{ w.p. } \\tfrac{1}{2}, \\quad \\tau = \\inf\\{t : S_t \\in \\{0, N\\}\\}',
                    note: 'Because |S_{t∧τ}| ≤ N is uniformly bounded (Condition 3) and P(τ < ∞) = 1, OST applies cleanly!',
                  },
                  {
                    label: 'Apply OST to M_t = S_t for win probability p_k',
                    tex: 'k = \\mathbb{E}[S_0] = \\mathbb{E}[S_\\tau] = N\\cdot p_k + 0\\cdot(1-p_k) \\;\\implies\\; p_k = \\frac{k}{N}',
                    note: 'Zero recurrence equations needed—OST solves hitting probabilities in two lines!',
                  },
                  {
                    label: 'Apply OST to quadratic martingale Q_t = S_t² − t',
                    tex: '\\mathbb{E}[S_{t+1}^2 - (t+1) \\mid \\mathcal{F}_t] = (S_t^2 + 1) - (t+1) = Q_t \\;\\implies\\; k^2 = \\mathbb{E}[S_\\tau^2] - \\mathbb{E}[\\tau]',
                    note: 'Since E[S_τ²] = N²(k/N) = kN, we get E[τ] = kN − k² = k(N − k) immediately!',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      OST Valid Conditions (Need at Least One!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      1. <strong>Bounded horizon:</strong> <MathFormula tex="\tau \le T_{\max}" /> a.s.<br />
                      2. <strong>Bounded steps + finite mean time:</strong>{' '}
                      <MathFormula tex="|M_{t+1}-M_t|\le c" /> and <MathFormula tex="\mathbb{E}[\tau]&lt;\infty" />.<br />
                      3. <strong>Uniformly bounded stopped process:</strong>{' '}
                      <MathFormula tex="|M_{\min(t,\tau)}|\le C" /> and <MathFormula tex="\mathbb{P}(\tau&lt;\infty)=1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      OST Failure: Unbounded τ = inf&#123;t : S_t = +1&#125;
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In 1D symmetric random walk, <MathFormula tex="\mathbb{P}(\tau&lt;\infty)=1" /> so{' '}
                      <MathFormula tex="\mathbb{E}[S_\tau]=+1 \neq S_0 = 0" />! All three OST conditions fail: increments
                      are bounded (<MathFormula tex="\pm 1" />), yet <MathFormula tex="\mathbb{E}[\tau] = \infty" /> and
                      drawdowns go arbitrarily negative!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every "foolproof" Martingale betting scheme ("double your bet after every loss until you win $1")
                relies on the exact same OST failure! With infinite capital, <MathFormula tex="\tau" /> is almost surely
                finite yet <MathFormula tex="\mathbb{E}[\tau] = \infty" /> and required capital is unbounded. Under ANY
                real finite bankroll cap <MathFormula tex="B" />, condition (3) holds again, restoring{' '}
                <MathFormula tex="\mathbb{E}[M_\tau] = M_0" />: a tiny high-probability +$1 win is exactly offset by a
                rare catastrophic <MathFormula tex="-B" /> wipeout!
              </p>
            </>
          ),
          references: [
            {
              label: 'Stochastic Processes (Ch. 6: Martingales)',
              authors: 'S. M. Ross',
              venue: 'Wiley (2nd ed.)',
              year: 1996,
              note: 'Optional Stopping Theorem conditions, Gambler’s Ruin, and quadratic martingales.',
            },
          ],
        },
        {
          id: 'doubling-martingale-state-trace',
          title: 'Trace: Why Finite-Bankroll Doubling Collapses Back to Zero EV',
          subtitle: 'Step-by-step trace of the Martingale doubling strategy hitting a finite $15 bankroll limit',
          tag: 'Internals · State Trace',
          fragments: 0,
          takeaway:
            'Imposing a realistic bankroll or table cap makes the stopped process bounded, restoring Doob OST so rare −$15 wipeouts cancel every +$1 win.',
          visual: (
            <StateTrace
              title="Martingale Doubling Strategy Under Finite Bankroll B₀ = $15"
              columns={['Variable', 'Value', 'Transition']}
              steps={[
                {
                  label: 't = 0 (Start)',
                  summary: 'Initial bankroll $15, next bet $1. Stopped process is bounded in [0, $16], so OST holds.',
                  status: 'normal',
                  state: {
                    Bankroll_Mt: '$15',
                    Next_Bet: '$1',
                    Outcome: 'init',
                    OST_EV_Check: 'E[M_τ] = $15 (net 0)',
                  },
                },
                {
                  label: 't = 1 (Loss #1)',
                  summary: 'Coin lands Tails (−$1). Double bet to $2 to recover −$1 + $1 profit.',
                  status: 'normal',
                  state: {
                    Bankroll_Mt: '$14',
                    Next_Bet: '$2',
                    Outcome: 'Tails (−$1)',
                    OST_EV_Check: 'P(win $1) = 1/2',
                  },
                },
                {
                  label: 't = 2 (Loss #2)',
                  summary: 'Coin lands Tails (−$2). Double bet to $4; remaining bankroll is $12.',
                  status: 'normal',
                  state: {
                    Bankroll_Mt: '$12',
                    Next_Bet: '$4',
                    Outcome: 'Tails (−$2)',
                    OST_EV_Check: 'Cum loss = −$3',
                  },
                },
                {
                  label: 't = 3 (Loss #3)',
                  summary: 'Coin lands Tails (−$4). Double bet to $8; exactly $8 left in bankroll.',
                  status: 'normal',
                  state: {
                    Bankroll_Mt: '$8',
                    Next_Bet: '$8',
                    Outcome: 'Tails (−$4)',
                    OST_EV_Check: 'Cum loss = −$7',
                  },
                },
                {
                  label: 't = 4 (Ruin!)',
                  summary: '4th Tails in a row (prob 1/16) wipes out $8 → $0! Overall EV = (15/16)(+$1) + (1/16)(−$15) = $0.00.',
                  status: 'fault',
                  state: {
                    Bankroll_Mt: '$0 (RUIN)',
                    Next_Bet: '$0 (stopped)',
                    Outcome: 'Tails (−$8)',
                    OST_EV_Check: '15/16·(+1) − 1/16·(15) = 0',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly Doob’s OST explains "picking up pennies in front of a steamroller": 15 times out of 16
                the strategy stops at <MathFormula tex="+\$1" />, tricking naive backtests into reporting a 93.75% win
                rate—until the 1-in-16 streak deletes all 15 prior wins at once!
              </p>
            </>
          ),
        },
        {
          id: 'ville-and-azuma-hoeffding',
          title: 'Ville’s Maximal Inequality & Azuma–Hoeffding Martingale Concentration',
          subtitle: 'Extending Ch 4 Markov & Hoeffding bounds from single-shot i.i.d. sums to entire dependent trajectories',
          tag: 'Internals · Stage 4',
          fragments: 2,
          takeaway:
            'Ville’s inequality bounds the all-time maximum of any nonnegative supermartingale, while Azuma–Hoeffding yields exp(−ε² / (2∑c_t²)) concentration for bounded martingale differences.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <VilleAndAzumaSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      1. Proof Sketch of Ville’s Inequality
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Define stopping time <MathFormula tex="\tau = \inf\{t : M_t \ge \lambda\}" /> and capped time{' '}
                      <MathFormula tex="\tau_n = \min(\tau, n)" />. By bounded OST for supermartingales,{' '}
                      <MathFormula tex="\mathbb{E}[M_0] \ge \mathbb{E}[M_{\tau_n}] \ge \lambda \mathbb{P}(\max_{t\le n} M_t \ge \lambda)" />
                      . Letting <MathFormula tex="n\to\infty" /> proves{' '}
                      <MathFormula tex="\mathbb{P}(\sup_{t\ge 0} M_t \ge \lambda) \le \mathbb{E}[M_0]/\lambda" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Azuma–Hoeffding via Iterated MGF Peeling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="D_t = M_t - M_{t-1}" /> satisfy{' '}
                      <MathFormula tex="\mathbb{E}[D_t \mid \mathcal{F}_{t-1}] = 0" /> and{' '}
                      <MathFormula tex="|D_t| \le c_t" />. Applying Hoeffding’s lemma conditionally gives{' '}
                      <MathFormula tex="\mathbb{E}[e^{s D_t} \mid \mathcal{F}_{t-1}] \le e^{s^2 c_t^2 / 2}" />. Peeling
                      by the Tower Law from <MathFormula tex="n" /> down to <MathFormula tex="1" /> yields Ch 4’s
                      exponential Chernoff tail without independence!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels of the diagram above carefully. On the <strong>left (Panel A — Ville’s
                Inequality)</strong>, think of ordinary Markov’s inequality as checking a nonnegative score at{' '}
                <em>one fixed timestamp</em> <MathFormula tex="t" />. Ville upgrades that to check the{' '}
                <strong>all-time running maximum</strong> <MathFormula tex="\sup_{t \ge 0} M_t" /> of any nonnegative
                supermartingale (a process with non-positive drift, <MathFormula tex="\mathbb{E}[M_{t+1}\mid\mathcal{F}_t] \le M_t" />):
                starting at <MathFormula tex="M_0 = 1" />, the chance it <em>ever</em> crosses threshold{' '}
                <MathFormula tex="\lambda = 20" /> is at most <MathFormula tex="1/20 = 5\%" />—no matter how often you
                peek or when you stop!
              </p>
              <p>
                On the <strong>right (Panel B — Azuma–Hoeffding)</strong>, recall the classic Hoeffding inequality: for
                independent zero-mean steps bounded by <MathFormula tex="|X_t| \le c_t" />, the sum exceeds{' '}
                <MathFormula tex="\varepsilon" /> with probability at most{' '}
                <MathFormula tex="\exp(-\varepsilon^2 / (2\sum c_t^2))" />. <strong>Azuma–Hoeffding</strong> proves that
                the exact same exponential tail bound holds even when steps are <em>dependent</em>, as long as each step
                has zero conditional mean given past history (<MathFormula tex="\mathbb{E}[M_t - M_{t-1}\mid \mathcal{F}_{t-1}] = 0" />).
                Applying this to a Doob martingale <MathFormula tex="M_t = \mathbb{E}[f(X_1,\dots,X_n)\mid \mathcal{F}_t]" />{' '}
                immediately yields <strong>McDiarmid’s bounded-differences inequality</strong> for randomized algorithms,
                multi-armed bandits (UCB/EXP3), and online learning regret!
              </p>
            </>
          ),
          references: [
            {
              label: 'Concentration Inequalities: A Nonasymptotic Theory of Independence (Ch. 3 & Ch. 6)',
              authors: 'S. Boucheron, G. Lugosi & P. Massart',
              venue: 'Oxford University Press',
              year: 2013,
              note: 'Martingale difference peeling, Azuma–Hoeffding, and McDiarmid’s inequality.',
            },
          ],
        },
        {
          id: 'check-ost-ville-azuma',
          title: 'Diagnostic Check: Doob OST Failure & Azuma–Hoeffding',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.3',
          fragments: 0,
          takeaway:
            'Always verify bounded stopping time, bounded increments with E[τ] < ∞, or uniform boundedness before equating E[M_τ] = E[M_0].',
          visual: (
            <CheckQuestion
              scenario="A trading algorithm tracks cumulative PnL M_t = ∑_{i=1}^t D_i where each trade D_i has E[D_i | F_{i-1}] = 0 and |D_i| ≤ $100. The bot runs until a stopping rule τ stops it."
              prompt="Which statement about Doob’s Optional Stopping Theorem (OST) and Azuma–Hoeffding is true?"
              options={[
                {
                  id: 'a',
                  label: 'If τ = inf{t : M_t = +$100}, then E[τ] = ∞ and |M_{t∧τ}| is unbounded below, so Doob OST FAILS and E[M_τ] = +$100 ≠ 0; for a fixed n = 400 steps, Azuma–Hoeffding bounds P(M_400 ≥ $4,000) ≤ exp(−4000² / (2·400·100²)) = e⁻² ≈ 0.135',
                  detail: 'Unbounded hitting time violates all three OST hypotheses; at fixed n=400, 2∑c_t² = 2·400·10,000 = 8,000,000, giving −16,000,000/8,000,000 = −2.',
                },
                {
                  id: 'b',
                  label: 'Because |D_i| ≤ $100 is bounded, Doob OST guarantees E[M_τ] = 0 for EVERY stopping time τ regardless of E[τ]',
                  detail: 'Bounded increments alone suffice for OST without checking E[τ] < ∞.',
                },
                {
                  id: 'c',
                  label: 'Azuma–Hoeffding cannot be applied to M_400 unless D_1,…,D_400 are strictly i.i.d.',
                  detail: 'Any conditional dependence between D_t and past outcomes invalidates exp(−ε²/(2∑c_t²)).',
                },
                {
                  id: 'd',
                  label: 'Ville’s inequality guarantees P(sup_{t≥0} M_t ≥ +$100) ≤ 0.01 even when M_t can go negative',
                  detail: 'Nonnegativity of M_t is optional in Ville’s inequality.',
                },
              ]}
              correctId="a"
              explanation="(A) Correctly diagnoses why OST fails on τ = inf{t : M_t = +100} (neither τ nor |M_{t∧τ}| is bounded, and E[τ] = ∞), while confirming Azuma–Hoeffding applies to dependent martingale differences: exp(−4000² / (2·400·100²)) = exp(−16e6 / 8e6) = e⁻² ≈ 0.1353. Ville’s inequality strictly requires M_t ≥ 0!"
            />
          ),
          notes: (
            <>
              <p>
                Notice the two sharp guardrails: Doob OST needs integrability/boundedness on <MathFormula tex="\tau" />{' '}
                or <MathFormula tex="M_{t\wedge\tau}" />, and Ville’s inequality strictly requires{' '}
                <MathFormula tex="M_t \ge 0" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
