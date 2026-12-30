import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function TrustingTrustDdcSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Ken Thompson's 1984 self-reproducing Trusting Trust compiler backdoor versus David A. Wheeler's Diverse Double-Compiling countermeasure using an independent trusted compiler"
    >
      <defs>
        <marker id="tt-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="tt-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="tt-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top Panel: Ken Thompson Trusting Trust (1984) */}
      <rect
        x="10"
        y="8"
        width="820"
        height="148"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger-border)"
        strokeWidth="1.5"
      />
      <text x="26" y="29" fontSize="11.6" fontWeight="700" fill="var(--danger)">
        A. Thompson’s Trusting Trust (1984): Self-Reproducing Binary Backdoor Invisible in Source Code
      </text>

      <rect x="26" y="44" width="170" height="66" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="111" y="67" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        Clean Source Code
      </text>
      <text x="111" y="85" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        login.c &amp; cc.c (0 bugs)
      </text>

      <line x1="196" y1="77" x2="232" y2="77" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#tt-arr-danger)" />

      <rect x="236" y="44" width="240" height="66" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="356" y="65" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        Trojaned Compiler Binary (cc_bad)
      </text>
      <text x="356" y="83" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Sees login.c -&gt; emits backdoor
      </text>
      <text x="356" y="99" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Sees cc.c -&gt; reinjects itself!
      </text>

      <line x1="476" y1="77" x2="514" y2="77" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#tt-arr-danger)" />

      <rect x="518" y="44" width="296" height="66" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="666" y="67" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        Rebuilt cc’ &amp; login Binaries
      </text>
      <text x="666" y="85" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Self-compilation preserves hidden trojan
      </text>

      <rect x="26" y="120" width="788" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="420" y="137" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--danger)">
        Lesson: Auditing source code alone fails if the Trusted Computing Base (TCB) compiler binary is subverted.
      </text>

      {/* Bottom Panel: Diverse Double-Compiling (Wheeler 2009) */}
      <rect
        x="10"
        y="168"
        width="820"
        height="164"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="26" y="189" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. Wheeler’s Diverse Double-Compiling (DDC, 2009): Breaking Compiler Monoculture
      </text>

      {/* Branch 1: Trusted independent compiler */}
      <rect x="26" y="202" width="190" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="121" y="221" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        1. Independent Compiler T
      </text>
      <text x="121" y="236" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        e.g., Clang / TinyCC on cc.c
      </text>

      <line x1="216" y1="224" x2="250" y2="224" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#tt-arr-ok)" />

      <rect x="254" y="202" width="180" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="344" y="221" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Stage 1 Output: cc_T
      </text>
      <text x="344" y="236" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Recompiles cc.c -&gt; cc_1
      </text>

      {/* Branch 2: Suspect compiler */}
      <rect x="26" y="256" width="190" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="121" y="275" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        2. Suspect Compiler A
      </text>
      <text x="121" y="290" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        cc_bad compiles cc.c
      </text>

      <line x1="216" y1="278" x2="250" y2="278" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tt-arr-accent)" />

      <rect x="254" y="256" width="180" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="344" y="275" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Stage 1 Output: cc_A
      </text>
      <text x="344" y="290" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Recompiles cc.c -&gt; cc_2
      </text>

      {/* Merge & Compare */}
      <line x1="434" y1="224" x2="484" y2="244" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#tt-arr-ok)" />
      <line x1="434" y1="278" x2="484" y2="258" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#tt-arr-danger)" />

      <rect x="488" y="204" width="326" height="94" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="651" y="227" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        SHA-256 Equivalence Check: cc_1 == cc_2 ?
      </text>
      <text x="651" y="250" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Match -&gt; No compiler backdoor present
      </text>
      <text x="651" y="271" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Mismatch -&gt; cc_A injected hidden code!
      </text>
      <text x="651" y="289" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Compiler T cannot know cc_A’s trojan signature
      </text>
    </svg>
  );
}

