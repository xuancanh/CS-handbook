import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { BayesianCmaesOptLab } from './labs/BayesianCmaesOptLab';

function GpSurrogateAndAcquisitionSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gaussian Process surrogate showing posterior mean and uncertainty confidence band shrinking at observed points and guiding GP-UCB and Expected Improvement acquisition"
    >
      <rect x="14" y="10" width="444" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Gaussian Process (Matérn 5/2) Posterior μ_t(x) ± 2σ_t(x)
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        Uncertainty σ_t(x) vanishes at observed runs and balloons in unexplored gaps
      </text>

      {/* Confidence band */}
      <polygon
        points="46,112 112,126 178,94 244,76 310,104 376,120 434,116 434,158 376,144 310,132 244,148 178,118 112,150 46,154"
        fill="var(--accent-soft)"
        fillOpacity="0.55"
      />
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
        points="46,133 112,138 178,106 244,112 310,118 376,132 434,137"
      />
      <circle cx="112" cy="138" r="4.5" fill="var(--text)" />
      <circle cx="178" cy="106" r="4.5" fill="var(--text)" />
      <circle cx="310" cy="118" r="4.5" fill="var(--text)" />
      <circle cx="376" cy="132" r="4.5" fill="var(--text)" />
      <line x1="244" y1="62" x2="244" y2="172" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 2" />
      <circle cx="244" cy="76" r="4.5" fill="var(--ok)" />
      <text x="244" y="185" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Next Query x_{'{'}t+1{'}'} = argmax α_t(x) (wide σ_t + high μ_t!)
      </text>

      <rect x="474" y="10" width="332" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="490" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        B. Acquisition Rules (Exploit vs. Explore)
      </text>
      <rect x="492" y="48" width="296" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="640" y="65" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        GP-UCB: μ_t(x) + √β_t · σ_t(x)
      </text>
      <text x="640" y="80" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Provable sublinear regret via info gain γ_T</text>

      <rect x="492" y="96" width="296" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="640" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        EI / LogEI: E[max(0, f(x) − f⁺)]
      </text>
      <text x="640" y="128" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Parameter-free; LogEI cures gradient vanishing!</text>

      <rect x="492" y="144" width="296" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--teal-border)" />
      <text x="640" y="161" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Thompson Sampling: argmax f̃ ~ GP
      </text>
      <text x="640" y="176" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Natural asynchronous batch parallelism</text>
    </svg>
  );
}

