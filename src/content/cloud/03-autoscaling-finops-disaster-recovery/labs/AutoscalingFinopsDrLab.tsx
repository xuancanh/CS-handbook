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

type PresetId = 'hpa-keda-burst' | 'karpenter-spot-drain' | 'finops-dr-matrix';
type ChoiceId = 'a' | 'b' | 'c';
type AutoscalerMode = 'hpa-reactive' | 'hpa-stabilized' | 'keda-queue';
type ProvisionerMode = 'ca' | 'karpenter';
type PdbMode = 'safe' | 'locked';
type LocalityMode = 'cross-az' | 'az-local';
type DrTier = 'pilot-light' | 'warm-standby' | 'active-active';

interface PredictOption {
  id: ChoiceId;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  question: string;
  options: PredictOption[];
  correctChoice: ChoiceId;
  stepSummaries: [string, string, string, string];
  verdictText: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'hpa-keda-burst': {
    id: 'hpa-keda-burst',
    shortLabel: '1. HPA Lag vs. KEDA',
    title: 'Horizontal Pod Autoscaler (HPA) Cold-Start Lag vs. KEDA Queue Scaling',
    subtitle: '10x request burst hits service with 15s Metrics Server scrape lag and container warmup',
    question:
      'Why does CPU-based HPA overshoot and oscillate during a 45-second container cold-start burst while KEDA scales smoothly?',
    options: [
      { id: 'a', label: 'HPA ignores readiness probes; KEDA bypasses kube-scheduler binding' },
      { id: 'b', label: 'HPA reacts late to lagged CPU, then over-scales while unready Pods warm up' },
      { id: 'c', label: 'HPA locks Pod cgroups to 1 vCPU; KEDA raises Vertical Pod limits live' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'A 10x burst lands in the request queue at t=0s. Lock in your prediction above before stepping through the HPA vs. KEDA control loops.',
      'Metrics Server aggregates kubelet/cAdvisor CPU windows every 15s–60s. During cold start, newly spawned Pods sit unready (warming JVM/caches) while existing Ready Pods absorb 100% of load.',
      'Because HPA counts only Ready Pods or sees stale high CPU averages, successive 15s loops keep computing desiredReplicas upward—creating overshoot once warm Pods finally join, followed by thrashing if scale-down stabilization is short.',
      'Verdict: KEDA scales directly on upstream queue lag (SQS/Kafka depth) at t=5s without waiting for CPU saturation, while HPA requires stabilizationWindowSeconds (300s) to damp scale-down oscillation.',
    ],
    verdictText:
      'Scrape delay + container cold-start time creates phase lag in feedback loops; feed-forward KEDA queue triggers + 300s HPA stabilization prevent overshoot.',
  },
  'karpenter-spot-drain': {
    id: 'karpenter-spot-drain',
    shortLabel: '2. Karpenter & Spot Drain',
    title: 'Karpenter Just-In-Time (JIT) Bin-Packing & Spot 2-Minute Reclaim',
    subtitle: 'EC2 Spot sends 120s interruption warning via Instance Metadata Service (IMDS)',
    question:
      'During a 120-second Spot reclaim, why do HTTP 502 errors occur even when the Pod catches SIGTERM gracefully?',
    options: [
      { id: 'a', label: 'Pod exits before EndpointSlice + load balancer deregistration complete' },
      { id: 'b', label: 'PodDisruptionBudget blocks Spot hypervisors from reclaiming the VM' },
      { id: 'c', label: 'Karpenter deletes etcd Pod leases before kubelet starts draining' },
    ],
    correctChoice: 'a',
    stepSummaries: [
      'EC2 raises a 2-minute Spot Interruption Notice on IMDS for a worker node hosting 8 stateless API Pods. Predict the failure mechanism above.',
      'Karpenter provisions a right-sized replacement node via direct EC2 Fleet API in ~35s (skipping Cluster Autoscaler Node Group polling), while the node controller taints and cordons the dying Spot VM.',
      'kubelet sends SIGTERM to the Pod concurrently with kube-apiserver updating EndpointSlice and the Elastic Load Balancer (ELB) draining targets. Without a preStop sleep, the app closes its listening socket in 50ms while ELB/kube-proxy still routes packets to it for 3–8 seconds.',
      'Verdict: Pair preStop: sleep 10s with terminationGracePeriodSeconds <= 90s inside the 120s Spot window; remember PodDisruptionBudgets govern voluntary drains, never involuntary Spot reclaims.',
    ],
    verdictText:
      'EndpointSlice + ELB target deregistration is asynchronous to SIGTERM; preStop sleep holds the socket open until dataplanes stop routing to the terminating Pod.',
  },
  'finops-dr-matrix': {
    id: 'finops-dr-matrix',
    shortLabel: '3. FinOps & DR Tiers',
    title: 'Cross-AZ Network Tax & Multi-Region Disaster Recovery (DR) Matrix',
    subtitle: '100 TB/mo east-west traffic across 3 Availability Zones (AZs) + Recovery Point/Time Objective (RPO/RTO)',
    question:
      'Why does deploying a chatty mesh across 3 AZs without Topology Aware Routing inflate bills while failing regional DR?',
    options: [
      { id: 'a', label: 'AZ links bill zero egress inside VPCs, so only S3 transfers add monthly cost' },
      { id: 'b', label: 'Multi-AZ deployments guarantee zero RPO and automatic multi-region failover' },
      { id: 'c', label: 'Cross-AZ hops incur $0.01/GB each way ($0.02/GB), yet stay in one region' },
    ],
    correctChoice: 'c',
    stepSummaries: [
      'Inspect a 100 TB/month microservices + Kafka cluster spread across AZ-a, AZ-b, and AZ-c with a regional DR plan. Choose your prediction above.',
      'Random round-robin load balancing sends 67% of east-west RPCs across AZ boundaries—paying $0.01/GB egress in the sender AZ plus $0.01/GB ingress in the receiver AZ ($0.02/GB round-trip), plus $0.045/GB on any NAT Gateway hairpin.',
      'Simultaneously, Multi-AZ shares one regional control plane and regional failure domain. If Region A fails, Pilot Light must boot compute (15–30 min RTO), whereas Warm Standby scales pre-warmed capacity in 1–5 min and Active-Active serves immediately at 2x baseline cost.',
      'Verdict: Enable Topology Aware Routing (PreferClose) + VPC Gateway Endpoints to keep intra-region traffic AZ-local, and match DR spend strictly to business RPO/RTO budgets.',
    ],
    verdictText:
      'Multi-AZ protects against single-datacenter faults at $0.02/GB cross-AZ tax if unlocalized; Multi-Region DR trades standby spend for lower RPO and RTO.',
  },
};

const STEP_LABELS = [
  '0. Predict (POE)',
  '1. Baseline State',
  '2. Failure / Trace',
  '3. Explain & Guardrail',
] as const;

export function AutoscalingFinopsDrLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('hpa-keda-burst');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<ChoiceId | null>(null);

