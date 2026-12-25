import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

const SAFE_CSP_RENDER_PYTHON = `import secrets
from flask import Flask, make_response, render_template_string, request

app = Flask(__name__)

@app.get("/profile")
def profile():
    nonce = secrets.token_urlsafe(16)
    display_name = request.args.get("name", "Guest")

    body = render_template_string(
        """<!doctype html>
        <html>
          <body>
            <h1>Hello, {{ name }}</h1>
            <script nonce="{{ nonce }}">
              // Only scripts carrying this per-response nonce execute
            </script>
          </body>
        </html>""",
        name=display_name,
        nonce=nonce,
    )
    resp = make_response(body)
    resp.headers["Content-Security-Policy"] = (
        f"default-src 'self'; "
        f"script-src 'nonce-{nonce}' 'strict-dynamic'; "
        f"object-src 'none'; base-uri 'none'; "
        f"require-trusted-types-for 'script'"
    )
    return resp`;

export const xssCspAndCsrfTopic: Topic = {
  id: 'xss-csp-and-csrf',
  number: '5.2',
  title: 'XSS, Trusted Types, Strict CSP & CSRF',
  summary:
    'Eliminate Cross-Site Scripting (XSS) across Reflected, Stored, and DOM sinks with context-aware encoding, DOMPurify, Trusted Types, and strict nonce Content Security Policy (CSP), and defeat Cross-Site Request Forgery (CSRF) via Synchronizer Tokens, SameSite, and Sec-Fetch-Site.',
  status: 'ready',
  sections: [
    {
      id: 'xss-trusted-types-csp-csrf',
      number: '5.2',
      title: 'XSS, Trusted Types, CSP & CSRF',
      depth: 'mechanism',
      summary:
        'Trace how untrusted strings cross HTML and DOM parser boundaries, why regex strip filters break, how Trusted Types + strict nonce CSP contain sink abuse, and how Fetch Metadata complements CSRF tokens.',
      prerequisites: ['5.1'],
      terms: [
        'Cross-Site Scripting (XSS)',
        'Document Object Model (DOM) Sink',
        'DOMPurify & Mutation XSS (mXSS)',
        'Trusted Types',
        'Strict Nonce Content Security Policy (CSP)',
        'Cross-Site Request Forgery (CSRF)',
        'Fetch Metadata (Sec-Fetch-Site)',
      ],
      slides: [
        {
          id: 'xss-taxonomy-and-sinks',
          title: 'XSS Taxonomy & Why Regex Sanitizers Fail Against HTML Parsers',
          subtitle: 'Reflected, Stored, and Document Object Model (DOM) XSS share one root cause: untrusted data crossing into an execution sink',
          tag: '5.2 · Mechanism · Parser Boundaries',
          fragments: 1,
          takeaway:
            'Regex filters cannot model HTML/CSS/URL/JS context nesting; use context-aware escaping for plain text and parser-backed DOMPurify for rich HTML.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="Three XSS Delivery Paths Converging on Unescaped Sinks"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Reflected XSS (Immediate Server Echo)',
                      tex: '\\text{URL Query / Param} \\xrightarrow{\\text{Unescaped HTML}} \\text{HTTP Response Body} \\rightarrow \\text{JS Execution}',
                      note: 'Untrusted input in a single HTTP request is echoed directly into the returned HTML without context-appropriate encoding.',
                    },
                    {
                      label: 'Stored XSS (Persistent Database Payload)',
                      tex: '\\text{User Input} \\rightarrow \\text{Database} \\xrightarrow{\\text{Viewed by Victims}} \\text{Origin JS Execution}',
                      note: 'Untrusted markup is saved (profile bio, comment, ticket) and executes inside every victim session that renders that record.',
                    },
                    {
                      label: 'DOM XSS (Client-Side Sink Assignment)',
                      tex: '\\text{location.hash / postMessage} \\xrightarrow{\\text{No Server Echo}} \\text{el.innerHTML} \\rightarrow \\text{DOM Execution}',
                      note: 'The server response is clean, but client JavaScript reads a source and writes into an unsafe sink (innerHTML, eval, javascript: URL) without sanitization.',
                    },
                    {
                      label: 'Why Regex Fails vs. DOMPurify',
                      tex: '\\text{Regex Strip} \\neq \\text{HTML5 Tree Builder (mXSS)} \\implies \\text{Parse} \\to \\text{Allowlist AST} \\to \\text{Serialize}',
                      note: 'HTML parsers auto-repair malformed tags (Mutation XSS). Only a real DOM parser with a strict tag/attribute allowlist (DOMPurify) preserves invariants.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="invariant" title="Context Determines Encoding">
                  HTML body text, quoted HTML attributes, <code>href</code> URLs (reject <code>javascript:</code>), and
                  inline <code>&lt;script&gt;</code> JSON blocks follow completely different grammar rules. Use
                  auto-escaping templates (React JSX text nodes, Jinja2 autoescape) and <code>textContent</code> instead
                  of <code>innerHTML</code> whenever rich formatting is unnecessary.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Why do regex blacklists fail? Browsers implement the forgiving HTML5 state machine: malformed nesting,
                character entity decoding inside attributes, and namespace transitions (e.g., <code>&lt;svg&gt;</code>{' '}
                or <code>&lt;math&gt;</code> foreign content) cause a string that passed a naive regex check to
                re-parse into an executable attribute or tag when inserted into <code>innerHTML</code> (Mutation XSS,
                or <strong>mXSS</strong>).
              </p>
              <p>
                When rich HTML is genuinely required, run <strong>DOMPurify</strong> right before DOM insertion—and if
                possible render untrusted content in an isolated sandboxed origin or <code>&lt;iframe sandbox&gt;</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'trusted-types-and-strict-csp',
          title: 'Trusted Types & Strict Nonce Content Security Policy (CSP)',
          subtitle: 'Lock down DOM injection sinks at compile/runtime and retire bypassable domain allowlists',
          tag: '5.2 · Internals · W3C CSP Level 3',
          fragments: 1,
          takeaway:
            'Strict nonce-based CSP + require-trusted-types-for \'script\' forces every dangerous DOM sink to accept only policy-verified TrustedHTML or TrustedScript objects.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Server Context Escaping, Per-Request Nonce CSP & Trusted Types Header"
                  filename="profile_handler.py"
                  language="python"
                  code={SAFE_CSP_RENDER_PYTHON}
                  steps={[
                    {
                      title: 'Generate cryptographic per-response nonce',
                      lines: [8],
                      tag: 'NONCE',
                      explanation:
                        'Every HTTP response mints a fresh high-entropy cryptographic nonce. Reusing nonces across responses or caching nonced HTML publicly lets an attacker predict the token.',
                    },
                    {
                      title: 'Pass untrusted data as template context arguments',
                      lines: [9, 11, 15, 21, 22],
                      tag: 'ESCAPE',
                      explanation:
                        'Never use Python f-strings inside render_template_string—html.escape does not block Jinja2 {{ ... }} Server-Side Template Injection (SSTI). Passing name=display_name binds data safely and lets Jinja2 autoescaping encode HTML.',
                    },
                    {
                      title: 'Attach nonce exclusively to trusted script tags',
                      lines: [16, 17, 18],
                      tag: 'STRICT CSP',
                      explanation:
                        'Even if an HTML injection bug slips past escaping, injected <script> tags without the exact per-response nonce fail to execute.',
                    },
                    {
                      title: 'Enforce Strict CSP + Trusted Types sink policy',
                      lines: [25, 26, 27, 28, 29, 30],
                      tag: 'TRUSTED TYPES',
                      explanation:
                        "'strict-dynamic' delegates trust from nonced scripts without broad host allowlists; object-src 'none' & base-uri 'none' close Flash/base-tag hijacks; require-trusted-types-for 'script' rejects raw strings at innerHTML.",
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Domain-Allowlist CSPs Are Routinely Bypassed">
                  Policies like <code>script-src &apos;self&apos; https://cdn.example.com</code> fail whenever any
                  allowlisted host serves a JSON with Padding (JSONP) callback, old AngularJS template gadget, or user
                  upload. Strict CSP uses <code>&apos;nonce-...&apos; &apos;strict-dynamic&apos;</code> so host
                  allowlists are ignored by modern browsers, and <strong>Trusted Types</strong> ensures client-side{' '}
                  <code>innerHTML</code> assignments throw a <code>TypeError</code> unless wrapped by a single audited{' '}
                  <code>DOMPurify</code> policy.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Trusted Types (W3C):</strong> Historically, a codebase of 100k lines of JavaScript had hundreds
                of potential DOM XSS sinks (<code>innerHTML</code>, <code>document.write</code>,{' '}
                <code>eval</code>). Enabling <code>Content-Security-Policy: require-trusted-types-for &apos;script&apos;</code>{' '}
                shifts security review from auditing every DOM assignment to auditing the tiny handful of{' '}
                <code>trustedTypes.createPolicy(&apos;sanitize&apos;, &#123; createHTML: (s) =&gt; DOMPurify.sanitize(s) &#125;)</code>{' '}
                factories.
              </p>
            </div>
          ),
          references: [
            {
              label: 'CSP Is Dead, Long Live CSP! On the Insecurity of Whitelists and the Future of Content Security Policy',
              authors: 'L. Weichselbaum, M. Spagnuolo, S. Lekies, A. Janc',
              venue: 'ACM CCS',
              year: 2016,
            },
          ],
        },
        {
          id: 'csrf-and-fetch-metadata',
          title: 'Cross-Site Request Forgery (CSRF), Synchronizer Tokens & Fetch Metadata',
          subtitle: 'Stop untrusted sites from abusing ambient session cookies via layered browser and server checks',
          tag: '5.2 · Mechanism · State-Changing Defense',
          fragments: 1,
          takeaway:
            'Combine SameSite=Lax cookies, unforgeable Sec-Fetch-Site Fetch Metadata checks, and Synchronizer CSRF tokens on state-changing routes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="Cross-Site Form Forgery vs. Defense-in-Depth (SameSite + Sec-Fetch-Site + CSRF Token)"
                  actors={[
                    { id: 'evil', label: 'Attacker Page', sublabel: 'https://evil.example' },
                    { id: 'browser', label: 'Victim Browser', sublabel: 'Holds Bank Cookie' },
                    { id: 'bank', label: 'Bank API', sublabel: 'https://bank.example' },
                  ]}
                  steps={[
                    {
                      from: 'evil',
                      to: 'browser',
                      label: 'Auto-submits <form action="bank/transfer" method="POST">',
                      detail: 'Because SOP permits cross-origin form writes, the browser prepares a POST request toward bank.example.',
                      kind: 'fault',
                    },
                    {
                      from: 'browser',
                      to: 'bank',
                      label: 'Layer 1 (SameSite=Lax): Withholds __Host-sid cookie',
                      detail: 'Browser refuses to attach SameSite=Lax/Strict cookies on cross-site POST forms—stopping ambient cookie authentication immediately.',
                      kind: 'normal',
                    },
                    {
                      from: 'browser',
                      to: 'bank',
                      label: 'Layer 2 (Fetch Metadata): Sec-Fetch-Site: cross-site',
                      detail: 'Browser attaches forbidden header Sec-Fetch-Site: cross-site (cannot be spoofed by page JS), letting the server reject cross-site mutations with 403.',
                    },
                    {
                      from: 'bank',
                      to: 'browser',
                      label: 'Layer 3 (Synchronizer Token): Requires X-CSRF-Token == session',
                      detail: 'Even if a legacy browser omits SameSite/Sec-Fetch-Site, the attacker cannot read the same-origin CSRF token due to SOP, so the POST fails.',
                      kind: 'return',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="Why All Three Layers Matter Together">
                  <code>SameSite=Lax</code> alone still sends cookies on cross-site top-level <code>GET</code> navigations
                  (and treats sibling subdomains like <code>evil.bank.example</code> as <em>same-site</em>!). Pairing{' '}
                  <strong>Fetch Metadata</strong> (<code>Sec-Fetch-Site</code> + <code>Sec-Fetch-Mode</code>) with a
                  session-bound <strong>Synchronizer CSRF Token</strong> (or custom JSON header validated via strict CORS)
                  closes subdomain and legacy-client gaps.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Fetch Metadata (W3C):</strong> Headers prefixed with <code>Sec-</code> are{' '}
                <em>forbidden headers</em> that client JavaScript cannot forge. A lightweight middleware check: reject
                any non-<code>GET</code>/<code>HEAD</code> request when <code>Sec-Fetch-Site</code> is{' '}
                <code>cross-site</code> (unless it is an explicitly public endpoint or OAuth/OIDC callback).
              </p>
              <p>
                Beware of <strong>Login CSRF</strong> (forcing a victim to log into the attacker&apos;s account): protect
                login forms and OAuth callbacks with <code>state</code> / CSRF tokens too!
              </p>
            </div>
          ),
          references: [
            {
              label: 'W3C Fetch Metadata Request Headers',
              venue: 'W3C WebAppSec',
              year: 2023,
            },
          ],
        },
        {
          id: 'sec-5-2-check',
          title: 'Retrieval Check: XSS Sinks, Strict CSP & CSRF',
          subtitle: 'Identify which combination structurally stops DOM XSS rather than merely filtering syntax',
          tag: '5.2 · Check',
          takeaway:
            'Strict nonce CSP with Trusted Types eliminates raw-string DOM sinks and avoids CDN allowlist bypasses.',
          visual: (
            <CheckQuestion
              scenario="A single-page web application avoids server-side template echo bugs, yet client code assigns untrusted URL parameters into element.innerHTML while using a CSP header of script-src 'self' https://cdn.example.com."
              prompt="Which control directly stops this DOM XSS vulnerability and eliminates CDN allowlist bypasses?"
              options={[
                {
                  id: 'a',
                  label: 'Add HttpOnly to every session cookie',
                  detail: 'HttpOnly hides cookies from document.cookie, yet injected JS still makes authenticated requests.',
                },
                {
                  id: 'b',
                  label: 'Enforce Trusted Types plus strict nonce CSP',
                  detail: 'Blocks raw strings at innerHTML sinks via DOMPurify policies and replaces CDN lists with nonces.',
                },
                {
                  id: 'c',
                  label: 'Strip <script> tags using a client regex',
                  detail: 'HTML5 parser auto-repair and event handlers bypass regex stripping via Mutation XSS.',
                },
                {
                  id: 'd',
                  label: 'Require SameSite=Strict on authentication cookies',
                  detail: 'SameSite governs cross-site cookie attachment and never blocks same-origin DOM script execution.',
                },
              ]}
              correctId="b"
              explanation="DOM XSS executes inside the same origin when untrusted data reaches a sink like innerHTML. Enforcing Trusted Types (require-trusted-types-for 'script') blocks unverified strings at DOM sinks, while a strict 'nonce-...' 'strict-dynamic' CSP avoids JSONP/gadget bypasses present in domain allowlists."
            />
          ),
          notes: (
            <div>
              <p>
                Notice how each defense aligns to its trust boundary: <code>SameSite</code> and{' '}
                <code>Sec-Fetch-Site</code> guard cross-site requests; <code>HttpOnly</code> guards cookie exfiltration;
                and <code>Trusted Types</code> + <code>DOMPurify</code> + strict nonce <code>CSP</code> guard DOM
                execution sinks.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
