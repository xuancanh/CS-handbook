import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { OAuthPkceAndWebAuthnLab } from './labs/OAuthPkceAndWebAuthnLab';

function OAuthPkceFlowSvg() {
  return (
    <svg
      viewBox="0 0 840 318"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="OAuth 2.1 and OpenID Connect flow separating untrusted browser front-channel redirects with S256 code_challenge, state, and nonce from authenticated back-channel code_verifier redemption"
    >
      <defs>
        <marker id="op-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="op-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="op-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top Front-Channel Zone */}
      <rect x="14" y="10" width="812" height="148" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        FRONT-CHANNEL (Browser Redirects — Exposed to History, Extensions &amp; Rogue URI Handlers)
      </text>

      {/* Client App */}
      <rect x="30" y="48" width="210" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="135" y="70" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Client / Relying Party
      </text>
      <text x="135" y="88" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        v = rand_256bit()
      </text>
      <text x="135" y="104" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        c = B64U(SHA256(v))
      </text>
      <text x="135" y="121" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        stores (v, state, nonce)
      </text>

      {/* Authorization Server Front */}
      <rect x="570" y="48" width="240" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="690" y="70" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Authorization Server (IdP)
      </text>
      <text x="690" y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        binds code -&gt; (c, S256)
      </text>
      <text x="690" y="104" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        binds code -&gt; redirect_uri
      </text>
      <text x="690" y="121" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        embeds nonce into id_token
      </text>

      {/* Front-channel arrows */}
      <line x1="240" y1="74" x2="564" y2="74" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#op-arr-accent)" />
      <rect x="266" y="54" width="276" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="404" y="66" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. /authorize?code_challenge=c&amp;S256&amp;state&amp;nonce
      </text>

      <line x1="570" y1="114" x2="246" y2="114" stroke="var(--warn)" strokeWidth="1.9" markerEnd="url(#op-arr-warn)" />
      <rect x="276" y="94" width="256" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="404" y="106" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        2. 302 callback?code=ac_19f&amp;state=...
      </text>

      {/* Bottom Back-Channel Zone */}
      <rect x="14" y="172" width="812" height="136" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="30" y="195" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        BACK-CHANNEL (Direct TLS POST /token — Proves Preimage code_verifier v Never Sent on Redirect)
      </text>

      <rect x="30" y="210" width="210" height="82" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="135" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Client Checks state
      </text>
      <text x="135" y="250" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. verify state == session
      </text>
      <text x="135" y="267" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. send (code, verifier v)
      </text>
      <text x="135" y="283" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. verify id_token.nonce
      </text>

      <rect x="570" y="210" width="240" height="82" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="690" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Token Endpoint Gate
      </text>
      <text x="690" y="250" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        B64U(SHA256(v)) == c ?
      </text>
      <text x="690" y="267" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        single-use code burn
      </text>
      <text x="690" y="283" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        issues access + id_token
      </text>

      <line x1="240" y1="238" x2="564" y2="238" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#op-arr-ok)" />
      <rect x="274" y="218" width="260" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="404" y="230" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. POST /token {'{'}code, code_verifier: v{'}'}
      </text>

      <line x1="570" y1="276" x2="246" y2="276" stroke="var(--ok)" strokeWidth="1.9" strokeDasharray="4 2" markerEnd="url(#op-arr-ok)" />
      <rect x="266" y="256" width="276" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="404" y="268" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        4. {'{'}access_token (API), id_token (OIDC){'}'}
      </text>
    </svg>
  );
}

