import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { CloudIamAndPodEscapeLab } from './labs/CloudIamAndPodEscapeLab';

function ContainerVsMicroVmSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three-column comparison of isolation boundaries: Standard OCI Container sharing the host Linux kernel, gVisor intercepting syscalls in a user-space Go Sentry kernel, and Firecracker or Kata MicroVM isolating each tenant with a dedicated guest kernel over KVM and a minimal Rust Virtual Machine Monitor"
    >
      {/* Column 1: Standard OCI Container */}
      <rect x="14" y="12" width="260" height="316" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="144" y="36" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        1. Standard OCI Container (runc)
      </text>
      <text x="144" y="53" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Fastest startup (~50 ms), largest shared TCB
      </text>

      <rect x="30" y="68" width="228" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="144" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Untrusted Container App
      </text>
      <text x="144" y="103" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Namespaces + Caps + seccomp-bpf
      </text>

      <line x1="144" y1="112" x2="144" y2="144" stroke="var(--danger)" strokeWidth="2" />
      <rect x="74" y="119" width="140" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="144" y="131" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ~300+ direct syscalls
      </text>

      <rect x="30" y="144" width="228" height="122" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="144" y="170" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Shared Host Linux Kernel
      </text>
      <text x="144" y="189" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ~28–30M SLOC (C)
      </text>
      <text x="144" y="210" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Single kernel memory space
      </text>
      <text x="144" y="227" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        shared by ALL Pods on node
      </text>
      <text x="144" y="250" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        1 kernel 0-day = Node Compromise
      </text>

      <rect x="30" y="278" width="228" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="144" y="300" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text-secondary)">
        Host Hardware (CPU / RAM / NIC)
      </text>

      {/* Column 2: gVisor */}
      <rect x="290" y="12" width="260" height="316" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="420" y="36" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        2. gVisor User-Space Kernel
      </text>
      <text x="420" y="53" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Memory-safe Go syscall interception
      </text>

      <rect x="306" y="68" width="228" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="420" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Untrusted Container App
      </text>
      <text x="420" y="102" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        Syscalls trapped via systrap / KVM
      </text>

      <line x1="420" y1="110" x2="420" y2="128" stroke="var(--accent)" strokeWidth="1.8" />

      <rect x="306" y="128" width="228" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="420" y="147" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Sentry (Go User-Space Kernel)
      </text>
      <text x="420" y="163" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Reimplements ~250 Linux syscalls
      </text>
      <text x="420" y="179" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        + Gofer I/O proxy (no raw host fs)
      </text>

      <line x1="420" y1="190" x2="420" y2="216" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="322" y="195" width="196" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="420" y="207" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~68 host syscalls (strict seccomp)
      </text>

      <rect x="306" y="218" width="228" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="238" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Host Linux Kernel (Minimal Surface)
      </text>
      <text x="420" y="255" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Higher I/O &amp; syscall proxy overhead
      </text>

      <rect x="306" y="278" width="228" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="300" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text-secondary)">
        Host Hardware (CPU / RAM / NIC)
      </text>

      {/* Column 3: Firecracker / Kata MicroVM */}
      <rect x="566" y="12" width="260" height="316" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="696" y="36" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        3. Firecracker / Kata MicroVM
      </text>
      <text x="696" y="53" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Hardware VT-x/AMD-V + minimal Rust VMM
      </text>

      <rect x="582" y="68" width="228" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="696" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Untrusted Container App
      </text>
      <text x="696" y="102" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        Full Linux ABI compatibility
      </text>

      <line x1="696" y1="110" x2="696" y2="128" stroke="var(--accent)" strokeWidth="1.8" />

      <rect x="582" y="128" width="228" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="696" y="147" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Dedicated Guest Linux Kernel
      </text>
      <text x="696" y="163" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Kernel 0-day trapped inside 1 tenant!
      </text>

      <line x1="696" y1="174" x2="696" y2="194" stroke="var(--ok)" strokeWidth="1.8" />

      <rect x="582" y="194" width="228" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="696" y="214" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        KVM + Rust VMM (~50k LoC)
      </text>
      <text x="696" y="231" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        VirtIO net/block only (no BIOS/PCI)
      </text>
      <text x="696" y="248" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        &lt;125 ms boot · &lt;5 MiB overhead
      </text>

      <rect x="582" y="278" width="228" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="696" y="300" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--text-secondary)">
        Host KVM + Hardware VT-x / AMD-V
      </text>
    </svg>
  );
}

