import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function ReproduciblePipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Fragile Ad-Hoc Notebook workflow and Reproducible Analytical Pipeline with pinned snapshots, contracts, and Quarto rendering"
    >
      <defs>
        <marker id="repArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      {/* Top: Fragile Notebook */}
      <rect x="14" y="10" width="792" height="72" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        A. Fragile Ad-Hoc Notebook (Silent Drift &amp; Non-Reproducible)
      </text>
      {[
        { x: 28, w: 170, t: 'Live mutable SQL table' },
        { x: 222, w: 174, t: 'pip install latest pandas' },
        { x: 420, w: 178, t: 'Run cells out of order' },
        { x: 622, w: 168, t: 'Copy-paste PNG to Slides' },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y="40" width={b.w} height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
          <text x={b.x + b.w / 2} y="59" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--text)">
            {b.t}
          </text>
        </g>
      ))}

      {/* Bottom: Reproducible RAP */}
      <rect x="14" y="96" width="792" height="94" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="116" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        B. Reproducible Analytical Pipeline (RAP): Deterministic, Audited &amp; CI-Tested
      </text>
      {[
        { x: 28, w: 170, t1: '1. Immutable Snapshot', t2: 'Iceberg SHA + Data Contract' },
        { x: 222, w: 174, t1: '2. Pinned Environment', t2: 'uv.lock / Docker digest' },
        { x: 420, w: 178, t1: '3. Seeded DAG + Tests', t2: 'pytest invariants & splits' },
        { x: 622, w: 168, t1: '4. Quarto (.qmd) Render', t2: 'Parameterized HTML/PDF' },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y="126" width={b.w} height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
          <text x={b.x + b.w / 2} y="146" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
            {b.t1}
          </text>
          <text x={b.x + b.w / 2} y="162" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
            {b.t2}
          </text>
          {i < 3 && (
            <line
              x1={b.x + b.w + 2}
              y1="151"
              x2={b.x + b.w + 21}
              y2="151"
              stroke="var(--text-secondary)"
              strokeWidth="1.8"
              markerEnd="url(#repArr)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

function JudgeCalibrationSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="LLM-as-a-Judge bias calibration via Rogan-Gladen correction and prompt-clustered standard errors"
    >
      {/* Left: Judge Error Calibration */}
      <rect x="14" y="10" width="410" height="185" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. LLM-Judge Bias Calibration (Rogan–Gladen)
      </text>
      <text x="30" y="45" fontSize="9" fill="var(--text-muted)">
        Raw judge pass rate p̂_raw = θ·q₁ + (1−θ)·(1−q₀) mixes true passes &amp; errors
      </text>

      <rect x="30" y="60" width="120" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="90" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">True Pass θ</text>
      <text x="90" y="96" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">Unobserved target</text>

      <rect x="174" y="60" width="120" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="234" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">LLM Judge</text>
      <text x="234" y="96" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">TPR q₁, TNR q₀</text>

      <rect x="316" y="60" width="92" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="362" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">Raw p̂_raw</text>
      <text x="362" y="96" textAnchor="middle" fontSize="8.2" fill="var(--danger)">Biased!</text>

      <rect x="30" y="122" width="378" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="219" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        θ̂_RG = (p̂_raw + q₀ − 1) / (q₁ + q₀ − 1)
      </text>
      <text x="219" y="159" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Requires human audit set m to estimate (q₁, q₀) &amp; propagate calibration SE!
      </text>
      <text x="219" y="172" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        (Lee et al. 2024 / Gladen–Rogan theorem)
      </text>

      {/* Right: Prompt Clustering */}
      <rect x="440" y="10" width="366" height="185" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="456" y="31" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Clustered Prompt Error Bars (Miller 2024)
      </text>
      <text x="456" y="45" fontSize="9" fill="var(--text-muted)">
        Multiple runs/sub-items per prompt are correlated (ICC &gt; 0)
      </text>

      <rect x="456" y="60" width="160" height="56" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="536" y="80" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">Naive i.i.d. SE</text>
      <text x="536" y="96" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">√[p(1−p) / (K·m)]</text>
      <text x="536" y="109" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Too narrow! Fake sig.</text>

      <rect x="630" y="60" width="160" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="710" y="80" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">Cluster-Adjusted SE</text>
      <text x="710" y="96" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">SE_iid · √[1 + (m−1)ICC]</text>
      <text x="710" y="109" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Valid CI over K prompts</text>

      <rect x="456" y="128" width="334" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="623" y="148" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Paired Model A vs. B Comparison
      </text>
      <text x="623" y="164" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Compute per-prompt difference d_i = s_A,i − s_B,i; paired SE cuts noise by 2×–5×!
      </text>
    </svg>
  );
}

const QUARTO_PIPELINE_CODE = `import hashlib, json, numpy as np

def run_reproducible_eval(snapshot_uri: str, seed: int = 20250115) -> dict:
    rng = np.random.default_rng(seed)  # Explicit deterministic seed
    assert snapshot_uri.startswith("iceberg://evals@snap_"), "Unpinned snapshot!"

    # Deterministic prompt-level bootstrap (never row-level!)
    prompt_scores = np.array([0.8, 0.4, 1.0, 0.6, 0.2, 0.9, 0.7, 0.5])
    boot_means = [
        rng.choice(prompt_scores, size=len(prompt_scores), replace=True).mean()
        for _ in range(2_000)
    ]
    manifest = {
        "snapshot": snapshot_uri,
        "seed": seed,
        "mean": round(float(prompt_scores.mean()), 4),
        "ci95": [round(float(np.percentile(boot_means, 2.5)), 4),
                 round(float(np.percentile(boot_means, 97.5)), 4)],
        "code_sha": hashlib.sha256(b"eval_v3.2").hexdigest()[:12],
    }
    return manifest  # Consumed by quarto render report.qmd -P snapshot:...`;

export const reproducibleWorkflowsAndAiEvalsTopic: Topic = {
  id: 'ds-08-reproducible-ai-evals',
  number: '8.1',
  title: 'Reproducible Analytical Pipelines & AI Evaluation Statistics',
  summary:
    'Reproducible Quarto and DAG pipeline hygiene (immutable snapshots, lockfiles, data contracts, deterministic seeds), plus rigorous statistical analysis of LLM/AI eval harnesses: Cohen’s κ, Krippendorff’s α, Rogan–Gladen LLM-judge calibration, pass@k unbiased bounds, and clustered prompt CIs.',
  status: 'ready',
  sections: [
    {
      id: 'ds-08-reproducible-pipelines',
      number: '8.1.1',
      title: 'Reproducible Workflows: Quarto, Seeded Splits & Data Contracts',
      depth: 'concept',
      summary:
        'Eliminating silent notebook rot and irreproducible metrics via immutable table snapshots, dependency lockfiles, schema data contracts, deterministic seeds, and parameterized Quarto reports.',
      prerequisites: ['Chapter 2 (Data Quality, Missingness & Schema Drift)'],
      terms: [
        'Reproducible Analytical Pipeline (RAP)',
        'Parameterized Quarto (.qmd)',
        'Environment & Dependency Pinning',
        'Data Contract & Snapshot Digest',
        'Deterministic Seeded Splitting',
      ],
      slides: [
        {
          id: 'ds-08-rap-primer',
          title: 'Why Analyses Fail to Reproduce & Pipeline Hygiene Vocabulary',
          subtitle:
            'Moving from fragile interactive notebooks to deterministic, CI-verified analytical pipelines',
          tag: 'Concept · Primer',
          fragments: 2,
          takeaway:
            'An analysis is reproducible only if re-running it 6 months later on pinned data, pinned packages, and pinned seeds produces the exact same numbers byte-for-byte.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: The Q3 Board Metric Mystery</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  In March, a data scientist’s Jupyter notebook reported +4.1% retention for a new onboarding flow. Six weeks
                  later, Finance asks to audit the number—when re-run, the notebook outputs <strong>−0.8%</strong>! Why?
                  Backfilled rows altered the live SQL table, Cell #14 had been run twice out of order in March, and{' '}
                  <code>scipy</code> silently updated its default quantile interpolation!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Code &amp; Environment Pinning</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Parameterized Quarto (<code>.qmd</code>):</strong> Literate markdown + code rendered
                        cleanly top-to-bottom in a fresh subprocess—zero hidden Jupyter kernel state!
                      </li>
                      <li>
                        <strong>Lockfiles &amp; Container Digests:</strong> Pin exact transitive dependency hashes via{' '}
                        <code>uv.lock</code> / <code>renv.lock</code> / Docker <code>@sha256</code>.
                      </li>
                      <li>
                        <strong>Deterministic Seeds:</strong> Pass explicit <code>np.random.default_rng(seed)</code> or
                        hash-based train/val splits (never row-order <code>iloc[:N]</code>!).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Data Contracts &amp; Immutable Snapshots
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Snapshot Pinning:</strong> Query immutable time-travel snapshots (e.g., Iceberg{' '}
                        <code>VERSION AS OF</code> or Delta snapshot ID) rather than live mutable tables.
                      </li>
                      <li>
                        <strong>Data Contracts:</strong> Automated assertions on schema types, null-rate ceilings, uniqueness,
                        and sum-of-parts invariants before downstream modeling runs.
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
                Notice why <strong>Quarto</strong> (and DAG orchestrators like <code>Dagster</code>, <code>dbt</code>, or R{' '}
                <code>targets</code>) outperform ad-hoc notebooks for Staff deliverables: Quarto executes every chunk linearly
                from a clean process with explicit CLI parameters (<code>quarto render report.qmd -P snapshot=2026-01-15</code>),
                preventing deleted-cell ghosts and stale in-memory variables.
              </p>
            </>
          ),
          terms: [
            'Reproducible Analytical Pipeline (RAP)',
            'Parameterized Quarto (.qmd)',
            'Environment & Dependency Pinning',
            'Data Contract & Snapshot Digest',
            'Deterministic Seeded Splitting',
          ],
        },
        {
          id: 'ds-08-rap-svg',
          title: 'Fragile Notebooks vs. Reproducible Analytical Pipelines',
          subtitle:
            'Comparing the 4 sources of silent metric drift against an immutable, contract-enforced pipeline',
          tag: 'Concept · Architecture',
          takeaway:
            'Reproducibility requires pinning four layers simultaneously: data snapshot, environment lockfile, random seed, and top-to-bottom report rendering.',
          visual: <ReproduciblePipelineSvg />,
          notes: (
            <>
              <p>
                Trace the four failure points in Panel A vs. their exact fixes in Panel B:
              </p>
              <ol>
                <li>
                  <strong>Mutable SQL table → Immutable Snapshot:</strong> Late-arriving telemetry and GDPR deletions mutate
                  yesterday’s table silently; pin the Iceberg/Delta snapshot ID inside the run manifest.
                </li>
                <li>
                  <strong><code>pip install pandas</code> → Lockfile / Digest:</strong> Minor library bumps change{' '}
                  <code>groupby(dropna=...)</code> or float sorting ties.
                </li>
                <li>
                  <strong>Out-of-order cells → Seeded DAG + pytest:</strong> Run unit tests checking invariant sums, null
                  rates, and SRM gates inside CI before rendering.
                </li>
                <li>
                  <strong>Manual screenshot copy-paste → Quarto render:</strong> Tables, charts, and prose numbers pull
                  directly from code outputs so text never disagrees with plots!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ds-08-rap-statetrace',
          title: 'Failure Trace: How 3 Unpinned Steps Silently Flip a Forecast by 14%',
          subtitle:
            'Stepping through a real analytics postmortem showing how silent state bugs compound—and where contracts catch them',
          tag: 'Mechanism · State Trace',
          takeaway:
            'Silent failures rarely crash with exceptions; they pass through quietly as plausible-looking numbers unless assertions fail loudly.',
          visual: (
            <StateTrace
              title="Tracing Silent Metric Corruption vs. RAP Guardrails"
              columns={['Pipeline Stage', 'Ad-Hoc Notebook State', 'Delta / Impact']}
              steps={[
                {
                  label: '1. Clean Baseline',
                  status: 'ok',
                  summary: 'Initial run in January on clean snapshot computes churn rate = 8.2% accurately.',
                  state: {
                    Data_Snapshot: 'mutable_users_live',
                    Null_Rate_PlanTier: '0.4%',
                    Seed_Split: 'unseeded shuffle()',
                    Reported_Churn: '8.20%',
                  },
                },
                {
                  label: '2. Upstream Schema Drift',
                  status: 'fault',
                  summary: 'Billing service renames "pro_annual" to "pro_yr", causing LEFT JOIN miss and NULL Spike (18%)!',
                  state: {
                    Data_Snapshot: 'mutable_users_live (mutated)',
                    Null_Rate_PlanTier: '18.2% (SILENT!)',
                    Seed_Split: 'unseeded shuffle()',
                    Reported_Churn: '11.40% (+3.2 pp drift)',
                  },
                },
                {
                  label: '3. Out-of-Order Cell + Unseeded Split',
                  status: 'fault',
                  summary: 'Analyst re-runs filtering cell twice and uses unseeded train_test_split; churn forecast jumps +14%!',
                  state: {
                    Data_Snapshot: 'mutable_users_live (mutated)',
                    Null_Rate_PlanTier: '18.2% (filtered out!)',
                    Seed_Split: 'random_state=None',
                    Reported_Churn: '22.30% (CORRUPTED!)',
                  },
                },
                {
                  label: '4. Contract + Quarto Recovery',
                  status: 'ok',
                  summary: 'Data contract aborts on Null_Rate > 2% (before modeling); pinned snapshot + Quarto restores exact 8.20%.',
                  state: {
                    Data_Snapshot: 'iceberg://users@snap_9941',
                    Null_Rate_PlanTier: '0.4% (Contract PASS)',
                    Seed_Split: 'default_rng(20250115)',
                    Reported_Churn: '8.20% (Byte-exact)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice step 2 and step 3: <strong>neither bug raised a Python exception!</strong> Dropping NULL rows silently
                shrank the denominator, making churn look twice as high while looking completely normal to anyone reading only
                the final slide. Fail-loud data contracts (step 4) catch schema breaks immediately at ingestion.
              </p>
            </>
          ),
        },
        {
          id: 'ds-08-rap-code-check',
          title: 'Deterministic Manifest Code & Retrieval Check',
          subtitle:
            'Inspecting a snapshot-pinned, seeded evaluation harness and spotting reproducibility anti-patterns',
          tag: 'Concept · Code & Check',
          takeaway:
            'Emit a JSON provenance manifest (snapshot URI, code SHA, package lock hash, seed) alongside every decision memo.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Snapshot-Pinned, Seeded Eval Manifest for Quarto"
                filename="repro_eval.py"
                language="python"
                code={QUARTO_PIPELINE_CODE}
                steps={[
                  {
                    title: 'Explicit RNG & immutable snapshot guard',
                    lines: [3, 4, 5],
                    explanation:
                      'Refuses to run against mutable table names; initializes isolated NumPy Generator with an explicit seed.',
                  },
                  {
                    title: 'Cluster/prompt-level deterministic bootstrap',
                    lines: [8, 9, 10, 11, 12],
                    explanation:
                      'Resamples at the independent prompt level rather than individual token/row level, yielding reproducible 95% CIs.',
                  },
                  {
                    title: 'Provenance manifest for Quarto rendering',
                    lines: [13, 14, 15, 16, 17, 18, 19, 20],
                    explanation:
                      'Records snapshot ID, seed, and code SHA alongside metrics so anyone can audit or reproduce the exact report.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="A data scientist commits a clean Jupyter notebook (.ipynb) to Git without a lockfile, querying 'SELECT * FROM events WHERE ds >= CURRENT_DATE - 14', and uses Python's built-in set() iteration before a train/test split. Six months later, another engineer re-runs the notebook and gets a different AUC. Which combination of non-reproducible bugs caused the drift?"
                scenario="Git-committed notebook with unpinned query, no lockfile, and Python set() ordering."
                options={[
                  {
                    id: 'a',
                    label: 'Relative date window (CURRENT_DATE shifts daily), unpinned dependencies, and non-deterministic PYTHONHASHSEED set() iteration order before splitting.',
                  },
                  { id: 'b', label: 'Git strips random seeds from .ipynb JSON metadata on commit.' },
                  { id: 'c', label: 'Quarto only supports SQL; Python notebooks cannot be made deterministic.' },
                  { id: 'd', label: 'AUC is inherently random unless computed with Cohen’s κ.' },
                ]}
                correctId="a"
                explanation="Three classic reproducibility traps at once: (1) CURRENT_DATE shifts every day instead of pinning fixed date bounds + immutable snapshot IDs; (2) no lockfile means library versions drift; (3) Python randomizes PYTHONHASHSEED across processes, so iterating a set() before slicing/splitting scrambles row order!"
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that subtle Python trap: <code>list(my_set)</code> produces a <strong>different order</strong> on every
                fresh Python invocation because <code>PYTHONHASHSEED</code> is randomized at interpreter startup! Always sort
                keys deterministically (<code>sorted(my_set)</code>) or hash-split by immutable entity ID.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ds-08-ai-eval-statistics',
      number: '8.1.2',
      title: 'Statistical Analysis of LLM & AI Eval Harnesses',
      depth: 'mechanism',
      summary:
        'Replacing naive benchmark percentages with rigorous eval statistics: Cohen’s κ and Krippendorff’s α for rater reliability, Rogan–Gladen LLM-judge bias calibration, Chen et al.’s unbiased pass@k, and prompt-clustered / paired confidence bounds.',
      prerequisites: ['Chapter 4 (Confidence Intervals, Hypothesis Testing, Bootstrap)'],
      terms: [
        'Cohen’s κ & Krippendorff’s α',
        'Rogan–Gladen Judge Calibration',
        'Unbiased pass@k Estimator',
        'Clustered Prompt SEs & Paired Eval Tests',
      ],
      slides: [
        {
          id: 'ds-08-eval-primer',
          title: 'Why Benchmark Leaderboards Fool Teams: AI Eval Statistics Primer',
          subtitle:
            'Accounting for human disagreement, biased LLM judges, multi-sample pass@k combinatorics, and prompt-level correlation',
          tag: 'Mechanism · Primer',
          fragments: 2,
          takeaway:
            'An eval score without error bars, rater reliability κ, or judge calibration confuses prompt-sampling noise and judge leniency with real model progress.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: Is Model B (+1.5% on 300 Prompts) Actually Better?</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Model A scores <strong>74.0%</strong> and Model B scores <strong>75.5%</strong> on a 300-prompt coding/RAG
                  eval graded by GPT-judge. Wait: (1) on 300 prompts, binomial SE alone is{' '}
                  <MathFormula tex="\pm 2.5\text{ pp}" /> (<MathFormula tex="\pm 5\text{ pp}" /> CI!); (2) what if the LLM
                  judge prefers verbose answers (false positives)?; (3) what if 5 sub-questions share the same prompt?
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Agreement &amp; Judge Calibration</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Cohen’s <MathFormula tex="\kappa" />:</strong> Chance-corrected agreement between two raters:{' '}
                        <MathFormula tex="\kappa = \frac{p_o - p_e}{1 - p_e}" /> (handles 2 raters; use{' '}
                        <strong>Krippendorff’s <MathFormula tex="\alpha" /></strong> for 3+ raters or missing labels).
                      </li>
                      <li>
                        <strong>Judge Calibration (Rogan–Gladen):</strong> Uses a human-labeled calibration subset to measure
                        judge sensitivity <MathFormula tex="q_1" /> and specificity <MathFormula tex="q_0" />, correcting raw
                        pass rate <MathFormula tex="\hat{p}_{\text{raw}}" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. pass@k &amp; Error Bars (Miller 2024)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Unbiased <code>pass@k</code> (Chen et al.):</strong> Draw <MathFormula tex="n \ge k" /> samples
                        per task, count <MathFormula tex="c" /> passes, compute{' '}
                        <MathFormula tex="1 - \binom{n-c}{k}/\binom{n}{k}" />.
                      </li>
                      <li>
                        <strong>Clustered &amp; Paired SEs:</strong> Multi-turn or multi-seed runs per prompt violate i.i.d.;
                        cluster SEs at the prompt level and compare A vs. B via <strong>paired differences</strong>!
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
                Notice why <strong>paired</strong> comparison is a superpower in AI evals (Miller 2024, Anthropic): if you run
                both Model A and Model B on the <em>exact same 300 prompts</em>, hard prompts fail for both and easy prompts
                pass for both. Taking per-prompt differences <MathFormula tex="d_i = s_{B,i} - s_{A,i}" /> cancels shared
                prompt difficulty variance—often shrinking the standard error by 2×–4× compared to unpaired CIs!
              </p>
            </>
          ),
          terms: [
            'Cohen’s κ & Krippendorff’s α',
            'Rogan–Gladen Judge Calibration',
            'Unbiased pass@k Estimator',
            'Clustered Prompt SEs & Paired Eval Tests',
          ],
        },
        {
          id: 'ds-08-eval-svg',
          title: 'Visualizing Judge Calibration & Prompt-Clustered Error Bars',
          subtitle:
            'How Rogan–Gladen removes judge leniency bias and why prompt clustering prevents fake significance',
          tag: 'Mechanism · Visual',
          takeaway:
            'Never compare two models with different LLM judges—or trust an uncalibrated judge whose false-positive rate shifts across verbose outputs.',
          visual: <JudgeCalibrationSvg />,
          notes: (
            <>
              <p>
                Examine both panels:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Rogan–Gladen):</strong> Notice the denominator <MathFormula tex="q_1 + q_0 - 1" /> (Youden’s
                  J statistic). As a judge gets noisier (<MathFormula tex="q_1 + q_0 \to 1" />), dividing by a tiny
                  denominator amplifies uncertainty—so a weak judge needs a <em>much larger</em> human calibration set{' '}
                  <MathFormula tex="m" /> to keep CIs narrow!
                </li>
                <li>
                  <strong>Panel B (Clustered SEs):</strong> If you evaluate 200 questions grouped into 40 reading passages (5
                  questions per passage, <MathFormula tex="\text{ICC} = 0.40" />), the Design Effect is{' '}
                  <MathFormula tex="\text{DEFF} = 1 + (5-1)(0.40) = 2.60" />. Ignoring clustering shrinks your standard error
                  by <MathFormula tex="\sqrt{2.60} = 1.61\times" />, turning noisy differences into false discoveries!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ds-08-eval-worked-math',
          title: 'Hand Calculations: κ Paradox, Rogan–Gladen & Unbiased pass@k',
          subtitle:
            'Working all three eval formulas by hand on small concrete tables',
          tag: 'Mechanism · Worked Math',
          fragments: 2,
          takeaway:
            '80% raw agreement can hide κ = 0.29 under class imbalance; naive pass@k over- or under-estimates true combinatorial pass@k when n is finite.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      A. Cohen’s κ Prevalence Paradox (100 Items)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Suppose 100 prompts are graded Safe/Unsafe: Both Yes = <strong>75</strong>, Rater1-Yes/Rater2-No ={' '}
                      <strong>10</strong>, Rater1-No/Rater2-Yes = <strong>10</strong>, Both No = <strong>5</strong>.<br />
                      1. Raw agreement: <MathFormula tex="p_o = (75 + 5)/100 = \mathbf{0.80}" /> (80%!).<br />
                      2. Marginals: Both raters say Yes <MathFormula tex="85/100 = 0.85" />, No <MathFormula tex="0.15" />.<br />
                      3. Chance agreement: <MathFormula tex="p_e = 0.85^2 + 0.15^2 = 0.7225 + 0.0225 = \mathbf{0.745}" />.<br />
                      4. <MathFormula tex="\kappa = \frac{0.80 - 0.745}{1 - 0.745} = \frac{0.055}{0.255} = \mathbf{0.216}" /> (Fair—barely above chance!).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      B. Rogan–Gladen &amp; Unbiased pass@k
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>1. Judge Calibration:</strong> Raw judge pass rate <MathFormula tex="\hat{p}_{\text{raw}} = 0.72" />.
                      Human audit finds <MathFormula tex="q_1 = 0.90" />, <MathFormula tex="q_0 = 0.70" /> (lenient!).<br />
                      <MathFormula tex="\hat{\theta} = \frac{0.72 + 0.70 - 1}{0.90 + 0.70 - 1} = \frac{0.42}{0.60} = \mathbf{0.70}" />{' '}
                      (Or if <MathFormula tex="\hat{p}_{\text{raw}}=0.45, q_1=0.90, q_0=0.70 \implies \frac{0.15}{0.60}=\mathbf{0.25}" /> — 20 pp raw inflation!).<br />
                      <strong>2. pass@2 with <MathFormula tex="n=4, c=1" /> passing:</strong><br />
                      Naive <MathFormula tex="1 - (1 - 1/4)^2 = \mathbf{0.4375}" />.<br />
                      Unbiased <MathFormula tex="1 - \frac{\binom{3}{2}}{\binom{4}{2}} = 1 - \frac{3}{6} = \mathbf{0.5000}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look closely at the <code>pass@2</code> example (<MathFormula tex="n=4, c=1" />): why is unbiased{' '}
                <code>pass@2</code> equal to <strong>0.5000</strong> while naive <MathFormula tex="1 - (3/4)^2" /> gives{' '}
                <strong>0.4375</strong>? Because naive assumes sampling <em>with</em> replacement (allowing you to draw the same
                failing solution twice!), whereas <code>pass@k</code> draws <MathFormula tex="k" /> distinct samples{' '}
                <em>without</em> replacement from your <MathFormula tex="n" /> completions!
              </p>
            </>
          ),
        },
        {
          id: 'ds-08-eval-sota-check',
          title: '2024–2026 SOTA Eval Confidence Bounds & Retrieval Check',
          subtitle:
            'Propagating human calibration variance into LLM-judge CIs (Lee et al. 2024) and verifying eval methodology',
          tag: 'SOTA · Check',
          takeaway:
            'Calibrated judge CIs must combine test-set binomial variance AND calibration-set variance in (q₁, q₀); shrinking m makes any test-set N → ∞ still uncertain!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Callout kind="research" title="Lee et al. (2024) &amp; Miller (2024): Complete Eval Uncertainty">
                Two common leaderboard bugs in 2024–2026 LLM engineering: (1) treating <MathFormula tex="(q_1, q_0)" /> as exact
                constants when they were estimated on only <MathFormula tex="m = 100" /> human-audited prompts—ignoring{' '}
                <MathFormula tex="\text{Var}(\hat{q}_1), \text{Var}(\hat{q}_0)" /> severely under-covers true accuracy; and (2)
                reporting unpaired CIs when a paired McNemar / paired prompt-t-test would isolate real model deltas cleanly.
              </Callout>

              <CheckQuestion
                prompt="An AI team evaluates a new RAG pipeline on N = 5,000 queries using an LLM Judge calibrated on m = 50 human-labeled queries (where q₁ = 0.85, q₀ = 0.75). They report 'True accuracy = 78.0% ± 1.1%' using only the binomial formula 1.96·√(p(1−p)/5000). Why is ±1.1% dangerously overconfident?"
                scenario="N = 5,000 test queries, m = 50 human calibration labels, q₁ = 0.85, q₀ = 0.75."
                options={[
                  { id: 'a', label: 'N = 5,000 is too small for the Central Limit Theorem; use pass@k instead.' },
                  { id: 'b', label: 'Cohen’s κ should replace the binomial standard error whenever accuracy > 70%.' },
                  {
                    id: 'c',
                    label: 'The Rogan–Gladen correction divides by (q₁ + q₀ − 1) = 0.60 and depends on q̂₁, q̂₀ estimated from just m = 50 human labels—calibration error alone adds ~±10 pp of irreducible uncertainty!',
                  },
                  { id: 'd', label: 'Paired bootstrap eliminates calibration error automatically when N ≥ 5,000.' },
                ]}
                correctId="c"
                explanation="Even if you ran the LLM judge on N = 1,000,000 queries, the calibration uncertainty from m = 50 human labels (divided by Youden's J = 0.60) creates a massive uncertainty floor (~±10 percentage points!). Valid CIs for calibrated judges must propagate both test-set variance and human calibration variance."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the practical takeaway for AI eval design: invest in a <strong>larger, stratified human calibration set</strong>{' '}
                (<MathFormula tex="m \ge 300\text{--}500" />) and monitor whether judge sensitivity/specificity shifts when a
                new model changes response length or formatting!
              </p>
            </>
          ),
          references: [
            {
              label: 'Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations',
              authors: 'E. Miller',
              venue: 'Anthropic Research',
              year: 2024,
              note: 'Derives CLT, clustered prompt SEs, and paired eval significance testing for LLM benchmarks.',
            },
            {
              label: 'Evaluating Large Language Models with Calibrated LLM Judges',
              authors: 'C. Lee et al.',
              venue: 'arXiv / ICML Workshop',
              year: 2024,
              note: 'Adapts Rogan–Gladen prevalence correction and combined calibration + test confidence intervals to LLM judges.',
            },
          ],
        },
      ],
    },
  ],
};
