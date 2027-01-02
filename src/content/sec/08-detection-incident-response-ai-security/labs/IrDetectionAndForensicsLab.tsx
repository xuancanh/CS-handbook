import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HardDrive,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'ir-ebpf' | 'hunt-ransomware';
type PresetId =
  | 'ir-hasty-wipe'
  | 'ir-ebpf-picerl'
  | 'sigma-dac-tuning'
  | 'ransomware-clean-room';

type PredictionChoice = 'evidence-lost' | 'contained-preserved' | 'clean-recovery';

interface StageNode {
  title: string;
  subtitle: string;
  detailLine1: string;
  detailLine2: string;
  tone: 'neutral' | 'accent' | 'warn' | 'danger' | 'ok';
}

interface ScenarioConfig {
  id: PresetId;
  mode: LabMode;
  shortLabel: string;
  title: string;
  specTag: string;
  truth: PredictionChoice;
  telemetryAKey: string;
  telemetryAVal: string;
  telemetryBKey: string;
  telemetryBVal: string;
  telemetryCKey: string;
  telemetryCVal: string;
  telemetryDKey: string;
  telemetryDVal: string;
  verdictLabel: string;
  assurancePct: number;
  stages: [StageNode, StageNode, StageNode, StageNode];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const SCENARIOS: Record<PresetId, ScenarioConfig> = {
  'ir-hasty-wipe': {
    id: 'ir-hasty-wipe',
    mode: 'ir-ebpf',
    shortLabel: '1. Hasty Terminate (No eBPF)',
    title: 'Container Breakout + Naive Pod Termination (Volatility Destroyed)',
    specTag: 'No eBPF Ring Buffer · Immediate kubectl delete pod',
    truth: 'evidence-lost',
    telemetryAKey: 'SYSCALL SENSOR:',
    telemetryAVal: 'auditd dropped 42% burst events',
    telemetryBKey: 'VOLATILE RAM:',
    telemetryBVal: 'memfd payload & /proc/<pid> LOST',
    telemetryCKey: 'EGRESS / C2:',
    telemetryCVal: 'Unblocked before key rotation',
    telemetryDKey: 'FORENSIC LOG:',
    telemetryDVal: 'Root cause & dwell time lost',
    verdictLabel: 'BLIND RECOVERY — Forensic Evidence Lost',
    assurancePct: 18,
    stages: [
      {
        title: '1. Initial Exec',
        subtitle: 'memfd_create("k")',
        detailLine1: 'Fileless ELF runs',
        detailLine2: 'from RAM only',
        tone: 'warn',
      },
      {
        title: '2. Pod Escape',
        subtitle: 'ptrace + hostPID',
        detailLine1: 'auditd queue drops',
        detailLine2: 'burst syscalls',
        tone: 'danger',
      },
      {
        title: '3. Hasty Wipe',
        subtitle: 'kubectl delete pod',
        detailLine1: 'Destroys RAM, FDs',
        detailLine2: '& socket state',
        tone: 'danger',
      },
      {
        title: '4. Re-Compromise',
        subtitle: 'Stolen IAM STS active',
        detailLine1: 'Attacker re-enters',
        detailLine2: 'with same key',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Observe the initial signal: an application container invokes memfd_create() to load an Executable and Linkable Format (ELF) payload in anonymous RAM without writing to disk. Predict the outcome if ops immediately deletes the pod.',
      'Escalation & sensor gap: the process uses ptrace across a misconfigured hostPID namespace while legacy auditd drops events under burst load, leaving only noisy application logs.',
      'Containment mistake: on-call runs kubectl delete pod --force before isolating network egress or capturing volatile RAM/open file descriptors (/proc/<pid>/exe), erasing the only copy of the fileless binary.',
      'Explanation — Blind Recovery: deleting the pod destroyed volatile evidence per the RFC 3227 Order of Volatility while unrevoked cloud IAM STS tokens let the adversary re-enter.',
    ],
    verdictDetail:
      'Terminating a compromised container or cloud instance before network isolation and volatile memory capture destroys in-RAM payloads, open file descriptors, and root-cause attribution.',
  },
  'ir-ebpf-picerl': {
    id: 'ir-ebpf-picerl',
    mode: 'ir-ebpf',
    shortLabel: '2. Falco eBPF + PICERL',
    title: 'Falco eBPF Kill-Chain Alert + Order-of-Volatility PICERL Containment',
    specTag: 'Kernel eBPF Tracepoints · Isolate -> Snapshot RAM -> Revoke STS',
    truth: 'contained-preserved',
    telemetryAKey: 'SYSCALL SENSOR:',
    telemetryAVal: 'Falco eBPF: memfd_create + connect(C2)',
    telemetryBKey: 'VOLATILE RAM:',
    telemetryBVal: '/proc/<pid>/exe & AVML RAM archived',
    telemetryCKey: 'EGRESS / C2:',
    telemetryCVal: 'Deny-all NetPol + STS revoked',
    telemetryDKey: 'FORENSIC LOG:',
    telemetryDVal: 'Root cause & fileless ELF saved',
    verdictLabel: 'CONTAINED — Evidence Preserved & Attacker Evicted',
    assurancePct: 98,
    stages: [
      {
        title: '1. eBPF Capture',
        subtitle: 'memfd + execveat',
        detailLine1: 'Zero-copy BPF',
        detailLine2: 'ring buffer alert',
        tone: 'accent',
      },
      {
        title: '2. Isolate First',
        subtitle: 'Deny-All NetPolicy',
        detailLine1: 'Keep RAM alive;',
        detailLine2: 'sever C2 egress',
        tone: 'ok',
      },
      {
        title: '3. Volatility Dump',
        subtitle: '/proc/<pid>/exe + AVML',
        detailLine1: 'Capture RAM & EBS',
        detailLine2: 'forensic snapshot',
        tone: 'ok',
      },
      {
        title: '4. Evict & Rotate',
        subtitle: 'Revoke IAM + Rebuild',
        detailLine1: 'Invalidate STS;',
        detailLine2: 'patch & deploy',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Observe the initial signal: Falco eBPF tracepoints observe memfd_create() followed by execveat() and an outbound socket connect inside a production pod. Predict how PICERL containment handles this.',
      'Identification & Isolation: responders apply a deny-all Kubernetes NetworkPolicy (and Security Group quarantine) while leaving the pod running so volatile registers, sockets, and RAM remain intact.',
      'Forensic Preservation (RFC 3227): responders dump /proc/<pid>/exe (recovering the deleted/memfd ELF hash), capture process memory via AVML, and snapshot the EBS volume with forensic tags.',
      'Eradication & Recovery: with the fileless binary and CloudTrail trail preserved, responders revoke active STS sessions, patch the entry vulnerability, and rebuild from SLSA-verified images.',
    ],
    verdictDetail:
      'Kernel eBPF sees fileless execution with near-zero drop rate, and following PICERL Order of Volatility (isolate network -> capture RAM/FDs -> snapshot disk -> revoke credentials) preserves attribution.',
  },
  'sigma-dac-tuning': {
    id: 'sigma-dac-tuning',
    mode: 'hunt-ransomware',
    shortLabel: '3. Sigma DaC + Hunt',
    title: 'Detection-as-Code Sigma CI + Hypothesis-Driven LOLBin Threat Hunt',
    specTag: 'Sigma YAML -> Replay Fixtures -> Low-SNR Ancestry Correlation',
    truth: 'contained-preserved',
    telemetryAKey: 'RULE PIPELINE:',
    telemetryAVal: 'Sigma compiled via sigma convert in CI',
    telemetryBKey: 'HUNT HYPOTHESIS:',
    telemetryBVal: 'Web/DB parent spawning curl/aws-cli',
    telemetryCKey: 'FALSE POSITIVES:',
    telemetryCVal: 'Filtered CI init (<2 alerts/day)',
    telemetryDKey: 'DWELL TIME:',
    telemetryDVal: 'Caught lateral enum in <4 minutes',
    verdictLabel: 'DETECTED — High-Fidelity Behavioral Signal Confirmed',
    assurancePct: 96,
    stages: [
      {
        title: '1. Hypothesis',
        subtitle: 'MITRE T1059 / T1105',
        detailLine1: 'Check web workers',
        detailLine2: 'spawning LOLBins',
        tone: 'accent',
      },
      {
        title: '2. Sigma DaC',
        subtitle: 'Git PR + Test Fixture',
        detailLine1: 'Assert TP match &',
        detailLine2: '0 benign CI alerts',
        tone: 'ok',
      },
      {
        title: '3. Ancestry Join',
        subtitle: 'nginx -> sh -> aws s3',
        detailLine1: 'eBPF cgroup + PID',
        detailLine2: 'parent correlation',
        tone: 'warn',
      },
      {
        title: '4. Fast Triage',
        subtitle: '4 min MTTD',
        detailLine1: 'Halts lateral spread',
        detailLine2: 'pre-encryption',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Inspect the threat-hunting workflow: responders hypothesize attackers are abusing Living-off-the-Land binaries (LOLBins) after initial web access and author a portable Sigma rule in Git. Predict the pipeline result.',
      'Detection-as-Code CI verification: the PR runs replay fixtures containing both simulated attack telemetry (nginx -> sh -> curl) and 7 days of benign production telemetry to verify Signal-to-Noise Ratio (SNR).',
      'Live eBPF + SIEM correlation: the tuned Sigma query catches an anomalous child shell inside a payment pod probing internal IAM endpoints.',
      'Explanation — High-Fidelity Detection: testing Sigma rules in CI against benign baselines prevents SOC alert fatigue while catching LOLBin lateral movement minutes after initial execution.',
    ],
    verdictDetail:
      'Detection-as-Code treats Sigma rules like production code—versioned in Git, tested against benign and attack telemetry fixtures in CI, and anchored on process ancestry rather than brittle hashes.',
  },
  'ransomware-clean-room': {
    id: 'ransomware-clean-room',
    mode: 'hunt-ransomware',
    shortLabel: '4. Ransomware Clean-Room',
    title: 'Enterprise Ransomware Containment, Identity Rebuild & Clean-Room Recovery',
    specTag: 'Isolate AD/SSO -> Verify S3 Object-Lock -> Gold-Image Rebuild',
    truth: 'clean-recovery',
    telemetryAKey: 'BLAST RADIUS:',
    telemetryAVal: 'Cross-VLAN & SSO lateral paths severed',
    telemetryBKey: 'IDENTITY PLANE:',
    telemetryBVal: 'KRBTGT double-reset + IdP revoked',
    telemetryCKey: 'BACKUP INTEGRITY:',
    telemetryCVal: 'Air-gapped S3 Object-Lock verified',
    telemetryDKey: 'RECOVERY:',
    telemetryDVal: 'Clean-room SLSA gold-image rebuild',
    verdictLabel: 'RECOVERED — Clean-Room Rebuild Without Re-Infection',
    assurancePct: 99,
    stages: [
      {
        title: '1. Sever Lateral',
        subtitle: 'Block SMB / SSH / SSO',
        detailLine1: 'Contain encryption',
        detailLine2: 'across subnets',
        tone: 'warn',
      },
      {
        title: '2. Purge Identity',
        subtitle: 'KRBTGT x2 + Revoke IdP',
        detailLine1: 'Invalidate Golden',
        detailLine2: 'Tickets & STS',
        tone: 'ok',
      },
      {
        title: '3. Verify Backups',
        subtitle: 'S3 Object-Lock WORM',
        detailLine1: 'Scan immutable snaps',
        detailLine2: 'pre-dwell-time',
        tone: 'ok',
      },
      {
        title: '4. Clean Rebuild',
        subtitle: 'Gold Images + eBPF',
        detailLine1: 'Restore data onto',
        detailLine2: 'fresh compute only',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Inspect an active ransomware outbreak: encryption processes are spreading via stolen Active Directory / SSH / cloud tokens while immutable backups exist in a separate AWS account with S3 Object Lock. Predict the recovery path.',
      'Network & identity containment: responders sever cross-subnet SMB/SSH lateral paths, quarantine compromised endpoints without wiping forensic disks, and invalidate SSO/STS + double-rotate AD KRBTGT.',
      'Immutable backup verification: responders verify snapshot timestamps predating the attacker’s earliest dwell time (identified via SIEM/eBPF hunt) inside the Object-Lock WORM backup vault.',
      'Explanation — Clean-Room Recovery: restoring backups onto infected hosts or before resetting compromised identity planes causes instant re-encryption. Rebuilding clean compute from gold images and restoring verified immutable data guarantees safe recovery.',
    ],
    verdictDetail:
      'Ransomware recovery succeeds only when identity planes (KRBTGT/IdP/STS) are rotated, infected compute is rebuilt from clean images rather than patched in place, and backups reside on immutable WORM storage predating attacker dwell time.',
  },
};

const STEP_LABELS = [
  'Step 1 · Initial Signal',
  'Step 2 · Detection / Triage',
  'Step 3 · Preserve / Isolate',
  'Step 4 · Outcome & Audit',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'evidence-lost', label: 'Evidence Lost / Re-Compromise' },
  { id: 'contained-preserved', label: 'Detected & Evidence Preserved' },
  { id: 'clean-recovery', label: 'Clean-Room Recovery Succeeded' },
];

export function IrDetectionAndForensicsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('ir-ebpf');
  const [presetId, setPresetId] = useState<PresetId>('ir-hasty-wipe');
  const [step, setStep] = useState<number>(0); // Strictly Step 0 for POE
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scenario = SCENARIOS[presetId];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setPresetId(nextMode === 'ir-ebpf' ? 'ir-hasty-wipe' : 'sigma-dac-tuning');
    setStep(0);
    setPrediction(null);
  };

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ir9-anim-node',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, mode, reducedMotion] }
  );

  const showStage2 = step >= 1;
  const showStage3 = step >= 2;
  const showVerdict = step >= 3;
  const isSuccess = scenario.truth !== 'evidence-lost';

  const toneColors = (tone: StageNode['tone'], active: boolean) => {
    if (!active) {
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' };
    }
    switch (tone) {
      case 'danger':
        return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
      case 'warn':
        return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
      case 'ok':
        return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
      case 'accent':
        return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
      default:
        return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', text: 'var(--text)' };
    }
  };

  const modeScenarios = (Object.keys(SCENARIOS) as PresetId[]).filter(
    (id) => SCENARIOS[id].mode === mode
  );

  const boxX = [18, 220, 422, 624];
  const boxW = [174, 174, 174, 198];
  const predictionMatched = prediction !== null && prediction === scenario.truth;
  const bannerClass = !showVerdict ? '' : isSuccess ? 'lab-banner--ok' : 'lab-banner--danger';

  return (
    <CustomLab
      title="eBPF Kill-Chain Forensics, Detection-as-Code & Ransomware Recovery Lab"
      badge="Ch 11 · Predict–Observe–Explain"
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
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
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
            <button
              type="button"
              className={`step-pill ${mode === 'ir-ebpf' ? 'active' : ''}`}
              onClick={() => switchMode('ir-ebpf')}
            >
              <ShieldAlert size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
              Mode A · eBPF &amp; PICERL Forensics
            </button>
            <button
              type="button"
              className={`step-pill ${mode === 'hunt-ransomware' ? 'active' : ''}`}
              onClick={() => switchMode('hunt-ransomware')}
            >
              <HardDrive size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
              Mode B · Sigma DaC &amp; Ransomware
            </button>
          </div>

          <div className="step-pills">
            {modeScenarios.map((id) => (
              <button
                key={id}
                type="button"
                className={`step-btn ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {SCENARIOS[id].shortLabel}
              </button>
            ))}
          </div>
        </div>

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
              <HelpCircle size={13} /> Step 0 — Predict outcome:
            </span>
            {PREDICTION_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '0.4rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {scenario.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {scenario.specTag}
            </span>
          </div>

          <svg
            viewBox="0 0 840 284"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive IR and forensics trace for ${scenario.title}`}
          >
            <defs>
              <marker id="ir9-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="ir9-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="ir9-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="6"
              width="828"
              height="272"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />

            {scenario.stages.map((stage, idx) => {
              const x = boxX[idx];
              const w = boxW[idx];
              const active =
                idx === 0 ||
                (idx === 1 && showStage2) ||
                (idx === 2 && showStage3) ||
                (idx === 3 && showVerdict);
              const colors = toneColors(stage.tone, active);
              return (
                <g key={stage.title} className="ir9-anim-node">
                  <rect
                    x={x}
                    y="24"
                    width={w}
                    height="128"
                    rx="8"
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth={active ? '1.9' : '1.2'}
                  />
                  <text x={x + w / 2} y="48" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
                    {stage.title}
                  </text>
                  <text
                    x={x + w / 2}
                    y="70"
                    textAnchor="middle"
                    fontSize="9.4"
                    fontWeight="650"
                    fontFamily="var(--font-mono)"
                    fill={colors.text}
                  >
                    {stage.subtitle}
                  </text>
                  <rect
                    x={x + 12}
                    y="86"
                    width={w - 24}
                    height="52"
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke="var(--border)"
                  />
                  <text x={x + w / 2} y="108" textAnchor="middle" fontSize="9.0" fill="var(--text-secondary)">
                    {stage.detailLine1}
                  </text>
                  <text x={x + w / 2} y="124" textAnchor="middle" fontSize="9.0" fill="var(--text-secondary)">
                    {stage.detailLine2}
                  </text>
                </g>
              );
            })}

            {showStage2 && (
              <line
                x1={boxX[0] + boxW[0]}
                y1="88"
                x2={boxX[1] - 2}
                y2="88"
                stroke={scenario.stages[1].tone === 'danger' ? 'var(--danger)' : isSuccess ? 'var(--ok)' : 'var(--accent)'}
                strokeWidth="2.2"
                markerEnd={
                  scenario.stages[1].tone === 'danger'
                    ? 'url(#ir9-arr-danger)'
                    : isSuccess
                      ? 'url(#ir9-arr-ok)'
                      : 'url(#ir9-arr-accent)'
                }
                className="ir9-anim-node"
              />
            )}
            {showStage3 && (
              <line
                x1={boxX[1] + boxW[1]}
                y1="88"
                x2={boxX[2] - 2}
                y2="88"
                stroke={isSuccess ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={isSuccess ? 'url(#ir9-arr-ok)' : 'url(#ir9-arr-danger)'}
                className="ir9-anim-node"
              />
            )}
            {showVerdict && (
              <line
                x1={boxX[2] + boxW[2]}
                y1="88"
                x2={boxX[3] - 2}
                y2="88"
                stroke={isSuccess ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={isSuccess ? 'url(#ir9-arr-ok)' : 'url(#ir9-arr-danger)'}
                className="ir9-anim-node"
              />
            )}

            <rect
              x="18"
              y="170"
              width="804"
              height="92"
              rx="8"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
            />

            <text x="32" y="192" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryAKey}
            </text>
            <text x="150" y="192" fontSize="9.7" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {scenario.telemetryAVal}
            </text>

            <text x="32" y="213" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryBKey}
            </text>
            <text
              x="150"
              y="213"
              fontSize="9.7"
              fontFamily="var(--font-mono)"
              fill={showStage3 ? (isSuccess ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showStage3 ? scenario.telemetryBVal : 'Advance to Step 3 to observe'}
            </text>

            <text x="452" y="192" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryCKey}
            </text>
            <text
              x="568"
              y="192"
              fontSize="9.7"
              fontFamily="var(--font-mono)"
              fill={showStage3 ? (isSuccess ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showStage3 ? scenario.telemetryCVal : 'Pending containment check'}
            </text>

            <text x="452" y="213" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryDKey}
            </text>
            <text
              x="568"
              y="213"
              fontSize="9.7"
              fontWeight="650"
              fontFamily="var(--font-mono)"
              fill={showVerdict ? (isSuccess ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showVerdict ? scenario.telemetryDVal : 'Pending final audit'}
            </text>

            <text x="32" y="236" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              VERDICT:
            </text>
            <text
              x="150"
              y="236"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={!showVerdict ? 'var(--text-muted)' : isSuccess ? 'var(--ok)' : 'var(--danger)'}
            >
              {showVerdict ? scenario.verdictLabel : 'Advance to Step 4 to evaluate containment & forensics'}
            </text>

            <rect x="32" y="246" width="776" height="8" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            {showVerdict && (
              <rect
                x="32"
                y="246"
                width={Math.max(18, (scenario.assurancePct / 100) * 776)}
                height="8"
                rx="4"
                fill={isSuccess ? 'var(--ok)' : 'var(--danger)'}
                className="ir9-anim-node"
              />
            )}
          </svg>
        </div>

        <div className={`state-step-summary ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict && isSuccess ? (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : showVerdict ? (
              <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ShieldCheck size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.84rem' }}>
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {scenario.stepSummaries[step]}
              </div>
              {showVerdict && (
                <div style={{ color: 'var(--text-secondary)' }}>
                  <strong>Explanation:</strong> {scenario.verdictDetail}
                  {prediction !== null && (
                    <span className="mono" style={{ marginLeft: '0.5rem', fontWeight: 700 }}>
                      {predictionMatched
                        ? '· Your prediction matched!'
                        : `· You predicted "${PREDICTION_OPTIONS.find((o) => o.id === prediction)?.label}".`}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
