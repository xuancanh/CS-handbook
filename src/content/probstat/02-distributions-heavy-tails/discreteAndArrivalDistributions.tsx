import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function BinomialVsGeometricSvg() {
  const binomBars = [
    { k: '0', p: 0.328, h: 42 },
    { k: '1', p: 0.410, h: 52 },
    { k: '2', p: 0.205, h: 26 },
    { k: '3', p: 0.051, h: 7 },
    { k: '4', p: 0.006, h: 2 },
  ];
  const geomBars = [
    { k: '1', p: 0.200, h: 52 },
    { k: '2', p: 0.160, h: 42 },
    { k: '3', p: 0.128, h: 33 },
    { k: '4', p: 0.102, h: 27 },
    { k: '5', p: 0.082, h: 21 },
  ];

  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of fixed-horizon Binomial(n=5, p=0.2) probability mass function versus unbounded waiting-time Geometric(p=0.2) probability mass function"
    >
      {/* Left: Binomial(n=5, p=0.2) */}
      <rect x="14" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Binomial(n = 5, p = 0.2) — Fixed-Horizon Count
      </text>
      <text x="30" y="49" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Count K successes in n = 5 i.i.d. trials (p = 0.2)
      </text>

      <line x1="48" y1="138" x2="372" y2="138" stroke="var(--border-strong)" strokeWidth="1.4" />
      {binomBars.map((b, idx) => {
        const cx = 82 + idx * 62;
        return (
          <g key={`bin-${b.k}`}>
            <rect
              x={cx - 18}
              y={138 - b.h}
              width="36"
              height={b.h}
              rx="4"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="1.5"
            />
            <text x={cx} y={138 - b.h - 5} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
              {b.p.toFixed(2)}
            </text>
            <text x={cx} y="153" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              k={b.k}
            </text>
          </g>
        );
      })}

      <rect x="30" y="166" width="354" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="181" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Support: &#123;0,…,n&#125; · E[X]=np=1.0 · Var=np(1−p)=0.8
      </text>
      <text x="207" y="194" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Example: Packet errors across a 5-frame batch
      </text>

      {/* Right: Geometric(p=0.2) */}
      <rect x="420" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Geometric(p = 0.2) — Trials Until 1st Success
      </text>
      <text x="436" y="49" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Wait for 1st success: PMF (1−p)^(k−1)·p
      </text>

      <line x1="454" y1="138" x2="778" y2="138" stroke="var(--border-strong)" strokeWidth="1.4" />
      {geomBars.map((b, idx) => {
        const cx = 488 + idx * 62;
        return (
          <g key={`geo-${b.k}`}>
            <rect
              x={cx - 18}
              y={138 - b.h}
              width="36"
              height={b.h}
              rx="4"
              fill="var(--teal-soft)"
              stroke="var(--teal)"
              strokeWidth="1.5"
            />
            <text x={cx} y={138 - b.h - 5} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
              {b.p.toFixed(2)}
            </text>
            <text x={cx} y="153" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              k={b.k}
            </text>
          </g>
        );
      })}

      <rect x="436" y="166" width="354" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="613" y="181" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Support: &#123;1,2,…&#125; · E[T]=1/p=5.0 · Var=(1−p)/p²=20
      </text>
      <text x="613" y="194" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Example: Remote Procedure Call (RPC) retries until ACK
      </text>
    </svg>
  );
}

function PoissonLawOfRareEventsSvg() {
  const n10 = [
    { k: 0, p: 0.028, h: 16 },
    { k: 1, p: 0.121, h: 68 },
    { k: 2, p: 0.233, h: 130 },
    { k: 3, p: 0.267, h: 149 },
    { k: 4, p: 0.200, h: 112 },
    { k: 5, p: 0.103, h: 58 },
    { k: 6, p: 0.037, h: 21 },
  ];
  const pois = [
    { k: 0, p: 0.050, h: 28 },
    { k: 1, p: 0.149, h: 83 },
    { k: 2, p: 0.224, h: 125 },
    { k: 3, p: 0.224, h: 125 },
    { k: 4, p: 0.168, h: 94 },
    { k: 5, p: 0.101, h: 56 },
    { k: 6, p: 0.050, h: 28 },
  ];

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Convergence of Binomial(n, lambda/n) to Poisson(lambda=3) as n grows large and p shrinks with np fixed at 3"
    >
      <rect x="14" y="10" width="494" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Law of Rare Events: Binomial(n, λ/n) → Poisson(λ = 3.0)
      </text>
      <rect x="268" y="42" width="106" height="20" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="321" y="55" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Bin(10, 0.30)
      </text>
      <rect x="382" y="42" width="112" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="438" y="55" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Poisson(λ = 3)
      </text>

      <line x1="46" y1="184" x2="486" y2="184" stroke="var(--border-strong)" strokeWidth="1.4" />
      {pois.map((item, idx) => {
        const cx = 78 + idx * 62;
        const bin = n10[idx];
        const binH = bin.h * 0.72;
        const poiH = item.h * 0.72;
        return (
          <g key={`p-${item.k}`}>
            <rect
              x={cx - 18}
              y={184 - binH}
              width="16"
              height={binH}
              rx="3"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="1.3"
            />
            <rect
              x={cx + 2}
              y={184 - poiH}
              width="16"
              height={poiH}
              rx="3"
              fill="var(--ok-soft)"
              stroke="var(--ok)"
              strokeWidth="1.4"
            />
            <text x={cx} y="198" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              k={item.k}
            </text>
          </g>
        );
      })}

      {/* Right panel: Poisson Properties */}
      <rect x="524" y="10" width="282" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="540" y="33" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        Poisson(λ) Process Invariants
      </text>
      <rect x="540" y="48" width="250" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="665" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P(N = k) = e^(−λ) · λᵏ / k!
      </text>
      <text x="665" y="82" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Mean = λ  AND  Variance = λ
      </text>

      <rect x="540" y="102" width="250" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="665" y="120" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Superposition: Poi(λ₁) + Poi(λ₂)
      </text>
      <text x="665" y="136" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        = Poi(λ₁ + λ₂) (independent streams)
      </text>

      <rect x="540" y="156" width="250" height="42" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="665" y="173" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Thinning (Bernoulli p split):
      </text>
      <text x="665" y="189" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Poi(pλ) ⊥ Poi((1−p)λ) independently!
      </text>
    </svg>
  );
}

