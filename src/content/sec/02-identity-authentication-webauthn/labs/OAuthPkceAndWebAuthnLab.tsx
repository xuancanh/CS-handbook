import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lock,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'oauth-no-pkce' | 'oauth-pkce' | 'totp-aitm' | 'webauthn-bind';
type PredictionChoice = 'compromised' | 'blocked';

interface ProtocolMessage {
  stepMin: number;
  from: 'left' | 'mid' | 'right';
  to: 'left' | 'mid' | 'right';
  y: number;
  label: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
  dashed?: boolean;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  category: 'OAuth 2.x Code Flow' | 'MFA / Origin Binding';
  truth: PredictionChoice;
  actors: {
    left: { title: string; sub: string };
    mid: { title: string; sub: string };
    right: { title: string; sub: string };
  };
  artifacts: Array<{ label: string; value: string; tone?: 'ok' | 'danger' | 'warn' }>;
  checks: Array<{ stepMin: number; rule: string; status: 'pending' | 'pass' | 'fail' }>;
  messages: ProtocolMessage[];
  stepSummaries: [string, string, string, string];
  invariant: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'oauth-no-pkce': {
    id: 'oauth-no-pkce',
    shortLabel: '1. OAuth No PKCE',
    title: 'OAuth 2.0 Authorization Code Interception (No PKCE)',
    category: 'OAuth 2.x Code Flow',
    truth: 'compromised',
    actors: {
      left: { title: 'Legitimate App', sub: 'public client · app://cb' },
      mid: { title: 'Malicious App', sub: 'registers same app://cb' },
      right: { title: 'Authorization Server', sub: 'https://auth.example' },
    },
    artifacts: [
      { label: 'code_challenge', value: '(none — omitted)', tone: 'warn' },
      { label: 'auth code', value: 'code=ac_9f31d8a2' },
      { label: 'client_secret', value: '(none — public SPA/mobile)', tone: 'warn' },
      { label: 'POST /token proof', value: 'code only (bearer!)', tone: 'danger' },
    ],
    checks: [
      { stepMin: 2, rule: 'code == ac_9f31d8a2 exists & unredeemed', status: 'pass' },
      { stepMin: 2, rule: 'redirect_uri matches registered app://cb', status: 'pass' },
      { stepMin: 2, rule: 'Proof-of-possession (code_verifier) checked', status: 'fail' },
    ],
    messages: [
      {
        stepMin: 0,
        from: 'left',
        to: 'right',
        y: 92,
        label: '1. GET /authorize?client_id=app&redirect_uri=app://cb',
        tone: 'accent',
      },
      {
        stepMin: 1,
        from: 'right',
        to: 'mid',
        y: 130,
        label: '2. 302 app://cb?code=ac_9f31d8a2 (OS routes to attacker!)',
        tone: 'danger',
      },
      {
        stepMin: 2,
        from: 'mid',
        to: 'right',
        y: 168,
        label: '3. POST /token {code: ac_9f31d8a2}',
        tone: 'danger',
      },
      {
        stepMin: 3,
        from: 'right',
        to: 'mid',
        y: 206,
        label: '4. 200 OK {access_token, refresh_token} — Hijacked!',
        tone: 'danger',
        dashed: true,
      },
    ],
    stepSummaries: [
      'A public mobile/SPA client initiates OAuth 2.0 Authorization Code flow WITHOUT PKCE. Predict whether a malicious app sharing the custom URI scheme can redeem the stolen code.',
      'The Authorization Server redirects with code=ac_9f31d8a2. On mobile OSes or shared loopback, a rogue app intercepts the redirect URI and captures the authorization code.',
      'The attacker submits POST /token with the stolen code. Because no client_secret or code_challenge binds the code to the original client instance, the server cannot tell caller apart.',
      'Session hijacked! Without PKCE, an authorization code is a pure bearer secret on the redirect channel: whoever presents it first receives the access and refresh tokens.',
    ],
    invariant: 'Bearer authorization codes without cryptographic proof-of-possession fail whenever the redirect channel is observable.',
  },
  'oauth-pkce': {
    id: 'oauth-pkce',
    shortLabel: '2. OAuth 2.1 + PKCE',
    title: 'OAuth 2.1 + PKCE (RFC 7636 S256) Code Binding',
    category: 'OAuth 2.x Code Flow',
    truth: 'blocked',
    actors: {
      left: { title: 'Legitimate App', sub: 'holds secret code_verifier' },
      mid: { title: 'Malicious App', sub: 'intercepts code only' },
      right: { title: 'Authorization Server', sub: 'stores code_challenge' },
    },
    artifacts: [
      { label: 'code_verifier (local)', value: 'v=8xK2...9mP (256-bit)', tone: 'ok' },
      { label: 'code_challenge (sent)', value: 'B64U(SHA256(v)) = H9q...', tone: 'ok' },
      { label: 'challenge_method', value: 'S256 (mandatory OAuth 2.1)' },
      { label: 'Attacker verifier guess', value: 'missing / wrong -> 400', tone: 'danger' },
    ],
    checks: [
      { stepMin: 2, rule: 'code == ac_7b10c4e1 exists & unredeemed', status: 'pass' },
      { stepMin: 2, rule: 'SHA256(attacker_verifier) == stored H9q...', status: 'fail' },
      { stepMin: 3, rule: 'Code invalidated on mismatch; tokens withheld', status: 'pass' },
    ],
    messages: [
      {
        stepMin: 0,
        from: 'left',
        to: 'right',
        y: 92,
        label: '1. /authorize?code_challenge=H9q...&method=S256',
        tone: 'ok',
      },
      {
        stepMin: 1,
        from: 'right',
        to: 'mid',
        y: 130,
        label: '2. 302 app://cb?code=ac_7b10c4e1 (Intercepted)',
        tone: 'warn',
      },
      {
        stepMin: 2,
        from: 'mid',
        to: 'right',
        y: 168,
        label: '3. POST /token {code: ac_7b10c4e1, verifier: ???}',
        tone: 'danger',
      },
      {
        stepMin: 3,
        from: 'right',
        to: 'mid',
        y: 206,
        label: '4. 400 invalid_grant (S256 hash mismatch!)',
        tone: 'ok',
        dashed: true,
      },
    ],
    stepSummaries: [
      'The client generates a high-entropy random code_verifier in memory and sends only its SHA-256 hash (code_challenge, method S256). Predict if intercepting the code suffices.',
      'Just like before, the malicious app intercepts the 302 redirect and captures code=ac_7b10c4e1. However, code_verifier never left the legitimate client.',
      'The attacker calls POST /token without the preimage code_verifier. Computing code_verifier from code_challenge requires inverting SHA-256 (computationally infeasible).',
      'Attack blocked! The server rejects the redemption with 400 invalid_grant. PKCE binds the authorization code to the exact client instance that initiated the flow.',
    ],
    invariant: 'PKCE S256 converts a bearer authorization code into a one-time preimage challenge tied to the initiating client.',
  },
  'totp-aitm': {
    id: 'totp-aitm',
    shortLabel: '3. TOTP + Evilginx',
    title: '6-Digit TOTP Behind Evilginx Adversary-in-the-Middle Proxy',
    category: 'MFA / Origin Binding',
    truth: 'compromised',
    actors: {
      left: { title: 'Victim + Auth App', sub: 'visits login-corp.evil' },
      mid: { title: 'Evilginx AiTM Proxy', sub: 'valid TLS for login-corp.evil' },
      right: { title: 'Real IdP', sub: 'https://login.corp.com' },
    },
    artifacts: [
      { label: 'Browser URL bar', value: 'https://login-corp.evil', tone: 'danger' },
      { label: 'TOTP input (RFC 6238)', value: '482910 (30s HMAC(K, T))' },
      { label: 'TOTP origin binding', value: 'NONE (symmetric 6-digit)', tone: 'warn' },
      { label: 'Captured by proxy', value: 'pwd + TOTP + Set-Cookie', tone: 'danger' },
    ],
    checks: [
      { stepMin: 2, rule: 'Password matches salted Argon2id hash', status: 'pass' },
      { stepMin: 2, rule: 'TOTP 482910 == HMAC(K, floor(now/30))', status: 'pass' },
      { stepMin: 2, rule: 'Verify TLS domain seen by user browser', status: 'fail' },
    ],
    messages: [
      {
        stepMin: 0,
        from: 'left',
        to: 'mid',
        y: 92,
        label: '1. User submits password + TOTP 482910 to .evil',
        tone: 'warn',
      },
      {
        stepMin: 1,
        from: 'mid',
        to: 'right',
        y: 130,
        label: '2. Evilginx relays credentials in real time (<1s)',
        tone: 'danger',
      },
      {
        stepMin: 2,
        from: 'right',
        to: 'mid',
        y: 168,
        label: '3. 200 OK Set-Cookie: session=live_admin_tok',
        tone: 'danger',
        dashed: true,
      },
      {
        stepMin: 3,
        from: 'mid',
        to: 'left',
        y: 206,
        label: '4. Proxy forwards page; attacker keeps live cookie!',
        tone: 'danger',
        dashed: true,
      },
    ],
    stepSummaries: [
      'A user clicks a phishing link to https://login-corp.evil, which holds a valid TLS cert for the lookalike domain and reverse-proxies login.corp.com. Predict if 6-digit TOTP stops it.',
      'The user types their password and current 6-digit TOTP code into the Evilginx proxy. Because the code is a domain-agnostic 6-digit number, the user sees nothing cryptographically wrong.',
      'Evilginx immediately replays the password and TOTP over its own TLS connection to login.corp.com within the 30-second window. The real Identity Provider validates both!',
      'Account compromised! The real IdP returns a live authenticated session cookie to the proxy. TOTP proves possession of the seed K, NOT that the user is talking to login.corp.com.',
    ],
    invariant: 'Shared-secret OTPs (SMS, TOTP) have zero cryptographic channel/origin binding and fall to real-time AiTM reverse proxies.',
  },
  'webauthn-bind': {
    id: 'webauthn-bind',
    shortLabel: '4. WebAuthn rpId Bind',
    title: 'FIDO2 / WebAuthn Asymmetric Origin Binding vs. Evilginx',
    category: 'MFA / Origin Binding',
    truth: 'blocked',
    actors: {
      left: { title: 'Browser + Passkey', sub: 'browser origin: login-corp.evil' },
      mid: { title: 'Evilginx AiTM Proxy', sub: 'relays challenge from corp.com' },
      right: { title: 'Real RP Server', sub: 'expects rpId = corp.com' },
    },
    artifacts: [
      { label: 'Challenge from RP', value: 'c = rand_32B (relayed)' },
      { label: 'Browser clientDataJSON', value: 'origin: "https://login-corp.evil"', tone: 'ok' },
      { label: 'Authenticator rpIdHash', value: 'SHA256("login-corp.evil")', tone: 'ok' },
      { label: 'RP expected rpIdHash', value: 'SHA256("corp.com") — MISMATCH!', tone: 'danger' },
    ],
    checks: [
      { stepMin: 2, rule: 'Browser refuses rpId="corp.com" on .evil', status: 'pass' },
      { stepMin: 2, rule: 'If proxy rewrites rpId -> no matching key!', status: 'pass' },
      { stepMin: 3, rule: 'Even forged payload: rpIdHash/origin mismatch', status: 'pass' },
    ],
    messages: [
      {
        stepMin: 0,
        from: 'right',
        to: 'mid',
        y: 92,
        label: '1. RP sends challenge c + rpId: "corp.com"',
        tone: 'accent',
      },
      {
        stepMin: 1,
        from: 'mid',
        to: 'left',
        y: 130,
        label: '2. Evilginx forwards challenge on login-corp.evil',
        tone: 'warn',
      },
      {
        stepMin: 2,
        from: 'left',
        to: 'mid',
        y: 168,
        label: '3. Browser blocks rpId="corp.com" (untrusted origin!)',
        tone: 'ok',
        dashed: true,
      },
      {
        stepMin: 3,
        from: 'mid',
        to: 'right',
        y: 206,
        label: '4. No valid corp.com signature ever generated!',
        tone: 'ok',
        dashed: true,
      },
    ],
    stepSummaries: [
      'The same Evilginx proxy intercepts https://login-corp.evil and attempts to relay a WebAuthn authentication challenge from corp.com. Predict whether the passkey signs it.',
      'The proxy serves the page under https://login-corp.evil and invokes navigator.credentials.get({ rpId: "corp.com", challenge: c }).',
      'The browser enforces the WebAuthn origin rule: "corp.com" is NOT a suffix of "login-corp.evil" -> SecurityError! Even if Evilginx rewrites rpId to "login-corp.evil", no credential exists for that rpId (and any signature would bind origin="https://login-corp.evil").',
      'Phishing defeated by construction! The browser is a trusted local deputy that binds the authentic TLS origin into signed clientDataJSON and scopes keys by rpId.',
    ],
    invariant: 'WebAuthn binds the cryptographic signature to the browser-verified TLS origin and rpIdHash, defeating AiTM reverse proxies.',
  },
};

