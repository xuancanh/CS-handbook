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

type PresetId =
  | 'iam-boundary-scp-veto'
  | 'iam-explicit-deny'
  | 'iam-passrole-escalation'
  | 'pod-docker-sock-escape'
  | 'pod-restricted-firecracker';

type PredictionChoice = 'positive' | 'negative';

interface GateNode {
  id: string;
  x: number;
  y: number;
  w: number;
  label: string;
  sub: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'muted';
  stepMin: number;
}

interface GateEdge {
  from: string;
  to: string;
  label: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
  dashed?: boolean;
  stepMin: number;
  pillPos: { x: number; y: number };
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  category: 'Cloud IAM Evaluator' | 'Pod Breakout & Sandbox';
  predictLabels: {
    positive: string;
    negative: string;
  };
  truth: PredictionChoice;
  verdictTone: 'ok' | 'danger';
  requestLabel: string;
  boundaryContext: string;
  isolationSurface: string;
  nodes: GateNode[];
  edges: GateEdge[];
  specs: Array<{ key: string; value: string; tone?: 'ok' | 'danger' | 'warn' }>;
  checks: Array<{ stepMin: number; check: string; result: 'pass' | 'fail' | 'warn' }>;
  stepSummaries: [string, string, string, string];
  invariant: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'iam-boundary-scp-veto': {
    id: 'iam-boundary-scp-veto',
    shortLabel: '1. IAM: Boundary & SCP',
    title: 'Cloud IAM Algebra: Admin Role Capped by Permissions Boundary & SCP',
    category: 'Cloud IAM Evaluator',
    predictLabels: {
      positive: 'ALLOW (Action Succeeds)',
      negative: 'DENY (Blocked by Ceiling)',
    },
    truth: 'negative',
    verdictTone: 'ok',
    requestLabel: 'DevRole -> iam:CreateUser(backdoor)',
    boundaryContext: 'Org SCP ∩ Permissions Boundary ∩ Identity Policy',
    isolationSurface: 'Explicit Deny: None · Ceilings: SCP + Boundary',
    nodes: [
      { id: 'req', x: 18, y: 80, w: 148, label: 'sts:AssumedRole', sub: 'iam:CreateUser', tone: 'accent', stepMin: 0 },
      { id: 'deny', x: 192, y: 26, w: 170, label: '1. Explicit Deny', sub: 'None matched (pass)', tone: 'ok', stepMin: 1 },
      { id: 'scp', x: 192, y: 132, w: 170, label: '2. Org SCP', sub: 'Allows s3:*, iam:Get*', tone: 'danger', stepMin: 1 },
      { id: 'bnd', x: 396, y: 80, w: 184, label: '3. Perm. Boundary', sub: 'Allows s3:*, ec2:* only', tone: 'danger', stepMin: 2 },
      { id: 'id', x: 616, y: 80, w: 188, label: '4. Identity Policy', sub: 'AdministratorAccess *:*', tone: 'warn', stepMin: 2 },
    ],
    edges: [
      { from: 'req', to: 'deny', label: 'check', tone: 'ok', stepMin: 1, pillPos: { x: 146, y: 62 } },
      { from: 'req', to: 'scp', label: 'VETO', tone: 'danger', stepMin: 1, pillPos: { x: 146, y: 146 } },
      { from: 'scp', to: 'bnd', label: 'missing', tone: 'danger', dashed: true, stepMin: 2, pillPos: { x: 404, y: 146 } },
      { from: 'bnd', to: 'id', label: 'capped', tone: 'warn', dashed: true, stepMin: 3, pillPos: { x: 598, y: 62 } },
    ],
    specs: [
      { key: 'Explicit Deny', value: 'None', tone: 'ok' },
      { key: 'Organization SCP', value: 'Allow s3:*, iam:Get* (NO CreateUser)', tone: 'danger' },
      { key: 'Permissions Boundary', value: 'Allow s3:*, ec2:* (NO iam:*)', tone: 'danger' },
      { key: 'Identity Policy', value: 'Allow *:* (AdministratorAccess)', tone: 'warn' },
    ],
    checks: [
      { stepMin: 1, check: '1. Explicit Deny scan -> no explicit deny statement', result: 'pass' },
      { stepMin: 1, check: '2. Org SCP check -> iam:CreateUser not in SCP allowlist', result: 'fail' },
      { stepMin: 2, check: '3. Permissions Boundary -> iam:CreateUser outside ceiling', result: 'fail' },
      { stepMin: 3, check: '4. Intersection -> Identity *:* cannot override SCP/Boundary -> DENY', result: 'pass' },
    ],
    stepSummaries: [
      'A developer holds an IAM Role with AdministratorAccess (*:*) attached, but the Organization SCP allows only s3:*/iam:Get* and the Role carries a Permissions Boundary for s3:*/ec2:*. Predict the outcome of iam:CreateUser.',
      'Evaluation starts at Explicit Deny (none), then checks the Organization Service Control Policy (SCP). Because SCPs do not grant rights and omit iam:CreateUser, the request already fails the org ceiling.',
      'Next, the Role’s Permissions Boundary also omits iam:CreateUser. Even though the Role’s Identity Policy grants AdministratorAccess (*:*), policy evaluation is a logical intersection across ceilings.',
      'ACCESS DENIED (Implicit Deny at SCP & Boundary): Neither SCPs nor Permissions Boundaries grant permissions; they cap the maximum effective ceiling an Identity Policy can ever reach.',
    ],
    invariant: 'Effective IAM permissions equal the intersection of SCP, Permissions Boundary, Session Policy, and Identity/Resource Allows, minus any Explicit Deny.',
  },
  'iam-explicit-deny': {
    id: 'iam-explicit-deny',
    shortLabel: '2. IAM: Explicit Deny',
    title: 'Explicit Deny Precedence Blocking Admin iam:PassRole',
    category: 'Cloud IAM Evaluator',
    predictLabels: {
      positive: 'ALLOW (Action Succeeds)',
      negative: 'DENY (Explicit Deny Wins)',
    },
    truth: 'negative',
    verdictTone: 'ok',
    requestLabel: 'DevRole -> iam:PassRole(AdminRole) to Lambda',
    boundaryContext: 'Explicit Deny > SCP > Boundary > Session > Identity',
    isolationSurface: 'Condition Guardrail: Deny PassRole on *-Admin*',
    nodes: [
      { id: 'req', x: 18, y: 80, w: 152, label: 'DevRole Request', sub: 'PassRole(AdminRole)', tone: 'accent', stepMin: 0 },
      { id: 'deny', x: 204, y: 80, w: 196, label: '1. Explicit Deny', sub: 'Deny PassRole arn:*Admin*', tone: 'danger', stepMin: 1 },
      { id: 'scp', x: 432, y: 30, w: 174, label: '2. Org SCP', sub: 'Allow iam:*, lambda:*', tone: 'warn', stepMin: 2 },
      { id: 'id', x: 432, y: 130, w: 174, label: '3. Identity Policy', sub: 'Allow PassRole + Lambda', tone: 'warn', stepMin: 2 },
      { id: 'res', x: 640, y: 80, w: 164, label: 'Verdict: DENY', sub: 'Short-circuit halt', tone: 'ok', stepMin: 3 },
    ],
    edges: [
      { from: 'req', to: 'deny', label: 'match', tone: 'danger', stepMin: 1, pillPos: { x: 187, y: 62 } },
      { from: 'deny', to: 'scp', label: 'overrides', tone: 'danger', dashed: true, stepMin: 2, pillPos: { x: 386, y: 62 } },
      { from: 'deny', to: 'id', label: 'overrides', tone: 'danger', dashed: true, stepMin: 2, pillPos: { x: 386, y: 146 } },
      { from: 'deny', to: 'res', label: 'EXPLICIT DENY', tone: 'danger', stepMin: 3, pillPos: { x: 520, y: 104 } },
    ],
    specs: [
      { key: 'Explicit Deny Rule', value: 'Effect: Deny, Action: iam:PassRole, Resource: *Admin*', tone: 'danger' },
      { key: 'Organization SCP', value: 'Allow *:* (permissive)', tone: 'warn' },
      { key: 'Permissions Boundary', value: 'Allow iam:PassRole, lambda:*', tone: 'warn' },
      { key: 'Identity Policy', value: 'Allow iam:PassRole, lambda:CreateFunction', tone: 'warn' },
    ],
    checks: [
      { stepMin: 1, check: '1. Explicit Deny matched arn:aws:iam::1111:role/AdminRole', result: 'fail' },
      { stepMin: 2, check: '2. SCP & Identity Allows evaluated -> cannot override Deny', result: 'warn' },
      { stepMin: 3, check: '3. Final Decision -> EXPLICIT DENY (highest precedence)', result: 'pass' },
    ],
    stepSummaries: [
      'An engineer holds broad Identity and Boundary permissions for iam:PassRole and lambda:*, but a security guardrail policy contains an Explicit Deny on passing any role matching *Admin*. Predict the result.',
      'Step 1 scans every applicable policy for an Explicit Deny. The guardrail matches Action=iam:PassRole and Resource=AdminRole immediately.',
      'Even though the Organization SCP, Permissions Boundary, and Identity Policy all contain explicit Allow statements for iam:PassRole, none of them can rehabilitate a request once Explicit Deny fires.',
      'EXPLICIT DENY WINS: Explicit Deny sits at the very top of IAM evaluation precedence and overrides any number of Allows across all policy types.',
    ],
    invariant: 'An Explicit Deny in ANY evaluated policy (SCP, Boundary, Session, Identity, or Resource) unconditionally terminates evaluation with DENY.',
  },
  'iam-passrole-escalation': {
    id: 'iam-passrole-escalation',
    shortLabel: '3. IAM: PassRole Escape',
    title: 'iam:PassRole + lambda:CreateFunction Privilege Escalation',
    category: 'Cloud IAM Evaluator',
    predictLabels: {
      positive: 'ALLOW (Escalates to Admin)',
      negative: 'DENY (Blocked by Policy)',
    },
    truth: 'positive',
    verdictTone: 'danger',
    requestLabel: 'DevRole -> PassRole(Admin) + CreateFunction + Invoke',
    boundaryContext: 'No Boundary · Unscoped iam:PassRole Resource: *',
    isolationSurface: 'Missing iam:PassedToService & Role ARN restriction',
    nodes: [
      { id: 'dev', x: 18, y: 80, w: 146, label: 'Low-Priv Dev', sub: 'No iam:AttachPolicy', tone: 'accent', stepMin: 0 },
      { id: 'pass', x: 196, y: 30, w: 184, label: 'iam:PassRole(*)', sub: 'Unscoped -> AdminRole OK', tone: 'danger', stepMin: 1 },
      { id: 'lam', x: 196, y: 130, w: 184, label: 'lambda:Create+Invoke', sub: 'Uploads arbitrary code', tone: 'warn', stepMin: 2 },
      { id: 'sts', x: 416, y: 80, w: 184, label: 'Lambda Exec STS', sub: 'Assumes AdminRole!', tone: 'danger', stepMin: 2 },
      { id: 'adm', x: 634, y: 80, w: 170, label: 'Full Account Admin', sub: 'Escalation complete', tone: 'danger', stepMin: 3 },
    ],
    edges: [
      { from: 'dev', to: 'pass', label: 'allowed', tone: 'danger', stepMin: 1, pillPos: { x: 154, y: 62 } },
      { from: 'dev', to: 'lam', label: 'allowed', tone: 'warn', stepMin: 2, pillPos: { x: 154, y: 146 } },
      { from: 'pass', to: 'sts', label: 'binds role', tone: 'danger', stepMin: 2, pillPos: { x: 426, y: 62 } },
      { from: 'sts', to: 'adm', label: 'executes as', tone: 'danger', stepMin: 3, pillPos: { x: 617, y: 62 } },
    ],
    specs: [
      { key: 'Explicit Deny / SCP', value: 'SCP allows *:* (no Deny)', tone: 'warn' },
      { key: 'Permissions Boundary', value: 'Unset (no ceiling)', tone: 'danger' },
      { key: 'Identity Policy', value: 'iam:PassRole (*), lambda:CreateFunction, Invoke', tone: 'danger' },
      { key: 'Missing Condition', value: 'No iam:PassedToService or role ARN scope', tone: 'danger' },
    ],
    checks: [
      { stepMin: 1, check: '1. No Explicit Deny/Boundary; PassRole(*) allows AdminRole', result: 'warn' },
      { stepMin: 2, check: '2. lambda:CreateFunction binds AdminRole to attacker ZIP', result: 'fail' },
      { stepMin: 3, check: '3. lambda:InvokeFunction runs inside AdminRole STS -> ESCALATED', result: 'fail' },
    ],
    stepSummaries: [
      'A developer lacks all iam:CreateUser or iam:AttachRolePolicy rights, holding only iam:PassRole (on *) plus lambda:CreateFunction and lambda:InvokeFunction. Can they gain AdminRole privileges?',
      'IAM approves iam:PassRole against AdminRole because there is no Explicit Deny, no Permissions Boundary, and no Condition restricting the target role ARN.',
      'The developer creates a Lambda function with malicious code and attaches AdminRole as its execution role; AWS Lambda’s service control plane mints AdminRole STS tokens for the function.',
      'PRIVILEGE ESCALATION (ALLOW): Invoking the Lambda runs attacker code with AdminRole’s STS credentials (exfiltrating keys or attaching AdministratorAccess back to DevRole).',
    ],
    invariant: 'Unscoped iam:PassRole paired with any compute-launch action (Lambda, EC2, ECS) grants transitive access to the highest-privilege passable role.',
  },
  'pod-docker-sock-escape': {
    id: 'pod-docker-sock-escape',
    shortLabel: '4. K8s: docker.sock Escape',
    title: 'Kubernetes Pod Breakout via hostPath /var/run/docker.sock',
    category: 'Pod Breakout & Sandbox',
    predictLabels: {
      positive: 'HOST ESCAPE (Node Root)',
      negative: 'CONTAINED (Pod Isolated)',
    },
    truth: 'positive',
    verdictTone: 'danger',
    requestLabel: 'CI Pod -> POST /var/run/docker.sock/containers/create',
    boundaryContext: 'privileged: false, drop: ALL, BUT hostPath docker.sock',
    isolationSurface: 'Host Docker Daemon runs outside Pod namespaces as root',
    nodes: [
      { id: 'pod', x: 18, y: 80, w: 158, label: 'Hardened CI Pod', sub: 'drop: ALL + seccomp', tone: 'warn', stepMin: 0 },
      { id: 'sock', x: 212, y: 80, w: 184, label: 'hostPath Socket', sub: '/var/run/docker.sock', tone: 'danger', stepMin: 1 },
      { id: 'dae', x: 430, y: 80, w: 178, label: 'Host dockerd', sub: 'Root outside Pod NS', tone: 'danger', stepMin: 2 },
      { id: 'root', x: 642, y: 80, w: 162, label: 'Host Node Root', sub: 'chroot /host -> PWN', tone: 'danger', stepMin: 3 },
    ],
    edges: [
      { from: 'pod', to: 'sock', label: 'HTTP/UNIX', tone: 'danger', stepMin: 1, pillPos: { x: 194, y: 62 } },
      { from: 'sock', to: 'dae', label: 'create+bind /', tone: 'danger', stepMin: 2, pillPos: { x: 413, y: 62 } },
      { from: 'dae', to: 'root', label: 'spawns root', tone: 'danger', stepMin: 3, pillPos: { x: 625, y: 62 } },
    ],
    specs: [
      { key: 'Pod Capabilities', value: 'capabilities.drop: ["ALL"] (inside Pod)', tone: 'ok' },
      { key: 'privileged flag', value: 'false (no direct /dev access)', tone: 'ok' },
      { key: 'Volume Mount', value: 'hostPath: /var/run/docker.sock (RW)', tone: 'danger' },
      { key: 'PSS Baseline Check', value: 'FORBIDDEN by Baseline & Restricted PSS!', tone: 'danger' },
    ],
    checks: [
      { stepMin: 1, check: '1. Pod namespaces & seccomp block direct kernel escapes', result: 'pass' },
      { stepMin: 2, check: '2. Attacker sends UNIX socket API call to host dockerd', result: 'fail' },
      { stepMin: 3, check: '3. dockerd launches privileged sibling container mounting /', result: 'fail' },
    ],
    stepSummaries: [
      'A CI runner Pod drops ALL Linux capabilities and enables seccomp, yet mounts hostPath /var/run/docker.sock so builds can invoke docker build. Predict whether a compromised build escapes to host root.',
      'Linux capabilities and seccomp only restrict system calls made by processes inside the Pod’s namespaces—they do not block talking over a bind-mounted UNIX domain socket.',
      'The attacker sends an HTTP request over /var/run/docker.sock to instruct the host’s Docker daemon (running as root in the host namespace) to start a new privileged container mounting / at /host.',
      'FULL HOST NODE ESCAPE: The sibling container mounts the host root filesystem at /host, giving the attacker kubelet credentials, etcd/node secrets, and every Pod’s memory on that node.',
    ],
    invariant: 'Mounting a container runtime socket (/var/run/docker.sock or containerd.sock) grants ambient host-root control, completely bypassing Pod namespaces and caps.',
  },
  'pod-restricted-firecracker': {
    id: 'pod-restricted-firecracker',
    shortLabel: '5. K8s: Restricted + Firecracker',
    title: 'PSS Restricted Profile + Firecracker KVM MicroVM Containment',
    category: 'Pod Breakout & Sandbox',
    predictLabels: {
      positive: 'HOST ESCAPE (Node Root)',
      negative: 'CONTAINED (MicroVM + PSS)',
    },
    truth: 'negative',
    verdictTone: 'ok',
    requestLabel: 'Untrusted Pod -> Host Path Probe + Kernel Syscall Exploit',
    boundaryContext: 'PSS Restricted + RuntimeClass: Firecracker KVM',
    isolationSurface: 'Seccomp + Non-Root + Dedicated Guest Kernel + Rust VMM',
    nodes: [
      { id: 'pod', x: 18, y: 80, w: 152, label: 'Untrusted Pod', sub: 'UID 1000, drop: ALL', tone: 'accent', stepMin: 0 },
      { id: 'pss', x: 204, y: 30, w: 182, label: '1. PSS Restricted', sub: 'No hostPath / PrivEsc', tone: 'ok', stepMin: 1 },
      { id: 'sec', x: 204, y: 130, w: 182, label: '2. seccomp-bpf', sub: 'Blocks ~44 syscalls', tone: 'ok', stepMin: 1 },
      { id: 'kvm', x: 422, y: 80, w: 188, label: '3. Firecracker VMM', sub: 'Guest Kernel + KVM VT-x', tone: 'ok', stepMin: 2 },
      { id: 'host', x: 644, y: 80, w: 160, label: 'Host Node Safe', sub: '1 microVM blast radius', tone: 'ok', stepMin: 3 },
    ],
    edges: [
      { from: 'pod', to: 'pss', label: 'admitted', tone: 'ok', stepMin: 1, pillPos: { x: 160, y: 62 } },
      { from: 'pod', to: 'sec', label: 'filtered', tone: 'ok', stepMin: 1, pillPos: { x: 160, y: 146 } },
      { from: 'sec', to: 'kvm', label: 'guest trap', tone: 'purple', stepMin: 2, pillPos: { x: 430, y: 146 } },
      { from: 'kvm', to: 'host', label: 'CONTAINED', tone: 'ok', stepMin: 3, pillPos: { x: 627, y: 62 } },
    ],
    specs: [
      { key: 'Pod Security Standard', value: 'Restricted (non-root, allowPrivEsc=false)', tone: 'ok' },
      { key: 'Capabilities / Seccomp', value: 'drop: ["ALL"] + RuntimeDefault seccomp', tone: 'ok' },
      { key: 'RuntimeClass Sandbox', value: 'Firecracker MicroVM (dedicated guest kernel)', tone: 'ok' },
      { key: 'Host VMM Surface', value: '~50k LoC Rust VMM + KVM hardware boundary', tone: 'ok' },
    ],
    checks: [
      { stepMin: 1, check: '1. PSS Restricted rejects hostPath, hostPID, and root UID', result: 'pass' },
      { stepMin: 1, check: '2. seccomp-bpf + drop: ALL block privilege escalation inside guest', result: 'pass' },
      { stepMin: 2, check: '3. Kernel 0-day compromises ONLY the ephemeral guest Linux kernel', result: 'warn' },
      { stepMin: 3, check: '4. KVM + jailed ~50k LoC Rust VMM isolate host node -> CONTAINED', result: 'pass' },
    ],
    stepSummaries: [
      'A multi-tenant workload runs under Pod Security Standards (Restricted) inside a Firecracker KVM MicroVM. An attacker inside the container triggers a newly disclosed Linux kernel syscall 0-day. Predict the blast radius.',
      'First, Pod Security Admission blocks hostPath, hostPID, and root execution; inside the container, drop: ["ALL"], allowPrivilegeEscalation: false, and seccomp-bpf block standard user-space escalation.',
      'Even if a brand-new Linux kernel 0-day gives the attacker root inside the kernel they talk to, that kernel is the disposable guest Linux kernel running inside a hardware-virtualized KVM microVM—not the host kernel!',
      'HOST NODE CONTAINED: To reach the host, the attacker must chain a second exploit against the jailed ~50k-line Rust Firecracker VMM or hardware VT-x/AMD-V KVM boundary.',
    ],
    invariant: 'Defense-in-depth pairs PSS Restricted (least-privilege user space) with a hardware KVM microVM boundary so a guest kernel 0-day stays inside one tenant.',
  },
};