export const bayesianOptMultiFidelityAndSotaTopic: Topic = {
  id: 'bayesian-opt-multifidelity-and-sota',
  number: '9.2',
  title: 'Gaussian Processes, GP-UCB Regret, Multi-Fidelity BO & 2024–2026 SOTA',
  summary:
    'Sample-efficient black-box tuning via Matérn 5/2 Gaussian Process surrogates, Expected Improvement (EI), GP-UCB regret bounds (γ_T), ASHA/Hyperband/BOHB multi-fidelity pruning, GP O(N³) and d > 20 scaling walls, 2024–2026 TuRBO/BoTorch/Optuna & MeZO LLM fine-tuning, plus BayesianCmaesOptLab.',
  status: 'ready',
  sections: [
    {
      id: 'gaussian-processes-acquisition-and-bohb',
      number: '9.2.1',
      title: 'Gaussian Processes (RBF/Matérn 5/2), Acquisitions & Multi-Fidelity BO',
      depth: 'internals',
      summary:
        'Deriving exact Gaussian Process posterior mean and variance, contrasting RBF vs. Matérn 5/2 kernels, analyzing EI, GP-UCB regret bounds (information gain γ_T), Thompson Sampling, ASHA/Hyperband/BOHB, and the three hard BO scaling cliffs.',
      prerequisites: ['nelder-mead-and-cmaes-adaptation'],
      terms: [
        'Gaussian Process (GP)',
        'Matérn 5/2 Kernel',
        'Expected Improvement (EI)',
        'GP-UCB Regret Bound',
        'Hyperband / ASHA / BOHB',
      ],
      slides: [
        {
          id: 'gp-surrogates-rbf-vs-matern52',
          title: 'Gaussian Process Surrogates: Exact Posterior Mean & Uncertainty',
          subtitle:
            'Conditioning an RBF or Matérn 5/2 prior on N expensive black-box observations to quantify both predicted value μ_t(x) and epistemic uncertainty σ_t(x)',
          tag: 'Formal Theory · GP Surrogates',
          fragments: 2,
          takeaway:
            'A GP computes closed-form μ_t(x) and σ_t²(x) via (K + σ_n²I)⁻¹ in O(N³); Matérn 5/2 (twice differentiable) models realistic noisy ML validation curves far better than infinitely smooth RBF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <GpSurrogateAndAcquisitionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Closed-Form GP Posterior Equations
                    </div>
                    <MathFormula
                      tex="\mu_t(x) = k_*^T (K + \sigma_n^2 I)^{-1} y, \qquad \sigma_t^2(x) = k(x, x) - k_*^T (K + \sigma_n^2 I)^{-1} k_*"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="K_{ij} = k(x_i, x_j)" /> and <MathFormula tex="(k_*)_i = k(x, x_i)" />.
                      Notice <MathFormula tex="\sigma_t^2(x)" /> shrinks strictly whenever new points are observed near{' '}
                      <MathFormula tex="x" />—giving principled exploration!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. RBF vs. Matérn 5/2 Kernel Choice
                    </div>
                    <MathFormula
                      tex="k_{5/2}(r) = \left(1 + \frac{\sqrt{5}r}{\ell} + \frac{5r^2}{3\ell^2}\right)\exp\!\left(-\frac{\sqrt{5}r}{\ell}\right), \quad r = \|x - x'\|_2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Squared-Exponential (<strong>RBF</strong>) forces <MathFormula tex="C^\infty" /> sample paths—too
                      rigid for real hyperparameter valleys! <strong>Matérn 5/2</strong> is exactly twice mean-square
                      differentiable (<MathFormula tex="C^2" />), making it the default in <code>BoTorch</code> and{' '}
                      <code>Spearmint</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why automatic relevance determination (ARD) lengthscales <MathFormula tex="\ell_1, \dots, \ell_d" />{' '}
                (using <MathFormula tex="r = \sqrt{\sum_j (x_j - x'_j)^2 / \ell_j^2}" />) are fitted by maximizing the
                exact GP marginal log-likelihood: hyperparameters that barely affect validation loss automatically learn
                huge <MathFormula tex="\ell_j" />, letting the GP ignore irrelevant coordinates!
              </p>
            </>
          ),
        },
        {
          id: 'acquisitions-ei-ucb-ts-regret',
          title: 'Acquisitions (EI, UCB, Thompson) & GP-UCB Regret Bounds',
          subtitle:
            'Turning GP posterior uncertainty into sample-efficient queries with provable no-regret guarantees',
          tag: 'Formal Theory · Regret Bounds',
          fragments: 2,
          takeaway:
            'GP-UCB achieves sublinear cumulative regret R_T = O*(√(T β_T γ_T)) governed by maximum information gain γ_T; EI/LogEI needs no β_T schedule, and Thompson Sampling parallelizes batches cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                  Srinivas et al. (2010) GP-UCB Cumulative Regret Theorem
                </div>
                <MathFormula
                  tex="x_t = \arg\max_x \Big[\mu_{t-1}(x) + \beta_t^{1/2}\,\sigma_{t-1}(x)\Big], \qquad R_T = \sum_{t=1}^T \big(f(x^*) - f(x_t)\big) \le \sqrt{C_1\, T\, \beta_T\, \gamma_T}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  With <MathFormula tex="\beta_t = O(d \ln t)" />, the <strong>maximum information gain</strong>{' '}
                  <MathFormula tex="\gamma_T = \max_{|A|=T} \frac{1}{2}\ln|I + \sigma_n^{-2} K_A|" /> grows only
                  polylogarithmically for RBF (<MathFormula tex="(\ln T)^{d+1}" />) or sublinearly for Matérn kernels—so
                  average regret <MathFormula tex="R_T / T \to 0" />!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Expected Improvement (EI) &amp; LogEI (2023)
                    </div>
                    <MathFormula
                      tex="\mathrm{EI}(x) = (\mu_t(x) - f^+)\Phi(Z) + \sigma_t(x)\phi(Z), \quad Z = \frac{\mu_t(x) - f^+}{\sigma_t(x)}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Zero <MathFormula tex="\beta_t" /> tuning! Wait: vanilla <MathFormula tex="\mathrm{EI}" /> suffers
                      vanishing numerical gradients (<MathFormula tex="10^{-12}" />) in flat regions—Ament et al. (2023)
                      introduced <code>LogEI</code> / <code>qLogEI</code> in <code>BoTorch</code> to fix numerical
                      underflow!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Thompson Sampling (TS) for Batch Queries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Draw <MathFormula tex="B" /> independent posterior functions{' '}
                      <MathFormula tex="\tilde{f}_1, \dots, \tilde{f}_B \sim \mathcal{GP}(\mu_t, \Sigma_t)" /> (via
                      Random Fourier Features or Cholesky) and pick <MathFormula tex="\arg\max_x \tilde{f}_j(x)" />.
                      Produces naturally diverse parallel batches without sequential fantasies!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>LogEI</code> (Ament et al., NeurIPS 2023) became the default inside Meta’s{' '}
                <code>BoTorch</code>: when <MathFormula tex="Z &lt; -5" />, <MathFormula tex="\mathrm{EI}(x) &lt; 10^{-7}" />{' '}
                underflows L-BFGS acquisition optimization into random wandering, whereas{' '}
                <MathFormula tex="\ln \mathrm{EI}(x)" /> stays smooth and strictly concave/well-scaled everywhere!
              </p>
            </>
          ),
          references: [
            {
              label: 'Gaussian Process Optimization in the Bandit Setting: No Regret and Experimental Design',
              authors: 'Srinivas, N., Krause, A., Kakade, S. M., & Seeger, M.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2010,
            },
            {
              label: 'Unexpected Improvements to Expected Improvement for Bayesian Optimization (LogEI)',
              authors: 'Ament, S., Daulton, S., Eriksson, D., Balandat, M., & Bakshy, E.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 36)',
              year: 2023,
            },
          ],
        },
        {
          id: 'multifidelity-asha-bohb-and-gp-cliffs',
          title: 'Multi-Fidelity (ASHA / Hyperband / BOHB) & The 3 GP Scaling Cliffs',
          subtitle:
            'Killing bad hyperparameter configs at epoch 1 instead of epoch 27—and confronting GP O(N³), high-d > 20 explosion, and non-stationary drift',
          tag: 'Trade-Offs · Multi-Fidelity & Scaling Cliffs',
          fragments: 2,
          takeaway:
            'ASHA removes Hyperband’s synchronous straggler barriers to prune bad ML runs asynchronously; meanwhile standard global GPs fail above N ≈ 2,000 (O(N³)), d > 20 (boundary volume), or non-stationary shift.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Hyperband → ASHA → BOHB Multi-Fidelity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Hyperband</strong> runs Successive Halving across multiple bracket sizes{' '}
                      <MathFormula tex="(r_{\min} \to R)" />, promoting top <MathFormula tex="1/\eta" /> (e.g.,{' '}
                      <MathFormula tex="1/3" />). <strong>ASHA</strong> eliminates global synchronization barriers so idle
                      GPUs promote trials immediately (8×–15× faster wall-clock!). <strong>BOHB</strong> replaces
                      uniform random sampling inside Hyperband brackets with Kernel Density Estimator (KDE) Bayesian
                      surrogates!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. The 3 Hard Gaussian Process Failure Cliffs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>(a) Cubic <MathFormula tex="O(N^3)" /> wall:</strong> Cholesky on{' '}
                      <MathFormula tex="K_{N\times N}" /> chokes past <MathFormula tex="N \approx 2{,}000" /> evals.
                      <br />
                      <strong>(b) <MathFormula tex="d &gt; 20" /> boundary explosion:</strong> In high dimensions almost
                      all hypercube volume lies near corners, so <MathFormula tex="\sigma_t(x)" /> stays maximal at edges
                      and acquisition wastes budgets exploring corners!
                      <br />
                      <strong>(c) Non-stationary shift:</strong> Hardware/data drift invalidates old{' '}
                      <MathFormula tex="y_i" /> unless time-decay kernels or sliding windows are used.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="When Early Stopping (ASHA) Can Backfire">
                ASHA assumes rank-order correlation between early epochs (rung <MathFormula tex="r=1" />) and final
                performance (<MathFormula tex="r=27" />). Comparing a Cosine schedule with <MathFormula tex="T=3" />{' '}
                against <MathFormula tex="T=27" /> (or heavy warmup) inverts early rankings—always compare configs on a
                consistent warmup/lr trajectory or delay the first rung <MathFormula tex="r_{\min}" /> past warmup!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <strong>ASHA</strong> (Li et al., MLSys 2020) and <strong>BOHB</strong> (Falkner et
                al., ICML 2018) fix two orthogonal weaknesses: vanilla BO wastes full epochs on terrible learning rates,
                while vanilla Hyperband samples bad regions blindly. Combining BO proposals with asynchronous rung
                halving dominates modern ML tuning!
              </p>
            </>
          ),
          references: [
            {
              label: 'A System for Massively Parallel Hyperparameter Tuning (ASHA)',
              authors: 'Li, L., Jamieson, K., Rostamizadeh, A., Gonina, E., Ben-tzur, J., et al.',
              venue: 'Proceedings of Machine Learning and Systems (MLSys)',
              year: 2020,
            },
            {
              label: 'BOHB: Robust and Efficient Hyperparameter Optimization at Scale',
              authors: 'Falkner, S., Klein, A., & Hutter, F.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-gp-regret-asha',
          title: 'Diagnostic Check: GP Surrogates, GP-UCB Regret & ASHA',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Matérn 5/2 models C² curves better than RBF, GP-UCB regret scales with maximum information gain γ_T, ASHA removes sync barriers, and global GPs break past N ≈ 2,000 or d > 20.',
          visual: (
            <CheckQuestion
              scenario="A cluster runs hyperparameter tuning across 64 GPUs for an expensive Vision Transformer (each full 30-epoch run takes 4 hours, d = 12 continuous hyperparameters). Initially the team runs synchronous Hyperband with a global RBF Gaussian Process surrogate over 3,000 accumulated trials."
              prompt="Which two failure modes explain the cluster’s slow wall-clock utilization and surrogate bottleneck, and what fixes them?"
              options={[
                {
                  id: 'a',
                  label: 'Synchronous Hyperband has zero barriers, while GP Cholesky scales as O(N) so 3,000 trials take microseconds',
                  detail: 'Hyperband waits for every rung straggler to finish before promoting, and exact GP Cholesky scales as O(N³), not O(N).',
                },
                {
                  id: 'b',
                  label: 'Replacing RBF with linear regression fixes O(N³), while increasing d from 12 to 200 eliminates corner exploration',
                  detail: 'Linear regression cannot model nonlinear hyperparameter optima, and higher d worsens boundary volume explosion.',
                },
                {
                  id: 'c',
                  label: 'Synchronous Hyperband stalls fast GPUs on stragglers, and exact GP Cholesky hits its O(N³) wall at N = 3,000; switching to ASHA + Matérn 5/2 (with windowing/BOHB) fixes both',
                  detail: 'ASHA promotes trials asynchronously without global barriers, and Matérn 5/2 fits realistic C² loss curves cleanly.',
                },
                {
                  id: 'd',
                  label: 'GP-UCB regret grows exponentially with T unless β_t is set to 0 for pure exploitation',
                  detail: 'Setting β_t = 0 drops exploration and gets trapped in suboptimal peaks; GP-UCB achieves sublinear regret O*(√(T β_T γ_T)).',
                },
              ]}
              correctId="c"
              explanation="In synchronous Hyperband across 64 GPUs, fast trials sit idle waiting for the slowest trial in each rung—ASHA eliminates this barrier via lock-free asynchronous promotion. Meanwhile, exact GP Cholesky O(N³) slows dramatically above ~2,000 points, requiring windowed/sparse GPs or BOHB KDE surrogates with Matérn 5/2."
            />
          ),
          notes: (
            <>
              <p>
                Notice how every piece in 9.2.1 diagnoses a concrete bottleneck: <MathFormula tex="C^2" /> Matérn 5/2 for
                kernel smoothness, <code>LogEI</code> / <code>GP-UCB</code> for acquisition, <code>ASHA</code> for
                cluster GPU utilization, and awareness of the <MathFormula tex="O(N^3)" /> &amp;{' '}
                <MathFormula tex="d &gt; 20" /> cliffs.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'turbo-mezo-production-autotuners-and-lab',
      number: '9.2.2',
      title: '2024–2026 SOTA: BoTorch, Optuna, TuRBO, MeZO & Production Auto-Tuners',
      depth: 'sota',
      summary:
        'Modern black-box & HPO stacks: BoTorch batched qLogEI & Optuna pruners, Trust-Region BO (TuRBO) scaling Bayesian optimization to d = 100+, MeZO in-place PRNG seed replay for memory-efficient LLM fine-tuning, designing fixed-budget cluster auto-tuners, and BayesianCmaesOptLab.',
      prerequisites: ['gaussian-processes-acquisition-and-bohb'],
      terms: [
        'BoTorch (qLogEI)',
        'Optuna',
        'Trust-Region Bayesian Optimization (TuRBO)',
        'Memory-Efficient Zeroth-Order Optimizer (MeZO)',
        'PRNG Seed Replay',
      ],
      slides: [
        {
          id: 'sota-botorch-optuna-turbo-mezo',
          title: '2024–2026 SOTA: BoTorch/Optuna, TuRBO & MeZO LLM Fine-Tuning',
          subtitle:
            'How Trust-Region BO defeats the d > 20 curse and how MeZO fine-tunes 30B+ LLMs in inference-only VRAM using 2 forward passes',
          tag: '2024–2026 SOTA · TuRBO & MeZO',
          fragments: 1,
          takeaway:
            'TuRBO maintains adaptive local GP trust-region boxes to scale BO to d = 100–1000; BoTorch qLogEI & Optuna ASHA power production HPO; MeZO replays a 64-bit PRNG seed across 2 forward passes to cut LLM tuning VRAM by ~8–12×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    BoTorch &amp; Optuna Stack
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>BoTorch</strong> (PyTorch GPU) executes batched Monte-Carlo <code>qLogEI</code> &amp;
                    multi-objective <code>qNEHVI</code>; <strong>Optuna</strong> pairs TPE / <code>BoTorch</code>{' '}
                    samplers with distributed <code>ASHA</code> (<code>SuccessiveHalvingPruner</code>) over SQL/Redis!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    TuRBO (d = 100–1000 BO)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Eriksson et al. (2019): restricts local GP surrogates + Thompson Sampling inside adaptive{' '}
                    <strong>trust-region hyperrectangles</strong> <MathFormula tex="L_j" /> around best incumbents—doubling{' '}
                    <MathFormula tex="L" /> on consecutive improvements and halving on stalls!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    MeZO (Forward-Only LLM Tuning)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Malladi et al. (2023) &amp; 2024–2026 ZO-LLM extensions: perturbs weights in-place via one 64-bit{' '}
                    <strong>PRNG seed</strong> (<MathFormula tex="\theta \pm \mu z" />), runs 2 forward passes, and
                    regenerates <MathFormula tex="z" /> on the fly—zero activation graphs and zero AdamW{' '}
                    <MathFormula tex="(m, v)" />!
                  </p>
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="30B-Parameter LLM Fine-Tuning Memory Footprint (FP16 Weights)"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Full-Param AdamW Backprop',
                      sublabel: 'Weights (60 GB) + Grads + FP32 Master/m/v + Activations',
                      value: 480,
                      displayValue: '~480 GB (8× H100)',
                      tone: 'danger',
                    },
                    {
                      label: 'LoRA Backprop (r = 16, batch=4)',
                      sublabel: 'Frozen 60 GB base + adapter state + backward activations',
                      value: 92,
                      displayValue: '~92 GB (2× H100)',
                      tone: 'warn',
                    },
                    {
                      label: 'MeZO (2-Point PRNG Seed Replay)',
                      sublabel: 'Inference-only 60 GB + 1 scalar proj_grad (1× H100!)',
                      value: 62,
                      displayValue: '~62 GB (1× 80 GB H100)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Why MeZO beats the O(d) curse on fine-tuning: Malladi et al. showed pretrained LLMs have tiny effective Hessian rank (r_eff ≪ 30B), so ZO-SGD converges at O(r_eff / ε²) rather than O(d / ε²)!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the extraordinary theoretical punchline behind <strong>MeZO</strong>: on a randomly initialized{' '}
                <MathFormula tex="30\text{B}" /> network, ZO-SGD would indeed pay <MathFormula tex="30\text{B}" />{' '}
                dimension scaling and fail completely. Because <em>pretrained</em> LLMs already sit in a task manifold
                with small local effective rank <MathFormula tex="r_{\text{eff}} = \operatorname{tr}(H)/\|H\|_2 \ll d" />,
                MeZO scales with <MathFormula tex="r_{\text{eff}}" /> instead of <MathFormula tex="d" />—making
                forward-only fine-tuning practical on single GPUs or non-differentiable integer/quantized inference
                engines!
              </p>
            </>
          ),
          references: [
            {
              label: 'Scalable Global Optimization via Local Bayesian Optimization (TuRBO)',
              authors: 'Eriksson, D., Pearce, M., Gardner, J., Turner, R. D., & Poloczek, M.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 32)',
              year: 2019,
            },
            {
              label: 'BoTorch: A Framework for Efficient Monte-Carlo Bayesian Optimization',
              authors: 'Balandat, M., Karrer, B., Jiang, D., Daulton, S., Letham, B., et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 33)',
              year: 2020,
            },
            {
              label: 'Fine-Tuning Language Models with Just Forward Passes (MeZO)',
              authors: 'Malladi, S., Gao, T., Nichani, E., Damian, A., Lee, J. D., et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 36)',
              year: 2023,
            },
          ],
        },
        {
          id: 'staff-production-autotuner-design',
          title: 'Staff Playbook: Designing Fixed-Budget Cluster & HPO Auto-Tuners',
          subtitle:
            'Synthesizing sample-efficient surrogates, asynchronous multi-fidelity rungs, and drift-aware sliding windows under strict compute budgets',
          tag: 'Staff App · Auto-Tuner Architecture',
          fragments: 1,
          takeaway:
            'Match solver to (d, eval cost, budget): BoTorch qLogEI for d ≤ 15, TuRBO for d = 20..200, Optuna ASHA for curve pruning, CMA-ES for fast rugged sims, and MeZO for VRAM-bound forward-only tuning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Production Cluster Auto-Tuner Lifecycle (Fixed 500 GPU-Hour Budget, d = 32 Knobs)"
                columns={['Stage / Component', 'Active State', 'Transition']}
                steps={[
                  {
                    label: '1. Space-Filling Sobol Warmup',
                    status: 'normal',
                    summary:
                      'Spend ~10% budget (2×d = 64 cheap Rung-1 trials) via scrambled Sobol quasi-random sequences to cover the 32D hypercube uniformly before fitting any GP.',
                    state: {
                      'Sampler': 'Scrambled Sobol Quasi-Monte Carlo',
                      'Trust Region': 'Full [0, 1]³² normalized + log transforms',
                      'ASHA Rungs': 'Rung 1 (1 ep): 64 trials queued async',
                      'Budget Used': '45 / 500 GPU-hrs (9%)',
                    },
                  },
                  {
                    label: '2. TuRBO + ASHA Main Loop',
                    status: 'ok',
                    summary:
                      'Fit ARD Matérn 5/2 GP inside active TuRBO box L around best Rung-2/3 incumbent; propose batched Thompson/qLogEI candidates while ASHA kills bottom 2/3 at Rung 1.',
                    state: {
                      'Sampler': 'TuRBO (3 local GPs) + qLogEI / TS',
                      'Trust Region': 'L = 0.40 → 0.80 after 3 consecutive gains',
                      'ASHA Rungs': 'R1→R2 (3ep)→R3 (9ep)→R4 (27ep)',
                      'Budget Used': '320 / 500 GPU-hrs (64%)',
                    },
                  },
                  {
                    label: '3. Non-Stationary Drift Mitigation',
                    status: 'fault',
                    summary:
                      'Detect dataset/traffic shift: stale trials from week 1 bias the GP! Switch GP kernel to k_space × k_time(Δt) or drop observations older than sliding window W = 250.',
                    state: {
                      'Sampler': 'TuRBO + Time-Kernel k_time(Δt)',
                      'Trust Region': 'Reset stuck box (L < L_min = 0.03)',
                      'ASHA Rungs': 'Top-k checkpoint warm-starts retained',
                      'Budget Used': '440 / 500 GPU-hrs (88%)',
                    },
                  },
                  {
                    label: '4. Final Full-Fidelity Verification',
                    status: 'ok',
                    summary:
                      'Promote top 3 candidates to full 27-epoch evaluation with 3 seeds each to verify variance and deploy winning config.',
                    state: {
                      'Sampler': 'Top-3 Confirmation (3× seeds)',
                      'Trust Region': 'Converged incumbent deployed',
                      'ASHA Rungs': 'Best R4 beats manual baseline by +2.4%',
                      'Budget Used': '500 / 500 GPU-hrs (100% — on budget!)',
                    },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Three Golden Rules of Black-Box Auto-Tuners">
                  (1) <strong>Log-transform scale parameters</strong> (learning rate, regularization, batch size) before
                  fitting GPs or CMA-ES; (2) <strong>Never trust single-seed peaks</strong>—re-evaluate top candidates
                  across multiple seeds; (3) <strong>Cap exact GP history</strong> at sliding{' '}
                  <MathFormula tex="N \le 1{,}000" /> or use <code>TuRBO</code> / <code>Optuna</code> TPE so fitting
                  time never exceeds trial evaluation time!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the entire 9-chapter Optimization curriculum unifies here: when smooth analytic
                gradients and Hessians exist, Chapters 1–8 give <MathFormula tex="O(\log 1/\epsilon)" /> or quadratic
                convergence; when gradients are inaccessible, noisy, or non-differentiable, Chapter 9 combines
                quasi-random exploration, surrogate uncertainty, trust regions (echoing Chapter 7!), and multi-fidelity
                bandit pruning to squeeze maximum signal from fixed compute budgets.
              </p>
            </>
          ),
          references: [
            {
              label: 'Optuna: A Next-generation Hyperparameter Optimization Framework',
              authors: 'Akiba, T., Sano, S., Yanase, T., Ohta, T., & Koyama, M.',
              venue: 'ACM SIGKDD International Conference on Knowledge Discovery & Data Mining',
              year: 2019,
            },
          ],
        },
        {
          id: 'bayesian-cmaes-interactive-lab',
          title: 'Interactive Lab: Zeroth-Order SGD, CMA-ES, GP-UCB/EI & TuRBO / MeZO',
          subtitle:
            'Predict–Observe–Explain (POE) across O(d/ε²) ZO scaling, CMA-ES covariance ellipses, Matérn 5/2 GP-UCB/EI acquisition, and TuRBO/ASHA/MeZO',
          tag: 'Interactive Lab · Section 9.2.2',
          fragments: 0,
          takeaway:
            'ZO-SGD scales linearly in d unless intrinsic rank is tiny (MeZO); CMA-ES rotates ellipses along valleys; GP-UCB/EI uses σ(x) uncertainty to discover hidden optima; TuRBO + ASHA scale HPO.',
          visual: <BayesianCmaesOptLab />,
          notes: (
            <>
              <p>
                Explore all four Step-0 <strong>Predict–Observe–Explain (POE)</strong> scenarios in the capstone lab:
              </p>
              <ol>
                <li>
                  <strong>ZO-SGD O(d/ε²) Penalty:</strong> Compare dimension-independent GD against <MathFormula tex="d=2, 20, 200" />{' '}
                  2-point probes and inspect the <MathFormula tex="\mu" /> bias–variance cliff.
                </li>
                <li>
                  <strong>CMA-ES vs. Nelder–Mead:</strong> Watch Nelder–Mead flatten while CMA-ES rotates{' '}
                  <MathFormula tex="C_t" /> along the <MathFormula tex="\kappa = 150" /> valley.
                </li>
                <li>
                  <strong>GP-UCB &amp; EI Acquisition:</strong> Sweep <MathFormula tex="\sqrt{\beta}" /> to watch
                  GP-UCB jump from <MathFormula tex="0.35" /> into the uncertain gap at <MathFormula tex="0.56" />!
                </li>
                <li>
                  <strong>TuRBO, ASHA &amp; MeZO:</strong> Compare global GP corner collapse vs. TuRBO boxes, async ASHA
                  rungs, and MeZO’s 480 GB → 62 GB VRAM savings.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Zeroth-Order SGD (ZO-SGD)',
            'Covariance Matrix Adaptation Evolution Strategy (CMA-ES)',
            'Gaussian Process (GP)',
          ],
        },
        {
          id: 'check-sota-autotuners-mezo',
          title: 'Diagnostic Check: TuRBO, MeZO & Production Auto-Tuner Design',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'TuRBO cures d > 20 BO boundary explosion, ASHA prunes multi-GPU runs asynchronously, and MeZO cuts LLM tuning VRAM to inference-only footprints via PRNG seed replay.',
          visual: (
            <CheckQuestion
              scenario="A Staff ML Platform team faces two requests under strict resource limits: (1) tune d = 85 continuous+log compiler/distributed-training knobs for a cluster job (each full run takes 2 hours, budget = 300 GPU-hours across 16 GPUs, intermediate metrics available every 15 minutes); (2) fine-tune a 30B-parameter LLM on a single 80 GB H100 where storing backward activation graphs + AdamW (m, v) hits OOM."
              prompt="Which optimization stack meets both requirements with minimal wasted compute and VRAM?"
              options={[
                {
                  id: 'a',
                  label: 'Use Nelder–Mead simplex search in d = 85 for Task 1, and full-parameter AdamW backprop on 1× 80 GB H100 for Task 2',
                  detail: 'Nelder–Mead collapses completely above d = 10, and full 30B AdamW backprop requires ~480 GB VRAM.',
                },
                {
                  id: 'b',
                  label: 'Use a single global RBF GP with synchronous Hyperband on d = 85 for Task 1, and exact Moré–Sorensen Trust-Region Newton on 30B parameters for Task 2',
                  detail: 'Global GPs suffer boundary explosion at d = 85, and Moré–Sorensen requires O(d³) dense Cholesky on 30B weights.',
                },
                {
                  id: 'c',
                  label: 'Run exhaustive grid search (10 points per axis) for Task 1, and finite-difference ZO-SGD with independent seeds and μ = 10⁻⁸ for Task 2',
                  detail: '10⁸⁵ grid runs are impossible, and uncoupled seeds with μ = 10⁻⁸ diverge from FP16/BF16 noise.',
                },
                {
                  id: 'd',
                  label: 'Use TuRBO local trust-region BO + ASHA asynchronous rung pruning (after log-scaling knobs) for Task 1, and MeZO 2-point forward-only tuning with PRNG seed replay for Task 2',
                  detail: 'TuRBO scales BO to d = 85 without corner collapse, ASHA cuts GPU-hours asynchronously, and MeZO fits 30B fine-tuning inside ~62 GB inference VRAM.',
                },
              ]}
              correctId="d"
              explanation="TuRBO prevents high-dimensional GP boundary collapse at d = 85 by adapting local trust-region boxes, while ASHA eliminates sync barriers across the 16 GPUs. For the 30B LLM on a single 80 GB H100, MeZO replays a single 64-bit PRNG seed across 2 forward passes with shared batch seed—eliminating activation graphs and AdamW (m, v) state to fit inside ~62 GB."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing the 9-chapter Optimization curriculum—spanning multivariable Hessians,
                convexity, LP/ILP, KKT duality, conic SDPs, operator splitting, Trust-Region/SQP second-order solvers,
                stochastic/LLM optimizers, and black-box evolutionary &amp; Bayesian optimization!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