const STEP_LABELS = [
  '1. Setup & Predict',
  '2. Channel Intercept',
  '3. Verifier Check',
  '4. Verdict & Invariant',
] as const;

export function OAuthPkceAndWebAuthnLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('oauth-no-pkce');
  const [step, setStep] = useState<number>(0); // Initialize strictly at Step 0 for POE
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.auth-lab-anim',
        { opacity: 0.45, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const actorX: Record<'left' | 'mid' | 'right', number> = {
    left: 135,
    mid: 410,
    right: 685,
  };

  const toneColor = (tone: ProtocolMessage['tone']) => {
    if (tone === 'ok') return 'var(--ok)';
    if (tone === 'danger') return 'var(--danger)';
    if (tone === 'warn') return 'var(--warn)';
    return 'var(--accent)';
  };

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'blocked'
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Protocol Defense Simulator: PKCE S256 & WebAuthn Origin Binding"
      badge="POE Lab · Step 0"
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
        {/* Preset Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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
          <span className="status-pill">{preset.category}</span>
        </div>

        {/* Step Pills & POE Prediction Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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
              style={{ fontSize: '0.73rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
            >
              <HelpCircle size={13} /> Predict Outcome:
            </span>
            <button
              type="button"
              className={`step-btn ${prediction === 'compromised' ? 'active' : ''}`}
              onClick={() => setPrediction('compromised')}
            >
              Attacker Wins
            </button>
            <button
              type="button"
              className={`step-btn ${prediction === 'blocked' ? 'active' : ''}`}
              onClick={() => setPrediction('blocked')}
            >
              Defense Blocks
            </button>
          </div>
        </div>

        {/* Interactive Sequence SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', fontSize: '0.79rem' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              Step {step + 1} of {STEP_LABELS.length}
            </span>
          </div>

          <svg
            viewBox="0 0 820 236"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive protocol trace for ${preset.title}`}
          >
            <defs>
              <marker id="lab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="lab-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="lab-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* Lifelines */}
            {(['left', 'mid', 'right'] as const).map((col) => (
              <line
                key={`line-${col}`}
                x1={actorX[col]}
                y1={56}
                x2={actorX[col]}
                y2={224}
                stroke="var(--border-strong)"
                strokeDasharray="4 4"
                strokeWidth="1.2"
              />
            ))}

            {/* Actor Headers */}
            <rect x="25" y="10" width="220" height="46" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="135" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              {preset.actors.left.title}
            </text>
            <text x="135" y="45" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {preset.actors.left.sub}
            </text>

            <rect x="300" y="10" width="220" height="46" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
            <text x="410" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
              {preset.actors.mid.title}
            </text>
            <text x="410" y="45" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {preset.actors.mid.sub}
            </text>

            <rect x="575" y="10" width="220" height="46" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
            <text x="685" y="29" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
              {preset.actors.right.title}
            </text>
            <text x="685" y="45" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {preset.actors.right.sub}
            </text>

            {/* Messages */}
            {preset.messages.map((msg, idx) => {
              const visible = step >= msg.stepMin;
              const isCurrent = step === msg.stepMin;
              const x1 = actorX[msg.from];
              const x2 = actorX[msg.to];
              const dir = x2 >= x1 ? 1 : -1;
              const startX = x1 + dir * 8;
              const endX = x2 - dir * 10;
              const midX = (startX + endX) / 2;
              const color = toneColor(msg.tone);
              const markerId = `url(#lab-arr-${msg.tone})`;

              return (
                <g
                  key={`${msg.label}-${idx}`}
                  className={isCurrent ? 'auth-lab-anim' : undefined}
                  opacity={visible ? (isCurrent ? 1 : 0.72) : 0.14}
                >
                  <line
                    x1={startX}
                    y1={msg.y}
                    x2={endX}
                    y2={msg.y}
                    stroke={color}
                    strokeWidth={isCurrent ? 2.4 : 1.7}
                    strokeDasharray={msg.dashed ? '5 3' : undefined}
                    markerEnd={markerId}
                  />
                  <rect
                    x={midX - 185}
                    y={msg.y - 21}
                    width="370"
                    height="17"
                    rx="4"
                    fill="var(--bg-elevated)"
                    stroke={isCurrent ? color : 'var(--border)'}
                    strokeWidth={isCurrent ? 1.2 : 0.8}
                  />
                  <text
                    x={midX}
                    y={msg.y - 9}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight={isCurrent ? '700' : '500'}
                    fontFamily="var(--font-mono)"
                    fill={isCurrent ? color : 'var(--text)'}
                  >
                    {msg.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Cryptographic Artifacts & Verifier Checks */}
        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="panel-box-title">Wire Artifacts &amp; Secret Custody</div>
            <div className="kv-list">
              {preset.artifacts.map((art) => (
                <div key={art.label} className="kv-row">
                  <span className="mono" style={{ color: 'var(--text-muted)' }}>
                    {art.label}
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 600,
                      color:
                        art.tone === 'ok'
                          ? 'var(--ok)'
                          : art.tone === 'danger'
                          ? 'var(--danger)'
                          : art.tone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--text)',
                    }}
                  >
                    {art.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Server / Browser Verification Gates</div>
            <div className="kv-list">
              {preset.checks.map((chk) => {
                const active = step >= chk.stepMin;
                const badge = !active
                  ? 'PENDING'
                  : chk.status === 'pass'
                  ? 'PASS'
                  : 'FAIL';
                const color = !active
                  ? 'var(--text-faint)'
                  : chk.status === 'pass'
                  ? 'var(--ok)'
                  : 'var(--danger)';
                return (
                  <div key={chk.rule} className="kv-row" style={{ alignItems: 'center' }}>
                    <span style={{ color: active ? 'var(--text-secondary)' : 'var(--text-faint)' }}>
                      {chk.rule}
                    </span>
                    <span className="mono" style={{ fontWeight: 700, fontSize: '0.74rem', color }}>
                      {badge}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* POE Step Banner & Verdict */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict ? (
                preset.truth === 'blocked' ? (
                  <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <ShieldAlert size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                )
              ) : (
                <Lock size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.3rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <AlertTriangle size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                  <strong>Invariant:</strong> {preset.invariant}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${prediction === 'blocked' ? 'Defense Blocks' : 'Attacker Wins'}) differed`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
