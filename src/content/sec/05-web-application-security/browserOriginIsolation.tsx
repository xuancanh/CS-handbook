import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function TwoTabsEverydaySvg() {
  return (
    <svg
      viewBox="0 0 840 318"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Alice's browser with two tabs open: her logged-in bank tab and an untrusted cat blog tab, separated by the Same-Origin Policy boundary, plus a small HTTP request and response trace"
    >
      <defs>
        <marker id="tt-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="tt-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="tt-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
        Start Here: Alice Has Two Browser Tabs Open at the Same Time
      </text>

      {/* Tab 1: Bank Tab */}
      <rect x="26" y="46" width="350" height="170" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="26" y="46" width="350" height="28" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="42" y="64" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        TAB 1 · https://mybank.example/account
      </text>

      <text x="42" y="94" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Logged-in Bank Page (Trusted Origin)
      </text>
      <rect x="42" y="104" width="318" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="54" y="122" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        DOM Tree: &lt;h1&gt;Balance: $4,200&lt;/h1&gt;
      </text>
      <text x="54" y="139" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        Cookie: sid=abc9f... (Alice&apos;s login badge)
      </text>

      <rect x="42" y="156" width="318" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="54" y="175" fontSize="9.5" fill="var(--text-secondary)">
        Bank JavaScript runs inside Tab 1. It can read
      </text>
      <text x="54" y="191" fontSize="9.5" fill="var(--text-secondary)">
        the DOM balance and call mybank.example APIs.
      </text>

      {/* Center SOP Wall */}
      <line x1="420" y1="44" x2="420" y2="218" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="6 4" />
      <rect x="382" y="100" width="76" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="420" y="116" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        SOP WALL
      </text>
      <text x="420" y="129" textAnchor="middle" fontSize="8" fill="var(--danger)">
        Browser Guard
      </text>

      {/* Arrows across wall */}
      <line x1="464" y1="84" x2="380" y2="84" stroke="var(--danger)" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#tt-arr-red)" />
      <rect x="384" y="62" width="72" height="16" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="420" y="73" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        READ BLOCKED
      </text>

      <line x1="464" y1="168" x2="380" y2="168" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#tt-arr-warn)" />
      <rect x="382" y="146" width="76" height="16" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="420" y="157" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        FORM SENT!
      </text>

      {/* Tab 2: Attacker Blog Tab */}
      <rect x="464" y="46" width="350" height="170" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <rect x="464" y="46" width="350" height="28" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="480" y="64" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        TAB 2 · https://catblog.example/post
      </text>

      <text x="480" y="94" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Untrusted Blog Page (Different Origin)
      </text>
      <rect x="480" y="104" width="318" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="492" y="122" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        1. fetch(&quot;mybank.example/account&quot;) -&gt; BLOCKED
      </text>
      <text x="492" y="139" fontSize="9.1" fill="var(--text-secondary)">
        SOP stops Tab 2 from reading Tab 1 (no CORS opt-in).
      </text>

      <rect x="480" y="156" width="318" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="492" y="175" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        2. &lt;form action=&quot;mybank/transfer&quot; method=&quot;POST&quot;&gt;
      </text>
      <text x="492" y="191" fontSize="9.1" fill="var(--text-secondary)">
        A hidden form can still fire a blind request (CSRF risk)!
      </text>

      {/* Bottom Concrete HTTP Trace */}
      <rect x="26" y="230" width="788" height="66" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="250" fontSize="10" fontWeight="700" fill="var(--accent)">
        Concrete HTTP Exchange Behind Tab 1 (Encrypted Inside TLS / HTTPS Tunnel):
      </text>
      <text x="40" y="269" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Browser sends: GET /account HTTP/1.1 | Host: mybank.example | Cookie: sid=abc9f...
      </text>
      <text x="40" y="286" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Server replies: 200 OK | Content-Type: text/html | Body: &lt;h1&gt;Balance: $4,200&lt;/h1&gt;
      </text>
      <rect x="634" y="248" width="166" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="717" y="264" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        HTTPS / TLS LOCK
      </text>
      <text x="717" y="277" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Encrypted on the wire
      </text>
    </svg>
  );
}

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
      <text x="372" y="70" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SAME ORIGIN: https://app.bank.com/v2/profile
      </text>
      <text x="372" y="90" fontSize="9.6" fill="var(--text-secondary)">
        Path differs, tuple (https, app.bank.com, 443) matches -&gt; Full DOM &amp; read access
      </text>
      <line x1="274" y1="77" x2="350" y2="77" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#sop-arr-ok)" />

      {/* Mismatches */}
      <rect x="356" y="120" width="456" height="44" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="372" y="139" fontSize="10.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CROSS ORIGIN (scheme): http://app.bank.com/login
      </text>
      <text x="372" y="155" fontSize="9.5" fill="var(--text-secondary)">
        http != https and port 80 != 443 -&gt; Read blocked unless CORS allows it
      </text>
      <line x1="274" y1="142" x2="350" y2="142" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#sop-arr-danger)" />

      <rect x="356" y="174" width="456" height="44" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="372" y="193" fontSize="10.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CROSS ORIGIN (host): https://cdn.bank.com/assets
      </text>
      <text x="372" y="209" fontSize="9.5" fill="var(--text-secondary)">
        cdn.bank.com != app.bank.com -&gt; Subdomain cannot read DOM or responses
      </text>
      <line x1="274" y1="196" x2="350" y2="196" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#sop-arr-danger)" />

      <rect x="356" y="228" width="456" height="44" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="372" y="247" fontSize="10.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CROSS ORIGIN (port): https://app.bank.com:8443/api
      </text>
      <text x="372" y="263" fontSize="9.5" fill="var(--text-secondary)">
        Port 8443 != 443 -&gt; Isolated origin; script reads blocked without CORS
      </text>
      <line x1="274" y1="250" x2="350" y2="250" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#sop-arr-danger)" />

      {/* Bottom synthesis rule */}
      <rect x="24" y="284" width="788" height="36" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="418" y="306" textAnchor="middle" fontSize="10.1" fontWeight="650" fill="var(--warn)">
        Key Asymmetry: SOP blocks cross-origin READS by default, yet simple cross-origin WRITES (forms, &lt;img&gt;) still transmit!
      </text>
    </svg>
  );
}

