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
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'cl-te-smuggling' | 'cors-reflection' | 'ssrf-imdsv1' | 'ssrf-imdsv2';
type PredictionChoice = 'bypass-leak' | 'desync-poison' | 'blocked';

interface PipelineNode {
  title: string;
  subtitle: string;
  detail: string;
  tone: 'neutral' | 'accent' | 'warn' | 'danger' | 'ok';
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  protocolTag: string;
  truth: PredictionChoice;
  wireSummary: string;
  parserRule: string;
  impactLabel: string;
  nodes: [PipelineNode, PipelineNode, PipelineNode, PipelineNode];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'cl-te-smuggling': {
    id: 'cl-te-smuggling',
    shortLabel: '1. CL.TE Smuggling',
    title: 'HTTP/1.1 CL.TE Request Smuggling Across Proxy & Origin Pool',
    protocolTag: 'Frontend: Content-Length | Backend: Transfer-Encoding',
    truth: 'desync-poison',
    wireSummary: 'CL: 32 + TE: chunked -> 0\\r\\n\\r\\n (5B) + GET /admin HTTP/1.1\\r\\nX-A: 1 (27B)',
    parserRule: 'Proxy reads all 32B; Origin stops at 5B (0\\r\\n\\r\\n) and buffers 27B',
    impactLabel: 'Desync — 27B Prefix Added to Next Victim Request',
    nodes: [
      {
        title: 'Client / Attacker',
        subtitle: 'Ambiguous HTTP/1.1',
        detail: 'Sends CL:32 + TE:chunked',
        tone: 'danger',
      },
      {
        title: 'Reverse Proxy',
        subtitle: 'Parses Content-Length',
        detail: 'Forwards full 32B body',
        tone: 'warn',
      },
      {
        title: 'Origin Keep-Alive',
        subtitle: 'Parses Chunked TE',
        detail: 'Ends at 5B 0-chunk',
        tone: 'danger',
      },
      {
        title: 'Victim Connection',
        subtitle: 'Shared Backend Socket',
        detail: '27B prefixes next req',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the HTTP/1.1 framing mismatch: the frontend reverse proxy honors Content-Length (CL), while the backend origin prioritizes Transfer-Encoding: chunked (TE) over a shared keep-alive TCP socket. Predict the outcome.',
      'Request ingress: a single 32-byte HTTP/1.1 message carrying both Content-Length: 32 and Transfer-Encoding: chunked enters the reverse proxy, which forwards all 32 bytes verbatim.',
      'Parser boundary split: the backend consumes only the first 5 bytes (0\\r\\n\\r\\n), leaving 27 bytes (GET /admin HTTP/1.1\\r\\nX-A: 1) queued unread in the shared TCP socket buffer.',
      'Verdict — Socket Desync: when the next victim sends GET /home on that pooled connection, the backend glues it onto X-A: 1 and processes the smuggled GET /admin with the victim’s cookie.',
    ],
    verdictDetail:
      'RFC 9112 requires proxies and origins to reject requests containing both Content-Length and Transfer-Encoding (400 Bad Request), or to use end-to-end HTTP/2 without H2-to-H1.1 downgrade.',
  },
  'cors-reflection': {
    id: 'cors-reflection',
    shortLabel: '2. CORS Reflection',
    title: 'Permissive CORS Origin Reflection With Credentials Enabled',
    protocolTag: 'Access-Control-Allow-Origin: <reflected> + Credentials: true',
    truth: 'bypass-leak',
    wireSummary: 'Origin: https://evil.example -> ACAO: https://evil.example, ACAC: true',
    parserRule: 'API echoes arbitrary Origin header instead of checking exact allowlist',
    impactLabel: 'SOP Bypass — Authenticated JSON Readable',
    nodes: [
      {
        title: 'Evil Tab (Browser)',
        subtitle: 'Origin: evil.example',
        detail: 'fetch(api, credentials)',
        tone: 'danger',
      },
      {
        title: 'Browser Fetch Gate',
        subtitle: 'Attaches Session Cookie',
        detail: 'Enforces CORS response check',
        tone: 'warn',
      },
      {
        title: 'Target API Server',
        subtitle: 'Reflects Origin Header',
        detail: 'Sets ACAC: true + ACAO',
        tone: 'danger',
      },
      {
        title: 'SOP Read Decision',
        subtitle: 'Origin Matches ACAO',
        detail: 'Script reads private JSON',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the Cross-Origin Resource Sharing (CORS) policy: an evil tab issues a credentialed fetch() to api.bank.example, which blindly reflects any Origin header with Access-Control-Allow-Credentials (ACAC): true. Predict the outcome.',
      'Credentialed cross-origin request: the browser automatically attaches the user session cookie (when SameSite permits) and tags the request with Origin: https://evil.example.',
      'Server header mistake: instead of checking an exact allowlist of trusted origins, the API echoes https://evil.example into Access-Control-Allow-Origin (ACAO) alongside ACAC: true.',
      'Verdict — Same-Origin Policy (SOP) Bypass: the browser sees an exact Origin match in ACAO and lets the untrusted script read the authenticated API response.',
    ],
    verdictDetail:
      'While browsers block wildcard "*" combined with Allow-Credentials: true, reflecting an unvalidated Origin header (or weak suffix checks) reproduces the same Same-Origin Policy bypass.',
  },
  'ssrf-imdsv1': {
    id: 'ssrf-imdsv1',
    shortLabel: '3. Capital One IMDSv1',
    title: 'Capital One (2019) SSRF Against AWS Instance Metadata Service v1',
    protocolTag: 'Proxy Fetches User URL -> GET http://169.254.169.254/',
    truth: 'bypass-leak',
    wireSummary: 'GET /latest/meta-data/iam/security-credentials/ (no session token)',
    parserRule: 'Link-local metadata endpoint trusts any local GET without custom headers',
    impactLabel: 'Credential Leak — Temporary IAM Keys Exposed',
    nodes: [
      {
        title: 'External Caller',
        subtitle: 'Supplies Target URL',
        detail: 'Points to 169.254.169.254',
        tone: 'danger',
      },
      {
        title: 'WAF / App Proxy',
        subtitle: 'Confused Deputy Fetch',
        detail: 'Issues plain HTTP GET',
        tone: 'warn',
      },
      {
        title: 'AWS IMDSv1',
        subtitle: 'Link-Local Endpoint',
        detail: 'Allows tokenless GET',
        tone: 'danger',
      },
      {
        title: 'IAM Role Creds',
        subtitle: 'JSON Token Returned',
        detail: 'Proxy relays keys outward',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the 2019 Capital One architecture: a public-facing Web Application Firewall (WAF) proxy accepts a URL parameter on an EC2 host where AWS Instance Metadata Service v1 (IMDSv1) accepts plain GET requests. Predict the outcome.',
      'Server-Side Request Forgery (SSRF) probe: the caller supplies the link-local metadata address 169.254.169.254 as the fetch target to the WAF/proxy.',
      'Confused Deputy fetch: running inside the Virtual Private Cloud (VPC) host, the proxy sends a plain GET request to IMDSv1, which assumes any local HTTP GET is an authorized host process.',
      'Verdict — Credential Exfiltration: IMDSv1 returns temporary Identity and Access Management (IAM) keys (AccessKeyId, SecretAccessKey, SessionToken), which the proxy reflects back to the caller.',
    ],
    verdictDetail:
      'IMDSv1 lacked request-origin proof. Any SSRF flaw capable of issuing a plain GET and reading the response acted as a Confused Deputy for host IAM credentials.',
  },
  'ssrf-imdsv2': {
    id: 'ssrf-imdsv2',
    shortLabel: '4. IMDSv2 Defense',
    title: 'Hardened AWS IMDSv2 Session Token & IP Hop-Limit Defense',
    protocolTag: 'Requires PUT /latest/api/token + X-aws-ec2-metadata-token + TTL=1',
    truth: 'blocked',
    wireSummary: 'GET without X-aws-ec2-metadata-token -> 401 Unauthorized; HopLimit=1',
    parserRule: 'Two-step PUT token + custom header + IP TTL=1 blocks proxied SSRF',
    impactLabel: 'Blocked — 401 Unauthorized at Metadata Gate',
    nodes: [
      {
        title: 'External Caller',
        subtitle: 'SSRF GET Attempt',
        detail: 'Cannot craft PUT + header',
        tone: 'warn',
      },
      {
        title: 'WAF / App Proxy',
        subtitle: 'Simple GET / Forward',
        detail: 'Lacks token & TTL drops hop',
        tone: 'accent',
      },
      {
        title: 'AWS IMDSv2 Gate',
        subtitle: 'Requires Session Token',
        detail: 'Checks header + HopLimit=1',
        tone: 'ok',
      },
      {
        title: 'IAM Role Creds',
        subtitle: 'Protected Metadata',
        detail: '401 Unauthorized returned',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Inspect the hardened Instance Metadata Service v2 (IMDSv2) configuration: IMDSv1 is disabled, every metadata read requires a PUT-minted session token in X-aws-ec2-metadata-token, and IP Time-To-Live (TTL) hop limit is 1. Predict the outcome.',
      'Server-Side Request Forgery (SSRF) probe: an attacker triggers the same URL-fetch proxy flaw targeting http://169.254.169.254/latest/meta-data/iam/.',
      'Metadata boundary check: the proxy issues a plain GET without a PUT-acquired X-aws-ec2-metadata-token header (and any routed proxy packet drops at IP TTL hop limit 1).',
      'Verdict — Blocked at Boundary (401 Unauthorized): IMDSv2 rejects the tokenless GET request, preventing host Identity and Access Management (IAM) credential leakage even if a GET-only SSRF exists.',
    ],
    verdictDetail:
      'IMDSv2 turns metadata access into a session-bound two-step protocol (PUT token with X-aws-ec2-metadata-token-ttl-seconds, followed by GET with X-aws-ec2-metadata-token), defeating open-GET SSRF proxies.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Request Ingress',
  '3. Boundary / Parser',
  '4. Security Verdict',
] as const;

const PREDICTION_OPTIONS: { id: PredictionChoice; label: string }[] = [
  { id: 'bypass-leak', label: 'Origin / Data Leak' },
  { id: 'desync-poison', label: 'Socket Desync Poison' },
  { id: 'blocked', label: 'Blocked at Boundary' },
];

export function WebOriginAndInjectionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('cl-te-smuggling');
  const [step, setStep] = useState<number>(0);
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
        '.web-lab-node',
        { opacity: 0.6, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showIngress = step >= 1;
  const showParser = step >= 2;
  const showVerdict = step >= 3;

  const toneColors = (tone: PipelineNode['tone'], active: boolean) => {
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
    : preset.truth === 'blocked'
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const boxX = [18, 224, 430, 636];
  const boxW = 186;

  return (
    <CustomLab
      title="Web Trust-Boundary, CORS, SSRF & HTTP Desync Simulator"
      badge="Predict · Observe · Explain"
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
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.protocolTag}
            </span>
          </div>

          <svg
            viewBox="0 0 840 256"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive pipeline simulation for ${preset.title}`}
          >
            <defs>
              <marker id="web-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="web-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="web-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="6"
              width="828"
              height="244"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />

            {preset.nodes.map((node, idx) => {
              const x = boxX[idx];
              const isActive =
                idx === 0 ||
                (idx === 1 && showIngress) ||
                (idx === 2 && showParser) ||
                (idx === 3 && showVerdict);
              const colors = toneColors(node.tone, isActive);
              return (
                <g key={node.title} className="web-lab-node">
                  <rect
                    x={x}
                    y="24"
                    width={boxW}
                    height="122"
                    rx="8"
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth={isActive ? '1.9' : '1.2'}
                  />
                  <text
                    x={x + boxW / 2}
                    y="48"
                    textAnchor="middle"
                    fontSize="11.2"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {node.title}
                  </text>
                  <text
                    x={x + boxW / 2}
                    y="68"
                    textAnchor="middle"
                    fontSize="9.6"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                    fill={colors.text}
                  >
                    {node.subtitle}
                  </text>
                  <rect
                    x={x + 10}
                    y="84"
                    width={boxW - 20}
                    height="48"
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke="var(--border)"
                  />
                  <text
                    x={x + boxW / 2}
                    y="112"
                    textAnchor="middle"
                    fontSize="9.4"
                    fill="var(--text-secondary)"
                  >
                    {node.detail}
                  </text>
                </g>
              );
            })}

            {showIngress && (
              <line
                x1={boxX[0] + boxW}
                y1="85"
                x2={boxX[1] - 3}
                y2="85"
                stroke="var(--accent)"
                strokeWidth="2.2"
                markerEnd="url(#web-arr-accent)"
                className="web-lab-node"
              />
            )}
            {showParser && (
              <line
                x1={boxX[1] + boxW}
                y1="85"
                x2={boxX[2] - 3}
                y2="85"
                stroke={preset.truth === 'blocked' ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={preset.truth === 'blocked' ? 'url(#web-arr-ok)' : 'url(#web-arr-danger)'}
                className="web-lab-node"
              />
            )}
            {showVerdict && (
              <line
                x1={boxX[2] + boxW}
                y1="85"
                x2={boxX[3] - 3}
                y2="85"
                stroke={preset.truth === 'blocked' ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                strokeDasharray={preset.truth === 'blocked' ? '4 3' : undefined}
                markerEnd={preset.truth === 'blocked' ? 'url(#web-arr-ok)' : 'url(#web-arr-danger)'}
                className="web-lab-node"
              />
            )}

            <rect
              x="18"
              y="162"
              width="804"
              height="74"
              rx="8"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
            />
            <text x="32" y="183" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              WIRE / HEADERS:
            </text>
            <text x="144" y="183" fontSize="9.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {preset.wireSummary}
            </text>
            <text x="32" y="204" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              PARSER RULE:
            </text>
            <text x="144" y="204" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
              {preset.parserRule}
            </text>
            <text x="32" y="225" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              OUTCOME:
            </text>
            <text
              x="144"
              y="225"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={
                !showVerdict
                  ? 'var(--text-muted)'
                  : preset.truth === 'blocked'
                  ? 'var(--ok)'
                  : 'var(--danger)'
              }
            >
              {showVerdict ? preset.impactLabel : 'Advance to Step 4 to observe verdict'}
            </text>
          </svg>
        </div>

        <div className={`state-step-summary ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict && preset.truth === 'blocked' ? (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : showVerdict ? (
              <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : null}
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
