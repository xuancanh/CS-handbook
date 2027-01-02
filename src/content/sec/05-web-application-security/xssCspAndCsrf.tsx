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

function XssVsCsrfContrastSvg() {
  return (
    <svg
      viewBox="0 0 840 318"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of Cross-Site Scripting (XSS) running attacker JavaScript inside the bank tab versus Cross-Site Request Forgery (CSRF) forging a request from an external tab, plus a tiny escaped vs unescaped HTML trace"
    >
      <defs>
        <marker id="xc-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="xc-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="302"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        XSS vs. CSRF Side-by-Side: Where Does the Attacker Act?
      </text>

      {/* Left: XSS */}
      <rect x="26" y="46" width="384" height="156" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="42" y="68" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        XSS: Attacker Code Runs INSIDE the Bank Tab
      </text>
      <rect x="42" y="80" width="352" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="54" y="100" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Tab: https://mybank.example (trusted origin)
      </text>
      <text x="54" y="118" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Runs: &lt;img src=x onerror=&quot;stealData()&quot;&gt;
      </text>
      <text x="54" y="132" fontSize="8.8" fill="var(--text-secondary)">
        Bypasses SOP because script runs as mybank.example!
      </text>
      <rect x="42" y="148" width="352" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="54" y="166" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Defenses:
      </text>
      <text x="108" y="166" fontSize="9.1" fill="var(--text-secondary)">
        HTML escaping, DOMPurify, Trusted Types,
      </text>
      <text x="54" y="181" fontSize="9.1" fill="var(--text-secondary)">
        and Strict Nonce CSP (Content Security Policy).
      </text>

      {/* Right: CSRF */}
      <rect x="430" y="46" width="384" height="156" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="446" y="68" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        CSRF: Evil Tab Forges a Request TO the Bank
      </text>
      <rect x="446" y="80" width="154" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="523" y="102" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        evil.example
      </text>
      <text x="523" y="119" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Hidden POST form
      </text>
      <line x1="600" y1="109" x2="640" y2="109" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#xc-arr-warn)" />
      <text x="620" y="99" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        +cookie?
      </text>
      <rect x="644" y="80" width="154" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="721" y="102" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        mybank.example
      </text>
      <text x="721" y="119" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Cannot read reply
      </text>
      <rect x="446" y="148" width="352" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="458" y="166" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Defenses:
      </text>
      <text x="512" y="166" fontSize="9.1" fill="var(--text-secondary)">
        SameSite=Lax cookies, Sec-Fetch-Site
      </text>
      <text x="458" y="181" fontSize="9.1" fill="var(--text-secondary)">
        header check, and secret Synchronizer CSRF Token.
      </text>

      {/* Bottom Concrete Worked Trace */}
      <rect x="26" y="216" width="788" height="80" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="236" fontSize="10" fontWeight="700" fill="var(--accent)">
        Tiny Worked Trace — Reflected XSS Input: ?name=&lt;img src=x onerror=alert(1)&gt;
      </text>
      <text x="40" y="256" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        UNSAFE (raw): &lt;h1&gt;Hello, &lt;img src=x onerror=alert(1)&gt;&lt;/h1&gt; -&gt; Browser RUNS alert(1)!
      </text>
      <text x="40" y="276" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        SAFE (escaped): &lt;h1&gt;Hello, &amp;lt;img src=x onerror=alert(1)&amp;gt;&lt;/h1&gt; -&gt; Prints harmless text.
      </text>
      <text x="40" y="291" fontSize="8.8" fill="var(--text-muted)">
        One character swap (&lt; becomes &amp;lt;) keeps user data inside the text node instead of creating a new HTML tag.
      </text>
    </svg>
  );
}

