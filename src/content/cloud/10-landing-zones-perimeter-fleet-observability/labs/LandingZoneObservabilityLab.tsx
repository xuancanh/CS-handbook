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
  | 'scp-blast-radius'
  | 'gwlb-geneve-ssm'
  | 'otel-tail-tsdb'
  | 'privatelink-hyok-cnapp';

type PredictionChoice =
  | 'scp-caps-blast-radius'
  | 'gwlb-preserves-5tuple'
  | 'tail-hash-and-exemplars'
  | 'hyok-latency-cnapp-graph';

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

interface LandingZonePreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  workloadLine: string;
  questionStem: string;
  truth: PredictionChoice;
  securityMetric: string;
  telemetryMetric: string;
  latencyMetric: string;
  costOutcomeMetric: string;
  nodes: [NodeSpec, NodeSpec, NodeSpec, NodeSpec, NodeSpec];
  edges: [EdgeSpec, EdgeSpec, EdgeSpec, EdgeSpec];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'scp-caps-blast-radius': 'SCP Intersects Privilege; WORM Account Isolates Logs',
  'gwlb-preserves-5tuple': 'GWLB Geneve Preserves 5-Tuple; SSM Drops Port 22',
  'tail-hash-and-exemplars': 'Trace-ID Hash Captures 100% Errors + Exemplars Cut TSDB',
  'hyok-latency-cnapp-graph': 'PrivateLink PrincipalOrgID + HYOK Latency vs. CNAPP',
};

