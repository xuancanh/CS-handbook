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

      <line x1="144" y1="112" x2="144" y2="140" stroke="var(--danger)" strokeWidth="2" />
      <text x="144" y="131" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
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

      <line x1="420" y1="190" x2="420" y2="212" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="420" y="205" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~68 host syscalls (strict seccomp)
      </text>

      <rect x="306" y="214" width="228" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="236" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Host Linux Kernel (Minimal Surface)
      </text>
      <text x="420" y="253" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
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

      <line x1="696" y1="174" x2="696" y2="192" stroke="var(--ok)" strokeWidth="1.8" />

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
  number: '6.3',
  title: 'Kubernetes RBAC, Pod Security & MicroVM Sandboxing',
  summary:
    'Identify Kubernetes RBAC escalation traps (escalate, bind, impersonate, secrets, pods/exec), enforce Pod Security Standards (Restricted), compare gVisor and Firecracker microVM TCBs, and verify AWS Nitro Enclave PCR attestation.',
  status: 'ready',
  sections: [
    {
      id: 'k8s-rbac-pss-and-microvms',
      number: '6.3.1',
      title: 'Kubernetes RBAC, Pod Security Standards, MicroVMs & Interactive Lab',
      depth: 'sota',
      summary:
        'Secure the Kubernetes API plane and multi-tenant compute nodes—then test Cloud IAM evaluation and Pod breakout vs. Firecracker containment in the interactive simulator.',
      prerequisites: ['6.1.1', '6.2.1'],
      terms: [
        'Kubernetes RBAC',
        'BoundServiceAccountToken',
        'Pod Security Standards (PSS)',
        'Pod Security Admission (PSA)',
        'Firecracker MicroVM',
        'gVisor Sentry',
        'AWS Nitro Enclaves',
        'Platform Configuration Register (PCR)',
      ],
      slides: [
        {
          id: 'k8s-rbac-traps-and-tokens',
          title: 'Kubernetes RBAC Escalation Traps & Projected Workload Tokens',
          subtitle: 'Why secrets, pods/exec, escalate, bind, and impersonate collapse namespace isolation',
          tag: 'Mechanism · K8s API Plane',
          fragments: 1,
          takeaway:
            'Guard Kubernetes RBAC verbs (escalate, bind, impersonate, pods/exec, secrets read) and replace static Secret tokens with short-lived BoundServiceAccountTokens.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Kubernetes (K8s) Role-Based Access Control (RBAC) Traps & Token Hardening"
                  columns={['Control Plane Surface', 'Dangerous Misconfiguration', 'Hardened Production Pattern']}
                  steps={[
                    {
                      label: '1. Secrets & pods/exec',
                      summary:
                        'Granting get/list/watch on secrets exposes every credential in the namespace (and list returns full secret payloads!). Granting pods/exec lets an attacker run commands inside any Pod and steal its identity.',
                      status: 'fault',
                      state: {
                        'RBAC Rule': 'verbs: ["get","list"], resources: ["secrets","pods/exec"]',
                        'Blast Radius': 'Reads all namespace DB keys + executes into privileged Pods',
                        'Hardening': 'Scope resourceNames on secrets; block pods/exec in prod',
                      },
                    },
                    {
                      label: '2. escalate / bind / impersonate',
                      summary:
                        'Normally K8s blocks creating a Role/Binding with rights you lack—UNLESS you hold escalate (roles), bind (rolebindings), or impersonate (users/groups/serviceaccounts).',
                      status: 'fault',
                      state: {
                        'RBAC Rule': 'verbs: ["escalate","bind","impersonate"]',
                        'Blast Radius': 'Grants self cluster-admin or impersonates system:masters',
                        'Hardening': 'Reserve strictly for cluster-admin break-glass roles',
                      },
                    },
                    {
                      label: '3. BoundServiceAccountToken',
                      summary:
                        'Legacy K8s stored non-expiring JSON Web Tokens (JWTs) in Secret objects. Modern K8s (1.22+) mounts projected BoundServiceAccountTokens via TokenRequest.',
                      status: 'ok',
                      state: {
                        'RBAC Rule': 'audiences: ["https://sts.amazonaws.com"], exp: 3600s',
                        'Blast Radius': 'Audience-bound, Pod-bound, auto-revoked when Pod deletes',
                        'Hardening': 'Set automountServiceAccountToken: false unless Pod calls K8s/OIDC',
                      },
                    },
                  ]}
                />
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
                Two subtle Kubernetes RBAC details often surprise engineers: (1) <code>ClusterRoleBinding</code> grants a{' '}
                <code>ClusterRole</code> across <em>all namespaces</em>, whereas <code>RoleBinding</code> referencing a
                shared <code>ClusterRole</code> confines those permissions to a <em>single namespace</em>; and (2)
                Kubernetes&apos;s <code>list</code> verb on <code>secrets</code> returns the full base64-encoded secret
                values in the list response—not just names!
              </p>
            </>
          ),
        },
        {
          id: 'pod-security-standards-and-netpol',
          title: 'Pod Security Standards (Baseline vs. Restricted) & NetworkPolicy',
          subtitle: 'Replacing deprecated PodSecurityPolicy with built-in Pod Security Admission (PSA) profiles',
          tag: 'Mechanism · Admission Control',
          fragments: 1,
          takeaway:
            'Enforce Pod Security Standards (Restricted) at namespace admission plus default-deny NetworkPolicies blocking cloud Instance Metadata (169.254.169.254).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Kubernetes Pod Security Admission (PSA): Baseline vs. Restricted Enforcement"
                  columns={['PodSpec Control', 'PSS Baseline Profile', 'PSS Restricted Profile (Recommended)']}
                  steps={[
                    {
                      label: '1. Host Escape Surfaces',
                      summary:
                        'Both Baseline and Restricted block known host-escape flags so workloads cannot touch host devices, host PID trees, or docker.sock.',
                      status: 'normal',
                      state: {
                        'privileged / hostPID / hostIPC': 'FORBIDDEN (rejected at admission)',
                        'hostPath Volumes': 'FORBIDDEN (blocks /var/run/docker.sock)',
                        'capabilities.add': 'Small safe list only (no CAP_SYS_ADMIN)',
                      },
                    },
                    {
                      label: '2. Least-Privilege Execution',
                      summary:
                        'Restricted closes residual root-inside-container and setuid escalation vectors by forcing non-root UIDs, dropping ALL capabilities, and locking NoNewPrivs.',
                      status: 'ok',
                      state: {
                        'runAsNonRoot / allowPrivEsc': 'MUST be runAsNonRoot: true & allowPrivilegeEscalation: false',
                        'capabilities.drop': 'MUST drop ["ALL"] (may add back ONLY NET_BIND_SERVICE)',
                        'seccompProfile.type': 'MUST be RuntimeDefault or Localhost (no Unconfined)',
                      },
                    },
                    {
                      label: '3. NetworkPolicy & IMDS Block',
                      summary:
                        'Pod Security Admission does not isolate L3/L4 traffic. Pair it with Container Network Interface (CNI) NetworkPolicies (e.g., Cilium/Calico) enforcing default-deny egress.',
                      status: 'ok',
                      state: {
                        'Default Pod Egress': 'Blocked unless explicitly allowlisted',
                        '169.254.169.254 (IMDS)': 'Blocked from workload Pods (prevents node-role SSRF theft)',
                        'kube-apiserver / DNS': 'Allowlisted narrowly per namespace/label',
                      },
                    },
                  ]}
                />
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
                Notice how <strong>NetworkPolicy</strong> bridges Chapter 5 (SSRF against the Cloud Instance Metadata
                Service at <code>169.254.169.254</code>) and Chapter 6: if a Pod does not block egress to{' '}
                <code>169.254.169.254/32</code> (and the cloud node still permits Instance Metadata Service v1 or
                unbounded hop limits), a Server-Side Request Forgery (SSRF) bug inside any web container can steal the
                worker node&apos;s IAM role credentials!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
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
                Notice that Firecracker still trusts the host CPU microarchitecture and the small KVM kernel subsystem—it
                does not eliminate Spectre/Meltdown-style transient-execution side channels by itself (mitigated separately
                with core scheduling, SMT disablement, and microcode patches). Even so, removing ~28–30M SLOC of general
                Linux syscalls (<code>io_uring</code>, <code>netfilter</code>, <code>eBPF</code>, filesystems) from the
                direct unprivileged attack surface drastically shrinks multi-tenant blast radius.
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
            'When workloads run untrusted code, replace shared-kernel runc with gVisor’s Go Sentry or Firecracker KVM (Kernel-based Virtual Machine) microVMs—and use Nitro Enclave PCR attestation for confidential compute.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <ContainerVsMicroVmSvg />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="research" title="AWS Nitro Enclaves &amp; Cryptographic PCR Attestation">
                  <strong>AWS Nitro Enclaves</strong> carve isolated CPU and memory from an EC2 instance into a
                  hardware-isolated Trusted Execution Environment (TEE) with <strong>zero</strong> persistent storage,
                  interactive shell, or external network (only a local <code>vsock</code> channel to the parent host). The
                  Nitro Hypervisor hashes the enclave image (<code>PCR0</code>), kernel/boot (<code>PCR1</code>), and
                  application (<code>PCR2</code>) into signed <strong>Platform Configuration Registers (PCRs)</strong>,
                  letting AWS <strong>Key Management Service (KMS)</strong> release plaintext keys <em>only</em> to the
                  exact attested binary.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Kata Containers</strong> integrates hardware virtualization (using QEMU, Cloud Hypervisor, or{' '}
                <strong>Firecracker</strong>) behind the standard Kubernetes Container Runtime Interface (CRI) via a{' '}
                <code>RuntimeClass</code>, so multi-tenant Pods get per-Pod KVM kernels without rewriting Kubernetes YAML
                manifests. Meanwhile, <strong>gVisor</strong> powers Google Cloud Run and GKE Sandbox by intercepting
                application syscalls inside a memory-safe Go user-space kernel (<strong>Sentry</strong>), trading
                <code>2–10x</code> filesystem/syscall overhead for zero hardware virtualization dependencies, whereas
                Firecracker preserves full Linux ABI compatibility at the cost of lost cross-tenant host page-cache
                sharing and limited GPU/SR-IOV passthrough.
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
                Step through all five presets starting from Step 0. Compare Preset 1 (where an Organization SCP and
                Permissions Boundary silently block <code>AdministratorAccess</code>) against Preset 3 (where an
                unbounded <code>iam:PassRole</code> escalates to admin), and Preset 4 (<code>docker.sock</code> escape)
                against Preset 5 (PSS Restricted + Firecracker containment).
              </p>
            </>
          ),
        },
        {
          id: 'check-k8s-and-microvm-isolation',
          title: 'Diagnostic Check: Kubernetes RBAC, PSS & MicroVM Sandboxing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.3',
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
                Real platforms pair <strong>both</strong> layers: keep <strong>PSS Restricted</strong> +{' '}
                <code>NetworkPolicy</code> + short-lived <code>BoundServiceAccountToken</code> for least privilege
                within the sandbox, and add <strong>Firecracker</strong> / <strong>Kata</strong> /{' '}
                <strong>gVisor</strong> whenever executing untrusted third-party or AI-generated code.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
