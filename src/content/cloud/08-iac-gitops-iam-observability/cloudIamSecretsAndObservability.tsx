import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { IacDriftAndGitOpsLab } from './labs/IacDriftAndGitOpsLab';

function IamEvaluationLatticeSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cloud Identity and Access Management multi-layer policy evaluation intersection from Explicit Deny and Service Control Policy down to Identity and Permission Boundary"
    >
      <defs>
        <marker id="iam-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="iam-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
        Cloud IAM Authorization Lattice: Allow = (Intersection of All Layers) ∧ ¬(Any Explicit Deny)
      </text>
      <text x="814" y="28" textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Default-Deny Base State
      </text>

      {[
        { x: 24, title: '1. Explicit Deny', sub: 'Any Layer (SCP/Id/Res)', foot: 'Short-circuit → DENY', tone: 'danger' },
        { x: 184, title: '2. Org SCP', sub: 'Account / OU Ceiling', foot: 'Guardrail (no grant)', tone: 'warn' },
        { x: 344, title: '3. Perm Boundary', sub: 'Max Role Ceiling', foot: 'Delegates safely', tone: 'purple' },
        { x: 504, title: '4. Session Policy', sub: 'STS AssumeRole Cap', foot: 'Scoped runtime token', tone: 'accent' },
        { x: 664, title: '5. Identity/Res', sub: 'Explicit Allow Required', foot: 'ALLOW only if all pass', tone: 'ok' },
      ].map((b, idx) => {
        const toneMap: Record<string, { fill: string; stroke: string; text: string }> = {
          danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
          warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
          purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
          accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
          ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
        };
        const c = toneMap[b.tone];
        return (
          <g key={b.title}>
            <rect x={b.x} y="50" width="144" height="92" rx="7" fill={c.fill} stroke={c.stroke} strokeWidth="1.6" />
            <text x={b.x + 72} y="73" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {b.title}
            </text>
            <text x={b.x + 72} y="95" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {b.sub}
            </text>
            <text x={b.x + 72} y="122" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={c.text}>
              {b.foot}
            </text>
            {idx < 4 && (
              <line
                x1={b.x + 144}
                y1="96"
                x2={b.x + 158}
                y2="96"
                stroke="var(--ok)"
                strokeWidth="1.8"
                markerEnd="url(#iam-arr-ok)"
              />
            )}
          </g>
        );
      })}

      {/* Bottom Concrete Example */}
      <rect x="24" y="154" width="784" height="60" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="171" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Worked Evaluation: Developer attaches AdministratorAccess (*:*) to a Lambda Role in Prod OU
      </text>
      <text x="38" y="188" fontSize="9" fill="var(--text-secondary)">
        SCP explicitly denies iam:Delete* and regions ≠ us-east-1 → Effective Privilege = (*:* ∩ Prod OU SCP)
      </text>
      <text x="38" y="203" fontSize="9" fill="var(--text-secondary)">
        Result: Zero Key Management Service (KMS) / IAM deletions and zero unauthorized regions.
      </text>
    </svg>
  );
}

function KmsEnvelopeEncryptionSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two-tier KMS Envelope Encryption separating root Customer Managed Key inside HSM from local Data Encryption Key AES-GCM encryption"
    >
      <defs>
        <marker id="kms-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="kms-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Cloud KMS HSM Boundary */}
      <rect x="14" y="10" width="356" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        A. Cloud KMS (FIPS 140-3 HSM Boundary)
      </text>
      <text x="28" y="48" fontSize="9.3" fill="var(--text-muted)">
        Root Customer Managed Key (CMK / KEK) NEVER exported
      </text>

      <rect x="28" y="64" width="328" height="68" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="192" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Root Key (CMK / KEK) inside HSM
      </text>
      <text x="192" y="102" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        GenerateDataKey(KeyId, EncryptionContext)
      </text>
      <text x="192" y="118" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        AAD Bound: {"{\"tenant\": \"acct-42\"}"}
      </text>

      <rect x="28" y="146" width="328" height="64" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="192" y="166" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        KMS API Quota Cliff: 5,500–10,000 req/s/region
      </text>
      <text x="192" y="184" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Calling KMS per 1 KB row at 50k RPS throttles instantly!
      </text>
      <text x="192" y="199" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Fix: Cache Plaintext DEK in RAM (TTL 5m / max 10k msgs)
      </text>

      {/* Arrow */}
      <line x1="370" y1="98" x2="410" y2="98" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#kms-arr-accent)" />
      <text x="390" y="88" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        256b DEK
      </text>

      {/* Right: Application Host Local Memory & Storage */}
      <rect x="414" y="10" width="412" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="428" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. App Process Local AEAD &amp; Ciphertext Storage
      </text>
      <text x="428" y="48" fontSize="9.3" fill="var(--text-muted)">
        Fast local AES-256-GCM at GB/s CPU AES-NI hardware speeds
      </text>

      <rect x="428" y="64" width="184" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="520" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Plaintext DEK (RAM)
      </text>
      <text x="520" y="102" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Encrypts payload locally
      </text>
      <text x="520" y="118" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Zeroed after TTL / limit
      </text>

      <rect x="628" y="64" width="184" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="720" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Encrypted DEK (Blob)
      </text>
      <text x="720" y="102" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Wrapped by KEK in HSM
      </text>
      <text x="720" y="118" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Stored beside ciphertext
      </text>

      <line x1="520" y1="136" x2="572" y2="154" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#kms-arr-ok)" />
      <line x1="720" y1="136" x2="668" y2="154" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#kms-arr-ok)" />

      <rect x="428" y="156" width="384" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="620" y="176" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Envelope: [Encrypted DEK] + [Nonce] + [AES-GCM Ciphertext]
      </text>
      <text x="620" y="195" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Decrypt checks IAM + EncryptionContext (stops ciphertext swap)
      </text>
    </svg>
  );
}

function OtelTailSamplingSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="OpenTelemetry Collector architecture contrasting Head-Based Sampling that drops rare errors versus stateful Trace-ID Tail-Based Sampling"
    >
      <defs>
        <marker id="otel-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="otel-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
        Fleet OpenTelemetry (OTel) Collector Pipeline: Head-Based vs. Tail-Based Trace Sampling
      </text>
      <text x="814" y="28" textAnchor="end" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        OTel Protocol (OTLP) · DaemonSet + Gateway
      </text>

      {/* Nodes */}
      <rect x="24" y="52" width="146" height="86" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="97" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. App OTel SDK
      </text>
      <text x="97" y="93" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Emits Spans, Logs,
      </text>
      <text x="97" y="108" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Metrics + TraceCtx
      </text>
      <text x="97" y="126" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Head 1% = blind!
      </text>

      <line x1="170" y1="95" x2="196" y2="95" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#otel-arr-accent)" />

      <rect x="198" y="52" width="174" height="86" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="285" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Node DaemonSet
      </text>
      <text x="285" y="93" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        memory_limiter + batch
      </text>
      <text x="285" y="108" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        LoadBalanceExporter:
      </text>
      <text x="285" y="126" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        hash(trace_id) % N
      </text>

      <line x1="372" y1="95" x2="398" y2="95" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#otel-arr-accent)" />

      <rect x="400" y="52" width="218" height="86" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="509" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Gateway Tail-Sampler
      </text>
      <text x="509" y="93" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Buffers all spans 15–30 s
      </text>
      <text x="509" y="108" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        in RAM until root finishes
      </text>
      <text x="509" y="126" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        100% errors + p99 &gt; 500ms
      </text>

      <line x1="618" y1="95" x2="644" y2="95" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#otel-arr-ok)" />

      <rect x="646" y="52" width="168" height="86" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="730" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. Trace / Metrics Store
      </text>
      <text x="730" y="93" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        100% fault visibility
      </text>
      <text x="730" y="108" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        1% healthy baseline
      </text>
      <text x="730" y="126" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~95% storage saved
      </text>

      {/* Footer compare */}
      <rect x="24" y="152" width="790" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="172" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Why Trace-ID Consistent Hashing Is Mandatory in Step 2:
      </text>
      <text x="38" y="191" fontSize="9" fill="var(--text-secondary)">
        Microservice A (Pod 1) and B (Pod 9) emit spans for the same trace_id. Random round-robin across Gateways splits spans and breaks tail decisions!
      </text>
    </svg>
  );
}

