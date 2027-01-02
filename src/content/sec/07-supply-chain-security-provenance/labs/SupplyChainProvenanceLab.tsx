import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'dep-confusion'
  | 'unsigned-tamper'
  | 'xz-ifunc-hook'
  | 'slsa-l3-sigstore';

type PredictionChoice = 'verified-pass' | 'registry-hijack' | 'build-tamper';

interface PipelineStage {
  title: string;
  subtitle: string;
  detail: string;
  tone: 'neutral' | 'accent' | 'warn' | 'danger' | 'ok';
}

interface ProvenancePreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  specTag: string;
  truth: PredictionChoice;
  artifactDigest: string;
  provenanceDigest: string;
  rekorStatus: string;
  binaryCheck: string;
  trustScorePct: number;
  verdictLabel: string;
  stages: [PipelineStage, PipelineStage, PipelineStage, PipelineStage];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, ProvenancePreset> = {
  'dep-confusion': {
    id: 'dep-confusion',
    shortLabel: '1. Dependency Confusion',
    title: 'Unscoped Internal Package vs. Public Registry Precedence',
    specTag: 'Target: acme-auth-core · No Lockfile SRI Pin',
    truth: 'registry-hijack',
    artifactDigest: 'sha512-9f2a...public99',
    provenanceDigest: 'N/A (no SLSA provenance)',
    rekorStatus: 'Absent — public npm tarball',
    binaryCheck: 'postinstall: curl $NPM_TOKEN',
    trustScorePct: 12,
    verdictLabel: 'BLOCKED — Dependency Confusion Hijack',
    stages: [
      {
        title: '1. Source & Lockfile',
        subtitle: 'acme-auth-core@^1.4',
        detail: 'Unscoped, no SHA-512 pin',
        tone: 'warn',
      },
      {
        title: '2. Registry Resolver',
        subtitle: 'Public v99.0.1 > v1.4.2',
        detail: 'Public registry wins tie',
        tone: 'danger',
      },
      {
        title: '3. Install Hook Gate',
        subtitle: 'npm postinstall runs',
        detail: 'Steals CI env & NPM_TOKEN',
        tone: 'danger',
      },
      {
        title: '4. Policy Verdict',
        subtitle: 'Reject & Scope @acme/*',
        detail: 'Run npm ci --ignore-scripts',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the build manifest: CI requests unscoped package acme-auth-core without a lockfile Subresource Integrity (SRI) hash or private registry scope rule. Predict where this fails.',
      'Registry resolution: the package client queries both the private feed (v1.4.2) and public registry (attacker-registered v99.0.1) and selects the higher public version.',
      'Lifecycle execution: without --ignore-scripts or an SRI lockfile mismatch check, the attacker tarball runs a postinstall shell hook inside the CI runner.',
      'Verdict — Registry Hijack Blocked by Policy: scoping @acme/* exclusively to the private registry, pinning lockfile integrity hashes, and replacing NPM_TOKEN with OIDC stops the attack.',
    ],
    verdictDetail:
      'Dependency confusion exploits public-over-private version precedence on unscoped names. Scoped registry routing, committed lockfile SRI digests, and --ignore-scripts eliminate the hijack.',
  },
  'unsigned-tamper': {
    id: 'unsigned-tamper',
    shortLabel: '2. Tampered CI Binary',
    title: 'Build-Server Tampering Inside Signed Release (SUNBURST Pattern)',
    specTag: 'SLSA Level 1 Claim · Digest vs. Rekor Mismatch',
    truth: 'build-tamper',
    artifactDigest: 'sha256:e4b8...backdoor',
    provenanceDigest: 'sha256:7c19...clean-git',
    rekorStatus: 'Mismatch — cert key != CI OIDC',
    binaryCheck: 'Valid vendor sig, dirty DLL!',
    trustScorePct: 24,
    verdictLabel: 'REJECTED — Subject Digest & Provenance Mismatch',
    stages: [
      {
        title: '1. Clean Git Commit',
        subtitle: 'git: 7c19a0 (reviewed)',
        detail: 'Source passes PR review',
        tone: 'ok',
      },
      {
        title: '2. Persistent CI Host',
        subtitle: 'File-watcher active',
        detail: 'Swaps source in MSBuild',
        tone: 'danger',
      },
      {
        title: '3. Provenance & Rekor',
        subtitle: 'sha256:e4b8 != 7c19',
        detail: 'Clean rebuild hash differs',
        tone: 'danger',
      },
      {
        title: '4. Policy Verdict',
        subtitle: 'Quarantine Artifact',
        detail: 'Enforce SLSA L3 + rebuild',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the pipeline: Git commit 7c19a0 is clean, yet a persistent shared build server signs the compiled Dynamic-Link Library (DLL) after compilation. Predict the anomaly.',
      'Build-time tampering: a resident watcher swaps source code during compilation and restores it milliseconds later, so the backdoor ships inside a validly signed vendor DLL.',
      'Provenance & transparency check: comparing the released binary against an isolated reproducible rebuild exposes sha256:e4b8 != sha256:7c19, with no SLSA Level 3 ephemeral OIDC provenance.',
      'Verdict — Build Tampering Caught: post-compile signing cannot detect build-host compromise; SLSA Level 3 isolated ephemeral builders plus bit-for-bit reproducible builds catch the divergence.',
    ],
    verdictDetail:
      'SolarWinds SUNBURST shipped under a valid Authenticode signature because tampering happened between Git checkout and signing. Isolated SLSA Level 3 builders and reproducible rebuilds break this.',
  },
  'xz-ifunc-hook': {
    id: 'xz-ifunc-hook',
    shortLabel: '3. XZ IFUNC Anomaly',
    title: 'XZ Utils (CVE-2024-3094): Tarball M4 Injection & ELF IFUNC Hook',
    specTag: 'liblzma.so.5.6.1 · Git vs. Tarball + nm/readelf',
    truth: 'build-tamper',
    artifactDigest: 'sha256:3a91...tarball',
    provenanceDigest: 'Git tag lacks build-to-host.m4',
    rekorStatus: 'Tarball diverges from Git tag',
    binaryCheck: 'IFUNC hook -> RSA_public_decrypt',
    trustScorePct: 8,
    verdictLabel: 'CRITICAL — Malicious ELF IFUNC Hook Detected',
    stages: [
      {
        title: '1. Upstream Git Tag',
        subtitle: 'v5.6.1 clean tree',
        detail: 'No build-to-host.m4 in Git',
        tone: 'ok',
      },
      {
        title: '2. Release Tarball',
        subtitle: 'bad-3-corrupt_lzma2.xz',
        detail: 'M4 unpacks .o in DEB/RPM',
        tone: 'danger',
      },
      {
        title: '3. ELF Symbol Audit',
        subtitle: 'IFUNC crc64_resolve',
        detail: 'Hooks RSA_public_decrypt',
        tone: 'danger',
      },
      {
        title: '4. Policy Verdict',
        subtitle: 'Block & Pin Git Source',
        detail: 'Check IFUNC & tarball diff',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the release artifacts: the upstream Git repository for XZ 5.6.1 looks clean, but the maintainer-uploaded release tarball enters a Debian/RPM package build. Predict what verification exposes.',
      'Tarball vs. Git divergence: the release tarball contains an untracked build-to-host.m4 macro that unpacks an obfuscated object payload from tests/files/bad-3-corrupt_lzma2.xz.',
      'Binary ELF inspection: nm and readelf show an anomalous GNU Indirect Function (IFUNC) resolver running inside ld.so before main() to intercept OpenSSH RSA_public_decrypt.',
      'Verdict — Build/Binary Tampering Caught: generating release tarballs exclusively in verifiable CI from Git tags and auditing unexpected ELF IFUNC relocations catches CVE-2024-3094 before rollout.',
    ],
    verdictDetail:
      'Because XZ release tarballs differed from the public Git tag, verifying source-to-tarball provenance and inspecting ELF IFUNC resolvers exposed the pre-authentication OpenSSH backdoor.',
  },
  'slsa-l3-sigstore': {
    id: 'slsa-l3-sigstore',
    shortLabel: '4. SLSA L3 + Sigstore',
    title: 'SLSA v1.0 Level 3 + Sigstore Keyless + Reproducible Build',
    specTag: 'cosign verify · Fulcio Short-Lived X.509 + Rekor Log',
    truth: 'verified-pass',
    artifactDigest: 'sha256:8f4d...a19c',
    provenanceDigest: 'sha256:8f4d...a19c (MATCH)',
    rekorStatus: 'Verified · Rekor Index #94812034',
    binaryCheck: 'SOURCE_DATE_EPOCH bit-identical',
    trustScorePct: 100,
    verdictLabel: 'PASSED — Authentic SLSA L3 Provenance & Sigstore Proof',
    stages: [
      {
        title: '1. Ephemeral Runner',
        subtitle: 'GitHub OIDC JWT',
        detail: 'Isolated, zero static keys',
        tone: 'accent',
      },
      {
        title: '2. Fulcio X.509 CA',
        subtitle: '10-min Ephemeral Cert',
        detail: 'Binds key to repo & tag',
        tone: 'ok',
      },
      {
        title: '3. Rekor Merkle Log',
        subtitle: 'Inclusion Proof #9481',
        detail: 'Public append-only proof',
        tone: 'ok',
      },
      {
        title: '4. cosign verify',
        subtitle: 'Bit-Identical Digest',
        detail: 'SBOM & provenance match',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Inspect the pipeline: an ephemeral GitHub Actions runner builds from a pinned Git commit with SOURCE_DATE_EPOCH set and no long-lived signing secrets. Predict the verification result.',
      'Keyless certificate issuance: the runner generates an in-memory ECDSA key, exchanges its OIDC JWT with Fulcio for a 10-minute X.509 cert, signs the digest, and wipes the key.',
      'Transparency & reproducibility check: Rekor returns an append-only Merkle inclusion proof timestamping the signature during the 10-minute cert window, and an independent rebuild matches sha256:8f4d...a19c.',
      'Verdict — Authentic Release Admitted: cosign verify confirms OIDC identity, Rekor inclusion proof, SLSA v1.0 Level 3 provenance, and bit-for-bit reproducibility.',
    ],
    verdictDetail:
      'Combining SLSA Level 3 isolated ephemeral builders, Fulcio short-lived OIDC certificates, Rekor transparency timestamps, and reproducible digests eliminates both static-key theft and undetected build tampering.',
  },
};

const STEP_LABELS = [
  'Step 1 · Inspect Inputs',
  'Step 2 · Registry / Build',
  'Step 3 · Proof & Binary',
  'Step 4 · Policy Verdict',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'verified-pass', label: 'Verified Authentic' },
  { id: 'registry-hijack', label: 'Registry / Install Hijack' },
  { id: 'build-tamper', label: 'Build / Binary Tampering' },
];

export function SupplyChainProvenanceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('dep-confusion');
  const [step, setStep] = useState<number>(0); // Strictly Step 0 for POE pedagogy
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.sc-anim-node',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showBuildStage = step >= 1;
  const showProofStage = step >= 2;
  const showVerdict = step >= 3;

  const toneColors = (tone: PipelineStage['tone'], active: boolean) => {
    if (!active) {
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' };
    }
    switch (tone) {
      case 'danger':
        return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
      case 'warn':
        return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
      case 'ok':
        return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
      case 'accent':
        return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
      default:
        return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', text: 'var(--text)' };
    }
  };

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'verified-pass'
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  const boxX = [18, 232, 446, 660];
  const boxW = [186, 186, 186, 182];

  return (
    <CustomLab
      title="SLSA Provenance, Sigstore Rekor & Artifact Integrity Verifier"
      badge="Supply Chain · POE"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Scenario Presets */}
        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Inline Plain-English Acronym Key */}
        <div
          style={{
            fontSize: '0.73rem',
            color: 'var(--text-muted)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            padding: '0.32rem 0.55rem',
            lineHeight: 1.38,
          }}
        >
          <strong>Key:</strong> <strong>SRI</strong> = lockfile SHA-512 hash · <strong>OIDC</strong> = short-lived CI ID badge ·{' '}
          <strong>Fulcio</strong> = 10-min cert CA · <strong>Rekor</strong> = public append-only log ·{' '}
          <strong>IFUNC</strong> = ELF startup hook before <code>main()</code>
        </div>

        {/* Step Pills & POE Prediction Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills">
            {STEP_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {PREDICTION_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Pipeline & Cryptographic Telemetry Canvas */}
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '0.4rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.specTag}
            </span>
          </div>

          <svg
            viewBox="0 0 860 288"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
            role="img"
            aria-label={`Supply chain provenance and integrity verification trace for ${preset.title}`}
          >
            <defs>
              <marker id="sc-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="sc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="sc-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="6"
              width="848"
              height="276"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />

            {/* 4 Pipeline Stage Boxes */}
            {preset.stages.map((stage, idx) => {
              const x = boxX[idx];
              const w = boxW[idx];
              const active =
                idx === 0 ||
                (idx === 1 && showBuildStage) ||
                (idx === 2 && showProofStage) ||
                (idx === 3 && showVerdict);
              const colors = toneColors(stage.tone, active);
              return (
                <g key={stage.title} className="sc-anim-node">
                  <rect
                    x={x}
                    y="24"
                    width={w}
                    height="128"
                    rx="8"
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth={active ? '1.9' : '1.2'}
                  />
                  <text
                    x={x + w / 2}
                    y="48"
                    textAnchor="middle"
                    fontSize="10.4"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {stage.title}
                  </text>
                  <text
                    x={x + w / 2}
                    y="71"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="650"
                    fontFamily="var(--font-mono)"
                    fill={colors.text}
                  >
                    {stage.subtitle}
                  </text>
                  <rect
                    x={x + 8}
                    y="88"
                    width={w - 16}
                    height="48"
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke="var(--border)"
                  />
                  <text
                    x={x + w / 2}
                    y="116"
                    textAnchor="middle"
                    fontSize="8.8"
                    fill="var(--text-secondary)"
                  >
                    {stage.detail}
                  </text>
                </g>
              );
            })}

            {/* Connectors */}
            {showBuildStage && (
              <line
                x1={boxX[0] + boxW[0]}
                y1="88"
                x2={boxX[1] - 2}
                y2="88"
                stroke={preset.stages[1].tone === 'danger' ? 'var(--danger)' : 'var(--accent)'}
                strokeWidth="2.2"
                markerEnd={preset.stages[1].tone === 'danger' ? 'url(#sc-arr-danger)' : 'url(#sc-arr-accent)'}
                className="sc-anim-node"
              />
            )}
            {showProofStage && (
              <line
                x1={boxX[1] + boxW[1]}
                y1="88"
                x2={boxX[2] - 2}
                y2="88"
                stroke={preset.truth === 'verified-pass' ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={preset.truth === 'verified-pass' ? 'url(#sc-arr-ok)' : 'url(#sc-arr-danger)'}
                className="sc-anim-node"
              />
            )}
            {showVerdict && (
              <line
                x1={boxX[2] + boxW[2]}
                y1="88"
                x2={boxX[3] - 2}
                y2="88"
                stroke={preset.truth === 'verified-pass' ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={preset.truth === 'verified-pass' ? 'url(#sc-arr-ok)' : 'url(#sc-arr-danger)'}
                className="sc-anim-node"
              />
            )}

            {/* Cryptographic & Binary Audit Telemetry Strip */}
            <rect
              x="18"
              y="170"
              width="824"
              height="94"
              rx="8"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
            />

            <text x="32" y="193" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              ARTIFACT HASH:
            </text>
            <text x="148" y="193" fontSize="9.6" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {preset.artifactDigest}
            </text>

            <text x="32" y="214" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              PROVENANCE:
            </text>
            <text
              x="148"
              y="214"
              fontSize="9.6"
              fontFamily="var(--font-mono)"
              fill={showProofStage ? (preset.truth === 'verified-pass' ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showProofStage ? preset.provenanceDigest : 'Advance to Step 3 to inspect'}
            </text>

            <text x="458" y="193" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              REKOR LOG:
            </text>
            <text
              x="556"
              y="193"
              fontSize="9.6"
              fontFamily="var(--font-mono)"
              fill={showProofStage ? (preset.truth === 'verified-pass' ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showProofStage ? preset.rekorStatus : 'Pending log lookup'}
            </text>

            <text x="458" y="214" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              ELF / HOOK:
            </text>
            <text
              x="556"
              y="214"
              fontSize="9.6"
              fontWeight="650"
              fontFamily="var(--font-mono)"
              fill={showProofStage ? (preset.truth === 'verified-pass' ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showProofStage ? preset.binaryCheck : 'Pending binary / hook check'}
            </text>

            <text x="32" y="237" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              ADMISSION:
            </text>
            <text
              x="148"
              y="237"
              fontSize="9.9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={!showVerdict ? 'var(--text-muted)' : preset.truth === 'verified-pass' ? 'var(--ok)' : 'var(--danger)'}
            >
              {showVerdict ? preset.verdictLabel : 'Advance to Step 4 to evaluate admission policy'}
            </text>

            {/* Trust assurance meter bar */}
            <rect x="32" y="248" width="796" height="8" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            {showVerdict && (
              <rect
                x="32"
                y="248"
                width={Math.max(18, (preset.trustScorePct / 100) * 796)}
                height="8"
                rx="4"
                fill={preset.truth === 'verified-pass' ? 'var(--ok)' : 'var(--danger)'}
                className="sc-anim-node"
              />
            )}
          </svg>
        </div>

        {/* Step Observation & POE Feedback Banner */}
        <div className={`state-step-summary ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict && preset.truth === 'verified-pass' ? (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : showVerdict ? (
              <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ShieldAlert size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.84rem' }}>
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
              {showVerdict && (
                <div style={{ color: 'var(--text-secondary)' }}>
                  <strong>Explanation:</strong> {preset.verdictDetail}
                  {prediction !== null && (
                    <span className="mono" style={{ marginLeft: '0.5rem', fontWeight: 700 }}>
                      {predictionMatched
                        ? '· Your prediction matched!'
                        : `· You predicted "${PREDICTION_OPTIONS.find((o) => o.id === prediction)?.label}".`}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
