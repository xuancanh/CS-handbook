import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
} from '@/primitives';
import { SupplyChainProvenanceLab } from './labs/SupplyChainProvenanceLab';

function XzIfuncAttackChainSvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="XZ Utils CVE-2024-3094 attack chain: multi-year maintainer takeover leads to poisoned release tarball with build-to-host.m4 unpacking bad-3-corrupt_lzma2.xz into liblzma.so, installing a glibc IFUNC resolver that hooks OpenSSH sshd RSA_public_decrypt via the GOT before main executes"
    >
      <defs>
        <marker id="xz-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="xz-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top Panel: Build-Time Injection */}
      <rect
        x="10"
        y="8"
        width="820"
        height="164"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger-border)"
        strokeWidth="1.5"
      />
      <text x="26" y="29" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Build-Time Injection (CVE-2024-3094, XZ Utils 5.6.0 / 5.6.1 — Tarball Diverges From Upstream Git)
      </text>

      <rect x="20" y="44" width="180" height="114" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="110" y="65" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        1. Maintainer Takeover
      </text>
      <text x="110" y="83" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        2+ yr social engineering
      </text>
      <rect x="30" y="96" width="160" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="110" y="115" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Git commits look normal;
      </text>
      <text x="110" y="131" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        binary test fixtures added
      </text>

      <line x1="200" y1="101" x2="224" y2="101" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#xz-arr-warn)" />

      <rect x="228" y="44" width="184" height="114" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="320" y="65" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        2. Poisoned Tarball M4
      </text>
      <text x="320" y="83" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        build-to-host.m4
      </text>
      <rect x="238" y="96" width="164" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="320" y="115" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Absent from Git! Triggers
      </text>
      <text x="320" y="131" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        only in DEB / RPM builds
      </text>

      <line x1="412" y1="101" x2="436" y2="101" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#xz-arr-danger)" />

      <rect x="440" y="44" width="192" height="114" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="536" y="65" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        3. Unpacked Test Fixture
      </text>
      <text x="536" y="83" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        bad-3-corrupt_lzma2.xz
      </text>
      <rect x="450" y="96" width="172" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="536" y="115" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Extracts hidden .o payload
      </text>
      <text x="536" y="131" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        linked into liblzma.so
      </text>

      <line x1="632" y1="101" x2="656" y2="101" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#xz-arr-danger)" />

      <rect x="660" y="44" width="158" height="114" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="739" y="65" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        4. IFUNC Resolver
      </text>
      <text x="739" y="83" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        crc64_resolve()
      </text>
      <rect x="670" y="96" width="138" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="739" y="115" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        GNU Indirect Function
      </text>
      <text x="739" y="131" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        runs during ld.so load
      </text>

      {/* Bottom Panel: Runtime Execution Inside OpenSSH */}
      <rect
        x="10"
        y="186"
        width="820"
        height="146"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--purple-border)"
        strokeWidth="1.5"
      />
      <text x="26" y="208" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Runtime Hijack Inside OpenSSH Daemon (sshd) Before main() Even Runs
      </text>

      <rect x="24" y="222" width="184" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="116" y="244" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        sshd -&gt; libsystemd
      </text>
      <text x="116" y="262" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Transitively links liblzma.so
      </text>
      <text x="116" y="279" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        (Distro systemd notify patch)
      </text>

      <line x1="208" y1="258" x2="238" y2="258" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#xz-arr-danger)" />

      <rect x="242" y="222" width="268" height="72" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="376" y="244" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Dynamic Linker ld.so Resolves IFUNC
      </text>
      <text x="376" y="262" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Hooks audit / GOT before RELRO lock
      </text>
      <text x="376" y="279" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Redirects RSA_public_decrypt() pointer
      </text>

      <line x1="510" y1="258" x2="540" y2="258" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#xz-arr-danger)" />

      <rect x="544" y="222" width="272" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="680" y="244" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Pre-Auth SSH Remote Execution
      </text>
      <text x="680" y="262" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Checks Ed448 attacker signature
      </text>
      <text x="680" y="279" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Runs system() payload before auth!
      </text>

      <text x="420" y="318" textAnchor="middle" fontSize="9.6" fontWeight="650" fill="var(--text-secondary)">
        Discovered March 2024 by Andres Freund via 500 ms SSH login latency anomaly &amp; Valgrind errors.
      </text>
    </svg>
  );
}

