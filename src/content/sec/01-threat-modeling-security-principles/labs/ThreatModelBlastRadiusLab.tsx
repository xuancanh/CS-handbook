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
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'attack-tree-flat'
  | 'cell-isolation'
  | 'confused-deputy'
  | 'explicit-capability';

type PredictionChoice = 'full-compromise' | 'bounded-blast' | 'blocked-at-boundary';

interface ZoneBox {
  title: string;
  subtitle: string;
  detail: string;
  tone: 'neutral' | 'accent' | 'warn' | 'danger' | 'ok';
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modelTag: string;
  truth: PredictionChoice;
  attackTreeExpr: string;
  attackerCost: string;
  mediationMode: string;
  blastRadiusPct: number;
  blastRadiusLabel: string;
  zones: [ZoneBox, ZoneBox, ZoneBox, ZoneBox];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'attack-tree-flat': {
    id: 'attack-tree-flat',
    shortLabel: '1. Flat Network (OR Path)',
    title: 'Flat Internal Network — Attack Tree OR Bypass',
    modelTag: 'Attack Tree: Phish Admin OR (API Exploit AND Pivot)',
    truth: 'full-compromise',
    attackTreeExpr: 'MIN(Phish=$500, RCE+Pivot=$15k) = $500',
    attackerCost: '$500 (cheapest OR leaf)',
    mediationMode: 'Perimeter VPN + Shared DB',
    blastRadiusPct: 100,
    blastRadiusLabel: '100% — All 10 Tenant Shards',
    zones: [
      {
        title: 'Adversary',
        subtitle: 'External Phisher',
        detail: 'Targets weakest OR leaf',
        tone: 'danger',
      },
      {
        title: 'Corporate VPN',
        subtitle: 'Single Perimeter Gate',
        detail: 'Grants flat subnet reachability',
        tone: 'warn',
      },
      {
        title: 'Internal Admin API',
        subtitle: 'Implicit Network Trust',
        detail: 'No per-request authz check',
        tone: 'danger',
      },
      {
        title: 'Shared Ledger DB',
        subtitle: '10 Tenants in 1 Cluster',
        detail: 'Single key decrypts all rows',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the topology: an adversary faces either a hardened public API ($15k AND-chain) or a phishable VPN credential ($500 OR-leaf) leading to a flat internal network. Predict the outcome.',
      'Adversary probe: instead of attacking the expensive public API, the attacker takes the cheapest OR branch—phishing one VPN token to cross the sole perimeter boundary.',
      'Trust boundary evaluation: once inside the flat internal network, no secondary policy gate mediates East–West calls. Complete Mediation and Least Privilege are violated.',
      'Verdict — Full Fleet Compromise (100% blast radius): a single perimeter breach grants access to all 10 tenant shards in the shared ledger database.',
    ],
    verdictDetail:
      'In an OR attack tree, total security equals the minimum-cost leaf ($500), not the hardened $15k branch. Flat internal trust turns one breach into a 100% fleet compromise.',
  },
  'cell-isolation': {
    id: 'cell-isolation',
    shortLabel: '2. Cell Compartments',
    title: 'Blast-Radius Cells + Fail-Safe Defaults',
    modelTag: 'Defense-in-Depth: AND(Ingress Gate, Cell KMS Key)',
    truth: 'bounded-blast',
    attackTreeExpr: 'AND(Cell-A Auth, Cell-A Key) → Capped at Cell-A',
    attackerCost: '$12k per cell (no pivot)',
    mediationMode: 'Per-Cell Identity + Fail-Safe Deny',
    blastRadiusPct: 10,
    blastRadiusLabel: '10% — Isolated to Cell A (1/10)',
    zones: [
      {
        title: 'Adversary',
        subtitle: 'Compromised Cell-A Key',
        detail: 'Holds valid Cell-A token',
        tone: 'warn',
      },
      {
        title: 'Ingress Router',
        subtitle: 'Tenant-Scoped Proxy',
        detail: 'Pins request to Cell-A route',
        tone: 'accent',
      },
      {
        title: 'Cell-A Authz Gate',
        subtitle: 'Fail-Safe Default: DENY',
        detail: 'Blocks cross-cell permissions',
        tone: 'ok',
      },
      {
        title: 'Cell-A Ledger (1/10)',
        subtitle: 'Dedicated DB & Key',
        detail: 'Cells B..J remain unreachable',
        tone: 'warn',
      },
    ],
    stepSummaries: [
      'Inspect the compartmentalized design: each tenant lives in an independent cell with its own database, encryption key, and default-deny boundary. Even if Cell-A is breached, predict the blast radius.',
      'Adversary probe: attacker compromises a Cell-A worker credential and attempts to query Cell-B through Cell-J ledger endpoints.',
      'Trust boundary evaluation: the Cell-A authorization gate enforces Fail-Safe Defaults (DENY) and Least Privilege—Cell-A keys have zero IAM permissions on Cells B..J.',
      'Verdict — Bounded Blast Radius (10%): Cell-A data is exposed, but Defense-in-Depth compartments prevent lateral movement across the remaining 90% of tenants.',
    ],
    verdictDetail:
      'Compartmentalization converts a single-point total failure into an isolated 10% cell incident by enforcing distinct identities, keys, and default-deny boundaries per cell.',
  },
  'confused-deputy': {
    id: 'confused-deputy',
    shortLabel: '3. Confused Deputy',
    title: "Hardy's Confused Deputy (1988 Ambient Authority)",
    modelTag: 'Ambient Authority: Compiler holds write ACL on /sys/bill',
    truth: 'full-compromise',
    attackTreeExpr: 'Caller Path Override → Deputy Exercises Own ACL',
    attackerCost: 'Trivial ($0 — parameter tamper)',
    mediationMode: 'Ambient Identity ACL (Broken)',
    blastRadiusPct: 100,
    blastRadiusLabel: '100% — System Billing File Overwritten',
    zones: [
      {
        title: 'Untrusted Caller',
        subtitle: 'Invokes Compiler',
        detail: 'Passes out=/sys/bill.dat',
        tone: 'danger',
      },
      {
        title: 'Compiler (Deputy)',
        subtitle: 'Runs With SYSLOG Privs',
        detail: 'Holds ambient write ACL',
        tone: 'warn',
      },
      {
        title: 'OS File ACL Check',
        subtitle: 'Checks Deputy, Not Caller',
        detail: 'Sees Compiler == Authorized',
        tone: 'danger',
      },
      {
        title: '/sys/bill.dat',
        subtitle: 'Privileged Billing Ledger',
        detail: 'Overwritten by user output',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect Hardy’s (1988) Confused Deputy: an untrusted user asks a privileged compiler to write debug output to path "/sys/bill.dat". The OS checks ACLs using the compiler’s ambient identity. Predict the result.',
      'Adversary probe: the untrusted caller has zero direct write access to "/sys/bill.dat", so it supplies that protected path as the compiler’s output filename argument.',
      'Trust boundary evaluation: the compiler performs open("/sys/bill.dat", O_WRONLY) using its own ambient process privileges; the OS kernel sees a privileged deputy and permits the write!',
      'Verdict — Privilege Escalation (100% integrity loss): the deputy was confused into exercising its own billing authority on behalf of an untrusted caller.',
    ],
    verdictDetail:
      'Ambient authority conflates "who is calling open()" with "on whose authority was this path designated." Any trusted intermediary holding broad ACLs becomes a Confused Deputy.',
  },
  'explicit-capability': {
    id: 'explicit-capability',
    shortLabel: '4. Explicit Capability',
    title: 'Zero Trust + Explicit Caller Capability Defense',
    modelTag: 'Capability + mTLS: Authority Bound to Specific Resource',
    truth: 'blocked-at-boundary',
    attackTreeExpr: 'Forged Path Denied (No Caller Capability for /sys/bill)',
    attackerCost: 'Blocked (requires private key + cap)',
    mediationMode: 'Explicit Capability + mTLS',
    blastRadiusPct: 0,
    blastRadiusLabel: '0% — Attack Blocked at Boundary',
    zones: [
      {
        title: 'Untrusted Caller',
        subtitle: 'Presents User Token',
        detail: 'Requests /sys/bill.dat',
        tone: 'warn',
      },
      {
        title: 'Compiler / Proxy',
        subtitle: 'Zero Ambient File ACLs',
        detail: 'Forwards caller cap only',
        tone: 'accent',
      },
      {
        title: 'Policy & mTLS Gate',
        subtitle: 'Verifies Token + mTLS',
        detail: 'User cap != /sys/bill.dat',
        tone: 'ok',
      },
      {
        title: '/sys/bill.dat',
        subtitle: 'Protected Asset Intact',
        detail: 'Write rejected (403 Denied)',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Inspect the capability-safe Zero Trust redesign: the compiler/proxy holds NO ambient file write rights on caller-supplied paths; every write requires an explicit caller-scoped token + mTLS peer check. Predict the outcome.',
      'Adversary probe: the untrusted caller again passes "/sys/bill.dat" as the output path while presenting its own low-privilege user token.',
      'Trust boundary evaluation: the service binds the caller’s explicit token (and mTLS identity) directly to the file operation. Because the caller lacks a capability for "/sys/bill.dat", access fails closed (403).',
      'Verdict — Blocked at Boundary (0% blast radius): separating designation (path) from authority (explicit token/capability) structurally eliminates the Confused Deputy.',
    ],
    verdictDetail:
      'Passing an unforgeable capability or caller-scoped token binds authority to the exact intended resource—neither ambient process privileges nor network location are trusted.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Adversary Probe',
  '3. Boundary Check',
  '4. Blast-Radius Verdict',
] as const;

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'full-compromise', label: 'Full Compromise (100%)' },
  { id: 'bounded-blast', label: 'Bounded Blast (10%)' },
  { id: 'blocked-at-boundary', label: 'Blocked at Boundary (0%)' },
];

export function ThreatModelBlastRadiusLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('attack-tree-flat');
  const [step, setStep] = useState<number>(0); // Strictly Step 0 for POE learning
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
        '.tm-anim-node',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showProbe = step >= 1;
  const showGateEval = step >= 2;
  const showVerdict = step >= 3;

  const toneColors = (tone: ZoneBox['tone'], active: boolean) => {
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

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'blocked-at-boundary'
    ? 'lab-banner--ok'
    : preset.truth === 'bounded-blast'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  // Geometry constants with generous padding and zero text overflow
  const boxX = [18, 214, 418, 622];
  const boxW = [164, 172, 172, 200];
  const boundaryX = [198, 402, 606];
  const boundaryLabels = ['Boundary 1', 'Boundary 2', 'Boundary 3'];

  return (
    <CustomLab
      title="Trust-Boundary, Confused Deputy & Blast-Radius Simulator"
      badge="Threat Model · POE"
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

        {/* Step Pills & POE Prediction Row */}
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
              <HelpCircle size={13} /> Predict:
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

        {/* Interactive Trust-Boundary & Blast-Radius Canvas */}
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
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.modelTag}
            </span>
          </div>

          <svg
            viewBox="0 0 840 278"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Trust boundary and blast radius diagram for ${preset.title}`}
          >
            <defs>
              <marker id="tm-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="tm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="tm-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="6"
              width="828"
              height="266"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />

            {/* Dashed Trust Boundaries */}
            {boundaryX.map((bx, i) => (
              <g key={bx}>
                <line
                  x1={bx}
                  y1="20"
                  x2={bx}
                  y2="174"
                  stroke="var(--danger-border)"
                  strokeWidth="1.6"
                  strokeDasharray="5 4"
                />
                <rect
                  x={bx - 36}
                  y="14"
                  width="72"
                  height="16"
                  rx="4"
                  fill="var(--bg-elevated)"
                  stroke="var(--danger-border)"
                />
                <text
                  x={bx}
                  y="25"
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--danger)"
                >
                  {boundaryLabels[i]}
                </text>
              </g>
            ))}

            {/* 4 Architectural Zone Nodes */}
            {preset.zones.map((zone, idx) => {
              const x = boxX[idx];
              const w = boxW[idx];
              const isActive =
                idx === 0 ||
                (idx === 1 && showProbe) ||
                (idx === 2 && showGateEval) ||
                (idx === 3 && showVerdict);
              const colors = toneColors(zone.tone, isActive);
              return (
                <g key={zone.title} className="tm-anim-node">
                  <rect
                    x={x}
                    y="42"
                    width={w}
                    height="120"
                    rx="8"
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth={isActive ? '1.9' : '1.2'}
                  />
                  <text
                    x={x + w / 2}
                    y="66"
                    textAnchor="middle"
                    fontSize="11.2"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {zone.title}
                  </text>
                  <text
                    x={x + w / 2}
                    y="86"
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                    fill={colors.text}
                  >
                    {zone.subtitle}
                  </text>
                  <rect
                    x={x + 10}
                    y="102"
                    width={w - 20}
                    height="46"
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke="var(--border)"
                  />
                  <text
                    x={x + w / 2}
                    y="128"
                    textAnchor="middle"
                    fontSize="9.4"
                    fill="var(--text-secondary)"
                  >
                    {zone.detail}
                  </text>
                </g>
              );
            })}

            {/* Request / Attack Flow Arrows across Boundaries */}
            {showProbe && (
              <line
                x1={boxX[0] + boxW[0]}
                y1="102"
                x2={boxX[1] - 2}
                y2="102"
                stroke="var(--accent)"
                strokeWidth="2.2"
                markerEnd="url(#tm-arr-accent)"
                className="tm-anim-node"
              />
            )}
            {showGateEval && (
              <line
                x1={boxX[1] + boxW[1]}
                y1="102"
                x2={boxX[2] - 2}
                y2="102"
                stroke={preset.truth === 'blocked-at-boundary' ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={preset.truth === 'blocked-at-boundary' ? 'url(#tm-arr-ok)' : 'url(#tm-arr-danger)'}
                className="tm-anim-node"
              />
            )}
            {showVerdict && (
              <line
                x1={boxX[2] + boxW[2]}
                y1="102"
                x2={boxX[3] - 2}
                y2="102"
                stroke={preset.truth === 'blocked-at-boundary' ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                strokeDasharray={preset.truth === 'blocked-at-boundary' ? '4 3' : undefined}
                markerEnd={preset.truth === 'blocked-at-boundary' ? 'url(#tm-arr-ok)' : 'url(#tm-arr-danger)'}
                className="tm-anim-node"
              />
            )}

            {/* Attack-Tree & Blast-Radius Telemetry Strip */}
            <rect
              x="18"
              y="184"
              width="804"
              height="74"
              rx="8"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
            />
            <text x="32" y="205" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              ATTACK TREE:
            </text>
            <text x="122" y="205" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {preset.attackTreeExpr}
            </text>

            <text x="32" y="225" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              MEDIATION:
            </text>
            <text x="122" y="225" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--accent)">
              {preset.mediationMode}
            </text>

            <text x="450" y="205" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              ATTACKER COST:
            </text>
            <text x="560" y="205" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {preset.attackerCost}
            </text>

            <text x="450" y="225" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              BLAST RADIUS:
            </text>
            <text
              x="560"
              y="225"
              fontSize="10.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={
                !showVerdict
                  ? 'var(--text-muted)'
                  : preset.blastRadiusPct === 0
                  ? 'var(--ok)'
                  : preset.blastRadiusPct <= 15
                  ? 'var(--warn)'
                  : 'var(--danger)'
              }
            >
              {showVerdict ? preset.blastRadiusLabel : 'Advance to Step 4 to measure'}
            </text>

            {/* Blast-radius meter bar */}
            <rect x="32" y="236" width="776" height="10" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            {showVerdict && (
              <rect
                x="32"
                y="236"
                width={Math.max(12, (preset.blastRadiusPct / 100) * 776)}
                height="10"
                rx="5"
                fill={
                  preset.blastRadiusPct === 0
                    ? 'var(--ok)'
                    : preset.blastRadiusPct <= 15
                    ? 'var(--warn)'
                    : 'var(--danger)'
                }
                className="tm-anim-node"
              />
            )}
          </svg>
        </div>

        {/* Step Observation & POE Feedback Banner */}
        <div className={`state-step-summary ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict && preset.truth === 'blocked-at-boundary' ? (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : showVerdict && preset.truth === 'bounded-blast' ? (
              <ShieldAlert size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : showVerdict ? (
              <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : null}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.84rem' }}>
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
              {showVerdict && (
                <div style={{ color: 'var(--text-secondary)' }}>
                  <strong>Explanation:</strong> {preset.verdictDetail}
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