function ExponentialMemorylessSvg() {
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = (i / 40) * 5;
    const x = 60 + (t / 5) * 320;
    const y = 176 - Math.exp(-t) * 100;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Continuous-time Poisson arrival ticks separated by Exponential inter-arrival times and the memoryless survival curve"
    >
      {/* Left: Exponential Survival & Constant Hazard */}
      <rect x="14" y="10" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Exponential(λ = 1) Survival Curve P(T &gt; t)
      </text>
      <text x="30" y="49" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cumulative Distribution Function (CDF) F(t) = 1 − e^(−λt)
      </text>

      <line x1="60" y1="68" x2="60" y2="176" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="60" y1="176" x2="380" y2="176" stroke="var(--border-strong)" strokeWidth="1.4" />
      <path d={pts.join(' ')} fill="none" stroke="var(--accent)" strokeWidth="2.6" />

      {/* Highlight conditional tail from s=1.5 */}
      <line x1="156" y1="74" x2="156" y2="176" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="156" cy={176 - Math.exp(-1.5) * 100} r="4.5" fill="var(--warn)" />
      <rect x="174" y="84" width="202" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="275" y="102" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        P(T &gt; s + t | T &gt; s) = e^(−λt)
      </text>
      <text x="275" y="118" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Rescaling at s recovers exact e^(−λt)
      </text>

      <text x="220" y="196" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Hazard rate h(t) = f(t) / P(T &gt; t) = λ (constant, no aging!)
      </text>

      {/* Right: Poisson-Exponential Duality Timeline */}
      <rect x="420" y="10" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Poisson–Exponential Duality on Timeline [0, t]
      </text>
      <text x="436" y="49" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Count N(t) ~ Poisson(λt) ⟺ Gaps T₁, T₂, … ~ Exp(λ) i.i.d.
      </text>

      {/* Timeline axis */}
      <line x1="448" y1="112" x2="778" y2="112" stroke="var(--border-strong)" strokeWidth="2" />
      {[448, 512, 608, 662, 742].map((ax, idx) => (
        <g key={`tick-${ax}`}>
          <line x1={ax} y1="96" x2={ax} y2="128" stroke={idx === 0 ? 'var(--text)' : 'var(--ok)'} strokeWidth="2.2" />
          <text x={ax} y="144" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {idx === 0 ? 't=0' : `A${idx}`}
          </text>
        </g>
      ))}
      <text x="480" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">T₁</text>
      <text x="560" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">T₂</text>
      <text x="635" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">T₃</text>
      <text x="702" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">T₄</text>

      <rect x="436" y="158" width="354" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="174" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        &#123;N(t) = 0&#125; ⟺ &#123;T₁ &gt; t&#125;  ⇒  P(T₁ &gt; t) = e^(−λt)
      </text>
      <text x="613" y="189" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Mean gap E[T] = 1/λ · Minimum of k Exp(λᵢ) races is Exp(∑λᵢ)
      </text>
    </svg>
  );
}

function GaussianAndCltSvg() {
  const bellPts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const z = -3.4 + (i / 60) * 6.8;
    const x = 207 + z * 48;
    const pdf = Math.exp(-0.5 * z * z);
    const y = 166 - pdf * 98;
    bellPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gaussian Normal density with 68-95-99.7 sigma bands on left and Central Limit Theorem sample mean convergence on right"
    >
      {/* Left: Gaussian 68-95-99.7 */}
      <rect x="14" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Gaussian N(μ, σ²) &amp; z-Score Bands
      </text>
      <text x="30" y="48" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        PDF ∝ exp(−z²/2), where z = (x − μ) / σ
      </text>

      <rect x="159" y="66" width="96" height="100" fill="var(--accent-soft)" opacity="0.65" />
      <line x1="207" y1="64" x2="207" y2="166" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="3 3" />
      <line x1="40" y1="166" x2="374" y2="166" stroke="var(--border-strong)" strokeWidth="1.4" />
      <path d={bellPts.join(' ')} fill="none" stroke="var(--accent)" strokeWidth="2.6" />

      <text x="207" y="180" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        −3σ      −2σ      −1σ       μ       +1σ      +2σ      +3σ
      </text>
      <rect x="30" y="187" width="354" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="199" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ±1σ: 68.3% · ±2σ: 95.4% · ±3σ: 99.7% · &gt;6σ: 9.9×10⁻¹⁰
      </text>

      {/* Right: CLT Convergence of Sample Mean */}
      <rect x="420" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Central Limit Theorem (CLT): X̄ₙ → N(μ, σ²/n)
      </text>
      <text x="436" y="48" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Requires i.i.d. draws with FINITE variance σ² &lt; ∞!
      </text>

      {[
        { label: 'n = 1 (skewed)', width: 150, h: 24, color: 'var(--warn)', fill: 'var(--warn-soft)', y: 68 },
        { label: 'n = 4 (narrowing)', width: 88, h: 32, color: 'var(--teal)', fill: 'var(--teal-soft)', y: 102 },
        { label: 'n = 30 (Gaussian σ/√n)', width: 38, h: 42, color: 'var(--ok)', fill: 'var(--ok-soft)', y: 144 },
      ].map((row) => (
        <g key={row.label}>
          <text x="436" y={row.y + 16} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={row.color}>
            {row.label}
          </text>
          <rect
            x={692 - row.width / 2}
            y={row.y}
            width={row.width}
            height={row.h}
            rx="6"
            fill={row.fill}
            stroke={row.color}
            strokeWidth="1.6"
          />
          <line x1="692" y1={row.y - 2} x2="692" y2={row.y + row.h + 2} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="2 2" />
        </g>
      ))}
      <text x="692" y="201" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Centered at μ; width shrinks as σ / √n
      </text>
    </svg>
  );
}

