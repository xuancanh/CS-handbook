import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function OriginCorsBoundarySvg() {
  return (
    <svg
      viewBox="0 0 840 340"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Browser Same-Origin Policy comparing exact (scheme, host, port) tuple equality and Cross-Origin Resource Sharing read boundary"
    >
      <defs>
        <marker id="sop-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="sop-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="324"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />

      <text x="26" y="32" fontSize="12" fontWeight="700" fill="var(--text)">
        Same-Origin Policy (SOP) Boundary: Exact (scheme, host, port) Tuple Equality (RFC 6454)
      </text>

      {/* Reference Origin */}
      <rect x="24" y="48" width="250" height="222" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="149" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Reference Page Origin
      </text>
      <rect x="38" y="84" width="222" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="149" y="105" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        https://app.bank.com:443
      </text>

      <text x="40" y="142" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ORIGIN TUPLE:
      </text>
      <text x="40" y="160" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        scheme = &quot;https&quot;
      </text>
      <text x="40" y="178" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        host   = &quot;app.bank.com&quot;
      </text>
      <text x="40" y="196" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        port   = 443
      </text>

      <rect x="38" y="212" width="222" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="149" y="231" textAnchor="middle" fontSize="9.6" fontWeight="600" fill="var(--text)">
        Shared DOM, localStorage,
      </text>
      <text x="149" y="246" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        fetch() reads within same tuple
      </text>

      {/* Same Origin Match */}
      <rect x="356" y="48" width="456" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="372" y="70" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SAME ORIGIN: https://app.bank.com/v2/profile
      </text>
      <text x="372" y="90" fontSize="9.8" fill="var(--text-secondary)">
        Path differs (/v2/profile), but (https, app.bank.com, 443) matches -&gt; Full DOM &amp; read access
      </text>
      <line x1="274" y1="77" x2="350" y2="77" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#sop-arr-ok)" />

      {/* Mismatches */}
      <rect x="356" y="120" width="456" height="44" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="372" y="139" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CROSS ORIGIN (scheme): http://app.bank.com/login
      </text>
      <text x="372" y="155" fontSize="9.6" fill="var(--text-secondary)">
        Scheme http != https and port 80 != 443 -&gt; Response read blocked unless CORS grants access
      </text>
      <line x1="274" y1="142" x2="350" y2="142" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#sop-arr-danger)" />

      <rect x="356" y="174" width="456" height="44" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="372" y="193" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CROSS ORIGIN (host): https://cdn.bank.com/assets
      </text>
      <text x="372" y="209" fontSize="9.6" fill="var(--text-secondary)">
        Exact host mismatch (cdn.bank.com != app.bank.com) -&gt; Sibling subdomain cannot read DOM
      </text>
      <line x1="274" y1="196" x2="350" y2="196" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#sop-arr-danger)" />

      <rect x="356" y="228" width="456" height="44" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="372" y="247" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CROSS ORIGIN (port): https://app.bank.com:8443/api
      </text>
      <text x="372" y="263" fontSize="9.6" fill="var(--text-secondary)">
        Port 8443 != 443 -&gt; Isolated origin; browser blocks script reads without explicit CORS headers
      </text>
      <line x1="274" y1="250" x2="350" y2="250" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#sop-arr-danger)" />

      {/* Bottom synthesis rule */}
      <rect x="24" y="284" width="788" height="36" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="418" y="306" textAnchor="middle" fontSize="10.2" fontWeight="650" fill="var(--warn)">
        Key Asymmetry: SOP blocks cross-origin READS by default, yet simple cross-origin WRITES (forms, &lt;img&gt;) still transmit!
      </text>
    </svg>
  );
}

