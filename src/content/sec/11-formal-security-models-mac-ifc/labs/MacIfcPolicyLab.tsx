import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'formal-ifc' | 'linux-mac';
type PresetId =
  | 'blp-exfil'
  | 'ifc-implicit'
  | 'selinux-mcs'
  | 'apparmor-alias';

type PredictionChoice = 'allowed-leak' | 'blocked-mac' | 'blocked-ifc';

interface StageNode {
  title: string;
  subtitle: string;
  detail: string;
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
  'blp-exfil': {
    id: 'blp-exfil',
    mode: 'formal-ifc',
    shortLabel: '1. BLP *-Property vs. DAC',
    title: 'Bell-LaPadula (BLP) No-Write-Down vs. DAC Trojan Exfiltration',
    specTag: 'Subject: (Secret, {Crypto}) -> Target: /tmp/leak (Unclassified)',
    truth: 'blocked-mac',
    telemetryAKey: 'DAC CHECK:',
    telemetryAVal: 'uid=alice owns both files (DAC would ALLOW)',
    telemetryBKey: 'SUBJECT CLEARANCE:',
    telemetryBVal: 'L(S) = (Secret, {Crypto})',
    telemetryCKey: 'OBJECT LABEL:',
    telemetryCVal: 'L(O) = (Unclassified, {})',
    telemetryDKey: 'BLP *-PROPERTY:',
    telemetryDVal: 'L(S) <= L(O) is FALSE -> DENY WRITE',
    verdictLabel: 'BLOCKED BY MAC — BLP *-Property Stops Write-Down',
    assurancePct: 97,
    stages: [
      {
        title: '1. Read Secret',
        subtitle: 'L(S) >= L(key)',
        detail: 'Simple Security allows read',
        tone: 'accent',
      },
      {
        title: '2. Trojan Deputy',
        subtitle: 'open("/tmp/leak")',
        detail: 'Malicious parser copies bytes',
        tone: 'warn',
      },
      {
        title: '3. DAC Bypassed',
        subtitle: 'uid=alice matches',
        detail: 'Discretionary owner check passes',
        tone: 'warn',
      },
      {
        title: '4. BLP *-Check',
        subtitle: 'Secret </= Unclass',
        detail: 'Kernel MAC blocks write-down',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Alice opens a tainted document viewer with Secret/{Crypto} clearance. Discretionary Access Control (DAC) owns both the secret file and /tmp/leak under uid=alice. Predict the outcome under Bell-LaPadula MAC.',
      'Step 2: The viewer legally reads secret.key because Simple Security (no read up: L(S) >= L(O)) holds. However, embedded exploit code now attempts to copy secret.key to /tmp/leak.',
      'Step 3: Under pure DAC or RBAC, uid=alice has write permission on /tmp/leak, so the confused-deputy copy would silently exfiltrate the secret.',
      'Explanation — Blocked by MAC: Bell-LaPadula’s *-Property enforces L(S) <= L(O) for writes (no write down). Because (Secret, {Crypto}) is strictly above (Unclassified, {}), the kernel denies the write regardless of Alice’s UID.',
    ],
    verdictDetail:
      'DAC cannot prevent a process running with Alice’s UID from copying Alice’s secrets into a world-readable file. Mandatory Access Control binds labels to subjects and objects so write-down fails even for an arbitrary Trojan.',
  },
  'ifc-implicit': {
    id: 'ifc-implicit',
    mode: 'formal-ifc',
    shortLabel: '2. Implicit Control Flow',
    title: 'Implicit Flow Leak (if secret == 1 then low = 1) & pc-Label Enforcement',
    specTag: 'Static IFC Lattice L = {Low, High} · Program Counter Label pc',
    truth: 'blocked-ifc',
    telemetryAKey: 'EXPLICIT TAINT:',
    telemetryAVal: 'Literal 1 has label Low (dynamic taint misses!)',
    telemetryBKey: 'BRANCH GUARD:',
    telemetryBVal: 'if (secret_bit == 1) -> L(guard) = High',
    telemetryCKey: 'PC ELEVATION:',
    telemetryCVal: 'pc_branch = pc_entry join High = High',
    telemetryDKey: 'IFC SINK RULE:',
    telemetryDVal: 'pc <= L(low) fails (High </= Low) -> REJECT',
    verdictLabel: 'BLOCKED BY STATIC IFC — Implicit Control-Flow Leak Caught',
    assurancePct: 98,
    stages: [
      {
        title: '1. Guard Read',
        subtitle: 'secret_bit : High',
        detail: 'Branch condition depends on High',
        tone: 'accent',
      },
      {
        title: '2. Raise pc Label',
        subtitle: 'pc <- pc U High',
        detail: 'Both branches inherit High pc',
        tone: 'warn',
      },
      {
        title: '3. Sink Assign',
        subtitle: 'low = 1 (lit: Low)',
        detail: 'Value 1 is constant, not tainted',
        tone: 'warn',
      },
      {
        title: '4. Lattice Check',
        subtitle: 'High <= Low FALSE',
        detail: 'Compiler rejects implicit leak',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Inspect the classic implicit flow: if (secret_bit == 1) { low = 1; } else { low = 0; }. Notice that literal constants 1 and 0 carry no High data taint. Predict what static pc-tracked IFC does.',
      'Step 2: When control enters the conditional guarded by secret_bit (label High), the static IFC type system elevates the program counter label: pc becomes High across both branches.',
      'Step 3: Inside the branch, the assignment writes a constant Low literal (1) to output variable low. A purely dynamic data-taint engine on the RHS misses this because 1 was never read from secret_bit.',
      'Explanation — Blocked by Static IFC: Static IFC requires pc join L(rhs) <= L(target). Because pc = High and L(low) = Low, the compiler rejects the assignment at build time, preserving Non-Interference.',
    ],
    verdictDetail:
      'Dynamic taint tracking only propagates labels along explicit data assignments and misses control-flow branches. Static IFC tracks the program counter label (pc) to close implicit flows up to termination/timing channels.',
  },
  'selinux-mcs': {
    id: 'selinux-mcs',
    mode: 'linux-mac',
    shortLabel: '3. SELinux TE + MCS',
    title: 'SELinux Type Enforcement (TE) + MCS Multi-Tenant Container Isolation',
    specTag: 'scontext=container_t:s0:c100,c200 -> tcontext=container_file_t:s0:c300,c400',
    truth: 'blocked-mac',
    telemetryAKey: 'TE TYPE CHECK:',
    telemetryAVal: 'allow container_t container_file_t:file read (PASS)',
    telemetryBKey: 'MCS SUBJECT:',
    telemetryBVal: 's0:c100,c200 (Tenant A pod)',
    telemetryCKey: 'MCS OBJECT:',
    telemetryCVal: 's0:c300,c400 (Tenant B volume)',
    telemetryDKey: 'KERNEL AVC LOG:',
    telemetryDVal: 'avc: denied { read } (c100,c200 !dom c300,c400)',
    verdictLabel: 'BLOCKED BY SELINUX MCS — Cross-Tenant Read Denied',
    assurancePct: 99,
    stages: [
      {
        title: '1. Pod Escape Try',
        subtitle: 'uid=0 inside pod',
        detail: 'Attacker accesses /mnt/tenant-b',
        tone: 'warn',
      },
      {
        title: '2. TE Domain Match',
        subtitle: 'container_t -> file_t',
        detail: 'Type Enforcement rule alone allows',
        tone: 'warn',
      },
      {
        title: '3. MCS Dominance',
        subtitle: '{100,200} !>= {300,400}',
        detail: 'Category sets are disjoint',
        tone: 'accent',
      },
      {
        title: '4. AVC Enforcing',
        subtitle: 'EACCES + AVC audit',
        detail: 'Kernel LSM denies open() syscall',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'A compromised container (Tenant A) mounts or reaches a host path belonging to Tenant B. Both pods share the same SELinux Type Enforcement (TE) domain container_t. Predict the kernel LSM decision.',
      'Step 2: First, SELinux checks Type Enforcement (TE): container_t is allowed to read container_file_t so containers can read their own volumes. TE alone cannot distinguish Tenant A from Tenant B.',
      'Step 3: Next, SELinux evaluates Multi-Category Security (MCS) dominance: subject categories {c100, c200} must be a superset of object categories {c300, c400}. They are disjoint!',
      'Explanation — Blocked by SELinux MCS: Even if a runtime bug misroutes a bind mount or container process runs as root (uid=0), MCS dominance fails and the LSM emits an enforcing AVC denial.',
    ],
    verdictDetail:
      'SELinux pairs Type Enforcement (what role/process type may touch what resource type) with MCS category pairs per container, enforcing tenant isolation at the kernel inode layer even when DAC uid=0 matches.',
  },
  'apparmor-alias': {
    id: 'apparmor-alias',
    mode: 'linux-mac',
    shortLabel: '4. AppArmor Path Alias',
    title: 'AppArmor Path-Based Profile vs. Hardlink / Mount-Alias Bypass',
    specTag: 'Profile: deny /srv/secrets/** rw · Attacker: hardlink /tmp/alias -> /srv/secrets/key',
    truth: 'allowed-leak',
    telemetryAKey: 'PROFILE MODEL:',
    telemetryAVal: 'AppArmor pathname-based (not inode xattr)',
    telemetryBKey: 'POLICY RULE:',
    telemetryBVal: 'allow /tmp/** r, deny /srv/secrets/** rw',
    telemetryCKey: 'ALIAS PRIMITIVE:',
    telemetryCVal: 'Hardlink /tmp/alias shares secret inode',
    telemetryDKey: 'LSM OUTCOME:',
    telemetryDVal: 'Path resolves under /tmp/** -> ALLOWS READ!',
    verdictLabel: 'BYPASSED — Path Aliasing Evades Naive Path-Based Policy',
    assurancePct: 24,
    stages: [
      {
        title: '1. Path Rule',
        subtitle: 'deny /srv/secrets/**',
        detail: 'AppArmor protects secret path string',
        tone: 'accent',
      },
      {
        title: '2. Alias Exists',
        subtitle: 'ln secret /tmp/alias',
        detail: 'Pre-existing hardlink or bind mount',
        tone: 'warn',
      },
      {
        title: '3. Open via Alias',
        subtitle: 'open("/tmp/alias")',
        detail: 'Pathname matches allow /tmp/** r',
        tone: 'danger',
      },
      {
        title: '4. Fix: Inode/Landlock',
        subtitle: 'xattr label or O-cap',
        detail: 'Bind MAC to inode or dirfd handle',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'A service runs under a path-based AppArmor profile that grants read access to /tmp/** and denies /srv/secrets/**. Unknown to the profile author, a hardlink /tmp/alias points to the same inode as /srv/secrets/key. Predict the outcome.',
      'Step 2: Because AppArmor evaluates access control against resolved directory-entry path strings rather than persistent inode labels, the two paths to the same inode carry different policy outcomes.',
      'Step 3: The confined worker calls open("/tmp/alias", O_RDONLY). The kernel resolves the dentry path to /tmp/alias, matches allow /tmp/** r, and grants access to the secret inode.',
      'Explanation — Path Alias Bypass: Path-based MAC is ergonomic to author, but hardlinks, mount-namespace views, or symlink races break path invariants unless paired with inode-bound labels (SELinux xattr), fs.protected_hardlinks=1, or Landlock/BPF LSM inode checks.',
    ],
    verdictDetail:
      'Path-based confinement protects names rather than underlying kernel objects. Production hardening pairs SELinux inode labels or BPF LSM / Landlock directory-FD rules with sysctl fs.protected_hardlinks=1.',
  },
};

const STEP_LABELS = [
  'Step 1 · Subject & Label',
  'Step 2 · Policy Evaluation',
  'Step 3 · Enforcement Check',
  'Step 4 · Verdict & Fix',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'allowed-leak', label: 'Allowed / Leak Occurs' },
  { id: 'blocked-mac', label: 'Blocked by Kernel MAC' },
  { id: 'blocked-ifc', label: 'Blocked by Static IFC' },
];

export function MacIfcPolicyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('formal-ifc');
  const [presetId, setPresetId] = useState<PresetId>('blp-exfil');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scenario = SCENARIOS[presetId];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setPresetId(nextMode === 'formal-ifc' ? 'blp-exfil' : 'selinux-mcs');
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
        '.mac4-anim-node',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, mode, reducedMotion] }
  );

  const showStage2 = step >= 1;
  const showStage3 = step >= 2;
  const showVerdict = step >= 3;
  const isBlocked = scenario.truth !== 'allowed-leak';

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
  const bannerClass = !showVerdict ? '' : isBlocked ? 'lab-banner--ok' : 'lab-banner--danger';

  return (
    <CustomLab
      title="Formal MAC Lattice, Static IFC & Linux LSM Policy Evaluator"
      badge="Ch 4 · MAC & IFC POE"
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
              className={`step-pill ${mode === 'formal-ifc' ? 'active' : ''}`}
              onClick={() => switchMode('formal-ifc')}
            >
              <Lock size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
              Mode A · Formal Models &amp; IFC
            </button>
            <button
              type="button"
              className={`step-pill ${mode === 'linux-mac' ? 'active' : ''}`}
              onClick={() => switchMode('linux-mac')}
            >
              <ShieldAlert size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
              Mode B · SELinux &amp; AppArmor LSM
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
            aria-label={`Interactive MAC and IFC policy trace for ${scenario.title}`}
          >
            <defs>
              <marker id="mac4-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="mac4-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="mac4-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
                <g key={stage.title} className="mac4-anim-node">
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
                  <text x={x + w / 2} y="48" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
                    {stage.title}
                  </text>
                  <text
                    x={x + w / 2}
                    y="70"
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="650"
                    fontFamily="var(--font-mono)"
                    fill={colors.text}
                  >
                    {stage.subtitle}
                  </text>
                  <rect
                    x={x + 10}
                    y="88"
                    width={w - 20}
                    height="48"
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke="var(--border)"
                  />
                  <text x={x + w / 2} y="116" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
                    {stage.detail}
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
                stroke={scenario.stages[1].tone === 'danger' ? 'var(--danger)' : isBlocked ? 'var(--ok)' : 'var(--accent)'}
                strokeWidth="2.2"
                markerEnd={
                  scenario.stages[1].tone === 'danger'
                    ? 'url(#mac4-arr-danger)'
                    : isBlocked
                      ? 'url(#mac4-arr-ok)'
                      : 'url(#mac4-arr-accent)'
                }
                className="mac4-anim-node"
              />
            )}
            {showStage3 && (
              <line
                x1={boxX[1] + boxW[1]}
                y1="88"
                x2={boxX[2] - 2}
                y2="88"
                stroke={scenario.stages[2].tone === 'danger' ? 'var(--danger)' : isBlocked ? 'var(--ok)' : 'var(--accent)'}
                strokeWidth="2.2"
                markerEnd={
                  scenario.stages[2].tone === 'danger'
                    ? 'url(#mac4-arr-danger)'
                    : isBlocked
                      ? 'url(#mac4-arr-ok)'
                      : 'url(#mac4-arr-accent)'
                }
                className="mac4-anim-node"
              />
            )}
            {showVerdict && (
              <line
                x1={boxX[2] + boxW[2]}
                y1="88"
                x2={boxX[3] - 2}
                y2="88"
                stroke={isBlocked ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={isBlocked ? 'url(#mac4-arr-ok)' : 'url(#mac4-arr-danger)'}
                className="mac4-anim-node"
              />
            )}

            <rect
              x="18"
              y="170"
              width="804"
              height="94"
              rx="8"
              fill="var(--bg-subtle)"
              stroke="var(--border)"
            />
            <text x="32" y="191" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryAKey}
            </text>
            <text x="166" y="191" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
              {scenario.telemetryAVal}
            </text>

            <text x="32" y="211" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryBKey}
            </text>
            <text x="166" y="211" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
              {showStage2 ? scenario.telemetryBVal : 'Advance to Step 2 to inspect label state...'}
            </text>

            <text x="32" y="231" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryCKey}
            </text>
            <text x="166" y="231" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {showStage3 ? scenario.telemetryCVal : 'Advance to Step 3 to evaluate enforcement rule...'}
            </text>

            <text x="32" y="251" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryDKey}
            </text>
            <text
              x="166"
              y="251"
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showVerdict ? (isBlocked ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showVerdict ? scenario.telemetryDVal : 'Pending final decision...'}
            </text>

            <text x="646" y="192" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              BOUNDARY INTEGRITY
            </text>
            <rect x="646" y="202" width="158" height="14" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
            <rect
              x="646"
              y="202"
              width={showVerdict ? Math.max(12, Math.round((158 * scenario.assurancePct) / 100)) : 28}
              height="14"
              rx="7"
              fill={showVerdict ? (isBlocked ? 'var(--ok)' : 'var(--danger)') : 'var(--accent)'}
            />
            <text
              x="725"
              y="236"
              textAnchor="middle"
              fontSize="9.6"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showVerdict ? (isBlocked ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showVerdict ? `${scenario.assurancePct}% Contained` : 'Step 0 · Predict'}
            </text>
          </svg>
        </div>

        <div className={`state-step-summary ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict ? (
              isBlocked ? (
                <ShieldCheck size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : (
              <CheckCircle2 size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
              <strong>{STEP_LABELS[step]}:</strong> {scenario.stepSummaries[step]}
              {showVerdict && (
                <div style={{ marginTop: '0.3rem', color: 'var(--text-secondary)' }}>
                  <strong>Outcome:</strong> {scenario.verdictLabel} — {scenario.verdictDetail}
                  {prediction !== null && (
                    <span
                      style={{
                        marginLeft: '0.5rem',
                        fontWeight: 700,
                        color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      }}
                    >
                      (Your prediction: {predictionMatched ? 'Correct!' : 'Mismatch — review lattice / LSM rule above.'})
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
