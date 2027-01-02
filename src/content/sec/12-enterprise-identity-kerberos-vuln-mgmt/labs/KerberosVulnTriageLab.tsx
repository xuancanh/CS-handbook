import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  KeyRound,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'kerberos-ad' | 'secrets-vuln';
type PresetId =
  | 'kerberoast-delegation'
  | 'adcs-esc1'
  | 'vault-dynamic-lease'
  | 'epss-kev-triage';

type PredictionChoice = 'compromised-or-noise' | 'contained-or-prioritized';

interface StageNode {
  title: string;
  subtitle: string;
  detail: string;
  tone: 'neutral' | 'accent' | 'warn' | 'danger' | 'ok';
}

interface ScenarioConfig {
  id: PresetId;
  mode: LabMode;
  shortLabel: string;
  title: string;
  specTag: string;
  truth: PredictionChoice;
  telemetryAKey: string;
  telemetryAVal: string;
  telemetryBKey: string;
  telemetryBVal: string;
  telemetryCKey: string;
  telemetryCVal: string;
  telemetryDKey: string;
  telemetryDVal: string;
  verdictLabel: string;
  assurancePct: number;
  stages: [StageNode, StageNode, StageNode, StageNode];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const SCENARIOS: Record<PresetId, ScenarioConfig> = {
  'kerberoast-delegation': {
    id: 'kerberoast-delegation',
    mode: 'kerberos-ad',
    shortLabel: '1. Kerberoast + Unconstrained',
    title: 'Kerberoasting RC4 TGS + Unconstrained Delegation Tier-0 Escalation',
    specTag: 'SPN: MSSQLSvc/db01 (etype 23 RC4) -> Unconstrained Delegation Host',
    truth: 'compromised-or-noise',
    telemetryAKey: 'TGS REQUEST:',
    telemetryAVal: 'TGS-REQ etype=23 (RC4-HMAC) for MSSQLSvc/db01',
    telemetryBKey: 'OFFLINE CRACK:',
    telemetryBVal: 'Weak 10-char SPN password cracked offline -> Silver Ticket',
    telemetryCKey: 'DELEGATION TRAP:',
    telemetryCVal: 'db01 has TRUSTED_FOR_DELEGATION (caches caller TGTs)',
    telemetryDKey: 'AD TIER IMPACT:',
    telemetryDVal: 'Tier-0 Domain Admin TGT captured in LSASS -> DOMAIN PWNED',
    verdictLabel: 'TIER-0 COMPROMISE — Flat Delegation + RC4 Broken',
    assurancePct: 14,
    stages: [
      {
        title: '1. TGS-REQ RC4',
        subtitle: 'Any domain user',
        detail: 'Asks for RC4 SPN ticket',
        tone: 'warn',
      },
      {
        title: '2. Offline Crack',
        subtitle: 'hashcat -m 13100',
        detail: 'Cracks svc_sql offline',
        tone: 'danger',
      },
      {
        title: '3. Delegation Pivot',
        subtitle: 'Unconstrained host',
        detail: 'Caches Tier-0 TGT in RAM',
        tone: 'danger',
      },
      {
        title: '4. Domain Admin',
        subtitle: 'Pass-the-Ticket',
        detail: 'Steals DA TGT from LSASS',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'An unprivileged Tier-2 user requests a Kerberos Service Ticket (TGS) for service account MSSQLSvc/db01, which allows RC4-HMAC (etype 23) and has Unconstrained Delegation enabled. Predict the risk outcome.',
      'Step 2: Any authenticated domain account can request a TGS for any Service Principal Name (SPN). Because the ticket is encrypted with svc_sql’s weak RC4 key, the attacker cracks it offline with zero failed-login alerts.',
      'Step 3: After compromising db01, the attacker forces or waits for a Tier-0 admin connection; Unconstrained Delegation causes the KDC to forward the admin’s full TGT into db01’s LSASS memory.',
      'Explanation — Tier-0 Compromise: Fixing this requires gMSA (240-byte auto-rotated random keys), enforcing AES-256 (etype 18), removing Unconstrained Delegation, and strictly blocking Tier-0 logons to Tier-1/2 hosts.',
    ],
    verdictDetail:
      'Kerberoasting turns weak SPN passwords into offline cracking targets, while Unconstrained Delegation leaks any authenticating admin TGT into server memory. Group Managed Service Accounts (gMSA) + AD Tiering break this path.',
  },
  'adcs-esc1': {
    id: 'adcs-esc1',
    mode: 'kerberos-ad',
    shortLabel: '2. AD CS ESC1 Hardened',
    title: 'AD CS ESC1 SAN Impersonation vs. Hardened Certificate Template',
    specTag: 'Template: WebUserAuth -> CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT Disabled',
    truth: 'contained-or-prioritized',
    telemetryAKey: 'PKI TEMPLATE:',
    telemetryAVal: 'ENROLLEE_SUPPLIES_SUBJECT = FALSE (locked to AD UPN)',
    telemetryBKey: 'MANAGER APPROVAL:',
    telemetryBVal: 'CT_FLAG_PEND_ALL_REQUESTS = TRUE + Tier-0 CA ACLs',
    telemetryCKey: 'PKINIT ATTEMPT:',
    telemetryCVal: 'CSR requesting SAN=Administrator@corp.local REJECTED',
    telemetryDKey: 'HTTP /CERTSRV/:',
    telemetryDVal: 'Disabled + EPA enforced (ESC8 NTLM relay also blocked)',
    verdictLabel: 'CONTAINED — ESC1 & ESC8 PKI Impersonation Blocked',
    assurancePct: 98,
    stages: [
      {
        title: '1. CSR Submitted',
        subtitle: 'SAN=Administrator',
        detail: 'Requests forged SAN',
        tone: 'warn',
      },
      {
        title: '2. Template Gate',
        subtitle: 'Flag Disabled',
        detail: 'CA ignores user SAN',
        tone: 'ok',
      },
      {
        title: '3. ESC8 Check',
        subtitle: 'HTTPS + EPA only',
        detail: 'HTTP NTLM relay blocked',
        tone: 'ok',
      },
      {
        title: '4. PKINIT Safe',
        subtitle: 'Bound to requester',
        detail: 'Cert maps to caller SID',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'A compromised workstation user submits a Certificate Signing Request (CSR) to Active Directory Certificate Services (AD CS) trying to specify Subject Alternative Name (SAN) = Administrator@corp.local. Predict the hardened CA outcome.',
      'Step 2: On a vulnerable ESC1 template, CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT + Client Auth EKU lets the CA sign a cert with SAN=Administrator. Here, that flag is disabled so the CA populates SAN strictly from the caller’s AD object.',
      'Step 3: The attacker pivots to try ESC8 (relaying NTLM over HTTP to /certsrv/certfnsh.asp), but Web Enrollment is disabled and Extended Protection for Authentication (EPA) binds TLS channels.',
      'Explanation — Contained: Disabling enrollee-supplied SANs on Client-Auth templates, enforcing EPA/HTTPS on AD CS, and treating the Enterprise CA as a Tier-0 asset closes both ESC1 and ESC8.',
    ],
    verdictDetail:
      'Active Directory PKI certificates authenticate via Kerberos PKINIT directly to a TGT. Auditing AD CS templates with BloodHound/Certify and locking down Tier-0 CA templates eliminates single-step Domain Admin escalation.',
  },
  'vault-dynamic-lease': {
    id: 'vault-dynamic-lease',
    mode: 'secrets-vuln',
    shortLabel: '3. Vault OIDC + Dynamic Lease',
    title: 'CI/CD Workload Identity Federation + Vault Short-Lived Dynamic DB Lease',
    specTag: 'GitHub OIDC JWT -> Vault Auth -> Dynamic Postgres Role (TTL 15m)',
    truth: 'contained-or-prioritized',
    telemetryAKey: 'STATIC SECRET:',
    telemetryAVal: '0 hardcoded DB/API keys in git or CI env vars',
    telemetryBKey: 'FEDERATION:',
    telemetryBVal: 'Signed OIDC JWT (aud, sub=repo:org/app:ref:main)',
    telemetryCKey: 'DYNAMIC LEASE:',
    telemetryCVal: 'Role v-ci-94a1 minted with TTL=15m, max_TTL=1h',
    telemetryDKey: 'LEAK IMPACT:',
    telemetryDVal: 'Job ends -> Vault revokes role immediately in Postgres',
    verdictLabel: 'CONTAINED — Zero Standing Secrets & Instant Lease Revocation',
    assurancePct: 97,
    stages: [
      {
        title: '1. OIDC Token',
        subtitle: 'id-token: write',
        detail: 'CI sends signed JWT',
        tone: 'accent',
      },
      {
        title: '2. Claim Verify',
        subtitle: 'repo + branch pin',
        detail: 'Vault checks sub & aud',
        tone: 'ok',
      },
      {
        title: '3. Dynamic Role',
        subtitle: 'CREATE ROLE ... 15m',
        detail: 'Unique 15m DB creds',
        tone: 'ok',
      },
      {
        title: '4. Auto-Revoke',
        subtitle: 'Lease expired',
        detail: 'Leaked log now invalid',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'A CI/CD pipeline needs temporary database migration access. Instead of storing static credentials in CI secrets, it uses OIDC Workload Identity Federation with HashiCorp Vault dynamic Postgres leases. Predict the blast radius if a build log leaks.',
      'Step 2: Vault verifies the CI runner’s cryptographic OIDC JWT (matching repository, environment, and protected branch claims) without any static bootstrap secret.',
      'Step 3: Vault creates a unique, scoped Postgres role (v-ci-94a1) with a 15-minute TTL and hands it only to that job.',
      'Explanation — Contained: Even if an attacker scrapes the credentials later from a log or memory dump, the lease has expired (or can be revoked with one API call), cutting standing secret sprawl to zero.',
    ],
    verdictDetail:
      'Workload Identity Federation (OIDC / SPIFFE SVIDs) removes bootstrap secrets, while Vault/KMS dynamic leases bind every credential to a short-lived cryptographic TTL and single workload instance.',
  },
  'epss-kev-triage': {
    id: 'epss-kev-triage',
    mode: 'secrets-vuln',
    shortLabel: '4. Raw CVSS vs. EPSS+KEV',
    title: 'Vulnerability Triage: Raw CVSS Noise vs. CISA KEV + EPSS + Reachability',
    specTag: 'Queue: CVE-A (CVSS 9.8, EPSS 0.002, Unreachable) vs. CVE-B (CVSS 7.5, KEV=True, EPSS 0.94)',
    truth: 'contained-or-prioritized',
    telemetryAKey: 'CVE-A PROFILE:',
    telemetryAVal: 'CVSS 9.8 Critical | EPSS 0.2% | Test-only unused JAR',
    telemetryBKey: 'CVE-B PROFILE:',
    telemetryBVal: 'CVSS 7.5 High | CISA KEV=TRUE | EPSS 94% | Edge Gateway',
    telemetryCKey: 'NAIVE CVSS SORT:',
    telemetryCVal: 'Raw CVSS puts CVE-A first & buries CVE-B in 1,400 items',
    telemetryDKey: 'RISK-BASED SLO:',
    telemetryDVal: 'KEV + EPSS + Reachability patches CVE-B in <=48h SLO!',
    verdictLabel: 'PRIORITIZED — True Breach Risk Patched in 48h, Noise Cut 85%',
    assurancePct: 96,
    stages: [
      {
        title: '1. Scanner Flood',
        subtitle: '1,400 CVEs >= 7.0',
        detail: 'Raw CVSS floods backlog',
        tone: 'warn',
      },
      {
        title: '2. KEV + EPSS Join',
        subtitle: 'CVE-B: KEV + 94%',
        detail: 'Live exploit confirmed',
        tone: 'accent',
      },
      {
        title: '3. Reachability',
        subtitle: 'Edge ingress live',
        detail: 'CVE-A dead; CVE-B live',
        tone: 'ok',
      },
      {
        title: '4. SLO Execution',
        subtitle: 'CVE-B patched <48h',
        detail: 'Real risk fixed in <48h',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Your vulnerability scanner flags 1,400 findings with CVSS >= 7.0, including CVE-A (CVSS 9.8, EPSS 0.002, unreachable test library) and CVE-B (CVSS 7.5, CISA KEV=True, EPSS 0.94, reachable on internet ingress). Predict what happens with KEV + EPSS + Reachability triage.',
      'Step 2: Joining CISA’s Known Exploited Vulnerabilities (KEV) catalog and FIRST.org EPSS v3 probabilities reveals CVE-B is actively exploited in the wild (94% 30-day exploit probability), whereas CVE-A has 0.2% probability.',
      'Step 3: Call-graph reachability and asset-tier tagging confirm CVE-A’s vulnerable function is never invoked in production, while CVE-B sits directly on the internet-facing API gateway.',
      'Explanation — Prioritized: Combining KEV + EPSS + Reachability promotes CVE-B to an immediate 48-hour P0 SLO and shrinks noisy backlog work by ~85% without sacrificing security.',
    ],
    verdictDetail:
      'CVSS measures theoretical severity assuming exploitability, not real-world exploitation likelihood or code reachability. Pairing CISA KEV + EPSS v3 + runtime reachability aligns engineering SLOs with actual breach probability.',
  },
};

const STEP_LABELS = [
  'Step 1 · Context & Signal',
  'Step 2 · Graph / Policy Check',
  'Step 3 · Exposure / Control',
  'Step 4 · Outcome & SLO',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'compromised-or-noise', label: 'Tier-0 Compromise / Backlog Failure' },
  { id: 'contained-or-prioritized', label: 'Attack Contained / Risk Prioritized' },
];

export function KerberosVulnTriageLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('kerberos-ad');
  const [presetId, setPresetId] = useState<PresetId>('kerberoast-delegation');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scenario = SCENARIOS[presetId];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setPresetId(nextMode === 'kerberos-ad' ? 'kerberoast-delegation' : 'vault-dynamic-lease');
    setStep(0);
    setPrediction(null);
  };

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.kv9-anim-node',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, mode, reducedMotion] }
  );

  const showStage2 = step >= 1;
  const showStage3 = step >= 2;
  const showVerdict = step >= 3;
  const isSafe = scenario.truth === 'contained-or-prioritized';

  const toneColors = (tone: StageNode['tone'], active: boolean) => {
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

  const modeScenarios = (Object.keys(SCENARIOS) as PresetId[]).filter(
    (id) => SCENARIOS[id].mode === mode
  );

  const boxX = [18, 220, 422, 624];
  const boxW = [174, 174, 174, 198];
  const predictionMatched = prediction !== null && prediction === scenario.truth;
  const bannerClass = !showVerdict ? '' : isSafe ? 'lab-banner--ok' : 'lab-banner--danger';

  return (
    <CustomLab
      title="Kerberos/AD Attack Path, Vault Lease & EPSS/KEV Triage Simulator"
      badge="Ch 9 · Identity & Vuln POE"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div
          className="panel-box"
          style={{
            padding: '0.45rem 0.7rem',
            fontSize: '0.73rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.45,
          }}
        >
          <strong>POE Method:</strong> At <strong>Step 1 (Predict)</strong>, choose an outcome below <em>before</em> advancing to Observe and Explain. Quick key: <strong>SPN</strong> = service name · <strong>TGT</strong> = KDC day pass · <strong>SAN</strong> = cert identity field · <strong>EPA</strong> = TLS channel binding · <strong>OIDC</strong> = signed CI JWT · <strong>TTL</strong> = lease lifetime · <strong>EPSS</strong> = 30-day exploit probability · <strong>KEV</strong> = known exploited list.
        </div>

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
            <button
              type="button"
              className={`step-pill ${mode === 'kerberos-ad' ? 'active' : ''}`}
              onClick={() => switchMode('kerberos-ad')}
            >
              <KeyRound size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
              Mode A · Kerberos &amp; AD CS Paths
            </button>
            <button
              type="button"
              className={`step-pill ${mode === 'secrets-vuln' ? 'active' : ''}`}
              onClick={() => switchMode('secrets-vuln')}
            >
              <ShieldAlert size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
              Mode B · Vault Leases &amp; EPSS/KEV
            </button>
          </div>

          <div className="step-pills">
            {modeScenarios.map((id) => (
              <button
                key={id}
                type="button"
                className={`step-btn ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {SCENARIOS[id].shortLabel}
              </button>
            ))}
          </div>
        </div>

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
              {scenario.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {scenario.specTag}
            </span>
          </div>

          <svg
            viewBox="0 0 840 284"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive Kerberos, secrets lifecycle, and vulnerability triage trace for ${scenario.title}`}
          >
            <defs>
              <marker id="kv9-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="kv9-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="kv9-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="6"
              width="828"
              height="272"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />

            {scenario.stages.map((stage, idx) => {
              const x = boxX[idx];
              const w = boxW[idx];
              const active =
                idx === 0 ||
                (idx === 1 && showStage2) ||
                (idx === 2 && showStage3) ||
                (idx === 3 && showVerdict);
              const colors = toneColors(stage.tone, active);
              return (
                <g key={stage.title} className="kv9-anim-node">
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
                  <text x={x + w / 2} y="48" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
                    {stage.title}
                  </text>
                  <text
                    x={x + w / 2}
                    y="70"
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="650"
                    fontFamily="var(--font-mono)"
                    fill={colors.text}
                  >
                    {stage.subtitle}
                  </text>
                  <rect
                    x={x + 10}
                    y="88"
                    width={w - 20}
                    height="48"
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke="var(--border)"
                  />
                  <text x={x + w / 2} y="116" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
                    {stage.detail}
                  </text>
                </g>
              );
            })}

            {showStage2 && (
              <line
                x1={boxX[0] + boxW[0]}
                y1="88"
                x2={boxX[1] - 2}
                y2="88"
                stroke={scenario.stages[1].tone === 'danger' ? 'var(--danger)' : isSafe ? 'var(--ok)' : 'var(--accent)'}
                strokeWidth="2.2"
                markerEnd={
                  scenario.stages[1].tone === 'danger'
                    ? 'url(#kv9-arr-danger)'
                    : isSafe
                      ? 'url(#kv9-arr-ok)'
                      : 'url(#kv9-arr-accent)'
                }
                className="kv9-anim-node"
              />
            )}
            {showStage3 && (
              <line
                x1={boxX[1] + boxW[1]}
                y1="88"
                x2={boxX[2] - 2}
                y2="88"
                stroke={scenario.stages[2].tone === 'danger' ? 'var(--danger)' : isSafe ? 'var(--ok)' : 'var(--accent)'}
                strokeWidth="2.2"
                markerEnd={
                  scenario.stages[2].tone === 'danger'
                    ? 'url(#kv9-arr-danger)'
                    : isSafe
                      ? 'url(#kv9-arr-ok)'
                      : 'url(#kv9-arr-accent)'
                }
                className="kv9-anim-node"
              />
            )}
            {showVerdict && (
              <line
                x1={boxX[2] + boxW[2]}
                y1="88"
                x2={boxX[3] - 2}
                y2="88"
                stroke={isSafe ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={isSafe ? 'url(#kv9-arr-ok)' : 'url(#kv9-arr-danger)'}
                className="kv9-anim-node"
              />
            )}

            <rect
              x="18"
              y="170"
              width="804"
              height="94"
              rx="8"
              fill="var(--bg-subtle)"
              stroke="var(--border)"
            />
            <text x="32" y="191" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryAKey}
            </text>
            <text x="166" y="191" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
              {scenario.telemetryAVal}
            </text>

            <text x="32" y="211" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryBKey}
            </text>
            <text x="166" y="211" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
              {showStage2 ? scenario.telemetryBVal : 'Advance to Step 2 to inspect graph/policy check...'}
            </text>

            <text x="32" y="231" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryCKey}
            </text>
            <text x="166" y="231" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {showStage3 ? scenario.telemetryCVal : 'Advance to Step 3 to evaluate lateral/exposure path...'}
            </text>

            <text x="32" y="251" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryDKey}
            </text>
            <text
              x="166"
              y="251"
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showVerdict ? (isSafe ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showVerdict ? scenario.telemetryDVal : 'Pending final risk verdict...'}
            </text>

            <text x="646" y="192" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              IDENTITY / RISK POSTURE
            </text>
            <rect x="646" y="202" width="158" height="14" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
            <rect
              x="646"
              y="202"
              width={showVerdict ? Math.max(12, Math.round((158 * scenario.assurancePct) / 100)) : 28}
              height="14"
              rx="7"
              fill={showVerdict ? (isSafe ? 'var(--ok)' : 'var(--danger)') : 'var(--accent)'}
            />
            <text
              x="725"
              y="236"
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showVerdict ? (isSafe ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showVerdict ? `${scenario.assurancePct}% Assured` : 'Step 0 · Predict'}
            </text>
          </svg>
        </div>

        <div className={`state-step-summary ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict ? (
              isSafe ? (
                <ShieldCheck size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : (
              <CheckCircle2 size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
              <strong>{STEP_LABELS[step]}:</strong> {scenario.stepSummaries[step]}
              {showVerdict && (
                <div style={{ marginTop: '0.3rem', color: 'var(--text-secondary)' }}>
                  <strong>Outcome:</strong> {scenario.verdictLabel} — {scenario.verdictDetail}
                  {prediction !== null && (
                    <span
                      style={{
                        marginLeft: '0.5rem',
                        fontWeight: 700,
                        color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      }}
                    >
                      (Your prediction: {predictionMatched ? 'Correct!' : 'Mismatch — review ticket/triage flow above.'})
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
