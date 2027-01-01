import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';
import { WebWorkerIsolationLab } from './labs/WebWorkerIsolationLab';

function CspAllowlistVsStrictSvg() {
  return (
    <svg
      viewBox="0 0 820 216"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Content Security Policy comparison: domain allowlists fail against JSONP and script gadgets, whereas cryptographic nonces with strict-dynamic propagate trust only from server-authenticated scripts"
    >
      <rect x="12" y="10" width="796" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Content Security Policy (CSP) Evolution: Brittle Host Allowlists vs. Nonce + &apos;strict-dynamic&apos;
      </text>

      {/* Legacy Allowlist */}
      <rect x="28" y="46" width="374" height="146" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="44" y="67" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Legacy Host Allowlist (Easily Bypassed)
      </text>
      <text x="44" y="84" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        script-src &apos;self&apos; https://trusted-cdn.com
      </text>
      <rect x="44" y="96" width="342" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="215" y="118" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        &lt;script src=&quot;.../jsonp?cb=alert(1)&quot;&gt; -&gt; RUNS!
      </text>
      <rect x="44" y="138" width="342" height="42" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="215" y="155" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        JSONP (JSON with Padding) endpoints,
      </text>
      <text x="215" y="170" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        open redirects, or Angular script gadgets bypass it
      </text>

      {/* Nonce + strict-dynamic */}
      <rect x="418" y="46" width="374" height="146" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="67" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Strict CSP Level 3 (Nonce + &apos;strict-dynamic&apos;)
      </text>
      <text x="434" y="84" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        script-src &apos;nonce-R4nd0m&apos; &apos;strict-dynamic&apos;
      </text>
      <rect x="434" y="96" width="342" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="605" y="118" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Injected &lt;script src=...&gt; (no nonce) -&gt; BLOCKED!
      </text>
      <rect x="434" y="138" width="342" height="42" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="605" y="155" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        128-bit single-use nonce root dynamically loads
      </text>
      <text x="605" y="170" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        child script bundles transitively
      </text>
    </svg>
  );
}

function SpectreProcessSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Spectre side-channel threat model: if cross-origin bytes share the same renderer process, speculative CPU execution leaks secrets into L1/L3 cache lines timed via SharedArrayBuffer or microsecond performance.now"
    >
      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Same-Origin Policy (SOP) Needed Hardware Isolation: Spectre Transient Execution Side Channel
      </text>

      {/* Step 1 */}
      <rect x="28" y="48" width="238" height="132" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="147" y="69" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        1. Co-Resident Process Memory
      </text>
      <rect x="42" y="80" width="210" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="147" y="104" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        evil.com + bank.com/secret
      </text>
      <text x="147" y="142" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Cross-origin bytes loaded via
      </text>
      <text x="147" y="157" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        &lt;img&gt;, &lt;iframe&gt;, or window.open
      </text>

      {/* Step 2 */}
      <rect x="290" y="48" width="240" height="132" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="410" y="69" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        2. CPU Speculative Leak
      </text>
      <rect x="304" y="80" width="212" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="410" y="104" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        probe[secretByte * 4096]
      </text>
      <text x="410" y="142" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Central Processing Unit (CPU)
      </text>
      <text x="410" y="157" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        loads secret bit into L1/L3 cache
      </text>

      {/* Step 3 */}
      <rect x="554" y="48" width="238" height="132" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="673" y="69" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        3. High-Res Clock Measures Hit
      </text>
      <rect x="568" y="80" width="210" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="673" y="104" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">
        SAB counter / ~5 µs timer
      </text>
      <text x="673" y="142" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Cache hit (~1 ns) vs miss (~80 ns)
      </text>
      <text x="673" y="157" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        reconstructs arbitrary RAM!
      </text>
    </svg>
  );
}

