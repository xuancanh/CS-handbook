import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { GeneralizationAndMlopsDriftLab } from './labs/GeneralizationAndMlopsDriftLab';

function RocVsPrImbalanceSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of ROC curve staying unchanged at 0.964 AUC versus Precision-Recall curve collapsing from 0.96 at 50% prevalence to 0.19 at 0.1% fraud prevalence"
    >
      {/* Left: ROC Curve (Invariant to prevalence) */}
      <rect x="14" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="207" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. ROC Curve (Same at π = 50% AND π = 0.1%!)
      </text>
      <text x="207" y="48" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        TPR and FPR condition within each class — completely blind to base rate π
      </text>

      <rect x="64" y="60" width="144" height="120" fill="var(--bg-subtle)" stroke="var(--border)" />
      <line x1="64" y1="180" x2="208" y2="60" stroke="var(--border-strong)" strokeDasharray="3 3" />
      <path d="M 64 180 Q 74 78, 208 60" fill="none" stroke="var(--accent)" strokeWidth="2.6" />
      <circle cx="80" cy="84" r="5" fill="var(--warn)" stroke="#ffffff" strokeWidth="1.4" />
      <text x="136" y="197" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        FPR = FP / (FP + TN)
      </text>
      <text x="42" y="120" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 42 120)">
        TPR = TP / (TP + FN)
      </text>

      <rect x="224" y="68" width="160" height="104" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="304" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        ROC-AUC = 0.964
      </text>
      <text x="304" y="112" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        TPR = 80% · FPR = 2%
      </text>
      <text x="304" y="132" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Looks identically strong
      </text>
      <text x="304" y="148" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        whether fraud is 50% or 0.1%!
      </text>

      {/* Right: PR Curve (Collapses under 0.1% prevalence) */}
      <rect x="420" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="613" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Precision–Recall Curve (Exposes 0.1% Imbalance!)
      </text>
      <text x="613" y="48" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Precision = TP / (TP + FP) weights FP by (1 − π) / π = 999×
      </text>

      <rect x="470" y="60" width="144" height="120" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Balanced 50% PR curve (top) */}
      <path d="M 470 62 Q 584 68, 614 122" fill="none" stroke="var(--ok)" strokeWidth="2.1" strokeDasharray="4 2" />
      <text x="540" y="90" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        π = 50%
      </text>
      <text x="540" y="101" textAnchor="middle" fontSize="7.8" fontWeight="600" fill="var(--ok)">
        (PR-AUC ≈ 0.96)
      </text>

      {/* Imbalanced 0.1% PR curve (crashes low) */}
      <path d="M 470 76 Q 486 156, 614 176" fill="none" stroke="var(--danger)" strokeWidth="2.6" />
      <circle cx="585" cy="173" r="5" fill="var(--warn)" stroke="#ffffff" strokeWidth="1.4" />
      <text x="550" y="143" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        π = 0.1%
      </text>
      <text x="550" y="154" textAnchor="middle" fontSize="7.8" fontWeight="600" fill="var(--danger)">
        (PR-AUC ≈ 0.19)
      </text>

      <text x="542" y="197" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Recall = TPR
      </text>
      <text x="448" y="120" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 448 120)">
        Precision
      </text>

      <rect x="630" y="68" width="160" height="104" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="710" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Precision = 3.85%
      </text>
      <text x="710" y="112" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        80 TP vs. 1,998 FP!
      </text>
      <text x="710" y="132" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        25 false alarms for every
      </text>
      <text x="710" y="148" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        1 real fraud alert!
      </text>
    </svg>
  );
}

function FeatureStoreArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dual-tier Feature Store architecture with single feature registry feeding both Parquet/Iceberg offline store and Redis/DynamoDB online store"
    >
      <defs>
        <marker id="fs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fs-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Sources */}
      <rect x="14" y="28" width="154" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="91" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Event Stream (Kafka)
      </text>
      <text x="91" y="70" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Change Data Capture
      </text>
      <text x="91" y="84" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (CDC) + click logs
      </text>

      <rect x="14" y="126" width="154" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="91" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Data Warehouse
      </text>
      <text x="91" y="168" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Batch backfills &amp;
      </text>
      <text x="91" y="182" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        delayed chargebacks
      </text>

      {/* Arrows into Transform */}
      <line x1="168" y1="64" x2="206" y2="96" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#fs-arr)" />
      <line x1="168" y1="162" x2="206" y2="128" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#fs-arr)" />

      {/* Center: Shared Feature Registry & Transform */}
      <rect x="212" y="42" width="188" height="144" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="306" y="68" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        Unified Feature Registry
      </text>
      <text x="306" y="86" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Single transform code path
      </text>
      <rect x="222" y="98" width="168" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="306" y="115" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Flink / Spark / Shared Code
      </text>
      <text x="306" y="130" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Versioned FeatureView v4
      </text>
      <text x="306" y="164" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--purple)">
        Stops logic skew at source
      </text>

      {/* Dual write arrows */}
      <line x1="400" y1="84" x2="442" y2="62" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#fs-arr)" />
      <line x1="400" y1="142" x2="442" y2="164" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#fs-arr-ok)" />

      {/* Top Right: Offline Store */}
      <rect x="448" y="18" width="184" height="88" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="540" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Offline Store (Columnar)
      </text>
      <text x="540" y="57" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Parquet / Apache Iceberg
      </text>
      <text x="540" y="74" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Full history · Time-travel
      </text>
      <text x="540" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        As-Of (ASOF) time joins
      </text>

      {/* Bottom Right: Online Store */}
      <rect x="448" y="120" width="184" height="88" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="540" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Online Store (Low-Latency)
      </text>
      <text x="540" y="159" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Redis / DynamoDB (Time-to-Live)
      </text>
      <text x="540" y="176" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Latest vector per entity_id
      </text>
      <text x="540" y="192" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        p99 lookup &lt; 5 ms!
      </text>

      {/* Far Right Consumers */}
      <line x1="632" y1="62" x2="668" y2="62" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#fs-arr)" />
      <line x1="632" y1="164" x2="668" y2="164" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#fs-arr-ok)" />

      <rect x="674" y="28" width="132" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="740" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Batch Trainer
      </text>
      <text x="740" y="72" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Zero future leakage
      </text>

      <rect x="674" y="130" width="132" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="740" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Serving API
      </text>
      <text x="740" y="174" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        + Feature Logger!
      </text>
    </svg>
  );
}

function MlopsRolloutPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Production MLOps rollout pipeline from Model Registry through Shadow Dark Launch, Canary SLO gate, Champion/Challenger bandit, and automated rollback"
    >
      <defs>
        <marker id="mlops-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mlops-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Stage 1: Registry */}
      <rect x="14" y="34" width="160" height="106" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="94" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Registry Gate
      </text>
      <text x="94" y="78" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        SHA + Iceberg ID
      </text>
      <text x="94" y="96" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Beats Champion on
      </text>
      <text x="94" y="111" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        sliced PR-AUC &amp; ECE
      </text>

      <line x1="174" y1="87" x2="212" y2="87" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mlops-arr)" />

      {/* Stage 2: Shadow */}
      <rect x="218" y="34" width="168" height="106" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="302" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Shadow Dark Launch
      </text>
      <text x="302" y="78" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Async 0% user impact
      </text>
      <text x="302" y="96" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Checks p99 latency,
      </text>
      <text x="302" y="111" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        NaN rate &amp; PSI parity
      </text>

      <line x1="386" y1="87" x2="424" y2="87" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mlops-arr)" />

      {/* Stage 3: Canary */}
      <rect x="430" y="34" width="174" height="106" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="517" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        3. Canary SLO Ramp
      </text>
      <text x="517" y="78" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        1% → 5% → 25% traffic
      </text>
      <text x="517" y="96" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Live guardrail checks:
      </text>
      <text x="517" y="111" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        error, ECE, cost SLOs
      </text>

      <line x1="604" y1="87" x2="642" y2="87" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mlops-arr)" />

      {/* Stage 4: Champion / Bandit */}
      <rect x="648" y="34" width="158" height="106" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="727" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        4. Champion / Bandit
      </text>
      <text x="727" y="78" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        100% or Bandit split
      </text>
      <text x="727" y="96" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Continuous PSI/KS &amp;
      </text>
      <text x="727" y="111" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        delayed-label monitor
      </text>

      {/* Automated Rollback Return Path */}
      <path
        d="M 517 140 L 517 172 L 94 172 L 94 146"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
        markerEnd="url(#mlops-arr-red)"
      />
      <rect x="214" y="158" width="212" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="320" y="175" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        SLO / PSI Breach → Instant Auto-Rollback
      </text>
    </svg>
  );
}

