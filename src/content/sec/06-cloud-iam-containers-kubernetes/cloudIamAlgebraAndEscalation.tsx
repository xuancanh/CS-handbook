import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function StartupThreeLayersSvg() {
  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Tiny startup web app PetPix showing Alice's laptop, the Cloud IAM API boundary, the Container and Linux Kernel boundary, the Kubernetes cluster and MicroVM host boundary, and the S3 photo bucket"
    >
      <defs>
        <marker id="st3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="294" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Tiny Startup Example: PetPix Photo App &amp; Three Nested Trust Boundaries
      </text>
      <text x="26" y="47" fontSize="9.5" fill="var(--text-muted)">
        One developer laptop, one web container on a cloud VM, and one S3 photo bucket — each layer stops a different kind of breach.
      </text>

      {/* Outer Layer 3 box: Cloud Account / Kubernetes Cluster & MicroVM Host */}
      <rect x="206" y="64" width="606" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="6 4" />
      <rect x="220" y="54" width="290" height="20" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="365" y="68" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        LAYER 3: KUBERNETES CLUSTER / MICROVM HOST
      </text>

      {/* Developer Laptop */}
      <rect x="24" y="114" width="150" height="90" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="99" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Developer Laptop
      </text>
      <text x="99" y="160" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Alice deploys app
      </text>
      <text x="99" y="177" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Outside the cloud
      </text>

      {/* Arrow Laptop -> IAM */}
      <line x1="174" y1="159" x2="220" y2="159" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#st3-arr)" />
      <rect x="176" y="136" width="44" height="16" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="198" y="147" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">
        HTTPS
      </text>

      {/* Layer 1: Cloud IAM Gate */}
      <rect x="226" y="96" width="158" height="128" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="240" y="86" width="130" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="305" y="98.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        LAYER 1: CLOUD IAM
      </text>
      <text x="305" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        API Gatekeeper
      </text>
      <text x="305" y="146" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Checks: Who called?
      </text>
      <text x="305" y="162" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Which Action? Which
      </text>
      <text x="305" y="178" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Resource / ARN?
      </text>
      <text x="305" y="200" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        STS temp token (1 h)
      </text>

      {/* Arrow IAM -> Container */}
      <line x1="384" y1="159" x2="414" y2="159" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#st3-arr)" />

      {/* Layer 2: Container / Linux Kernel */}
      <rect x="418" y="96" width="194" height="128" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <rect x="432" y="86" width="166" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="515" y="98.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        LAYER 2: CONTAINER &amp; OS
      </text>
      <text x="515" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        PetPix Web Container
      </text>
      <text x="515" y="146" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Runs Python/Node app
      </text>
      <text x="515" y="163" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        Namespaces + cgroups
      </text>
      <text x="515" y="179" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        Caps + seccomp-bpf
      </text>
      <text x="515" y="200" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Shares host kernel (unless MicroVM)
      </text>

      {/* Arrow Container -> S3 */}
      <line x1="612" y1="159" x2="642" y2="159" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#st3-arr)" />

      {/* S3 Photo Bucket */}
      <rect x="646" y="110" width="150" height="100" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="721" y="137" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        S3 Photo Bucket
      </text>
      <text x="721" y="156" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        petpix-photos/cat.jpg
      </text>
      <text x="721" y="174" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Asset worth protecting
      </text>
      <text x="721" y="192" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Read-only for app role
      </text>

      {/* Bottom Takeaway Bar */}
      <rect x="24" y="270" width="788" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="418" y="285" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--ok)">
        Goal: If a hacker hijacks one bug in PetPix, they must NOT read private buckets, escape to the host node, or take over the cluster.
      </text>
    </svg>
  );
}

function IamEvalPrecedenceSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cloud IAM policy evaluation precedence pipeline: Default Implicit Deny, then Explicit Deny, Organization Service Control Policy, Permissions Boundary, Session Policy, and Identity or Resource Policy"
    >
      <defs>
        <marker id="iam-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="iam-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Outer Frame */}
      <rect x="10" y="10" width="820" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Cloud IAM Evaluation Precedence: Explicit Deny &gt; SCP &gt; Boundary &gt; Session &gt; Identity / Resource
      </text>
      <text x="26" y="51" fontSize="9.6" fill="var(--text-muted)">
        Every gate acts as a logical filter; failing any ceiling leaves the request in Default Implicit Deny.
      </text>

      {/* Gate 1: Explicit Deny */}
      <rect x="24" y="70" width="144" height="122" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="96" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        1. Explicit Deny
      </text>
      <text x="96" y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Any policy has
      </text>
      <text x="96" y="124" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Effect: &quot;Deny&quot;?
      </text>
      <rect x="36" y="144" width="120" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="96" y="159" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">
        YES -&gt; HARD DENY
      </text>
      <text x="96" y="172" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Cannot be overridden
      </text>

      <line x1="168" y1="130" x2="184" y2="130" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#iam-arr-accent)" />

      {/* Gate 2: Organization SCP */}
      <rect x="186" y="70" width="146" height="122" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="259" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        2. Org SCP
      </text>
      <text x="259" y="110" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Service Control Policy
      </text>
      <text x="259" y="124" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Account-wide ceiling
      </text>
      <rect x="198" y="144" width="122" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="259" y="159" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">
        No Allow -&gt; DENY
      </text>
      <text x="259" y="172" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Grants ZERO rights
      </text>

      <line x1="332" y1="130" x2="348" y2="130" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#iam-arr-accent)" />

      {/* Gate 3: Permissions Boundary */}
      <rect x="350" y="70" width="146" height="122" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="423" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        3. Perm. Boundary
      </text>
      <text x="423" y="110" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Max ceiling attached
      </text>
      <text x="423" y="124" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        to IAM Role / User
      </text>
      <rect x="362" y="144" width="122" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="423" y="159" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">
        Must Allow if set
      </text>
      <text x="423" y="172" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Caps delegated admins
      </text>

      <line x1="496" y1="130" x2="512" y2="130" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#iam-arr-accent)" />

      {/* Gate 4: Session Policy */}
      <rect x="514" y="70" width="144" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="586" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        4. Session Policy
      </text>
      <text x="586" y="110" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Inline policy passed
      </text>
      <text x="586" y="124" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        on sts:AssumeRole
      </text>
      <rect x="526" y="144" width="120" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="586" y="159" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
        Must Allow if set
      </text>
      <text x="586" y="172" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Scopes down session
      </text>

      <line x1="658" y1="130" x2="674" y2="130" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#iam-arr-ok)" />

      {/* Gate 5: Identity / Resource Policy */}
      <rect x="676" y="70" width="140" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="746" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        5. Identity / Res.
      </text>
      <text x="746" y="110" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Same: ID OR Res
      </text>
      <text x="746" y="124" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cross: ID AND Res
      </text>
      <rect x="688" y="144" width="116" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="746" y="159" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        ALLOW -&gt; PERMIT
      </text>
      <text x="746" y="172" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Else Implicit Deny
      </text>

      {/* Bottom Summary Band */}
      <rect x="24" y="212" width="792" height="102" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="234" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Effective Permission Algebra (Same-Account vs. Cross-Account)
      </text>
      <text x="40" y="255" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        Same-Account = (!ExplicitDeny) AND (SCP) AND ((ID AND Boundary AND Session) OR Res_direct)
      </text>
      <text x="40" y="275" fontSize="9.1" fill="var(--text-secondary)">
        • Guardrail Trap: Permissions Boundary caps Identity grants (Allow_ID), NOT direct same-acct Resource policies (KMS Key Policies are an exception!).
      </text>
      <text x="40" y="294" fontSize="9.1" fill="var(--text-secondary)">
        • Cross-Account &amp; SCP Exceptions: Cross-acct requires ID AND Res; Org management acct &amp; service-linked roles bypass SCPs.
      </text>
    </svg>
  );
}

const ONRAMP_GLOSSARY: Array<{ term: string; def: string; tone: string }> = [
  { term: 'Cloud IAM', def: 'The cloud’s central permission system that decides who can call which cloud API on which resource.', tone: 'var(--accent)' },
  { term: 'Principal', def: 'The caller making a request — a human user, an app role, a VM, or a cloud service.', tone: 'var(--accent)' },
  { term: 'Action', def: 'The exact API operation requested, such as s3:GetObject (download a file) or iam:CreateUser.', tone: 'var(--accent)' },
  { term: 'Resource / ARN', def: 'The unique global name of a cloud object (Amazon Resource Name), e.g., arn:aws:s3:::petpix-photos/cat.jpg.', tone: 'var(--accent)' },
  { term: 'STS Ephemeral Token', def: 'Short-lived temporary keys (15 min–1 h) minted by the Security Token Service so apps avoid permanent passwords.', tone: 'var(--ok)' },
  { term: 'Policy Evaluation', def: 'The rule engine that starts at Default Deny, checks Explicit Deny first, then intersects guardrails and Allows.', tone: 'var(--ok)' },
  { term: 'Container vs. VM', def: 'A VM runs its own guest OS kernel over virtual hardware; a container shares the host’s single Linux kernel.', tone: 'var(--warn)' },
  { term: 'Namespace', def: 'A Linux feature that limits what a container can SEE (its own process IDs, network card, files, and hostname).', tone: 'var(--warn)' },
  { term: 'cgroup', def: 'Control Group: a Linux quota limit capping how much CPU, RAM, disk I/O, or process count a container can consume.', tone: 'var(--warn)' },
  { term: 'seccomp', def: 'A Linux syscall filter that blocks risky requests from an app into the kernel (like rebooting or loading drivers).', tone: 'var(--warn)' },
  { term: 'RBAC', def: 'Role-Based Access Control: Kubernetes rules linking a Pod’s ServiceAccount to allowed cluster verbs like get or create.', tone: 'var(--purple)' },
  { term: 'MicroVM', def: 'A tiny, fast-booting VM (like Firecracker) giving each untrusted workload its own disposable guest kernel.', tone: 'var(--purple)' },
];