export const discreteAndArrivalDistributionsTopic: Topic = {
  id: 'discrete-and-arrival-distributions',
  number: '3.1',
  title: 'Discrete Trials, Poisson Arrivals & Gaussian Limits',
  summary:
    'Build from fixed-horizon Binomial counts and Geometric retry waits to the Poisson Law of Rare Events, Exponential memorylessness, and the Gaussian Central Limit Theorem (CLT).',
  status: 'ready',
  sections: [
    {
      id: 'binomial-and-geometric-trials',
      number: '3.1.1',
      title: 'Bernoulli, Binomial & Geometric Retry Distributions',
      depth: 'concept',
      summary:
        'Model fixed-size failure counts with Binomial(n, p) and unbounded retry counts until first success with Geometric(p), proving expectations and memorylessness.',
      terms: [
        'Bernoulli Trial',
        'Binomial Distribution',
        'Geometric Distribution',
        'Probability Mass Function (PMF)',
      ],
      slides: [
        {
          id: 'binomial-vs-geometric-foundations',
          title: 'Counting Successes vs. Waiting for Success: Binomial & Geometric',
          subtitle:
            'Two discrete distributions built from independent and identically distributed (i.i.d.) Bernoulli(p) coins',
          tag: 'Concept · Discrete Foundations',
          fragments: 2,
          takeaway:
            'Binomial(n, p) fixes the trial budget n and counts successes; Geometric(p) fixes the goal (1st success) and counts trials, yielding a memoryless tail (1−p)^k.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BinomialVsGeometricSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Binomial(n, p): Fixed Horizon
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Sum <MathFormula tex="X = \sum_{i=1}^n I_i" /> of <MathFormula tex="n" /> independent{' '}
                      <MathFormula tex="\operatorname{Bernoulli}(p)" /> indicators. Its Probability Mass Function (PMF)
                      is <MathFormula tex="\mathbb{P}(X=k) = \binom{n}{k} p^k (1-p)^{n-k}" /> for{' '}
                      <MathFormula tex="k \in \{0,\dots,n\}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Geometric(p): Waiting Time &amp; Tail
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Count <MathFormula tex="T" /> trials until the first success: <MathFormula tex="\mathbb{P}(T=k) = (1-p)^{k-1} p" />.
                      Its survival tail is <MathFormula tex="\mathbb{P}(T &gt; k) = (1-p)^k" />, and mean wait is{' '}
                      <MathFormula tex="\mathbb{E}[T] = 1/p" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels above to anchor both discrete coin-based distributions visually:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Binomial):</strong> Fixes the trial budget at <MathFormula tex="n = 5" /> frames.
                  Because <MathFormula tex="p = 0.2" />, the single most likely outcome is <MathFormula tex="k = 1" />{' '}
                  error (<MathFormula tex="\approx 0.41" />), and the mean is <MathFormula tex="np = 1.0" />.
                </li>
                <li>
                  <strong>Panel B (Geometric):</strong> Keeps flipping until the <em>first</em> success. The tallest
                  bar is always <MathFormula tex="k = 1" /> (<MathFormula tex="p = 0.20" />), and each extra retry
                  shrinks by factor <MathFormula tex="(1 - p) = 0.80" />—creating an unbounded memoryless tail with
                  mean <MathFormula tex="1/p = 5.0" />.
                </li>
              </ul>
              <p>
                Every discrete arrival or retry model begins with a single{' '}
                <strong>independent and identically distributed (i.i.d.)</strong> Bernoulli(<MathFormula tex="p" />) trial
                (1 with probability <MathFormula tex="p" />, 0 with probability <MathFormula tex="1-p" />).
                Here <MathFormula tex="T \ge 1" /> counts total attempts including the success (mean <MathFormula tex="1/p" />).
              </p>
            </>
          ),
          terms: ['Bernoulli Trial', 'Binomial Distribution', 'Geometric Distribution', 'Probability Mass Function (PMF)'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed., Chapter 3: Random Variables)',
              authors: 'Blitzstein, J. K., & Hwang, J.',
              venue: 'CRC Press / Harvard University',
              year: 2019,
            },
            {
              label: 'A First Course in Probability (10th ed., Chapter 4: Discrete Random Variables)',
              authors: 'Ross, S. M.',
              venue: 'Pearson',
              year: 2019,
            },
          ],
        },
        {
          id: 'binomial-geometric-derivation',
          title: 'Derivation: Indicator Variance & Discrete Memorylessness',
          subtitle: 'Why Binomial variance adds cleanly while Geometric trials forget past failures',
          tag: 'Mechanism · Proof',
          fragments: 0,
          takeaway:
            'Linearity of expectation plus i.i.d. independence gives Binomial mean np and variance np(1−p); Geometric survival (1−p)^(m+k) factors cleanly to yield discrete memorylessness.',
          visual: (
            <Derivation
              title="Binomial Moments via Indicators & Geometric Memorylessness"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Single Bernoulli(p) Indicator Moments',
                  tex: 'I_i \\in \\{0,1\\},\\quad \\mathbb{E}[I_i] = p,\\quad \\operatorname{Var}(I_i) = \\mathbb{E}[I_i^2] - \\mathbb{E}[I_i]^2 = p - p^2 = p(1-p)',
                  note: 'Since I_i² = I_i for 0/1 variables, computing the second moment takes zero extra algebra.',
                },
                {
                  label: 'Sum n Independent Indicators for Binomial(n, p)',
                  tex: '\\mathbb{E}[X] = \\sum_{i=1}^n \\mathbb{E}[I_i] = np,\\qquad \\operatorname{Var}(X) = \\sum_{i=1}^n \\operatorname{Var}(I_i) = np(1-p)',
                  note: 'Expectation always adds; variance adds here ONLY because the n Bernoulli indicators are independent (zero covariance).',
                },
                {
                  label: 'Geometric Survival Function',
                  tex: '\\mathbb{P}(T &gt; k) = \\mathbb{P}(\\text{first } k \\text{ trials all fail}) = (1-p)^k',
                  note: 'No infinite series summation needed: failing more than k trials just means trials 1 through k failed.',
                },
                {
                  label: 'Discrete Memoryless Property',
                  tex: '\\mathbb{P}(T &gt; m + k \\mid T &gt; m) = \\frac{\\mathbb{P}(T &gt; m+k)}{\\mathbb{P}(T &gt; m)} = \\frac{(1-p)^{m+k}}{(1-p)^m} = (1-p)^k = \\mathbb{P}(T &gt; k)',
                  note: 'After m failed attempts, the conditional distribution of remaining attempts is identical to starting fresh—Geometric is the ONLY memoryless discrete distribution.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the power of <strong>indicator decomposition</strong>: instead of differentiating{' '}
                <MathFormula tex="\sum k \binom{n}{k} p^k (1-p)^{n-k}" />, writing{' '}
                <MathFormula tex="X = I_1 + \dots + I_n" /> immediately proves <MathFormula tex="\mathbb{E}[X]=np" /> and{' '}
                <MathFormula tex="\operatorname{Var}(X)=np(1-p)" />.
              </p>
              <Callout kind="pitfall" title="Gambler’s Fallacy vs. Heavy-Tailed Correlated Failures">
                Under true i.i.d. retries, failing 5 times does <em>not</em> make attempt 6 "due" to succeed (memorylessness).
                Conversely, in real distributed systems, retry failures are often <strong>positively correlated</strong>{' '}
                (the downstream server is dead or overloaded), so consecutive failures indicate <MathFormula tex="p" />{' '}
                dropped — motivating exponential backoff + circuit breakers rather than blind constant-rate retries!
              </Callout>
            </>
          ),
          terms: ['Binomial Distribution', 'Geometric Distribution', 'Memoryless Property'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed., Chapters 4 & 5)',
              authors: 'Blitzstein, J. K., & Hwang, J.',
              venue: 'CRC Press',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-binomial-geometric',
          title: 'Diagnostic Check: Binomial Quorum Failures vs. Geometric Retries',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'Independent retry counts follow Geometric(p) with memoryless conditional remaining attempts 1/p, while fixed-batch counts follow Binomial(n, p).',
          visual: (
            <CheckQuestion
              scenario="A Remote Procedure Call (RPC) succeeds independently on each attempt with probability p = 0.25 (fails with probability 0.75). A client has already suffered 4 consecutive failed attempts."
              prompt="Assuming true i.i.d. attempts, what is the expected TOTAL number of attempts including the 4 already spent, and what models the count of successes if instead we fire exactly 8 hedged probes simultaneously?"
              options={[
                {
                  id: 'a',
                  label: 'Expected total = 4 (since 1/p = 4 already elapsed); 8 parallel probes follow Geometric(0.25)',
                  detail: 'Once 4 attempts fail, the next attempt is guaranteed to succeed.',
                },
                {
                  id: 'b',
                  label: 'Expected total = 4 + 3 = 7 (past failures reduce remaining wait); 8 probes follow Poisson(2)',
                  detail: 'The client already paid down most of the waiting time.',
                },
                {
                  id: 'c',
                  label: 'Expected total = 4 + 1/0.25 = 8 attempts (memoryless remaining mean is still 4); 8 parallel probes follow Binomial(8, 0.25)',
                  detail: 'Conditioned on T > 4, remaining attempts T − 4 ~ Geometric(0.25) with mean 1/p = 4.',
                },
                {
                  id: 'd',
                  label: 'Expected total = 1/0.75 = 1.33 more attempts; 8 probes follow Binomial(8, 0.75)',
                  detail: 'Failure probability determines the expected retry count.',
                },
              ]}
              correctId="c"
              explanation="By Geometric memorylessness, conditioned on 4 failures (T > 4), the remaining attempts still follow Geometric(p = 0.25) with expected remaining count 1/0.25 = 4, making the expected total 4 + 4 = 8. Meanwhile, counting successes across a fixed budget of n = 8 simultaneous independent probes is Binomial(8, 0.25)."
            />
          ),
          notes: (
            <p>
              Separating fixed-horizon counting (<strong>Binomial</strong>) from waiting-until-success (
              <strong>Geometric</strong>) is foundational for capacity planning: hedged parallel requests have a fixed
              fan-out <MathFormula tex="n" />, whereas sequential retries wait for the first non-error response.
            </p>
          ),
        },
      ],
    },
    {
      id: 'poisson-and-exponential-processes',
      number: '3.1.2',
      title: 'Poisson Arrivals & Exponential Memorylessness',
      depth: 'mechanism',
      summary:
        'Derive the Poisson Law of Rare Events as np → λ, inspect Superposition and Thinning, and connect discrete Poisson counts to continuous Exponential inter-arrival gaps.',
      prerequisites: ['Section 3.1.1 (Binomial & Geometric Trials)'],
      terms: [
        'Poisson Distribution',
        'Poisson Process',
        'Exponential Distribution',
        'Memoryless Property',
        'Poisson Thinning',
      ],
      slides: [
        {
          id: 'poisson-law-of-rare-events',
          title: 'Poisson(λ): The Law of Rare Independent Arrivals',
          subtitle: 'What happens to Binomial(n, p) when n → ∞ and p → 0 with fixed rate λ = np',
          tag: 'Mechanism · Arrival Counts',
          fragments: 2,
          takeaway:
            'Poisson(λ) models the count of rare independent events per window with E[N] = Var(N) = λ, and stays closed under both Superposition (adding streams) and Thinning (random filtering).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PoissonLawOfRareEventsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Exact Rare-Event Limit (<MathFormula tex="\lambda = np" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Slice a 1-second window into <MathFormula tex="n \to \infty" /> microsecond slots, each seeing at most
                      1 request with probability <MathFormula tex="p = \lambda / n" />. Then{' '}
                      <MathFormula tex="\binom{n}{k}(\lambda/n)^k(1-\lambda/n)^{n-k} \to e^{-\lambda}\lambda^k / k!" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Superposition &amp; Independent Thinning
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Merging independent <MathFormula tex="\operatorname{Poisson}(\lambda_1)" /> and{' '}
                      <MathFormula tex="\operatorname{Poisson}(\lambda_2)" /> streams yields{' '}
                      <MathFormula tex="\operatorname{Poisson}(\lambda_1+\lambda_2)" />. Routing each arrival with
                      probability <MathFormula tex="p" /> splits it into <strong>independent</strong>{' '}
                      <MathFormula tex="\operatorname{Poisson}(p\lambda)" /> and{' '}
                      <MathFormula tex="\operatorname{Poisson}((1-p)\lambda)" /> streams!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice two diagnostic signatures of a true <strong>Poisson arrival stream</strong> in production telemetry:
              </p>
              <ul>
                <li>
                  <strong>Equidispersion (<MathFormula tex="\operatorname{Var}(N) = \mathbb{E}[N] = \lambda" />):</strong>{' '}
                  Because <MathFormula tex="np(1-p) \to \lambda \cdot 1 = \lambda" />, variance equals mean. If your observed
                  request count per 100 ms bucket has <MathFormula tex="\operatorname{Var}(N) \gg \mathbb{E}[N]" />{' '}
                  (<em>overdispersion</em>), arrivals are bursty/correlated rather than pure Poisson!
                </li>
                <li>
                  <strong>Thinning Surprise:</strong> If a total Poisson(<MathFormula tex="\lambda" />) stream enters a CDN
                  with independent cache miss probability <MathFormula tex="p" />, the origin-miss stream is{' '}
                  <MathFormula tex="\operatorname{Poisson}(p\lambda)" /> and is <em>statistically independent</em> of the
                  cache-hit count <MathFormula tex="\operatorname{Poisson}((1-p)\lambda)" /> (unlike a fixed-total Binomial
                  split!).
                </li>
              </ul>
            </>
          ),
          terms: ['Poisson Distribution', 'Poisson Thinning'],
          references: [
            {
              label: 'Introduction to Probability Models (11th ed., Chapter 5: The Exponential Distribution and the Poisson Process)',
              authors: 'Ross, S. M.',
              venue: 'Academic Press',
              year: 2014,
            },
            {
              label: 'Probability and Computing: Randomization and Probabilistic Techniques (2nd ed., Chapter 5)',
              authors: 'Mitzenmacher, M., & Upfal, E.',
              venue: 'Cambridge University Press',
              year: 2017,
            },
          ],
        },
        {
          id: 'exponential-memorylessness-duality',
          title: 'Exponential Inter-Arrivals & Continuous Memorylessness',
          subtitle: 'The continuous-time twin of Geometric(p) and the arrival clock of every M/M/1 queue',
          tag: 'Mechanism · Continuous Time',
          fragments: 2,
          takeaway:
            'A rate-λ Poisson process has i.i.d. Exponential(λ) inter-arrival gaps with constant hazard λ; Exponential is the unique continuous memoryless distribution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ExponentialMemorylessSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Poisson–Exponential Duality
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Wait time <MathFormula tex="T_1" /> until the first Poisson(<MathFormula tex="\lambda" />) arrival
                      satisfies <MathFormula tex="\mathbb{P}(T_1 &gt; t) = \mathbb{P}(N(t) = 0) = e^{-\lambda t}" />,
                      which defines <MathFormula tex="T_1 \sim \operatorname{Exp}(\lambda)" /> with PDF{' '}
                      <MathFormula tex="\lambda e^{-\lambda t}" />, <MathFormula tex="\mathbb{E}[T_1] = 1/\lambda" />, and{' '}
                      <MathFormula tex="\operatorname{Var}(T_1) = 1/\lambda^2" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Competing Exponential Clocks (Race)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="T_A \sim \operatorname{Exp}(\lambda_A)" /> and{' '}
                      <MathFormula tex="T_B \sim \operatorname{Exp}(\lambda_B)" /> run independently in parallel,{' '}
                      <MathFormula tex="\min(T_A, T_B) \sim \operatorname{Exp}(\lambda_A + \lambda_B)" /> and{' '}
                      <MathFormula tex="\mathbb{P}(T_A &lt; T_B) = \frac{\lambda_A}{\lambda_A + \lambda_B}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>competing Exponential clocks</strong> make Markov chains and queueing networks (Chapter 5)
                mathematically tractable:
              </p>
              <ul>
                <li>
                  If <MathFormula tex="k" /> independent jobs or failures run simultaneously with rates{' '}
                  <MathFormula tex="\lambda_1, \dots, \lambda_k" />, the next event occurs after an{' '}
                  <MathFormula tex="\operatorname{Exp}(\sum \lambda_i)" /> delay, and by memorylessness every unfinished
                  clock restarts cleanly with zero stored age!
                </li>
                <li>
                  <strong>Real-World Caution:</strong> Hardware wear-out and network TCP timeouts are usually <em>not</em>{' '}
                  memoryless (either increasing hazard for wear-out or decreasing hazard for heavy-tailed tasks, where a task
                  that has already run 10 seconds is likely to run much longer!).
                </li>
              </ul>
            </>
          ),
          terms: ['Poisson Process', 'Exponential Distribution', 'Memoryless Property'],
          references: [
            {
              label: 'Performance Modeling and Design of Computer Systems (Chapter 11: Exponential & Poisson)',
              authors: 'Harchol-Balter, M.',
              venue: 'Cambridge University Press',
              year: 2013,
            },
            {
              label: 'Introduction to Probability Models (11th ed., Chapter 5)',
              authors: 'Ross, S. M.',
              venue: 'Academic Press',
              year: 2014,
            },
          ],
        },
        {
          id: 'poisson-thinning-codewalkthrough',
          title: 'Code Walkthrough: Simulating a Poisson Process & Thinning',
          subtitle: 'Generating exact continuous-time arrivals via inverse-transform Exponential sampling',
          tag: 'Mechanism · Discrete-Event Sim',
          fragments: 0,
          takeaway:
            'Drawing inter-arrival gaps as −ln(U)/λ produces an exact rate-λ Poisson process, and coin-flipping each arrival splits it into independent cache-hit and origin-miss Poisson streams.',
          visual: (
            <CodeWalkthrough
              title="Exact Poisson Process Generator & Cache-Miss Thinning"
              filename="poisson_thinning.py"
              language="python"
              code={`import math, random

def simulate_poisson_thinning(rate_lam: float, miss_prob: float, horizon_s: float, rng: random.Random):
    t = 0.0
    hits, misses = [], []
    while True:
        u = max(1e-12, 1.0 - rng.random())     # Avoid log(0)
        dt = -math.log(u) / rate_lam           # Inverse CDF of Exp(rate_lam)
        t += dt
        if t > horizon_s:
            break
        if rng.random() < miss_prob:           # Independent Bernoulli thinning
            misses.append(t)                   # Marginally Poisson(miss_prob * rate_lam)
        else:
            hits.append(t)                     # Marginally Poisson((1 - miss_prob) * rate_lam)
    return hits, misses`}
              steps={[
                {
                  title: '1. Inverse-CDF Sampling for Exp(λ)',
                  lines: [6, 7],
                  tag: 'Inverse Transform',
                  explanation:
                    'Since F(t) = 1 − exp(−λt) = 1 − u, solving for t gives t = −ln(u)/λ. Clamping away from 0 prevents ValueError on math.log(0).',
                },
                {
                  title: '2. Advance Continuous Clock Until Horizon',
                  lines: [8, 9, 10],
                  tag: 'Poisson–Exp Duality',
                  explanation:
                    'Summing i.i.d. Exp(λ) gaps on [0, horizon_s] yields a total arrival count N(T) ~ Poisson(λ · horizon_s) without discretizing time into tiny bins!',
                },
                {
                  title: '3. Bernoulli Thinning Into Independent Substreams',
                  lines: [11, 12, 13, 14, 15],
                  tag: 'Thinning Theorem',
                  explanation:
                    'Each arrival independently routes to misses (prob p) or hits (prob 1−p). Remarkably, len(misses) ~ Poisson(pλT) and len(hits) ~ Poisson((1−p)λT) are statistically independent!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This exact loop is the heart of discrete-event queueing simulators (Chapter 5). Notice we never slice{' '}
                <code>horizon_s</code> into fixed <MathFormula tex="\Delta t" /> buckets—inverse-transform{' '}
                <MathFormula tex="\operatorname{Exp}(\lambda)" /> jumps directly from event to event with zero
                discretization bias.
              </p>
              <p>
                Trace the first two steps by hand with <MathFormula tex="\lambda = 2" /> req/s and uniform draws{' '}
                <MathFormula tex="U = 0.5, 0.75" />: inter-arrival times are{' '}
                <MathFormula tex="-\ln(0.5)/2 \approx 0.347" /> s and <MathFormula tex="-\ln(0.25)/2 \approx 0.693" /> s,
                putting arrivals at <MathFormula tex="t = 0.347" /> s and <MathFormula tex="1.040" /> s!
              </p>
            </>
          ),
          terms: ['Poisson Process', 'Poisson Thinning', 'Exponential Distribution'],
          references: [
            {
              label: 'Introduction to Probability Models (11th ed., Section 5.3–5.4)',
              authors: 'Ross, S. M.',
              venue: 'Academic Press',
              year: 2014,
            },
          ],
        },
        {
          id: 'check-exponential-memoryless',
          title: 'Diagnostic Check: Exponential Memorylessness & Competing Clocks',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'Independent Exponential clocks sum their rates in competition (min ~ Exp(∑λᵢ)), and elapsed waiting time never shrinks the expected remaining Exponential wait.',
          visual: (
            <CheckQuestion
              scenario="A load balancer races two independent replica requests whose completion times follow T_A ~ Exp(λ_A = 0.05 ms⁻¹) (mean 20 ms) and T_B ~ Exp(λ_B = 0.15 ms⁻¹) (mean 6.67 ms). Neither has finished yet after 10 ms."
              prompt="Conditioned on both replicas still running at t = 10 ms, what is the distribution of the remaining time until the FIRST replica finishes, and which replica wins?"
              options={[
                {
                  id: 'a',
                  label: 'Remaining time is still Exp(0.20 ms⁻¹) with mean 5 ms; replica B wins with probability 0.15 / 0.20 = 0.75',
                  detail: 'Memorylessness resets both clocks at t = 10 ms, and min(T_A, T_B) ~ Exp(λ_A + λ_B).',
                },
                {
                  id: 'b',
                  label: 'Remaining mean is 5 ms − 10 ms (immediate completion); replica B wins with probability 0.50',
                  detail: 'Past elapsed time subtracts directly from expected completion time.',
                },
                {
                  id: 'c',
                  label: 'Remaining time is Exp(0.05 ms⁻¹) governed by the slower replica A; B wins with probability 0.25',
                  detail: 'The slowest component determines the minimum.',
                },
                {
                  id: 'd',
                  label: 'Remaining time is Poisson(0.20); neither replica can finish before 20 ms',
                  detail: 'Poisson governs continuous waiting times.',
                },
              ]}
              correctId="a"
              explanation="By Exponential memorylessness, elapsed time 10 ms does not change the conditional distribution of remaining time for either replica. The race min(T_A, T_B) follows Exp(λ_A + λ_B) = Exp(0.20 ms⁻¹) with expected remaining wait 1/0.20 = 5 ms, and P(T_B < T_A) = λ_B / (λ_A + λ_B) = 0.15 / 0.20 = 0.75."
            />
          ),
          notes: (
            <p>
              Hedging requests works even better in heavy-tailed systems than in Exponential systems, yet the Exponential
              competing-clocks calculation gives the baseline intuition for hedged latency reduction.
            </p>
          ),
        },
      ],
    },
    {
      id: 'gaussian-and-central-limit-theorem',
      number: '3.1.3',
      title: 'Gaussian Distribution & The Central Limit Theorem (CLT)',
      depth: 'mechanism',
      summary:
        'Understand Normal standardization, super-exponential tail decay exp(−z²/2), why independent finite-variance sums converge to a Gaussian under the Central Limit Theorem (CLT), and when CLT fails.',
      prerequisites: ['Section 3.1.2 (Poisson & Exponential)'],
      terms: [
        'Gaussian (Normal) Distribution',
        'z-Score Standardization',
        'Central Limit Theorem (CLT)',
      ],
      slides: [
        {
          id: 'gaussian-standardization-and-tails',
          title: 'The Gaussian (Normal) Distribution & Super-Exponential Tails',
          subtitle: 'Affine closure, z-score standardization, and why 6σ outliers practically never occur',
          tag: 'Mechanism · Light-Tail Benchmark',
          fragments: 2,
          takeaway:
            'Every Normal N(μ, σ²) rescales via z = (x − μ)/σ to N(0, 1), whose exp(−z²/2) density makes extreme deviations (> 5σ) astronomically rare.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <GaussianAndCltSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Affine Closure &amp; Standardization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="X \sim \mathcal{N}(\mu, \sigma^2)" />, then{' '}
                      <MathFormula tex="Z = (X - \mu)/\sigma \sim \mathcal{N}(0, 1)" /> with PDF{' '}
                      <MathFormula tex="\phi(z) = \frac{1}{\sqrt{2\pi}} e^{-z^2/2}" />. Independent Gaussians stay
                      Gaussian under addition: <MathFormula tex="\mathcal{N}(\mu_1, \sigma_1^2) + \mathcal{N}(\mu_2, \sigma_2^2) = \mathcal{N}(\mu_1+\mu_2, \sigma_1^2+\sigma_2^2)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Gaussian Intuition Fails on Tail Alerts
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="\mathcal{N}(0,1)" />, <MathFormula tex="\mathbb{P}(Z &gt; 3) \approx 1.35 \times 10^{-3}" />,{' '}
                      <MathFormula tex="\mathbb{P}(Z &gt; 5) \approx 2.9 \times 10^{-7}" />, and{' '}
                      <MathFormula tex="\mathbb{P}(Z &gt; 6) \approx 9.9 \times 10^{-10}" />. If your service logs "10σ"
                      latency spikes weekly, your workload is <strong>not</strong> Gaussian!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the trap of using sample mean + <MathFormula tex="3\sigma" /> alerting thresholds indiscriminately:
              </p>
              <ul>
                <li>
                  For additive thermal noise or manufacturing tolerances, <MathFormula tex="\mu + 3\sigma" /> captures
                  99.87% of observations (one-sided).
                </li>
                <li>
                  For multiplicative processes (file sizes, GC pause cascades, network queue buildups), tails decay as
                  power laws or Log-Normals — making <MathFormula tex="\mu + 3\sigma" /> wildly miscalibrated!
                </li>
              </ul>
            </>
          ),
          terms: ['Gaussian (Normal) Distribution', 'z-Score Standardization'],
          references: [
            {
              label: 'Statistical Inference (2nd ed., Chapter 3: Common Families of Distributions)',
              authors: 'Casella, G., & Berger, R. L.',
              venue: 'Duxbury / Cengage',
              year: 2002,
            },
            {
              label: 'Introduction to Probability (2nd ed., Chapter 5: Continuous Random Variables)',
              authors: 'Blitzstein, J. K., & Hwang, J.',
              venue: 'CRC Press',
              year: 2019,
            },
          ],
        },
        {
          id: 'central-limit-theorem-and-limits',
          title: 'The Central Limit Theorem (CLT): Scope, √n Scaling & Failure Modes',
          subtitle: 'Why sample averages look Normal—and the exact finite-variance condition where it breaks',
          tag: 'Mechanism · Asymptotics',
          fragments: 2,
          takeaway:
            'The Central Limit Theorem (CLT) guarantees √n(X̄ₙ − μ)/σ → N(0, 1) for i.i.d. finite-variance sums, shrinking uncertainty by 1/√n—but it FAILS when σ² = ∞.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.85rem 1rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Lindeberg–Lévy Central Limit Theorem (CLT)
                </div>
                <MathFormula
                  display
                  tex="\text{Let } X_1, \dots, X_n \stackrel{\text{i.i.d.}}{\sim} F \text{ with } \mathbb{E}[X_i]=\mu,\; 0 &lt; \operatorname{Var}(X_i)=\sigma^2 &lt; \infty. \quad \frac{\bar{X}_n - \mu}{\sigma / \sqrt{n}} \xrightarrow{d} \mathcal{N}(0, 1)"
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  Equivalently, sample mean <MathFormula tex="\bar{X}_n \approx \mathcal{N}(\mu, \sigma^2 / n)" /> and total sum{' '}
                  <MathFormula tex="S_n \approx \mathcal{N}(n\mu, n\sigma^2)" /> for sufficiently large <MathFormula tex="n" />.
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Practical Consequence: 4× Samples for 2× Precision
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Standard error shrinks as <MathFormula tex="\sigma / \sqrt{n}" />. Halving a confidence interval
                      width in an A/B test (Chapter 8) or Monte Carlo benchmark requires{' '}
                      <strong>4× as many independent samples</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Two Real Failure Modes of Naive CLT
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>(a) Infinite variance (<MathFormula tex="\sigma^2 = \infty" />):</strong> Pareto tails with{' '}
                      <MathFormula tex="\alpha \le 2" /> converge to non-Gaussian Lévy α-stable laws instead!{' '}
                      <strong>(b) Skewed finite-n trap:</strong> Even when <MathFormula tex="\sigma^2 &lt; \infty" />,
                      heavy right skew makes <MathFormula tex="n=30" /> horribly non-Normal (Berry–Esseen{' '}
                      <MathFormula tex="O(\mathbb{E}[|X|^3] / (\sigma^3 \sqrt{n}))" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the famous <strong>"n ≥ 30" rule of thumb</strong> is dangerous in computer systems! The{' '}
                <strong>Berry–Esseen Theorem</strong> proves the uniform distance between the standardized sample mean CDF
                and the Normal CDF is bounded by{' '}
                <MathFormula tex="C \cdot \frac{\mathbb{E}[|X - \mu|^3]}{\sigma^3 \sqrt{n}}" />.
              </p>
              <p>
                If a latency distribution has a large third moment (heavy right skew, e.g., Log-Normal or Pareto), the
                numerator <MathFormula tex="\mathbb{E}[|X-\mu|^3]/\sigma^3" /> can be 50 or 500 — meaning you may need{' '}
                <MathFormula tex="n &gt; 10{,}000" /> samples before <MathFormula tex="\bar{X}_n" /> looks Normal, or if{' '}
                <MathFormula tex="\sigma^2 = \infty" /> (<MathFormula tex="\alpha \le 2" />), it <em>never</em> looks
                Normal for any <MathFormula tex="n" />!
              </p>
            </>
          ),
          terms: ['Central Limit Theorem (CLT)'],
          references: [
            {
              label: 'Probability and Measure (3rd ed., Section 27: The Central Limit Theorem)',
              authors: 'Billingsley, P.',
              venue: 'Wiley',
              year: 1995,
            },
            {
              label: 'Probability: Theory and Examples (5th ed., Chapter 3: Central Limit Theorems)',
              authors: 'Durrett, R.',
              venue: 'Cambridge University Press',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-clt-scaling-and-failure',
          title: 'Diagnostic Check: √n Precision Scaling & CLT Prerequisites',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.3',
          fragments: 0,
          takeaway:
            'Standard error shrinks as σ/√n only when draws are independent and have finite variance σ² < ∞.',
          visual: (
            <CheckQuestion
              scenario="An engineer benchmarks a storage engine using n = 100 independent reads (finite variance σ² = 400 ms², σ = 20 ms) and gets a standard error of σ/√100 = 2.0 ms. They want to cut the standard error to 0.5 ms (4× tighter)."
              prompt="How many independent samples n are needed to reach 0.5 ms standard error—and under what condition would increasing n fail to produce Gaussian sample-mean behavior?"
              options={[
                {
                  id: 'a',
                  label: 'n = 400 samples; fails whenever the sample median differs from the sample mean',
                  detail: 'Standard error shrinks linearly as 1/n.',
                },
                {
                  id: 'b',
                  label: 'n = 1,600 samples; fails if latencies have infinite variance (σ² = ∞) or correlation',
                  detail: 'Cutting standard error by 4× requires 4² = 16× samples (4² × 100 = 1,600); CLT requires finite variance and independence.',
                },
                {
                  id: 'c',
                  label: 'n = 200 samples; fails only if single-read latency itself is non-Gaussian',
                  detail: 'CLT requires the input distribution itself to be Normal.',
                },
                {
                  id: 'd',
                  label: 'n = 1,600 samples; CLT guarantees N(μ, σ²/n) convergence even if σ² = ∞',
                  detail: 'Large enough n always forces a Gaussian limit.',
                },
              ]}
              correctId="b"
              explanation="Standard error is σ / √n. Reducing 2.0 ms to 0.5 ms (a factor of 4) requires increasing √n by 4×, so n must grow by 4² = 16× (from 100 to 1,600). Moreover, the Lindeberg–Lévy CLT requires i.i.d. draws with finite variance σ² < ∞; if latencies have infinite variance (e.g., Pareto α ≤ 2) or strong positive correlation, √n convergence to a Gaussian breaks down."
            />
          ),
          notes: (
            <p>
              Section 3.2 next examines both failure modes of naive <MathFormula tex="\sigma/\sqrt{n}" />: positive
              covariance across correlated nodes (Section 3.2.1) and infinite variance under Pareto power laws (Section
              3.2.2).
            </p>
          ),
        },
      ],
    },
  ],
};
