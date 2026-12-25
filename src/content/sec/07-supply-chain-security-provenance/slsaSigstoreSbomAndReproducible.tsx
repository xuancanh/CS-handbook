import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';
import { SupplyChainProvenanceLab } from './labs/SupplyChainProvenanceLab';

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
      <text x="420" y="272" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Rekor SET timestamp falls inside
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

export const slsaSigstoreSbomAndReproducibleTopic: Topic = {
  id: 'slsa-sigstore-sbom-and-reproducible',
  number: '7.2',
  title: 'SLSA, Sigstore, SBOMs & Reproducible Builds',
  summary:
    'Establish verifiable build provenance using SLSA v1.0 Build Levels 1–3, Sigstore keyless OIDC/Fulcio/Rekor certificates, Software Bill of Materials (SPDX & CycloneDX), and bit-for-bit Reproducible Builds via SOURCE_DATE_EPOCH.',
  status: 'ready',
  sections: [
    {
      id: 'provenance-transparency-sbom-reproducibility',
      number: '7.2.1',
      title: 'SLSA v1.0, Sigstore Keyless Signing, SBOMs & Reproducible Builds',
      depth: 'mechanism',
      summary:
        'Connect non-falsifiable isolated build provenance (SLSA), short-lived Certificate Transparency-backed signatures (Sigstore), standardized dependency manifests (SPDX/CycloneDX), and deterministic compilation.',
      terms: [
        'SLSA v1.0',
        'Non-Falsifiable Provenance',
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
          fragments: 1,
          takeaway:
            'SLSA Build Level 3 isolates every build inside an ephemeral platform-controlled runner so user build scripts cannot tamper with provenance generation or signing keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                <Callout kind="invariant" title="What Makes Provenance Non-Falsifiable?">
                  Under <strong>Supply-chain Levels for Software Artifacts (SLSA) v1.0</strong>, Level 2 still lets a rogue process on a shared persistent runner overwrite sibling build state. Only <strong>Build Level 3</strong> enforces strong ephemeral isolation so the build platform—not user code—records the Git commit, builder ID, and output digest.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>SLSA v1.0</strong> (pronounced &ldquo;salsa&rdquo;, 2023) separated its Build Track (Levels 0–3) cleanly around build-platform integrity. A SLSA provenance predicate (serialized as an in-toto attestation statement) binds three concrete facts: <em>Subject</em> (artifact <code>sha256</code> digest), <em>Source</em> (exact Git URI + commit SHA), and <em>Builder</em> (verified CI platform identity).
              </p>
              <p>
                Importantly, SLSA Level 3 stops cross-build tampering and secret theft on the build host, but does not by itself verify that the upstream source commit was honest—which is why SLSA pairs with source code review, <strong>Software Bill of Materials (SBOM)</strong> auditing, and reproducible builds.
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
          fragments: 1,
          takeaway:
            'Sigstore binds an ephemeral ECDSA public key to a workload OIDC identity via Fulcio and freezes the signing moment inside Rekor’s immutable CT-style Merkle tree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SigstoreFulcioRekorSvg />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Why Short-Lived Keys + Transparency Beat Static GPG Keys">
                  Traditional PGP/GPG keys fail in practice: maintainers lose keys, never rotate them, or leak passphrases. In <strong>Sigstore</strong>, the <strong>Elliptic Curve Digital Signature Algorithm (ECDSA)</strong> private key lives in RAM for seconds, <strong>Fulcio</strong> binds the public key to an <strong>OIDC</strong> workload identity inside an <strong>X.509</strong> certificate, and <strong>Rekor</strong> provides a <strong>Certificate Transparency (CT)</strong>-style append-only log proving when the signature existed.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Because Fulcio certificates expire in roughly 10 minutes, an attacker who later compromises a build runner cannot sign artifacts under an old certificate, and maintainers never store a long-lived private signing key in CI secrets.
              </p>
              <p>
                How does <code>cosign verify</code> trust an expired 10-minute certificate months later? Rekor issues a cryptographically signed entry timestamp (SET) and Merkle tree inclusion proof showing that the signature entered the public append-only log <em>within</em> the certificate&apos;s 10-minute validity window. Moreover, because Rekor is publicly auditable, unauthorized signings by a hijacked repository trigger immediate monitor alerts.
              </p>
            </>
          ),
        },
        {
          id: 'sbom-spdx-cyclonedx-and-reproducible',
          title: 'SBOMs (SPDX & CycloneDX) and Reproducible Builds',
          subtitle: 'Knowing every transitive dependency inside an artifact—and proving the binary matches source bit-for-bit',
          tag: 'Internals · Inventory & Determinism',
          fragments: 1,
          takeaway:
            'SBOMs (SPDX and CycloneDX) expose hidden transitive libraries for rapid CVE triage, while Reproducible Builds (SOURCE_DATE_EPOCH) let independent rebuilders verify a binary without trusting the builder.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                      label: '2. Inventory (SBOM: SPDX / CycloneDX) -> Answers WHAT is inside',
                      tex: '\\text{SBOM} = \\{\\text{pkg}_{i}, \\text{version}_{i}, \\text{PURL}_{i}, \\text{SHA256}_{i}\\}_{i=1}^{n}',
                      note: 'Software Package Data Exchange (SPDX, ISO/IEC 5962) and OWASP CycloneDX inventory transitive components so teams find CVE-2021-44228 (Log4Shell) or liblzma in seconds.',
                    },
                    {
                      label: '3. Reproducible Builds -> Eliminates blind builder trust',
                      tex: '\\text{Build}_1(\\text{Src}, \\text{SOURCE\\_DATE\\_EPOCH}) \\stackrel{?}{=} \\text{Build}_2(\\text{Src}, \\text{SOURCE\\_DATE\\_EPOCH})',
                      note: 'By pinning timestamps via SOURCE_DATE_EPOCH, sorting filesystem inputs, and stripping absolute build paths, independent rebuilders reproduce the identical SHA-256 binary.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Common Reproducibility Breakers & SBOM Blind Spots">
                  Unpinned <code>__DATE__</code> macros, unsorted <code>readdir()</code> link orders, and embedded <code>/home/runner/...</code> debug paths break bit-for-bit reproducibility even when source is identical—use <code>SOURCE_DATE_EPOCH</code> and <code>-ffile-prefix-map</code>. Likewise, build-time <strong>SBOMs</strong> miss dependencies injected only inside container base images unless you also scan runtime layers.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Software Bill of Materials (SBOM)</strong> formats solve two complementary needs: <strong>Software Package Data Exchange (SPDX)</strong> (Linux Foundation / ISO/IEC 5962:2021) excels at licensing and component provenance graphs, while <strong>OWASP CycloneDX</strong> (ECMA-424) focuses tightly on security vulnerability exploitability (VEX) and dependency trees. Both identify packages uniformly via Package URLs (<code>pkg:npm/...</code>, <code>pkg:deb/...</code>).
              </p>
              <p>
                <strong>Reproducible Builds</strong> close the final gap left by Ken Thompson&apos;s Trusting Trust and SolarWinds: if two independent builders in different environments produce the exact same binary hash from the same source + toolchain specification, any single-builder backdoor immediately produces a hash mismatch.
              </p>
            </>
          ),
        },
        {
          id: 'supply-chain-provenance-lab',
          title: 'Interactive Lab · SLSA Provenance & Sigstore Integrity Verifier',
          subtitle: 'Predict, observe, and diagnose Dependency Confusion, build tampering, XZ IFUNC hooks, and SLSA L3 verification',
          tag: 'Lab · Predict → Observe → Explain',
          takeaway:
            'Effective supply-chain admission gates combine scoped registry lockfiles, SLSA Level 3 provenance digests, Rekor inclusion proofs, and binary ELF/reproducibility verification.',
          visual: <SupplyChainProvenanceLab />,
          notes: (
            <>
              <p>
                Walk through all four presets starting at Step 0. Before advancing past Step 1, commit to a prediction distinguishing registry-layer hijacks (Dependency Confusion) from build/binary tampering (SolarWinds-style CI tampering and XZ Utils <code>IFUNC</code> injection) versus a fully verified SLSA Level 3 + Sigstore release.
              </p>
            </>
          ),
        },
        {
          id: 'check-slsa-sigstore-sbom',
          title: 'Retrieval Check · Sigstore Keyless Verification & Rekor',
          subtitle: 'Explain how short-lived Fulcio certificates remain verifiable long after expiration',
          tag: 'Check · Section 7.2',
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
                Notice why Option C would destroy keyless security: archiving private keys in an SBOM would let anyone forge signatures later. Option B would defeat expiration entirely. Only an append-only transparency log timestamp (Rekor) binds the signature to the exact 10-minute issuance window.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