export const cloudIamAlgebraAndEscalationTopic: Topic = {
  id: 'cloud-iam-algebra-and-escalation',
  number: '8.1',
  title: 'Cloud IAM Policy Algebra & Privilege Escalation',
  summary:
    'Master Cloud Identity and Access Management (IAM) primitives (ARNs, STS short-lived tokens), the exact policy intersection precedence, iam:PassRole privilege escalation, and cross-account Confused Deputy defense.',
  status: 'ready',
  sections: [
    {
      id: 'cloud-iam-policy-algebra',
      number: '8.1.1',
      title: 'IAM Evaluation Precedence, iam:PassRole & Cross-Account Confused Deputies',
      depth: 'mechanism',
      summary:
        'Deconstruct how cloud control planes evaluate Explicit Deny, Organization SCPs, Permissions Boundaries, Session Policies, and Identity/Resource policies—and how attackers abuse PassRole or missing ExternalIds.',
      prerequisites: ['3.1.1', '3.2.1'],
      terms: [
        'Identity and Access Management (IAM)',
        'Amazon Resource Name (ARN)',
        'Security Token Service (STS)',
        'Service Control Policy (SCP)',
        'Permissions Boundary',
        'iam:PassRole',
        'sts:ExternalId',
      ],
      slides: [
        {
          id: 'cloud-sec-onramp-three-layers',
          title: 'First Principles: Protecting a Tiny Startup App Across Three Cloud Layers',
          subtitle: 'From one laptop, one container, and one photo bucket to Cloud IAM, Linux isolation, and MicroVMs',
          tag: 'On-Ramp · Plain English',
          fragments: 1,
          takeaway:
            'Cloud security defends three nested boundaries in order: Cloud IAM (API permissions), Linux containers (OS isolation), and Kubernetes/MicroVMs (cluster & kernel separation).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <StartupThreeLayersSvg />
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.45rem',
                  }}
                >
                  {ONRAMP_GLOSSARY.map((item) => (
                    <div
                      key={item.term}
                      style={{
                        minWidth: 0,
                        padding: '0.42rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border)',
                        borderLeft: `3px solid ${item.tone}`,
                        fontSize: '0.75rem',
                        lineHeight: 1.4,
                      }}
                    >
                      <strong style={{ color: 'var(--text)' }}>{item.term}:</strong>{' '}
                      <span style={{ color: 'var(--text-secondary)' }}>{item.def}</span>
                    </div>
                  ))}
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before diving into formal policy algebra and Linux kernel internals, picture a tiny startup called{' '}
                <strong>PetPix</strong>. It has only three moving parts: developer Alice on her laptop, a single web
                container running inside a cloud virtual machine (VM), and one S3 storage bucket holding user photos (
                <code>petpix-photos/cat.jpg</code>).
              </p>
              <p>
                Trace a request from left to right across the diagram. First, Alice or the PetPix app sends an HTTPS call
                to the cloud API. <strong>Layer 1 (Cloud IAM)</strong> acts as the API gatekeeper: it checks who is
                calling (the <em>Principal</em>), what they want to do (the <em>Action</em>), which object they target
                (the <em>Resource / ARN</em>), and whether their short-lived <em>STS ephemeral token</em> is valid.
              </p>
              <p>
                Next, inside the cloud machine, <strong>Layer 2 (Container &amp; Linux Kernel)</strong> wraps the PetPix
                process using <em>Namespaces</em> (hiding other apps&apos; files and PIDs), <em>cgroups</em> (capping
                CPU and memory), and <em>seccomp</em> (blocking risky requests into the OS kernel). Unlike a VM, a
                container shares the host&apos;s Linux kernel. Finally, when PetPix grows into dozens of apps sharing
                one fleet, <strong>Layer 3 (Kubernetes Cluster / MicroVM Host)</strong> governs cluster API permissions
                with <em>RBAC</em> and can place untrusted workloads inside a tiny <em>MicroVM</em> so even a kernel bug
                stays trapped inside one app.
              </p>
              <p>
                Use the twelve plain-English cards below the diagram as your anchor glossary—every term will reappear
                with worked traces, attack paths, and defenses across Sections 8.1, 8.2, and 8.3.
              </p>
            </>
          ),
        },
        {
          id: 'cloud-iam-trust-model',
          title: 'Cloud IAM Foundations: Principals, ARNs & Ephemeral STS Tokens',
          subtitle: 'Replacing static long-lived API keys with short-lived Security Token Service (STS) sessions',
          tag: 'Concept · Cloud Identity',
          fragments: 1,
          takeaway:
            'Every cloud API call authenticates a principal against an action, resource ARN, and request context using ephemeral STS credentials whenever possible.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem',
                    }}
                  >
                    {[
                      { head: 'WHO (Principal)', body: 'User, IAM Role, or App Identity', ex: 'role/DeployRole' },
                      { head: 'WHAT (Action)', body: 'Exact cloud API verb requested', ex: 's3:GetObject' },
                      { head: 'WHICH (Resource)', body: 'Canonical ARN of target object', ex: 's3:::prod-backups/*' },
                      { head: 'WHEN (Context)', body: 'Signed ambient request facts', ex: 'aws:PrincipalOrgID' },
                    ].map((box) => (
                      <div
                        key={box.head}
                        style={{
                          minWidth: 0,
                          padding: '0.45rem 0.55rem',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg-subtle)',
                          border: '1px solid var(--border)',
                          fontSize: '0.74rem',
                        }}
                      >
                        <div className="mono" style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '0.72rem' }}>
                          {box.head}
                        </div>
                        <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{box.body}</div>
                        <div className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.7rem', marginTop: 2 }}>
                          {box.ex}
                        </div>
                      </div>
                    ))}
                  </div>

                  <StateTrace
                    title="Cloud Request Context: Static IAM User Key vs. sts:AssumeRole Session"
                    columns={['Request Attribute', 'Static Key (Anti-Pattern)', 'STS AssumedRole (Hardened)']}
                    steps={[
                      {
                        label: '1. Principal & ARN',
                        summary:
                          'Identity and Access Management (IAM) identifies every actor and target via a canonical Amazon Resource Name (ARN) such as arn:aws:iam::111122223333:role/DeployRole.',
                        status: 'normal',
                        state: {
                          'Principal Type': 'IAM User (AKIA... static key)',
                          'Target Resource ARN': 'arn:aws:s3:::prod-ledger-backups/*',
                          'Credential Lifetime': 'Permanent until manual rotation',
                        },
                      },
                      {
                        label: '2. STS AssumeRole Minting',
                        summary:
                          'Calling Security Token Service (STS) sts:AssumeRole exchanges a verified identity (or OpenID Connect workload token) for short-lived ASIA... keys plus a signed SessionToken.',
                        status: 'ok',
                        state: {
                          'Principal Type': 'AssumedRole (ASIA... + X-Amz-Security-Token)',
                          'Target Resource ARN': 'arn:aws:s3:::prod-ledger-backups/*',
                          'Credential Lifetime': '15 min–1 h Time-to-Live (TTL), auto-expires',
                        },
                      },
                      {
                        label: '3. Request Context Keys',
                        summary:
                          'Every Signature Version 4 (SigV4) signed Application Programming Interface (API) request carries ambient context keys evaluated by policy conditions.',
                        status: 'ok',
                        state: {
                          'Principal Type': 'AssumedRole + aws:PrincipalOrgID="o-abc123"',
                          'Target Resource ARN': 'arn:aws:s3:::prod-ledger-backups/*',
                          'Credential Lifetime': 'Bound to aws:SourceVpce & aws:MultiFactorAuthAge',
                        },
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Default Implicit Deny &amp; Ephemeral Blast Radius">
                  In cloud Identity and Access Management (IAM), every request starts as <strong>Implicit Deny</strong>.
                  Combining short-lived <strong>Security Token Service (STS)</strong> credentials (15–60 minute TTL) with
                  cryptographic condition keys like <code>aws:PrincipalOrgID</code> bounds both stolen-token lifetime and
                  network exfiltration utility.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start with the four-box anatomy strip at the top of the slide. Every single cloud API call asks one
                structured question: <strong>Who</strong> (Principal) wants to perform <strong>What</strong> (Action) on{' '}
                <strong>Which</strong> object (Resource / ARN) under <strong>What</strong> signed conditions (Context)?
                Because every request is cryptographically signed with Signature Version 4 (SigV4), the cloud API server
                can verify both the caller&apos;s identity and that the request was not tampered with in transit.
              </p>
              <p>
                Now compare the middle and right columns of the trace. In Step 1, a static IAM user access key (which
                always starts with <code>AKIA</code> in AWS) lives forever until someone manually deletes or rotates it.
                If a developer accidentally pushes an <code>AKIA</code> key to GitHub, attackers can harvest it in
                seconds and keep using it indefinitely.
              </p>
              <p>
                In Step 2, <code>sts:AssumeRole</code> swaps an authenticated identity—such as a corporate Single Sign-On
                login or a Kubernetes OpenID Connect (OIDC) workload token—for temporary credentials starting with{' '}
                <code>ASIA</code> plus an extra <code>X-Amz-Security-Token</code> header. Those keys expire
                automatically after 15–60 minutes (their Time-to-Live, or TTL). Finally, in Step 3, policies can lock
                those sessions to signed context keys: <code>aws:PrincipalOrgID</code> ensures the caller belongs to
                your company&apos;s AWS Organization, <code>aws:SourceVpce</code> restricts calls to your private VPC
                endpoint, and <code>aws:MultiFactorAuthAge</code> checks how recently the human passed MFA.
              </p>
            </>
          ),
        },
        {
          id: 'iam-policy-evaluation-algebra',
          title: 'IAM Policy Evaluation Precedence: Intersection of Guardrails',
          subtitle: 'Exact order: Explicit Deny > Organization SCP > Permissions Boundary > Session Policy > Identity/Resource',
          tag: 'Mechanism · Policy Algebra',
          fragments: 1,
          takeaway:
            'Guardrails (SCPs, Permissions Boundaries, Session Policies) never grant permissions—they intersect with Identity/Resource policies while Explicit Deny overrides all.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <IamEvalPrecedenceSvg />
              </Fragment>

              <Fragment index={1}>
                <Derivation
                  title="Formal Boolean Algebra for Cloud IAM Authorization"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Explicit Deny Short-Circuit (Highest Precedence)',
                      tex: '\\text{ExplicitDeny}(r) \\implies \\text{Verdict}(r) = \\text{DENY}',
                      note: 'If ANY attached policy—Organization Service Control Policy (SCP), Permissions Boundary, Session Policy, Identity Policy, or Resource Policy—matches Effect: Deny, evaluation halts immediately.',
                    },
                    {
                      label: '2. Identity Guardrail Ceilings (SCP ∩ Boundary ∩ Session)',
                      tex: '\\text{Ceiling}_{\\text{ID}}(r) = \\text{Allow}_{\\text{SCP}}(r) \\land \\text{Allow}_{\\text{Boundary}}(r) \\land \\text{Allow}_{\\text{Session}}(r)',
                      note: 'Org SCPs cap member accounts (Org management account and service-linked roles are exempt); Permissions Boundaries cap Identity-based grants on that role/user; Session Policies cap assumed-role sessions.',
                    },
                    {
                      label: '3. Same-Account vs. Cross-Account Grant Paths',
                      tex: '\\text{Grant}_{\\text{same}}(r) = (\\text{Allow}_{\\text{ID}} \\land \\text{Allow}_{\\text{Boundary}} \\land \\text{Allow}_{\\text{Session}}) \\lor \\text{Allow}_{\\text{Res,direct}}(r)',
                      note: 'Within one account, a Resource policy naming the principal ARN (Allow_Res,direct) bypasses Permissions Boundaries—except AWS KMS Key Policies, which must explicitly grant or delegate to the account root. Cross-account requires both Identity and Resource Allows.',
                    },
                    {
                      label: '4. Final Effective Same-Account Permission',
                      tex: '\\text{Permit}_{\\text{same}}(r) \\iff \\neg\\text{ExplicitDeny}(r) \\land \\text{Allow}_{\\text{SCP}}(r) \\land \\bigl((\\text{Allow}_{\\text{ID}}(r) \\land \\text{Allow}_{\\text{Boundary}}(r) \\land \\text{Allow}_{\\text{Session}}(r)) \\lor \\text{Allow}_{\\text{Res,direct}}(r)\\bigr)',
                      note: 'Missing any required term falls back to Default Implicit Deny. Adding AdministratorAccess (*:*) to Allow_ID cannot bypass an SCP or Permissions Boundary omission.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left to right through the five-gate diagram. Think of Cloud IAM evaluation as a series of{' '}
                <strong>logical AND filters (intersections)</strong>, not a checklist where one green check wins.
                Every request begins with an invisible verdict of <strong>Implicit Deny</strong>.
              </p>
              <p>
                <strong>Gate 1 (Explicit Deny):</strong> The engine checks every applicable policy for{' '}
                <code>Effect: &quot;Deny&quot;</code>. A single match short-circuits immediately to HARD DENY—even{' '}
                <code>AdministratorAccess</code> cannot override it. <strong>Gate 2 (Org SCP):</strong> Service Control
                Policies set the maximum ceiling for an entire member AWS account. Crucially, an SCP grants{' '}
                <em>zero</em> permissions on its own; AWS&apos;s default <code>FullAWSAccess</code> SCP only keeps the
                ceiling wide open. Note two real-world exceptions: the Organization management account and AWS
                service-linked roles are exempt from SCPs.
              </p>
              <p>
                <strong>Gate 3 (Permissions Boundary) &amp; Gate 4 (Session Policy):</strong> When attached, a
                Permissions Boundary caps the maximum permissions a specific role or user can receive from its own
                Identity policies—essential when letting developers create roles without letting them mint admins. A
                Session Policy narrows a temporary <code>sts:AssumeRole</code> session even further.
              </p>
              <p>
                <strong>Gate 5 (Identity / Resource):</strong> Step through the Boolean algebra derivation below the
                diagram. Within the <em>same</em> account, either a valid Identity path (passing Boundary &amp; Session)
                <em>or</em> a direct Resource policy naming the principal ARN can supply the Allow. Watch two subtle
                traps: (1) AWS KMS Key Policies are an exception to <code>ID OR Res</code>—you still need the Key
                Policy to grant access or delegate to the account root; and (2) <em>cross-account</em> requests always
                require <strong>both</strong> an Identity Allow in the caller&apos;s account and a Resource Allow in the
                target&apos;s account.
              </p>
            </>
          ),
          references: [
            {
              label: 'AWS Identity and Access Management: Policy Evaluation Logic',
              venue: 'AWS Official Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'iam-worked-eval-trace',
          title: 'Worked Trace: Evaluating Four Concrete Requests for DevAlice',
          subtitle: 'Watch Explicit Deny, SCP, Boundary, Session, and Resource Policy interact step by step',
          tag: 'Worked Trace · Policy Engine',
          fragments: 1,
          takeaway:
            'To predict any IAM verdict, check Explicit Deny first, then intersect every active ceiling (SCP, Boundary, Session), then check whether a matching Allow exists.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div
                    style={{
                      padding: '0.45rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      fontSize: '0.74rem',
                      lineHeight: 1.45,
                    }}
                  >
                    <strong>Setup (Same Account 111122223333 — Role DevAlice):</strong>{' '}
                    <span className="mono" style={{ color: 'var(--danger)' }}>Deny:</span> s3:DeleteObject on */audit.log ·{' '}
                    <span className="mono" style={{ color: 'var(--warn)' }}>SCP:</span> s3:*, iam:Get* ·{' '}
                    <span className="mono" style={{ color: 'var(--purple)' }}>Boundary:</span> s3:*, ec2:* ·{' '}
                    <span className="mono" style={{ color: 'var(--accent)' }}>Session:</span> s3:GetObject, s3:DeleteObject ·{' '}
                    <span className="mono" style={{ color: 'var(--ok)' }}>Identity:</span> *:* (Admin)
                  </div>

                  <StateTrace
                    title="Concrete Evaluation Trace: Four API Calls Against DevAlice's Policies"
                    columns={['Gate Check Result', 'Why Evaluation Stops or Continues', 'Final Verdict']}
                    steps={[
                      {
                        label: 'A. s3:GetObject(cat.jpg)',
                        summary:
                          'DevAlice downloads a user photo from arn:aws:s3:::petpix-photos/cat.jpg. Every active layer must agree.',
                        status: 'ok',
                        state: {
                          'Gate 1 (Explicit Deny)': 'No match (only */audit.log DeleteObject is denied)',
                          'Gates 2–4 (Ceilings)': 'SCP (s3:*) ✓  ∩  Boundary (s3:*) ✓  ∩  Session (GetObject) ✓',
                          'Gate 5 & Verdict': 'Identity (*:*) ✓ -> ALLOW (all layers pass)',
                        },
                      },
                      {
                        label: 'B. iam:CreateUser(bob)',
                        summary:
                          'Even though DevAlice carries Identity Policy *:* (AdministratorAccess), she tries to create a backdoor IAM user.',
                        status: 'fault',
                        state: {
                          'Gate 1 (Explicit Deny)': 'No match (proceed to ceiling checks)',
                          'Gates 2–4 (Ceilings)': 'SCP (only s3:*, iam:Get*) ✗  ·  Boundary (no iam:*) ✗',
                          'Gate 5 & Verdict': 'DENY (Implicit Deny — Identity *:* cannot escape ceilings)',
                        },
                      },
                      {
                        label: 'C. s3:DeleteObject(audit.log)',
                        summary:
                          'DevAlice tries to erase audit logs. Notice SCP, Boundary, Session, and Identity ALL allow this action!',
                        status: 'fault',
                        state: {
                          'Gate 1 (Explicit Deny)': 'MATCHES Deny s3:DeleteObject on */audit.log!',
                          'Gates 2–4 (Ceilings)': 'Skipped — Explicit Deny halts immediately',
                          'Gate 5 & Verdict': 'EXPLICIT DENY (Overrides every Allow statement)',
                        },
                      },
                      {
                        label: 'D. Cross-Acct vs. KMS',
                        summary:
                          'Now suppose DevAlice calls s3:GetObject on PartnerAcct 9999’s bucket, OR kms:Decrypt on a same-account CMK.',
                        status: 'normal',
                        state: {
                          'Cross-Account S3': 'Needs BOTH DevAlice Identity Allow AND Partner Bucket Policy Allow',
                          'Same-Acct Resource': 'Direct bucket grant naming DevAlice bypasses Permissions Boundary',
                          'KMS Exception': 'KMS Key Policy must explicitly allow DevAlice (or delegate to :root)',
                        },
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Three-Second IAM Debugging Habit">
                  Whenever an IAM call fails unexpectedly with <code>AccessDenied</code>, check in exact order:{' '}
                  <strong>(1)</strong> Is an Explicit Deny matching? <strong>(2)</strong> Is an SCP, Permissions Boundary,
                  or Session Policy omitting the action? <strong>(3)</strong> For cross-account or KMS calls, did you
                  grant access on <em>both</em> the Identity Policy and the Resource/Key Policy?
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This worked trace turns the abstract formula from the previous slide into muscle memory. Read the gray
                setup bar first: DevAlice holds <code>*:*</code> (full admin) on her Identity policy, yet three ceiling
                policies and one Explicit Deny rule are also attached in account <code>111122223333</code>.
              </p>
              <p>
                In <strong>Step A</strong>, downloading <code>cat.jpg</code> passes all five gates: no Explicit Deny
                matches, and <code>s3:GetObject</code> sits inside the SCP (<code>s3:*</code>), the Boundary (
                <code>s3:*</code>), the Session Policy (<code>s3:GetObject</code>), and the Identity Policy (
                <code>*:*</code>). Result: <strong>ALLOW</strong>.
              </p>
              <p>
                In <strong>Step B</strong>, DevAlice attempts <code>iam:CreateUser</code>. Beginners often guess
                &ldquo;she&apos;s an admin, so it works.&rdquo; Instead, the SCP only allows <code>iam:Get*</code> and
                the Boundary omits <code>iam:*</code> completely. Both fail, so the engine falls back to{' '}
                <strong>Implicit Deny</strong>.
              </p>
              <p>
                In <strong>Step C</strong>, deleting <code>audit.log</code> would pass SCP, Boundary, Session, and
                Identity—every single Allow matches—yet Gate 1 fires an <strong>Explicit Deny</strong> and stops
                immediately. Finally, <strong>Step D</strong> highlights the two edge cases you will hit in production:
                cross-account reads always need permission on <em>both</em> sides, and AWS KMS keys ignore Identity-only
                grants unless the KMS Key Policy itself delegates to the account root or names the principal.
              </p>
            </>
          ),
        },
        {
          id: 'iam-passrole-privilege-escalation',
          title: 'IAM Privilege Escalation: iam:PassRole + Compute Launch',
          subtitle: 'How passing an existing Admin role to AWS Lambda or EC2 bypasses missing iam:* write permissions',
          tag: 'Internals · Escalation Paths',
          fragments: 1,
          takeaway:
            'Unscoped iam:PassRole paired with compute creation (Lambda, EC2, Elastic Container Service (ECS)) grants transitive execution as any passable role in the account.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="Privilege Escalation via iam:PassRole + lambda:CreateFunction"
                  actors={[
                    { id: 'dev', label: 'Low-Priv Dev', sublabel: 'Holds PassRole + Lambda' },
                    { id: 'iam', label: 'IAM Control Plane', sublabel: 'Checks PassRole ARN' },
                    { id: 'lam', label: 'AWS Lambda', sublabel: 'Compute execution plane' },
                    { id: 'adm', label: 'AdminRole STS', sublabel: 'AdministratorAccess' },
                  ]}
                  steps={[
                    {
                      from: 'dev',
                      to: 'iam',
                      label: '1. Attempt iam:AttachRolePolicy -> DENIED',
                      detail: 'Developer cannot directly modify IAM policies or create admin users.',
                      kind: 'fault',
                    },
                    {
                      from: 'dev',
                      to: 'lam',
                      label: '2. lambda:CreateFunction(Role=AdminRole, zip=payload)',
                      detail: 'Developer uploads arbitrary Python/Node code and specifies an existing high-privilege Role ARN.',
                      cost: '1 API call',
                    },
                    {
                      from: 'lam',
                      to: 'iam',
                      label: '3. Verify iam:PassRole on arn:...:role/AdminRole -> ALLOW',
                      detail: 'Because Dev’s policy has Resource: "*" on iam:PassRole with no Permissions Boundary, IAM permits binding AdminRole.',
                      kind: 'return',
                    },
                    {
                      from: 'dev',
                      to: 'lam',
                      label: '4. lambda:InvokeFunction(fn)',
                      detail: 'Developer triggers the new function (or launches an Elastic Compute Cloud (EC2) instance with user-data script).',
                    },
                    {
                      from: 'lam',
                      to: 'adm',
                      label: '5. Function runs with AdminRole STS tokens -> ESCALATED',
                      detail: 'Attacker payload reads AdminRole’s STS keys from process env (or EC2 Instance Metadata Service) and grants Dev admin rights.',
                      kind: 'fault',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.55rem',
                    }}
                  >
                    <div
                      style={{
                        minWidth: 0,
                        padding: '0.5rem 0.65rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--danger-soft)',
                        border: '1px solid var(--danger-border)',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--danger)', marginBottom: 4 }}>
                        Vulnerable: Unscoped iam:PassRole
                      </div>
                      <pre className="mono" style={{ margin: 0, fontSize: '0.7rem', lineHeight: 1.4, color: 'var(--text)', overflowX: 'auto' }}>
{`{
  "Effect": "Allow",
  "Action": "iam:PassRole",
  "Resource": "*"
}`}
                      </pre>
                    </div>

                    <div
                      style={{
                        minWidth: 0,
                        padding: '0.5rem 0.65rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--ok-soft)',
                        border: '1px solid var(--ok-border)',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--ok)', marginBottom: 4 }}>
                        Hardened: Pinned ARN + Service Condition
                      </div>
                      <pre className="mono" style={{ margin: 0, fontSize: '0.7rem', lineHeight: 1.4, color: 'var(--text)', overflowX: 'auto' }}>
{`{
  "Effect": "Allow",
  "Action": "iam:PassRole",
  "Resource": "arn:aws:iam::1111:role/LambdaApp*",
  "Condition": { "StringEquals": {
    "iam:PassedToService": "lambda.amazonaws.com"
  }}
}`}
                      </pre>
                    </div>
                  </div>

                  <Callout kind="pitfall" title="Other Classic Non-Admin Escalation Siblings">
                    Guard <code>iam:PassRole</code> with a mandatory Permissions Boundary on newly created roles, and
                    audit sibling actions too: <code>iam:CreatePolicyVersion</code> (publishes a new default version of
                    an existing policy), <code>iam:UpdateAssumeRolePolicy</code> (edits a privileged role&apos;s trust
                    policy to let you assume it), and <code>ec2:RunInstances</code> (launches a VM whose startup script
                    reads the attached role&apos;s STS keys).
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A developer does not need <code>iam:AttachRolePolicy</code> or <code>iam:CreateUser</code> to become an
                administrator. Trace the five numbered arrows in the sequence diagram: Step 1 proves the developer
                cannot directly edit IAM permissions. In Step 2, they sidestep IAM write APIs entirely by calling{' '}
                <code>lambda:CreateFunction</code> and handing AWS Lambda two things: their own code ZIP and the ARN of
                an existing high-privilege role (<code>AdminRole</code>).
              </p>
              <p>
                In Step 3, AWS Lambda asks IAM, &ldquo;Is this caller allowed to hand <code>AdminRole</code> to a
                compute service?&rdquo; That permission is <code>iam:PassRole</code>. Because the vulnerable policy on
                the bottom left says <code>Resource: &quot;*&quot;</code> with no condition, IAM answers ALLOW. In Step
                4 the attacker invokes their function; in Step 5 AWS Lambda executes the attacker&apos;s code with{' '}
                <code>AdminRole</code>&apos;s temporary STS keys automatically injected into the runtime environment.
              </p>
              <p>
                Compare that against the hardened green snippet on the bottom right: restrict <code>Resource</code> to a
                narrow role-name prefix (never <code>*</code>) and pin <code>iam:PassedToService</code> so the role can
                only be handed to the intended service. The exact same attack pattern also works with EC2 (
                <code>ec2:RunInstances</code>) and ECS tasks—and security teams audit sibling policy-editing rights like{' '}
                <code>iam:CreatePolicyVersion</code> and <code>iam:UpdateAssumeRolePolicy</code> with the same strictness.
              </p>
            </>
          ),
        },
        {
          id: 'iam-confused-deputy-external-id',
          title: 'Cross-Account Confused Deputy Defense: sts:ExternalId & aws:SourceArn',
          subtitle: 'Closing ambient-authority role assumption across multi-tenant SaaS vendors and cloud services',
          tag: 'Mechanism · Confused Deputy',
          fragments: 1,
          takeaway:
            'Require an unguessable tenant-bound sts:ExternalId for third-party SaaS cross-account roles and aws:SourceArn/aws:SourceAccount for cloud service principals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div
                    style={{
                      padding: '0.45rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--accent-border)',
                      fontSize: '0.76rem',
                      lineHeight: 1.45,
                    }}
                  >
                    <strong>Plain-English Definition — Confused Deputy:</strong> A trusted program (the{' '}
                    <em>deputy</em>, e.g., a monitoring SaaS vendor) holds permission to act inside many customer
                    accounts. Caller B tricks the deputy into misusing that trusted authority to read Caller A&apos;s
                    data.
                  </div>

                  <StateTrace
                    title="Multi-Tenant SaaS Monitoring Vendor Assuming Customer Cross-Account IAM Role"
                    columns={['Trust Boundary Check', 'Vulnerable Trust Policy', 'Hardened Confused-Deputy Defense']}
                    steps={[
                      {
                        label: '1. Attacker Onboarding Trick',
                        summary:
                          'Software-as-a-Service (SaaS) vendor (Account 9999) polls customer AWS accounts. Attacker (Customer B) guesses or learns Customer A’s Role ARN and pastes it into Customer B’s SaaS dashboard.',
                        status: 'normal',
                        state: {
                          'Customer A Trust Policy': 'Principal: arn:aws:iam::9999:role/VendorPoller',
                          'SaaS Caller Action': 'sts:AssumeRole(RoleArn=CustomerA_Role)',
                          'Outcome': 'SaaS vendor has NO proof Customer B owns Customer A’s ARN!',
                        },
                      },
                      {
                        label: '2. Confused Deputy Exploit',
                        summary:
                          'Without sts:ExternalId, the SaaS vendor’s legitimate IAM role succeeds in assuming Customer A’s role and displays Customer A’s cloud telemetry inside Customer B’s dashboard.',
                        status: 'fault',
                        state: {
                          'Customer A Trust Policy': 'Checks ONLY caller AWS Account 9999',
                          'SaaS Caller Action': 'Assumes CustomerA_Role using ambient authority',
                          'Outcome': 'CROSS-TENANT DATA LEAK (Confused Deputy)',
                        },
                      },
                      {
                        label: '3. sts:ExternalId & aws:SourceArn Fix',
                        summary:
                          'Customer A adds a vendor-generated, unguessable sts:ExternalId condition; for native AWS services (like Amazon S3 or SNS), policies pin aws:SourceArn and aws:SourceAccount.',
                        status: 'ok',
                        state: {
                          'Customer A Trust Policy': 'Condition: {"sts:ExternalId": "ext-A-9f3c..."}',
                          'SaaS Caller Action': 'Vendor injects ONLY Customer B’s ExternalId -> MISMATCH',
                          'Outcome': 'DENIED! Native services pinned via aws:SourceArn',
                        },
                      },
                    ]}
                  />
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Who Generates sts:ExternalId Matters">
                  The <strong>multi-tenant SaaS vendor</strong> (the deputy) must generate a unique, high-entropy{' '}
                  <code>sts:ExternalId</code> per tenant and bind it immutably to that tenant&apos;s workspace ID. If
                  customers choose predictable IDs like <code>&quot;acme-prod&quot;</code>, attackers can still collide or
                  guess them.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the blue definition strip first: a <strong>Confused Deputy</strong> attack happens when a legitimate
                helper with broad access is tricked into doing something on behalf of the wrong customer. Walk through
                the three steps with the PetPix SaaS monitoring vendor (AWS Account <code>9999</code>).
              </p>
              <p>
                In Step 1, both Customer A and Customer B use the same monitoring vendor. Customer A created a role
                trusting Account <code>9999</code>. Customer B (the attacker) pastes <em>Customer A&apos;s</em> Role ARN
                into Customer B&apos;s own vendor dashboard. In Step 2, when the vendor calls{' '}
                <code>sts:AssumeRole(CustomerA_Role)</code>, AWS only sees &ldquo;oh, it&apos;s Account 9999 calling—
                approved!&rdquo; The vendor has accidentally leaked Customer A&apos;s data into Customer B&apos;s UI.
              </p>
              <p>
                In Step 3, <code>sts:ExternalId</code> breaks the confusion. The vendor generates a random secret per
                workspace (e.g., <code>ext-A-9f3c...</code> for A, <code>ext-B-4d12...</code> for B). Customer A adds
                that exact value as a <code>Condition</code> on its IAM trust policy. When Customer B pastes Customer
                A&apos;s ARN, the vendor automatically supplies <em>Customer B&apos;s</em> ExternalId—mismatch, DENIED!
                For AWS&apos;s own service principals (like <code>s3.amazonaws.com</code> or{' '}
                <code>cloudtrail.amazonaws.com</code>), use <code>aws:SourceArn</code> (e.g.,{' '}
                <code>arn:aws:s3:::acct-x-logs</code>) and <code>aws:SourceAccount</code> (<code>111122223333</code>)
                for the exact same purpose.
              </p>
            </>
          ),
        },
        {
          id: 'check-cloud-iam-algebra',
          title: 'Diagnostic Check: Cloud IAM Evaluation Algebra & PassRole',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1',
          takeaway:
            'Effective IAM access is the intersection of SCP, Permissions Boundary, Session Policy, and Identity/Resource Allows, minus any Explicit Deny.',
          visual: (
            <CheckQuestion
              scenario="An engineer assumes DevRole via sts:AssumeRole with an inline Session Policy allowing s3:GetObject and ec2:DescribeInstances. DevRole’s Identity Policy grants AdministratorAccess (*:*), its Permissions Boundary allows s3:* and iam:PassRole, and the Organization SCP allows s3:* and ec2:* (with no Explicit Denies)."
              prompt="Which API call succeeds when executed with DevRole’s temporary STS credentials?"
              options={[
                {
                  id: 'a',
                  label: 'iam:PassRole succeeds because Identity Policy and Permissions Boundary both allow it',
                  detail: 'Organization SCPs apply only to root users and do not restrict assumed IAM roles.',
                },
                {
                  id: 'b',
                  label: 'Only s3:GetObject succeeds because it sits in the intersection of every active policy layer',
                  detail: 'SCP, Permissions Boundary, Session Policy, and Identity Policy must all allow the action.',
                },
                {
                  id: 'c',
                  label: 'ec2:DescribeInstances succeeds because Organization SCP and Session Policy both allow it',
                  detail: 'Session Policies override Permissions Boundaries whenever STS credentials are minted.',
                },
                {
                  id: 'd',
                  label: 'All three actions succeed because AdministratorAccess (*:*) grants full account rights',
                  detail: 'Identity-based wildcard policies take precedence unless an Explicit Deny matches.',
                },
              ]}
              correctId="b"
              explanation="Every active guardrail layer—Organization Service Control Policy (SCP), Permissions Boundary, Session Policy, and Identity Policy—must independently permit the action (intersection, not union). Only s3:GetObject appears in all four: iam:PassRole is blocked by the SCP and Session Policy, while ec2:DescribeInstances is blocked by the Permissions Boundary."
            />
          ),
          notes: (
            <>
              <p>
                Solve this systematically by writing down each policy set and taking their intersection:{' '}
                <code>SCP ∩ Boundary ∩ Session ∩ Identity</code>.
              </p>
              <p>
                That gives:{' '}
                <code>&#123;s3:*, ec2:*&#125; ∩ &#123;s3:*, iam:PassRole&#125; ∩ &#123;s3:GetObject, ec2:DescribeInstances&#125; ∩ &#123;*:*&#125;</code>.
                Evaluating each candidate: <strong>Option A</strong> (<code>iam:PassRole</code>) fails because SCPs
                apply to <em>every</em> principal in a member account (not just root) and both the SCP and Session
                Policy omit <code>iam:PassRole</code>. <strong>Option C</strong> (<code>ec2:DescribeInstances</code>)
                fails because Session Policies never override a Permissions Boundary, and the Boundary omits{' '}
                <code>ec2:*</code>. <strong>Option D</strong> fails because <code>*:*</code> on an Identity Policy can
                never jump past a guardrail ceiling. Only <strong>Option B</strong> (<code>s3:GetObject</code>) appears
                in all four layers.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