export const forensicsSolarwindsAndXzUtilsTopic: Topic = {
  id: 'forensics-solarwinds-and-xz-utils',
  number: '10.3',
  title: 'Forensics: SolarWinds SUNBURST & XZ Utils (CVE-2024-3094)',
  summary:
    'Dissect two landmark real-world supply-chain compromises—SolarWinds SUNBURST (2020) build-pipeline DLL injection inside signed updates and XZ Utils CVE-2024-3094 tarball/IFUNC hijacking—plus CLI forensic auditing with cosign, nm, and objdump.',
  status: 'ready',
  sections: [
    {
      id: 'solarwinds-xz-forensics-and-cli',
      number: '10.3.1',
      title: 'SUNBURST, XZ Utils (CVE-2024-3094) & Forensic Binary Verification',
      depth: 'sota',
      summary:
        'Trace how adversaries subvert build servers and release tarballs behind valid vendor signatures, and verify artifacts end-to-end with cosign, SHA-256 rebuild parity, and ELF symbol inspection.',
      terms: [
        'SolarWinds SUNBURST',
        'Authenticode',
        'XZ Utils (CVE-2024-3094)',
        'GNU Indirect Function (IFUNC)',
        'Global Offset Table (GOT)',
        'cosign verify',
      ],
      slides: [
        {
          id: 'solarwinds-sunburst-forensics',
          title: 'SolarWinds SUNBURST (2020): Compromising the Build Inside the Signature',
          subtitle: 'How a resident CI file-watcher injected a backdoor DLL that shipped with a valid Authenticode signature',
          tag: 'SOTA & Failures · Build Forensics',
          fragments: 1,
          takeaway:
            'SolarWinds SUNBURST proved that signing compiled binaries on a persistent shared CI server fails if an attacker tampers with source or DLL artifacts between checkout and signing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="SolarWinds Orion Build Compromise (2020): SUNSPOT Watcher vs. MSBuild.exe"
                  actors={[
                    { id: 'git', label: 'Source Git Repo', sublabel: 'Clean code review' },
                    { id: 'ci', label: 'TeamCity / MSBuild', sublabel: 'Persistent CI host' },
                    { id: 'sign', label: 'Authenticode Signer', sublabel: 'Valid vendor cert' },
                  ]}
                  steps={[
                    {
                      from: 'git',
                      to: 'ci',
                      label: 'Checkout clean Orion source (InventoryManager.cs)',
                      detail: 'Upstream Git repository is untouched and passes developer pull-request review.',
                    },
                    {
                      from: 'ci',
                      to: 'ci',
                      label: 'SUNSPOT detects MSBuild.exe compiling Orion.sln',
                      detail: 'Resident implant watches Microsoft Build Engine (MSBuild) process arguments, swaps backdoored code in during compile, and restores clean source milliseconds later.',
                      kind: 'fault',
                    },
                    {
                      from: 'ci',
                      to: 'sign',
                      label: 'Passes Trojaned SolarWinds.Orion.Core.BusinessLayer.dll',
                      detail: 'Compiled Dynamic-Link Library (DLL) now contains the SUNBURST DNS-beacon backdoor, while Git remains clean.',
                      kind: 'fault',
                    },
                    {
                      from: 'sign',
                      to: 'ci',
                      label: 'Signs DLL with valid SolarWinds Authenticode key',
                      detail: 'Over 18,000 enterprise and government customers verify the valid signature and auto-install the backdoored update.',
                      kind: 'fault',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant" title="Why Valid Signatures Did Not Equal Integrity">
                  Authenticode proved <em>who signed the binary</em>, not <em>what source compiled it</em>. Defeating SUNBURST-class implants requires <strong>SLSA Level 3 isolated ephemeral builders</strong> (destroying persistence between jobs) paired with <strong>Reproducible Builds</strong> verifying that clean Git source compiles to the exact released SHA-256 hash.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Discovered by FireEye (Mandiant) in December 2020, the SolarWinds SUNBURST campaign demonstrated that post-compile code signing creates a false sense of security when the build server itself sits inside an unisolated persistent network.
              </p>
              <p>
                The SUNSPOT implant carefully verified build hashes and restored original files immediately after <code>MSBuild.exe</code> finished so engineers inspecting the workspace saw zero uncommitted diffs—and even kept builds passing unit tests by inserting the implant cleanly into a background initialization class.
              </p>
            </>
          ),
          references: [
            {
              label: 'SUNSPOT: An Implant in the Build Process',
              authors: 'CrowdStrike Intelligence',
              venue: 'Technical Forensic Report',
              year: 2021,
            },
          ],
        },
        {
          id: 'xz-utils-cve-2024-3094',
          title: 'XZ Utils (CVE-2024-3094, 2024): Social Engineering + M4 + IFUNC Hook',
          subtitle: 'Dissecting how an obfuscated test fixture hijacked OpenSSH RSA_public_decrypt via Executable and Linkable Format (ELF) dynamic linking',
          tag: 'SOTA & Failures · ELF Internals',
          fragments: 1,
          takeaway:
            'XZ Utils (CVE-2024-3094) hid its payload outside Git inside release tarballs, conditionally injecting an Executable and Linkable Format (ELF) IFUNC resolver into liblzma.so that hijacked OpenSSH before main() ran.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <XzIfuncAttackChainSvg />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Why IFUNC Resolvers Bypassed Traditional Control-Flow Checks">
                  A <strong>GNU Indirect Function (IFUNC)</strong> runs inside the dynamic linker (<code>ld.so</code>) at process startup to pick CPU-optimized implementations—<em>before</em> <code>main()</code> executes and before Full RELRO marks the <strong>Global Offset Table (GOT)</strong> read-only! That allowed <code>liblzma.so</code> to hijack <strong>Secure Shell (SSH)</strong> <code>RSA_public_decrypt</code> without touching OpenSSH source code.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Common Vulnerabilities and Exposures (CVE)-2024-3094</strong> combined human social engineering with deep <strong>Executable and Linkable Format (ELF)</strong> dynamic-linker internals. Over two years, sockpuppet accounts pressured the volunteer XZ maintainer to grant co-maintainer access to &ldquo;Jia Tan&rdquo; (<code>JiaT75</code>).
              </p>
              <p>
                In versions 5.6.0 and 5.6.1, the attacker committed benign-looking binary test fixtures (including <code>tests/files/bad-3-corrupt_lzma2.xz</code>) to Git, then quietly added a modified GNU <strong>M4</strong> macro (<code>build-to-host.m4</code>) only inside the signed release tarball—activating exclusively on x86-64 Linux <strong>Debian (DEB)</strong> and <strong>RPM Package Manager (RPM)</strong> builds where <code>sshd</code> links <code>libsystemd</code>, which pulls in <code>liblzma</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'CVE-2024-3094: Backdoor in Upstream xz/liblzma Leading to SSH Server Compromise',
              authors: 'Andres Freund',
              venue: 'oss-security mailing list disclosure',
              year: 2024,
            },
          ],
        },
        {
          id: 'forensic-verification-cli',
          title: 'Forensic Inspection: cosign verify, diff -rq, readelf & LD_DEBUG',
          subtitle: 'Verifying Sigstore provenance, unpacked tarball-to-Git tree parity, and ELF IFUNC GOT hooks',
          tag: 'Internals · Forensic CLI',
          fragments: 1,
          takeaway:
            'Combining cosign keyless attestation checks with unpacked tarball-vs-Git tree diffs and readelf/LD_DEBUG inspection catches both provenance tampering and hidden IFUNC hooks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="End-to-End Provenance, Tarball Tree Diff & ELF IFUNC Audit"
                  filename="verify_supply_chain.sh"
                  language="bash"
                  code={`# 1. Verify Sigstore keyless signature + Fulcio OIDC identity + Rekor proof
cosign verify \\
  --certificate-identity "https://github.com/org/app/.github/workflows/release.yml@refs/tags/v1.4.0" \\
  --certificate-oidc-issuer "https://token.actions.githubusercontent.com" \\
  ghcr.io/org/app@sha256:8f4d9c21...a19c

# 2. Unpack release tarball and compare trees against pinned Git tag
mkdir -p /tmp/git-tree /tmp/tar-tree
git archive --format=tar v5.6.1 | tar -xf - -C /tmp/git-tree
tar -xzf xz-5.6.1.tar.gz --strip-components=1 -C /tmp/tar-tree
diff -rq /tmp/git-tree /tmp/tar-tree   # Flags extra/modified files (e.g. build-to-host.m4)

# 3. Inspect ELF IFUNC resolvers in liblzma & trace runtime GOT bindings
nm -D /lib/x86_64-linux-gnu/liblzma.so.5 | grep -E ' i |crc64_resolve'
readelf -Ws /lib/x86_64-linux-gnu/liblzma.so.5 | grep IFUNC
LD_DEBUG=bindings /usr/sbin/sshd -t 2>&1 | grep RSA_public_decrypt`}
                  steps={[
                    {
                      title: 'Verify Sigstore OIDC Identity & Rekor Log',
                      lines: [2, 3, 4, 5],
                      tag: 'cosign verify',
                      explanation:
                        'Pins both the exact workflow URI in Fulcio’s certificate Subject Alternative Name and the GitHub OIDC issuer, while verifying Rekor’s Merkle inclusion timestamp.',
                    },
                    {
                      title: 'Diff Unpacked Tarball Tree Against Clean Git Tag',
                      lines: [8, 9, 10, 11],
                      tag: 'diff -rq',
                      explanation:
                        'Comparing raw git archive sha256sum to a .tar.gz always mismatches (gzip headers + Autotools configure files). Unpacking both trees and running diff -rq (plus git ls-tree) surfaces unreviewed M4 macros like build-to-host.m4.',
                    },
                    {
                      title: 'Audit ELF IFUNC Resolvers & Runtime GOT Bindings',
                      lines: [14, 15, 16],
                      tag: 'readelf & LD_DEBUG',
                      explanation:
                        'Because /usr/sbin/sshd on disk is unmodified (and -fno-plt/CET omits .plt), objdump -d -j .plt misses XZ. readelf -Ws flags STT_GNU_IFUNC resolvers in liblzma.so.5 while LD_DEBUG=bindings traces runtime GOT resolution.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="From Reactive CVE Scanning to Proactive Provenance Gates">
                  Admission controllers (such as Kyverno or Sigstore Policy Controller in Kubernetes) enforce <code>cosign verify</code> policies at deploy time—rejecting unsigned images or builds lacking SLSA v1.0 Level 3 provenance before pods ever schedule.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <code>cosign verify</code> pins an immutable digest (<code>@sha256:...</code>) rather than a mutable container tag (<code>:v1.4.0</code>). Pinning mutable tags leaves deployments vulnerable to Time-of-Check to Time-of-Use (TOCTOU) tag swaps in the container registry.
              </p>
              <p>
                You can also enumerate Git-tracked filenames via <code>git ls-tree -r --name-only v5.6.1</code> before running <code>autoreconf</code> and diffing generated build files. On ELF systems, <code>readelf -Ws</code> flags <code>STT_GNU_IFUNC</code> symbols (reported as type <code>i</code> in <code>nm -D</code>), while <code>LD_DEBUG=bindings</code> (or <code>gdb</code> GOT inspection) reveals where <code>ld.so</code> actually points <code>RSA_public_decrypt</code> instead of inspecting static Procedure Linkage Table (<code>PLT</code>) stubs alone.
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
          id: 'check-solarwinds-and-xz',
          title: 'Retrieval Check · SUNBURST & XZ Utils Supply-Chain Forensics',
          subtitle: 'Identify the structural flaw common to both SolarWinds SUNBURST and XZ Utils (CVE-2024-3094)',
          tag: 'Check · Section 10.3',
          takeaway:
            'Both SUNBURST and XZ Utils evaded upstream Git code review by injecting malicious code downstream—inside the build server or release tarball—highlighting the need for isolated builds and reproducible source parity.',
          visual: (
            <CheckQuestion
              scenario="Upstream Git commits passed peer review in both SolarWinds Orion (2020) and XZ Utils 5.6.1 (2024), yet shipped binaries executed backdoors."
              prompt="Why did both SolarWinds SUNBURST and XZ Utils (CVE-2024-3094) evade downstream code review of the clean upstream Git source repository?"
              options={[
                {
                  id: 'a',
                  label: 'Malicious payloads were injected after Git commit during CI build or release tarball packaging.',
                },
                {
                  id: 'b',
                  label: 'Both attackers forged SHA-256 hash collisions inside the upstream Git commit graph history.',
                },
                {
                  id: 'c',
                  label: 'Downstream package managers stripped all Authenticode and GPG signatures before compilation.',
                },
                {
                  id: 'd',
                  label: 'Both exploits corrupted kernel page-cache flags at runtime rather than modifying executables.',
                },
              ]}
              correctId="a"
              explanation="In SolarWinds SUNBURST, SUNSPOT swapped source during MSBuild compilation on the CI server before Authenticode signing; in XZ Utils, the attacker kept Git clean while slipping build-to-host.m4 into the release tarball to unpack bad-3-corrupt_lzma2.xz during package builds."
            />
          ),
          notes: (
            <>
              <p>
                Connecting the whole chapter: Ken Thompson warned in 1984 that clean source does not guarantee a clean binary if the build boundary is untrusted. SLSA Level 3 ephemeral builders, Sigstore OIDC/Fulcio/Rekor provenance, SBOM visibility, and bit-for-bit reproducible builds directly close that gap.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