const PRESETS: Record<PresetId, LandingZonePreset> = {
  'scp-blast-radius': {
    id: 'scp-blast-radius',
    shortLabel: '1. SCP Blast Radius',
    title: 'Single-Account Compromise vs. AWS Organizations Landing Zone & SCP Guardrails',
    workloadLine: 'Leaked Prod App Role (*:*) -> Attempts cloudtrail:DeleteTrail + S3 Backup Wipe',
    questionStem:
      'An attacker steals a role with AdministratorAccess (*:*) inside a Prod Workload Account under an AWS Organizations Landing Zone. What stops them from wiping CloudTrail logs or deleting immutable backups?',
    truth: 'scp-caps-blast-radius',
    securityMetric: 'Explicit SCP Deny',
    telemetryMetric: 'Immutable WORM Trail',
    latencyMetric: '0 ms Runtime Overhead',
    costOutcomeMetric: '1-Account Blast Cap',
    nodes: [
      { id: 'n0', title: 'Compromised Pod', sub: 'Role: *:* in Prod', detail: 'Tries DeleteTrail + S3', tone: 'danger' },
      { id: 'n1', title: 'Org SCP Ceiling', sub: 'Prod OU Guardrail', detail: 'Deny DeleteTrail/KMS', tone: 'purple' },
      { id: 'n2', title: 'IAM Intersection', sub: '(*:*) ∩ SCP \ Deny', detail: 'AccessDenied at STS', tone: 'ok' },
      { id: 'n3', title: 'Log Archive Acct', sub: 'Separate Account', detail: 'S3 Object Lock WORM', tone: 'ok' },
      { id: 'n4', title: 'Isolated Blast', sub: 'Other OUs Untouched', detail: 'Forensic log intact', tone: 'ok' },
    ],
    edges: [
      { pill: 'Calls cloudtrail:Delete', tone: 'danger' },
      { pill: 'Monotonic SCP cap', tone: 'purple' },
      { pill: 'Cross-acct boundary', tone: 'ok' },
      { pill: '0 log tampering', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the blast radius: in a single-account cloud, an AdministratorAccess leak can disable CloudTrail, schedule KMS key deletion, and wipe S3 backups. Predict how a Landing Zone contains it.',
      'In AWS Organizations / GCP Folders, Service Control Policies (SCPs) act as strict upper bounds: Effective = (OU SCP ∩ Account SCP ∩ IAM Allow) \\ Explicit Deny. Even *:* cannot bypass an SCP Deny.',
      'Simultaneously, CloudTrail and VPC Flow Logs stream out-of-band into a dedicated Security / Log Archive Account protected by S3 Object Lock (WORM), where no workload-account IAM role has write/delete permission.',
      'Blast Radius Contained! Account-per-workload + SCP guardrails isolate API quotas, VPCs, and IAM compromises while preserving tamper-proof forensic evidence in the Log Archive account.',
    ],
    verdictDetail: 'SCP intersection blocks destructive control-plane APIs even for *:* roles, and separate Log Archive accounts protect WORM audit trails.',
  },
  'gwlb-geneve-ssm': {
    id: 'gwlb-geneve-ssm',
    shortLabel: '2. GWLB & Bastionless SSM',
    title: 'Cloud Security Perimeter: WAF + GWLB Geneve Inspection & Bastionless SSM Access',
    workloadLine: 'Ingress Traffic -> WAF -> GWLB (UDP 6081 GENEVE) -> Inline NGFW -> SSM Private EC2',
    questionStem:
      'A regulated VPC routes north-south traffic through an inline firewall appliance without breaking source client IP visibility and replaces SSH jump hosts. How do GWLB and SSM enforce this?',
    truth: 'gwlb-preserves-5tuple',
    securityMetric: '0 Public SSH Ports',
    telemetryMetric: 'Flow Logs + SSM Audit',
    latencyMetric: '+0.4 ms GENEVE Hop',
    costOutcomeMetric: '5-Tuple Intact',
    nodes: [
      { id: 'n0', title: 'Edge WAF / IGW', sub: 'L7 Rule Filter', detail: 'Blocks OWASP Top 10', tone: 'accent' },
      { id: 'n1', title: 'GWLB Endpoint', sub: 'Bump-in-the-Wire', detail: 'Steers VPC route', tone: 'purple' },
      { id: 'n2', title: 'Inline Firewall', sub: 'GENEVE UDP 6081', detail: 'Sees orig 5-tuple!', tone: 'ok' },
      { id: 'n3', title: 'Private Workload', sub: 'No IGW / No Port 22', detail: 'VPC Flow Logs ON', tone: 'ok' },
      { id: 'n4', title: 'SSM Session Mgr', sub: 'Outbound HTTPS 443', detail: 'IAM + S3 transcript', tone: 'ok' },
    ],
    edges: [
      { pill: 'Clean L7 passed', tone: 'accent' },
      { pill: 'Encap GENEVE + Cookie', tone: 'purple' },
      { pill: 'Inspects without SNAT', tone: 'ok' },
      { pill: 'Zero inbound port 22', tone: 'ok', dashed: true },
    ],
    stepSummaries: [
      'Inspect the perimeter: traditional L4/L7 proxies terminate or SNAT connections, hiding the true source IP from inline IDS/IPS appliances, while SSH bastions expose port 22 and static keys. Predict the fix.',
      'Gateway Load Balancer (GWLB) intercepts traffic transparently via VPC Ingress Routing and encapsulates raw L3 packets inside GENEVE (UDP 6081) along with a flow-tracking TLV cookie.',
      'Stateless firewall appliances inspect the original inner 5-tuple (client IP, port, TLS SNI), drop or pass packets, and return them via GENEVE to the exact same GWLB flow without asymmetric-routing SNAT.',
      'Zero-Trust Perimeter Confirmed! Engineers access private hosts via AWS SSM Session Manager over outbound HTTPS (PrivateLink), logging full shell transcripts to CloudTrail/S3 with zero open SSH ports.',
    ],
    verdictDetail: 'GWLB encapsulates L3 packets in GENEVE (UDP 6081) to preserve original 5-tuples across inline NGFWs, while SSM eliminates port 22.',
  },
  'otel-tail-tsdb': {
    id: 'otel-tail-tsdb',
    shortLabel: '3. OTel Tail & TSDB RAM',
    title: 'Fleet Observability: Trace-ID Tail-Sampling Router & High-Cardinality TSDB Bounds',
    workloadLine: '50k Spans/s + Unbounded user_id Label -> OTel Collector Tier -> TSDB + Trace Store',
    questionStem:
      'A fleet emits 50k spans/s with 0.2% rare 500 errors and attaches customer_id to Prometheus histogram labels. Head sampling (1%) misses 99% of errors and TSDB RAM spikes 40×. How do you fix both?',
    truth: 'tail-hash-and-exemplars',
    securityMetric: '100% Error Traces',
    telemetryMetric: 'Buffer = lam * s * W',
    latencyMetric: 'W_decision = 20 s',
    costOutcomeMetric: '95% Lower TSDB RAM',
    nodes: [
      { id: 'n0', title: 'App OTel SDKs', sub: '50k Spans/s + Logs', detail: 'Drop customer_id label', tone: 'warn' },
      { id: 'n1', title: 'Node DaemonSet', sub: 'LoadBalanceExporter', detail: 'hash(trace_id) % N', tone: 'accent' },
      { id: 'n2', title: 'Tail Gateway', sub: '20s Stateful Ring', detail: '~10-20 GiB fleet RAM', tone: 'purple' },
      { id: 'n3', title: 'Policy Engine', sub: 'Status=5xx OR >500ms', detail: 'Keeps 100% tail faults', tone: 'ok' },
      { id: 'n4', title: 'TSDB + Exemplars', sub: 'Bounded Labels', detail: 'Links p99 -> trace_id', tone: 'ok' },
    ],
    edges: [
      { pill: 'Strip high-card labels', tone: 'warn' },
      { pill: 'Consistent trace_id', tone: 'accent' },
      { pill: 'Hold W=20s in RAM', tone: 'purple' },
      { pill: '100% faults + 1% OK', tone: 'ok' },
    ],
    stepSummaries: [
      'Inspect the telemetry collapse: 1% head sampling drops 99% of rare 0.2% faults before the request finishes, and unbounded customer_id labels multiply active TSDB series into Prometheus OOMs. Predict the cure.',
      'Step 1 (Traces): Node DaemonSets route spans using consistent hashing on trace_id (LoadBalanceExporter) so all spans of a distributed request land on the same Gateway Collector.',
      'Step 2 (Tail Policy): Gateways buffer spans for W_decision = 20s (RAM bound M = lambda * s_span * W), retaining 100% of error or slow (>500ms) traces while downsampling healthy 200 OKs to 1%.',
      'Step 3 (Metrics & Bill): Removing customer_id from Prometheus labels caps TSDB cardinality, while Prometheus Exemplars attach sample trace_ids to p99 histogram buckets for instant drill-down!',
    ],
    verdictDetail: 'Consistent hash(trace_id) + 20s tail-sampling gateways capture 100% of faults, while dropping unbounded metric labels + using Exemplars prevents TSDB OOMs.',
  },
  'privatelink-hyok-cnapp': {
    id: 'privatelink-hyok-cnapp',
    shortLabel: '4. PrivateLink, HYOK & CNAPP',
    title: 'Cross-Account PrivateLink Governance, Sovereign HYOK KMS & CNAPP Attack Paths',
    workloadLine: 'Shared SaaS Producer -> PrivateLink (PrincipalOrgID) + HYOK XKS -> CNAPP Graph',
    questionStem:
      'A bank mandates Hold Your Own Key (HYOK / KMS External Key Store), cross-account PrivateLink governance, and CNAPP toxic-path defense. What operational trade-off does HYOK introduce, and what does CNAPP catch?',
    truth: 'hyok-latency-cnapp-graph',
    securityMetric: 'Zero Exfil to Rogue',
    telemetryMetric: 'CNAPP Attack Graph',
    latencyMetric: '+8-20 ms XKS RTT',
    costOutcomeMetric: 'Strict Sovereignty',
    nodes: [
      { id: 'n0', title: 'Workload VPC', sub: 'PrivateLink Consumer', detail: 'Enforces PrincipalOrgID', tone: 'ok' },
      { id: 'n1', title: 'Endpoint Policy', sub: 'Allows Org o-xyz Only', detail: 'Blocks rogue S3 push', tone: 'accent' },
      { id: 'n2', title: 'Cloud KMS -> XKS', sub: 'HYOK External HSM', detail: 'Key never in cloud!', tone: 'purple' },
      { id: 'n3', title: 'Sovereign HSM', sub: 'On-Prem / Colo Rack', detail: '+8-20 ms + WAN risk', tone: 'warn' },
      { id: 'n4', title: 'CNAPP Graph', sub: 'CSPM + CIEM + Net', detail: 'Spots toxic path', tone: 'ok' },
    ],
    edges: [
      { pill: 'No public internet', tone: 'ok' },
      { pill: 'OrgID condition', tone: 'accent' },
      { pill: 'mTLS to XKS proxy', tone: 'purple' },
      { pill: 'Flags toxic combo', tone: 'warn' },
    ],
    stepSummaries: [
      'Inspect the governance stack: PrivateLink avoids internet exposure, HYOK keeps encryption keys outside the cloud provider, and CNAPP correlates posture. Predict the trade-offs and protections.',
      'PrivateLink VPC Endpoint Policies with aws:PrincipalOrgID prevent a compromised EC2 instance from using a private S3/Service endpoint to exfiltrate data into an attacker’s external AWS account.',
      'With HYOK (AWS KMS External Key Store / XKS), root keys live strictly inside your external HSM—giving instant kill-switch revocation, at the cost of +8–20 ms GenerateDataKey RTT and external WAN availability coupling (cache DEKs!).',
      'CNAPP Graph Confirmed! Unlike flat checklist CSPM tools, a CNAPP graph correlates Public Exposure + CVE Runtime + CIEM IAM Reachability to prioritize the single toxic path leading to crown-jewel data.',
    ],
    verdictDetail: 'PrincipalOrgID blocks cross-account exfiltration, HYOK trades +latency/WAN dependency for sovereign key custody, and CNAPP graphs expose toxic attack chains.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Mechanism & Path',
  '3. Boundary / Physics',
  '4. Sizing & Verdict',
] as const;

const TONE_MAP: Record<NodeSpec['tone'], { fill: string; stroke: string; text: string }> = {
  accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
  ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
  danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
  purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
  neutral: { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' },
};

export function LandingZoneObservabilityLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('scp-blast-radius');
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
        '.lz-anim-target',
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
    : preset.truth === 'hyok-latency-cnapp-graph'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  const nodeXs = [18, 188, 358, 528, 698];
  const nodeW = 124;
  const nodeY = 112;
  const nodeH = 82;
  const arrowY = 153;

  return (
    <CustomLab
      title="Landing Zones, Cloud Perimeter & Fleet Observability Simulator"
      badge="Security & Obs Lab · POE"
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
              {preset.workloadLine}
            </span>
          </div>

          <svg
            viewBox="0 0 840 320"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Landing zone and fleet observability trace for ${preset.title}`}
          >
            <defs>
              <marker id="lab-lz-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lab-lz-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="lab-lz-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="lab-lz-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="lab-lz-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="8"
              width="828"
              height="304"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            <text x="20" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
              Landing Zone &amp; Telemetry Pipeline Trace (Step {step + 1} of {STEP_LABELS.length})
            </text>
            <text x="820" y="30" textAnchor="end" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              SCP Guardrails · GWLB GENEVE · OTel Tail Router · HYOK &amp; CNAPP
            </text>

            {preset.edges.map((edge, idx) => {
              const x1 = nodeXs[idx] + nodeW + 2;
              const x2 = nodeXs[idx + 1] - 4;
              const midX = (x1 + x2) / 2;
              const tm = TONE_MAP[edge.tone];
              const isAbove = idx % 2 === 0;
              const pillY = isAbove ? 64 : 214;
              const pillW = 148;
              const pillH = 24;
              const leaderY1 = isAbove ? pillY + pillH : pillY;
              const leaderY2 = arrowY;

              return (
                <g key={`edge-${idx}`} className="lz-anim-target">
                  <line
                    x1={x1}
                    y1={arrowY}
                    x2={x2}
                    y2={arrowY}
                    stroke={tm.stroke}
                    strokeWidth="2.1"
                    strokeDasharray={edge.dashed ? '4 3' : undefined}
                    markerEnd={`url(#lab-lz-arr-${edge.tone})`}
                  />

                  {showEdgePills && (
                    <g>
                      <line
                        x1={midX}
                        y1={leaderY1}
                        x2={midX}
                        y2={leaderY2}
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
                        rx={12}
                        fill={tm.fill}
                        stroke={tm.stroke}
                        strokeWidth="1.3"
                      />
                      <text
                        x={midX}
                        y={pillY + 15.5}
                        textAnchor="middle"
                        fontSize="8.1"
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

            {preset.nodes.map((node, idx) => {
              const x = nodeXs[idx];
              const activeTone = showEdgePills ? TONE_MAP[node.tone] : TONE_MAP.neutral;
              return (
                <g key={node.id} className="lz-anim-target">
                  <rect
                    x={x}
                    y={nodeY}
                    width={nodeW}
                    height={nodeH}
                    rx={8}
                    fill={activeTone.fill}
                    stroke={activeTone.stroke}
                    strokeWidth="1.7"
                  />
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 24}
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {node.title}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 43}
                    textAnchor="middle"
                    fontSize="8.0"
                    fontWeight="650"
                    fontFamily="var(--font-mono)"
                    fill={activeTone.text}
                  >
                    {node.sub}
                  </text>
                  <text
                    x={x + nodeW / 2}
                    y={nodeY + 64}
                    textAnchor="middle"
                    fontSize="8.0"
                    fill="var(--text-secondary)"
                  >
                    {showDetail ? node.detail : 'Inspect stage...'}
                  </text>
                </g>
              );
            })}

            <rect
              x="20"
              y="256"
              width="800"
              height="42"
              rx="7"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <text x="32" y="281" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text)">
              Control:{' '}
              <tspan fontWeight="700" fill="var(--accent)">
                {showDetail ? preset.securityMetric : '—'}
              </tspan>
            </text>
            <text x="234" y="281" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text)">
              Signal:{' '}
              <tspan fontWeight="700" fill="var(--purple)">
                {showDetail ? preset.telemetryMetric : '—'}
              </tspan>
            </text>
            <text x="444" y="281" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text)">
              Latency:{' '}
              <tspan fontWeight="700" fill="var(--warn)">
                {showVerdict ? preset.latencyMetric : '—'}
              </tspan>
            </text>
            <text x="646" y="281" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text)">
              Outcome:{' '}
              <tspan fontWeight="700" fill="var(--ok)">
                {showVerdict ? preset.costOutcomeMetric : '—'}
              </tspan>
            </text>
          </svg>
        </div>

        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth !== 'hyok-latency-cnapp-graph' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth === 'hyok-latency-cnapp-graph' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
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
                  <strong>Verdict:</strong> {preset.verdictDetail}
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