export const trustingTrustAndPackageEcosystemsTopic: Topic = {
  id: 'trusting-trust-and-package-ecosystems',
  number: '10.1',
  title: 'Trusting Trust & Package Ecosystem Attacks',
  summary:
    'Trace software supply-chain trust from Ken Thompson’s 1984 compiler backdoor and Diverse Double-Compiling (DDC) to Dependency Confusion, typosquatting, install-hook RCE, lockfile integrity hashes, and ephemeral CI/CD OIDC federation.',
  status: 'ready',
  sections: [
    {
      id: 'trusting-trust-dependency-confusion-oidc',
      number: '10.1.1',
      title: 'Trusting Trust, Dependency Confusion & Ephemeral CI/CD OIDC',
      depth: 'concept',
      summary:
        'Understand why auditing source code cannot catch a subverted build toolchain, how public-over-private registry resolution enables Dependency Confusion, and how lockfiles plus OIDC eliminate static CI secrets.',
      terms: [
        'Trusting Trust',
        'Diverse Double-Compiling (DDC)',
        'Trusted Computing Base (TCB)',
        'Dependency Confusion',
        'Subresource Integrity (SRI)',
        'OpenID Connect (OIDC)',
      ],
      slides: [
        {
          id: 'trusting-trust-and-ddc',
          title: 'Ken Thompson’s Trusting Trust (1984) & Diverse Double-Compiling',
          subtitle: 'Why clean source code compiled by a compromised binary produces a compromised binary',
          tag: 'Concept · Toolchain TCB',
          fragments: 1,
          takeaway:
            'Source inspection alone cannot verify binaries compiled by an untrusted toolchain; Diverse Double-Compiling breaks compiler monoculture by cross-checking with an independent compiler.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <TrustingTrustDdcSvg />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Breaking the Self-Hosting Loop">
                  A self-compiling compiler sits inside your <strong>Trusted Computing Base (TCB)</strong>: the minimal set of hardware, firmware, and software whose compromise defeats system security. Using{' '}
                  <strong>Diverse Double-Compiling (DDC)</strong>, compiling compiler source <code>cc.c</code> twice—once via an independent trusted compiler <em>T</em> and once via suspect compiler <em>A</em>—produces identical{' '}
                  <strong>Secure Hash Algorithm (SHA-256)</strong> digests only if <em>A</em> injected no hidden trojan.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In his 1984 Turing Award lecture <em>Reflections on Trusting Trust</em>, Ken Thompson demonstrated a three-stage attack: teach a C compiler to insert a backdoor into <code>login</code>, teach it to re-insert that recognition logic whenever compiling the compiler itself, and then delete the trojan lines from the compiler’s source code.
              </p>
              <p>
                David A. Wheeler (2009) proved that if you have source code for compiler <em>C</em> and a diverse independent compiler <em>T</em> (written separately or from an audited bootstrap seed like Stage0/Mes), compiling <em>C</em> with <em>T</em> produces a clean stage-1 binary <code>cc_T</code>; recompiling <em>C</em> with <code>cc_T</code> yields <code>cc_1</code>, which must bit-for-bit match <code>cc_2</code> produced via suspect binary <em>A</em> (provided deterministic builds hold).
              </p>
            </>
          ),
          references: [
            {
              label: 'Reflections on Trusting Trust',
              authors: 'Ken Thompson',
              venue: 'Communications of the ACM, Vol. 27, No. 8',
              year: 1984,
            },
            {
              label: 'Countering Trusting Trust through Diverse Double-Compiling',
              authors: 'David A. Wheeler',
              venue: 'ACSAC / PhD Dissertation, George Mason University',
              year: 2009,
            },
          ],
        },
        {
          id: 'dependency-confusion-and-ecosystems',
          title: 'Package Ecosystem Attacks: Dependency Confusion & Install Hooks',
          subtitle: 'How unscoped names, public version precedence, and lifecycle scripts turn npm/pip into remote execution',
          tag: 'Mechanism · Package Managers',
          fragments: 1,
          takeaway:
            'Dependency Confusion exploits package managers preferring a higher version on a public registry over a lower version on an internal registry, then executes attacker code via postinstall hooks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="Dependency Confusion (Alex Birsan, 2021): Public Version Precedence + postinstall RCE"
                  actors={[
                    { id: 'ci', label: 'CI/CD Runner', sublabel: 'npm install' },
                    { id: 'priv', label: 'Private Registry', sublabel: 'Internal Artifactory' },
                    { id: 'pub', label: 'Public Registry', sublabel: 'npmjs.org / PyPI' },
                  ]}
                  steps={[
                    {
                      from: 'ci',
                      to: 'priv',
                      label: 'Resolve unscoped "acme-metrics@^1.2.0"',
                      detail: 'Continuous Integration / Continuous Delivery (CI/CD) runner checks configured private registry, finding internal v1.2.4.',
                    },
                    {
                      from: 'ci',
                      to: 'pub',
                      label: 'Client also queries public registry for latest',
                      detail: 'Misconfigured fallback or unpinned resolver checks public npmjs.org for the same unscoped package name.',
                      kind: 'fault',
                    },
                    {
                      from: 'pub',
                      to: 'ci',
                      label: 'Returns attacker-claimed "acme-metrics@99.9.9"',
                      detail: 'Attacker spotted the internal name in leaked JS bundles and registered v99.9.9 publicly; client picks 99.9.9 > 1.2.4.',
                      kind: 'fault',
                    },
                    {
                      from: 'ci',
                      to: 'ci',
                      label: 'Executes package.json postinstall shell script',
                      detail: 'npm/pip runs install-time scripts automatically, exfiltrating CI environment variables and static deploy tokens.',
                      kind: 'fault',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Typosquatting, Slopsquatting & Lockfile Bypass">
                  Beyond Dependency Confusion, attackers register typosquatted names (<code>reqeusts</code>,{' '}
                  <code>crossenv</code>) and LLM-hallucinated package names (&ldquo;slopsquatting&rdquo;). Always enforce{' '}
                  <strong>scoped private packages</strong> (<code>@acme/pkg</code> routed solely to internal registries),{' '}
                  <code>npm ci --ignore-scripts</code>, and committed lockfiles pinning{' '}
                  <strong>Subresource Integrity (SRI)</strong> SHA-512 digests.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In 2021, security researcher Alex Birsan demonstrated Dependency Confusion across Apple, Microsoft, PayPal, and over 30 enterprises simply by discovering internal package names inside public JavaScript source maps or <code>package.json</code> references and claiming those unclaimed names at high version numbers on npm, PyPI, and RubyGems.
              </p>
              <p>
                <strong>Subresource Integrity (SRI)</strong> hashes in <code>package-lock.json</code> (e.g., <code>&quot;integrity&quot;: &quot;sha512-...&quot;</code>) ensure <code>npm ci</code> refuses any tarball whose bytes do not match the reviewed lockfile digest, blocking silent registry substitution.
              </p>
            </>
          ),
          references: [
            {
              label: 'Dependency Confusion: How I Hacked Into Apple, Microsoft and Dozens of Other Companies',
              authors: 'Alex Birsan',
              venue: 'Security Research Disclosure',
              year: 2021,
            },
          ],
        },
        {
          id: 'ephemeral-ci-oidc-and-mitigations',
          title: 'Hardening CI/CD: Lockfiles & Ephemeral OIDC Workload Federation',
          subtitle: 'Replacing long-lived static NPM_TOKEN and cloud secrets with short-lived cryptographic assertions',
          tag: 'Mechanism · Credential Elimination',
          fragments: 1,
          takeaway:
            'Replacing static CI secrets with OpenID Connect (OIDC) workload federation limits stolen tokens to a single ephemeral build window and binds publishing to an exact Git repository and branch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="CI/CD Publishing Posture: Static Deploy Secrets vs. Ephemeral OIDC Federation"
                  columns={['Security Property', 'Current State', 'Blast Radius / Verification']}
                  steps={[
                    {
                      label: '1. Legacy Static Secret',
                      summary: 'CI stores a long-lived NPM_TOKEN or AWS secret key; npm install runs postinstall hooks.',
                      status: 'fault',
                      state: {
                        'Registry Pinning': 'npm install (resolves floating ^1.2.0)',
                        'Lifecycle Scripts': 'Enabled (postinstall runs arbitrary shell)',
                        'Publisher Credential': 'Static NPM_TOKEN (valid 365 days, any IP)',
                        'Compromise Impact': 'Exfiltrated secret publishes backdoored releases forever',
                      },
                    },
                    {
                      label: '2. Lockfile + SRI Gate',
                      summary: 'Switch to npm ci --ignore-scripts with scoped @org/* private registry routing.',
                      status: 'normal',
                      state: {
                        'Registry Pinning': 'npm ci (enforces SHA-512 SRI lockfile hash)',
                        'Lifecycle Scripts': 'Disabled (--ignore-scripts blocks install RCE)',
                        'Publisher Credential': 'Static NPM_TOKEN (still high-value if leaked)',
                        'Compromise Impact': 'Dependency confusion blocked, static key risk remains',
                      },
                    },
                    {
                      label: '3. Ephemeral OIDC JWT',
                      summary: 'Replace static secrets with OpenID Connect (OIDC) JSON Web Token (JWT) workload federation.',
                      status: 'ok',
                      state: {
                        'Registry Pinning': 'npm ci --ignore-scripts + @org/* private scope',
                        'Lifecycle Scripts': 'Disabled by default in hardened CI step',
                        'Publisher Credential': 'Short-lived OIDC JWT (sub: repo:org/app:ref:v1.2)',
                        'Compromise Impact': 'Zero stored secrets; token expires in minutes & scoped to repo',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Trusted Publishing in npm, PyPI & Cloud IAM">
                  Major registries (PyPI Trusted Publishers, npm provenance, AWS IAM OIDC, GCP Workload Identity Federation) verify the CI provider&apos;s signed <strong>OIDC JWT</strong> claims (<code>repository</code>, <code>workflow_ref</code>, <code>environment</code>) instead of static API keys—preventing forked pull requests from minting release credentials.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Stolen CI secrets are a primary supply-chain pivot (seen in the 2021 Codecov bash uploader breach and CircleCI token incidents). When a build uses <strong>OIDC</strong>, the runner requests a signed JWT from the CI platform&apos;s OIDC issuer (e.g., <code>https://token.actions.githubusercontent.com</code>) containing immutable claims about which repository, commit SHA, and workflow initiated the job.
              </p>
              <p>
                The registry or cloud provider exchanges that short-lived JWT for a scoped, minutes-long publish session—leaving zero long-lived credentials in repository settings for malicious dependencies to harvest.
              </p>
            </>
          ),
        },
        {
          id: 'check-trusting-trust-and-ecosystems',
          title: 'Retrieval Check · Dependency Confusion & Toolchain Trust',
          subtitle: 'Diagnose why unscoped registry resolution fails and which architectural control stops it',
          tag: 'Check · Section 10.1',
          takeaway:
            'Dependency Confusion exploits public-over-private version precedence; scoped private routing plus lockfile SRI hashes and --ignore-scripts neutralize it.',
          visual: (
            <CheckQuestion
              scenario="A CI pipeline runs `npm install` on a project depending on internal unscoped `acme-telemetry@^1.2.0` while storing a static `NPM_TOKEN`."
              prompt="Why did Alex Birsan's Dependency Confusion attack succeed against private internal packages, and which single safeguard blocks version-precedence hijacking?"
              options={[
                {
                  id: 'a',
                  label: 'Public registries overwrite local git caches; running npm audit after installation blocks hijacks.',
                },
                {
                  id: 'b',
                  label: 'Clients pick higher public versions by default; scoping private registries and lockfiles blocks it.',
                },
                {
                  id: 'c',
                  label: 'Package tarballs lack TLS transport checks; switching HTTP mirrors to HTTPS endpoints blocks it.',
                },
                {
                  id: 'd',
                  label: 'Compilers inject backdoors into lockfiles; disabling compiler warnings during install blocks it.',
                },
              ]}
              correctId="b"
              explanation="Package managers querying both private and public registries pick the highest semver (e.g., public v99.9.9 over internal v1.2.0) and run postinstall scripts. Routing @org/* scopes exclusively to private registries and enforcing lockfile SHA-512 integrity hashes via `npm ci --ignore-scripts` blocks the hijack."
            />
          ),
          notes: (
            <>
              <p>
                Note why <code>npm audit</code> (Option A) cannot stop Dependency Confusion: a brand-new malicious package uploaded minutes earlier has no CVE entry in vulnerability databases yet. Defense must be structural (namespace isolation + cryptographic lockfile pinning + OIDC).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
