import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function SupplyChainOnRampSvg() {
  const stages = [
    {
      x: 22,
      num: '1. Developer',
      cmd: 'git commit',
      sub: 'Writes app code',
      fill: 'var(--accent-soft)',
      stroke: 'var(--accent)',
      cmdColor: 'var(--accent)',
      threatTitle: 'Tamper 1 · Source',
      threatL1: 'Rogue PR or hijacked',
      threatL2: 'maintainer account',
      threatTag: 'e.g., XZ Utils (2024)',
      threatTone: 'warn' as const,
    },
    {
      x: 190,
      num: '2. Dependencies',
      cmd: 'npm / pip install',
      sub: 'Pulls 3rd-party pkgs',
      fill: 'var(--purple-soft)',
      stroke: 'var(--purple)',
      cmdColor: 'var(--purple)',
      threatTitle: 'Tamper 2 · Registry',
      threatL1: 'Fake pkg name or',
      threatL2: 'higher public version',
      threatTag: 'Dep. Confusion',
      threatTone: 'danger' as const,
    },
    {
      x: 358,
      num: '3. CI / Compiler',
      cmd: 'build & link',
      sub: 'Turns code -> binary',
      fill: 'var(--teal-soft)',
      stroke: 'var(--teal)',
      cmdColor: 'var(--teal)',
      threatTitle: 'Tamper 3 · Builder',
      threatL1: 'Trojan compiler or',
      threatL2: 'CI file-watcher',
      threatTag: 'Thompson / SUNBURST',
      threatTone: 'danger' as const,
    },
    {
      x: 526,
      num: '4. Sign & Release',
      cmd: 'tag + sign',
      sub: 'Packs update artifact',
      fill: 'var(--warn-soft)',
      stroke: 'var(--warn)',
      cmdColor: 'var(--warn)',
      threatTitle: 'Tamper 4 · Release',
      threatL1: 'Stolen key or extra',
      threatL2: 'file in tarball',
      threatTag: 'Sig != clean Git',
      threatTone: 'danger' as const,
    },
    {
      x: 694,
      num: '5. Customer',
      cmd: 'download & run',
      sub: 'Runs on live host',
      fill: 'var(--ok-soft)',
      stroke: 'var(--ok)',
      cmdColor: 'var(--ok)',
      threatTitle: 'Tamper 5 · Delivery',
      threatL1: 'Mutable tag swap or',
      threatL2: 'unverified update',
      threatTag: 'Missing policy gate',
      threatTone: 'warn' as const,
    },
  ];

  const boxW = 144;

  return (
    <svg
      viewBox="0 0 860 336"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Everyday app build pipeline from git commit through npm or pip install, compiler CI build, signed release, and customer install, showing where an attacker can tamper at every stage"
    >
      <defs>
        <marker id="sc-onramp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sc-onramp-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="844"
        height="320"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Everyday App Build Pipeline: Every Spot an Attacker Can Tamper (Code -&gt; Running App)
      </text>

      {stages.map((st, idx) => {
        const cx = st.x + boxW / 2;
        const isDanger = st.threatTone === 'danger';
        return (
          <g key={st.num}>
            {/* Top Pipeline Box */}
            <rect
              x={st.x}
              y="48"
              width={boxW}
              height="92"
              rx="8"
              fill={st.fill}
              stroke={st.stroke}
              strokeWidth="1.5"
            />
            <text x={cx} y="71" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
              {st.num}
            </text>
            <text x={cx} y="95" textAnchor="middle" fontSize="9.1" fontWeight="650" fontFamily="var(--font-mono)" fill={st.cmdColor}>
              {st.cmd}
            </text>
            <text x={cx} y="120" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
              {st.sub}
            </text>

            {/* Horizontal connector arrow */}
            {idx < stages.length - 1 && (
              <line
                x1={st.x + boxW}
                y1="94"
                x2={stages[idx + 1].x - 2}
                y2="94"
                stroke="var(--accent)"
                strokeWidth="2"
                markerEnd="url(#sc-onramp-arr)"
              />
            )}

            {/* Downward tamper arrow */}
            <line
              x1={cx}
              y1="170"
              x2={cx}
              y2="143"
              stroke="var(--danger)"
              strokeWidth="1.6"
              strokeDasharray="4 3"
              markerEnd="url(#sc-onramp-red)"
            />

            {/* Attacker Tamper Card */}
            <rect
              x={st.x}
              y="172"
              width={boxW}
              height="96"
              rx="8"
              fill={isDanger ? 'var(--danger-soft)' : 'var(--warn-soft)'}
              stroke={isDanger ? 'var(--danger-border)' : 'var(--warn-border)'}
              strokeWidth="1.4"
            />
            <text
              x={cx}
              y="194"
              textAnchor="middle"
              fontSize="9.6"
              fontWeight="700"
              fill={isDanger ? 'var(--danger)' : 'var(--warn)'}
            >
              {st.threatTitle}
            </text>
            <text x={cx} y="216" textAnchor="middle" fontSize="8.8" fill="var(--text)">
              {st.threatL1}
            </text>
            <text x={cx} y="232" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {st.threatL2}
            </text>
            <text
              x={cx}
              y="254"
              textAnchor="middle"
              fontSize="8.2"
              fontFamily="var(--font-mono)"
              fill={isDanger ? 'var(--danger)' : 'var(--warn)'}
            >
              {st.threatTag}
            </text>
          </g>
        );
      })}

      {/* Bottom Takeaway Strip */}
      <rect
        x="22"
        y="284"
        width="816"
        height="30"
        rx="6"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
      />
      <text x="430" y="303" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--ok)">
        Chapter 10 Goal: Verify WHO built an artifact, WHAT libraries went in, and THAT the binary matches reviewed source code.
      </text>
    </svg>
  );
}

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

