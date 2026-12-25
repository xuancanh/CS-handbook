import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'tf-drift-destroy'
  | 'gitops-canary-rollback'
  | 'iam-confused-deputy'
  | 'otel-cardinality-oom';

type PredictionChoice =
  | 'cascading-replace'
  | 'auto-canary-abort'
  | 'oidc-scp-blocked'
  | 'tsdb-oom-blind-traces';

interface NodeSpec {
  id: string;
  title: string;
  sub: string;
  detail: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'neutral';
}

interface EdgeSpec {
  pill: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
  dashed?: boolean;
}

interface ScenarioPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  topologyLine: string;
  questionStem: string;
  truth: PredictionChoice;
  stateOutcome: string;
  controlSignal: string;
  blastRadius: string;
  recoveryTime: string;
  nodes: [NodeSpec, NodeSpec, NodeSpec, NodeSpec];
  edges: [EdgeSpec, EdgeSpec, EdgeSpec];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'cascading-replace': 'Cascading Destroy/Replace',
  'auto-canary-abort': 'Auto-Abort & Drain Canary',
  'oidc-scp-blocked': 'Blocked by OIDC + SCP',
  'tsdb-oom-blind-traces': 'TSDB OOM + Blind Traces',
};

const PRESETS: Record<PresetId, ScenarioPreset> = {
  'tf-drift-destroy': {
    id: 'tf-drift-destroy',
    shortLabel: '1. Terraform Drift & Replace',
    title: 'Out-of-Band Console Drift + Unreviewed Terraform DAG Replace',
    topologyLine: 'Console Hotfix → State Refresh → ForcesNew Subnet Key → Prod DB Drop',
    questionStem:
      'An engineer hotfixes a production Relational Database Service (RDS) subnet group via the cloud console (creating state drift), and a later Terraform pull request renames an upstream Virtual Private Cloud (VPC) subnet resource key without a moved block and runs -auto-approve. What happens?',
    truth: 'cascading-replace',
    stateOutcome: 'Stale Drift Overwritten',
    controlSignal: 'DAG ForcesNew Edge',
    blastRadius: 'Prod Subnet + DB Downtime',
    recoveryTime: '45–90 min Restore',
    nodes: [
      { id: 'n0', title: 'Console Hotfix', sub: 'Manual SG / Subnet Edit', detail: 'Diverges from State JSON', tone: 'warn' },
      { id: 'n1', title: 'Terraform Plan', sub: '3-Way State Refresh', detail: 'Sees key rename as delete', tone: 'accent' },
      { id: 'n2', title: 'DAG Apply (-/+) ', sub: 'Destroy Before Create', detail: 'Drops live subnet + SG', tone: 'danger' },
      { id: 'n3', title: 'Prod RDS Fleet', sub: 'Active Connections Cut', detail: 'Outage until recreate', tone: 'danger' },
    ],
    edges: [
      { pill: 'Drift outside HCL state', tone: 'warn' },
      { pill: 'Missing moved {} block', tone: 'danger' },
      { pill: 'Downstream ForcesNew', tone: 'danger', dashed: true },
    ],
    stepSummaries: [
      'Inspect the workflow: Terraform tracks resources by state address in remote JavaScript Object Notation (JSON) state, not by intent alone. Predict the outcome when a subnet key is renamed without a moved block and -auto-approve skips human plan review.',
      'During refresh, Terraform reads the live Cloud Application Programming Interface (API) and reverts the manual console hotfix while classifying the renamed HashiCorp Configuration Language (HCL) resource key as destroy old + create new.',
      'The Directed Acyclic Graph (DAG) propagates the subnet ID change downstream into the RDS DBSubnetGroup, triggering ForcesNew destruction before replacement when create_before_destroy is absent.',
      'Cascading Destroy/Replace! Never bypass plan review with -auto-approve on stateful infrastructure; use moved {} blocks for refactors, lifecycle { create_before_destroy = true }, or continuous Crossplane controllers.',
    ],
    verdictDetail:
      'State-address renames without moved {} trigger ForcesNew destruction across dependent DAG edges.',
  },
  'gitops-canary-rollback': {
    id: 'gitops-canary-rollback',
    shortLabel: '2. ArgoCD Canary Rollback',
    title: 'Pull-Based GitOps Canary + Automated SLO AnalysisRun Abort',
    topologyLine: 'Git Commit v2.4 → Argo Rollouts 20% → OTel 5xx Spike → Instant Drain',
    questionStem:
      'Argo Operations (ArgoCD) + Argo Rollouts pulls release v2.4.0 from Git and shifts 20% of ingress traffic to the canary ReplicaSet. An OpenTelemetry (OTel) AnalysisRun queries Prometheus every 30 s and sees 4.2% HTTP 500s against a 0.5% Service Level Objective (SLO) threshold. What happens?',
    truth: 'auto-canary-abort',
    stateOutcome: 'Converges to v2.3.9',
    controlSignal: 'AnalysisRun Fail (4.2%)',
    blastRadius: '20% Slice for < 60 s',
    recoveryTime: '< 15 s Auto-Drain',
    nodes: [
      { id: 'n0', title: 'Git Repo v2.4', sub: 'Pull-Based Sync', detail: 'Zero CI kubeconfig keys', tone: 'accent' },
      { id: 'n1', title: 'Argo Rollouts', sub: '20% Canary Weight', detail: '80% stays on v2.3.9', tone: 'warn' },
      { id: 'n2', title: 'OTel Prometheus', sub: '30 s AnalysisRun', detail: '4.2% 5xx > 0.5% SLO', tone: 'danger' },
      { id: 'n3', title: 'Auto-Abort Gate', sub: 'Weight Reset to 0%', detail: '100% traffic on v2.3.9', tone: 'ok' },
    ],
    edges: [
      { pill: 'In-cluster pull loop', tone: 'accent' },
      { pill: '20% canary traffic', tone: 'warn' },
      { pill: 'SLO breach → abort!', tone: 'ok', dashed: true },
    ],
    stepSummaries: [
      'Inspect the GitOps control loop: ArgoCD pulls signed manifests inside the cluster (no external push credentials in CI runners), while Argo Rollouts shifts 20% traffic to v2.4.0. Predict the controller response when 5xx errors hit 4.2%.',
      'At t=30 s, the AnalysisRun executes its PromQL query against the canary ReplicaSet label and observes 4.2% 5xx responses—exceeding the 0.5% SLO gate by 8.4×.',
      'Instead of waiting for a human pager wake-up or advancing to 50%, Argo Rollouts transitions the Rollout phase to Degraded and immediately programs the Load Balancer / Service Mesh to shift canary weight back to 0%.',
      'Auto-Abort & Drain Canary! Bounded canary weights plus automated SLO telemetry gates cap blast radius to 20% for a single observation window and recover in seconds without manual intervention.',
    ],
    verdictDetail:
      'Pull-based GitOps combined with AnalysisRun SLO telemetry bounds blast radius and drains bad canaries automatically.',
  },
  'iam-confused-deputy': {
    id: 'iam-confused-deputy',
    shortLabel: '3. OIDC & SCP Guardrail',
    title: 'Short-Lived OIDC Workload Federation + Organization SCP Enforcement',
    topologyLine: 'Forked PR Job → OIDC JWT Claims → STS Trust Condition → SCP Boundary',
    questionStem:
      'A Continuous Integration (CI) workflow uses OpenID Connect (OIDC) JSON Web Token (JWT) federation to exchange short-lived Security Token Service (STS) credentials (15-min Time To Live) instead of static Identity and Access Management (IAM) keys, guarded by a sub claim condition and an Organization Service Control Policy (SCP). A forked pull request attempts to assume the deploy role. What happens?',
    truth: 'oidc-scp-blocked',
    stateOutcome: 'Zero Static Secrets',
    controlSignal: 'sub Claim Mismatch',
    blastRadius: '0 Resources Exposed',
    recoveryTime: '0 s (Denied at STS)',
    nodes: [
      { id: 'n0', title: 'Forked PR Job', sub: 'Untrusted CI Branch', detail: 'Requests deploy role', tone: 'danger' },
      { id: 'n1', title: 'OIDC IdP JWT', sub: 'Signed Claims Token', detail: 'sub: pull_request', tone: 'warn' },
      { id: 'n2', title: 'STS Trust Check', sub: 'Requires refs/heads/main', detail: 'Condition fails → 403', tone: 'ok' },
      { id: 'n3', title: 'SCP + KMS Gate', sub: 'Explicit Deny Ceiling', detail: 'Blocks wildcards/regions', tone: 'ok' },
    ],
    edges: [
      { pill: 'Signed JWT (no key)', tone: 'warn' },
      { pill: 'StringEquals fails', tone: 'ok' },
      { pill: 'Defense in depth', tone: 'ok', dashed: true },
    ],
    stepSummaries: [
      'Inspect the zero-static-secret identity pipeline: CI runners hold no stored cloud keys; they request a cryptographic OIDC JWT from the CI identity provider (IdP) and present it to Cloud STS. Predict what happens on a forked PR.',
      'The IdP faithfully signs the caller context into the JWT: sub = "repo:org/app:pull_request", aud = "sts.amazonaws.com". Neither the fork nor the runner can forge a refs/heads/main claim.',
      'STS evaluates the IAM role trust policy StringEquals condition on sub and immediately returns AccessDenied (HTTP 403). Even for valid main deploys, the Organization SCP enforces an explicit Deny ceiling on restricted regions and KMS root key deletion.',
      'Blocked by OIDC + SCP! Ephemeral 15-min STS tokens tied to exact git branch/environment claims eliminate leaked static key rotation crises and enforce least-privilege guardrails.',
    ],
    verdictDetail:
      'OIDC claim conditions reject untrusted callers at STS token exchange before any KMS or IAM permissions are granted.',
  },
  'otel-cardinality-oom': {
    id: 'otel-cardinality-oom',
    shortLabel: '4. OTel Cardinality Trap',
    title: 'High-Cardinality Metric Labels + Head-Based 1% Trace Sampling',
    topologyLine: 'user_id + request_id Labels → 12 Histogram Buckets → TSDB OOM + Lost Errors',
    questionStem:
      'An engineer attaches user_id (2,000,000 distinct values) and request_id as metric labels on an OpenTelemetry (OTel) latency histogram (12 buckets) scraped by Prometheus Time-Series Database (TSDB), while configuring 1% head-based trace sampling. What fails in production?',
    truth: 'tsdb-oom-blind-traces',
    stateOutcome: 'TSDB OOM Crash',
    controlSignal: '24M+ Active Series',
    blastRadius: 'Fleet Telemetry Blackout',
    recoveryTime: '30–60 min Mitigation',
    nodes: [
      { id: 'n0', title: 'OTel App SDK', sub: 'Unbounded Label Keys', detail: 'user_id + request_id', tone: 'danger' },
      { id: 'n1', title: '12-Bucket Hist', sub: 'Cartesian Product C', detail: '2M × 12 = 24M+ series', tone: 'danger' },
      { id: 'n2', title: 'Prometheus TSDB', sub: 'Head Block in RAM', detail: 'OOMKill @ ~240 GiB', tone: 'danger' },
      { id: 'n3', title: 'Head 1% Sampler', sub: 'Blind Root Coin Flip', detail: 'Drops 99% of errors!', tone: 'warn' },
    ],
    edges: [
      { pill: 'Cartesian blowup', tone: 'danger' },
      { pill: '~10 KB/series in RAM', tone: 'danger' },
      { pill: 'No tail error keep', tone: 'warn', dashed: true },
    ],
    stepSummaries: [
      'Inspect the telemetry pipeline: every unique combination of metric name + label key/value + histogram bucket allocates a distinct active time series in TSDB memory. Predict the impact of unbounded user_id/request_id labels plus 1% head sampling.',
      'By the Cartesian bound C = product(|L_i|), 2,000,000 users × 12 histogram buckets creates 24,000,000+ active series—and adding request_id makes C grow monotonically with every HTTP request.',
      'Prometheus TSDB head chunks and inverted posting indexes exhaust node memory and OOMKill, blinding cluster alerting. Simultaneously, 1% head-based sampling decides at span start before the HTTP status is known, discarding 99% of actual 5xx error traces.',
      'TSDB OOM + Blind Traces! Keep metrics strictly low-cardinality (route template, status class), move user_id/request_id to structured logs, traces, or Prometheus Exemplars, and use tail-based sampling in the OTel Gateway Collector to retain 100% of error/high-latency traces.',
    ],
    verdictDetail:
      'Unbounded metric labels blow up TSDB memory O(product |L_i|) while 1% head sampling discards 99% of rare error traces.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Trigger / Boundary',
  '3. Propagation',
  '4. Verdict & Sizing',
] as const;

const TONE_MAP: Record<NodeSpec['tone'], { fill: string; stroke: string; text: string }> = {
  accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
  ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
  danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
  purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
  neutral: { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' },
};

export function IacDriftAndGitOpsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('tf-drift-destroy');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.iac-anim-target',
        { opacity: 0.55, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.25,
          stagger: 0.04,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showEdgePills = step >= 1;
  const showDetail = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'auto-canary-abort' || preset.truth === 'oidc-scp-blocked'
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  // 4-node geometry across 840x272 SVG with explicit clearance for pills above/below
  const nodeXs = [24, 232, 440, 648];
  const nodeW = 164;
  const nodeY = 98;
  const nodeH = 88;
  const arrowY = 142;

  return (
    <CustomLab
      title="IaC Drift, GitOps Canary, OIDC Guardrails & OTel Cardinality Simulator"
      badge="Staff Operations Lab · POE"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Scenario Presets */}
        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Step Pills */}
        <div className="step-pills">
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 600 }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(Object.keys(PREDICTION_LABELS) as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {PREDICTION_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Control Loop / Pipeline SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.35rem',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.topologyLine}
            </span>
          </div>

          <svg
            viewBox="0 0 840 272"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Control plane, security, and observability trace for ${preset.title}`}
          >
            <defs>
              <marker id="lab-iac-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lab-iac-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="lab-iac-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="lab-iac-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="lab-iac-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="8"
              width="828"
              height="256"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            <text x="22" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
              Control-Loop &amp; Telemetry Trace (Step {step + 1} of {STEP_LABELS.length})
            </text>
            <text x="818" y="29" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Predict–Observe–Explain (POE)
            </text>

            {/* Connectors & Edge Pills strictly clear of node boxes */}
            {preset.edges.map((edge, idx) => {
              const x1 = nodeXs[idx] + nodeW + 3;
              const x2 = nodeXs[idx + 1] - 5;
              const midX = (x1 + x2) / 2;
              const tm = TONE_MAP[edge.tone];
              const isAbove = idx % 2 === 0;
              const pillY = isAbove ? 52 : 206;
              const pillW = 166;
              const pillH = 26;
              const leaderY1 = isAbove ? pillY + pillH : pillY;

              return (
                <g key={`edge-${idx}`} className="iac-anim-target">
                  <line
                    x1={x1}
                    y1={arrowY}
                    x2={x2}
                    y2={arrowY}
                    stroke={tm.stroke}
                    strokeWidth="2.1"
                    strokeDasharray={edge.dashed ? '4 3' : undefined}
                    markerEnd={`url(#lab-iac-arr-${edge.tone})`}
                  />

                  {showEdgePills && (
                    <g>
                      <line
                        x1={midX}
                        y1={leaderY1}
                        x2={midX}
                        y2={arrowY}
                        stroke={tm.stroke}
                        strokeWidth="1.1"
                        strokeDasharray="2 2"
                        opacity="0.7"
                      />
                      <rect
                        x={midX - pillW / 2}
                        y={pillY}
                        width={pillW}
                        height={pillH}
                        rx={13}
                        fill={tm.fill}
                        stroke={tm.stroke}
                        strokeWidth="1.3"
                      />
                      <text
                        x={midX}
                        y={pillY + 16.5}
                        textAnchor="middle"
                        fontSize="9.3"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={tm.text}
                      >
                        {edge.pill}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Node Cards */}
            {preset.nodes.map((node, idx) => {
              const x = nodeXs[idx];
              const tm = TONE_MAP[node.tone];
              const active = step >= 2 || idx === 0;
              return (
                <g key={node.id} className="iac-anim-target" opacity={active ? 1 : 0.78}>
                  <rect
                    x={x}
                    y={nodeY}
                    width={nodeW}
                    height={nodeH}
                    rx={8}
                    fill={tm.fill}
                    stroke={tm.stroke}
                    strokeWidth={step >= 2 ? 1.8 : 1.4}
                  />
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 24}
                    textAnchor="middle"
                    fontSize="11.3"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.title}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 45}
                    textAnchor="middle"
                    fontSize="9.6"
                    fontWeight="600"
                    fill={tm.text}
                  >
                    {node.sub}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 67}
                    textAnchor="middle"
                    fontSize="9.1"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {showDetail ? node.detail : 'Inspecting path...'}
                  </text>
                </g>
              );
            })}

            <text x="22" y="253" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              Invariant: Reconcile declaratively, verify identity via short-lived claims, and bound telemetry cardinality.
            </text>
          </svg>
        </div>

        {/* 4 Telemetry / Verdict KPI Tiles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '0.5rem',
          }}
        >
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              State / Pipeline Outcome
            </div>
            <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.stateOutcome : 'Pending Step 4'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              Control Signal
            </div>
            <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.controlSignal : 'Pending Step 4'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              Blast Radius
            </div>
            <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.blastRadius : 'Pending Step 4'}
            </div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              Recovery / Latency
            </div>
            <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
              {showVerdict ? preset.recoveryTime : 'Pending Step 4'}
            </div>
          </div>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (preset.truth === 'auto-canary-abort' || preset.truth === 'oidc-scp-blocked') && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth !== 'auto-canary-abort' && preset.truth !== 'oidc-scp-blocked' && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {PREDICTION_LABELS[preset.truth]} — {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${PREDICTION_LABELS[prediction]}) differed`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
