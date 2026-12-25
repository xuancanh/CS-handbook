import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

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
        <marker id="iam-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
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
      <text x="26" y="51" fontSize="9.8" fill="var(--text-muted)">
        Every gate acts as a logical filter; failing any ceiling leaves the request in Default Implicit Deny.
      </text>

      {/* Gate 1: Explicit Deny */}
      <rect x="24" y="70" width="144" height="122" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="96" y="92" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        1. Explicit Deny
      </text>
      <text x="96" y="110" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Any policy has
      </text>
      <text x="96" y="124" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Effect: &quot;Deny&quot;?
      </text>
      <rect x="38" y="144" width="116" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="96" y="160" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        YES -&gt; HARD DENY
      </text>
      <text x="96" y="172" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Cannot be overridden
      </text>

      <line x1="168" y1="130" x2="188" y2="130" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#iam-arr-accent)" />

      {/* Gate 2: Organization SCP */}
      <rect x="190" y="70" width="148" height="122" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="264" y="92" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        2. Org SCP
      </text>
      <text x="264" y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Service Control Policy
      </text>
      <text x="264" y="124" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Account-wide ceiling
      </text>
      <rect x="202" y="144" width="124" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="264" y="160" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        No Allow -&gt; DENY
      </text>
      <text x="264" y="172" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Grants ZERO rights alone
      </text>

      <line x1="338" y1="130" x2="358" y2="130" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#iam-arr-accent)" />

      {/* Gate 3: Permissions Boundary */}
      <rect x="360" y="70" width="148" height="122" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="434" y="92" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        3. Perm. Boundary
      </text>
      <text x="434" y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Max ceiling attached
      </text>
      <text x="434" y="124" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        to IAM Role / User
      </text>
      <rect x="372" y="144" width="124" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="434" y="160" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        If set, must Allow
      </text>
      <text x="434" y="172" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Caps delegated admins
      </text>

      <line x1="508" y1="130" x2="528" y2="130" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#iam-arr-accent)" />

      {/* Gate 4: Session Policy */}
      <rect x="530" y="70" width="136" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="598" y="92" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        4. Session Policy
      </text>
      <text x="598" y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Inline policy passed
      </text>
      <text x="598" y="124" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        on sts:AssumeRole
      </text>
      <rect x="542" y="144" width="112" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="598" y="160" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        If set, must Allow
      </text>
      <text x="598" y="172" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Scopes down session
      </text>

      <line x1="666" y1="130" x2="684" y2="130" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#iam-arr-ok)" />

      {/* Gate 5: Identity / Resource Policy */}
      <rect x="686" y="70" width="130" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="751" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        5. Identity / Res.
      </text>
      <text x="751" y="110" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Same-acct: ID OR Res
      </text>
      <text x="751" y="124" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cross-acct: ID AND Res
      </text>
      <rect x="696" y="144" width="110" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="751" y="160" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        ALLOW -&gt; PERMIT
      </text>
      <text x="751" y="172" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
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

