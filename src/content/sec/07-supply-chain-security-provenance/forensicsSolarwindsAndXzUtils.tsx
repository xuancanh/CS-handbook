import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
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
        test fixtures added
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
        in DEB / RPM builds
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
        runs in ld.so load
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

const cardStyle = {
  minWidth: 0,
  padding: '0.6rem 0.75rem',
  borderRadius: '8px',
  background: 'var(--bg-elevated)',
  border: '1px solid var(--border-strong)',
  fontSize: '0.82rem',
  lineHeight: 1.42,
} as const;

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
        'Full RELRO',
        'cosign verify',
      ],
      slides: [
        {
          id: 'solarwinds-sunburst-forensics',
          title: 'SolarWinds SUNBURST (2020): Compromising the Build Inside the Signature',
          subtitle: 'How a resident CI file-watcher injected a backdoor DLL that shipped with a valid Authenticode signature',
          tag: 'SOTA & Failures · Build Forensics',
          fragments: 2,
          takeaway:
            'SolarWinds SUNBURST proved that signing compiled binaries on a persistent shared CI server fails if an attacker tampers with source or DLL artifacts between checkout and signing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                      detail: 'Resident implant watches MSBuild process arguments, swaps backdoored code in during compile, and restores clean source milliseconds later.',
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
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.55rem',
                  }}
                >
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--accent)' }}>MSBuild &amp; DLL</strong> — <strong>MSBuild</strong> is Microsoft&apos;s build tool that turns C# source files into a runnable <strong>DLL (Dynamic-Link Library)</strong>—shared compiled code loaded by the SolarWinds Orion platform.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--danger)' }}>SUNSPOT &amp; Authenticode</strong> — <strong>SUNSPOT</strong> was the stealthy file-watcher implant hiding on the build server. <strong>Authenticode</strong> is Microsoft&apos;s code-signing stamp proving <em>SolarWinds signed the DLL</em>—not that the source inside matched Git!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Why Valid Signatures Did Not Equal Integrity">
                  Authenticode proved <em>who signed the binary</em>, not <em>what source compiled it</em>. Defeating SUNBURST-class implants requires <strong>SLSA Level 3 isolated ephemeral builders</strong> (destroying persistence between jobs) paired with <strong>Reproducible Builds</strong> verifying that clean Git source compiles to the exact released SHA-256 hash.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the four steps from left to right—it is a real-world echo of Ken Thompson&apos;s 1984 warning. In Step 1, developers commit spotless C# code (<code>InventoryManager.cs</code>) and the Git repository stays completely clean. Step 2 is where the break-in happened: attackers had compromised the persistent TeamCity build server and left behind a quiet watcher process called <strong>SUNSPOT</strong>.
              </p>
              <p>
                The instant SUNSPOT saw <code>MSBuild.exe</code> start compiling <code>Orion.sln</code>, it verified the exact file hash of the legitimate source, swapped in a modified file carrying the SUNBURST backdoor, waited for the compiler to finish, and restored the original clean file milliseconds later. That way, developers inspecting the folder or running unit tests noticed nothing unusual.
              </p>
              <p>
                In Step 3, the tainted <strong>DLL</strong> was handed to the official signing service. In Step 4, <strong>Authenticode</strong> stamped it with SolarWinds&apos; genuine private key, so over 18,000 customer systems verified the signature, saw &ldquo;valid vendor update,&rdquo; and installed the backdoor automatically. The two terms cards below underline the core lesson: a valid signature only vouches for the <em>moment of signing</em>—to protect what happens before signing, you need ephemeral SLSA L3 builders plus reproducible builds comparing hashes against clean Git.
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
          fragments: 2,
          takeaway:
            'XZ Utils (CVE-2024-3094) hid its payload outside Git inside release tarballs, conditionally injecting an Executable and Linkable Format (ELF) IFUNC resolver into liblzma.so that hijacked OpenSSH before main() ran.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <XzIfuncAttackChainSvg />
              </Fragment>

              <Fragment index={1}>
                <StateTrace
                  title="Step-by-Step Trace: CVE-2024-3094 From Maintainer Takeover to Pre-Auth SSH Hook"
                  columns={['Stage', 'Key Artifact / Mechanism', 'Plain-English Effect']}
                  steps={[
                    {
                      label: '1. Social Engineering',
                      summary: '2+ year campaign pressured an overloaded volunteer to grant co-maintainer rights to "Jia Tan" (JiaT75).',
                      status: 'normal',
                      state: {
                        'Git Tree': 'Clean-looking commits + binary test fixtures',
                        'M4 Build Macro': 'Not modified in public Git yet',
                        'Impact': 'Attacker controls signed release tarballs',
                      },
                    },
                    {
                      label: '2. Tarball-Only M4 Macro',
                      summary: 'An M4 macro (text-expansion build script) named build-to-host.m4 appeared ONLY in release .tar.gz archives.',
                      status: 'fault',
                      state: {
                        'Git vs. Tarball': 'Git lacks build-to-host.m4; tarball has it!',
                        'Condition': 'Activates only on x86-64 Linux DEB/RPM builds',
                        'Impact': 'Code reviewers reading Git never see the trigger',
                      },
                    },
                    {
                      label: '3. Payload Extraction',
                      summary: 'The M4 script decoded bad-3-corrupt_lzma2.xz into a hidden object (.o) linked inside liblzma.so.5.',
                      status: 'fault',
                      state: {
                        'Library Target': 'liblzma.so.5 (pulled into sshd via libsystemd)',
                        'File on Disk': '/usr/sbin/sshd itself stays 100% unmodified',
                        'Impact': 'Malicious code rides inside a trusted compression library',
                      },
                    },
                    {
                      label: '4. IFUNC Hook Before main()',
                      summary: 'ELF (Linux binary format) IFUNC resolver crc64_resolve() runs inside dynamic linker ld.so at startup.',
                      status: 'fault',
                      state: {
                        'PLT / GOT Tables': 'Lookup tables mapping library function addresses',
                        'Full RELRO Timing': 'IFUNC fires BEFORE Full RELRO locks GOT read-only',
                        'Impact': 'Replaces OpenSSH RSA_public_decrypt() pointer',
                      },
                    },
                    {
                      label: '5. Pre-Auth SSH Backdoor',
                      summary: 'When an SSH client connects, the hijacked RSA_public_decrypt checks for the attacker’s Ed448 signature.',
                      status: 'fault',
                      state: {
                        'Normal Login': 'Passed through (only ~500 ms slower — spotted!)',
                        'Attacker Login': 'Runs attacker system() command BEFORE SSH auth',
                        'Discovery': 'Andres Freund noticed 500 ms CPU lag (Mar 2024)',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Self-Contained Primer: Why IFUNC Bypassed Standard Checks">
                  Linux executables use the <strong>ELF</strong> format and store addresses of shared library functions in the <strong>GOT (Global Offset Table)</strong>, typically reached via small stub jumps called the <strong>PLT (Procedure Linkage Table)</strong>. Normally, a hardening defense called <strong>Full RELRO</strong> locks the GOT read-only before the app starts. Because a <strong>GNU Indirect Function (IFUNC)</strong> runs even earlier—inside the dynamic linker <code>ld.so</code> to pick fast CPU instructions—<code>liblzma.so</code> could hijack the <strong>OpenSSH daemon (<code>sshd</code>)</strong> before <code>main()</code> ran and without changing a single byte of <code>/usr/sbin/sshd</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panel A and Panel B of the diagram alongside the five-step trace below it. Notice how <strong>CVE-2024-3094</strong> combined patience with low-level Linux mechanics. In Step 1, sockpuppet accounts spent over two years pushing an exhausted volunteer maintainer to hand release privileges to &ldquo;Jia Tan&rdquo; (<code>JiaT75</code>). Because XZ compresses files almost everywhere on Linux, compromising its release tarball gave reach to nearly every server distro.
              </p>
              <p>
                In Step 2, the attacker slipped a tampered <strong>M4 macro</strong> (<code>build-to-host.m4</code>, a script that generates Makefiles during build configuration) <em>only into the downloaded release tarball</em>—keeping the public Git history free of the trigger. In Step 3, during x86-64 Debian (DEB) or RPM package builds, that script quietly unpacked a hidden object file from an innocent-looking test fixture (<code>bad-3-corrupt_lzma2.xz</code>) and linked it straight into <code>liblzma.so</code>.
              </p>
              <p>
                Steps 4 and 5 show why OpenSSH (<code>sshd</code>) was hit even though nobody touched OpenSSH&apos;s code. On Debian/Ubuntu and Fedora/Red Hat, <code>sshd</code> links <code>libsystemd</code> for startup notifications, which transitively loads <code>liblzma.so</code>. When <code>sshd</code> starts, Linux&apos;s dynamic linker (<code>ld.so</code>) executes <code>liblzma</code>&apos;s <strong>IFUNC</strong> resolver <code>crc64_resolve()</code> <em>before</em> <code>main()</code> and <em>before</em> Full RELRO locks the <strong>GOT</strong> read-only. That lets the backdoor redirect <code>RSA_public_decrypt()</code> to inspect incoming SSH keys for a secret Ed448 signature—and run remote commands before authentication even completes. Microsoft engineer Andres Freund spotted it purely because SSH logins suddenly felt ~500 ms slower and triggered Valgrind memory warnings!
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
          fragments: 2,
          takeaway:
            'Combining cosign keyless attestation checks with unpacked tarball-vs-Git tree diffs and readelf/LD_DEBUG inspection catches both provenance tampering and hidden IFUNC hooks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.55rem',
                  }}
                >
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--accent)' }}><code>@sha256:</code> Digest vs. Mutable Tag</strong> — Pinning <code>:v1.4.0</code> risks <strong>TOCTOU</strong> (Time-of-Check to Time-of-Use): someone can swap what <code>:v1.4.0</code> points to after you verify it. Pinning <code>@sha256:...</code> locks the exact bytes forever.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--teal)' }}><code>diff -rq</code> Flags</strong> — <code>-r</code> walks subfolders recursively and <code>-q</code> prints only &ldquo;brief&rdquo; lines naming extra or differing files—spotting <code>build-to-host.m4</code> instantly without noise from gzip headers.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--purple)' }}><code>nm -D</code> (<code>i</code>) &amp; <code>readelf -Ws</code> (<code>IFUNC</code>)</strong> — <code>nm -D</code> lists dynamic library symbols (type <code>i</code> marks an indirect resolver). <code>readelf -Ws</code> prints full symbol details so <code>STT_GNU_IFUNC</code> entries jump right out.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--danger)' }}><code>LD_DEBUG=bindings</code></strong> — Built-in Linux linker diagnostic flag: tells <code>ld.so</code> to print which library actually answered each symbol lookup (like <code>RSA_public_decrypt</code>) at process startup—catching runtime hijacks directly.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="From Reactive CVE Scanning to Proactive Provenance Gates">
                  Admission controllers (such as Kyverno or Sigstore Policy Controller in Kubernetes) enforce <code>cosign verify</code> policies at deploy time—rejecting unsigned images or builds lacking SLSA v1.0 Level 3 provenance before pods ever schedule.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through each of the three command blocks in <code>verify_supply_chain.sh</code>. Block 1 verifies provenance with <code>cosign verify</code>: notice the two strict identity flags (<code>--certificate-identity</code> pinning the exact GitHub workflow URI and tag, and <code>--certificate-oidc-issuer</code> pinning GitHub Actions) plus the immutable image digest <code>@sha256:8f4d9c21...</code>. Never verify a mutable tag like <code>:v1.4.0</code> alone, or an attacker can swap the image behind that tag between verification and deployment (a classic Time-of-Check to Time-of-Use, or TOCTOU, gap).
              </p>
              <p>
                Block 2 checks whether a downloaded release archive matches the public Git tag. Simply running <code>sha256sum</code> on a raw <code>.tar.gz</code> versus <code>git archive</code> almost always disagrees because of harmless gzip timestamps and generated Autotools files. Instead, unpack both into separate folders and run <code>diff -rq</code> (recursive, quiet) to print a short list of files that only exist or differ inside the tarball—exactly how <code>build-to-host.m4</code> stands out immediately.
              </p>
              <p>
                Block 3 hunts for hidden ELF runtime hooks like XZ Utils. Because <code>/usr/sbin/sshd</code> on disk was never modified (and modern builds compiled with <code>-fno-plt</code> or CET omit traditional <code>.plt</code> stubs), disassembling <code>.plt</code> misses the backdoor entirely. Running <code>nm -D</code> (looking for symbol type <code>i</code>) and <code>readelf -Ws</code> (grepping for <code>IFUNC</code> / <code>STT_GNU_IFUNC</code>) exposes indirect resolvers inside <code>liblzma.so.5</code>, while <code>LD_DEBUG=bindings</code> asks Linux&apos;s dynamic linker to announce exactly where <code>RSA_public_decrypt</code> resolves when <code>sshd</code> starts.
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
                Work through all four scenario tabs from left to right—starting at Step 1 (<em>Inspect Inputs</em>) on each tab. Before clicking <strong>Next</strong>, lock in your prediction using the three buttons on the right: is this pipeline <em>Verified Authentic</em>, a <em>Registry / Install Hijack</em>, or <em>Build / Binary Tampering</em>?
              </p>
              <p>
                On Preset 1 (<strong>Dependency Confusion</strong>), notice the missing SRI lockfile hash at Step 1 and watch public <code>v99.0.1</code> outrank internal <code>v1.4.2</code> at Step 2. On Preset 2 (<strong>Tampered CI Binary</strong>), pay attention to the telemetry strip at Step 3: Git is clean, the vendor signature is valid, yet the artifact hash mismatches the reproducible rebuild! On Preset 3 (<strong>XZ IFUNC Anomaly</strong>), compare what looks clean in Git against the tarball-only <code>build-to-host.m4</code> and <code>IFUNC crc64_resolve</code> hook. Finally, run Preset 4 (<strong>SLSA L3 + Sigstore</strong>) to see all four green signals—OIDC JWT, 10-min Fulcio cert, Rekor inclusion proof, and bit-identical <code>SOURCE_DATE_EPOCH</code> digest—line up at 100%.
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
                This final question ties the whole chapter back to Ken Thompson&apos;s 1984 insight. Option <strong>A</strong> is the common thread across both landmark breaches: peer reviewers only audited the upstream Git repository, while both attackers slipped their malicious payload in <em>after</em> Git—SUNSPOT swapped files during CI compilation (SolarWinds), and <code>build-to-host.m4</code> lived exclusively inside the release tarball (XZ Utils).
              </p>
              <p>
                Check why the other three choices do not fit: Option <strong>B</strong> is false because no practical SHA-256 collision exists for forging Git histories; Option <strong>C</strong> is reversed—SolarWinds shipped with a completely valid Authenticode signature intact; and Option <strong>D</strong> confuses userspace build/library compromises with kernel page-cache exploits. Ephemeral SLSA L3 builders, Sigstore keyless provenance, SBOM inventories, and bit-for-bit reproducible builds directly close that post-Git gap.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
