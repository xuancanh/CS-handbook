import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { SimulatedAnnealingLandscapeLab } from './labs/SimulatedAnnealingLandscapeLab';

export const simulatedAnnealingAndMetropolisTopic: Topic = {
  id: 'simulated-annealing-and-metropolis',
  number: '3.2',
  title: 'Simulated Annealing, Metropolis Proof & Cooling Schedules',
  summary:
    'Escape local minima via temperature-controlled uphill moves, prove Boltzmann convergence from detailed balance, and select logarithmic, geometric, or adaptive cooling schedules.',
  status: 'ready',
  sections: [
    {
      id: 'metropolis-and-cooling',
      number: '3.2.1',
      title: 'Metropolis Acceptance & Cooling Schedules',
      depth: 'mechanism',
      summary:
        'Why probabilistic uphill acceptance P = exp(-Delta E / T) converges to the global minimum as T cools slowly, and how practical schedules balance speed vs. barrier-crossing.',
      terms: [
        'simulated annealing',
        'Metropolis acceptance',
        'Boltzmann distribution',
        'detailed balance',
        'cooling schedule',
        'adaptive reheating',
      ],
      slides: [
        {
          id: 'sa-physics-primer',
          title: 'Simulated Annealing: Thermal Escapes (Vocabulary Primer)',
          subtitle: 'Borrow statistical mechanics: shake hard at high temperature T to explore basins, then cool slowly to freeze in the deepest valley.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Simulated Annealing accepts every downhill move (ΔE <= 0) and accepts uphill moves (ΔE > 0) with Metropolis probability exp(-ΔE / T).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Analogy: Annealing Steel vs. Quenching Glass
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  If a blacksmith plunges molten metal straight into ice water (<em>quenching</em> = greedy hill descent{' '}
                  <span className="mono">T = 0</span>), atoms freeze immediately in strained, brittle defects (= local
                  minima). Heating first and <em>annealing</em> slowly lets atoms hop out of strained pockets into a
                  low-energy crystal lattice (= global minimum).
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Metropolis Acceptance Rule (Minimize E)
                    </div>
                    <MathFormula tex="P(\text{accept } x') = \begin{cases} 1 & \text{if } \Delta E \le 0 \\ e^{-\Delta E / T} & \text{if } \Delta E > 0 \end{cases}" display />
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong><span className="mono">ΔE = E(x&apos;) − E(x)</span>:</strong> Energy change of candidate move (<span className="mono">&gt; 0</span> is uphill/worse).</li>
                      <li><strong><span className="mono">T &gt; 0</span>:</strong> Temperature parameter controlling willingness to climb barriers.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Two Key Limits of Temperature T
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li><strong>High <span className="mono">T → ∞</span>:</strong> <span className="mono">e^(−ΔE/T) → 1</span>. Accepts nearly everything (random walk over barriers).</li>
                      <li><strong>Low <span className="mono">T → 0⁺</span>:</strong> <span className="mono">e^(−ΔE/T) → 0</span>. Rejects uphill moves (behaves like greedy descent inside final basin).</li>
                      <li><strong>Small <span className="mono">ΔE</span> vs. Large <span className="mono">ΔE</span>:</strong> Tiny bumps are crossed far more easily than towering barriers!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Introduced by Kirkpatrick, Gelatt &amp; Vecchi (1983) using the 1953 Metropolis Monte Carlo sampling rule,
              Simulated Annealing turns a simple greedy descent loop into a globally convergent optimizer by changing just{' '}
              <strong>two lines of code</strong>: sample a random neighbor <span className="mono">x&apos;</span>, and if{' '}
              <span className="mono">ΔE &gt; 0</span>, accept anyway whenever <span className="mono">rand() &lt; exp(-ΔE / T)</span>!
            </p>
          ),
          references: [
            {
              label: 'Optimization by Simulated Annealing',
              authors: 'S. Kirkpatrick, C. D. Gelatt, M. P. Vecchi',
              venue: 'Science',
              year: 1983,
            },
          ],
        },
        {
          id: 'sa-interactive-lab',
          title: 'Interactive Lab: Watch Metropolis Cross an Energy Barrier',
          subtitle: 'Compare Greedy Hill Descent (trapped at x ≈ 20) against Simulated Annealing jumping the x ≈ 43 barrier to x ≈ 76.',
          tag: 'Interactive Lab',
          visual: <SimulatedAnnealingLandscapeLab />,
          notes: (
            <>
              <p>
                Experiment with the temperature dial in the lab above:
              </p>
              <ol>
                <li>
                  First run <strong>Greedy Hill Descent (T = 0)</strong>: notice it stops almost immediately at the
                  shallow local minimum near <span className="mono">x = 20</span> (<span className="mono">E ≈ 2.3</span>)
                  and cannot climb the <span className="mono">E ≈ 5.3</span> barrier.
                </li>
                <li>
                  Switch to <strong>Simulated Annealing</strong> with <span className="mono">T₀ = 2.8, α = 0.92</span>{' '}
                  and press Play: watch early uphill jumps (<span className="mono">ΔE &gt; 0</span>) carry the dot over
                  the barrier into the global basin near <span className="mono">x = 76</span> (<span className="mono">E ≈ 0.55</span>),
                  then settle quietly as <span className="mono">T → 0</span>.
                </li>
                <li>
                  Try setting <span className="mono">T₀ = 0.3</span> or <span className="mono">α = 0.78</span> (rapid
                  quenching!): temperature freezes too fast and traps the walker back in the local basin!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'metropolis-boltzmann-proof',
          title: 'Why e^(-ΔE/T)? Exact Proof via Detailed Balance',
          subtitle: 'Derive why the Metropolis acceptance rule produces the exact Boltzmann stationary distribution at any fixed T.',
          tag: 'Formal Proof',
          takeaway: 'Metropolis transition probabilities satisfy detailed balance with pi_T(x) proportional to exp(-E(x)/T), concentrating mass exponentially onto global minima as T -> 0.',
          visual: (
            <Derivation
              title="Detailed Balance & Global Minimum Concentration Proof"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Symmetric Proposal Kernel',
                  tex: 'q(x \\to y) = q(y \\to x) \\quad \\text{(e.g., uniform random neighbor in } N(x))',
                  note: 'Consider two adjacent states x and y with E(x) < E(y), so Delta E = E(y) - E(x) > 0.',
                },
                {
                  label: '2. Detailed Balance Equation for Markov Chain',
                  tex: '\\pi_T(x)\\, q(x \\to y)\\, A(x \\to y) = \\pi_T(y)\\, q(y \\to x)\\, A(y \\to x)',
                  note: 'Plug in A(y -> x) = 1 (downhill move accepted deterministically) and A(x -> y) = exp(-(E(y)-E(x))/T):',
                },
                {
                  label: '3. Solve for Stationary Probability Ratio',
                  tex: '\\frac{\\pi_T(y)}{\\pi_T(x)} = \\frac{e^{-(E(y)-E(x))/T}}{1} = \\frac{e^{-E(y)/T}}{e^{-E(x)/T}} \\implies \\pi_T(x) = \\frac{e^{-E(x)/T}}{Z_T}',
                  note: 'Here Z_T = sum_z exp(-E(z)/T) is the partition function! The chain visits low-energy states exponentially more often than high-energy ones.',
                },
                {
                  label: '4. Concentration on Global Minima as T -> 0+',
                  tex: '\\frac{\\pi_T(x_{\\text{local}})}{\\pi_T(x^*)} = e^{-(E_{\\text{local}} - E^*)/T} \\xrightarrow{T \\to 0^+} 0',
                  note: 'For any suboptimal state with E_local > E*, its stationary probability vanishes relative to global optimum x* as T approaches zero!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This derivation explains why <span className="mono">e^(−ΔE / T)</span> is not an arbitrary heuristic
              formula: it is the exact Markov-chain acceptance ratio required so that at any fixed temperature{' '}
              <span className="mono">T</span>, the random walk samples the <strong>Boltzmann-Gibbs distribution</strong>{' '}
              <span className="mono">π_T(x) ∝ exp(-E(x)/T)</span>!
            </p>
          ),
        },
        {
          id: 'worked-calc-and-cooling-schedules',
          title: 'Worked Calculation & Cooling Schedule Trade-Offs',
          subtitle: 'Compute Metropolis probabilities by hand and compare Hajek logarithmic vs. geometric cooling.',
          tag: 'Schedules & Math',
          fragments: 2,
          takeaway: 'Logarithmic cooling T_k >= d* / ln(k+1) is theoretically optimal yet exponentially slow; geometric cooling T_{k+1} = alpha·T_k (alpha in 0.90..0.99) + reheating wins in practice.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Worked Calculation: ΔE = +2.0 Across Cooling
                  </div>
                  <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-code)', padding: '0.5rem', borderRadius: 6, lineHeight: 1.58 }}>
                    Uphill barrier jump: ΔE = +2.0<br />
                    • At T = 4.0: P = e^(-2/4) = e^(-0.5) ≈ 60.7%<br />
                    • At T = 1.0: P = e^(-2/1) = e^(-2.0) ≈ 13.5%<br />
                    • At T = 0.2: P = e^(-2/0.2) = e^(-10) ≈ 0.0045%
                  </div>
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Notice how sensitive <span className="mono">P</span> is to <span className="mono">T</span>: scaling{' '}
                    <span className="mono">T₀</span> must match your problem&rsquo;s typical{' '}
                    <span className="mono">ΔE</span> scale (e.g., set <span className="mono">T₀</span> so initial random
                    moves accept ~80% of uphill probes)!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Cooling Schedules Compared
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                    <li><strong>Logarithmic (Hajek 1988):</strong> <span className="mono">T_k = c / ln(k + 1)</span>. Guaranteed global optimum iff <span className="mono">c ≥</span> deepest barrier height <span className="mono">d*</span>—requires astronomically many steps!</li>
                    <li><strong>Geometric (Standard):</strong> <span className="mono">T_{'{k+1}'} = α · T_k</span> with <span className="mono">α ∈ [0.85, 0.99]</span>. Fast &amp; practical.</li>
                    <li><strong>Lundy–Mees / Reheating:</strong> Gentle <span className="mono">T/(1 + βT)</span> decay, or bump <span className="mono">T</span> upward whenever best-so-far stalls for <span className="mono">K</span> steps.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <Callout kind="production" title="Calibration Tip: Always Normalize T₀ to ΔE">
              Never hardcode <span className="mono">T₀ = 100</span> without inspecting <span className="mono">ΔE</span>! If
              your objective values lie in <span className="mono">[0, 1]</span>, <span className="mono">T₀ = 100</span>{' '}
              wastes 90% of your budget in pure random walk; if your objective is <span className="mono">10⁶</span>,{' '}
              <span className="mono">T₀ = 100</span> freezes instantly at step 1. Warm-up with 100 random moves to measure
              median <span className="mono">|ΔE|</span>, then set <span className="mono">T₀ = -median(|ΔE|) / ln(0.8)</span>!
            </Callout>
          ),
        },
        {
          id: 'check-sa-metropolis',
          title: 'Retrieval Check: Metropolis Acceptance & T Calibration',
          subtitle: 'Compute an exact Metropolis acceptance probability and diagnose an uncalibrated cooling schedule.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A combinatorial chip-placement optimizer minimizes wirelength E(x). Currently at E(x) = 1200, it proposes a swap yielding E(x') = 1206 at temperature T = 3.0. Meanwhile, on a second chip with 100x larger wirelengths (E ~ 120,000, typical Delta E ~ 600), the engineer keeps T_0 = 3.0 unchanged."
              prompt="What is the acceptance probability P on the first chip, and what happens on the second chip?"
              options={[
                {
                  id: 'a',
                  label: 'P = e^(-6 / 3) = e^(-2) ≈ 13.5% on the first chip; on the second chip, exp(-600 / 3) ≈ 0 freezes the optimizer immediately into greedy Hill Climbing',
                  detail: 'Temperature T must scale proportionally to typical objective step sizes Delta E',
                },
                {
                  id: 'b',
                  label: 'P = 100% because 1206 > 1200 is an uphill improvement; the second chip runs identically',
                  detail: 'We are minimizing wirelength E, so +6 is an uphill worsening move',
                },
                {
                  id: 'c',
                  label: 'P = e^(-3 / 6) ≈ 60.7% on the first chip; the second chip spends too long doing a random walk',
                  detail: 'The exponent is -Delta E / T, not -T / Delta E',
                },
                {
                  id: 'd',
                  label: 'P = 1 - 6/1200 = 99.5%; switching to logarithmic cooling fixes uncalibrated T_0',
                  detail: 'Metropolis depends on absolute Delta E / T, not fractional change',
                },
              ]}
              correctId="a"
              explanation="Minimizing E(x) makes Delta E = 1206 - 1200 = +6 an uphill worsening move, so Metropolis accepts with P = exp(-6 / 3) = exp(-2) ≈ 13.5%. On the 100x-scaled chip, Delta E = 600 gives exp(-600 / 3) = exp(-200) ≈ 0, turning Simulated Annealing into T=0 greedy hill descent unless T_0 is scaled by 100x as well."
            />
          ),
          terms: ['Metropolis probability', 'temperature scaling', 'quenching', 'boltzmann'],
          notes: (
            <p>
              Always keep track of whether you are <em>minimizing</em> energy <span className="mono">E</span> (accept{' '}
              <span className="mono">ΔE ≤ 0</span>, uphill <span className="mono">e^(-ΔE/T)</span>) or{' '}
              <em>maximizing</em> utility <span className="mono">f</span> (accept <span className="mono">Δf ≥ 0</span>,
              downhill <span className="mono">e^(Δf/T)</span>). Next, Section 3.3 expands from a single walker to{' '}
              <em>populations</em> and <em>covariance adaptation</em>!
            </p>
          ),
        },
      ],
    },
  ],
};
