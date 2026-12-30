import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { MacIfcPolicyLab } from './labs/MacIfcPolicyLab';

const BPF_LSM_AND_LANDLOCK_RUST = `// 1. Linux BPF LSM hook (kernel C / libbpf): block raw secret reads by untrusted containers
// SEC("lsm/file_open")
// int BPF_PROG(restrict_secret_open, struct file *file) { ... }

// 2. Unprivileged Rust Landlock LSM sandbox (2024-2026 defense-in-depth, no CAP_SYS_ADMIN!)
use landlock::{
    ABI, Access, AccessFs, PathBeneath, PathFd, Ruleset, RulesetAttr, RulesetCreatedAttr,
};

pub fn confine_parser_process(work_dir: &str) -> Result<(), Box<dyn std::error::Error>> {
    let abi = ABI::V4;
    // Allow-list ONLY read/write inside work_dir; everything else on host is denied!
    let status = Ruleset::default()
        .handle_access(AccessFs::from_all(abi))?
        .create()?
        .add_rule(PathBeneath::new(PathFd::new(work_dir)?, AccessFs::from_read(abi)))?
        .restrict_self()?;

    // Even if this parser has an RCE bug later, open("/etc/shadow") fails with EACCES
    assert!(matches!(status.ruleset, landlock::RulesetStatus::FullyEnforced));
    Ok(())
}`;

const SELINUX_AUDIT_COMMANDS = `# 1. Inspect process domain & MCS categories (user:role:type:level)
ps -eZ | grep -E "httpd|container"
# system_u:system_r:container_t:s0:c100,c200  1842 ?  worker

# 2. Inspect file inode security context stored in xattr (security.selinux)
ls -Z /srv/tenant-a /srv/tenant-b
# system_u:object_r:container_file_t:s0:c100,c200 /srv/tenant-a
# system_u:object_r:container_file_t:s0:c300,c400 /srv/tenant-b

# 3. Audit recent SELinux AVC (Access Vector Cache) denials cleanly
ausearch -m avc,user_avc -ts recent
# type=AVC msg=audit(1735600000.12:419): avc: denied { read } for pid=1842
# comm="worker" name="secret.db" scontext=system_u:system_r:container_t:s0:c100,c200
# tcontext=system_u:object_r:container_file_t:s0:c300,c400 tclass=file permissive=0

# 4. NEVER blindly run: ausearch -m avc | audit2allow -M fix_all (widens policy!)
# Instead: fix mislabeled volume (:Z) or tighten a minimal targeted TE module.`;

