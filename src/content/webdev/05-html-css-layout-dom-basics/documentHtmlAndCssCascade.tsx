import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
} from '@/primitives';

function UrlAndHttpAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Uniform Resource Locator anatomy showing scheme, host, port, path, query string, and client-only fragment identifier alongside HTTP request and response headers"
    >
      <rect x="10" y="8" width="800" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Uniform Resource Locator (URL) Wire Anatomy &amp; HyperText Transfer Protocol (HTTP) Document Headers
      </text>
      <text x="26" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Everything before #fragment travels over Transmission Control Protocol (TCP); #fragment stays strictly in the browser
      </text>

      {/* URL Segment Boxes */}
      <g transform="translate(26, 60)">
        <rect x="0" y="0" width="82" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="41" y="19" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">https://</text>
        <text x="41" y="35" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Scheme</text>

        <rect x="88" y="0" width="154" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
        <text x="165" y="19" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">docs.site.dev</text>
        <text x="165" y="35" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Authority (Host)</text>

        <rect x="248" y="0" width="66" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="281" y="19" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">:443</text>
        <text x="281" y="35" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Port</text>

        <rect x="320" y="0" width="132" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
        <text x="386" y="19" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">/guide/html</text>
        <text x="386" y="35" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Path</text>

        <rect x="458" y="0" width="136" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
        <text x="526" y="19" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">?lang=en&amp;v=2</text>
        <text x="526" y="35" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Query String</text>

        <rect x="600" y="0" width="168" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="684" y="19" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">#box-model</text>
        <text x="684" y="35" textAnchor="middle" fontSize="8.8" fill="var(--warn)">Client-Only Fragment!</text>
      </g>

      {/* Bottom Wire Request & Response */}
      <rect x="26" y="118" width="374" height="74" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="136" fontSize="10" fontWeight="700" fill="var(--accent)">HTTP Request Line + Headers</text>
      <text x="40" y="153" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">GET /guide/html?lang=en&amp;v=2 HTTP/2</text>
      <text x="40" y="168" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Host: docs.site.dev · Accept: text/html</text>
      <text x="40" y="183" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">(#box-model stripped by browser before sending!)</text>

      <rect x="420" y="118" width="374" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="434" y="136" fontSize="10" fontWeight="700" fill="var(--ok)">HTTP Response + Charset Contract</text>
      <text x="434" y="153" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">HTTP/2 200 OK</text>
      <text x="434" y="168" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">Content-Type: text/html; charset=utf-8</text>
      <text x="434" y="183" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">X-Content-Type-Options: nosniff</text>
    </svg>
  );
}

function SemanticVsDivSoupSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of non-semantic div soup versus Semantic HTML5 landmark elements generating an Accessible Object Model tree"
    >
      {/* Left: div soup */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Generic &lt;div&gt;-Soup (Opaque Accessibility Tree)
      </text>
      <text x="28" y="48" fontSize="9.5" fill="var(--text-muted)">
        Zero landmark roles, zero keyboard focus, broken Search Engine Optimization (SEO)
      </text>

      <rect x="28" y="60" width="356" height="102" rx="7" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="40" y="79" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">&lt;div class=&quot;top-bar&quot;&gt;Menu&lt;/div&gt;</text>
      <text x="40" y="96" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">&lt;div class=&quot;body-wrap&quot;&gt;</text>
      <text x="56" y="113" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">&lt;div class=&quot;btn&quot; onclick=&quot;save()&quot;&gt;Save&lt;/div&gt;</text>
      <text x="40" y="130" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">&lt;/div&gt;</text>
      <text x="40" y="148" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">AOM exposes: generic → generic → generic (&quot;Save&quot;)</text>

      <rect x="28" y="170" width="356" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="188" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Tab key skips .btn; Screen Reader Rotor sees 0 landmarks
      </text>

      {/* Right: semantic HTML5 */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Semantic HTML5 Landmarks &amp; Native Controls
      </text>
      <text x="436" y="48" fontSize="9.5" fill="var(--text-muted)">
        Structured Document Object Model (DOM) → Accessibility Object Model (AOM)
      </text>

      <rect x="436" y="60" width="356" height="102" rx="7" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="448" y="79" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">&lt;header&gt;&lt;nav aria-label=&quot;Primary&quot;&gt;...&lt;/nav&gt;&lt;/header&gt;</text>
      <text x="448" y="96" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">&lt;main&gt;&lt;article&gt;&lt;h1&gt;Title&lt;/h1&gt;</text>
      <text x="464" y="113" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">&lt;button type=&quot;button&quot;&gt;Save&lt;/button&gt;</text>
      <text x="448" y="130" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">&lt;/article&gt;&lt;/main&gt;&lt;footer&gt;...&lt;/footer&gt;</text>
      <text x="448" y="148" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">AOM exposes: banner → navigation → main → button</text>

      <rect x="436" y="170" width="356" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="188" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Built-in Tab focus, Enter/Space activation &amp; Skip-to-Main
      </text>
    </svg>
  );
}

