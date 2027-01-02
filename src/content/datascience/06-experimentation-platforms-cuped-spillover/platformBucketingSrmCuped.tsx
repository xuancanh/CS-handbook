import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function PlatformLayersSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Experimentation platform architecture showing salted MurmurHash3 orthogonal layers, triggering logs, and SRM chi-square gatekeeper"
    >
      <defs>
        <marker id="expArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      {/* Step 1: User Request */}
      <rect x="14" y="56" width="136" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="82" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        User Request
      </text>
      <text x="82" y="100" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        user_id = 91842
      </text>
      <text x="82" y="118" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Sticky across sessions
      </text>
      <text x="82" y="132" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        (no DB lookup needed)
      </text>

      {/* Step 2: Orthogonal Layers */}
      <rect x="182" y="14" width="278" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="321" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Layer 1: Search Ranking (salt = &quot;rank_v4&quot;)
      </text>
      <text x="321" y="52" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        hash(&quot;rank_v4:&quot; + uid) % 10000 = 4,120
      </text>
      <text x="321" y="70" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Buckets 0..4999 = Control | 5000..9999 = Exp A
      </text>
      <text x="321" y="86" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Independent of Layer 2 via distinct salt!
      </text>

      <rect x="182" y="114" width="278" height="84" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="321" y="134" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Layer 2: Checkout UI (salt = &quot;pay_v9&quot;)
      </text>
      <text x="321" y="152" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        hash(&quot;pay_v9:&quot; + uid) % 10000 = 8,703
      </text>
      <text x="321" y="170" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Mutually Exclusive Domain: Exp B (0..1999) vs C (2000..3999)
      </text>
      <text x="321" y="186" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--teal)">
        100% traffic reused safely across orthogonal layers
      </text>

      {/* Arrows */}
      <line x1="152" y1="90" x2="179" y2="58" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#expArr)" />
      <line x1="152" y1="115" x2="179" y2="150" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#expArr)" />

      {/* Step 3: Trigger Logging */}
      <rect x="492" y="34" width="144" height="146" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="564" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Trigger Logging
      </text>
      <text x="564" y="78" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Log exposure ONLY at
      </text>
      <text x="564" y="92" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        point of divergence!
      </text>
      <rect x="504" y="106" width="120" height="58" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="564" y="124" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">
        Counterfactual Log
      </text>
      <text x="564" y="139" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Prevents dilution from
      </text>
      <text x="564" y="152" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        untriggered users
      </text>

      <line x1="462" y1="58" x2="489" y2="85" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#expArr)" />
      <line x1="462" y1="152" x2="489" y2="128" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#expArr)" />

      {/* Step 4: SRM Gate */}
      <rect x="664" y="42" width="142" height="130" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="735" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        SRM χ² Gatekeeper
      </text>
      <text x="735" y="86" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        ∑ (O_k − E_k)² / E_k
      </text>
      <text x="735" y="108" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--danger)">
        p_SRM &lt; 0.001 → HALT
      </text>
      <text x="735" y="126" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Catches telemetry loss,
      </text>
      <text x="735" y="140" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        bot bias, redirect drops,
      </text>
      <text x="735" y="154" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        &amp; cache pollution
      </text>

      <line x1="638" y1="107" x2="661" y2="107" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#expArr)" />
    </svg>
  );
}

function CupedGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="CUPED variance reduction comparing raw high-variance metric against residualized Y_cv = Y - theta(X - Xbar)"
    >
      {/* Left: Scatter Y vs X */}
      <rect x="14" y="10" width="388" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Subtracting Pre-Experiment Baseline Variation
      </text>
      <text x="30" y="45" fontSize="9" fill="var(--text-muted)">
        Users who spent heavily pre-test (X) also spend heavily during test (Y)
      </text>
      <line x1="48" y1="158" x2="380" y2="158" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="48" y1="58" x2="48" y2="158" stroke="var(--border-strong)" strokeWidth="1.3" />
      {/* Regression slope theta */}
      <line x1="58" y1="146" x2="368" y2="68" stroke="var(--teal)" strokeWidth="2.2" />
      {/* Control points */}
      {[
        [90, 134], [130, 128], [175, 114], [220, 108], [265, 92], [315, 84],
      ].map(([cx, cy], i) => (
        <circle key={`c-${i}`} cx={cx} cy={cy} r="4" fill="var(--text-muted)" />
      ))}
      {/* Treated points slightly above line */}
      {[
        [105, 118], [150, 104], [195, 96], [240, 82], [285, 74], [335, 62],
      ].map(([cx, cy], i) => (
        <circle key={`t-${i}`} cx={cx} cy={cy} r="4" fill="var(--accent)" />
      ))}
      <text x="214" y="174" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Pre-Experiment Covariate X (or ML CUPAC Ŷ_pre)
      </text>

      {/* Right: Variance collapse */}
      <rect x="418" y="10" width="388" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Residualized Distribution: Var Shrinks by (1 − ρ²)
      </text>
      <text x="434" y="45" fontSize="9" fill="var(--text-muted)">
        Same unbiased mean Δ, dramatically narrower 95% confidence interval
      </text>
      <line x1="444" y1="154" x2="782" y2="154" stroke="var(--border-strong)" strokeWidth="1.3" />
      {/* Wide Raw Curve */}
      <path
        d="M 456 154 C 498 152 544 126 613 102 C 682 126 728 152 770 154 Z"
        fill="var(--warn-soft)"
        fillOpacity="0.5"
        stroke="var(--warn)"
        strokeWidth="2"
      />
      {/* Narrow CUPED Curve */}
      <path
        d="M 544 154 C 574 148 594 84 613 62 C 632 84 652 148 682 154 Z"
        fill="var(--ok-soft)"
        fillOpacity="0.65"
        stroke="var(--ok)"
        strokeWidth="2.4"
      />
      <text x="613" y="55" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Y^cv = Y − θ(X − X̄)
      </text>
      <rect x="454" y="162" width="316" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="612" y="175.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sample-Size Speedup = 1 / (1 − ρ²) | Unbiased: E[Δ^cv] = E[Δ]
      </text>
    </svg>
  );
}

const BUCKET_SRM_CODE = `import hashlib
from scipy.stats import chisquare

def assign_bucket(entity_id: str, layer_salt: str, num_buckets: int = 10_000) -> int:
    """Deterministic salted hash: sticky per entity, orthogonal across layer_salt."""
    digest = hashlib.sha256(f"{layer_salt}:{entity_id}".encode("utf-8")).digest()
    return int.from_bytes(digest[:8], "big") % num_buckets

def check_srm(observed_counts: list[int], target_weights: list[float]) -> dict:
    """Gatekeeper: halt experiment evaluation whenever p_SRM < 0.001."""
    total = sum(observed_counts)
    expected = [total * w / sum(target_weights) for w in target_weights]
    chi2_stat, p_val = chisquare(f_obs=observed_counts, f_exp=expected)
    return {
        "chi2": round(float(chi2_stat), 3),
        "p_srm": float(p_val),
        "status": "CRITICAL_SRM" if p_val < 1e-3 else "OK",
    }`;