export const selinuxAppArmorEbpfAndArchitectureTopic: Topic = {
  id: 'selinux-apparmor-ebpf-and-architecture',
  number: '4.3',
  title: 'Linux MAC (SELinux, AppArmor, BPF LSM), Rust/Wasm Sandboxes & Architecture Review',
  summary:
    'Compare SELinux Type Enforcement + MCS inode labels with AppArmor path confinement, inspect 2024–2026 BPF LSM, Landlock, and Wasm/Rust capability sandboxes, triage AVC denials, and run Security Architecture Reviews.',
  status: 'ready',
  sections: [
    {
      id: 'selinux-apparmor-ebpf-and-arch-review',
      number: '4.3.1',
      title: 'SELinux vs. AppArmor, Operational Pitfalls, 2024–2026 LSM/Wasm & Architecture Review',
      depth: 'sota',
      summary:
        'Connect formal MAC/IFC theory to kernel LSM hooks, production AVC triage, modern eBPF/Landlock/Wasm sandboxes, and Staff Security Architecture Reviews.',
      prerequisites: ['4.1.1', '4.2.1'],
      terms: [
        'Linux Security Modules (LSM)',
        'SELinux Type Enforcement (TE)',
        'Multi-Category Security (MCS)',
        'AppArmor',
        'BPF LSM',
        'Landlock LSM',
      ],
      slides: [
        {
          id: 'selinux-vs-apparmor-lsm',
          title: 'SELinux (TE + MLS/MCS Labels) vs. AppArmor (Path Confinement)',
          subtitle: 'Kernel Linux Security Module (LSM) hooks enforce MAC after DAC passes',
          tag: '4.3 · Internals · Linux MAC',
          fragments: 1,
          takeaway:
            'SELinux binds persistent security labels to kernel inodes (Type Enforcement + MCS isolation), whereas AppArmor confines processes using filesystem pathname patterns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Linux Kernel MAC Comparison: SELinux vs. AppArmor at the LSM Hook"
                  columns={['Dimension', 'SELinux (RHEL / Fedora / Android)', 'AppArmor (Ubuntu / Debian / SUSE)']}
                  steps={[
                    {
                      label: 'Policy Binding',
                      status: 'normal',
                      summary: 'Where the security label lives and how the kernel looks up the policy object.',
                      state: {
                        'Label Storage': 'SELinux: Inode xattr (security.selinux) | AppArmor: VFS dentry path string',
                        'Context Format': 'SELinux: user:role:type:s0:cA,cB | AppArmor: /usr/sbin/nginx { /var/www/** r, }',
                        'Hardlink / Rename': 'SELinux: Label travels with inode | AppArmor: Path check depends on resolved name',
                      },
                    },
                    {
                      label: 'Type Enforcement & MCS',
                      status: 'ok',
                      summary: 'How SELinux enforces least privilege and container multi-tenancy simultaneously.',
                      state: {
                        'Domain Transitions': 'SELinux: init_t -> httpd_t on exec | AppArmor: profile transition (Px / Cx)',
                        'Multi-Tenancy': 'SELinux: MCS pairs (s0:c100,c200 vs s0:c300,c400) | AppArmor: per-container profile',
                        'DAC Interaction': 'Both: LSM hooks run AFTER POSIX uid/chmod DAC passes (strictly additive deny)',
                      },
                    },
                    {
                      label: 'Operational Ergonomics',
                      status: 'normal',
                      summary: 'Day-2 engineering trade-offs between strict inode labeling and readable path profiles.',
                      state: {
                        'Learning Curve': 'SELinux: Steep (labeling/restorecon) | AppArmor: Fast (human-readable paths)',
                        'Container Runtime': 'SELinux: Automatic MCS isolation in Podman/CRI-O | AppArmor: docker-default profile',
                        'Failure Mode': 'SELinux: Stale label after mv vs cp | AppArmor: Mount/hardlink path aliasing',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Kernel LSM Hook Ordering: DAC First, MAC Second">
                  Inside the Linux VFS (<code>security_inode_permission</code> / <code>security_file_open</code>), the kernel evaluates standard POSIX DAC first. Only if DAC allows the syscall does it invoke stacked <strong>Linux Security Modules (LSMs)</strong>—such as SELinux, AppArmor, Landlock, and BPF LSM. Because LSMs are strictly restrictive, even <code>CAP_SYS_ADMIN</code> or <code>uid=0</code> fails with <code>-EACCES</code> if the MAC policy denies the transition.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Android uses SELinux in strict enforcing mode across every app UID and system daemon (`untrusted_app`, `mediaserver`, `hal_*`) specifically because media parsers and vendor blobs historically had memory-corruption bugs—confining each daemon by Type Enforcement contains RCE inside its narrow domain.
              </p>
              <p>
                Notice a classic operational distinction in SELinux: <code>cp</code> creates a new destination file inheriting the target directory&apos;s default context, whereas <code>mv</code> preserves the source file&apos;s existing inode <code>xattr</code> label! That single difference causes countless production outages when an engineer stages a TLS certificate in <code>/tmp</code> (<code>user_tmp_t</code>) and moves it into <code>/etc/nginx/</code> (<code>httpd_config_t</code> expected).
              </p>
            </>
          ),
        },
        {
          id: 'over-permissive-labels-and-audit2allow',
          title: 'Production Trap: Over-Permissive Labels & Blind audit2allow Rules',
          subtitle: 'How lazy policy tuning silently collapses MAC back into unisolated DAC',
          tag: '4.3 · Trade-Offs · Policy Anti-Patterns',
          fragments: 1,
          takeaway:
            'Running services in unconfined_t, labeling shared volumes :z carelessly, or piping every AVC denial into audit2allow destroys MAC isolation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Triage & Safe Remediation of SELinux AVC Denials"
                  filename="selinux_avc_triage.sh"
                  language="bash"
                  code={SELINUX_AUDIT_COMMANDS}
                  steps={[
                    {
                      title: 'Verify Process Domain & MCS Categories',
                      lines: [1, 2, 3, 4],
                      tag: 'ps -eZ',
                      explanation:
                        'If a critical daemon shows unconfined_t instead of container_t or httpd_t, Type Enforcement is effectively disabled for that binary—usually because it was launched manually rather than via its labeled systemd unit.',
                    },
                    {
                      title: 'Inspect Target Inode Labels (ls -Z)',
                      lines: [6, 7, 8, 9, 10],
                      tag: 'MCS Pair Check',
                      explanation:
                        'Both tenant volumes have type container_file_t, yet Tenant A carries s0:c100,c200 while Tenant B carries s0:c300,c400. Note: Docker/Podman :Z sets a private MCS label, whereas lowercase :z shares the label across all containers!',
                    },
                    {
                      title: 'Parse Raw Kernel AVC Denials (ausearch)',
                      lines: [12, 13, 14, 15, 16],
                      tag: 'AVC Forensics',
                      explanation:
                        'Read four fields first: requested permission ({ read }), scontext (source process), tcontext (target inode), and permissive=0 (enforced) vs. permissive=1 (logged only).',
                    },
                    {
                      title: 'Avoid the audit2allow -M Footgun',
                      lines: [18, 19],
                      tag: 'Production Rule',
                      explanation:
                        'Blindly running audit2allow turns a mislabeled file problem into a permanent allow rule granting container_t access to user_home_t or shadow_t. Fix the file context (semanage fcontext + restorecon) first!',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Three Common MAC Policy Collapse Traps">
                  1) Leaving production hosts in <strong>Permissive</strong> mode indefinitely (logs denials, stops zero attacks). 2) Overusing <code>unconfined_t</code> or AppArmor <code>complain</code> mode for third-party agents. 3) Reusing <code>:z</code> shared container volume labels across multi-tenant pods, erasing MCS category separation.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Always ask *why* an AVC denial happened before writing a policy rule. In 80%+ of cases, the policy is already right and either (a) a file was moved from <code>/tmp</code> with the wrong label (<code>restorecon -Rv</code> fixes it), or (b) an attacker or misconfigured script is genuinely probing outside its intended boundary.
              </p>
            </>
          ),
        },
        {
          id: 'sota-2024-2026-ebpf-landlock-wasm',
          title: '2024–2026 SOTA: BPF LSM, Rust Landlock & Wasm Capability Sandboxes',
          subtitle: 'Programmable kernel enforcement and unprivileged capability confinement without global root',
          tag: '4.3 · SOTA · BPF LSM, Landlock & Wasm',
          fragments: 1,
          takeaway:
            'Modern Linux stacks combine programmable BPF LSM hooks, unprivileged Landlock rulesets, and Wasm/WASI capability sandboxes to enforce fine-grained MAC and memory bounds inside applications.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Unprivileged Self-Confinement with Rust Landlock LSM & BPF LSM Context"
                  filename="landlock_sandbox.rs"
                  language="rust"
                  code={BPF_LSM_AND_LANDLOCK_RUST}
                  steps={[
                    {
                      title: 'Programmable Kernel Policies via BPF LSM',
                      lines: [1, 2, 3],
                      tag: 'CONFIG_BPF_LSM',
                      explanation:
                        'Introduced in Linux 5.7 and widely adopted in 2024–2026 (Cilium Tetragon, systemd), BPF LSM lets verified eBPF programs attach directly to LSM hooks (lsm/file_open, lsm/bprm_check_security) and return -EPERM inline—eliminating the race between detection and kill.',
                    },
                    {
                      title: 'Unprivileged Process Self-Sandboxing (Landlock)',
                      lines: [5, 10, 11, 12],
                      tag: 'Landlock ABI v4+',
                      explanation:
                        'Unlike SELinux or AppArmor which require root policy loads, any unprivileged Rust/Go/C process can irreversibly drop filesystem and TCP port access via landlock_restrict_self() before parsing untrusted inputs.',
                    },
                    {
                      title: 'Directory-FD Capability Binding',
                      lines: [13, 14, 15, 16, 17],
                      tag: 'No Ambient Root',
                      explanation:
                        'PathBeneath binds read rights to an open PathFd handle rather than a mutable string—avoiding path-resolution races while confining post-RCE exploitation.',
                    },
                    {
                      title: 'Verified Enforcement Status',
                      lines: [19, 20],
                      tag: 'Fail-Closed',
                      explanation:
                        'Asserting FullyEnforced ensures older kernels without Landlock fail closed rather than silently running an unconfined parser.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="research" title="Wasm / WASI & RLBox: Hardware-Free Capability + IFC Isolation">
                  In 2024–2026 production pipelines (Firefox <strong>RLBox</strong>, Cloudflare Workers, <strong>Wasmtime</strong> WASI Preview 2), untrusted C/C++ media decoders and plugins compile to <strong>WebAssembly (Wasm)</strong>: linear memory bounds isolate pointers, CFI isolates call targets, and <strong>WASI capability handles</strong> eliminate ambient OS namespaces—turning the sandbox into a practical realization of Object Capabilities + MAC.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the architectural convergence: <strong>BPF LSM</strong> brings programmable, Kubernetes-pod-aware MAC enforcement directly to kernel LSM hooks (e.g., Cilium Tetragon blocking reads of <code>/var/run/secrets/kubernetes.io</code> by unexpected binaries synchronously inside the kernel), while <strong>Landlock</strong> and <strong>Wasm/WASI</strong> let applications shrink their own blast radius without waiting for cluster admins.
              </p>
            </>
          ),
        },
        {
          id: 'security-architecture-review-boundaries',
          title: 'Designing Security Boundaries: Staff Security Architecture Review (SAR)',
          subtitle: 'Applying formal models, TCB minimization & MAC/IFC layers during design reviews',
          tag: '4.3 · Production · Architecture Review',
          fragments: 1,
          takeaway:
            'Effective Security Architecture Reviews evaluate assets, trust boundaries, TCB size, ambient-authority elimination, declassification pins, and fail-closed telemetry before code ships.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="5-Step Staff Security Architecture Review (SAR) Checklist for Trust Boundaries"
                  columns={['Review Gate', 'Core Architectural Question', 'Target Pattern']}
                  steps={[
                    {
                      label: '1. Data Classification & Lattice',
                      status: 'normal',
                      summary: 'Explicitly separate High-confidentiality / High-integrity assets from Low/Untrusted zones.',
                      state: {
                        'Boundary Artifact': 'Data-flow diagram marking Secret/PII & Integrity tiers',
                        'Anti-Pattern': 'Mixing raw untrusted inputs & admin secrets in one process',
                        'Target Control': 'Separate reader/parser sandbox from privileged writer',
                      },
                    },
                    {
                      label: '2. Eliminate Ambient Authority',
                      status: 'ok',
                      summary: 'Ensure compromised parsers cannot abuse credentials or paths they do not need.',
                      state: {
                        'Boundary Artifact': 'Preopened dirfd / scoped capability token / WASI handle',
                        'Anti-Pattern': 'Passing global ~/.aws creds or host rootfs to media parser',
                        'Target Control': 'Object capabilities + Landlock / SELinux MCS per tenant',
                      },
                    },
                    {
                      label: '3. Audit Declassification Pins',
                      status: 'ok',
                      summary: 'Isolate every place where High data crosses into Low outputs or UDI becomes CDI.',
                      state: {
                        'Boundary Artifact': 'Explicit declassify() / schema-validated API serializer',
                        'Anti-Pattern': 'Arbitrary debug dumps, raw error stack traces, unvalidated SQL',
                        'Target Control': 'Clark–Wilson certified Transformation Procedures (TPs)',
                      },
                    },
                    {
                      label: '4. Minimize TCB & Verify Telemetry',
                      status: 'ok',
                      summary: 'Shrink the Trusted Computing Base and alert on MAC/LSM policy denials.',
                      state: {
                        'Boundary Artifact': 'Small TCB (<10k LoC gateway) + enforcing AVC / BPF LSM logs',
                        'Anti-Pattern': 'Running full monolith as root in Permissive mode',
                        'Target Control': 'Fail-closed enforcement + SIEM alerts on unexpected denials',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Architecture Review Rule of Thumb">
                  Never approve an architecture solely on &ldquo;we put RBAC on the front door.&rdquo; Ask: <em>&ldquo;Suppose the parser or worker handling untrusted input achieves arbitrary code execution tomorrow—what kernel MAC label, capability handle, or IFC boundary stops it from reading sibling tenant data or writing down to an egress sink?&rdquo;</em>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how this Architecture Review rubric connects every piece of Chapter 4: HRU motivates simple, auditable boundaries; BLP/Biba/Clark–Wilson specify what flows are legal across them; Non-Interference forces scrutiny of declassification pins and covert channels; and SELinux/BPF LSM/Landlock/Wasm enforce the boundaries in kernel and runtime code.
              </p>
            </>
          ),
        },
        {
          id: 'lab-mac-ifc-policy',
          title: 'Interactive POE Lab · MAC Lattice, Static IFC & Linux LSM Simulator',
          subtitle: 'Predict the boundary outcome at Step 0 before stepping through kernel and compiler checks',
          tag: '4.3 · Interactive POE Lab',
          fragments: 0,
          visual: <MacIfcPolicyLab />,
          notes: (
            <p>
              Test all four scenarios across Mode A (Bell–LaPadula *-Property vs. DAC and Static pc-Tracked IFC on implicit control flows) and Mode B (SELinux TE + MCS container isolation and AppArmor path aliasing). Always lock in a prediction at Step 0 before advancing!
            </p>
          ),
        },
        {
          id: 'check-sec-4-3',
          title: 'Retrieval Check · Section 4.3',
          tag: 'Check · Section 4.3',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Two multi-tenant containers on the same Linux host both run under SELinux domain container_t. Tenant A's pod has MCS categories s0:c100,c200 and Tenant B's mounted volume inode has type container_file_t with categories s0:c300,c400. A container-escape bug gives Tenant A's process uid=0 and a path to Tenant B's volume."
              prompt="What happens when Tenant A's process calls open() on Tenant B's file, assuming SELinux is in Enforcing mode?"
              options={[
                {
                  id: 'a',
                  label: 'open() succeeds because uid=0 bypasses all Linux Security Module checks',
                },
                {
                  id: 'b',
                  label: 'open() succeeds because Type Enforcement allows container_t to read container_file_t',
                },
                {
                  id: 'c',
                  label: 'open() succeeds unless AppArmor is also enabled in the kernel',
                },
                {
                  id: 'd',
                  label: 'open() fails with EACCES and logs an AVC denial because {c100,c200} does not dominate {c300,c400}',
                  detail: 'SELinux requires BOTH Type Enforcement allowance AND MCS category dominance',
                },
              ]}
              correctId="d"
              explanation="Even when POSIX DAC (uid=0) and SELinux Type Enforcement (container_t -> container_file_t) both permit access, SELinux Multi-Category Security (MCS) enforces subset dominance: the subject's category set must be a superset of the object's category set. Since {c100,c200} does not contain {c300,c400}, the kernel denies open() and emits an AVC denial."
            />
          ),
          notes: (
            <p>
              This exact MCS isolation mechanism is why Red Hat / OpenShift / Podman enforce SELinux <code>:Z</code> private volume labels by default and warn against shared <code>:z</code> across untrusted tenants.
            </p>
          ),
        },
      ],
    },
  ],
};
