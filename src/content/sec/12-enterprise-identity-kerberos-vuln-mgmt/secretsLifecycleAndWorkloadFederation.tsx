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

function EnvelopeEncryptionSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="KMS Envelope Encryption byte and data-flow trace: a 50 MB invoice is encrypted locally with a random 32-byte DEK, while only the 32-byte DEK is wrapped by the KMS HSM KEK into a 180-byte wrapped_DEK stored beside the ciphertext"
    >
      <defs>
        <marker id="env-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="env-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="6" width="820" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Worked Byte Trace: KMS Envelope Encryption (Saving invoice.pdf · 50 MB)
      </text>

      {/* Step 1: App Server */}
      <rect x="26" y="48" width="210" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="131" y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        App Server (Local RAM)
      </text>
      <text x="131" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        File: invoice.pdf (50 MB)
      </text>
      <text x="131" y="109" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Encrypts 50 MB locally using
      </text>
      <text x="131" y="124" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        plaintext DEK (32 bytes)
      </text>
      <text x="131" y="144" textAnchor="middle" fontSize="8.2" fill="var(--danger)">
        Then zeros DEK from RAM!
      </text>

      {/* Arrows App <-> KMS */}
      <line x1="236" y1="78" x2="318" y2="78" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#env-arr-acc)" />
      <text x="277" y="70" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. GenerateDEK()
      </text>
      <line x1="318" y1="126" x2="236" y2="126" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#env-arr-ok)" />
      <text x="277" y="142" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. 32B DEK + 180B
      </text>

      {/* Cloud KMS HSM */}
      <rect x="322" y="48" width="224" height="114" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="434" y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Cloud KMS (HSM Vault)
      </text>
      <text x="434" y="90" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Master Key: KEK (never leaves)
      </text>
      <rect x="338" y="102" width="192" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="434" y="121" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        DEK = 0x9f3a... (32 bytes)
      </text>
      <text x="434" y="138" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        wrapped = Enc(KEK, DEK) · 180B
      </text>

      {/* Arrow to Storage */}
      <line x1="546" y1="104" x2="604" y2="104" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#env-arr-ok)" />
      <text x="575" y="95" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Store
      </text>

      {/* Object Storage / DB */}
      <rect x="608" y="48" width="206" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="711" y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        S3 / Database Object
      </text>
      <rect x="622" y="82" width="178" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="711" y="102" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        ciphertext (50 MB)
      </text>
      <rect x="622" y="120" width="178" height="30" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="711" y="139" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        wrapped_DEK (180 B)
      </text>

      {/* Bottom Read / Rotation Bar */}
      <rect x="26" y="178" width="788" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="42" y="197" fontSize="9.0" fontWeight="700" fill="var(--accent)">
        4. Later Read &amp; Fast KEK Rotation:
      </text>
      <text x="242" y="197" fontSize="8.7" fill="var(--text)">
        App sends only the 180-byte wrapped_DEK to KMS (never 50 MB!). KMS checks IAM kms:Decrypt and unwraps DEK.
      </text>
      <text x="42" y="213" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Result: Rotating KEK re-wraps tiny 180 B headers instead of re-encrypting petabytes of files!
      </text>
    </svg>
  );
}