export const oauthPkceAndOidcTopic: Topic = {
  id: 'oauth-pkce-and-oidc',
  number: '2.2',
  title: 'OAuth 2.1, PKCE (RFC 7636) & OpenID Connect',
  summary:
    'Separate delegated authorization from user authentication, understand why OAuth 2.1 retired the Implicit flow, and enforce PKCE S256, state, and nonce across front-channel and back-channel hops.',
  status: 'ready',
  sections: [
    {
      id: 'oauth-vs-oidc-and-pkce',
      number: '2.2.1',
      title: 'Authorization vs. Authentication, OAuth 2.1 & PKCE',
      depth: 'mechanism',
      summary:
        'Why an OAuth access token is never proof of login, how Implicit flow leaked tokens in URL fragments, and how PKCE S256 + state + nonce harden Authorization Code grants.',
      prerequisites: ['2.1.2'],
      terms: [
        'Open Authorization (OAuth 2.1)',
        'OpenID Connect (OIDC)',
        'Proof Key for Code Exchange (PKCE)',
        'Cross-Site Request Forgery (CSRF)',
        'Implicit Flow',
      ],
      slides: [
        {
          id: 'authz-vs-authn-separation',
          title: 'Authorization vs. Authentication: Why Access Tokens Are Not Identity',
          subtitle: 'Valet keys for APIs (OAuth) versus signed identity assertions for your app (OIDC)',
          tag: 'Concept · Protocol Separation',
          fragments: 1,
          takeaway:
            'OAuth access_tokens target downstream Resource Servers; only an OIDC id_token verified for your client’s aud proves who logged in.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Open Authorization (OAuth 2.0 / 2.1)</div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Solves <strong>delegated authorization</strong>: “Let PhotoPrint read my Drive photos without
                      giving PhotoPrint my password.” Produces an <code>access_token</code> addressed to the{' '}
                      <em>Resource Server</em> (<code>aud = api.drive</code>)—often opaque to the client app.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">OpenID Connect (OIDC)</div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Layers <strong>user authentication</strong> on top of OAuth 2.x. Adds an{' '}
                      <code>id_token</code>—a signed JSON Web Token (JWT) addressed specifically to your app (
                      <code>aud = client_id</code>) with <code>iss</code>, <code>sub</code>, <code>exp</code>, and{' '}
                      <code>nonce</code>.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Confused Deputy via Raw Access Token Login">
                  If App B accepts any raw OAuth <code>access_token</code> for login by calling <code>/userinfo</code>,
                  a malicious App A can forward a token the user granted to App A for a harmless scope! Because{' '}
                  <code>id_token.aud</code> binds the token to the exact intended <code>client_id</code>, OIDC blocks
                  cross-app token substitution.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of an OAuth <code>access_token</code> as a hotel valet key: it opens the car door (API), not the
                driver’s passport. Even if an access token happens to be formatted as a JWT, clients MUST NOT parse it
                to infer user identity unless explicitly specified by a verifiable audience-bound contract.
              </p>
            </>
          ),
        },
        {
          id: 'why-implicit-died-oauth21',
          title: 'Why OAuth 2.1 Killed the Implicit Flow',
          subtitle: 'Retiring response_type=token and mandating Proof Key for Code Exchange (PKCE) for all Authorization Code clients',
          tag: 'Mechanism · OAuth 2.1 Spec',
          fragments: 1,
          takeaway:
            'Implicit flow placed long-lived bearer access tokens inside browser URL fragments; OAuth 2.1 forbids it in favor of Authorization Code + Proof Key for Code Exchange (PKCE).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Implicit Flow (Legacy OAuth 2.0) vs. OAuth 2.1 + Proof Key for Code Exchange (PKCE)"
                  columns={['Property', 'Implicit (response_type=token)', 'OAuth 2.1 (code + PKCE)']}
                  steps={[
                    {
                      label: 'Front-Channel Payload',
                      summary: 'Implicit drops the raw bearer access_token straight into the browser URL #fragment.',
                      status: 'fault',
                      state: {
                        'URL Fragment / Query': '#access_token=eyJhbGci... (LIVE TOKEN!)',
                        'Browser History & Logs': 'Token persists in history / OS URL handler',
                        'Token Injection Risk': 'No cryptographic binding to initiating session',
                      },
                    },
                    {
                      label: 'OAuth 2.1 Replacement',
                      summary: 'Authorization Code + PKCE keeps tokens strictly off the front-channel redirect URL.',
                      status: 'ok',
                      state: {
                        'URL Fragment / Query': '?code=ac_19f&state=... (short-lived, bound)',
                        'Browser History & Logs': 'Single-use code worthless without code_verifier',
                        'Token Injection Risk': 'Blocked by PKCE S256 + state + OIDC nonce',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="OAuth 2.1 Consolidation Rules">
                  OAuth 2.1 removes both the Implicit grant (<code>response_type=token</code>) and the Resource Owner
                  Password Credentials (ROPC) grant, mandates exact string matching on <code>redirect_uri</code> (no
                  open wildcards), and requires Proof Key for Code Exchange (PKCE) for public clients (recommended for
                  confidential clients too!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Historically, Single-Page Applications (SPAs) used Implicit flow because Cross-Origin Resource Sharing
                (CORS) was poorly supported on <code>/token</code> endpoints. Today all modern Identity Providers (IdPs)
                support CORS + PKCE, or Backend-for-Frontend (BFF) cookie proxies so tokens never even touch browser
                JavaScript (mitigating Cross-Site Scripting, XSS, token theft).
              </p>
            </>
          ),
        },
        {
          id: 'pkce-state-nonce-anatomy',
          title: 'PKCE (RFC 7636), state & nonce: Three Orthogonal Defenses',
          subtitle: 'Each parameter defends a different trust boundary—omitting any one leaves a hole',
          tag: 'Internals · RFC 7636 + OIDC',
          fragments: 1,
          takeaway:
            'PKCE S256 stops authorization-code interception; state stops login CSRF; OIDC nonce stops id_token replay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <OAuthPkceFlowSvg />
              </Fragment>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">1. PKCE S256 (RFC 7636)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <code>code_challenge = BASE64URL(SHA256(code_verifier))</code>. Never use{' '}
                      <code>plain</code> in production: an attacker reading the authorize URL would read the verifier!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">2. state (CSRF Defense)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Opaque high-entropy token stored in an <code>HttpOnly</code>, <code>SameSite=Lax</code> cookie.
                      Stops Login Cross-Site Request Forgery (CSRF) where an attacker tricks you into logging into the
                      attacker’s account.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">3. nonce (OIDC Replay)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Random value echoed verbatim inside the signed <code>id_token</code> claims, binding the identity
                      assertion to the exact browser session that started login.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A subtle detail: PKCE also prevents authorization code injection on confidential clients, and some
                profiles allow <code>state</code> to be omitted <em>only</em> when the server enforces PKCE and the
                client checks a cryptographic binding; however, keeping both <code>state</code> (for CSRF) and{' '}
                <code>nonce</code> (for OIDC <code>id_token</code> binding) gives clean defense in depth.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 7636: Proof Key for Code Exchange by OAuth Public Clients',
              authors: 'Sakimura, Bradley, Agarwal',
              venue: 'IETF',
              year: 2015,
            },
            {
              label: 'OpenID Connect Core 1.0',
              venue: 'OpenID Foundation',
              year: 2014,
            },
          ],
        },
        {
          id: 'pkce-cryptographic-binding-math',
          title: 'Why PKCE S256 Works: Preimage Resistance on the Redirect',
          subtitle: 'Formalizing why intercepting both /authorize and 302 callback yields zero leverage',
          tag: 'Internals · Security Proof',
          fragments: 1,
          takeaway:
            'Even a passive attacker observing both front-channel HTTP messages cannot invert SHA-256 to recover code_verifier.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="PKCE S256 Preimage Gate at POST /token"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Client Ephemeral Secret Generation',
                      tex: 'v \\xleftarrow{\\$} \\{0,1\\}^{256}, \\qquad c = \\text{Base64URL}\\bigl(\\text{SHA256}(v)\\bigr)',
                      note: 'Client generates 43–128 unreserved chars of high-entropy code_verifier v kept strictly in memory.',
                    },
                    {
                      label: 'Attacker Front-Channel View',
                      tex: '\\mathcal{V}_{\\text{adv}} = \\bigl(c,\\; \\text{S256},\\; \\text{code},\\; \\text{redirect\\_uri}\\bigr)',
                      note: 'Even if a malicious app intercepts the 302 redirect and logs the /authorize URL, v is never transmitted on the front channel.',
                    },
                    {
                      label: 'Token Endpoint Verification',
                      tex: '\\text{Accept}(v\') \\iff \\text{Base64URL}\\bigl(\\text{SHA256}(v\')\\bigr) \\stackrel{?}{=} c',
                      note: 'By SHA-256 first-preimage resistance (~2^256 work), the interceptor cannot synthesize v\' matching c; the code is burned on failure.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <SequenceDiagram
                  title="OAuth 2.1 + OIDC Complete Hardened Handshake"
                  actors={[
                    { id: 'user', label: 'Browser + User', sublabel: 'SameSite Cookie' },
                    { id: 'rp', label: 'Client / RP', sublabel: 'Holds v, state, nonce' },
                    { id: 'idp', label: 'Auth Server / IdP', sublabel: 'Verifies S256' },
                  ]}
                  steps={[
                    {
                      from: 'rp',
                      to: 'user',
                      label: '302 /authorize + code_challenge=c + S256 + state + nonce',
                      detail: 'RP stores (v, state, nonce) in an HttpOnly SameSite=Lax session cookie and redirects browser.',
                    },
                    {
                      from: 'user',
                      to: 'idp',
                      label: 'User authenticates (WebAuthn Passkey)',
                      detail: 'IdP authenticates user phishing-resistantly and records c = code_challenge against the pending authorization code.',
                    },
                    {
                      from: 'idp',
                      to: 'rp',
                      label: '302 callback?code=ac_19f&state=s',
                      detail: 'Browser returns code + state to exact registered redirect_uri; RP verifies state matches cookie (stops Login CSRF).',
                      kind: 'return',
                    },
                    {
                      from: 'rp',
                      to: 'idp',
                      label: 'POST /token {code, code_verifier: v, client_auth}',
                      detail: 'Over back-channel TLS, RP proves possession of v; IdP verifies SHA256(v) == c and burns code.',
                    },
                    {
                      from: 'idp',
                      to: 'rp',
                      label: '200 OK {access_token, id_token (signed JWT)}',
                      detail: 'RP verifies id_token signature via JSON Web Key Set (JWKS), iss, aud, exp, and nonce before minting local session.',
                      kind: 'return',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <code>PKCE</code> and <code>WebAuthn</code> protect complementary surfaces: WebAuthn ensures
                the user authenticates only to the genuine IdP origin, while PKCE ensures only the genuine client
                instance that began the flow can exchange the resulting authorization code.
              </p>
            </>
          ),
        },
        {
          id: 'oauth-pkce-webauthn-lab-slide',
          title: 'Interactive Lab: OAuth PKCE & WebAuthn Origin Binding',
          subtitle: 'Predict at Step 0 before stepping through OAuth code theft, Evilginx TOTP relay, and WebAuthn defense',
          tag: 'Interactive Lab · POE Simulator',
          takeaway:
            'PKCE S256 defeats front-channel code theft, while WebAuthn rpId/origin binding defeats real-time AiTM proxies.',
          visual: <OAuthPkceAndWebAuthnLab />,
          notes: (
            <>
              <p>
                Walk through all four presets starting at Step 0 (Predict &rarr; Observe &rarr; Explain):
              </p>
              <ol>
                <li>
                  <strong>OAuth No PKCE:</strong> Notice how a rogue app sharing a custom URI scheme redeems the bearer
                  authorization code cleanly.
                </li>
                <li>
                  <strong>OAuth 2.1 + PKCE:</strong> Watch <code>SHA256(verifier) == code_challenge</code> fail for the
                  interceptor.
                </li>
                <li>
                  <strong>TOTP + Evilginx:</strong> Observe a valid TLS certificate on <code>login-corp.evil</code>{' '}
                  relaying a real 6-digit TOTP code to capture a live session cookie.
                </li>
                <li>
                  <strong>WebAuthn rpId Bind:</strong> Observe how the browser acts as a trusted origin deputy, blocking{' '}
                  <code>rpId=&quot;corp.com&quot;</code> on <code>.evil</code>.
                </li>
              </ol>
            </>
          ),
          terms: ['PKCE', 'WebAuthn', 'Adversary-in-the-Middle (AiTM)'],
        },
        {
          id: 'check-oauth-pkce-csrf',
          title: 'Diagnostic Check: OAuth 2.1 PKCE, state & Access Tokens',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2',
          takeaway:
            'PKCE binds the authorization code to the initiating client, while state blocks Login CSRF and id_token proves user identity.',
          visual: (
            <CheckQuestion
              scenario="A mobile app uses OAuth 2.1 Authorization Code + PKCE (S256) to sign in users via an external Identity Provider, but the developer omits the state parameter and validates login by calling /userinfo with the raw access_token."
              prompt="Which pair of vulnerabilities remains open despite using PKCE with S256?"
              options={[
                {
                  id: 'a',
                  label: 'Authorization code interception on redirect and offline Argon2id cracking',
                  detail: 'An interceptor can compute code_verifier from S256 and crack the password.',
                },
                {
                  id: 'b',
                  label: 'Login CSRF via injected callback code and cross-client token substitution',
                  detail: 'Missing state permits code injection; raw access_token lacks client aud.',
                },
                {
                  id: 'c',
                  label: 'Implicit fragment leakage in browser history and Evilginx TOTP relay',
                  detail: 'OAuth 2.1 puts access_token in URL fragments and proxies WebAuthn rpId.',
                },
                {
                  id: 'd',
                  label: 'SHA-256 preimage inversion on the back-channel and missing client_secret',
                  detail: 'Public mobile clients must always embed a static secret in the app binary.',
                },
              ]}
              correctId="b"
              explanation="PKCE S256 stops an attacker from redeeming a stolen code, but it does NOT stop Login CSRF where an attacker initiates a flow themselves, keeps their own code_verifier/code, or tricks a victim into hitting a callback (or swaps a raw OAuth access_token issued to another client if the app doesn't verify an audience-bound OIDC id_token with nonce)."
            />
          ),
          notes: (
            <>
              <p>
                Every parameter has one clean job: <code>PKCE</code> protects the <em>code</em> against interception;{' '}
                <code>state</code> binds the <em>redirect callback</em> to the browser session (CSRF);{' '}
                <code>id_token</code> + <code>nonce</code> binds the <em>identity</em> to the client <code>aud</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
