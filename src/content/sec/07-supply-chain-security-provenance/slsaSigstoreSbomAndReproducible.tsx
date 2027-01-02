import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';

function SigstoreFulcioRekorSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Sigstore keyless signing architecture: Ephemeral CI Runner sends OpenID Connect JWT and public key to Fulcio CA for a 10-minute X.509 certificate, signs artifact SHA-256 digest and deletes the private key, logs signature in Rekor Merkle transparency log, and downstream verifier validates via cosign verify"
    >
      <defs>
        <marker id="sig-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sig-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Outer Signing Panel */}
      <rect
        x="10"
        y="8"
        width="820"
        height="174"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="26" y="30" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        A. Keyless Signing Pipeline (Build Time — Ephemeral Identity Bound Without Long-Lived Keys)
      </text>

      {/* Step 1: CI Runner */}
      <rect x="22" y="46" width="176" height="118" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="110" y="68" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        1. CI/CD Runner
      </text>
      <text x="110" y="86" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Gen ECDSA (pk, sk)
      </text>
      <rect x="32" y="98" width="156" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="110" y="117" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Fetches GitHub OIDC
      </text>
      <text x="110" y="133" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        JWT (repo + commit)
      </text>

      <line x1="198" y1="105" x2="224" y2="105" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sig-arr-accent)" />

      {/* Step 2: Fulcio CA */}
      <rect x="228" y="46" width="176" height="118" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="316" y="68" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        2. Fulcio Root CA
      </text>
      <text x="316" y="86" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Verifies OIDC JWT
      </text>
      <rect x="238" y="98" width="156" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="316" y="117" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Issues ~10-min X.509
      </text>
      <text x="316" y="133" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        SAN = repo/workflow
      </text>

      <line x1="404" y1="105" x2="430" y2="105" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sig-arr-accent)" />

      {/* Step 3: Sign & Wipe */}
      <rect x="434" y="46" width="180" height="118" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="524" y="68" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        3. Sign &amp; Zero sk
      </text>
      <text x="524" y="86" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Sign(sk, SHA-256)
      </text>
      <rect x="444" y="98" width="160" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="524" y="117" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Signs artifact digest
      </text>
      <text x="524" y="133" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--teal)">
        Discards private key!
      </text>

      <line x1="614" y1="105" x2="640" y2="105" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sig-arr-ok)" />

      {/* Step 4: Rekor Transparency Log */}
      <rect x="644" y="46" width="174" height="118" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="731" y="68" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        4. Rekor Log
      </text>
      <text x="731" y="86" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        CT-Style Merkle Tree
      </text>
      <rect x="654" y="98" width="154" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="731" y="117" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Logs (sig, cert, hash)
      </text>
      <text x="731" y="133" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Signed Time Proof
      </text>

      {/* Bottom Verification Panel */}
      <rect
        x="10"
        y="196"
        width="820"
        height="134"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="26" y="218" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. Downstream Verification (Months Later — cosign verify --certificate-identity ... --certificate-oidc-issuer ...)
      </text>

      <rect x="26" y="232" width="248" height="78" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="150" y="253" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Check 1 · Fulcio Chain &amp; Identity
      </text>
      <text x="150" y="272" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cert chains to Fulcio Root CA
      </text>
      <text x="150" y="289" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        SAN matches GitHub org/repo
      </text>

      <rect x="296" y="232" width="248" height="78" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="253" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Check 2 · Rekor Inclusion Time
      </text>
      <text x="420" y="272" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Signed Entry Timestamp (SET) falls in
      </text>
      <text x="420" y="289" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fulcio 10-min cert validity window!
      </text>

      <rect x="566" y="232" width="248" height="78" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="690" y="253" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Check 3 · Digest &amp; Non-Equivocation
      </text>
      <text x="690" y="272" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Signature matches SHA-256 artifact
      </text>
      <text x="690" y="289" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Public log exposes rogue signings
      </text>
    </svg>
  );
}

const cardStyle = {
  minWidth: 0,
  padding: '0.6rem 0.75rem',
  borderRadius: '8px',
  background: 'var(--bg-elevated)',
  border: '1px solid var(--border-strong)',
  fontSize: '0.82rem',
  lineHeight: 1.42,
} as const;