export const k8sRbacPodSecurityAndMicroVmsTopic: Topic = {
  id: 'k8s-rbac-pod-security-and-microvms',
  number: '8.3',
  title: 'Kubernetes RBAC, Pod Security & MicroVM Sandboxing',
  summary:
    'Identify Kubernetes RBAC escalation traps (pod create/exec, secret read, wildcards, escalate/bind/impersonate), enforce Pod Security Standards (Privileged vs. Baseline vs. Restricted), compare gVisor and Firecracker microVM TCBs, and verify AWS Nitro Enclave PCR attestation.',
  status: 'ready',
  sections: [
    {
      id: 'k8s-rbac-pss-and-microvms',
      number: '8.3.1',
      title: 'Kubernetes RBAC, Pod Security Standards, MicroVMs & Interactive Lab',
      depth: 'sota',
      summary:
        'Secure the Kubernetes API plane and multi-tenant compute nodes—then test Cloud IAM evaluation and Pod breakout vs. Firecracker containment in the interactive simulator.',
      prerequisites: ['8.1.1', '8.2.1'],
      terms: [
        'Kubernetes RBAC',
        'BoundServiceAccountToken',
        'Pod Security Standards (PSS)',
        'Pod Security Admission (PSA)',
        'NetworkPolicy',
        'Firecracker MicroVM',
        'gVisor Sentry',
        'AWS Nitro Enclaves',
        'Platform Configuration Register (PCR)',
      ],
      slides: [
        {
          id: 'k8s-rbac-traps-and-tokens',
          title: 'Kubernetes RBAC Escalation Traps & Projected Workload Tokens',
          subtitle: 'Why pod create/exec, secret reads, wildcards, and escalate/bind/impersonate break isolation',
          tag: 'Mechanism · K8s API Plane',
          fragments: 1,
          takeaway:
            'Guard Kubernetes RBAC verbs (pods create/exec, secrets read, wildcards, escalate, bind, impersonate) and replace static Secret tokens with short-lived BoundServiceAccountTokens.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div
                    style={{
                      padding: '0.42rem 0.62rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      fontSize: '0.73rem',
                      lineHeight: 1.42,
                    }}
                  >
                    <strong>Plain-English K8s RBAC:</strong> A <em>ServiceAccount</em> is a Pod&apos;s identity. A{' '}
                    <em>Role</em> lists allowed API verbs inside one namespace (<em>ClusterRole</em> = cluster-wide); a{' '}
                    <em>RoleBinding</em> attaches that Role to an identity inside one namespace (
                    <em>ClusterRoleBinding</em> = every namespace). Cluster state &amp; secrets live in <em>etcd</em>.
                  </div>

                  <StateTrace
                    title="Kubernetes (K8s) Role-Based Access Control (RBAC) Traps & Token Hardening"
                    columns={['Control Plane Surface', 'Dangerous Misconfiguration', 'Hardened Production Pattern']}
                    steps={[
                      {
                        label: '1. Pod Create & pods/exec',
                        summary:
                          'Allowing pods create lets an attacker launch a Pod mounting a privileged ServiceAccount or hostPath. Allowing pods/exec lets them run a shell inside any existing Pod and steal its mounted token/env.',
                        status: 'fault',
                        state: {
                          'RBAC Rule': 'verbs: ["create"], resources: ["pods", "pods/exec"]',
                          'Blast Radius': 'Spawns Pod as admin SA or hijacks live prod Pods',
                          'Hardening': 'Enforce PSS Restricted + restrict pods/exec to break-glass',
                        },
                      },
                      {
                        label: '2. Secret Reads & Wildcards',
                        summary:
                          'Granting get/list/watch on secrets exposes full base64-encoded DB keys (list returns entire payloads, not just names!). Using wildcard "*" silently grants access to sensitive future APIs and subresources.',
                        status: 'fault',
                        state: {
                          'RBAC Rule': 'verbs: ["*"], resources: ["secrets", "*"]',
                          'Blast Radius': 'Dumps every credential in etcd for the namespace/cluster',
                          'Hardening': 'List explicit verbs + resourceNames; never use "*" in prod',
                        },
                      },
                      {
                        label: '3. escalate / bind / impersonate',
                        summary:
                          'Normally K8s blocks creating a Role/Binding with rights you lack—UNLESS you hold escalate (roles), bind (rolebindings), or impersonate (users/groups/serviceaccounts).',
                        status: 'fault',
                        state: {
                          'RBAC Rule': 'verbs: ["escalate", "bind", "impersonate"]',
                          'Blast Radius': 'Grants self cluster-admin or acts as system:masters',
                          'Hardening': 'Reserve strictly for audited cluster-admin break-glass roles',
                        },
                      },
                      {
                        label: '4. BoundServiceAccountToken',
                        summary:
                          'Legacy K8s stored non-expiring JSON Web Tokens (JWTs) inside Secret objects. Modern K8s (1.22+) mounts projected BoundServiceAccountTokens signed for a specific audience and lifetime.',
                        status: 'ok',
                        state: {
                          'RBAC Rule': 'audiences: ["https://sts.amazonaws.com"], exp: 3600s',
                          'Blast Radius': 'Audience-bound, Pod-bound, auto-revoked when Pod deletes',
                          'Hardening': 'Set automountServiceAccountToken: false unless Pod needs API/OIDC',
                        },
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Projected OIDC Tokens Eliminate Static Cloud Keys in Pods">
                  By mounting a short-lived, audience-scoped <strong>BoundServiceAccountToken</strong> signed by the
                  cluster&apos;s <strong>OpenID Connect (OIDC)</strong> issuer, Pods exchange that JWT directly with AWS{' '}
                  <code>sts:AssumeRoleWithWebIdentity</code> (or GCP Workload Identity) without storing a single static
                  cloud secret in Kubernetes <code>etcd</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Kubernetes <strong>RBAC</strong> works just like Cloud IAM, except it guards calls to{' '}
                <code>kube-apiserver</code> instead of S3 or EC2. Start with the gray definition box: a{' '}
                <code>Role</code> is scoped to one namespace, whereas a <code>ClusterRole</code> spans the whole cluster.
                Crucially, binding a <code>ClusterRole</code> with a <code>RoleBinding</code> confines those powers to{' '}
                <em>one namespace</em>, while a <code>ClusterRoleBinding</code> grants them <em>everywhere</em>.
              </p>
              <p>
                Step through the three red traps in the trace. First, <code>pods</code> create is just as dangerous as{' '}
                <code>iam:PassRole</code>: an attacker can ask Kubernetes to start a Pod referencing a stronger{' '}
                <code>ServiceAccount</code> or mounting host disks, while <code>pods/exec</code> lets them hop straight
                into a running Pod to steal its tokens. Second, <code>list</code> on <code>secrets</code> does not
                merely list names—it returns every secret&apos;s base64-encoded value in full! And wildcards (
                <code>*</code>) grant subresources like <code>pods/exec</code> and <code>pods/portforward</code> without
                naming them.
              </p>
              <p>
                Third, <code>escalate</code>, <code>bind</code>, and <code>impersonate</code> bypass Kubernetes&apos;s
                built-in anti-escalation checks. Finally, Step 4 shows the modern fix for Pod credentials: projected{' '}
                <code>BoundServiceAccountToken</code> JWTs expire automatically and are tied to the Pod&apos;s lifecycle
                and intended OIDC audience, eliminating long-lived cloud keys from <code>etcd</code>.
              </p>
            </>
          ),
        },
        {
          id: 'pod-security-standards-and-netpol',
          title: 'Pod Security Standards (Privileged, Baseline, Restricted) & NetworkPolicy',
          subtitle: 'Built-in admission control plus default-deny L3/L4 egress rules blocking IMDS',
          tag: 'Mechanism · Admission Control',
          fragments: 1,
          takeaway:
            'Compare Privileged, Baseline, and Restricted Pod Security Standards—enforce Restricted plus default-deny NetworkPolicies blocking cloud Instance Metadata (169.254.169.254).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                      gap: '0.45rem',
                    }}
                  >
                    {[
                      {
                        title: 'Privileged (Unrestricted)',
                        tone: 'var(--danger)',
                        bg: 'var(--danger-soft)',
                        bd: 'var(--danger-border)',
                        points: [
                          'Allows privileged: true & hostPID',
                          'Allows hostPath (/var/run/docker.sock)',
                          'Allows root UID 0 & any capability',
                          'Use: system CNI/CSI daemons only',
                        ],
                      },
                      {
                        title: 'Baseline (Minimally Restrictive)',
                        tone: 'var(--warn)',
                        bg: 'var(--warn-soft)',
                        bd: 'var(--warn-border)',
                        points: [
                          'Blocks privileged, hostPID, hostIPC',
                          'Blocks hostPath volume mounts',
                          'Allows small safe cap list (no SYS_ADMIN)',
                          'Still allows root UID & Unconfined seccomp',
                        ],
                      },
                      {
                        title: 'Restricted (Hardened Target)',
                        tone: 'var(--ok)',
                        bg: 'var(--ok-soft)',
                        bd: 'var(--ok-border)',
                        points: [
                          'Everything in Baseline, PLUS:',
                          'runAsNonRoot: true & allowPrivEsc: false',
                          'capabilities.drop: ["ALL"] (NET_BIND only)',
                          'seccomp: RuntimeDefault or Localhost',
                        ],
                      },
                    ].map((p) => (
                      <div
                        key={p.title}
                        style={{
                          minWidth: 0,
                          padding: '0.48rem 0.6rem',
                          borderRadius: 'var(--radius-sm)',
                          background: p.bg,
                          border: `1px solid ${p.bd}`,
                          fontSize: '0.72rem',
                          lineHeight: 1.4,
                        }}
                      >
                        <div style={{ fontWeight: 700, color: p.tone, marginBottom: 4 }}>{p.title}</div>
                        <ul style={{ margin: 0, paddingLeft: '1.05rem', color: 'var(--text-secondary)' }}>
                          {p.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <StateTrace
                    title="NetworkPolicy (L3/L4 Pod Firewall) & Cloud Metadata (IMDS) Protection"
                    columns={['Traffic Rule', 'Without NetworkPolicy', 'Default-Deny NetworkPolicy']}
                    steps={[
                      {
                        label: '1. Pod-to-Pod Lateral Movement',
                        summary:
                          'By default in Kubernetes, every Pod can talk to every other Pod across every namespace (flat network). NetworkPolicy restricts ingress/egress by Pod labels and CIDR blocks.',
                        status: 'fault',
                        state: {
                          'Default Behavior': 'Compromised frontend Pod reaches payments DB directly',
                          'With NetworkPolicy': 'Default-deny; only explicit app=api -> app=db allowed',
                          'Enforcement Layer': 'CNI plugin (e.g., Cilium / Calico)',
                        },
                      },
                      {
                        label: '2. Blocking IMDS (169.254.169.254)',
                        summary:
                          'Cloud VMs expose an Instance Metadata Service (IMDS) at 169.254.169.254 that hands out the node’s IAM role keys. A Server-Side Request Forgery (SSRF) bug tricks a web app into fetching that internal URL.',
                        status: 'ok',
                        state: {
                          'Default Behavior': 'SSRF fetches http://169.254.169.254 -> steals node IAM keys!',
                          'With NetworkPolicy': 'Egress CIDR except: ["169.254.169.254/32"] blocks Pods',
                          'Extra Defense': 'Require IMDSv2 (session token + hop limit = 1)',
                        },
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="PSA Enforce vs. Audit/Warn Rollout">
                  Namespace labels (<code>pod-security.kubernetes.io/enforce: restricted</code>) enforce Pod Security
                  Standards (PSS) natively inside the API server. Before flipping <code>enforce</code> on legacy
                  namespaces, turn on <code>audit</code> and <code>warn</code> modes to catch missing{' '}
                  <code>seccompProfile</code> or <code>runAsNonRoot</code> fields without breaking deploys.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three colored cards across the top as a safety ladder. <strong>Privileged</strong> has no
                guardrails at all and exists only for cluster infrastructure agents that genuinely need host access.{' '}
                <strong>Baseline</strong> shuts the door on known host-escape flags (<code>privileged</code>,{' '}
                <code>hostPID</code>, <code>hostPath</code>, and <code>CAP_SYS_ADMIN</code>), making it a realistic
                floor for legacy workloads. <strong>Restricted</strong> adds modern defense-in-depth: containers must
                run as non-root, disable privilege escalation (<code>NoNewPrivs</code>), drop all capabilities, and turn
                on <code>seccomp-bpf</code>.
              </p>
              <p>
                Remember that Pod Security Admission only checks a Pod&apos;s configuration at creation time—it does not
                filter network packets. That is where <strong>NetworkPolicy</strong> steps in: enforced by the Container
                Network Interface (CNI) plugin (such as Cilium or Calico), it acts as an L3/L4 firewall selecting Pods by
                label.
              </p>
              <p>
                Step 2 of the trace shows the #1 cloud-specific egress rule to add everywhere: block{' '}
                <code>169.254.169.254/32</code> (the cloud Instance Metadata Service, or IMDS). Without that rule (and
                IMDSv2 hop limits), a Server-Side Request Forgery (SSRF) bug—where an attacker convinces your app to
                fetch an internal URL of their choosing—can silently steal the underlying worker node&apos;s IAM
                credentials.
              </p>
            </>
          ),
          references: [
            {
              label: 'Kubernetes Documentation: Pod Security Standards (Privileged, Baseline, Restricted)',
              venue: 'The Linux Foundation / CNCF',
              year: 2024,
            },
          ],
        },
        {
          id: 'tcb-surface-comparison-chart',
          title: 'Trusted Computing Base (TCB) Surface: Containers vs. gVisor vs. Firecracker',
          subtitle: 'Comparing exposed Source Lines of Code (SLOC) and Kernel-based Virtual Machine (KVM) tradeoffs on log scale',
          tag: 'Internals · TCB Metrics',
          fragments: 1,
          takeaway:
            'Firecracker shrinks the Virtual Machine Monitor (VMM) TCB by ~96% vs. QEMU (~50k SLOC in Rust vs. ~1.4M SLOC in C) while booting in <125 ms with <5 MiB overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div
                    style={{
                      padding: '0.4rem 0.62rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      fontSize: '0.73rem',
                      lineHeight: 1.4,
                    }}
                  >
                    <strong>Plain-English Terms:</strong> <em>TCB (Trusted Computing Base)</em> is all host code that
                    must be bug-free to keep tenants separated. <em>SLOC</em> = Source Lines of Code. <em>KVM</em> is
                    Linux&apos;s hardware-virtualization driver; a <em>VMM</em> (Virtual Machine Monitor) emulates
                    minimal virtual devices around a guest VM.
                  </div>

                  <MetricChart
                    title="Order-of-Magnitude Host TCB Code Surface Exposed Across Isolation Models (SLOC)"
                    defaultScale="log"
                    allowScaleToggle={true}
                    footnote="Approximate Source Lines of Code (SLOC) in the host-side Trusted Computing Base (TCB). Firecracker VMM figures (~50k SLOC Rust, <125 ms boot, <5 MiB overhead) per Agache et al., USENIX NSDI 2020."
                    items={[
                      {
                        label: 'Standard OCI Container (runc)',
                        sublabel: 'Exposes shared host Linux kernel (~300+ syscalls)',
                        value: 29000000,
                        displayValue: '~28–30M SLOC (C)',
                        tone: 'danger',
                      },
                      {
                        label: 'Legacy Hypervisor VMM (QEMU)',
                        sublabel: 'Broad C device emulation (PCI, BIOS, USB)',
                        value: 1400000,
                        displayValue: '~1.4M SLOC (C)',
                        tone: 'warn',
                      },
                      {
                        label: 'gVisor User-Space Kernel (Sentry)',
                        sublabel: 'Memory-safe Go syscall layer (~68 host syscalls)',
                        value: 250000,
                        displayValue: '~250k SLOC (Go)',
                        tone: 'accent',
                      },
                      {
                        label: 'Firecracker MicroVM VMM',
                        sublabel: 'Minimal VirtIO Rust VMM + KVM VT-x/AMD-V',
                        value: 50000,
                        displayValue: '~50k SLOC (Rust)',
                        tone: 'ok',
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="TCB Gains vs. Density &amp; Compatibility Cliffs">
                  Firecracker strips legacy QEMU C emulation (~1.4M SLOC) down to ~50k SLOC of memory-safe Rust over
                  hardware-enforced <strong>Kernel-based Virtual Machine (KVM)</strong> virtualization (&lt;5 MiB per
                  microVM, &lt;125 ms boot). However, each microVM runs a separate guest kernel—losing host Linux
                  page-cache sharing across identical containers (higher aggregate RAM for dense fleets) and restricting
                  GPU/SR-IOV passthrough—while <strong>gVisor</strong> incurs <code>2–10x</code> overhead on
                  filesystem/<code>stat</code>-heavy workloads (e.g., <code>npm install</code>, databases) and omits{' '}
                  <code>io_uring</code>/FUSE/eBPF.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the chart on its default <strong>log scale</strong>—try toggling to linear scale to feel how huge
                the gap truly is. A smaller Trusted Computing Base (TCB) means far less host code an attacker can
                directly poke for memory-corruption bugs. Standard <code>runc</code> containers expose roughly 28–30
                million lines of C inside the host Linux kernel (all 300+ syscalls, filesystems, networking stacks, and
                drivers).
              </p>
              <p>
                Legacy QEMU shrinks that exposure by adding a VM boundary, yet still emulates ~1.4 million lines of C
                for floppy drives, PCI buses, USB controllers, and BIOS code that cloud apps never need.{' '}
                <strong>gVisor</strong> intercepts syscalls in ~250k lines of memory-safe Go (reducing direct host
                syscalls to ~68), while <strong>Firecracker</strong> replaces QEMU with ~50k lines of memory-safe Rust
                exposing only bare-minimum VirtIO network and block devices—a ~96% reduction vs. QEMU!
              </p>
              <p>
                Keep two engineering caveats in mind: first, Firecracker still relies on the host CPU hardware and KVM
                driver, so transient-execution CPU attacks (like Spectre/Meltdown) require microcode patches and careful
                CPU scheduling. Second, every microVM pays RAM for its own guest kernel without sharing host page cache,
                and gVisor slows down metadata-heavy filesystem workloads by 2–10x.
              </p>
            </>
          ),
        },
        {
          id: 'microvm-sandboxing-and-nitro',
          title: 'MicroVMs & User-Space Kernels: gVisor, Firecracker & Nitro Enclaves',
          subtitle: 'Removing the shared host kernel with gVisor Sentry or Kernel-based Virtual Machine (KVM) microVMs',
          tag: 'SOTA · Sandbox Isolation',
          fragments: 1,
          takeaway:
            'When workloads run untrusted code, replace shared-kernel runc with gVisor’s Go Sentry or Firecracker KVM microVMs—and use Nitro Enclave PCR attestation for confidential compute.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <ContainerVsMicroVmSvg />
              </Fragment>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.5rem',
                    }}
                  >
                    <div
                      style={{
                        minWidth: 0,
                        padding: '0.45rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--ok-soft)',
                        border: '1px solid var(--ok-border)',
                        fontSize: '0.73rem',
                        lineHeight: 1.4,
                      }}
                    >
                      <strong style={{ color: 'var(--ok)' }}>Nitro Attestation Pass (Exact Binary):</strong>
                      <div className="mono" style={{ fontSize: '0.69rem', marginTop: 3, color: 'var(--text)' }}>
                        Enclave sends signed PCR0/PCR1/PCR2 over vsock -&gt; KMS verifies PCR2 == expected hash -&gt;
                        releases plaintext key.
                      </div>
                    </div>
                    <div
                      style={{
                        minWidth: 0,
                        padding: '0.45rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--danger-soft)',
                        border: '1px solid var(--danger-border)',
                        fontSize: '0.73rem',
                        lineHeight: 1.4,
                      }}
                    >
                      <strong style={{ color: 'var(--danger)' }}>Nitro Attestation Fail (Tampered Build):</strong>
                      <div className="mono" style={{ fontSize: '0.69rem', marginTop: 3, color: 'var(--text)' }}>
                        Host root modifies 1 byte of app -&gt; PCR2 hash changes -&gt; KMS DENIES decryption key even for
                        an admin!
                      </div>
                    </div>
                  </div>

                  <Callout kind="research" title="AWS Nitro Enclaves &amp; Cryptographic PCR Attestation">
                    <strong>AWS Nitro Enclaves</strong> carve isolated CPU and memory from an EC2 instance into a
                    hardware-isolated Trusted Execution Environment (TEE) with <strong>zero</strong> persistent storage,
                    interactive shell, or external network (only a local <code>vsock</code> channel to the parent host).
                    The Nitro Hypervisor hashes the enclave image (<code>PCR0</code>), kernel/boot (<code>PCR1</code>),
                    and application (<code>PCR2</code>) into signed{' '}
                    <strong>Platform Configuration Registers (PCRs)</strong>, letting AWS{' '}
                    <strong>Key Management Service (KMS)</strong> release plaintext keys <em>only</em> to the exact
                    attested binary.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three columns in the architecture diagram from left to right. In <strong>Column 1 (runc)</strong>,
                the container calls ~300+ Linux syscalls directly into the shared host kernel—fast and simple, but one
                kernel 0-day compromises every tenant on the node.
              </p>
              <p>
                In <strong>Column 2 (gVisor)</strong>, Google&apos;s user-space kernel (<strong>Sentry</strong>, written
                in Go) intercepts and reimplements ~250 Linux syscalls before they ever touch the host, while a separate{' '}
                <strong>Gofer</strong> proxy mediates file access so the app never touches raw host paths. Only ~68
                heavily filtered host syscalls reach ring 0. Because gVisor runs entirely in user space, it works even on
                nested VMs without hardware virtualization, powering Cloud Run and GKE Sandbox.
              </p>
              <p>
                In <strong>Column 3 (Firecracker / Kata)</strong>, each Pod gets its own disposable guest Linux kernel
                inside a hardware-enforced KVM microVM managed by a tiny ~50k-line Rust VMM. Even if a brand-new kernel
                exploit hits the guest, it stays trapped inside one tenant. Finally, look at the bottom two attestation
                cards: <strong>AWS Nitro Enclaves</strong> take isolation one step further—protecting secrets{' '}
                <em>even from the parent EC2 host&apos;s own root operator</em>. The hypervisor signs cryptographic
                measurements (<code>PCR0</code> image, <code>PCR1</code> kernel, <code>PCR2</code> app), and AWS KMS
                refuses to release decryption keys unless the running binary&apos;s hash matches byte for byte.
              </p>
            </>
          ),
          references: [
            {
              label: 'Firecracker: Lightweight Virtualization for Serverless Applications',
              authors: 'Alexandru Agache, Marc Brooker, Alexandra Iordache, Anthony Liguori, Rolf Neugebauer, Phil Piwonka, Diana-Maria Popa',
              venue: 'USENIX Symposium on Networked Systems Design and Implementation (NSDI)',
              year: 2020,
            },
          ],
        },
        {
          id: 'lab-cloud-iam-and-pod-escape',
          title: 'Interactive Lab: Cloud IAM Algebra & Kubernetes Pod Escape Simulator',
          subtitle: 'Predict → Observe → Explain across SCP/Boundary/PassRole and docker.sock vs. Firecracker',
          tag: 'Interactive Lab · POE Simulator',
          takeaway:
            'Effective cloud access is the strict intersection of IAM guardrails, while multi-tenant compute isolation requires PSS Restricted plus microVM or user-space kernel boundaries.',
          visual: <CloudIamAndPodEscapeLab />,
          notes: (
            <>
              <p>
                Work through all five presets in order, using the <strong>Predict → Observe → Explain</strong> habit on
                every single one: read the Step 0 setup, click your prediction <em>before</em> advancing, and then step
                through Next to watch each gate fire.
              </p>
              <p>
                Start with <strong>Preset 1 (Boundary &amp; SCP)</strong>: notice how <code>AdministratorAccess</code>{' '}
                (<code>*:*</code>) is silently vetoed because neither the Org SCP nor the Permissions Boundary permits{' '}
                <code>iam:CreateUser</code>. In <strong>Preset 2 (Explicit Deny)</strong>, watch Gate 1 short-circuit
                immediately even when every other layer allows <code>iam:PassRole</code>. In{' '}
                <strong>Preset 3 (PassRole Escape)</strong>, remove the boundary and see how{' '}
                <code>iam:PassRole(*)</code> + <code>lambda:CreateFunction</code> escalates a low-privilege developer
                straight to AdminRole STS keys.
              </p>
              <p>
                Then switch to the Kubernetes half of the simulator. In <strong>Preset 4 (docker.sock Escape)</strong>,
                observe why a hardened Pod (<code>drop: ALL</code>, <code>privileged: false</code>, seccomp enabled)
                still yields full node root the instant it talks to the mounted host Docker socket. Finally, in{' '}
                <strong>Preset 5 (Restricted + Firecracker)</strong>, verify how pairing PSS Restricted with a dedicated
                guest kernel over KVM traps even a brand-new kernel 0-day inside one disposable microVM.
              </p>
            </>
          ),
        },
        {
          id: 'check-k8s-and-microvm-isolation',
          title: 'Diagnostic Check: Kubernetes RBAC, PSS & MicroVM Sandboxing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.3',
          takeaway:
            'Standard containers share the host Linux kernel; isolating untrusted multi-tenant code against kernel 0-days requires gVisor Sentry or KVM microVMs such as Firecracker.',
          visual: (
            <CheckQuestion
              scenario="A multi-tenant AI sandbox executes arbitrary user-submitted Python and C binaries inside standard Kubernetes runc containers configured with PSS Restricted (runAsNonRoot: true, allowPrivilegeEscalation: false, capabilities.drop: [ALL], RuntimeDefault seccomp). A newly disclosed Linux kernel vulnerability inside an allowed syscall compromises the host worker node."
              prompt="Which architectural upgrade removes the shared host Linux kernel from untrusted workloads’ direct syscall TCB while preserving fast serverless startup?"
              options={[
                {
                  id: 'a',
                  label: 'Replace BoundServiceAccountToken with static Kubernetes Secret tokens mounted as read-only files',
                  detail: 'Disabling projected OIDC tokens blocks container processes from invoking host kernel syscalls.',
                },
                {
                  id: 'b',
                  label: 'Add CAP_SYS_ADMIN inside a NetworkPolicy to isolate pod egress away from the host kernel',
                  detail: 'NetworkPolicies filter Linux kernel syscall tables before user processes enter ring 0.',
                },
                {
                  id: 'c',
                  label: 'Run workloads inside Firecracker KVM microVMs or gVisor Sentry via a Kubernetes RuntimeClass',
                  detail: 'Per-Pod guest kernels over KVM or user-space syscall interception isolate host kernel memory.',
                },
                {
                  id: 'd',
                  label: 'Switch Pod Security Admission from Restricted to Baseline so AppArmor labels remain permissive',
                  detail: 'Baseline admission strips user namespaces so processes cannot allocate kernel slab objects.',
                },
              ]}
              correctId="c"
              explanation="PSS Restricted already enforces non-root UIDs, dropped capabilities, and RuntimeDefault seccomp—yet standard runc containers still execute allowed syscalls directly against the shared host Linux kernel. Running the Pods under a sandboxed RuntimeClass such as Kata/Firecracker (dedicated guest kernel inside a KVM hardware microVM) or gVisor (user-space Go Sentry syscall kernel) prevents a Linux kernel 0-day from compromising the host node."
            />
          ),
          notes: (
            <>
              <p>
                Notice why each distractor confuses layers from earlier in the chapter. <strong>Option A</strong> moves
                backwards on API security (static Secret tokens never expire) and does nothing to block kernel syscalls.{' '}
                <strong>Option B</strong> mixes two unrelated controls: <code>NetworkPolicy</code> filters L3/L4 network
                packets (not syscalls), and adding <code>CAP_SYS_ADMIN</code> drastically <em>weakens</em> isolation.{' '}
                <strong>Option D</strong> also weakens security by relaxing admission from Restricted down to Baseline.
              </p>
              <p>
                <strong>Option C</strong> solves the actual root cause: because PSS Restricted still runs on the shared
                host Linux kernel under <code>runc</code>, you must add a sandboxed <code>RuntimeClass</code>—either{' '}
                <strong>Firecracker/Kata</strong> (per-Pod guest kernel over KVM hardware isolation) or{' '}
                <strong>gVisor</strong> (memory-safe Go user-space syscall interception)—while keeping PSS Restricted,
                NetworkPolicy, and short-lived <code>BoundServiceAccountToken</code>s on underneath for true
                defense-in-depth.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