export const productionEvaluationAndMlopsTopic: Topic = {
  id: 'prod-eval-mlops',
  number: '2.2',
  title: 'Production Evaluation, Feature Stores, Drift & MLOps Architecture',
  summary:
    'Bridge theory to Staff-level Machine Learning Operations (MLOps): Precision–Recall (PR-AUC) vs. ROC-AUC under 0.1% class imbalance, Expected Calibration Error (ECE) & Platt/Isotonic scaling, offline/online Feature Stores with SQL ASOF point-in-time joins, Covariate/Label/Concept Drift (PSI & KS), Shadow/Canary rollouts, and the interactive 4-mode POE workbench.',
  status: 'ready',
  sections: [
    {
      id: 'imbalanced-metrics-and-calibration',
      number: '2.2.1',
      title: 'Classification Beyond Accuracy: Imbalanced Metrics, Cost & Calibration',
      depth: 'internals',
      summary:
        'Expose the 99.9% accuracy fallacy under rare events, compare Receiver Operating Characteristic (ROC-AUC) vs. Precision–Recall (PR-AUC), optimize expected-cost decision thresholds, and calibrate probabilities via Expected Calibration Error (ECE), Platt scaling, and Isotonic regression.',
      prerequisites: [
        'Section 2.1.3 (Empirical vs. Population Risk, why i.i.d. breaks in production)',
      ],
      terms: [
        'Accuracy Paradox',
        'ROC-AUC vs. PR-AUC',
        'Threshold Cost Matrix',
        'Expected Calibration Error (ECE)',
        'Platt & Temperature Scaling',
        'Isotonic Regression (PAVA)',
      ],
      slides: [
        {
          id: 'accuracy-paradox-and-confusion-matrix',
          title: 'The 99.9% Accuracy Trap: Confusion Matrices Under 0.1% Imbalance',
          subtitle: 'In fraud detection, ad click prediction, or hardware failure alerts (π = 0.1%), predicting negative 100% of the time scores 99.9% Accuracy',
          tag: 'Internals · Evaluation Trap',
          fragments: 2,
          takeaway:
            'Accuracy hides catastrophic minority-class failure under class imbalance; always inspect True Positives (TP), False Positives (FP), False Negatives (FN), and True Negatives (TN) directly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="100,000 Transactions (100 Fraud Positives, 99,900 Legitimate Negatives)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Dummy All-Zero Accuracy',
                    sublabel: 'True Positives (TP)=0, False Negatives (FN)=100, False Positives (FP)=0, True Negatives (TN)=99,900',
                    value: 99.9,
                    displayValue: '99.90%',
                    tone: 'danger',
                  },
                  {
                    label: 'Model A Accuracy',
                    sublabel: 'TP=80, FN=20, FP=1,998, TN=97,902',
                    value: 97.98,
                    displayValue: '97.98%',
                    tone: 'warn',
                  },
                  {
                    label: 'Model A True Positive Rate (Recall)',
                    sublabel: '80 / (80 + 20) fraud cases caught',
                    value: 80.0,
                    displayValue: '80.00%',
                    tone: 'ok',
                  },
                  {
                    label: 'Model A Alert Precision',
                    sublabel: '80 / (80 + 1,998) alerts are real fraud!',
                    value: 3.85,
                    displayValue: '3.85%',
                    tone: 'purple',
                  },
                ]}
                footnote="Notice Model A has lower Accuracy (97.98%) than the useless dummy model (99.90%), yet even at 2% False Positive Rate its Precision is only 3.85%."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">
                      1. Base Rate Multiplier (1 − <span style={{ textTransform: 'none' }}>π</span>) /{' '}
                      <span style={{ textTransform: 'none' }}>π</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      At positive prevalence <MathFormula tex="\pi = 0.001" />, negative instances outnumber positives by{' '}
                      <strong>999 : 1</strong>. A tiny <strong>2.0% False Positive Rate (FPR)</strong> on{' '}
                      <MathFormula tex="99{,}900" /> legitimate transactions spawns{' '}
                      <MathFormula tex="1{,}998" /> false alarms against just <MathFormula tex="80" />{' '}
                      <strong>True Positives (TP)</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Accuracy Cannot Drive Optimization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      An analyst team reviewing 2,078 alerts when only 80 are fraudulent wastes 96% of review capacity
                      and blocks real customers—yet standard 0–1 Accuracy declares Model A “worse” than doing nothing!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Real-world production ML workloads are almost universally imbalanced: payment fraud (0.05%–0.2%), ad
                clicks (0.5%–2%), malware beacons (&lt; 0.01%), and datacenter SSD failures (&lt; 0.1%).
              </p>
              <ul>
                <li>
                  <strong>Always separate ranking from thresholding:</strong> Raw predicted probabilities{' '}
                  <MathFormula tex="\hat{p}" /> only turn into{' '}
                  <strong>True Positives (TP), False Positives (FP), False Negatives (FN), True Negatives (TN)</strong>{' '}
                  after choosing an operating threshold <MathFormula tex="\tau" />.
                </li>
                <li>
                  <strong>Never train or early-stop on Accuracy:</strong> Under 0.1% positives, cross-entropy or
                  focal/cost-weighted loss preserves gradient signal on the minority class.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'roc-auc-vs-pr-auc-and-cost-matrix',
          title: 'ROC-AUC vs. PR-AUC & Expected-Cost Decision Thresholding',
          subtitle: 'Receiver Operating Characteristic (ROC-AUC) ignores class prevalence; Precision–Recall (PR-AUC) and Bayes cost thresholds tie decisions to dollars',
          tag: 'Internals · Metrics & Cost',
          fragments: 2,
          takeaway:
            'ROC-AUC stays constant across any positive prevalence π because TPR and FPR condition per class, whereas PR-AUC reflects real false-alarm burden; Bayes-optimal thresholding sets τ* = C_FP / (C_FP + C_FN).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RocVsPrImbalanceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Algebraic Link Between ROC &amp; Precision</div>
                    <MathFormula tex="\text{Precision} = \frac{\pi \cdot \text{TPR}}{\pi \cdot \text{TPR} + (1 - \pi)\cdot \text{FPR}}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because <strong>ROC-AUC</strong> plots <strong>True Positive Rate (TPR)</strong> vs.{' '}
                      <strong>False Positive Rate (FPR)</strong>, it measures pure pairwise ranking probability{' '}
                      <MathFormula tex="\mathbb{P}(s(x^+) > s(x^-))" /> and is invariant to <MathFormula tex="\pi" />.{' '}
                      <strong>PR-AUC</strong> penalizes high-score negative tails directly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Threshold Cost Matrix Optimization
                    </div>
                    <MathFormula tex="\tau^* = \frac{C_{\text{FP}}}{C_{\text{FP}} + C_{\text{FN}}} \;\Rightarrow\; \frac{\$15}{\$15 + \$500} = 0.0291" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If missing fraud costs <MathFormula tex="C_{\text{FN}}=\$500" /> and reviewing a false alert costs{' '}
                      <MathFormula tex="C_{\text{FP}}=\$15" />, flagging whenever calibrated{' '}
                      <MathFormula tex="\hat{p}(y=1|x) \ge 2.91\%" /> minimizes expected dollar loss—NOT{' '}
                      <MathFormula tex="\tau = 0.50" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Davis &amp; Goadrich (ICML 2006) proved a curve dominates in ROC space if and only if it
                dominates in PR space, <em>yet</em> when two models cross, their AUCs can disagree sharply:
              </p>
              <ul>
                <li>
                  Model X might dominate in the high-FPR tail (lifting ROC-AUC from 0.94 to 0.96), while Model Y has
                  cleaner top-1% scores (lifting PR-AUC at 0.1% prevalence from 0.18 to 0.34). Always use{' '}
                  <strong>PR-AUC</strong> (or Precision@Recall=80%) when your operational budget only investigates top
                  alerts.
                </li>
                <li>
                  <strong>Critical dependency on Calibration:</strong> The Bayes cost rule{' '}
                  <MathFormula tex="\tau^* = C_{\text{FP}} / (C_{\text{FP}} + C_{\text{FN}})" /> only minimizes cost if{' '}
                  <MathFormula tex="\hat{p}(y=1|x)" /> equals the <em>true conditional probability</em>, not an
                  uncalibrated neural logit or downsampled score!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The Relationship Between Precision-Recall and ROC Curves',
              authors: 'Davis, J. & Goadrich, M.',
              venue: 'ICML, pp. 233–240',
              year: 2006,
            },
            {
              label: 'The Precision-Recall Plot Is More Informative than the ROC Plot When Evaluating Binary Classifiers on Imbalanced Datasets',
              authors: 'Saito, T. & Rehmsmeier, M.',
              venue: 'PLOS ONE, 10(3)',
              year: 2015,
            },
          ],
        },
        {
          id: 'probability-calibration-ece-platt-isotonic',
          title: 'Probability Calibration: Reliability Diagrams, ECE, Platt & Isotonic Scaling',
          subtitle: 'Expected Calibration Error (ECE) verifies whether “80% confidence” truly hits 80% accuracy—essential for cost thresholding and ad bidding',
          tag: 'Advanced · Calibration',
          fragments: 2,
          takeaway:
            'Monotonic post-hoc calibrators (Temperature/Platt scaling and Pool Adjacent Violators Isotonic Regression) cut Expected Calibration Error (ECE) on a held-out split without changing ROC-AUC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Expected Calibration Error (ECE) & Post-Hoc Calibration Mechanics"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Partition Predictions Into M Confidence Bins B₁..B_M',
                    tex: '\\text{ECE} = \\sum_{m=1}^{M} \\frac{|B_m|}{n} \\left|\\, \\text{acc}(B_m) - \\text{conf}(B_m) \\,\\right|',
                    note: 'Perfect calibration satisfies acc(B_m) = conf(B_m) on the y = x reliability diagonal. Deep Neural Networks (DNNs) without calibration are notoriously overconfident (Guo et al., ICML 2017). Check alongside Brier Score — mean squared probability error (p − y)².',
                  },
                  {
                    label: 'Parametric Fix: Platt Scaling (2 Params) & Temperature Scaling (1 Param)',
                    tex: '\\hat{p}_{\\text{cal}} = \\sigma(a z + b) \\quad \\text{or} \\quad \\text{softmax}(z / T), \\; T > 0',
                    note: 'Fit a, b (or single scalar T) by minimizing Negative Log-Likelihood (NLL) on a held-out calibration split. Strictly monotonic in z, so ROC-AUC is 100% preserved!',
                  },
                  {
                    label: 'Non-Parametric Fix: Isotonic Regression (PAVA)',
                    tex: '\\min_{m_1 \\le \\dots \\le m_n} \\sum_{i=1}^{n} (y_i - m_i)^2 \\quad \\text{(Pool Adjacent Violators Algorithm)}',
                    note: 'Fits an arbitrary monotonic step function (great for tree/Naive-Bayes S-shaped distortion), but needs ≥ 1,000+ calibration rows to avoid staircase overfitting.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Negative Downsampling Calibration Trap</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If you downsample negatives 10:1 during training, raw outputs reflect the biased sample prior{' '}
                      <MathFormula tex="\pi_s" />! Always apply prior log-odds correction{' '}
                      <MathFormula tex="z_{\text{true}} = z_{\text{model}} - \ln(\text{downsample\_rate})" /> before
                      cost thresholding.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Never Calibrate on Training Data!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Training predictions of Gradient Boosted Decision Trees (GBDTs) or Deep Neural Networks (DNNs)
                      are pushed toward 0 and 1; fitting Platt or Isotonic scaling on training logits learns an
                      artificial extremes squash. Always use a disjoint calibration split!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how calibration bridges probability theory and revenue/risk systems:
              </p>
              <ul>
                <li>
                  <strong>Proper Scoring Rules:</strong> Log-Loss (cross-entropy) and Brier Score{' '}
                  <MathFormula tex="\frac{1}{n}\sum (\hat{p}_i - y_i)^2" /> decompose cleanly into{' '}
                  <em>Calibration Loss + Refinement (Discrimination)</em>, whereas ROC-AUC measures{' '}
                  <em>only</em> rank-order discrimination.
                </li>
                <li>
                  <strong>When to pick Platt vs. Isotonic:</strong> Use <strong>Platt / Temperature Scaling</strong> when
                  calibration data is small (&lt; 1,000 samples) or distortion is sigmoidal (DNNs, SVMs); use{' '}
                  <strong>Isotonic Regression</strong> via the <strong>Pool Adjacent Violators Algorithm (PAVA)</strong>{' '}
                  when you have abundant validation rows and non-sigmoidal distortions.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'On Calibration of Modern Neural Networks',
              authors: 'Guo, C., Pleiss, G., Sun, Y. & Weinberger, K. Q.',
              venue: 'ICML, pp. 1321–1330',
              year: 2017,
            },
            {
              label: 'Predicting Good Probabilities With Supervised Learning',
              authors: 'Niculescu-Mizil, A. & Caruana, R.',
              venue: 'ICML, pp. 625–632',
              year: 2005,
            },
          ],
        },
        {
          id: 'check-pr-auc-calibration',
          title: 'Diagnostic Check: Imbalanced Metrics & Calibration',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'ROC-AUC is invariant to positive prevalence π, while PR-AUC exposes false-positive inflation; monotonic Temperature Scaling fixes ECE without changing ROC-AUC.',
          visual: (
            <CheckQuestion
              scenario="A fraud classifier with 0.96 ROC-AUC runs on 0.1% fraud traffic (C_FN = $500, C_FP = $15), but its raw neural logits are sharply overconfident (ECE = 0.14). The team applies Temperature Scaling z/T* (T* = 1.9) fitted on a held-out calibration split."
              prompt="What happens to ROC-AUC, ECE, and optimal Bayes thresholding after applying Temperature Scaling?"
              options={[
                {
                  id: 'a',
                  label: 'ROC-AUC drops proportionally to 1/T*, ECE improves, and optimal threshold remains 0.50',
                  detail: 'Dividing logits by T* compresses scores and degrades ranking order.',
                },
                {
                  id: 'b',
                  label: 'ROC-AUC rises above 0.99, while PR-AUC drops to match the 0.1% base rate',
                  detail: 'Calibration improves pairwise ordering between fraud and legitimate rows.',
                },
                {
                  id: 'c',
                  label: 'Both ROC-AUC and ECE stay unchanged because σ(z/T*) alters only negative instances',
                  detail: 'Temperature scaling is a constant shift that preserves uncalibrated probabilities.',
                },
                {
                  id: 'd',
                  label: 'ROC-AUC stays identical (strictly monotonic map), ECE drops, enabling Bayes τ* = 15/515 ≈ 0.029',
                  detail: 'Rank order is preserved while calibrated probabilities make expected-cost thresholding accurate.',
                },
              ]}
              correctId="d"
              explanation="For any T* > 0, z ↦ z/T* is strictly monotonic, so the sorted rank order of predictions—and therefore ROC-AUC and PR-AUC—remains 100% identical. Meanwhile, smoothing overconfident logits reduces Expected Calibration Error (ECE), allowing the Bayes cost-matrix cutoff τ* = C_FP / (C_FP + C_FN) = 15 / 515 ≈ 0.0291 to operate accurately."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option D is correct</strong> because dividing every logit by a positive constant{' '}
                <MathFormula tex="T^* = 1.9 &gt; 0" /> and applying the sigmoid is a strictly increasing (monotonic)
                transformation. If transaction A outscored transaction B before scaling, it still outscores B after
                scaling—so rank-based metrics (ROC-AUC and PR-AUC) stay 100% identical. Meanwhile, softening
                overconfident logits aligns predicted probabilities with true event rates, cutting ECE so the Bayes
                cost threshold <MathFormula tex="\tau^* = 15 / (15 + 500) \approx 0.0291" /> triggers at the right
                dollar-optimal point.
              </p>
              <ul>
                <li>
                  <strong>Why Option A fails:</strong> It gets two core facts backwards: monotonic scaling never lowers
                  ROC-AUC, and asymmetric costs (<MathFormula tex="\$500" /> vs. <MathFormula tex="\$15" />) make{' '}
                  <MathFormula tex="\tau = 0.50" /> far too conservative.
                </li>
                <li>
                  <strong>Why Option B fails:</strong> Post-hoc scaling cannot improve pairwise ordering (so ROC-AUC
                  cannot jump to 0.99), and PR-AUC is unchanged because rank order is unchanged.
                </li>
                <li>
                  <strong>Why Option C fails:</strong> Temperature scaling shifts <em>every</em> prediction toward 0.5
                  (not just negatives) and directly reduces ECE when tuned on a held-out calibration split.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'feature-stores-asof-and-skew',
      number: '2.2.2',
      title: 'Feature Stores, Point-in-Time (ASOF) Joins & Training–Serving Skew',
      depth: 'internals',
      summary:
        'Architect dual offline/online Feature Stores (Parquet/Iceberg + Redis/DynamoDB), prevent future data leakage using Structured Query Language (SQL) As-Of (ASOF) point-in-time joins, and eliminate online/offline training–serving skew.',
      prerequisites: [
        'Section 2.2.1 (Calibrated serving models & production feature pipelines)',
      ],
      terms: [
        'Feature Store (Offline vs. Online)',
        'Training–Serving Skew',
        'Point-in-Time (ASOF) Join',
        'Future Data Leakage',
        'Serve-Time Feature Logging',
      ],
      slides: [
        {
          id: 'feature-store-dual-architecture',
          title: 'Dual-Store Feature Architecture: Offline Lakes vs. Online Key-Value Serving',
          subtitle: 'Training demands terabyte-scale historical scans (Apache Parquet / Iceberg); inference demands single-digit millisecond lookups (Redis / DynamoDB)',
          tag: 'Internals · Feature Infra',
          fragments: 2,
          takeaway:
            'A Feature Store pairs a columnar Offline Store (historical time-travel) with a key-value Online Store (latest vector per entity_id) driven from one versioned feature definition to stop training–serving skew.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FeatureStoreArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Two Storage Engines Are Mandatory</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Batch training joins millions of labeled events across months of history (columnar{' '}
                      <strong>Apache Parquet / Iceberg</strong> on object storage). Real-time fraud/ranking APIs have
                      a <strong>&lt; 5 ms</strong> feature lookup budget—requiring in-memory/SSD key-value stores (
                      <strong>Redis / DynamoDB</strong>) storing the latest state with a{' '}
                      <strong>Time-to-Live (TTL)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Root Causes of Training–Serving Skew
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      (1) <strong>Code Divergence:</strong> offline Python/pandas pipeline vs. online Go/Java
                      reimplementation; (2) <strong>Semantic Drift:</strong> Coordinated Universal Time (UTC) vs.
                      local midnight windows, missing-value imputation (<code>0</code> vs. <code>NaN</code>), or stale{' '}
                      <strong>CDC</strong> (Change Data Capture — streaming database row updates) feeds; (3){' '}
                      <strong>Leakage:</strong> backfilling training rows with future entity state!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Sculley et al. (NeurIPS 2015) identified training–serving skew and pipeline jungles as the most costly
                failure mode in production ML systems. A model can score 0.98 PR-AUC offline and collapse in production
                if the online serving stack feeds slightly different feature semantics.
              </p>
              <Callout kind="production" title="Unified Transform Rule (Feast / Tecton / Flink Pattern)">
                Define rolling aggregations (e.g. <code>tx_count_24h</code>, <code>avg_amount_7d</code>) once using a
                versioned feature view or shared <strong>Open Neural Network Exchange (ONNX)</strong> / compiled{' '}
                <strong>User-Defined Function (UDF)</strong> so streaming (Flink) and batch backfill (Spark/Iceberg)
                emit bit-identical values.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Hidden Technical Debt in Machine Learning Systems',
              authors: 'Sculley, D., Holt, G., Golovin, D., Davydov, E., Phillips, T., et al.',
              venue: 'NeurIPS, pp. 2503–2511',
              year: 2015,
            },
            {
              label: 'TFX: A TensorFlow-Based Production-Scale Machine Learning Platform',
              authors: 'Baylor, D., Breck, E., Cheng, H.-T., Fiedel, N., Foo, C. Y., et al.',
              venue: 'KDD, pp. 1387–1395',
              year: 2017,
            },
          ],
        },
        {
          id: 'point-in-time-asof-join-code',
          title: 'Preventing Future Data Leakage: SQL Point-in-Time (ASOF) Joins',
          subtitle: 'Naive entity-ID joins leak tomorrow’s chargeback counts into yesterday’s training rows; Structured Query Language (SQL) As-Of (ASOF) joins enforce causal time travel',
          tag: 'Internals · SQL Time Travel',
          fragments: 0,
          takeaway:
            'An ASOF point-in-time join matches each labeled event at label_ts to the newest feature snapshot with feature_ts <= label_ts within a bounded TTL lookback window.',
          visual: (
            <CodeWalkthrough
              title="Point-in-Time Feature Retrieval (SQL ASOF JOIN Pattern)"
              filename="point_in_time_join.sql"
              language="sql"
              code={`-- Goal: Build leak-free training rows from historical labels + feature snapshots
SELECT
    l.tx_id,
    l.user_id,
    l.label_ts,
    l.is_fraud,
    COALESCE(f.tx_count_24h, 0) AS tx_count_24h,
    f.risk_score_7d,
    f.feature_ts
FROM fraud_labels AS l
ASOF LEFT JOIN user_risk_features AS f
    ON  l.user_id = f.user_id
    AND f.feature_ts <= l.label_ts
    AND f.feature_ts >= l.label_ts - INTERVAL '7 days'
ORDER BY l.label_ts ASC;`}
              steps={[
                {
                  title: '1. Event Spine (fraud_labels at label_ts)',
                  lines: [2, 3, 4, 5, 9],
                  tag: 'Observation Time',
                  explanation:
                    'Every training row is anchored to the exact timestamp label_ts when the online model would have made its inference decision—never the later timestamp when a chargeback settled!',
                },
                {
                  title: '2. Causal Boundary (f.feature_ts <= l.label_ts)',
                  lines: [10, 11, 12],
                  tag: 'Zero Future Leakage',
                  explanation:
                    'ASOF LEFT JOIN finds the SINGLE latest feature snapshot per user_id whose feature_ts does not exceed label_ts. A naive equi-join (ON l.user_id = f.user_id) would match future snapshots (or duplicate rows!), leaking tomorrow’s fraud spike.',
                },
                {
                  title: '3. Freshness TTL Parity (INTERVAL 7 days)',
                  lines: [6, 13],
                  tag: 'Online TTL Match',
                  explanation:
                    'Bounding lookback to 7 days mirrors the online Redis/DynamoDB TTL: if a user had no feature update within 7 days, COALESCE defaults tx_count_24h to 0 identically to online serving.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Without <code>ASOF</code> point-in-time correctness, two silent bugs destroy offline validation:
              </p>
              <ul>
                <li>
                  <strong>Look-ahead Leakage:</strong> A user whose account was flagged 2 hours <em>after</em> transaction{' '}
                  <MathFormula tex="T_1" /> gets their post-flag risk score attached to <MathFormula tex="T_1" /> during
                  training, inflating offline PR-AUC while failing live when that future event hasn’t occurred yet!
                </li>
                <li>
                  <strong>Clock-Skew &amp; CDC Lag:</strong> In practice, teams subtract a safety watermark (e.g.{' '}
                  <code>f.feature_ts &lt;= l.label_ts - INTERVAL '30 seconds'</code>) if streaming Change Data Capture
                  (CDC) lags by tens of seconds before reaching the online store.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'training-serving-skew-debugging',
          title: 'Diagnosing & Eliminating Training–Serving Skew in Production',
          subtitle: 'Trace an exact skew incident—and stop it permanently with Serve-Time Feature Logging and parity assertions',
          tag: 'Staff App · Skew Debugging',
          fragments: 2,
          takeaway:
            'Logging the exact online feature vector served at inference time (Feature Logging) guarantees zero transform mismatch on future retrains and catches silent CDC lag.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Production Skew Forensics: Offline Iceberg vs. Online Redis Vector (tx_id = 98412)"
                columns={['Feature / Metadata', 'Offline Training (Spark/Iceberg)', 'Online Serving (Go + Redis)']}
                steps={[
                  {
                    label: 'Healthy Baseline Match',
                    summary: 'Both pipelines run the shared feature view on UTC timestamps and float64 precision.',
                    status: 'ok',
                    state: {
                      'tx_count_24h': '4  |  4 (exact match)',
                      'avg_spend_30d': '$142.50  |  $142.50 (Δ = $0.00)',
                      'account_age_days': '184  |  184',
                    },
                  },
                  {
                    label: 'Skew Incident Detected!',
                    summary: 'Online Go service truncates float to int and reads stale CDC cache lacking last 40 min of events; model score drops 0.89 → 0.14!',
                    status: 'fault',
                    state: {
                      'tx_count_24h': '11 (includes burst!)  |  2 (40 min CDC lag!)',
                      'avg_spend_30d': '$142.50 (UTC window)  |  $142 (int cast + local TZ)',
                      'account_age_days': '184  |  184',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Serve-Time Feature Logging (Gold Standard)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Emit the <strong>exact serialized feature vector</strong> actually passed into the model at
                      inference time to Kafka → Iceberg keyed by <code>request_id</code>. When delayed ground-truth
                      labels arrive 30 days later, join labels directly to logged served vectors—zero offline
                      recomputation skew!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Automated Parity CI/CD Gate
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Run nightly parity diffs comparing logged online vectors vs. offline <code>ASOF</code> backfill
                      over 10,000 sampled <code>request_id</code>s; fail Continuous Integration / Continuous Deployment
                      (CI/CD) if <code>max |online − offline| &gt; 1e-5</code> or null-rate diverges.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two-step forensic <code>StateTrace</code> above for <code>tx_id = 98412</code> to see
                how subtle infrastructure bugs masquerade as model degradation:
              </p>
              <ol>
                <li>
                  <strong>Step 1 — Healthy Baseline Match:</strong> Both the offline Spark/Iceberg job and the online
                  Go + Redis serving path execute the same versioned feature view in UTC with <code>float64</code>{' '}
                  precision. Every feature aligns bit-for-bit: <code>tx_count_24h = 4</code>,{' '}
                  <code>avg_spend_30d = $142.50</code> (<MathFormula tex="\Delta = \$0.00" />), and{' '}
                  <code>account_age_days = 184</code>.
                </li>
                <li>
                  <strong>Step 2 — Skew Incident Detected:</strong> Two independent production bugs strike at once.
                  First, a 40-minute CDC (Change Data Capture — streaming database row updates) lag leaves Redis
                  reporting <code>tx_count_24h = 2</code> while the true offline count surged to <code>11</code> during
                  a fraud burst. Second, the Go serving code casts <code>avg_spend_30d</code> to an integer and switches
                  to local timezone midnight boundaries (<code>$142</code> vs. <code>$142.50</code>). Combined, the
                  predicted fraud score collapses from <code>0.89</code> to <code>0.14</code>—missing live fraud without
                  throwing a single HTTP 500 error!
                </li>
              </ol>
              <p>
                <strong>One operational caveat on Serve-Time Feature Logging:</strong> Logged served vectors eliminate
                skew for every <em>existing</em> feature, yet you still need offline <code>ASOF</code> backfills
                whenever you invent a brand-new feature that was not yet logged 6 months ago. Mature ML platforms keep{' '}
                <strong>both</strong> unified feature views and serve-time feature logging.
              </p>
            </>
          ),
        },
        {
          id: 'check-feature-store-skew',
          title: 'Diagnostic Check: Point-in-Time Joins & Feature Skew',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          fragments: 0,
          takeaway:
            'Equi-joining historical labels to the latest feature table leaks future updates into past examples; SQL ASOF joins with feature_ts <= label_ts prevent leakage.',
          visual: (
            <CheckQuestion
              scenario="An ML engineer trains a churn model by joining historical subscription snapshots (label_ts from Jan–Jun) against the user_features table using `ON l.user_id = f.user_id` without a timestamp predicate. Offline PR-AUC reaches 0.97, but live Canary accuracy collapses."
              prompt="What caused the offline 0.97 PR-AUC illusion, and which engineering fix prevents it?"
              options={[
                {
                  id: 'a',
                  label: 'Future data leakage from matching post-label snapshots; fix with SQL ASOF join f.feature_ts <= l.label_ts',
                  detail: 'Only feature states known at or before inference time label_ts are valid training inputs.',
                },
                {
                  id: 'b',
                  label: 'Redis TTL expiration inside Iceberg; fix by moving training directly onto Redis key-value nodes',
                  detail: 'Training must query low-latency Redis rather than columnar Parquet lakes.',
                },
                {
                  id: 'c',
                  label: 'VC dimension explosion from equi-joins; fix by switching from PR-AUC to Accuracy evaluation',
                  detail: 'Equi-joins inflate hypothesis capacity and require Accuracy instead of PR-AUC.',
                },
                {
                  id: 'd',
                  label: 'Overconfident Temperature Scaling; fix by setting T = 0.1 on the online serving API',
                  detail: 'Sharpening logits eliminates historical table timestamp mismatches.',
                },
              ]}
              correctId="a"
              explanation="Joining on user_id alone attaches later (or current) user feature states—such as post-cancellation support tickets or inactivity—to historical Jan–Jun labels. Replacing the equi-join with an ASOF LEFT JOIN enforcing f.feature_ts <= l.label_ts (plus matching online TTL lookback and Serve-Time Feature Logging) eliminates future leakage."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option A is correct</strong> because joining strictly on <code>user_id</code> with no timestamp
                condition attaches future rows—such as post-cancellation support tickets or zero logins from months
                later—directly onto Jan–Jun training labels. The model learns to cheat using future outcomes that do not
                exist at serving time. Enforcing <code>f.feature_ts &lt;= l.label_ts</code> via a SQL{' '}
                <code>ASOF LEFT JOIN</code> guarantees causal point-in-time parity.
              </p>
              <ul>
                <li>
                  <strong>Why Option B fails:</strong> Redis stores only the latest online state with short TTLs for
                  low-latency serving; running batch training directly on Redis would worsen future leakage and crush
                  production serving latency.
                </li>
                <li>
                  <strong>Why Option C fails:</strong> Table joins do not inflate a model’s VC dimension, and switching
                  from PR-AUC to Accuracy only hides minority-class errors under imbalance.
                </li>
                <li>
                  <strong>Why Option D fails:</strong> Temperature scaling only recalibrates output probabilities—it
                  cannot fix corrupted, time-leaked input features (and <MathFormula tex="T = 0.1" /> would actually
                  make logits 10× more overconfident!).
                </li>
              </ul>
              <p>
                As a Staff ML rule of thumb: treat any sudden, suspiciously huge offline PR-AUC jump (e.g., 0.72 → 0.97)
                after adding a new table join as a <strong>future leakage red alert</strong> until <code>ASOF</code>{' '}
                timestamp invariants pass.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'drift-rollouts-and-synthesis-lab',
      number: '2.2.3',
      title: 'Distribution Shift, Statistical Drift Detectors, Rollouts & Synthesis Lab',
      depth: 'sota',
      summary:
        'Decompose Covariate, Label, and Concept Drift (including feedback loops), implement Population Stability Index (PSI) and Kolmogorov–Smirnov (KS) monitors without p-value false alarms, design Shadow/Canary/Bandit rollout gates, and run the 4-in-1 interactive POE lab.',
      prerequisites: [
        'Section 2.2.1 (PR-AUC, ECE)',
        'Section 2.2.2 (Feature Stores, Serve-Time Feature Logging)',
      ],
      terms: [
        'Covariate Shift P(X)',
        'Label Shift P(Y)',
        'Concept Drift P(Y|X)',
        'Population Stability Index (PSI)',
        'Kolmogorov–Smirnov (KS) Test',
        'Shadow vs. Canary Rollout',
      ],
      slides: [
        {
          id: 'three-faces-of-distribution-shift',
          title: 'Three Faces of Distribution Shift: Covariate, Label & Concept Drift',
          subtitle: 'Factoring P(X, Y) = P(Y | X) P(X) = P(X | Y) P(Y) distinguishes feature drift, prior drift, and changing ground-truth reality',
          tag: 'Theory · Distribution Shift',
          fragments: 3,
          takeaway:
            'Covariate Shift P(X) is detectable immediately without labels; Label Shift P(Y) only needs prior odds reweighting; Concept Drift P(Y|X) breaks the model mapping itself and demands fresh labeled data.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Covariate Shift: P(X) Changes
                  </div>
                  <MathFormula tex="P_{\text{prod}}(X) \ne P_{\text{train}}(X), \quad P(Y|X) \text{ fixed}" display />
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Example:</strong> Expanding into a new country or a mobile Operating System (OS) update shifts
                    input feature distributions. Detectable <em>immediately</em> from unlabelled inputs{' '}
                    <MathFormula tex="X" />! Remedy: domain coverage or importance weighting{' '}
                    <MathFormula tex="w(x)=P_{\text{prod}}(x)/P_{\text{train}}(x)" />.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Label / Prior Shift: P(Y) Changes
                  </div>
                  <MathFormula tex="P_{\text{prod}}(Y) \ne P_{\text{train}}(Y), \quad P(X|Y) \text{ fixed}" display />
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Example:</strong> Holiday shopping doubles fraud rate <MathFormula tex="\pi" /> from 0.1%
                    to 0.25%, while fraudsters act the same way. Remedy: adjust logit prior odds{' '}
                    <MathFormula tex="z' = z + \ln\frac{\pi_{\text{new}}/(1-\pi_{\text{new}})}{\pi_{\text{old}}/(1-\pi_{\text{old}})}" />{' '}
                    without full retraining!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    3. Concept Drift: P(Y|X) Changes
                  </div>
                  <MathFormula tex="P_{\text{prod}}(Y|X) \ne P_{\text{train}}(Y|X)" display />
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Example:</strong> Inflation changes default risk for the <em>exact same</em> income, or{' '}
                    <strong>Feedback Loops</strong>: blocking flagged users prevents ever observing whether they were
                    innocent, censoring labels and mutating adversary behavior! Requires fresh exploration/labels +
                    retraining.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does distinguishing these three shift modes save weeks of engineering effort?
              </p>
              <ul>
                <li>
                  If <strong>only Covariate Shift</strong> hits an out-of-distribution slice where{' '}
                  <MathFormula tex="P(Y|X)" /> stays valid, importance-weighted retraining fixes calibration.
                </li>
                <li>
                  If <strong>only Label Shift</strong> hits during Black Friday, updating the calibrated prior log-odds
                  restores Bayes thresholding in minutes.
                </li>
                <li>
                  If <strong>Concept Drift</strong> hits (the meaning of features <MathFormula tex="X" /> relative to{' '}
                  <MathFormula tex="Y" /> flipped), stale historical labels become poison—you must apply time-decayed
                  sample weights or drop pre-shift epochs and collect randomized holdout exploration traffic to break
                  feedback loops!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Dataset Shift in Machine Learning',
              authors: 'Quiñonero-Candela, J., Sugiyama, M., Schwaighofer, A. & Lawrence, N. D.',
              venue: 'MIT Press',
              year: 2009,
            },
            {
              label: 'A Survey on Concept Drift Adaptation',
              authors: 'Gama, J., Žliobaitė, I., Bifet, A., Pechenizkiy, M. & Bouchachia, A.',
              venue: 'ACM Computing Surveys, 46(4), Article 44',
              year: 2014,
            },
          ],
        },
        {
          id: 'psi-and-ks-drift-detectors',
          title: 'Statistical Drift Detectors: Population Stability Index (PSI) & KS Effect Size',
          subtitle: 'Quantifying covariate shift in Python—and avoiding the p-value false-alarm trap when n = 1,000,000 requests/hour',
          tag: 'Internals · Drift Math',
          fragments: 0,
          takeaway:
            'PSI alerts on symmetric bin divergence (< 0.10 stable, 0.10–0.25 moderate, ≥ 0.25 critical); at production scale n ≥ 10⁶, monitor effect sizes (PSI or KS statistic D), NEVER raw p-values!',
          visual: (
            <CodeWalkthrough
              title="Production Drift Monitor: Population Stability Index (PSI) vs. KS Statistic"
              filename="drift_monitor.py"
              language="python"
              code={`import numpy as np
from scipy.stats import ks_2samp

def compute_psi(base_counts: np.ndarray, prod_counts: np.ndarray, eps: float = 1e-6) -> float:
    p_base = np.clip(base_counts / base_counts.sum(), eps, 1.0)
    p_prod = np.clip(prod_counts / prod_counts.sum(), eps, 1.0)
    return float(np.sum((p_prod - p_base) * np.log(p_prod / p_base)))

# Industry alert thresholds: < 0.10 (Stable), 0.10..0.25 (Warn), >= 0.25 (Critical!)
psi = compute_psi(train_quintiles, live_quintiles)

# Kolmogorov-Smirnov (KS) two-sample distance D = sup_x |F_prod(x) - F_base(x)|
ks_stat, ks_pval = ks_2samp(train_sample, live_sample)
# TRAP: At n = 1,000,000, tiny 0.004 shift gives ks_pval < 1e-12! Alert on ks_stat / psi!`}
              steps={[
                {
                  title: '1. Quantile Bin Smoothing (eps = 1e-6)',
                  lines: [4, 5, 6],
                  tag: 'Safe Numerics',
                  explanation:
                    'Convert training baseline into equal-mass quantiles (e.g. 5 or 10 bins) and clip empty bins at 1e-6 so ln(p_prod / p_base) never divides by zero or produces Not-a-Number (NaN).',
                },
                {
                  title: '2. Symmetric Jeffreys Divergence (PSI Formula)',
                  lines: [7, 9, 10],
                  tag: 'Effect-Size Gates',
                  explanation:
                    'Every shifted bin contributes a non-negative penalty (p_prod - p_base) * ln(p_prod / p_base). Standard MLOps gates: PSI < 0.10 (OK), 0.10–0.25 (Investigate), PSI >= 0.25 (Critical shift — trigger alert/retrain).',
                },
                {
                  title: '3. The Large-N KS P-Value Trap',
                  lines: [12, 13, 14],
                  tag: 'Staff Diagnostic',
                  explanation:
                    'Kolmogorov–Smirnov (KS) statistic D measures max CDF gap sup|F_prod - F_base|. At n = 1,000,000 live requests, even a harmless 0.004 shift yields p < 10⁻¹², paging on-call constantly! Always threshold effect size (D >= 0.05 or PSI >= 0.25), not p-values. For high-dim embeddings, track Maximum Mean Discrepancy (MMD — distribution distance using kernel similarities).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Rabanser et al. (NeurIPS 2019) evaluated univariate vs. multivariate drift detectors and highlighted two
                key Staff practices:
              </p>
              <ul>
                <li>
                  <strong>Watch prediction drift AND top-SHAP feature drift:</strong> Monitoring 500 raw features
                  independently triggers constant multiple-testing noise; prioritize model output score{' '}
                  <MathFormula tex="\hat{p}" /> PSI plus the top-10 highest-importance features (or dimensionality-reduced
                  embeddings via Maximum Mean Discrepancy).
                </li>
                <li>
                  <strong>Why PSI beats raw <MathFormula tex="p" />-values:</strong> <MathFormula tex="p" />-values scale
                  with <MathFormula tex="\sqrt{n}" />—measuring sample size rather than distribution change.{' '}
                  <strong>Population Stability Index (PSI)</strong> and KS statistic <MathFormula tex="D" /> stay
                  scale-invariant.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Failing Loudly: An Empirical Study of Methods for Detecting Dataset Shift',
              authors: 'Rabanser, S., Günnemann, S. & Lipton, Z. C.',
              venue: 'NeurIPS, pp. 1396–1408',
              year: 2019,
            },
          ],
        },
        {
          id: 'shadow-canary-bandits-retraining-gates',
          title: 'Production Rollouts, Continuous Retraining & Rollback Gates (2024–2026)',
          subtitle: 'De-risking live ML releases via Shadow dark launches, Canary Service Level Objectives (SLOs), Champion/Challenger bandits, and lineage-tracked rollbacks',
          tag: 'SOTA · Staff MLOps',
          fragments: 3,
          takeaway:
            'Promote models sequentially through Registry sliced-eval gates → Shadow parity/latency checks → Canary SLO ramp with automated rollback → Champion/Challenger multi-armed bandits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MlopsRolloutPipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Shadow vs. Canary Deployments</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Shadow (Dark Launch):</strong> duplicates live traffic asynchronously with zero user
                      impact—verifies <MathFormula tex="p_{99}" /> latency, memory, NaN rates, and prediction PSI (caveat:
                      2× inference cost, blind to feedback loops). <strong>Canary:</strong> serves real users at 1% →
                      5% → 25% with automated <strong>Service Level Objective (SLO)</strong> rollback!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Champion / Challenger Bandits
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Instead of fixed 50/50 A/B splits wasting regret on weaker models,{' '}
                      <strong>Thompson Sampling / UCB</strong> (Upper Confidence Bound — explore–exploit bandits) shift
                      live traffic dynamically toward the higher-reward Challenger while maintaining small holdout
                      exploration for unbiased causal evals.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Retrain &amp; Lineage Rollback Gates
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Never auto-deploy blind scheduled retrains! Pin{' '}
                      <code>(git_sha, iceberg_snapshot, feature_view_v)</code> in the Model Registry, require beating
                      Champion on <strong>sliced PR-AUC, ECE &amp; business cost</strong>; gate streaming KPIs with{' '}
                      <strong>SPRT</strong> (Sequential Probability Ratio Test) and auto-revert on Canary SLO breach!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Real production ML outages rarely come from a typo in gradient descent—they happen when automated
                retraining pipelines ingest corrupted upstream logs (e.g. a silent null column during holiday traffic)
                and push a broken checkpoint straight to 100% of users:
              </p>
              <ul>
                <li>
                  <strong>Minimum Canary Sample Size:</strong> Never trigger automated promotion or rollback after 20
                  requests; require minimum statistical sample size <MathFormula tex="n_{\min}" /> or sequential
                  probability ratio tests for business KPIs, while firing <em>instant</em> rollbacks on hard safety
                  SLOs (HTTP 5xx, <MathFormula tex="p_{99} > 50\text{ ms}" />, NaN predictions, or positive prediction
                  rate jumping &gt; 3×).
                </li>
                <li>
                  <strong>Chapter 2 → Chapter 3 Bridge:</strong> With Statistical Learning Theory (ERM, PAC, VC,
                  Rademacher, Double Descent) and MLOps Evaluation/Feature/Drift foundations locked in, Chapter 3 dives
                  inside the compute engine itself: Tensors, Autodiff, AdamW optimizer states, and GPU mixed-precision
                  training!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The ML Test Score: A Rubric for ML Production Readiness and Technical Debt Reduction',
              authors: 'Breck, E., Cai, S., Nielsen, E., Salib, M. & Sculley, D.',
              venue: 'IEEE International Conference on Big Data, pp. 1123–1132',
              year: 2017,
            },
          ],
        },
        {
          id: 'lab-generalization-and-mlops-drift',
          title: 'Interactive Workbench: Generalization, Metrics, Calibration & Drift',
          subtitle: 'Step-0 Predict → Observe → Explain lab uniting VC vs. Double Descent, PR-AUC vs. ROC-AUC, ECE Temperature Scaling, and PSI Covariate-Shift Alarms',
          tag: 'Interactive Lab · Step-0 POE',
          fragments: 0,
          takeaway:
            'Explore all four quantitative pillars live: p/n double descent past p = n, 0.1% prevalence collapse in PR-AUC, monotonic Temperature Scaling preserving ROC-AUC while cutting ECE, and PSI drift gates.',
          visual: <GeneralizationAndMlopsDriftLab />,
          notes: (
            <>
              <p>
                Walk through all 4 workbench tabs in Step-0 POE mode before moving to the final synthesis check:
              </p>
              <ol>
                <li>
                  <strong>VC vs. Double Descent:</strong> Increase label noise <MathFormula tex="\sigma" /> and watch
                  how the interpolation spike at <MathFormula tex="p/n = 1.0" /> shoots upward while the{' '}
                  <MathFormula tex="p/n > 2" /> minimum-norm interpolator stays smooth.
                </li>
                <li>
                  <strong>PR vs. ROC (Imbalance):</strong> Toggle prevalence <MathFormula tex="\pi" /> from{' '}
                  <code>50%</code> down to <code>0.1%</code>—observe ROC-AUC stay pinned at <code>0.964</code> while
                  PR-AUC plunges and False Positives flood alerts.
                </li>
                <li>
                  <strong>ECE &amp; Calibration:</strong> Drag Temperature <MathFormula tex="T" /> from <code>1.00</code>{' '}
                  to <code>1.85</code> and verify that ROC-AUC stays <code>0.912</code> while ECE drops ~9×.
                </li>
                <li>
                  <strong>PSI Drift Alarm:</strong> Test <code>+0.15σ</code> (Green), <code>+0.38σ</code> (Amber),
                  and <code>+0.75σ</code> (Red critical <MathFormula tex="\ge 0.25" />).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-drift-and-mlops-synthesis',
          title: 'Diagnostic Check: Distribution Shift, PSI & Production Rollout Gates',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.3',
          fragments: 0,
          takeaway:
            'At n = 10⁶ live requests, raw KS p-values false-alarm on negligible shifts; monitor effect sizes (PSI >= 0.25 / KS D), diagnose Concept Drift from feedback loops, and enforce Canary SLO gates.',
          visual: (
            <CheckQuestion
              scenario="A high-volume payment fraud model (1.2 million requests/hour) sees two events: (1) a two-sample KS test on feature `tx_hour` triggers p = 2e-11 with KS statistic D = 0.005 and PSI = 0.012; (2) meanwhile, blocked users mutate fraud patterns so precision collapses on new transactions even though P(X) stayed flat."
              prompt="How should the Staff MLOps pipeline interpret event (1) vs. event (2)?"
              options={[
                {
                  id: 'a',
                  label: 'Event (1) proves critical covariate shift requiring immediate rollback; Event (2) is Label Shift fixable by Temperature Scaling',
                  detail: 'Any KS p-value below 0.01 signals catastrophic feature drift regardless of sample size n.',
                },
                {
                  id: 'b',
                  label: 'Event (1) is a large-n p-value false alarm (tiny D/PSI); Event (2) is Concept Drift P(Y|X) requiring fresh labels & gated Shadow/Canary retrain',
                  detail: 'Effect-size thresholds (PSI/D) suppress million-row noise while Concept Drift demands fresh training labels.',
                },
                {
                  id: 'c',
                  label: 'Event (1) requires switching from Redis to Parquet; Event (2) is resolved by lowering the Bayes threshold τ* to 0.50',
                  detail: 'Changing online storage engines removes KS statistical significance at high traffic.',
                },
                {
                  id: 'd',
                  label: 'Both events are resolved by running Shadow dark launches with zero Canary SLO rollback rules',
                  detail: 'Shadow mode automatically collects counterfactual labels for blocked transactions.',
                },
              ]}
              correctId="b"
              explanation="At n = 1.2M/hour, any tiny 0.005 shift in empirical CDF makes KS p-values plummet below 10⁻¹¹, so production monitors alert on effect size (PSI >= 0.25 or KS D), recognizing Event (1) as benign noise. Event (2) changes P(Y|X) while P(X) stays flat—classic adversarial Concept Drift—requiring fresh labeled data (plus exploration/holdout to break feedback loops) promoted safely through Registry, Shadow, and Canary SLO rollback gates."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option B is correct</strong> because it separates statistical noise at scale from true
                distribution shift. At <MathFormula tex="n = 1.2\text{M}" /> requests/hour, even a trivial{' '}
                <MathFormula tex="D = 0.005" /> CDF wobble pushes KS <MathFormula tex="p" />-values far below{' '}
                <MathFormula tex="10^{-10}" />; checking effect size (<MathFormula tex="\text{PSI} = 0.012 \ll 0.25" />)
                correctly dismisses Event (1) as benign noise. Event (2), however, breaks <MathFormula tex="P(Y|X)" />{' '}
                while <MathFormula tex="P(X)" /> stays flat—classic adversarial <strong>Concept Drift</strong>. It
                requires fresh labeled data (plus small exploration holdouts to break censoring/feedback loops) promoted
                safely through Registry, Shadow, and Canary SLO rollback gates.
              </p>
              <ul>
                <li>
                  <strong>Why Option A fails:</strong> Treating tiny <MathFormula tex="p" />-values at million-row scale
                  as emergencies guarantees constant false-alarm rollbacks, and Temperature Scaling cannot repair
                  flipped <MathFormula tex="P(Y|X)" /> relationships.
                </li>
                <li>
                  <strong>Why Option C fails:</strong> Swapping storage engines (Redis vs. Parquet) does not alter the
                  underlying traffic distribution, and forcing <MathFormula tex="\tau^* = 0.50" /> throws away
                  cost-optimal fraud thresholding.
                </li>
                <li>
                  <strong>Why Option D fails:</strong> Shadow mode replays live traffic asynchronously with zero user
                  impact, so it cannot observe counterfactual outcomes on blocked transactions or replace Canary SLO
                  gates.
                </li>
              </ul>
              <p>
                Congratulations on completing Chapter 2! You now connect formal generalization bounds (ERM, PAC, VC,
                Rademacher, Double Descent) directly to the production reliability stack (PR-AUC, ECE calibration,
                ASOF Feature Stores, PSI/KS monitors, and Canary SLO rollouts).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