function CascadePipelineSvg() {
  const tiers = [
    { rank: '1', name: 'Origin & !important', note: 'User-Agent < Author < Author !important < User !important', tone: 'purple' as const },
    { rank: '2', name: 'Inline style=""', note: 'Beats all normal author stylesheets (unless !important)', tone: 'warn' as const },
    { rank: '3', name: '@layer Order', note: 'Unlayered beats @layer; later @layer beats earlier @layer', tone: 'teal' as const },
    { rank: '4', name: 'Specificity (a, b, c)', note: 'Lexicographical: ID (a) > Class/Attr/Pseudo (b) > Element (c)', tone: 'accent' as const },
    { rank: '5', name: 'Source Order', note: 'Last declared rule wins when tiers 1–4 tie exactly', tone: 'ok' as const },
  ];

  const toneMap = {
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Five-stage CSS Cascade tie-breaking hierarchy from Origin and Importance down to @layer, Specificity Tuple, and Source Order"
    >
      <rect x="10" y="8" width="800" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Cascading Style Sheets (CSS) Cascade Decision Pipeline (Highest Precedence → Tie-Breaker)
      </text>
      <text x="26" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Specificity is ONLY consulted at Step 4—after Origin, Inline style, and @layer have been checked!
      </text>

      {tiers.map((t, idx) => {
        const y = 58 + idx * 27;
        const c = toneMap[t.tone];
        return (
          <g key={t.rank}>
            <rect x="26" y={y} width="768" height="23" rx="5" fill={c.fill} stroke={c.stroke} strokeWidth="1.2" />
            <text x="40" y={y + 15} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={c.stroke}>
              Step {t.rank}
            </text>
            <text x="106" y={y + 15} fontSize="10.2" fontWeight="700" fill="var(--text)">
              {t.name}
            </text>
            <text x="280" y={y + 15} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {t.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function BoxSizingAndCollapseSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of CSS content-box versus border-box width calculation and vertical margin collapse between adjacent block siblings"
    >
      {/* Left: content-box vs border-box */}
      <rect x="12" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.3" fontWeight="700" fill="var(--accent)">
        A. box-sizing: content-box vs. border-box
      </text>
      <text x="28" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Declared: width: 200px; padding: 20px; border: 5px solid;
      </text>

      {/* content-box bar */}
      <text x="28" y="72" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        content-box (default) → Rendered = 250px!
      </text>
      <rect x="28" y="80" width="250" height="30" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <rect x="53" y="84" width="200" height="22" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="153" y="99" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        200px content + 40px pad + 10px bdr
      </text>

      {/* border-box bar */}
      <text x="28" y="132" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        border-box → Rendered = 200px (exact!)
      </text>
      <rect x="28" y="140" width="200" height="30" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <rect x="53" y="144" width="150" height="22" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="128" y="159" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        150px + 40 + 10 = 200px
      </text>

      {/* Right: Margin Collapse */}
      <rect x="420" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11.3" fontWeight="700" fill="var(--teal)">
        B. Vertical Margin Collapse (Normal Block Flow)
      </text>
      <text x="436" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Adjacent vertical margins merge to max(m1, m2), NOT m1 + m2
      </text>

      <rect x="444" y="64" width="340" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="614" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Block 1 (margin-bottom: 24px)
      </text>

      <rect x="444" y="98" width="340" height="30" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="4 3" />
      <text x="614" y="117" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Collapsed Gap = max(24px, 16px) = 24px (NOT 40px)
      </text>

      <rect x="444" y="130" width="340" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="614" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Block 2 (margin-top: 16px)
      </text>

      <text x="614" y="182" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Flex &amp; Grid items NEVER collapse margins!
      </text>
    </svg>
  );
}

function BfcAndStackingContextSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Block Formatting Context isolating float containment versus Stacking Context trapping z-index 9999 inside parent z-index 1"
    >
      {/* Left: BFC */}
      <rect x="12" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.3" fontWeight="700" fill="var(--teal)">
        A. Block Formatting Context (BFC): display: flow-root
      </text>
      <text x="28" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Self-contained layout mini-world: traps floats &amp; child margins
      </text>

      <rect x="28" y="62" width="356" height="98" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="42" y="80" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        .card (display: flow-root) → Height expands!
      </text>
      <rect x="42" y="90" width="118" height="56" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="101" y="122" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        float: left
      </text>
      <rect x="174" y="90" width="194" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="271" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sibling BFC never wraps
      </text>
      <text x="271" y="130" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        under float; no shadow clip
      </text>
      <text x="206" y="182" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Prefer flow-root over overflow: hidden (keeps shadows!)
      </text>

      {/* Right: Stacking Context Trap */}
      <rect x="420" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11.3" fontWeight="700" fill="var(--danger)">
        B. Stacking Context Trap (Why z-index: 9999 Fails!)
      </text>
      <text x="436" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        z-index is ONLY compared within the SAME Stacking Context
      </text>

      {/* Header Context z=1 */}
      <rect x="436" y="62" width="174" height="96" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="523" y="80" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        &lt;header&gt; (z-index: 1)
      </text>
      <rect x="450" y="92" width="146" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="523" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        .dropdown
      </text>
      <text x="523" y="130" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        z-index: 9999 (trapped!)
      </text>

      {/* Main Context z=2 overlapping */}
      <rect x="594" y="84" width="198" height="74" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="693" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        &lt;main&gt; (z-index: 2)
      </text>
      <text x="693" y="134" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Paints ON TOP of 9999!
      </text>

      <text x="614" y="182" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Triggers: transform, opacity &lt; 1, filter, isolation: isolate
      </text>
    </svg>
  );
}

const INSPECT_HTTP_CSS_CLI = `# 1. Inspect exact HTTP response headers, Content-Type charset, and redirects:
curl -sIL https://example.com/guide | grep -iE "^(HTTP/|content-type|x-content-type|location)"

# 2. Verify what rule & @layer won in Chrome DevTools Console:
const el = document.querySelector('button.cta');
getComputedStyle(el).color;                  // Final resolved CSS value
getComputedStyle(el).boxSizing;              // Confirm border-box vs content-box

# 3. Audit accidental Stacking Contexts & non-semantic clickable divs:
document.querySelectorAll('div[onclick], span[onclick]').length;`;

export const documentHtmlAndCssCascadeTopic: Topic = {
  id: 'webdev-05-html-cascade-box',
  number: '1.1',
  title: 'Web Document Architecture, Semantic HTML & CSS Box/Cascade Model',
  summary:
    'Start from URLs and HTTP response contracts, trace Semantic HTML5 landmarks and the Accessibility Object Model, and master the exact CSS Cascade (@layer + specificity tuples), box-sizing, Margin Collapse, Block Formatting Contexts, and Stacking Contexts.',
  status: 'ready',
  sections: [
    {
      id: 'http-url-and-semantic-html',
      number: '1.1.1',
      title: 'HTTP Document Contracts, URLs & Semantic HTML5 Landmarks',
      depth: 'concept',
      summary:
        'Trace how a Uniform Resource Locator (URL) becomes a HyperText Transfer Protocol (HTTP) request and UTF-8 HTML5 response, and why Semantic HTML5 landmarks and native controls outperform generic <div>-soup for screen readers, keyboards, and SEO.',
      terms: [
        'Uniform Resource Locator (URL)',
        'HyperText Transfer Protocol (HTTP)',
        'Content-Type & UTF-8',
        'Semantic HTML5',
        'Accessibility Object Model (AOM)',
      ],
      slides: [
        {
          id: 'url-anatomy-and-http-exchange',
          title: 'From URL to HTTP Response: Document Encoding & MIME Contracts',
          subtitle: 'Every web page begins with a Uniform Resource Locator (URL) and a HyperText Transfer Protocol (HTTP) byte stream',
          tag: 'Concept · Web Document Fetch',
          fragments: 3,
          takeaway:
            'Browsers strip #fragment locally before sending an HTTP request, and rely on Content-Type: text/html; charset=utf-8 plus nosniff to decode bytes without Mojibake or MIME-confusion XSS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <UrlAndHttpAnatomySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. URL #fragment Is Client-Only</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Everything up to <code>?query</code> reaches the server in the request target. The{' '}
                      <code>#box-model</code> fragment is <strong>never</strong> transmitted over HTTP—browsers use it
                      locally to scroll or drive Single-Page Application (SPA) routing.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Charset &amp; UTF-8 Precedence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Without 8-bit Unicode Transformation Format (<code>UTF-8</code>), multi-byte text corrupts into{' '}
                      <em>Mojibake</em> (<code>Ã©</code>). The HTTP <code>Content-Type</code> header overrides{' '}
                      <code>&lt;meta charset=&quot;utf-8&quot;&gt;</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. MIME Sniffing &amp; nosniff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Multipurpose Internet Mail Extensions (<code>MIME</code>) types tell the browser how to parse bytes.
                      Sending <code>X-Content-Type-Options: nosniff</code> stops browsers from executing an uploaded
                      <code>.txt</code> file as JavaScript or HTML.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before a single pixel renders, the browser and origin server agree on three wire contracts defined in{' '}
                <strong>RFC 9110</strong> and the <strong>WHATWG URL &amp; HTML Standards</strong>:
              </p>
              <ul>
                <li>
                  <strong>Status Code Semantics:</strong> <code>200 OK</code> delivers the document;{' '}
                  <code>301/308</code> permanent redirects update search indexes and caches; <code>304 Not Modified</code>{' '}
                  reuses cached bytes; <code>4xx</code> signals client errors; <code>5xx</code> signals upstream failures.
                </li>
                <li>
                  <strong>Pre-scanner &amp; <code>&lt;meta charset=&quot;utf-8&quot;&gt;</code>:</strong> Always place{' '}
                  <code>&lt;meta charset=&quot;utf-8&quot;&gt;</code> inside the first 1,024 bytes of{' '}
                  <code>&lt;head&gt;</code> as a fallback in case local files or misconfigured proxies omit the HTTP{' '}
                  <code>Content-Type</code> charset parameter.
                </li>
              </ul>
              <Callout kind="production" title="Production Verification With curl">
                Run <code>curl -sI https://your-site.com/ | grep -iE &quot;content-type|x-content-type&quot;</code> in
                CI to confirm every HTML entrypoint serves <code>text/html; charset=utf-8</code> and{' '}
                <code>X-Content-Type-Options: nosniff</code>.
              </Callout>
            </>
          ),
          terms: [
            'Uniform Resource Locator (URL)',
            'HyperText Transfer Protocol (HTTP)',
            'Content-Type & UTF-8',
          ],
          references: [
            {
              label: 'RFC 9110: HTTP Semantics',
              authors: 'Fielding, R., Nottingham, M., & Reschke, J.',
              venue: 'IETF',
              year: 2022,
            },
            {
              label: 'WHATWG URL Living Standard',
              authors: 'WHATWG',
              venue: 'url.spec.whatwg.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'semantic-html5-landmark-tree',
          title: 'Semantic HTML5 Landmarks & the Accessibility Object Model (AOM)',
          subtitle: 'Why HyperText Markup Language 5 (HTML5) semantics—not <div>-soup—power screen readers, keyboards, and SEO',
          tag: 'Concept · Semantic HTML5',
          fragments: 2,
          takeaway:
            'Semantic tags (<main>, <nav>, <button>) automatically populate the Accessibility Object Model (AOM) with landmark roles, keyboard focus, and Search Engine Optimization (SEO) structure.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SemanticVsDivSoupSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. How Screen Readers Navigate Landmarks</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Alongside the Document Object Model (<code>DOM</code>) tree, the browser builds an{' '}
                      <strong>Accessibility Object Model (AOM)</strong> tree. Assistive tools expose a Landmark Rotor
                      jumping straight to <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>,{' '}
                      <code>&lt;main&gt;</code>, and <code>&lt;footer&gt;</code>—which vanish in <code>&lt;div&gt;</code>-soup.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Native Controls &amp; First Rule of ARIA
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A native <code>&lt;button&gt;</code> provides Tab focus, <code>Enter</code>/<code>Space</code>{' '}
                      click synthesis, and disabled states for free. Under Accessible Rich Internet Applications (
                      <code>ARIA</code>), never reimplement a native control with <code>&lt;div role=&quot;button&quot;&gt;</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every interactive element requires three guarantees: (1) <strong>Role</strong> (what it is),{' '}
                (2) <strong>Name &amp; State</strong> (accessible label + <code>aria-expanded</code> /{' '}
                <code>disabled</code>), and (3) <strong>Keyboard Operability</strong>.
              </p>
              <ul>
                <li>
                  <strong>Heading Hierarchy:</strong> Keep one logical <code>&lt;h1&gt;</code> per page and avoid
                  skipping levels (<code>&lt;h1&gt; → &lt;h3&gt;</code>) solely for font sizing—style headings with
                  Cascading Style Sheets (CSS) classes instead.
                </li>
                <li>
                  <strong>Forms &amp; Labels:</strong> Pair every <code>&lt;input id=&quot;email&quot;&gt;</code> with{' '}
                  <code>&lt;label for=&quot;email&quot;&gt;</code> so clicking the label focuses the input and screen
                  readers announce its purpose.
                </li>
              </ul>
              <Callout kind="pitfall" title="The <div onclick> Production Failure Mode">
                Replacing <code>&lt;button&gt;</code> with <code>&lt;div onclick=&quot;...&quot;&gt;</code> breaks
                keyboard-only users (cannot Tab to it), voice-control users (&quot;Click Submit&quot; fails), and
                automated accessibility audits (WCAG 2.2 Level A violations).
              </Callout>
            </>
          ),
          terms: ['Semantic HTML5', 'Accessibility Object Model (AOM)'],
          references: [
            {
              label: 'WHATWG HTML Living Standard — Sections & Landmarks',
              authors: 'WHATWG',
              venue: 'html.spec.whatwg.org',
              year: 2025,
            },
            {
              label: 'WAI-ARIA Authoring Practices Guide (APG) — Using ARIA',
              authors: 'W3C ARIA Working Group',
              venue: 'w3.org/WAI/ARIA/apg',
              year: 2024,
            },
          ],
        },
        {
          id: 'http-html-parse-sequence',
          title: 'Browser Fetch & Incremental Document Parse Sequence',
          subtitle: 'How bytes stream from network headers into the DOM and Accessibility Object Model',
          tag: 'Concept · Parse Pipeline',
          fragments: 0,
          takeaway:
            'The HTML tokenizer decodes UTF-8 bytes incrementally using the HTTP Content-Type charset and builds both the DOM and Accessibility Object Model trees.',
          visual: (
            <SequenceDiagram
              title="Initial Document Navigation: URL → HTTP Response → DOM + AOM"
              actors={[
                { id: 'browser', label: 'Browser UI', sublabel: 'Address bar' },
                { id: 'net', label: 'HTTP / TLS', sublabel: 'Network stack' },
                { id: 'origin', label: 'Origin Server', sublabel: 'CDN / App' },
                { id: 'parser', label: 'HTML Parser', sublabel: 'DOM & AOM' },
              ]}
              steps={[
                {
                  from: 'browser',
                  to: 'net',
                  label: 'Navigate to https://site.dev/docs?v=2#intro',
                  detail: 'Browser parses URL and retains #intro locally for post-load anchor scrolling.',
                },
                {
                  from: 'net',
                  to: 'origin',
                  label: 'GET /docs?v=2 HTTP/2',
                  detail: 'Request target excludes #intro; sends Host and Accept: text/html headers.',
                },
                {
                  from: 'origin',
                  to: 'net',
                  label: '200 OK · Content-Type: text/html; charset=utf-8',
                  detail: 'Authoritative MIME type and UTF-8 character encoding arrive in the first packet.',
                  kind: 'return',
                },
                {
                  from: 'net',
                  to: 'parser',
                  label: 'Stream UTF-8 chunks incrementally',
                  detail: 'HTML5 state-machine tokenizer emits <header>, <nav>, <main>, <button> nodes.',
                },
                {
                  from: 'parser',
                  to: 'browser',
                  label: 'Commit DOM + Accessibility Tree + Scroll to #intro',
                  detail: 'Screen readers receive landmark roles immediately and viewport jumps to id="intro".',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the network layer and parser cooperate: the browser does <em>not</em> wait for the
                entire HTML file to download before tokenizing. As soon as the first TCP congestion window arrives with{' '}
                <code>Content-Type: text/html; charset=utf-8</code>, the tokenizer streams nodes into the DOM and fires
                the preload scanner for stylesheets and scripts.
              </p>
            </>
          ),
        },
        {
          id: 'check-http-and-semantic-html',
          title: 'Diagnostic Check: HTTP Headers, URL Fragments & Semantic HTML5',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          takeaway:
            'HTTP Content-Type charset takes priority over <meta>, URL #fragments stay on the client, and native <button> elements expose AOM role and keyboard focus automatically.',
          visual: (
            <CheckQuestion
              scenario="An internal dashboard serves HTML with HTTP header Content-Type: text/html; charset=iso-8859-1, includes <meta charset='utf-8'> in <head>, routes via https://app.internal/users#team-4, and implements its primary 'Export' control as <div class='btn' onclick='exportCsv()'>."
              prompt="Which two defects occur in production right away?"
              options={[
                {
                  id: 'a',
                  label: 'The server strips <meta charset="utf-8"> and blocks #team-4 with a 404 error',
                  detail: 'Browsers send #team-4 in the HTTP GET path, causing route mismatches.',
                },
                {
                  id: 'b',
                  label: 'The HTTP iso-8859-1 header overrides <meta charset="utf-8"> (Mojibake), and <div onclick> lacks keyboard focus & button AOM role',
                  detail: 'HTTP Content-Type charset takes precedence over <meta>, and generic <div> elements are excluded from Tab navigation.',
                },
                {
                  id: 'c',
                  label: '<meta charset="utf-8"> overrides the HTTP header, while <div onclick> automatically receives Enter/Space handling from HTML5',
                  detail: 'HTML5 upgrades any element with an onclick attribute to an implicit button role.',
                },
                {
                  id: 'd',
                  label: 'X-Content-Type-Options: nosniff disables UTF-8 decoding and hides all <div> elements from SEO crawlers',
                  detail: 'nosniff restricts HTML rendering to strict XHTML documents only.',
                },
              ]}
              correctId="b"
              explanation="According to the WHATWG HTML encoding sniffing algorithm, an explicit charset in the HTTP Content-Type response header takes higher precedence than <meta charset='utf-8'>, causing UTF-8 characters to render as Mojibake. Meanwhile, #team-4 is never sent to the server, and <div onclick> has neither a button role in the Accessibility Object Model (AOM) nor Tab/Enter keyboard support—use <button type='button'>."
            />
          ),
          notes: (
            <>
              <p>
                Always fix character encoding at the web server / CDN response header level first, and replace clickable{' '}
                <code>&lt;div&gt;</code>s with native <code>&lt;button&gt;</code> or <code>&lt;a href&gt;</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'css-cascade-specificity-and-box-model',
      number: '1.1.2',
      title: 'CSS Cascade, Specificity Tuples, @layer & Box Model Mechanics',
      depth: 'mechanism',
      summary:
        'Master the CSS Cascade priority order including @layer cascade layers, compare (ID, Class/Attr/Pseudo, Element) specificity tuples lexicographically, compute content-box vs. border-box dimensions, and resolve vertical Margin Collapse.',
      prerequisites: ['Section 1.1.1 (DOM Tree & HTML5)'],
      terms: [
        'CSS Cascade',
        'Specificity Tuple (a, b, c)',
        '@layer (Cascade Layers)',
        'box-sizing: border-box',
        'Margin Collapse',
      ],
      slides: [
        {
          id: 'css-cascade-and-specificity-tuples',
          title: 'The CSS Cascade, Specificity (a, b, c) & @layer Cascade Layers',
          subtitle: 'Exact tie-breaking rules for Cascading Style Sheets (CSS) Identifier (ID), Class, and Element selectors',
          tag: 'Mechanism · Cascade & @layer',
          fragments: 3,
          takeaway:
            'Normal CSS declarations resolve by Origin → Inline Style → @layer Order → Lexicographical Specificity (a, b, c) → Source Order; unlayered rules always beat @layer rules.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CascadePipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Tuple (a, b, c) Is NOT Base-10</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>a</code> = <code>#id</code> count, <code>b</code> = <code>.class</code> / <code>[attr]</code>{' '}
                      / <code>:hover</code>, <code>c</code> = <code>div</code> / <code>::before</code>. Comparing is
                      lexicographical: <code>(1, 0, 0)</code> <strong>always</strong> beats <code>(0, 25, 0)</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. :where() vs. :is() &amp; :not()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>:where(#nav, .btn)</code> forces zero specificity <code>(0, 0, 0)</code>—ideal for design
                      system resets. <code>:is(#nav, .btn)</code> and <code>:not(...)</code> adopt the{' '}
                      <strong>highest</strong> selector in their list: <code>(1, 0, 0)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. @layer (2022–2026 State of the Art)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Declare <code>@layer reset, base, utilities;</code> once at the top. A <code>(0, 1, 0)</code>{' '}
                      utility in <code>utilities</code> cleanly beats a <code>(1, 2, 0)</code> rule in{' '}
                      <code>base</code> without <code>!important</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Hand-trace two common selectors before relying on intuition:
              </p>
              <ul>
                <li>
                  <code>#sidebar ul.nav &gt; li.active a:hover::after</code> → 1 ID (<code>#sidebar</code>), 3
                  classes/pseudo-classes (<code>.nav</code>, <code>.active</code>, <code>:hover</code>), 4
                  elements/pseudo-elements (<code>ul</code>, <code>li</code>, <code>a</code>, <code>::after</code>) ={' '}
                  <code>(1, 3, 4)</code>.
                </li>
                <li>
                  <strong>Why Tailwind CSS v4 &amp; Modern Design Systems use <code>@layer</code>:</strong> Previously,
                  teams escalated to <code>!important</code> or overly specific selectors to override component styles.
                  With <code>@layer theme, base, components, utilities;</code>, precedence is governed by architecture
                  order, and <strong>unlayered</strong> consumer CSS automatically wins over layered library defaults!
                </li>
                <li>
                  <strong><code>!important</code> Layer Reversal:</strong> For <code>!important</code> declarations,
                  earlier layers beat later layers (e.g., <code>@layer reset</code> <code>!important</code> beats{' '}
                  <code>@layer utilities</code> <code>!important</code>), letting resets enforce non-negotiable invariants
                  like <code>[hidden] {'{ display: none !important; }'}</code>.
                </li>
              </ul>
            </>
          ),
          terms: ['CSS Cascade', 'Specificity Tuple (a, b, c)', '@layer (Cascade Layers)'],
          references: [
            {
              label: 'CSS Cascading and Inheritance Level 5 (@layer & Cascade Sorting)',
              authors: 'W3C CSS Working Group',
              venue: 'w3.org/TR/css-cascade-5',
              year: 2024,
            },
          ],
        },
        {
          id: 'box-sizing-and-margin-collapse',
          title: 'Box Model Sizing (content-box vs. border-box) & Margin Collapse',
          subtitle: 'Exact geometry formulas for rendered box widths and normal-flow vertical margin merging',
          tag: 'Mechanism · Box Geometry',
          fragments: 0,
          takeaway:
            'Always reset *, *::before, *::after { box-sizing: border-box; } so padding and borders stay inside declared widths; remember vertical margins collapse to max(m1, m2) in normal block flow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BoxSizingAndCollapseSvg />
              <Derivation
                title="CSS Box Sizing & Margin Collapse Algebra"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'content-box (Browser Default)',
                    tex: 'W_{\\text{rendered}} = W_{\\text{declared}} + (P_L + P_R) + (B_L + B_R)',
                    note: 'Setting width: 100%; padding: 16px; border: 1px causes a 34px horizontal scrollbar overflow!',
                  },
                  {
                    label: 'border-box (Modern Production Reset)',
                    tex: 'W_{\\text{rendered}} = W_{\\text{declared}}, \\quad W_{\\text{content}} = \\max(0,\\; W_{\\text{declared}} - P_L - P_R - B_L - B_R)',
                    note: 'Declared width encompasses content + padding + border; margin always sits outside the border box.',
                  },
                  {
                    label: 'Positive Vertical Margin Collapse (Normal Flow)',
                    tex: 'G_{\\text{collapsed}} = \\max(m_{\\text{bottom}}^{(1)},\\; m_{\\text{top}}^{(2)})',
                    note: 'Adjacent vertical margins between block siblings—or empty parent/first-child edges with no border/padding—collapse to the larger margin.',
                  },
                  {
                    label: 'Mixed / Negative Margin Collapse Rule',
                    tex: 'G_{\\text{mixed}} = \\max(m_{\\text{pos}}) + \\min(m_{\\text{neg}})',
                    note: 'Example: +24px and -10px collapse to 24 + (-10) = 14px. Flex/Grid containers and inline-blocks disable collapse completely.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle <strong>parent–child margin collapse</strong> bug: if a <code>&lt;section&gt;</code> has
                no top border, no top padding, and is not a Block Formatting Context (BFC), then its first child{' '}
                <code>&lt;h2 style=&quot;margin-top: 32px&quot;&gt;</code> pushes the <em>parent</em>{' '}
                <code>&lt;section&gt;</code> down by 32px instead of creating inner space!
              </p>
              <Callout kind="invariant" title="Universal Box-Sizing Best Practice">
                Use <code>html {'{ box-sizing: border-box; }'}</code> paired with{' '}
                <code>*, *::before, *::after {'{ box-sizing: inherit; }'}</code> (or wrap it inside{' '}
                <code>@layer base</code>) so every component agrees on outer bounding dimensions while legacy widgets
                that explicitly opt into <code>content-box</code> still inherit cleanly.
              </Callout>
            </>
          ),
          terms: ['box-sizing: border-box', 'Margin Collapse'],
          references: [
            {
              label: 'CSS Box Sizing Module Level 3',
              authors: 'W3C CSS Working Group',
              venue: 'w3.org/TR/css-sizing-3',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-cascade-and-box-sizing',
          title: 'Diagnostic Check: Cascade Specificity, @layer & Box Sizing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          takeaway:
            '@layer precedence outranks specificity tuples for normal declarations, and content-box adds padding + border on top of declared width.',
          visual: (
            <CheckQuestion
              scenario="A stylesheet declares @layer base, theme; followed by @layer base { #app .card.active { width: 300px; padding: 20px; border: 5px solid; box-sizing: content-box; color: red; } } and @layer theme { .card { color: teal; } }."
              prompt="On <div id='app'><div class='card active'></div></div>, what are the computed color and total rendered outer width of .card?"
              options={[
                {
                  id: 'a',
                  label: 'color: teal; rendered width: 350px',
                  detail: '@layer theme outranks @layer base despite lower specificity; content-box adds 40px padding + 10px border.',
                },
                {
                  id: 'b',
                  label: 'color: red; rendered width: 300px',
                  detail: 'ID selector #app beats single class .card; width always includes padding and border.',
                },
                {
                  id: 'c',
                  label: 'color: teal; rendered width: 300px',
                  detail: 'Later layer wins and content-box shrinks inner content to keep total width at 300px.',
                },
                {
                  id: 'd',
                  label: 'color: red; rendered width: 350px',
                  detail: 'Specificity (1, 2, 0) overrides @layer order whenever an ID selector is present.',
                },
              ]}
              correctId="a"
              explanation="For normal declarations, @layer order is evaluated BEFORE specificity: @layer theme comes after @layer base, so .card { color: teal } beats #app .card.active { color: red } even though (0, 1, 0) < (1, 2, 0). Meanwhile, box-sizing: content-box adds left+right padding (20+20=40px) and left+right border (5+5=10px) to 300px, giving 350px total width."
            />
          ),
          notes: (
            <>
              <p>
                Notice why <code>@layer</code> is transformative: you no longer have to inspect whether a base component
                used 1 ID or 3 classes when writing theme or utility overrides.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bfc-stacking-contexts-and-engine-internals',
      number: '1.1.3',
      title: 'Block Formatting Contexts (BFC), Stacking Contexts & Style Engine Internals',
      depth: 'internals',
      summary:
        'Understand how Block Formatting Contexts (BFC) contain floats and block margin collapse, why Stacking Contexts cause z-index: 9999 bugs, and how Blink/Gecko resolve selectors right-to-left using hash buckets.',
      prerequisites: ['Section 1.1.2 (CSS Cascade & Box Model)'],
      terms: [
        'Block Formatting Context (BFC)',
        'Stacking Context',
        'Right-to-Left Selector Matching',
      ],
      slides: [
        {
          id: 'bfc-and-stacking-context-traps',
          title: 'Block Formatting Contexts (BFC) & Stacking Context (z-index) Traps',
          subtitle: 'Why display: flow-root replaced overflow: hidden, and why z-index: 9999 still loses to a sibling z-index: 2',
          tag: 'Internals · Formatting & Painting',
          fragments: 2,
          takeaway:
            'display: flow-root creates a clean Block Formatting Context (BFC) without clipping shadows; z-index only orders siblings within the same Stacking Context.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BfcAndStackingContextSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Creating a BFC Safely
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>Block Formatting Context (BFC)</strong> contains internal floats and prevents child
                      margins from escaping. Historically, developers hacked <code>overflow: hidden</code>—which
                      clipped focus rings and dropdowns! Modern CSS uses <code>display: flow-root</code> with zero
                      clipping side effects.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Hidden Stacking Context Triggers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Not just <code>position + z-index</code>! Any element with <code>opacity &lt; 1</code>,{' '}
                      <code>transform</code>, <code>filter</code>, <code>will-change</code>, or{' '}
                      <code>isolation: isolate</code> forms a new Stacking Context, trapping child{' '}
                      <code>z-index: 9999</code> inside its parent’s rank.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                When debugging &quot;why is my dropdown behind the card below it?&quot;, inspect every ancestor up to{' '}
                <code>&lt;html&gt;</code> for accidental Stacking Context creators:
              </p>
              <ul>
                <li>
                  Even <code>opacity: 0.99</code> during a fade animation or <code>transform: translateY(0)</code> from
                  a hover micro-interaction creates a new Stacking Context and traps child modals!
                </li>
                <li>
                  <strong>2024–2026 SOTA Native Top Layer:</strong> Native <code>&lt;dialog&gt;</code> (via{' '}
                  <code>dialog.showModal()</code>) and HTML <code>popover</code> attributes render in the browser’s{' '}
                  <strong>Top Layer</strong>—above every Stacking Context in the document regardless of ancestor{' '}
                  <code>overflow: hidden</code> or <code>transform</code>!
                </li>
              </ul>
              <Callout kind="production" title="Intentional Isolation With isolation: isolate">
                Add <code>isolation: isolate;</code> on your React/Vue root container (<code>#root</code>) so portals
                and modals rendered as siblings at <code>&lt;body&gt;</code> level never collide with arbitrary
                negative or positive <code>z-index</code> values inside the main app tree.
              </Callout>
            </>
          ),
          terms: ['Block Formatting Context (BFC)', 'Stacking Context'],
          references: [
            {
              label: 'CSS Display Module Level 3 (Formatting Contexts & flow-root)',
              authors: 'W3C CSS Working Group',
              venue: 'w3.org/TR/css-display-3',
              year: 2023,
            },
            {
              label: 'CSS 2.1 Appendix E: Elaborate Description of Stacking Contexts',
              authors: 'W3C CSS Working Group',
              venue: 'w3.org/TR/CSS21/zindex.html',
              year: 2011,
            },
          ],
        },
        {
          id: 'selector-matching-internals-and-cli',
          title: 'Blink/Gecko Style Engine Internals & Command-Line Interface (CLI) Audits',
          subtitle: 'Why CSS engines match selectors right-to-left using hash buckets—and how to audit cascade & encoding live',
          tag: 'Internals · Style Engine',
          fragments: 0,
          takeaway:
            'Browsers index rules by their rightmost key selector (ID → Class → Tag) and match right-to-left; inspect final resolution with getComputedStyle() and curl headers.',
          visual: (
            <CodeWalkthrough
              title="Auditing HTTP Headers, Computed Styles & Anti-Patterns"
              filename="audit-doc-cascade.sh"
              language="bash"
              code={INSPECT_HTTP_CSS_CLI}
              steps={[
                {
                  title: '1. Verify Content-Type & UTF-8 on the Wire',
                  lines: [1, 2],
                  tag: 'HTTP Contract',
                  explanation:
                    'curl -sIL follows redirects and prints authoritative HTTP response headers so you can verify text/html; charset=utf-8 and X-Content-Type-Options: nosniff.',
                },
                {
                  title: '2. Query Final Computed Values in JS',
                  lines: [4, 5, 6, 7],
                  tag: 'Cascade Output',
                  explanation:
                    'getComputedStyle(el) returns the exact resolved value after @layer, specificity, and inheritance—and exposes whether boxSizing resolved to border-box or content-box.',
                },
                {
                  title: '3. Audit Non-Semantic Click Handlers',
                  lines: [9, 10],
                  tag: 'AOM Hygiene',
                  explanation:
                    'Scanning for clickable <div>/<span> elements catches keyboard and screen-reader accessibility regressions before shipping.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why do browser style engines (Blink <code>SelectorChecker</code>, Gecko <code>Servo Stylo</code>) match
                selectors <strong>right-to-left</strong> instead of left-to-right?
              </p>
              <ul>
                <li>
                  For an element like <code>&lt;button class=&quot;cta&quot;&gt;</code>, testing{' '}
                  <code>.sidebar .card div button.cta</code> left-to-right would inspect every <code>.sidebar</code>{' '}
                  and all its descendants, failing on 99% of branches.
                </li>
                <li>
                  Instead, Blink indexes every rule into a <code>RuleSet</code> hash table keyed by the{' '}
                  <strong>rightmost compound selector</strong> (<code>.cta</code>). When styling a node, the engine checks
                  only buckets matching that node’s ID, classes, and tag—filtering out irrelevant rules in{' '}
                  <code>O(1)</code> before walking upward along unique parent pointers!
                </li>
              </ul>
              <Callout kind="invariant" title="Rightmost Selector Performance Rule">
                A deep selector ending in universal <code>.card *</code> lands in the universal bucket and is tested on
                every element inside <code>.card</code>. Prefer concise single-class or Block Element Modifier (BEM) /
                scoped selectors (<code>@scope</code>) so bucket sizes stay tiny.
              </Callout>
            </>
          ),
          terms: ['Right-to-Left Selector Matching'],
        },
      ],
    },
  ],
};
