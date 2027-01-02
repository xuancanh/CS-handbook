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
          id: 'identity-auth-onramp-alice',
          title: 'Start Here: Alice’s Bank Login & Three Ways It Breaks',
          subtitle: 'A plain-English map of passwords, phished 6-digit codes, and origin-bound passkeys',
          tag: 'On-Ramp · Plain-English Primer',
          fragments: 1,
          takeaway:
            'Proving identity online fails whenever a secret can be replayed across sites or typed into a lookalike site—only origin-bound passkeys tie the proof to the real domain.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">Motivating Problem: Alice Signs In to Her Bank</div>
                  <p style={{ margin: '0 0 0.55rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Alice opens <code>https://bank.example</code> and wants the bank to be sure it is really her.
                    Watch what happens under three progressively stronger login methods:
                  </p>
                  <div className="lab-grid-3">
                    <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--danger)', marginBottom: '0.25rem' }}>
                        1. Password Only
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                        Alice reuses <code>Sunflower99!</code> from a breached pizza app. Attackers try that exact
                        pair at the bank and walk straight in—no password cracking needed.
                      </p>
                    </div>
                    <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--warn)', marginBottom: '0.25rem' }}>
                        2. Password + 6-Digit Code
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                        Alice clicks a fake link to <code>bank-login.evil</code>. A live relay server forwards her
                        password and 6-digit code <code>482910</code> to the real bank in under a second and steals her
                        logged-in session cookie.
                      </p>
                    </div>
                    <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ok)', marginBottom: '0.25rem' }}>
                        3. Origin-Bound Passkey
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                        Alice’s device stores a unique secret signing key for <code>bank.example</code>. On{' '}
                        <code>bank-login.evil</code>, her browser sees the wrong website domain and refuses to sign
                        anything valid for the bank.
                      </p>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Quick Vocabulary Primer (Zero External Lookup)</div>
                  <div className="lab-grid-2" style={{ gap: '0.55rem 1.1rem', fontSize: '0.8rem', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ margin: '0 0 0.3rem' }}>
                        <strong>MFA (Multi-Factor Authentication):</strong> requiring two or more independent proofs
                        (e.g., something you know + something you hold).
                      </p>
                      <p style={{ margin: '0 0 0.3rem' }}>
                        <strong>OTP (One-Time Password):</strong> a temporary single-use code, sent by text or generated
                        by an app.
                      </p>
                      <p style={{ margin: '0 0 0.3rem' }}>
                        <strong>TOTP (Time-Based OTP):</strong> a 6-digit code refreshed every 30 seconds using a
                        shared secret key and the current clock.
                      </p>
                      <p style={{ margin: 0 }}>
                        <strong>HMAC (Hash-based Message Authentication Code):</strong> a keyed hash that combines a
                        shared secret key with a message (here, the 30-second time step) to produce a short tag or code.
                      </p>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ margin: '0 0 0.3rem' }}>
                        <strong>AiTM (Adversary-in-the-Middle):</strong> a live attacker server sitting between a user
                        and the real website, silently forwarding traffic both ways.
                      </p>
                      <p style={{ margin: '0 0 0.3rem' }}>
                        <strong>FIDO2 / WebAuthn:</strong> <em>Fast Identity Online 2</em> and its browser API (
                        <em>Web Authentication</em>) that power passkeys and hardware security keys.
                      </p>
                      <p style={{ margin: '0 0 0.3rem' }}>
                        <strong>RP (Relying Party) &amp; IdP (Identity Provider):</strong> the RP is the app checking
                        your login; the IdP is the central login server (e.g., corporate SSO) that vouches for you.
                      </p>
                      <p style={{ margin: 0 }}>
                        <strong>TLS (Transport Layer Security):</strong> the encryption layer behind{' '}
                        <code>https://</code> that protects bytes in transit to whichever domain name is in the URL bar.
                      </p>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before we look at any cryptographic equations or protocol diagrams, pause on the story in the top panel.
                Read the three cards from left to right and notice a surprising pattern: security gets stronger only
                when we stop asking the human to behave perfectly. Card 1 fails because humans reuse passwords across
                websites. Card 2 fails because even a careful human can click a convincing lookalike link, and a live
                relay server can forward both the password and the 6-digit code in milliseconds.
              </p>
              <p>
                Card 3 flips the responsibility: Alice’s browser automatically checks the exact domain name inside the
                encrypted connection and refuses to let her passkey sign a login challenge for the wrong site. Use the
                vocabulary primer below whenever an acronym appears later in the chapter—later topics expand from human
                logins (Section 2.1) to delegated app logins (OAuth 2.1 &amp; OpenID Connect in Section 2.2) and
                finally to signed tokens and service-to-service identity (Section 2.3).
              </p>
            </>
          ),
        },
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
                      billions of guesses per second. Defended by per-user 128-bit <strong>salts</strong> (unique random
                      bytes mixed in before hashing so identical passwords yield different hashes) and{' '}
                      <strong>memory-hard Argon2id</strong> (RFC 9106—requiring lots of RAM per guess to slow down GPUs).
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
                Look at the two side-by-side panels and separate the two different places an attacker can run. In Threat
                1 (left), the attacker already stole a copy of your database and is guessing passwords offline on their
                own hardware. Adding a unique random 128-bit salt blocks precomputed lookup tables, and running Argon2id
                with tens of megabytes of RAM makes every guess slow and expensive on a GPU rig.
              </p>
              <p>
                Now look at Threat 2 (right) and ask what breaks if you rely on Argon2id alone. In credential stuffing,
                the attacker never tries to invert your hash! They simply download leaked email-and-plaintext-password
                pairs from an unrelated breach and submit them through your normal login form across many Internet
                Protocol (IP) addresses to dodge simple rate limits. That is why the NIST guidance recommends banning
                known-breached passwords and pairing passwords with phishing-resistant MFA—because any shared secret
                reused across sites turns the weakest site on the internet into an entry point for yours.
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
                      sublabel: 'Short Message Service: SIM swap + SS7 telecom hijack + AiTM',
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
                      sublabel: 'RFC 6238 6-digit HMAC code safe offline; falls to AiTM proxy',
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
                  footnote="Relative qualitative exposure index across real-world attack classes: telecom hijacking, prompt fatigue, and reverse-proxy phishing. SIM = Subscriber Identity Module; SS7 = Signaling System No. 7 (legacy carrier routing protocol)."
                />
              </Fragment>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Telecom &amp; Fatigue Attacks</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>SIM swapping</strong> bribes or social-engineers a mobile carrier to move a phone number
                      onto the attacker’s Subscriber Identity Module (SIM) card, diverting SMS codes (and legacy{' '}
                      <strong>SS7</strong> telecom routing can intercept texts without touching the SIM).{' '}
                      <strong>Push bombing</strong> floods a phone with approve prompts until exhaustion—slowed by
                      number matching, but still not origin-bound.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Symmetric TOTP Blind Spot</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      TOTP computes <code>Truncate(HMAC-SHA1(K, &lfloor;t/30&rfloor;))</code> using a shared secret seed{' '}
                      <code>K</code> and the current 30-second clock slice <code>&lfloor;t/30&rfloor;</code>. Because
                      the output is a bare 6-digit integer with no server domain or Transport Layer Security (TLS)
                      binding, typing it into a fake proxy hands the attacker a live factor.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the horizontal risk chart from top to bottom: shorter bars represent stronger defenses against
                real-world attacks. Notice why SMS drops only modestly below a bare password (78 vs. 95): it adds a
                phone factor, yet mobile carriers and legacy SS7 telecom networks were never designed as high-assurance
                security boundaries. Push MFA (60) removes the telecom network, but an attacker with a stolen password
                can spam approval popups at 2 AM until a sleepy employee taps Approve.
              </p>
              <p>
                TOTP (45) improves things further because the secret seed <code>K</code> never crosses the cellular
                network. Look closely at the formula in the bottom-right panel, though: HMAC takes only{' '}
                <code>K</code> and the 30-second time step <code>⌊t/30⌋</code>. There is no field for the website’s
                domain name! If a user types that valid 6-digit code into a lookalike reverse proxy, the proxy gets a
                perfectly valid token. Only the bottom bar—FIDO2 / WebAuthn passkeys (8)—binds the cryptographic proof
                to the exact browser domain.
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
                Walk through Panel A (left) from left to right. The user’s browser connects to{' '}
                <code>login-corp.evil</code> over valid HTTPS because the attacker simply requested a free TLS
                certificate for that lookalike domain. When the user types their password and 6-digit TOTP code{' '}
                <code>482910</code>, Evilginx forwards both straight to the real Identity Provider (<code>login.corp.com</code>)
                in under half a second. Because TOTP has no domain field, the real IdP happily replies with a live
                session cookie—and the proxy keeps it!
              </p>
              <p>
                Now read Panel B (right) from right to left. The real Relying Party (<code>corp.com</code>) sends a
                challenge through the proxy to the browser. This time the browser acts as a trusted local deputy—part of
                your <em>Trusted Computing Base (TCB)</em>, the small core of software responsible for enforcing security.
                If the proxy keeps <code>rpId=&quot;corp.com&quot;</code>, the browser notices the address bar says{' '}
                <code>login-corp.evil</code> and aborts with a <code>SecurityError</code>. If the proxy rewrites{' '}
                <code>rpId</code> to <code>login-corp.evil</code>, no matching passkey exists—and any signature would
                explicitly stamp the evil origin inside <code>clientDataJSON</code>, which the real server immediately
                rejects.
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
                        'RP generates a fresh >=16-byte random challenge and specifies rpId ("corp.com") plus preferred COSE (CBOR Object Signing and Encryption—compact binary key format) algorithms: -7 ES256 (ECDSA P-256) and -8 EdDSA (Edwards-curve Digital Signature Algorithm, e.g., Ed25519).',
                    },
                    {
                      from: 'ua',
                      to: 'auth',
                      label: 'REG 2: clientDataHash + rpIdHash + create()',
                      detail:
                        'Browser verifies window.location origin matches rpId, constructs clientDataJSON, and sends SHA-256(clientDataJSON) over CTAP2 (Client to Authenticator Protocol 2, the USB/NFC/BLE/OS channel to the passkey).',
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
                Trace this sequence diagram in two separate halves. Steps <code>REG 1–4</code> happen once when the
                user enrolls a passkey: the Relying Party sends a random challenge and its <code>rp.id</code>, the
                browser verifies the page origin matches and builds <code>clientDataJSON</code>, and the authenticator
                creates a brand-new asymmetric keypair inside its secure storage. Notice that only the <em>public</em>{' '}
                key <code>pk_RP</code> ever travels back to the server—the private key <code>sk_RP</code> stays on the
                user’s device.
              </p>
              <p>
                Steps <code>AUTH 1–3</code> happen on every future login. Each check protects against a distinct failure
                if you accidentally skip it: skipping the fresh <code>challenge_2</code> check lets an eavesdropper replay
                an old recorded signature; skipping <code>clientDataJSON.origin</code> or <code>rpIdHash</code> breaks
                phishing resistance across domains; and skipping <code>signCount</code> weakens cloning detection on
                non-synced hardware keys. Because every site gets an unrelated keypair, even a total database breach at
                another site reveals nothing usable at <code>corp.com</code>.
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
                      hardwareEffect: 'Unlocks sealed key inside Secure Enclave / TPM (Trusted Platform Module chip).',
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
                        'Attested Credential Data included: 1 during registration (contains AAGUID device model ID, credentialId, and COSE binary public key); 0 during normal login.',
                    },
                    {
                      id: 'ed',
                      bits: '7',
                      name: 'ED',
                      value: '0/1',
                      tone: 'warn',
                      description: 'Extension Data included: 1 when CBOR (Concise Binary Object Representation, compact JSON-like binary) extension outputs follow the credential data.',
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
                      note: 'The authenticator signs the concatenation of authenticatorData (starting with 32-byte rpIdHash) and SHA-256(clientDataJSON).',
                    },
                    {
                      label: 'Case 1: Proxy Passes rpId = "corp.com"',
                      tex: '\\text{origin}(\\text{TLS}) = \\text{login-corp.evil} \\;\\not\\vdash\\; \\text{rpId} = \\text{corp.com}',
                      note: 'The browser enforces the W3C Effective Domain rule and immediately aborts with SecurityError before contacting the key.',
                    },
                    {
                      label: 'Case 2: Proxy Rewrites rpId = "login-corp.evil"',
                      tex: '\\text{SHA256}(\\text{login-corp.evil}) \\neq \\text{rpIdHash}_{\\text{expected}} \\;\\land\\; \\text{origin} \\neq \\text{https://corp.com}',
                      note: 'SHA256("corp.com") starts with 77fd5085b1c9e182... while SHA256("login-corp.evil") starts with 97c9f8d0af07bec1... — no matching key exists, and corp.com rejects both rpIdHash and origin.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through the 8 bits of the <code>flags</code> byte right after the 32-byte <code>rpIdHash</code>.
                Begin with bit 0 (<code>UP</code>, User Presence) and bit 2 (<code>UV</code>, User Verification).{' '}
                <code>UP = 1</code> only proves someone touched the device—so a thief who steals an unlocked laptop or
                unattended USB key could satisfy <code>UP</code> alone. Enforcing <code>UV = 1</code> ensures the device
                locally verified a biometric or PIN inside the Secure Enclave or Trusted Platform Module (TPM) chip.
                Skipping the <code>UV</code> check on a passwordless &ldquo;passkey-only&rdquo; login accidentally
                downgrades multi-factor security to single-factor possession!
              </p>
              <p>
                Next, step through the derivation below to see why Evilginx is mathematically boxed in. The signed
                message combines <code>authData</code> (whose first 32 bytes are <code>rpIdHash</code>) with{' '}
                <code>SHA256(clientDataJSON)</code> (containing the exact origin URL). Compare the two real hash
                prefixes in Step 3: <code>77fd5085b1c9e182...</code> vs. <code>97c9f8d0af07bec1...</code>. Because one
                flipped character completely scrambles SHA-256, there is no way to massage a signature from a lookalike
                domain into a valid assertion for <code>corp.com</code>.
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
                      Private key is generated inside a tamper-resistant Secure Element or Trusted Platform Module (TPM)
                      chip and <strong>never leaves silicon</strong>. During registration, the RP can inspect the{' '}
                      <strong>Authenticator Attestation Globally Unique Identifier (AAGUID)</strong> and X.509 digital
                      certificate attestation signature to verify approved hardware models—at the cost of lockout if a
                      user loses their sole key.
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
                Compare the two columns as a deliberate engineering trade-off rather than &ldquo;good vs. bad.&rdquo;
                On the left, a device-bound hardware key (like a YubiKey or laptop TPM chip) refuses to export the
                private key under any circumstance. Its AAGUID and X.509 manufacturer certificate let an enterprise
                confirm at enrollment that the employee registered an approved physical key—ideal for SSH bastions and
                production cloud consoles, though you should always register a backup key so a lost dongle does not lock
                someone out.
              </p>
              <p>
                On the right, synced passkeys trade non-exportability for usability: they remain completely immune to
                Evilginx phishing because the browser still enforces origin binding, while encrypted cloud backup stops
                phone loss from becoming account loss. Watch out for one subtle server-side bug: synced passkeys cannot
                keep a strictly incrementing hardware <code>signCount</code> across multiple devices at once, so they
                often report <code>signCount = 0</code>. Check the <code>BS</code> (Backup State) flag before treating
                a zero counter as a cloned-key alarm, or you will falsely lock out legitimate users.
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
                Pause and rule out each distractor by tracing who actually sees what. Option A is impossible because a
                USB or built-in authenticator has no network stack and never sees IP addresses—it only talks CTAP2 to
                the local browser. Option B confuses <em>encryption on the wire</em> with <em>identity of the peer</em>:
                because Evilginx holds a real TLS certificate for <code>auth-corp-sso.com</code>, TLS decrypts cleanly
                at the proxy, so the attacker reads every byte of the challenge.
              </p>
              <p>
                Option D mixes up WebAuthn with TOTP—WebAuthn uses asymmetric public/private keypairs, not a rotating
                shared HMAC seed. That leaves Option C: the browser enforces the domain rule locally before calling the
                key, and writes the true origin into the signed <code>clientDataJSON</code> while the authenticator
                binds the credential to <code>rpIdHash</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