export const cloudIamSecretsAndObservabilityTopic: Topic = {
  id: 'cloud-iam-secrets-observability',
  number: '8.2',
  title: 'Cloud IAM, KMS Secrets & Fleet OpenTelemetry Pipelines',
  summary:
    'Master multi-layer Cloud IAM authorization lattices, OIDC workload federation, KMS Envelope Encryption with DEK caching, high-cardinality metric bounds, tail-based OTel sampling, and the interactive Staff synthesis lab.',
  status: 'ready',
  sections: [
    {
      id: 'cloud-iam-oidc-scp-guardrails',
      number: '8.2.1',
      title: 'Cloud IAM Policy Lattice, OIDC Workload Identity & SCP Guardrails',
      depth: 'mechanism',
      summary:
        'Evaluate multi-layer Cloud Identity and Access Management (IAM) policy intersections, replace static long-lived credentials with OpenID Connect (OIDC) workload identity federation, and enforce Organization Service Control Policy (SCP) ceilings.',
      prerequisites: ['Chapter 1 (Shared Responsibility Model & IMDSv2)'],
      terms: [
        'Identity and Access Management (IAM)',
        'Service Control Policy (SCP)',
        'OpenID Connect (OIDC)',
        'Confused Deputy Attack',
      ],
      slides: [
        {
          id: 'iam-policy-evaluation-lattice',
          title: 'Cloud IAM Evaluation Logic: Explicit Deny, SCPs & Permission Boundaries',
          subtitle:
            'How Organization SCPs, OUs, and Permission Boundaries intersect with Identity Policies to cap access',
          tag: 'Mechanism · Authorization Lattice',
          fragments: 2,
          takeaway:
            'An API call succeeds if and only if ZERO layers issue an Explicit Deny AND every applicable boundary layer (SCP, Permission Boundary, Session Policy, Identity/Resource Policy) grants an Allow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Key Terms On-Canvas (Section 8.2.1)</div>
                <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <strong>IAM (Identity and Access Management)</strong> governs which principals (users, roles,
                  services) can invoke which cloud API actions on which resources.{' '}
                  <strong>SCP (Service Control Policy)</strong> is an organization-level guardrail attached to accounts
                  or <strong>OUs (Organizational Units)</strong> that sets maximum allowed permissions.{' '}
                  <strong>STS (Security Token Service)</strong> issues short-lived temporary session credentials when a
                  workload assumes an IAM role, and a <strong>Permission Boundary</strong> caps the maximum privileges
                  a delegated role can ever exercise.
                </p>
              </div>
              <IamEvaluationLatticeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Guardrails Never Grant Privileges</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A common misconception is that an Organization SCP or Role Permission Boundary grants access. In
                      reality, both act strictly as <strong>intersection caps</strong>: even if an SCP allows{' '}
                      <code>s3:*</code>, an identity without an identity-policy <code>Allow</code> is still denied by
                      default.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Safe Self-Service Role Delegation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Platform teams let app teams run <code>iam:CreateRole</code> inside dev/prod accounts ONLY if an
                      IAM condition requires attaching a fixed <strong>Permission Boundary</strong>—preventing
                      privilege escalation even if the developer writes <code>Action: "*"</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the 5-stage authorization pipeline in the diagram from left to right. Every cloud API request
                starts in an implicit <strong>Default-Deny</strong> state and passes through five sequential checks: (1)
                an <strong>Explicit Deny</strong> in any layer immediately short-circuits to <code>DENY</code>; (2) the
                Organization <strong>SCP</strong> verifies the account and region are within corporate guardrails; (3)
                any attached <strong>Permission Boundary</strong> caps the role’s maximum ceiling; (4) any{' '}
                <strong>STS Session Policy</strong> narrows the temporary token; and (5) an explicit{' '}
                <strong>Allow</strong> must exist in the Identity or Resource Policy.
              </p>
              <p>
                Look at the worked example at the bottom: even if a developer attaches{' '}
                <code>AdministratorAccess (*:*)</code> to a Lambda role in the Prod OU, the Prod OU SCP explicitly denies{' '}
                <code>iam:Delete*</code> and non-<code>us-east-1</code> regions—so the effective privilege is the
                intersection <code>(*:* ∩ Prod OU SCP)</code>. Remember the special AWS rule for{' '}
                <strong>cross-account access</strong>: calling a bucket or KMS key in another account requires an
                explicit <code>Allow</code> in <em>both</em> the caller’s identity policy and the target resource
                policy, whereas same-account access succeeds if either grants an allow (and no boundary/SCP denies).
              </p>
            </>
          ),
          terms: ['Identity and Access Management (IAM)', 'Service Control Policy (SCP)'],
          references: [
            {
              label: 'AWS IAM Policy Evaluation Logic',
              authors: 'Amazon Web Services',
              venue: 'docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html',
            },
          ],
        },
        {
          id: 'workload-identity-oidc-sequence',
          title: 'Eliminating Static Keys with OIDC Workload Identity Federation',
          subtitle:
            'Exchanging short-lived OIDC tokens at Cloud STS for 15-minute credentials with strict anti-confused-deputy checks',
          tag: 'Mechanism · Zero-Trust Federation',
          fragments: 0,
          takeaway:
            'OIDC federation exchanges cryptographically signed workload JWTs for 15-minute STS tokens scoped to exact repo/Pod claims, eliminating static secret sprawl and key-rotation incidents.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Federation Acronyms On-Canvas</div>
                <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <strong>OIDC (OpenID Connect)</strong> is an identity verification layer on top of OAuth 2.0 that lets
                  CI runners or Kubernetes clusters prove workload identity without shared passwords.{' '}
                  <strong>JWT (JSON Web Token)</strong> is a signed, time-bounded token carrying claims (
                  <code>iss</code>, <code>aud</code>, <code>sub</code>, <code>exp</code>) verified against public{' '}
                  <strong>JWKS (JSON Web Key Set)</strong> keys.{' '}
                  <strong>IRSA (IAM Roles for Service Accounts)</strong> is the Kubernetes mechanism where Kubelet
                  projects a bound ServiceAccount OIDC JWT into a Pod so that Pod exchanges it at{' '}
                  <strong>STS (Security Token Service)</strong> for its own scoped IAM role instead of inheriting the
                  host node’s broad permissions.
                </p>
              </div>
              <SequenceDiagram
                title="OIDC Workload Identity Federation (CI / K8s IRSA Pod → Cloud STS)"
                actors={[
                  { id: 'pod', label: 'Workload / CI', sublabel: 'IRSA Pod or GitHub Runner' },
                  { id: 'idp', label: 'OIDC Issuer', sublabel: 'kube-apiserver / GitHub' },
                  { id: 'sts', label: 'Cloud STS', sublabel: 'AssumeRoleWithWebIdentity' },
                  { id: 'res', label: 'KMS / S3', sublabel: 'Target Cloud API' },
                ]}
                steps={[
                  {
                    from: 'pod',
                    to: 'idp',
                    label: 'Request signed short-lived OIDC JWT (aud=sts)',
                    detail:
                      'No AWS_ACCESS_KEY_ID is stored on disk or in CI secrets! The OIDC Identity Provider signs claims: iss, aud, sub="repo:acme/pay:ref:refs/heads/main", exp=+5m.',
                    kind: 'normal',
                  },
                  {
                    from: 'idp',
                    to: 'pod',
                    label: 'Return RSA/ECDSA signed JWT token',
                    detail:
                      'Under IRSA, Kubelet projects a bound ServiceAccount token with 1h TTL via ProjectedVolume; GitHub mints a per-job OIDC JWT.',
                    kind: 'return',
                  },
                  {
                    from: 'pod',
                    to: 'sts',
                    label: 'Call STS AssumeRoleWithWebIdentity(JWT, RoleArn)',
                    detail:
                      'Cloud STS fetches the issuer public JWKS keys, verifies JWT signature and expiry, and evaluates the IAM Role Trust Policy conditions.',
                    cost: '~12 ms',
                    kind: 'normal',
                  },
                  {
                    from: 'sts',
                    to: 'pod',
                    label: 'Issue ephemeral credentials (AccessKey + SessionToken, 15m TTL)',
                    detail:
                      'Even if leaked in logs, the token expires automatically in 15 min and cannot exceed the Role + Session + SCP intersection.',
                    kind: 'return',
                  },
                  {
                    from: 'pod',
                    to: 'sts',
                    label: 'FAULT TEST: Forked PR presents sub="...pull_request" → 403',
                    detail:
                      'Because the Trust Policy requires StringEquals on exact sub and aws:SourceArn, forked PRs or confused-deputy cross-tenant relays fail at STS.',
                    kind: 'fault',
                  },
                  {
                    from: 'pod',
                    to: 'res',
                    label: 'Access KMS/S3 under ephemeral IAM role session',
                    detail:
                      'CloudTrail logs the exact federated sub identity for non-repudiable forensics.',
                    kind: 'normal',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 6-step federation exchange above. In steps 1–2, neither the Kubernetes Pod (via{' '}
                <strong>IRSA</strong>) nor the GitHub Actions runner holds a static cloud key; instead, it requests a
                short-lived signed OIDC JWT whose <code>sub</code> claim identifies the exact ServiceAccount or git
                branch. In steps 3–4, Cloud <strong>STS</strong> validates that JWT signature against the issuer’s
                public JWKS endpoint and returns 15-minute temporary credentials.
              </p>
              <p>
                Step 5 highlights the critical security check: always include <code>aws:SourceArn</code> or{' '}
                <code>aws:SourceAccount</code> plus tight <code>sub</code> claims (such as{' '}
                <code>repo:org/repo:environment:prod</code> or{' '}
                <code>system:serviceaccount:payments:checkout</code>) in your IAM Role Trust Policy. Leaving{' '}
                <code>sub</code> as a wildcard like <code>repo:org/*</code> lets any feature branch or forked PR assume
                the production deploy role! Step 6 shows the audit payoff: CloudTrail records the federated{' '}
                <code>sub</code> on every KMS or S3 API call.
              </p>
              <Callout kind="pitfall" title="Cross-Service Confused Deputy Hazard">
                Whenever granting a cloud service principal (e.g., <code>sns.amazonaws.com</code> or a SaaS vendor
                role) permission to assume a role or decrypt KMS, omitting <code>aws:SourceAccount</code> /{' '}
                <code>sts:ExternalId</code> lets another tenant trigger that shared service to act on your resources.
              </Callout>
            </>
          ),
          terms: ['OpenID Connect (OIDC)', 'Confused Deputy Attack'],
          references: [
            {
              label: 'AWS IAM Confused Deputy Prevention & OIDC Federation',
              authors: 'Amazon Web Services',
              venue: 'docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html',
            },
          ],
        },
        {
          id: 'iam-scp-policy-walkthrough',
          title: 'Worked Policy Evaluator: Trust Conditions, SCPs & Explicit Deny',
          subtitle:
            'Tracing an IAM + OIDC authorization request in Python to verify why intersection caps beat flat role lists',
          tag: 'Mechanism · Policy Engine',
          fragments: 0,
          takeaway:
            'Evaluating Explicit Deny first, then requiring Allow in Identity Policy AND SCP AND Trust Claim conditions prevents privilege escalation across multi-account fleets.',
          visual: (
            <CodeWalkthrough
              title="IAM Policy Lattice & OIDC Claim Evaluator"
              filename="iam_eval.py"
              language="python"
              code={`def evaluate_iam(req, scp_allows, scp_denies, id_allows, id_denies, boundary):
    # 1. Explicit Deny in ANY layer immediately rejects (highest precedence)
    if req.action in scp_denies or req.action in id_denies:
        return "DENY (Explicit Deny)"

    # 2. Organization SCP + Role Permission Boundary must NOT block action
    if req.region not in scp_allows.regions or req.action not in scp_allows.actions:
        return "DENY (Blocked by Organization SCP)"
    if boundary is not None and req.action not in boundary:
        return "DENY (Exceeds Permission Boundary)"

    # 3. OIDC STS Federation must match exact repo + branch/env claim
    if req.auth_kind == "oidc":
        if req.jwt_aud != "sts.amazonaws.com" or req.jwt_sub != req.expected_sub:
            return "DENY (OIDC Claim Mismatch / Confused Deputy)"

    # 4. Default-deny unless Identity Policy explicitly allows
    return "ALLOW" if req.action in id_allows else "DENY (Implicit Default Deny)"`}
              steps={[
                {
                  title: 'Explicit Deny short-circuit',
                  lines: [2, 3, 4],
                  tag: 'PRECEDENCE',
                  explanation:
                    'No Allow anywhere in the account can override an Explicit Deny in an SCP, Resource Policy, or Identity Policy. Use Explicit Deny for break-glass invariants like blocking kms:ScheduleKeyDeletion.',
                },
                {
                  title: 'SCP and Permission Boundary ceilings',
                  lines: [6, 7, 8, 9, 10],
                  tag: 'GUARDRAILS',
                  explanation:
                    'Even when a developer attaches AdministratorAccess (*:*) to id_allows, restricted regions or actions missing from the SCP or Permission Boundary are rejected.',
                },
                {
                  title: 'Cryptographic OIDC claim verification',
                  lines: [12, 13, 14, 15],
                  tag: 'FEDERATION',
                  explanation:
                    'Checking both aud and exact sub stops forked pull requests or cross-tenant SaaS callers from exchanging an unrelated valid JWT for your production role.',
                },
                {
                  title: 'Default-deny base state',
                  lines: [17, 18],
                  tag: 'LEAST PRIVILEGE',
                  explanation:
                    'If no explicit Allow matches after surviving every ceiling check, access fails closed.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through <code>evaluate_iam</code> in <code>iam_eval.py</code> line by line to internalize the
                boolean lattice <code>Allow = ¬AnyExplicitDeny ∧ SCP ∧ Boundary ∧ OIDC_Trust ∧ Identity</code>:
              </p>
              <ol>
                <li>
                  <strong>Lines 2–4 (Explicit Deny Short-Circuit):</strong> Any matching deny in <code>scp_denies</code>{' '}
                  or <code>id_denies</code> immediately returns <code>DENY</code> regardless of how many{' '}
                  <code>Allow</code> statements exist elsewhere. Platform teams use this to lock down break-glass
                  invariants such as denying <code>kms:ScheduleKeyDeletion</code> or disabling CloudTrail.
                </li>
                <li>
                  <strong>Lines 6–10 (Guardrail Ceilings):</strong> Even if a role’s <code>id_allows</code> contains{' '}
                  <code>*:*</code>, the request is rejected if the target region or action falls outside the
                  Organization <code>scp_allows</code> or the role’s <code>boundary</code>.
                </li>
                <li>
                  <strong>Lines 12–15 (OIDC Claim Verification):</strong> Before trusting federated callers, STS checks
                  both the JWT audience (<code>aud</code>) and the exact subject claim (<code>sub</code>), stopping
                  forked PRs or confused-deputy relays before policy evaluation proceeds.
                </li>
                <li>
                  <strong>Lines 17–18 (Implicit Default Deny):</strong> Only after surviving all denials, ceilings, and
                  trust checks does the evaluator check <code>req.action in id_allows</code>—failing closed if absent.
                </li>
              </ol>
            </>
          ),
          terms: ['Permission Boundary', 'Service Control Policy (SCP)'],
        },
      ],
    },
    {
      id: 'kms-envelope-encryption-and-otel',
      number: '8.2.2',
      title: 'KMS Envelope Encryption & Fleet OpenTelemetry Pipelines',
      depth: 'internals',
      summary:
        'Trace two-tier Key Management Service (KMS) Envelope Encryption inside Federal Information Processing Standards (FIPS) 140-3 Hardware Security Modules (HSMs), and engineer OpenTelemetry (OTel) pipelines resilient to metric cardinality explosions and trace head-sampling blind spots.',
      prerequisites: ['Section 8.2.1 (IAM & KMS Access Boundaries)'],
      terms: [
        'KMS Envelope Encryption',
        'Data Encryption Key (DEK)',
        'Tail-Based Sampling',
        'Metric Cardinality Explosion',
      ],
      slides: [
        {
          id: 'kms-envelope-encryption-internals',
          title: 'KMS Envelope Encryption, AEAD Context & DEK Caching Internals',
          subtitle:
            'Keeping root keys inside FIPS 140-3 HSMs while cached Data Encryption Keys run fast local AES-GCM encryption',
          tag: 'Internals · Cloud Cryptography',
          fragments: 2,
          takeaway:
            'Envelope encryption decouples HSM key custody (KEK) from high-throughput bulk AES-256-GCM encryption (DEK), while local DEK caching prevents hitting KMS 5,500–10,000 RPS API quotas.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Cryptography Acronyms On-Canvas (Section 8.2.2)</div>
                <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  <strong>KMS (Key Management Service)</strong> protects root keys inside tamper-resistant{' '}
                  <strong>FIPS 140-3 HSMs (Hardware Security Modules)</strong>. A{' '}
                  <strong>CMK (Customer Managed Key) / KEK (Key Encryption Key)</strong> is the root key that never
                  leaves the HSM and is used only to wrap data keys. A <strong>DEK (Data Encryption Key)</strong> is
                  the fast symmetric key used locally in app RAM to encrypt payloads.{' '}
                  <strong>AEAD (Authenticated Encryption with Associated Data)</strong> (such as AES-256-GCM) binds
                  ciphertext integrity to unencrypted <code>EncryptionContext</code> metadata.
                </p>
              </div>
              <KmsEnvelopeEncryptionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Two Key Tiers + AEAD Context?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      KMS payloads cap at 4 KiB and cross a network RPC. Calling <code>GenerateDataKey</code> yields a
                      256-bit plaintext DEK plus an HSM-wrapped ciphertext DEK stored beside the data. Passing{' '}
                      <code>EncryptionContext</code> (Additional Authenticated Data, AAD, e.g.{' '}
                      <code>tenant_id=42</code>) binds the wrapped DEK cryptographically so an attacker cannot copy
                      Tenant A’s ciphertext row into Tenant B’s database column.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. KMS Quota Math &amp; Local DEK Caching
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      At <code>50,000 req/s</code>, calling KMS <code>Decrypt</code> per request exceeds a regional{' '}
                      <code>10,000 req/s</code> quota by <code>5×</code>, failing requests with{' '}
                      <code>ThrottlingException</code>. Caching each DEK in app RAM with a bounded TTL (e.g., 5 min)
                      and max message count (e.g., 10,000 encryptions with fresh 96-bit AES-GCM nonces) shrinks KMS RPCs
                      by <code>1,000×–10,000×</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two halves of the diagram above. On the left (Panel A), the root{' '}
                <strong>CMK / KEK</strong> stays permanently inside Cloud KMS’s FIPS 140-3 HSM boundary. When the
                application calls <code>GenerateDataKey(KeyId, EncryptionContext)</code>, the HSM returns two copies of a
                fresh 256-bit <strong>DEK</strong>: a plaintext DEK for immediate RAM use and an HSM-encrypted DEK blob
                bound to the AAD context (<code>{'{"tenant": "acct-42"}'}</code>). Notice the quota cliff box: KMS
                throttles around 5,500–10,000 req/s per region, so hitting KMS on every row at 50k RPS fails instantly.
              </p>
              <p>
                On the right (Panel B), the application caches the plaintext DEK in RAM with a strict TTL (e.g., 5 min)
                and message cap (e.g., 10,000 encryptions), encrypting arbitrary-size payloads locally with AES-256-GCM
                at GB/s hardware AES-NI speed and storing <code>[Encrypted DEK] + [Nonce] + [Ciphertext]</code>.{' '}
                <strong>Critical nonce invariant:</strong> never reuse a 96-bit nonce/IV with the same DEK! Under random
                96-bit nonces, NIST SP 800-38D requires rotating the DEK well before <span className="mono">2³²</span>{' '}
                (~4.29 billion) invocations—capping at 10,000–1,000,000 messages or 5 minutes keeps collision risk
                negligible and bounds memory exposure.
              </p>
            </>
          ),
          terms: ['KMS Envelope Encryption', 'Data Encryption Key (DEK)'],
          references: [
            {
              label: 'AWS KMS Cryptographic Details & Envelope Encryption',
              authors: 'Amazon Web Services',
              venue: 'docs.aws.amazon.com/kms/latest/developerguide/concepts.html',
            },
          ],
        },
        {
          id: 'otel-collector-pipeline-and-sampling',
          title: 'Fleet OpenTelemetry (OTel) Collector Pipeline & Tail-Based Sampling',
          subtitle:
            'Running Node DaemonSet agents into Trace-ID-sharded Gateway Collectors to keep 100% of fault traces without drowning storage',
          tag: 'Internals · Telemetry Pipelines',
          fragments: 2,
          takeaway:
            'Head-based 1% sampling drops 99% of production errors before failure is even known; tail-based sampling buffers spans by trace_id in a stateful Gateway tier to retain 100% of errors and high-latency outliers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <OtelTailSamplingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Two-Tier DaemonSet → Gateway Topology</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Node-local <strong>OTel (OpenTelemetry)</strong> DaemonSets receive local{' '}
                      <strong>OTLP (OpenTelemetry Protocol)</strong> spans over localhost, enforce{' '}
                      <code>memory_limiter</code> backpressure (preventing collector Out-of-Memory (OOM) crashes from
                      stalling apps), batch records, and route spans via <code>loadbalancing</code> exporter hashing on{' '}
                      <code>trace_id</code> so all spans of one distributed request land on the exact same Gateway pod.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Tail-Sampling Decision Policy &amp; RAM Sizing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose a fleet emits <code>100,000 spans/s</code> (~2 KB/span = 200 MB/s). With a{' '}
                      <code>decision_wait = 15 s</code> buffer window, Gateway Collectors hold{' '}
                      <code>200 MB/s × 15 s = 3.0 GB</code> of active span state across the ring, keeping 100% of{' '}
                      <code>status=ERROR</code> and <code>latency &gt; 500 ms</code> traces plus 1% baseline healthy
                      traces.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the 4-stage pipeline in the diagram from left to right. In <strong>Step 1</strong>, application
                services emit OpenTelemetry (OTel) spans over OTLP; doing 1% head-based sampling here flips a coin before
                the request finishes, throwing away 99% of errors. Instead, <strong>Step 2</strong> forwards 100% of
                spans to a node-local DaemonSet Collector, which runs <code>memory_limiter</code> first, batches spans,
                and hashes on <code>trace_id % N</code> so spans from Pod 1 and Pod 9 belonging to the same request always
                converge on the exact same Gateway pod (random round-robin would split traces and break tail decisions!).
              </p>
              <p>
                In <strong>Step 3</strong>, stateful Gateway Tail-Samplers buffer spans in RAM for 15–30 seconds until the
                root span completes, retaining 100% of error and slow traces (&gt; 500 ms) plus a 1% healthy baseline—
                cutting storage ~95% in <strong>Step 4</strong>. Always keep <code>memory_limiter</code> first in every
                Collector pipeline: during an outage retry storm when span volume spikes 10×, shedding excess telemetry
                cleanly prevents cgroup OOMKills and CrashLoopBackOff right when operators need traces most.
              </p>
            </>
          ),
          terms: ['Tail-Based Sampling', 'OpenTelemetry (OTel)'],
          references: [
            {
              label: 'OpenTelemetry Collector Architecture & Tail Sampling Processor',
              authors: 'OpenTelemetry Authors (CNCF)',
              venue: 'opentelemetry.io/docs/collector/',
            },
          ],
        },
        {
          id: 'otel-high-cardinality-explosion',
          title: 'High-Cardinality Metric Explosion Trap & TSDB Memory Bounds',
          subtitle:
            'Quantifying TSDB out-of-memory crashes when unbounded user IDs or UUIDs leak into metric labels',
          tag: 'Internals · Cardinality Math',
          fragments: 0,
          takeaway:
            'Metric series count grows multiplicatively as C = ∏|L_i|; never attach unbounded IDs (user_id, request_id, pod_uid) to metrics—carry them in logs, traces, or Exemplars instead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">TSDB (Time-Series Database) Memory Model</div>
                <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  A <strong>TSDB (Time-Series Database)</strong> such as Prometheus or Mimir indexes every unique
                  combination of metric name plus label key-value pairs in an in-memory head block and{' '}
                  <strong>WAL (Write-Ahead Log)</strong>. Every distinct label tuple creates a new active time series.
                </p>
              </div>
              <MetricChart
                title="Active TSDB Series & Estimated Head RAM by Metric Label Schema (50 Services × 12 Histogram Buckets)"
                defaultScale="log"
                items={[
                  {
                    label: 'Safe: {svc, method, code}',
                    sublabel: '50 × 4 × 5 × 12 buckets',
                    value: 12000,
                    displayValue: '12,000 series (~96 MB RAM)',
                    tone: 'ok',
                  },
                  {
                    label: 'Warn: + {az, pod_name} churn',
                    sublabel: '× 3 AZs × 20 restarts/day',
                    value: 720000,
                    displayValue: '720k series (~5.8 GB RAM)',
                    tone: 'warn',
                  },
                  {
                    label: 'Fatal: + {user_id} (100k)',
                    sublabel: 'Unbounded customer ID label',
                    value: 120000000,
                    displayValue: '120M series (~960 GB OOM!)',
                    tone: 'danger',
                  },
                ]}
                footnote="Approximate Prometheus TSDB head footprint ~8 KiB/active series (chunk buffers + inverted posting lists)."
              />
              <Derivation
                title="TSDB Active Series Cardinality & Memory Explosion Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Multiplicative Label Cartesian Product',
                    tex: 'C = |M| \\times B_{\\text{hist}} \\times \\prod_{i=1}^{k} |L_i|',
                    note: 'Every unique tuple of metric name M, histogram bucket le (B_hist ≈ 12), and label values L_i allocates an independent time series.',
                  },
                  {
                    label: 'TSDB Head-Block RAM & Inverted Index Footprint',
                    tex: '\\text{RAM}_{\\text{head}} \\approx C \\times (s_{\\text{chunk}} + s_{\\text{postings}}) \\;\\approx\\; C \\times 8\\text{ KiB}',
                    note: 'With 120M active series, Prometheus requires ~960 GiB of head RAM plus massive Write-Ahead Log (WAL) replay times on restart—causing instant OOMKill.',
                  },
                  {
                    label: 'Correct Boundary: Exemplars Instead of Metric Labels',
                    tex: '\\text{Metric} \\xrightarrow{\\text{low-card }(route, status)} \\text{Exemplar}(trace\\_id, user\\_id) \\xrightarrow{} \\text{Tail Trace}',
                    note: 'Keep metric labels strictly bounded (|L_i| ≤ 50, e.g. HTTP route template /orders/{id}, never /orders/98412) and attach trace_id via Prometheus Exemplars.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three log-scale bars in the chart alongside the 3-step derivation below it:
              </p>
              <ol>
                <li>
                  <strong>Bar 1 &amp; Step 1 (Cartesian Product):</strong> With 50 services, 4 HTTP methods, 5 status
                  codes, and 12 histogram buckets, total series count is{' '}
                  <code>50 × 4 × 5 × 12 = 12,000</code> series—costing just ~96 MB of TSDB head RAM.
                </li>
                <li>
                  <strong>Bar 2 &amp; Step 2 (Memory Multiplier at ~8 KiB/series):</strong> Simply adding{' '}
                  <code>az</code> and ephemeral <code>pod_name</code> labels across 20 daily pod restarts multiplies
                  active series 60× to 720k (~5.8 GB RAM). Adding an unbounded <code>user_id</code> (100k users) jumps
                  to 120 million series (~960 GB RAM) plus huge WAL replay times—instantly OOMKilling Prometheus!
                </li>
                <li>
                  <strong>Step 3 (The Exemplar Escape Hatch):</strong> Keep metric labels strictly bounded (parameterized
                  route templates like <code>/api/v1/users/:id/orders</code>, never raw URLs or 404 scanner paths) and
                  attach sample <code>trace_id</code> links via <strong>Prometheus Exemplars</strong> so engineers can
                  jump from a p99 spike straight to the tail-sampled trace.
                </li>
              </ol>
            </>
          ),
          terms: ['Metric Cardinality Explosion', 'Prometheus Exemplars'],
        },
        {
          id: 'check-iam-kms-otel-internals',
          title: 'Diagnostic Check: KMS Quotas & OpenTelemetry Sampling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Use local DEK caching with EncryptionContext for KMS scale, keep metric labels bounded, and hash by trace_id for OTel tail-based error capture.',
          visual: (
            <CheckQuestion
              scenario="A checkout service encrypts 30,000 payloads/s by calling KMS GenerateDataKey on every request and exports an OpenTelemetry histogram labeled with `trace_id` alongside 1% head-based trace sampling."
              prompt="Which failure combination accurately predicts what breaks in production?"
              options={[
                {
                  id: 'a',
                  label: 'KMS caches plaintext payloads in the HSM, while 1% head sampling retains 100% of 5xx error traces',
                  detail: 'Head sampling buffers spans until completion before deciding whether to drop.',
                },
                {
                  id: 'b',
                  label: 'AES-256-GCM nonces expire after 15 min like STS tokens, forcing ArgoCD to roll back the Deployment',
                  detail: 'KMS EncryptionContext triggers automatic GitOps rollbacks on quota warnings.',
                },
                {
                  id: 'c',
                  label: '30k req/s exceeds KMS quota (ThrottlingException), `trace_id` metric labels OOM the TSDB, and 1% head sampling drops 99% of error traces',
                  detail: 'Fix with local DEK caching, low-cardinality labels + Exemplars, and trace_id-sharded tail-based sampling.',
                },
                {
                  id: 'd',
                  label: 'OIDC JWTs exceed the 4 KiB KMS payload cap so SCP blocks all Prometheus scrapes',
                  detail: 'SCPs evaluate PromQL metric cardinality before allowing TSDB scrapes.',
                },
              ]}
              correctId="c"
              explanation="Calling KMS at 30,000 RPS blows past regional GenerateDataKey limits (~5,500–10,000 RPS), whereas Envelope Encryption with local DEK caching reduces KMS calls by orders of magnitude. Attaching unbounded `trace_id` directly as a metric label creates one new TSDB series per request until Prometheus OOMs (use Exemplars instead). Finally, 1% head sampling flips a coin before the request finishes, losing 99% of rare error traces unless you use tail-based sampling."
            />
          ),
          notes: (
            <>
              <p>
                Notice how all three bugs in the scenario violate the same core principle:{' '}
                <strong>push high-frequency or high-cardinality work to bounded local memory or sharded tail tiers</strong>,
                and reserve central authorities (KMS HSM, Prometheus TSDB index) for coarse-grained operations.
              </p>
              <ul>
                <li>
                  <strong>Option A (Incorrect):</strong> KMS HSMs never cache application plaintext payloads, and 1%
                  head sampling decides to drop 99% of requests at span creation—before any 5xx error happens.
                </li>
                <li>
                  <strong>Option B (Incorrect):</strong> AES-256-GCM nonces do not expire on a 15-minute clock like STS
                  tokens (they simply must never repeat under the same DEK), and KMS <code>EncryptionContext</code> is
                  cryptographic AAD, not an ArgoCD rollback trigger.
                </li>
                <li>
                  <strong>Option C (Correct):</strong> 30,000 RPS blows past regional KMS{' '}
                  <code>GenerateDataKey</code> quotas (~5,500–10,000 RPS), unbounded <code>trace_id</code> metric
                  labels explode TSDB head RAM until Prometheus OOMs, and 1% head sampling drops 99% of fault traces.
                </li>
                <li>
                  <strong>Option D (Incorrect):</strong> OIDC JWTs are exchanged with STS (not encrypted with KMS), and
                  Organization SCPs govern Cloud IAM APIs rather than Prometheus TSDB scrapes.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-iac-iam-otel-lab-and-synthesis',
      number: '8.2.3',
      title: '2024–2026 SOTA, Interactive IaC/GitOps/OTel Lab & Synthesis',
      depth: 'sota',
      summary:
        'Survey 2024–2026 State of the Art (SOTA) across OpenTofu client-side state encryption, SPIFFE/SPIRE cryptographic workload identity, and eBPF OpenTelemetry profiling, experiment in IacDriftAndGitOpsLab, and test Staff-level synthesis.',
      prerequisites: ['Sections 8.1.1–8.2.2 (IaC, GitOps, IAM/KMS, OpenTelemetry)'],
      terms: [
        'OpenTofu State Encryption',
        'SPIFFE / SPIRE',
        'eBPF Zero-Code Profiling',
        'Prometheus Exemplars',
      ],
      slides: [
        {
          id: 'iac-gitops-iam-sota-2026',
          title: '2024–2026 SOTA: Encrypted IaC State, SPIFFE & eBPF Telemetry',
          subtitle:
            'Client-side OpenTofu state encryption, SPIFFE/SPIRE mTLS workload identity, and zero-code eBPF profiling',
          tag: 'SOTA · 2024–2026 Cloud Platform',
          fragments: 3,
          takeaway:
            'Modern platforms eliminate plaintext IaC state secrets via client-side encryption + ephemeral attributes, attest workloads cryptographically with SPIFFE/SPIRE, and capture eBPF continuous profiles + Exemplars.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Encrypted IaC State &amp; Ephemeral Secrets</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>OpenTofu 1.7+</strong> adds client-side KMS/AES-GCM encryption for remote state and plan
                    files, while <strong>Terraform 1.10+/1.11+</strong> introduces <code>ephemeral</code> resources and
                    write-only attributes—preventing passwords and tokens from ever persisting in{' '}
                    <code>terraform.tfstate</code> JSON.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. SPIFFE / SPIRE + OIDC Workload Attestation</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>SPIFFE (Secure Production Identity Framework for Everyone) / SPIRE</strong> attests node
                    kernel/cloud metadata + Pod selectors to mint short-lived X.509{' '}
                    <strong>mTLS (Mutual Transport Layer Security)</strong> SVIDs and OIDC JWTs across AWS, GCP, and
                    bare-metal clusters—unifying service-to-service auth and cloud IAM federation without static secrets.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. eBPF OTel Profiling + Exemplars
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    The OpenTelemetry <strong>eBPF (Extended Berkeley Packet Filter) Profiler</strong> samples kernel +
                    user-space stack frames across C, Go, Rust, and JVM fleets at &lt; 1% CPU overhead without SDK
                    recompilation, while <strong>Prometheus Exemplars</strong> link p99 histogram latency spikes directly
                    to tail-sampled <code>trace_id</code> waterfall views.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Review each of the three 2024–2026 State of the Art (SOTA) cards to see how modern platform engineering
                closes the remaining gaps from Sections 8.1 and 8.2:
              </p>
              <ul>
                <li>
                  <strong>Card 1 (State Secret Leakage → OpenTofu &amp; Ephemeral Blocks):</strong> Traditional{' '}
                  <code>terraform.tfstate</code> stores database passwords in plaintext JSON. OpenTofu 1.7+ encrypts
                  state/plans client-side with KMS before upload, while Terraform 1.10+/1.11+ keeps transient secrets
                  out of state entirely via <code>ephemeral</code> resources and write-only attributes.
                </li>
                <li>
                  <strong>Card 2 (Cross-Cloud Identity → SPIFFE / SPIRE):</strong> Instead of maintaining separate IAM
                  bridges per cloud and bare-metal cluster, SPIRE attests kernel/Pod metadata to issue uniform X.509
                  mTLS SVIDs and OIDC JWTs everywhere.
                </li>
                <li>
                  <strong>Card 3 (Telemetry Cost vs. Depth → eBPF + Exemplars):</strong> Zero-code eBPF profiling
                  exposes exact CPU/kernel bottlenecks across polyglot fleets at &lt; 1% overhead, while Exemplars
                  connect bounded metrics directly to tail-sampled traces.
                </li>
              </ul>
            </>
          ),
          terms: ['OpenTofu State Encryption', 'SPIFFE / SPIRE', 'eBPF Zero-Code Profiling'],
          references: [
            {
              label: 'OpenTofu State & Plan Encryption Specification',
              authors: 'OpenTofu Authors (Linux Foundation)',
              venue: 'opentofu.org/docs/language/state/encryption/',
              year: 2024,
            },
            {
              label: 'SPIFFE / SPIRE Architecture & OpenTelemetry Profiling SIG',
              authors: 'CNCF SPIFFE & OpenTelemetry',
              venue: 'spiffe.io/docs/latest/spiffe-about/overview/',
            },
          ],
        },
        {
          id: 'iac-drift-gitops-interactive-lab',
          title: 'Interactive Lab: IaC Drift, GitOps Canary, OIDC & OTel Cardinality',
          subtitle:
            'Predict → Observe → Explain across four Staff/Principal infrastructure, security, and observability failure modes',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Trace Terraform DAG ForcesNew cascades, ArgoCD SLO canary aborts, OIDC + SCP guardrails, and Prometheus TSDB cardinality explosions in one unified simulator.',
          visual: <IacDriftAndGitOpsLab />,
          notes: (
            <>
              <p>
                Use this Predict → Observe → Explain lab to test your operational reflexes across all four domains of
                Chapter 8 before tackling the final Staff synthesis check:
              </p>
              <ol>
                <li>
                  <strong>Terraform Drift &amp; Replace:</strong> Watch how an unreviewed HCL key rename propagates
                  through the DAG to destroy downstream RDS subnets.
                </li>
                <li>
                  <strong>ArgoCD Canary Rollback:</strong> Observe pull-based GitOps bounding blast radius to 20% and
                  auto-draining on a 4.2% 5xx SLO violation.
                </li>
                <li>
                  <strong>OIDC &amp; SCP Guardrail:</strong> Trace how signed JWT <code>sub</code> conditions block
                  forked PRs at STS before any permissions are issued.
                </li>
                <li>
                  <strong>OTel Cardinality Trap:</strong> See why unbounded <code>user_id</code> labels crash TSDB RAM
                  while 1% head sampling drops 99% of error traces.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-cloud-08-staff-synthesis',
          title: 'Diagnostic Check: End-to-End Platform Delivery & Telemetry Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.3',
          fragments: 0,
          takeaway:
            'Secure cloud platforms pair pull-based GitOps + OIDC ephemeral federation with KMS DEK caching, bounded metric labels, and tail-sampled SLO gates.',
          visual: (
            <CheckQuestion
              scenario="A Staff Engineer audits a production platform that uses (1) static AWS IAM keys stored in GitHub CI to push `kubectl apply` and `terraform apply -auto-approve`, (2) KMS GenerateDataKey called synchronously on every 20k RPS request, and (3) an OTel histogram labeled with `customer_uuid` feeding Argo Rollouts AnalysisRuns."
              prompt="Which remediation plan resolves EVERY structural failure mode across delivery, security, KMS, and observability?"
              options={[
                {
                  id: 'a',
                  label: 'Switch from Canary to Blue-Green, disable DynamoDB state locking, and switch OTel to 0.1% head sampling',
                  detail: 'Disabling locks speeds up CI and head sampling lowers Prometheus label cardinality.',
                },
                {
                  id: 'b',
                  label: 'Keep static IAM keys in Packer AMIs, remove KMS EncryptionContext, and add `request_id` to PromQL',
                  detail: 'Embedding keys in Golden Images prevents GitHub leaks and request_id improves trace correlation.',
                },
                {
                  id: 'c',
                  label: 'Replace Terraform with imperative AWS CLI bash scripts and enforce SCPs to block all STS tokens',
                  detail: 'Bash scripts avoid HCL state drift and blocking STS prevents confused-deputy calls.',
                },
                {
                  id: 'd',
                  label: 'Adopt OIDC + STS (15m TTL) + SCPs, pull-based ArgoCD + reviewed Terraform state locks, local KMS DEK caching with AAD, and low-cardinality metrics + Exemplars + tail sampling',
                  detail: 'Eliminates static keys, prevents unreviewed ForcesNew/state races, avoids KMS throttling, and stops TSDB OOM while capturing 100% of errors.',
                },
              ]}
              correctId="d"
              explanation="Every piece of the audit maps to a distinct production cliff: static CI keys + push kubeconfigs should be replaced by OIDC STS federation + pull-based ArgoCD (and locked, plan-reviewed Terraform or Crossplane); 20k RPS KMS calls exceed regional GenerateDataKey limits and require local DEK caching bound with AAD EncryptionContext; and `customer_uuid` on metrics causes TSDB OOMs—move high-cardinality IDs to Exemplars and tail-sampled OTel traces so Argo Rollouts AnalysisRuns query fast, reliable low-cardinality SLO metrics."
            />
          ),
          notes: (
            <>
              <p>
                Map each of the three findings in the audit scenario to its matching architectural fix before selecting
                an answer: (1) static IAM keys + CI push <code>kubectl apply</code> / blind{' '}
                <code>terraform apply -auto-approve</code> → replace with OIDC + STS 15-min tokens, SCPs, pull-based
                ArgoCD, and locked/plan-reviewed Terraform; (2) 20k RPS direct KMS <code>GenerateDataKey</code> → exceeds
                regional KMS quotas, fix with local DEK caching + AAD <code>EncryptionContext</code>; (3) OTel
                histogram labeled with <code>customer_uuid</code> → TSDB OOM, fix with bounded labels + Exemplars +
                tail sampling so Argo Rollouts AnalysisRuns stay fast and reliable.
              </p>
              <ul>
                <li>
                  <strong>Option A (Incorrect):</strong> Disabling DynamoDB state locking introduces split-brain state
                  corruption, and 0.1% head sampling drops 99.9% of rare error traces while doing nothing to shrink
                  metric label cardinality.
                </li>
                <li>
                  <strong>Option B (Incorrect):</strong> Baking static IAM keys into Packer AMIs creates a massive secret
                  leak across every snapshot, removing <code>EncryptionContext</code> allows cross-tenant ciphertext
                  swaps, and adding <code>request_id</code> to PromQL worsens TSDB cardinality OOMs.
                </li>
                <li>
                  <strong>Option C (Incorrect):</strong> Imperative AWS CLI bash scripts lack idempotency and state
                  diffing, and blocking all STS tokens breaks OIDC/IRSA ephemeral workload federation entirely.
                </li>
                <li>
                  <strong>Option D (Correct):</strong> Cleanly resolves all four dimensions—delivery, identity, KMS
                  throughput, and OTel cardinality/sampling.
                </li>
              </ul>
              <p>
                With Chapter 8 complete, you now hold the full control-plane, security, and observability toolkit that
                connects infrastructure topology (Chapters 1–7) through Multi-Account Landing Zones &amp; Fleet
                Observability in Chapter 9 to automated scaling, unit economics, and multi-region disaster recovery in
                Chapter 10.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
