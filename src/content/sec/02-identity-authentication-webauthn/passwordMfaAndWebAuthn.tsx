import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function WebAuthnOriginBindSvg() {
  return (
    <svg
      viewBox="0 0 840 318"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing Evilginx Adversary-in-the-Middle reverse proxy stealing TOTP codes versus FIDO2 WebAuthn failing safely because the browser binds clientDataJSON origin and rpIdHash to login-corp.evil"
    >
      <defs>
        <marker id="wa-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="wa-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="wa-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: TOTP vs Evilginx AiTM */}
      <rect x="14" y="10" width="398" height="298" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="12.2" fontWeight="700" fill="var(--danger)">
        A. TOTP Under Evilginx AiTM Proxy (Compromised)
      </text>
      <text x="30" y="51" fontSize="10" fill="var(--text-muted)">
        6-digit HMAC(K, T) proves possession of K, NOT server identity
      </text>

      {/* Victim Browser */}
      <rect x="30" y="70" width="112" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="86" y="92" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        User Browser
      </text>
      <text x="86" y="108" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        login-corp.evil
      </text>
      <text x="86" y="121" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        (valid TLS cert)
      </text>

      {/* Evilginx Proxy */}
      <rect x="162" y="70" width="106" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="215" y="92" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Evilginx Proxy
      </text>
      <text x="215" y="108" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        relays live HTTP
      </text>
      <text x="215" y="121" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        steals session!
      </text>

      {/* Real IdP */}
      <rect x="288" y="70" width="108" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="342" y="92" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Real IdP
      </text>
      <text x="342" y="108" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        login.corp.com
      </text>
      <text x="342" y="121" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        verifies 482910
      </text>

      <line x1="142" y1="88" x2="159" y2="88" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#wa-arr-danger)" />
      <line x1="268" y1="88" x2="285" y2="88" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#wa-arr-danger)" />
      <line x1="288" y1="112" x2="271" y2="112" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#wa-arr-danger)" />

      <rect x="30" y="148" width="366" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="44" y="169" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Why Verification Succeeds for the Attacker:
      </text>
      <text x="44" y="188" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Proxy forwards pwd + TOTP(482910) in &lt; 500 ms
      </text>
      <text x="44" y="206" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. TOTP has ZERO origin or TLS channel field
      </text>
      <text x="44" y="224" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        3. Real IdP returns Set-Cookie to Evilginx!
      </text>

      <rect x="30" y="252" width="366" height="42" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="213" y="270" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Result: Attacker holds valid authenticated session cookie
      </text>
      <text x="213" y="285" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Bypass works regardless of password strength or 6-digit rotation
      </text>

      {/* Right Panel: WebAuthn / FIDO2 */}
      <rect x="428" y="10" width="398" height="298" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="444" y="34" fontSize="12.2" fontWeight="700" fill="var(--ok)">
        B. FIDO2 / WebAuthn Origin Binding (Blocked)
      </text>
      <text x="444" y="51" fontSize="10" fill="var(--text-muted)">
        Browser injects verified TLS origin into signed clientDataJSON
      </text>

      {/* Browser + Passkey */}
      <rect x="444" y="70" width="124" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="506" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Browser + Token
      </text>
      <text x="506" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        origin: .evil
      </text>
      <text x="506" y="120" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        trusted local deputy
      </text>

      {/* Evilginx Proxy */}
      <rect x="584" y="70" width="104" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="636" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Evilginx Proxy
      </text>
      <text x="636" y="108" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        relays challenge
      </text>
      <text x="636" y="121" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        trapped by origin
      </text>

      {/* Real RP */}
      <rect x="704" y="70" width="106" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="757" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Real RP Server
      </text>
      <text x="757" y="108" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        rpId: corp.com
      </text>
      <text x="757" y="121" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        checks origin
      </text>

      <line x1="704" y1="88" x2="691" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#wa-arr-accent)" />
      <line x1="584" y1="88" x2="571" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#wa-arr-accent)" />
      <line x1="568" y1="112" x2="581" y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#wa-arr-ok)" />

      <rect x="444" y="148" width="366" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="458" y="169" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Two Inescapable Cryptographic Traps:
      </text>
      <text x="458" y="188" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Keep rpId="corp.com" -&gt; Browser throws SecurityError!
      </text>
      <text x="458" y="206" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Rewrite rpId="login-corp.evil" -&gt; No key registered!
      </text>
      <text x="458" y="224" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Signature covers SHA256(authData || SHA256(clientDataJSON))
      </text>

      <rect x="444" y="252" width="366" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="627" y="270" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Result: Zero valid assertions can ever reach login.corp.com
      </text>
      <text x="627" y="285" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Authenticator scopes credentials by rpId; browser signs exact TLS origin
      </text>
    </svg>
  );
}