export const xssCspAndCsrfTopic: Topic = {
  id: 'xss-csp-and-csrf',
  number: '6.2',
  title: 'XSS, Trusted Types, Strict CSP & CSRF',
  summary:
    'Eliminate Cross-Site Scripting (XSS) across Reflected, Stored, and DOM sinks with context-aware encoding, DOMPurify, Trusted Types, and strict nonce Content Security Policy (CSP), and defeat Cross-Site Request Forgery (CSRF) via Synchronizer Tokens, SameSite, and Sec-Fetch-Site.',
  status: 'ready',
  sections: [
    {
      id: 'xss-trusted-types-csp-csrf',
      number: '6.2',
      title: 'XSS, Trusted Types, CSP & CSRF',
      depth: 'mechanism',
      summary:
        'Trace how untrusted strings cross HTML and DOM parser boundaries, why regex strip filters break, how Trusted Types + strict nonce CSP contain sink abuse, and how Fetch Metadata complements CSRF tokens.',
      prerequisites: ['6.1'],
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
          id: 'xss-csrf-onramp-primer',
          title: 'Start Here: Plain-English Guide to XSS & CSRF Defenses',
          subtitle: 'One attacks from inside the trusted tab; the other tricks your browser from outside',
          tag: '6.2 · Concept · Zero-Jargon On-Ramp',
          fragments: 1,
          takeaway:
            'XSS injects runnable JavaScript into your origin; CSRF abuses ambient cookies from another site. Every defense below targets one of those two exact failure modes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem' }}>
              <Fragment index={0}>
                <XssVsCsrfContrastSvg />
              </Fragment>
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.65rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      XSS Defense Terms (Plain English)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>Reflected / Stored / DOM XSS:</strong> Whether the injected script bounces off one URL
                      response (<em>Reflected</em>), hides in a database comment for everyone (<em>Stored</em>), or gets
                      written into the page by browser JS (<em>DOM</em>).{' '}
                      <strong>HTML Parser vs. Regex:</strong> Simple text search-and-replace (regex) fails because the
                      browser&apos;s HTML parser silently fixes broken tags into executable code.{' '}
                      <strong>DOMPurify:</strong> A library using a real HTML parser to keep only safe tags/attributes.{' '}
                      <strong>Trusted Types:</strong> Browser lock rejecting raw strings at risky sinks like{' '}
                      <code>innerHTML</code>. <strong>Strict Nonce CSP:</strong> Response header giving each legitimate{' '}
                      <code>&lt;script&gt;</code> a fresh random secret (&ldquo;nonce&rdquo; = number used once).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      CSRF Defense Terms (Plain English)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>CSRF:</strong> An attacker&apos;s site triggers a state-changing request (like transferring
                      money) to your bank while your browser auto-attaches your login cookie.{' '}
                      <strong>Synchronizer Token:</strong> A random secret stored in the user&apos;s session and echoed
                      in a hidden form field or header—another origin cannot read it because of SOP.{' '}
                      <strong>SameSite:</strong> Cookie rule telling the browser not to send session cookies on
                      cross-site form POSTs or background fetches.{' '}
                      <strong>Sec-Fetch-Site (Fetch Metadata):</strong> An unforgeable header the browser adds (
                      <code>same-origin</code>, <code>same-site</code>, or <code>cross-site</code>) so servers can
                      reject cross-site mutations immediately.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Before diving into parser details and server code, compare the two boxes side by side. On the{' '}
                <strong>left (red box — XSS)</strong>, the attacker somehow smuggles JavaScript <em>into</em> the
                trusted <code>mybank.example</code> tab. Because it runs inside the bank&apos;s own origin, the
                Same-Origin Policy treats it as the bank! On the <strong>right (amber box — CSRF)</strong>, the attacker
                never runs code inside the bank tab—instead, <code>evil.example</code> silently submits a hidden form{' '}
                <em>toward</em> the bank and hopes your browser attaches your login cookie.
              </p>
              <p>
                Now read the <strong>tiny worked trace</strong> across the bottom. Suppose a profile page greets users
                using the URL query parameter <code>?name=...</code>, and Alice clicks a link containing{' '}
                <code>&lt;img src=x onerror=alert(1)&gt;</code>. In the <strong>UNSAFE</strong> line, the server drops
                that text raw into HTML, so the browser creates a real broken image tag and executes{' '}
                <code>onerror=alert(1)</code>. In the <strong>SAFE</strong> line, HTML escaping turns <code>&lt;</code>{' '}
                into <code>&amp;lt;</code> and <code>&gt;</code> into <code>&amp;gt;</code>, so the browser displays
                plain literal text and executes nothing. Advance the fragment to review all plain-English definitions
                for Section 6.2 on-canvas before we trace the three XSS paths.
              </p>
            </div>
          ),
        },
        {
          id: 'xss-taxonomy-and-sinks',
          title: 'XSS Taxonomy & Why Regex Sanitizers Fail Against HTML Parsers',
          subtitle: 'Reflected, Stored, and Document Object Model (DOM) XSS share one root cause: untrusted data crossing into an execution sink',
          tag: '6.2 · Mechanism · Parser Boundaries',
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
                <Callout kind="invariant" title="Context Determines Encoding (Plus Tiny mXSS Bypass Trace)">
                  HTML body text, quoted attributes, <code>href</code> URLs (block <code>javascript:</code>), and inline{' '}
                  <code>&lt;script&gt;</code> JSON follow different grammar rules. A naive regex stripping{' '}
                  <code>&lt;script&gt;</code> misses <code>&lt;img src=x onerror=alert(1)&gt;</code> and auto-repaired{' '}
                  <strong>Mutation XSS (mXSS)</strong> tricks like{' '}
                  <code>&lt;noscript&gt;&lt;p title=&quot;&lt;/noscript&gt;&lt;img src=x onerror=alert(1)&gt;&quot;&gt;</code>
                  . Use <code>textContent</code> for plain text and <strong>DOMPurify</strong> for rich HTML.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Reveal the four steps in the derivation card one at a time. Notice that Steps 1, 2, and 3 only differ
                in <em>how the bad string arrives</em>:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Reflected XSS):</strong> Bounces immediately off a single HTTP request (e.g., a search
                  query echoed in <code>&quot;No results for ...&quot;</code>). The attacker sends a crafted link to
                  the victim.
                </li>
                <li>
                  <strong>Step 2 (Stored XSS):</strong> Gets saved in a database (like a forum comment or ticket title)
                  and fires automatically for <em>every</em> user who views that page—no special link required.
                </li>
                <li>
                  <strong>Step 3 (DOM XSS):</strong> The server sends completely clean HTML! Instead, client-side
                  JavaScript reads an untrusted <em>source</em> (such as <code>location.hash</code> after{' '}
                  <code>#</code>) and assigns it into a dangerous <em>sink</em> (such as <code>el.innerHTML</code>,{' '}
                  <code>eval()</code>, or a <code>javascript:</code> link URL).
                </li>
                <li>
                  <strong>Step 4 (Regex vs. DOMPurify):</strong> Why not just strip <code>&lt;script&gt;</code> with a
                  regex? Because browsers run the forgiving HTML5 tree-builder state machine. Malformed nesting, HTML
                  entity decoding inside attributes, or switching namespaces (<code>&lt;svg&gt;</code>,{' '}
                  <code>&lt;math&gt;</code>, <code>&lt;noscript&gt;</code>) can cause a string that looked harmless
                  before insertion to mutate into an executable tag during parsing (<strong>mXSS</strong>).
                </li>
              </ul>
              <p>
                Look at the callout below: whenever you only need plain text, use auto-escaping templates (React JSX
                text nodes, Jinja2 autoescape) or <code>el.textContent</code>. When rich HTML is truly required, pass it
                through <strong>DOMPurify</strong> right before DOM insertion—or isolate it inside a sandboxed{' '}
                <code>&lt;iframe sandbox&gt;</code> on a separate origin.
              </p>
            </div>
          ),
        },
        {
          id: 'trusted-types-and-strict-csp',
          title: 'Trusted Types & Strict Nonce Content Security Policy (CSP)',
          subtitle: 'Lock down DOM injection sinks at compile/runtime and retire bypassable domain allowlists',
          tag: '6.2 · Internals · W3C CSP Level 3',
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
                Click through the four highlighted steps in <code>profile_handler.py</code> from top to bottom. Even
                when developers try hard to escape output, bugs sneak in—so modern browsers add two safety nets: a{' '}
                <strong>Strict Nonce CSP</strong> header and <strong>Trusted Types</strong>.
              </p>
              <ol>
                <li>
                  <strong>Step 1 (line 8 — Mint a fresh nonce):</strong> A <em>nonce</em> (&ldquo;number used
                  once&rdquo;) is a random unguessable token generated fresh on every single HTTP response via{' '}
                  <code>secrets.token_urlsafe(16)</code>. Never hardcode it or share it in a public CDN cache!
                </li>
                <li>
                  <strong>Step 2 (lines 9–22 — Safe template binding):</strong> Passing <code>name=display_name</code>{' '}
                  lets Jinja2 auto-escape HTML characters safely. Never concatenate user input into the template string
                  with a Python f-string, because an attacker entering <code>&#123;&#123; 7*7 &#125;&#125;</code> could
                  trigger <strong>Server-Side Template Injection (SSTI)</strong> on the server itself.
                </li>
                <li>
                  <strong>Step 3 (lines 16–18 — Tag trusted scripts):</strong> Only our server&apos;s own{' '}
                  <code>&lt;script nonce=&quot;...&quot;&gt;</code> tag receives the secret nonce. An injected{' '}
                  <code>&lt;script&gt;</code> tag lacks the matching nonce, so the browser refuses to execute it.
                </li>
                <li>
                  <strong>Step 4 (lines 25–30 — Strict CSP + Trusted Types):</strong> <code>&apos;strict-dynamic&apos;</code>{' '}
                  lets a trusted nonced script load its own child scripts cleanly without fragile CDN domain lists.{' '}
                  <code>object-src &apos;none&apos;</code> blocks legacy plugin tags, <code>base-uri &apos;none&apos;</code>{' '}
                  blocks hijacking relative script URLs via <code>&lt;base href=...&gt;</code>, and{' '}
                  <code>require-trusted-types-for &apos;script&apos;</code> forces dangerous DOM sinks like{' '}
                  <code>innerHTML</code> to throw a <code>TypeError</code> unless fed a verified{' '}
                  <code>TrustedHTML</code> object from a single audited policy (for example, wrapping{' '}
                  <code>DOMPurify.sanitize(s)</code>).
                </li>
              </ol>
              <p>
                Notice the pitfall callout: older domain-allowlist CSPs break whenever an allowed CDN hosts a{' '}
                <strong>JSONP</strong> endpoint (a script tag that echoes a caller-chosen function name) or a user file
                upload. Nonces + Trusted Types eliminate both blind spots at once.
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
          tag: '6.2 · Mechanism · State-Changing Defense',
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
                Follow the four arrows in the diagram to see how modern web apps stop <strong>CSRF</strong> using three
                independent layers instead of betting everything on one header:
              </p>
              <ol>
                <li>
                  <strong>Arrow 1 (The attack launches):</strong> Alice visits <code>https://evil.example</code> while
                  logged into her bank. The attacker page contains a hidden HTML form that auto-submits a{' '}
                  <code>POST</code> request to <code>bank.example/transfer</code>.
                </li>
                <li>
                  <strong>Arrow 2 (Layer 1 — <code>SameSite=Lax</code>):</strong> Because the bank set its{' '}
                  <code>__Host-sid</code> cookie with <code>SameSite=Lax</code>, Alice&apos;s browser refuses to attach
                  the session cookie on that cross-site <code>POST</code>. The request arrives logged out.
                </li>
                <li>
                  <strong>Arrow 3 (Layer 2 — <code>Sec-Fetch-Site</code> Fetch Metadata):</strong> Headers starting with{' '}
                  <code>Sec-</code> are <em>forbidden headers</em>—page JavaScript cannot create or fake them. The
                  browser stamps <code>Sec-Fetch-Site: cross-site</code> on the request, letting a simple server
                  middleware reject any non-<code>GET</code>/<code>HEAD</code> cross-site request with{' '}
                  <code>403 Forbidden</code> (except explicitly public endpoints like OAuth callbacks).
                </li>
                <li>
                  <strong>Arrow 4 (Layer 3 — Synchronizer CSRF Token):</strong> The bank generates a random secret tied
                  to Alice&apos;s session and requires it in a hidden form field or <code>X-CSRF-Token</code> header.
                  Even on an older browser without <code>SameSite</code> or Fetch Metadata, SOP prevents{' '}
                  <code>evil.example</code> from reading that token.
                </li>
              </ol>
              <p>
                Watch out for one sneaky edge case called <strong>Login CSRF</strong>: forcing Alice&apos;s browser to
                silently log into the <em>attacker&apos;s</em> account (for instance, so she saves a credit card or
                searches sensitive terms inside the attacker&apos;s account). Protect login forms and OAuth callbacks
                with CSRF / <code>state</code> tokens too!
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
          tag: '6.2 · Check',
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
                Match each control to its exact trust boundary. In the scenario, untrusted URL data flows straight into{' '}
                <code>element.innerHTML</code> (a <strong>DOM XSS</strong> sink), and the existing CSP relies on a
                bypassable CDN domain allowlist.
              </p>
              <p>
                Only <strong>(b)</strong> directly fixes both weaknesses: <strong>Trusted Types</strong> blocks raw
                strings at <code>innerHTML</code> unless sanitized through a <code>DOMPurify</code> policy, and{' '}
                <strong>strict nonce CSP</strong> replaces the fragile CDN list with per-response cryptographic nonces.
                By contrast, <strong>(a)</strong> <code>HttpOnly</code> only stops reading <code>document.cookie</code>
                (injected JS still acts inside the session), <strong>(c)</strong> regex stripping loses to event
                handlers and mXSS, and <strong>(d)</strong> <code>SameSite=Strict</code> only stops cross-site cookie
                sending (CSRF), not scripts already running inside the same origin.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