const cardStyle = {
  minWidth: 0,
  padding: '0.6rem 0.75rem',
  borderRadius: '8px',
  background: 'var(--bg-elevated)',
  border: '1px solid var(--border-strong)',
  fontSize: '0.82rem',
  lineHeight: 1.42,
} as const;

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
        'Software Supply Chain',
        'Provenance',
        'Trusting Trust',
        'Diverse Double-Compiling (DDC)',
        'Trusted Computing Base (TCB)',
        'Dependency Confusion',
        'Subresource Integrity (SRI)',
        'OpenID Connect (OIDC)',
      ],
      slides: [
        {
          id: 'supply-chain-onramp-build-pipeline',
          title: 'Start Here: From git commit to a Running App',
          subtitle: 'Every place an attacker can tamper along the build pipeline — and the 8 plain-English terms used in this chapter',
          tag: 'On-Ramp · Zero-Jargon Map',
          fragments: 1,
          takeaway:
            'Even if your own source code is spotless, attackers can hijack dependencies, compilers, build servers, signing steps, or downloads—so modern security verifies the entire chain end-to-end.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <SupplyChainOnRampSvg />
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
                    <strong style={{ color: 'var(--accent)' }}>Software Supply Chain</strong> — Every step, tool, library, and person turning source code into software running on a user&apos;s machine (like parts and assembly in a factory).
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--accent)' }}>Provenance</strong> — A signed &ldquo;birth certificate&rdquo; proving which Git commit, which build server, and which workflow produced a specific binary hash.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--ok)' }}>SLSA</strong> — <em>Supply-chain Levels for Software Artifacts</em>: a ladder (Build Levels L0–L3) rating how well a build server blocks tampering and fake provenance.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--ok)' }}>Sigstore (Fulcio · Rekor · Cosign)</strong> — Keyless signing trio: <strong>Fulcio</strong> issues ~10-min certs, <strong>Rekor</strong> records signatures in a public append-only log, and <strong>Cosign</strong> signs/verifies.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--purple)' }}>SBOM (SPDX / CycloneDX)</strong> — <em>Software Bill of Materials</em>: a machine-readable ingredient list of every library and nested dependency, formatted as <strong>SPDX</strong> or <strong>CycloneDX</strong>.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--purple)' }}>Reproducible Build</strong> — Compiling the same source code twice on separate machines and getting the exact same bit-for-bit <strong>SHA-256</strong> fingerprint.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--danger)' }}>Dependency Confusion</strong> — Attack where a public package shares a private internal package&apos;s name with a higher version number (e.g., <code>9.9.9</code>) so installers grab the fake one.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--teal)' }}>OIDC (OpenID Connect)</strong> — A short-lived, signed digital &ldquo;ID badge&rdquo; (JSON Web Token) proving which CI repo and branch is running—replacing long-lived static passwords.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start with the diagram at the top and trace a completely ordinary app update from left to right. A developer runs <code>git commit</code> to save clean code (Stage 1), a package manager like <code>npm</code> or <code>pip</code> downloads third-party helper libraries (Stage 2), a compiler or Continuous Integration (CI) server turns that code into a runnable binary (Stage 3), the release step packs and signs the update (Stage 4), and finally a customer downloads and runs it (Stage 5).
              </p>
              <p>
                Now look directly underneath each box at the dashed red arrows: every single arrow is a real place where attackers broke in without ever editing the app&apos;s own reviewed code. Someone can trick or compromise a maintainer account (Stage 1), publish a lookalike or higher-numbered package on a public registry (Stage 2), hide a backdoor inside the compiler or build server itself (Stage 3), slip an extra file into a release tarball or steal a signing key (Stage 4), or swap a mutable download tag before the customer installs it (Stage 5).
              </p>
              <p>
                Advance to the next step to keep the eight core terms side by side as a plain-English pocket dictionary. Notice how each term guards a specific arrow in the diagram: <strong>Dependency Confusion</strong> is the Stage 2 attack, <strong>OIDC</strong> removes static passwords from Stage 3, <strong>SLSA</strong> hardens Stage 3 build isolation and <strong>Provenance</strong>, <strong>Sigstore</strong> (Fulcio, Rekor, Cosign) signs Stage 4 without long-lived keys, <strong>SBOM</strong> lists every Stage 2 ingredient, and <strong>Reproducible Builds</strong> let Stage 5 customers prove the binary matches the Stage 1 source bit-for-bit.
              </p>
            </>
          ),
        },
        {
          id: 'trusting-trust-and-ddc',
          title: 'Ken Thompson’s Trusting Trust (1984) & Diverse Double-Compiling',
          subtitle: 'Why clean source code compiled by a compromised binary produces a compromised binary',
          tag: 'Concept · Toolchain TCB',
          fragments: 2,
          takeaway:
            'Source inspection alone cannot verify binaries compiled by an untrusted toolchain; Diverse Double-Compiling breaks compiler monoculture by cross-checking with an independent compiler.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <TrustingTrustDdcSvg />
              </Fragment>

              <Fragment index={1}>
                <StateTrace
                  title="Worked Trace: How Thompson's Trojan Survives Deleting Its Own Source — and How DDC Catches It"
                  columns={['Step', 'Compiler State', 'Visible Source vs. Binary']}
                  steps={[
                    {
                      label: '1. Plant login backdoor',
                      summary: 'Attacker adds rule A to cc.c: when compiling login.c, inject a secret password check.',
                      status: 'fault',
                      state: {
                        'cc.c Source': 'Contains rule A (detect login.c)',
                        'cc Binary': 'Compiles login.c with hidden backdoor',
                        'Source Audit': 'Would still spot rule A in cc.c',
                      },
                    },
                    {
                      label: '2. Plant self-replication',
                      summary: 'Attacker adds rule B to cc.c: when compiling cc.c, re-insert rules A and B into the output binary.',
                      status: 'fault',
                      state: {
                        'cc.c Source': 'Contains rule A + rule B',
                        'cc_bad Binary': 'Knows how to backdoor BOTH login.c & cc.c',
                        'Next Action': 'Compile cc.c with cc_bad -> creates cc_bad2',
                      },
                    },
                    {
                      label: '3. Delete trojan from source',
                      summary: 'Attacker deletes rules A and B from cc.c and recompiles clean cc.c using cc_bad2.',
                      status: 'fault',
                      state: {
                        'cc.c Source': '100% CLEAN (0 malicious lines left!)',
                        'cc_bad2 Binary': 'Sees clean cc.c -> quietly re-injects A + B',
                        'Source Audit': 'FOOLED — reading every line finds nothing',
                      },
                    },
                    {
                      label: '4. Diverse Double-Compile (DDC)',
                      summary: 'Compile clean cc.c with an independent trusted compiler T -> cc_T -> cc_1; compare SHA-256 against cc_bad2 -> cc_2.',
                      status: 'ok',
                      state: {
                        'Independent Path': 'T(cc.c) -> cc_T; cc_T(cc.c) -> cc_1',
                        'Suspect Path': 'cc_bad2(cc.c) -> cc_2 (still holds trojan)',
                        'SHA-256 Check': 'hash(cc_1) != hash(cc_2) -> BACKDOOR EXPOSED!',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Breaking the Self-Hosting Loop (TCB & SHA-256)">
                  A self-compiling compiler sits inside your <strong>Trusted Computing Base (TCB)</strong>: the minimal set of hardware, firmware, and software whose compromise defeats all security above it. A <strong>SHA-256</strong> hash is a cryptographic fingerprint where flipping even 1 bit scrambles the entire 256-bit output—so under <strong>Diverse Double-Compiling (DDC)</strong>, matching digests (<code>cc_1 == cc_2</code>) confirm suspect compiler <em>A</em> added no hidden trojan.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panel A of the diagram from left to right first. Normally, we assume that if a human reads every line of <code>login.c</code> and the compiler&apos;s own source <code>cc.c</code> and sees zero bugs, the compiled program must be clean. Ken Thompson shattered that assumption in his 1984 Turing Award lecture: because compilers are usually compiled by an older binary of themselves (self-hosting), a poisoned compiler binary (<code>cc_bad</code>) can silently insert hidden machine code while reading completely clean source files.
              </p>
              <p>
                Next, step through the 4-row worked trace to see the exact trick. In Step 1, the attacker teaches the compiler to slip a secret backdoor into <code>login</code>. In Step 2, they add a second rule: whenever the compiler sees it is compiling <em>itself</em> (<code>cc.c</code>), it pastes both malicious rules into the new compiler binary. In Step 3, the attacker deletes all malicious lines from <code>cc.c</code> forever—yet recompiling that spotless source with <code>cc_bad2</code> reproduces the infected compiler endlessly!
              </p>
              <p>
                Panel B and Step 4 show David A. Wheeler&apos;s 2009 countermeasure, <strong>Diverse Double-Compiling (DDC)</strong>. You take a completely separate, trusted compiler <em>T</em> (for example, Clang or TinyCC, which cannot know <code>cc_bad</code>&apos;s secret rule) and compile the clean <code>cc.c</code> source into stage-1 binary <code>cc_T</code>, then use <code>cc_T</code> to compile <code>cc.c</code> again into <code>cc_1</code>. You do the exact same two-step compile with suspect compiler <em>A</em> to get <code>cc_2</code>. Assuming deterministic builds, both <code>cc_1</code> and <code>cc_2</code> were compiled from the exact same source <em>logic</em>, so if their <strong>SHA-256</strong> fingerprints differ, suspect compiler <em>A</em> secretly altered the output.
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
          fragments: 2,
          takeaway:
            'Dependency Confusion exploits package managers preferring a higher version on a public registry over a lower version on an internal registry, then executes attacker code via postinstall hooks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="Dependency Confusion Worked Trace: Private acme-auth v1.0.0 vs. Public v9.9.9"
                  actors={[
                    { id: 'ci', label: 'CI/CD Runner', sublabel: 'npm / pip install' },
                    { id: 'priv', label: 'Private Registry', sublabel: 'Internal Artifactory' },
                    { id: 'pub', label: 'Public Registry', sublabel: 'npmjs.org / PyPI' },
                  ]}
                  steps={[
                    {
                      from: 'ci',
                      to: 'priv',
                      label: 'Resolve unscoped "acme-auth" (finds v1.0.0)',
                      detail: 'The build runner checks the company private registry and finds legitimate internal package acme-auth v1.0.0.',
                    },
                    {
                      from: 'ci',
                      to: 'pub',
                      label: 'Resolver ALSO checks public npmjs.org / PyPI',
                      detail: 'Without strict scope routing, package managers compare version numbers across both private and public registries.',
                      kind: 'fault',
                    },
                    {
                      from: 'pub',
                      to: 'ci',
                      label: 'Attacker serves public "acme-auth@9.9.9"',
                      detail: 'Attacker spotted "acme-auth" in leaked JS files and registered it publicly; resolver picks v9.9.9 because 9.9.9 > 1.0.0!',
                      kind: 'fault',
                    },
                    {
                      from: 'ci',
                      to: 'ci',
                      label: 'Runs postinstall / setup.py hook automatically',
                      detail: 'Installer executes attacker code during install—stealing environment variables and static deploy tokens before tests even start.',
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
                    <strong style={{ color: 'var(--danger)' }}>Typosquatting &amp; Slopsquatting</strong> — Attackers register misspelled names (<code>reqeusts</code>, <code>crossenv</code>) or fake package names hallucinated by LLMs (&ldquo;slopsquatting&rdquo;) hoping a developer installs them by mistake.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--danger)' }}>Install Hooks (<code>postinstall</code> / <code>setup.py</code>)</strong> — Shell or Python scripts that package managers run <em>automatically during download/install</em>, granting immediate code execution on laptops and CI runners.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--ok)' }}>Scoped Private Namespaces (<code>@acme/*</code>)</strong> — Routing rules (e.g., in <code>.npmrc</code>) that send <code>@acme/auth</code> <em>exclusively</em> to the internal registry so public npm is never even asked.
                  </div>
                  <div style={cardStyle}>
                    <strong style={{ color: 'var(--ok)' }}>Lockfiles &amp; SRI Hashes</strong> — Committed <code>package-lock.json</code> records each tarball&apos;s exact <strong>Subresource Integrity (SRI)</strong> <code>sha512-...</code> digest; <code>npm ci --ignore-scripts</code> rejects swapped bytes and blocks hooks.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Why npm audit Cannot Stop a Brand-New Hijack">
                  Vulnerability scanners check a database of <em>already-known</em> bad packages. A fake <code>acme-auth@9.9.9</code> uploaded ten minutes ago has no CVE entry yet—defense must be structural: scoped private routing, lockfile SHA-512 pinning, and <code>--ignore-scripts</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace this concrete four-step sequence carefully—it mirrors Alex Birsan&apos;s 2021 real-world disclosure across Apple, Microsoft, and PayPal. Suppose your company writes an internal login library called <code>acme-auth</code> at version <code>1.0.0</code>, hosted on a private registry. Because the name has no organization prefix (it is <em>unscoped</em>), many package-manager configs check <em>both</em> the private registry (Step 1) and the public internet registry (Step 2) looking for the &ldquo;newest&rdquo; version.
              </p>
              <p>
                In Step 3, an attacker who learned the name <code>acme-auth</code> (for instance, from a public JavaScript bundle or error log) registers a fake public package named <code>acme-auth</code> at version <code>9.9.9</code>. Because <code>9.9.9</code> looks newer than <code>1.0.0</code>, the CI runner happily downloads the attacker&apos;s tarball instead of yours! Then Step 4 triggers: both npm&apos;s <code>postinstall</code> script and Python&apos;s <code>setup.py</code> execute arbitrary commands during installation, immediately exfiltrating CI environment variables and secrets.
              </p>
              <p>
                The four cards below separate each adjacent attack and defense cleanly. Always use <strong>scoped private names</strong> (like <code>@acme/auth</code>) pinned solely to your internal registry, commit a <strong>lockfile</strong> containing <strong>Subresource Integrity (SRI)</strong> SHA-512 hashes so any altered tarball fails verification, and pass <code>--ignore-scripts</code> in CI so unreviewed install hooks never execute.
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
          fragments: 2,
          takeaway:
            'Replacing static CI secrets with OpenID Connect (OIDC) workload federation limits stolen tokens to a single ephemeral build window and binds publishing to an exact Git repository and branch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                        'Registry Pinning': 'npm install (resolves floating ^1.0.0)',
                        'Lifecycle Scripts': 'Enabled (postinstall runs arbitrary shell)',
                        'Publisher Credential': 'Static NPM_TOKEN (valid 365 days, any IP)',
                        'Compromise Impact': 'Exfiltrated secret publishes backdoored releases forever',
                      },
                    },
                    {
                      label: '2. Lockfile + SRI Gate',
                      summary: 'Switch to npm ci --ignore-scripts with scoped @acme/* private registry routing.',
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
                        'Registry Pinning': 'npm ci --ignore-scripts + @acme/* private scope',
                        'Lifecycle Scripts': 'Disabled by default in hardened CI step',
                        'Publisher Credential': 'Short-lived OIDC JWT (sub: repo:acme/app:ref:v1.0)',
                        'Compromise Impact': 'Zero stored secrets; token expires in minutes & scoped to repo',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div style={cardStyle}>
                  <strong style={{ color: 'var(--teal)' }}>Plain-English Check · What Is Workload Federation with an OIDC JWT?</strong>{' '}
                  A <strong>JSON Web Token (JWT)</strong> is a compact, cryptographically signed JSON statement minted by your CI host (e.g., <code>iss: github.com</code>, <code>sub: repo:acme/app:ref:v1.0</code>, <code>exp: +5 min</code>). With <strong>workload federation</strong>, the package registry or cloud verifies that signature using the CI host&apos;s public key and issues a brief publish token—so there is <em>no</em> permanent password sitting in repo settings to steal.
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Trusted Publishing in npm, PyPI & Cloud IAM">
                  Major registries (PyPI Trusted Publishers, npm provenance, AWS IAM OIDC, GCP Workload Identity Federation) inspect the signed <strong>OIDC JWT</strong> claims (<code>repository</code>, <code>workflow_ref</code>, <code>environment</code>)—preventing forked pull requests or unrelated jobs from minting release credentials.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the three rows of the state trace to watch how each defensive layer shrinks the blast radius when something goes wrong. Row 1 is the risky default many teams start with: floating version ranges (<code>^1.0.0</code>), automatic <code>postinstall</code> scripts, and a long-lived static <code>NPM_TOKEN</code> stored in CI settings. If a single malicious dependency grabs that token, the attacker can silently publish backdoored updates for months from any machine on earth.
              </p>
              <p>
                Row 2 adds lockfile SRI verification (<code>npm ci</code>), disables install scripts (<code>--ignore-scripts</code>), and scopes private packages (<code>@acme/*</code>). That stops Dependency Confusion and install-time script execution, yet a single high-value static token is still sitting in memory waiting for any other leak (such as a malicious test or build script).
              </p>
              <p>
                Row 3 removes the static secret altogether using <strong>ephemeral OIDC workload federation</strong>. Read the plain-English card below the trace: when a release job starts, the CI platform mints a short-lived signed JSON badge (a JWT) stating the exact repo, branch/tag, and workflow file—valid for only a few minutes. The registry trusts that signed badge rather than a stored API key, so forked pull requests cannot request release tokens and nothing valuable remains to steal after the build finishes.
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
              scenario="A CI pipeline runs `npm install` on a project depending on internal unscoped `acme-auth@^1.0.0` while storing a static `NPM_TOKEN`."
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
              explanation="Package managers querying both private and public registries pick the highest semver (e.g., public v9.9.9 over internal v1.0.0) and run postinstall scripts. Routing @acme/* scopes exclusively to private registries and enforcing lockfile SHA-512 integrity hashes via `npm ci --ignore-scripts` blocks the hijack."
            />
          ),
          notes: (
            <>
              <p>
                Pause and compare all four options against the worked trace you just saw. Option <strong>B</strong> nails both the cause (version-precedence lookup favoring public <code>v9.9.9</code> over private <code>v1.0.0</code>) and the structural cure (scoped private registry routing plus pinned lockfile hashes and <code>--ignore-scripts</code>).
              </p>
              <p>
                Why do the other options fail? Option <strong>A</strong> is wrong because public registries never overwrite local Git caches, and <code>npm audit</code> cannot detect a brand-new malicious package that has no CVE report yet. Option <strong>C</strong> is wrong because HTTPS already encrypts downloads from <code>npmjs.org</code>—the problem is <em>which</em> package the client trusted, not eavesdropping on the wire. Option <strong>D</strong> confuses Ken Thompson&apos;s compiler backdoor with lockfiles; compiler warnings have nothing to do with registry resolution.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
