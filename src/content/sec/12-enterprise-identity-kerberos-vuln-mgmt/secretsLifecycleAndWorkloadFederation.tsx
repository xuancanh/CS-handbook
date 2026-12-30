import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

const FEDERATION_OIDC_YAML = `# GitHub Actions -> AWS/Vault Workload Identity Federation (ZERO static secrets!)
# 1. Job requests a signed OIDC JWT from GitHub's token issuer:
permissions:
  id-token: write
  contents: read

# 2. Vault / AWS STS validates JWT signature + sub claim:
#    "sub": "repo:acme/payments-api:environment:prod"
#    "aud": "https://vault.internal"
# 3. Vault mints an ephemeral Postgres credential (TTL = 15m):
#    vault read database/creds/payments-migrator
#    -> username: v-oidc-payments-x8k29a  (auto-dropped when lease expires!)`;

export const secretsLifecycleAndWorkloadFederationTopic: Topic = {
  id: 'secrets-lifecycle-and-workload-federation',
  number: '9.2',
  title: 'Secrets Lifecycle, Vault/KMS Dynamic Leases & Modern Federation (Passkeys + SPIFFE)',
  summary:
    'Eliminate CI/git static secrets sprawl using HashiCorp Vault and Cloud KMS dynamic short-lived leases, envelope encryption, FIDO2/Passkeys for humans, and OIDC/SPIFFE Workload Identity Federation.',
  status: 'ready',
  sections: [
    {
      id: 'dynamic-leases-kms-and-federation',
      number: '9.2.1',
      title: 'Secrets Sprawl, Vault/KMS Dynamic Leases & Passkeys + SPIFFE Federation',
      depth: 'mechanism',
      summary:
        'Replace long-lived API keys and static DB passwords with short-lived leased credentials, envelope KMS wrapping, and cryptographic workload identity.',
      prerequisites: ['9.1.1', 'sec-02-identity-authentication'],
      terms: [
        'Secrets Sprawl',
        'Dynamic Secrets Lease',
        'Envelope Encryption (KEK / DEK)',
        'Workload Identity Federation',
        'FIDO2 / Enterprise Passkeys',
        'SPIFFE SVID',
      ],
      slides: [
        {
          id: 'secrets-sprawl-in-ci-and-git',
          title: 'The Standing-Secret Trap: Sprawl Across Git History, CI Logs & Laptops',
          subtitle: 'Why manual rotation of static API keys fails at fleet scale',
          tag: '9.2 · Concept · Secrets Sprawl',
          fragments: 1,
          takeaway:
            'Static long-lived secrets accumulate copies across git commits, CI caches, container images, and developer laptops—making emergency revocation slow and brittle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Static Long-Lived Secrets vs. Short-Lived Cryptographic Leases"
                  columns={['Lifecycle Property', 'Static Secret (API Key / DB Pass)', 'Dynamic Lease / Federation']}
                  steps={[
                    {
                      label: 'Issuance & Blast Radius',
                      status: 'fault',
                      summary: 'Shared static credentials give identical indefinite access to every copy holder.',
                      state: {
                        'Credential Lifetime': 'Static: Months/years (until human rotation) | Dynamic: 5–60 min TTL',
                        'Leak Surface': 'Static: Git history, CI logs, .env, crash dumps | Dynamic: Auto-expires',
                        'Attribution': 'Static: Shared svc_prod role | Dynamic: Unique per-pod/job lease ID',
                      },
                    },
                    {
                      label: 'Revocation & Outage Risk',
                      status: 'ok',
                      summary: 'Rotating a shared static key breaks unknown consumers; revoking a single dynamic lease is surgical.',
                      state: {
                        'Emergency Revoke': 'Static: Breaks 12 services at once | Dynamic: Revoke 1 lease ID cleanly',
                        'Zero-Downtime Rotation': 'Static: Coordinated restart | Dynamic: Dual-role overlap + auto-renew',
                        'CI/Git Leak Guard': 'Static: Secret scanning reactive | Dynamic: Nothing static exists to leak',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Git Force-Push Does Not Erase a Leaked Secret">
                  Once a static AWS key or DB password hits a remote git repository, CI webhook, or container layer, bots and mirror caches scrape it within seconds. Deleting the commit only hides it from <code>HEAD</code>; true remediation requires <strong>revocation</strong>—which is why preventing static secrets from existing in the first place beats secret-scanning alone.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the operational paradox of static secrets: teams avoid rotating production database passwords because 15 microservices and 4 cron jobs share that one credential and nobody is sure which service will crash on restart. That fear guarantees compromised credentials stay live for months.
              </p>
            </>
          ),
        },
        {
          id: 'vault-kms-dynamic-leases-and-envelope',
          title: 'Vault & KMS Internals: Dynamic Leases, Auto-Rotation & Envelope Encryption',
          subtitle: 'Minting per-workload credentials on demand and rotating KMS keys without re-encrypting petabytes',
          tag: '9.2 · Mechanism · Vault & KMS',
          fragments: 1,
          takeaway:
            'Vault dynamic secrets create unique short-lived database/cloud roles tied to a renewable lease TTL, while KMS envelope encryption wraps per-object DEKs under a central KEK.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="HashiCorp Vault Dynamic Database Secrets & Lease Lifecycle"
                  actors={[
                    { id: 'pod', label: 'App Pod', sublabel: 'SPIFFE / K8s SA JWT' },
                    { id: 'vault', label: 'Vault Server', sublabel: 'Policy + Lease Engine' },
                    { id: 'db', label: 'PostgreSQL', sublabel: 'Root Admin Conn' },
                  ]}
                  steps={[
                    {
                      from: 'pod',
                      to: 'vault',
                      label: '1. Authenticate via K8s Projected JWT / SPIFFE SVID',
                      detail: 'Pod proves workload identity cryptographically (no hardcoded Vault token in env vars).',
                    },
                    {
                      from: 'vault',
                      to: 'db',
                      label: '2. CREATE ROLE "v-k8s-app-9f2a" WITH PASSWORD ... VALID UNTIL (now + 1h)',
                      detail: 'Vault dynamically provisions a unique, least-privilege DB user scoped strictly to this pod instance.',
                    },
                    {
                      from: 'vault',
                      to: 'pod',
                      label: '3. Return {user, pass, lease_id, ttl=3600s}',
                      detail: 'Vault Agent sidecar writes ephemeral creds to tmpfs (/vault/secrets) and renews before TTL expiry.',
                      kind: 'return',
                    },
                    {
                      from: 'vault',
                      to: 'db',
                      label: '4. Lease expires or Pod terminates -> DROP ROLE "v-k8s-app-9f2a"',
                      detail: 'Even if credentials leaked into a crash dump, the database automatically rejects them once the lease ends.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Envelope Encryption (KMS KEK + Local DEK) & Secret Scanning">
                  In Cloud KMS (AWS KMS / GCP KMS / Vault Transit), applications never send gigabytes of plaintext over the network: they request a unique <strong>Data Encryption Key (DEK)</strong> plus a KMS-wrapped ciphertext copy encrypted under the hardware-backed <strong>Key Encryption Key (KEK)</strong>. Rotating the KEK or revoking IAM <code>kms:Decrypt</code> instantly renders stored ciphertexts unreadable, while pre-commit hooks (<code>gitleaks</code> / GitHub Push Protection) catch stray static tokens before merge.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice one subtlety when designing dynamic Postgres roles: if a dynamic role creates tables (`CREATE TABLE`), Postgres refuses `DROP ROLE` while owned objects remain unless you set `SET ROLE app_owner` inside the creation statement! Production Vault templates wrap creation in an inheriting group role so lease revocation never fails with dependency errors.
              </p>
            </>
          ),
        },
        {
          id: 'passkeys-and-spiffe-workload-federation',
          title: '2024–2026 SOTA: Passkeys (FIDO2) + SPIFFE / OIDC Workload Identity Federation',
          subtitle: 'Converging human phishing resistance and machine zero-secret federation',
          tag: '9.2 · SOTA · Passkeys & Federation',
          fragments: 1,
          takeaway:
            'Enterprise Passkeys (FIDO2 + AAGUID attestation) eliminate phishable human credentials, while OIDC Workload Identity Federation and SPIFFE SVIDs eliminate static bootstrap secrets across clouds and CI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Secretless CI/CD & Multi-Cloud Federation via OIDC Claims"
                  filename="oidc_workload_federation.sh"
                  language="bash"
                  code={FEDERATION_OIDC_YAML}
                  steps={[
                    {
                      title: 'Request Ephemeral OIDC Assertion (No Bootstrap Secret)',
                      lines: [1, 2, 3, 4, 5],
                      tag: 'id-token: write',
                      explanation:
                        'The CI runner asks GitHub’s OIDC provider for a short-lived signed JWT embedding repository, branch, environment, and workflow SHA—replacing long-lived AWS_SECRET_ACCESS_KEY or VAULT_TOKEN.',
                    },
                    {
                      title: 'Strict Subject & Audience Claim Pinning',
                      lines: [7, 8, 9],
                      tag: 'Claim Binding',
                      explanation:
                        'Vault or AWS STS checks the JWT signature against the issuer’s JWKS and enforces exact sub/aud conditions (e.g., only main branch or prod environment—never pull requests from forks!).',
                    },
                    {
                      title: 'Chained Short-Lived Credentials',
                      lines: [10, 11, 12],
                      tag: 'End-to-End Ephemeral',
                      explanation:
                        'Combining OIDC/SPIFFE federation with Vault dynamic leases ensures neither the bootstrap identity nor the downstream database credential outlives the 15-minute deployment window.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="research" title="Enterprise Passkeys (FIDO2) + SPIFFE Across Hybrid Fleets">
                  In 2024–2026 enterprise identity architectures, human operators authenticate via <strong>device-bound FIDO2 Passkeys</strong> (enforcing hardware <code>AAGUID</code> allowlists and Continuous Access Evaluation / device posture instead of SMS/TOTP or passwords), while workloads use <strong>SPIFFE / SPIRE</strong> X.509 <code>SVID</code>s (Ch 2) or OIDC Workload Identity Federation across AWS, GCP, Azure, and Vault—leaving zero static long-lived secrets in the fleet.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Warning on OIDC Federation claim design: one of the highest-severity CI/CD vulnerabilities is binding a cloud IAM trust policy solely to <code>repo:acme/payments-api:*</code> without pinning <code>ref:refs/heads/main</code> or <code>environment:prod</code>. If you omit branch/environment pinning, an untrusted pull-request workflow can mint production IAM credentials!
              </p>
            </>
          ),
        },
        {
          id: 'check-sec-9-2',
          title: 'Retrieval Check · Section 9.2',
          tag: 'Check · Section 9.2',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A platform team wants to deploy schema migrations from GitHub Actions into a production PostgreSQL database without storing any static database passwords or AWS/Vault API keys inside GitHub repository secrets."
              prompt="Which architecture achieves zero standing secrets with branch-scoped least privilege?"
              options={[
                {
                  id: 'a',
                  label: 'Encrypt the static Postgres password in a base64 .env file committed to Git and decode it at runtime',
                },
                {
                  id: 'b',
                  label: 'Store a single shared Vault root token in organization-wide CI secrets and rotate it quarterly',
                },
                {
                  id: 'c',
                  label: 'Bind AWS IAM OIDC trust to repo:org/* wildcard so any branch or PR can assume the production DB role',
                },
                {
                  id: 'd',
                  label: 'Use GitHub OIDC id-token federated to Vault with exact sub/environment claim pinning, minting a 15-minute dynamic Postgres role',
                  detail: 'No static bootstrap secret exists, PR forks are blocked by sub pinning, and the DB role auto-expires',
                },
              ]}
              correctId="d"
              explanation="OIDC Workload Identity Federation removes static bootstrap tokens (GitHub signs a short-lived JWT), exact claim pinning (repo + environment/branch) prevents untrusted PRs from impersonating production jobs, and Vault dynamic secrets issue an ephemeral, least-privilege Postgres role whose lease expires automatically after the migration."
            />
          ),
          notes: (
            <p>
              Pair this with pre-commit and push-protection secret scanners (`gitleaks`, GitHub Push Protection) so any legacy static secret accidentally committed by a developer is blocked before reaching the remote.
            </p>
          ),
        },
      ],
    },
  ],
};