export const secretsLifecycleAndWorkloadFederationTopic: Topic = {
  id: 'secrets-lifecycle-and-workload-federation',
  number: '9.2',
  title: 'Secrets Lifecycle, Vault/KMS Dynamic Leases & Modern Federation (Passkeys + SPIFFE)',
  summary:
    'Eliminate CI/git static secrets sprawl using HashiCorp Vault and Cloud KMS dynamic short-lived leases, envelope encryption with a concrete byte trace, FIDO2/Passkeys for humans, and OIDC/SPIFFE Workload Identity Federation.',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Tiny Worked Example: Standing Secrets Sprawl</div>
                    <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A developer creates one shared static password <code>PROD_DB_PASS=s3cr3t!</code> for a billing app. Within 3 months, that exact same string has copied itself into <strong>4 places</strong>: (1) a laptop <code>.env</code> file, (2) an old Git commit history, (3) a CI build log printed during debugging, and (4) a baked Docker container layer pushed to a registry. Now rotating it risks breaking <strong>12 microservices and 4 cron jobs</strong> sharing the same login—so nobody rotates it.
                    </p>
                  </div>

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
                </div>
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
                A <strong>standing secret</strong> is a long-lived password or API key that stays valid indefinitely until a human remembers to change it. Follow the tiny billing-app story at the top of the slide: one password starts harmlessly in a config file, then silently multiplies into <code>.env</code> files, Git history, CI debug logs, and Docker layers. That uncontrolled copying is called <strong>secrets sprawl</strong>.
              </p>
              <p>
                Compare the two rows in the state trace below it. In <strong>Issuance &amp; Blast Radius</strong>, a static secret gives every copy holder unlimited future access under one shared username (like <code>svc_prod</code>), so your audit logs can&apos;t even tell which server ran a suspicious query. A dynamic lease flips that around: each pod or CI job gets its own unique username with a short <strong>TTL (Time-To-Live)</strong>—often 5 to 60 minutes.
              </p>
              <p>
                In <strong>Revocation &amp; Outage Risk</strong>, see the operational trap: teams delay rotating a leaked production password because 12 microservices and 4 cron jobs share it and nobody knows which service will crash on restart. With dynamic leases, revoking one compromised pod&apos;s lease leaves the other 11 services untouched. Remember the warning in step 2: rewriting Git history with force-push never puts a leaked key back in the bottle—you must revoke it immediately.
              </p>
            </>
          ),
        },
        {
          id: 'vault-kms-dynamic-leases-and-envelope',
          title: 'Vault & KMS Internals: Dynamic Leases, Auto-Rotation & Envelope Encryption',
          subtitle: 'Minting per-workload credentials on demand and rotating KMS keys without re-encrypting petabytes',
          tag: '9.2 · Mechanism · Vault & KMS',
          fragments: 2,
          takeaway:
            'Vault dynamic secrets create unique short-lived database/cloud roles tied to a renewable lease TTL, while KMS envelope encryption wraps per-object 32-byte DEKs under a hardware-backed KEK.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="HashiCorp Vault Dynamic Database Secrets & Lease Lifecycle (TTL + Auto-Revoke)"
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
                      detail: 'Vault dynamically creates a brand-new, least-privilege DB user scoped strictly to this one pod.',
                    },
                    {
                      from: 'vault',
                      to: 'pod',
                      label: '3. Return {user, pass, lease_id, ttl=3600s}',
                      detail: 'Vault Agent sidecar stores creds in RAM-backed tmpfs (/vault/secrets) and renews before TTL expiry.',
                      kind: 'return',
                    },
                    {
                      from: 'vault',
                      to: 'db',
                      label: '4. Auto-revoke on TTL expiry or Pod stop -> DROP ROLE "v-k8s-app-9f2a"',
                      detail: 'Even if credentials leaked into a crash dump, Postgres rejects them once the lease ends.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <EnvelopeEncryptionSvg />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Defense-in-Depth: Pre-Commit Scanning & Lease Hygiene">
                  Combine Vault dynamic leases and Cloud KMS envelope encryption with pre-commit and push-protection scanners (<code>gitleaks</code> / GitHub Push Protection) so any legacy static token typed by a developer is blocked <em>before</em> entering Git history.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This slide teaches the two core building blocks of modern secrets management: <strong>Vault dynamic leases</strong> (for credentials) and <strong>KMS envelope encryption</strong> (for stored data).
              </p>
              <p>
                Start with the <strong>HashiCorp Vault sequence diagram</strong>. Notice there is no password stored in the app pod&apos;s environment variables. In Step 1, the pod proves who it is using a short-lived cryptographic identity token (like a Kubernetes projected JWT or a SPIFFE certificate). In Step 2, Vault connects to PostgreSQL as its admin and literally executes <code>CREATE ROLE &quot;v-k8s-app-9f2a&quot;</code> with a 1-hour expiry. In Step 3, Vault returns that username, password, a <code>lease_id</code>, and a <code>ttl=3600s</code> countdown clock. A sidecar writes those credentials to <code>tmpfs</code> (an in-memory filesystem so they never touch disk) and renews the lease while the pod is healthy. In Step 4, when the pod shuts down or the TTL expires, Vault runs <code>DROP ROLE</code> automatically.
              </p>
              <p>
                Practical Postgres gotcha worth memorizing: if a dynamic role creates a new database table using <code>CREATE TABLE</code>, PostgreSQL will refuse to run <code>DROP ROLE</code> later because that temporary role still owns the table! Production Vault creation templates fix this by having the temporary role inherit an owner group and setting <code>SET ROLE app_owner</code> before creating objects.
              </p>
              <p>
                Now advance to step 2 for the <strong>KMS Envelope Encryption</strong> byte trace. Why not just send a 50 MB PDF straight to Cloud KMS? Because KMS runs inside a specialized hardware security module (<strong>HSM</strong>) built for high security, not huge network payloads. Instead, the app asks KMS for a random <strong>32-byte DEK (Data Encryption Key)</strong>. KMS wraps a copy of that DEK under its master <strong>KEK (Key Encryption Key)</strong>—which never leaves the HSM—yielding a tiny <strong>180-byte <code>wrapped_DEK</code></strong>. The app encrypts the 50 MB file locally with the plaintext DEK, erases the plaintext DEK from RAM, and stores the ciphertext plus the 180-byte header side by side. Later reads send only 180 bytes to KMS, and rotating the master KEK means re-wrapping tiny headers instead of re-encrypting petabytes of storage!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                        'OIDC (OpenID Connect) lets GitHub sign a short-lived JWT proving repository, branch, environment, and workflow SHA—replacing hardcoded AWS_SECRET_ACCESS_KEY or VAULT_TOKEN.',
                    },
                    {
                      title: 'Strict Subject & Audience Claim Pinning',
                      lines: [7, 8, 9],
                      tag: 'Claim Binding',
                      explanation:
                        'Vault or AWS STS verifies the JWT signature against GitHub’s public keys (JWKS) and checks exact sub/aud claims (only protected prod/main—never pull requests from forks!).',
                    },
                    {
                      title: 'Chained Short-Lived Credentials',
                      lines: [10, 11, 12],
                      tag: 'End-to-End Ephemeral',
                      explanation:
                        'Chaining OIDC federation with Vault dynamic leases ensures neither the CI login token nor the database password outlives the 15-minute deployment window.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.65rem',
                    }}
                  >
                    <div className="panel-box" style={{ minWidth: 0 }}>
                      <div className="panel-box-title">Humans: Passkeys (FIDO2 / WebAuthn)</div>
                      <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        WebAuthn/FIDO2 replaces passwords and phishable SMS/TOTP codes with a device-bound public/private key pair cryptographically tied to the real website origin. Enterprises also check <code>AAGUID</code> (hardware authenticator model ID) to guarantee keys live inside approved security chips like YubiKeys.
                      </p>
                    </div>

                    <div className="panel-box" style={{ minWidth: 0 }}>
                      <div className="panel-box-title">Machines: SPIFFE / SPIRE SVIDs</div>
                      <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        SPIFFE assigns every microservice a standardized ID (like <code>spiffe://corp/ns/pay/api</code>) and a local SPIRE agent automatically issues and rotates short-lived X.509 identity certificates called <strong>SVIDs</strong>—letting services mutually verify each other without static API key files.
                      </p>
                    </div>
                  </div>

                  <Callout kind="research" title="Zero Standing Secrets Across Hybrid Fleets">
                    Combining <strong>FIDO2 Passkeys</strong> (humans), <strong>SPIFFE SVIDs</strong> (services/containers), and <strong>OIDC Workload Identity Federation</strong> (CI/CD across AWS, GCP, Azure, and Vault) removes static long-lived bootstrap secrets from every trust boundary at once.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic question when teams adopt Vault is: <em>&ldquo;Wait—if my CI pipeline needs to log into Vault to fetch a dynamic database password, doesn&apos;t it still need a static Vault token? That just moves the secret!&rdquo;</em> This is called the <strong>Secret Zero</strong> problem, and <strong>Workload Identity Federation</strong> is how modern engineering solves it.
              </p>
              <p>
                Walk through the 3 steps of the bash/YAML walkthrough above. <strong>Step 1 (lines 1–5):</strong> Adding <code>id-token: write</code> tells GitHub Actions to mint a signed, short-lived <strong>OIDC (OpenID Connect)</strong> JSON Web Token stating exactly which repo, branch, and environment is running. <strong>Step 2 (lines 7–9):</strong> Vault or AWS STS fetches GitHub&apos;s public keys (JWKS) to check the signature, then verifies the <code>sub</code> (subject) and <code>aud</code> (audience) fields. Watch out for one huge real-world bug here: if you accidentally allow a wildcard like <code>repo:acme/payments-api:*</code> instead of pinning <code>environment:prod</code> or <code>ref:refs/heads/main</code>, any untrusted pull-request workflow can mint production credentials! <strong>Step 3 (lines 10–12):</strong> Once verified, Vault hands back a 15-minute Postgres role that vanishes right after deployment finishes.
              </p>
              <p>
                Advance to step 2 to see how both halves of enterprise identity converge. For <strong>humans</strong>, FIDO2/WebAuthn <strong>Passkeys</strong> stop phishing dead because the browser signs challenges bound to the real origin domain (a fake lookalike site fails cryptographically), and <code>AAGUID</code> allowlists verify approved hardware keys. For <strong>machines and microservices</strong>, <strong>SPIFFE/SPIRE</strong> issues auto-rotated X.509 certificates (<code>SVID</code>s) directly to each running container—no static API keys required anywhere.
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
            <>
              <p>
                Notice how <strong>option (d)</strong> solves both halves of the question at once: <strong>OIDC federation</strong> removes the static bootstrap secret (&ldquo;Secret Zero&rdquo;) by using a signed, short-lived GitHub JWT; <strong>exact <code>sub</code>/<code>environment</code> claim pinning</strong> prevents untrusted branches or pull requests from impersonating production; and a <strong>15-minute dynamic Vault lease</strong> ensures the database password automatically expires after the migration ends.
              </p>
              <p>
                Eliminate the other choices step by step. <strong>Option (a)</strong> confuses encoding with encryption—base64 offers zero secrecy and permanently exposes the password in Git history. <strong>Option (b)</strong> violates both dynamic leasing and least privilege by placing an all-powerful Vault root token in shared CI secrets for 90 days. <strong>Option (c)</strong> demonstrates the classic wildcard OIDC trust bug: <code>repo:org/*</code> allows any developer branch or pull-request workflow to steal production database access. As a final safety net, pair option (d) with <code>gitleaks</code> pre-commit hooks and GitHub Push Protection to catch legacy static tokens before they land in Git.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
