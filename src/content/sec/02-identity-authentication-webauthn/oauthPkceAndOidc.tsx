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
      <rect x="250" y="54" width="308" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="404" y="66" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. /authorize?code_challenge=c&amp;S256&amp;state&amp;nonce
      </text>

      <line x1="570" y1="114" x2="246" y2="114" stroke="var(--warn)" strokeWidth="1.9" markerEnd="url(#op-arr-warn)" />
      <rect x="250" y="94" width="308" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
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
      <rect x="250" y="218" width="308" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="404" y="230" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. POST /token {'{'}code, code_verifier: v{'}'}
      </text>

      <line x1="570" y1="276" x2="246" y2="276" stroke="var(--ok)" strokeWidth="1.9" strokeDasharray="4 2" markerEnd="url(#op-arr-ok)" />
      <rect x="250" y="256" width="308" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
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
                      <em>Resource Server</em> (the API holding the data, e.g., <code>aud = api.drive</code>)—often
                      opaque to the client app.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">OpenID Connect (OIDC)</div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Layers <strong>user authentication</strong> on top of OAuth 2.x. Adds an{' '}
                      <code>id_token</code>—a signed <strong>JSON Web Token (JWT)</strong> addressed to your app (
                      <code>aud = client_id</code>, audience = your app’s registered ID) carrying{' '}
                      <code>iss</code> (issuer), <code>sub</code> (subject user ID), <code>exp</code> (expiry time), and{' '}
                      <code>nonce</code> (random per-login string).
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
                Compare the two cards by asking one question: <em>who is supposed to read this token?</em> On the left,
                an OAuth <code>access_token</code> acts like a hotel valet key—it lets an app call a specific API (the
                Resource Server), such as reading photos, without handing over the driver’s passport. Its{' '}
                <code>aud</code> (audience) field names that API, not your app.
              </p>
              <p>
                On the right, OpenID Connect (OIDC) adds an <code>id_token</code>—a signed JSON Web Token meant
                specifically for <em>your</em> app to read. Before trusting who logged in, check every claim listed
                there: <code>iss</code> confirms which Identity Provider signed it, <code>aud</code> confirms it was
                minted for your exact <code>client_id</code>, <code>exp</code> rejects stale tokens, and{' '}
                <code>nonce</code> ties it to the browser session that started the login. If you skip{' '}
                <code>aud</code> and accept raw OAuth access tokens at login, a malicious App A can substitute a token
                the victim gave it into App B—impersonating the victim in a classic Confused Deputy attack.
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
                  title="Implicit Flow (Legacy OAuth 2.0) vs. OAuth 2.1 + PKCE (Proof Key for Code Exchange, RFC 7636)"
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
                  Password Credentials (ROPC—typing your raw password into a third-party app) grant, mandates exact
                  string matching on <code>redirect_uri</code> (no open wildcards), and requires Proof Key for Code
                  Exchange (PKCE) for public clients (recommended for confidential clients too!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the two rows of the comparison table to see what changed between legacy OAuth 2.0 and
                OAuth 2.1. In Row 1 (Implicit flow), the login server shoved a live bearer <code>access_token</code>{' '}
                directly after the <code>#</code> symbol in the browser URL bar. Anything that could peek at the
                redirect—browser history, rogue browser extensions, or custom OS link handlers—immediately captured a
                usable API credential.
              </p>
              <p>
                Row 2 replaces that with Authorization Code + Proof Key for Code Exchange (PKCE, RFC 7636): only a
                short-lived, single-use authorization code appears in the redirect URL, and it cannot be traded for real
                tokens without a secret <code>code_verifier</code> kept off the URL. Historically, Single-Page
                Applications (SPAs) used Implicit flow because browsers blocked cross-domain <code>POST /token</code>{' '}
                requests before Cross-Origin Resource Sharing (CORS) was widely supported. Today, modern Identity
                Providers support CORS + PKCE—or even safer, a Backend-for-Frontend (BFF) cookie proxy that keeps tokens
                out of browser JavaScript entirely to reduce Cross-Site Scripting (XSS) theft.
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
                      <code>code_challenge = BASE64URL(SHA256(code_verifier))</code> (written <code>B64U</code> above).
                      Never use <code>plain</code> in production: an attacker reading the authorize URL would read the
                      verifier!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">2. state (CSRF Defense)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Opaque high-entropy token stored in an <code>HttpOnly</code> (hidden from JS),{' '}
                      <code>SameSite=Lax</code> (blocks most cross-site POSTs) cookie. Stops Login Cross-Site Request
                      Forgery (CSRF), where an attacker tricks you into logging into the attacker’s account.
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
                Read the diagram as two horizontal security zones. The amber top zone is the{' '}
                <em>front-channel</em>—messages bounced through the user’s browser via HTTP 302 redirects. Assume any
                browser extension, referrer log, or rogue mobile app scheme handler can spy on URLs here. Notice that
                the secret <code>code_verifier</code> <code>v</code> never enters this amber zone; only its one-way
                hash <code>c = B64U(SHA256(v))</code> goes out in Step 1.
              </p>
              <p>
                The green bottom zone is the <em>back-channel</em>—a direct TLS <code>POST /token</code> request between
                the client and the Authorization Server. Here the client finally reveals <code>v</code> (Step 3), and
                the server checks that hashing <code>v</code> reproduces the stored <code>c</code> before burning the
                code so it can never be reused. Use the three cards below as a checklist: omitting <code>PKCE</code>{' '}
                exposes intercepted codes; omitting <code>state</code> opens Login CSRF (forcing a victim’s browser to
                attach to the attacker’s account); and omitting <code>nonce</code> lets a captured <code>id_token</code>{' '}
                be replayed into another login session.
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
          title: 'Why PKCE S256 Works: Worked Trace & Preimage Resistance',
          subtitle: 'Tracing a real RFC 7636 vector and formalizing why intercepting redirects yields zero leverage',
          tag: 'Internals · Security Proof',
          fragments: 1,
          takeaway:
            'Even a passive attacker observing both front-channel HTTP messages cannot invert SHA-256 to recover code_verifier.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">Concrete Worked Trace (RFC 7636 Appendix B Test Vector)</div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div className="kv-row">
                      <span className="mono" style={{ color: 'var(--text-muted)' }}>1. Client keeps secret v</span>
                      <code style={{ color: 'var(--ok)', wordBreak: 'break-all' }}>dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk</code>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ color: 'var(--text-muted)' }}>2. Sends c = B64U(SHA256(v))</span>
                      <code style={{ color: 'var(--accent)', wordBreak: 'break-all' }}>E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM</code>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ color: 'var(--text-muted)' }}>3a. Attacker steals code, guesses v&apos;</span>
                      <span className="mono" style={{ color: 'var(--danger)' }}>B64U(SHA256(v&apos;)) != E9Melh... → 400 invalid_grant (burned!)</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ color: 'var(--text-muted)' }}>3b. Legit client sends real v</span>
                      <span className="mono" style={{ color: 'var(--ok)' }}>B64U(SHA256(v)) == E9Melh... → 200 OK (tokens issued)</span>
                    </div>
                  </div>
                </div>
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
                      detail: 'RP verifies id_token signature via JWKS (JSON Web Key Set—the IdP’s published JSON directory of public verification keys), plus iss, aud, exp, and nonce before minting a local session.',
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
                Start with the concrete RFC 7636 test vector at the top—it removes all mystery from PKCE. The client
                picks a long random string <code>v</code> starting with <code>dBjftJ...</code> and keeps it secret. It
                computes SHA-256 of <code>v</code>, encodes those 32 bytes in URL-safe Base64 (no <code>+</code>,{' '}
                <code>/</code>, or <code>=</code> padding), and sends only the hash <code>E9Melh...</code> publicly.
                Even if a spy reads both the outgoing <code>/authorize</code> URL and the returning <code>302</code>{' '}
                callback code, inverting SHA-256 to recover <code>v</code> takes roughly 2<sup>256</sup> guesses.
              </p>
              <p>
                Step through the derivation below to see that proof in compact math, then trace the 5-step sequence
                diagram to watch PKCE and WebAuthn snap together: WebAuthn ensures the user only logs in to the genuine
                Identity Provider origin, PKCE ensures only the genuine client instance can redeem the code, and
                checking the returned <code>id_token</code> via JWKS confirms the identity assertion belongs to this
                exact app and login session.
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
                Step through all four presets in Predict → Observe → Explain order. At Step 0, guess whether the
                attacker wins or the defense blocks before clicking Next.
              </p>
              <ol>
                <li>
                  <strong>OAuth No PKCE:</strong> A rogue app steals the custom URI redirect and redeems the bearer
                  code.
                </li>
                <li>
                  <strong>OAuth 2.1 + PKCE:</strong> <code>SHA256(verifier)</code> fails to match{' '}
                  <code>code_challenge</code>, blocking the attacker.
                </li>
                <li>
                  <strong>TOTP + Evilginx:</strong> Valid TLS on <code>login-corp.evil</code> relays a 6-digit code
                  and steals the cookie.
                </li>
                <li>
                  <strong>WebAuthn rpId Bind:</strong> The browser rejects <code>rpId=&quot;corp.com&quot;</code> on{' '}
                  <code>.evil</code>.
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
                Match each parameter to the single job it performs, and the distractors fall apart immediately. Option A
                claims an attacker can invert SHA-256 from <code>S256</code>—computationally infeasible. Option C
                describes the retired Implicit flow, not OAuth 2.1 Authorization Code. Option D recommends hardcoding a{' '}
                <code>client_secret</code> inside a mobile binary, which is never secret because anyone can decompile
                the app!
              </p>
              <p>
                That leaves Option B: <code>PKCE</code> protects the authorization code against theft,{' '}
                <code>state</code> binds the callback redirect to the victim’s browser session (blocking Login CSRF),
                and an audience-bound OIDC <code>id_token</code> with <code>nonce</code> proves user identity for{' '}
                <em>this</em> specific app—closing cross-client token substitution completely even if another app is
                compromised.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
