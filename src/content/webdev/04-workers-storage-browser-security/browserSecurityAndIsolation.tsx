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
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Content Security Policy comparison: domain allowlists fail against JSONP and script gadgets, whereas cryptographic nonces with strict-dynamic propagate trust only from server-authenticated scripts"
    >
      <rect x="12" y="10" width="796" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Content Security Policy (CSP) Evolution: Brittle Host Allowlists vs. Nonce + &apos;strict-dynamic&apos;
      </text>

      {/* Legacy Allowlist */}
      <rect x="28" y="46" width="374" height="138" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="44" y="67" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Legacy Host Allowlist (Easily Bypassed)
      </text>
      <text x="44" y="84" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        script-src &apos;self&apos; https://trusted-cdn.com
      </text>
      <rect x="44" y="96" width="342" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="215" y="118" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        &lt;script src=&quot;.../jsonp?cb=alert(1)&quot;&gt; -&gt; RUNS!
      </text>
      <rect x="44" y="138" width="342" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="215" y="159" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        JSONP (JSON with Padding), open redirects, or Angular gadgets bypass it
      </text>

      {/* Nonce + strict-dynamic */}
      <rect x="418" y="46" width="374" height="138" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="67" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Strict CSP Level 3 (Nonce + &apos;strict-dynamic&apos;)
      </text>
      <text x="434" y="84" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        script-src &apos;nonce-R4nd0m&apos; &apos;strict-dynamic&apos;
      </text>
      <rect x="434" y="96" width="342" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="605" y="118" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Injected &lt;script src=...&gt; (no nonce) -&gt; BLOCKED!
      </text>
      <rect x="434" y="138" width="342" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="605" y="159" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Nonced root dynamically loads child bundles transitively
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
  number: '6.2',
  title: 'Browser Security: CSP, Trusted Types & Cross-Origin Isolation',
  summary:
    'Preventing Cross-Site Scripting (XSS) via Content Security Policy (CSP) nonces and strict-dynamic, enforcing DOM sink safety with Trusted Types, and unlocking SharedArrayBuffer via COOP/COEP.',
  status: 'ready',
  sections: [
    {
      id: 'csp-and-trusted-types',
      number: '6.2.1',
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
          title: "CSP Evolution: Why Host Allowlists Fail & How 'strict-dynamic' Works",
          subtitle:
            'Replacing fragile Uniform Resource Locator (URL) domain allowlists with cryptographic per-response nonces to stop Cross-Site Scripting (XSS)',
          tag: 'Mechanism · Script Execution Control',
          fragments: 2,
          takeaway:
            "Per-request nonces paired with 'strict-dynamic' eliminate brittle host allowlists while automatically trusting child scripts appended by an already-trusted root script.",
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CspAllowlistVsStrictSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Allowlists Fail at Scale
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A Google study of production policies found over 94% of host-allowlist{' '}
                      <strong>Content Security Policy (CSP)</strong> headers were trivially bypassable: if even one
                      allowlisted domain hosts a JSON with Padding (<code>JSONP</code>) endpoint, an open redirect, or
                      an older framework gadget, an XSS payload executes using a whitelisted URL.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. How &apos;strict-dynamic&apos; &amp; Fallbacks Compose
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When <code>&apos;strict-dynamic&apos;</code> is present alongside a cryptographic{' '}
                      <code>&apos;nonce-...&apos;</code> (fresh 128-bit random token per HTTP response, never cached in
                      static HTML!), modern browsers <strong>ignore</strong> any host allowlists and ignore{' '}
                      <code>&apos;unsafe-inline&apos;</code>—while letting trusted root scripts load dynamic chunks
                      via <code>document.createElement(&apos;script&apos;)</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Critical invariant: a CSP nonce MUST be freshly generated on every HTTP response (cryptographically
                random, &ge;128 bits) and never baked into a static CDN-cached HTML file—otherwise an attacker simply
                reads the static nonce and injects <code>&lt;script nonce=&quot;leaked&quot;&gt;</code>.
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
            'Why CSP script-src cannot stop DOM-based Cross-Site Scripting (XSS) via innerHTML, eval(), or script.src—and how Typed Sinks solve it',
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
                    detail: 'Code routes untrusted input through DOMPurify inside a centralized TrustedTypePolicy.',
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
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Shrinking the Security Audit Surface
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Without Trusted Types, an XSS audit must inspect every <code>innerHTML</code>,{' '}
                      <code>outerHTML</code>, <code>document.write</code>, <code>eval</code>, and{' '}
                      <code>script.src</code> across megabytes of bundled code. With{' '}
                      <code>trusted-types app-sanitizer</code>, reviewers only audit the single{' '}
                      <code>trustedTypes.createPolicy(...)</code> factory!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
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
                Notice why <code>CSP</code> alone fails against DOM XSS: once your legitimate React/TypeScript bundle
                executes with a valid nonce, CSP allows that script to run. If a single third-party widget or
                client-side router passes <code>location.hash</code> into <code>element.innerHTML</code>, inline{' '}
                <code>onerror=</code> handlers or <code>TrustedScriptURL</code> gadgets fire unless Trusted Types blocks
                raw string sinks at the browser engine boundary.
              </p>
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
                Notice line 9: listing named policies (<code>trusted-types dompurify nextjs#bundler;</code>) prevents
                rogue third-party code from registering a permissive <code>trustedTypes.createPolicy(&apos;bypass&apos;,
                &#123; createHTML: (s) =&gt; s &#125;)</code> pass-through!
              </p>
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
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            "'strict-dynamic' ignores domain allowlists while trusting child scripts of nonced roots; Trusted Types stops raw string DOM XSS sinks before HTML parsing.",
          visual: (
            <CheckQuestion
              scenario="A server returns `Content-Security-Policy: script-src 'nonce-xyz123' 'strict-dynamic' https://cdn.example; object-src 'none'; base-uri 'none'; require-trusted-types-for 'script'`. An attacker injects `<script src='https://cdn.example/jsonp?cb=steal'></script>` into HTML, while an already-nonced widget executes `box.innerHTML = location.search`."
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
              explanation="Two complementary defenses fire independently: (1) Under CSP Level 3, `'strict-dynamic'` instructs the browser to ignore host allowlists like `https://cdn.example`, so the attacker's injected `<script>` tag is blocked because it lacks `nonce='xyz123'` and was not programmatically created by an already-trusted script; (2) Even though the widget script itself passed CSP, assigning a raw string (`location.search`) to `box.innerHTML` throws a `TypeError` before the HTML parser runs because `require-trusted-types-for 'script'` demands a `TrustedHTML` object."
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
      number: '6.2.2',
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
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Coarsening performance.now() Was Not Enough
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In January 2018, browsers clamped <code>performance.now()</code> to ~100 &mu;s with jitter.
                      However, a Dedicated Web Worker spinning an infinite loop incrementing a{' '}
                      <code>SharedArrayBuffer</code> counter constructs a synthetic{' '}
                      <strong>sub-nanosecond clock</strong>! Browsers therefore disabled{' '}
                      <code>SharedArrayBuffer</code> globally until process-level Cross-Origin Isolation shipped.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Site Isolation vs. Cross-Origin Isolation (COI)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Desktop Chrome&apos;s <strong>Site Isolation</strong> puts cross-site <code>&lt;iframe&gt;</code>s
                      in separate OS processes, but same-process subresources (images, scripts, mobile memory limits,
                      and <code>window.open</code> popups) can still leak secrets. <strong>COI</strong> guarantees an
                      origin&apos;s process contains <em>zero</em> un-opted-in cross-origin bytes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of Cross-Origin Isolation as turning the OS process boundary into the true security perimeter: if
                no secret cross-origin bytes ever enter your renderer process&apos;s virtual address space, even an
                attacker wielding a full Spectre v1 cache-timing gadget inside your page has nothing foreign to read!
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
                    note: 'Places the top-level document in an isolated Browsing Context Group so cross-origin popups (e.g., OAuth/payment windows) cannot share a renderer process.',
                  },
                  {
                    label: '2. Cross-Origin-Embedder-Policy (COEP) on Top Document',
                    tex: String.raw`\texttt{Cross-Origin-Embedder-Policy: require-corp} \;\lor\; \texttt{credentialless}`,
                    note: 'Blocks any cross-origin image, script, stylesheet, or iframe unless the origin explicitly permits embedding (or credentialless strips cookies/credentials).',
                  },
                  {
                    label: '3. Subresource Opt-In (CORP or CORS) + Unlocked Capabilities',
                    tex: String.raw`(\texttt{CORP: cross-origin} \;\lor\; \texttt{CORS}) \implies \texttt{crossOriginIsolated} = \texttt{true} \implies \texttt{SAB} + \Delta t \approx 5\,\mu\text{s}`,
                    note: 'With COOP + COEP active and subresources opted in via Cross-Origin-Resource-Policy (CORP) or Cross-Origin Resource Sharing (CORS), SharedArrayBuffer, Atomics, Wasm pthreads + Single Instruction, Multiple Data (SIMD), and 5 µs timers unlock.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Deploying COEP Without Breaking 3rd-Party CDNs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If third-party image CDNs omit <code>Cross-Origin-Resource-Policy: cross-origin</code>,{' '}
                      <code>COEP: require-corp</code> blocks them. Where CORS headers are missing on public images,{' '}
                      <code>COEP: credentialless</code> sends those subresource requests <em>without cookies</em>—so
                      personalized secrets never enter the isolated process!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. OAuth Popup Caveat With COOP: same-origin
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Because <code>COOP: same-origin</code> severs <code>window.opener</code> and{' '}
                      <code>postMessage</code> to cross-origin popups, legacy OAuth popup flows that reply via{' '}
                      <code>window.opener.postMessage()</code> break. Modern deployments use{' '}
                      <code>COOP: same-origin-allow-popups</code> (note: does NOT unlock <code>SAB</code>) or redirect /
                      FedCM flows.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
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
                Walk through all four Predict → Observe → Explain (POE) scenarios:
              </p>
              <ol>
                <li>
                  <strong>Transferable Zero-Copy:</strong> Observe Main Thread&apos;s <code>64 MiB</code> buffer
                  neuter to <code>byteLength = 0</code> in <code>&lt; 0.1 ms</code> instead of copying 64 MiB.
                </li>
                <li>
                  <strong>Service Worker SWR:</strong> Contrast the instant <code>~5 ms</code> stale <code>v1</code>{' '}
                  cache hit against the <code>185 ms</code> background <code>waitUntil()</code> update to{' '}
                  <code>v2</code>.
                </li>
                <li>
                  <strong>COOP / COEP Isolation:</strong> See why <code>COEP: require-corp</code> blocks a third-party
                  CDN image lacking <code>CORP</code>/<code>CORS</code> before unlocking <code>SharedArrayBuffer</code>.
                </li>
                <li>
                  <strong>CSP strict-dynamic + Trusted Types:</strong> Watch a nonced root script transitively load a
                  dynamic plugin while raw <code>el.innerHTML</code> throws a <code>TypeError</code>.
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
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Both COOP: same-origin and COEP (require-corp or credentialless) are mandatory to earn window.crossOriginIsolated === true and unlock SharedArrayBuffer.',
          visual: (
            <CheckQuestion
              scenario="A browser-based video editor deploys `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` so its WebAssembly pthread pool can use `SharedArrayBuffer`. After deploy, `window.crossOriginIsolated` is `true` and `SharedArrayBuffer` works, but user avatars hosted on `https://avatars.partner-cdn.example/u1.png` (which returns neither `CORP` nor `CORS` headers) fail to render."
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
              explanation="`COEP: require-corp` blocks any cross-origin subresource that does not explicitly opt in via `Cross-Origin-Resource-Policy: cross-origin` (or `crossorigin` + CORS `Access-Control-Allow-Origin`), preventing un-opted-in bytes from entering the isolated renderer process where Spectre could probe them. Removing `COOP` would set `crossOriginIsolated = false` and break `SharedArrayBuffer`. The clean fix is either adding `CORP: cross-origin` (or CORS) on the CDN, or switching the document to `COEP: credentialless` so public images load without credentials."
            />
          ),
          notes: (
            <p>
              In Chrome DevTools → <em>Application → Frames → Top</em>, inspect the{' '}
              <strong>Cross-Origin Isolated</strong> status badge and any COEP blocked subresource reports before
              shipping WASM multi-threaded features to production.
            </p>
          ),
        },
      ],
    },
  ],
};