export const passwordMfaAndWebAuthnTopic: Topic = {
  id: 'password-mfa-webauthn',
  number: '2.1',
  title: 'Passwords, MFA Taxonomy & WebAuthn / Passkeys',
  summary:
    'Why password reuse and symmetric One-Time Passwords collapse against credential stuffing and Adversary-in-the-Middle proxies, and how FIDO2 / WebAuthn binds asymmetric signatures to verified browser origins.',
  status: 'ready',
  sections: [
    {
      id: 'passwords-and-mfa-failures',
      number: '2.1.1',
      title: 'Password Threat Models & MFA Failure Taxonomy',
      depth: 'concept',
      summary:
        'Separate offline cracking (defeated by Argon2id) from credential stuffing and real-time Adversary-in-the-Middle phishing against SMS, TOTP, and push prompts.',
      terms: [
        'Credential Stuffing',
        'Multi-Factor Authentication (MFA)',
        'SIM Swapping',
        'Time-Based One-Time Password (TOTP)',
        'Adversary-in-the-Middle (AiTM)',
      ],
      slides: [
        {
          id: 'passwords-stuffing-vs-cracking',
          title: 'Why Strong Hashing Still Loses to Credential Stuffing',
          subtitle: 'Offline brute-force defense (Argon2id) cannot fix cross-site password reuse',
          tag: 'Concept · Password Authentication',
          fragments: 2,
          takeaway:
            'Memory-hard salted hashing protects a leaked database offline, but credential stuffing exploits users reusing one password across sites.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Threat 1: Offline Database Cracking</div>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      An attacker steals your <code>users</code> table and runs Graphics Processing Unit (GPU) rigs at
                      billions of guesses per second. Defended by per-user 128-bit salts and memory-hard{' '}
                      <strong>Argon2id</strong> (RFC 9106).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Threat 2: Credential Stuffing</div>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      An attacker replays <code>(email, plaintext_password)</code> pairs leaked from another breached site
                      directly against your login Application Programming Interface (API)—bypassing Argon2id entirely.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="NIST SP 800-63B Guidance">
                  Modern National Institute of Standards and Technology (NIST) Special Publication 800-63B drops
                  arbitrary periodic password expiration and rigid symbol rules (which nudge predictable mutations like{' '}
                  <code>Spring2026!</code>). Instead, require length (&ge; 8–15 chars), check against known breached
                  password corpuses, and enforce rate limiting plus phishing-resistant Multi-Factor Authentication (MFA).
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant">
                  A password is a <strong>shared secret</strong>: every site you type it into becomes a trusted verifier
                  capable of impersonating you anywhere you reused it.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Engineers often confuse <em>offline hash resistance</em> with <em>online authentication security</em>.
                Argon2id with 64 MiB RAM makes offline cracking expensive, yet a single credential-stuffing botnet
                submits leaked plaintext pairs at normal login rates across distributed Internet Protocol (IP) addresses.
              </p>
            </>
          ),
          references: [
            {
              label: 'NIST SP 800-63B: Digital Identity Guidelines (Authentication & Lifecycle Management)',
              venue: 'NIST',
              year: 2017,
            },
          ],
        },
        {
          id: 'mfa-failure-taxonomy',
          title: 'MFA Taxonomy: Why SMS, TOTP & Push Bombing Fail',
          subtitle: 'Comparing possession factors across channel hijack, fatigue, and real-time Adversary-in-the-Middle (AiTM) proxies',
          tag: 'Mechanism · MFA Threat Matrix',
          fragments: 1,
          takeaway:
            'Every shared-secret One-Time Password (OTP) factor (SMS and TOTP) lacks cryptographic origin binding and collapses under real-time Adversary-in-the-Middle (AiTM) proxies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Attacker Effort & Failure Modes Across Authentication Factors (Lower Risk Score = Stronger)"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'Password Only',
                      sublabel: 'Credential stuffing + phishing',
                      value: 95,
                      displayValue: 'Broken (Reuse + Phish)',
                      tone: 'danger',
                    },
                    {
                      label: 'SMS One-Time Password (OTP)',
                      sublabel: 'Short Message Service: SIM swap + SS7 + AiTM',
                      value: 78,
                      displayValue: 'Weak (Telecom + AiTM)',
                      tone: 'danger',
                    },
                    {
                      label: 'Push MFA (Approve/Deny)',
                      sublabel: 'MFA fatigue / push bombing at 2 AM',
                      value: 60,
                      displayValue: 'Medium (Fatigue Social Eng.)',
                      tone: 'warn',
                    },
                    {
                      label: 'Time-Based One-Time Password (TOTP)',
                      sublabel: 'RFC 6238 6-digit seed safe offline; falls to AiTM proxy',
                      value: 45,
                      displayValue: 'Medium (Phishable by AiTM)',
                      tone: 'warn',
                    },
                    {
                      label: 'FIDO2 / WebAuthn Passkey',
                      sublabel: 'Fast Identity Online 2 / Web Authentication origin-bound signature',
                      value: 8,
                      displayValue: 'Phishing-Resistant ✓',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Relative qualitative exposure index across real-world attack classes: telecom hijacking, prompt fatigue, and reverse-proxy phishing."
                />
              </Fragment>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Telecom &amp; Fatigue Attacks</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>SIM swapping</strong> bribes or social-engineers a mobile carrier to port a phone number,
                      diverting SMS codes. <strong>Push bombing</strong> floods a user’s phone with approve prompts until
                      exhaustion—defeated partially by number matching, but still not origin-bound.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Symmetric TOTP Blind Spot</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      TOTP computes <code>Truncate(HMAC-SHA1(K, &lfloor;t/30&rfloor;))</code>. Because the output is a
                      bare 6-digit integer with no server domain or Transport Layer Security (TLS) binding, a user typed
                      into a proxy hands the attacker a live factor.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Real-world breaches (including major rideshare and cloud vendor compromises in 2022) relied on MFA push
                fatigue and helpdesk SIM-swap / Evilginx AiTM kits—not breaking AES or HMAC. Number-matching push
                prompts force the user to copy a 2-digit code shown on screen, stopping blind approval but still falling
                if an AiTM proxy displays the same prompt live.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 6238: TOTP: Time-Based One-Time Password Algorithm',
              authors: 'M’Raihi et al.',
              venue: 'IETF',
              year: 2011,
            },
          ],
        },
        {
          id: 'evilginx-aitm-vs-webauthn-diagram',
          title: 'Adversary-in-the-Middle (AiTM) Proxy vs. Origin Binding',
          subtitle: 'Why TLS alone does not save TOTP—and how the browser turns the tables for WebAuthn',
          tag: 'Mechanism · AiTM Defense',
          fragments: 1,
          takeaway:
            'TLS terminates at the proxy domain (login-corp.evil); TOTP ignores that domain, whereas WebAuthn signs it into clientDataJSON.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <WebAuthnOriginBindSvg />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Green Padlocks Never Stop AiTM">
                  An Evilginx reverse proxy acquires a genuine Let’s Encrypt TLS certificate for{' '}
                  <code>login-corp.evil</code>. The browser padlock is green and valid—so human visual inspection fails.
                  Only an authentication protocol that cryptographically verifies the exact browser origin blocks the
                  relay.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the architectural shift: TOTP relies on the <em>human</em> to verify the URL bar before typing 6
                digits. Fast Identity Online 2 (FIDO2) / WebAuthn delegates domain verification to the{' '}
                <em>browser’s Trusted Computing Base (TCB)</em>, which extracts the TLS origin directly and passes it to
                the authenticator.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fido2-webauthn-passkeys-internals',
      number: '2.1.2',
      title: 'FIDO2, WebAuthn Internals & Passkeys',
      depth: 'internals',
      summary:
        'Step through WebAuthn registration and assertion ceremonies, dissect authenticatorData flags, and evaluate synced passkeys versus hardware-bound security keys.',
      prerequisites: ['2.1.1'],
      terms: [
        'FIDO2',
        'WebAuthn',
        'Relying Party Identifier (rpId)',
        'clientDataJSON',
        'authenticatorData',
        'Passkeys',
        'Attestation',
      ],
      slides: [
        {
          id: 'webauthn-ceremony-sequence',
          title: 'WebAuthn Registration & Authentication Ceremonies',
          subtitle: 'Asymmetric per-site keypairs spoken over CTAP2 between browser and authenticator',
          tag: 'Internals · W3C WebAuthn',
          fragments: 1,
          takeaway:
            'Every Relying Party receives a unique public key; the authenticator signs SHA-256(authenticatorData || SHA-256(clientDataJSON)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="FIDO2 / WebAuthn Registration (create) & Authentication (get)"
                  actors={[
                    { id: 'rp', label: 'Relying Party (RP)', sublabel: 'https://corp.com' },
                    { id: 'ua', label: 'Browser (User Agent)', sublabel: 'Origin Enforcer' },
                    { id: 'auth', label: 'Authenticator', sublabel: 'CTAP2 / Secure Enclave' },
                  ]}
                  steps={[
                    {
                      from: 'rp',
                      to: 'ua',
                      label: 'REG 1: challenge + rp.id ("corp.com") + user.id',
                      detail:
                        'RP generates a fresh >=16-byte random challenge and specifies rpId ("corp.com") plus preferred COSE algorithms (-7 ES256, -8 EdDSA).',
                    },
                    {
                      from: 'ua',
                      to: 'auth',
                      label: 'REG 2: clientDataHash + rpIdHash + create()',
                      detail:
                        'Browser verifies window.location origin matches rpId, constructs clientDataJSON, and sends SHA-256(clientDataJSON) over Client to Authenticator Protocol 2 (CTAP2).',
                    },
                    {
                      from: 'auth',
                      to: 'ua',
                      label: 'REG 3: pk_RP + credentialId + attestationObj',
                      detail:
                        'After User Presence (UP) / User Verification (UV), authenticator mints a fresh keypair (sk_RP, pk_RP) scoped strictly to rpIdHash = SHA-256("corp.com").',
                      kind: 'return',
                    },
                    {
                      from: 'ua',
                      to: 'rp',
                      label: 'REG 4: Store (credentialId, pk_RP, signCount)',
                      detail:
                        'RP verifies challenge, clientDataJSON.origin === "https://corp.com", rpIdHash, and stores pk_RP—never receiving any private key.',
                      kind: 'return',
                    },
                    {
                      from: 'rp',
                      to: 'ua',
                      label: 'AUTH 1: fresh challenge_2 + allowCredentials',
                      detail:
                        'On subsequent login, RP sends a new unpredictable challenge_2 and optional list of allowed credentialIds.',
                    },
                    {
                      from: 'ua',
                      to: 'auth',
                      label: 'AUTH 2: getAssertion(rpIdHash, clientDataHash_2)',
                      detail:
                        'Browser refuses if page origin does not match rpId; otherwise authenticator looks up the key scoped to rpIdHash and prompts for biometric/PIN.',
                    },
                    {
                      from: 'auth',
                      to: 'rp',
                      label: 'AUTH 3: sig = Sign(sk_RP, authData || clientDataHash_2)',
                      detail:
                        'RP checks challenge_2, origin, rpIdHash, monotonic signCount (detects cloning), and verifies sig with stored pk_RP.',
                      kind: 'return',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="invariant">
                  Unlike passwords, private keys are <strong>site-scoped</strong>: even if <code>evil-site.com</code>{' '}
                  breaches its own database, its <code>pk</code> shares zero mathematical correlation with{' '}
                  <code>corp.com</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two-step verification prevents both replay and phishing: the fresh <code>challenge</code> blocks replay
                of old assertions, while <code>origin</code> inside <code>clientDataJSON</code> plus{' '}
                <code>rpIdHash</code> inside <code>authenticatorData</code> bind the signature to the exact TLS site.
              </p>
            </>
          ),
          references: [
            {
              label: 'W3C Web Authentication: An API for accessing Public Key Credentials Level 2',
              venue: 'W3C Recommendation',
              year: 2021,
            },
          ],
        },
        {
          id: 'authenticatordata-wire-layout',
          title: 'Inside authenticatorData: Flags, rpIdHash & signCount',
          subtitle: 'Every byte the Relying Party must parse before accepting an assertion',
          tag: 'Internals · Binary Structure',
          fragments: 1,
          takeaway:
            'Do not just check the signature: RP verifiers must enforce UP, UV (for passwordless), and rpIdHash equality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <BitField
                  title="WebAuthn authenticatorData Flags Byte (Byte 32 after 32-byte rpIdHash)"
                  wordWidthLabel="8-bit flags field (W3C WebAuthn / FIDO2)"
                  defaultSelectedId="uv"
                  segments={[
                    {
                      id: 'up',
                      bits: '0',
                      name: 'UP',
                      value: '1',
                      tone: 'ok',
                      description:
                        'User Presence: set to 1 only after a human physically touched a button or confirmed a prompt, blocking silent background assertions.',
                      hardwareEffect: 'Requires physical gesture / touch on security key.',
                    },
                    {
                      id: 'rfu1',
                      bits: '1',
                      name: 'RFU1',
                      value: '0',
                      tone: 'default',
                      description: 'Reserved for future use (must be ignored by Relying Parties).',
                    },
                    {
                      id: 'uv',
                      bits: '2',
                      name: 'UV',
                      value: '1',
                      tone: 'accent',
                      description:
                        'User Verification: authenticator cryptographically verified a local PIN or biometric (FaceID/TouchID/FIDO2 PIN), making the single assertion multi-factor (possession + biometric/PIN).',
                      hardwareEffect: 'Unlocks sealed key inside Secure Enclave / TPM.',
                    },
                    {
                      id: 'be',
                      bits: '3',
                      name: 'BE',
                      value: '1',
                      tone: 'teal',
                      description:
                        'Backup Eligibility: indicates the credential is a multi-device passkey eligible for encrypted cloud sync.',
                    },
                    {
                      id: 'bs',
                      bits: '4',
                      name: 'BS',
                      value: '1',
                      tone: 'teal',
                      description:
                        'Backup State: indicates the credential is currently backed up / synced (synced passkeys typically keep signCount = 0).',
                    },
                    {
                      id: 'rfu2',
                      bits: '5',
                      name: 'RFU2',
                      value: '0',
                      tone: 'default',
                      description: 'Reserved for future use.',
                    },
                    {
                      id: 'at',
                      bits: '6',
                      name: 'AT',
                      value: '0/1',
                      tone: 'purple',
                      description:
                        'Attested Credential Data included: 1 during registration (contains AAGUID, credentialId, and COSE public key); 0 during normal login.',
                    },
                    {
                      id: 'ed',
                      bits: '7',
                      name: 'ED',
                      value: '0/1',
                      tone: 'warn',
                      description: 'Extension Data included: 1 when CBOR extension outputs follow the credential data.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Derivation
                  title="Why Evilginx Cannot Forge or Relay a WebAuthn Signature"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Signed Message Transcript',
                      tex: '\\sigma = \\text{Sign}_{sk_{\\text{RP}}}\\!\\bigl(\\text{authData} \\parallel \\text{SHA256}(\\text{clientDataJSON})\\bigr)',
                      note: 'The authenticator signs the concatenation of authenticatorData (containing rpIdHash) and the SHA-256 digest of clientDataJSON.',
                    },
                    {
                      label: 'Case 1: Proxy Passes rpId = "corp.com"',
                      tex: '\\text{origin}(\\text{TLS}) = \\text{login-corp.evil} \\;\\not\\vdash\\; \\text{rpId} = \\text{corp.com}',
                      note: 'The browser enforces the W3C Effective Domain rule and immediately aborts with SecurityError before contacting the key.',
                    },
                    {
                      label: 'Case 2: Proxy Rewrites rpId = "login-corp.evil"',
                      tex: '\\text{SHA256}(\\text{login-corp.evil}) \\neq \\text{rpIdHash}_{\\text{expected}} \\;\\land\\; \\text{origin} \\neq \\text{https://corp.com}',
                      note: 'First, the user holds no credential registered to login-corp.evil; second, even a newly registered credential yields an origin and rpIdHash that corp.com rejects.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In production WebAuthn verifiers, a classic bug is accepting <code>UV = 0</code> when running a
                passwordless ("passkey-only") flow: if <code>UV</code> is not enforced, a stolen unlocked laptop or
                lost security key without PIN suffices for single-factor login! Always require <code>UV = 1</code> for
                single-step passkey login.
              </p>
            </>
          ),
        },
        {
          id: 'attestation-and-synced-passkeys',
          title: 'Hardware Attestation vs. Synced Passkeys',
          subtitle: 'Balancing anti-lockout consumer UX against enterprise hardware key enforcement',
          tag: 'SOTA · Enterprise vs. Consumer',
          fragments: 1,
          takeaway:
            'Enterprise admins use AAGUID attestation to enforce non-exportable hardware keys, while consumer passkeys trade strict hardware binding for end-to-end encrypted cloud sync.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Device-Bound Hardware Keys (YubiKey / TPM)</div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Private key is generated inside a tamper-resistant Secure Element and{' '}
                      <strong>never leaves silicon</strong>. During registration, the RP can inspect the{' '}
                      <strong>Authenticator Attestation Globally Unique Identifier (AAGUID)</strong> and X.509
                      attestation signature to verify approved hardware models—at the cost of lockout if a user loses
                      their sole key.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Synced Passkeys (iCloud Keychain / Google PM)</div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Private keys are backed up across devices using End-to-End Encrypted (E2EE) cloud keychains
                      protected by device lockscreen recovery secrets. Synced passkeys typically omit identifying
                      attestation (<code>none</code>) to prevent cross-site tracking and set <code>BE=1, BS=1</code>.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Threat Model Trade-off">
                  Synced passkeys eliminate device-loss lockouts and remain 100% phishing-resistant against Evilginx.
                  However, your cloud account (Apple ID / Google Account) becomes a recovery root—so high-assurance
                  production infrastructure access should pin enterprise AAGUIDs with <code>BE=0</code> (non-exportable
                  hardware keys).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Also remember that synced passkeys cannot maintain a strictly monotonic hardware <code>signCount</code>{' '}
                across multiple active phones/laptops simultaneously, which is why WebAuthn servers must check{' '}
                <code>BS</code> (Backup State) before treating <code>signCount === 0</code> as a key-cloning alert.
              </p>
            </>
          ),
        },
        {
          id: 'check-webauthn-aitm',
          title: 'Diagnostic Check: Why AiTM Proxies Fail Against WebAuthn',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1',
          takeaway:
            'The browser’s TLS-derived origin inside clientDataJSON and rpIdHash inside authenticatorData prevent cross-domain assertion replay.',
          visual: (
            <CheckQuestion
              scenario="An attacker deploys an Evilginx reverse proxy on https://auth-corp-sso.com with a valid Let’s Encrypt TLS certificate, proxying traffic live to https://sso.corp.com."
              prompt="An employee visits the phishing domain and attempts to sign in with their company FIDO2 hardware passkey. What stops the proxy from authenticating to sso.corp.com?"
              options={[
                {
                  id: 'a',
                  label: 'The hardware key detects Evilginx IP addresses and drops the USB packet',
                  detail: 'Authenticators maintain a network blocklist updated over CTAP2.',
                },
                {
                  id: 'b',
                  label: 'The valid TLS certificate prevents Evilginx from reading the challenge',
                  detail: 'Browser TLS encrypts the WebAuthn challenge so the proxy cannot forward it.',
                },
                {
                  id: 'c',
                  label: 'The browser binds the true TLS origin and rpIdHash into the signed payload',
                  detail: 'Passing sso.corp.com fails on auth-corp-sso.com; rewriting rpId yields an origin mismatch.',
                },
                {
                  id: 'd',
                  label: 'WebAuthn rotates the shared HMAC seed faster than the 30-second TOTP window',
                  detail: 'The proxy cannot forward the 6-digit token before the counter ticks.',
                },
              ]}
              correctId="c"
              explanation="Evilginx terminates TLS at auth-corp-sso.com, so it can read and relay challenges, and the authenticator itself has no network visibility. What stops the attack is the browser: it refuses to sign for rpId='sso.corp.com' on a different domain, and even if the proxy rewrites rpId, no corp.com key matches and clientDataJSON.origin would explicitly read 'https://auth-corp-sso.com'."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option B is a classic misconception: Evilginx <em>does</em> hold a valid TLS certificate for{' '}
                <code>auth-corp-sso.com</code>, so TLS terminates cleanly at the proxy. Phishing resistance comes from{' '}
                <strong>origin binding</strong>, not TLS secrecy from the proxy.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