export const slsaSigstoreSbomAndReproducibleTopic: Topic = {
  id: 'slsa-sigstore-sbom-and-reproducible',
  number: '10.2',
  title: 'SLSA, Sigstore, SBOMs & Reproducible Builds',
  summary:
    'Establish verifiable build provenance using SLSA v1.0 Build Levels 1–3, Sigstore keyless OIDC/Fulcio/Rekor certificates, Software Bill of Materials (SPDX & CycloneDX), and bit-for-bit Reproducible Builds via SOURCE_DATE_EPOCH.',
  status: 'ready',
  sections: [
    {
      id: 'provenance-transparency-sbom-reproducibility',
      number: '10.2.1',
      title: 'SLSA v1.0, Sigstore Keyless Signing, SBOMs & Reproducible Builds',
      depth: 'mechanism',
      summary:
        'Connect non-falsifiable isolated build provenance (SLSA), short-lived Certificate Transparency-backed signatures (Sigstore), standardized dependency manifests (SPDX/CycloneDX), and deterministic compilation.',
      terms: [
        'SLSA v1.0',
        'Non-Falsifiable Provenance',
        'Hermeticity',
        'Sigstore',
        'Fulcio',
        'Rekor',
        'SBOM (SPDX / CycloneDX)',
        'SOURCE_DATE_EPOCH',
      ],
      slides: [
        {
          id: 'slsa-v1-build-levels',
          title: 'SLSA v1.0: Non-Falsifiable Provenance Across Build Levels',
          subtitle: 'Moving from unsigned artifacts to isolated, ephemeral builders that attackers cannot forge',
          tag: 'Mechanism · Build Integrity',
          fragments: 2,
          takeaway:
            'SLSA Build Level 3 isolates every build inside an ephemeral platform-controlled runner so user build scripts cannot tamper with provenance generation or signing keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="SLSA v1.0 (Supply-chain Levels for Software Artifacts) Build Track Assurance"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'Build L0 · No Provenance',
                      sublabel: 'Ad-hoc developer laptop build; no metadata',
                      value: 10,
                      displayValue: 'No Guarantees',
                      tone: 'danger',
                    },
                    {
                      label: 'Build L1 · Provenance Exists',
                      sublabel: 'Build script emits unsigned JSON provenance',
                      value: 35,
                      displayValue: 'Mistake Guard',
                      tone: 'warn',
                    },
                    {
                      label: 'Build L2 · Hosted & Signed',
                      sublabel: 'Hosted CI platform signs provenance outside build step',
                      value: 68,
                      displayValue: 'Tamper-Evident',
                      tone: 'accent',
                    },
                    {
                      label: 'Build L3 · Isolated & Ephemeral',
                      sublabel: 'Hardened multi-tenant isolation; non-falsifiable keys',
                      value: 100,
                      displayValue: 'Non-Falsifiable',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Higher SLSA v1.0 Build Levels shrink the build Trusted Computing Base: at Level 3, even a compromised build script in another job cannot read signing keys or forge builder metadata."
                />
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.55rem',
                  }}
                >
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--warn)' }}>Build L0 vs. L1</strong> — <strong>L0</strong> ships binaries with zero metadata. <strong>L1</strong> outputs an <em>unsigned</em> JSON birth certificate—useful to catch accidental typos, but anyone can edit it.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--accent)' }}>Build L2 (Hosted &amp; Signed)</strong> — A hosted CI platform signs provenance outside the user&apos;s step, blocking tampering <em>in transit</em>. Risk left: shared persistent runners can leak state across jobs.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--ok)' }}>Build L3 (Isolated &amp; Ephemeral)</strong> — Every build runs in a fresh, locked-down container/VM destroyed afterward. Keys live outside user code, making provenance <strong>non-falsifiable</strong>.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--purple)' }}>Hermeticity &amp; in-toto Statement</strong> — <strong>Hermetic</strong> builds pull zero live internet files after deps are fetched. An <strong>in-toto attestation</strong> is the JSON envelope binding <code>subject</code> SHA-256 + <code>source</code> commit + <code>builder</code> ID.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="What Makes Provenance Non-Falsifiable?">
                  Under <strong>Supply-chain Levels for Software Artifacts (SLSA) v1.0</strong>, even a malicious <code>Makefile</code> inside a Build L3 job cannot steal the signing key or lie about which Git commit it compiled—because the trusted outer platform, not user code, records and signs the output digest.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the bar chart from top to bottom as a trust ladder. <strong>SLSA v1.0</strong> (pronounced &ldquo;salsa&rdquo;, published in 2023) defines four Build Track levels—L0 through L3—measuring how hard it is for an attacker to tamper with the build process or fake the artifact&apos;s birth certificate (provenance). At <strong>L0</strong>, someone compiles a binary on a laptop with zero record. At <strong>L1</strong>, a script prints an unsigned JSON summary—helpful for debugging mistakes, useless against a determined attacker who can simply rewrite the JSON.
              </p>
              <p>
                At <strong>L2</strong>, a hosted CI platform signs the provenance record outside the user&apos;s script so downstream consumers can spot post-build tampering. However, if that CI server is reused across jobs, a compromised earlier job might leave malicious files behind. <strong>L3</strong> closes that loophole with strict, ephemeral isolation: every build starts inside a brand-new sandbox, runs without access to the platform&apos;s signing key, and is wiped immediately afterward. That is what &ldquo;non-falsifiable provenance&rdquo; means.
              </p>
              <p>
                Look at the bottom-right card for two key companion terms. <strong>Hermeticity</strong> means a build is sealed off from live internet calls and hidden machine settings once dependencies are fetched, preventing mid-build surprises. An <strong>in-toto attestation</strong> is the standard JSON format carrying three core facts: the <em>subject</em> (artifact SHA-256 digest), the <em>source</em> (exact Git repo + commit SHA), and the <em>builder</em> (verified CI platform identity). Keep in mind that SLSA L3 proves the build server stayed honest—it still pairs with code review, SBOMs, and reproducible builds to catch bad commits upstream.
              </p>
            </>
          ),
          references: [
            {
              label: 'SLSA Specification v1.0 (Supply-chain Levels for Software Artifacts)',
              authors: 'OpenSSF SLSA Steering Committee',
              venue: 'slsa.dev',
              year: 2023,
            },
          ],
        },
        {
          id: 'sigstore-fulcio-rekor-architecture',
          title: 'Sigstore Keyless Signing: OIDC + Fulcio + Rekor',
          subtitle: 'Eliminating long-lived GPG/signing keys with short-lived X.509 certificates and transparency logs',
          tag: 'Internals · Cryptographic Attestation',
          fragments: 2,
          takeaway:
            'Sigstore binds an ephemeral ECDSA public key to a workload OIDC identity via Fulcio and freezes the signing moment inside Rekor’s immutable CT-style Merkle tree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <SigstoreFulcioRekorSvg />
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.55rem',
                  }}
                >
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--accent)' }}>ECDSA Ephemeral Keypair (pk, sk)</strong> — A temporary Elliptic Curve signing key generated fresh in RAM for one build. The private key <code>sk</code> signs the artifact hash and is wiped seconds later—nothing to steal or rotate.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--purple)' }}>Fulcio CA &amp; X.509 SAN</strong> — A free Certificate Authority (CA) that checks the CI&apos;s OIDC JWT and hands back a ~10-minute <strong>X.509 certificate</strong> whose Subject Alternative Name (<code>SAN</code>) stamps the exact repo/workflow URL.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--ok)' }}>Rekor Merkle Log &amp; SET</strong> — A public, append-only ledger modeled on HTTPS <strong>Certificate Transparency (CT)</strong>. It stamps each entry with a <strong>Signed Entry Timestamp (SET)</strong> and cryptographic Merkle proof—nobody can quietly rewrite history.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--teal)' }}>Cosign CLI</strong> — The developer tool that orchestrates Steps 1–4 when signing (<code>cosign sign</code>) and checks Checks 1–3 automatically before deployment (<code>cosign verify</code>).
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Why Short-Lived Keys + Transparency Beat Static GPG Keys">
                  Traditional PGP/GPG keys are fragile: maintainers lose them, forget to rotate them, or leak passphrases into CI secrets. With <strong>Sigstore</strong>, there is no long-lived private key to guard—and any unauthorized signing using a hijacked repo shows up publicly in <strong>Rekor</strong> immediately.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow Panel A of the diagram from left to right to watch the four-step &ldquo;keyless&rdquo; signing ceremony—it is called keyless not because there are no keys, but because no human or server ever stores a <em>long-lived</em> private key. In Step 1, the CI runner generates a brand-new temporary keypair (<code>pk</code>, <code>sk</code>) in RAM and grabs its signed GitHub <strong>OIDC JWT</strong> proving which repo and commit are building.
              </p>
              <p>
                In Step 2, the runner sends its public key <code>pk</code> and that JWT to <strong>Fulcio</strong>. Fulcio verifies the JWT, then issues an <strong>X.509 certificate</strong> valid for only ~10 minutes, stamping the repo and workflow path into the certificate&apos;s Subject Alternative Name (<code>SAN</code>). In Step 3, the runner signs the artifact&apos;s <code>SHA-256</code> fingerprint with <code>sk</code> and immediately zeroes out <code>sk</code> from memory. In Step 4, the signature, certificate, and artifact hash are appended to <strong>Rekor</strong>, a public tamper-evident Merkle tree log that returns a cryptographically signed timestamp proof (SET).
              </p>
              <p>
                Now trace Panel B months later when a customer runs <code>cosign verify</code>. Because the Fulcio certificate expired after 10 minutes, a naive checker would reject it! Instead, <code>cosign verify</code> runs three checks together: (1) the certificate chains to Fulcio and its <code>SAN</code> matches the expected GitHub org/repo, (2) Rekor&apos;s <strong>Signed Entry Timestamp (SET)</strong> proves the signature was recorded <em>during</em> that valid 10-minute window, and (3) the signature matches the artifact&apos;s exact <code>SHA-256</code> digest. Because Rekor is public, monitors catch rogue releases right away.
              </p>
            </>
          ),
        },
        {
          id: 'sbom-spdx-cyclonedx-and-reproducible',
          title: 'Software Bill of Materials (SBOM: SPDX & CycloneDX) and Reproducible Builds',
          subtitle: 'Inventory every transitive dependency via an SBOM—and prove the compiled binary matches source bit-for-bit',
          tag: 'Internals · Inventory & Determinism',
          fragments: 2,
          takeaway:
            'Software Bills of Materials (SBOMs: SPDX and CycloneDX) expose transitive libraries for Common Vulnerabilities and Exposures (CVE) triage, while Reproducible Builds (SOURCE_DATE_EPOCH) let rebuilders verify binaries without trusting the builder.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="Closing the Verification Loop: Provenance + SBOM + Deterministic Rebuilds"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Provenance (SLSA) -> Answers WHO built it',
                      tex: '\\text{Sigstore}(\\text{Builder}_{\\text{OIDC}}, \\text{GitCommit}) \\implies \\text{SHA256}(\\text{Artifact})',
                      note: 'Proves the artifact digest came from a specific CI workflow and commit, not a developer laptop.',
                    },
                    {
                      label: '2. Inventory (Software Bill of Materials — SBOM: SPDX / CycloneDX)',
                      tex: '\\text{SBOM} = \\{\\text{pkg}_{i}, \\text{version}_{i}, \\text{PURL}_{i}, \\text{SHA256}_{i}\\}_{i=1}^{n}',
                      note: 'SPDX (ISO/IEC 5962) and OWASP CycloneDX (ECMA-424) list every direct and nested library so teams find affected apps during new CVE alerts (e.g., Log4Shell or liblzma) in seconds.',
                    },
                    {
                      label: '3. Reproducible Builds -> Eliminates blind builder trust',
                      tex: '\\text{Build}_1(\\text{Src}, \\text{SOURCE\\_DATE\\_EPOCH}) \\stackrel{?}{=} \\text{Build}_2(\\text{Src}, \\text{SOURCE\\_DATE\\_EPOCH})',
                      note: 'Pinning timestamps, sorting file order, and stripping absolute build paths lets independent rebuilders reproduce the identical SHA-256 binary.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.55rem',
                  }}
                >
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--accent)' }}>SPDX vs. CycloneDX (SBOM Formats)</strong>
                    <div style={{ marginTop: '0.25rem', color: 'var(--text-secondary)' }}>
                      Both tag libraries with a uniform <strong>Package URL (PURL)</strong> like <code>pkg:npm/lodash@4.17.21</code>. <strong>SPDX</strong> (Linux Foundation / ISO/IEC 5962) excels at <em>licensing &amp; provenance</em> graphs. <strong>CycloneDX</strong> (OWASP / ECMA-424) excels at <em>security triage</em> &amp; VEX (whether a CVE is actually exploitable).
                    </div>
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--ok)' }}>Worked Trace · Bit-for-Bit SHA-256 Match</strong>
                    <div className="mono" style={{ marginTop: '0.25rem', fontSize: '0.75rem', lineHeight: 1.5 }}>
                      <div style={{ color: 'var(--danger)' }}>
                        Unpinned: B1(10:00:01, /home/a) = a91f..c2 != B2(10:00:09, /home/b) = 4d80..1e
                      </div>
                      <div style={{ color: 'var(--ok)' }}>
                        Pinned (SOURCE_DATE_EPOCH + -ffile-prefix-map): B1 = 7b3e..9f == B2 = 7b3e..9f
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Common Reproducibility Breakers & SBOM Blind Spots">
                  Unpinned <code>__DATE__</code> macros, unsorted <code>readdir()</code> link orders, and embedded <code>/home/runner/...</code> debug paths break bit-for-bit reproducibility even when source is identical—use <code>SOURCE_DATE_EPOCH</code> and <code>-ffile-prefix-map</code>. Likewise, build-time <strong>SBOMs</strong> miss dependencies baked into container base images unless you also scan runtime layers.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Reveal the three equations inside the derivation box one by one—together they close the entire supply-chain trust loop. Equation 1 (<strong>Provenance</strong>) answers <em>who</em> built the binary and from which commit. Equation 2 (<strong>SBOM</strong>) answers <em>what ingredients</em> are tucked inside, including nested (&ldquo;transitive&rdquo;) libraries pulled in five levels deep that no developer directly typed. Equation 3 (<strong>Reproducible Builds</strong>) answers <em>did the builder cheat?</em> by letting a second independent machine compile the exact same source and check whether the <code>SHA-256</code> hash matches bit-for-bit.
              </p>
              <p>
                In the two cards below, compare the two leading SBOM standards first: <strong>SPDX</strong> is widely favored for legal license compliance and provenance graphs, while <strong>CycloneDX</strong> shines in security workflows (including VEX statements showing whether a known CVE in a dependency is actually reachable). Both use standard <strong>PURL</strong> identifiers like <code>pkg:npm/lodash@4.17.21</code> so scanners agree on package names.
              </p>
              <p>
                Now study the tiny worked hash trace on the right. Compilers normally embed wall-clock timestamps and local folder paths inside binaries, so two completely honest builds (<code>B1</code> and <code>B2</code>) produce wildly different hashes (<code>a91f..c2</code> vs. <code>4d80..1e</code>)—making a real attack indistinguishable from normal build noise! Setting the <code>SOURCE_DATE_EPOCH</code> environment variable (pinning one fixed timestamp), stripping local directory paths with <code>-ffile-prefix-map</code>, and sorting file inputs forces both clean builds to emit the exact same digest (<code>7b3e..9f</code>). If a compromised builder sneaks in even a single instruction, the mismatch jumps right off the screen.
              </p>
            </>
          ),
        },
        {
          id: 'check-slsa-sigstore-sbom',
          title: 'Retrieval Check · Sigstore Keyless Verification & Rekor',
          subtitle: 'Explain how short-lived Fulcio certificates remain verifiable long after expiration',
          tag: 'Check · Section 10.2',
          takeaway:
            'Sigstore pairs ephemeral 10-minute Fulcio X.509 certificates with Rekor’s append-only Merkle transparency log so verifiers prove signing occurred during the certificate’s valid window.',
          visual: (
            <CheckQuestion
              scenario="A release signed via Sigstore keyless mode uses a Fulcio X.509 certificate valid for only 10 minutes, and the CI runner wipes the ECDSA private key immediately."
              prompt="In Sigstore's keyless workflow, how can `cosign verify` validate an artifact months later if Fulcio only issues 10-minute X.509 certificates and the private key is deleted?"
              options={[
                {
                  id: 'a',
                  label: 'Fulcio automatically renews expired build certificates inside the client binary every ten minutes.',
                },
                {
                  id: 'b',
                  label: 'Cosign skips certificate expiration checks whenever a GitHub Actions OIDC issuer string matches.',
                },
                {
                  id: 'c',
                  label: 'GitHub Actions permanently archives the ephemeral private key inside the public SBOM manifest.',
                },
                {
                  id: 'd',
                  label: 'Rekor records an immutable Merkle timestamp proof showing the cert was valid when signing ran.',
                },
              ]}
              correctId="d"
              explanation="Verification checks that the signature entered Rekor's append-only Merkle transparency log within the Fulcio certificate's 10-minute validity window. Once that timestamped inclusion proof is verified, the artifact remains trustworthy forever without storing any long-lived private key."
            />
          ),
          notes: (
            <>
              <p>
                Match this question straight back to Panel B of the Sigstore diagram. Option <strong>D</strong> captures the exact role of <strong>Rekor</strong>: its immutable append-only Merkle log freezes the signing event inside a Signed Entry Timestamp (SET), proving that the signature existed while the 10-minute Fulcio certificate was legitimately alive.
              </p>
              <p>
                Look at why the three distractors would break security immediately: Option <strong>A</strong> describes an impossible perpetual renewal loop (and would keep compromised certs alive forever); Option <strong>B</strong> would turn off expiration checking altogether, letting attackers backdate fake signatures; and Option <strong>C</strong> would publish the secret signing key to the whole world inside an SBOM, allowing anyone to forge releases.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