export const cloudIamAlgebraAndEscalationTopic: Topic = {
  id: 'cloud-iam-algebra-and-escalation',
  number: '6.1',
  title: 'Cloud IAM Policy Algebra & Privilege Escalation',
  summary:
    'Master Cloud Identity and Access Management (IAM) primitives (ARNs, STS short-lived tokens), the exact policy intersection precedence, iam:PassRole privilege escalation, and cross-account Confused Deputy defense.',
  status: 'ready',
  sections: [
    {
      id: 'cloud-iam-policy-algebra',
      number: '6.1.1',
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
          id: 'cloud-iam-trust-model',
          title: 'Cloud IAM Foundations: Principals, ARNs & Ephemeral STS Tokens',
          subtitle: 'Replacing static long-lived API keys with short-lived Security Token Service (STS) sessions',
          tag: 'Concept · Cloud Identity',
          fragments: 1,
          takeaway:
            'Every cloud API call authenticates a principal against an action, resource ARN, and request context using ephemeral STS credentials whenever possible.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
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
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Default Implicit Deny & Ephemeral Blast Radius">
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
                Contrast AWS <code>AKIA...</code> long-lived access keys with <code>ASIA...</code> temporary STS
                credentials: leaking an <code>AKIA</code> key in a public Git repository grants attackers indefinite access
                until an operator revokes it, whereas an <code>ASIA</code> token expires automatically at its{' '}
                <code>Expiration</code> timestamp (and requires the accompanying <code>X-Amz-Security-Token</code>).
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
                A classic architectural misconception is thinking an Organization <strong>Service Control Policy (SCP)</strong>{' '}
                or a <strong>Permissions Boundary</strong> grants permissions. In reality, even if an SCP says{' '}
                <code>Allow *:*</code> (AWS&apos;s default <code>FullAWSAccess</code> SCP), an IAM user with no Identity
                Policy still receives Implicit Deny. Conversely, if an SCP allows only <code>s3:*</code>, even the{' '}
                <code>AdministratorAccess</code> role in that member account cannot call <code>iam:CreateUser</code>{' '}
                (though the AWS Organizations management account and AWS service-linked roles are SCP-exempt).
              </p>
              <p>
                Also watch two subtle same-account nuances: (1) a Resource-based policy naming the principal ARN directly
                in the same account can grant access even if the entity&apos;s Permissions Boundary omits that action,
                and (2) <strong>AWS KMS Key Policies</strong> are an explicit exception to{' '}
                <code>Identity OR Resource</code>—<code>kms:*</code> in an Identity Policy is still denied unless the
                KMS Key Policy delegates to the account root (<code>arn:aws:iam::&lt;acct&gt;:root</code>) or grants
                the principal explicitly.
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
          id: 'iam-passrole-privilege-escalation',
          title: 'IAM Privilege Escalation: iam:PassRole + Compute Launch',
          subtitle: 'How passing an existing Admin role to AWS Lambda or EC2 bypasses missing iam:* write permissions',
          tag: 'Internals · Escalation Paths',
          fragments: 1,
          takeaway:
            'Unscoped iam:PassRole paired with compute creation (Lambda, EC2, Elastic Container Service (ECS)) grants transitive execution as any passable role in the account.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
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
                <Callout kind="pitfall" title="Defending iam:PassRole & Delegated Role Creation">
                  Never grant <code>iam:PassRole</code> on <code>Resource: &quot;*&quot;</code>. Always restrict it to
                  specific role ARNs, enforce <code>Condition: &#123; StringEquals: &#123; &quot;iam:PassedToService&quot;: &quot;lambda.amazonaws.com&quot; &#125; &#125;</code>,
                  and require a mandatory <strong>Permissions Boundary</strong> whenever developers create roles (plus guard
                  against siblings like <code>iam:CreatePolicyVersion</code> and <code>iam:UpdateAssumeRolePolicy</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Security researchers (notably Rhino Security Labs) cataloged over 20 distinct AWS IAM privilege escalation
                primitives where seemingly narrow non-admin permissions compose into full account compromise—for example{' '}
                <code>iam:CreatePolicyVersion</code> (setting a new default policy version),{' '}
                <code>iam:UpdateAssumeRolePolicy</code> (adding yourself to a privileged role&apos;s trust policy), or{' '}
                <code>ec2:RunInstances</code> + <code>iam:PassRole</code> (booting an EC2 instance whose user-data reads
                the instance profile token).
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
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
                This is Norm Hardy&apos;s 1988 Confused Deputy problem reborn in cloud control planes: the SaaS vendor
                cannot tell <em>which tenant</em> authorized a given Customer Role ARN unless the Customer&apos;s IAM trust
                policy enforces a tenant-specific shared secret (<code>sts:ExternalId</code>) controlled solely by the
                vendor&apos;s tenant mapping. For AWS-managed service principals (e.g., <code>s3.amazonaws.com</code> or{' '}
                <code>cloudtrail.amazonaws.com</code>), AWS injects <code>aws:SourceArn</code> and{' '}
                <code>aws:SourceAccount</code> into the SigV4 context so a bucket or topic in Account X cannot trigger
                the service to write into Account Y&apos;s role.
              </p>
            </>
          ),
        },
        {
          id: 'check-cloud-iam-algebra',
          title: 'Diagnostic Check: Cloud IAM Evaluation Algebra & PassRole',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1',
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
                Notice how cleanly the intersection rule resolves all four choices: take{' '}
                <code>SCP ∩ Boundary ∩ Session ∩ Identity</code>. Here:
                <code>&#123;s3:*, ec2:*&#125; ∩ &#123;s3:*, iam:PassRole&#125; ∩ &#123;s3:GetObject, ec2:DescribeInstances&#125; ∩ &#123;*:*&#125; = &#123;s3:GetObject&#125;</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