const STEP_LABELS = [
  '1. Setup & Predict',
  '2. Gate / Boundary 1',
  '3. Gate / Boundary 2',
  '4. Verdict & Invariant',
] as const;

export function CloudIamAndPodEscapeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('iam-boundary-scp-veto');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.cloud-lab-anim',
        { opacity: 0.45, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const toneVars = (tone: GateNode['tone']) => {
    switch (tone) {
      case 'ok':
        return { fg: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' };
      case 'danger':
        return { fg: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' };
      case 'warn':
        return { fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' };
      case 'purple':
        return { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' };
      case 'muted':
        return { fg: 'var(--text-muted)', bg: 'var(--bg-subtle)', bd: 'var(--border)' };
      default:
        return { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' };
    }
  };

  const nodeById = new Map(preset.nodes.map((n) => [n.id, n]));

  const bannerClass = !showVerdict
    ? ''
    : preset.verdictTone === 'ok'
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  const truthLabel = preset.predictLabels[preset.truth];
  const predictedLabel = prediction ? preset.predictLabels[prediction] : '';

  return (
    <CustomLab
      title="Cloud IAM Policy Algebra & Kubernetes Pod Isolation Simulator"
      badge="POE Simulator · Predict First"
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
        {/* Preset Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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
          <span className="status-pill">{preset.category}</span>
        </div>

        <div
          style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            padding: '0.32rem 0.55rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
          }}
        >
          <strong>How to use (Predict → Observe → Explain):</strong> At Step 0, pick your predicted verdict first, then
          click <strong>Next</strong> to watch each Cloud IAM policy gate or Kubernetes/Firecracker sandbox boundary evaluate.
        </div>

        {/* Step Pills & POE Prediction Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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
              <HelpCircle size={13} /> Predict Outcome:
            </span>
            <button
              type="button"
              className={`step-btn ${prediction === 'positive' ? 'active' : ''}`}
              onClick={() => setPrediction('positive')}
            >
              {preset.predictLabels.positive}
            </button>
            <button
              type="button"
              className={`step-btn ${prediction === 'negative' ? 'active' : ''}`}
              onClick={() => setPrediction('negative')}
            >
              {preset.predictLabels.negative}
            </button>
          </div>
        </div>

        {/* Interactive Boundary / Policy Graph SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', fontSize: '0.79rem', gap: '0.5rem', flexWrap: 'wrap' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.73rem' }}>
              {preset.requestLabel}
            </span>
          </div>

          <svg
            viewBox="0 0 826 204"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 826, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive evaluation trace for ${preset.title}`}
          >
            <defs>
              <marker id="cld-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="cld-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="cld-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="cld-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="cld-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            {preset.edges.map((edge, idx) => {
              const src = nodeById.get(edge.from);
              const dst = nodeById.get(edge.to);
              if (!src || !dst) return null;
              const visible = step >= edge.stepMin;
              const isCurrent = step === edge.stepMin;
              const x1 = src.x + src.w;
              const y1 = src.y + 24;
              const x2 = dst.x - 4;
              const y2 = dst.y + 24;
              const pillW = Math.max(58, edge.label.length * 5.6 + 24);
              const pillX = edge.pillPos.x;
              const pillY = edge.pillPos.y;
              const edgeColor = toneVars(edge.tone).fg;

              return (
                <g
                  key={`${edge.from}-${edge.to}-${idx}`}
                  className={isCurrent ? 'cloud-lab-anim' : undefined}
                  opacity={visible ? (isCurrent ? 1 : 0.78) : 0.14}
                >
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={edgeColor}
                    strokeWidth={isCurrent ? 2.4 : 1.7}
                    strokeDasharray={edge.dashed ? '5 3' : undefined}
                    markerEnd={`url(#cld-arr-${edge.tone})`}
                  />
                  <rect
                    x={pillX - pillW / 2}
                    y={pillY - 7.5}
                    width={pillW}
                    height="15"
                    rx="4"
                    fill="var(--bg-elevated)"
                    stroke={isCurrent ? edgeColor : 'var(--border)'}
                    strokeWidth="0.9"
                  />
                  <text
                    x={pillX}
                    y={pillY + 3}
                    textAnchor="middle"
                    fontSize="8.4"
                    fontWeight={isCurrent ? '700' : '600'}
                    fontFamily="var(--font-mono)"
                    fill={edgeColor}
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {preset.nodes.map((node) => {
              const visible = step >= node.stepMin;
              const isCurrent = step === node.stepMin;
              const { fg, bg, bd } = toneVars(node.tone);
              return (
                <g
                  key={node.id}
                  className={isCurrent ? 'cloud-lab-anim' : undefined}
                  opacity={visible ? 1 : 0.25}
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={48}
                    rx="7"
                    fill={bg}
                    stroke={isCurrent ? fg : bd}
                    strokeWidth={isCurrent ? 2 : 1.3}
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 19}
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 36}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="var(--font-mono)"
                    fill={fg}
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Policy / Pod Context & Gate Trace */}
        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="panel-box-title">
              <ShieldCheck size={13} style={{ display: 'inline', marginRight: 5 }} />
              Active Policy / Isolation Configuration
            </div>
            <div className="kv-list">
              <div className="kv-row">
                <span className="mono" style={{ color: 'var(--text-muted)' }}>Evaluation Scope</span>
                <span className="mono" style={{ fontWeight: 600, fontSize: '0.73rem' }}>{preset.boundaryContext}</span>
              </div>
              <div className="kv-row">
                <span className="mono" style={{ color: 'var(--text-muted)' }}>Guardrail Surface</span>
                <span className="mono" style={{ fontWeight: 600, fontSize: '0.73rem', color: 'var(--accent)' }}>
                  {preset.isolationSurface}
                </span>
              </div>
              {preset.specs.map((item) => (
                <div key={item.key} className="kv-row">
                  <span className="mono" style={{ color: 'var(--text-secondary)', fontSize: '0.74rem' }}>
                    {item.key}
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color:
                        item.tone === 'ok'
                          ? 'var(--ok)'
                          : item.tone === 'danger'
                          ? 'var(--danger)'
                          : item.tone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--text)',
                    }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">
              <Lock size={13} style={{ display: 'inline', marginRight: 5 }} />
              Step-by-Step Boundary Evaluation Trace
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {preset.checks.map((chk) => {
                const active = step >= chk.stepMin;
                const badgeColor = !active
                  ? 'var(--text-faint)'
                  : chk.result === 'pass'
                  ? 'var(--ok)'
                  : chk.result === 'warn'
                  ? 'var(--warn)'
                  : 'var(--danger)';
                const badgeLabel = !active
                  ? 'PENDING'
                  : chk.result === 'pass'
                  ? 'PASS'
                  : chk.result === 'warn'
                  ? 'WARN'
                  : 'VETO / FAIL';

                return (
                  <div
                    key={chk.check}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      padding: '0.35rem 0.55rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      opacity: active ? 1 : 0.45,
                    }}
                  >
                    <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      {chk.check}
                    </span>
                    <span className="mono" style={{ fontSize: '0.71rem', fontWeight: 700, color: badgeColor, flexShrink: 0 }}>
                      {badgeLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step Explanation & POE Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {!showVerdict ? (
              <AlertTriangle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            ) : preset.verdictTone === 'ok' ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
              <div>{preset.stepSummaries[step]}</div>
              {showVerdict && (
                <div style={{ marginTop: '0.35rem', fontSize: '0.8rem' }}>
                  <strong>Core Invariant:</strong> {preset.invariant}
                  {prediction !== null && (
                    <span
                      className="mono"
                      style={{
                        marginLeft: '0.5rem',
                        fontWeight: 700,
                        color: predictionMatched ? 'var(--ok)' : 'var(--warn)',
                      }}
                    >
                      [{predictionMatched ? 'Prediction matched!' : `Predicted ${predictedLabel}, observed ${truthLabel}`}]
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