export const browserOriginIsolationTopic: Topic = {
  id: 'browser-origin-isolation',
  number: '6.1',
  title: 'Browser Origin Isolation: SOP, CORS & Cookie Boundaries',
  summary:
    'Treat the web browser as a multi-tenant kernel: enforce Same-Origin Policy (SOP) via (scheme, host, port), audit Cross-Origin Resource Sharing (CORS) preflights and credentials, and lock down ambient session cookies.',
  status: 'ready',
  sections: [
    {
      id: 'sop-cors-and-cookies',
      number: '6.1',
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
          id: 'web-sec-onramp-two-tabs',
          title: 'Start Here: Two Browser Tabs & Ten Everyday Web Security Words',
          subtitle: 'Before formal standards, picture Alice reading her bank while a random blog sits in Tab 2',
          tag: '6.1 · Concept · Zero-Jargon On-Ramp',
          fragments: 1,
          takeaway:
            'A browser keeps untrusted tabs separated using the Same-Origin Policy (SOP): Tab 2 cannot read Tab 1, though hidden forms can still send requests unless cookies and servers block them.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem' }}>
              <Fragment index={0}>
                <TwoTabsEverydaySvg />
              </Fragment>
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.65rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Web Building Blocks (Plain English)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>URL:</strong> Web address (<code>scheme://host:port/path</code>).{' '}
                      <strong>HTTP:</strong> Plain-text request/response protocol browsers and servers speak;{' '}
                      <strong>HTTPS (TLS):</strong> wraps HTTP inside encryption so eavesdroppers cannot read or edit
                      traffic. <strong>HTML:</strong> Markup tags describing headings, links, and forms.{' '}
                      <strong>DOM:</strong> The live tree of objects the browser builds in memory from HTML.{' '}
                      <strong>JavaScript (JS):</strong> Code running inside a tab that reads/edits the DOM and makes
                      background requests (<code>fetch()</code>).{' '}
                      <strong>Cookie:</strong> Small <code>name=value</code> login badge stored by the browser and
                      attached automatically to matching requests.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Four Core Web Security Words
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>SOP (Same-Origin Policy):</strong> Browser wall preventing Tab 2 from reading Tab
                      1&apos;s DOM, storage, or HTTP responses.{' '}
                      <strong>CORS (Cross-Origin Resource Sharing):</strong> Response headers a server sends to
                      explicitly allow another trusted site to read its data across the SOP wall.{' '}
                      <strong>XSS (Cross-Site Scripting):</strong> Attack that sneaks JavaScript <em>inside</em> Tab 1
                      itself, bypassing the wall because it runs as the bank.{' '}
                      <strong>CSRF (Cross-Site Request Forgery):</strong> Attack where Tab 2 silently sends a request
                      (like a hidden transfer form) <em>to</em> the bank while Alice&apos;s cookie tags along.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                If you are coming to web security with zero prior vocabulary, read the picture from left to right.
                <strong> Alice</strong> has two browser tabs open side by side. On the left, <strong>Tab 1</strong> is
                her logged-in bank page (<code>https://mybank.example/account</code>) displaying a balance of{' '}
                <code>$4,200</code>. On the right, <strong>Tab 2</strong> is a random blog (
                <code>https://catblog.example/post</code>) whose owner might be hostile.
              </p>
              <p>
                Look at the <strong>red dashed vertical wall</strong> labeled <strong>SOP WALL</strong> between the two
                tabs. When Tab 2&apos;s JavaScript tries to run <code>fetch(&quot;mybank.example/account&quot;)</code> to
                peek at Alice&apos;s balance (top dashed red arrow: <strong>READ BLOCKED</strong>), the browser refuses
                to hand back the response body. Now look just below that arrow at the amber arrow labeled{' '}
                <strong>FORM SENT!</strong>: for historical compatibility, a hidden HTML <code>&lt;form&gt;</code> in
                Tab 2 can still fire a blind <code>POST</code> request to the bank! That asymmetry—reads blocked, simple
                writes still sent—is why cookies, CORS, and CSRF tokens all exist.
              </p>
              <p>
                Finally, glance at the bottom strip showing the concrete <strong>HTTP exchange</strong> behind Tab 1.
                The browser sends a short text request (<code>GET /account HTTP/1.1</code> plus Alice&apos;s{' '}
                <code>Cookie: sid=abc9f...</code> badge) inside an encrypted <strong>HTTPS/TLS</strong> tunnel, and
                the bank replies with <code>200 OK</code> and HTML that the browser turns into the live{' '}
                <strong>DOM</strong> tree. Advance to the next highlight to read all ten vocabulary terms in plain
                English right on the slide—you will reuse every single one across Chapter 6.
              </p>
            </div>
          ),
        },
        {
          id: 'sop-origin-tuple',
          title: 'The Same-Origin Policy (SOP) & the (scheme, host, port) Tuple',
          subtitle: 'Every browser tab runs untrusted code; SOP is the memory-isolation boundary between websites',
          tag: '6.1 · Concept · Origin Model',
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
                Now let us make the &ldquo;SOP WALL&rdquo; exact. Under <strong>RFC 6454</strong>, the browser assigns
                every web page a three-part label called an <strong>origin tuple</strong>:{' '}
                <code>(scheme, host, port)</code>. Look at the blue box on the left: for{' '}
                <code>https://app.bank.com:443</code>, the scheme is <code>https</code> (encrypted HTTP, default port{' '}
                <code>443</code>), the host is <code>app.bank.com</code>, and the port is <code>443</code>.
              </p>
              <p>
                Follow the four arrows on the right one row at a time:
              </p>
              <ul>
                <li>
                  <strong>Green row (SAME ORIGIN):</strong> <code>https://app.bank.com/v2/profile</code> changes the
                  <em> path</em> (<code>/v2/profile</code>), not the three-part tuple. Because paths are ignored,{' '}
                  <code>/app1</code> and <code>/app2</code> on the same host share the exact same DOM, storage, and
                  script trust—never host untrusted user HTML on a subpath of your main app.
                </li>
                <li>
                  <strong>First red row (scheme mismatch):</strong> Plain <code>http://</code> (default port{' '}
                  <code>80</code>) differs from <code>https://</code> (port <code>443</code>), so the browser treats
                  them as separate origins and blocks script reads.
                </li>
                <li>
                  <strong>Second red row (host mismatch):</strong> Sibling subdomain <code>cdn.bank.com</code> does not
                  equal <code>app.bank.com</code> character-for-character, so it cannot read the bank tab&apos;s DOM.
                </li>
                <li>
                  <strong>Third red row (port mismatch):</strong> Port <code>8443</code> differs from <code>443</code>,
                  creating another isolated origin.
                </li>
              </ul>
              <p>
                Keep an eye on the yellow warning bar at the bottom: <strong>SOP blocks cross-origin READS</strong>, yet
                simple writes (<code>&lt;form&gt;</code> submissions and <code>&lt;img&gt;</code> tags) still go out on
                the wire. Also note a classic quirk: <strong>cookies</strong> obey a looser rule than SOP (they scope by
                domain and path, not exact host/port), which is why we harden them with <code>__Host-</code> two slides
                from now.
              </p>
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
          tag: '6.1 · Mechanism · Fetch Standard',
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
                Sometimes two trusted origins genuinely need to talk—for example, a frontend at{' '}
                <code>https://app.example</code> calling an API at <code>https://api.bank.example</code>.{' '}
                <strong>CORS</strong> is the opt-in protocol that lets the API tell the browser, &ldquo;This specific
                origin may read my reply.&rdquo; Walk down the five numbered arrows in the sequence diagram:
              </p>
              <ol>
                <li>
                  <strong>Arrow 1 (Request starts):</strong> JavaScript calls <code>fetch(DELETE /account)</code> with{' '}
                  <code>credentials: &apos;include&apos;</code> (asking the browser to attach cookies).
                </li>
                <li>
                  <strong>Arrow 2 (Preflight check):</strong> Because <code>DELETE</code> is not a &ldquo;simple&rdquo;
                  request (simple means plain <code>GET</code>, <code>HEAD</code>, or basic form <code>POST</code>), the
                  browser pauses and sends a credential-free <code>OPTIONS</code> request first to ask permission.
                </li>
                <li>
                  <strong>Arrow 3 (Server opts in):</strong> The API returns <code>204 No Content</code> with{' '}
                  <code>Access-Control-Allow-Origin (ACAO)</code> naming the exact allowed origin and{' '}
                  <code>Access-Control-Allow-Credentials (ACAC): true</code>. Notice the browser refuses wildcard{' '}
                  <code>*</code> whenever credentials are true.
                </li>
                <li>
                  <strong>Arrow 4 (Real request):</strong> Only after the preflight passes does the browser send the
                  actual <code>DELETE /account</code> carrying Alice&apos;s cookie.
                </li>
                <li>
                  <strong>Arrow 5 (The trap):</strong> If a lazy API simply copies whatever <code>Origin</code> header
                  arrived straight back into <code>ACAO</code>, every evil website passes the browser&apos;s exact-match
                  check and reads Alice&apos;s private JSON!
                </li>
              </ol>
              <p>
                One extra caching habit: always include <code>Vary: Origin</code> on CORS responses so a shared{' '}
                <strong>Content Delivery Network (CDN)</strong> cache never accidentally serves a trusted origin&apos;s
                <code>ACAO</code> header to an attacker&apos;s origin. And remember that for simple requests without a
                preflight, CORS is enforced <em>by the browser</em> hiding the response—the server still received the
                packet!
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
          tag: '6.1 · Internals · RFC 6265bis',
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
                Step through the four states of the trace table above from top to bottom. Watch each red cell turn green
                as we layer one cookie defense at a time against four everyday threats:
              </p>
              <ol>
                <li>
                  <strong>Bare Cookie:</strong> Sending just <code>Set-Cookie: sid=s3cr3t; Path=/</code> leaves all
                  four doors wide open. Any injected JS can steal the cookie via <code>document.cookie</code>, an
                  unencrypted <code>http://</code> redirect leaks it on Wi-Fi, another site&apos;s form attaches it
                  automatically, and a compromised sibling subdomain (like <code>blog.bank.com</code>) can overwrite it
                  using a shared <code>Domain=bank.com</code> cookie (&ldquo;cookie tossing&rdquo;).
                </li>
                <li>
                  <strong>+ HttpOnly &amp; Secure:</strong> <code>HttpOnly</code> hides the cookie from JavaScript&apos;s{' '}
                  <code>document.cookie</code> API; <code>Secure</code> tells the browser to transmit it only over
                  encrypted <strong>HTTPS (TLS)</strong> connections.
                </li>
                <li>
                  <strong>+ SameSite=Lax:</strong> The browser withholds the cookie on cross-site <code>POST</code>{' '}
                  forms and background requests while still sending it when a user clicks a normal link to your site
                  (<code>SameSite=Strict</code> withholds it even on external links). Never change server state on a{' '}
                  <code>GET</code> request!
                </li>
                <li>
                  <strong>+ __Host- Prefix:</strong> Under RFC 6265bis, browsers reject any cookie named{' '}
                  <code>__Host-*</code> unless <code>Secure</code> is set, <code>Path=/</code> is set, and{' '}
                  <code>Domain</code> is omitted completely—pinning the cookie strictly to the exact host that issued
                  it.
                </li>
              </ol>
              <p>
                Read the callout below carefully: <code>HttpOnly</code> prevents an attacker&apos;s script from{' '}
                <em>reading</em> the secret cookie string, but if XSS runs inside your bank tab, that script can still
                trigger authenticated <code>fetch()</code> actions directly inside Alice&apos;s session.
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
          tag: '6.1 · Check',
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
                Walk through the scenario slowly before checking the answer: the API returned{' '}
                <code>Access-Control-Allow-Origin: https://evil.example</code> and{' '}
                <code>Access-Control-Allow-Credentials: true</code>. Notice how that satisfies every browser check even
                though wildcard <code>*</code> is banned with credentials—making <strong>(c)</strong> right.
              </p>
              <p>
                Why are the other options incorrect? <strong>(a)</strong> Missing <code>Secure</code> only matters if
                traffic drops to unencrypted <code>http://</code>. <strong>(b)</strong> Browsers explicitly reject{' '}
                <code>ACAO: *</code> with credentials. <strong>(d)</strong> SOP compares all three parts of the tuple:{' '}
                <code>scheme</code>, <code>host</code>, and <code>port</code>. Always check incoming{' '}
                <code>Origin</code> headers against a fixed, exact-match allowlist—never echo arbitrary origins!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