export const platformBucketingSrmCupedTopic: Topic = {
  id: 'ds-06-platform-bucketing-srm-cuped',
  number: '6.1',
  title: 'Hash-Bucketing, SRM Forensics & CUPED/CUPAC Variance Reduction',
  summary:
    'Production experimentation platform architecture: deterministic salted hash-bucketing, orthogonal experiment layers vs. mutual exclusion domains, counterfactual triggering, Sample Ratio Mismatch (SRM) chi-square forensics, and CUPED/CUPAC variance reduction mathematics.',
  status: 'ready',
  sections: [
    {
      id: 'ds-06-bucketing-srm',
      number: '6.1.1',
      title: 'Deterministic Hash-Bucketing, Orthogonal Layers & SRM Forensics',
      depth: 'mechanism',
      summary:
        'How large-scale platforms run thousands of concurrent experiments on overlapping traffic via salted hashing, isolate trigger dilution, and automatically catch broken randomization via Sample Ratio Mismatch.',
      prerequisites: ['Chapter 4 (Chi-Square Goodness-of-Fit & Hypothesis Testing)'],
      terms: [
        'Deterministic Salted Hash-Bucketing',
        'Orthogonal Experiment Layers',
        'Mutually Exclusive Domains',
        'Triggering & Counterfactual Logging',
        'Sample Ratio Mismatch (SRM)',
      ],
      slides: [
        {
          id: 'ds-06-platform-primer',
          title: 'Scaling to 1,000+ Concurrent Tests & Vocabulary Primer',
          subtitle:
            'Why random number generators fail in production—and how hashing, layers, and SRM keep platforms trustworthy',
          tag: 'Mechanism · Primer',
          fragments: 2,
          takeaway:
            'Salted hashing guarantees deterministic stickiness per user and statistical independence across orthogonal layers, while SRM checks verify that observed counts match target splits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: Running 500 Tests Without Partitioning Traffic to Zero</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  If a company has 10M users and splits traffic non-overlappingly across 500 experiments, each test gets only
                  20,000 users—starving statistical power! Worse, calling <code>rand()</code> on every page load flips a user
                  between Treatment and Control mid-session. How do Google, Netflix, and Meta run thousands of tests cleanly?
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Bucketing &amp; Layering Vocabulary</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Salted Hash-Bucketing:</strong> Compute <code>hash(layer_salt + user_id) % 10000</code>. Zero
                        database state required, 100% deterministic across microservices.
                      </li>
                      <li>
                        <strong>Orthogonal Layers:</strong> Distinct salts produce uncorrelated bucket numbers across layers,
                        letting every layer reuse 100% of users independently.
                      </li>
                      <li>
                        <strong>Mutual Exclusion Domain:</strong> Experiments sharing the <em>same</em> salt and disjoint bucket
                        ranges (e.g., two checkout layout tests that would collide visually).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Triggering &amp; SRM Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Triggering:</strong> Restricting analysis to users who actually reached the code path where
                        Control and Treatment diverge (eliminates dilution noise).
                      </li>
                      <li>
                        <strong>Sample Ratio Mismatch (SRM):</strong> Statistically significant discrepancy (<MathFormula tex="p < 0.001" />)
                        between realized arm counts and configured traffic weights—the #1 signal of silent selection bias.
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
                Notice why <strong>layer salt</strong> is essential: if two teams hashed raw <code>user_id</code> without distinct
                layer salts, every user in bucket 0–4999 of Experiment A would also fall into bucket 0–4999 of Experiment B—creating
                100% confounding between tests! Adding a unique layer salt scrambles buckets across layers so exposure in Layer 1
                is statistically independent of Layer 2.
              </p>
              <Callout kind="invariant" title="Never Trigger on Post-Treatment Events">
                Only trigger a user if the decision point occurs <em>before</em> treatment changes user behavior. For example,
                triggering "users who clicked Checkout" when Treatment alters the Product Page above Checkout creates massive
                post-treatment selection bias (and triggers an SRM!).
              </Callout>
            </>
          ),
          terms: [
            'Deterministic Salted Hash-Bucketing',
            'Orthogonal Experiment Layers',
            'Mutually Exclusive Domains',
            'Triggering & Counterfactual Logging',
            'Sample Ratio Mismatch (SRM)',
          ],
        },
        {
          id: 'ds-06-platform-layers-svg',
          title: 'Platform Architecture: Salted Layers, Triggering & SRM Gate',
          subtitle:
            'Tracing one user request through orthogonal hash rings, counterfactual trigger logs, and automated SRM auditing',
          tag: 'Mechanism · Architecture',
          takeaway:
            'Orthogonal layers multiply effective traffic capacity; automated SRM χ² gates stop broken experiments before flawed metrics reach product reviews.',
          visual: <PlatformLayersSvg />,
          notes: (
            <>
              <p>
                Follow user <code>91842</code> from left to right:
              </p>
              <ol>
                <li>
                  In <strong>Layer 1</strong> (<code>rank_v4</code>), the hash maps to bucket <code>4,120</code> (Control).
                </li>
                <li>
                  In <strong>Layer 2</strong> (<code>pay_v9</code>), the different salt maps the <em>same</em> user to bucket{' '}
                  <code>8,703</code>, completely independent of Layer 1.
                </li>
                <li>
                  <strong>Trigger Logging</strong> emits an exposure event only if the user hits the counterfactual divergence point.
                </li>
                <li>
                  Before any metric p-value is displayed, the <strong>SRM Gatekeeper</strong> runs a{' '}
                  <MathFormula tex="\chi^2" /> goodness-of-fit test on triggered counts. At Microsoft and LinkedIn, ~6%–10% of
                  production experiments exhibit SRM!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ds-06-srm-worked-math',
          title: 'SRM Forensics: Hand Calculation & Root-Cause Triage Taxonomy',
          subtitle:
            'Computing χ² = 32.0 by hand and diagnosing the 4 classic engineering bugs behind Sample Ratio Mismatch',
          tag: 'Internals · Forensics',
          fragments: 2,
          takeaway:
            'Even an apparently small 52% vs. 48% split across 20,000 users yields χ² = 32.0 (p = 1.54×10⁻⁸), proving non-random attrition.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">A. Hand Calculation (50/50 Split, N = 20,000)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Observed: <MathFormula tex="O_C = 10{,}400" />, <MathFormula tex="O_T = 9{,}600" /> (52% / 48%).<br />
                      Expected under 50/50: <MathFormula tex="E_C = E_T = 10{,}000" />.<br />
                      <MathFormula
                        tex="\chi^2 = \frac{(10400 - 10000)^2}{10000} + \frac{(9600 - 10000)^2}{10000} = 16 + 16 = \mathbf{32.0}"
                        display
                      />
                      With <MathFormula tex="df = 1" />, <MathFormula tex="Z = \sqrt{32.0} = 5.66 \implies p = \mathbf{1.54 \times 10^{-8}}" />!
                      That is 8 orders of magnitude below <MathFormula tex="0.001" />.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      B. Top 4 Production SRM Root Causes (Fabijan et al.)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>Redirect / Latency Drop:</strong> Treatment adds 300ms redirect; impatient low-intent users
                        bounce before the exposure beacon fires!
                      </li>
                      <li>
                        <strong>Asymmetric Telemetry / Crash:</strong> New SDK crashes in Treatment before logging exposure,
                        dropping crashing users from Treatment’s denominator.
                      </li>
                      <li>
                        <strong>Bot / Outlier Filtering:</strong> Treatment changes user behavior (e.g., rapid refresh), causing
                        downstream anti-bot filters to drop Treatment users unequally.
                      </li>
                      <li>
                        <strong>Carryover / Residual Buckets:</strong> Reusing a salt without flushing client-side caches.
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
                Notice why human intuition fails on SRM: "52% vs. 48% looks almost 50/50!" At <MathFormula tex="N = 200" />, 104
                vs. 96 is harmless noise (<MathFormula tex="\chi^2 = 0.64, p = 0.42" />). At <MathFormula tex="N = 20{,}000" />,
                the binomial standard deviation is just <MathFormula tex="\sqrt{20000 \cdot 0.25} = 70.7" /> users, so a
                400-user gap is a <strong>5.66σ</strong> impossibility!
              </p>
              <Callout kind="production" title="Segmenting SRM Pinpoints the Bug in Minutes">
                When SRM fires, immediately slice <MathFormula tex="O_T / (O_C + O_T)" /> by <strong>browser, OS, app version,
                and country</strong>. If SRM appears exclusively on Safari iOS 17 or Android v4.2, you instantly know which
                client code path dropped beacons or crashed!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Diagnosing Sample Ratio Mismatch in Online Controlled Experiments',
              authors: 'A. Fabijan, J. Gupchup, S. Gupta, J. Omhover, W. Qin, L. Vermeer & P. Dmitriev',
              venue: 'ACM KDD',
              year: 2019,
              note: 'Catalogs production SRM root causes and segmented chi-square triage.',
            },
          ],
        },
        {
          id: 'ds-06-bucketing-code-check',
          title: 'Production Bucketing & SRM Code + Retrieval Check',
          subtitle:
            'Inspecting deterministic salted hashing + scipy SRM gating, then diagnosing a production failure',
          tag: 'Internals · Code & Check',
          takeaway:
            'Always compute SRM before interpreting metrics; never use sequential/modulo IDs without cryptographic or Murmur3 mixing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Deterministic Salted Bucketing & SRM Gatekeeper"
                filename="exp_platform_gate.py"
                language="python"
                code={BUCKET_SRM_CODE}
                steps={[
                  {
                    title: 'Salted hash for layer orthogonality',
                    lines: [4, 5, 6, 7],
                    explanation:
                      'Prepending layer_salt before entity_id ensures independent bucket assignments across layers using MurmurHash3 or SHA-256.',
                  },
                  {
                    title: 'Modulo 10,000 basis-point ring',
                    lines: [7],
                    explanation:
                      'Mapping 64-bit hash integers to [0, 9999] gives 0.01% traffic resolution without storing per-user assignment tables.',
                  },
                  {
                    title: 'Chi-square SRM gatekeeper',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16, 17],
                    explanation:
                      'Compares observed triggered counts against target weights; p < 0.001 blocks automated metric readout until root cause is fixed.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="You launch a 50/50 test of a heavier ML recommendation model (+180ms p95 latency) that logs exposure only AFTER the ML server responds. Treatment shows +4.2% conversion (p = 0.002), but Control has 51,200 users and Treatment has 48,800 users (N = 100,000). What happened?"
                scenario="Expected 50,000 / 50,000; χ² = (1200²/50000) + (-1200²/50000) = 57.6 (p < 1e-13)."
                options={[
                  { id: 'a', label: 'Hash modulo bias skewed user IDs; switch from MurmurHash3 to SHA-256.' },
                  {
                    id: 'b',
                    label: 'Post-treatment trigger SRM: +180ms latency caused impatient/low-intent Treatment users to bounce before logging exposure, leaving artificially high-converting survivors in Treatment.',
                  },
                  { id: 'c', label: 'CUPED covariate imbalance lowered Treatment sample size; re-run with CUPAC.' },
                  { id: 'd', label: 'The +4.2% lift is valid because p = 0.002 < 0.05 outweighs SRM.' },
                ]}
                correctId="b"
                explanation="This is classic latency-induced survivorship bias masked as a conversion win! Logging exposure AFTER a latency-sensitive Treatment call drops slow-connection or low-intent Treatment users from the denominator. That boosts Treatment's conversion rate among survivors while triggering a massive SRM (χ² = 57.6). Log exposure BEFORE the Treatment/Control branch diverges."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>entity_id % 2</code> without hashing is dangerous too: sequential or odd/even IDs often correlate
                with signup cohort, bot accounts, or shard parity! Always apply a fast mixing hash (<code>MurmurHash3_x64_128</code>{' '}
                or <code>xxHash</code> or truncated <code>SHA-256</code>) over <code>f&quot;&#123;salt&#125;:&#123;entity_id&#125;&quot;</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ds-06-cuped-cupac',
      number: '6.1.2',
      title: 'CUPED & CUPAC Variance Reduction Mathematics',
      depth: 'internals',
      summary:
        'Using pre-experiment covariates (CUPED) and ML out-of-fold predictions (CUPAC) to strip baseline noise from A/B metrics—cutting experiment runtime by 2×–4× without introducing bias.',
      prerequisites: ['Section 6.1.1 (Platform Architecture)', 'Chapter 4 (Variance, Covariance, OLS)'],
      terms: [
        'CUPED (Controlled-experiment Using Pre-Experiment Data)',
        'CUPAC (Control Using Predictions as Covariates)',
        'Variance Reduction Factor (1 − ρ²)',
        'Lin (2013) Interacted Regression',
      ],
      slides: [
        {
          id: 'ds-06-cuped-primer',
          title: 'Why Metrics Are Noisy & CUPED/CUPAC Vocabulary',
          subtitle:
            'Removing persistent user-level baseline variance so small product improvements become detectable in days instead of months',
          tag: 'Internals · Primer',
          fragments: 2,
          takeaway:
            'Because pre-experiment covariates X are independent of random treatment assignment T, subtracting θ(X − X̄) cancels baseline noise without altering the expected treatment effect.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: Heavy-Tailed Revenue Needs 12 Weeks to Power</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Suppose average 14-day spend is $20 with huge standard deviation <MathFormula tex="\sigma = \$80" /> (most users
                  spend $0, whales spend $1,000). Detecting a +2% lift ($0.40) needs{' '}
                  <MathFormula tex="n \approx 16 \cdot (80 / 0.40)^2 = 640{,}000" /> users per arm! Yet most of that $80 variance
                  comes from <em>who the user already was before the test</em>.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. CUPED Vocabulary (Deng et al. 2013)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Pre-Experiment Covariate <MathFormula tex="X_i" />:</strong> Any metric measured strictly{' '}
                        <em>before</em> randomization (e.g., prior 14-day spend or logins), so{' '}
                        <MathFormula tex="\mathbb{E}[X \mid T=1] = \mathbb{E}[X \mid T=0]" />.
                      </li>
                      <li>
                        <strong>Control Variate <MathFormula tex="Y_i^{\text{cv}}" />:</strong>{' '}
                        <MathFormula tex="Y_i^{\text{cv}} = Y_i - \theta(X_i - \bar{X})" /> where <MathFormula tex="\bar{X}" /> is
                        the <em>pooled</em> grand mean across Control + Treatment.
                      </li>
                      <li>
                        <strong>Optimal <MathFormula tex="\theta^*" />:</strong>{' '}
                        <MathFormula tex="\text{Cov}(X, Y) / \text{Var}(X)" /> (pooled OLS slope!).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. CUPAC &amp; ML Regression Adjustment
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>CUPAC (DoorDash, Tang et al. 2020):</strong> Instead of a single raw pre-metric{' '}
                        <MathFormula tex="X_i" />, train an ML model (GBDT/ridge) on <em>pre-experiment features</em> to predict{' '}
                        <MathFormula tex="\hat{Y}_{\text{pre}}(Z_i)" />, then plug <MathFormula tex="\hat{Y}_{\text{pre}}" /> into
                        CUPED!
                      </li>
                      <li>
                        <strong>Speedup Factor:</strong> Variance drops to <MathFormula tex="(1 - \rho^2)\text{Var}(Y)" />,
                        cutting sample size by <MathFormula tex="1/(1-\rho^2)" /> (at <MathFormula tex="\rho=0.8" />,{' '}
                        <MathFormula tex="2.78\times" /> faster!).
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
                Notice why centering by the <strong>pooled</strong> mean <MathFormula tex="\bar{X}" /> (computed over both arms
                combined) is crucial: because <MathFormula tex="X" /> was measured pre-experiment, <MathFormula tex="\mathbb{E}[\bar{X}_T - \bar{X}_C] = 0" />,
                so subtracting <MathFormula tex="\theta(\bar{X}_T - \bar{X}_C)" /> cancels random pre-experiment imbalance{' '}
                <em>without</em> shifting the expected treatment effect!
              </p>
            </>
          ),
          terms: [
            'CUPED (Controlled-experiment Using Pre-Experiment Data)',
            'CUPAC (Control Using Predictions as Covariates)',
            'Variance Reduction Factor (1 − ρ²)',
          ],
        },
        {
          id: 'ds-06-cuped-visual',
          title: 'Visual Geometry of CUPED Residualization',
          subtitle:
            'How subtracting θ(X − X̄) removes between-user baseline spread while leaving the treatment shift intact',
          tag: 'Internals · Visual',
          takeaway:
            'CUPED projects out the predictable baseline component of Y along X, collapsing variance by ρ² while keeping Δ^cv unbiased.',
          visual: <CupedGeometrySvg />,
          notes: (
            <>
              <p>
                Look at Panel A and Panel B together:
              </p>
              <ul>
                <li>
                  In <strong>Panel A</strong>, treated users (blue) sit systematically slightly above control users (gray) at
                  every value of <MathFormula tex="X" />—yet vertically projecting all dots onto the <MathFormula tex="Y" />-axis
                  looks noisy because <MathFormula tex="X" /> spans a wide range!
                </li>
                <li>
                  In <strong>Panel B</strong>, subtracting the sloped baseline <MathFormula tex="\theta(X - \bar{X})" /> collapses
                  both clouds onto their residuals around the line. The mean gap <MathFormula tex="\Delta" /> stays identical,
                  while variance shrinks from <MathFormula tex="\sigma^2" /> to <MathFormula tex="(1 - \rho^2)\sigma^2" />.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ds-06-cuped-derivation',
          title: 'CUPED Exact Derivation & Worked Numerical Example',
          subtitle:
            'Minimizing Var(Y − θX) via calculus and computing an exact 1.96× experiment speedup by hand',
          tag: 'Internals · Derivation',
          fragments: 2,
          takeaway:
            'Setting d/dθ Var(Y − θX) = 0 yields θ* = Cov(X,Y)/Var(X), guaranteeing minimum variance (1 − ρ²)Var(Y) regardless of whether θ* is estimated on pooled data.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Derivation
                title="Deriving Optimal θ* and Variance Reduction (1 − ρ²)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define the CUPED-adjusted outcome and check unbiasedness',
                    tex: 'Y_i^{\\text{cv}} = Y_i - \\theta (X_i - \\bar{X}) \\implies \\mathbb{E}[\\bar{Y}_T^{\\text{cv}} - \\bar{Y}_C^{\\text{cv}}] = \\mathbb{E}[\\bar{Y}_T - \\bar{Y}_C] - \\theta\\underbrace{\\mathbb{E}[\\bar{X}_T - \\bar{X}_C]}_{=\\,0} = \\tau',
                    note: 'Randomization guarantees X has identical distribution in T and C, so unbiasedness holds for ANY constant θ!',
                  },
                  {
                    label: 'Expand the variance of Y − θX',
                    tex: '\\text{Var}(Y - \\theta X) = \\text{Var}(Y) + \\theta^2 \\text{Var}(X) - 2\\theta\\,\\text{Cov}(X, Y)',
                    note: 'Quadratic convex function in θ.',
                  },
                  {
                    label: 'Differentiate with respect to θ and set to zero',
                    tex: '\\frac{d}{d\\theta}\\text{Var}(Y - \\theta X) = 2\\theta\\,\\text{Var}(X) - 2\\,\\text{Cov}(X, Y) = 0 \\implies \\theta^* = \\frac{\\text{Cov}(X, Y)}{\\text{Var}(X)}',
                    note: 'θ* is literally the OLS slope of Y on X!',
                  },
                  {
                    label: 'Substitute θ* back to get minimum variance',
                    tex: '\\text{Var}(Y^{\\text{cv}}) = \\text{Var}(Y) - \\frac{\\text{Cov}(X,Y)^2}{\\text{Var}(X)} = \\text{Var}(Y)\\left(1 - \\rho_{XY}^2\\right)',
                    note: 'Here ρ_XY = Corr(X, Y). Required sample size n scales linearly with variance, so n_CUPED = n_raw · (1 − ρ²).',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Worked Example: ρ = 0.70 Speedup
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Suppose raw 14-day revenue has <MathFormula tex="\sigma_Y = \$40" />, pre-test 14-day revenue{' '}
                      <MathFormula tex="X" /> has <MathFormula tex="\sigma_X = \$35" />, and{' '}
                      <MathFormula tex="\text{Cov}(X,Y) = 980" />.<br />
                      1. Correlation: <MathFormula tex="\rho = \frac{980}{40 \cdot 35} = \mathbf{0.70}" />.<br />
                      2. Slope: <MathFormula tex="\theta^* = \frac{980}{35^2} = \mathbf{0.80}" />.<br />
                      3. Remaining variance: <MathFormula tex="1 - 0.70^2 = \mathbf{0.51}" /> (49% variance cut →{' '}
                      <strong>1.96× faster</strong> test!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title">Handling New Users With Missing X</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      What if 30% of users signed up <em>during</em> the test and have no pre-experiment history{' '}
                      <MathFormula tex="X_i" />? Never drop them! Impute missing <MathFormula tex="X_i" /> with a constant (e.g.
                      0 or <MathFormula tex="\bar{X}" />) AND add a missingness indicator <MathFormula tex="M_i \in \{0,1\}" /> to
                      your CUPED/CUPAC regression—missingness before treatment is independent of <MathFormula tex="T" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice step 1 of the derivation: CUPED is unbiased for <em>any</em> fixed <MathFormula tex="\theta" />—even if
                your <MathFormula tex="\theta^*" /> is slightly noisy, you never inject bias into the ATE! (Computing{' '}
                <MathFormula tex="\hat{\theta}" /> pooled across both arms rather than separately per arm prevents finite-sample
                peeking leakage.)
              </p>
            </>
          ),
        },
        {
          id: 'ds-06-cuped-traps-lin-check',
          title: 'Production Traps, Lin (2013) Regression & Retrieval Check',
          subtitle:
            'Avoiding post-treatment covariate leakage and using interacted regression for heterogeneous treatment lifts',
          tag: 'SOTA · Lin & Traps',
          takeaway:
            'Never feed post-randomization covariates into CUPED/CUPAC; use Lin (2013) interacted regression Y ~ T + X̃ + T·X̃ when variance or slopes differ by arm.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Lin (2013) &amp; CUPAC Production Best Practices</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div style={{ minWidth: 0, padding: '0.6rem', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.25rem' }}>
                      Lin (2013) Agnostic Estimator
                    </div>
                    <MathFormula tex="Y_i \sim \alpha + \tau T_i + \beta^\top (X_i - \bar{X}) + \gamma^\top T_i (X_i - \bar{X})" display />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      Centering <MathFormula tex="X_i - \bar{X}" /> makes <MathFormula tex="\hat{\tau}" /> exact ATE even under
                      heterogeneous effects and unequal arm sizes (<MathFormula tex="p \neq 0.5" />), with HC2/HC3 SEs never
                      worse than unadjusted!
                    </div>
                  </div>
                  <div style={{ minWidth: 0, padding: '0.6rem', background: 'var(--danger-soft)', borderRadius: 8, border: '1px solid var(--danger-border)' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--danger)', marginBottom: '0.25rem' }}>
                      Fatal Trap: Post-Treatment Leakage
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If <MathFormula tex="X_i" /> includes <em>even 1 hour</em> of post-assignment activity (or if a CUPAC ML
                      model was trained on post-assignment labels in the same experiment), <MathFormula tex="T" /> alters{' '}
                      <MathFormula tex="X" />, destroying <MathFormula tex="\mathbb{E}[\bar{X}_T - \bar{X}_C] = 0" /> and
                      biasing <MathFormula tex="\hat{\tau}" /> toward zero!
                    </div>
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="An engineer boosts CUPAC correlation from ρ = 0.55 to ρ = 0.88 by feeding 'number of searches during Day 1 of the experiment' into the CUPAC covariate model alongside pre-test features. What happens to the estimated treatment effect of a new Search Autocomplete UI?"
                scenario="Treatment improves Search Autocomplete starting at t = 0; CUPAC uses Day-1 searches as X."
                options={[
                  { id: 'a', label: 'Variance drops by 77% cleanly, making the +3% search lift 4× easier to detect.' },
                  { id: 'b', label: 'SRM fires automatically because Day-1 searches vary across arms.' },
                  { id: 'c', label: 'Lin (2013) interaction terms cancel any Day-1 post-treatment bias.' },
                  {
                    id: 'd',
                    label: 'Post-treatment leakage! Day-1 searches are affected by Treatment, so subtracting θ(X − X̄) strips away part of the true causal effect (biasing ATE).',
                  },
                ]}
                correctId="d"
                explanation="CUPED/CUPAC requires covariates X to be strictly unaffected by treatment (measured before randomization or invariant attributes). Because Treatment changes Day-1 searches, X is a post-treatment mediator—adjusting for it subtracts away the very treatment lift you want to measure!"
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice Freedman’s critique vs. Lin (2013): Freedman (2008) showed that un-interacted OLS (<MathFormula tex="Y \sim T + X" />)
                can occasionally have <em>higher</em> asymptotic variance than unadjusted difference-in-means when treatment
                allocations are unequal (<MathFormula tex="p \neq 0.5" />) and effects vary with <MathFormula tex="X" />. Lin
                (2013) proved that adding centered interactions <MathFormula tex="T_i(X_i - \bar{X})" /> guarantees asymptotic
                efficiency at least as good as unadjusted and standard CUPED!
              </p>
            </>
          ),
          terms: ['Lin (2013) Interacted Regression'],
          references: [
            {
              label: 'Improving the Sensitivity of Online Controlled Experiments by Utilizing Pre-Experiment Data',
              authors: 'A. Deng, Y. Xu, R. Kohavi & T. Walker',
              venue: 'ACM WSDM',
              year: 2013,
              note: 'Original CUPED paper at Microsoft.',
            },
            {
              label: 'Control Using Predictions as Covariates in Switchback & User Experiments (CUPAC)',
              authors: 'Y. Tang et al.',
              venue: 'DoorDash Engineering / KDD Workshop',
              year: 2020,
              note: 'Shows ML-predicted covariates outperform single pre-metrics.',
            },
          ],
        },
      ],
    },
  ],
};