  // Preset 1 controls
  const [autoscalerMode, setAutoscalerMode] = useState<AutoscalerMode>('hpa-reactive');
  const [coldStartSec, setColdStartSec] = useState<15 | 45>(45);

  // Preset 2 controls
  const [provisionerMode, setProvisionerMode] = useState<ProvisionerMode>('karpenter');
  const [pdbMode, setPdbMode] = useState<PdbMode>('safe');
  const [preStopSleep, setPreStopSleep] = useState<boolean>(false);

  // Preset 3 controls
  const [localityMode, setLocalityMode] = useState<LocalityMode>('cross-az');
  const [drTier, setDrTier] = useState<DrTier>('warm-standby');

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
        '.c3-lab-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    {
      scope: containerRef,
      dependencies: [
        step,
        presetId,
        autoscalerMode,
        coldStartSec,
        provisionerMode,
        pdbMode,
        preStopSleep,
        localityMode,
        drTier,
        reducedMotion,
      ],
    }
  );

  const showMechanism = step >= 1;
  const showDetail = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctChoice;

  const bannerClass = !showVerdict
    ? ''
    : prediction === null || predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  // Derived Preset 1 telemetry
  const detectLagSec = autoscalerMode === 'keda-queue' ? 5 : coldStartSec === 45 ? 35 : 20;
  const readyTimeSec = detectLagSec + coldStartSec;
  const overshootPct =
    autoscalerMode === 'keda-queue'
      ? '0% (Exact lag ratio)'
      : autoscalerMode === 'hpa-stabilized'
      ? coldStartSec === 45
        ? '+25% (Damped scale-in)'
        : '+10%'
      : coldStartSec === 45
      ? '+140% (Severe thrash)'
      : '+45% (Mild overshoot)';

  // Derived Preset 2 telemetry
  const nodeBootSec = provisionerMode === 'karpenter' ? 35 : 95;
  const droppedConns = !preStopSleep ? '412 HTTP 502s' : '0 HTTP 502s';
  const drainOutcome =
    pdbMode === 'locked'
      ? 'Voluntary consolidation BLOCKED; Spot still dies at t=120s!'
      : preStopSleep
      ? 'Zero-drop drain finished in 18s (102s margin)'
      : 'Raced EndpointSlice -> 502 errors during 4s propagation';

  // Derived Preset 3 telemetry
  const monthlyXferCost = localityMode === 'cross-az' ? '$3,400 / mo (67% Cross-AZ + NAT)' : '$180 / mo (95% AZ-Local + GW EP)';
  const drMetrics: Record<DrTier, { rpo: string; rto: string; standbyCost: string; tone: string }> = {
    'pilot-light': {
      rpo: '1–5 min (Async DB)',
      rto: '15–30 min (Boot Compute)',
      standbyCost: '~15% of Primary',
      tone: 'var(--warn)',
    },
    'warm-standby': {
      rpo: '5–30 sec (Continuous)',
      rto: '1–5 min (Scale Up)',
      standbyCost: '~45% of Primary',
      tone: 'var(--accent)',
    },
    'active-active': {
      rpo: '~0 sec (Multi-Writer)',
      rto: '< 30 sec (DNS/Anycast)',
      standbyCost: '200%+ (Full Dual Fleet)',
      tone: 'var(--ok)',
    },
  };
  const activeDr = drMetrics[drTier];

  return (
    <CustomLab
      title="Autoscaling, Spot Fleet, FinOps & Multi-Region DR Simulator"
      badge="Interactive Lab · POE"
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
              setAutoscalerMode('hpa-reactive');
              setColdStartSec(45);
              setProvisionerMode('karpenter');
              setPdbMode('safe');
              setPreStopSleep(false);
              setLocalityMode('cross-az');
              setDrTier('warm-standby');
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Step Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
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
        </div>

        {/* Step 0 POE Prediction Box (Question Stem Directly Above Predict Buttons) */}
        <div
          className="panel-box"
          style={{
            padding: '0.6rem 0.75rem',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.45rem',
              marginBottom: '0.35rem',
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <HelpCircle size={14} /> Predict:
            </span>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {preset.subtitle}
            </span>
          </div>

          <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.45rem' }}>
            {preset.question}
          </div>

          <div className="lab-grid-3">
            {preset.options.map((opt) => {
              const isChosen = prediction === opt.id;
              const isCorrect = showVerdict && opt.id === preset.correctChoice;
              const isWrong = showVerdict && isChosen && opt.id !== preset.correctChoice;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`check-option ${isCorrect ? 'correct' : isWrong ? 'wrong' : ''}`}
                  style={{
                    textAlign: 'left',
                    padding: '0.45rem 0.6rem',
                    borderColor: isChosen && !showVerdict ? 'var(--accent)' : undefined,
                    background: isChosen && !showVerdict ? 'var(--accent-soft)' : undefined,
                  }}
                  onClick={() => setPrediction(opt.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.77rem' }}>
                    <span className="check-opt-badge mono">{opt.id.toUpperCase()}</span>
                    <span style={{ fontWeight: 600 }}>{opt.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Controls + SVG Stage */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.45rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.8rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>

            {presetId === 'hpa-keda-burst' && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Loop:
                </span>
                {(
                  [
                    { id: 'hpa-reactive', label: 'HPA (CPU 50%)' },
                    { id: 'hpa-stabilized', label: 'HPA + 300s Window' },
                    { id: 'keda-queue', label: 'KEDA (Queue Lag)' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`step-btn ${autoscalerMode === item.id ? 'active' : ''}`}
                    onClick={() => setAutoscalerMode(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  className={`step-btn ${coldStartSec === 15 ? 'active' : ''}`}
                  onClick={() => setColdStartSec(15)}
                >
                  15s Boot
                </button>
                <button
                  type="button"
                  className={`step-btn ${coldStartSec === 45 ? 'danger-active' : ''}`}
                  onClick={() => setColdStartSec(45)}
                >
                  45s Warmup
                </button>
              </div>
            )}

            {presetId === 'karpenter-spot-drain' && (
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${provisionerMode === 'ca' ? 'active' : ''}`}
                  onClick={() => setProvisionerMode('ca')}
                >
                  Cluster Autoscaler
                </button>
                <button
                  type="button"
                  className={`step-btn ${provisionerMode === 'karpenter' ? 'active' : ''}`}
                  onClick={() => setProvisionerMode('karpenter')}
                >
                  Karpenter JIT
                </button>
                <button
                  type="button"
                  className={`step-btn ${pdbMode === 'safe' ? 'active' : ''}`}
                  onClick={() => setPdbMode('safe')}
                >
                  PDB: maxUnavail 1
                </button>
                <button
                  type="button"
                  className={`step-btn ${pdbMode === 'locked' ? 'danger-active' : ''}`}
                  onClick={() => setPdbMode('locked')}
                >
                  PDB: minAvail 100%
                </button>
                <button
                  type="button"
                  className={`step-btn ${preStopSleep ? 'active' : 'danger-active'}`}
                  onClick={() => setPreStopSleep((v) => !v)}
                >
                  {preStopSleep ? 'preStop: sleep 10s' : 'preStop: 0s'}
                </button>
              </div>
            )}

            {presetId === 'finops-dr-matrix' && (
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${localityMode === 'cross-az' ? 'danger-active' : ''}`}
                  onClick={() => setLocalityMode('cross-az')}
                >
                  Cross-AZ + NAT
                </button>
                <button
                  type="button"
                  className={`step-btn ${localityMode === 'az-local' ? 'active' : ''}`}
                  onClick={() => setLocalityMode('az-local')}
                >
                  PreferClose + GW EP
                </button>
                {(
                  [
                    { id: 'pilot-light', label: 'Pilot Light' },
                    { id: 'warm-standby', label: 'Warm Standby' },
                    { id: 'active-active', label: 'Active-Active' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`step-btn ${drTier === t.id ? 'active' : ''}`}
                    onClick={() => setDrTier(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Preset 1 SVG: HPA Cold-Start Hysteresis vs KEDA */}
          {presetId === 'hpa-keda-burst' && (
            <svg
              viewBox="0 0 840 310"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="HPA CPU feedback loop lag versus KEDA queue-depth scaling and container cold-start warmup"
            >
              <defs>
                <marker id="c3-lab-hpa-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="c3-lab-hpa-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
                <marker id="c3-lab-hpa-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              {/* Node 1: Traffic & Queue */}
              <rect x="18" y="46" width="204" height="172" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
              <text x="120" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                1. Burst Ingress (t=0s)
              </text>
              <text x="120" y="92" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
                10x RPS + Queue Depth = 4,000
              </text>
              <rect x="34" y="110" width="172" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="120" y="129" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {autoscalerMode === 'keda-queue' ? 'SQS / Kafka Lag Signal' : 'cAdvisor CPU Scrape'}
              </text>
              <text x="120" y="145" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                {autoscalerMode === 'keda-queue' ? 'Polling interval: 5s' : 'Scrape + aggregation lag'}
              </text>
              <rect x="34" y="164" width="172" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="120" y="188" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Detect Delay: {detectLagSec}s
              </text>

              {/* Edge 1 -> 2 + pill ABOVE */}
              <line
                x1="222"
                y1="132"
                x2="296"
                y2="132"
                stroke={showMechanism ? (autoscalerMode === 'keda-queue' ? 'var(--ok)' : 'var(--accent)') : 'var(--border-strong)'}
                strokeWidth="2.2"
                markerEnd={autoscalerMode === 'keda-queue' ? 'url(#c3-lab-hpa-ok)' : 'url(#c3-lab-hpa-arr)'}
              />
              <rect x="225" y="76" width="68" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="259" y="91" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {autoscalerMode === 'keda-queue' ? 'Queue Lag' : '15s Sync'}
              </text>

              {/* Node 2: Autoscaler & Cold Start */}
              <rect
                x="302"
                y="46"
                width="236"
                height="172"
                rx="10"
                fill={
                  showDetail && autoscalerMode === 'hpa-reactive' && coldStartSec === 45
                    ? 'var(--danger-soft)'
                    : autoscalerMode === 'keda-queue'
                    ? 'var(--ok-soft)'
                    : 'var(--bg-elevated)'
                }
                stroke={
                  showDetail && autoscalerMode === 'hpa-reactive' && coldStartSec === 45
                    ? 'var(--danger)'
                    : autoscalerMode === 'keda-queue'
                    ? 'var(--ok)'
                    : 'var(--border-strong)'
                }
                strokeWidth="1.8"
              />
              <text x="420" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                2. {autoscalerMode === 'keda-queue' ? 'KEDA ScaledObject' : 'HPA Controller Loop'}
              </text>
              <text x="420" y="92" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
                {autoscalerMode === 'keda-queue'
                  ? 'Feed-forward: ceil(4000 / 200) = 20'
                  : 'Feedback: ceil(4 * (95% / 50%))'}
              </text>
              <rect x="318" y="108" width="204" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="420" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Container Cold Start: {coldStartSec}s
              </text>
              <text x="420" y="144" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                {autoscalerMode === 'keda-queue'
                  ? 'Scales 0/4 -> 20 before CPU spikes'
                  : 'Unready Pods skip traffic; Ready CPU stays 95%'}
              </text>
              <rect x="318" y="164" width="204" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text
                x="420"
                y="188"
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={autoscalerMode === 'hpa-reactive' ? 'var(--danger)' : 'var(--ok)'}
              >
                {autoscalerMode === 'hpa-reactive'
                  ? 'Scale-Down Window: 0s (Thrash!)'
                  : 'Stabilization: 300s Hysteresis'}
              </text>

              {/* Edge 2 -> 3 + pill ABOVE */}
              <line
                x1="538"
                y1="132"
                x2="610"
                y2="132"
                stroke={showDetail && autoscalerMode === 'hpa-reactive' ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="2.2"
                markerEnd={showDetail && autoscalerMode === 'hpa-reactive' ? 'url(#c3-lab-hpa-warn)' : 'url(#c3-lab-hpa-ok)'}
              />
              <rect x="541" y="76" width="66" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="574" y="91" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {readyTimeSec}s Ready
              </text>

              {/* Node 3: Fleet Outcome */}
              <rect x="616" y="46" width="206" height="172" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
              <text x="719" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                3. Replica Convergence
              </text>
              <rect x="632" y="94" width="174" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text
                x="719"
                y="116"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={autoscalerMode === 'hpa-reactive' && coldStartSec === 45 ? 'var(--danger)' : 'var(--ok)'}
              >
                {overshootPct}
              </text>
              <text x="719" y="133" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
                Peak replica overshoot error
              </text>
              <rect x="632" y="156" width="174" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="719" y="177" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {autoscalerMode === 'keda-queue' ? 'p99 Queue: 180 ms' : coldStartSec === 45 ? 'p99 Queue: 4,800 ms' : 'p99 Queue: 920 ms'}
              </text>
              <text x="719" y="193" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
                Time to full capacity: {readyTimeSec}s
              </text>

              {/* Bottom summary */}
              <rect x="18" y="238" width="804" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="420" y="268" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showDetail
                  ? `Mode=${autoscalerMode} | Cold-Start=${coldStartSec}s | Detect=${detectLagSec}s -> Ready=${readyTimeSec}s | Overshoot=${overshootPct}`
                  : 'Lock in your prediction above, then toggle Loop mode and Cold-Start latency before advancing.'}
              </text>
            </svg>
          )}

          {/* Preset 2 SVG: Karpenter JIT & Spot 2-Min Drain */}
          {presetId === 'karpenter-spot-drain' && (
            <svg
              viewBox="0 0 840 310"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="EC2 Spot 120 second interruption drain showing Karpenter node replacement, PodDisruptionBudget, EndpointSlice propagation, and preStop hook"
            >
              <defs>
                <marker id="c3-lab-spot-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="c3-lab-spot-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>

              {/* Node 1: Spot Reclaim + Provisioner */}
              <rect x="18" y="46" width="204" height="172" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
              <text x="120" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                1. Spot Reclaim (t=-120s)
              </text>
              <text x="120" y="92" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
                IMDS 2-min interruption notice
              </text>
              <rect x="34" y="108" width="172" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="120" y="128" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {provisionerMode === 'karpenter' ? 'Karpenter Fleet::Create' : 'CA -> ASG Template Poll'}
              </text>
              <text x="120" y="144" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                Replacement ready in ~{nodeBootSec}s
              </text>
              <rect x="34" y="164" width="172" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text
                x="120"
                y="188"
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={pdbMode === 'locked' ? 'var(--danger)' : 'var(--ok)'}
              >
                {pdbMode === 'locked' ? 'PDB 100% (Blocks drain!)' : 'PDB maxUnavailable: 1'}
              </text>

              {/* Edge 1 -> 2 + pill ABOVE */}
              <line
                x1="222"
                y1="132"
                x2="296"
                y2="132"
                stroke={showMechanism && !preStopSleep ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="2.2"
                markerEnd={showMechanism && !preStopSleep ? 'url(#c3-lab-spot-warn)' : 'url(#c3-lab-spot-ok)'}
              />
              <rect x="224" y="76" width="70" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="259" y="91" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Drain + Cordon
              </text>

              {/* Node 2: Pod Lifecycle vs EndpointSlice */}
              <rect
                x="302"
                y="46"
                width="236"
                height="172"
                rx="10"
                fill={showDetail && !preStopSleep ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={showDetail && !preStopSleep ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="1.8"
              />
              <text x="420" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                2. Parallel Drain Race
              </text>
              <rect x="318" y="90" width="204" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="420" y="111" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {preStopSleep ? 'preStop: sleep 10s -> SIGTERM' : 'Immediate SIGTERM (50ms exit)'}
              </text>
              <text x="420" y="128" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                EndpointSlice + ELB deregister takes 3–8s
              </text>
              <rect x="318" y="154" width="204" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="420" y="175" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={preStopSleep ? 'var(--ok)' : 'var(--danger)'}>
                {preStopSleep ? 'Socket open during ELB drain' : 'Socket closed while ELB active!'}
              </text>
              <text x="420" y="191" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
                Spot hard SIGKILL deadline: t=0s (120s)
              </text>

              {/* Edge 2 -> 3 + pill ABOVE */}
              <line
                x1="538"
                y1="132"
                x2="610"
                y2="132"
                stroke={showDetail && !preStopSleep ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="2.2"
                markerEnd={showDetail && !preStopSleep ? 'url(#c3-lab-spot-warn)' : 'url(#c3-lab-spot-ok)'}
              />
              <rect x="540" y="76" width="68" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="574" y="91" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {preStopSleep ? 'Clean Shift' : '502 Window'}
              </text>

              {/* Node 3: ELB + Replacement Node */}
              <rect x="616" y="46" width="206" height="172" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
              <text x="719" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                3. Client SLA Impact
              </text>
              <rect x="632" y="94" width="174" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text
                x="719"
                y="116"
                textAnchor="middle"
                fontSize="9.8"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={preStopSleep ? 'var(--ok)' : 'var(--danger)'}
              >
                {droppedConns}
              </text>
              <text x="719" y="133" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
                During 120s Spot eviction
              </text>
              <rect x="632" y="156" width="174" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="719" y="177" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {provisionerMode === 'karpenter' ? 'JIT Node: c6i.xlarge' : 'ASG Node: Fixed m5.2xl'}
              </text>
              <text x="719" y="193" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
                {provisionerMode === 'karpenter' ? '92% bin-pack density' : '64% bin-pack density'}
              </text>

              {/* Bottom summary */}
              <rect x="18" y="238" width="804" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="420" y="268" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showDetail
                  ? `Outcome: ${drainOutcome} | New Node Boot: ${nodeBootSec}s`
                  : 'Predict first above, then toggle Karpenter vs. CA, PDB policy, and preStop sleep.'}
              </text>
            </svg>
          )}

          {/* Preset 3 SVG: Cross-AZ FinOps & Multi-Region DR */}
          {presetId === 'finops-dr-matrix' && (
            <svg
              viewBox="0 0 840 310"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Cross-AZ data transfer cost comparison and Multi-Region Disaster Recovery RPO and RTO tier tradeoffs"
            >
              <defs>
                <marker id="c3-lab-dr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              {/* Node 1: Region A East-West Mesh */}
              <rect
                x="18"
                y="46"
                width="240"
                height="172"
                rx="10"
                fill={localityMode === 'cross-az' ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={localityMode === 'cross-az' ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="1.7"
              />
              <text x="138" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                1. Region A (3 AZs · 100 TB/mo)
              </text>
              <rect x="34" y="90" width="208" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="138" y="111" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {localityMode === 'cross-az' ? 'Round-Robin (67% Cross-AZ)' : 'PreferClose (95% Same-AZ)'}
              </text>
              <text x="138" y="128" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
                {localityMode === 'cross-az' ? '$0.02/GB round-trip + NAT $0.045' : '$0/GB intra-AZ + S3 Gateway EP'}
              </text>
              <rect x="34" y="154" width="208" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text
                x="138"
                y="176"
                textAnchor="middle"
                fontSize="9.4"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={localityMode === 'cross-az' ? 'var(--danger)' : 'var(--ok)'}
              >
                {monthlyXferCost}
              </text>
              <text x="138" y="192" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
                Single regional fault domain
              </text>

              {/* Edge 1 -> 2 + pill ABOVE */}
              <line
                x1="258"
                y1="132"
                x2="338"
                y2="132"
                stroke={showMechanism ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth="2.2"
                markerEnd="url(#c3-lab-dr-arr)"
              />
              <rect x="262" y="76" width="72" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="298" y="91" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Async Sync
              </text>

              {/* Node 2: Failover Boundary */}
              <rect x="344" y="46" width="200" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
              <text x="444" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                2. Region A Outage
              </text>
              <text x="444" y="92" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
                Data-Plane Health Check Failover
              </text>
              <rect x="360" y="108" width="168" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="444" y="128" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                DNS / Health Routing Shift
              </text>
              <text x="444" y="144" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
                Zero dependency on Region A API
              </text>
              <rect x="360" y="162" width="168" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="444" y="187" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={activeDr.tone}>
                Tier: {drTier}
              </text>

              {/* Edge 2 -> 3 + pill ABOVE */}
              <line
                x1="544"
                y1="132"
                x2="608"
                y2="132"
                stroke="var(--accent)"
                strokeWidth="2.2"
                markerEnd="url(#c3-lab-dr-arr)"
              />
              <rect x="546" y="76" width="60" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="576" y="91" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Region B
              </text>

              {/* Node 3: Region B DR Budget */}
              <rect x="614" y="46" width="208" height="172" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
              <text x="718" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                3. Region B Recovery Tier
              </text>
              <rect x="630" y="90" width="176" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="718" y="112" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                RPO: {activeDr.rpo}
              </text>
              <rect x="630" y="132" width="176" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="718" y="154" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={activeDr.tone}>
                RTO: {activeDr.rto}
              </text>
              <rect x="630" y="174" width="176" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="718" y="194" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Standby Compute: {activeDr.standbyCost}
              </text>

              {/* Bottom summary */}
              <rect x="18" y="238" width="804" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="420" y="268" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showDetail
                  ? `Network: ${monthlyXferCost} | DR (${drTier}): RPO ${activeDr.rpo}, RTO ${activeDr.rto}, Cost ${activeDr.standbyCost}`
                  : 'Predict first above, then compare Cross-AZ vs. AZ-Local routing and the three DR tiers.'}
              </text>
            </svg>
          )}
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (prediction === null || predictionMatched) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && prediction !== null && !predictionMatched && (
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
                  <strong>Key Mechanism:</strong> {preset.verdictText}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched'
                      : `Predicted ${prediction.toUpperCase()} — answer is ${preset.correctChoice.toUpperCase()}`}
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