export const browserOriginIsolationTopic: Topic = {
  id: 'browser-origin-isolation',
  number: '5.1',
  title: 'Browser Origin Isolation: SOP, CORS & Cookie Boundaries',
  summary:
    'Treat the web browser as a multi-tenant kernel: enforce Same-Origin Policy (SOP) via (scheme, host, port), audit Cross-Origin Resource Sharing (CORS) preflights and credentials, and lock down ambient session cookies.',
  status: 'ready',
  sections: [
    {
      id: 'sop-cors-and-cookies',
      number: '5.1',
      title: 'Browser Origin Isolation (SOP, CORS & Cookies)',
      depth: 'concept',
      summary:
        'Understand how browsers isolate untrusted tabs using exact origin tuples, how CORS relaxes read isolation safely—or unsafely—and why cookie flags and __Host- prefixes remain essential.',
      prerequisites: ['sec-01-threat-modeling', 'sec-02-identity-authentication', 'sec-03-access-control'],
      terms: [
        'Same-Origin Policy (SOP)',
        'Origin Tuple (scheme, host, port)',
        'Cross-Origin Resource Sharing (CORS)',
        'Preflight OPTIONS Request',
        'HttpOnly & Secure Flags',
        'SameSite & __Host- Cookie Prefix',
      ],
      slides: [
        {
          id: 'sop-origin-tuple',
          title: 'The Same-Origin Policy (SOP) & the (scheme, host, port) Tuple',
          subtitle: 'Every browser tab runs untrusted code; SOP is the memory-isolation boundary between websites',
          tag: '5.1 · Concept · Origin Model',
          fragments: 1,
          takeaway:
            'SOP isolates DOM, storage, and response reads to exact (scheme, host, port) matches—paths do not separate origins, and simple cross-origin requests still fire.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <OriginCorsBoundarySvg />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="invariant" title="Write vs. Read Asymmetry">
                  Browsers historically allowed cross-origin navigation, <code>&lt;form&gt;</code> submissions, and
                  media embeds, while blocking scripts from <em>reading</em> the cross-origin Document Object Model
                  (DOM) or HTTP response body. That asymmetry is why SOP alone does not stop Cross-Site Request Forgery
                  (CSRF).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Under <strong>RFC 6454 (The Web Origin Concept)</strong>, two Uniform Resource Locators (URLs) share an
                origin if and only if their <code>scheme</code>, <code>host</code>, and <code>port</code> match
                byte-for-byte. Notice two classic surprises:
              </p>
              <ul>
                <li>
                  <strong>Paths share an origin:</strong> <code>https://example.com/app1</code> and{' '}
                  <code>https://example.com/app2</code> occupy the <em>same</em> origin—hosting untrusted user HTML on
                  a subpath compromises the entire origin.
                </li>
                <li>
                  <strong>Cookies obey a weaker boundary:</strong> Unlike SOP, cookies scope by <em>domain</em> and{' '}
                  <em>path</em> (e.g., <code>Domain=bank.com</code> shares across subdomains), creating cross-subdomain
                  session fixation risks unless hardened with <code>__Host-</code>.
                </li>
              </ul>
            </div>
          ),
          references: [
            {
              label: 'RFC 6454 — The Web Origin Concept',
              authors: 'A. Barth',
              venue: 'IETF',
              year: 2011,
            },
          ],
        },
        {
          id: 'cors-preflight-and-credentials',
          title: 'Cross-Origin Resource Sharing (CORS): Preflights & Reflection Traps',
          subtitle: 'Controlled relaxation of SOP read isolation—and how two header mistakes break it completely',
          tag: '5.1 · Mechanism · Fetch Standard',
          fragments: 1,
          takeaway:
            'Never reflect an arbitrary Origin header or trust suffix matches alongside Access-Control-Allow-Credentials: true; compare against an exact allowlist.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="CORS Preflight (OPTIONS) vs. Credentialed Cross-Origin Read"
                  actors={[
                    { id: 'tab', label: 'Browser Tab', sublabel: 'https://app.example' },
                    { id: 'gate', label: 'Fetch / CORS Gate', sublabel: 'Enforces Origin Check' },
                    { id: 'api', label: 'Target API', sublabel: 'https://api.bank.example' },
                  ]}
                  steps={[
                    {
                      from: 'tab',
                      to: 'gate',
                      label: 'fetch(DELETE /account, credentials: include)',
                      detail: 'Non-simple method (DELETE) or custom header triggers a browser-managed preflight before sending cookies.',
                    },
                    {
                      from: 'gate',
                      to: 'api',
                      label: 'OPTIONS /account (Origin: https://app.example)',
                      detail: 'Sent without user credentials so the server explicitly opts in before any state-changing request executes.',
                    },
                    {
                      from: 'api',
                      to: 'gate',
                      label: '204 ACAO: https://app.example + ACAC: true',
                      detail: 'Access-Control-Allow-Origin (ACAO) must match exact allowlist; wildcard "*" is forbidden when Access-Control-Allow-Credentials (ACAC) is true.',
                      kind: 'return',
                    },
                    {
                      from: 'gate',
                      to: 'api',
                      label: 'DELETE /account + Cookie (actual request)',
                      detail: 'Browser delivers the real credentialed request and exposes the JSON response only if ACAO matches the caller Origin.',
                      kind: 'normal',
                    },
                    {
                      from: 'api',
                      to: 'tab',
                      label: 'Pitfall: Blind Origin Reflection -> SOP Bypass',
                      detail: 'If the server echoes any incoming Origin (or matches evil-bank.example via regex), any site can read authenticated user data.',
                      kind: 'fault',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Three Classic CORS Misconfigurations">
                  <strong>1.</strong> <code>ACAO: *</code> with <code>ACAC: true</code> is rejected by browsers, so
                  developers dynamically echo <code>req.headers.origin</code>—re-creating wildcard credentialed access.{' '}
                  <strong>2.</strong> Weak suffix checks like <code>origin.endsWith(&quot;bank.com&quot;)</code> match{' '}
                  <code>https://evilbank.com</code>. <strong>3.</strong> Trusting <code>Origin: null</code> allows
                  sandboxed <code>&lt;iframe sandbox&gt;</code> pages to read responses.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Under the WHATWG Fetch Standard, CORS is enforced <strong>by the browser</strong>, not by the server
                blocking the network packet: for &ldquo;simple&rdquo; requests (<code>GET</code>, <code>HEAD</code>,
                form-encoded <code>POST</code> without custom headers), the browser sends the request immediately and
                merely hides the response from JavaScript if <code>Access-Control-Allow-Origin</code> fails.
              </p>
              <p>
                Always pair CORS responses with <code>Vary: Origin</code> so shared Content Delivery Network (CDN) caches
                never serve an allowlisted origin&apos;s headers to a different origin.
              </p>
            </div>
          ),
          references: [
            {
              label: 'WHATWG Fetch Living Standard — CORS Protocol',
              venue: 'WHATWG',
              year: 2024,
            },
          ],
        },
        {
          id: 'cookie-flags-and-prefixes',
          title: 'Hardening Ambient Session Cookies: HttpOnly, Secure, SameSite & __Host-',
          subtitle: 'Why cookies have looser scoping than SOP—and the exact attributes needed to lock them down',
          tag: '5.1 · Internals · RFC 6265bis',
          fragments: 1,
          takeaway:
            'Always set __Host-<name>=...; HttpOnly; Secure; SameSite=Lax (or Strict); Path=/ with no Domain attribute to block XSS reads, HTTP sniffing, and subdomain tampering.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Session Cookie Hardening Progression Across Threat Vectors"
                  columns={['Cookie Attribute / Threat', 'State', 'Security Effect']}
                  steps={[
                    {
                      label: 'Bare Cookie (Vulnerable)',
                      summary: 'Set-Cookie: sid=s3cr3t; Path=/ exposes the session identifier to scripts, plaintext networks, cross-site requests, and sibling subdomains.',
                      status: 'fault',
                      state: {
                        'document.cookie (XSS)': 'READABLE by injected JS',
                        'http:// Downgrade': 'SENT in cleartext HTTP',
                        'Cross-Site POST (CSRF)': 'ATTACHED automatically',
                        'Subdomain Cookie Toss': 'OVERWRITABLE by *.bank.com',
                      },
                    },
                    {
                      label: '+ HttpOnly & Secure',
                      summary: 'HttpOnly hides the cookie from document.cookie; Secure restricts transmission to encrypted HTTPS connections.',
                      status: 'normal',
                      state: {
                        'document.cookie (XSS)': 'HIDDEN from JS (HttpOnly)',
                        'http:// Downgrade': 'BLOCKED (HTTPS only)',
                        'Cross-Site POST (CSRF)': 'ATTACHED automatically',
                        'Subdomain Cookie Toss': 'OVERWRITABLE via Domain=',
                      },
                    },
                    {
                      label: '+ SameSite=Lax (or Strict)',
                      summary: 'SameSite=Lax withholds cookies on cross-site subrequests and POST forms while keeping top-level link navigations working.',
                      status: 'normal',
                      state: {
                        'document.cookie (XSS)': 'HIDDEN from JS (HttpOnly)',
                        'http:// Downgrade': 'BLOCKED (HTTPS only)',
                        'Cross-Site POST (CSRF)': 'WITHHELD by SameSite=Lax',
                        'Subdomain Cookie Toss': 'OVERWRITABLE via Domain=',
                      },
                    },
                    {
                      label: '+ __Host- Prefix (Hardened)',
                      summary: 'The __Host- prefix forces Secure, Path=/, and forbids any Domain attribute—pinning the cookie strictly to the exact issuing host.',
                      status: 'ok',
                      state: {
                        'document.cookie (XSS)': 'HIDDEN from JS (HttpOnly)',
                        'http:// Downgrade': 'BLOCKED (HTTPS + __Host-)',
                        'Cross-Site POST (CSRF)': 'WITHHELD by SameSite=Lax',
                        'Subdomain Cookie Toss': 'PINNED to exact host only',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="HttpOnly Stops Theft, Not Action">
                  Even an <code>HttpOnly</code> cookie is still attached automatically by the browser on same-origin
                  requests—so if an attacker achieves Cross-Site Scripting (XSS), they can make authenticated{' '}
                  <code>fetch()</code> calls inside your origin without ever reading <code>document.cookie</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>RFC 6265bis Cookie Prefixes:</strong> Browsers reject any <code>Set-Cookie</code> header named{' '}
                <code>__Host-*</code> unless all three invariants hold: (1) <code>Secure</code> is set, (2){' '}
                <code>Path=/</code> is set, and (3) <code>Domain</code> is omitted. This stops a compromised sibling
                subdomain (e.g., <code>blog.example.com</code>) from planting a conflicting session cookie onto{' '}
                <code>app.example.com</code>.
              </p>
              <p>
                Note also the subtle difference between <code>SameSite=Lax</code> (allows cookies on top-level cross-site{' '}
                <code>GET</code> navigations) and <code>SameSite=Strict</code> (withholds cookies even on clicking an
                external link to your app). Never rely on <code>GET</code> handlers for state mutations!
              </p>
            </div>
          ),
          references: [
            {
              label: 'RFC 6265bis — Cookies: HTTP State Management Mechanism (Draft)',
              venue: 'IETF HTTPBIS',
              year: 2024,
            },
          ],
        },
        {
          id: 'sec-5-1-check',
          title: 'Retrieval Check: Origin Isolation, CORS & Cookie Boundaries',
          subtitle: 'Predict how the browser enforces SOP, CORS credential headers, and cookie prefixes',
          tag: '5.1 · Check',
          takeaway:
            'Reflecting untrusted Origin headers with Allow-Credentials: true neutralizes SOP isolation even when wildcard "*" is disallowed.',
          visual: (
            <CheckQuestion
              scenario="API endpoint https://api.acme.example/me receives a credentialed fetch() from https://evil.example and responds with Access-Control-Allow-Origin: https://evil.example, Access-Control-Allow-Credentials: true, and Vary: Origin."
              prompt="Why can JavaScript running on https://evil.example read the authenticated JSON response?"
              options={[
                {
                  id: 'a',
                  label: 'Because Set-Cookie lacked Secure on HTTPS',
                  detail: 'Missing Secure only exposes cookies on plaintext HTTP paths, not cross-origin HTTPS reads.',
                },
                {
                  id: 'b',
                  label: 'Because wildcard CORS always exposes credentials',
                  detail: 'Browsers explicitly reject Access-Control-Allow-Origin: * when credentials are included.',
                },
                {
                  id: 'c',
                  label: 'Because the API echoed Origin with ACAC: true',
                  detail: 'Exact Origin reflection matches evil.example and opts the response out of SOP read blocking.',
                },
                {
                  id: 'd',
                  label: 'Because SOP only isolates differing port numbers',
                  detail: 'SOP enforces exact equality across the full (scheme, host, port) tuple, including host.',
                },
              ]}
              correctId="c"
              explanation="The Fetch standard blocks Access-Control-Allow-Origin: * with Access-Control-Allow-Credentials: true, so blindly reflecting req.headers.origin satisfies the browser's exact-origin check and allows evil.example to read private responses whenever cookies are sent."
            />
          ),
          notes: (
            <div>
              <p>
                Always validate incoming <code>Origin</code> headers against a fixed, exact-match set of trusted origins
                (e.g., <code>https://app.acme.example</code>), and pair <code>SameSite=Lax</code> cookies with CSRF
                defenses so cross-site credentialed reads and state mutations are both closed.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