export const browserSecurityAndIsolationTopic: Topic = {
  id: 'browser-security-and-isolation',
  number: '7.2',
  title: 'Browser Security: CSP, Trusted Types & Cross-Origin Isolation',
  summary:
    'Preventing Cross-Site Scripting (XSS) via Content Security Policy (CSP) nonces and strict-dynamic, enforcing DOM sink safety with Trusted Types, and unlocking SharedArrayBuffer via COOP/COEP.',
  status: 'ready',
  sections: [
    {
      id: 'csp-and-trusted-types',
      number: '7.2.1',
      title: "Content Security Policy (CSP) 'strict-dynamic' & Trusted Types",
      depth: 'mechanism',
      summary:
        'Why host allowlists collapse under JSONP/script gadgets, how cryptographic nonces + strict-dynamic authorize transitive loaders, and how Trusted Types enforce DOM XSS sink safety.',
      terms: [
        'Content Security Policy (CSP)',
        'strict-dynamic',
        'Cross-Site Scripting (XSS)',
        'Trusted Types',
      ],
      slides: [
        {
          id: 'csp-allowlist-bypass-to-strict-dynamic',
          title: "Content Security Policy (CSP) Evolution: Why Host Allowlists Fail & How 'strict-dynamic' Works",
          subtitle:
            'Replacing fragile Uniform Resource Locator (URL) domain allowlists with cryptographic per-response nonces to stop Cross-Site Scripting (XSS)',
          tag: 'Mechanism · Script Execution Control',
          fragments: 2,
          takeaway:
            "Per-request cryptographic nonces paired with 'strict-dynamic' eliminate brittle host allowlists while automatically trusting child scripts appended by an already-trusted root script.",
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CspAllowlistVsStrictSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Content Security Policy (CSP) Allowlists Fail
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>Content Security Policy (CSP)</strong> is a Hypertext Transfer Protocol (HTTP) response
                      header telling the browser which scripts a page may execute. A Google study found over 94% of
                      host-allowlist policies were bypassable: if an allowlisted domain hosts a{' '}
                      <strong>JSON with Padding (JSONP)</strong> endpoint (a legacy API wrapping JSON in a
                      caller-chosen JS callback), an open redirect, or <strong>script gadgets</strong> (benign library
                      code such as Angular template attributes triggered by injected HTML), Cross-Site Scripting (XSS)
                      runs from a trusted URL.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. How &apos;strict-dynamic&apos; &amp; Nonces Compose
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Pairing <code>&apos;strict-dynamic&apos;</code> with a{' '}
                      <strong>128-bit cryptographic nonce</strong> (an unpredictable, single-use random token generated
                      fresh per HTTP response, never cached in static HTML!) causes modern browsers to{' '}
                      <strong>ignore</strong> domain allowlists and <code>&apos;unsafe-inline&apos;</code>—while
                      letting trusted root scripts dynamically load child bundles via{' '}
                      <code>document.createElement(&apos;script&apos;)</code> into the{' '}
                      <strong>Document Object Model (DOM)</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B in <code>CspAllowlistVsStrictSvg</code> above:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Legacy Host Allowlist):</strong> Saying{' '}
                  <code>script-src &apos;self&apos; https://trusted-cdn.com</code> trusts <em>every</em> endpoint on
                  that CDN. If an attacker injects{' '}
                  <code>&lt;script src=&quot;.../jsonp?cb=alert(1)&quot;&gt;</code>, the browser sees a whitelisted
                  host and executes the attacker&apos;s callback. Similarly, script gadgets (like Angular template
                  directives) let injected HTML trigger code already sitting inside a whitelisted library.
                </li>
                <li>
                  <strong>Panel B (Strict CSP Level 3):</strong> The server stamps a fresh, unpredictable{' '}
                  <strong>128-bit cryptographic nonce</strong> onto both the HTTP header (
                  <code>&apos;nonce-R4nd0m&apos;</code>) and its legitimate <code>&lt;script nonce=&quot;R4nd0m&quot;&gt;</code>{' '}
                  tags. Any attacker-injected <code>&lt;script&gt;</code> tag lacks that nonce and is blocked—even if
                  it points to a CDN. Meanwhile, <code>&apos;strict-dynamic&apos;</code> tells the browser to
                  transitively trust child bundles created programmatically by that already-authenticated root script.
                </li>
              </ul>
              <p>
                Critical invariant: a CSP nonce MUST be freshly generated on every HTTP response and never baked into a
                static Content Delivery Network (CDN)-cached HTML file—otherwise an attacker simply reads the static
                nonce and injects <code>&lt;script nonce=&quot;leaked&quot;&gt;</code>.
              </p>
              <Callout kind="pitfall" title="Do Not Forget base-uri 'none' and object-src 'none'">
                Even with a strict nonce policy, omitting <code>base-uri &apos;none&apos;</code> lets an HTML injection
                insert <code>&lt;base href=&quot;https://evil.example/&quot;&gt;</code>, redirecting relative nonced
                scripts (<code>&lt;script nonce=&quot;...&quot; src=&quot;/app.js&quot;&gt;</code>) to an attacker
                host! Likewise, always set <code>object-src &apos;none&apos;</code> to block legacy plugin execution.
              </Callout>
            </>
          ),
          terms: ['Content Security Policy (CSP)', 'strict-dynamic', 'Cryptographic Nonce'],
          references: [
            {
              label: 'CSP Is Dead, Long Live CSP! On the Insecurity of Whitelists and the Future of Content Security Policy',
              authors: 'Weichselbaum, L., Spagnuolo, M., Lekies, S., & Janc, A.',
              venue: 'ACM CCS (Conference on Computer and Communications Security)',
              year: 2016,
            },
            {
              label: 'Content Security Policy Level 3',
              authors: 'West, M. & W3C WebAppSec WG',
              venue: 'W3C Working Draft / w3c.github.io/webappsec-csp',
              year: 2025,
            },
          ],
        },
        {
          id: 'trusted-types-dom-xss-sinks',
          title: 'Trusted Types: Locking Down DOM XSS Injection Sinks',
          subtitle:
            'Why CSP script-src cannot stop Document Object Model (DOM)-based Cross-Site Scripting (XSS) via innerHTML, eval(), or script.src—and how Typed Sinks solve it',
          tag: 'Mechanism · DOM Sink Enforcement',
          fragments: 2,
          takeaway:
            "require-trusted-types-for 'script' rejects raw string assignments to dangerous DOM sinks with a TypeError, forcing all payloads through auditable TrustedTypePolicy factories.",
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="Trusted Types Enforcement on el.innerHTML = payload"
                actors={[
                  { id: 'app', label: 'Application JS', sublabel: 'Already nonced!' },
                  { id: 'policy', label: 'TrustedTypePolicy', sublabel: 'createPolicy("app")' },
                  { id: 'gate', label: 'Browser Sink Gate', sublabel: "require-trusted-types-for 'script'" },
                  { id: 'dom', label: 'DOM Parser', sublabel: 'el.innerHTML / eval' },
                ]}
                steps={[
                  {
                    from: 'app',
                    to: 'gate',
                    label: 'el.innerHTML = "<img onerror=...>" (string)',
                    detail: 'Buggy client-side code passes an untrusted query param directly into innerHTML.',
                    cost: 'raw string',
                    kind: 'fault',
                  },
                  {
                    from: 'gate',
                    to: 'app',
                    label: 'THROW TypeError (Blocked!)',
                    detail: 'Browser checks type before Hypertext Markup Language (HTML) parsing: raw string is NOT TrustedHTML.',
                    cost: '0 parses',
                    kind: 'fault',
                  },
                  {
                    from: 'app',
                    to: 'policy',
                    label: 'sanitizer.createHTML(input)',
                    detail: 'Untrusted input passes through DOMPurify (HTML sanitizer stripping executable tags/attributes) inside a TrustedTypePolicy.',
                    cost: 'audited boundary',
                  },
                  {
                    from: 'policy',
                    to: 'dom',
                    label: 'el.innerHTML = TrustedHTML',
                    detail: 'Gate verifies the branded TrustedHTML instance and safely parses sanitized markup.',
                    cost: 'type-safe commit',
                    kind: 'return',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Shrinking the Security Audit Surface
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Without Trusted Types, an XSS audit must inspect every <code>innerHTML</code>,{' '}
                      <code>outerHTML</code>, <code>document.write</code>, <code>eval</code>, and{' '}
                      <code>script.src</code> injection sink across megabytes of bundled code. With{' '}
                      <code>trusted-types app-sanitizer</code>, reviewers only audit the single{' '}
                      <code>trustedTypes.createPolicy(...)</code> factory wrapping a sanitizer like{' '}
                      <strong>DOMPurify</strong> (an HTML sanitizer that strips executable tags and{' '}
                      <code>onerror</code> attributes)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Three Branded Sink Types
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>TrustedHTML</strong> guards HTML markup sinks (<code>innerHTML</code>),{' '}
                      <strong>TrustedScript</strong> guards code execution sinks (<code>eval</code>,{' '}
                      <code>new Function</code>), and <strong>TrustedScriptURL</strong> guards script loaders (
                      <code>script.src</code>, <code>new Worker(url)</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the four steps in the <code>SequenceDiagram</code> above to see why CSP <code>script-src</code>{' '}
                alone cannot stop DOM-based XSS. Your legitimate application bundle already holds a valid nonce, so CSP
                lets it run. Look at what happens if a buggy component writes an untrusted query parameter straight into{' '}
                <code>el.innerHTML</code>:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Raw String Assignment):</strong> Application JS passes the raw string{' '}
                  <code>&quot;&lt;img onerror=...&gt;&quot;</code> toward the DOM Parser.
                </li>
                <li>
                  <strong>Step 2 (Browser Sink Gate Rejects):</strong> Highlighted in red—because{' '}
                  <code>require-trusted-types-for &apos;script&apos;</code> is active, the browser checks the runtime
                  type <em>before</em> parsing any HTML and immediately throws a <code>TypeError</code>.
                </li>
                <li>
                  <strong>Step 3 (Policy Sanitization):</strong> Application code routes the untrusted string through{' '}
                  <strong>DOMPurify</strong> inside a centralized <code>TrustedTypePolicy</code>, which strips
                  executable tags/attributes and mints a branded <code>TrustedHTML</code> object.
                </li>
                <li>
                  <strong>Step 4 (Type-Safe Commit):</strong> The Browser Sink Gate verifies that branded{' '}
                  <code>TrustedHTML</code> instance and commits the sanitized markup to the DOM.
                </li>
              </ol>
            </>
          ),
          terms: ['Trusted Types', 'DOM XSS Sink', 'TrustedHTML'],
          references: [
            {
              label: 'Trusted Types W3C Specification',
              authors: 'Kotowicz, K., West, M., & W3C WebAppSec WG',
              venue: 'w3c.github.io/trusted-types/dist/spec',
              year: 2025,
            },
            {
              label: 'Prevent DOM-Based XSS Vulnerabilities With Trusted Types',
              authors: 'Kotowicz, K.',
              venue: 'web.dev/articles/trusted-types',
              year: 2024,
            },
          ],
        },
        {
          id: 'csp-headers-bash-walkthrough',
          title: 'Auditing Production CSP & Trusted Types Response Headers',
          subtitle:
            'Inspecting Hypertext Transfer Protocol (HTTP) security directives, Reporting-Endpoints telemetry, and safe Report-Only rollout',
          tag: 'Mechanism · Production Headers',
          fragments: 0,
          takeaway:
            'Deploy strict CSP and Trusted Types in Content-Security-Policy-Report-Only first, monitor violation telemetry, and lock down object-src and base-uri alongside script-src.',
          visual: (
            <CodeWalkthrough
              title="Inspecting Strict CSP + Trusted Types HTTP Headers via curl"
              filename="audit-csp-headers.sh"
              language="bash"
              code={`curl -sI https://app.example.com/dashboard | grep -iE 'content-security|reporting'
# HTTP/2 200
# Reporting-Endpoints: csp-endpoint="https://app.example.com/csp-reports"
# Content-Security-Policy:
#   script-src 'nonce-9f8e7d6c5b4a' 'strict-dynamic' https: 'unsafe-inline';
#   object-src 'none';
#   base-uri 'none';
#   require-trusted-types-for 'script';
#   trusted-types dompurify nextjs#bundler;
#   report-to csp-endpoint`}
              steps={[
                {
                  title: '1. Nonce + strict-dynamic + Backwards Fallback',
                  lines: [4, 5],
                  tag: 'CSP Level 3',
                  explanation:
                    "In CSP Level 3 browsers, 'strict-dynamic' + 'nonce-...' automatically causes the browser to ignore both 'unsafe-inline' and https:. Those two tokens remain solely as harmless fallbacks for legacy CSP1/2 user agents.",
                },
                {
                  title: '2. Closing Non-Script Injection Vectors',
                  lines: [6, 7],
                  tag: 'Hardening',
                  explanation:
                    "object-src 'none' prevents plugin-based XSS (<object>/<embed>), and base-uri 'none' stops injected <base href> tags from hijacking relative script URLs.",
                },
                {
                  title: '3. Enforcing Trusted Types Policies',
                  lines: [8, 9],
                  tag: 'DOM Sinks',
                  explanation:
                    "require-trusted-types-for 'script' activates DOM sink type checking; trusted-types dompurify nextjs#bundler whitelists only those named policy factories (blocking arbitrary createPolicy() calls).",
                },
                {
                  title: '4. Staged Report-Only Telemetry',
                  lines: [3, 10],
                  tag: 'Rollout',
                  explanation:
                    'Before switching to blocking mode, ship the identical policy under Content-Security-Policy-Report-Only with Reporting-Endpoints to catch legitimate third-party scripts or unsanitized sinks in production.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through lines 1–10 in the <code>CodeWalkthrough</code> above using the step buttons to inspect how
                a production-grade response header layers four defenses:
              </p>
              <ol>
                <li>
                  <strong>Lines 4–5 (Strict Script Gate):</strong> Modern CSP Level 3 browsers honor{' '}
                  <code>&apos;nonce-...&apos; &apos;strict-dynamic&apos;</code> and automatically ignore{' '}
                  <code>https:</code> and <code>&apos;unsafe-inline&apos;</code>—which stay solely as backwards
                  compatibility for ancient browsers that lack nonce support.
                </li>
                <li>
                  <strong>Lines 6–7 (Non-Script Vectors):</strong> <code>object-src &apos;none&apos;</code> blocks legacy
                  plugin embeds, while <code>base-uri &apos;none&apos;</code> prevents an injected{' '}
                  <code>&lt;base href&gt;</code> tag from rewriting relative script paths.
                </li>
                <li>
                  <strong>Lines 8–9 (Trusted Types Lockdown):</strong> Listing explicit policy names (
                  <code>trusted-types dompurify nextjs#bundler;</code>) is crucial—without it, rogue third-party code
                  could call <code>trustedTypes.createPolicy(&apos;bypass&apos;, &#123; createHTML: (s) =&gt; s &#125;)</code>{' '}
                  and sidestep sanitization!
                </li>
                <li>
                  <strong>Lines 3 &amp; 10 (Safe Rollout):</strong> Start with{' '}
                  <code>Content-Security-Policy-Report-Only</code> pointing <code>report-to</code> at{' '}
                  <code>Reporting-Endpoints</code> so real user traffic reports violations without breaking the site.
                </li>
              </ol>
            </>
          ),
          terms: ['Content-Security-Policy-Report-Only', 'Reporting-Endpoints', 'base-uri'],
          references: [
            {
              label: 'W3C Reporting API',
              authors: 'Cleland, I. & W3C Web Performance WG',
              venue: 'w3c.github.io/reporting',
              year: 2024,
            },
            {
              label: 'Strict CSP Adoption Guide',
              authors: 'Google Web.dev Security Team',
              venue: 'web.dev/articles/strict-csp',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-csp-trusted-types',
          title: 'Diagnostic Check: CSP strict-dynamic & Trusted Types Enforcement',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            "'strict-dynamic' ignores domain allowlists while trusting child scripts of nonced roots; Trusted Types stops raw string DOM XSS sinks before HTML parsing.",
          visual: (
            <CheckQuestion
              scenario="A server returns Content-Security-Policy: script-src 'nonce-xyz123' 'strict-dynamic' https://cdn.example; object-src 'none'; base-uri 'none'; require-trusted-types-for 'script'. An attacker injects <script src='https://cdn.example/jsonp?cb=steal'></script> into HTML, while an already-nonced widget executes box.innerHTML = location.search."
              prompt="How does a modern browser enforce this policy on both actions?"
              options={[
                {
                  id: 'a',
                  label: "The injected cdn.example script is BLOCKED (no nonce, allowlist ignored by 'strict-dynamic'); box.innerHTML throws TypeError via Trusted Types",
                  detail: "'strict-dynamic' disables host allowlists, and raw strings cannot enter innerHTML.",
                },
                {
                  id: 'b',
                  label: 'The injected cdn.example script RUNS because https://cdn.example is allowlisted; box.innerHTML runs silently',
                  detail: 'Host allowlists take precedence over nonces in CSP Level 3.',
                },
                {
                  id: 'c',
                  label: 'Both actions are allowed because https://cdn.example is trusted and box.innerHTML runs inside a nonced script',
                  detail: 'Trusted Types only validates inline <script> tags, not innerHTML.',
                },
                {
                  id: 'd',
                  label: 'The injected script is blocked only if it lacks Subresource Integrity; box.innerHTML escapes < and > automatically',
                  detail: 'require-trusted-types-for auto-escapes raw strings into HTML entities.',
                },
              ]}
              correctId="a"
              explanation="Two complementary defenses fire independently: (1) Under CSP Level 3, 'strict-dynamic' instructs the browser to ignore host allowlists like https://cdn.example, so the attacker's injected <script> tag is blocked because it lacks nonce='xyz123' and was not programmatically created by an already-trusted script; (2) Even though the widget script itself passed CSP, assigning a raw string (location.search) to box.innerHTML throws a TypeError before the HTML parser runs because require-trusted-types-for 'script' demands a TrustedHTML object."
            />
          ),
          notes: (
            <p>
              Combining <strong>Strict CSP</strong> (controls <em>which</em> scripts execute) with{' '}
              <strong>Trusted Types</strong> (controls <em>what</em> data reaches DOM sinks) provides defense-in-depth
              against both reflected/stored script injection and client-side DOM XSS.
            </p>
          ),
        },
      ],
    },
    {
      id: 'coop-coep-cross-origin-isolation',
      number: '7.2.2',
      title: 'COOP / COEP Cross-Origin Isolation & Spectre Mitigations',
      depth: 'sota',
      summary:
        'How Spectre transient-execution side channels forced browsers to restrict SharedArrayBuffer and high-resolution timers, and how COOP + COEP + CORP earn window.crossOriginIsolated.',
      terms: [
        'Cross-Origin-Opener-Policy (COOP)',
        'Cross-Origin-Embedder-Policy (COEP)',
        'Cross-Origin-Resource-Policy (CORP)',
        'Cross-Origin Isolation (COI)',
        'Spectre Side Channel',
      ],
      slides: [
        {
          id: 'spectre-threat-model-and-process-isolation',
          title: 'Spectre Side Channels & Why Browsers Restricted SharedArrayBuffer',
          subtitle:
            'How speculative Central Processing Unit (CPU) execution leaks cross-origin secrets inside a shared renderer process',
          tag: 'Internals · Hardware Threat Model',
          fragments: 2,
          takeaway:
            'Spectre lets JavaScript read arbitrary bytes in the same renderer address space if it has a microsecond clock—forcing browsers to gate SharedArrayBuffer behind process isolation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SpectreProcessSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. How Spectre Breaks Same-Origin Policy (SOP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      The <strong>Same-Origin Policy (SOP)</strong> stops one origin (scheme + host + port) from
                      reading another origin&apos;s DOM, cookies, or fetch responses in software. However,{' '}
                      <strong>Spectre</strong> exploits CPU <strong>speculative execution</strong>: modern CPUs
                      guess branch outcomes and read memory before bounds checks finish, leaving footprints in shared{' '}
                      <strong>Level 1 / Level 3 (L1/L3) CPU cache</strong> lines. Even though browsers clamped{' '}
                      <code>performance.now()</code> to ~100 &mu;s, a Worker spinning a <code>SharedArrayBuffer</code>{' '}
                      counter builds a synthetic sub-nanosecond clock to time those cache hits!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Site Isolation vs. Cross-Origin Isolation (COI)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Desktop Chrome&apos;s <strong>Site Isolation</strong> puts cross-site <code>&lt;iframe&gt;</code>s
                      in separate Operating System (OS) processes, but same-process subresources (images, scripts,
                      mobile Random Access Memory (RAM) limits, and <code>window.open</code> popups) can still leak
                      bytes. <strong>Cross-Origin Isolation (COI)</strong> guarantees an origin&apos;s renderer process
                      contains <em>zero</em> un-opted-in cross-origin bytes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the three boxes of <code>SpectreProcessSvg</code> to see how a software-level{' '}
                <strong>Same-Origin Policy (SOP)</strong> boundary can be bypassed by hardware timing:
              </p>
              <ol>
                <li>
                  <strong>Box 1 (Co-Resident Process Memory):</strong> Suppose an attacker page on <code>evil.com</code>{' '}
                  loads a cross-origin resource like <code>bank.com/secret</code> via an <code>&lt;img&gt;</code>,{' '}
                  <code>&lt;iframe&gt;</code>, or <code>window.open()</code> popup that lands in the same OS renderer
                  process—putting both origins&apos; bytes in the same virtual address space.
                </li>
                <li>
                  <strong>Box 2 (CPU Speculative Leak):</strong> When the CPU mispredicts a bounds check, its{' '}
                  <strong>speculative execution</strong> engine briefly reads a secret byte and indexes{' '}
                  <code>probe[secretByte * 4096]</code>, pulling a matching cache line into the{' '}
                  <strong>L1/L3 CPU cache</strong> before discarding the mispredicted instruction.
                </li>
                <li>
                  <strong>Box 3 (High-Resolution Clock Measures Hit):</strong> By timing how fast <code>probe[...]</code>{' '}
                  reads back (~1 ns L1 cache hit vs. ~80 ns main RAM miss) using a spinning{' '}
                  <code>SharedArrayBuffer</code> counter or ~5 &mu;s timer, attacker JS reconstructs foreign memory
                  byte-by-byte!
                </li>
              </ol>
              <p>
                Cross-Origin Isolation turns the OS process boundary into the true security perimeter: if no secret
                cross-origin bytes ever enter your renderer process&apos;s virtual address space, even an attacker
                wielding a full Spectre cache-timing gadget inside your page has nothing foreign to read!
              </p>
            </>
          ),
          terms: ['Spectre Side Channel', 'Site Isolation', 'Cross-Origin Isolation (COI)'],
          references: [
            {
              label: 'Spectre Attacks: Exploiting Speculative Execution',
              authors: 'Kocher, P., Horn, J., Fogh, A., Genkin, D., Gruss, D., et al.',
              venue: 'IEEE Symposium on Security and Privacy (S&P)',
              year: 2019,
            },
            {
              label: 'Site Isolation: Process Separation for Web Sites Within the Browser',
              authors: 'Reis, C., Moshchuk, A., & Oskov, N.',
              venue: 'USENIX Security Symposium',
              year: 2019,
            },
          ],
        },
        {
          id: 'coop-coep-corp-isolation-triad',
          title: 'COOP, COEP & CORP: Earning window.crossOriginIsolated',
          subtitle:
            'Combining Cross-Origin-Opener-Policy (COOP), Cross-Origin-Embedder-Policy (COEP), and Cross-Origin-Resource-Policy (CORP) to unlock SharedArrayBuffer and WebAssembly SIMD/threads',
          tag: 'SOTA · Cross-Origin Isolation',
          fragments: 2,
          takeaway:
            'COOP: same-origin severs cross-origin opener links while COEP: require-corp (or credentialless) ensures every subresource opts in via CORP/CORS, unlocking crossOriginIsolated === true.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="The 3-Header Contract for window.crossOriginIsolated === true"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Cross-Origin-Opener-Policy (COOP) on Top Document',
                    tex: String.raw`\texttt{Cross-Origin-Opener-Policy: same-origin} \implies \text{severs } \texttt{window.opener} \text{ across origins}`,
                    note: 'Places the top-level document in an isolated Browsing Context Group (tabs/popups sharing an opener link and process) so cross-origin popups (e.g., Open Authorization (OAuth) or payment windows) cannot share a renderer process.',
                  },
                  {
                    label: '2. Cross-Origin-Embedder-Policy (COEP) on Top Document',
                    tex: String.raw`\texttt{Cross-Origin-Embedder-Policy: require-corp} \;\lor\; \texttt{credentialless}`,
                    note: 'Blocks any cross-origin image, script, stylesheet, or iframe unless the origin explicitly permits embedding (or credentialless strips cookies/credentials).',
                  },
                  {
                    label: '3. Subresource Opt-In (CORP or CORS) + Unlocked Capabilities',
                    tex: String.raw`(\texttt{CORP: cross-origin} \;\lor\; \texttt{CORS}) \implies \texttt{crossOriginIsolated} = \texttt{true} \implies \texttt{SAB} + \Delta t \approx 5\,\mu\text{s}`,
                    note: 'With COOP + COEP active and subresources opted in via Cross-Origin-Resource-Policy (CORP) or Cross-Origin Resource Sharing (CORS), SharedArrayBuffer, Atomics, WebAssembly POSIX threads (pthreads) + Single Instruction, Multiple Data (SIMD), and 5 µs timers unlock.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Deploying COEP Without Breaking 3rd-Party CDNs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If third-party image Content Delivery Networks (CDNs) omit{' '}
                      <code>Cross-Origin-Resource-Policy: cross-origin</code>, <code>COEP: require-corp</code> blocks
                      them. Where CORS headers are missing on public images, <code>COEP: credentialless</code> sends
                      those subresource requests <em>without cookies</em>—so personalized secrets never enter the
                      isolated process!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. OAuth Popup Caveat With COOP: same-origin
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Because <code>COOP: same-origin</code> severs <code>window.opener</code> and{' '}
                      <code>postMessage</code> to cross-origin popups, legacy{' '}
                      <strong>Open Authorization (OAuth)</strong> popup flows that reply via{' '}
                      <code>window.opener.postMessage()</code> break. Modern deployments use{' '}
                      <code>COOP: same-origin-allow-popups</code> (note: does NOT unlock <code>SAB</code>) or
                      full-page redirects / <strong>Federated Credential Management (FedCM)</strong> flows.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through the 3 steps of the <code>Derivation</code> above to see how the browser earns{' '}
                <code>window.crossOriginIsolated === true</code>:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (COOP isolates popups):</strong> <code>Cross-Origin-Opener-Policy: same-origin</code>{' '}
                  places your document into its own <strong>Browsing Context Group</strong> (the group of tabs/popups
                  that share a <code>window.opener</code> relationship and often a renderer process), severing links to
                  cross-origin popups.
                </li>
                <li>
                  <strong>Step 2 (COEP gates subresources):</strong> <code>Cross-Origin-Embedder-Policy</code> ensures
                  your page cannot silently pull unauthenticated cross-origin bytes into its address space.
                </li>
                <li>
                  <strong>Step 3 (CORP/CORS opt-in unlocks hardware primitives):</strong> Once every embedded asset
                  explicitly opts in via <code>CORP: cross-origin</code> or CORS, the browser unlocks{' '}
                  <code>SharedArrayBuffer</code>, WebAssembly <strong>POSIX threads (pthreads)</strong>,{' '}
                  <strong>Single Instruction, Multiple Data (SIMD)</strong> parallelism, and ~5 &mu;s timers.
                </li>
              </ol>
              <p>
                Always verify isolation at runtime via <code>if (self.crossOriginIsolated) &#123; /* use SAB */ &#125;</code>{' '}
                and gracefully fall back to single-threaded WebAssembly + <code>Transferable</code> buffers when running
                inside an un-isolated third-party iframe (which also needs{' '}
                <code>allow=&quot;cross-origin-isolated&quot;</code> if embedded).
              </p>
              <Callout kind="research" title="Document-Isolation-Policy (Emerging Alternative)">
                Newer browser proposals like <code>Document-Isolation-Policy</code> aim to decouple{' '}
                <code>SharedArrayBuffer</code> process isolation from <code>COOP</code> popup breakage by isolating
                the document into its own agent cluster without severing cross-origin popups or requiring every embedder
                to cooperate.
              </Callout>
            </>
          ),
          terms: [
            'Cross-Origin-Opener-Policy (COOP)',
            'Cross-Origin-Embedder-Policy (COEP)',
            'Cross-Origin-Resource-Policy (CORP)',
          ],
          references: [
            {
              label: 'Cross-Origin-Opener-Policy & Cross-Origin-Embedder-Policy (HTML Living Standard)',
              authors: 'WHATWG',
              venue: 'html.spec.whatwg.org/multipage/browsers.html',
              year: 2025,
            },
            {
              label: 'Making Your Website "Cross-Origin Isolated" Using COOP and COEP',
              authors: 'Kono, E. & Chrome Developers',
              venue: 'web.dev/articles/coop-coep',
              year: 2024,
            },
          ],
        },
        {
          id: 'web-worker-isolation-lab',
          title: 'Interactive Lab: Workers, Service Worker Caching, COOP/COEP & CSP',
          subtitle:
            'Predict at Step 0, then trace Transferable zero-copy handoff, SWR caching, COOP/COEP isolation, and CSP strict-dynamic + Trusted Types',
          tag: 'Interactive Lab · POE Simulator',
          fragments: 0,
          takeaway:
            'Transferable neuters sender buffers in O(1), SWR serves cache in ~5 ms while revalidating via waitUntil(), COOP+COEP gates SAB by blocking un-CORP’d bytes, and strict-dynamic + Trusted Types lock script and DOM sinks.',
          visual: <WebWorkerIsolationLab />,
          notes: (
            <>
              <p>
                Use this interactive <strong>Predict → Observe → Explain (POE)</strong> simulator to test your
                intuition across all four Chapter 7 mechanisms. On each preset, pick a prediction button at Step 1 before
                advancing to Step 2 (Observe) and Step 3 (Explain &amp; Metrics):
              </p>
              <ol>
                <li>
                  <strong>1. Transferable Zero-Copy:</strong> Watch the Main UI Thread box drop from{' '}
                  <code>64 MiB</code> to <code>Neutered: byteLength = 0</code> in <code>&lt; 0.1 ms</code> as sole
                  ownership moves across the IPC Descriptor Channel to the Worker (keeping peak RAM at 64 MiB instead of
                  doubling to 128 MiB).
                </li>
                <li>
                  <strong>2. Service Worker SWR:</strong> Watch the green arrow deliver cached <code>v1</code> to the
                  Controlled Page Tab in <code>~5 ms</code> while the dashed purple arrow fetches <code>v2</code> in
                  the background and <code>event.waitUntil()</code> keeps the worker alive for the <code>185 ms</code>{' '}
                  cache update.
                </li>
                <li>
                  <strong>3. COOP / COEP Isolation:</strong> Observe the Browser Process Boundary turn the 3rd-Party CDN
                  box red (<code>BLOCKED by COEP!</code>) when <code>CORP</code>/<code>CORS</code> headers are missing,
                  which is the exact precondition that makes unlocking <code>SharedArrayBuffer</code> safe against
                  Spectre.
                </li>
                <li>
                  <strong>4. CSP strict-dynamic + TT:</strong> Watch the nonced root script transitively authorize child{' '}
                  <code>plugin.js</code> while raw string assignment at <code>el.innerHTML</code> immediately triggers a{' '}
                  <code>TypeError</code> at the Browser Sink Gate.
                </li>
              </ol>
            </>
          ),
          terms: ['Transferable', 'Stale-While-Revalidate (SWR)', 'Cross-Origin Isolation (COI)', 'Trusted Types'],
        },
        {
          id: 'check-coop-coep-isolation',
          title: 'Diagnostic Check: COOP, COEP & Cross-Origin Isolation Gate',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Both COOP: same-origin and COEP (require-corp or credentialless) are mandatory to earn window.crossOriginIsolated === true and unlock SharedArrayBuffer.',
          visual: (
            <CheckQuestion
              scenario="A browser-based video editor deploys Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp so its WebAssembly POSIX threads (pthreads) pool can use SharedArrayBuffer. After deploy, window.crossOriginIsolated is true and SharedArrayBuffer works, but user avatars hosted on https://avatars.partner-cdn.example/u1.png (which returns neither CORP nor CORS headers) fail to render."
              prompt="Why did the avatars break, and what is the cleanest spec-compliant fix without giving up SharedArrayBuffer?"
              options={[
                {
                  id: 'a',
                  label: 'COOP blocked the images because they came from HTTPS; remove COOP: same-origin to restore them while keeping SharedArrayBuffer',
                  detail: 'COEP: require-corp alone is sufficient to keep window.crossOriginIsolated === true.',
                },
                {
                  id: 'b',
                  label: 'Trusted Types blocked the <img> elements; add a TrustedScriptURL policy wrapping avatar URLs',
                  detail: 'require-trusted-types-for applies to <img> src attributes.',
                },
                {
                  id: 'c',
                  label: 'COEP: require-corp blocked un-opted-in cross-origin subresources; have the CDN send CORP: cross-origin (or CORS) or switch to COEP: credentialless if images are public/cookie-free',
                  detail: 'Either explicit CORP/CORS opt-in or credentialless preserves COI while loading public images.',
                },
                {
                  id: 'd',
                  label: 'Service Worker Network-First strips image headers; replace SharedArrayBuffer with postMessage Structured Clone',
                  detail: 'SharedArrayBuffer cannot coexist with external images under any header configuration.',
                },
              ]}
              correctId="c"
              explanation="COEP: require-corp blocks any cross-origin subresource that does not explicitly opt in via Cross-Origin-Resource-Policy: cross-origin (or crossorigin + CORS Access-Control-Allow-Origin), preventing un-opted-in bytes from entering the isolated renderer process where Spectre could probe them. Removing COOP would set crossOriginIsolated = false and break SharedArrayBuffer. The clean fix is either adding CORP: cross-origin (or CORS) on the CDN, or switching the document to COEP: credentialless so public images load without credentials."
            />
          ),
          notes: (
            <p>
              In Chrome DevTools → <em>Application → Frames → Top</em>, inspect the{' '}
              <strong>Cross-Origin Isolated</strong> status badge and any COEP blocked subresource reports before
              shipping WebAssembly multi-threaded features to production.
            </p>
          ),
        },
      ],
    },
  ],
};
